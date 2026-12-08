import {vehicles} from './LifeEmpire/economy.js';
import {filterChat} from './LifeEmpire/chat-filter.js';
import {createServer} from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {createHash,randomBytes,scrypt,timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';
import {mkdirSync,createReadStream,statSync} from 'node:fs';
import {dirname,resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {achievementPoints} from './LifeEmpire/world.js';
import {vipTier} from './LifeEmpire/finance.js';

const derive=promisify(scrypt);
const webRoot=fileURLToPath(new URL('./LifeEmpire/',import.meta.url)).replace(/\/$/,'');
const filename=process.env.GAME_DATABASE||resolve('.life-data/world.db');
mkdirSync(dirname(filename),{recursive:true});
const db=new DatabaseSync(filename);
db.exec(`
 PRAGMA journal_mode=WAL;
 CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, handle TEXT UNIQUE NOT NULL, salt TEXT NOT NULL, password TEXT NOT NULL,
   save TEXT, revision INTEGER NOT NULL DEFAULT 0, xp INTEGER NOT NULL DEFAULT 0, balance INTEGER NOT NULL DEFAULT 0,
   vip INTEGER NOT NULL DEFAULT 0, name TEXT);
 CREATE TABLE IF NOT EXISTS private_test_contacts(uid INTEGER PRIMARY KEY, email TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, uid INTEGER NOT NULL, expire INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS posts(id INTEGER PRIMARY KEY AUTOINCREMENT, author INTEGER NOT NULL, peer INTEGER, channel TEXT NOT NULL, text TEXT NOT NULL, at INTEGER NOT NULL);
 CREATE INDEX IF NOT EXISTS post_channel ON posts(channel,id);
 CREATE TABLE IF NOT EXISTS gifts(id INTEGER PRIMARY KEY, giver INTEGER NOT NULL, receiver INTEGER NOT NULL, amount INTEGER NOT NULL, day INTEGER NOT NULL, claimed INTEGER NOT NULL DEFAULT 0);
 CREATE INDEX IF NOT EXISTS gift_giver_day ON gifts(giver,day);
 CREATE INDEX IF NOT EXISTS gift_receiver ON gifts(receiver,claimed);
 CREATE TABLE IF NOT EXISTS charters(id INTEGER PRIMARY KEY, owner INTEGER NOT NULL, model TEXT NOT NULL, rate INTEGER NOT NULL,
  renter INTEGER, expires INTEGER NOT NULL DEFAULT 0, claimed INTEGER NOT NULL DEFAULT 1, UNIQUE(owner,model));
 CREATE TABLE IF NOT EXISTS contacts(owner INTEGER NOT NULL, peer INTEGER NOT NULL, PRIMARY KEY(owner,peer));
 CREATE TABLE IF NOT EXISTS config(name TEXT PRIMARY KEY, value INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS rewards(period INTEGER NOT NULL, category TEXT NOT NULL, uid INTEGER NOT NULL,
  place INTEGER NOT NULL, diamonds INTEGER NOT NULL, claimed INTEGER DEFAULT 0, PRIMARY KEY(period,category,uid));
`);
if(!db.prepare('PRAGMA table_info(users)').all().some(column=>column.name==='happy')){
 db.exec('ALTER TABLE users ADD COLUMN happy INTEGER NOT NULL DEFAULT 0');
 db.exec("UPDATE users SET happy=MIN(100,MAX(0,COALESCE(json_extract(save,'$.happy'),0))) WHERE save IS NOT NULL");
}
const sql=(q,...args)=>db.prepare(q).get(...args);
const rows=(q,...args)=>db.prepare(q).all(...args);
const run=(q,...args)=>db.prepare(q).run(...args);
const hash=value=>createHash('sha256').update(value).digest('hex');
const token=req=>(req.headers.cookie||'').match(/(?:^|;\s*)life_session=([a-f0-9]{64})(?:;|$)/)?.[1];
const uid=req=>{const t=token(req);return t?sql('SELECT uid FROM sessions WHERE token=? AND expire>?',hash(t),Date.now())?.uid:null};
const clients=new Set();
const eventLimit=Math.max(1,Number(process.env.SSE_CLIENT_LIMIT)||220);
const heartbeat=setInterval(()=>{
 for(const c of clients){
  if(c.res.writableLength>64000)c.res.end();
  else c.res.write(': açık\n\n');
 }
},20000);
heartbeat.unref();
const buckets=new Map();
const corsOrigin=process.env.PUBLIC_ORIGIN;
function send(res,status,data,headers={}){
 res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff',...headers});
 res.end(JSON.stringify(data));
}
function problem(status,error){throw Object.assign(new Error(error),{status})}
function handleName(input){
 if(typeof input!=='string'||!/^[-_a-zA-Z0-9]{3,20}$/.test(input))problem(400,'Kullanıcı adı 3–20 karakter olmalı.');
 return input.toLowerCase();
}
async function body(req){
 if(!req.headers['content-type']?.startsWith('application/json'))problem(415,'JSON gerekli.');
 let text='',size=0;
 for await(const part of req){
  size+=part.length;
  if(size>300000)problem(413,'Kayıt çok büyük.');
  text+=part.toString();
 }
 try{return JSON.parse(text)}catch{problem(400,'Geçersiz veri.')}
}
function throttle(key,limit,windowMs){
 const now=Date.now();
 if(buckets.size>4000)for(const [k,b] of buckets)if(b.until<now)buckets.delete(k);
 if(buckets.size>6000&&!buckets.has(key))problem(429,'Biraz sonra tekrar dene.');
 const prior=buckets.get(key);
 const b=prior&&prior.until>now?prior:{until:now+windowMs,count:0};
 b.count++;buckets.set(key,b);
 if(b.count>limit)problem(429,'Biraz sonra tekrar dene.');
}
const globalChannels=new Set(['world','feed','rank']);
const queuedChannels=new Set();
let flushTimer;
function publish(channel,people=[]){
 if(!clients.size)return;
 const count=channel==='world'?Number(sql("SELECT COUNT(*) AS count FROM posts WHERE channel='world'").count):null;
 const event='data: '+JSON.stringify({channel,count})+'\n\n';
 for(const client of clients){
  if(!globalChannels.has(channel)&&!people.includes(client.uid))continue;
  if(client.res.writableLength>64000){client.res.end();continue}
  client.res.write(event);
 }
}
function broadcast(channel,people=[]){
 if(!globalChannels.has(channel)){publish(channel,people);return}
 if(!clients.size)return;
 queuedChannels.add(channel);
 if(flushTimer)return;
 flushTimer=setTimeout(()=>{
  flushTimer=null;
  for(const item of queuedChannels)publish(item);
  queuedChannels.clear();
 },500);
 flushTimer.unref();
}
const founderHandle=(process.env.FOUNDER_HANDLE||'').toLowerCase();
const founderPassword=process.env.FOUNDER_PASSWORD;
const founderEmail=(process.env.FOUNDER_EMAIL||'').trim().toLowerCase();
let founderId=0;
if(/^[-_a-z0-9]{3,20}$/.test(founderHandle)&&founderPassword?.length>=10){
 const existing=sql('SELECT id,salt,password FROM users WHERE handle=?',founderHandle);
 if(existing){
  const calculated=await derive(founderPassword,existing.salt,64);
  if(timingSafeEqual(calculated,Buffer.from(existing.password,'hex')))founderId=Number(existing.id);
 }else{
  const salt=randomBytes(24).toString('hex');
  const password=(await derive(founderPassword,salt,64)).toString('hex');
  founderId=Number(run('INSERT INTO users(handle,salt,password) VALUES(?,?,?)',founderHandle,salt,password).lastInsertRowid);
 }
}
if(!db.prepare('PRAGMA table_info(users)').all().some(column=>column.name==='achievements')){
 db.exec('BEGIN IMMEDIATE');
 try{
  db.exec('ALTER TABLE users ADD COLUMN achievements INTEGER NOT NULL DEFAULT 0');
  const update=db.prepare('UPDATE users SET achievements=? WHERE id=?');
  for(const row of db.prepare('SELECT id,save FROM users WHERE save IS NOT NULL').all()){
   update.run(achievementPoints(JSON.parse(row.save)),row.id);
  }
  db.exec('COMMIT');
 }catch(error){
  db.exec('ROLLBACK');
  throw error;
 }
}
const leaderGroups={xp:'xp',vip:'vip',balance:'balance',happy:'happy',achievements:'achievements',help:'help'};
const week=7*86400000;
const gemsFor=position=>position===1?300:position===2?200:position===3?120:position<=10?55:position<=25?30:position<=50?16:8;
function standings(metric){
 return rows('SELECT id,handle,name,xp,vip,balance,happy,achievements,(SELECT COUNT(DISTINCT receiver) FROM gifts WHERE giver=users.id AND claimed=1) AS help FROM users WHERE revision>0 AND id<>? ORDER BY '+metric+' DESC,xp DESC,id LIMIT 100',founderId);
}
function sweepSeason(){
 const period=Math.floor(Date.now()/week);
 const previous=sql("SELECT value FROM config WHERE name='leader-period'")?.value;
 if(previous===period)return;
 db.exec('BEGIN IMMEDIATE');
 try{
  if(previous!=null&&previous<period){
   for(const [category,metric] of Object.entries(leaderGroups)){
    standings(metric).filter(row=>!['help','achievements'].includes(metric)||row[metric]>0).forEach((row,i)=>run('INSERT OR IGNORE INTO rewards(period,category,uid,place,diamonds) VALUES(?,?,?,?,?)',
      previous,category,row.id,i+1,gemsFor(i+1)));
   }
  }
  run("INSERT INTO config(name,value) VALUES('leader-period',?) ON CONFLICT(name) DO UPDATE SET value=excluded.value",period);
  db.exec('COMMIT');
 }catch(error){db.exec('ROLLBACK');throw error}
}
const publicPosts=posts=>posts.map(({author,...post})=>({...post,text:filterChat(post.text),founder:author===founderId}));
const integer=(n,max=1e14)=>typeof n==='number'&&Number.isFinite(n)?Math.min(max,Math.max(0,Math.floor(n))):0;
function validSave(save){
 if(!save||typeof save!=='object'||Array.isArray(save)||!Number.isSafeInteger(save.day)||save.day<1||
   !Number.isFinite(save.cash)||!Number.isFinite(save.xp)||!Array.isArray(save.sites)||save.sites.length!==3||
   !save.sites.every(n=>Number.isFinite(n))||!Array.isArray(save.messages))problem(400,'Geçersiz oyun kaydı.');
}
function setCookie(value,maxAge,req){
 const secure=process.env.NODE_ENV==='production'||req.socket.encrypted;
 return 'life_session='+value+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+maxAge+(secure?'; Secure':'');
}
async function api(req,res,path,url){
 const user=uid(req);
 sweepSeason();
 if(req.method==='GET'){
  if(path==='/api/health')return send(res,200,{online:true});
  if(path==='/api/me'){
   const me=user&&sql('SELECT handle,save,revision FROM users WHERE id=?',user);
   return send(res,200,{handle:me?.handle??null,save:me?.save?JSON.parse(me.save):null,revision:me?.revision??0,founder:Boolean(user&&user===founderId)});
  }
  if(path==='/api/test-email'){
   if(!user||user!==founderId)problem(403,'Bu alan kurucu test hesabına özel.');
   const contact=sql('SELECT email FROM private_test_contacts WHERE uid=?',user);
   return send(res,200,{email:contact?.email??null},{'cache-control':'no-store'});
  }
  if(path==='/api/leaderboard'){
   const key=url.searchParams.get('sort');
   const metric=Object.hasOwn(leaderGroups,key)?leaderGroups[key]:'xp';
   return send(res,200,standings(metric).map(({id,...row},i)=>({...row,prize:gemsFor(i+1)})));
  }
  if(path==='/api/rewards'){
   if(!user)problem(401,'Önce giriş yap.');
   return send(res,200,rows('SELECT period,category,place,diamonds,claimed FROM rewards WHERE uid=? ORDER BY period DESC,category LIMIT 100',user));
  }
  if(path==='/api/events'){
   if(clients.size>=eventLimit)return send(res,503,{error:'Sohbet yoğun.'});
   res.writeHead(200,{'content-type':'text/event-stream','cache-control':'no-store','x-accel-buffering':'no'});
   const client={uid:user,res};clients.add(client);
   res.write('data: '+JSON.stringify({channel:'world',count:sql("SELECT COUNT(*) AS count FROM posts WHERE channel='world'").count})+'\n\n');
   res.on('close',()=>clients.delete(client));return;
  }
  if(path==='/api/world'||path==='/api/feed'){
   const channel=path.endsWith('world')?'world':'feed';
   const posts=rows('SELECT p.id,p.author,u.handle,p.text,p.at FROM posts p JOIN users u ON u.id=p.author WHERE p.channel=? ORDER BY p.id DESC LIMIT 60',channel).reverse();
   return send(res,200,{posts:publicPosts(posts),count:sql('SELECT COUNT(*) AS count FROM posts WHERE channel=?',channel).count});
  }
  if(!user)problem(401,'Önce giriş yap.');
  if(path==='/api/charters'){
   return send(res,200,rows(`SELECT c.id,c.model,c.rate,c.expires,c.owner=? AS mine,c.renter=? AS booked,u.handle,
      CASE WHEN c.owner=? AND c.claimed=0 THEN c.rate ELSE 0 END AS receivable
      FROM charters c JOIN users u ON u.id=c.owner
      WHERE c.owner=? OR (c.renter=? AND c.expires>?) OR (c.rate>0 AND c.claimed=1 AND c.expires<=?)
      ORDER BY c.owner=? DESC,c.rate,c.id LIMIT 100`,user,user,user,user,user,Date.now(),Date.now(),user));
  }
  if(path==='/api/gifts'){
   const result=rows(`SELECT gifts.id,gifts.amount,gifts.day,gifts.claimed,gifts.receiver=? AS incoming,
     sender.handle AS sender,recipient.handle AS recipient FROM gifts
     JOIN users sender ON sender.id=gifts.giver JOIN users recipient ON recipient.id=gifts.receiver
     WHERE gifts.giver=? OR gifts.receiver=? ORDER BY gifts.id DESC LIMIT 50`,user,user,user);
   const pending=sql('SELECT COALESCE(SUM(amount),0) AS n FROM gifts WHERE receiver=? AND claimed=0',user).n;
   return send(res,200,{history:result,pending});
  }
  if(path==='/api/contacts'){
   return send(res,200,rows(`SELECT u.handle,c.owner=? AS outgoing,
      EXISTS(SELECT 1 FROM contacts AS reverse WHERE reverse.owner=u.id AND reverse.peer=?) AS incoming,
      EXISTS(SELECT 1 FROM contacts AS own WHERE own.owner=? AND own.peer=u.id) AS chosen
      FROM users u JOIN contacts c ON (c.owner=? OR c.peer=?) AND u.id=CASE WHEN c.owner=? THEN c.peer ELSE c.owner END
      GROUP BY u.id ORDER BY u.handle LIMIT 100`,user,user,user,user,user,user));
  }
  if(path==='/api/direct'){
   const peer=sql('SELECT id FROM users WHERE handle=?',handleName(url.searchParams.get('peer')))?.id;
   if(!peer||peer===user)problem(404,'Oyuncu bulunamadı.');
   const posts=rows(`SELECT p.id,p.author,u.handle,p.text,p.at FROM posts p JOIN users u ON u.id=p.author WHERE p.channel='direct'
     AND ((p.author=? AND p.peer=?) OR (p.author=? AND p.peer=?)) ORDER BY p.id DESC LIMIT 60`,user,peer,peer,user).reverse();
   return send(res,200,{posts:publicPosts(posts)});
  }
  problem(404,'Bulunamadı.');
 }
 if(req.method!=='POST')problem(405,'Yöntem desteklenmiyor.');
 const origin=req.headers.origin;
 if(origin){
  const expected=corsOrigin||((process.env.NODE_ENV==='production'?'https://':'http://')+req.headers.host);
  if(origin!==expected)problem(403,'İstek reddedildi.');
 }
 const data=await body(req);
 if(!data||typeof data!=='object'||Array.isArray(data))problem(400,'Geçersiz veri.');
 if(path==='/api/register'||path==='/api/login'){
  throttle('auth:'+req.socket.remoteAddress,12,60000);
  const identifier=typeof data.handle==='string'?data.handle.trim().toLowerCase():'';
  const emailLogin=path==='/api/login'&&identifier.includes('@');
  const handle=emailLogin
   ?(founderId&&founderEmail&&identifier===founderEmail?founderHandle:null)
   :handleName(data.handle);
  if(typeof data.password!=='string'||data.password.length<10||data.password.length>128)problem(400,'Şifre 10–128 karakter olmalı.');
  let row=handle?sql('SELECT * FROM users WHERE handle=?',handle):null;
  if(path==='/api/register'){
   if(row||handle===founderHandle)problem(409,'Bu kullanıcı adı kullanılıyor.');
   const salt=randomBytes(24).toString('hex');
   const password=(await derive(data.password,salt,64)).toString('hex');
   if(sql('SELECT id FROM users WHERE handle=?',handle))problem(409,'Bu kullanıcı adı kullanılıyor.');
   const inserted=run('INSERT INTO users(handle,salt,password) VALUES(?,?,?)',handle,salt,password);
   row={id:inserted.lastInsertRowid,save:null,revision:0};
  }else{
   const calculated=await derive(data.password,row?.salt||'missing-user-salt',64);
   if(!row||!timingSafeEqual(calculated,Buffer.from(row.password,'hex')))problem(401,'Giriş bilgileri yanlış.');
  }
  const newToken=randomBytes(32).toString('hex');
  const age=30*86400;
  run('DELETE FROM sessions WHERE expire<?',Date.now());
  if(token(req))run('DELETE FROM sessions WHERE token=?',hash(token(req)));
  run('INSERT INTO sessions(token,uid,expire) VALUES(?,?,?)',hash(newToken),row.id,Date.now()+age*1000);
  return send(res,200,{handle,save:row.save?JSON.parse(row.save):null,revision:row.revision,founder:Number(row.id)===founderId},{'set-cookie':setCookie(newToken,age,req)});
 }
 if(!user)problem(401,'Önce giriş yap.');
 throttle('user:'+user,45,60000);
 if(path==='/api/logout'){
  run('DELETE FROM sessions WHERE token=?',hash(token(req)));
  for(const c of clients)if(c.uid===user)c.res.end();
  return send(res,200,{ok:true},{'set-cookie':setCookie('',0,req)});
 }
 if(path==='/api/test-email'){
  if(user!==founderId)problem(403,'Bu alan kurucu test hesabına özel.');
  const email=typeof data.email==='string'?data.email.trim():'';
  if(email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))problem(400,'Geçerli bir e-posta adresi gir.');
  run('INSERT INTO private_test_contacts(uid,email) VALUES(?,?) ON CONFLICT(uid) DO UPDATE SET email=excluded.email',user,email);
  return send(res,200,{email},{'cache-control':'no-store'});
 }
 if(path==='/api/save'){
  validSave(data.save);
  const s=data.save;
  const revision=integer(data.revision);
  const vip=vipTier(integer(s.vipPoints));
  const result=run('UPDATE users SET save=?,revision=revision+1,xp=?,balance=?,vip=?,name=?,happy=?,achievements=? WHERE id=? AND revision=?',
    JSON.stringify(s),integer(s.xp,1e9),integer(s.cash+s.bank),vip,typeof s.name==='string'?s.name.slice(0,24):null,integer(s.happy,100),achievementPoints(s),user,revision);
  if(!result.changes)problem(409,'Başka cihazda daha yeni kayıt var. Yüklemek için tekrar giriş yap.');
  broadcast('rank');return send(res,200,{revision:revision+1});
 }
 if(path==='/api/charters'){
  if(user===founderId)problem(403,'Kurucu hesabı kiralama pazarına dahil değildir.');
  db.exec('BEGIN IMMEDIATE');
  let result;
  try{
   const account=sql('SELECT save,revision FROM users WHERE id=?',user);
   if(!account?.save||account.revision!==data.revision)problem(409,'Önce güncel bulut kaydını yükle.');
   const save=JSON.parse(account.save), now=Date.now();
   const listing=sql('SELECT * FROM charters WHERE id=?',integer(data.id));
   let delta=0;
   if(data.action==='list'){
    const offer=vehicles.find(v=>v[0]===data.model&&v[4]);
    const owned=offer&&Array.isArray(save.assets)&&save.assets.some(a=>a.page==='Araçlar'&&a.name===offer[0]);
    if(!owned||!Number.isSafeInteger(data.rate)||data.rate<100||data.rate>Math.floor(offer[1]*.005))problem(400,'Araç veya günlük kira tutarı geçersiz.');
    const changed=run(`INSERT INTO charters(owner,model,rate) VALUES(?,?,?)
      ON CONFLICT(owner,model) DO UPDATE SET rate=excluded.rate WHERE expires<=? AND claimed=1`,user,offer[0],data.rate,now);
    if(!changed.changes)problem(409,'Kiralama bitmeden veya kazanç alınmadan ilan değiştirilemez.');
   }else if(data.action==='remove'){
    if(!listing||listing.owner!==user||listing.expires>now||!listing.claimed)problem(409,'İlan şu anda kaldırılamaz.');
    run('DELETE FROM charters WHERE id=?',listing.id);
   }else if(data.action==='book'){
    if(!listing||listing.owner===user||listing.expires>now||!listing.claimed||save.cash<listing.rate)problem(409,'İlan uygun değil veya bakiye yetersiz.');
    const source=sql('SELECT save FROM users WHERE id=?',listing.owner);
    if(!JSON.parse(source?.save||'null')?.assets?.some(a=>a.page==='Araçlar'&&a.name===listing.model))problem(409,'Araç artık kiralanamıyor.');
    run('UPDATE charters SET renter=?,expires=?,claimed=0 WHERE id=?',user,now+86400000,listing.id);
    delta=-listing.rate;
   }else if(data.action==='collect'){
    if(!listing||listing.owner!==user||listing.claimed)problem(409,'Alınacak kazanç yok.');
    run('UPDATE charters SET claimed=1 WHERE id=?',listing.id);delta=listing.rate;
   }else problem(400,'Geçersiz kiralama işlemi.');
   const revision=account.revision+1;
   const next={...save,cash:save.cash+delta,ledger:{...save.ledger}};
   if(delta){const key=delta<0?'spent':'earned';next.ledger[key]=(next.ledger[key]||0)+Math.abs(delta);}
   run('UPDATE users SET save=?,revision=?,balance=? WHERE id=?',JSON.stringify(next),revision,integer(next.cash+next.bank),user);
   result={save:next,revision,delta};
   db.exec('COMMIT');
  }catch(error){db.exec('ROLLBACK');throw error}
  return send(res,200,result);
 }
 if(path==='/api/gifts'||path==='/api/gifts/claim'){
  if(user===founderId)problem(403,'Kurucu hesabı hediye sistemine dahil değildir.');
  const giving=path==='/api/gifts';
  const stamp=Math.floor(Date.now()/86400000);
  const amount=data.amount;
  const peer=giving?sql('SELECT id FROM users WHERE handle=?',handleName(data.peer))?.id:null;
  if(giving&&(!peer||peer===user||peer===founderId||
    !sql('SELECT 1 FROM contacts WHERE owner=? AND peer=?',user,peer)||
    !sql('SELECT 1 FROM contacts WHERE owner=? AND peer=?',peer,user)))problem(403,'Karşılıklı arkadaşlık gerekli.');
  if(giving&&(!Number.isInteger(amount)||amount<10||amount>100))problem(400,'Hediye 10–100 ₺ oyun parası olmalı.');
  db.exec('BEGIN IMMEDIATE');
  let next,delta,revision;
  try{
   const row=sql('SELECT save,revision FROM users WHERE id=?',user);
   if(!row?.save||row.revision!==data.revision)problem(409,'Önce güncel bulut kaydını yükle.');
   const save=JSON.parse(row.save);
   if(giving){
    const daily=sql('SELECT COALESCE(SUM(amount),0) AS n FROM gifts WHERE giver=? AND day=?',user,stamp).n;
    if(amount+daily>250)problem(409,'Günlük hediye sınırı 250 ₺.');
    if(save.cash<amount)problem(409,'Yetersiz oyun bakiyesi.');
    run('INSERT INTO gifts(giver,receiver,amount,day) VALUES(?,?,?,?)',user,peer,amount,stamp);
    delta=-amount;
   }else{
    delta=sql('SELECT COALESCE(SUM(amount),0) AS n FROM gifts WHERE receiver=? AND claimed=0',user).n;
    if(!delta)problem(409,'Bekleyen hediye yok.');
    run('UPDATE gifts SET claimed=1 WHERE receiver=? AND claimed=0',user);
   }
   next={...save,cash:save.cash+delta};revision=row.revision+1;
   run('UPDATE users SET save=?,revision=?,balance=? WHERE id=?',JSON.stringify(next),revision,integer(next.cash+next.bank),user);
   db.exec('COMMIT');
  }catch(error){db.exec('ROLLBACK');throw error}
  broadcast('gifts',[user,peer]);broadcast('rank');
  return send(res,200,{save:next,revision,delta});
 }
 if(path==='/api/rewards'){
  db.exec('BEGIN IMMEDIATE');
  try{
   const row=sql('SELECT save,revision FROM users WHERE id=?',user);
   const rewards=rows('SELECT diamonds FROM rewards WHERE uid=? AND claimed=0',user);
   const diamonds=rewards.reduce((sum,reward)=>sum+reward.diamonds,0);
   if(!row?.save||!diamonds)problem(409,'Teslim alınacak ödül yok.');
   const save=JSON.parse(row.save);
   save.diamonds=integer(save.diamonds)+diamonds;
   run('UPDATE users SET save=?,revision=revision+1 WHERE id=?',JSON.stringify(save),user);
   run('UPDATE rewards SET claimed=1 WHERE uid=? AND claimed=0',user);
   db.exec('COMMIT');
   return send(res,200,{save,revision:row.revision+1,diamonds});
  }catch(error){db.exec('ROLLBACK');throw error}
 }
 if(path==='/api/contacts'){
  const target=sql('SELECT id FROM users WHERE handle=?',handleName(data.handle))?.id;
  if(!target||target===user)problem(404,'Oyuncu bulunamadı.');
  if(data.remove)run('DELETE FROM contacts WHERE owner=? AND peer=?',user,target);
  else{
   if(sql('SELECT COUNT(*) AS n FROM contacts WHERE owner=?',user).n>=100)problem(409,'Rehber dolu.');
   run('INSERT OR IGNORE INTO contacts(owner,peer) VALUES(?,?)',user,target);
  }
  broadcast('contacts',[user,target]);return send(res,200,{ok:true});
 }
 if(['/api/world','/api/feed','/api/direct'].includes(path)){
  throttle('post:'+user,12,60000);
  const channel=path.split('/').at(-1);
  const message=typeof data.text==='string'?data.text.trim():'';
  if(!message||message.length>400)problem(400,'Mesaj 1–400 karakter olmalı.');
  let peer=null;
  if(channel==='direct'){
   peer=sql('SELECT id FROM users WHERE handle=?',handleName(data.peer))?.id;
   if(!peer||peer===user||!sql('SELECT 1 FROM contacts WHERE owner=? AND peer=?',user,peer)||
      !sql('SELECT 1 FROM contacts WHERE owner=? AND peer=?',peer,user))problem(403,'Özel mesaj için karşılıklı arkadaşlık gerekli.');
  }
  run('INSERT INTO posts(author,peer,channel,text,at) VALUES(?,?,?,?,?)',user,peer,channel,filterChat(message),Date.now());
  broadcast(channel,[user,peer]);return send(res,201,{ok:true});
 }
 problem(404,'Bulunamadı.');
}

const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8',
 '.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json','.mp3':'audio/mpeg'};
const server=createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');
  const path=decodeURIComponent(url.pathname);
  if(path.startsWith('/api/'))return await api(req,res,path,url);
  if(req.method!=='GET'&&req.method!=='HEAD')return send(res,405,{error:'Yöntem desteklenmiyor.'});
  const file=resolve(webRoot,'.'+(path==='/'?'/index.html':path));
  if(!file.startsWith(webRoot+sep)||!types[extname(file)])return send(res,404,{error:'Bulunamadı.'});
  const stat=statSync(file,{throwIfNoEntry:false});
  if(!stat?.isFile())return send(res,404,{error:'Bulunamadı.'});
  res.writeHead(200,{'content-type':types[extname(file)],'content-length':stat.size,'x-content-type-options':'nosniff',
   'cache-control':path==='/'?'no-cache':'public,max-age=300'});
  if(req.method==='HEAD')res.end();else createReadStream(file).pipe(res);
 }catch(error){
  if(res.headersSent){res.end();return}
  if(!error.status)console.error(error);
  send(res,error.status||500,{error:error.status?error.message:'Sunucu hatası.'});
 }
});
server.listen(Number(process.env.PORT)||3000,'0.0.0.0');
