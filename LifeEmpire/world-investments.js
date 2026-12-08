import {levelFor} from './future.js?v=expanse1';

export const worldInvestments=[
 {id:'salmon',region:'Norveç',permanent:'Somon üretim ağı',seasonal:'Fiyort ihracat sözleşmesi',level:5,cost:1800000},
 {id:'mines',region:'Afrika',permanent:'Maden işleme ağı',seasonal:'Bakır tedarik sözleşmesi',level:8,cost:6800000},
 {id:'rice',region:'Asya',permanent:'Pirinç üretim ağı',seasonal:'Hasat ve ihracat sözleşmesi',level:11,cost:17000000},
 {id:'meat',region:'Avrupa',permanent:'Et üretim ağı',seasonal:'Soğuk zincir tedarik sözleşmesi',level:14,cost:44000000},
];
export const worldTerm=360;
export const worldModeActive=(entry,day)=>Boolean(entry&&(entry.until==null||day<entry.until));
export function worldIncome(region,mode,level=1){
 return Math.ceil(region.cost*(mode==='seasonal'?.007:.005)*(1+(level-1)*.16));
}
export function worldQuote(region,mode,level=0){
 return Math.ceil(region.cost*(mode==='seasonal'?.75:1)*(level?(.15+level*.045):1));
}
export function worldGate(s,region,mode){
 if(!s.holding)return 'Holding gerekli';
 if(levelFor(s.xp).level<region.level)return 'Oyuncu seviyesi '+region.level+' gerekli';
 const entry=s.worldInvestments?.[region.id]?.[mode];
 if(worldModeActive(entry,s.day)&&entry.level>=20)return 'Tam kapasite';
 return '';
}
export function worldInvest(s,region,mode){
 if(worldGate(s,region,mode))return s;
 const entries=s.worldInvestments?.[region.id];
 const current=entries?.[mode];
 const active=worldModeActive(current,s.day);
 return {...s,worldInvestments:{...s.worldInvestments,[region.id]:{...entries,[mode]:{
  level:active?current.level+1:1,until:mode==='seasonal'?(active?current.until:s.day+worldTerm+1):null,
 }}}};
}
export function worldDailyIncome(s){
 return worldInvestments.reduce((sum,region)=>sum+['permanent','seasonal'].reduce((total,mode)=>{
  const entry=s.worldInvestments?.[region.id]?.[mode];
  return total+(worldModeActive(entry,s.day)?worldIncome(region,mode,entry.level):0);
 },0),0);
}
export const worldTenders=[
 {name:'Kuzey Atlantik gıda tedariki',type:'Uluslararası',tile:'tender-33',cost:25000000,rate:.19,days:90,playerLevel:8},
 {name:'Kıtalararası hammadde hattı',type:'Uluslararası',tile:'tender-35',cost:250000000,rate:.28,days:140,playerLevel:12},
 {name:'Asya ve Avrupa lojistik koridoru',type:'Uluslararası',tile:'tender-38',cost:15000000000,rate:.36,days:240,playerLevel:16},
 {name:'Küresel ticaret konsorsiyumu',type:'Uluslararası',tile:'tender-43',cost:1000000000000,rate:.43,days:360,playerLevel:20},
];
