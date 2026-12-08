const collection=(prefix,...ids)=>ids.map(id=>prefix+'-'+id);
const a=(...ids)=>collection('holding-a',...ids);
const b=(...ids)=>collection('holding-b',...ids);
const inv=(...ids)=>collection('investment',...ids);
const plant=(...ids)=>collection('industry',...ids);
const tender=(...ids)=>collection('tender',...ids);
const photos={
 'Küçük işletme':[...a(0,1,2,3,4,5),...b(0,1,2,3,4,5),'asset-6','future-0',...inv(0)],
 Hizmet:[...a(6,7,8,9,10,11),...b(6,7),...tender(14,24,34,39,4),...inv(1,9)],
 Fabrika:[...a(12,13,14,15,16,17),...b(14,15,16,17),...plant(8,10,11),...tender(37,44)],
 Plaza:[...b(8,9,10,11),...inv(7,8,10),...tender(3,14,20,24,38),'asset-7','future-2','manager-9'],
 Holding:[...b(11,10,9,8),...inv(9,10,7,8),...tender(20,34,31,14,24),'asset-7','future-2'],
 Tarım:[...a(24,25,26),...b(25,26,29),...inv(11),...tender(1,2,28,36,42),'asset-2'],
 Hayvancılık:[...a(27,28),...b(27,28),...inv(12),...tender(27),'asset-3'],
 Maden:[...a(29),...b(24),...inv(5,6),...plant(12,13,14),...tender(17,41,40)],
 Deniz:[...a(22),...b(18),...plant(5),...tender(18,21,30,33,35),'asset-0','asset-4'],
 Hava:[...a(23),...b(19),...inv(14),...plant(7),...tender(40,42,43),'gallery-1','gallery-3'],
 Kara:[...a(18,20),...b(20,23),...inv(15,16,18),...plant(2,3),...tender(0,11,12,17,23,41)],
 Lojistik:[...a(19,20),...b(21,23),...inv(18),...plant(6),...tender(12,13,16,22,23,25,30,40,43)],
 'Yurt dışı':[...a(19,22,23),...b(18,19,21),...tender(18,20,24,26,30,33,35),'asset-1','asset-4'],
 Ulaşım:[...a(18),...b(20,22),...inv(13,15,16,17),...plant(2,3,4,15),...tender(0,11,15,16)],
};
const cells=(label,start,count)=>Array.from({length:count},(_,i)=>'holding-'+label+'-'+(start+i));
const additional={
 Holding:cells('c',0,12),'Yurt dışı':cells('c',12,12),Plaza:cells('c',24,6),
 Hayvancılık:cells('d',0,8),Tarım:cells('d',8,2),Deniz:[...cells('d',10,2),...cells('d',22,2)],
 Maden:cells('d',12,6),Hava:[...cells('d',18,4),...cells('d',24,3)],Kara:cells('d',27,3),
 Lojistik:cells('e',0,7),Ulaşım:cells('e',13,7),Hizmet:cells('e',20,4),
};
export function diversifyProjects(projects){
 const used=new Set();
 let phonePlant=0;
 return projects.map((project,index)=>{
  if(project.category==='Telefon markası')return {...project,tile:'phone-plant-'+phonePlant++};
  const options=photos[project.category]||[];
  const candidates=[project.tile,...options].filter(Boolean);
  const tile=candidates.find(image=>!used.has(image))
    ||additional[project.category]?.find(image=>!used.has(image))
    ||options[index%options.length]||project.tile;
  used.add(tile);
  return {...project,tile};
 });
}
export function holdingImage(tile){
 const phone=/^phone-plant-(\d+)$/.exec(tile);
 if(phone){
  const i=Number(phone[1]);
  return {backgroundImage:'url(./assets/phone-plants.webp)',backgroundSize:'500% 300%',
   backgroundPosition:(i%5)*25+'% '+Math.floor(i/5)*50+'%',backgroundRepeat:'no-repeat'};
 }
 const data=/^holding-([a-e])-(\d+)$/.exec(tile);
 if(!data)return undefined;
 const i=Number(data[2]);
 return {backgroundImage:'url('+new URL('./assets/holding-'+data[1]+'.webp',import.meta.url).href+')',
   backgroundSize:'600% 500%',backgroundPosition:(i%6)*20+'% '+Math.floor(i/6)*25+'%',backgroundRepeat:'no-repeat'};
}
