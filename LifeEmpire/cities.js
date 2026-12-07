export const cityShelves=[["İstanbul","Ankara","İzmir","Bursa","Tekirdağ","Sakarya","Antalya","Trabzon","Edirne","Eskişehir","Gaziantep","Nevşehir","Konya","Van","Rize","Kars"],["Adana","Adıyaman","Afyonkarahisar","Ağrı","Amasya","Artvin","Aydın","Balıkesir","Bilecik","Bingöl","Bitlis","Bolu","Burdur","Çanakkale","Çankırı","Çorum"],["Denizli","Diyarbakır","Elazığ","Erzincan","Erzurum","Giresun","Gümüşhane","Hakkari","Hatay","Isparta","Mersin","Kastamonu","Kayseri","Kırklareli","Kırşehir","Kocaeli"],["Kütahya","Malatya","Manisa","Kahramanmaraş","Mardin","Muğla","Muş","Niğde","Ordu","Samsun","Siirt","Sinop","Sivas","Tokat","Tunceli","Şanlıurfa"],["Uşak","Yozgat","Zonguldak","Aksaray","Bayburt","Karaman","Kırıkkale","Batman","Şırnak","Bartın","Ardahan","Iğdır","Yalova","Karabük","Kilis","Osmaniye","Düzce"]];
export function cityStyle(name){
 for(const [index,shelf] of cityShelves.entries()){
  const tile=shelf.indexOf(name);
  if(tile<0)continue;
  const columns=4, rows=Math.ceil(shelf.length/columns);
  return {
   backgroundImage:'url('+new URL('./assets/cities/cities-'+index+'.jpg',import.meta.url).href+')',
   backgroundSize:columns*100+'% '+rows*100+'%',
   backgroundPosition:(tile%columns)/(columns-1)*100+'% '+Math.floor(tile/columns)/(rows-1)*100+'%',
  };
 }
 return null;
}
