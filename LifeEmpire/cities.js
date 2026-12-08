export const cityShelves=[["İstanbul","Ankara","İzmir","Bursa","Tekirdağ","Sakarya","Antalya","Trabzon","Edirne","Eskişehir","Gaziantep","Nevşehir","Konya","Van","Rize","Kars"],["Adana","Adıyaman","Afyonkarahisar","Ağrı","Amasya","Artvin","Aydın","Balıkesir","Bilecik","Bingöl","Bitlis","Bolu","Burdur","Çanakkale","Çankırı","Çorum"],["Denizli","Diyarbakır","Elazığ","Erzincan","Erzurum","Giresun","Gümüşhane","Hakkari","Hatay","Isparta","Mersin","Kastamonu","Kayseri","Kırklareli","Kırşehir","Kocaeli"],["Kütahya","Malatya","Manisa","Kahramanmaraş","Mardin","Muğla","Muş","Niğde","Ordu","Samsun","Siirt","Sinop","Sivas","Tokat","Tunceli","Şanlıurfa"],["Uşak","Yozgat","Zonguldak","Aksaray","Bayburt","Karaman","Kırıkkale","Batman","Şırnak","Bartın","Ardahan","Iğdır","Yalova","Karabük","Kilis","Osmaniye","Düzce"]];
export function cityStyle(name){
 if(['Kıbrıs','Güney Kıbrıs'].includes(name))return {backgroundImage:'url('+new URL('./assets/photos/cyprus-0.jpg',import.meta.url).href+')',backgroundSize:'contain',backgroundPosition:'center'};
 if(name==='İstanbul')return {backgroundImage:'url('+new URL('./assets/opening-bosphorus.webp',import.meta.url).href+')',backgroundSize:'contain',backgroundPosition:'center'};
 const featured=['Balıkesir','Ankara','İzmir','Bursa'].indexOf(name);
 if(featured>=0)return {backgroundImage:'url('+new URL('./assets/cities/landscape-'+featured+'.webp',import.meta.url).href+')',
   backgroundSize:'contain',backgroundPosition:'center'};
 for(const [index,shelf] of cityShelves.entries()){
  const tile=shelf.indexOf(name);
  if(tile<0)continue;
  return {
   backgroundImage:'url('+new URL('./assets/cities/view-'+index+'-'+tile+'.webp',import.meta.url).href+')',
   backgroundSize:'contain',backgroundPosition:'center',
  };
 }
 return null;
}

export function cityPhoto(name){
 const background=cityStyle(name)?.backgroundImage;
 return background?.slice(4,-1);
}
