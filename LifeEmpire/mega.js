import {cityAllowed,cityDevelopment,projectKey} from './industry.js?v=industry1';
import {isHolding} from './cycle.js?v=industry1';

export const megaProjects=[
 {name:'Boğaz Geçiş Konsorsiyumu',tile:'mega-0',diamonds:280,development:2,days:40,income:215000,materials:54000},
 {name:'Anadolu Temiz Enerji Vadisi',tile:'mega-1',diamonds:520,development:3,days:55,income:430000,materials:112000},
 {name:'Avrasya Küresel Yük Merkezi',tile:'mega-2',diamonds:850,development:5,days:75,income:710000,materials:197000},
];
export function megaGate(s,p,city,founder=false){
 if(!cityAllowed(s,city))return 'Şehir kilitli';
 if((s.projects||[]).some(item=>projectKey(item)===projectKey({...p,city})))return 'Portföyünde';
 if(!isHolding(s))return 'Holding gerekli';
 if(cityDevelopment(s,city)<p.development)return p.development+' geliştirilmiş tesis gerekli';
 if(!founder&&(s.diamonds||0)<p.diamonds)return 'Elmas yetersiz';
 return '';
}
export function startMega(s,p,city,founder=false){
 if(megaGate(s,p,city,founder))return s;
 const debit=founder?0:p.diamonds;
 return {...s,diamonds:s.diamonds-debit,vipPoints:(s.vipPoints||0)+debit,
  projects:[...(s.projects||[]),{...p,city,category:'Mega proje',ready:s.day+p.days,level:1}]};
}
