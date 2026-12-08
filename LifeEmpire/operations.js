import {advertisedIncome} from './business-launch.js?v=launch1';
import {billingDay,holidayAt,holidayDemand} from './economy-calendar.js?v=wave1';
import {priceAt} from './cycle.js?v=region1';
import {projectKey,fleetSpec,fleetCount,purchaseFleet} from './industry.js?v=district1';
import {tally,upgradePrice} from './world.js?v=island1';
export const maxProjectLevel=5;
export const renewalCost=(s,p)=>priceAt(s.day,Math.ceil((p.cost||p.income*100)*.15));
export const canRenew=(s,p)=>p.reserve>0&&(p.remaining??p.reserve)<=0&&p.ready<=s.day;
export const canUpgrade=(s,p)=>!p.paused&&p.ready<=s.day&&(p.level||1)<maxProjectLevel&&(!p.reserve||(p.remaining??p.reserve)>0);
export function changeProject(s,key,kind){
 const target=s.projects.find(p=>projectKey(p)===key);
 if(!target||!(kind==='renew'?canRenew(s,target):canUpgrade(s,target)))return s;
 const cost=kind==='renew'?renewalCost(s,target):upgradePrice(target);
 return {...s,projects:s.projects.map(p=>p===target?{...p,...(kind==='renew'?{remaining:p.reserve,contracts:(p.contracts||0)+1,ready:s.day+3}:{level:(p.level||1)+1,ready:s.day+2}),
  invested:(p.invested||p.cost||0)+cost}:p)};
}
export function settleTenders(s){
 const due=(s.tenders||[]).filter(t=>t.due<=s.day&&Number.isFinite(t.cost)&&Number.isFinite(t.reward));
 if(!due.length)return s;
 const keys=new Set(s.completedBids||[]);
 let cash=s.cash, earned=0, wonIett=s.wonIett;
 for(const t of due){
   const key=t.key||t.name;
   if(keys.has(key))continue;
   keys.add(key);cash+=t.cost+t.reward;earned+=t.reward;
   wonIett=Boolean(wonIett||t.name==='İETT hat işletme ihalesi');
 }
 return tally({...s,cash,wonIett,completedBids:[...keys],tenders:s.tenders.filter(t=>!due.includes(t)),
  messages:['Vadesi dolan ihaleler ödendi · '+due.length+' sözleşme',...s.messages].slice(0,50)},'earned',earned);
}
export const contractProfit=(cost,reward)=>Math.min(reward,Math.floor(cost*.08));
export function runDirectors(s,catalog,quote,gate,start){
 let result=s;
 for(const company of s.companies||[]){
   const budget=company.directorBudget||0;
   if(!company.staff?.director||!budget)continue;
   const city=company.city||'İstanbul', projects=(result.projects||[]).filter(p=>(p.city||'İstanbul')===city);
   const cap=Math.min(result.cash,budget);
   const operations=projects.flatMap(p=>canRenew(result,p)?[{kind:'renew',p,cost:renewalCost(result,p)}]:
     canUpgrade(result,p)?[{kind:'upgrade',p,cost:upgradePrice(p)}]:[]);
   const fleet=projects.filter(p=>p.ready<=result.day&&!p.paused).flatMap(p=>{
     const spec=fleetSpec(p);
     if(!spec||fleetCount(p)>=spec.max)return [];
     const [unit,base]=spec.units[0];
     const cost=priceAt(result.day,base);
     return cost<=cap?[{kind:'fleet',p,unit,cost}]:[];
   }).sort((a,b)=>fleetCount(a.p)-fleetCount(b.p)||a.cost-b.cost)[0];
   const operation=operations.filter(o=>o.cost<=cap).sort((a,b)=>(a.kind==='renew'?0:1)-(b.kind==='renew'?0:1)||a.cost-b.cost)[0];
   const next=operation?.kind==='renew'?operation:fleet||operation||catalog.filter(p=>!gate(result,p,city)&&!projects.some(x=>x.name===p.name))
     .map(p=>({kind:'start',p,cost:quote(result,p)})).filter(o=>o.cost<=cap).sort((a,b)=>a.cost-b.cost)[0];
   if(!next)continue;
   const changed=next.kind==='start'?start(result,next.p,city,next.cost):next.kind==='fleet'?purchaseFleet(result,projectKey(next.p),next.unit):changeProject(result,projectKey(next.p),next.kind);
   if(changed===result)continue;
   result=tally(tally({...changed,cash:result.cash-next.cost,messages:[company.name+' yöneticisi · '+next.p.name+' · '+next.cost.toLocaleString('tr-TR')+' ₺',...result.messages].slice(0,50)},
     'spent',next.cost),'investment',next.cost);
 }
 return result;
}

export function updateBusinessOffers(s,marketing=0) {
 const offer=s.businessOffer;
 if(offer&&offer.expires>=s.day)return s;
 const state=offer?{...s,businessOffer:null}:s;
 if(s.day<(s.nextBusinessOfferDay||5))return state;
 const holiday=holidayAt(s.day);
 const eligible=(s.projects||[]).filter(p=>p.ready<=s.day&&!p.paused&&p.income>0&&
   (!p.reserve||(p.remaining??p.reserve)>0)).sort((a,b)=>(b.invested||b.cost||0)-(a.invested||a.cost||0));
 const campaign=holiday&&eligible.filter(holidayDemand);
 const selection=campaign?.length?campaign:eligible;
 const project=selection[s.day%Math.min(selection.length,4)];
 const company=(s.companies||[]).find(c=>(c.city||'İstanbul')===(project?.city||s.city||'İstanbul'));
 if(!project&&!company)return state;
 const business=project?.name||company.name;
 const titles=/fırın|pastane|lokanta|kafe|kahve|yemek/iu.test(business)?
   ['Doğum günü siparişi','Şirket yemeği']:['Kurumsal toplu sipariş','Hafta sonu hizmet anlaşması'];
 const stage=Math.max(0,s.businessStage||0);
 const expense=Math.min(750000,Math.max(800,Math.round((project?.income||550)*(.85+stage*.28))));
 const customers=['Ahmet A.','Elif D.','Deniz K.','Ece Y.','Mert S.','Zeynep T.','Selin B.'];
 const seed=(s.day*31+[...business].reduce((n,c)=>n+c.codePointAt(0),0))>>>0;
 const customer=customers[seed%customers.length];
 const bakery=/fırın|pastane|lokanta|kafe|kahve|yemek/iu.test(business);
 const products=bakery?['Çikolatalı pasta','Tuzlu kurabiye','Mini sandviç','Soğuk içecek']:
   project?.category==='Fabrika'?['Üretim partisi','Kalite kontrol paketi','Sevkiyat paketi']:
   ['Standart hizmet','Ek hizmet','Teslimat'];
 const lines=products.map((product,index)=>({product,quantity:2+((seed>>>index*3)%9)}));
 const orderValue=[4000,5200,6800,8400,10000][((seed^(seed>>>7))>>>0)%5];
 const basePayment=Math.max(orderValue,Math.round(expense*(2.15+stage*.22)));
 const ordinaryPayment=Math.round(basePayment*(campaign?.length?1.2:1)*(s.licenses?.eventSales?1.05:1));
 const payment=expense+advertisedIncome(ordinaryPayment-expense,marketing);
 return {...state,nextBusinessOfferDay:s.day+(campaign?.length?1:Math.max(2,3-stage)),businessOffer:{id:s.day,business,title:campaign?.length?holiday.name+' toplu siparişi':titles[Math.floor(s.day/3)%titles.length],
   city:project?.city||company?.city||s.city||'İstanbul',expense,payment,customer,lines,paymentMethod:'Kart',expires:s.day+2}};
}

export function resolveBusinessOffer(s,id,accepted) {
 const offer=s.businessOffer;
 if(!offer||id!==offer.id||s.day>offer.expires||(accepted&&s.cash<offer.expense))return s;
 const state={...s,businessOffer:null};
 if(!accepted)return state;
 return tally(tally({...state,cash:s.cash+offer.payment-offer.expense,cardTurnover:(s.cardTurnover||0)+(offer.paymentMethod==='Kart'?offer.payment:0),
   messages:[offer.title+' tamamlandı · '+offer.business,...s.messages].slice(0,50)},'spent',offer.expense),'earned',offer.payment);
}


export function settleCardTax(s){
 if(!billingDay(s.day,'card')||!s.cardTurnover||s.lastCardTaxDay===s.day)return s;
 const tax=Math.ceil(s.cardTurnover*.02);
 const collected=Math.min(Math.max(0,s.cash),tax);
 const message='Kart satışları için %2 oyun vergisi: '+tax.toLocaleString('tr-TR')+' ₺. Ödenen: '+collected.toLocaleString('tr-TR')+' ₺.';
 return tally({...s,cash:s.cash-collected,liabilities:(s.liabilities||0)+tax-collected,
   cardTurnover:0,lastCardTaxDay:s.day,messages:['Kart vergisi · '+message,...s.messages].slice(0,50),
   incidents:[{id:'card-tax-'+s.day,title:'Kart vergisi',message,tile:'bill-3'},...(s.incidents||[])].slice(0,24)},'spent',collected);
}
