import React from 'https://esm.sh/react@18.3.1';
import {careers,vehicles,properties,facilities,courses,destinations,leagues,leagueLabel,teamValue,clubRounds,seasonTable,vipLevel,workShift,cap} from './economy.js';
import {projects as worldProjects,tripModes,tally} from './world.js';
import {bundles,vipThresholds} from './finance.js';
import {growthProjects,tiers,inventoryRemaining} from './growth.js';
import {Bank} from './bank.js';
import {Companies,ProjectLedger,ClubOperations} from './world-ui.js';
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
export function Expansion({page,s,set,act,T,C,Card,Photo,fullscreen,isFullscreen,open,sound,founder}){
  const [filter,Filter]=React.useState('Tümü');
  const [sport,Sport]=React.useState('football');
  const [team,Team]=React.useState(0);
  const [bankTerm,Term]=React.useState(6);
  const [cityQuery,CityQuery]=React.useState(''),[mode,Mode]=React.useState('road');
  const assets=s.assets||[];
  const has=(p,name)=>assets.some(a=>a.page===p&&a.name===name);
  const buy=(name,cost,extra={})=>act(cost,v=>({...v,xp:v.xp+2,assets:[...(v.assets||[]),{name,page,day:v.day,cost,...extra}]}));
  const title=(name,description)=>note(name,description);
  if(page==='Kariyer'){
    const selected=s.job??0;
    const shift=careers[selected]||careers[0];
    const promotion=careers[s.offer?.job];
    return [
      promotion&&note('Yeni iş teklifi',promotion[0]+' · '+cash(promotion[2])+' / vardiya',button('Teklifi kabul et',()=>set(v=>({...v,job:v.offer.job,offer:null})))),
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
      grid(catalog.map(([name,cost,tile,rent])=>{
        const owned=assets.find(item=>item.page===page&&item.name===name);
        return e('div',{key:name,className:'property-wrapper'},
          itemPhoto(Card,name,photo(tile),cost,
            housing?cash(rent*30)+' / ay kira':tile===5?'Şehir içi ekonomik ulaşım':'Kişisel araç · yurt içi seyahat indirimi',
            owned?'Sahipsin':'Satın al',()=>buy(name,cost,{rent,...(housing?{rented:false}:{})}),Boolean(owned)),
          owned&&(housing?e('div',{className:'exp-buttons'},
            button(owned.rented!==false?'Kirayı sonlandır':'Daireyi kiraya ver',()=>set(v=>({...v,assets:v.assets.map(a=>
              a.page===page&&a.name===name?{...a,rented:a.rented===false}:a)}))),
            button(owned.insured?'Konut sigortalı':'Konut sigortası · 2.400 ₺',
              ()=>act(2400,v=>({...v,assets:v.assets.map(a=>a.page===page&&a.name===name?{...a,insured:true}:a)})),owned.insured)):
            button('Aracı kullan',()=>{
              if(s.lastDrive===s.day){T('Bugünkü sürüş tamamlandı');return}
              const fine=s.licenses?.driver?0:Math.min(1300,s.cash);
              set(v=>v.lastDrive===v.day?v:tally({...v,lastDrive:v.day,cash:v.cash-fine,
                liabilities:(v.liabilities||0)+(s.licenses?.driver?0:1300-fine),happy:cap(v.happy+6),
                messages:fine||!s.licenses?.driver?['Ehliyetsiz sürüş cezası · 1.300 ₺',...v.messages].slice(0,50):v.messages},'spent',fine));
              T(s.licenses?.driver?'Sürüş tamamlandı':'Ehliyetsiz sürüş cezası · 1.300 ₺');
            })));
      })),
    ];
  }
  if(page==='Eğitim & Ehliyet'){
    return [
      title('Eğitim Akademisi','Eğitime kaydol, oyun günü süresini tamamla ve sınavı geç.'),
      note('Pasaport',s.passport?'Pasaport hazır':s.passportAt?'Teslim günü: '+s.passportAt:'Yurt dışına çıkmak için gereklidir.',
        button(s.passport?'Pasaport alındı':s.passportAt?'Başvuru alındı':'Pasaport başvurusu · 3.500 ₺',
          ()=>act(3500,v=>({...v,passportAt:v.day+3})),Boolean(s.passport||s.passportAt))),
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
    const method=tripModes.find(item=>item.id===mode);
    const rows=destinations.filter(([city,country])=>(filter==='Tümü'||(filter==='Yurt içi'?(country==='Türkiye'):(country!=='Türkiye')))&&
      (city+' '+country).toLocaleLowerCase('tr').includes(cityQuery.toLocaleLowerCase('tr')));
    return [
      metrics(['Toplam mesafe',number(travel.km)+' km'],['Mil puanı',number(travel.miles)],['Toplam harcama',cash(travel.spent)],['Seyahat',number(travel.trips)],['Uçuş puanı',s.ledger?.flight||0],['Deniz puanı',s.ledger?.sea||0]),
      note('Seyahat Merkezi',travel.last?'Son rota: İstanbul → '+travel.last:'Kilometreler İstanbul çıkışlı tek yön oyun mesafesidir.',
        e('input',{placeholder:'Şehir veya ülke ara',value:cityQuery,onChange:x=>CityQuery(x.target.value),'aria-label':'Şehir veya ülke ara'})),
      e('div',{className:'finTabs',key:'filters'},['Tümü','Yurt içi','Yurt dışı'].map(name=>e('button',{key:name,className:filter===name?'selected':'',onClick:()=>Filter(name)},name))),
      e('div',{className:'finTabs',key:'modes'},tripModes.map(item=>e('button',{key:item.id,className:mode===item.id?'selected':'',onClick:()=>Mode(item.id)},item.label))),
      grid(rows.map(([city,country,km,base,tile])=>{
        const fare=country==='Türkiye'
          ?assets.some(a=>a.page==='Araçlar')?Math.floor(base*.85):base
          :Math.floor(base*(1-vipLevel(s)*.02));
        const cost=Math.floor(fare*method.ratio);
        const miles=Math.floor(km/5);
        const requires=country!=='Türkiye'&&!s.passport;
        const unavailable=method.id==='sea'&&!['Tekirdağ','Bursa','İzmir','Trabzon','Antalya','Amsterdam','Dubai'].includes(city);
        const taken=s.lastTravel===s.day;
        return itemPhoto(Card,city,tile,cost,country+' · '+number(km)+' km · +'+number(miles)+' mil',
          requires?'Pasaport gerekli':unavailable?'Deniz rotası yok':taken?'Bugünkü gezi tamamlandı':'Seyahat et',()=>act(cost,v=>{
            const old=v.travel||travel;
            const trip={...v,lastTravel:v.day,happy:cap(v.happy+18),xp:v.xp+2,
              travel:{km:old.km+km,miles:old.miles+miles,spent:old.spent+cost,trips:old.trips+1,last:city}};
            return method.id==='road'?trip:tally(trip,method.id==='air'?'flight':'sea',miles);
          }),taken||requires||unavailable);
      })),
    ];
  }
  if(page==='Yatırımlar'||page==='Şirketlerim'){
    const expanded=[
      ...growthProjects,
      ...worldProjects,
      ...facilities.map(([name,cost,tile,days,income,license])=>({name,cost,tile:photo(tile),days,income,license})),
      {name:'İstanbul Market Ağı',cost:75000,tile:34,days:4,income:470,site:0},
      {name:'Tuzla Üretim Tesisi',cost:350000,tile:27,days:14,income:3950,site:1},
      {name:'Levent Holding Merkezi',cost:250000,tile:26,days:10,income:2880,site:2},
    ];
    const projects=s.projects||[];
    return [
      page==='Şirketlerim'&&e(Companies,{key:'companies-panel',s,set,act,T}),
      metrics(['Aktif tesis',projects.filter(p=>p.ready<=s.day).length],['İnşaat',projects.filter(p=>p.ready>s.day).length],['Son günlük işletme geliri',cash(s.lastIncome||0)]),
      note('Yatırım kademeleri',tiers.map(tier=>tier.name+' · '+tier.xp+' XP').join(' → ')),
      title('İstanbul Şehir Yatırımları','Tesisler tamamlanınca günlük gelir üretir. Hangar ve liman için ilgili eğitim belgesi gerekir.'),
      e(ProjectLedger,{key:'project-ledger',s,act,set}),
      grid(expanded.map(p=>{
        const own=projects.find(item=>item.name===p.name);
        const gate=p.tier&&s.xp<tiers[p.tier].xp?tiers[p.tier].xp+' XP gerekli':
          p.foreign&&!s.passport?'Pasaport gerekli':
          p.company&&!(s.companies||[]).length?'Önce şirket kur':
          p.tender&&!s.wonIett?'İETT ihalesini kazan':
          p.license&&!s.licenses?.[p.license]?'Belge gerekli':'';
        const allowed=!gate;
        const price=Math.floor(p.cost*(1-vipLevel(s)*.02));
        return itemPhoto(Card,p.name,p.tile,price,
          own?(own.ready>s.day?'Kalan '+(own.ready-s.day)+' gün':'Faaliyette')+' · '+cash(p.income)+' / gün':
          p.days+' gün inşaat · '+cash(p.income)+' brüt / gün'
          +(p.materials?' · '+cash(p.materials)+' malzeme / gün':'')+(p.reserve?' · '+p.reserve+' ton rezerv':''),
          own?'Portföyünde':!allowed?gate:'İnşa et',
          ()=>act(price,v=>({...v,projects:[...(v.projects||[]),{name:p.name,ready:v.day+p.days,income:p.income,site:p.site,cost:price,invested:price,level:1,materials:p.materials||0,...(p.reserve?{reserve:p.reserve,remaining:p.reserve,extraction:p.extraction}:{})}],xp:v.xp+5})),Boolean(own)||!allowed);
      })),
    ];
  }
  if(page==='Ayarlar'){
    return [note('Kısayollar','Oyuncu hesabı, başarımlar ve açık ihaleler.',e('div',{className:'exp-buttons'},...['Oyuncu Profili','Başarımlar','İhaleler','Oyuna Destek'].map(name=>button(name,()=>open(name))))),
      note('Profil portresi','İlerleme, seçtiğin portre serisinin görünümünü değiştirir.',
        e('div',{className:'exp-buttons'},button('Erkek portresi',()=>set(v=>({...v,portrait:'male'})),s.portrait!=='female'),
          button('Kadın portresi',()=>set(v=>({...v,portrait:'female'})),s.portrait==='female'))),
      note('Ses','Arka plan müziği ve oynanış dokunma sesi.',e('div',{className:'exp-buttons'},button(s.music?'Müziği kapat':'Müziği aç',()=>sound('music')),button(s.effects===false?'Dokunma sesini aç':'Dokunma sesini kapat',()=>sound('effects')))),
      note('Ekran',isFullscreen?'Tam ekran etkin':'Tarayıcının desteklediği modu aç.',button(isFullscreen?'Tam ekrandan çık':'Tam ekran',fullscreen)),
      note('Oyuncu adı','Profil ve telefon ekranında kullanılır.',e('input',{maxLength:24,'aria-label':'Oyuncu adı',
        value:s.name??'',placeholder:'Oyuncu',onChange:x=>set(v=>({...v,name:x.target.value}))})),
      ...settings.map(([id,name,description])=>{
        const on=id==='autoShift'?s.autoShift!==false:Boolean(s[id]);
        return note(name,description,button(on?'Açık':'Kapalı',()=>set(v=>({...v,[id]:!on}))));
      })];
  }
  if(page==='Mağaza'||page==='Oyuna Destek'){
    const vip=vipLevel(s);
    function redeem(price,update){
      if(!founder&&s.diamonds<price){T('Yetersiz elmas');return}
      C({description:price+' elmas kullanılacak.',run:()=>{
        set(v=>!founder&&v.diamonds<price?v:{...update(v),diamonds:founder?v.diamonds:v.diamonds-price,vipPoints:(v.vipPoints||0)+price});
        C(null);T('Mağaza işlemi tamamlandı');
      }});
    }
    const building=(s.projects||[]).filter(p=>p.ready>s.day).sort((a,b)=>a.ready-b.ready)[0];
    const paid=e('div',{className:'photo-grid',key:'paid'},bundles.map(bundle=>e('article',{className:'modulecard',key:bundle.id},
      e('h3',null,bundle.name),e('p',null,bundle.description),
      e('p',null,new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY'}).format(bundle.price)),
      button('Ödeme henüz açık değil',()=>{},true))));
    if(page==='Oyuna Destek')return [title('Oyuna Destek','Paket kataloğu hazır. Ödeme bağlantısı henüz etkin değil.'),paid];
    const boosts=[[10,2,4],[30,2,9],[60,2,16],[60,4,30]];
    return [
      metrics(['Elmas',founder?'∞':s.diamonds],['VIP',founder?'∞':vip+' / 10'],['VIP puanı',s.vipPoints||0]),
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
      title('Gelişim paketleri',s.boost?.until>Date.now()?'Aktif XP çarpanı ×'+s.boost.factor:'Gelişim paketleri belirtilen süre boyunca işlem ve vardiya XP’sini çarpar.'),
      grid(boosts.map(([minutes,factor,price])=>e('article',{className:'modulecard',key:minutes+'-'+factor},
        e('h3',null,minutes+' dakika ×'+factor+' XP'),
        button(price+' elmas',()=>redeem(price,v=>({...v,boost:{until:Date.now()+minutes*60000,factor}})),
          s.boost?.until>Date.now())))),
      title('VIP 1–10','Her seviyede yurt dışı biletleri ve tesislerde %2 indirim. Her iki VIP seviyesinde haftalık elmas ödülüne +1 elmas.'),
      e('div',{className:'exp-metrics',key:'vip-ladder'},vipThresholds.map((points,i)=>e('div',{className:'exp-stat',key:points},
        e('small',null,'VIP '+(i+1)),e('strong',null,points+' puan')))),
      title('Gerçek para paketleri','Fiyatlar katalogda gösterilir. Ödeme bağlantısı etkinleştirilene kadar satın alma kapalıdır.'),
      paid,
    ];
  }
  if(page==='Banka')return e(Bank,{s,set,act,T,C});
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
      club&&e(ClubOperations,{key:'operations',club,sport,s,act}),
      note('Kulüp sponsorluğu',
        s.campaigns?.[sport]?.until>=s.day?s.campaigns[sport].team+' · Reklam sözleşmesi '+s.campaigns[sport].until+'. güne kadar aktif.':
        selected[0]+' · 24 gün reklam görünürlüğü ve 3 günde bir kampanya geliri. Alttaki takım listesinden kulüp seçebilirsin.',
        button('Sponsor ol · 12.000 ₺',()=>act(12000,v=>({...v,campaigns:{...v.campaigns,[sport]:{team:selected[0],until:v.day+24,income:1850}}})),
          s.campaigns?.[sport]?.until>=s.day)),
      e('div',{className:'finTabs',key:'sponsor-team'},e('select',{'aria-label':'Sponsor olunacak takım',value:team,onChange:x=>Team(Number(x.target.value))},
        league.map(([name],i)=>e('option',{key:name,value:i},name)))),
      e('div',{className:'exp-table',key:'table'},e('table',null,
        e('thead',null,e('tr',null,...['#','Takım','Değer','O','G','B','M','P'].map(t=>e('th',{key:t},t)))),
        e('tbody',null,table.map((row,i)=>e('tr',{key:row.name,className:club?.team===row.i?'owned':''},
          ...[i+1,row.name,cash(teamValue(sport,league[row.i][1]+(club?.team===row.i?(club.upgrades||0)*2:0))),row.played,row.win,row.draw,row.loss,row.points].map((cell,j)=>e('td',{key:j},cell))))))),
    ];
  }
}
