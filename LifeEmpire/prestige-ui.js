import React from 'https://esm.sh/react@18.3.1';
import {enterPrestige,prestigeGate,prestigePeriod,prestigeRivals,prestigeScore,prestigeWindow} from './prestige.js?v=region1';
const e=React.createElement;
export function Prestige({s,set,C}){
 const [now,Now]=React.useState(Date.now);
 React.useEffect(()=>{const id=setInterval(()=>Now(Date.now()),1000);return ()=>clearInterval(id)},[]);
 const slot=prestigeWindow(now), gate=prestigeGate(s,now), entry=s.prestige?.entry;
 const seconds=Math.max(0,Math.ceil(((slot+1)*prestigePeriod-now)/1000));
 const remaining=[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
 return e('section',{className:'modulecard prestige-court'},
  e('h3',null,'Holding Prestij Ligi'),e('p',null,'Simülasyon rakipleriyle 3 saatte bir yarış. Başvuru anındaki holding puanın kullanılır.'),
  e('p',null,'Dönem sonu '+remaining+' · Puanın '+prestigeScore(s)),
  e('ul',null,prestigeRivals(entry?.slot??slot).map(item=>e('li',{key:item.name},item.name+' · '+item.score+' puan'))),
  e('p',null,'Ödül · kalıcı prestij arması ve 1.000 oyun günü %8 üretim bonusu.'),
  s.prestige?.last&&e('p',null,s.prestige.last.won?'Son dönem: kazandın':'Son dönem: '+s.prestige.last.score+' puan · Rakip lider '+s.prestige.last.threshold),
  s.prestige?.bonusUntil>s.day&&e('strong',{className:'gain'},'Bonus: '+(s.prestige.bonusUntil-s.day)+' gün kaldı'),
  e('button',{disabled:Boolean(gate),onClick:()=>C({title:'Prestij başvurusu',description:'5.000.000 ₺ oyun parası katılım bedeli. Puanın kaydedilir.',confirmLabel:'Yarışa katıl',
    run:()=>{set(v=>enterPrestige(v,Date.now()));C(null)}})},gate||'Katıl · 5.000.000 ₺'));
}
