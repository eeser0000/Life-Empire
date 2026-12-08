import {filterChat} from './chat-filter.js?v=vip1';
import {achievementPoints} from './world.js?v=island1';
import {levelFor} from './future.js?v=wave1';
import React from 'https://esm.sh/react@18.3.1';
const e=React.createElement;
async function api(path,data){
 const result=await fetch('./api/'+path,data===undefined?undefined:{
  method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),
 });
 if(!result.headers.get('content-type')?.includes('application/json'))throw new Error('Çevrimiçi sunucu bu yayında etkin değil.');
 const response=await result.json();
 if(!result.ok)throw new Error(response.error||'Bağlantı kurulamadı.');
 return response;
}
export function useCommunity(){
 const [me,Me]=React.useState({handle:null}),[status,Status]=React.useState('checking');
 const [event,Event]=React.useState(null),[count,Count]=React.useState(0);
 React.useEffect(()=>{
  let active=true;
  api('me').then(value=>{if(active){Me(value);Status('online')}}).catch(()=>{if(active)Status('offline')});
  return ()=>{active=false};
 },[]);
 React.useEffect(()=>{
  if(status!=='online')return;
  const stream=new EventSource('./api/events');
  stream.onmessage=message=>{
    const value=JSON.parse(message.data);
    if(value.count!=null)Count(value.count);
    Event(value);
  };
  return ()=>stream.close();
 },[status,me.handle]);
 return {me,Me,status,event,count,api};
}
function TestEmail({local=false}){
 const storageKey='life-local-test-email';
 const [email,Email]=React.useState(''),[status,Status]=React.useState(''),[busy,Busy]=React.useState(true);
 React.useEffect(()=>{
  if(local){
   try{Email(localStorage.getItem(storageKey)||'')}catch{Status('Tarayıcı kaydına erişilemiyor.')}
   Busy(false);return;
  }
  let active=true;
  api('test-email').then(data=>{if(active)Email(data.email||'')})
   .catch(error=>{if(active)Status(error.message)}).finally(()=>{if(active)Busy(false)});
  return ()=>{active=false};
 },[]);
 async function save(event){
  event.preventDefault();
  Busy(true);Status('');
  try{
   if(local){
    const value=email.trim();
    localStorage.setItem(storageKey,value);
    Email(value);Status('Test adresi bu tarayıcıda kaydedildi.');
   }else{
    const result=await api('test-email',{email});
    Email(result.email);Status('Test adresi kaydedildi.');
   }
  }catch(error){Status(error.message)}finally{Busy(false)}
 }
 return e('form',{className:'exp-buttons',onSubmit:save},
  e('label',{htmlFor:'test-email'},local?'Bu cihazdaki test e-postası':'Kurucu test e-postası'),
  e('input',{id:'test-email',type:'email',autoComplete:'email',required:true,maxLength:254,value:email,onChange:event=>Email(event.target.value)}),
  e('button',{type:'submit',disabled:busy},'Test adresini kaydet'),
  status&&e('p',{role:'status'},status));
}
export function Accounts({community,s,restore}){
 const [handle,Handle]=React.useState(''),[password,Password]=React.useState(''),[note,Note]=React.useState('');
 const [busy,Busy]=React.useState(false);
 const {me,Me,status}=community;
 const attempt=operation=>async ()=>{
   if(busy)return;
   Busy(true);Note('');
   try{await operation()}catch(error){Note(error.message)}finally{Busy(false)}
 };
 return e('article',{className:'modulecard account-panel'},
   e('h3',null,'Oyuncu Hesabı'),
   status==='offline'?e('p',null,'Çevrimiçi sunucu bu yayında etkin değil. Yerel kayıt bu cihazda otomatik tutulur.'):
   status==='checking'?e('p',null,'Sunucu kontrol ediliyor…'):
   me.handle?e('div',{className:'exp-buttons'},
    e('strong',null,'@'+me.handle),
    e('button',{disabled:busy,onClick:attempt(async()=>{
      const result=await api('save',{save:s,revision:me.revision});
      Me({...me,revision:result.revision,save:s});Note('Bulut kaydı güncellendi.');
    })},'Buluta kaydet'),
    e('button',{disabled:busy,onClick:attempt(async()=>{
      const latest=await api('me');
      if(!latest.save){Note('Bu hesapta henüz bulut kaydı yok.');return}
      if(restore(latest.save)){Me(latest);Note('Bulut kaydı yüklendi.');}
    })},'Bulut kaydını yükle'),
    e('button',{disabled:busy,onClick:attempt(async()=>{await api('logout',{});Me({handle:null});Note('Oturum kapandı.')})},'Çıkış yap')):
   e('form',{className:'exp-buttons',onSubmit:async ev=>{
      ev.preventDefault();
      const path=ev.nativeEvent.submitter?.value==='register'?'register':'login';
      await attempt(async()=>{Me(await api(path,{handle,password}));Password('');Note('Oturum açıldı.')})();
    }},
    e('input',{value:handle,onChange:x=>Handle(x.target.value),minLength:3,maxLength:254,required:true,placeholder:'Kullanıcı adı veya kurucu e-postası','aria-label':'Kullanıcı adı veya kurucu e-postası',autoComplete:'username'}),
    e('input',{value:password,onChange:x=>Password(x.target.value),type:'password',minLength:10,maxLength:128,required:true,placeholder:'Şifre','aria-label':'Şifre',autoComplete:'current-password'}),
    e('button',{type:'submit',value:'login',disabled:busy},'Giriş yap'),
    e('button',{type:'submit',value:'register',disabled:busy},'Hesap aç')),
   status==='offline'&&e(TestEmail,{key:'local-test-email',local:true}),
   status==='online'&&me.founder&&e(TestEmail,{key:me.handle}),
   note&&e('p',{role:'status'},note));
}
export function CommunityPage({page,community,openAccount,restore,s,addFriendBonus,initialRank='xp'}){
 const [messages,Messages]=React.useState([]),[contacts,Contacts]=React.useState([]),[draft,Draft]=React.useState('');
 const [handle,Handle]=React.useState(''),[peer,Peer]=React.useState(''),[err,ErrorText]=React.useState('');
 const [giftAmount,GiftAmount]=React.useState(25),[gifts,Gifts]=React.useState({history:[],pending:0});
 const [rank,Rank]=React.useState(initialRank),[board,Board]=React.useState([]),[busy,Busy]=React.useState(false),[rewards,Rewards]=React.useState([]);
 const {me,event,status,count}=community;
 const channel=page==='Küresel Sohbet'?'world':page==='Empire Akış'?'feed':'direct';
 const directory=page==='Rehber'||channel==='direct';
 React.useEffect(()=>{
   if(status!=='online')return;
   let alive=true;
   async function refresh(){
     try{
       if(page==='Liderlik'){
         const value=await api('leaderboard?sort='+rank);
         if(alive)Board(value);
         if(me.handle){
           const list=await api('rewards');
           if(alive)Rewards(list);
         }
       }else if(directory&&me.handle){
         const value=await api('contacts');
         if(alive){
           Contacts(value);
           value.filter(friend=>friend.incoming&&friend.chosen).forEach(friend=>addFriendBonus?.(friend.handle));
         }
         if(page==='Hediye'){
           const value=await api('gifts');
           if(alive)Gifts(value);
         }
       }
       if(page!=='Hediye'&&(channel!=='direct'||(peer&&directory&&me.handle))){
         const suffix=channel==='direct'?'?peer='+encodeURIComponent(peer):'';
         const value=await api(channel+suffix);
         if(alive)Messages(value.posts);
       }
     }catch(error){if(alive)ErrorText(error.message)}
   }
   refresh();return ()=>{alive=false};
 },[page,channel,directory,status,me.handle,peer,rank,event]);
 async function submit(operation){
   if(busy)return;
   Busy(true);ErrorText('');
   try{await operation()}catch(error){ErrorText(error.message)}finally{Busy(false)}
 }
 if(page==='Hediye'&&status==='online'&&me.handle){
  const friends=contacts.filter(friend=>friend.incoming&&friend.chosen);
  async function sendGift(claim=false){
   const saved=await api('save',{save:s,revision:me.revision});
   community.Me({...me,revision:saved.revision,save:s});
   const result=await api(claim?'gifts/claim':'gifts',{revision:saved.revision,peer,amount:giftAmount});
   if(restore(result.save))community.Me({...me,revision:result.revision,save:result.save});
   Gifts(await api('gifts'));
  }
  return e('div',{className:'community-panel'},
    e('p',null,'Karşılıklı arkadaşlarına 10–100 ₺ oyun parası gönderebilirsin. Günlük sınır 250 ₺.'),
    e('select',{'aria-label':'Hediye alıcısı',value:peer,onChange:x=>Peer(x.target.value)},e('option',{value:''},'Arkadaş seç'),
      friends.map(friend=>e('option',{key:friend.handle,value:friend.handle},'@'+friend.handle))),
    e('label',null,giftAmount+' ₺',e('input',{type:'range',min:10,max:100,value:giftAmount,onChange:x=>GiftAmount(Number(x.target.value)),'aria-label':'Hediye tutarı'})),
    e('button',{disabled:busy||!peer,onClick:()=>submit(()=>sendGift())},'Oyun parası gönder'),
    e('button',{disabled:busy||gifts.pending<=0,onClick:()=>submit(()=>sendGift(true))},'Hediyeleri al · '+gifts.pending+' ₺'),
    ...gifts.history.map(item=>e('p',{key:item.id},(item.incoming?'@'+item.sender+' → sen':'Sen → @'+item.recipient)+' · '+item.amount+' ₺'+(item.incoming&&!item.claimed?' · Bekliyor':''))),
    err&&e('p',{role:'status'},err));
 }
 if(status!=='online'&&page!=='Liderlik')return e('section',{className:'life-actions'},e('p',null,status==='checking'?'Bağlanıyor…':'Çevrimiçi sunucu bu yayında etkin değil.'));
 if(page==='Liderlik')return e('div',{className:'rank-room'},
  e('div',{className:'rank-heading'},e('span',{'aria-hidden':true},'♛'),e('div',null,e('h2',null,'Liderlik Sarayı'),e('p',null,status==='online'?'Canlı sıralama · İlk 100':'Kişisel istatistikler · Canlı sunucu kapalı'))),
  e('div',{className:'finTabs'},[['xp','XP','✦'],['vip','VIP','♛'],['balance','Toplam para','₺'],['achievements','Başarım','★'],['help','Yardımlaşma',null]].map(([id,label,icon])=>
    e('button',{key:id,className:rank===id?'selected':'',onClick:()=>Rank(id)},e('span',{className:'rank-category-icon','aria-hidden':true},icon??e('svg',{viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinecap:'round',strokeLinejoin:'round'},e('path',{d:'M12 13.5 7.7 9.2C4.8 6.2 9 3 12 6.4c3-3.4 7.2-.2 4.3 2.8z M2 15h4l2 1.5h4l2 2-1 1H8l-3-2H2m12 1 4-3 4-1-5 6.5H9'}))),label))),
  e('p',null,'Her dalda haftalık ödüller · 1. sıra 300 elmas · 2. sıra 200 elmas · 3. sıra 120 elmas.'),
  rewards.some(reward=>!reward.claimed)&&e('button',{disabled:busy,onClick:()=>submit(async()=>{
    const saved=await api('save',{save:s,revision:me.revision});
    community.Me({...me,revision:saved.revision,save:s});
    const result=await api('rewards',{});
    if(restore(result.save)){
      community.Me({...me,revision:result.revision,save:result.save});
      Rewards(await api('rewards'));
    }
  })},'Bekleyen elmas ödüllerini al'),
  err&&e('p',{role:'status'},err),
  e('div',{className:'rank-list'},board.length?board.map((row,i)=>e('article',{className:'rank-row rank-'+(i+1),key:row.handle},
    e('b',null,i<3?['♛','◆','▲'][i]:'#'+(i+1)),
    e('div',null,e('strong',null,row.name||'@'+row.handle),e('small',null,'Seviye '+(levelFor(row.xp).level)+' · VIP '+row.vip)),
    e('span',null,rank==='balance'?row.balance.toLocaleString('tr-TR')+' ₺':rank==='vip'?row.vip+' VIP':rank==='achievements'?row.achievements+' puan':rank==='help'?row.help+' oyuncu':row.xp+' XP'),
    e('small',null,row.prize+' elmas'))):e('article',{className:'rank-row'},
    e('b',null,'—'),e('strong',null,s.name||'Oyuncu'),e('span',null,rank==='achievements'?achievementPoints(s)+' puan':rank==='help'?'Çevrimiçi bağlantı gerekli':s.xp+' XP'))));
 const friendRows=directory&&me.handle&&e('div',{className:'contact-list'},
   contacts.map(friend=>e('div',{key:friend.handle,className:'objective'},
      e('strong',null,'@'+friend.handle),
      friend.incoming&&friend.chosen?e('button',{onClick:()=>{Messages([]);Peer(friend.handle)}},'Sohbet'):
      friend.incoming?e('button',{onClick:()=>submit(()=>api('contacts',{handle:friend.handle}))},'Kabul et'):
      e('small',null,'İstek bekliyor'))));
 return e('div',{className:'community-panel'},
   channel==='world'&&e('div',{className:'life-actions'},e('strong',null,count.toLocaleString('tr-TR')+' mesaj')),
   !me.handle&&e('button',{onClick:openAccount},'Mesajlaşmak için giriş yap'),
   page==='Rehber'&&me.handle&&e('form',{className:'exp-buttons',onSubmit:ev=>{
      ev.preventDefault();submit(async()=>{await api('contacts',{handle});Handle('')});
   }},e('input',{value:handle,onChange:x=>Handle(x.target.value),placeholder:'Oyuncu kullanıcı adı','aria-label':'Oyuncu kullanıcı adı',required:true}),
    e('button',{type:'submit',disabled:busy},'Arkadaş ekle')),
   friendRows,
   (channel!=='direct'||peer)&&e('div',{className:'chat-log'},peer&&e('h3',null,'@'+peer),
     messages.length?messages.map(message=>e('div',{key:message.id,className:message.handle===me.handle?'chat-line own':'chat-line'},
       e('b',{className:message.founder?'founder-tag':undefined},'@'+message.handle,message.founder?' ✓ Kurucu':''),e('p',null,filterChat(message.text)))):e('p',null,'Henüz mesaj yok.')),
   me.handle&&(channel!=='direct'||peer)&&e('form',{className:'chat-send',onSubmit:ev=>{
     ev.preventDefault();submit(async()=>{await api(channel,{text:filterChat(draft),peer});Draft('')});
   }},e('input',{value:draft,onChange:x=>Draft(x.target.value),maxLength:400,required:true,
     'aria-label':'Mesaj',placeholder:channel==='feed'?'Gönderi yaz':'Mesaj yaz'}),
     e('button',{type:'submit',disabled:busy||!draft.trim()},channel==='feed'?'Paylaş':'Gönder')),
   err&&e('p',{role:'status'},err));
}

export function CharterMarket({community,s,restore,vehicles}){
 const {api,me,status}=community;
 const [list,List]=React.useState([]),[notice,Notice]=React.useState(''),[busy,Busy]=React.useState(false);
 const [choice,Choice]=React.useState(''),[rate,Rate]=React.useState(100);
 const owned=vehicles.filter(row=>row[4]&&s.assets?.some(a=>a.page==='Araçlar'&&a.name===row[0]));
 const model=owned.find(row=>row[0]===choice)||owned[0];
 React.useEffect(()=>{
   if(status!=='online'||!me.handle)return;
   let alive=true;
   api('charters').then(rows=>{if(alive)List(rows)}).catch(error=>{if(alive)Notice(error.message)});
   return ()=>{alive=false};
 },[status,me.handle,me.revision]);
 async function submit(data){
   if(busy)return;
   Busy(true);Notice('');
   try{
    const saved=await api('save',{save:s,revision:me.revision});
    community.Me({...me,save:s,revision:saved.revision});
    const result=await api('charters',{...data,revision:saved.revision});
    if(restore(result.save))community.Me({...me,save:result.save,revision:result.revision});
    Notice(data.action==='book'?'Araç 24 saatliğine ayrıldı.':'Kiralama işlemi tamamlandı.');
   }catch(error){Notice(error.message)}finally{Busy(false)}
 }
 const money=n=>n.toLocaleString('tr-TR')+' ₺';
 return e('section',{className:'life-actions glass charter-market'},
   e('h3',null,'Uçak ve tekne kiralama'),
   status!=='online'?e('p',null,'Kiralama pazarı için çevrimiçi sunucu gerekir.'):
   !me.handle?e('p',null,'Pazarı açmak için Ayarlar’dan giriş yap.'):
   e(React.Fragment,null,
    model&&e('div',{className:'exp-buttons'},
     e('select',{'aria-label':'Kiralanacak araç',value:model[0],onChange:x=>{Choice(x.target.value);Rate(100)}},
       owned.map(row=>e('option',{key:row[0]},row[0]))),
     e('label',null,'Günlük kira · '+money(rate),e('input',{type:'range',min:100,max:Math.floor(model[1]*.005),step:10,value:rate,onChange:x=>Rate(Number(x.target.value))})),
     e('button',{disabled:busy,onClick:()=>submit({action:'list',model:model[0],rate})},'İlan ver')),
    list.length===0&&e('p',null,'Henüz kiralama ilanı yok.'),
    list.map(item=>e('div',{className:'exp-buttons',key:item.id},
     e('span',null,item.model+' · @'+item.handle+' · '+money(item.rate)),
     item.mine&&item.receivable>0?e('button',{disabled:busy,onClick:()=>submit({action:'collect',id:item.id})},'Kazancı al'):
     item.expires>Date.now()?e('span',null,item.booked?'Rezervasyonun aktif':'Araç rezerve edildi'):
     e('button',{disabled:busy||(!item.mine&&s.cash<item.rate),onClick:()=>submit({action:item.mine?'remove':'book',id:item.id})},item.mine?'İlanı kaldır':'24 saat kirala')))),
   notice&&e('p',{role:'status'},notice));
}
