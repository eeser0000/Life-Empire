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
    e('input',{value:handle,onChange:x=>Handle(x.target.value),minLength:3,maxLength:20,required:true,placeholder:'Hesap kullanıcı adı','aria-label':'Hesap kullanıcı adı',autoComplete:'username'}),
    e('input',{value:password,onChange:x=>Password(x.target.value),type:'password',minLength:10,maxLength:128,required:true,placeholder:'Şifre','aria-label':'Şifre',autoComplete:'current-password'}),
    e('button',{type:'submit',value:'login',disabled:busy},'Giriş yap'),
    e('button',{type:'submit',value:'register',disabled:busy},'Hesap aç')),
   note&&e('p',{role:'status'},note));
}
export function CommunityPage({page,community,openAccount,restore,s}){
 const [messages,Messages]=React.useState([]),[contacts,Contacts]=React.useState([]),[draft,Draft]=React.useState('');
 const [handle,Handle]=React.useState(''),[peer,Peer]=React.useState(''),[err,ErrorText]=React.useState('');
 const [rank,Rank]=React.useState('xp'),[board,Board]=React.useState([]),[busy,Busy]=React.useState(false),[rewards,Rewards]=React.useState([]);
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
         if(alive)Contacts(value);
       }
       if(channel!=='direct'||(peer&&directory&&me.handle)){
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
 if(status!=='online')return e('section',{className:'life-actions'},e('p',null,status==='checking'?'Bağlanıyor…':'Çevrimiçi sunucu bu yayında etkin değil.'));
 if(page==='Liderlik')return e('div',{className:'exp-table'},
  e('div',{className:'finTabs'},[['xp','XP'],['vip','VIP'],['balance','Toplam para']].map(([id,label])=>
    e('button',{key:id,className:rank===id?'selected':'',onClick:()=>Rank(id)},label))),
  e('p',null,'Haftalık XP, VIP ve para sıralamasında her grubun ilk 100 oyuncusu elmas kazanır.'),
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
  e('table',null,e('thead',null,e('tr',null,...['#','Oyuncu','Seviye','XP','VIP','Para','Elmas ödülü'].map(text=>e('th',{key:text},text)))),
    e('tbody',null,board.map((row,i)=>e('tr',{key:row.handle},...[i+1,row.name||'@'+row.handle,1+Math.floor(row.xp/20),row.xp,row.vip,row.balance.toLocaleString('tr-TR')+' ₺',row.prize].map((value,j)=>e('td',{key:j},value)))))));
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
       e('b',{className:message.founder?'founder-tag':undefined},'@'+message.handle,message.founder?' ✓ Kurucu':''),e('p',null,message.text))):e('p',null,'Henüz mesaj yok.')),
   me.handle&&(channel!=='direct'||peer)&&e('form',{className:'chat-send',onSubmit:ev=>{
     ev.preventDefault();submit(async()=>{await api(channel,{text:draft,peer});Draft('')});
   }},e('input',{value:draft,onChange:x=>Draft(x.target.value),maxLength:400,required:true,
     'aria-label':'Mesaj',placeholder:channel==='feed'?'Gönderi yaz':'Mesaj yaz'}),
     e('button',{type:'submit',disabled:busy||!draft.trim()},channel==='feed'?'Paylaş':'Gönder')),
   err&&e('p',{role:'status'},err));
}
