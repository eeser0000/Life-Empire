import {businessDays} from './business-launch.js?v=launch1';
import {worldPhase} from './future.js?v=wave1';
export const cycleDays=180;
export const dayDuration=60_000;
export const freeOfflineMs=20*60000;
export const jobCatalog=[
 ['Atölye Operatörü',0,750,24,2,0,''],
 ['Kalite Teknisyeni',24,1250,26,3,6,''],
 ['Vardiya Sorumlusu',95,2300,28,13,24,'safety'],
 ['Operasyon Müdürü',240,4200,30,14,55,'business'],
 ['Genel Müdür',545,7500,32,15,115,['business','accounting','safety']],
 ['Mutfak Yardımcısı',0,540,18,0,0,'hygiene'],
 ['Şehir Kuryesi',12,710,22,1,3,'motor'],
 ['Otobüs Şoförü',44,1620,25,4,12,['driver','srcBus','psycho']],
 ['Elektrik Bakım Teknisyeni',60,1910,25,5,16,'safety'],
 ['Tır Şoförü',78,2060,28,6,20,['truck','srcTruck','psycho']],
 ['Yazılım Uzmanı',130,2750,23,7,30,'business'],
 ['Şantiye Şefi',175,3340,29,8,41,'safety'],
 ['Uçak Bakım Teknisyeni',218,3850,27,9,49,'safety'],
 ['Ticari Pilot',325,5450,32,10,75,'pilot'],
 ['Gemi Kaptanı',320,5200,31,11,70,'captain'],
 ['Ziraat Uzmanı',82,2100,24,12,18,''],
 ['Konaklama Operasyon Uzmanı',68,1940,23,'study-17',15,'hospitality'],
 ['Depo Planlama Uzmanı',92,2350,25,'study-19',22,'logistics'],
 ['Otomasyon Teknisyeni',155,3050,26,'study-16',37,['safety','electrical']],
 ['Veri Analisti',225,3920,24,'study-18',52,'software'],
];
export function economy(day=1){
 const period=Math.max(0,Math.floor((day-1)/cycleDays));
 const phase=((day-1)%90+90)%90;
 const disruption=worldPhase(day);
 const crisis=Boolean(disruption);
 const inflation=1.035**period;
 return {period,crisis,phase,inflation,wageMultiplier:1.032**period*(disruption?.wage??1),
   demand:disruption?.demand??(phase>=60&&phase<76?1.03:1),nextReview:(period+1)*cycleDays+1};
}
export const priceAt=(day,base)=>Math.max(0,Math.round(base*economy(day).inflation));
export const wageAt=(day,base)=>Math.max(0,Math.round(base*economy(day).wageMultiplier));
export const shiftEnergy=job=>Math.ceil(job[3]*.65);
export function jobGate(s,job){
 if(s.xp<job[1])return job[1]+' XP gerekli';
 if((s.shifts||0)<job[5])return job[5]+' vardiya deneyimi gerekli';
 if([job[6]].flat().filter(Boolean).some(id=>!s.licenses?.[id]))return 'Meslek belgeleri gerekli';
 if((s.unemployedUntil||0)>s.day)return 'İşe dönüş süresi dolmadı';
 return '';
}
export function nextOffer(s){
 const current=jobCatalog[s.job??0]||jobCatalog[0];
 return jobCatalog.map((job,index)=>({job,index}))
   .filter(({job})=>job[2]>current[2]&&!jobGate(s,job))
   .sort((a,b)=>a.job[2]-b.job[2])[0]?.index;
}
export function advanceClock(s,now,offline,step,idleSince){
 const limit=(s.offlinePassUntil||0)>now?8*60*60000:freeOfflineMs;
 const cutoff=Number.isFinite(idleSince)?idleSince+limit:now;
 if(now<s.nextDayAt)return s;
 let current=s;
 const overdue=Math.floor((now-s.nextDayAt)/dayDuration)+1;
 const maximum=offline?Math.floor(limit/dayDuration):4;
 const count=Math.max(0,Math.min(maximum,overdue,Math.floor((cutoff-s.nextDayAt)/dayDuration)+1));
 for(let n=0;n<count;n++)current=step(current,s.nextDayAt+n*dayDuration);
 const nextDayAt=overdue>count?now+dayDuration:s.nextDayAt+count*dayDuration;
 return {...current,nextDayAt,...(offline?{lastOfflineDays:count}:{})};
}
export function holdingGate(s){
 if(s.xp<260)return '260 XP gerekli';
 if(businessDays(s)<85)return '85 işletme günü gerekli';
 if(!s.brand)return 'Marka tescili gerekli';
 if(!s.starterBusiness&&!(s.companies||[]).some(c=>(c.city||'İstanbul')==='İstanbul'))return 'İstanbul’da merkez şirketi kur';
 const active=(s.projects||[]).filter(p=>p.ready<=s.day);
 if(!active.some(p=>p.tier>=2||p.category==='Plaza'||/Plaza|İş Merkezleri/.test(p.name)))return 'Faaliyette bir kurumsal plaza gerekli';
 if(active.length<3)return 'En az 3 faal yatırım gerekli';
 return '';
}
export function isHolding(s){
 return s.businessStage>=3||Boolean(s.holding)||(s.projects||[]).some(p=>p.tier===3&&p.ready<=s.day);
}
