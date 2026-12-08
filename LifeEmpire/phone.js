import React from 'https://esm.sh/react@18.3.1';
const e=React.createElement;
export function PhoneHome({s,owned,apps,ico,open,shop}){
 const [filter,Filter]=React.useState('');
 const rows=apps.filter(([label])=>label.toLocaleLowerCase('tr').includes(filter.toLocaleLowerCase('tr')));
 const quick=['Rehber','Küresel Sohbet','Özel Mesaj','Bildirimler'];
 const now=new Intl.DateTimeFormat('tr-TR',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Istanbul'}).format(new Date());
 return e('div',{className:'device-home'},
  e('div',{className:'device-status'},e('span',null,now),e('b',null,'LIFE Mobile'),e('span',{className:'device-indicators','aria-label':'Şebeke tam, pil dolu'},'▂▄▆',e('i',{className:'device-battery'}))),
  e('div',{className:'device-hero'},e('div',null,e('small',null,(s.city||'İstanbul')+' · Gün '+s.day),e('h2',null,owned.name)),
    e('button',{onClick:shop},'Cihaz mağazası')),
  e('input',{type:'search','aria-label':'Uygulama ara',placeholder:'Uygulama ara',value:filter,onChange:x=>Filter(x.target.value)}),
  e('div',{className:'device-apps'},!rows.length&&e('p',{className:'device-empty'},'Uygulama bulunamadı.'),rows.map(([label,page,key])=>e('button',{className:'device-app',key:label,onClick:()=>open(page,true)},
    e('span',{className:'device-app-icon','data-tone':key},ico(key)),
    e('span',null,label)))),

  !filter&&e('aside',{className:'device-overview'},e('div',null,e('strong',null,'Cüzdan'),e('span',null,s.cash.toLocaleString('tr-TR')+' ₺')),
    e('button',{onClick:()=>open('Hesap Hareketleri',true)},'Hesap hareketleri')),
  e('div',{className:'device-dock'},quick.map(name=>{
    const app=apps.find(([,page])=>page===name);
    return app&&e('button',{key:name,onClick:()=>open(name,true),'aria-label':'Hızlı aç: '+name},
      e('span',{className:'device-app-icon','data-tone':app[2]},ico(app[2])),
      e('span',null,name));
  })));
}
