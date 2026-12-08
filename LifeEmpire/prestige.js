import {isHolding} from './cycle.js?v=region1';
import {tally} from './world.js?v=island1';
export const prestigePeriod=3*60*60*1000;
export const prestigeEntry=5000000;
export const prestigeWindow=now=>Math.floor(now/prestigePeriod);
const candidates=['Marmara Yatırım','Eksen Sanayi','Doruk Ticaret'];
export const prestigeScore=s=>{
 const active=(s.projects||[]).filter(p=>p.ready<=s.day&&!p.paused);
 return active.reduce((sum,p)=>sum+10+(p.level||1)*4+Math.min(25,Math.floor((p.invested||p.cost||0)/1500000)),0)
   +new Set(active.map(p=>p.category)).size*12+(s.companies||[]).length*9;
};
export const prestigeRivals=slot=>candidates.map((name,i)=>({name,score:180+i*30+Math.abs(slot*(i+13)%72)}));
export function prestigeGate(s,now){
 if(!isHolding(s))return 'Holding aşaması gerekli';
 const active=(s.projects||[]).filter(p=>p.ready<=s.day&&!p.paused);
 if(active.length<8||new Set(active.map(p=>p.category)).size<4)return '8 faal yatırım ve 4 ayrı sektör gerekli';
 if(s.prestige?.entry||s.prestige?.last?.slot===prestigeWindow(now))return 'Bu dönemde zaten katıldın';
 if(s.cash<prestigeEntry)return '5 milyon ₺ kasa gerekli';
 return '';
}
export function enterPrestige(s,now){
 if(prestigeGate(s,now))return s;
 return tally({...s,cash:s.cash-prestigeEntry,prestige:{...s.prestige,entry:{slot:prestigeWindow(now),score:prestigeScore(s)}}},'spent',prestigeEntry);
}
export function settlePrestige(s,now){
 const entry=s.prestige?.entry;
 if(!entry||entry.slot>=prestigeWindow(now))return s;
 const threshold=Math.max(...prestigeRivals(entry.slot).map(item=>item.score));
 const won=entry.score>threshold;
 const prestige={...s.prestige,entry:null,last:{...entry,won,threshold}};
 if(won){prestige.badge=true;prestige.bonusUntil=s.day+1000;}
 return {...s,prestige,messages:[won?'Prestij yarışmasını kazandın · 1.000 gün üretim bonusu':'Prestij yarışması tamamlandı',...s.messages].slice(0,50)};
}
export const prestigeFactor=(s,day)=>s.prestige?.bonusUntil>day?1.08:1;
