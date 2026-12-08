import React from 'https://esm.sh/react@18.3.1';
import {cyprusStops} from './miles.js?v=island1';
const e=React.createElement;
const pick=(rng,n)=>1+Math.floor(rng()*n);
const cards=(rng,count)=>Array.from({length:count},()=>Math.min(10,pick(rng,13)));
function blackjack(rng,choice){
 const [a,b,...draw]=cards(rng,10);
 let total=a+b;
 if(choice==='Kart al'&&total<21)total+=draw[0];
 let dealer=draw[1]+draw[2], index=3;
 while(dealer<17&&index<draw.length)dealer+=draw[index++];
 return ['Oyuncu '+total+' · Kasa '+dealer,total>21?0:dealer>21||total>dealer?2:dealer===total?1:0];
}
export const games=[
 ['Slot',['Çevir'],(r)=>{const a=cards(r,3).map(x=>x%5);return [a.join(' · '),new Set(a).size===1?8:new Set(a).size===2?1:0]}],
 ['Rulet',['Kırmızı','Siyah'],(r,c)=>{const n=pick(r,37)-1;const red=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];const color=n===0?'Yeşil':red.includes(n)?'Kırmızı':'Siyah';return [n+' · '+color,color===c?2:0]}],
 ['Blackjack',['Kart al','Pas'],blackjack],
 ['Baccarat',['Oyuncu','Banko'],(r,c)=>{const a=cards(r,4);const p=(a[0]+a[1])%10,b=(a[2]+a[3])%10;return ['Oyuncu '+p+' · Banko '+b,p===b?1:c===(p>b?'Oyuncu':'Banko')?2:0]}],
 ['Zar Düellosu',['Yüksek','Düşük'],(r,c)=>{const a=pick(r,6)+pick(r,6);return ['Toplam '+a,a===7?0:c===(a>7?'Yüksek':'Düşük')?2:0]}],
 ['Yazı Tura',['Yazı','Tura'],(r,c)=>{const a=pick(r,2)===1?'Yazı':'Tura';return [a,a===c?1.9:0]}],
 ['Yüksek veya Düşük',['Yüksek','Düşük'],(r,c)=>{const a=pick(r,13);return ['Kart '+a,a===7?0:c===(a>7?'Yüksek':'Düşük')?2:0]}],
 ['Keno',['1','2','3','4','5'],(r,c)=>{const a=pick(r,5);return ['Çekilen numara '+a,String(a)===c?4:0]}],
 ['Şans Çarkı',['Çevir'],(r)=>{const a=pick(r,8),m=[0,0,0,0,1,1,2,3][a-1];return ['Dilim '+a,m]}],
 ['Üç Kapı',['1','2','3'],(r,c)=>{const a=pick(r,3);return ['Kazanan kapı '+a,String(a)===c?2.7:0]}],
];
const cap=2500;
export function settleRound(s,index,choice,wager,rolls){
 if(s.lastTravel!==s.day||!cyprusStops.includes(s.travel?.last)||!games[index]?.[1].includes(choice)||
    !Number.isInteger(wager)||wager<100||wager>cap||wager>s.cash)return s;
 let i=0;
 const [detail,multiplier]=games[index][2](()=>rolls[i++]??.5,choice);
 const payout=Math.floor(wager*multiplier);
 return {...s,cash:s.cash-wager+payout,casinoResult:{detail,payout,wager},casinoRounds:(s.casinoRounds||0)+1};
}
export function Casino({s,set}){
 const [type,Type]=React.useState(0),[amount,Amount]=React.useState(100);
 const [name,choices]=games[type], result=s.casinoResult;
 return e('section',{className:'modulecard cyprus-casino'},e('h3',null,'Kıbrıs Kumarhanesi'),
  e('p',null,'Bahis ve kazanç yalnızca oyun kasasından. Tur başına 100–2.500 ₺.'),
  e('div',{className:'finTabs'},games.map(([label],i)=>e('button',{key:label,className:i===type?'selected':'','aria-pressed':i===type,onClick:()=>Type(i)},label))),
  e('h4',null,name),e('label',null,'Bahis · '+amount+' ₺',e('input',{type:'range',min:100,max:cap,step:100,value:amount,onChange:x=>Amount(Number(x.target.value))})),
  e('div',{className:'exp-buttons'},choices.map(option=>e('button',{key:option,disabled:amount>s.cash,onClick:()=>{
   const rolls=Array.from({length:12},()=>Math.random());
   set(v=>settleRound(v,type,option,amount,rolls));
  }},option))),
  result&&e('p',{role:'status'},result.detail+' · '+(result.payout-result.wager>=0?'+':'')+(result.payout-result.wager)+' ₺ net'));
}
