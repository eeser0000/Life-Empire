const blocked=/^(?:amk|aq|mk|siktir(?:in)?|sikeyim|orospu(?:nun|yu|lar)?|piç(?:ler)?|yarrak|göt(?:ünü|ler)?|oç)$/u;
export function filterChat(text){
 return text.normalize('NFC').replace(/[\p{L}\p{N}]+/gu,word=>{
   const normalized=word.toLocaleLowerCase('tr').replaceAll('ı','i');
   return blocked.test(normalized)?'•'.repeat(Math.min(word.length,8)):word;
 });
}
