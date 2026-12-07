import {isHolding,priceAt} from './cycle.js?v=executive1';
import {tally} from './world.js?v=industry1';

export function executiveAssignment(s){
 const owner=isHolding(s);
 if(!owner&&(s.resigned||s.job!==4||!['business','accounting','safety'].every(id=>s.licenses?.[id])||s.unemployedUntil>s.day))return null;
 const sites=owner?[
  ['Levent · Yönetim kurulu',24,16,11500,8],
  ['Tuzla · Tesis denetimi',32,22,16200,10],
  ['Ambarlı · Tedarikçi toplantısı',28,18,13600,9],
 ]:[
  ['Maslak · Bütçe toplantısı',18,12,2400,5],
  ['İkitelli · Operasyon denetimi',24,16,3600,7],
  ['Kozyatağı · Tedarikçi görüşmesi',20,14,2900,6],
 ];
 const [destination,energy,hunger,fee,xp]=sites[(s.day-1)%sites.length];
 return {destination,energy,hunger,fee:priceAt(s.day,fee),xp,owner};
}
export function completeAssignment(s,expectedDay){
 const mission=executiveAssignment(s);
 if(!mission||s.day!==expectedDay||s.executiveAt===s.day||s.energy<mission.energy||s.hunger<mission.hunger)return s;
 const {energy,hunger,fee,xp}=mission;
 return tally({...s,executiveAt:s.day,energy:s.energy-energy,hunger:s.hunger-hunger,cash:s.cash+fee,xp:s.xp+xp},'earned',fee);
}
export const kaskoPremium=(day,asset)=>priceAt(day,Math.max(1600,Math.round((asset.cost||45000)*.019)));
export function driveVehicle(s,name,roll){
 const car=(s.assets||[]).find(a=>a.page==='Araçlar'&&a.name===name);
 if(!car||s.lastDrive===s.day||(car.repairUntil||0)>s.day||s.energy<6)return s;
 const licensed=s.licenses?.[name==='Mavi Kurye Scooter'?'motor':'driver'];
 const insured=(car.kaskoUntil||0)>s.day;
 const crash=roll<(.055+(licensed?0:.08)+(s.energy<25?.065:0));
 const loss=crash?priceAt(s.day,Math.max(2300,Math.round((car.cost||45000)*.085))):0;
 const repair=insured?Math.ceil(loss*.15):loss;
 const fine=licensed?0:1300;
 const due=repair+fine;
 const paid=Math.min(s.cash,due);
 const details=[!licensed?'Ehliyetsiz sürüş cezası 1.300 ₺':null,crash?'Onarım '+repair.toLocaleString('tr-TR')+' ₺'+(insured?' · kasko %85 karşıladı':' · kasko yok'):null].filter(Boolean);
 const title=crash?'Araç kazası':'Ehliyetsiz sürüş cezası';
 const message=details.join(' · ')+(due>paid?' · Kalan borç '+(due-paid).toLocaleString('tr-TR')+' ₺':'');
 return tally({...s,lastDrive:s.day,energy:s.energy-6,health:Math.max(0,s.health-(crash?7:0)),cash:s.cash-paid,
   liabilities:(s.liabilities||0)+due-paid,
   assets:crash?s.assets.map(a=>a===car?{...a,repairUntil:s.day+3}:a):s.assets,
   incidents:due?[{id:'drive-'+s.day,title,message,art:6},...(s.incidents||[])].slice(0,32):s.incidents,
   messages:due?[title+' · '+message,...s.messages].slice(0,50):s.messages},'spent',paid);
}
