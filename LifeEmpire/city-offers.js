import {provinces} from './assets/provinces.js';

const profiles={
 'Turizm':['Antalya','Muğla','İzmir','Nevşehir','Aydın','Balıkesir','Çanakkale','Isparta','Sinop','Artvin','Rize','Bolu','Amasya','Bartın','Karabük','Mardin','Şanlıurfa'],
 'Sanayi':['İstanbul','Ankara','Bursa','Kocaeli','Tekirdağ','Sakarya','Manisa','Gaziantep','Kayseri','Eskişehir','Denizli','Kırıkkale','Karaman','Osmaniye','Kahramanmaraş'],
 'Ticaret':['Mersin','Hatay','Samsun','Trabzon','Edirne','Kırklareli','Yalova','Düzce','Diyarbakır','Van','Kilis','Iğdır','Aksaray'],
 'Madencilik':['Zonguldak','Kütahya','Bilecik','Batman','Siirt','Şırnak','Elazığ','Gümüşhane','Sivas','Uşak','Erzincan','Niğde'],
 'Hayvancılık':['Ardahan','Kars','Ağrı','Muş','Hakkari','Bingöl','Bitlis','Erzurum','Tunceli','Bayburt','Burdur'],
};
const sectors={'Turizm':['Hizmet'],'Sanayi':['Fabrika','Telefon markası'],'Ticaret':['Lojistik','Küçük işletme','Deniz'],'Madencilik':['Maden'],'Hayvancılık':['Hayvancılık'],'Tarım':['Tarım']};
const majors=['Ankara','İzmir','Bursa','Kocaeli','Antalya','Muğla','Gaziantep','Adana','Konya','Mersin','Kayseri','Samsun','Tekirdağ'];
const offers=new Map(provinces.map(([code,city])=>{
 const plate=Number(code);
 const specialty=Object.keys(profiles).find(key=>profiles[key].includes(city))||'Tarım';
 const major=majors.includes(city);
 const price=city==='İstanbul'?0:(major?420:65)+plate*(major?8:3);
 return [city,{price:Math.round(price*800_000),xp:city==='İstanbul'?0:Math.round(price/5),specialty,categories:sectors[specialty],bonus:city==='İstanbul'?0:(major?8:5)+plate%4}];
}));
export const cityOffer=city=>offers.get(city);
export function cityProjectBonus(s,city,category){
 const offer=cityOffer(city);
 return offer&&s.unlockedCities?.includes(city)&&offer.categories.includes(category)?1+offer.bonus/100:1;
}
export function unlockProvince(s,city){
 const offer=cityOffer(city);
 if(!offer?.price||s.unlockedCities?.includes(city))return s;
 return {...s,activeCity:city,xp:s.xp+offer.xp,unlockedCities:[...(s.unlockedCities||[]),city]};
}

export function extraDomesticRoutes(existing){
 const centers=new Map(provinces.map(([,city,path])=>{
   const coordinates=Array.from(path.matchAll(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g),m=>[Number(m[1]),Number(m[2])]);
   const bounds=coordinates.reduce(([left,top,right,bottom],[x,y])=>
     [Math.min(left,x),Math.min(top,y),Math.max(right,x),Math.max(bottom,y)],[Infinity,Infinity,-Infinity,-Infinity]);
   return [city,[(bounds[0]+bounds[2])/2,(bounds[1]+bounds[3])/2]];
 }));
 const start=centers.get('İstanbul');
 return [...centers].filter(([city])=>!existing.has(city)).map(([city,center])=>{
   const distance=Math.max(35,Math.round(Math.hypot(center[0]-start[0],center[1]-start[1])*2.25)||300);
   return [city,'Türkiye',distance,400+distance*2,undefined];
 });
}
