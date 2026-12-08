import {billingDay} from './economy-calendar.js?v=wave1';
import {cityProjectBonus} from './city-offers.js?v=region1';
import {priceAt,isHolding} from './cycle.js?v=region1';
import {tally} from './world.js?v=island1';

export const cityAllowed=(s,city)=>city==='İstanbul'||Boolean(s.unlockedCities?.includes(city));
export const activeCity=s=>cityAllowed(s,s.activeCity||s.photoCity)?(s.activeCity||s.photoCity):'İstanbul';
const projectCity=p=>p.city||'İstanbul';
export function cityDevelopment(s,city){
 return (s.projects||[]).filter(p=>projectCity(p)===city&&p.ready<=s.day&&(p.level||1)>=2).length;
}
export const cityIncomeBonus=(s,city)=>1+Math.min(.30,cityDevelopment(s,city)*.05);
export function projectKey(p){return JSON.stringify(p.districtId==null?[projectCity(p),p.name]:[projectCity(p),p.name,p.districtId]);}

const fleets={
 train:{label:'Tren',max:5,units:[['Yolcu treni',4200000,1],['Yük treni',7900000,1.65]]},
 ship:{label:'Gemi',max:6,units:[['Kıyı yük gemisi',12500000,1],['Konteyner gemisi',31500000,2.1]]},
 bus:{label:'Metrobüs',max:15,units:[['Körüklü metrobüs',1750000,1],['Elektrikli metrobüs',2900000,1.4]]},
 tram:{label:'Tramvay',max:8,units:[['Kent tramvayı',5300000,1],['Uzun dizi tramvay',8700000,1.6]]},
};
export function fleetSpec(p){
 if(p.fleetType)return fleets[p.fleetType];
 if(/Tren Garı/.test(p.name))return fleets.train;
 if(/Liman/.test(p.name)&&!/ihale/i.test(p.name))return fleets.ship;
 if(/Metrobüs|İETT İşletme/.test(p.name))return fleets.bus;
 if(/Tramvay/.test(p.name))return fleets.tram;
 return null;
}
export const fleetCount=p=>Object.values(p.fleet||{}).reduce((total,units)=>total+units,0);
export function projectOperatingFactor(s,p){
 if(p.paused)return 0;
 const spec=fleetSpec(p);
 const capacity=spec?spec.units.reduce((total,[name,,power])=>total+(p.fleet?.[name]||0)*power,0):1;
 return capacity*cityIncomeBonus(s,projectCity(p))*cityProjectBonus(s,projectCity(p),p.category);
}
export function purchaseFleet(s,key,name){
 const project=(s.projects||[]).find(p=>projectKey(p)===key);
 if(!project||project.ready>s.day)return s;
 const spec=fleetSpec(project);
 if(!spec||fleetCount(project)>=spec.max)return s;
 const unit=spec.units.find(item=>item[0]===name);
 if(!unit)return s;
 return {...s,projects:s.projects.map(p=>p===project?{...p,fleet:{...p.fleet,[name]:(p.fleet?.[name]||0)+1}}:p)};
}
export function passTender(s,bid,city){
 if(!bid.premium)return '';
 if(!isHolding(s))return 'Holding gerekli';
 if(cityDevelopment(s,city)<bid.development)return bid.development+' geliştirilmiş şehir tesisi gerekli';
 return '';
}
export function periodicTax(previous,s){
 const earned=s.ledger?.earned||0;
 const base=previous.taxBaseline??(previous.ledger?.earned||0);
 if(!billingDay(s.day,'tax'))return previous.taxBaseline==null?{...s,taxBaseline:base}:s;
 const taxable=Math.max(0,earned-base-25000);
 const bill=Math.floor(taxable*.06);
 if(!bill)return {...s,taxBaseline:earned,lastTax:0};
 const paid=Math.min(s.cash,bill);
 const message='Dönem vergisi '+bill.toLocaleString('tr-TR')+' ₺ · ödenen '+paid.toLocaleString('tr-TR')+
  ' ₺ · kalan '+(bill-paid).toLocaleString('tr-TR')+' ₺.';
 return tally({...s,cash:s.cash-paid,taxBaseline:earned,lastTax:bill,liabilities:(s.liabilities||0)+bill-paid,
  incidents:[{id:'tax-'+s.day,title:'30 günlük vergi bildirimi',message,tile:'bill-2'},...(s.incidents||[])].slice(0,32),
  messages:[message,...s.messages].slice(0,50)},'spent',paid);
}
export const courseDiscount=(s,id)=>['srcBus','srcTruck','psycho'].includes(id)&&
 (s.assets||[]).some(a=>a.page==='Araçlar'&&a.name==='Sarı Rota Taksi') ? .5 : 1;
export const welcomeCode='LIFE2026';
export function redeemWelcome(s,code){
 if(code.trim().toLocaleUpperCase('en-US')!==welcomeCode||s.redeemedCodes?.includes(welcomeCode))return s;
 return {...s,diamonds:s.diamonds+5,redeemedCodes:[...(s.redeemedCodes||[]),welcomeCode]};
}
export const projectPrice=(day,p,hardPrice,vip)=>priceAt(day,(p.name.includes('Metrobüs')?p.cost:p.cost*(p.cost>100000?4.5:2))*hardPrice(p)*(1-vip*.02));
