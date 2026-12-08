import React from 'https://esm.sh/react@18.3.1';
const e=React.createElement;
let mapData;
export function RegionMap({plate,name,areas,selected,onSelect}){
 const [data,Data]=React.useState(mapData);
 const [error,ErrorText]=React.useState('');
 React.useEffect(()=>{
  if(mapData)return;
  const abort=new AbortController();
  fetch(new URL('./assets/district-boundaries.json?v=region1',import.meta.url),{signal:abort.signal})
   .then(response=>{if(!response.ok)throw new Error();return response.json()})
   .then(value=>{mapData=value;Data(value)})
   .catch(err=>{if(err.name!=='AbortError')ErrorText('İlçe haritası yüklenemedi. İlçe listesini kullanabilirsin.')});
  return ()=>abort.abort();
 },[]);
 const geometry=data?.[plate];
 const byId=new Map(areas.map(item=>[item.id,item]));
 if(!geometry)return e('p',{role:'status'},error||'İlçe sınırları yükleniyor…');
 const [width,height,paths]=geometry;
 return e('div',{className:'district-geography'},
  e('svg',{viewBox:'0 0 '+width+' '+height,className:'province-map district-map','aria-label':name+' ilçe sınırları'},
   paths.map(([id,path])=>path&&byId.has(id)&&e('path',{key:id,d:path,fillRule:'evenodd',role:'button',tabIndex:0,
    'aria-label':byId.get(id).name,'aria-pressed':selected===id,className:selected===id?'current':'available',
    onClick:()=>onSelect(id),onKeyDown:event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();onSelect(id)}}},
    e('title',null,byId.get(id).name)))),
  e('a',{href:'./assets/district-boundaries-LICENSE.txt',target:'_blank',rel:'noopener'},'Sınırlar © OpenStreetMap · geoBoundaries · ODbL'));
}
