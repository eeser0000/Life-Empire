export const cyprusArea='Kıbrıs';
export const southCyprus='Güney Kıbrıs';
export const cyprusStops=['Girne','Lefkoşa','Gazimağusa','Larnaka','Limasol','Baf'];
export function leaveDecision(s){
 const n=((s.day*17+(s.shifts||0)*13+(s.travel?.trips||0)*7)%100);
 return n>=((s.travel?.recent||[]).filter(t=>s.day-t.day<7).length>=2?45:22);
}
export const mileBalance=s=>Math.max(0,s.travel?.miles||0);
export const mileFare=(route,mode)=>mode==='road'?0:Math.max(180,Math.ceil(route.km/40)*20+120);
export function canBookTravel(s,item,mode,useMiles,quotedDay){
 if(s.day!==quotedDay||s.lastTravel===s.day||item.blocked||item.visaRequired)return false;
 return !useMiles||(mileFare(item,mode)>0&&mileBalance(s)>=mileFare(item,mode));
}
