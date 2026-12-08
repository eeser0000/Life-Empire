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
export function districtProjects(district){
 const market=1+Math.min(.55,Math.max(0,district.population)/1300000);
 return projects.filter(item=>item.id!=='marina'||district.coastal).map(item=>({
  ...item,districtId:district.id,districtName:district.name,name:district.name+' '+item.label,
  cost:Math.round(item.cost*market),income:Math.round(item.income*market),materials:Math.round(item.materials*market),
 }));
}
