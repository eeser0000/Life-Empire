import {projectKey} from './industry.js?v=district1';
export const laborFactor=p=>p.unionSlowdown ? .78 : 1;
export const laborPay=p=>p.unionPay||0;
export function createLaborDemands(s){
 let changed=false;
 const projects=(s.projects||[]).map(p=>{
  if(p.category!=='Fabrika'||p.paused||p.unionDemand||s.day<(p.nextUnionDay??p.ready+14))return p;
  changed=true;
  const increase=Math.max(25,Math.round(p.income*.035));
  return {...p,unionDemand:{day:s.day,increase}};
 });
 if(!changed)return s;
 const count=projects.filter(p=>p.unionDemand?.day===s.day).length;
 return {...s,projects,messages:[count+' fabrikada sendika zam talebi var. Holding → Portföy.',...s.messages].slice(0,50)};

}
export function resolveLabor(s,key,day,accept){
 const projects=(s.projects||[]).map(p=>projectKey(p)===key&&p.unionDemand?.day===day?
  {...p,unionDemand:null,nextUnionDay:s.day+(accept?60:30),unionSlowdown:!accept,
    unionPay:laborPay(p)+(accept?p.unionDemand.increase:0)}:p);
 return {...s,projects};
}
