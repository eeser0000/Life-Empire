import {billingDay} from './economy-calendar.js?v=wave1';
export const levelFor=xp=>{
 const total=n=>Math.floor(28*n+12*n*n+2*n*n*n);
 let low=0,high=10000;
 while(low<high){const mid=Math.ceil((low+high)/2);if(total(mid)<=xp)low=mid;else high=mid-1}
 return {level:low+1,current:xp-total(low),target:total(low+1)-total(low)};
};
export const education=[
 ['motor','Motosiklet ehliyeti',25000,9],
 ['hygiene','Hijyen belgesi',32000,6],
 ['srcBus','SRC 2 · Yolcu taşımacılığı',125000,14],
 ['srcTruck','SRC 4 · Yük taşımacılığı',155000,16],
 ['psycho','Psikoteknik değerlendirme',98000,10],
 ['aid','İlk yardımcı eğitimi',85000,12],
 ['accounting','Kurumsal finans eğitimi',180000,18],
 ['maritime','Liman işletmeciliği eğitimi',245000,21],
 ['aviation','Havalimanı operasyon eğitimi',290000,25],
 ['electrical','Endüstriyel elektrik eğitimi',135000,12],
 ['hospitality','Konaklama işletmeciliği',105000,10],
 ['software','Yazılım ve veri analizi',165000,16],
 ['logistics','Depo ve stok yönetimi',116000,11],
];
export const businessStages=[
 ['Mahalle işletmesi',140000,0,0],['Kurumsal şirket',950000,140,60],
 ['Plaza',9500000,450,150],['Holding',85000000,1100,320],
];
export const research=[
 ['automation','Üretim otomasyonu',14000000,32,'İşletme üretim gelirine %12 katkı'],
 ['soil','Akıllı sulama',7500000,24,'Tarım ve hayvancılık gelirine %18 katkı'],
 ['logistics','Rota optimizasyonu',19500000,40,'Hava ve deniz lojistiğine %15 katkı'],
];
export const enterprise=[
 {name:'Trakya Akıllı Tarım Ağı',category:'Tarım',cost:4800000,days:24,income:74000,tile:'asset-2',tier:2},
 {name:'Marmara Süt ve Hayvancılık Tesisi',category:'Hayvancılık',cost:6500000,days:28,income:96000,tile:'asset-3',tier:2},
 {name:'Marmara Açık Deniz Terminali',category:'Deniz',cost:67000000,days:65,income:460000,tile:'asset-4',tier:3,fleetType:'ship',license:'maritime'},
 {name:'İstanbul Hava Kargo Merkezi',category:'Hava',cost:92000000,days:74,income:580000,tile:'investment-14',tier:3,license:'aviation'},
];
export function worldPhase(day){
 const n=((day-1)%360+360)%360;
 if(n>=230&&n<248)return {id:'unrest',title:'İç çatışma dönemi',demand:.53,wage:.58,art:6};
 if(n>=142&&n<161)return {id:'outbreak',title:'Salgın dönemi',demand:.62,wage:.7,art:4};
 if(n>=42&&n<60||n>=306&&n<326)return {id:'crash',title:'Mali kriz',demand:.68,wage:.76,art:7};
 return null;
}
const add=(s,id,title,message,art,cost=0)=>({...s,incidents:[{id,title,message,...(typeof art==='string'?{tile:art}:{art}),cost},...(s.incidents||[])].slice(0,16),messages:[title+' · '+message,...s.messages].slice(0,50)});
function expense(s,cost){
 const paid=Math.min(s.cash,cost);
 return {...s,cash:s.cash-paid,liabilities:(s.liabilities||0)+cost-paid,ledger:{...s.ledger,spent:(s.ledger?.spent||0)+paid}};
}
export function lifeEvents(previous,v){
 const day=v.day,phase=worldPhase(day),old=worldPhase(previous.day);
 if(phase?.id!==old?.id&&phase)v=add(v,'phase-'+day,phase.title,'Talep ve ücretler düştü.',phase.art);
 if(phase?.id==='crash'&&v.lastShift&&v.job>0&&day-(v.layoffAt||-100)>90&&(day+v.job)%5===0){
  v=add({...v,unemployedUntil:day+9,layoffAt:day},'layoff-'+day,'İş sözleşmesi sona erdi','Mali kriz nedeniyle 9 gün yeni işe geçiş kapalı.',7);
 }
 if(v.licenses?.aid&&!v.aidRewarded&&day>=(v.aidRewardAt||day+1)){
  v=add({...v,aidRewarded:true,cash:v.cash+27500},'aid-'+day,'Bir hayat kurtardın','Oyun içi ilk yardım görevi tamamlandı. 27.500 ₺ ödül.',4);
 }
 const phone=(v.assets||[]).filter(a=>a.page==='Telefon').findLast(a=>a.name===v.activePhone)||(v.assets||[]).findLast(a=>a.page==='Telefon');
 if(phone&&billingDay(day,'phone'))v=add(expense(v,1250),'phone-'+day,'Telefon faturası','Aylık fatura 1.250 ₺.','bill-1');
 if(phone&&!v.phoneBroken&&day-Math.max(phone.day||1,v.lastPhoneRepair||0,v.lastPhoneFault||0)>=210&&day%53===0)
  v=add({...v,phoneBroken:true,lastPhoneFault:day},'repair-'+day,'Telefon arızalandı','Onarım bedeli 9.500 ₺.',5);
 if(v.lastTravel&&day===v.lastTravel+1&&day%53===0&&day-(v.lastExtortionDay||0)>=180)
  v=add(expense({...v,lastExtortionDay:day},4200),'road-'+day,'Yolda haraç istendi','4.200 ₺ oyun gideri oluştu.',6);
 if((v.companies||[]).length&&day%173===0&&day-(v.lastExtortionDay||0)>=180)
  v=add(expense({...v,lastExtortionDay:day},19500),'company-'+day,'Şirkete haraç talebi','19.500 ₺ olağan dışı oyun gideri oluştu.',6);
 for(const [id,ready] of Object.entries(v.research||{})){
  if(ready===day)v=add(v,'research-'+id,'Ar-Ge tamamlandı',research.find(row=>row[0]===id)?.[1]||'Araştırma',7);
 }
 return v;
}
