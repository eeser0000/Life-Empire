export const startingBusinesses=[
 {id:'bakery',name:'Mahalle fırını',tile:'holding-a-0',cost:35000,income:880,materials:180},
 {id:'cafe',name:'Mahalle kafesi',tile:'holding-a-6',cost:32000,income:835,materials:195},
 {id:'carwash',name:'Oto yıkama',tile:'holding-b-6',cost:28000,income:740,materials:120},
];
export function prepareBusinessStart(s){
 if(s.launchCapitalProvided||s.starterBusiness||(s.projects||[]).length||(s.companies||[]).length)return s;
 return {...s,launchCapitalProvided:true,cash:Math.max(50000,s.cash)};
}
export function startBusiness(s,business){
 if(s.starterBusiness||(s.projects||[]).length||(s.companies||[]).length)return s;
 return {...s,starterBusiness:business.id,nextBusinessOfferDay:s.day+1,businessStage:Math.max(0,s.businessStage??-1),xp:s.xp+12,
  projects:[{...business,city:'İstanbul',category:'Küçük işletme',days:0,ready:s.day,
   invested:business.cost,baseInvestment:business.cost,level:1}]};
}
export const businessDays=s=>Math.max(s.operationDays||0,s.shifts||0);
export const adDuration=20*60*1000;
export const adChannels=[
 {id:'billboard',name:'Bilbord',price:.08,bonus:.15},
 {id:'radio',name:'Radyo',price:.16,bonus:.30},
 {id:'national',name:'Ulusal kanal',price:.40,bonus:.60},
];
export const adPrice=(s,channel)=>Math.max(1,Math.round(s.cash*channel.price));
export function activeAd(s,at){
 const ad=s.adCampaign;
 return ad&&at>=ad.startedAt&&at<ad.until?ad:null;
}
export const adBonus=(s,at)=>adChannels.find(channel=>channel.id===activeAd(s,at)?.channel)?.bonus||0;
export const advertisedIncome=(value,bonus)=>value+Math.round(Math.max(0,value)*bonus);
export function launchAd(s,channel,now){
 return {...s,adCampaign:{channel:channel.id,startedAt:now,until:now+adDuration}};
}
export const rushUnit=20;
export const workInProgress=s=>(s.projects||[]).flatMap((project,index)=>project.ready>s.day?[{project,index}]:[]);
export function rushProjects(s,queue){
 const diamonds=queue.length*rushUnit;
 if(!queue.length||s.diamonds<diamonds||queue.some(({project,index})=>s.projects[index]!==project||project.ready<=s.day))return s;
 const indices=new Set(queue.map(({index})=>index));
 if(indices.size!==queue.length)return s;
 return {...s,diamonds:s.diamonds-diamonds,projects:s.projects.map((project,index)=>indices.has(index)?{...project,ready:s.day}:project)};
}
