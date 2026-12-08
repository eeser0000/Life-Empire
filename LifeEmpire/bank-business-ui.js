import React from 'https://esm.sh/react@18.3.1';
import {districts} from './assets/districts.js';
import {provinces} from './assets/provinces.js';
import {bankCapital,bankDistrict,bankingProducts,branchPrice,branchStatement,createRetailBank,openBranch,ownsBranch} from './enterprise-banking.js?v=bankworks';
const e=React.createElement;
const fmt=n=>Math.round(n).toLocaleString('tr-TR')+' ₺';
export function BankBusiness({s,set,act}){
 const [name,Name]=React.useState(''),[province,Province]=React.useState(34),[district,District]=React.useState(0);
 const business=s.bankEnterprise;
 const rows=districts[province]||[];
 const location=bankDistrict(province,district);
 if(!business)return e('section',{className:'modulecard'},e('h3',null,'Kendi bankanı kur'),
  e('p',null,fmt(bankCapital)+' kuruluş sermayesi · %35 kişisel kredi tavanı · daha düşük kredi faizi'),
  e('form',{className:'exp-buttons',onSubmit:event=>{
   event.preventDefault();const title=name.trim();if(title.length>=3)act(bankCapital,v=>createRetailBank(v,title),null,v=>!v.bankEnterprise);
  }},e('input',{value:name,onChange:x=>Name(x.target.value),required:true,minLength:3,maxLength:28,'aria-label':'Banka adı',placeholder:'Banka adı'}),
  e('button',{type:'submit'},'Bankayı kur')));
 return e('section',{className:'modulecard'},e('h3',null,business.name),e('p',null,business.branches.length+' şube · Aylık net sonuç mevduata yansır.'),
  business.lastNet!=null&&e('p',null,'Son ay net '+fmt(business.lastNet)),
  e('div',{className:'exp-buttons'},e('select',{value:province,'aria-label':'Şube ili',onChange:x=>{Province(Number(x.target.value));District(0)}},
   [...provinces].sort((a,b)=>a[1].localeCompare(b[1],'tr')).map(([code,label])=>e('option',{key:code,value:code},label))),
  e('select',{value:district,'aria-label':'Şube ilçesi',onChange:x=>District(Number(x.target.value))},
   e('option',{value:0},'İlçe seç'),rows.map(([id,label])=>e('option',{key:id,value:id},label)))),
  location&&e('div',{className:'exp-buttons'},e('span',null,location.name+' · '+location.population.toLocaleString('tr-TR')+' nüfus · '+location.employees+' çalışan'),
   e('button',{disabled:ownsBranch(s,district),onClick:()=>act(branchPrice(location),v=>openBranch(v,location),null,v=>!ownsBranch(v,district))},
    ownsBranch(s,district)?'Şube açık':'Şube aç · '+fmt(branchPrice(location)))),
  business.branches.map(branch=>{
   const record=bankDistrict(branch.plate,branch.id);
   if(!record)return null;
   const statement=branchStatement(record,branch.products);
   return e('article',{className:'modulecard',key:branch.id},e('h4',null,record.province+' / '+record.name),
    e('p',null,record.employees+' çalışan · '+fmt(statement.payroll)+' aylık maaş · '+fmt(statement.net)+' tahmini net'),
    ...bankingProducts.map(([id,label])=>e('label',{key:id,className:'branch-product'},
      e('input',{type:'checkbox',checked:branch.products.includes(id),onChange:event=>{
       const enabled=event.target.checked;
       set(v=>({...v,bankEnterprise:{...v.bankEnterprise,branches:v.bankEnterprise.branches.map(b=>b.id===branch.id?
        {...b,products:enabled?[...new Set([...b.products,id])]:b.products.filter(x=>x!==id)}:b)}}));
      }}),label,' · '+(statement.loans.find(loan=>loan.id===id)?.volume||0)+' aylık işlem')));
  }));
}
