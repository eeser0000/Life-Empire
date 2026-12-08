import React from 'https://esm.sh/react@18.3.1';
const e=React.createElement;
function videoId(value){
 try{
  const u=new URL(value);
  if(u.protocol!=='https:'&&u.protocol!=='http:')return null;
  const host=u.hostname.toLowerCase();
  if(!['youtube.com','www.youtube.com','m.youtube.com','youtu.be'].includes(host))return null;
  const segments=u.pathname.split('/').filter(Boolean);
  const id=host==='youtu.be'?segments[0]:u.searchParams.get('v')||
    (['shorts','embed','live'].includes(segments[0])?segments[1]:null);
  return /^[\w-]{11}$/.test(id||'')?id:null;
 }catch{return null}
}
export function VideoApp({mute}){
 const [query,Query]=React.useState(''),[video,Video]=React.useState('');
 const id=videoId(query.trim());
 const url=video?'https://www.youtube.com/watch?v='+video:id?'https://www.youtube.com/watch?v='+id:
   'https://www.youtube.com/results?search_query='+encodeURIComponent(query.trim());
 return e('article',{className:'video-app modulecard'},
   e('h2',null,'YouTube'),
   e('form',{className:'video-controls',onSubmit:event=>{
     event.preventDefault();if(id){mute();Video(id)}
   }},
    e('input',{type:'search',value:query,'aria-label':'YouTube bağlantısı veya arama',
      placeholder:'Video bağlantısı veya aramak istediğin şey',onChange:x=>Query(x.target.value)}),
    id&&e('button',{type:'submit'},'Telefonda oynat'),
    query.trim()&&e('a',{className:'action-link',href:url,target:'_blank',rel:'noopener noreferrer'},video||id?'YouTube’da aç':'YouTube’da ara')),
   video?e('iframe',{key:video,className:'video-player',title:'YouTube oynatıcı',
     src:'https://www.youtube-nocookie.com/embed/'+video,allow:'encrypted-media; picture-in-picture; fullscreen',
     referrerPolicy:'strict-origin-when-cross-origin',allowFullScreen:true}):
   e('p',null,'Bir YouTube video bağlantısı gir veya arama yap.'));
}
export function PhoneHome({s,owned,apps,ico,open,shop}){
 const [filter,Filter]=React.useState('');
 const rows=apps.filter(([label])=>label.toLocaleLowerCase('tr').includes(filter.toLocaleLowerCase('tr')));
 const quick=['Rehber','Küresel Sohbet','Özel Mesaj','YouTube'];
 const now=new Intl.DateTimeFormat('tr-TR',{hour:'2-digit',minute:'2-digit'}).format(new Date());
 return e('div',{className:'device-home'},
  e('div',{className:'device-status'},e('span',null,now),e('b',null,'LIFE Mobile'),e('span',null,'▂▃▅ · 100%')),
  e('div',{className:'device-hero'},e('div',null,e('small',null,(s.city||'İstanbul')+' · Gün '+s.day),e('h2',null,owned.name)),
    e('button',{onClick:shop},'Cihaz mağazası')),
  e('input',{type:'search','aria-label':'Uygulama ara',placeholder:'Uygulama ara',value:filter,onChange:x=>Filter(x.target.value)}),
  e('div',{className:'device-apps'},!rows.length&&e('p',{className:'device-empty'},'Uygulama bulunamadı.'),rows.map(([label,page,key])=>e('button',{className:'device-app',key:label,onClick:()=>open(page,true)},
    e('span',{className:'device-app-icon','data-tone':key},key==='video'?e('b',{className:'video-glyph','aria-hidden':true},'▶'):ico(key)),
    e('span',null,label)))),

  e('div',{className:'device-dock'},quick.map(name=>{
    const app=apps.find(([,page])=>page===name);
    return app&&e('button',{key:name,onClick:()=>open(name,true),'aria-label':'Hızlı aç: '+name},
      e('span',{className:'device-app-icon','data-tone':app[2]},app[2]==='video'?e('b',{className:'video-glyph'},'▶'):ico(app[2])),
      e('span',null,name));
  })));
}
export function SpotifyApp({mute}){
 const [value,Value]=React.useState(''),[embed,Embed]=React.useState('');
 let source='';
 try{
   const u=new URL(value.trim());
   if(u.origin==='https://open.spotify.com'&&/^\/(track|album|artist|playlist|episode|show)\/[a-zA-Z0-9]{12,32}\/?$/.test(u.pathname))
     source=u.pathname.replace(/\/$/,'');
 }catch{}
 return e('article',{className:'video-app modulecard'},
  e('h2',null,'Spotify'),
  e('form',{className:'video-controls',onSubmit:x=>{x.preventDefault();if(source){mute();Embed(source)}}},
   e('input',{type:'search','aria-label':'Spotify bağlantısı veya arama',placeholder:'Bağlantı yapıştır veya ara',value,onChange:x=>Value(x.target.value)}),
   source&&e('button',{type:'submit'},'Telefonda aç'),
   value.trim()&&e('a',{className:'action-link',target:'_blank',rel:'noopener noreferrer',
     href:source?'https://open.spotify.com'+source:'https://open.spotify.com/search/'+encodeURIComponent(value.trim())},'Spotify’da aç')),
  embed&&e('iframe',{className:'spotify-player',title:'Spotify oynatıcı',src:'https://open.spotify.com/embed'+embed,
   allow:'autoplay; encrypted-media; clipboard-write; picture-in-picture',referrerPolicy:'strict-origin-when-cross-origin'}));
}
