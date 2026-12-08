import {startingBusinesses,prepareBusinessStart,startBusiness,adChannels,adPrice,activeAd,launchAd,workInProgress,rushProjects,rushUnit} from './business-launch.js?v=launch1';
import {worldInvestments,worldModeActive,worldIncome,worldQuote,worldGate,worldInvest,worldTenders} from './world-investments.js?v=expanse1';
import {settlePrestige} from './prestige.js?v=region1';
import {RegionMap} from './region-map.js?v=region1';
import {districtProjects,provinceDistricts} from './district-investments.js?v=expanse1';
import {constructInvestment,investmentProjection,investmentQuote,investmentRestriction} from './investments.js?v=expanse1';
import {holidayAt,holidayDescription,monthlyBills,nextBillDay} from './economy-calendar.js?v=launch1';
import {foodBudget} from './market-pulse.js?v=wave1';
import {medals} from './arcade-wallet.js?v=arcade1';
import {holdingImage} from './holding-art.js?v=detail1';
import {installGame} from './install.js?v=app1';
import {cityOffer,unlockProvince} from './city-offers.js?v=expanse1';
import {resolveBusinessOffer} from './operations.js?v=launch1';
import {levelFor,worldPhase} from './future.js?v=wave1';
import {banks,quoteLoan} from './finance.js?v=wave1';
import {tenderGate} from './balance.js';
import React from 'https://esm.sh/react@18.3.1';import{createRoot}from'https://esm.sh/react-dom@18.3.1/client';import {asset,phoneModels} from './assets/manifest.js?v=app1';const e=React.createElement;
import {useCommunity,Accounts,CommunityPage,CharterMarket} from './social.js?v=founder-mail1';
import {PlayerStats,Achievements} from './world-ui.js?v=launch1';
import {leadership,tally} from './world.js?v=launch1';
import {contractProfit} from './operations.js?v=launch1';
import {Casino} from './casino.js?v=pulse1';
import {cyprusArea,southCyprus,cyprusStops} from './miles.js?v=island1';
import {VipScreen} from './vip-ui.js?v=launch1';
import {Resources} from './resources.js?v=glass1';
import {activeCity,cityAllowed,cityDevelopment,cityIncomeBonus,passTender,redeemWelcome,welcomeCode} from './industry.js?v=district1';
import {moneySlider} from './bank.js?v=wave1';
import {cityStyle} from './cities.js?v=city1';
import {tap,music} from './audio.js?v=industry1';
import {PhoneHome} from './phone.js?v=pulse1';
import {advanceClock,economy,priceAt} from './cycle.js?v=launch1';
import {Intro} from './intro.js?v=region1';
import {boostFactor} from './finance.js?v=wave1';
import {bids} from './growth.js?v=island1';
import {Expansion} from './expansion.js?v=launch1';
import {dayMs,nextDay,vehicles,cap,vipLevel,assetName,passportValid} from './economy.js?v=launch1';
import {provinces} from './assets/provinces.js';
import {photos,sports,starProgress,quoteFor} from './experiences.js?v=launch1';

function Photo({tile,src:source,className='',lazy=false}) {
  const districtArt=/^district-business-(\d+)$/.exec(tile);
  if(districtArt){
    const i=Number(districtArt[1]);
    return e('span',{className:'photo district-business-photo '+className,'aria-hidden':true,style:{
      backgroundImage:'url(./assets/district-business.webp)',backgroundSize:'600% 500%',
      backgroundPosition:(i%6)*20+'% '+Math.floor(i/6)*25+'%',backgroundRepeat:'no-repeat',
    }});
  }
  const expanse=/^expanse-(\d+)$/.exec(tile);
  if(expanse){
    const i=Number(expanse[1]);
    return e('span',{className:'photo '+className,'aria-hidden':true,style:{
      backgroundImage:'url(./assets/world-districts.webp)',backgroundSize:'400% 300%',
      backgroundPosition:(i%4)*100/3+'% '+Math.floor(i/4)*50+'%',backgroundRepeat:'no-repeat',
    }});
  }
  const homeTile=/^home-original-(\d+)$/.exec(tile);
  const carTile=/^fiction-car-(\d+)$/.exec(tile);
  const stockCar=/^fleet-car-(\d+)$/.exec(tile);
  const receipt=/^bill-(\d+)$/.exec(tile);
  const mini=/^mini-fleet-(\d+)$/.exec(tile);
  const index=Number(homeTile?.[1]??carTile?.[1]??stockCar?.[1]??receipt?.[1]??mini?.[1]);
  const atlas=homeTile||carTile?{backgroundImage:carTile?'url(./assets/fiction-cars.webp)':'url(./assets/homes-original.webp)',backgroundSize:'400% 400%',
    backgroundPosition:(index%4)*100/3+'% '+Math.floor(index/4)*100/3+'%',backgroundRepeat:'no-repeat'}:stockCar?{backgroundImage:'url(./assets/fleet-'+(index<20?'road':'mixed')+'.webp)',backgroundSize:'500% 400%',
    backgroundPosition:(index%5)*25+'% '+Math.floor(index%20/5)*100/3+'%',backgroundRepeat:'no-repeat'}:
    (receipt||mini)?{backgroundImage:mini?'url(./assets/mini-fleet.webp)':'url(./assets/monthly-bills.webp)',backgroundSize:'400% 200%',
    backgroundPosition:(index%4)*100/3+'% '+Math.floor(index/4)*100+'%',backgroundRepeat:'no-repeat'}:holdingImage(tile);
  if(atlas)return e('span',{className:'photo '+className,style:atlas,'aria-hidden':true});
  const src=source||new URL('./assets/photos/'+tile+'.jpg',import.meta.url).href;
  return e('span',{className:'photo '+className,'aria-hidden':true},
    e('img',{className:'photo-frame',src,alt:'',width:236,height:236,
      decoding:'async',loading:lazy?'lazy':'eager',draggable:false}));
}
function OfferInvoice({offer,cash,decide,later}){
 const dialog=React.useRef(null);
 React.useEffect(()=>{
   const node=dialog.current;
   node.showModal();
   return ()=>node.close();
 },[]);
 return e('dialog',{ref:dialog,className:'offer-invoice','aria-labelledby':'invoice-title',onCancel:event=>{event.preventDefault();later();}},
  e('header',null,e('strong',null,'SİPARİŞ FİŞİ'),e('span',null,'№ '+offer.id)),
  e('h2',{id:'invoice-title'},offer.title),
  e('p',null,offer.business+' · '+offer.city),
  offer.customer&&e('p',{className:'receipt-customer'},e('strong',null,offer.customer),' · '+offer.paymentMethod),
  offer.lines?.length>0&&e('ul',{className:'receipt-lines'},offer.lines.map(line=>e('li',{key:line.product},
    e('b',null,line.quantity+' × '),line.product))),
  e('dl',null,[['Sipariş bedeli',fmt(offer.payment)],['Hazırlık gideri',fmt(offer.expense)],
    ['Net kazanç',fmt(offer.payment-offer.expense)],['Son kabul günü',offer.expires]].map(([label,value])=>
    e('div',{key:label},e('dt',null,label),e('dd',null,value)))),
  cash<offer.expense&&e('p',null,'Hazırlık masrafı için bakiye yetersiz.'),
  e('div',{className:'exp-buttons'},e('button',{disabled:cash<offer.expense,className:'offer-accept',onClick:()=>decide(true)},'Kabul et'),
   e('button',{className:'offer-reject',onClick:()=>decide(false)},'Reddet'),e('button',{onClick:later},'Sonra')));
}
function SettingsFeedback({s,set}){
 const [rating,Rate]=React.useState(s.feedback?.rating||0);
 const [idea,Idea]=React.useState(s.feedback?.idea||'');
 const [message,Message]=React.useState('');
 return e('section',{className:'modulecard feedback'},
  e('details',null,e('summary',null,'Hakkında'),
   e('p',null,'LIFE: EMPIRE · EE Technology. Şirket, yatırım ve şehir yönetimi simülasyonu.'),
   e('p',null,'İlçe ve nüfus verileri: turkey-geo-api / TÜİK. Banka, vergi ve bahis işlemleri oyun içi simülasyondur.')),
  e('h3',null,'Bize puan ver'),
  e('div',{className:'exp-buttons','aria-label':'Oyuna puan ver'},[1,2,3,4,5].map(value=>e('button',
    {key:value,type:'button','aria-label':value+' yıldız','aria-pressed':rating===value,onClick:()=>Rate(value)},value+' ★'))),
  e('form',{onSubmit:event=>{event.preventDefault();
   if(!rating&&!idea.trim())return;
   set(v=>({...v,feedback:{rating,idea:idea.trim()}}));Message('Geri bildirim bu cihazda kaydedildi.');
  }},
   e('label',{htmlFor:'feedback-note'},'Fikir ve öneri'),e('textarea',{id:'feedback-note',value:idea,maxLength:1000,rows:4,onChange:x=>Idea(x.target.value)}),
   e('button',{type:'submit'},'Kaydet'),
   e('button',{type:'button',disabled:!rating&&!idea.trim(),onClick:async()=>{
    const text=[rating?'LIFE: EMPIRE puanı '+rating+'/5':'',idea.trim()].filter(Boolean).join(' · ');
    try{if(navigator.share)await navigator.share({title:'LIFE: EMPIRE geri bildirimi',text});
     else{await navigator.clipboard.writeText(text);Message('Geri bildirim kopyalandı.');}}
    catch(error){if(error.name!=='AbortError')Message('Paylaşım açılamadı.');}
   }},'Paylaş')),
  message&&e('p',{role:'status'},message));
}
function Stars({xp}) {
  const {count,next}=starProgress(xp);
  return e('div',{className:'stars',title:next===null?'En yüksek derece':next+' XP → sonraki yıldız'},
    e('span',{role:'img','aria-label':count+' / 5 yıldız'},'★'.repeat(count),e('i',{'aria-hidden':true},'★'.repeat(5-count))),
    e('small',null,next===null?'5 yıldız':(next-xp)+' XP kaldı'));
}
function PhotoCard({title,tile,src,description,cost,button,action,disabled=false,costLabel='',exactPrice=false}) {
  return e('article',{className:'modulecard photo-card'},
    e(Photo,{tile,src,lazy:true}),e('div',{className:'photo-card-body'},e('h3',null,title),
      description&&e('p',null,description),e('div',{className:'photo-card-action'},
      e('b',{className:'moduleprice'},cost===0?'Ücretsiz':(exactPrice?cost.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+' ₺':fmt(cost))+costLabel),
      e('button',{onClick:action,disabled},button))));
}
const percent=value=>new Intl.NumberFormat('tr-TR',{style:'percent',maximumFractionDigits:2,signDisplay:'exceptZero'}).format(value/100);
function Chart({data,detail=false}) {
  const id=React.useId();
  const maxX=detail?480:120, maxY=detail?155:48;
  const span=Math.max(1,data.high-data.low);
  const vertices=data.samples.map((value,i)=>[i*maxX/(data.samples.length-1),5+(maxY-12)*(data.high-value)/span]);
  const path=vertices.map(pair=>pair.join(',')).join(' ');
  const color=data.change>=0?'#73f1bd':'#ff8a83';
  return e('svg',{viewBox:'0 0 '+maxX+' '+maxY,className:detail?'market-chart':'spark',preserveAspectRatio:'none','aria-hidden':true},
    e('defs',null,e('linearGradient',{id,x2:'0%',y2:'100%'},e('stop',{stopColor:color,stopOpacity:.35}),e('stop',{offset:'100%',stopColor:color,stopOpacity:0}))),
    detail&&[.15,.4,.65,.9].map(y=>e('line',{key:y,x1:0,x2:maxX,y1:y*maxY,y2:y*maxY,stroke:'#90b7d04d'})),
    e('polygon',{points:'0,'+maxY+' '+path+' '+maxX+','+maxY,fill:'url(#'+id+')'}),
    e('polyline',{points:path,fill:'none',stroke:color,strokeWidth:2,vectorEffect:'non-scaling-stroke',strokeLinejoin:'round'}),
    detail&&e('circle',{cx:maxX-2,cy:vertices.at(-1)[1],r:3.5,fill:color}));
}

const initial={nextDayAt:Date.now()+dayMs,cash:50000,diamonds:10,day:1,health:100,hunger:80,happy:65,energy:100,xp:0,sites:[0,0,0],messages:[],bank:0};let saved;try{saved=JSON.parse(localStorage.getItem('life-rebuild-v1'))}catch{}const menu=['Ana Sayfa','Reklam Ver','Holding','Devam Eden İnşaatlar','Emlak','Araçlar','Eğitim & Ehliyet','Seyahat','Türkiye Haritası','Telefon','Mağaza','Oyun Salonu','Ayarlar'];const dock=['Banka','Borsa','Market','Türkiye Haritası','Seyahat','Telefon','Spor','Kulüpler','İhaleler','Dünya'];const fmt=n=>Math.round(n).toLocaleString('tr-TR')+' ₺';
const sidebarPaths={
  home:'M2 14 16 2l14 12h-4v15h-7V19h-6v10H6V14Z',
  health:'M16 29C12 25 2 18 2 10 2 1 13 0 16 8 19 0 30 1 30 10c0 8-10 15-14 19Z',
  car:'M3 15 7 6h18l4 9v10H3ZM7 15h18M7 20h3m12 0h3M6 25v4m20-4v4',
  brief:'M3 10h26v19H3ZM11 10V4h10v6M3 18h26m-16-2v5h6v-5',
  school:'M2 12l14-7 14 7-14 7ZM7 15v7q9 7 18 0v-7m4-2v10',
  map:'M3 7l8-4 10 4 8-4v22l-8 4-10-4-8 4Zm8-4v22m10-18v22',
  gear:'M16 3l4 4 6-1v6l4 4-4 4v6l-6-1-4 4-4-4-6 1v-6l-4-4 4-4V6l6 1Zm0 8a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z',
  person:'M10 10a6 6 0 1 0 12 0 6 6 0 1 0-12 0ZM4 29v-3a12 12 0 0 1 24 0v3Z',
  paper:'M6 2h15l6 6v22H6Zm15 0v6h6M10 13h13m-13 5h13m-13 5h10',
};
const keys={
  'Ana Sayfa':'home','Reklam Ver':'brief','Devam Eden İnşaatlar':'office','Şirketlerim':'office','Yatırımlar':'chart',
  'Emlak':'home','Araçlar':'car','Eğitim & Ehliyet':'school','Seyahat':'plane','Türkiye Haritası':'map',
  'Oyun Salonu':'cup','Telefon':'phone','Ayarlar':'gear','Banka':'bank','Borsa':'chart','Market':'cart','Spor':'ball',
  'Kulüpler':'cup','İhaleler':'gavel','Dünya':'globe','Fabrika':'factory','Holding':'office',
  'Mesajlar':'mail','Bildirimler':'bell','Mağaza':'gem','Oyuna Destek':'heart','Küresel Sohbet':'chatBubble','Oyuncu Profili':'person','Başarımlar':'cup','Liderlik':'cup','Rehber':'contactsApp','Özel Mesaj':'privateApp','Empire Akış':'globe',
};
const spriteUrl=new URL('./assets/icons.svg?v=miles1',import.meta.url).href;
function Icon({k}) {
  const line=sidebarPaths[k];
  if(line) return e('svg',{viewBox:'0 0 32 32',className:'premiumicon lineicon','aria-hidden':true},
    e('path',{d:line,fill:'none',stroke:'#010711',strokeWidth:4,strokeLinejoin:'round',transform:'translate(0 1)'}),
    e('path',{d:line,fill:'none',stroke:'currentColor',strokeWidth:2,strokeLinejoin:'round',strokeLinecap:'round'}));
  return e('svg',{viewBox:'0 0 48 48',className:'premiumicon','aria-hidden':true},
    e('use',{href:spriteUrl+'#'+k}));
}
const ico=k=>e(Icon,{k});

const businesses=[
  {name:'Market',title:'Market Zinciri',unit:'Şube',cost:75000},
  {name:'Fabrika',title:'Fabrika',unit:'Tesis',cost:350000},
  {name:'Holding',title:'Holding',unit:'Ofis',cost:250000},
  {name:'Emlak',title:'Emlak',unit:'Mülk'},
];

function Goal({title,done}) {
  return e('div',{className:'objective'},
    e('span',{className:done?'goal-mark complete':'goal-mark','aria-hidden':true},done?'✓':''),
    e('span',null,title),e('b',null,done?'1 / 1':'0 / 1'));
}

function App(){const [deferredOffer,DeferOffer]=React.useState(null),[installHint,InstallHint]=React.useState('');const[s,set]=React.useState(()=>prepareBusinessStart({...initial,...saved,city:'İstanbul'})),[page,setPage]=React.useState('Ana Sayfa'),[tab,Tab]=React.useState('Hisseler'),[period,Period]=React.useState(30),[query,Q]=React.useState(''),[buyAmount,BuyAmount]=React.useState(0),[sellAmount,SellAmount]=React.useState(0),[pending,C]=React.useState(null),[toast,T]=React.useState(''),[phoneMode,phoneSet]=React.useState(false),[phoneShop,shopSet]=React.useState(false),[selectedAsset,selectAsset]=React.useState(''),[menuOpen,menuSet]=React.useState(false);
const [isFullscreen,Full]=React.useState(Boolean(document.fullscreenElement));
const [clock,Clock]=React.useState(Date.now());
const [cashFlash,CashFlash]=React.useState(0);
React.useEffect(()=>{if(s.prestige?.entry)set(v=>settlePrestige(v,clock));},[clock,s.prestige?.entry]);
React.useEffect(()=>{if(!cashFlash)return;const timeout=setTimeout(()=>CashFlash(0),2600);return ()=>clearTimeout(timeout)},[cashFlash]);
const community=useCommunity();
const founder=community.me.founder===true;
const [bidType,BidType]=React.useState('Tümü');
const [holdingFocus,FocusHolding]=React.useState('Genel Bakış');
const [holdingCategory,HoldingCategory]=React.useState('Tümü');
const [carousel,Carousel]=React.useState(0);


const [dismissed,Dismiss]=React.useState({});
const [playMs,PlayMs]=React.useState(0);
const lastInput=React.useRef(saved?.lastInputAt??Date.now());
const replay=React.useRef({cash:s.cash,bank:s.bank,day:s.day});
React.useEffect(()=>{
 const seen=()=>{if(!document.hidden)lastInput.current=Date.now()};
 for(const type of ['pointerdown','keydown','scroll'])window.addEventListener(type,seen,{capture:true,passive:true});
 const timer=setInterval(()=>{if(!document.hidden&&matchMedia('(orientation:landscape)').matches)PlayMs(value=>value+1000)},1000);
 const silence=()=>{if(document.hidden){music(false);set(v=>v.music?{...v,music:false}:v)}};
 const leave=()=>{music(false);try{
   const memory=JSON.parse(localStorage.getItem('life-rebuild-v1'));
   if(memory?.music)localStorage.setItem('life-rebuild-v1',JSON.stringify({...memory,music:false}));
 }catch{}};
 document.addEventListener('visibilitychange',silence);
 window.addEventListener('pagehide',leave);
 return ()=>{for(const type of ['pointerdown','keydown','scroll'])window.removeEventListener(type,seen,true);clearInterval(timer);document.removeEventListener('visibilitychange',silence);window.removeEventListener('pagehide',leave)};
},[]);
React.useEffect(()=>{
 const previous=replay.current;replay.current={cash:s.cash,bank:s.bank,day:s.day};
 const cash=s.cash-previous.cash,bank=s.bank-previous.bank;
 if(!cash&&!bank)return;
 if(cash>0)CashFlash(cash);
 set(v=>({...v,cashJournal:[{cash,bank,day:s.day,label:s.day!==previous.day?'Günlük hesap kapanışı':page},...(v.cashJournal||[])].slice(0,60)}));
},[s.cash,s.bank,s.day,page]);
const economyToday=economy(s.day);
const city=activeCity(s);
const [districtId,DistrictId]=React.useState(null),[mapScreen,MapScreen]=React.useState('country');
const [photoCity,PhotoCity]=React.useState(city),[giftCode,GiftCode]=React.useState('');
const selectedCityStyle=cityStyle(photoCity);
const activeCityStyle=cityStyle(city);
const nameTier=[20,70,150].filter(n=>s.xp>=n).length;
const avatar=new URL('./assets/avatars/'+(s.portrait==='female'?'female-':'rank-')+nameTier+'.jpg',import.meta.url).href;
function capture(event){
 if(!event.target.closest('button:not(:disabled)'))return;
 if(s.effects!==false)tap();
 if(s.music)music(true,s.musicTrack==='local'?'kiyi':s.musicTrack||'kiyi',(s.musicVolume??45)/100);
}
function sound(mode){
 if(mode==='music'){
   music(!s.music,s.musicTrack==='local'?'kiyi':s.musicTrack||'kiyi',(s.musicVolume??45)/100);
   set(v=>({...v,music:!v.music}));
 }else set(v=>({...v,effects:v.effects===false}));
}
const audioSettings={
 track:id=>{music(s.music,id,(s.musicVolume??45)/100);set(v=>({...v,musicTrack:id}))},
 volume:value=>{music(s.music,s.musicTrack==='local'?'kiyi':s.musicTrack||'kiyi',value/100);set(v=>({...v,musicVolume:value}))},
};
function restore(data){
 if(!data||typeof data!=='object'||!Number.isSafeInteger(data.day)||data.day<1||
   ![data.cash,data.xp,data.bank,data.energy,data.health,data.hunger,data.happy,data.diamonds].every(Number.isFinite)||
   !Array.isArray(data.sites)||data.sites.length!==3||!data.sites.every(Number.isFinite)||!Array.isArray(data.messages)||
   ['assets','projects','loans','companies','tenders'].some(k=>data[k]!=null&&(!Array.isArray(data[k])||
      data[k].some(item=>!item||typeof item!=='object'||Array.isArray(item))))){
   T('Oyun dosyası geçersiz');return false;
 }
 try{localStorage.setItem('life-previous-backup',JSON.stringify(s))}catch{}
 const restored=prepareBusinessStart({...initial,...data,city:'İstanbul',nextDayAt:Date.now()+dayMs});
 set(restored);PhotoCity(activeCity(restored));music(false);
 return true;
}

React.useEffect(()=>{
  const refresh=()=>Full(Boolean(document.fullscreenElement||document.webkitFullscreenElement));
  document.addEventListener('fullscreenchange',refresh);
  document.addEventListener('webkitfullscreenchange',refresh);
  return ()=>{document.removeEventListener('fullscreenchange',refresh);document.removeEventListener('webkitfullscreenchange',refresh)};
},[]);
async function fullscreen(){
  const root=document.documentElement;
  try{
    if(document.fullscreenElement||document.webkitFullscreenElement){
      const exit=document.exitFullscreen||document.webkitExitFullscreen;
      if(exit)await exit.call(document);
    }else{
      const enter=root.requestFullscreen||root.webkitRequestFullscreen;
      if(enter)await enter.call(root);
      else T('Bu tarayıcıda tam ekran düğmesi desteklenmiyor. iPhone’da Ana Ekrana Ekle ile açabilirsin.');
    }
  }catch{T('Tarayıcı tam ekranı açamadı. Ana Ekrana Ekle seçeneğini kullanabilirsin.')}
}
React.useEffect(()=>{
  let lastTick=Date.now();
  function tick(offline=false){
    if(document.hidden)return;
    const now=Date.now();Clock(now);
    const resumed=offline||now-lastTick>15000;lastTick=now;
    set(v=>advanceClock(v,now,resumed,nextDay,lastInput.current));
  }
  const resume=()=>{if(!document.hidden)tick(true)};
  const pageShow=event=>{if(event.persisted)P('Ana Sayfa');resume()};
  tick(true);
  const timer=setInterval(()=>tick(false),1000);
  document.addEventListener('visibilitychange',resume);
  window.addEventListener('pageshow',pageShow);
  return ()=>{clearInterval(timer);document.removeEventListener('visibilitychange',resume);window.removeEventListener('pageshow',pageShow)};
},[]);
const seconds=Math.max(0,Math.ceil((s.nextDayAt-clock)/1000));
function P(n,insidePhone=false,category='Tümü'){
 if(n==='Bildirimler')set(v=>({...v,readNotifications:[...v.messages]}));
 HoldingCategory(category);
 if(n==='Yatırımlar'||n==='Şirketlerim'||n==='Holding'||n==='Mega Projeler'||n==='Portföy'){
  FocusHolding(n==='Yatırımlar'?'Yatırımlar':n==='Şirketlerim'?'Şirketler':n==='Holding'?'Genel Bakış':n);n='Holding';
 }
  Q(''); C(null); selectAsset(''); BuyAmount(0); SellAmount(0); shopSet(false); menuSet(false); phoneSet(n==='Telefon'||insidePhone); setPage(n);
}React.useEffect(()=>{if(!toast)return;const t=setTimeout(()=>T(''),2800);return()=>clearTimeout(t)},[toast]);React.useEffect(()=>{const f=x=>{if(x.key==='Escape'&&!document.querySelector('.offer-invoice[open]')){if(pending)C(null);else if(phoneMode&&page!=='Telefon')P('Telefon');else P('Ana Sayfa')}};window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f)},[pending,phoneMode,page]);React.useEffect(()=>{try{localStorage.setItem('life-rebuild-v1',JSON.stringify({...s,lastInputAt:lastInput.current}))}catch{}},[s]);function act(cost,fn,after,eligible=()=>true){if(!Number.isFinite(cost)||cost<0||(!founder&&s.cash<cost)){T('Yetersiz bakiye veya geçersiz tutar');return}const run=()=>{set(v=>{
 const debit=founder?0:cost;
 const changed=v.cash<debit||!eligible(v)?v:fn({...v,cash:v.cash-debit});
 const factor=boostFactor(v);
 const result=changed.xp>v.xp&&factor>1?{...changed,xp:v.xp+(changed.xp-v.xp)*factor}:changed;
 if(result===v||debit===0||page==='Banka')return result;
 const after=tally(result,'spent',cost);
 return ['Holding','Emlak','Kulüpler'].includes(page)?tally(after,'investment',cost):
  page==='Seyahat'?tally(after,'vacation',cost):after;
 });T('İşlem tamamlandı');C(null);after?.()};if(cost>=2500)C({cost,run});else run()}const btn=(label,fn)=>e('button',{key:label,onClick:fn},keys[label]?ico(keys[label]):null,label);
let content;
const queue=workInProgress(s);
const canStart=v=>!v.starterBusiness&&!(v.projects||[]).length&&!(v.companies||[]).length;
const rush=items=>C({title:'İnşaatı tamamla',description:items.length+' inşaat hemen bitecek. Bedel '+items.length*rushUnit+' elmas.',
 confirmLabel:'Elmasla tamamla',run:()=>{set(v=>rushProjects(v,items));C(null)}});
if(page==='Reklam Ver'){
 const campaign=activeAd(s,clock);
 const remaining=campaign?Math.ceil((campaign.until-clock)/1000):0;
 content=e('section',{className:'launch-panel'},
   e('h2',null,'Reklam kampanyaları'),
   e('p',null,campaign?adChannels.find(item=>item.id===campaign.channel).name+' yayında · '+Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0')+' kaldı':
     '20 dakika boyunca portföyündeki işletme, kira ve yatırım gelirlerine bonus eklenir. Kampanya bitince yeniden reklam verebilirsin.'),
   e('div',{className:'district-investment-grid'},adChannels.map(channel=>{
     const cost=adPrice(s,channel);
     return e('article',{className:'district-investment glass',key:channel.id},e('h3',null,channel.name),
       e('p',null,'20 dakika · +%'+Math.round(channel.bonus*100)+' gelir'),
       e('small',null,'Kasanın %'+Math.round(channel.price*100)),
       e('button',{disabled:Boolean(campaign)||s.cash<=0,onClick:()=>act(cost,v=>launchAd(v,channel,Date.now()),null,
         v=>!activeAd(v,Date.now())&&adPrice(v,channel)===cost)},fmt(cost)+' · Reklam ver'));
   })));
}else if(page==='Devam Eden İnşaatlar'){
 content=e('section',{className:'launch-panel'},
   e('h2',null,'Devam eden inşaatlar'),
   e('p',null,queue.length?queue.length+' proje yapım aşamasında.':'Şu anda devam eden inşaatın yok.'),
   queue.length>=2&&e('button',{disabled:s.diamonds<queue.length*rushUnit,onClick:()=>rush(queue)},'Tümünü tamamla · '+queue.length*rushUnit+' elmas'),
   e('div',{className:'district-investment-grid'},queue.map(item=>e('article',{key:item.index,className:'district-investment glass'},
      e('h3',null,item.project.name),e('p',null,(item.project.city||'İstanbul')+' · '+(item.project.ready-s.day)+' oyun günü kaldı'),
      e('button',{disabled:s.diamonds<rushUnit,onClick:()=>rush([item])},'Hemen tamamla · 20 elmas')))));
}else if(['Banka','Holding','Emlak','Araçlar','Eğitim & Ehliyet','Seyahat','Ayarlar','Mağaza','Oyuna Destek','Kulüpler'].includes(page)){
  content=e(Expansion,{key:page==='Holding'?page+holdingFocus+holdingCategory:page,page,s,set,act,T,C,Card:PhotoCard,Photo,fullscreen,isFullscreen,open:P,sound,founder,holdingFocus,holdingCategory,audioSettings,photoCity:city});
  if(page==='Ayarlar')content=[content,e(SettingsFeedback,{key:'feedback',s,set}),e('section',{className:'life-actions glass',key:'install'},
    e('div',null,e('h2',null,'LIFE: EMPIRE uygulaması'),installHint&&e('p',{role:'status'},installHint)),
    e('button',{onClick:()=>installGame().then(InstallHint).catch(()=>InstallHint('Kurulum için tarayıcı menüsünü kullan.'))},'Uygulamayı yükle'))];
  if(page==='Araçlar'&&community.status==='online')content=[content,e(CharterMarket,{key:'charter',community,s,restore,vehicles})];
 }else if(page==='Market'){
  content=e('section',{className:'modulecard'},e('h2',null,'Aylık gider takvimi'),
    Object.entries(monthlyBills).map(([id,bill])=>e('div',{className:'life-actions',key:id},
      e(Photo,{tile:bill.art,className:'bill-thumb',lazy:true}),e('div',null,e('strong',null,bill.label),
       e('p',null,(id==='loan'?'Yeni sözleşmelerde ayın 28. günü':nextBillDay(s.day,id)+'. gün')+(id==='food'?' · Tahmini '+fmt(foodBudget(s)):''),
         id==='food'&&s.foodStatement?' · Son masraf '+fmt(s.foodStatement.total):null)))));
}else if(page==='Spor'){
  const workouts=(s.assets||[]).filter(a=>a.page==='Spor');
  content=[e('section',{key:'training',className:'life-actions'},e('div',null,e('h2',null,'Antrenman Merkezi'),
    e('p',null,workouts.length+' antrenman · Her 10 antrenmanda 2 elmas'))),
    e('div',{key:'sports',className:'photo-grid'},sports.map(sport=>{
      const done=workouts.some(a=>a.name===sport.name&&a.day===s.day);
      return e(PhotoCard,{key:sport.name,title:sport.name,tile:sport.photo,cost:priceAt(s.day,sport.cost),
        description:'+'+sport.xp+' XP',
        button:done?'Bugün tamamlandı':'Antrenman yap',
        disabled:done,
        action:()=>act(priceAt(s.day,sport.cost),v=>({...v,xp:v.xp+sport.xp,diamonds:v.diamonds+((workouts.length+1)%10===0?2:0),
          assets:[...(v.assets||[]),{name:sport.name,page,day:v.day}]}))});
    }))];
}else if(page==='Bildirimler'||page==='Mesajlar'){
  content=s.messages.length?s.messages.map((m,i)=>e('p',{key:i},m)):e('p',null,'Henüz kayıt yok.');
}else if(page==='Telefon'){
  const devices=(s.assets||[]).filter(a=>a.page==='Telefon');
  const owned=devices.find(device=>device.name===s.activePhone)||devices.at(-1);
  const phoneTile=i=>phoneModels[i]?.tile||(i<4?'product-'+(i+6):'manager-'+(i-4));
  const common=['Rehber','Özel Mesaj','Empire Akış','Küresel Sohbet','İhaleler','Bildirimler','Ekonomi Haberleri','Liderlik','Hesap Hareketleri','Banka','Borsa','Market','Seyahat','Mağaza','Ayarlar'];
  const exclusive={
    'Nova A1':[['Günlük Spor','Spor']],
    'Empire Pro':[['Şirket Merkezi','Şirketlerim'],['Portföy Yönetimi','Yatırımlar']],
    'Atlas Green X':[['Şehir Atlası','Türkiye Haritası'],['Yatırım Takibi','Yatırımlar']],
    'Luna Fold S':[['Yönetim Kokpiti','Şirketlerim'],['Kulüp Merkezi','Kulüpler'],['Lig ve Başarım','Başarımlar']],
  };
  const apps=[...common.map(name=>[name,name]),...(exclusive[owned?.name]||[])].map(([label,name])=>[label,name,({'Hesap Hareketleri':'bank','Bildirimler':'bell','Ekonomi Haberleri':'paper','Liderlik':'cup'})[name]||keys[name]]);
  if(owned&&s.phoneBroken&&!phoneShop){
    content=e('div',{className:'life-actions'},e('h2',null,'Telefon arızalı'),btn('Onar · 9.500 ₺',()=>act(9500,v=>({...v,phoneBroken:false,lastPhoneRepair:v.day}))));
  }else if(owned&&!phoneShop){
    const modelIndex=phoneModels.findIndex(model=>model.name===owned.name);
    content=e('div',{className:'phone-launcher',style:{'--device-color':['#204b8a','#774e2e','#13594c','#474268'][Math.max(0,modelIndex)]}},
      e(PhoneHome,{s:{...s,city},owned,apps,ico,open:P,shop:()=>shopSet(true)}));
  } else {
    content=e('div',{className:'phone-store'},
      e('div',{className:'phone-store-title'},e('h2',null,'Telefon Mağazası'),
        owned&&e('button',{onClick:()=>shopSet(false)},'Telefonuma dön')),
      e('div',{className:'photo-grid'},phoneModels.map((model,i)=>({model,i})).sort((a,b)=>a.model.price-b.model.price).map(({model,i})=>{
        const purchased=devices.some(device=>device.name===model.name);
        const active=owned?.name===model.name;
        return e(PhotoCard,{key:model.name,title:model.name,tile:phoneTile(i),cost:priceAt(s.day,model.price),disabled:active,
          button:active?'Kullanılıyor':purchased?'Bu telefonu aç':'Satın al',
          description:model.description,
          action:()=>{
            if(purchased){set(v=>({...v,activePhone:model.name}));shopSet(false);return}
            act(priceAt(s.day,model.price),v=>({...v,activePhone:model.name,assets:[...(v.assets||[]),
              {name:model.name,page:'Telefon',day:v.day}]}),()=>shopSet(false));
          },
        });
      })));

  }
}else if(page==='Hesap Hareketleri'){
  content=e('div',{className:'community-panel'},e('h2',null,'Hesap Hareketleri'),
    e('p',null,'Nakit '+fmt(s.cash)+' · Mevduat '+fmt(s.bank)),
    (s.cashJournal||[]).map((entry,i)=>e('div',{key:i,className:'objective'},e('span',null,entry.day+'. gün · '+entry.label),
      e('b',{className:entry.cash<0?'loss':'gain'},(entry.cash>0?'+':'')+fmt(entry.cash)),
      Boolean(entry.bank)&&e('small',null,'Mevduat '+(entry.bank>0?'+':'')+fmt(entry.bank)))),
    !(s.cashJournal||[]).length&&e('p',null,'Henüz işlem yok.'),
    btn('Arkadaşa oyun parası gönder',()=>P('Hediye',true)));
}else if(page==='İhaleler'){
  const won=s.tenders||[];
  const categories=['Tümü','Yerel','Ticari','Kamu','Uluslararası','Premium'];
  const levelGate=(v,b)=>b.playerLevel&&levelFor(v.xp).level<b.playerLevel?'Oyuncu seviyesi '+b.playerLevel+' gerekli':'';
  content=[
    e('div',{className:'finTabs',key:'bid-types'},categories.map(type=>e('button',{key:type,className:type===bidType?'selected':'',onClick:()=>BidType(type)},type))),
    e('div',{className:'photo-grid'+(bidType==='Premium'?' premium-bids':''),key:'bids'},[...bids,...worldTenders].filter(b=>(bidType==='Tümü'||b.type===bidType)&&b.name.toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr'))).sort((a,b)=>a.cost-b.cost).map(b=>{
      const {name,type,days,xp}=b;
      const cost=b.rate?b.cost:priceAt(s.day,b.cost),reward=b.rate?Math.round(cost*b.rate):contractProfit(cost,priceAt(s.day,b.reward));
      const bidKey=b.premium?name+' · '+city:name;
      const contract=won.find(item=>(item.key||item.name)===bidKey);
      const ready=contract&&s.day>=contract.due;
      const gate=levelGate(s,b)||tenderGate(s,b)||passTender(s,b,city)||(s.xp<xp?xp+' XP gerekli':b.company&&!(s.companies||[]).length?'Şirket gerekli':b.passport&&!passportValid(s)?'Pasaport gerekli':'');
      const finished=(s.completedBids||[]).includes(bidKey);
      return e(PhotoCard,{key:name,title:name,tile:b.tile,cost,
        description:type+' · '+(contract?Math.max(0,contract.due-s.day):days)+' gün · Vade ödemesi '+fmt((contract?.cost??cost)+(contract?.reward??reward))+' · Kâr '+fmt(contract?.reward??reward)+(b.rate?' (%'+Math.round(b.rate*100)+')':'')+(b.premium?' · '+city:''),
        button:finished?'Tahsil edildi':ready?'Bedeli tahsil et':contract?'Devam ediyor':gate||'Teklif ver',
        disabled:finished||Boolean(contract&&!ready)||Boolean(gate&&!contract),
        action:ready?()=>set(v=>v.tenders.some(t=>(t.key||t.name)===bidKey&&t.due<=v.day)?
          tally({...v,cash:v.cash+(contract.cost??cost)+(contract.reward??reward),wonIett:b.iett||v.wonIett,completedBids:[...(v.completedBids||[]),bidKey],
            tenders:v.tenders.filter(t=>(t.key||t.name)!==bidKey),xp:v.xp+3*boostFactor(v)},'earned',contract.reward??reward):v):
          ()=>act(cost,v=>({...v,tenders:[...(v.tenders||[]),{name,key:bidKey,due:v.day+days,cost,reward,city}]}),null,v=>!v.tenders?.some(t=>(t.key||t.name)===bidKey)&&!v.completedBids?.includes(bidKey)&&!passTender(v,b,city)&&!levelGate(v,b)&&!tenderGate(v,b)&&(!b.xp||v.xp>=b.xp)&&(!b.company||v.companies?.length)&&(!b.passport||passportValid(v)))});
    })),
  ];
}else if(page==='Türkiye Haritası'){
  const cityOpen=name=>cityAllowed(s,name);
  const offer=cityOffer(photoCity);
  const areas=provinceDistricts(photoCity), district=areas.find(item=>item.id===districtId);
  const placed=(v,project)=>(v.projects||[]).find(p=>p.city===photoCity&&p.districtId===project.districtId&&p.id===project.id);
  const mapAreas=[...provinces,['kuzey',cyprusArea,'M426 356 435 353 445 355 454 355 462 351 476 344 471 351 464 357 460 363 453 360 447 361 437 358Z'],['güney',southCyprus,'M426 356 437 358 447 361 453 360 460 363 451 367 445 366 440 372 432 371 425 368 421 362Z']];
  const matches=mapAreas.filter(([,name])=>name.toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr')));
  const shows=name=>{
    DistrictId(null);
    MapScreen('country');
    PhotoCity(name);
  };
  const plate=Number(provinces.find(([,name])=>name===photoCity)?.[0]);
  const backToCountry=()=>shows(photoCity);
  if(mapScreen==='district'&&district){
    const opportunities=districtProjects(district,photoCity);
    const districtVisual=['İstanbul/Arnavutköy','İstanbul/Silivri','İstanbul/Sarıyer','İstanbul/Beşiktaş','Tekirdağ/Çorlu','Tekirdağ/Ergene','Konya/Çumra','Samsun/Bafra'].indexOf(photoCity+'/'+district.name);
    content=e('section',{key:'district-'+district.id,className:'district-screen map-arrival'},
      e('nav',{className:'district-route','aria-label':'Harita konumu'},
        btn('Türkiye haritası',backToCountry),btn('← '+photoCity+' ilçe haritası',()=>MapScreen('province'))),
      e('header',{className:'district-heading glass'},
        districtVisual>=0&&e(Photo,{tile:'expanse-'+districtVisual,className:'district-panorama'}),
        e('small',null,photoCity),e('h2',null,district.name+' yatırımları'),
        e('p',null,district.population.toLocaleString('tr-TR')+' nüfus · '+opportunities.length+' proje'+(district.coastal?' · Kıyı ilçesi':''))),
      e('div',{className:'district-investment-grid'},opportunities.map(project=>{
        const cost=investmentQuote(s,project),gate=investmentRestriction(s,project,photoCity),owned=placed(s,project);
        const {gross,materials,net}=investmentProjection(s,project,cost);
        const status=owned?(owned.ready>s.day?'İnşaat · '+(owned.ready-s.day)+' gün kaldı':'Faaliyette'):(project.featured?'Yerel fırsat · ':'')+project.days+' gün inşaat';
        return e('article',{key:project.id,className:'district-investment glass'},
          project.tile&&e(Photo,{tile:project.tile,lazy:true}),
          e('small',null,project.category+' · '+status),e('h3',null,project.label),
          e('dl',null,[['Kurulum',fmt(cost)],['Günlük brüt gelir',fmt(gross)],['Günlük malzeme gideri',fmt(materials)],['Tahmini günlük net',fmt(net)]]
            .map(([label,value])=>e('div',{key:label},e('dt',null,label),e('dd',null,value)))),
          e('button',{disabled:Boolean(owned||gate),onClick:()=>act(cost,v=>tally(constructInvestment(v,project,photoCity,cost),'investment',cost),null,v=>!placed(v,project)&&!investmentRestriction(v,project,photoCity))},owned?'Portföyünde':gate||'İnşa et'));
      })),
      opportunities.some(project=>['district-kadikoy','district-rize-tea'].includes(project.tile))&&e('a',{href:'./assets/district-photos-LICENSE.txt',target:'_blank',rel:'noopener'},'Fotoğraf kaynakları'));
  }else if(mapScreen==='province'&&areas.length){
    content=e('section',{key:'province-'+plate,className:'province-board province-split map-arrival'},
      e('div',{className:'province-main'},btn('← Türkiye haritası',backToCountry),
        e('h2',null,photoCity+' · İlçe haritası'),
        e(RegionMap,{key:plate,plate,name:photoCity,areas,selected:districtId,onSelect:DistrictId})),
      e('aside',{className:'district-selection glass','aria-live':'polite'},
        e('small',null,areas.length+' ilçe'),
        district?e(React.Fragment,null,e('h3',null,district.name),
          e('p',null,district.population.toLocaleString('tr-TR')+' nüfus'),
          btn('İlçeye geç',()=>MapScreen('district'))):e('p',null,'Haritada bir ilçeye dokun.')));
  }else content=e('div',{key:'country',className:'province-board province-split map-arrival'},
    e('div',{className:'province-main'},e('h2',null,'Türkiye · 81 il, 973 ilçe ve Kıbrıs'),
      e('svg',{viewBox:'0 0 880 450',className:'province-map','aria-hidden':true},
        mapAreas.map(([code,name,path])=>e('path',{key:code,d:path,transform:typeof code==='string'?'translate(0 62)':undefined,fillRule:'evenodd',className:name===photoCity?'current':cityOpen(name)||[cyprusArea,southCyprus].includes(name)?'available':'muted',
          onClick:()=>shows(name)},e('title',null,name)))),
      e('div',{className:'province-list'},matches.length?matches.map(([code,name])=>e('button',{
        key:code,className:name===photoCity?'selected':'','aria-current':name===photoCity?'location':undefined,onClick:()=>shows(name)},
        e('small',null,typeof code==='string'?'Ada':String(code).padStart(2,'0')),name,cityOpen(name)||[cyprusArea,southCyprus].includes(name)?'':' · Kilitli')):e('p',null,'İl bulunamadı.'))),
    e('aside',{className:'province-details'},
      selectedCityStyle&&e('div',{className:'city-preview',style:selectedCityStyle,'aria-label':photoCity+' görünümü'}),
      e('h3',null,photoCity),
      e('p',null,[cyprusArea,southCyprus].includes(photoCity)?(photoCity===southCyprus?'Larnaka, Limasol ve Baf rotaları.':'Girne, Lefkoşa ve Gazimağusa rotaları.'):cityOpen(photoCity)?'Geliştirilen tesis: '+cityDevelopment(s,photoCity)+' · Gelir artışı %'+Math.round((cityIncomeBonus(s,photoCity)-1)*100):'Bu il önizlemede. Yatırım ve ana sayfa için önce erişimi aç.'),
      offer?.price>0&&e('section',{className:'province-perks glass'},e('h4',null,'İl teklifi'),
        e('p',null,'Yerel şirket ve yatırım kurma erişimi'),
        e('p',null,offer.categories.join(', ')+' tesislerinin gelirine +%'+offer.bonus),
        e('p',null,cityOpen(photoCity)?'İl erişimi etkin':'Açılışta +'+offer.xp+' XP')),
      [cyprusArea,southCyprus].includes(photoCity)?btn('Kıbrıs otelleri',()=>P('Kıbrıs')):cityOpen(photoCity)?btn('Şirket ve yatırım merkezi',()=>{set(v=>({...v,activeCity:photoCity}));P('Şirketlerim')}):
      e('div',{className:'city-unlock-options'},
        e('button',{className:'city-cash',onClick:()=>act(offer.price,v=>unlockProvince(v,photoCity),null,v=>!cityAllowed(v,photoCity))},
          e('small',null,'Oyun parası ile aç'),e('strong',null,fmt(offer.price))),
        e('button',{disabled:true},e('small',null,'Gerçek para ile aç'),e('strong',null,'6,80 TL')),
        e('small',null,'Gerçek ödeme bağlantısı bekleniyor.')),
      areas.length>0&&btn('İle geç · '+photoCity,()=>{
        DistrictId(null);MapScreen('province');
        if(cityOpen(photoCity))set(v=>({...v,activeCity:photoCity}));
      })));
}else if(page==='Kıbrıs'){
  const arrived=cyprusStops.includes(s.travel?.last)&&s.lastTravel===s.day;
  const hotels=[['Girne Marina Oteli',4200,24,'cyprus-1'],['Karpaz Sahil Resort',6800,38,'cyprus-1'],['Limasol Deniz Oteli',7900,40,'manager-10'],['Girne Teras Butik Otel',5100,30,'manager-11']];
  content=e('section',{className:'cyprus-panel'},
    e('div',{className:'life-actions'},e('h2',null,'Kıbrıs'),arrived?e('p',null,'Bugünkü konumun '+s.travel.last):btn('Seyahat rotalarına git',()=>P('Seyahat'))),
    e('div',{className:'photo-grid'},hotels.map(([name,base,,tile])=>e(PhotoCard,{key:name,title:name,tile,cost:priceAt(s.day,base),
      description:'Bir gece konaklama · +3 XP',button:s.hotelDay===s.day?'Konaklama yapıldı':'Odayı ayırt',
      disabled:!arrived||s.hotelDay===s.day,action:()=>act(priceAt(s.day,base),v=>({...v,hotelDay:v.day,xp:v.xp+3}),null,v=>v.hotelDay!==v.day&&v.lastTravel===v.day&&cyprusStops.includes(v.travel?.last))}))));
}else if(page==='Oyun Salonu'){
  content=e(Casino,{s,set,exit:()=>P('Ana Sayfa')});
}else if(page==='Borsa'){const groups={'Hisseler':Array.from({length:100},(_,i)=>['Teknoloji','Sanayi','Enerji','Lojistik','Gıda','İnşaat','Sağlık','Ulaşım','Perakende','Medya'][i%10]+' '+(1+Math.floor(i/10))),'Döviz & Altın':['Altın','Gümüş','Dolar','Euro'],'Fonlar':['Para piyasası','Karma fon','Tahvil fonu'],'Kripto':Array.from({length:180},(_,i)=>'LE Coin '+(i+1)),'Portföyüm':Object.keys(s.portfolio||{}).filter(key=>s.portfolio[key]>0)};const matching=(groups[tab]||groups.Hisseler).filter(n=>(assetName(n)+' '+n).toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr')));
const active=selectedAsset||matching[0];
const data=active&&quoteFor(active,s.day,period);
const unit=data?.price||1;
const buyMax=Math.floor((founder?Math.max(s.cash,1000000000):s.cash)/unit)*unit;
const sellMax=(s.portfolio?.[active]||0)*unit;
const trade=(name,buy)=>{
  const quantity=Math.floor(Math.min(buy?buyAmount:sellAmount,buy?buyMax:sellMax)/unit);
  if(!Number.isSafeInteger(quantity)||quantity<=0){T('Geçerli bir adet gir');return}
  const total=quoteFor(name,s.day,period).price*quantity;
  if(!Number.isSafeInteger(total)){T('Geçerli bir işlem tutarı gir');return}
  if(buy)act(total,v=>{
    const held=v.portfolio?.[name]||0;
    const previous=v.portfolioCost?.[name]??held*(total/quantity);
    return {...v,portfolio:{...v.portfolio,[name]:held+quantity},portfolioCost:{...v.portfolioCost,[name]:previous+total}};
  });
  else if(quantity>(s.portfolio?.[name]||0))T('Yetersiz adet');
  else set(v=>(v.portfolio?.[name]||0)<quantity?v:
    {...v,cash:v.cash+total,portfolio:{...v.portfolio,[name]:v.portfolio[name]-quantity},
      portfolioCost:{...v.portfolioCost,[name]:(v.portfolioCost?.[name]??v.portfolio[name]*(total/quantity))*(1-quantity/v.portfolio[name])}});
};
const movement=value=>e('span',{className:value>=0?'gain':'loss'},percent(value));
content=e('div',{className:'market-board'},
  e('div',{className:'finTabs'},Object.keys(groups).map(name=>e('button',{
    key:name,className:tab===name?'selected':'',onClick:()=>{Tab(name);selectAsset('')},
  },name))),
  e('div',{className:'market-columns'},
    e('div',{className:'market-list','aria-label':'Varlık listesi'},matching.length?matching.map(name=>{
      const row=quoteFor(name,s.day,period);
      return e('button',{key:name,className:name===active?'selected':'',onClick:()=>{selectAsset(name);BuyAmount(0);SellAmount(0)}},
        e('strong',null,assetName(name)),e(Chart,{data:row}),e('span',null,e('b',null,fmt(row.price)),movement(row.change)));
    }):e('p',null,'Varlık bulunamadı.')),
    data&&e('article',{className:'market-detail modulecard'},
      e('div',{className:'market-detail-top'},e('div',null,e('small',null,'Oyun piyasası'),e('h2',null,assetName(active)),
        e('strong',null,fmt(data.price),' ',movement(data.change))),
        e('div',{className:'finTabs'},[1,7,30,90].map(n=>e('button',{key:n,className:period===n?'selected':'',onClick:()=>Period(n)},n+'G')))),
      e('div',{className:'market-plot'},e(Chart,{data,detail:true}),e('div',{className:'market-axis'},
        [data.high,(data.high+data.low)/2,data.low].map((n,i)=>e('small',{key:i},fmt(n))))),
      e('div',{className:'market-stats'},
        [['En yüksek',fmt(data.high)],['En düşük',fmt(data.low)],[period+' gün',movement(data.change)],['7 gün',movement(data.week)]]
          .map(([label,value])=>e('div',{key:label},e('small',null,label),e('b',null,value)))),
      e('div',{className:'market-trade'},e('span',null,'Portföy: '+(s.portfolio?.[active]||0)),
        Boolean(s.portfolio?.[active])&&s.portfolioCost?.[active]!=null&&
          e('span',null,'Ort. maliyet: '+fmt(s.portfolioCost[active]/s.portfolio[active])),
        Boolean(s.portfolio?.[active])&&s.portfolioCost?.[active]!=null&&
          e('span',null,'Kâr / zarar: '+fmt(s.portfolio[active]*data.price-s.portfolioCost[active])),
        e('div',{className:'trade-sliders'},
          e('div',null,moneySlider('Yatırılacak tutar',Math.floor(buyAmount/unit)*unit,buyMax,BuyAmount,unit),
            e('button',{disabled:buyAmount<unit||buyMax<unit,onClick:()=>trade(active,true)},'Al')),
          e('div',null,moneySlider('Çekilecek tutar',Math.floor(sellAmount/unit)*unit,sellMax,SellAmount,unit),
            e('button',{disabled:sellAmount<unit||sellMax<unit,onClick:()=>trade(active,false)},'Sat')))))));
}else if(page==='VIP Merkezi'){
  content=e(VipScreen,{s,set,Photo,founder});
}else if(page==='Dünya'){
  content=e('section',{className:'world-glass'},e(PlayerStats,{s,vip:founder?'∞':vipLevel(s)}),
    e('h2',null,'Uluslararası yatırımlar'),
    e('div',{className:'district-investment-grid'},worldInvestments.map((region,index)=>e('section',{key:region.id,className:'district-investment glass'},
      e(Photo,{tile:'expanse-'+(index+8),lazy:true}),e('h3',null,region.region),
      ['permanent','seasonal'].map(mode=>{
        const entry=s.worldInvestments?.[region.id]?.[mode];
        const current=worldModeActive(entry,s.day)?entry:null;
        const cost=worldQuote(region,mode,current?.level);
        const gate=worldGate(s,region,mode);
        return e('article',{key:mode,className:'modulecard world-investment-option'},
          e('h4',null,region[mode]),
          e('small',null,mode==='permanent'?'Kalıcı':current?Math.min(360,current.until-s.day)+' oyun günü kaldı':'360 oyun günü'),
          current&&e('p',null,'Seviye '+current.level),
          e('p',{className:'gain'},(current?'Günlük kazanç ':'Başlangıç günlük kazancı ')+fmt(worldIncome(region,mode,current?.level))),
          e('button',{disabled:Boolean(gate)||(!founder&&s.cash<cost),onClick:()=>act(cost,v=>worldInvest(v,region,mode),null,
            v=>!worldGate(v,region,mode)&&v.worldInvestments?.[region.id]?.[mode]===entry)},
            gate||(current?'Yükselt · ':'Başlat · ')+fmt(cost)));
      })))));
}else if(page==='Oyun Kaynakları'){
  content=e(Resources,{s,set,restore,T,confirm:C,goAccount:()=>P('Kayıt ve Hesap',phoneMode)});
}else if(page==='Hediye Kodu'){
  const claimed=s.redeemedCodes?.includes(welcomeCode);
  content=e('section',{className:'modulecard gift-code'},e('h2',null,'Hediye kodunu kullan'),
    e('p',null,'LIFE2026 · Bu kayıt için bir defalık 5 elmas'),
    e('form',{className:'exp-buttons',onSubmit:event=>{
      event.preventDefault();
      if(giftCode.trim().toLocaleUpperCase('en-US')!==welcomeCode){T('Geçersiz hediye kodu');return}
      if(claimed){T('Bu kod zaten kullanıldı');return}
      set(v=>redeemWelcome(v,giftCode));GiftCode('');T('5 elmas kazandın');
    }},e('input',{value:giftCode,maxLength:24,onChange:event=>GiftCode(event.target.value),'aria-label':'Hediye kodu',placeholder:'Kodu yaz'}),
       e('button',{type:'submit',disabled:claimed},claimed?'Ödül alındı':'Kullan')));
}else if(page==='Kayıt ve Hesap'){
  content=e(Accounts,{community,s,restore});
}else if(page==='Oyuncu Profili'){
  content=[e(PlayerStats,{key:'stats',s,vip:founder?'∞':vipLevel(s)}),
    e('section',{className:'life-actions',key:'profile'},e('p',null,'Kayıt bu cihazda otomatik tutulur.'),
      e('input',{maxLength:24,value:founder?'Emir Eser':s.name||'',disabled:founder,placeholder:'Oyuncu adı','aria-label':'Oyuncu adı',
        onChange:x=>set(v=>({...v,name:x.target.value}))}),btn('Başarımlar',()=>P('Başarımlar',phoneMode))),
    e(Accounts,{key:'account',community,s,restore})];
}else if(page==='Ekonomi Haberleri'){
  const quote=quoteFor('Teknoloji 1',s.day,1), previous=quoteFor('Teknoloji 1',Math.max(1,s.day-1),1);
  const rate=quoteLoan(s,banks[4],1000,6).percent;
  const phase=worldPhase(s.day);
  const dailyMove=100*(quote.price/previous.price-1);
  const activeProjects=(s.projects||[]).filter(project=>project.ready<=s.day).length;
  content=e('div',{className:'news-edition'},
    e('header',null,e('span',{className:'news-glyph'},ico('newspaper')),e('h2',null,'LIFE Finans'),e('p',null,city+' · '+s.day+'. oyun günü')),
    e('div',{className:'news-strip'},e('span',null,'Şehir gelişimi '+cityDevelopment(s,city)+' tesis'),
      e('span',null,'İşletme sonucu '+fmt(s.lastIncome||0)),e('span',null,'Son dönem vergisi '+fmt(s.lastTax||0))),
    e('article',{className:'news-lead'},e('h3',null,phase?phase.title:'Piyasa dengeleniyor'),e('p',null,phase?'Tüketim ve ücretler baskı altında.':'İşletme kapanışları yayımlandı.')),
    e('article',null,e('h3',null,'Borsa · '+assetName('Teknoloji 1')),e('p',null,fmt(quote.price)+' · ',
      e('strong',{className:dailyMove>=0?'gain':'loss'},(dailyMove>=0?'+':'')+dailyMove.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2})+'%')),
      btn('Borsaya git',()=>P('Borsa'))),
    e('article',null,e('h3',null,'Kredi faizi'),e('p',null,'Avrupa Ticaret Bankası kişisel aylık oyun teklifi %'+rate.toFixed(2).replace('.',',')),btn('Bankaya git',()=>P('Banka'))),
    e('article',null,e('h3',null,'İşletme kapanışı'),e('p',null,activeProjects+' faal tesis · Son günlük sonuç '+fmt(s.lastIncome||0)),btn('Holding merkezine git',()=>P('Holding'))));
}else if(page==='Başarımlar')content=e(Achievements,{s,set,T,open:()=>P('Başarım Sıralaması')});
else if(page==='Başarım Sıralaması')content=e(CommunityPage,{key:page,page:'Liderlik',initialRank:'achievements',community,restore,s,openAccount:()=>P('Oyuncu Profili')});
else if(['Küresel Sohbet','Liderlik','Rehber','Özel Mesaj','Empire Akış','Hediye'].includes(page))
  content=e(CommunityPage,{key:page,page,community,restore,s,addFriendBonus:handle=>set(v=>(v.friendBonuses||[]).includes(handle)?v:({...v,friendBonuses:[...(v.friendBonuses||[]),handle],xp:v.xp+3})),openAccount:()=>P('Oyuncu Profili',phoneMode)});
else content=null;

  const isHome=page==='Ana Sayfa';
  const xp=levelFor(s.xp),level=xp.level;
  const hasSport=(s.assets||[]).some(item=>item.page==='Spor'&&item.day===s.day);
  const properties=(s.assets||[]).filter(item=>item.page==='Emlak').length;
  const coverage=s.sites.map((count,i)=>count+(s.projects||[]).filter(project=>project.site===i&&project.ready<=s.day).length);
  const read=s.readNotifications||[];
  const unread=s.messages.findIndex((_,i)=>read.length&&s.messages.slice(i).every((m,j)=>m===read[j]));
  const notificationCount=page==='Bildirimler'?0:unread<0?s.messages.length:unread;
  const openButton=(name,icon)=>e('button',{className:'hud-action','aria-label':name,onClick:()=>P(name)},
    ico(icon),name==='Bildirimler'&&!s.quiet&&notificationCount>0&&
      e('span',{className:'notification-count'},notificationCount));
  const side=e('aside',{className:'sidebar glass'},
    e('div',{className:'brand'},e('img',{className:'brand-crest',src:'./assets/crown-modern.webp',alt:''}),e('div',null,e('div',{className:'logo'},'LIFE: EMPIRE'),e('div',{className:'sub'},'EE TECHNOLOGY'))),
    e('div',{className:'profile glass'},founder&&e('span',{className:'founder-over-portrait'},'Kurucu'),
      e('img',{className:'profile-portrait',src:avatar,alt:'',width:94,height:94,onError:x=>{if(!x.currentTarget.dataset.fallback){x.currentTarget.dataset.fallback='true';x.currentTarget.src=asset('characters','default')}}}),
      e('div',null,e('strong',null,founder?'Emir Eser':s.name||'Oyuncu',founder&&e('span',{className:'founder-tag','aria-label':'Doğrulanmış hesap'},' ✓')),e('p',null,'Seviye '+level+' · '+leadership(s.xp).name),s.prestige?.badge&&e('small',{className:'prestige-badge',title:'Kalıcı Holding Prestij arması'},'✦ Holding Prestiji'),
        e('small',null,xp.current.toLocaleString('tr-TR')+' / '+xp.target.toLocaleString('tr-TR')+' XP'),e('progress',{max:xp.target,value:xp.current,'aria-label':'Seviye deneyimi'}),e(Stars,{xp:s.xp}),medals.filter(([id])=>id===s.arcade?.equipped).map(([id,label,icon])=>e('small',{key:id,className:'gain'},icon+' '+label)))),
    e('button',{className:'compact-menu-toggle','aria-controls':'game-menu','aria-expanded':menuOpen,
      onClick:()=>menuSet(open=>!open)},menuOpen?'Menüyü kapat':'Menü'),
    e('div',{id:'game-menu',className:'menu'+(menuOpen?' is-open':''),'aria-label':'Oyun menüsü'},menu.map(name=>
      e('button',{key:name,className:page===name?'selected':'','aria-current':page===name?'page':undefined,onClick:()=>P(name)},e(Photo,{tile:photos[name]??34,className:'navigation-photo'}),ico(keys[name]),name))));
  const hud=e('header',{className:'hud'},
    e('div',{className:'sponsor-sign'},e('strong',null,'ARKU AI'),e('span',null,'Arku AI sponsorluğu ile geliştirilmiştir')),
    e('div',{className:'wallet'},e('b',{className:'chip cash'},e('span',{'aria-hidden':true},'₺'),founder?'∞':Math.round(s.cash).toLocaleString('tr-TR'),
       !founder&&cashFlash>0&&e('small',{className:'cash-gain',key:s.cash,role:'status'},'+'+fmt(cashFlash))),
      e('b',{className:'chip diamonds'},ico('gem'),founder?'∞':s.diamonds),e('button',{className:'chip vip',onClick:()=>P('VIP Merkezi')},ico('crown'),'VIP '+(founder?'∞':vipLevel(s))),
      e('button',{className:'hud-action fullscreen-toggle','aria-label':isFullscreen?'Tam ekrandan çık':'Tam ekran',onClick:fullscreen},isFullscreen?'⤡':'⛶'),
      openButton('Bildirimler','bell'),openButton('Liderlik','cup'),e('button',{className:'hud-action','aria-label':'Küresel Sohbet',onClick:()=>P('Küresel Sohbet')},ico('chatBubble'),e('span',{className:'hud-chat-label'},'Sohbet'),e('small',null,community.status==='online'?community.count:''))));
  const homeChange=isHome?quoteFor('Teknoloji 1',s.day,1).change:0;
  const projectCount=category=>(s.projects||[]).filter(p=>p.category===category&&p.ready<=s.day).length;
  const slides=[
    businesses.map((item,i)=>[item.title,'future-'+i,i===3?properties:coverage[i],item.unit,i===3?'Emlak':'Yatırımlar',['Küçük işletme','Fabrika','Holding','Tümü'][i]]),
    [['Ulaşım','industry-15',projectCount('Ulaşım'),'Tesis','Yatırımlar','Ulaşım'],['Maden','industry-12',projectCount('Maden'),'Ocak','Yatırımlar','Maden'],['Tarım','asset-2',projectCount('Tarım'),'Tesis','Yatırımlar','Tarım'],['Hayvancılık','asset-3',projectCount('Hayvancılık'),'Tesis','Yatırımlar','Hayvancılık']],
    [['Şirketler','club-15',(s.companies||[]).length,'Şirket','Şirketlerim'],['Portföy','asset-7',(s.projects||[]).length,'Yatırım','Portföy'],['Mega Projeler','mega-0',projectCount('Mega proje'),'Proje','Mega Projeler'],['İhaleler','industry-5',(s.tenders||[]).length,'Sözleşme','İhaleler']],
  ];
  const calendarEvent=holidayAt(s.day);
  const home=e(React.Fragment,null,
    e('div',{className:'home-intro'},
      calendarEvent&&e('div',{className:'holiday-tag calendar-event'},
        e('strong',null,calendarEvent.name),e('small',null,holidayDescription(calendarEvent))),
      e('h1',{className:'scene-title'},city,e('small',null,'Gün '+s.day+' · Sonraki gün '+seconds+' sn')),
      e('span',{className:'economy-tag'+(economyToday.crisis?' crisis':'')},worldPhase(s.day)?.title||'Ekonomi dengede'),
      s.lastOfflineDays>0&&e('small',{className:'offline-result'},'Son dönüş: '+s.lastOfflineDays+' oyun günü'),
      queue.length>0&&e('button',{className:'job-offer',onClick:()=>P('Devam Eden İnşaatlar')},queue.length+' devam eden inşaat')),
    e('div',{className:'dashboard-side'},
      e('section',{className:'dashboard-panel glass'},e('h2',null,ico('target'),'Günün Hedefleri',e('small',{className:'goal-timer'},seconds+' sn')),
        e(Goal,{title:'İşletmeni çalıştır',done:s.lastOperation===s.day}),
        e(Goal,{title:'Spor yap',done:hasSport}),
        e(Goal,{title:'İlk yatırımını yap',done:s.sites.some(Boolean)||(s.projects||[]).length>0})),
      e('section',{className:'dashboard-panel glass'},e('h2',null,ico('turkey'),'Türkiye İmparatorluğum'),
        [['Toplam kazanç',fmt(s.ledger?.earned||0)],['Toplam harcama',fmt(s.ledger?.spent||0)],
         ['Çalışan sayısı',(s.companies||[]).reduce((total,c)=>total+Object.values(c.staff||{}).reduce((sum,n)=>sum+Number(n||0),0),0)]]
        .map(([label,value])=>e('div',{className:'objective empire-total',key:label},e('span',null,label),e('b',null,value))))),
    e('div',{className:'dashboard-bottom'},
      s.businessOffer&&deferredOffer===s.businessOffer.id&&e('button',{className:'glass',onClick:()=>DeferOffer(null)},'Bekleyen sipariş fişi'),
      e('button',{className:'economy-news glass',onClick:()=>P('Ekonomi Haberleri')},e('span',{className:'news-glyph'},ico('newspaper')),e('span',null,e('b',null,'Ekonomi Haberleri'),e('small',null,homeChange===0?'Borsa yatay seyrediyor.':homeChange>0?'Borsa yükselişte.':'Borsa düşüşte.')),e('strong',{className:'news-move '+(homeChange>=0?'gain':'loss')},e('span',{'aria-hidden':true},homeChange>0?'▲ ':homeChange<0?'▼ ':'– '),percent(homeChange))),
      e('section',{className:'investment-carousel','aria-label':'Yatırım vitrini'},
        e('div',{className:'carousel-track',onKeyDown:event=>{
          if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();Carousel(i=>(i+(event.key==='ArrowLeft'?2:1))%3)}
        }},
          e('button',{className:'carousel-arrow',onClick:()=>Carousel(i=>(i+2)%3),'aria-label':'Önceki yatırım sayfası'},'‹'),
          e('div',{className:'invest carousel-cards glass','aria-live':'polite'},slides[carousel].map(([label,tile,count,unit,target,category])=>
            e('button',{className:'artwork',key:label,style:{backgroundImage:'linear-gradient(transparent,#061323),url(./assets/photos/'+tile+'.jpg)'},onClick:()=>P(target,false,category)},
              e('span',{className:'carousel-caption'},e('strong',null,label),e('small',null,e('b',null,count),' '+unit))))),
          e('button',{className:'carousel-arrow',onClick:()=>Carousel(i=>(i+1)%3),'aria-label':'Sonraki yatırım sayfası'},'›')),
        e('div',{className:'carousel-pages'},slides.map((_,i)=>e('button',{key:i,onClick:()=>Carousel(i),'aria-label':'Yatırım sayfası '+(i+1),'aria-current':carousel===i?'page':undefined}))))));
  const starter=isHome&&canStart(s)&&e('section',{className:'starter-overlay glass','aria-labelledby':'starter-title'},
    e('div',{className:'starter-heading'},e('h2',{id:'starter-title'},'İlk işletmeni seç'),e('p',null,'Başlangıç sermayen '+fmt(s.cash)+' · İşletmen hemen faaliyete geçer.')),
    e('div',{className:'district-investment-grid'},startingBusinesses.map(business=>e(PhotoCard,{
      key:business.id,title:business.name,tile:business.tile,cost:business.cost,
      description:fmt(business.income-business.materials)+' taban günlük net gelir · Yaklaşık 45–50 oyun gününde geri dönüş',
      disabled:!founder&&s.cash<business.cost,button:'İşletmeyi aç',action:()=>act(business.cost,v=>startBusiness(v,business),null,canStart),
    }))));
  const module=isHome?starter:e('section',{className:'overlay glass'+(phoneMode?' phone-screen':'')+(page==='Ekonomi Haberleri'?' finance-overlay':''),'aria-labelledby':'module-title'},
    e('div',{className:'moduleheading'},
      phoneMode&&e('button',{className:'phone-fullscreen','aria-label':isFullscreen?'Tam ekrandan çık':'Tam ekran',onClick:fullscreen},isFullscreen?'⤡':'⛶'),
      phoneMode&&page!=='Telefon'&&e('button',{className:'phone-back','aria-label':'Telefon ana ekranı',onClick:()=>P('Telefon')},'‹'),
      ico(keys[page]||'paper'),e('h1',{id:'module-title'},page),
      phoneMode&&e('span',{className:'phone-status-info'},'Gün '+s.day+' · '+fmt(s.cash)),
      e('button',{className:'close','aria-label':'Kapat',onClick:()=>P('Ana Sayfa')},'×')),
    (page==='Borsa'||page==='İhaleler')&&e('input',{className:'citysearch',value:query,
      onChange:x=>{Q(x.target.value);selectAsset('')},placeholder:page==='Borsa'?'Varlık ara…':page==='İhaleler'?'İhale ara…':'İl ara…',
      'aria-label':page==='Borsa'?'Varlık ara':page==='İhaleler'?'İhale ara':'İl ara'}),
    !phoneMode&&!['Borsa','Türkiye Haritası','Ekonomi Haberleri','Holding','Kayıt ve Hesap','Dünya','Hediye Kodu','İhaleler','Ayarlar','Oyun Kaynakları','VIP Merkezi','Kıbrıs'].includes(page)&&e('div',{className:'module-hero'},e(Photo,{tile:photos[page]??33}),
       page==='Türkiye Haritası'&&e('span',null,'81 il · '+(s.city||'İstanbul'))),
    e('div',{className:'modulecontent','data-page':page},content),
    phoneMode&&e('button',{className:'phone-home-button',onClick:()=>P('Telefon'),'aria-label':'Telefon ana ekranına dön'},e('span')));
  const confirmation=pending&&e('div',{className:'confirmbox',role:'dialog','aria-modal':'true','aria-label':'İşlemi onayla'},
      e('div',{className:'glass'},pending.art&&e(Photo,{tile:pending.art,className:'incident-photo'}),e('h2',null,pending.title||'İşlemi onayla'),e('p',null,pending.description||fmt(pending.cost)+' harcanacak.'),
        btn(pending.confirmLabel||'Onayla',pending.run),btn('Vazgeç',()=>C(null))));
  const fresh=(s.incidents||[]).find(item=>!(s.readIncidents||[]).includes(item.id));
  const notice=!pending&&([
    fresh&&{id:fresh.id,show:true,title:fresh.title,message:fresh.message,art:fresh.art,tile:fresh.tile,label:'Anladım',
      run:()=>set(v=>({...v,readIncidents:[...(v.readIncidents||[]),fresh.id].slice(-64)}))},
    {id:'break',show:playMs>=45*60000,title:'Mola zamanı',message:'45 dakikadır oynuyorsun. Biraz ara vermek ister misin?',label:'Mola ver',
      run:()=>{music(false);PlayMs(0);P('Ana Sayfa')}},
    {id:'debt',show:s.liabilities>0,title:'Ödenmemiş ceza veya gider',message:'Borç '+fmt(s.liabilities),label:'Öde',
      run:()=>set(v=>{const pay=Math.min(v.cash,v.liabilities);return tally({...v,cash:v.cash-pay,liabilities:v.liabilities-pay},'spent',pay)})},
  ].find(item=>item?.show&&dismissed[item.id]!==s.day));
  const noticeCard=notice&&e('div',{className:'interrupt',role:'dialog','aria-modal':'true','aria-label':notice.title},
    e('section',{className:'glass'},e(Photo,{tile:notice.tile||(notice.art!=null?'future-'+notice.art:notice.id==='sport'?'extra-37':notice.id==='food'?3:'future-5'),className:'incident-photo'}),e('h2',null,notice.title),e('p',null,notice.message),
      e('button',{onClick:()=>{Dismiss(v=>({...v,[notice.id]:s.day}));notice.run()}},notice.label),
      e('button',{onClick:()=>Dismiss(v=>({...v,[notice.id]:s.day}))},'Sonra')));
  const invoice=!pending&&!notice&&s.businessOffer&&deferredOffer!==s.businessOffer.id&&
    e(OfferInvoice,{key:s.businessOffer.id,offer:s.businessOffer,cash:s.cash,
      decide:accept=>set(v=>resolveBusinessOffer(v,s.businessOffer.id,accept)),later:()=>DeferOffer(s.businessOffer.id)});
  if(phoneMode) return e('div',{className:'phone-shell'+(isFullscreen?' is-fullscreen':''),onClickCapture:capture},module,confirmation,fresh&&noticeCard,invoice,
    toast&&e('div',{className:'toast glass',role:'status'},toast));
  return e('div',{className:'game'+(s.reduceMotion?' reduce-motion':''),onClickCapture:capture},
    e('div',{className:'backdrop','aria-hidden':true},activeCityStyle&&city!=='İstanbul'&&e('div',{className:'city-background',style:activeCityStyle})),side,hud,noticeCard,invoice,
    e('main',{className:'scene'+(isHome?'':' module-open')},isHome?e(React.Fragment,null,home,starter):module,confirmation),
    toast&&e('div',{className:'toast glass',role:'status'},toast),
    e('nav',{className:'dock glass','aria-label':'Kısayollar'},dock.map(name=>
      e('button',{key:name,className:page===name?'selected':'',onClick:()=>P(name)},e(Photo,{tile:photos[name]??34,className:'navigation-photo'}),ico(name==='Türkiye Haritası'?'pin':keys[name]),name==='Türkiye Haritası'?'Harita':name))));
}
createRoot(document.getElementById('root')).render(e(React.Fragment,null,e(App),e(Intro),e('div',{className:'rotate-screen',role:'status'},e('strong',null,'LIFE: EMPIRE'),e('p',null,'Oyuna devam etmek için cihazını yatay çevir.'))));
