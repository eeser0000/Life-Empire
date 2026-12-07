export function starterWageMultiplier(s,day=s.day){
 const completed=Math.max(0,s.shifts||0);
 if(day>45||completed>=18)return 1;
 return 1+0.65*(1-completed/18);
}
export const firstCompanyCost=s=>(s.companies||[]).length?140000:48000;
export function starterProjectFactor(s,project){
 return project.category==='Küçük işletme'&&!(s.projects||[]).some(p=>p.category==='Küçük işletme') ? .34 : 1;
}
