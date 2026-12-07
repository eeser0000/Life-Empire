import React from 'https://esm.sh/react@18.3.1';
import {careers,vehicles,properties,facilities,courses,destinations,leagues,leagueLabel,teamValue,clubRounds,seasonTable,vipLevel,creditLimit,payLoan,workShift,cap} from './economy.js';
const e=React.createElement;
const number=n=>Math.round(n).toLocaleString('tr-TR');
const cash=n=>number(n)+' ₺';
const photo=i=>'extra-'+i;
const grid=children=>e('div',{className:'photo-grid'},children);
const button=(label,onClick,disabled=false,key=label)=>e('button',{key,onClick,disabled},label);
const badge=(name,value)=>e('div',{key:name,className:'exp-stat'},e('small',null,name),e('strong',null,value));
const metrics=(...items)=>e('div',{className:'exp-metrics'},items.map(([name,value])=>badge(name,value)));
function note(title,text,control){
  return e('section',{className:'life-actions',key:title},e('div',null,e('h2',null,title),text&&e('p',null,text)),control);
}
function itemPhoto(Card,title,tile,cost,description,label,action,disabled=false){
  return e(Card,{key:title,title,tile,cost,description,button:label,action,disabled});
}
const settings=[
 ['autoShift','Otomatik vardiya','Yeni gün başladığında enerji yeterliyse otomatik çalış.'],
 ['autoPay','Otomatik kredi ödemesi','Taksit günü geldiğinde yeterli nakit varsa öde.'],
 ['reduceMotion','Hareketi azalt','Geçiş animasyonlarını azalt.'],
 ['quiet','Bildirim işaretini gizle','Üst paneldeki bildirim sayacını gizle.'],
];
export function Expansion({page,s,set,act,T,C,amount,A,Card,Photo,fullscreen,isFullscreen}){
  const [filter,Filter]=React.useState('Tümü');
  const [sport,Sport]=React.useState('football');
  const [team,Team]=React.useState(0);
  const [bankTerm,Term]=React.useState(6);
  const [cityQuery,CityQuery]=React.useState('');
  const assets=s.assets||[];
  const has=(p,name)=>assets.some(a=>a.page===p&&a.name===name);
  const buy=(name,cost,extra={})=>act(cost,v=>({...v,xp:v.xp+2,assets:[...(v.assets||[]),{name,page,day:v.day,cost,...extra}]}));
  const title=(name,description)=>note(name,description);
  if(page==='Kariyer'){
    const selected=s.job??0;
    const shift=careers[selected]||careers[0];
    return [
      metrics(['Görev',shift[0]],['Günlük ücret',cash(shift[2])],['Tamamlanan vardiya',number(s.shifts||0)]),
      note('Vardiya',s.lastShift===s.day?'Bugünkü vardiya tamamlandı.':
        s.energy<shift[3]?'Enerji yetersiz. Dinlenerek enerji kazan.':'Yeni gün başında otomatik çalışabilirsin.',
      e('div',{className:'exp-buttons'},
        button(s.autoShift===false?'Otomatiği aç':'Otomatiği kapat',()=>set(v=>({...v,autoShift:v.autoShift===false}))),
        button('Bugün çalış',()=>set(workShift),s.lastShift===s.day||s.energy<shift[3]))),
      grid(careers.map(([name,xp,pay,energy],i)=>e('article',{className:'modulecard exp-card',key:name},
        e(Photo,{tile:28}),e('h3',null,name),e('p',null,xp+' XP · '+cash(pay)+' / gün · '+energy+' enerji'),
        button(i===selected?'Aktif görev':s.xp<xp?'Kilitli':'Göreve geç',()=>set(v=>({...v,job:i})),i===selected||s.xp<xp)))),
    ];
  }
  if(page==='Araçlar'||page==='Emlak'){
    const housing=page==='Emlak';
    const catalog=housing?properties:vehicles;
    return [
      title(housing?'İstanbul Emlak Portföyü':'İstanbul Araç Galerisi',housing?'Kiralar 30 oyun gününde bir kasaya eklenir.':'Araç sahibi olmak yurt içi seyahat fiyatını %15 düşürür.'),
      grid(catalog.map(([name,cost,tile,rent])=>itemPhoto(Card,name,photo(tile),cost,
        housing?cash(rent*30)+' / ay kira':tile===5?'Şehir içi ekonomik ulaşım':'Kişisel araç · yurt içi seyahat indirimi',
        has(page,name)?'Sahipsin':'Satın al',()=>buy(name,cost,{rent}),has(page,name)))),
    ];
  }
  if(page==='Eğitim & Ehliyet'){
    return [
      title('Eğitim Akademisi','Eğitime kaydol, oyun günü süresini tamamla ve sınavı geç.'),
      grid(courses.map(course=>{
        const enrolled=s.enrollments?.[course.id];
        const licensed=s.licenses?.[course.id];
        return e('article',{className:'modulecard exp-card',key:course.id},
          e(Photo,{tile:course.photo}),e('h3',null,course.name),
          e('p',null,course.days+' gün · '+cash(course.cost)),
          licensed?e('strong',{className:'gain'},'Belge alındı'):!enrolled?
          button('Eğitime kaydol',()=>act(course.cost,v=>({...v,enrollments:{...v.enrollments,[course.id]:v.day+course.days}}))):
          s.day<enrolled?e('p',null,'Eğitimin bitmesine '+(enrolled-s.day)+' gün kaldı'):
          e('div',{className:'exp-quiz'},e('b',null,course.question),course.choices.map((choice,i)=>button(choice,()=>{
            if(i!==course.answer){T('Tekrar dene. Ders notu: '+course.choices[course.answer]);return}
            set(v=>v.licenses?.[course.id]?v:{...v,licenses:{...v.licenses,[course.id]:true},xp:v.xp+10});
            T('Belge alındı');
          }))));
      })),
    ];
  }
  if(page==='Seyahat'){
    const travel=s.travel||{km:0,miles:0,spent:0,trips:0};
    const rows=destinations.filter(([city,country])=>(filter==='Tümü'||(filter==='Yurt içi'?(country==='Türkiye'):(country!=='Türkiye')))&&
      (city+' '+country).toLocaleLowerCase('tr').includes(cityQuery.toLocaleLowerCase('tr')));
    return [
      metrics(['Toplam mesafe',number(travel.km)+' km'],['Mil puanı',number(travel.miles)],['Toplam harcama',cash(travel.spent)],['Seyahat',number(travel.trips)]),
      note('Seyahat Merkezi',travel.last?'Son rota: İstanbul → '+travel.last:'Kilometreler İstanbul çıkışlı tek yön oyun mesafesidir.',
        e('input',{placeholder:'Şehir veya ülke ara',value:cityQuery,onChange:x=>CityQuery(x.target.value),'aria-label':'Şehir veya ülke ara'})),
      e('div',{className:'finTabs',key:'filters'},['Tümü','Yurt içi','Yurt dışı'].map(name=>e('button',{key:name,className:filter===name?'selected':'',onClick:()=>Filter(name)},name))),
      grid(rows.map(([city,country,km,base,tile])=>{
        const cost=country==='Türkiye'
          ?assets.some(a=>a.page==='Araçlar')?Math.floor(base*.85):base
          :Math.floor(base*(1-vipLevel(s)*.02));
        const miles=Math.floor(km/5);
        const taken=s.lastTravel===s.day;
        return itemPhoto(Card,city,tile,cost,country+' · '+number(km)+' km · +'+number(miles)+' mil',
          taken?'Bugünkü gezi tamamlandı':'Seyahat et',()=>act(cost,v=>({...v,lastTravel:v.day,happy:cap(v.happy+18),
            travel:{km:travel.km+km,miles:travel.miles+miles,spent:travel.spent+cost,trips:travel.trips+1,last:city}})),taken);
      })),
    ];
  }
  if(page==='Yatırımlar'||page==='Şirketlerim'){
    const expanded=[
      ...facilities.map(([name,cost,tile,days,income,license])=>({name,cost,tile:photo(tile),days,income,license})),
      {name:'İstanbul Market Ağı',cost:75000,tile:34,days:4,income:470,site:0},
      {name:'Tuzla Üretim Tesisi',cost:350000,tile:27,days:14,income:3950,site:1},
      {name:'Levent Holding Merkezi',cost:250000,tile:26,days:10,income:2880,site:2},
    ];
    const projects=s.projects||[];
    return [
      metrics(['Aktif tesis',projects.filter(p=>p.ready<=s.day).length],['İnşaat',projects.filter(p=>p.ready>s.day).length],['Son günlük işletme geliri',cash(s.lastIncome||0)]),
      title('İstanbul Şehir Yatırımları','Tesisler tamamlanınca günlük gelir üretir. Hangar ve liman için ilgili eğitim belgesi gerekir.'),
      grid(expanded.map(p=>{
        const own=projects.find(item=>item.name===p.name);
        const allowed=!p.license||s.licenses?.[p.license];
        const price=Math.floor(p.cost*(1-vipLevel(s)*.02));
        return itemPhoto(Card,p.name,p.tile,price,
          own?(own.ready>s.day?'Kalan '+(own.ready-s.day)+' gün':'Faaliyette')+' · '+cash(p.income)+' / gün':
          p.days+' gün inşaat · '+cash(p.income)+' / gün',
          own?'Portföyünde':!allowed?'Belge gerekli':'İnşa et',
          ()=>act(price,v=>({...v,projects:[...(v.projects||[]),{name:p.name,ready:v.day+p.days,income:p.income,site:p.site}],xp:v.xp+5})),Boolean(own)||!allowed);
      })),
    ];
  }
  if(page==='Ayarlar'){
    return [note('Ekran',isFullscreen?'Tam ekran etkin':'Tarayıcının desteklediği modu aç.',button(isFullscreen?'Tam ekrandan çık':'Tam ekran',fullscreen)),
      note('Oyuncu adı','Profil ve telefon ekranında kullanılır.',e('input',{maxLength:24,'aria-label':'Oyuncu adı',
        value:s.name??'',placeholder:'Oyuncu',onChange:x=>set(v=>({...v,name:x.target.value}))})),
      ...settings.map(([id,name,description])=>{
        const on=id==='autoShift'?s.autoShift!==false:Boolean(s[id]);
        return note(name,description,button(on?'Açık':'Kapalı',()=>set(v=>({...v,[id]:!on}))));
      })];
  }
  if(page==='Mağaza'){
    const vip=vipLevel(s);
    function redeem(price,update){
      if(s.diamonds<price){T('Yetersiz elmas');return}
      C({description:price+' elmas kullanılacak.',run:()=>{
        set(v=>v.diamonds<price?v:{...update(v),diamonds:v.diamonds-price,vipPoints:(v.vipPoints||0)+price});
        C(null);T('Mağaza işlemi tamamlandı');
      }});
    }
    const building=(s.projects||[]).filter(p=>p.ready>s.day).sort((a,b)=>a.ready-b.ready)[0];
    return [
      metrics(['Elmas',s.diamonds],['VIP',vip+' / 5'],['VIP puanı',s.vipPoints||0]),
      title('Elmas Mağazası','Her 7 oyun gününde 2 elmas kazanırsın. Harcanan her elmas 1 VIP puanı verir.'),
      grid([
        e('article',{className:'modulecard exp-card',key:'build'},e(Photo,{tile:27}),e('h3',null,'İnşaat Hızlandırıcı'),
          e('p',null,building?building.name+' · 2 güne kadar hızlandırır.':'Devam eden bir inşaat gerekli.'),
          button('5 elmas',()=>redeem(5,v=>({...v,projects:v.projects.map(p=>p.name===building.name?{...p,ready:Math.max(v.day,p.ready-2)}:p)})),!building)),
        e('article',{className:'modulecard exp-card',key:'energy'},e(Photo,{tile:6}),e('h3',null,'Enerji Paketi'),
          e('p',null,'+35 enerji.'),button('3 elmas',()=>redeem(3,v=>({...v,energy:cap(v.energy+35)})),s.energy>=100)),
        e('article',{className:'modulecard exp-card',key:'xp'},e(Photo,{tile:29}),e('h3',null,'Eğitim Hızlandırıcı'),
          e('p',null,'Devam eden eğitimlerin süresinden 1 gün düşer.'),
          button('4 elmas',()=>redeem(4,v=>({...v,enrollments:Object.fromEntries(Object.entries(v.enrollments||{}).map(([k,day])=>[k,day>v.day?day-1:day]))})),
            !Object.values(s.enrollments||{}).some(day=>day>s.day))),
      ]),
      title('VIP ayrıcalığı','VIP seviyesi yurt dışı biletlerine ve tesis yatırımlarına seviye başına %2 indirim sağlar.'),
    ];
  }
  if(page==='Banka'){
    const score=s.creditScore??500, loans=s.loans||[], limit=creditLimit(s);
    const qty=Math.floor(Number(amount)), valid=Number.isSafeInteger(qty)&&qty>0;
    function deposit(){
      if(!valid){T('Geçerli bir tutar gir');return}
      act(qty,v=>({...v,bank:v.bank+qty}));
    }
    function withdrawal(){
      if(!valid||qty>s.bank){T('Mevduat tutarı yetersiz');return}
      set(v=>qty>v.bank?v:{...v,bank:v.bank-qty,cash:v.cash+qty});
    }
    function borrow(){
      if(!valid||qty>limit){T('Kredi limiti yetersiz');return}
      const total=Math.ceil(qty*(1+(5+bankTerm*1.2)/100));
      const installment=Math.ceil(total/bankTerm);
      const id=Date.now();
      C({description:cash(qty)+' kredi · '+bankTerm+' ay · '+cash(total)+' toplam geri ödeme.',run:()=>{
        set(v=>qty>creditLimit(v)?v:{...v,cash:v.cash+qty,loans:[...(v.loans||[]),{id,name:'Atlas Bireysel Kredi',balance:total,installment,due:v.day+30}]});
        C(null);T('Kredi hesabına geçti');
      }});
    }
    return [
      metrics(['Kredi limiti',cash(limit)],['Kredi puanı',score+' / 1000'],['Borç bakiyesi',cash(loans.reduce((sum,l)=>sum+l.balance,0))],['Mevduat',cash(s.bank)]),
      note('Nakit işlemleri','Tutarı girip mevduata yatırabilir veya hesabından çekebilirsin.',
        e('div',{className:'exp-buttons'},e('input',{type:'number',min:1,value:amount,onChange:x=>A(x.target.value),'aria-label':'Tutar'}),
          button('Yatır',deposit),button('Çek',withdrawal))),
      note('Kredi başvurusu',valid?cash(Math.ceil(qty*(1+(5+bankTerm*1.2)/100)))+' toplam geri ödeme · ilk taksit 30 gün sonra.':'Geçerli kredi tutarı gir.',
        e('div',{className:'exp-buttons'},e('select',{'aria-label':'Kredi vadesi',value:bankTerm,onChange:x=>Term(Number(x.target.value))},
          [3,6,9,12].map(n=>e('option',{key:n,value:n},n+' ay'))),button('Kredi çek',borrow,!valid||qty>limit))),
      title('Çekilen krediler',loans.length?'Gecikme, kredi puanını ve toplam borcu etkiler.':'Aktif kredi bulunmuyor.'),
      grid(loans.map(l=>e('article',{className:'modulecard',key:l.id},e('h3',null,l.name),e('p',null,cash(l.balance)+' kalan borç'),
        e('p',{className:l.due<s.day?'loss':''},l.due+'. gün · '+cash(Math.min(l.balance,l.installment))+' taksit'),
        button('Taksit öde',()=>set(v=>payLoan(v,l.id)),s.cash<Math.min(l.balance,l.installment)),
        button('Krediyi kapat',()=>C({description:cash(l.balance)+' tutarla krediyi kapat.',run:()=>{set(v=>payLoan(v,l.id,true));C(null)}}),s.cash<l.balance)))),
    ];
  }
  if(page==='Kulüpler'){
    const club=s.clubs?.[sport];
    const league=leagues[sport];
    const selected=league[team]||league[0];
    const value=teamValue(sport,selected[1]);
    const upgrade=14000*((club?.upgrades||0)+1);
    const table=seasonTable(sport,club?.round||0,club?.season||1,club);
    return [
      e('div',{className:'finTabs',key:'sports'},[['football','Futbol'],['basketball','Basketbol']].map(([id,name])=>e('button',{
        key:id,className:sport===id?'selected':'',onClick:()=>{Sport(id);Team(0)},
      },name))),
      metrics(['Lig',leagueLabel[sport]],['Sezon',club?.season||1],['Hafta',(club?.round||0)+' / '+clubRounds(sport)]),
      e('article',{className:'modulecard exp-league',key:'teams'},e(Photo,{tile:sport==='football'?15:16}),
        e('h3',null,club?league[club.team][0]:'Takım satın al'),
        club?e('div',null,e('p',null,'Takım değeri: '+cash(teamValue(sport,league[club.team][1]+(club.upgrades||0)*2))),
          e('p',null,club.last?'Son sezon: '+club.last.place+'. sıra · '+cash(club.last.award):'Her 4 oyun gününde bir lig haftası oynanır.'),
          button('Kadroyu geliştir · '+cash(upgrade),()=>act(upgrade,v=>({...v,clubs:{...v.clubs,[sport]:{...v.clubs[sport],upgrades:(v.clubs[sport].upgrades||0)+1}}})),(club.upgrades||0)>=8)):
        e('div',{className:'exp-buttons'},e('select',{'aria-label':'Takım seç',value:team,onChange:x=>Team(Number(x.target.value))},
          league.map(([name,power],i)=>e('option',{key:name,value:i},name+' · '+cash(teamValue(sport,power))))),
          button('Satın al · '+cash(value),()=>act(value,v=>({...v,clubs:{...v.clubs,[sport]:{team,round:0,season:1,upgrades:0}}}))))),
      e('div',{className:'exp-table',key:'table'},e('table',null,
        e('thead',null,e('tr',null,...['#','Takım','Değer','O','G','B','M','P'].map(t=>e('th',{key:t},t)))),
        e('tbody',null,table.map((row,i)=>e('tr',{key:row.name,className:club?.team===row.i?'owned':''},
          ...[i+1,row.name,cash(teamValue(sport,league[row.i][1]+(club?.team===row.i?(club.upgrades||0)*2:0))),row.played,row.win,row.draw,row.loss,row.points].map((cell,j)=>e('td',{key:j},cell))))))),
    ];
  }
}
