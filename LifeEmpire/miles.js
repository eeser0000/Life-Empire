export const cyprusArea='Kıbrıs';
export const cyprusStops=['Girne','Lefkoşa','Gazimağusa'];
export const mileBalance=s=>Math.max(0,s.travel?.miles||0);
export const mileFare=(route,mode)=>mode==='road'?0:Math.max(180,Math.ceil(route.km/40)*20+120);
export function canBookTravel(s,item,mode,useMiles,quotedDay){
 if(s.day!==quotedDay||s.lastTravel===s.day||item.blocked||item.visaRequired)return false;
 return !useMiles||(mileFare(item,mode)>0&&mileBalance(s)>=mileFare(item,mode));
}
