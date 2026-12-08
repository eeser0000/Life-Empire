import {projectEvent} from './market-pulse.js?v=wave1';
import {resolveLabor,laborFactor,laborPay} from './factory-labor.js?v=bankworks';
import {cityPhoto} from './cities.js?v=city1';
import {canRenew,canUpgrade,changeProject,renewalCost,maxProjectLevel} from './operations.js?v=region1';
import {firstCompanyCost} from './pace.js?v=pace1';
import {fleetSpec,fleetCount,projectOperatingFactor,projectKey,purchaseFleet} from './industry.js?v=district1';
import {venues,coaches,sponsors,playerProgress,matchIncome} from './clubs.js?v=clubs2';
import {levelFor} from './future.js?v=wave1';
import {businessFees} from './balance.js';
import {economy,priceAt} from './cycle.js?v=region1';
import React from 'https://esm.sh/react@18.3.1';
import {inventoryRemaining} from './growth.js?v=island1';
import {leadership,achievements,achievementPoints,achievementXp,roles,monthlyPayroll,companyGross,projectIncome,upgradePrice,transfers,tally} from './world.js?v=launch1';
const e=React.createElement;
const num=n=>Math.round(n).toLocaleString('tr-TR');
const price=n=>num(n)+' ₺';
const click=(label,onClick,disabled=false)=>e('button',{key:label,onClick,disabled},label);
const stats=items=>e('div',{className:'exp-metrics'},items.map(([label,value])=>
 e('div',{className:'exp-stat'+(label==='Liderlik'?' long-stat':''),key:label},e('small',null,label),e('strong',null,value))));
export function PlayerStats({s,vip}){
 const l=s.ledger||{};
 return stats([['Seviye',levelFor(s.xp).level],['Liderlik',leadership(s.xp).name],['VIP',vip],
   ['Toplam XP',num(s.xp)],['Toplam para',price(s.cash+s.bank)],['Toplam harcama',price(l.spent||0)],
   ['Kazanılan para',price(l.earned||0)],['Uçuş puanı',num(l.flight||0)],['Deniz puanı',num(l.sea||0)],
   ['Tatil harcaması',price(l.vacation??s.travel?.spent??0)],['Yatırım harcaması',price(l.investment||0)],
   ['Ödenmemiş gider',price(s.liabilities||0)]]);
}
export function Achievements({s,set,T,open}){
 const [filter,Filter]=React.useState('Tümü');
 const claimedCount=achievements.filter(([id])=>s.achievements?.[id]).length;
 const visible=achievements.filter(([id,,,,check])=>{
   if(filter==='Bonus Görevler')return id.startsWith('bonus-');
   if(filter==='Ödülü hazır')return !s.achievements?.[id]&&check(s);
   return filter!=='Tamamlandı'||s.achievements?.[id];
 });
 return e('div',{className:'achievement-page'},
   e('header',{className:'achievement-banner'},e('div',null,e('h2',null,achievementPoints(s)+' başarım puanı'),
     e('p',null,claimedCount+' / '+achievements.length+' ödül alındı'),
     e('progress',{value:claimedCount,max:achievements.length,'aria-label':'Tamamlanan başarımlar'})),
     click('Başarım sıralaması',open)),
   e('div',{className:'finTabs'},['Tümü','Bonus Görevler','Ödülü hazır','Tamamlandı'].map(name=>
     e('button',{key:name,className:name===filter?'selected':'',onClick:()=>Filter(name)},name))),
   !visible.length&&e('p',null,'Bu grupta henüz başarım yok.'),
   e('div',{className:'photo-grid'},visible.map(([id,label,description,reward,check])=>{
  const claimed=s.achievements?.[id];
  const unlocked=check(s);
  return e('article',{key:id,className:'modulecard achievement-card','data-status':claimed?'claimed':unlocked?'ready':'locked'},e('h3',null,label),e('p',null,description),
    e('p',null,reward*10+' puan · '+reward+' elmas · '+achievementXp(reward)+' XP'),
    click(claimed?'Ödül alındı':unlocked?'Ödülü al':'Kilitli',()=>{
      set(v=>v.achievements?.[id]||!check(v)?v:{...v,achievements:{...v.achievements,[id]:true},
        diamonds:v.diamonds+reward,xp:v.xp+achievementXp(reward)}); T('Başarım ödülü alındı');
    },claimed||!unlocked));
 })));
}
export function Companies({s,set,act,T,Photo,photoCity='İstanbul'}){
 const [name,Name]=React.useState('');
 const companies=s.companies||[];
 const officeCost=priceAt(s.day,95000);
 const incorporation=priceAt(s.day,firstCompanyCost(s));
 const selected=companies.find(c=>(c.city||'İstanbul')===photoCity);
 const permitted=photoCity==='İstanbul'||s.unlockedCities?.includes(photoCity);
 function create(){
  if(selected||!permitted){T('Bu ilde yeni şirket kurulamıyor');return}
  const valid=name.trim().slice(0,28);
  if(valid.length<3){T('En az 3 karakterli bir şirket adı gir');return}
  if(companies.some(c=>c.name.toLocaleLowerCase('tr')===valid.toLocaleLowerCase('tr'))){T('Bu şirket adı kullanılıyor');return}
  act(incorporation,v=>({...v,businessStage:v.businessStage??0,companies:[...(v.companies||[]),{id:String(Date.now()),name:valid,city:photoCity,staff:{},capital:incorporation}],xp:v.xp+10}),()=>Name(''),v=>!(v.companies||[]).some(c=>(c.city||'İstanbul')===photoCity||c.name.toLocaleLowerCase('tr')===valid.toLocaleLowerCase('tr')));
 }
 const change=(id,updater)=>set(v=>({...v,companies:v.companies.map(c=>c.id===id?updater(c):c)}));
 return [
  e('section',{className:'life-actions',key:'new'},e('div',null,e('h2',null,photoCity+' · Şirket kur'),e('p',null,'Kuruluş bedeli '+price(incorporation)+'. Maaşlar günlük tahsil edilir.')),
    e('form',{className:'exp-buttons',onSubmit:x=>{x.preventDefault();create()}},
      e('input',{value:name,onChange:x=>Name(x.target.value),maxLength:28,placeholder:'Şirket adı','aria-label':'Şirket adı'}),
      e('button',{type:'submit',disabled:Boolean(selected)||!permitted},selected?'İlde şirket mevcut':!permitted?'İl kilitli':'Şirketi kur'))),
  s.liabilities>0&&e('section',{className:'life-actions',key:'debt'},e('span',null,'Ödenmemiş gider: '+price(s.liabilities)),
    click('Gideri öde',()=>set(v=>{
      const payment=Math.min(v.liabilities,v.cash);
      return tally({...v,liabilities:v.liabilities-payment,cash:v.cash-payment},'spent',payment);
    }),s.cash<=0)),
  companies.length>0&&e('section',{className:'life-actions',key:'brand'},
    e('div',null,e('h2',null,'Marka tescili'),e('p',null,s.brand?'Tescilli marka: '+s.brand:'İhaleler ve Holding başvurusu için gerekli.')),
    click(s.brand?'Tescil tamamlandı':'İlk şirketin markasını tescille · '+price(priceAt(s.day,businessFees.brand)),
      ()=>act(priceAt(s.day,businessFees.brand),v=>({...v,brand:v.companies[0].name,xp:v.xp+4})),Boolean(s.brand))),
  e('div',{className:'photo-grid company-grid',key:'companies'},companies.filter(c=>(c.city||'İstanbul')===photoCity).map(c=>
    e('article',{className:'modulecard',key:c.id},
      Photo&&e(Photo,{src:cityPhoto(c.city||'İstanbul'),tile:'future-2',lazy:true}),
      e('h3',null,c.name),e('p',null,(c.city||'İstanbul')+(s.holding?((c.city||'İstanbul')==='İstanbul'?' · Merkez şirket':' · İstanbul merkezine bağlı şube'):'')+' · '+(c.office?'Ofis satın alındı':'Ofis bulunmuyor')),
      click(c.office?'Ofis aktif':'Şirket ofisi satın al · '+price(officeCost),()=>act(officeCost,v=>({...v,companies:v.companies.map(x=>x.id===c.id?{...x,office:true,capital:(x.capital||0)+officeCost}:x)})),Boolean(c.office)),e('p',null,price(priceAt(s.day,companyGross(c))*economy(s.day).demand)+' / gün brüt gelir'),
      e('p',null,price(priceAt(s.day,monthlyPayroll(c)))+' / ay maaş · günlük otomatik ödeme'),
      e('p',null,price(c.lastMaterials??Math.ceil(companyGross(c)*.19))+' / gün mal gideri · '+price(c.insured?78:0)+' / gün sigorta primi'),c.lastIncident&&e('p',null,'Son olay: '+c.lastIncident),
      Boolean(c.staff?.director)&&e('label',{className:'director-control'},'Yönetici günlük kasa limiti · '+price(c.directorBudget||0),
        e('input',{type:'range',min:0,max:5000000,step:10000,value:c.directorBudget||0,'aria-label':'Yönetici günlük kasa limiti',
          onChange:x=>{const budget=Number(x.target.value);change(c.id,current=>({...current,directorBudget:budget}))}}),
        e('small',null,'Yönetici günde bir işlem yapar. Önce biten maden sözleşmesini yeniler, sonra filo alır, tesis geliştirir veya uygun yatırım başlatır.')),
      ...roles.map(role=>{
        const count=c.staff?.[role.id]||0;
        const max=role.id==='worker'?6:1;
        return e('div',{className:'staff-row',key:role.id},e('div',null,e('b',null,role.name+' · '+count),
          e('small',null,price(role.wage)+' / ay · '+role.effect)),
          click('İşe al',()=>change(c.id,current=>({...current,
            staff:{...current.staff,[role.id]:Math.min(max,(current.staff?.[role.id]||0)+1)}})),count>=max||(!c.office&&role.id!=='worker')),
          click('Çıkar',()=>change(c.id,current=>({...current,
            staff:{...current.staff,[role.id]:Math.max(0,(current.staff?.[role.id]||0)-1)}})),count===0));
      }),
      click(c.protected?'İşyeri güvence altında':'İşyeri güvence paketi · 4.500 ₺',
        ()=>act(4500,v=>({...v,companies:v.companies.map(x=>x.id===c.id?{...x,protected:true}:x)})),c.protected),
      click(c.insured?'Şirket sigortalı':'Şirket sigortası · 6.800 ₺',
        ()=>act(6800,v=>({...v,companies:v.companies.map(x=>x.id===c.id?{...x,insured:true}:x)})),c.insured)))),
 ];
}
export function ProjectLedger({s,act,set,photoCity,Photo,artByName}){
 return e('div',{className:'photo-grid',key:'ledger'},(s.projects||[]).filter(p=>(p.city||'İstanbul')===photoCity).slice().sort((a,b)=>(a.cost||0)-(b.cost||0)).map(p=>{
   const spec=fleetSpec(p),key=projectKey(p),used=fleetCount(p);
   const level=p.level||1,upgrade=upgradePrice(p);
   const pending=Math.max(0,p.ready-s.day),event=projectEvent(p,s.day);
   return e('article',{className:'modulecard',key},
     Photo&&(artByName?.[p.name]||p.tile)&&e(Photo,{tile:artByName?.[p.name]||p.tile,lazy:true}),
     e('h3',null,p.name+' · Seviye '+level+' / '+maxProjectLevel),p.districtName&&e('p',null,(p.city||'İstanbul')+' / '+p.districtName),e('p',null,'Yatırılan: '+price(p.invested||p.cost||0)),
     e('p',null,'Öngörülen 30 günlük net işletme geliri: '+price((p.paused?0:projectIncome(p)*projectOperatingFactor(s,p)*laborFactor(p)-(p.materials||0)-laborPay(p))
       *Math.max(0,Math.min(30-pending,inventoryRemaining(p)==null?30:Math.ceil(inventoryRemaining(p)/(p.extraction||1)))))),
     event&&e('p',{className:'gain'},event.title+' · Brüt satış +%'+Math.round((event.rate-1)*100)),
     p.unionDemand&&e('section',{className:'union-demand'},e('h4',null,'Sendika zam talebi'),
       e('p',null,'Günlük +'+price(p.unionDemand.increase)+' işçi maliyeti. Kabul üretimi normale döndürür. Ret üretimi %22 yavaşlatır.'),
       click('Zammı kabul et',()=>set(v=>resolveLabor(v,key,p.unionDemand.day,true))),
       click('Zammı reddet',()=>set(v=>resolveLabor(v,key,p.unionDemand.day,false)))),
     p.unionSlowdown&&e('p',null,'Sendika eylemi · Üretim %22 düşük.'),
     laborPay(p)>0&&e('p',null,'Günlük ek ücret: '+price(laborPay(p))),
     spec&&e('div',{className:'fleet-card'},e('p',null,spec.label+' filosu · '+used+' / '+spec.max+(used?'':' · Gelir için araç satın al')),
       ...spec.units.map(([name,base])=>{
         const cost=priceAt(s.day,base);
         return click(name+' · '+(p.fleet?.[name]||0)+' adet · '+price(cost),
           ()=>act(cost,v=>purchaseFleet(v,key,name),null,v=>{
             const item=v.projects.find(x=>projectKey(x)===key);
             return Boolean(item&&item.ready<=v.day&&fleetCount(item)<spec.max);
           }),pending>0||used>=spec.max);
       })),
     inventoryRemaining(p)!=null&&e('div',null,e('p',null,'Maden rezervi: '+num(inventoryRemaining(p))+' ton'),
       click(p.paused?'Üretime dön':'Üretimi duraklat',()=>set(v=>({...v,projects:v.projects.map(x=>projectKey(x)===key?{...x,paused:!x.paused}:x)}))),
       click('Maden sözleşmesini yenile · '+price(renewalCost(s,p)),
         ()=>act(renewalCost(s,p),v=>changeProject(v,key,'renew'),null,v=>v.projects.some(item=>projectKey(item)===key&&canRenew(v,item))),
         !canRenew(s,p))),
     click(pending?'İnşaat sürüyor':level>=maxProjectLevel?'Son seviye':'Geliştir · '+price(upgrade),
       ()=>act(upgrade,v=>changeProject(v,key,'upgrade'),null,v=>v.projects.some(item=>projectKey(item)===key&&canUpgrade(v,item))),
       !canUpgrade(s,p)));
 }));
}
export function ClubCrest({sport,index,name}){
 const hue=(index*137+(sport==='basketball'?43:4))%360;
 const gold='hsl('+((hue+50)%360)+' 85% 76%)';
 const paths=['M14 25l10-14 10 14-10 13z','M13 31l11-20 11 20z','M12 15h24L24 37z','M13 18l11 4 11-4-11 19z','M16 13l17 5 3 14-16 5-7-12z','M12 28l8-14 4 10 4-10 8 14-12 9z'];
 const letters=name.split(' ').slice(0,2).map(word=>word[0]).join('');
 return e('svg',{className:'club-crest',viewBox:'0 0 48 56',role:'img','aria-label':name+' arması'},
   e('path',{d:'M4 4h40v28c0 8-9 16-20 21C13 48 4 40 4 32z',fill:'hsl('+hue+' 55% 24%)',stroke:gold,strokeWidth:2}),
   e('path',{d:paths[index%paths.length],fill:'none',stroke:gold,strokeWidth:2}),
   e('text',{x:24,y:29,textAnchor:'middle',fill:'#fff',fontSize:10,fontWeight:850},letters));
}
export function ClubOperations({club,sport,s,act,set,Photo}){
 const [pane,Pane]=React.useState('Tesis');
 const update=(v,fields)=>({...v,clubs:{...v.clubs,[sport]:{...v.clubs[sport],...fields}}});
 const activeSponsor=club.sponsor?.until>=s.day;
 const owned=club.players||[];
 const finance=matchIncome(club,sport);
 const mutate=fields=>set(v=>update(v,fields));
 const stadiumPicture=['club-13','club-14','club-3'];
 return e('section',{className:'exp-league modulecard club-operations'},
   e('div',{className:'finTabs'},['Tesis','Kadro','Teknik ekip','Gelirler'].map(name=>
     e('button',{key:name,className:pane===name?'selected':'',onClick:()=>Pane(name)},name))),
   pane==='Tesis'&&e('div',{className:'photo-grid'},venues.map((venue,index)=>{
     const name=sport==='basketball'?venue.hall:venue.name;
     const cost=priceAt(s.day,venue.cost);
     return e('article',{key:name,className:'modulecard'},e(Photo,{tile:sport==='basketball'?stadiumPicture[index]:venue.tile,lazy:true}),
       e('h3',null,name),e('p',null,num(Math.round(venue.capacity*(sport==='basketball'?.4:1)))+' seyirci · '+price(cost)),
       click(club.venue===index?'Kulüp tesisi':'Tesisi inşa et',()=>act(cost,v=>update(v,{venue:index}),null,v=>v.clubs[sport].venue==null),club.venue!=null));
   })),
   pane==='Teknik ekip'&&e('div',{className:'photo-grid'},coaches.map((coach,index)=>e('article',{key:coach.name,className:'modulecard'},
     e('h3',null,coach.name),e('p',null,'+'+coach.bonus+' takım gücü · '+price(coach.wage)+' / oyun günü'),
     click(club.coach===index?'Görevde':sport==='football'?'Teknik direktör olarak ata':'Başantrenör olarak ata',()=>mutate({coach:index}),club.coach===index)))),
   pane==='Gelirler'&&e('div',{className:'club-income'},
     e('p',null,'Tahmini seyirci '+num(finance.attendance)+' · Bilet '+price(finance.tickets)+' · Mağaza '+price(finance.store)+' / ev maçı'),
     e('label',null,'Bilet fiyatı · '+price(club.ticket??60),e('input',{type:'range',min:20,max:350,step:5,value:club.ticket??60,onChange:x=>mutate({ticket:Number(x.target.value)})})),
     e('label',null,'Forma satış fiyatı · '+price(club.storePrice||0),e('input',{type:'range',min:0,max:400,step:10,value:club.storePrice||0,onChange:x=>mutate({storePrice:Number(x.target.value)})})),
     e('h3',null,'Forma sponsorları'),
     activeSponsor&&e('p',null,club.sponsor.name+' · '+(club.sponsor.until-s.day)+' gün kaldı'),
     e('div',{className:'exp-buttons'},sponsors.map(sponsor=>click(sponsor.name+' · '+price(sponsor.income)+' / 3 gün · '+sponsor.days+' gün',
       ()=>mutate({sponsor:{...sponsor,until:s.day+sponsor.days}}),activeSponsor)))),
   pane==='Kadro'&&e('div',{className:'photo-grid'},transfers.filter(item=>item[1]===sport).map(([name,,role,power,value],i)=>{
     const player=owned.find(p=>p.name===name);
     const profile=playerProgress(player||{age:22+i*3,power,value,joinedSeason:club.season},club.season);
     return e('article',{key:name,className:'modulecard'},e('h3',null,name),
       e('p',null,role+' · '+profile.age+' yaş · Güç '+profile.power+' · '+price(profile.retired?0:profile.value)),
       click(profile.retired?'Emekli':player?'Kadroda':'Transfer et',()=>act(value,v=>update(v,{players:[...(v.clubs[sport].players||[]),{name,power,value,age:22+i*3,joinedSeason:club.season}]}),null,v=>!v.clubs[sport].players?.some(p=>p.name===name)),Boolean(player)));
   })));
}
