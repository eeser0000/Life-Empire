import {createServer} from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {createHash,randomBytes,scrypt,timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';
import {mkdirSync,createReadStream,statSync} from 'node:fs';
import {dirname,resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';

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
 CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, uid INTEGER NOT NULL, expire INTEGER NOT NULL);
 CREATE TABLE IF NOT EXISTS posts(id INTEGER PRIMARY KEY AUTOINCREMENT, author INTEGER NOT NULL, peer INTEGER, channel TEXT NOT NULL, text TEXT NOT NULL, at INTEGER NOT NULL);
 CREATE INDEX IF NOT EXISTS post_channel ON posts(channel,id);
 CREATE TABLE IF NOT EXISTS contacts(owner INTEGER NOT NULL, peer INTEGER NOT NULL, PRIMARY KEY(owner,peer));
`);
const sql=(q,...args)=>db.prepare(q).get(...args);
const rows=(q,...args)=>db.prepare(q).all(...args);
const run=(q,...args)=>db.prepare(q).run(...args);
const hash=value=>createHash('sha256').update(value).digest('hex');
const token=req=>(req.headers.cookie||'').match(/(?:^|;\s*)life_session=([a-f0-9]{64})(?:;|$)/)?.[1];
const uid=req=>{const t=token(req);return t?sql('SELECT uid FROM sessions WHERE token=? AND expire>?',hash(t),Date.now())?.uid:null};
const clients=new Set();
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
function broadcast(channel,people=[]){
 const count=channel==='world'?Number(sql("SELECT COALESCE(MAX(id),0) AS version,COUNT(*) AS count FROM posts WHERE channel='world'").count):null;
 for(const client of clients){
  if(channel==='world'||channel==='feed'||people.includes(client.uid)){
   if(client.res.writableLength>64000){client.res.end();continue}
   client.res.write('data: '+JSON.stringify({channel,count})+'\n\n');
  }
 }
}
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
 if(req.method==='GET'){
  if(path==='/api/health')return send(res,200,{online:true});
  if(path==='/api/me'){
   const me=user&&sql('SELECT handle,save,revision FROM users WHERE id=?',user);
   return send(res,200,{handle:me?.handle??null,save:me?.save?JSON.parse(me.save):null,revision:me?.revision??0});
  }
  if(path==='/api/leaderboard'){
   const metric={xp:'xp',vip:'vip',balance:'balance'}[url.searchParams.get('sort')]||'xp';
   return send(res,200,rows('SELECT handle,name,xp,vip,balance FROM users WHERE revision>0 ORDER BY '+metric+' DESC,xp DESC,id LIMIT 40'));
  }
  if(path==='/api/events'){
   if(clients.size>=220)return send(res,503,{error:'Sohbet yoğun.'});
   res.writeHead(200,{'content-type':'text/event-stream','cache-control':'no-store','x-accel-buffering':'no'});
   const client={uid:user,res};clients.add(client);
   res.write('data: '+JSON.stringify({channel:'world',count:sql("SELECT COUNT(*) AS count FROM posts WHERE channel='world'").count})+'\n\n');
   const timer=setInterval(()=>res.write(': açık\n\n'),20000);
   res.on('close',()=>{clearInterval(timer);clients.delete(client)});return;
  }
  if(path==='/api/world'||path==='/api/feed'){
   const channel=path.endsWith('world')?'world':'feed';
   const posts=rows('SELECT p.id,u.handle,p.text,p.at FROM posts p JOIN users u ON u.id=p.author WHERE p.channel=? ORDER BY p.id DESC LIMIT 60',channel).reverse();
   return send(res,200,{posts,count:sql('SELECT COUNT(*) AS count FROM posts WHERE channel=?',channel).count});
  }
  if(!user)problem(401,'Önce giriş yap.');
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
   const posts=rows(`SELECT p.id,u.handle,p.text,p.at FROM posts p JOIN users u ON u.id=p.author WHERE p.channel='direct'
     AND ((p.author=? AND p.peer=?) OR (p.author=? AND p.peer=?)) ORDER BY p.id DESC LIMIT 60`,user,peer,peer,user).reverse();
   return send(res,200,{posts});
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
  const handle=handleName(data.handle);
  if(typeof data.password!=='string'||data.password.length<10||data.password.length>128)problem(400,'Şifre 10–128 karakter olmalı.');
  let row=sql('SELECT * FROM users WHERE handle=?',handle);
  if(path==='/api/register'){
   if(row)problem(409,'Bu kullanıcı adı kullanılıyor.');
   const salt=randomBytes(24).toString('hex');
   const password=(await derive(data.password,salt,64)).toString('hex');
   if(sql('SELECT id FROM users WHERE handle=?',handle))problem(409,'Bu kullanıcı adı kullanılıyor.');
   const inserted=run('INSERT INTO users(handle,salt,password) VALUES(?,?,?)',handle,salt,password);
   row={id:inserted.lastInsertRowid,save:null,revision:0};
  }else{
   const calculated=await derive(data.password,row?.salt||'missing-user-salt',64);
   if(!row||!timingSafeEqual(calculated,Buffer.from(row.password,'hex')))problem(401,'Kullanıcı adı veya şifre yanlış.');
  }
  const newToken=randomBytes(32).toString('hex');
  const age=30*86400;
  run('DELETE FROM sessions WHERE expire<?',Date.now());
  if(token(req))run('DELETE FROM sessions WHERE token=?',hash(token(req)));
  run('INSERT INTO sessions(token,uid,expire) VALUES(?,?,?)',hash(newToken),row.id,Date.now()+age*1000);
  return send(res,200,{handle,save:row.save?JSON.parse(row.save):null,revision:row.revision},{'set-cookie':setCookie(newToken,age,req)});
 }
 if(!user)problem(401,'Önce giriş yap.');
 throttle('user:'+user,45,60000);
 if(path==='/api/logout'){
  run('DELETE FROM sessions WHERE token=?',hash(token(req)));
  for(const c of clients)if(c.uid===user)c.res.end();
  return send(res,200,{ok:true},{'set-cookie':setCookie('',0,req)});
 }
 if(path==='/api/save'){
  validSave(data.save);
  const s=data.save;
  const revision=integer(data.revision);
  const vip=[5,15,35,70,125].filter(n=>integer(s.vipPoints)>=n).length;
  const result=run('UPDATE users SET save=?,revision=revision+1,xp=?,balance=?,vip=?,name=? WHERE id=? AND revision=?',
    JSON.stringify(s),integer(s.xp,1e9),integer(s.cash+s.bank),vip,typeof s.name==='string'?s.name.slice(0,24):null,user,revision);
  if(!result.changes)problem(409,'Başka cihazda daha yeni kayıt var. Yüklemek için tekrar giriş yap.');
  return send(res,200,{revision:revision+1});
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
  run('INSERT INTO posts(author,peer,channel,text,at) VALUES(?,?,?,?,?)',user,peer,channel,message,Date.now());
  broadcast(channel,[user,peer]);return send(res,201,{ok:true});
 }
 problem(404,'Bulunamadı.');
}

const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8',
 '.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.png':'image/png','.json':'application/json'};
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
