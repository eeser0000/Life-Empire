import {provinceArt} from './assets/province-art.js';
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
 {id:'hotel',kind:'Otel',label:'Butik Otel',category:'Hizmet',cost:480000,tier:1,days:8,income:3600,materials:1050},
 {id:'industry',kind:'Sanayi',label:'Sanayi Tesisi',category:'Fabrika',cost:590000,tier:1,days:12,income:5300,materials:1900},
 {id:'plaza',kind:'Plaza',label:'İş Plazası',category:'Plaza',cost:950000,tier:2,days:16,income:8100,materials:2600},
 {id:'marina',kind:'Marina',label:'Marina',category:'Deniz',cost:1300000,tier:3,days:20,income:11500,materials:3850},
];
const artRow={hotel:0,industry:1,plaza:2,marina:3};
const sectorArt={
 'Küçük işletme':['district-business-24','district-business-25','district-business-26','district-business-27'],
 Hizmet:['district-business-0','district-business-1','district-business-2','district-business-3'],
 Fabrika:['district-business-6','district-business-7','district-business-8','district-business-9'],
 Tarım:['holding-a-24','holding-d-8','holding-d-9','holding-b-29'],
 Hayvancılık:['holding-d-0','holding-d-1','holding-d-2','holding-d-3'],
};
export function districtProjects(district,province){
 const plate=provinces.find(([,name])=>name===province)?.[0];
 const variant=provinceArt[plate]??0;
 const market=1+Math.min(.55,Math.max(0,district.population)/1300000);
 const info=profiles[province]?.[district.name]||regional[province];
 const special=info&&{id:'local',label:info[0],category:info[1],tile:districtPhoto[province]?.[district.name]||sectorArt[info[1]]?.[variant],cost:info[2],income:info[3],materials:info[4],tier:info[1]==='Küçük işletme'?0:1,days:7,featured:true};
 const catalog=[...(special?[special]:[]),...projects.filter(item=>item.id!=='marina'||district.coastal)];
 return catalog.sort((a,b)=>(b.featured||0)-(a.featured||0)||(b.income-b.materials)/b.cost-(a.income-a.materials)/a.cost).map(item=>({
  ...item,tile:item.tile??'district-business-'+(artRow[item.id]*6+variant),districtId:district.id,districtName:district.name,name:item.label.startsWith(district.name)?item.label:district.name+' '+item.label,
  cost:Math.round(item.cost*market),income:Math.round(item.income*market),materials:Math.round(item.materials*market),
 }));
}

const districtPhoto={'İstanbul':{'Kadıköy':'district-kadikoy'},'Rize':{'Çayeli':'district-rize-tea'}};
const profiles={
 'İstanbul':{'Silivri':['Besi Çiftliği','Hayvancılık',340000,2600,720],
 'Kadıköy':['Mahalle Kafesi','Küçük işletme',125000,1250,410],
 'Sarıyer':['Boğaz Butik Oteli','Hizmet',540000,4300,1250],
 'Beşiktaş':['Levent Mobilya Atölyesi','Fabrika',405000,3500,1150]},
 'Tekirdağ':{'Çorlu':['Çorlu Tekstil Tesisi','Fabrika',560000,5800,2030],
  'Ergene':['Ergene Makine ve Metal Tesisi','Fabrika',630000,6500,2100]},
 'Konya':{'Çumra':['Çumra Şeker Pancarı Çiftliği','Tarım',350000,3400,1070],
  'Karapınar':['Karapınar Hububat İşletmesi','Tarım',350000,3500,1100],
  'Ereğli':['Ereğli Süt ve Yem Tesisi','Hayvancılık',370000,3550,1120]},
 'Trabzon':{'Vakfıkebir':['Vakfıkebir Fındık Bahçesi','Tarım',325000,3250,910],
  'Akçaabat':['Akçaabat Fındık İşleme','Tarım',360000,3720,1060]},
 'Rize':{'Çayeli':['Çayeli Çay İşleme Atölyesi','Tarım',350000,3700,1120],
  'Pazar':['Pazar Çay Bahçesi','Tarım',315000,3400,1000]},
 'Samsun':{'Bafra':['Bafra Çeltik Çiftliği','Tarım',345000,3860,1160],
  'Terme':['Terme Çeltik İşletmesi','Tarım',360000,3920,1200],
  'Tekkeköy':['Tekkeköy Sanayi Tesisi','Fabrika',640000,6500,2150]},
};
const regional={
 'Konya':['Hububat ve Yem İşletmesi','Tarım',390000,3450,1120],
 'Trabzon':['Fındık İşleme İşletmesi','Tarım',375000,3400,1090],
 'Rize':['Çay Üretim İşletmesi','Tarım',355000,3400,1070],
 'Tekirdağ':['Endüstriyel Tedarik Atölyesi','Fabrika',525000,5200,1770],
};
