import {advertisedIncome,businessDays} from './business-launch.js?v=launch1';
import {holidayAt,holidayFactor,officialClosure} from './economy-calendar.js?v=launch1';
import {coaches} from './clubs.js?v=clubs2';
import {economy,priceAt} from './cycle.js?v=region1';
export const ledgerKeys=['spent','investment','vacation','flight','sea','earned'];
export const roles=[
 {id:'worker',name:'Çalışan',wage:6600,effect:'+%12 üretim'},
 {id:'manager',name:'Müdür',wage:12800,effect:'+%22 verim, daha düşük kaza riski'},
 {id:'director',name:'Yönetici',wage:21800,effect:'+%36 verim, daha düşük hırsızlık riski'},
];
export const projects=[
 {name:'Çatalca Tarım Kooperatifi',category:'Tarım',cost:83000,days:7,income:1050,tile:'investment-11'},
 {name:'Silivri Süt Çiftliği',category:'Hayvancılık',cost:115000,days:8,income:1480,tile:'investment-12'},
 {name:'Haliç Yolcu Limanı',category:'Deniz',cost:330000,days:16,income:6200,tile:'investment-13',license:'captain'},
 {name:'İstanbul Bölgesel Havalimanı',category:'Hava',cost:850000,days:24,income:15300,tile:'extra-16',license:'pilot'},
 {name:'Sarı Rota Taksi Filosu',category:'Kara',cost:108000,days:5,income:1460,tile:'investment-15',license:'driver'},
 {name:'Kadıköy Dolmuş Hattı',category:'Kara',cost:165000,days:8,income:2380,tile:'investment-16',license:'driver'},
 {name:'İETT İşletme İhalesi',category:'Kara',cost:275000,days:12,income:4280,tile:'investment-17',license:'driver',tender:true},
 {name:'Marmara Tır Filosu',category:'Lojistik',cost:310000,days:13,income:4850,tile:'investment-18',license:'driver'},
 {name:'Anadolu Cep Teknolojileri',category:'Telefon markası',cost:480000,days:18,income:7600,tile:'investment-19',company:true},
 {name:'Berlin Dağıtım Merkezi',category:'Yurt dışı',cost:560000,days:20,income:8800,tile:'extra-33',foreign:true},
 {name:'Dubai Liman Ortaklığı',category:'Yurt dışı',cost:810000,days:27,income:14600,tile:'extra-35',foreign:true},
];
export const achievements=[
 ['bonus-countries','Dünya Gezgini','5 farklı yabancı ülkeye seyahat et',18,s=>new Set((s.travel?.countries||[]).filter(country=>!['Türkiye','Kıbrıs','Güney Kıbrıs'].includes(country))).size>=5],
 ['bonus-cities','Şehir Koleksiyoncusu','10 farklı şehir ziyaret et',14,s=>new Set([...(s.travel?.cities||[]),...(s.travel?.recent||[]).map(t=>t.city)]).size>=10],
 ['bonus-trips','Yüz Rota','100 seyahati tamamla',28,s=>(s.travel?.trips||0)>=100],
 ['bonus-flights','Gökyüzü Yolcusu','100 uçuşu tamamla',35,s=>(s.travel?.flights??s.travel?.recent?.filter(t=>t.mode==='Uçak').length??0)>=100],
 ['bonus-miles','Bin Mil','Toplam 1.000 mil kazan',12,s=>(s.travel?.milesEarned??s.travel?.miles??0)>=1000],

 ['bonus-fleet','Filo Amiri','Bir tesiste en az 3 filo aracı çalıştır',12,s=>(s.projects||[]).some(p=>p.ready<=s.day&&Object.values(p.fleet||{}).reduce((a,b)=>a+b,0)>=3)],
 ['bonus-city','Şehir Mimarı','Bir şehirde 3 tesisi ikinci seviyeye çıkar',20,s=>Object.values((s.projects||[]).filter(p=>p.level>=2&&p.ready<=s.day).reduce((counts,p)=>{const city=p.city||'İstanbul';return {...counts,[city]:(counts[city]||0)+1}},{})).some(n=>n>=3)],
 ['bonus-mega','Mega Proje Öncüsü','İnşaatı tamamlanmış bir mega proje işlet',30,s=>(s.projects||[]).some(p=>p.category==='Mega proje'&&p.ready<=s.day)],
 ['firstShift','İlk İşletme Günü','İşletmeni 1 gün çalıştır',3,s=>businessDays(s)>=1],
 ['fitness','Düzenli Sporcu','10 antrenman tamamla',5,s=>(s.assets||[]).filter(a=>a.page==='Spor').length>=10],
 ['founder','Kurucu','İlk şirketini kur',6,s=>(s.companies||[]).length>=1],
 ['investor','Yatırımcı','3 proje tamamla',7,s=>(s.projects||[]).filter(p=>p.ready<=s.day).length>=3],
 ['traveler','Gezgin','5.000 km seyahat et',7,s=>(s.travel?.km||0)>=5000],
 ['titleRace','Kulüp Başkanı','Bir lig sezonu tamamla',10,s=>Object.values(s.clubs||{}).some(c=>c.season>=2)],
 ['leader','Lider','250 XP kazan',10,s=>s.xp>=250],
 ['seasoned','Deneyimli İşletmeci','İşletmeni 60 gün çalıştır',12,s=>businessDays(s)>=60],
 ['academy','Akademi Mezunu','5 farklı belge edin',14,s=>Object.values(s.licenses||{}).filter(Boolean).length>=5],
 ['landlord','Mülk Yöneticisi','3 mülkü aktif kiraya ver',16,s=>(s.assets||[]).filter(a=>a.page==='Emlak'&&a.rented!==false).length>=3],
 ['globetrotter','Kıtalar Arası','25.000 km seyahat et',20,s=>(s.travel?.km||0)>=25000],
 ['science','Teknoloji Yatırımcısı','Holding seviyesine ulaş',22,s=>(s.businessStage||0)>=3],
 ['provinces','Bölge Ağı','İstanbul dışında 3 il aç',25,s=>new Set(s.unlockedCities||[]).size>=3],
];
export function achievementPoints(s){
 return achievements.reduce((total,[id,,,reward])=>total+(s.achievements?.[id]===true?reward*10:0),0);
}
export const achievementXp=reward=>reward*4;
const ranks=['Aday','Ekip Lideri','Şube Lideri','Bölge Lideri','İmparatorluk Lideri'];
export function leadership(xp){
 const rank=[15,65,150,300].filter(n=>xp>=n).length;
 return {rank,name:ranks[rank]};
}
export function tally(s,key,value){
 return {...s,ledger:{...s.ledger,[key]:(s.ledger?.[key]||0)+Math.max(0,value)}};
}
export function projectIncome(p){
 const level=p.level||1;
 return Math.round(p.income*(1+(level-1)*.38));
}
export function upgradePrice(p){return Math.ceil((p.cost||p.income*100)*(.42+((p.level||1)-1)*.22))}
export function monthlyPayroll(c){
 return roles.reduce((sum,role)=>sum+(c.staff?.[role.id]||0)*role.wage,0);
}
export function companyGross(c){
 return Math.round(920*(1+(c.staff?.worker||0)*.12+(c.staff?.manager||0)*.22+(c.staff?.director||0)*.36));
}
export const riskGrade=(day,i,salt)=>((day*113+i*71+salt*103)**2+day*29+i*13)%997;
export function worldDay(s,marketing=0){
 const messages=[];
 let gain=0,charge=0;
 const closed=officialClosure(s.day);
 const newYear=holidayAt(s.day)?.id==='new-year';
 const companies=(s.companies||[]).map((c,i)=>{
   if(closed)return {...c,lastRevenue:0,lastPayroll:0,lastMaterials:0,lastPremium:0};
   const revenue=Math.round(priceAt(s.day,companyGross(c))*economy(s.day).demand);
   const wage=Math.ceil(priceAt(s.day,monthlyPayroll(c))/30);
   const materials=Math.ceil(revenue*.19);
   const premium=c.insured?78:0;
   const bonus=newYear?Math.round(Math.max(0,revenue-wage-materials-premium)*(holidayFactor(s.day,{category:c.category||'Küçük işletme'})-1)):0;
   const adGain=advertisedIncome(revenue+bonus-wage-materials-premium,marketing)-(revenue+bonus-wage-materials-premium);
   gain+=revenue+bonus+adGain; charge+=wage+materials+premium;
   const roll=riskGrade(s.day,i+1,23);
   const issue=roll<Math.max(9,44-(c.staff?.manager||0)*11)?'İş kazası':
     roll>Math.min(990,946+(c.staff?.director||0)*18)?'Hırsızlık':'';
   const fee=issue?(c.insured?120:c.protected?350:1780):0;
   charge+=fee;
   if(issue)messages.push(c.name+' · '+issue+' · '+fee+' ₺');
   return {...c,lastRevenue:revenue+bonus+adGain,lastPayroll:wage,lastMaterials:materials,lastPremium:premium,lastIncident:issue||c.lastIncident};
 });
 for(const [i,a] of (s.assets||[]).entries()){
   if(a.page==='Emlak'&&riskGrade(s.day,i+2,61)<28){
     const repair=a.insured?310:Math.max(840,Math.round((a.cost||85000)*.017));
     charge+=repair;messages.push(a.name+' · Konut onarımı · '+repair+' ₺');
   }
 }
 if(!closed&&s.day%3===0){
   gain+=Object.values(s.campaigns||{}).filter(campaign=>campaign.until>=s.day)
     .reduce((sum,campaign)=>sum+campaign.income,0);
   for(const [sport,club] of Object.entries(s.clubs||{})){
     const sponsor=club.sponsor&&club.sponsor.until>=s.day?club.sponsor.income:0;
     gain+=sponsor;
     charge+=(coaches[club.coach]?.wage||0)*3;
     if(sponsor)messages.push('Kulüp sponsor geliri · '+sponsor+' ₺ ('+sport+')');
   }
 }
 let next={...s,companies,cash:Math.max(0,s.cash+gain-charge),
   liabilities:Math.max(0,(s.liabilities||0)+Math.max(0,charge-s.cash-gain)),
   messages:[...messages,...s.messages].slice(0,50)};
 next=tally(next,'earned',gain);
 return tally(next,'spent',Math.min(charge,s.cash+gain));
}
export const tripModes=[
 {id:'road',label:'Kara yolu',ratio:1},
 {id:'air',label:'Uçak',ratio:1.3},
 {id:'sea',label:'Deniz yolu',ratio:1.15},
];
export const transfers=[
 ['Cem Deniz','football','Forvet',72,19000],['Mert Karaca','football','Orta saha',78,36000],
 ['Efe Tunca','football','Defans',83,62000],['Deniz Ural','football','Kaleci',89,104000],
 ['Arda Kaya','basketball','Oyun kurucu',74,22000],['Can Solak','basketball','Şutör',80,41000],
 ['Leon Varga','basketball','Forvet',85,71000],['Miles Rowan','basketball','Pivot',91,123000],
];
