let context, player, localUrl, localName;
export const musicTracks=[
 ['bogaz','Boğaz Lo-Fi'],['gece','Gece Sürüşü'],['ufuk','Marmara Ufku'],
];
export function setLocalMusic(file){
 if(localUrl)URL.revokeObjectURL(localUrl);
 localUrl=URL.createObjectURL(file);localName=file.name;
 return localName;
}
function engine(){
 if(context)return context;
 const Audio=window.AudioContext||window.webkitAudioContext;
 if(Audio)context=new Audio();
 return context;
}
function voice(ctx,frequency,gain,length,type='sine'){
 const oscillator=ctx.createOscillator();
 const envelope=ctx.createGain();
 const now=ctx.currentTime;
 oscillator.type=type;
 oscillator.frequency.value=frequency;
 envelope.gain.setValueAtTime(.0001,now);
 envelope.gain.exponentialRampToValueAtTime(gain,now+.014);
 envelope.gain.exponentialRampToValueAtTime(.0001,now+length);
 oscillator.connect(envelope).connect(ctx.destination);
 oscillator.start(now); oscillator.stop(now+length+.02);
}
export function tap(){
 const ctx=engine();
 if(!ctx)return;
 ctx.resume().catch(()=>{});
 voice(ctx,620,.04,.075,'triangle');
}
export function music(on,track='bogaz',volume=.45){
 if(!on){player?.pause();return}
 const src=track==='local'?localUrl:musicTracks.some(([id])=>id===track)?
   new URL('./assets/music/'+track+'.mp3',import.meta.url).href:null;
 if(!src)return;
 if(!player){player=new Audio();player.loop=true;player.preload='none'}
 if(player.src!==src)player.src=src;
 player.volume=Math.min(1,Math.max(0,volume));
 if(player.paused)player.play().catch(()=>{});
}
export function openingSound(){
 const ctx=engine();
 if(!ctx)return;
 ctx.resume().catch(()=>{});
 voice(ctx,220,.064,.8,'triangle');
 voice(ctx,330,.035,.58,'sine');
 voice(ctx,660,.022,.32,'triangle');
}
