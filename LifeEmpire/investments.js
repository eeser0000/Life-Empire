import {diversifyProjects} from './holding-art.js?v=detail1';
import {growthProjects,tiers} from './growth.js?v=island1';
import {enterprise} from './future.js?v=wave1';
import {projects} from './world.js?v=island1';
import {economy,priceAt,isHolding} from './cycle.js?v=region1';
import {hardPrice} from './balance.js';
import {cityAllowed,fleetSpec,projectPrice} from './industry.js?v=expanse1';
import {starterProjectFactor} from './pace.js?v=pace1';
import {vipTier} from './finance.js?v=wave1';

const families={
 'Küçük işletme':['Mahalle dükkânı','investment-0',18000,0],
 Hizmet:['İş ve danışmanlık merkezi','investment-1',26000,0],
 Fabrika:['Üretim fabrikası','industry-9',220000,1],
 Maden:['Maden ocağı','industry-12',185000,1],
 Plaza:['Ofis plazası','investment-7',390000,2],
 Holding:['Kurumsal iştirak','investment-9',1900000,3],
 Tarım:['Tarım işletmesi','asset-2',66000,0],
 Hayvancılık:['Hayvancılık tesisi','asset-3',95000,0],
 Deniz:['Yük limanı','asset-4',1900000,3,'ship'],
 Hava:['Hava lojistiği terminali','industry-7',2600000,3],
 Kara:['Karayolu operasyonu','industry-2',430000,2],
 Lojistik:['Dağıtım ve lojistik merkezi','industry-6',320000,1],
 'Telefon markası':['Mobil cihaz tesisi','industry-9',700000,2],
 'Yurt dışı':['Dış ticaret merkezi','asset-1',1200000,3],
 Ulaşım:['Şehir ulaşım hattı','industry-15',1600000,3,'tram'],
};
const areas=['Yıldız','Ufuk','Kuzey','Doğu','Batı','Güney','Sahil','Merkez','Poyraz','Güneş','Körfez','Duru','Mercek','Kanyon','Atlas'];
export function investmentCatalog(facilities){
 const base=[...growthProjects,...enterprise,...projects,...facilities.map(([name,cost,tile,days,income,license])=>({name,cost,tile:name.includes('Metrobüs')?'investment-17':'extra-'+tile,category:'Ulaşım',days,income,license})),
  {name:'İstanbul Market Ağı',cost:75000,tile:'asset-6',category:'Küçük işletme',days:4,income:470,site:0},
  {name:'Tuzla Üretim Tesisi',cost:350000,tile:'future-1',category:'Fabrika',days:14,income:3950,site:1},
  {name:'Levent Holding Merkezi',cost:250000,tile:'asset-7',category:'Plaza',days:10,income:2880,site:2}];
 return diversifyProjects([...base,...Object.entries(families).flatMap(([category,[title,tile,baseCost,tier,fleetType]])=>{
  const missing=15-base.filter(p=>p.category===category).length;
  return areas.slice(0,missing).map((name,i)=>{
   const cost=Math.round(baseCost*(1+i*.19));
   return {name:name+' '+title,category,tile,cost,tier,fleetType,days:4+(tier*6)+i,income:Math.round(cost*.016),
    materials:Math.round(cost*.004),foreign:category==='Yurt dışı',
    ...(category==='Maden'?{reserve:180+22*i,extraction:4+Math.floor(i/3)}:{})};
  });
 })]);
}
export const investmentQuote=(s,p)=>Math.round(projectPrice(s.day,p,hardPrice,vipTier(s.vipPoints))*starterProjectFactor(s,p));
export function investmentRestriction(s,p,city){
 const holding=isHolding(s),stage=holding?3:(s.businessStage??((s.companies||[]).length?0:-1));
 if(!cityAllowed(s,city))return 'Şehir kilitli';
 if((p.tier>=3||p.foreign||p.company||p.tender||fleetSpec(p)||/Hangar|Filo/.test(p.name))&&!holding)return 'Holding gerekli';
 if(p.tier===2&&stage<2)return 'Plaza aşaması gerekli';
 if(p.tier===1&&stage<1)return 'Kurumsal şirket gerekli';
 if(p.cost>=60000&&!s.brand)return 'Marka tescili gerekli';
 if(p.tier&&s.xp<tiers[p.tier].xp)return tiers[p.tier].xp+' XP gerekli';
 if(p.foreign&&(!s.passport||s.day>=(s.passportExpiry??Infinity)))return 'Pasaport gerekli';
 if(p.tender&&!s.wonIett)return 'İETT ihalesini kazan';
 if(p.license&&!s.licenses?.[p.license])return 'Belge gerekli';
 return '';
}
const paybackDays=p=>Math.max(1,Math.min(200-(p.days||0),p.reserve?Math.ceil(p.reserve/(p.extraction||1)):200));
export function projectBaseGross(p){
 const cost=p.baseInvestment??(p.invested||p.cost||0)/economy(Math.max(1,p.ready-(p.days||0))).inflation;
 return Math.max(p.income,(p.materials||0)+Math.ceil(cost/paybackDays(p)));
}
export function investmentProjection(s,p,cost=investmentQuote(s,p)){
 const materials=priceAt(s.day,p.materials||0);
 const gross=Math.max(priceAt(s.day,p.income),materials+Math.ceil(cost/paybackDays(p)));
 return {gross,materials,net:gross-materials};
}
export function starterBusinessBonus(s,p){
 const bonus=p.starterBonusUntil??(p.ready+45);
 return p.category==='Küçük işletme'&&s.day<bonus&&(p.starterBonusUntil!=null||(s.projects||[]).find(item=>item.category==='Küçük işletme')?.name===p.name)?1.5:1;
}
export function constructInvestment(s,p,city,cost){
 return {...s,projects:[...(s.projects||[]),{...p,city,cost,invested:cost,baseInvestment:cost/economy(s.day).inflation,
  ...(starterProjectFactor(s,p)<1?{starterBonusUntil:s.day+47}:{}),ready:s.day+(starterProjectFactor(s,p)<1?Math.min(2,p.days):p.days),
  level:1,...(p.reserve?{remaining:p.reserve}:{})}],xp:s.xp+5};
}
