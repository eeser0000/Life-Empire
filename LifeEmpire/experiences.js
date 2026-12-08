import {economy} from './cycle.js';
export const photos = {
  'Ana Sayfa': 33, 'Yaşam': 30, 'Reklam Ver': 28, 'Devam Eden İnşaatlar': 26, 'Şirketlerim': 26, 'Yatırımlar': 35,
  'Emlak': 25, 'Araçlar': 17, 'Eğitim & Ehliyet': 29, 'Seyahat': 22,
  'Türkiye Haritası': 21, 'Telefon': 8, 'Ayarlar': 31, 'Banka': 18, 'Borsa': 19,
  'Market': 20, 'Spor': 12, 'Kulüpler': 15, 'İhaleler': 23, 'Dünya': 24,
  'Bildirimler': 32, 'Mesajlar': 28,
};

export const meals = [
  { name:'Mercimek çorbası', cost:85, hunger:16, happy:2, photo:0 },
  { name:'Tavuk dürüm', cost:145, hunger:27, happy:4, photo:1 },
  { name:'Köfte ve pilav', cost:235, hunger:39, happy:7, photo:2 },
  { name:'Cheeseburger', cost:210, hunger:34, happy:9, photo:3 },
  { name:'Serpme kahvaltı', cost:285, hunger:44, happy:10, photo:4 },
  { name:'Izgara somon', cost:360, hunger:47, happy:8, photo:5 },
  { name:'Meyveli yoğurt', cost:95, hunger:17, happy:5, photo:6 },
  { name:'Kıymalı pide', cost:195, hunger:33, happy:7, photo:7 },
  { name:'Izgara tavuk salatası', cost:185, hunger:30, happy:6, photo:'extra-40' },
  { name:'Sucuklu tost', cost:125, hunger:24, happy:5, photo:'extra-41' },
];

export const sports = [
  { name:'Yürüyüş', cost:0, energy:8, health:4, xp:2, photo:10 },
  { name:'Koşu', cost:0, energy:18, health:8, xp:4, photo:11 },
  { name:'Fitness', cost:150, energy:22, health:9, xp:5, photo:12 },
  { name:'Yüzme', cost:180, energy:20, health:9, xp:5, photo:13 },
  { name:'Bisiklet', cost:110, energy:16, health:7, xp:4, photo:14 },
  { name:'Futbol', cost:100, energy:25, health:10, xp:6, photo:15 },
  { name:'Basketbol', cost:100, energy:22, health:9, xp:5, photo:16 },
  { name:'Duvar tırmanışı', cost:210, energy:28, health:10, xp:7, photo:'extra-37' },
  { name:'Boks', cost:190, energy:25, health:10, xp:6, photo:'extra-38' },
  { name:'Tenis', cost:150, energy:19, health:8, xp:5, photo:'extra-39' },
];

export const starThresholds = [10, 30, 70, 130, 220];
export function starProgress(xp) {
  const count = starThresholds.filter(threshold => xp >= threshold).length;
  return { count, next: starThresholds[count] ?? null };
}

export function priceAt(name, day) {
  const seed = [...name].reduce((sum,char) => sum*31+char.codePointAt(0),0)>>>0;
  const base=130+seed%800;
  const volatile=name.startsWith('LE Coin');
  const variation=Math.sin(day*.19+seed%55)*(volatile?.24:.12)
    +Math.cos(day*.07+seed%23)*(volatile?.17:.08)
    +Math.sin(day*1.14+seed%89)*(volatile?.08:.025);
  const cycle=economy(Math.max(1,day));
  return Math.round(base*(1+variation)*cycle.inflation*(cycle.crisis?.88:1));
}

export function quoteFor(name, day, period) {
  const samples = Array.from({length:49}, (_,i) => priceAt(name,day-period*(1-i/48)));
  const price = samples.at(-1);
  return {
    price, samples, high:Math.max(...samples), low:Math.min(...samples),
    change:(price/samples[0]-1)*100, week:(price/priceAt(name,day-7)-1)*100,
  };
}
