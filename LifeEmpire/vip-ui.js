import React from 'https://esm.sh/react@18.3.1';
import {vipNames,vipWelcome,vipThresholds,vipTier,vipPacks,claimVip} from './vip.js?v=vip1';
const e=React.createElement;
export function VipScreen({s,set,Photo,founder}){
 const points=s.vipPoints||0, active=vipTier(points), next=vipThresholds[active];
 return e('div',{className:'vip-screen'},
  e('header',{className:'vip-hero',style:{backgroundImage:'linear-gradient(90deg,#07121bed,#09192860),url(./assets/photos/vip-2.jpg)'}},
    e(Photo,{tile:'vip-3'}),e('div',null,e('h2',null,founder?'VIP ∞':'VIP '+active+(active?' · '+vipNames[active-1]:'')),
      e('p',null,points+' VIP puanı · '+(next?(next-points)+' puan sonra VIP '+(active+1):'En yüksek seviye')),
      next&&e('progress',{value:points,max:next,'aria-label':'Sonraki VIP seviyesi'}))),
  e('section',{className:'vip-levels','aria-label':'VIP seviye bonusları'},vipThresholds.map((threshold,index)=>{
   const level=index+1,claimed=s.vipClaimed?.includes(level);
   return e('article',{className:'modulecard vip-level',key:threshold,'data-active':level===active},
     e('h3',null,'VIP '+level+' · '+vipNames[index]),e('small',null,threshold+' puan'),
     e('p',null,'%'+(level*2)+' tesis ve yurt dışı bilet indirimi · +%'+level+' vardiya ücreti'),
     e('p',null,'7 oyun gününde '+(2+Math.floor(level/2))+' elmas'),
     e('button',{disabled:level>active||claimed,onClick:()=>set(v=>claimVip(v,level))},claimed?'Ödül alındı':'Seviye ödülü · '+vipWelcome(level)+' elmas'));
  })),
  e('h3',null,'VIP paketleri'),
  e('section',{className:'photo-grid'},vipPacks.map(pack=>e('article',{className:'modulecard',key:pack.id},
    e('h3',null,pack.name),e('p',null,pack.description),e('strong',null,pack.price.toLocaleString('tr-TR',{minimumFractionDigits:2})+' ₺'),
    e('button',{disabled:true},'Ödeme henüz açık değil')))));
}
