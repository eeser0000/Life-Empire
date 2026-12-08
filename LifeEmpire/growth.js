export const cityPrice=6.80;
export const tiers=[
 {name:'Küçük İşletme',xp:0},
 {name:'Atölye & Fabrika',xp:20},
 {name:'Kurumsal Plaza',xp:85},
 {name:'Holding',xp:180},
];
export const growthProjects=[
 {name:'Gebze Cam Fabrikası',category:'Fabrika',cost:290000,days:16,income:7100,tile:'industry-8',tier:1,materials:2100},
 {name:'Marmara Elektronik Fabrikası',category:'Fabrika',cost:480000,days:22,income:12200,tile:'industry-9',tier:1,materials:3900},
 {name:'Trakya Konserve Fabrikası',category:'Fabrika',cost:340000,days:18,income:8900,tile:'industry-10',tier:1,materials:2750},
 {name:'Kuzey Dokuma Fabrikası',category:'Fabrika',cost:385000,days:20,income:9800,tile:'industry-11',tier:1,materials:2800},
 {name:'Batı Bakır Ocağı',category:'Maden',cost:450000,days:20,income:11700,tile:'industry-12',tier:2,materials:4100,reserve:485,extraction:9},
 {name:'Marmara Mermer Ocağı',category:'Maden',cost:247000,days:14,income:6300,tile:'industry-13',tier:1,materials:1600,reserve:290,extraction:6},
 {name:'Kuzey Kömür Ocağı',category:'Maden',cost:575000,days:27,income:16200,tile:'industry-14',tier:2,materials:5300,reserve:620,extraction:12},
 {name:'Şehir Tramvay İşletmesi',category:'Ulaşım',cost:8800000,days:38,income:33000,tile:'industry-15',tier:3,materials:16000,fleetType:'tram'},

 {name:'Pera Kahve & Fırın',category:'Küçük işletme',cost:21500,days:3,income:460,tile:'investment-0',tier:0,materials:190},
 {name:'Kadıköy Hukuk Bürosu',category:'Hizmet',cost:57000,days:5,income:1050,tile:'investment-1',tier:0,materials:260},
 {name:'Tuzla Kablo Fabrikası',category:'Fabrika',cost:180000,days:10,income:3950,tile:'investment-2',tier:1,materials:1200},
 {name:'İkitelli Gıda Fabrikası',category:'Fabrika',cost:215000,days:11,income:4880,tile:'investment-3',tier:1,materials:1550},
 {name:'Silivri Tekstil Tesisi',category:'Fabrika',cost:245000,days:13,income:5270,tile:'investment-4',tier:1,materials:1680},
 {name:'Çatalca Silis Madeni',category:'Maden',cost:124000,days:9,income:2720,tile:'investment-5',tier:1,materials:730,reserve:180,extraction:4},
 {name:'Marmara Bakır Madeni',category:'Maden',cost:330000,days:14,income:7300,tile:'investment-6',tier:2,materials:2500,reserve:340,extraction:7},
 {name:'Levent Kurumsal Plaza',category:'Plaza',cost:490000,days:18,income:10700,tile:'investment-7',tier:2,materials:2700},
 {name:'Maslak İş Merkezleri Ağı',category:'Plaza',cost:735000,days:23,income:17200,tile:'investment-8',tier:2,materials:4600},
 {name:'İstanbul Sanayi Holding',category:'Holding',cost:1900000,days:32,income:43000,tile:'investment-9',tier:3,materials:11000,company:true},
 {name:'Avrasya Finans Holding',category:'Holding',cost:3400000,days:42,income:78000,tile:'investment-10',tier:3,materials:18200,company:true},
];
export const extraCourses=[
 {id:'truck',name:'Ağır Vasıta ve Lojistik Belgesi',cost:9800,days:5,photo:27,
   question:'Ağır araçla uzun inişte güvenli hız kontrolünün parçası nedir?',choices:['Uygun vites ve motor freninden yararlanmak','Vitesi boşa almak','Hızı artırmak'],answer:0},
 {id:'safety',name:'İşyeri Güvenliği Sertifikası',cost:8900,days:4,photo:26,
   question:'Arızalı bir üretim makinesine müdahale öncesinde hangi adım uygulanır?',choices:['Çalışan makineye yaklaşılır','Enerji kesilip yetkili ekip güvenliği doğrular','Uyarı etiketleri sökülür'],answer:1},
 {id:'lease',name:'Emlak Yönetimi Sertifikası',cost:5600,days:4,photo:'extra-11',
   question:'Daire kiraya verilmeden önce hangi kayıt özellikle yararlıdır?',choices:['Kiracının sosyal medya şifresi','Binanın rastgele rengi','Kira şartları ve dairenin teslim durumu'],answer:2},
];
import {extraTenders} from './tenders.js?v=island1';
export const bids=[
 ...extraTenders,
 {name:'Mahalle bakım sözleşmesi',tile:'industry-0',type:'Yerel',cost:152000,days:7,reward:4900,xp:0},
 {name:'Depo tedarik sözleşmesi',tile:'industry-1',type:'Ticari',cost:392000,days:10,reward:14500,xp:12},
 {name:'İETT hat işletme ihalesi',tile:'industry-2',type:'Kamu',cost:840000,days:16,reward:38000,xp:24,iett:true},
 {name:'İstanbul okul lojistiği',tile:'industry-3',type:'Kamu',cost:1300000,days:20,reward:57000,xp:50,company:true},
 {name:'Marmara liman bakım ihalesi',tile:'asset-0',type:'Kamu',cost:1800000,days:24,reward:80000,xp:70,company:true},
 {name:'Berlin depo sözleşmesi',tile:'asset-1',type:'Uluslararası',cost:2880000,days:29,reward:138000,xp:95,passport:true,company:true},
 {name:'Dubai bölgesel taşımacılık ihalesi',type:'Uluslararası',cost:4400000,days:35,reward:240000,xp:145,passport:true,company:true,tile:'industry-6'},
 {name:'Premium Demiryolu Koridoru',type:'Premium',cost:48000000,days:45,reward:15500000,xp:650,premium:true,development:2,company:true,tile:'industry-4'},
 {name:'Premium Konteyner Terminali',type:'Premium',cost:112000000,days:60,reward:42000000,xp:950,premium:true,development:3,company:true,tile:'industry-5'},
 {name:'Premium Havalimanı Operasyonu',type:'Premium',cost:245000000,days:80,reward:96000000,xp:1300,premium:true,development:5,company:true,tile:'industry-7'},

];
export function hungerDay(s){
 const messages=[];
 let v=s;
 if(s.hunger<=38&&(s.hungerReminderAt||0)+2<=s.day){
  v={...v,hungerReminderAt:s.day};
  messages.push('Beslenme hatırlatması · Tokluğun düşük. Yaşam menüsünden yemek seçebilirsin.');
 }
 if((s.fullness||0)>=35&&(s.exerciseReminderAt||0)+2<=s.day){
  v={...v,exerciseReminderAt:s.day};
  messages.push('Hareket zamanı · Fazla tokluk birikti. Spor yaparak azaltabilirsin.');
 }
 const fullness=Math.max(0,(s.fullness||0)-5);
 return {...v,fullness,health:s.hunger===0?Math.max(0,s.health-2):s.health,messages:[...messages,...s.messages].slice(0,50)};
}
export const inventoryRemaining=p=>p.reserve==null?null:Math.max(0,p.remaining??p.reserve);
export function mineDay(p){
 const reserve=inventoryRemaining(p);
 if(reserve==null)return {income:p.income,project:p};
 if(p.paused)return {income:0,project:p};
 const quantity=Math.min(reserve,p.extraction||1);
 return {income:quantity===0?0:Math.floor(p.income*quantity/(p.extraction||1)),project:{...p,remaining:reserve-quantity}};
}
