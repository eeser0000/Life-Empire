import React from 'https://esm.sh/react@18.3.1';import{createRoot}from'https://esm.sh/react-dom@18.3.1/client';import {asset,phoneModels} from './assets/manifest.js';const e=React.createElement;
const initial={cash:5000,diamonds:10,day:1,health:100,hunger:80,happy:65,energy:100,xp:0,sites:[0,0,0],messages:[],bank:0};let saved;try{saved=JSON.parse(localStorage.getItem('life-rebuild-v1'))}catch{}const menu=['Ana Sayfa','Yaşam','Kariyer','Şirketlerim','Yatırımlar','Emlak','Araçlar','Eğitim & Ehliyet','Seyahat','Türkiye Haritası','Telefon','Ayarlar'];const dock=['Banka','Borsa','Market','Türkiye Haritası','Seyahat','Telefon','Spor','Kulüpler','İhaleler','Dünya'];const fmt=n=>Math.round(n).toLocaleString('tr-TR')+' ₺';
const sidebarPaths={
  home:'M2 14 16 2l14 12h-4v15h-7V19h-6v10H6V14Z',
  health:'M16 29C12 25 2 18 2 10 2 1 13 0 16 8 19 0 30 1 30 10c0 8-10 15-14 19Z',
  car:'M3 15 7 6h18l4 9v10H3ZM7 15h18M7 20h3m12 0h3M6 25v4m20-4v4',
  brief:'M3 10h26v19H3ZM11 10V4h10v6M3 18h26m-16-2v5h6v-5',
  school:'M2 12l14-7 14 7-14 7ZM7 15v7q9 7 18 0v-7m4-2v10',
  map:'M3 7l8-4 10 4 8-4v22l-8 4-10-4-8 4Zm8-4v22m10-18v22',
  gear:'M16 3l4 4 6-1v6l4 4-4 4v6l-6-1-4 4-4-4-6 1v-6l-4-4 4-4V6l6 1Zm0 8a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z',
  paper:'M6 2h15l6 6v22H6Zm15 0v6h6M10 13h13m-13 5h13m-13 5h10',
};
const keys={
  'Ana Sayfa':'home','Yaşam':'health','Kariyer':'brief','Şirketlerim':'office','Yatırımlar':'chart',
  'Emlak':'home','Araçlar':'car','Eğitim & Ehliyet':'school','Seyahat':'plane','Türkiye Haritası':'map',
  'Telefon':'phone','Ayarlar':'gear','Banka':'bank','Borsa':'chart','Market':'cart','Spor':'ball',
  'Kulüpler':'cup','İhaleler':'gavel','Dünya':'globe','Fabrika':'factory','Holding':'office',
  'Mesajlar':'mail','Bildirimler':'bell',
};
const spriteUrl=new URL('./assets/icons.svg',import.meta.url).href;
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

function artFor(item) {
  return asset(item.name==='Emlak'?'properties':'businesses',item.name);
}
function artworkStyle(item) {
  return {backgroundImage:'linear-gradient(0deg, #050d19ef, transparent 72%), url("'+artFor(item)+'")'};
}
function Goal({title,done}) {
  return e('div',{className:'objective'},
    e('span',{className:done?'goal-mark complete':'goal-mark','aria-hidden':true},done?'✓':''),
    e('span',null,title),e('b',null,done?'1 / 1':'0 / 1'));
}

function App(){const[s,set]=React.useState({...initial,...saved}),[page,setPage]=React.useState('Ana Sayfa'),[tab,Tab]=React.useState('Hisseler'),[period,Period]=React.useState(30),[query,Q]=React.useState(''),[amount,A]=React.useState('1000'),[pending,C]=React.useState(null),[toast,T]=React.useState('');function P(n){Q('');C(null);setPage(n)}React.useEffect(()=>{if(!toast)return;const t=setTimeout(()=>T(''),2800);return()=>clearTimeout(t)},[toast]);React.useEffect(()=>{const f=x=>{if(x.key==='Escape'){if(pending)C(null);else P('Ana Sayfa')}};window.addEventListener('keydown',f);return()=>window.removeEventListener('keydown',f)},[pending]);React.useEffect(()=>{try{localStorage.setItem('life-rebuild-v1',JSON.stringify(s))}catch{}},[s]);function act(cost,fn){if(!Number.isFinite(cost)||cost<0||s.cash<cost){T('Yetersiz bakiye veya geçersiz tutar');return}const run=()=>{set(v=>v.cash<cost?v:fn({...v,cash:v.cash-cost}));T('İşlem tamamlandı');C(null)};if(cost>=2500)C({cost,run});else run()}const btn=(label,fn)=>e('button',{key:label,onClick:fn},keys[label]?ico(keys[label]):null,label);
const vital=(label,k,icon)=>e('div',{className:'vital',key:k},
  ico(icon),e('div',null,e('div',{className:'vital-caption'},label,e('b',null,s[k]+'%')),
  e('progress',{max:100,value:s[k],'aria-label':label})));
let content;if(page==='Yaşam')content=[btn('Yemek · 120 ₺',()=>act(120,v=>({...v,hunger:Math.min(100,v.hunger+30)}))),btn('Dinlen',()=>act(0,v=>({...v,energy:100,day:v.day+1,hunger:Math.max(0,v.hunger-10)})))];else if(page==='Kariyer')content=btn(s.lastShift===s.day?'Bugünkü vardiya tamamlandı':s.energy<30?'Enerjin yetersiz':'Vardiya · +750 ₺',()=>set(v=>v.energy<30||v.lastShift===v.day?v:{...v,cash:v.cash+750,energy:v.energy-30,xp:v.xp+3,lastShift:v.day}));else if(page==='Banka'){const score=Math.max(0,Math.min(1000,s.creditScore??500)),loans=s.loans||[],debt=loans.reduce((a,l)=>a+l.balance,0),limit=Math.max(0,Math.floor((s.cash+s.bank)*.4-debt));content=[e('div',{className:'financeGrid'},e('article',{className:'modulecard'},e('h3',null,'Kredi puanı'),e('h2',null,score),e('progress',{max:1000,value:score}),e('p',null,'Toplam borç: '+fmt(debt))),e('article',{className:'modulecard'},e('h3',null,'Mevduat'),e('h2',null,fmt(s.bank)),e('input',{type:'number',min:1,value:amount,onChange:x=>A(x.target.value),'aria-label':'Tutar'}),btn('Yatır',()=>{const n=Math.floor(Number(amount));if(n>0)act(n,v=>({...v,bank:v.bank+n}));else T('Geçersiz tutar')}),btn('Çek',()=>{const n=Math.floor(Number(amount));if(n>0&&n<=s.bank)set(v=>({...v,bank:v.bank-n,cash:v.cash+n}));else T('Yetersiz mevduat')}))),e('div',{className:'financeGrid'},['Atlas Bank','Marmara Finans','Anadolu Bank','Nova Kredi'].map((n,i)=>e('article',{className:'modulecard',key:n},e('h3',null,n),e('p',null,'Kullanılabilir limit: '+fmt(limit)),[3,6,12].map(m=>btn(m+' ay · %'+(m+i*2),()=>{const q=Math.floor(Number(amount));if(!(q>0&&q<=limit&&score>=350)){T('Kredi koşulları sağlanmadı');return}const total=Math.ceil(q*(1+(m+i*2)/100));C({cost:0,description:fmt(q)+' kredi · toplam geri ödeme '+fmt(total),run:()=>{set(v=>({...v,cash:v.cash+q,loans:[...(v.loans||[]),{id:Date.now(),name:n,balance:total,installment:Math.ceil(total/m),due:v.day+30}],messages:['Kredi kullanıldı: '+n,...v.messages]}));C(null);T('Kredi hesabına geçti')}})}))))),e('h3',null,'Aktif krediler'),...loans.map(l=>e('article',{className:'modulecard',key:l.id},e('h3',null,l.name),e('p',null,fmt(l.balance)+' · Son ödeme: '+l.due+'. gün'),btn('Taksit öde · '+fmt(Math.min(l.balance,l.installment)),()=>act(Math.min(l.balance,l.installment),v=>({...v,creditScore:Math.min(1000,(v.creditScore??500)+6),loans:v.loans.map(x=>x.id===l.id?{...x,balance:x.balance-Math.min(x.balance,x.installment),due:x.due+30}:x).filter(x=>x.balance>0)})))))];}else if(page==='Bildirimler'||page==='Mesajlar')content=s.messages.length?s.messages.map((m,i)=>e('p',{key:i},m)):e('p',null,'Henüz kayıt yok.');else if(page==='Yatırımlar'||page==='Şirketlerim'){content=businesses.filter(item=>item.cost).map((item,i)=>
  e('article',{className:'modulecard',key:item.name},
    e('div',{className:'moduleart artwork',style:artworkStyle(item)}),
    e('h3',null,item.title),e('p',null,s.sites[i]+' '+item.unit.toLocaleLowerCase('tr')),
    btn('Yatırım yap · '+fmt(item.cost),()=>act(item.cost,v=>({...v,sites:v.sites.map((x,j)=>j===i?x+1:x)})))));
}else if(page==='Telefon'){
  const owned=(s.assets||[]).filter(a=>a.page==='Telefon').at(-1);
  if(owned){
    const apps=['Banka','Borsa','Market','Türkiye Haritası','Seyahat','Mesajlar','Bildirimler','Ayarlar'];
    content=e('div',{className:'phonebody',style:{'--phone-tint':phoneModels.find(m=>m.name===owned.name)?.color}},
      e('div',{className:'phonestatus'},'09:41',e('span',null,'5G ▰')),
      e('h3',null,owned.name),
      e('div',{className:'phonegrid'},apps.map(name=>
        e('button',{key:name,onClick:()=>P(name)},e('span',null,ico(keys[name])),name))),
      e('div',{className:'phonehome','aria-hidden':true}));
  } else {
    content=phoneModels.map(model=>e('article',{className:'modulecard phoneoffer',key:model.name},
      e('div',{className:'phonepreview',style:{'--phone-tint':model.color}},e('i')),
      e('h3',null,model.name),e('p',{className:'moduleprice'},fmt(model.price)),
      btn('Satın al',()=>act(model.price,v=>({...v,assets:[...(v.assets||[]),{name:model.name,page:'Telefon',day:v.day}]})))));
  }
}else if(page==='Emlak'||page==='Araçlar'||page==='Market'||page==='Eğitim & Ehliyet'||page==='Seyahat'||page==='Spor'||page==='Kulüpler'||page==='İhaleler'){const catalog={'Emlak':[['Stüdyo daire',95000],['Villa',850000]],'Araçlar':[['Ekonomik otomobil',85000],['SUV',320000]],'Telefon':[['Nova A1',3500],['Empire Pro',18000]],'Market':[['Gıda paketi',350],['Sağlıklı yemek',200]],'Eğitim & Ehliyet':[['Mesleki eğitim',500],['Sürücü kursu',1500]],'Seyahat':[['Antalya',2500],['Paris',12000]],'Spor':[['Yürüyüş',0],['Fitness',150]],'Kulüpler':[['Amatör futbol kulübü',50000],['Basketbol kulübü',80000]],'İhaleler':[['Küçük bakım sözleşmesi',2500],['Tedarik sözleşmesi',10000]]};content=catalog[page].map(([n,c])=>e('article',{className:'modulecard',key:n},e('div',{className:page==='Emlak'?'moduleart artwork':'moduleart',style:page==='Emlak'?artworkStyle(businesses[3]):undefined},page==='Emlak'?null:ico(keys[page])),e('h3',null,n),e('p',{className:'moduleprice'},fmt(c)),btn('Seç',()=>act(c,v=>({...v,assets:[...(v.assets||[]),{name:n,page,day:v.day}],xp:v.xp+1,hunger:page==='Market'?Math.min(100,v.hunger+25):v.hunger,happy:page==='Seyahat'?Math.min(100,v.happy+20):v.happy,health:page==='Spor'?Math.min(100,v.health+5):v.health,messages:[n+' işlemi tamamlandı',...v.messages].slice(0,50)})))));}else if(page==='Türkiye Haritası'){content='Adana Adıyaman Afyonkarahisar Ağrı Amasya Ankara Antalya Artvin Aydın Balıkesir Bilecik Bingöl Bitlis Bolu Burdur Bursa Çanakkale Çankırı Çorum Denizli Diyarbakır Edirne Elazığ Erzincan Erzurum Eskişehir Gaziantep Giresun Gümüşhane Hakkari Hatay Isparta Mersin İstanbul İzmir Kars Kastamonu Kayseri Kırklareli Kırşehir Kocaeli Konya Kütahya Malatya Manisa Kahramanmaraş Mardin Muğla Muş Nevşehir Niğde Ordu Rize Sakarya Samsun Siirt Sinop Sivas Tekirdağ Tokat Trabzon Tunceli Şanlıurfa Uşak Van Yozgat Zonguldak Aksaray Bayburt Karaman Kırıkkale Batman Şırnak Bartın Ardahan Iğdır Yalova Karabük Kilis Osmaniye Düzce'.split(' ').filter(n=>n.toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr'))).map(n=>btn(n,()=>act(n===(s.city||'İstanbul')?0:500,v=>({...v,city:n}))));}else if(page==='Borsa'){const groups={'Hisseler':Array.from({length:100},(_,i)=>['Teknoloji','Sanayi','Enerji','Lojistik','Gıda','İnşaat','Sağlık','Ulaşım','Perakende','Medya'][i%10]+' '+(1+Math.floor(i/10))),'Döviz & Altın':['Altın','Gümüş','Dolar','Euro'],'Fonlar':['Para piyasası','Karma fon','Tahvil fonu'],'Kripto':Array.from({length:180},(_,i)=>'LE Coin '+(i+1)),'Portföyüm':Object.keys(s.portfolio||{})};const price=(name,day=s.day)=>{
  const seed=[...name].reduce((sum,char)=>sum*31+char.codePointAt(0),0)>>>0;
  return Math.round((130+seed%800)*(1+Math.sin(day*.19+seed%55)*.14+Math.cos(day*.07+seed%23)*.10));
};
content=[e('div',{className:'finTabs'},Object.keys(groups).map(n=>e('button',{className:tab===n?'selected':'',onClick:()=>Tab(n)},n))),e('div',{className:'finTabs'},[1,7,30,90].map(n=>e('button',{className:period===n?'selected':'',onClick:()=>Period(n)},n+'G')),e('input',{type:'number',min:1,value:amount,onChange:x=>A(x.target.value),'aria-label':'Adet'})),e('div',{className:'financeGrid'},(groups[tab]||groups.Hisseler).filter(n=>n.toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr'))).map(n=>{const p=price(n),q=Math.floor(Number(amount)),samples=Array.from({length:25},(_,i)=>price(n,s.day-period*(1-i/24)));
const low=Math.min(...samples), spread=Math.max(1,Math.max(...samples)-low);
const points=samples.map((value,i)=>[i*5,42-(value-low)/spread*36].join(',')).join(' ');
const change=(p/samples[0]-1)*100;
const changeLabel=new Intl.NumberFormat('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2,signDisplay:'exceptZero'}).format(change)+'%';
return e('article',{className:'modulecard financeCard',key:n},
  e('h3',null,n),
  e('svg',{viewBox:'0 0 120 48',className:'spark',preserveAspectRatio:'none','aria-hidden':true},
    e('polyline',{points,fill:'none',stroke:change>=0?'#70e6bb':'#ff817b',strokeWidth:2,vectorEffect:'non-scaling-stroke'})),
  e('div',{className:'quote'},e('b',null,fmt(p)),e('small',{className:change>=0?'gain':'loss'},changeLabel)),
e('p',null,'Portföy: '+(s.portfolio?.[n]||0)),btn('Al',()=>q>0&&act(p*q,v=>({...v,portfolio:{...v.portfolio,[n]:(v.portfolio?.[n]||0)+q}}))),btn('Sat',()=>{if(q>0&&q<=(s.portfolio?.[n]||0))set(v=>({...v,cash:v.cash+p*q,portfolio:{...v.portfolio,[n]:v.portfolio[n]-q}}));else T('Yetersiz adet')}))}))];}else if(page==='Dünya')content=e('div',null,e('p',null,'Kişisel varlıklar: '+(s.assets||[]).length),e('p',null,'Toplam deneyim: '+s.xp),e('p',null,'Çevrimiçi sıralama henüz bağlı değil.'));else if(page==='Ayarlar')content=btn('Animasyonları aç / kapat',()=>set(v=>({...v,reduceMotion:!v.reduceMotion})));else content=null;
  const isHome=page==='Ana Sayfa';
  const level=1+Math.floor(s.xp/20);
  const hasSport=(s.assets||[]).some(item=>item.page==='Spor'&&item.day===s.day);
  const properties=(s.assets||[]).filter(item=>item.page==='Emlak').length;
  const openButton=(name,icon)=>e('button',{className:'hud-action','aria-label':name,onClick:()=>P(name)},
    ico(icon),name==='Bildirimler'&&s.messages.length>0&&
      e('span',{className:'notification-count','aria-hidden':true},s.messages.length>99?'99+':s.messages.length));
  const side=e('aside',{className:'sidebar glass'},
    e('div',{className:'brand'},ico('crown'),e('div',null,e('div',{className:'logo'},'LIFE: EMPIRE'),e('div',{className:'sub'},'EE TECHNOLOGY'))),
    e('div',{className:'profile glass'},
      e('img',{src:asset('characters','default'),alt:'',width:94,height:94}),
      e('div',null,e('strong',null,s.name||'Oyuncu'),e('p',null,'Seviye '+level),
        e('small',null,(s.xp%20)+' / 20 XP'),e('progress',{max:20,value:s.xp%20,'aria-label':'Seviye deneyimi'}))),
    e('div',{className:'menu','aria-label':'Oyun menüsü'},menu.map(name=>
      e('button',{key:name,className:page===name?'selected':'','aria-current':page===name?'page':undefined,onClick:()=>P(name)},ico(keys[name]),name))));
  const hud=e('header',{className:'hud'},
    e('div',{className:'vitals'},vital('Sağlık','health','heart'),vital('Tokluk','hunger','food'),
      vital('Mutluluk','happy','sun'),vital('Enerji','energy','bolt')),
    e('div',{className:'wallet'},e('b',{className:'chip cash'},e('span',{'aria-hidden':true},'₺'),Math.round(s.cash).toLocaleString('tr-TR')),
      e('b',{className:'chip'},ico('gem'),s.diamonds),e('span',{className:'chip vip'},ico('crown'),'VIP 0'),
      openButton('Bildirimler','bell'),openButton('Mesajlar','mail')));
  const home=e(React.Fragment,null,
    e('h1',{className:'scene-title'},s.city||'İstanbul',e('small',null,'Gün '+s.day)),
    e('div',{className:'dashboard-side'},
      e('section',{className:'dashboard-panel glass'},e('h2',null,ico('target'),'Günün Hedefleri'),
        e(Goal,{title:'Vardiyanı tamamla',done:s.lastShift===s.day}),
        e(Goal,{title:'Spor yap',done:hasSport}),
        e(Goal,{title:'İlk yatırımını yap',done:s.sites.some(Boolean)})),
      e('section',{className:'dashboard-panel glass'},e('h2',null,ico('turkey'),'Türkiye İmparatorluğum'),
        businesses.slice(0,3).map((item,i)=>
          e('button',{className:'objective',key:item.name,onClick:()=>P('Yatırımlar')},
            ico(item.name==='Market'?'store':keys[item.name]),e('span',null,item.name==='Holding'?'Holding Ofisi':item.title),e('b',null,s.sites[i]+' / 81'),e('span',{'aria-hidden':true},'›'))))),
    e('div',{className:'dashboard-bottom'},
      e('button',{className:'market-link glass',onClick:()=>P('Borsa')},ico('chart'),
        e('span',null,e('strong',null,'Borsa'),e('small',null,'Portföy ve piyasa hareketleri')),e('span',{'aria-hidden':true},'›')),
      e('div',{className:'invest glass'},businesses.map((item,i)=>
        e('button',{className:'artwork',key:item.name,style:artworkStyle(item),onClick:()=>P(i===3?'Emlak':'Yatırımlar')},
          e('strong',null,item.title),e('small',null,e('b',null,i===3?properties:s.sites[i]),' '+item.unit))))));
  const module=isHome?null:e('section',{className:'overlay glass','aria-labelledby':'module-title'},
    e('div',{className:'moduleheading'},ico(keys[page]||'paper'),e('h1',{id:'module-title'},page),
      e('button',{className:'close','aria-label':'Kapat',onClick:()=>P('Ana Sayfa')},'×')),
    (page==='Türkiye Haritası'||page==='Borsa')&&e('input',{className:'citysearch',value:query,
      onChange:x=>Q(x.target.value),placeholder:page==='Borsa'?'Varlık ara…':'İl ara…',
      'aria-label':page==='Borsa'?'Varlık ara':'İl ara'}),
    e('div',{className:'modulecontent','data-page':page},content),
    pending&&e('div',{className:'confirmbox',role:'dialog','aria-modal':'true','aria-label':'İşlemi onayla'},
      e('div',{className:'glass'},e('h2',null,'İşlemi onayla'),e('p',null,pending.description||fmt(pending.cost)+' harcanacak.'),
        btn('Onayla',pending.run),btn('Vazgeç',()=>C(null)))));
  return e('div',{className:'game'+(s.reduceMotion?' reduce-motion':'')},
    e('div',{className:'backdrop','aria-hidden':true}),side,hud,
    e('main',{className:'scene'+(isHome?'':' module-open')},isHome?home:module),
    toast&&e('div',{className:'toast glass',role:'status'},toast),
    e('nav',{className:'dock glass','aria-label':'Kısayollar'},dock.map(name=>
      e('button',{key:name,className:page===name?'selected':'',onClick:()=>P(name)},ico(name==='Türkiye Haritası'?'pin':keys[name]),name==='Türkiye Haritası'?'Harita':name))));
}
createRoot(document.getElementById('root')).render(e(App));
