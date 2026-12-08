import {businessDays} from './business-launch.js?v=launch1';
export const businessFees={company:65000,brand:42500,holding:380000};
export const hardPrice=({tier=0,reserve,foreign})=>foreign?2.35:reserve?2.15:[1.7,2.15,2.3,2.65][tier]||2.15;
export const holdingEligible=s=>Boolean(s.holding);
export const gainHappiness=(s,n)=>({...s,happy:Math.min(100,s.happy+n)});
export function mealEffects(s,meal){
 const fullness=Math.max(0,s.hunger+meal.hunger-100);
 const served=s.foodDay===s.day?s.foodCount||0:0;
 return {...s,overateAt:s.hunger>=100?s.day:s.overateAt,foodDay:s.day,foodCount:served+1,
  hunger:Math.min(100,s.hunger+meal.hunger),fullness:Math.min(100,(s.fullness||0)+fullness),
  happy:Math.max(0,Math.min(100,s.happy+(served===0&&s.hunger<=65?Math.min(5,meal.happy):0)-(fullness>20?2:0)))};
}
export function tenderGate(s,b){
 if(!s.brand)return 'Marka tescili gerekli';
 if(businessDays(s)<45)return '45 işletme günü gerekli';
 if((b.type==='Kamu'||b.type==='Uluslararası')&&!holdingEligible(s))return 'Holding gerekli';
 return '';
}
export function economyNews(s,clock){
 const period=Math.floor(clock/20000);
 const headlines=[
  ['Piyasa bülteni','Bankalar ve şirketler yeni oyun günü bilançolarını hazırlıyor.'],
  ['İşletme gelişimi',businessDays(s)+' işletme günü tamamlandı. Eğitim belgeleri yatırım gelirini artırabilir.'],
  ['Yatırım masası','Son günlük işletme sonucu '+(s.lastIncome||0).toLocaleString('tr-TR')+' ₺.'],
  ['Ulaşım ve ticaret','Kamu ihaleleri ve büyük üretim tesislerinde Holding şartı uygulanıyor.'],
 ];
 return headlines[((period%headlines.length)+headlines.length)%headlines.length];
}
