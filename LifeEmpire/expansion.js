import {credentialBenefits,fareFactor,rentFactor} from './credentials.js?v=app1';
import {extraDomesticRoutes} from './city-offers.js?v=city1';
import {cityPhoto} from './cities.js?v=city1';
import {investmentCatalog,investmentQuote,investmentRestriction,constructInvestment} from './investments.js?v=app1';
import {canBookTravel,cyprusArea,southCyprus,leaveDecision,cyprusStops,mileBalance,mileFare} from './miles.js?v=island1';
import {vipPacks} from './vip.js?v=vip1';
import {starterWageMultiplier,starterProjectFactor,firstCompanyCost} from './pace.js?v=pace1';
import {megaProjects,megaGate,startMega} from './mega.js?v=glass1';
import {courseDiscount,cityDevelopment,cityIncomeBonus,fleetSpec} from './industry.js?v=city1';
import {executiveAssignment,completeAssignment,driveVehicle,kaskoPremium} from './executive.js?v=executive1';
import {businessStages,research} from './future.js?v=city1';
import React from 'https://esm.sh/react@18.3.1';
import {careers,vehicles,properties,facilities,courses,destinations,leagues,leagueLabel,teamValue,clubRounds,seasonTable,roundResults,teamStrength,vipLevel,workShift,cap,passportValid,studyPhotos,workTrip,playerWage} from './economy.js?v=bankworks';
import {tripModes,tally} from './world.js?v=island1';
import {bundles} from './finance.js?v=bankworks';
import {inventoryRemaining} from './growth.js?v=island1';
import {economy,priceAt,wageAt,jobGate,holdingGate,isHolding,shiftEnergy,shiftHunger} from './cycle.js?v=executive1';
import {musicTracks} from './audio.js?v=industry1';
import {Bank} from './bank.js?v=bankworks';
import {Companies,ProjectLedger,ClubOperations,ClubCrest} from './world-ui.js?v=bankworks';
const e=React.createElement;
const number=n=>Math.round(n).toLocaleString('tr-TR');
const cash=n=>number(n)+' ₺';
const photo=i=>'extra-'+i;
const grid=children=>e('div',{className:'photo-grid'},children);
const button=(label,onClick,disabled=false,key=label)=>e('button',{key,onClick,disabled},label);
const badge=(name,value)=>e('div',{key:name,className:'exp-stat'},e('small',null,name),e('strong',null,value));
const metrics=(...items)=>e('div',{className:'exp-metrics'},items.map(([name,value])=>badge(name,value)));
const toggle=(label,on,fn)=>e('button',{type:'button',role:'switch','aria-label':label,'aria-checked':Boolean(on),className:'setting-toggle',onClick:fn},e('span'));
function note(title,text,control){
  return e('section',{className:'life-actions',key:title},e('div',null,e('h2',null,title),text&&e('p',null,text)),control);
}
function itemPhoto(Card,title,tile,cost,description,label,action,disabled=false){
  return e(Card,{key:title,title,tile,cost,description,button:label,action,disabled});
}
const settings=[
 ['autoMeal','Bütçeye göre otomatik yemek','Düşük toklukta kasadan uygun öğün alınır.'],
 ['autoShift','Otomatik vardiya','Yeni gün başladığında enerji yeterliyse otomatik çalış.'],
 ['autoPay','Otomatik kredi ödemesi','Taksit günü geldiğinde yeterli nakit varsa öde.'],
 ['reduceMotion','Hareketi azalt','Geçiş animasyonlarını azalt.'],
 ['quiet','Bildirim işaretini gizle','Üst paneldeki bildirim sayacını gizle.'],
];
export function Expansion({page,s,set,act,T,C,Card,Photo,fullscreen,isFullscreen,open,sound,founder,holdingFocus,holdingCategory,audioSettings,photoCity}){
  const [careerFilter,CareerFilter]=React.useState('Uygun işler'),[shopCategory,ShopCategory]=React.useState('Oyun içi');
  const [settingsPane,SettingsPane]=React.useState('Hesap ve kayıt');
  const [vehicleTab,VehicleTab]=React.useState('car');
  const [filter,Filter]=React.useState('Tümü');
  const [sport,Sport]=React.useState('football');
  const [team,Team]=React.useState(0);
  const [bankTerm,Term]=React.useState(6);
  const [cityQuery,CityQuery]=React.useState(''),[mode,Mode]=React.useState('road');
  const [sort,Sort]=React.useState('near'),[route,Route]=React.useState(''),[clubPane,ClubPane]=React.useState('Lig');
  const routeDetails=React.useRef(null);
  React.useEffect(()=>{if(page==='Seyahat'&&route)routeDetails.current?.scrollIntoView?.({block:'nearest'});},[page,route]);
  const [holdingPane,HoldingPane]=React.useState(holdingFocus||'Genel Bakış'),[investmentCategory,InvestmentCategory]=React.useState(holdingCategory||'Tümü'),[onlyAvailable,OnlyAvailable]=React.useState(false);
  const assets=s.assets||[];
  const has=(p,name)=>assets.some(a=>a.page===p&&a.name===name);
  const buy=(name,cost,extra={})=>act(cost,v=>({...v,xp:v.xp+2,assets:[...(v.assets||[]),{name,page,day:v.day,cost,...extra}]}));
  const title=(name,description)=>note(name,description);
  if(page==='Kariyer'){
    const selected=s.job??0, market=economy(s.day);
    const shift=careers[selected]||careers[0];
    const offer=s.offer&&careers[s.offer.job];
    const salary=playerWage(s,shift);
    const owner=isHolding(s);
    const lowSupplies=s.energy<shiftEnergy(shift)||s.hunger<shiftHunger(shift);
    const mission=executiveAssignment(s);
    return [
      metrics(['Görev',owner?'Holding Patronu':s.resigned?'İş arıyor':shift[0]],['Bugünkü ücret',owner||s.resigned?'—':cash(salary)],['Tamamlanan vardiya',number(s.shifts||0)],
        ['Ekonomi',market.crisis?'Kriz':'Normal'],['Yeni ücret güncellemesi',market.nextReview+'. gün']),
      mission&&note('Yönetici görevi · '+mission.destination,
        'Bugünkü iş ziyareti · '+mission.energy+' enerji · '+mission.hunger+' tokluk · '+cash(mission.fee)+' görev geliri · +'+mission.xp+' XP',
        button(s.executiveAt===s.day?'Ziyaret tamamlandı':'İş ziyaretine git',()=>C({
          title:'İş ziyareti · '+mission.destination,art:'club-15',description:mission.energy+' enerji ve '+mission.hunger+' tokluk harcanacak.',
          confirmLabel:'Ziyareti tamamla',run:()=>{set(v=>completeAssignment(v,s.day));C(null)}
        }),s.executiveAt===s.day||s.energy<mission.energy||s.hunger<mission.hunger)),
      offer&&!jobGate(s,offer)&&note('Yeni iş teklifi',offer[0]+' · '+cash(playerWage(s,offer))+' / vardiya',
        button('Teklifi kabul et',()=>set(v=>({...v,job:v.offer.job,offer:null,resigned:false})))),
      !owner&&starterWageMultiplier(s)>1&&note('Başlangıç vardiya desteği','İlk 18 vardiyada azalan ek ödeme. Şu an +%'+Math.round((starterWageMultiplier(s)-1)*100)+'.'),
      !owner&&!s.resigned&&note('Vardiya',s.lastShift===s.day?'Bugünkü vardiya tamamlandı.':
        lowSupplies?'Vardiya için '+shiftEnergy(shift)+' enerji ve '+shiftHunger(shift)+' tokluk gerekiyor.':market.crisis?
        'Kriz nedeniyle ücret teklifi %18 daha düşük.':'Otomatik vardiya yeni gün başında çalışır.',
      e('div',{className:'exp-buttons'},
        button(s.autoShift===false?'Otomatiği aç':'Otomatiği kapat',()=>set(v=>({...v,autoShift:v.autoShift===false}))),
        button('Bugün çalış',()=>set(workShift),s.lastShift===s.day||lowSupplies||Boolean(jobGate(s,shift))))),
      !owner&&!s.resigned&&Boolean(s.companies?.length)&&note('İstifa','Şirket yönetimine odaklan. Sonradan yeniden bir meslek seçebilirsin.',button('İstifa et',()=>C({description:'Maaşlı görevinden ayrılacaksın.',confirmLabel:'İstifayı onayla',run:()=>{set(v=>({...v,resigned:true,offer:null}));C(null)}}))),
      !owner&&e('div',{className:'finTabs',key:'job-filters'},['Uygun işler','Tüm meslekler'].map(name=>e('button',{key:name,className:careerFilter===name?'selected':'',onClick:()=>CareerFilter(name)},name))),
      !owner&&grid(careers.map((job,i)=>({job,i})).filter(({job,i})=>careerFilter==='Tüm meslekler'||i===selected||!jobGate(s,job)).sort((a,b)=>a.job[2]-b.job[2]).map(({job,i})=>{
        const [name,xp,,,visual,experience]=job;
        const gate=jobGate(s,job);
        return e(Card,{key:name,title:name,tile:typeof visual==='number'?'career-'+visual:visual,cost:playerWage(s,job),costLabel:' / vardiya',
          description:xp+' XP · '+experience+' vardiya deneyimi · '+shiftEnergy(job)+' enerji · '+shiftHunger(job)+' tokluk'+(job[6]?' · '+[job[6]].flat().map(id=>courses.find(course=>course.id===id)?.name||id).join(', '):''),
          button:i===selected&&!s.resigned?'Aktif görev':gate||'Göreve geç',disabled:(i===selected&&!s.resigned)||Boolean(gate),
          action:()=>set(v=>jobGate(v,job)?v:{...v,job:i,offer:null,resigned:false})});
      })),
    ];
  }
  if(page==='Araçlar'||page==='Emlak'){
    const housing=page==='Emlak';
    const catalog=housing?properties:vehicles.filter(v=>(v[4]||'car')===vehicleTab);
    return [
      title(housing?'İstanbul Emlak Portföyü':'İstanbul Araç Galerisi',housing?'Kiralar 30 oyun gününde bir kasaya eklenir.':vehicleTab==='car'?'Otomobil yurt içi kara yolculuğunu %15 ucuzlatır. Kasko 90 oyun günü geçerli.':'Kiraladığın araçtan her 30 oyun gününde gelir alırsın.'),
      !housing&&e('div',{className:'finTabs','aria-label':'Araç türleri'},[['car','Otomobil'],['air','Uçak'],['boat','Tekne']].map(([id,label])=>
        e('button',{key:id,className:vehicleTab===id?'selected':'','aria-pressed':vehicleTab===id,onClick:()=>VehicleTab(id)},label))),
      grid([...catalog].sort((a,b)=>a[1]-b[1]).map(([name,base,tile,rent,kind])=>{
        const cost=priceAt(s.day,base*(housing?1.6:1.55));
        const leaseRent=kind?Math.round(base*.0012):rent;
        const owned=assets.find(item=>item.page===page&&item.name===name);
        return e('div',{key:name,className:'property-wrapper'},
          itemPhoto(Card,name,typeof tile==='string'?tile:housing?photo(tile):'product-'+tile,cost,
            (housing||kind)?cash((owned?.monthlyRent??priceAt(s.day,leaseRent*30))*rentFactor(s,{page,kind}))+' / ay kira':tile===5?'Şehir içi ekonomik ulaşım':'Kişisel araç · yurt içi seyahat indirimi',
            owned?'Sahipsin':'Satın al',()=>buy(name,cost,{rent:leaseRent,kind,...((housing||kind)?{rented:false}:{})}),Boolean(owned)),
          owned&&((housing||kind)?e('div',{className:'exp-buttons'},
            kind&&e('span',{className:'rental-state'},owned.rented===true?'Kira aktif · Sonraki ödeme '+(30-(s.day-(owned.rentStarted??s.day))%30)+' oyun günü':'Kiraya verilebilir'),
            button((housing?owned.rented!==false:owned.rented===true)?'Kirayı sonlandır':(housing?'Mülkü kiraya ver':'Aracı kiraya ver'),()=>set(v=>({...v,assets:v.assets.map(a=>
              a.page===page&&a.name===name?{...a,rented:housing?a.rented===false:a.rented!==true,rentStarted:v.day,rent:leaseRent,monthlyRent:priceAt(v.day,leaseRent*30)}:a)}))),
            housing&&button(owned.insured?'Konut sigortalı':'Konut sigortası · 2.400 ₺',
              ()=>act(2400,v=>({...v,assets:v.assets.map(a=>a.page===page&&a.name===name?{...a,insured:true}:a)})),owned.insured)):
            !kind&&e('div',{className:'exp-buttons'},
              button((owned.kaskoUntil||0)>s.day?'Kasko · '+(owned.kaskoUntil-s.day)+' gün':'Kasko yaptır · '+cash(kaskoPremium(s.day,owned)),
                ()=>act(kaskoPremium(s.day,owned),v=>({...v,assets:v.assets.map(a=>a.page===page&&a.name===name?{...a,kaskoUntil:v.day+90}:a)})),(owned.kaskoUntil||0)>s.day),
              button((owned.repairUntil||0)>s.day?'Serviste · '+(owned.repairUntil-s.day)+' gün':'Aracı kullan',()=>{
                const roll=Math.random();
                set(v=>driveVehicle(v,name,roll));
              },s.lastDrive===s.day||(owned.repairUntil||0)>s.day||s.energy<6))));
      })),
    ];
  }
  if(page==='Eğitim & Ehliyet'){
    const canRenew=!passportValid(s)||(s.passportExpiry??Infinity)-s.day<=30;
    const passportCost=priceAt(s.day,14500);
    return [
      title('Eğitim Akademisi','Eğitime kaydol, oyun günü süresini tamamla ve sınavı geç.'),
      note('Pasaport',s.passportAt?'Teslim günü '+s.passportAt:passportValid(s)?(s.passportExpiry?'Geçerlilik sonu '+s.passportExpiry+'. gün':'Pasaport geçerli'):'Yurt dışına çıkmak için geçerli pasaport gerekir.',
        button(s.passportAt?'Başvuru alındı':(s.passport?'Pasaportu yenile':'Pasaport başvurusu')+' · '+cash(passportCost),
          ()=>act(passportCost,v=>({...v,passportAt:v.day+3})),!canRenew||Boolean(s.passportAt))),
      grid(courses.map(course=>{
        const cost=['driver','motor'].includes(course.id)?course.cost:priceAt(s.day,course.cost*(course.cost<30000?3.1:1.12)*courseDiscount(s,course.id));
        const enrolled=s.enrollments?.[course.id];
        const licensed=s.licenses?.[course.id];
        return e('article',{className:'modulecard exp-card',key:course.id},
          e(Photo,{tile:studyPhotos.includes(course.id)?'study-'+studyPhotos.indexOf(course.id):course.photo,lazy:true}),e('h3',null,course.name),
          e('p',null,course.days+' gün · '+cash(cost)+(courseDiscount(s,course.id)<1?' · Taksi indirimi %50':'')),
          credentialBenefits[course.id]&&e('p',{className:'gain'},(licensed?'Aktif bonus · ':'Belge bonusu · ')+credentialBenefits[course.id]),
          licensed?e('strong',{className:'gain'},'Belge alındı'):!enrolled?
          button('Eğitime kaydol',()=>act(cost,v=>({...v,enrollments:{...v.enrollments,[course.id]:v.day+course.days}}))):
          s.day<enrolled?e('p',null,'Eğitimin bitmesine '+(enrolled-s.day)+' gün kaldı'):
          e('div',{className:'exp-quiz'},e('b',null,course.question),course.choices.map((choice,i)=>button(choice,()=>{
            if(i!==course.answer){T('Tekrar dene. Ders notu: '+course.choices[course.answer]);return}
            set(v=>v.licenses?.[course.id]?v:{...v,licenses:{...v.licenses,[course.id]:true},xp:v.xp+7,...(course.id==='aid'?{aidRewardAt:v.day+18}:{})});
            T('Belge alındı');
          }))));
      })),
    ];
  }
  if(page==='Seyahat'){
    const travel=s.travel||{km:0,miles:0,spent:0,trips:0};
    const method=tripModes.find(item=>item.id===mode);
    const hasVehicle=assets.some(a=>a.page==='Araçlar'&&!a.kind);
    const knownRoutes=destinations.map(row=>row[1]==='Türkiye'?[({İzmit:'Kocaeli',Kapadokya:'Nevşehir'})[row[0]]||row[0],...row.slice(1)]:row);
    const existing=new Set([...knownRoutes.filter(row=>row[1]==='Türkiye').map(row=>row[0]),'İstanbul']);
    const routes=[...knownRoutes,['İstanbul','Türkiye',35,180,undefined],...extraDomesticRoutes(existing)].map(([city,country,km,base,tile])=>{
      const domestic=country==='Türkiye';
      const island=country===cyprusArea||country===southCyprus;
      const multiplier=domestic&&hasVehicle&&mode==='road'?.85:!domestic?1-vipLevel(s)*.02:1;
      const countryRate=domestic?1:({'Birleşik Krallık':1.34,'Japonya':1.29,'ABD':1.42,'BAE':1.26}[country]||1.16);
      const cost=priceAt(s.day,(base*.62+km*(domestic?1.15:2.45))*countryRate*multiplier*method.ratio*fareFactor(s,mode));
      const blocked=island&&mode==='road'?'Hava veya deniz yolunu seç':!domestic&&country!==cyprusArea&&!passportValid(s)?'Geçerli pasaport gerekli':
        mode==='sea'&&!['Tekirdağ','Bursa','İzmir','Trabzon','Antalya','Amsterdam','Dubai','Çanakkale','Kocaeli','İstanbul','Girne','Gazimağusa','Larnaka','Limasol','Baf'].includes(city)?'Deniz rotası yok':'';
      const visaRequired=!domestic&&country!==cyprusArea&&(s.visas?.[country]||0)<=s.day;
      return {city,country,km,tile,src:domestic?cityPhoto(city):undefined,cost,blocked,domestic,visaRequired,miles:Math.floor(km/5)};
    });
    const rows=routes.filter(item=>(filter==='Tümü'||(filter===cyprusArea?[cyprusArea,southCyprus].includes(item.country):filter==='Yurt içi'?item.domestic:!item.domestic&&item.country!==cyprusArea))&&
      (item.city+' '+item.country).toLocaleLowerCase('tr').includes(cityQuery.toLocaleLowerCase('tr')));
    rows.sort((a,b)=>sort==='price'?a.cost-b.cost:sort==='name'?a.city.localeCompare(b.city,'tr'):a.km-b.km);
    const selected=rows.find(item=>item.city===route);
    const booked=s.lastTravel===s.day;
    const employed=Boolean(!isHolding(s)&&!s.resigned&&s.shifts&&(s.unemployedUntil||0)<=s.day);
    const needsLeave=employed&&(s.leaveUntil||0)<s.day;
    const income=employed?wageAt(s.day,(careers[s.job??0]||careers[0])[2]):0;
    function applyVisa(item){
      const minimum=priceAt(s.day,Math.max(1800,Math.round(item.cost/5)));
      if(Math.max(income,isHolding(s)?s.lastIncome||0:0)<minimum){
        C({description:'Oyun içi vize başvurusu reddedildi. Günlük ücretin en az '+cash(minimum)+' olmalı.',
          confirmLabel:'Anladım',run:()=>C(null)});
        return;
      }
      const fee=priceAt(s.day,Math.max(4500,Math.round(item.cost*.28)));
      act(fee,v=>({...v,visas:{...v.visas,[item.country]:v.day+60}}));
    }
    function book(item,useMiles=false){
      if(!canBookTravel(s,item,mode,useMiles,s.day))return;
      if(needsLeave){
        if(s.leaveDeniedOn===s.day){T('Bugünkü izin talebin reddedildi. Yarın tekrar başvurabilirsin.');return}
        C({title:'Seyahat izni',art:'club-12',description:item.city+' seyahati için işverenden izin gerekiyor. 14 oyun gününde 4 seyahat iş sözleşmeni sona erdirir.',
          confirmLabel:'Bir günlük izin iste',run:()=>{const approved=leaveDecision(s);set(v=>v.day!==s.day?v:approved?{...v,leaveUntil:v.day}:{...v,leaveDeniedOn:v.day});C(null);T(approved?'Seyahat izni onaylandı':'İşveren bugün izin vermedi')}});
        return;
      }
      const debit=useMiles?mileFare(item,mode):0;
      const paid=useMiles?0:item.cost;
      act(paid,v=>{
        const old=v.travel||travel;
        if(v.lastTravel===v.day)return v;
        const trip={...v,lastTravel:v.day,happy:cap(v.happy+18+(v.licenses?.hospitalityOps?2:0)),xp:v.xp+2,
          travel:{km:old.km+item.km,miles:mileBalance(v)+(useMiles?-debit:item.miles),spent:old.spent+paid,trips:old.trips+1,last:item.city,
            cities:[...new Set([...(old.cities||old.recent?.map(t=>t.city)||[]),item.city])],countries:[...new Set([...(old.countries||old.recent?.map(t=>t.country).filter(Boolean)||[]),item.country])],
            flights:(old.flights??old.recent?.filter(t=>t.mode==='Uçak').length??0)+(mode==='air'?1:0),milesEarned:(old.milesEarned??old.miles)+(useMiles?0:item.miles),
            recent:[{city:item.city,km:item.km,cost:paid,milesSpent:debit,day:v.day,country:item.country,mode:method.label},...(old.recent||[])].slice(0,8)}};
        const employeeTrip=workTrip(trip,old.recent||[]);
        return mode==='road'?employeeTrip:tally(employeeTrip,mode==='air'?'flight':'sea',item.miles);
      },null,v=>canBookTravel(v,item,mode,useMiles,s.day));
    }
    return [
      metrics(['Toplam mesafe',number(travel.km)+' km'],['Mil puanı',number(travel.miles)],['Toplam harcama',cash(travel.spent)],
        ['Pasaport',passportValid(s)?'Geçerli':'Gerekli'],['Uçuş puanı',s.ledger?.flight||0],['Deniz puanı',s.ledger?.sea||0]),
      note('Seyahat planı',travel.last?'Son rota: İstanbul → '+travel.last:'İstanbul çıkışlı tek yön rotası seç.',
        e('div',{className:'exp-buttons'},e('input',{placeholder:'Şehir veya ülke ara',value:cityQuery,onChange:x=>CityQuery(x.target.value),'aria-label':'Şehir veya ülke ara'}),
          e('select',{'aria-label':'Rota sıralaması',value:sort,onChange:x=>Sort(x.target.value)},
            e('option',{value:'near'},'En yakın'),e('option',{value:'price'},'En ucuz'),e('option',{value:'name'},'Şehir adı')))),
      e('div',{className:'finTabs',key:'filters'},['Tümü','Yurt içi','Yurt dışı',cyprusArea].map(name=>e('button',{key:name,className:filter===name?'selected':'',onClick:()=>Filter(name)},name))),
      e('div',{className:'finTabs',key:'modes'},tripModes.map(item=>e('button',{key:item.id,className:mode===item.id?'selected':'',onClick:()=>Mode(item.id)},item.label))),
      selected&&e('div',{key:'selected-route',className:'selected-route',ref:routeDetails},note('İstanbul → '+selected.city,method.label+' · '+number(selected.km)+' km · '+cash(selected.cost)+' · +'+selected.miles+' mil',
        e('div',{className:'exp-buttons'},button(booked?'Bugünkü seyahat tamamlandı':selected.blocked||(selected.visaRequired?'Oyun içi vizeye başvur':needsLeave?(s.leaveDeniedOn===s.day?'İzin reddedildi':'Seyahat izni iste'):'Bileti al'),()=>selected.visaRequired?applyVisa(selected):book(selected),booked||Boolean(selected.blocked)||(needsLeave&&s.leaveDeniedOn===s.day)),
        !selected.blocked&&!selected.visaRequired&&mileFare(selected,mode)>0&&button(number(mileFare(selected,mode))+' mil ile al',()=>book(selected,true),booked||mileBalance(s)<mileFare(selected,mode)||(needsLeave&&s.leaveDeniedOn===s.day))))),
      booked&&cyprusStops.includes(travel.last)&&note('Ada konaklaması',travel.last,button('Kıbrıs otelleri ve oyun salonu',()=>open('Kıbrıs'))),
      !rows.length&&title('Rota bulunamadı','Aramayı veya filtreleri değiştir.'),
      grid(rows.map(item=>e(Card,{key:item.city,title:item.city,tile:item.tile,src:item.src,cost:item.cost,
        description:([['Gazimağusa','Kapalı Maraş'],['Lefkoşa','Bandabuliya Çarşısı']].find(([name])=>name===item.city)?.[1]||item.country)+' · '+number(item.km)+' km · +'+number(item.miles)+' mil',
        button:item.city===route?'Rota seçildi':'Rotayı incele',action:()=>Route(item.city),disabled:item.city===route}))),
      (travel.recent||[]).length>0&&e('section',{key:'trip-history',className:'life-actions'},e('h2',null,'Son seyahatler'),
        e('div',null,travel.recent.map((trip,i)=>e('p',{key:i},trip.day+'. gün · '+trip.city+' · '+trip.mode+' · '+(trip.milesSpent?number(trip.milesSpent)+' mil':cash(trip.cost)))))),
    ];
  }
  if(page==='Holding'){
    const expanded=investmentCatalog(facilities);
    const projects=(s.projects||[]).filter(p=>(p.city||'İstanbul')===photoCity), holding=isHolding(s), gate=holdingGate(s);

    const stage=holding?3:(s.businessStage??((s.companies||[]).length?0:-1));
    const next=businessStages[stage+1];
    const group=businessStages[Math.max(0,stage)][0];
    const reason=next&&(s.xp<next[2]?next[2]+' XP gerekli':(s.shifts||0)<next[3]?next[3]+' vardiya gerekli':
       stage===2?gate:stage>=0&&!s.brand?'Marka tescili gerekli':'');
    const categories=['Tümü',...new Set(expanded.map(item=>item.category).filter(Boolean))];
    const investmentCost=p=>investmentQuote(s,p);
    const investmentGate=p=>investmentRestriction(s,p,photoCity);
    return [
      e('nav',{className:'holding-command',key:'holding-tabs','aria-label':'Holding bölümleri'},
        [['Yönetim','Genel Bakış','Şirketler'],['Sermaye','Yatırımlar','Portföy'],['Büyüme','Mega Projeler','Ar-Ge']].map(([label,...names])=>
          e('div',{key:label},e('small',null,label),e('div',{className:'finTabs'},names.map(name=>
            e('button',{key:name,className:holdingPane===name?'selected':'','aria-pressed':holdingPane===name,onClick:()=>HoldingPane(name)},name)))))),
      holdingPane==='Genel Bakış'&&e('ol',{className:'holding-roadmap',key:'roadmap'},businessStages.map(([name,cost,xp,shifts],i)=>
        e('li',{key:name,'data-stage':i===stage?'current':i<stage?'complete':'locked'},
          e('span',null,'0'+(i+1)),e('strong',null,name),
          e('small',null,i<=stage?'Kazanıldı':cash(priceAt(s.day,i===0?firstCompanyCost(s):cost))+' · '+xp+' XP · '+shifts+' vardiya')))),
      holdingPane==='Şirketler'&&e(Companies,{key:'companies-panel',s,set,act,T,Photo,photoCity}),
      holdingPane==='Genel Bakış'&&e('div',{className:'holding-dashboard',key:'holding-dashboard'},e(Photo,{tile:'club-15'}),note(stage<0?'İşletme kurulmadı':group,
        reason||'Mahalle işletmesi → kurumsal şirket → plaza → holding',
        stage<0?button('Şirket kurma ekranı',()=>HoldingPane('Şirketler')):next?button(next[0]+' seviyesine geç · '+cash(priceAt(s.day,next[1])),
          ()=>act(priceAt(s.day,next[1]),v=>({...v,businessStage:stage+1,holding:stage===2,xp:v.xp+12})),Boolean(reason)):null)),
      holdingPane==='Mega Projeler'&&grid(megaProjects.map(project=>{
        const gate=megaGate(s,project,photoCity,founder);
        return e('article',{className:'modulecard exp-card mega-card',key:project.name},
          e(Photo,{tile:project.tile,lazy:true}),e('h3',null,project.name),
          e('strong',null,number(project.diamonds)+' elmas'),
          e('p',null,project.days+' oyun günü · '+cash(project.income-project.materials)+' tahmini günlük net gelir'),
          e('p',null,project.development+' geliştirilmiş tesis · '+photoCity),
          button(gate||'Yatırımı başlat',()=>C({title:project.name,art:project.tile,description:project.diamonds+' elmas karşılığında inşaat başlayacak.',confirmLabel:'İnşaatı başlat',
            run:()=>{set(v=>startMega(v,project,photoCity,founder));C(null)}}),Boolean(gate)));
      })),
      holdingPane==='Ar-Ge'&&(!holding?title('Holding yetkisi gerekli','Ar-Ge, Holding aşamasından sonra açılır.'):
        grid(research.map(([id,name,cost,days,benefit])=>itemPhoto(Card,name,'future-2',priceAt(s.day,cost),
          benefit+' · '+days+' oyun günü',s.research?.[id]?s.research[id]<=s.day?'Tamamlandı':'Araştırılıyor':'Araştır',
          ()=>act(priceAt(s.day,cost),v=>({...v,research:{...v.research,[id]:v.day+days}})),Boolean(s.research?.[id]))))),
      holdingPane==='Genel Bakış'&&metrics(['Aktif tesis',projects.filter(p=>p.ready<=s.day).length],['İnşaat',projects.filter(p=>p.ready>s.day).length],['Şehir geliri bonusu','%'+Math.round((cityIncomeBonus(s,photoCity)-1)*100)],['Geliştirilen tesis',cityDevelopment(s,photoCity)]),
      holdingPane==='Yatırımlar'&&note('Yatırım kataloğu',photoCity+' · Kuruluş bedeline göre sıralı',button(onlyAvailable?'Tüm yatırımları göster':'Açık yatırımları göster',()=>OnlyAvailable(!onlyAvailable))),
      holdingPane==='Yatırımlar'&&title('Şehir Yatırımları','Tesisler tamamlanınca günlük gelir üretir. Hangar ve liman için ilgili eğitim belgesi gerekir.'),
      holdingPane==='Portföy'&&e(ProjectLedger,{key:'project-ledger',s,act,set,photoCity,Photo,artByName:Object.fromEntries(expanded.map(p=>[p.name,p.tile]))}),
      holdingPane==='Yatırımlar'&&e('div',{className:'finTabs',key:'investment-filter'},categories.map(name=>
        e('button',{key:name,className:investmentCategory===name?'selected':'',onClick:()=>InvestmentCategory(name)},name))),
      holdingPane==='Yatırımlar'&&grid(expanded.filter(p=>(investmentCategory==='Tümü'||p.category===investmentCategory)&&(!onlyAvailable||!investmentGate(p))).sort((a,b)=>investmentCost(a)-investmentCost(b)).map(p=>{
        const own=projects.find(item=>item.name===p.name);
        const restriction=investmentGate(p);
        const allowed=!restriction;
        const price=investmentCost(p);
        const fleet=fleetSpec(p);
        return itemPhoto(Card,p.name,p.tile,price,
          own?(own.ready>s.day?'Kalan '+(own.ready-s.day)+' gün':'Faaliyette')+' · '+cash(priceAt(s.day,p.income))+' / gün':
          (starterProjectFactor(s,p)<1?Math.min(2,p.days):p.days)+' gün inşaat · '+cash(priceAt(s.day,p.income))+' brüt / gün'+(fleet?' · '+fleet.label+' satın alınmadan gelir yok':'')
          +(p.materials?' · '+cash(priceAt(s.day,p.materials))+' malzeme / gün':'')+(p.reserve?' · '+p.reserve+' ton rezerv':''),
          own?'Portföyünde':!allowed?restriction:'İnşa et',
          ()=>act(price,v=>constructInvestment(v,p,photoCity,price),null,v=>!investmentRestriction(v,p,photoCity)&&!v.projects?.some(item=>(item.city||'İstanbul')===photoCity&&item.name===p.name)),Boolean(own)||!allowed);
      })),
    ];
  }
  if(page==='Ayarlar'){
    const tabs=['Hesap ve kayıt','Ses ve ekran','Oynanış'];
    return [e('nav',{className:'finTabs settings-tabs',key:'settings-tabs','aria-label':'Ayar kategorileri'},tabs.map(name=>
      e('button',{key:name,className:settingsPane===name?'selected':'','aria-pressed':settingsPane===name,onClick:()=>SettingsPane(name)},name))),
      settingsPane==='Hesap ve kayıt'&&e('div',{className:'settings-account-grid',key:'account-grid'},
        note('Hesap ve kaynaklar',null,e('div',{className:'exp-buttons'},...['Kayıt ve Hesap','Oyuncu Profili'].map(name=>button(name,()=>open(name))))),
        note('Ödüller ve destek',null,e('div',{className:'exp-buttons'},...['Hediye Kodu','Başarımlar','Oyuna Destek','Kıbrıs'].map(name=>button(name,()=>open(name)))))),
      settingsPane==='Hesap ve kayıt'&&note('Profil portresi','İlerleme, seçtiğin portre serisinin görünümünü değiştirir.',
        e('div',{className:'exp-buttons'},button('Erkek portresi',()=>set(v=>({...v,portrait:'male'})),s.portrait!=='female'),
          button('Kadın portresi',()=>set(v=>({...v,portrait:'female'})),s.portrait==='female'))),
      settingsPane==='Ses ve ekran'&&note('Ses','Arka plan parçası, ses düzeyi ve dokunma efekti.',
        e('div',{className:'exp-buttons'},
          toggle('Arka plan müziği',s.music,()=>sound('music')),
          toggle('Dokunma sesi',s.effects!==false,()=>sound('effects')),
          e('select',{'aria-label':'Arka plan müziği',value:musicTracks.some(([id])=>id===s.musicTrack)?s.musicTrack:'kiyi',onChange:x=>audioSettings.track(x.target.value)},
            musicTracks.map(([id,label])=>e('option',{key:id,value:id},label))),
          e('input',{type:'range',min:0,max:100,value:s.musicVolume??45,'aria-label':'Müzik seviyesi',onChange:x=>audioSettings.volume(Number(x.target.value))}))),
      settingsPane==='Ses ve ekran'&&note('Ekran',isFullscreen?'Tam ekran etkin':'Tarayıcının desteklediği modu aç.',button(isFullscreen?'Tam ekrandan çık':'Tam ekran',fullscreen)),
      settingsPane==='Hesap ve kayıt'&&note('Oyuncu adı','Profil ve telefon ekranında kullanılır.',e('input',{maxLength:24,'aria-label':'Oyuncu adı',
        value:s.name??'',placeholder:'Oyuncu',onChange:x=>set(v=>({...v,name:x.target.value}))})),
      ...(settingsPane==='Oynanış'?settings:[]).map(([id,name,description])=>{
        const on=id==='autoShift'?s.autoShift!==false:Boolean(s[id]);
        return note(name,description,toggle(name,on,()=>set(v=>({...v,[id]:!on}))));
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
    const categoryFor=id=>id.startsWith('diamond')?'Elmas Paketleri':id.startsWith('cash')?'Para Paketleri':id.startsWith('boost')?'Hızlandırma':
      ['offline30','noads30'].includes(id)?'Abonelik':id.startsWith('vip-')?'VIP Paketleri':'Ayrıcalıklar';
    const art={diamond:'store-0',cash:'store-1',badge:'vip-0',chat:'vip-1',boost:'store-4',offline30:'store-5',noads30:'store-6',vip:'vip-3'};
    const paid=(list)=>e('div',{className:'photo-grid',key:'paid'},[...list].sort((a,b)=>a.price-b.price).map(bundle=>
      e(Card,{key:bundle.id,title:bundle.name,tile:art[bundle.id]??art[bundle.id.split('-')[0]]??'store-4',
        cost:bundle.price,exactPrice:true,costLabel:(bundle.billing==='monthly'||['offline30','noads30'].includes(bundle.id))?' / ay':'',
        description:bundle.description,button:'Ödeme henüz açık değil',disabled:true})));
    const tabs=e('div',{className:'finTabs',key:'store-tabs'},['Oyun içi','Elmas Paketleri','Para Paketleri','Hızlandırma','Abonelik','Ayrıcalıklar','VIP Paketleri'].map(name=>
      e('button',{key:name,className:shopCategory===name?'selected':'',onClick:()=>ShopCategory(name)},name)));
    if(page==='Oyuna Destek')return [title('Oyuna Destek','Paket kataloğu hazır. Ödeme bağlantısı henüz etkin değil.'),paid(bundles)];
    if(shopCategory!=='Oyun içi')return [tabs,paid([...bundles,...vipPacks].filter(b=>categoryFor(b.id)===shopCategory))];
    const boosts=[[10,2,4],[30,2,9],[60,2,16],[60,4,30]];
    return [
      tabs,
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
        e(Photo,{tile:'store-4'}),e('h3',null,minutes+' dakika ×'+factor+' XP'),
        button(price+' elmas',()=>redeem(price,v=>({...v,boost:{until:Date.now()+minutes*60000,factor}})),
          s.boost?.until>Date.now())))),
      note('VIP seviyeleri',null,button('VIP ayrıcalıklarını aç',()=>open('VIP Merkezi'))),
      title('Gerçek para paketleri','Standart çevrimdışı çalışma en fazla 20 dakika. Abonelik fiyatları katalogda, ödeme henüz kapalı.'),

    ];
  }
  if(page==='Banka')return e(Bank,{s,set,act,T,C});
  if(page==='Kulüpler'){
    const club=s.clubs?.[sport];
    const league=leagues[sport];
    const selected=league[team]||league[0];
    const qualifies=isHolding(s);
    const value=priceAt(s.day,teamValue(sport,selected[1])*2.55);
    const upgrade=priceAt(s.day,14000*((club?.upgrades||0)+1));
    const table=seasonTable(sport,club?.round||0,club?.season||1,club);
    return [
      e('div',{className:'finTabs',key:'sports'},[['football','Futbol'],['basketball','Basketbol']].map(([id,name])=>e('button',{
        key:id,className:sport===id?'selected':'',onClick:()=>{Sport(id);Team(0)},
      },name))),
      e('div',{className:'finTabs',key:'club-tabs'},['Lig','Fikstür','Kadro & Tesis','Sponsor','Sezon Arşivi'].map(name=>
        e('button',{key:name,className:clubPane===name?'selected':'',onClick:()=>ClubPane(name)},name))),
      metrics(['Lig',leagueLabel[sport]],['Sezon',club?.season||1],['Hafta',(club?.round||0)+' / '+clubRounds(sport)]),
      clubPane==='Lig'&&e('article',{className:'modulecard exp-league',key:'teams'},e(ClubCrest,{sport,index:club?.team??team,name:league[club?.team??team][0]}),
        e('h3',null,club?league[club.team][0]:'Takım satın al'),
        club?e('div',null,e('p',null,'Takım değeri: '+cash(priceAt(s.day,teamValue(sport,teamStrength(sport,club.team,club))))),
          e('p',null,club.last?'Son sezon: '+club.last.place+'. sıra · '+cash(club.last.award):'Her 4 oyun gününde bir lig haftası oynanır.'),
          button('Kadroyu geliştir · '+cash(upgrade),()=>act(upgrade,v=>({...v,clubs:{...v.clubs,[sport]:{...v.clubs[sport],upgrades:(v.clubs[sport].upgrades||0)+1}}})),(club.upgrades||0)>=8)):
        e('div',{className:'exp-buttons'},e('select',{'aria-label':'Takım seç',value:team,onChange:x=>Team(Number(x.target.value))},
          league.map(([name,power],i)=>e('option',{key:name,value:i},name+' · '+cash(priceAt(s.day,teamValue(sport,power)*2.55))))),
          button(qualifies?'Satın al · '+cash(value):'Holding gerekli',()=>act(value,v=>({...v,clubs:{...v.clubs,[sport]:{team,round:0,season:1,upgrades:0}}})),!qualifies))),
      clubPane==='Kadro & Tesis'&&(club?e(React.Fragment,{key:'squad'},
        note('Taktik çalışması','+1 takım gücü · en fazla 6 kademe.',
          button('Antrenman düzenle · '+cash(priceAt(s.day,5500)),()=>act(priceAt(s.day,5500),v=>({...v,
            clubs:{...v.clubs,[sport]:{...v.clubs[sport],tactics:(v.clubs[sport].tactics||0)+1}}})),(club.tactics||0)>=6)),
        e(ClubOperations,{key:'operations',club,sport,s,act,set,Photo})):title('Kulüp gerekli','Lig sekmesinden bir takım satın al.')),
      clubPane==='Fikstür'&&e('div',{className:'photo-grid',key:'fixtures'},
        [Math.max(1,club?.round||1),Math.min(clubRounds(sport),(club?.round||0)+1)].filter((week,i,a)=>a.indexOf(week)===i).map(week=>
          e('article',{className:'modulecard',key:week},e('h3',null,week+'. hafta'),
            roundResults(sport,week,club?.season||1,club).map(({a,b,home,away})=>
              e('div',{className:'fixture-row',key:a},e('span',null,e(ClubCrest,{sport,index:a,name:league[a][0]}),league[a][0]),
                e('b',null,week<=(club?.round||0)?home+' – '+away:'vs'),e('span',null,e(ClubCrest,{sport,index:b,name:league[b][0]}),league[b][0])))))),
      clubPane==='Sezon Arşivi'&&e('div',{className:'photo-grid',key:'history'},
        (club?.history||[]).length?club.history.map(item=>e('article',{className:'modulecard',key:item.season},
          e('h3',null,item.season+'. sezon'),e('p',null,item.place+'. sıra · '+cash(item.award)+' sezon ödülü'))):
        e('p',null,'Henüz tamamlanan sezon yok.')),
      clubPane==='Sponsor'&&note('Kulüp sponsorluğu',
        s.campaigns?.[sport]?.until>=s.day?s.campaigns[sport].team+' · Reklam sözleşmesi '+s.campaigns[sport].until+'. güne kadar aktif.':
        selected[0]+' · 42 gün reklam görünürlüğü ve 3 günde bir kampanya geliri. Alttaki takım listesinden kulüp seçebilirsin.',
        button(qualifies?'Sponsor ol · '+cash(priceAt(s.day,67500)):'Holding gerekli',()=>act(priceAt(s.day,67500),v=>({...v,campaigns:{...v.campaigns,[sport]:{team:selected[0],until:v.day+42,income:5800}}})),
          !qualifies||s.campaigns?.[sport]?.until>=s.day)),
      clubPane==='Sponsor'&&e('div',{className:'finTabs',key:'sponsor-team'},e('select',{'aria-label':'Sponsor olunacak takım',value:team,onChange:x=>Team(Number(x.target.value))},
        league.map(([name],i)=>e('option',{key:name,value:i},name)))),
      clubPane==='Lig'&&e('div',{className:'exp-table',key:'table'},e('table',null,
        e('thead',null,e('tr',null,...['#','Takım','Değer','O','G','B','M','A','Y','P'].map(t=>e('th',{key:t},t)))),
        e('tbody',null,table.map((row,i)=>e('tr',{key:row.name,className:club?.team===row.i?'owned':''},
          ...[i+1,e('span',{className:'team-cell'},e(ClubCrest,{sport,index:row.i,name:row.name}),row.name),cash(priceAt(s.day,teamValue(sport,teamStrength(sport,row.i,club)))),row.played,row.win,row.draw,row.loss,row.for,row.against,row.points].map((cell,j)=>e('td',{key:j},cell))))))),
    ];
  }
}
