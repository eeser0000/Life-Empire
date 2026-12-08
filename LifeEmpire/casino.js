import {arcadeWallet,claimTokens,dailyTokens,medals,pickMedal} from './arcade-wallet.js?v=arcade1';
import React from 'https://esm.sh/react@18.3.1';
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
 ['Rulet',['Kırmızı','Siyah','Tek','Çift','1–18','19–36'],(r,c)=>{const n=pick(r,37)-1;const red=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];const color=n===0?'Yeşil':red.includes(n)?'Kırmızı':'Siyah';const match=n!==0&&(color===c||(n%2===1?'Tek':'Çift')===c||(n<=18?'1–18':'19–36')===c);return [n+' · '+color,match?2:0]}],
 ['Blackjack',['Kart al','Pas'],blackjack],
 ['Baccarat',['Oyuncu','Banko'],(r,c)=>{const a=cards(r,4);const p=(a[0]+a[1])%10,b=(a[2]+a[3])%10;return ['Oyuncu '+p+' · Banko '+b,p===b?1:c===(p>b?'Oyuncu':'Banko')?2:0]}],
 ['Zar Düellosu',['Yüksek','Düşük'],(r,c)=>{const left=pick(r,6),right=pick(r,6),a=left+right;return [left+' + '+right+' · Toplam '+a,a===7?0:c===(a>7?'Yüksek':'Düşük')?2:0]}],
 ['Yazı Tura',['Yazı','Tura'],(r,c)=>{const a=pick(r,2)===1?'Yazı':'Tura';return [a,a===c?1.9:0]}],
 ['Yüksek veya Düşük',['Yüksek','Düşük'],(r,c)=>{const a=pick(r,13);return ['Kart '+a,a===7?0:c===(a>7?'Yüksek':'Düşük')?2:0]}],
 ['Keno',['1','2','3','4','5'],(r,c)=>{const a=pick(r,5);return ['Çekilen numara '+a,String(a)===c?4:0]}],
 ['Şans Çarkı',['Çevir'],(r)=>{const a=pick(r,8),m=[0,0,0,0,1,1,2,3][a-1];return ['Dilim '+a,m]}],
 ['Üç Kapı',['1','2','3'],(r,c)=>{const a=pick(r,3);return ['Kazanan kapı '+a,String(a)===c?2.7:0]}],
];
const cap=500;
export function settleRound(s,index,choice,wager,rolls){
 const a=arcadeWallet(s);
 if(!a.adult||!games[index]?.[1].includes(choice)||
    !Number.isInteger(wager)||wager<100||wager>cap||wager>a.tokens)return s;
 const win=(rolls[0]??1)<1/3;
 let state=Math.floor((rolls[1]??.5)*4294967296)>>>0;
 const rng=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
 let detail=win?'Kazanan tur':'Kayıp tur';
 for(let i=0;i<256;i++){
   const [candidate,multiplier]=games[index][2](rng,choice);
   if(win?multiplier>1:multiplier===0){detail=candidate;break}
 }
 const payout=win?wager*2:0;
 const result={detail,payout,wager,type:index};
 return {...s,arcade:{...a,tokens:a.tokens-wager+payout,result,history:[result,...a.history].slice(0,5)}};
}
function GameTable({type,rolling,result}){
 const symbols=['◆','♛','★','7','●'];
 const detail=result?.detail||'';
 const slot=detail.match(/^([0-4]) · ([0-4]) · ([0-4])$/);
 const card=type===2||type===3||type===6;
 const numbers=detail.match(/\d+/g)||[];
 const dieRotation=['rotateX(-20deg) rotateY(25deg)','rotateY(-65deg)','rotateY(170deg)','rotateY(75deg)','rotateX(-70deg)','rotateX(70deg)'];
 return e('div',{className:'casino-table'+(rolling?' in-play':''),'aria-hidden':true},
   type===0?e('div',{className:'slot-windows'},[1,2,3].map((i)=>e('span',{key:i},
     e('b',{style:{animationDelay:i*.085+'s'}},slot?symbols[Number(slot[i])]:symbols[i])))):
   type===1||type===8?e('div',{className:'table-wheel'},e('i',null),type===1&&e('span',{className:'roulette-ball',style:{'--ball-angle':(Number(numbers[0]||0)*360/37)+'deg'}}),
     type===8&&e('span',{className:'wheel-pointer'}),e('b',null,rolling?'':numbers[0]||'–')):
   type===4?e('div',{className:'dice-tray'},[0,1].map(i=>e('div',{className:'dice-scene',key:i},
     e('div',{className:'dice-cube',style:{'--dice-turn':dieRotation[Number(numbers[i]||i+1)-1]}},['⚀','⚁','⚂','⚃','⚄','⚅'].map((face,j)=>
       e('span',{className:'dice-face dice-face-'+j,key:face},face))),e('b',null,rolling?'':numbers[i]||'—')))):
   type===5?e('div',{className:'coin-object'},e('span',null,detail==='Tura'?'♛':'₺'),e('small',null,rolling?'':detail||'Yazı / Tura')):
   type===9?e('div',{className:'door-row'},[1,2,3].map(n=>e('span',{key:n,className:'game-door'+(numbers[0]===String(n)?' winning-door':'')},n))):
   type===7?e('div',{className:'keno-dispenser'},[1,2,3,4,5].map(n=>e('span',{key:n,className:'keno-ball'+(numbers[0]===String(n)?' selected-ball':'')},n))):
   card?e('div',{className:'table-cards'},e('span',null,numbers[0]||'♠'),type!==6&&e('span',null,numbers[1]||'♥')):
   e('div',{className:'table-token'},rolling?['','','','','⚄','◈','','●','','▣'][type]:detail||['','','','','⚄','◈','','●','','▣'][type]));
}

export function Casino({s,set,exit}){
 const [type,Type]=React.useState(0),[amount,Amount]=React.useState(100);
 const [rolling,Rolling]=React.useState(false);
 const timer=React.useRef(null);
 React.useEffect(()=>()=>clearTimeout(timer.current),[]);
 const wallet=arcadeWallet(s);
 if(!wallet.adult)return e('section',{className:'modulecard'},e('h3',null,'Oyun Salonu · 18+'),
  e('p',null,'Simüle şans oyunları içerir. Devam etmek için 18 yaşını doldurduğunu beyan et.'),
  e('button',{onClick:()=>set(v=>({...v,arcade:{...arcadeWallet(v),adult:true}}))},'18 yaşımı doldurdum'),
  e('button',{onClick:exit},'Geri dön'));
 const [name,choices]=games[type], result=wallet.result?.type===type?wallet.result:null;
 return e('section',{className:'modulecard cyprus-casino'},e('h3',null,'Oyun Salonu · 18+'),
  e('p',null,'Her turda 1/3 kazanma olasılığı. Kazanan tur fiş miktarının iki katını verir. Jetonlar yalnızca bu salonda ve madalya vitrininde kullanılır.'),
  e('p',null,'Bakiye · '+wallet.tokens.toLocaleString('tr-TR')+' jeton'),
  e('button',{disabled:wallet.grantDay>=s.day,onClick:()=>set(claimTokens)},wallet.grantDay>=s.day?'Bugünün jetonları alındı':dailyTokens+' ücretsiz günlük jeton al'),
  e('div',{className:'finTabs'},games.map(([label],i)=>e('button',{key:label,className:i===type?'selected':'','aria-pressed':i===type,disabled:rolling,onClick:()=>Type(i)},label))),
  e('h4',{className:'casino-current'},name),e(GameTable,{type,rolling,result:rolling?null:result}),e('label',null,'Bahis · '+amount+' jeton',e('input',{type:'range',min:100,max:cap,step:50,value:amount,onChange:x=>Amount(Number(x.target.value))})),
  e('div',{className:'casino-stakes','aria-label':'Bahis fişleri'},[100,250,500].map(value=>
   e('button',{key:value,type:'button',disabled:rolling||value>wallet.tokens,'aria-pressed':amount===value,onClick:()=>Amount(value)},value+' jeton'))),
  e('div',{className:'exp-buttons'},choices.map(option=>e('button',{key:option,disabled:rolling||amount>wallet.tokens,onClick:()=>{
   if(timer.current)return;
   Rolling(true);
   timer.current=setTimeout(()=>{timer.current=null;Rolling(false)},850);
   const rolls=Array.from({length:2},()=>Math.random());
   set(v=>settleRound(v,type,option,amount,rolls));
  }},option))),
  rolling?e('p',{role:'status'},'Tur oynanıyor…'):result&&e('p',{role:'status',className:result.payout?'gain':'loss'},
   result.detail+(type===0?'':' · '+(result.payout-result.wager>=0?'+':'')+(result.payout-result.wager)+' jeton net')),
  e('section',{className:'arcade-medals'},e('h3',null,'Madalya vitrini'),
   medals.map(([id,label,icon,cost])=>e('div',{key:id,className:'life-actions'},e('strong',null,icon+' '+label),
    e('button',{disabled:wallet.equipped===id||(!wallet.medals.includes(id)&&wallet.tokens<cost),
      onClick:()=>set(v=>pickMedal(v,id))},wallet.equipped===id?'Takılı':wallet.medals.includes(id)?'Profile tak':cost+' jetonla al')))),
  wallet.history.length>0&&e('details',null,e('summary',null,'Son turlar'),
   e('ul',null,wallet.history.map((round,i)=>e('li',{key:i},games[round.type]?.[0]+' · '+round.detail+(round.type===0?'':' · '+(round.payout-round.wager)+' jeton net'))))));

}
