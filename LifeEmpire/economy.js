import {hungerDay,mineDay,extraCourses} from './growth.js';
import {balanceSheet,dailyFinance,loanPayment,vipTier,boostFactor} from './finance.js';
import {projectIncome,worldDay,tally} from './world.js';
export const dayMs=90_000;
export const cap=(n,max=100)=>Math.min(max,Math.max(0,n));
export const crest=['Çırak','Uzman','Yönetici','Bölge Müdürü','Holding Başkanı'];
export const careers=[
  ['Atölye Operatörü',0,750,24],['Kalite Teknisyeni',24,1250,26],
  ['Vardiya Sorumlusu',75,2300,28],['Operasyon Müdürü',180,4200,30],
  ['Genel Müdür',420,7500,32],
];
export const vehicles=[
  ['Kuzey S1 Sedan',68000,0],['Atlas X4 SUV',125000,1],['Sarı Rota Taksi',82000,2],
  ['Voltara E2',164000,3],['Rüzgâr GT',255000,4],['Mavi Kurye Scooter',16000,5],
];
export const properties=[
  ['Haliç Loft',95000,8,430],['Kıyı Bahçe Villa',485000,9,1850],
  ['Galata Teras Penthouse',320000,10,1300],['Levent Metro Plaza',235000,11,980],
];
export const facilities=[
  ['Boğaz Metrobüs Hattı',62000,12,5,670,''],
  ['Marmara Uçak Hangarı',245000,13,10,3100,'pilot'],
  ['Ambarlı Kargo Limanı',185000,14,9,2280,'captain'],
  ['Halkalı Tren Garı',128000,15,7,1400,''],
];
export const courses=[
  {id:'driver',name:'B Sınıfı Sürücü Belgesi',cost:2200,days:2,photo:'29',
    question:'Yol tutuşu azaldığında sürüşünü nasıl ayarlarsın?',choices:['Hızı düşürüp takip mesafesini artırırım','Daha yakından takip ederim','Ani hızlanırım'],answer:0},
  {id:'pilot',name:'Pilotluk Lisansı',cost:26500,days:7,photo:'extra-16',
    question:'Uçuş hazırlığında ağırlık ve denge neden kontrol edilir?',choices:['Yakıt rengini belirlemek için','Uçağın güvenli çalışma sınırlarında kalması için','Bilet fiyatını belirlemek için'],answer:1},
  {id:'captain',name:'Gemi Kaptanlığı Belgesi',cost:17500,days:6,photo:'extra-17',
    question:'Seyir planında hangisi değerlendirilir?',choices:['Yalnızca geminin rengi','Yalnızca yolcu sayısı','Hava, rota ve seyir tehlikeleri'],answer:2},
  ...extraCourses,
  {id:'business',name:'İşletme Yönetimi Sertifikası',cost:3200,days:3,photo:'26',
    question:'Gelir ve gider arasındaki fark hangi sonucu verir?',choices:['Net sonucu','Mesafeyi','Oyuncu seviyesini'],answer:0},
];
export const destinations=[
 ['Tekirdağ','Türkiye',140,550,'extra-24'],['Sakarya','Türkiye',155,650,'extra-25'],['Bursa','Türkiye',155,750,'extra-26'],
 ['İzmir','Türkiye',480,1500,'extra-27'],['Ankara','Türkiye',450,1400,'extra-28'],['Trabzon','Türkiye',1070,2450,'extra-18'],
 ['Kapadokya','Türkiye',735,2250,'extra-19'],['Antalya','Türkiye',705,2050,'extra-20'],
 ['Edirne','Türkiye',240,840,'extra-29'],['Eskişehir','Türkiye',310,1050,'extra-30'],['Gaziantep','Türkiye',1130,2650,'extra-31'],
 ['Paris','Fransa',2250,8200,'extra-21'],['Londra','Birleşik Krallık',2500,8950,'extra-22'],
 ['Tokyo','Japonya',8950,21800,'extra-23'],['Roma','İtalya',1375,6500,'extra-32'],
 ['Berlin','Almanya',1740,7100,'extra-33'],['Amsterdam','Hollanda',2220,7800,'extra-34'],
 ['Dubai','BAE',2990,10200,'extra-35'],['New York','ABD',8065,18200,'extra-36'],
];
const football=[
 ['İstanbul Aslanları',96],['Kadıköy Kanaryaları',94],['Boğaz Kartalları',91],['Trabzon Fırtınası',87],
 ['Başakşehir Turuncuları',81],['Samsun Kıyıspor',80],['Göztepe Körfez',78],['Rize Çayelispor',75],
 ['Antalya Akdeniz FK',74],['Konya Ova Kartalı',76],['Kayseri Erciyes FK',72],['Alanya Kale FK',73],
 ['Gaziantep Kaleaslan',77],['Kasımpaşa Liman FK',73],['Sivas Yiğitler',71],['Eyüp Haliç FK',70],
 ['Kocaeli Körfez Birliği',72],['Gençler Ankara FK',69],
];
const basketball=[
 ['Los Angeles Altınları',95],['Boston Yoncaları',96],['Chicago Boynuzları',86],['Miami Alevleri',88],
 ['New York Metroları',87],['Denver Zirveleri',94],['Dallas Binicileri',90],['San Francisco Köprüleri',91],
 ['Milwaukee Ormanları',89],['Phoenix Çöl Güneşi',88],['Toronto Kuzeyleri',81],['Seattle Yağmur Takımı',78],
 ['Philadelphia Çanları',87],['Cleveland Şövalyeleri',90],['Houston Yörüngesi',83],['Brooklyn Ağları',79],
];
export const leagues={football,basketball};
export const leagueLabel={football:'Türkiye Süper Ligi · Kurgu',basketball:'Kuzey Amerika Basketbol Ligi · Kurgu'};
export function teamValue(sport,strength){return strength**2*(sport==='football'?44:38)}
export function clubRounds(sport){
  return leagues[sport].length-1;
}
export function seasonTable(sport,round,season=1,club){
  const teams=leagues[sport];
  const order=teams.map((_,i)=>i);
  const rows=teams.map(([name],i)=>({i,name,played:0,win:0,draw:0,loss:0,points:0}));
  for(let n=0;n<Math.min(round,clubRounds(sport));n++){
    for(let i=0;i<order.length/2;i++){
      const a=order[i], b=order[order.length-i-1];
      const strength=j=>teams[j][1]+(club?.team===j?(club.upgrades||0)*2+Math.floor((club.players||[]).reduce((sum,p)=>sum+Math.max(1,p.power-68),0)/4):0);
      const difference=strength(a)-strength(b)+Math.sin((a+3)*17+(b+1)*41+n*13+season*83)*23;
      rows[a].played++;rows[b].played++;
      if(sport==='football'&&Math.abs(difference)<4){
        rows[a].draw++; rows[b].draw++; rows[a].points++; rows[b].points++;
      }else{
        const winner=difference>0?a:b, loser=winner===a?b:a;
        rows[winner].win++;rows[loser].loss++;rows[winner].points+=sport==='football'?3:2;
      }
    }
    order.splice(1,0,order.pop());
  }
  return rows.sort((a,b)=>b.points-a.points||b.win-a.win||a.i-b.i);
}
export function vipLevel(s){return vipTier(s.vipPoints);}
export function workShift(s,day=s.day){
  const job=careers[s.job??0]||careers[0];
  if(s.lastShift===day||s.energy<job[3])return s;
  return tally({...s,cash:s.cash+job[2],energy:s.energy-job[3],xp:s.xp+3*boostFactor(s),lastShift:day,shifts:(s.shifts||0)+1},'earned',job[2]);
}
export const creditLimit=s=>balanceSheet(s).available;
export function payLoan(s,id,full=false){
  const loan=(s.loans||[]).find(item=>item.id===id);
  if(!loan)return s;
  const payment=full?loan.balance:Math.min(loan.installment,loan.balance);
  if(s.cash<payment)return s;
  return loanPayment({...s,cash:s.cash-payment,creditScore:cap((s.creditScore??500)+9,1000)},loan,payment);
}
export function nextDay(s){
  const day=s.day+1;
  let v={...s,day,energy:cap(s.energy+27),hunger:cap(s.hunger-9),happy:cap(s.happy-2)};
  for(const loan of s.loans||[]){
    if(day<loan.due)continue;
    if(s.autoPay&&v.cash>=Math.min(loan.installment,loan.balance))v=payLoan(v,loan.id);
    else if(day>=loan.due+5&&(!loan.lateAt||day-loan.lateAt>=30)){
      v={...v,creditScore:cap((v.creditScore??500)-18,1000),
        loans:v.loans.map(l=>l.id===loan.id?{...l,balance:l.balance+Math.ceil(l.balance*.015),lateAt:day}:l)};
    }
  }
  const projects=(v.projects||[]).map(p=>p.ready<=day?mineDay(p):{project:p,income:0});
  const production=projects.reduce((sum,{project,income})=>sum+projectIncome({...project,income})-(project.ready<=day&&!project.paused?(project.materials||0):0),0);
  const income=production
    +(v.assets||[]).filter(a=>a.page==='Emlak'&&a.rent&&a.rented!==false&&day%30===0).reduce((sum,a)=>sum+a.rent*30,0)
    +v.sites.reduce((sum,count,i)=>sum+count*[390,1850,1300][i],0);
  v={...v,projects:projects.map(item=>item.project)};
  v={...v,cash:Math.max(0,v.cash+income),liabilities:(v.liabilities||0)+Math.max(0,-(v.cash+income)),lastIncome:income,
    diamonds:v.diamonds+(day%7===0?2+Math.floor(vipLevel(v)/2):0)};
  v=tally(v,'earned',income);
  if(v.autoShift!==false){
    v=workShift(v,day);
  }
  if(day%4===0){
    for(const sport of Object.keys(leagues)){
      const club=v.clubs?.[sport];
      if(!club)continue;
      const round=club.round+1;
      if(round<clubRounds(sport)){
        v={...v,clubs:{...v.clubs,[sport]:{...club,round}}};
      }else{
        const standings=seasonTable(sport,round,club.season,club);
        const place=standings.findIndex(row=>row.i===club.team)+1;
        const award=place===1?60000:place<=3?25000:11000;
        v={...v,cash:v.cash+award,clubs:{...v.clubs,[sport]:{...club,round:0,season:club.season+1,last:{place,award}}},
          messages:[leagueLabel[sport]+' tamamlandı. Sıra: '+place,...v.messages].slice(0,50)};
      }
    }
  }
  if(v.passportAt&&v.day>=v.passportAt&&!v.passport){
    v={...v,passport:true,messages:['Pasaportun hazır.',...v.messages].slice(0,50)};
  }
  const nextJob=(v.job||0)+1;
  if(!v.offer&&careers[nextJob]&&v.xp>=careers[nextJob][1]){
    v={...v,offer:{job:nextJob},messages:['Yeni iş teklifi: '+careers[nextJob][0],...v.messages].slice(0,50)};
  }
  return hungerDay(dailyFinance(worldDay(v)));
}
const stockNames=['Marmara Teknoloji','Kuzey Metal','Güneş Elektrik','Haliç Lojistik','Bereket Gıda','Atlas Yapı','Pera Sağlık','Rota Ulaşım','Kıyı Perakende','Mercek Medya'];
const sectors=['Holding','Grup','Yatırım','Global','Ticaret','Endüstri','Çözümler','Varlık','Sistemleri','Girişim'];
const cryptoNames=['Fener','Yörünge','Tayf','Safir','Kutupyıldızı','Mercan','Rüzgâr','Kanyon','Kıvılcım','Okyanus','Ahenk','Kutup','Prizma','Kozmos','Kuzey','Zümrüt','Gölge','Pusula'];
const cryptoSuffix=['Zincir','Ağ','Defter','Köprü','Kasası','Protokol','Jeton','Akış','Katman','Geçit'];
export function assetName(key){
  const match=key.match(/^(.+) (\d+)$/);
  if(!match)return ({
    'Altın':'Marmara Altın','Gümüş':'Boğaz Gümüş','Dolar':'Atlas USD','Euro':'Avrasya EUR',
    'Para piyasası':'Liman Likit Fon','Karma fon':'Kuzey Dengeli Fon','Tahvil fonu':'Pera Tahvil Fonu',
  })[key]||key;
  const n=Number(match[2])-1;
  if(match[1]==='LE Coin')return cryptoNames[n%18]+' '+cryptoSuffix[Math.floor(n/18)];
  const root=['Teknoloji','Sanayi','Enerji','Lojistik','Gıda','İnşaat','Sağlık','Ulaşım','Perakende','Medya'].indexOf(match[1]);
  return root<0?key:stockNames[root]+' '+sectors[n];
}
