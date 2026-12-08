import {districts} from './assets/districts.js';
import {provinces} from './assets/provinces.js';
import {tally} from './world.js?v=island1';

export const bankingProducts=[
 ['personal','İhtiyaç kredisi',.039,0.014],
 ['vehicle','Taşıt kredisi',.033,0.018],
 ['housing','Konut kredisi',.026,0.024],
];
export const bankCapital=2500000;
export function bankDistrict(plate,id){
 const row=districts[plate]?.find(([code])=>code===id);
 const province=provinces.find(([code])=>Number(code)===Number(plate))?.[1];
 return row&&province?{id,plate:Number(plate),province,name:row[1],population:row[2],
   employees:Math.min(28,Math.max(4,Math.ceil(row[2]/50000)+4))}:null;
}
export const branchPrice=branch=>350000+Math.round(branch.population*.32);
export const ownsBranch=(s,id)=>Boolean(s.bankEnterprise?.branches?.some(b=>b.id===id));
export function createRetailBank(s,name){
 return s.bankEnterprise?s:tally({...s,bankEnterprise:{name,branches:[],started:s.day,capital:bankCapital}},'spent',bankCapital);
}
export function openBranch(s,branch){
 if(!s.bankEnterprise||ownsBranch(s,branch.id))return s;
 const record={id:branch.id,plate:branch.plate,opened:s.day,cost:branchPrice(branch),products:bankingProducts.map(([id])=>id)};
 return tally({...s,bankEnterprise:{...s.bankEnterprise,branches:[...s.bankEnterprise.branches,record]}},'spent',branchPrice(branch));
}
export function branchStatement(location,enabled){
 const loans=bankingProducts.filter(([id])=>enabled.includes(id)).map(([id,,rate,demand])=>{
  const volume=Math.round(location.population*demand);
  const income=Math.round((140000+volume*400)*rate);
  return {id,volume,income};
 });
 const payroll=location.employees*460;
 return {loans,payroll,net:loans.reduce((sum,p)=>sum+p.income,0)-payroll};
}
export function settleBankBranches(s){
 if(s.day%30!==0||!s.bankEnterprise?.branches?.length||s.bankEnterprise.lastSettlement===s.day)return s;
 const due=s.bankEnterprise.branches.filter(b=>b.opened<s.day);
 if(!due.length)return s;
 const net=due.reduce((total,b)=>{
  const location=bankDistrict(b.plate,b.id);
  return total+(location?branchStatement(location,b.products).net:0);
 },0);
 const debited=Math.min(Math.max(0,s.bank),Math.max(0,-net));
 const credited=Math.max(0,net);
 return tally(tally({...s,bank:s.bank+credited-debited,
   liabilities:(s.liabilities||0)+Math.max(0,-net-debited),
   bankEnterprise:{...s.bankEnterprise,lastSettlement:s.day,lastNet:net},
   messages:[s.bankEnterprise.name+' · '+due.length+' şubenin aylık net sonucu '+net+' ₺',...s.messages].slice(0,50)},
   'earned',credited),'spent',debited);
}
