import React from 'https://esm.sh/react@18.3.1';import{createRoot}from'https://esm.sh/react-dom@18.3.1/client';import {asset,phoneModels} from './assets/manifest.js';const e=React.createElement;
const initial={cash:5000,diamonds:10,day:1,health:100,hunger:80,happy:65,energy:100,xp:0,sites:[0,0,0],messages:[],bank:0};let saved;try{saved=JSON.parse(localStorage.getItem('life-rebuild-v1'))}catch{}const menu=['Ana Sayfa','Yaşam','Kariyer','Şirketlerim','Yatırımlar','Emlak','Araçlar','Eğitim & Ehliyet','Seyahat','Türkiye Haritası','Telefon','Ayarlar'];const dock=['Banka','Borsa','Market','Türkiye Haritası','Seyahat','Telefon','Spor','Kulüpler','İhaleler','Dünya'];const fmt=n=>Math.round(n).toLocaleString('tr-TR')+' ₺';
const shapes={bank:'M3 9L16 2 29 9Z M5 11H27V14H5Z M7 15H11V25H7Z M14 15H18V25H14Z M21 15H25V25H21Z M3 26H29V30H3Z',chart:'M6 9V14 M6 23V28 M3 14H9V23H3Z M16 4V9 M16 19V25 M13 9H19V19H13Z M26 2V6 M26 16V22 M23 6H29V16H23Z',cart:'M2 5H7L11 23H26L30 10H8 M12 27H16 M23 27H27',map:'M3 7L11 3 21 7 29 3V25L21 29 11 25 3 29Z M11 3V25 M21 7V29',plane:'M29 3L20 29 14 19 3 13Z M14 19L29 3',phone:'M8 2H24Q27 2 27 5V27Q27 30 24 30H8Q5 30 5 27V5Q5 2 8 2Z M9 6H23V24H9Z M13 27H19',cup:'M9 3H23V13Q23 21 16 21Q9 21 9 13Z M9 6H3V10Q3 16 10 16 M23 6H29V10Q29 16 22 16 M16 21V27 M8 29H24',ball:'M16 2A14 14 0 1 0 16 30A14 14 0 1 0 16 2Z M16 10L22 14 20 21H12L10 14Z M16 2V10 M29 12L22 14 M25 27L20 21 M7 27L12 21 M3 12L10 14',paper:'M6 2H21L27 8V30H6Z M21 2V8H27 M10 13H23 M10 18H23 M10 23H20',globe:'M16 2A14 14 0 1 0 16 30A14 14 0 1 0 16 2Z M2 16H30 M16 2C5 10 5 22 16 30C27 22 27 10 16 2Z',home:'M2 14L16 2 30 14H26V30H6V14Z M13 30V20H19V30',heart:'M16 29C12 25 2 18 2 10C2 1 13 0 16 8C19 0 30 1 30 10C30 18 20 25 16 29Z',food:'M4 4V13Q4 18 9 18V29 M9 4V13 M14 4V13Q14 18 9 18 M25 3Q18 9 20 18H25V29',sun:'M16 8A8 8 0 1 0 16 24A8 8 0 1 0 16 8Z M16 1V5 M16 27V31 M1 16H5 M27 16H31 M5 5L8 8 M24 24L27 27 M5 27L8 24 M24 8L27 5',bolt:'M18 1L4 18H14L12 31 28 12H18Z',gem:'M8 3H24L31 12 16 30 1 12Z M1 12H31 M8 3L12 12 16 30 20 12 24 3',bell:'M5 24H27L24 20V12Q24 4 16 4Q8 4 8 12V20Z M12 27Q16 32 20 27',mail:'M2 6H30V26H2Z M2 6L16 18 30 6',person:'M16 2A7 7 0 1 0 16 16A7 7 0 1 0 16 2Z M3 30Q3 18 16 18Q29 18 29 30Z',factory:'M3 30V13L12 18V11L21 16V3H27V30Z M7 23H10 M15 23H18 M23 23H26',office:'M6 30V3H26V30Z M10 8H14 M18 8H22 M10 15H14 M18 15H22 M10 22H14 M18 22H22',car:'M3 15L7 6H25L29 15V25H3Z M7 8H25 M4 16H10 M22 16H28 M6 25V30 M26 25V30',gear:'M16 3L20 7 26 6 26 12 30 16 26 20 26 26 20 25 16 29 12 25 6 26 6 20 2 16 6 12 6 6 12 7Z M16 11A5 5 0 1 0 16 21A5 5 0 1 0 16 11Z',crown:'M2 7L9 15 16 3 23 15 30 7 26 27H6Z',brief:'M3 10H29V29H3Z M11 10V4H21V10 M3 18H29'};shapes.school='M2 12L16 5 30 12 16 19Z M7 15V22Q16 29 25 22V15 M29 13V22';
shapes.gavel='M10 4L21 15 16 20 5 9Z M18 12L29 23 26 26 15 15 M2 27H17V30H2Z';
const keys={'Ana Sayfa':'home','Yaşam':'heart','Kariyer':'brief','Şirketlerim':'office','Yatırımlar':'chart','Emlak':'home','Araçlar':'car','Eğitim & Ehliyet':'school','Seyahat':'plane','Türkiye Haritası':'map','Telefon':'phone','Ayarlar':'gear','Banka':'bank','Borsa':'chart','Market':'cart','Spor':'cup','Kulüpler':'ball','İhaleler':'gavel','Dünya':'globe','Fabrika':'factory','Holding':'office','Mesajlar':'mail','Bildirimler':'bell'};const tones={heart:['#c8ffe0','#39df9a','#127957'],food:['#fff2d3','#eba54e','#9e461d'],
  gem:['#d4ffff','#4ed5ff','#0871ba'],sun:['#fffac2','#ffd65d','#c88b20'],
  plane:['#ffffff','#c5ddf2','#6083a3'],phone:['#ffffff','#aac4dc','#527590'],
  bell:['#ffffff','#c3daec','#6487a3'],mail:['#ffffff','#c3daec','#6487a3']};
function Icon({k}) {
  const id=React.useId();
  const colors=tones[k]||['#fff5ca','#e6b754','#98632b'];
  const d=shapes[k]||shapes.home;
  const solid=['heart','bolt','crown','gem','plane'].includes(k);
  return e('svg',{viewBox:'0 0 32 32',className:'premiumicon','aria-hidden':true},
    e('defs',null,e('linearGradient',{id,x1:0,y1:0,x2:.8,y2:1},
      ...colors.map((color,i)=>e('stop',{key:color,offset:[0,.48,1][i],stopColor:color})))),
    e('path',{d,fill:solid?colors[2]:'none',stroke:'#020915',strokeWidth:3.6,strokeLinejoin:'round',transform:'translate(0 1)'}),
    e('path',{d,fill:solid?'url(#'+id+')':'none',stroke:solid?colors[0]:'url(#'+id+')',
      strokeWidth:solid?1.25:2.2,strokeLinecap:'round',strokeLinejoin:'round'}));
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
  const openButton=(name,icon)=>e('button',{className:'hud-action','aria-label':name,onClick:()=>P(name)},ico(icon));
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
    e('div',{className:'wallet'},e('b',{className:'chip'},fmt(s.cash)),
      e('b',{className:'chip'},ico('gem'),s.diamonds),e('span',{className:'chip vip'},ico('crown'),'VIP 0'),
      openButton('Bildirimler','bell'),openButton('Mesajlar','mail')));
  const home=e(React.Fragment,null,
    e('h1',{className:'scene-title'},s.city||'İstanbul',e('small',null,'Gün '+s.day)),
    e('div',{className:'dashboard-side'},
      e('section',{className:'dashboard-panel glass'},e('h2',null,ico('cup'),'Günün Hedefleri'),
        e(Goal,{title:'Vardiyanı tamamla',done:s.lastShift===s.day}),
        e(Goal,{title:'Spor yap',done:hasSport}),
        e(Goal,{title:'İlk yatırımını yap',done:s.sites.some(Boolean)})),
      e('section',{className:'dashboard-panel glass'},e('h2',null,ico('map'),'Türkiye İmparatorluğum'),
        businesses.slice(0,3).map((item,i)=>
          e('button',{className:'objective',key:item.name,onClick:()=>P('Yatırımlar')},
            ico(keys[item.name]),e('span',null,item.title),e('b',null,s.sites[i]+' / 81'),e('span',{'aria-hidden':true},'›'))))),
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
      e('button',{key:name,className:page===name?'selected':'',onClick:()=>P(name)},ico(keys[name]),name==='Türkiye Haritası'?'Harita':name))));
}
createRoot(document.getElementById('root')).render(e(App));
