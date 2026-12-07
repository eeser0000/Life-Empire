import React from 'https://esm.sh/react@18.3.1';
const e=React.createElement;
const num=n=>Math.round(n||0).toLocaleString('tr-TR');

export function Resources({s,set,restore,goAccount,confirm,T}){
 const [name,Name]=React.useState(s.resourceProfile?.name||s.name||'');
 function register(event){
   event.preventDefault();
   const display=name.trim();
   if(display.length<3)return;
   set(v=>({...v,resourceProfile:{name:display,created:v.resourceProfile?.created||v.day}}));
   T('Kaynak profili kaydedildi');
 }
 function download(){
   const blob=new Blob([JSON.stringify({format:'life-empire',version:1,save:s})],{type:'application/json'});
   const url=URL.createObjectURL(blob);
   const link=document.createElement('a');
   link.href=url;link.download='life-empire-gun-'+s.day+'.json';link.click();
   setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 async function upload(event){
   const file=event.target.files?.[0];
   event.target.value='';
   if(!file||file.size>2*1024*1024){T('En fazla 2 MB boyutunda bir kayıt seç');return}
   try{
     const backup=JSON.parse(await file.text());
     if(backup.format!=='life-empire'||backup.version!==1){T('Kayıt biçimi geçersiz');return}
     confirm({title:'Kaynak kaydını geri yükle',description:'Bu cihazdaki mevcut ilerleme, seçtiğin kayıtla değişecek.',
       confirmLabel:'Kaydı yükle',run:()=>{if(restore(backup.save))T('Kaynak kaydı yüklendi');confirm(null)}});
   }catch{T('Kayıt dosyası okunamadı')}
 }
 return e('section',{className:'resources-panel world-glass'},
  e('header',null,e('h2',null,'Oyun Kaynakları'),e('p',null,s.resourceProfile?'Kayıt profili · '+s.resourceProfile.name:'Bu cihazdaki kaynağın için bir profil adı seç.')),
  e('div',{className:'exp-metrics'},[['Nakit',num(s.cash)+' ₺'],['Banka',num(s.bank)+' ₺'],['Elmas',num(s.diamonds)],['Oyun günü',s.day]].map(([label,value])=>
    e('div',{className:'exp-stat',key:label},e('small',null,label),e('strong',null,value)))),
  e('form',{className:'exp-buttons',onSubmit:register},
    e('input',{value:name,onChange:event=>Name(event.target.value),required:true,minLength:3,maxLength:24,'aria-label':'Kaynak profil adı',placeholder:'Profil adı'}),
    e('button',{type:'submit'},s.resourceProfile?'Profil adını kaydet':'Yerel profil oluştur')),
  e('div',{className:'exp-buttons'},
    e('button',{onClick:download},'Kaydı indir'),
    e('label',{className:'save-import'},'Kayıt dosyası',e('input',{type:'file',accept:'.json,application/json',onChange:upload,'aria-label':'Kayıt dosyası yükle'})),
    e('button',{onClick:goAccount},'Çevrimiçi hesap')));
}
