import {districts} from './assets/districts.js';
import {provinces} from './assets/provinces.js';

const coast={
  1:'Karataş,Yumurtalık',7:'Alanya,Demre,Finike,Gazipaşa,Kaş,Kemer,Konyaaltı,Kumluca,Manavgat,Muratpaşa,Serik',
  9:'Didim,Kuşadası',10:'Ayvalık,Bandırma,Burhaniye,Edremit,Erdek,Gömeç,Marmara',
  16:'Gemlik,Mudanya,Karacabey',17:'Ayvacık,Bozcaada,Eceabat,Ezine,Gelibolu,Gökçeada,Lapseki,Merkez',
  22:'Enez,Keşan',28:'Bulancak,Espiye,Eynesil,Keşap,Merkez,Piraziz,Tirebolu',31:'Arsuz,Dörtyol,Erzin,İskenderun,Samandağ,Yayladağı',
  33:'Anamur,Aydıncık,Akdeniz,Bozyazı,Erdemli,Mezitli,Silifke,Tarsus,Yenişehir',
  34:'Adalar,Arnavutköy,Avcılar,Bakırköy,Beşiktaş,Beykoz,Beylikdüzü,Beyoğlu,Büyükçekmece,Çatalca,Fatih,Kadıköy,Kartal,Küçükçekmece,Maltepe,Pendik,Sarıyer,Silivri,Şile,Tuzla,Üsküdar,Zeytinburnu',
  35:'Aliağa,Balçova,Bayraklı,Çeşme,Çiğli,Dikili,Foça,Güzelbahçe,Karaburun,Karşıyaka,Konak,Menderes,Menemen,Seferihisar,Selçuk,Urla',
  37:'Abana,Bozkurt,Cide,Çatalzeytin,Doğanyurt,İnebolu',39:'Demirköy,Vize',
  41:'Başiskele,Darıca,Derince,Dilovası,Gebze,Gölcük,İzmit,Kandıra,Karamürsel,Körfez',
  48:'Bodrum,Dalaman,Datça,Fethiye,Köyceğiz,Marmaris,Menteşe,Milas,Ortaca,Seydikemer,Ula',
  52:'Altınordu,Fatsa,Gülyalı,Perşembe,Ünye',53:'Ardeşen,Çayeli,Derepazarı,Fındıklı,İyidere,Merkez,Pazar',
  54:'Karasu,Kaynarca,Kocaali',55:'19 Mayıs,Alaçam,Atakum,Bafra,Canik,Çarşamba,İlkadım,Tekkeköy,Terme,Yakakent',
  57:'Ayancık,Gerze,Merkez,Türkeli',59:'Marmaraereğlisi,Süleymanpaşa,Şarköy',
  61:'Akçaabat,Araklı,Arsin,Beşikdüzü,Çarşıbaşı,Of,Ortahisar,Sürmene,Vakfıkebir,Yomra',
  67:'Alaplı,Çaycuma,Ereğli,Kilimli,Kozlu,Merkez',74:'Amasra,Kurucaşile,Merkez',
  77:'Altınova,Armutlu,Çiftlikköy,Çınarcık,Merkez',81:'Akçakoca',
};
const coastalDistricts=new Map(Object.entries(coast).map(([plate,items])=>[Number(plate),new Set(items.toLocaleUpperCase('tr').split(','))]));
const locale=label=>label.toLocaleLowerCase('tr').replace(/(^|[\s-])\p{L}/gu,char=>char.toLocaleUpperCase('tr'));
export function provinceDistricts(province){
 const plate=Number(provinces.find(([,name])=>name===province)?.[0]);
 return (districts[plate]||[]).map(([id,label,population])=>({
  id,name:locale(label),population,coastal:coastalDistricts.get(plate)?.has(label)||false,
 })).sort((a,b)=>a.name.localeCompare(b.name,'tr'));
}
const projects=[
 {id:'hotel',kind:'Otel',label:'Butik Otel',category:'Hizmet',tile:'manager-10',cost:480000,tier:1,days:8,income:3600,materials:1050},
 {id:'industry',kind:'Sanayi',label:'Sanayi Tesisi',category:'Fabrika',tile:'future-1',cost:590000,tier:1,days:12,income:5300,materials:1900},
 {id:'plaza',kind:'Plaza',label:'İş Plazası',category:'Plaza',tile:'asset-7',cost:950000,tier:2,days:16,income:8100,materials:2600},
 {id:'marina',kind:'Marina',label:'Marina',category:'Deniz',tile:'cyprus-0',cost:1300000,tier:3,days:20,income:11500,materials:3850},
];
export function districtProjects(district,province){
 const market=1+Math.min(.55,Math.max(0,district.population)/1300000);
 const info=profiles[province]?.[district.name]||regional[province];
 const special=info&&{id:'local',label:info[0],category:info[1],tile:info[2],cost:info[3],income:info[4],materials:info[5],tier:info[1]==='Küçük işletme'?0:1,days:7,featured:true};
 const catalog=[...(special?[special]:[]),...projects.filter(item=>item.id!=='marina'||district.coastal)];
 return catalog.sort((a,b)=>(b.featured||0)-(a.featured||0)||(b.income-b.materials)/b.cost-(a.income-a.materials)/a.cost).map(item=>({
  ...item,districtId:district.id,districtName:district.name,name:item.label.startsWith(district.name)?item.label:district.name+' '+item.label,
  cost:Math.round(item.cost*market),income:Math.round(item.income*market),materials:Math.round(item.materials*market),
 }));
}

const profiles={
 'İstanbul':{'Silivri':['Besi Çiftliği','Hayvancılık','asset-3',340000,2600,720],
 'Kadıköy':['Mahalle Kafesi','Küçük işletme','district-kadikoy',125000,1250,410],
 'Sarıyer':['Boğaz Butik Oteli','Hizmet','manager-10',540000,4300,1250],
 'Beşiktaş':['Levent Mobilya Atölyesi','Fabrika','holding-b-17',405000,3500,1150]},
 'Tekirdağ':{'Çorlu':['Çorlu Tekstil Tesisi','Fabrika','holding-b-16',560000,5800,2030],
  'Ergene':['Ergene Makine ve Metal Tesisi','Fabrika','holding-b-14',630000,6500,2100]},
 'Konya':{'Çumra':['Çumra Şeker Pancarı Çiftliği','Tarım','holding-d-8',350000,3400,1070],
  'Karapınar':['Karapınar Hububat İşletmesi','Tarım','holding-d-9',350000,3500,1100],
  'Ereğli':['Ereğli Süt ve Yem Tesisi','Hayvancılık','holding-d-2',370000,3550,1120]},
 'Trabzon':{'Vakfıkebir':['Vakfıkebir Fındık Bahçesi','Tarım','holding-a-25',325000,3250,910],
  'Akçaabat':['Akçaabat Fındık İşleme','Tarım','holding-b-25',360000,3720,1060]},
 'Rize':{'Çayeli':['Çayeli Çay İşleme Atölyesi','Tarım','holding-a-26',350000,3700,1120],
  'Pazar':['Pazar Çay Bahçesi','Tarım','holding-b-26',315000,3400,1000]},
 'Samsun':{'Bafra':['Bafra Çeltik Çiftliği','Tarım','holding-a-24',345000,3860,1160],
  'Terme':['Terme Çeltik İşletmesi','Tarım','holding-b-29',360000,3920,1200],
  'Tekkeköy':['Tekkeköy Sanayi Tesisi','Fabrika','holding-a-12',640000,6500,2150]},
};
const regional={
 'Konya':['Hububat ve Yem İşletmesi','Tarım','holding-a-24',390000,3450,1120],
 'Trabzon':['Fındık İşleme İşletmesi','Tarım','holding-a-25',375000,3400,1090],
 'Rize':['Çay Üretim İşletmesi','Tarım','district-rize-tea',355000,3400,1070],
 'Tekirdağ':['Endüstriyel Tedarik Atölyesi','Fabrika','holding-a-15',525000,5200,1770],
};
