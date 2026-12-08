import {adBonus,advertisedIncome,businessDays} from './business-launch.js?v=launch1';
import {worldDailyIncome} from './world-investments.js?v=expanse1';
import {projectBaseGross,starterBusinessBonus} from './investments.js?v=expanse1';
import {prestigeFactor} from './prestige.js?v=region1';
import {holidayAt,holidayFactor,officialClosure,announceHoliday} from './economy-calendar.js?v=launch1';
import {projectEvent,reportBusinessEvents,settleMeals} from './market-pulse.js?v=wave1';
import {settleBankBranches} from './enterprise-banking.js?v=bankworks';
import {createLaborDemands,laborFactor,laborPay} from './factory-labor.js?v=bankworks';
import {settleCardTax} from './operations.js?v=launch1';
import {productionFactor,rentFactor} from './credentials.js?v=launch1';
import {updateBusinessOffers} from './operations.js?v=launch1';
import {playerProgress,coaches,matchIncome} from './clubs.js?v=clubs2';
import {vipWageRate} from './vip.js?v=vip1';
import {starterWageMultiplier} from './pace.js?v=pace1';
import {projectOperatingFactor,periodicTax} from './industry.js?v=district1';
import {education,lifeEvents} from './future.js?v=wave1';
import {dayDuration,jobCatalog,economy,priceAt,wageAt,jobGate,isHolding,} from './cycle.js?v=launch1';
import {runDirectors,settleTenders} from './operations.js?v=launch1';
import {investmentCatalog,investmentQuote,investmentRestriction,constructInvestment} from './investments.js?v=expanse1';
import {mineDay,extraCourses} from './growth.js?v=island1';
import {balanceSheet,dailyFinance,loanPayment,vipTier,boostFactor,collectDefault} from './finance.js?v=wave1';
import {projectIncome,worldDay,tally} from './world.js?v=launch1';
export const dayMs=dayDuration;
export const cap=(n,max=100)=>Math.min(max,Math.max(0,n));
export const crest=['Çırak','Uzman','Yönetici','Bölge Müdürü','Holding Başkanı'];
export const careers=jobCatalog;
export const passportDuration=180;
export const passportValid=s=>Boolean(s.passport&&s.day<(s.passportExpiry??Infinity));
export function workTrip(s,previousTrips){
  const recent=previousTrips.filter(trip=>trip.day>=s.day-13&&trip.day>(s.travelDismissalDay||0));
  if(!s.shifts||(s.unemployedUntil||0)>s.day||recent.length<3)return s;
  return {...s,unemployedUntil:s.day+14,travelDismissalDay:s.day,job:0,offer:null,
    incidents:[{id:'travel-fired-'+s.day,title:'İş sözleşmen sona erdi',message:'14 oyun günü içinde dört seyahat yaptın. 14 gün sonra yeni bir işe başlayabilirsin.',art:5},...(s.incidents||[])].slice(0,32)};
}
export const studyPhotos=['driver','pilot','captain','truck','safety','lease','motor','hygiene','srcBus','srcTruck','psycho','aid','accounting','maritime','aviation','business','electrical','hospitality','software','logistics'];

export const vehicles=[
  ['Kuzey Marin 32',1860000,'gallery-0',0,'boat'],['Rota S4',4200000,'gallery-1',0,'air'],
  ['Lodos 36 Yelkenli',1290000,'gallery-2',0,'boat'],['Atlas P6',7800000,'gallery-3',0,'air'],
  ['Kuzey S1 Sedan',68000,'fiction-car-0'],['Atlas X4 SUV',125000,'fiction-car-1'],['Sarı Rota Taksi',82000,'fiction-car-2'],
  ['Voltara E2',164000,'fiction-car-3'],['Rüzgâr GT',255000,'fiction-car-4'],['Mavi Kurye Scooter',16000,'fiction-car-5'],
  ['Poyraz E7',345000,'fiction-car-6'],['Kuzgun GT-R',620000,'fiction-car-7'],
  ['Bora Tourer',290000,'fiction-car-8'],['Doruk Atlas 4×4',510000,'fiction-car-9'],
  ['Vela E2',185000,'fiction-car-10'],['Orion Touring',385000,'fiction-car-11'],['Niva Executive',510000,'fiction-car-12'],['Teras Pickup',420000,'fiction-car-13'],
  ...[
    'Doruk Riva Sedan','Lodos Atlas SUV','Vela Panelvan','Pera Hafif Kamyon','Kuzey Pickup','Sahil Kent Otobüsü','Anka Tur Otobüsü','Ova Sprint','Poyraz Kargo SUV','Mercan Arazi',
    'Safir Sedan','Mercek Aile Vanı','Güneş Dağıtım Vanı','Yıldız Şehir Kamyonu','Ufuk 4×4','Aras Kent Otobüsü','Kanyon Yolcu Otobüsü','Bora GT','Duru Arazi','Ekin Yolcu Vanı',
    'Körfez 24','Ada 26','Rüzgâr Jet','Alesta 28','Kuzgun Marina','Yelken S','Martı 30','Ahenk 24','Kıyı Çalışma Teknesi','Rota Liman',
    'Poyraz P2','Yıldız P4','Anka T6','Ufuk Twin','Kuzey Executive',
    'Kuzgun Moto','Rota Mini Moto','Ada Volt','Aras Elektrik','Güneş Kargo',
  ].map((name,i)=>[name, i>=30&&i<35?3400000+(i-30)*820000:i>=20&&i<30?420000+(i-20)*155000:[5,6,15,16].includes(i)?1950000+i*85000:72000+i*8900,
    'fleet-car-'+i,0,i>=30&&i<35?'air':i>=20&&i<30?'boat':[5,6,15,16].includes(i)?'bus':undefined]),
  ['Ova City',118000,'fiction-car-14'],['Gece Elektrik Coupe',278000,'fiction-car-15'],
  ...['Ada Mini P1','Poyraz Mini P2','Rüzgâr Mini Twin','Lodos Amfibi','Mercan Açık Tekne','Ekin Elektrikli Tekne','Kıyı Mini Balıkçı','Günbatımı Mini Yelkenli']
   .map((name,i)=>[name,(i<4?850000:175000)+i*90000,'mini-fleet-'+i,0,i<4?'air':'boat']),
];
export const properties=[
  ['Kuzguncuk Avlulu Ev',310000,'home-original-6',1150],['Acıbadem Çatı Dairesi',415000,'home-original-8',1520],
  ['Büyükada Bahçeli Köşk',1230000,'home-original-4',4700],['Kilyos Sahil Villası',1840000,'home-original-12',6200],
  ['Çamlıca Teras Ev',570000,'home-original-11',2450],['Şişli Modern Daire',250000,'home-original-14',1150],
 ['Moda Balkonlu Daire',128000,'house-0',510],['Ayvalık Taş Ev',276000,'house-1',1090],
 ['Sapanca Bahçeli Villa',670000,'house-2',2650],['Sarıyer Sıra Ev',910000,'house-3',3320],
 ['Bebek Boğaz Penthouse',1450000,'house-4',5100],
  ['Haliç Loft',95000,'home-original-2',430],['Kıyı Bahçe Villa',485000,'home-original-10',1850],
  ['Galata Teras Penthouse',320000,'home-original-13',1300],['Levent Metro Plaza',235000,'home-original-9',980],
  ['Kadıköy Stüdyo Daire',81000,'home-original-1',390],['Üsküdar Aile Dairesi',175000,'home-original-3',720],
  ['Maslak Ortak Ofis Katı',385000,11,1440],['Beykoz Bahçeli Ev',580000,'home-original-15',2200],
  ['Tuzla Depo Ofisi',260000,'club-4',1000],['Karaköy Cadde Dükkânı',305000,'home-original-0',1230],
  ['Çengelköy Sahil Dubleksi',740000,'home-original-5',2850],['Acıbadem Rezidans',435000,'home-original-7',1760],
];
export const facilities=[
  ['Boğaz Metrobüs Hattı',46000000,12,95,215000,'srcBus'],
  ['Marmara Uçak Hangarı',245000,13,10,3100,'pilot'],
  ['Ambarlı Kargo Limanı',185000,14,9,2280,'captain'],
  ['Halkalı Tren Garı',128000,15,7,1400,''],
];
const trainingScenarios={
 motor:['Yol ıslakken motosikletle viraja nasıl girersin?','Virajdan önce hızı düşürürüm','Virajın içinde sert fren yaparım'],
 hygiene:['Çiğ etle temas eden ekipmanı salatada kullanmadan önce ne yaparsın?','Ekipmanı yıkar ve dezenfekte ederim','Kuru bir bezle silerim'],
 srcBus:['Kalkıştan önce yolcu sayısı aracın kapasitesini aşıyorsa ne yaparsın?','Araç kapasitesine uyarım','Kısa rota olduğu için herkesi alırım'],
 srcTruck:['Yükleme tamamlandıktan sonra hareket etmeden neyi doğrularsın?','Yükün dağılımını ve sabitlemesini','Yalnızca teslim saatini'],
 psycho:['Yolculukta dikkatin dağılmaya başladığında ne yaparsın?','Güvenli bir yerde mola veririm','Hızı artırıp erken varırım'],
 aid:['Bir oyun içi acil durumda olay yerinde önceliğin nedir?','Çevrenin güvenliğini kontrol etmek','Hemen kalabalığı yaklaştırmak'],
 accounting:['İşletmenin aylık nakit açığını hangi kayıt gösterir?','Nakit akış tablosu','Stok etiketleri'],
 maritime:['Yanaşma öncesinde hangi bilgi rıhtım seçimini etkiler?','Geminin su çekimi ve rıhtım derinliği','Geminin boya rengi'],
 aviation:['Pist geçici olarak kapatıldığında ilk planlama adımı nedir?','Operasyon ekibiyle alternatif saat ve pisti doğrulamak','Önceden belirlenen saatte devam etmek'],
 electrical:['Bir arızada şalter sürekli atıyorsa ne yaparsın?','Yetkili ekip arıza nedenini kontrol eder','Şalteri zorla açık tutarım'],
 hospitality:['Otel doluluğu yüksekken çifte rezervasyon nasıl önlenir?','Rezervasyon kanallarının ortak envanterini güncelleyerek','Odaları iki kez listeleyerek'],
 software:['Oyun şirketinin haftalık verisinde sıra dışı artış görürsen ne yaparsın?','Kaynağı ve ölçümü doğrularım','Raporu kontrol etmeden imzalarım'],
 logistics:['Depoya sayım farkı bildirildiğinde önce neyi kontrol edersin?','Son giriş, çıkış ve sayım kayıtlarını','Yalnızca ürünün fotoğrafını'],
};
export const courses=[
  {id:'driver',name:'B Sınıfı Sürücü Belgesi',cost:40000,days:9,photo:'29',
    question:'Yol tutuşu azaldığında sürüşünü nasıl ayarlarsın?',choices:['Hızı düşürüp takip mesafesini artırırım','Daha yakından takip ederim','Ani hızlanırım'],answer:0},
  {id:'pilot',name:'Pilotluk Lisansı',cost:26500,days:7,photo:'extra-16',
    question:'Uçuş hazırlığında ağırlık ve denge neden kontrol edilir?',choices:['Yakıt rengini belirlemek için','Uçağın güvenli çalışma sınırlarında kalması için','Bilet fiyatını belirlemek için'],answer:1},
  {id:'captain',name:'Gemi Kaptanlığı Belgesi',cost:17500,days:6,photo:'extra-17',
    question:'Seyir planında hangisi değerlendirilir?',choices:['Yalnızca geminin rengi','Yalnızca yolcu sayısı','Hava, rota ve seyir tehlikeleri'],answer:2},
  ...extraCourses,
  {id:'industrialPlanning',name:'Endüstriyel Üretim Planlama',cost:76000,days:13,photo:'study-14',
   question:'Tesiste darboğaz belirlenirken ne ölçülür?',choices:['Operasyonların kapasitesi','Binanın yüksekliği'],answer:0},
  {id:'hospitalityOps',name:'Konaklama ve Misafir Deneyimi',cost:44000,days:9,photo:'study-17',
   question:'Kapasite dolduğunda yeni rezervasyonu nasıl yönetirsin?',choices:['Onaylamadan önce uygun tarih öneririm','Kapasiteyi yok sayarım'],answer:0},
  {id:'marineFreight',name:'Deniz Ulaştırma ve Rota Yönetimi',cost:66000,days:12,photo:'study-13',
   question:'Sefer planında hangisi kontrol edilir?',choices:['Biletin rengi','Hava durumu ve liman uygunluğu'],answer:1},
  {id:'eventSales',name:'Kurumsal Sipariş ve Etkinlik Yönetimi',cost:49000,days:11,photo:'study-15',
   question:'Sipariş teyidinde hangi bilgi bulunur?',choices:['Adet, teslim tarihi ve toplam bedel','Yalnızca firma logosu'],answer:0},
  {id:'privateFlightOps',name:'Özel Uçuş Operasyon Belgesi',cost:87000,days:16,photo:'gallery-1',
   question:'Uçuştan önce hava koşulları değişirse hangi belge yeniden incelenir?',choices:['Uçuş planı ve güncel hava raporu','Bilet makbuzu'],answer:0},
  {id:'sailingOps',name:'Yelken ve Marina İşletme Belgesi',cost:58000,days:11,photo:'gallery-2',
   question:'Tekneye yolcu almadan önce hangisi kontrol edilir?',choices:['Rıhtımın rengi','Kapasite ve güvenlik donanımı'],answer:1},
  {id:'buildingOps',name:'Tesis Bakım ve Yönetim Belgesi',cost:72000,days:13,photo:'gallery-6',
   question:'Planlı bakım önceliği nasıl belirlenir?',choices:['Kritik arıza riski ve servis takvimi','Bina numarası'],answer:0},
  ...[
    ['fleetPlanner','Filo Planlama Belgesi',79000,14,'study-19','Bir aracın yeni göreve uygunluğunu ne belirler?','Kapasite ve bakım durumu','Plakanın rengi'],
    ['foodProduction','Gıda Üretimi Yetkinlik Belgesi',46000,10,'study-7','Üretimde parti kaydı ne sağlar?','Ürünün izlenebilirliği','Teslimat ücretinin düşmesi'],
    ['costControl','Maliyet Kontrolü Uzmanlığı',96000,15,'study-12','Bir sipariş için net kâr nasıl bulunur?','Gelirden ilgili giderler çıkarılır','Gidere gelir eklenir'],
    ['boatSafety','Marina Operasyon Belgesi',68000,12,'study-13','Bağlama öncesi ne değerlendirilir?','Rüzgâr, akıntı ve boş alan','Tekne adı'],
  ].map(([id,name,cost,days,photo,question,correct,wrong])=>({id,name,cost,days,photo,question,choices:[wrong,correct],answer:1})),
  ...education.map(([id,name,cost,days],i)=>{
    const [question,correct,distractor]=trainingScenarios[id];
    const answer=i%2;
    return {id,name,cost,days,question,choices:answer?[distractor,correct]:[correct,distractor],answer};
  }),
  {id:'business',name:'İşletme Yönetimi Sertifikası',cost:3200,days:3,photo:'26',
    question:'Gelir ve gider arasındaki fark hangi sonucu verir?',choices:['Net sonucu','Mesafeyi','Oyuncu seviyesini'],answer:0},
];
export const destinations=[
 ['Larnaka','Güney Kıbrıs',870,8500,'dest-larnaka'],['Limasol','Güney Kıbrıs',915,9200,'dest-limasol'],['Baf','Güney Kıbrıs',950,9900,'dest-baf'],
 ['Girne','Kıbrıs',760,6700,'cyprus-0'],['Lefkoşa','Kıbrıs',790,7200,'cyprus-market'],['Gazimağusa','Kıbrıs',825,7900,'cyprus-varosha'],
 ['İzmit','Türkiye',104,420,'extra-25'],['Çanakkale','Türkiye',315,1100,'extra-24'],['Bolu','Türkiye',260,930,'extra-30'],
 ['Münih','Almanya',1600,7400,'extra-33'],['Milano','İtalya',1670,7200,'extra-32'],['Osaka','Japonya',8840,20800,'dest-osaka-original'],
 ['Tekirdağ','Türkiye',140,550,'extra-24'],['Sakarya','Türkiye',155,650,'extra-25'],['Bursa','Türkiye',155,750,'extra-26'],
 ['İzmir','Türkiye',480,1500,'extra-27'],['Ankara','Türkiye',450,1400,'extra-28'],['Trabzon','Türkiye',1070,2450,'extra-18'],
 ['Kapadokya','Türkiye',735,2250,'extra-19'],['Antalya','Türkiye',705,2050,'extra-20'],
 ['Edirne','Türkiye',240,840,'extra-29'],['Eskişehir','Türkiye',310,1050,'extra-30'],['Gaziantep','Türkiye',1130,2650,'extra-31'],
 ['Paris','Fransa',2250,8200,'extra-21'],['Londra','Birleşik Krallık',2500,8950,'extra-22'],
 ['Tokyo','Japonya',8950,21800,'dest-tokyo'],['Roma','İtalya',1375,6500,'extra-32'],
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
  return 2*(leagues[sport].length-1);
}
export function teamStrength(sport,index,club){
  return leagues[sport][index][1]+(club?.team===index?(club.upgrades||0)*2+(club.tactics||0)
    +(coaches[club.coach]?.bonus||0)+Math.floor((club.players||[]).map(p=>playerProgress(p,club.season)).filter(p=>!p.retired).reduce((sum,p)=>sum+Math.max(0,p.power-68),0)/4):0);
}
export function roundResults(sport,week,season=1,club){
  const teams=leagues[sport],order=teams.map((_,i)=>i);
  if(week<1||week>clubRounds(sport))return [];
  const firstLeg=teams.length-1;
  const n=(week-1)%firstLeg;
  for(let i=0;i<n;i++)order.splice(1,0,order.pop());
  const played=club?.results?.[week];
  if(played)return played;
  return order.slice(0,teams.length/2).map((head,i)=>{
    const tail=order[order.length-i-1];
    const reverse=week>firstLeg;
    const [a,b]=reverse?[tail,head]:[head,tail];
    const difference=teamStrength(sport,a,club)-teamStrength(sport,b,club)+Math.sin((a+3)*17+(b+1)*41+n*13+season*83)*23;
    const seed=Math.abs(Math.round(Math.sin((a+5)*37+(b+1)*73+week*17+season)*10000));
    let base,margin;
    if(sport==='football'){base=seed%3;margin=Math.abs(difference)<4?0:Math.min(4,1+Math.floor(Math.abs(difference)/16))}
    else{base=82+seed%22;margin=1+Math.floor(Math.abs(difference)*.6)}
    return {a,b,home:base+(difference>0?margin:0),away:base+(difference<=0?margin:0)};
  });
}
export function seasonTable(sport,round,season=1,club){
  const rows=leagues[sport].map(([name],i)=>({i,name,played:0,win:0,draw:0,loss:0,points:0,for:0,against:0}));
  for(let week=1;week<=Math.min(round,clubRounds(sport));week++){
    for(const {a,b,home,away} of roundResults(sport,week,season,club)){
      rows[a].played++;rows[b].played++;rows[a].for+=home;rows[a].against+=away;rows[b].for+=away;rows[b].against+=home;
      if(home===away){rows[a].draw++;rows[b].draw++;rows[a].points++;rows[b].points++}
      else{
        const winner=home>away?a:b,loser=home>away?b:a;
        rows[winner].win++;rows[loser].loss++;rows[winner].points+=sport==='football'?3:2;
      }
    }
  }
  return rows.sort((a,b)=>b.points-a.points||b.win-a.win||(b.for-b.against)-(a.for-a.against)||a.i-b.i);
}
export function vipLevel(s){return vipTier(s.vipPoints);}
export function workShift(s,day=s.day){
  const job=careers[s.job??0]||careers[0];
  if(officialClosure(day)||s.resigned||isHolding(s)||jobGate(s,job)||s.lastShift===day||(s.unemployedUntil||0)>day||(s.leaveUntil||0)>=day)return s;
  const wage=playerWage(s,job,day);
  const paid=tally({...s,lastWage:wage,cash:s.cash+wage,xp:s.xp+2*boostFactor(s),lastShift:day,shifts:(s.shifts||0)+1},'earned',wage);
  return collectDefault(paid,wage);
}
export const playerWage=(s,job,day=s.day)=>Math.round(wageAt(day,job[2])*starterWageMultiplier(s,day)*(1+vipWageRate(s))*(1+Math.min(s.businessStage||0,3)*.0075));
export const creditLimit=s=>balanceSheet(s).available;
export function payLoan(s,id,full=false){
  const loan=(s.loans||[]).find(item=>item.id===id);
  if(!loan)return s;
  const payment=full?loan.balance:Math.min(loan.installment,loan.balance);
  if(s.cash<payment)return s;
  return loanPayment({...s,cash:s.cash-payment,creditScore:cap((s.creditScore??500)+9,1000)},loan,payment);
}
export function nextDay(s,at=Date.now()){
  const day=s.day+1;
  let v={...s,day};
  const marketing=adBonus(s,at);
  for(const loan of s.loans||[]){
    if(day<loan.due)continue;
    if(s.autoPay&&v.cash>=Math.min(loan.installment,loan.balance)){
      const paid=Math.min(loan.installment,loan.balance);
      v=payLoan(v,loan.id);
      const message=loan.name+' · '+paid.toLocaleString('tr-TR')+' ₺ otomatik ödendi.';
      v={...v,incidents:[{id:'installment-'+loan.id+'-'+day,title:'Kredi taksiti',message,tile:'bill-6'},...(v.incidents||[])].slice(0,32),
        messages:[message,...v.messages].slice(0,50)};
    }
    else if(day>=loan.due+5&&(!loan.lateAt||day-loan.lateAt>=30)){
      v={...v,creditScore:cap((v.creditScore??500)-18,1000),
        loans:v.loans.map(l=>l.id===loan.id?{...l,balance:l.balance+Math.ceil(l.balance*.015),lateAt:day}:l)};
    }
  }
  const closed=officialClosure(day);
  const holiday=holidayAt(day);
  const projects=(v.projects||[]).map(p=>!closed&&p.ready<=day?mineDay({...p,income:projectBaseGross(p)}):{project:p,income:0});
  const market=economy(day);
  const production=closed?0:projects.reduce((sum,{project,income})=>{
    const factor=holidayFactor(day,project);
    const gross=Math.round(priceAt(day,projectIncome({...project,income}))*market.demand*starterBusinessBonus(v,project)*projectOperatingFactor(v,project)
    *prestigeFactor(v,day)*(holiday?.id==='new-year'?1:factor)*productionFactor(v,project)*laborFactor(project)*(projectEvent(project,day)?.rate||1)
    *((v.research?.automation??Infinity)<=day?1.12:1)
    *((v.research?.soil??Infinity)<=day&&['Tarım','Hayvancılık'].includes(project.category)?1.18:1)
    *((v.research?.logistics??Infinity)<=day&&['Hava','Deniz','Lojistik'].includes(project.category)?1.15:1))
    const expenses=project.ready<=day&&!project.paused?Math.round(priceAt(day,project.materials||0)*(v.licenses?.costControl ? .97 : 1))+laborPay(project):0;
    const net=gross-expenses;
    return sum+(holiday?.id==='new-year'&&net>0?Math.round(net*factor):net);
  },0);
  let rentIncome=0;
  const rentNews=[];
  const assets=(v.assets||[]).map(a=>{
    if((a.page!=='Emlak'&&!(a.page==='Araçlar'&&a.kind&&a.rented===true))||!a.rent||a.rented===false)return a;
    const began=a.rentStarted??a.day??1;
    const age=day-began;
    const monthly=a.monthlyRent??priceAt(began,a.rent*30);
    let revised=monthly;
    if(age>0&&age%360===0){
      const factor=economy(day).inflation/economy(day-360).inflation;
      const objected=(began+day+a.name.length)%5===0;
      revised=objected?monthly:Math.round(monthly*factor);
      rentNews.push(a.name+' · '+(objected?'Kiracı itiraz etti, kira sabit kaldı.':'Yıllık kira güncellendi: '+revised+' ₺.'));
    }
    if(age>0&&age%30===0)rentIncome+=Math.round(revised*rentFactor(v,a));
    return {...a,rentStarted:began,monthlyRent:revised};
  });
  const income=advertisedIncome(production,marketing)+advertisedIncome(rentIncome,marketing)+advertisedIncome(worldDailyIncome(v),marketing)
    + (closed?0:advertisedIncome(Math.round(v.sites.reduce((sum,count,i)=>sum+count*priceAt(day,[390,1850,1300][i]),0)*holidayFactor(day,{category:'Küçük işletme'})),marketing));
  v={...v,assets,messages:[...rentNews,...v.messages].slice(0,50),projects:projects.map(item=>item.project)};
  v={...v,cash:Math.max(0,v.cash+income),liabilities:(v.liabilities||0)+Math.max(0,-(v.cash+income)),lastIncome:income,
    diamonds:v.diamonds+(day%7===0?2+Math.floor(vipLevel(v)/2):0)};
  v=tally(v,'earned',income);
  if(!closed&&(v.sites.some(Boolean)||v.projects?.some(p=>p.ready<=day&&!p.paused)||v.companies?.length)){
    v={...v,operationDays:businessDays(v)+1,lastOperation:day,xp:v.xp+2};
  }
  if(!closed&&day%4===0){
    for(const sport of Object.keys(leagues)){
      const club=v.clubs?.[sport];
      if(!club)continue;
      const round=club.round+1;
      const results=roundResults(sport,round,club.season,club);
      const gate=results.some(match=>match.a===club.team)?matchIncome(club,sport):null;
      const proceeds=gate?advertisedIncome(gate.tickets+gate.store,marketing):0;
      if(proceeds)v=tally({...v,cash:v.cash+proceeds},'earned',proceeds);
      const settled={...club,lastGate:gate||club.lastGate,results:{...club.results,[round]:results}};
      if(round<clubRounds(sport)){
        v={...v,clubs:{...v.clubs,[sport]:{...settled,round}}};
      }else{
        const standings=seasonTable(sport,round,club.season,settled);
        const place=standings.findIndex(row=>row.i===club.team)+1;
        const award=priceAt(day,place===1?60000:place<=3?25000:11000);
        v={...v,cash:v.cash+award,clubs:{...v.clubs,[sport]:{...settled,round:0,results:{},season:club.season+1,last:{place,award},history:[{season:club.season,place,award},...(club.history||[])].slice(0,12)}},
          messages:[leagueLabel[sport]+' tamamlandı. Sıra: '+place,...v.messages].slice(0,50)};
      }
    }
  }
  if(v.passport&&!v.passportExpiry)v={...v,passportExpiry:day+passportDuration};
  if(v.passportAt&&day>=v.passportAt){
    v={...v,passport:true,passportAt:null,passportExpiry:day+passportDuration,messages:['Pasaportun hazır.',...v.messages].slice(0,50)};
  }
  if(v.offer)v={...v,offer:null};
  const previous=economy(s.day);
  if(previous.period!==market.period||previous.crisis!==market.crisis){
    const update=previous.period!==market.period?'180 günlük ücret ve fiyat güncellemesi uygulandı.':
      market.crisis?'Ekonomik kriz başladı. İş teklifleri ve satış gelirleri düştü.':'Kriz sona erdi. Ücret ve satışlar toparlanıyor.';
    v={...v,messages:[update,...v.messages].slice(0,50)};
  }
  const settled=settleTenders(lifeEvents(s,dailyFinance(collectDefault(worldDay(v,marketing)))));
  const operated=settled.companies?.some(c=>c.staff?.director&&c.directorBudget)?
    runDirectors(settled,investmentCatalog(facilities),investmentQuote,investmentRestriction,constructInvestment):settled;
  return announceHoliday(reportBusinessEvents(settleMeals(createLaborDemands(updateBusinessOffers(settleCardTax(settleBankBranches(periodicTax(s,operated))),marketing)))));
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
