import React from 'https://esm.sh/react@18.3.1';
import {openingSound} from './audio.js';
const e=React.createElement;
export function Intro(){
 const [open,Open]=React.useState(()=>{
  try{return !sessionStorage.getItem('life-intro-v3')}catch{return true}
 });
 const sounded=React.useRef(false);
 React.useEffect(()=>{
  if(!open)return;
  const id=setTimeout(close,4800);
  return ()=>clearTimeout(id);
 },[open]);
 function close(){
  try{sessionStorage.setItem('life-intro-v3','seen')}catch{}
  Open(false);
 }
 if(!open)return null;
 return e('div',{className:'opening',role:'region','aria-label':'Oyun açılışı',onPointerDown:()=>{if(!sounded.current){sounded.current=true;openingSound()}}},
   e('div',{className:'opening-silver','aria-label':'EE Technology'},
     [...'EE TECHNOLOGY'].map((char,i)=>e('span',{key:i,style:{'--piece':i,'--direction':i%2?1:-1}},char===' '?'\u00a0':char))),
   e('div',{className:'opening-loading'},e('strong',null,'LIFE: EMPIRE'),
     e('small',null,'İstanbul yükleniyor'),e('div',{className:'opening-progress'})));
}
