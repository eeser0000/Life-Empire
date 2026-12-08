import {billingDay} from './economy-calendar.js?v=wave1';
import {balanceSheet} from './finance.js?v=wave1';
import {tally} from './world.js?v=island1';

export function foodBudget(s){
 const wealth=balanceSheet(s).netAssets;
 return Math.min(120000,450+Math.floor(24*Math.sqrt(wealth/1000)));
}
export function settleMeals(s){
 if(!billingDay(s.day,'food')||s.day-(s.foodStatement?.day??-30)<20)return s;
 const total=foodBudget(s),paid=Math.min(Math.max(0,s.cash),total);
 const detail='Bu ay yemek masrafın '+total.toLocaleString('tr-TR')+' ₺ oldu.'+
   (paid<total?' Ödenemeyen '+(total-paid).toLocaleString('tr-TR')+' ₺ giderlere eklendi.':'');
 const id='meals-'+s.day;
 return tally({...s,cash:s.cash-paid,liabilities:(s.liabilities||0)+total-paid,foodStatement:{day:s.day,total},
  messages:['Yemek masrafı · '+detail,...s.messages].slice(0,50),
  incidents:[{id,title:'Aylık yemek masrafı',message:detail,tile:'bill-0'},...(s.incidents||[])].slice(0,16)},'spent',paid);
}
export const businessEvents=[
 {id:'gourmet',title:'Gurme ziyareti',duration:30,interval:150,delay:8,rate:1.5,
  applies:p=>p.category==='Küçük işletme'&&/fırın|pastane|lokanta|restoran|kafe|kahve|yemek|gıda/iu.test(p.name)},
 {id:'factory',title:'Fabrika sipariş sezonu',duration:14,interval:75,delay:12,rate:1.3,
  applies:p=>p.category==='Fabrika'},
 {id:'festival',title:'Şehir festivali',duration:7,interval:45,delay:17,rate:1.4,
  applies:p=>/İETT|taksi|metrobüs/iu.test(p.name)},
];
export function projectEvent(p,day){
 if(p.paused||day<p.ready)return null;
 return businessEvents.find(event=>event.applies(p)&&day>=p.ready+event.delay&&
   (day-p.ready-event.delay)%event.interval<event.duration)||null;
}
export function reportBusinessEvents(s){
 const reports=(s.projects||[]).flatMap(p=>{
   const event=projectEvent(p,s.day);
   return event&&(s.day-p.ready-event.delay)%event.interval===0?
     [event.title+' · '+p.name+' · '+event.duration+' gün brüt satış +%'+Math.round((event.rate-1)*100)]:[];
 });
 return reports.length?{...s,messages:[...reports,...s.messages].slice(0,50)}:s;
}
