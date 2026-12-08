export const monthlyBills={
 food:{day:5,label:'Yemek',art:'bill-0'},
 phone:{day:12,label:'Telefon faturası',art:'bill-1'},
 tax:{day:20,label:'İşletme vergisi',art:'bill-2'},
 card:{day:26,label:'Kart vergisi',art:'bill-3'},
 loan:{day:28,label:'Yeni kredi taksitleri',art:'bill-6'},
};
export const billingDay=(day,type)=>day%30===monthlyBills[type].day;
export function nextBillDay(day,type){
 const offset=(monthlyBills[type].day-day%30+30)%30;
 return day+(offset||30);
}
const holidays=[
 {name:'Ramazan Bayramı',start:90,duration:3,bonus:1.25},
 {name:'Kurban Bayramı',start:160,duration:4,bonus:1.3},
];
export function holidayAt(day){
 const yearDay=(day-1)%360+1;
 return holidays.find(item=>yearDay>=item.start&&yearDay<item.start+item.duration);
}
export const holidayDemand=p=>['Küçük işletme','Hizmet','Ulaşım','Kara','Tarım','Hayvancılık'].includes(p.category);
export const holidayFactor=(day,p)=>holidayDemand(p)?holidayAt(day)?.bonus||1:1;
export function announceHoliday(s){
 const holiday=holidayAt(s.day);
 if(!holiday||(s.day-1)%360+1!==holiday.start)return s;
 const message=holiday.duration+' gün boyunca uygun sektörlerde talep %'+Math.round((holiday.bonus-1)*100)+' artar.';
 return {...s,messages:[holiday.name+' · '+message,...s.messages].slice(0,50),
   incidents:[{id:'holiday-'+s.day,title:holiday.name,message,tile:'bill-7'},...(s.incidents||[])].slice(0,32)};
}
