import React from 'https://esm.sh/react@18.3.1';
import {openingSound} from './audio.js?v=industry1';
const e=React.createElement;
export function Intro(){
 const [open,Open]=React.useState(true);
 const sounded=React.useRef(false);
 React.useEffect(()=>{
  if(!open)return;
  const id=setTimeout(close,6000);
  return ()=>clearTimeout(id);
 },[open]);
 function close(){
  Open(false);
 }
 if(!open)return null;
 return e('div',{className:'opening',role:'region','aria-label':'Oyun açılışı',onPointerDown:()=>{if(!sounded.current){sounded.current=true;openingSound()}}},
   e('div',{className:'opening-silver','aria-label':'EE Technology'},
     [...'EE TECHNOLOGY'].map((char,i)=>e('span',{key:i,style:{'--piece':i,'--direction':i%2?1:-1}},char===' '?'\u00a0':char))),
   e('div',{className:'opening-panorama','aria-hidden':true},
     e('img',{src:new URL('./assets/opening-bosphorus.webp',import.meta.url).href,alt:'',fetchPriority:'high',width:1672,height:941})),
   e('div',{className:'opening-loading'},e('strong',{className:'opening-title','aria-label':'Life Empire'},
     ['LIFE','EMPIRE'].map((word,i)=>e('span',{className:'opening-word',key:word,style:{'--piece':i}},word))),
     e('small',null,'İstanbul yükleniyor'),e('div',{className:'opening-progress'})));
}
