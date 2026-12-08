let pending;
window.addEventListener('beforeinstallprompt',event=>{
 event.preventDefault();
 pending=event;
});
window.addEventListener('appinstalled',()=>{pending=null});
export async function installGame(){
 if(matchMedia('(display-mode: standalone)').matches||navigator.standalone)return 'Oyun zaten uygulama olarak açık.';
 if(pending){
  const prompt=pending;
  pending=null;
  await prompt.prompt();
  return (await prompt.userChoice).outcome==='accepted'?'Kurulum onaylandı.':'Kurulum iptal edildi.';
 }
 return /iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&navigator.platform==='MacIntel'?
  'Paylaş menüsünden Ana Ekrana Ekle’yi seç.':'Tarayıcı menüsünden Uygulamayı yükle veya Ana ekrana ekle’yi seç.';
}
