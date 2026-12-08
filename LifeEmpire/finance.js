import {nextBillDay} from './economy-calendar.js?v=wave1';
export const banks=[
 {id:'atlas',name:'Atlas Bank',monthly:1.24,minScore:680,terms:[3,6,9,12],overdraft:.095},
 {id:'marmara',name:'Marmara Finans',monthly:1.52,minScore:590,terms:[3,6,9,12,18],overdraft:.11},
 {id:'bogaz',name:'Boğaz Katılım',monthly:1.64,minScore:560,terms:[6,9,12,18,24],overdraft:.125},
 {id:'pera',name:'Pera Dijital Bank',monthly:1.82,minScore:520,terms:[3,6,12,18],overdraft:.135},
 {id:'avrupa',name:'Avrupa Ticaret Bankası',monthly:2.07,minScore:470,terms:[6,12,18,24],overdraft:.15},
 {id:'kiyi',name:'Kıyı Finans',monthly:2.31,minScore:410,terms:[3,6,12,24],overdraft:.17},
];
export const vipThresholds=[5,15,35,70,125,200,300,440,620,850];
export const vipTier=points=>vipThresholds.filter(n=>(points||0)>=n).length;
export const bundles=[
 {id:'diamond-mini',name:'Cep Elmas Paketi',price:9.90,description:'15 elmas'},
 {id:'diamond-sapphire',name:'Safir Elmas Paketi',price:79.90,description:'160 elmas'},
 {id:'diamond-crystal',name:'Kristal Elmas Paketi',price:199.90,description:'375 elmas'},
 {id:'diamond-prestige',name:'Prestij Elmas Paketi',price:999.90,description:'2.100 elmas'},
 {id:'diamond-royal',name:'Kraliyet Elmas Kasası',price:449.90,description:'850 elmas · oyun içi proje ve paketlerde kullanılır'},
 {id:'diamond-empire',name:'İmparatorluk Elmas Hazinesi',price:749.90,description:'1.500 elmas · mega projeler ve hızlandırıcılar için'},
 {id:'cash-growth',name:'Büyüme Kasası',price:2199.90,description:'130.000 ₺ oyun parası · yatırım ve eğitim ön koşulları geçerli'},
 {id:'boost120',name:'Uzun Vardiya İvmesi',price:59.90,description:'120 dakika ×2 gelişim XP’si'},

 {id:'offline30',name:'Çevrimdışı Kazanç',price:300,description:'Aylık · 20 dakikalık ücretsiz otomatik kazancı 8 saate çıkarır'},
 {id:'noads30',name:'Reklamsız Oyun',price:130,description:'Aylık · reklam gösterimlerini kaldırır'},
 {id:'diamond-s',name:'Elmas Kesesi',price:19.90,description:'35 elmas ve VIP ilerlemesi'},
 {id:'diamond-m',name:'Elmas Kasası',price:49.90,description:'110 elmas ve VIP ilerlemesi'},
 {id:'cash',name:'Girişim Sermayesi',price:1500,description:'85.000 ₺ oyun parası · aşama kilitleri aynı'},
 {id:'cash-small',name:'İşletme Kasası',price:349,description:'18.000 ₺ oyun parası'},
 {id:'cash-mid',name:'Ticaret Kasası',price:790,description:'42.000 ₺ oyun parası'},
 {id:'diamond-l',name:'Elmas Sandığı',price:129,description:'250 elmas'},
 {id:'diamond-xl',name:'Elmas Hazinesi',price:299,description:'560 elmas'},
 {id:'badge',name:'Mavi Rozet',price:249.90,billing:'monthly',description:'Profil ve çevrimiçi sohbette mavi tik'},
 {id:'chat',name:'Sohbet Kişiselleştirme',price:199.90,billing:'monthly',description:'Sohbet etiketi ve renk seçenekleri'},
 {id:'boost10',name:'Hızlı Başlangıç',price:9.90,description:'10 dakika ×2 gelişim'},
 {id:'boost30',name:'Yarım Saat İvme',price:19.90,description:'30 dakika ×2 gelişim'},
 {id:'boost60',name:'Bir Saat İvme',price:39.90,description:'1 saat ×2 gelişim'},
 {id:'boost60x4',name:'Dört Kat İvme',price:69.90,description:'1 saat ×4 gelişim'},
];
const sum=(arr,fn)=>arr.reduce((n,item)=>n+fn(item),0);
const safe=n=>Number.isFinite(n)?Math.max(0,n):0;
export function balanceSheet(s){
 const cash=safe(s.cash)+safe(s.bank);
 const possessions=sum(s.assets||[],a=>safe(a.cost));
 const projects=sum(s.projects||[],p=>safe(p.cost||p.invested));
 const company=sum(s.companies||[],c=>safe(c.capital??18000));
 const securities=sum(Object.values(s.portfolioCost||{}),safe);
 const bankAssets=safe(s.bankEnterprise?.capital)+sum(s.bankEnterprise?.branches||[],branch=>safe(branch.cost));
 const assetValue=cash+possessions+projects+company+securities+bankAssets;
 const principal=sum(s.loans||[],loan=>safe(loan.principal??loan.balance))+safe(s.overdraft?.balance);
 const delinquent=safe(s.liabilities);
 const netAssets=Math.max(0,assetValue-principal-delinquent);
 const ceiling=Math.floor(netAssets*(s.bankEnterprise ? .35 : .32));
 return {assetValue,netAssets,principal,ceiling,available:Math.max(0,Math.floor(ceiling-principal))};
}
export function riskProfile(s){
 const sheet=balanceSheet(s);
 const debtLoad=sheet.principal/Math.max(1,sheet.assetValue);
 const late=(s.loans||[]).filter(l=>s.day>l.due).length;
 const base=s.creditScore??500;
 const score=Math.max(0,Math.min(1000,Math.round(base+Math.min(90,(s.shifts||0)*2)
    -Math.min(125,debtLoad*180)-late*32-(s.liabilities>0?36:0))));
 const band=score>=780?'Düşük':score>=630?'Dengeli':score>=470?'Yüksek':'Kritik';
 return {score,band,late,load:Math.round(debtLoad*100)};
}
export function quoteLoan(s,bank,amount,months){
 const risk=riskProfile(s);
 const limit=balanceSheet(s).available;
 const percent=(bank.monthly+(risk.score>=780?0:risk.score>=630?.18:risk.score>=470?.36:.55))*(s.bankEnterprise ? .85 : 1);
 const monthlyRate=percent/100;
 const payment=Math.ceil(amount*(monthlyRate/(1-(1+monthlyRate)**(-months))));
 const total=payment*months;
 const approved=Number.isSafeInteger(amount)&&amount>0&&amount<=limit&&risk.score>=bank.minScore&&bank.terms.includes(months);
 return {percent,payment,total,limit,approved,risk};
}
export function loanPayment(s,loan,payment){
 const remaining=loan.balance-payment;
 const originalPrincipal=safe(loan.principal??loan.balance);
 const principal=payment>=loan.balance?0:Math.max(0,originalPrincipal-Math.ceil(payment*originalPrincipal/loan.balance));
 return {...s,loans:s.loans.map(l=>l.id===loan.id?{...l,balance:remaining,principal,installment:l.baseInstallment||l.installment,due:l.billingCycle?nextBillDay(Math.max(s.day,l.due)+29,'loan'):Math.max(s.day,l.due)+30,lateAt:null}:l).filter(l=>l.balance>0)};
}
export function dailyFinance(s){
 const a=s.overdraft;
 if(!a?.balance)return s;
 const bank=banks.find(b=>b.id===a.bank)||banks[0];
 return {...s,overdraft:{...a,balance:a.balance+Math.max(1,Math.ceil(a.balance*bank.overdraft/100))}};
}
export function boostFactor(s,now=Date.now()){
 return s.boost?.until>now?s.boost.factor:1;
}

export const collectionGrace=15;
export const garnishmentRate=.20;
export function collectDefault(s,wage=0){
 const loan=(s.loans||[]).filter(l=>s.day>=l.due+collectionGrace)
   .sort((a,b)=>a.due-b.due)[0];
 if(!loan)return s;
 const eligible=(s.assets||[]).filter(a=>['Araçlar','Emlak'].includes(a.page)&&safe(a.cost)>0)
   .sort((a,b)=>a.cost-b.cost);
 const installment=Math.min(loan.balance,Math.max(1,loan.installment||loan.balance));
 const bank=safe(s.bank), liquid=safe(s.cash)+bank;
 let amount=0, cash=s.cash, savings=bank, assets=s.assets, summary='';
 if(liquid>=installment&&loan.collectedOn!==s.day){
   amount=installment;
   const useCash=Math.min(cash,amount);
   cash-=useCash;
   savings-=amount-useCash;
   summary='Gecikmiş taksit, nakit ve banka bakiyesinden tahsil edildi.';
 }else if(eligible.length&&loan.collectedOn!==s.day){
   const asset=eligible[0];
   const recovered=Math.max(1,Math.floor(asset.cost*.7));
   amount=Math.min(loan.balance,recovered);
   cash+=recovered-amount;
   assets=s.assets.filter(a=>a!==asset);
   summary=asset.name+' haczedildi. Satış bedelinin borcu aşan kısmı kasaya aktarıldı.';
 }else if(!eligible.length&&wage>0&&loan.withheldOn!==s.day){
   amount=Math.min(installment,Math.floor(wage*garnishmentRate),cash);
   cash-=amount;
   summary='Maaşından %20 oranında kesinti uygulandı.';
 }
 if(amount<=0)return s;
 const paid=loanPayment({...s,cash,bank:savings,assets},loan,amount);
 const loans=paid.loans.map(item=>item.id!==loan.id?item:
   {...item,due:amount<installment?loan.due:item.due,lateAt:amount<installment?loan.lateAt:item.lateAt,
     installment:amount<installment?installment-amount:item.installment,
     baseInstallment:loan.baseInstallment||loan.installment,collectedOn:s.day,withheldOn:wage>0?s.day:loan.withheldOn});
 const normalized=loans.map(item=>item.id===loan.id&&amount>=installment&&item.baseInstallment?
   {...item,installment:item.baseInstallment}:item);
 const message=summary+' Tahsilat '+amount.toLocaleString('tr-TR')+' ₺.';
 return {...paid,loans:normalized,ledger:{...s.ledger,spent:(s.ledger?.spent||0)+amount},
   messages:[message,...s.messages].slice(0,50),
   incidents:[{id:'collection-'+String(loan.id)+'-'+s.day,title:'Gecikmiş kredi tahsilatı',message,tile:'bill-6'},...(s.incidents||[])].slice(0,32)};
}
