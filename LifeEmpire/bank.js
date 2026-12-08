import {nextBillDay} from './economy-calendar.js?v=wave1';
import {BankBusiness} from './bank-business-ui.js?v=bankworks';
import React from 'https://esm.sh/react@18.3.1';
import {banks,balanceSheet,riskProfile,quoteLoan} from './finance.js?v=wave1';
import {payLoan} from './economy.js?v=region1';
const e=React.createElement;
const format=new Intl.NumberFormat('tr-TR',{style:'currency',currency:'TRY',maximumFractionDigits:0});
const cash=n=>format.format(n);
const percent=n=>new Intl.NumberFormat('tr-TR',{maximumFractionDigits:3}).format(n);
export function moneySlider(label,value,max,onChange,step=1){
 const chosen=Math.min(value,max);
 return e('div',{className:'bank-slider'},
  e('div',{className:'bank-slider-head'},e('label',null,label),e('strong',null,cash(chosen))),
  e('input',{type:'range',min:0,max,step,value:chosen,disabled:max<1,'aria-label':label,'aria-valuetext':cash(chosen),
    style:{'--slider-fill':(max>0?chosen/max*100:0)+'%'},onChange:x=>onChange(Number(x.target.value))}),
  e('div',{className:'bank-slider-foot'},e('small',null,'0 ₺'),e('small',null,cash(max))));
}
const metric=(title,value)=>e('div',{className:'exp-stat',key:title},e('small',null,title),e('strong',null,value));
const btn=(text,onClick,disabled=false)=>e('button',{key:text,onClick,disabled},text);
export function Bank({s,set,act,T,C}){
 const [bankId,Select]=React.useState('avrupa'),[months,Term]=React.useState(6);
 const [amount,Amount]=React.useState(1000),[tab,Tab]=React.useState('Krediler'),[deposit,Deposit]=React.useState(0);
 const bank=banks.find(item=>item.id===bankId);
 const sheet=balanceSheet(s),risk=riskProfile(s);
 const selectedAmount=Math.min(sheet.available,amount);
 const q=quoteLoan(s,bank,selectedAmount,months);
 const loans=s.loans||[];
 const account=s.overdraft;
 const accountBank=banks.find(item=>item.id===account?.bank)||bank;
 const reserve=Math.floor(sheet.available*.25);
 const advance=Math.min(amount,reserve);
 const cashCap=Math.max(0,Math.floor(Math.max(s.cash,s.bank)));
 function choose(item){
  Select(item.id);if(!item.terms.includes(months))Term(item.terms[0]);
 }
 function borrow(){
  if(!q.approved)return;
  const id=Date.now();
  C({description:bank.name+' · '+cash(selectedAmount)+' kredi · '+months+' ay · toplam '+cash(q.total),run:()=>{
    set(v=>{
      const latest=quoteLoan(v,bank,selectedAmount,months);
      if(!latest.approved)return v;
      return {...v,cash:v.cash+selectedAmount,loans:[...(v.loans||[]),{
        id,name:bank.name,bank:bank.id,balance:latest.total,principal:selectedAmount,installment:latest.payment,percent:latest.percent,due:nextBillDay(v.day+29,'loan'),billingCycle:true,
      }]};
    });C(null);T('Kredi işlemi tamamlandı');
  }});
 }
 const tabs=e('div',{className:'finTabs',key:'tabs'},['Krediler','Mevduat','Eksi Hesap','Bankam'].map(name=>
  e('button',{key:name,className:tab===name?'selected':'',onClick:()=>Tab(name)},name)));
 return [
  e('div',{className:'exp-metrics',key:'stats'},
    metric('Net mal varlığı',cash(sheet.netAssets)),metric(s.bankEnterprise?'%35 kredi tavanı':'%32 kredi tavanı',cash(sheet.ceiling)),
    metric('Kullanılabilir limit',cash(sheet.available)),metric('Kredi puanı',risk.score+' / 1000'),
    metric('Risk seviyesi',risk.band),metric('Borç / varlık',risk.load+'%')),
  tabs,
  tab==='Bankam'&&e(BankBusiness,{key:'enterprise',s,set,act}),
  tab==='Krediler'&&e('p',{className:'bank-collection-rule'},'Oyun içi tahsilat: 15 gün geciken taksit nakit veya banka bakiyesinden alınır. Bakiye yetmezse araç ya da emlak haczedilir. Bu varlıklar yoksa maaşın en çok %20’si kesilir.'),
  tab==='Krediler'&&e(React.Fragment,{key:'loans'},
   e('section',{className:'bank-list','aria-label':'Bankalar'},banks.map(item=>
    e('button',{key:item.id,className:bank.id===item.id?'selected':'',onClick:()=>choose(item),'aria-pressed':bank.id===item.id},
      e('b',null,item.name),e('span',null,'Aylık %'+percent(item.monthly)+' başlangıç'),
      e('small',null,'En az '+item.minScore+' puan · '+item.terms.at(-1)+' aya kadar')))),
   e('article',{className:'modulecard bank-panel'},e('h3',null,bank.name),
    moneySlider('Kredi tutarı',selectedAmount,sheet.available,Amount),
    e('div',{className:'finTabs'},bank.terms.map(term=>e('button',{key:term,className:months===term?'selected':'',onClick:()=>Term(term)},term+' ay'))),
    e('div',{className:'exp-metrics'},metric('Aylık oyun faizi','%'+percent(q.percent)),metric('Taksit',cash(q.payment)),
      metric('Toplam geri ödeme',cash(q.total))),
    e('p',null,risk.score<bank.minScore?'Bu banka en az '+bank.minScore+' kredi puanı istiyor.':'Geciken taksit ve ödenmemiş gider, risk puanını düşürür.'),
    btn('Kredi çek',borrow,!q.approved)),
   e('h3',{className:'section-title'},'Çekilen krediler'),
   e('div',{className:'photo-grid'},loans.map(l=>e('article',{className:'modulecard',key:l.id},
    e('h3',null,l.name),e('p',null,cash(l.balance)+' kalan · '+l.due+'. gün'),
    btn('Taksit öde',()=>set(v=>payLoan(v,l.id)),s.cash<Math.min(l.balance,l.installment)),
    btn('Krediyi kapat',()=>C({description:cash(l.balance)+' ödeyerek kredi kapanacak.',run:()=>{set(v=>payLoan(v,l.id,true));C(null)}}),s.cash<l.balance))))),
  tab==='Mevduat'&&e('article',{className:'modulecard bank-panel',key:'deposit'},e('h3',null,'Mevduat · '+cash(s.bank)),
    moneySlider('İşlem tutarı',deposit,cashCap,Deposit),
    btn('Yatır',()=>set(v=>deposit>v.cash?v:{...v,cash:v.cash-deposit,bank:v.bank+deposit}),deposit<1||deposit>s.cash),
    btn('Çek',()=>set(v=>deposit>v.bank?v:{...v,cash:v.cash+deposit,bank:v.bank-deposit}),deposit<1||deposit>s.bank)),
  tab==='Eksi Hesap'&&e('article',{className:'modulecard bank-panel',key:'advance'},e('h3',null,accountBank.name+' · Eksi hesap'),
    e('p',null,'Günlük oyun faizi %'+percent(accountBank.overdraft)+' · Kullanılabilir tutar '+cash(reserve)),
    e('p',null,'Güncel borç '+cash(account?.balance||0)),moneySlider('Eksi hesap tutarı',advance,reserve,Amount),
    btn('Avans kullan',()=>C({description:cash(advance)+' avans kullanılacak.',run:()=>{
      set(v=>v.overdraft?.balance||advance>Math.floor(balanceSheet(v).available*.25)?v:
        {...v,cash:v.cash+advance,overdraft:{bank:bank.id,balance:advance}});
      C(null);
    }}),advance<1||Boolean(account?.balance)||risk.score<bank.minScore),
    btn('Eksi hesabı öde',()=>set(v=>{
      const debt=v.overdraft?.balance||0,payment=Math.min(v.cash,debt);
      return {...v,cash:v.cash-payment,overdraft:{...v.overdraft,balance:debt-payment}};
    }),!account?.balance||s.cash<=0)),
 ];
}
