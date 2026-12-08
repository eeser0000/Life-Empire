import {vipThresholds,vipTier} from './finance.js?v=bankworks';
export const vipNames=['Bronz','Gümüş','Altın','Safir','Zümrüt','Yakut','Platin','Elmas','Kraliyet','İmparator'];
export const vipWelcome=level=>level*2;
export const vipWageRate=s=>vipTier(s.vipPoints)*.01;
export function claimVip(s,level){
 if(!Number.isInteger(level)||level<1||level>vipTier(s.vipPoints)||s.vipClaimed?.includes(level))return s;
 return {...s,diamonds:s.diamonds+vipWelcome(level),vipClaimed:[...(s.vipClaimed||[]),level]};
}
export const vipPacks=[
 {id:'vip-starter',name:'VIP Başlangıç',price:149.90,description:'35 VIP puanı · 25 elmas · VIP 3 eşiğine tek pakette erişim'},
 {id:'vip-plus',name:'VIP Yükseliş',price:449.90,description:'125 VIP puanı · 100 elmas · VIP 5 eşiğine tek pakette erişim'},
 {id:'vip-elite',name:'VIP Elit',price:999.90,description:'300 VIP puanı · 260 elmas · VIP 7 eşiğine tek pakette erişim'},
];
export {vipThresholds,vipTier};
