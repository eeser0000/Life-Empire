const titles=[
 'Mahalle yol kaplaması','Atık ayrıştırma merkezi','Kent botanik parkı','Mahalle kütüphanesi','Okul kantini işletmesi',
 'Soğuk zincir deposu','Çatı güneş paneli kurulumu','Veri merkezi işletmesi','Otomotiv montaj hattı','Ambalaj üretim tesisi',
 'Kırsal su deposu','Nehir geçiş köprüsü','Demiryolu bakım deposu','Hava hangarı bakımı','Kamu hastanesi lojistiği',
 'Kent tramvay peronu','Elektrikli otobüs garajı','Karayolu tüneli bakımı','Yük iskelesi işletmesi','Açık deniz rüzgâr tesisi',
 'Kıyı arıtma tesisi','Sulama kanalı yapımı','Şehir fiber omurgası','Liman gümrük deposu','Afet lojistik merkezi',
 'Ankara kongre merkezi','Tarihi liman yenilemesi','Tahıl silosu işletmesi','Orman yangını helikopter üssü','Kent atletizm kompleksi',
 'Rotterdam dağıtım limanı','Singapur lojistik merkezi','Almanya elektrik tesisi','Ege marina işletmesi','Fransa tren terminali',
 'Norveç balık çiftliği','İspanya meyve serası','Japonya robotik tesisi','Güney Kore çip deposu','İtalya mermer atölyesi',
 'Uluslararası havalimanı genişlemesi','Denizaltı demiryolu geçişi','Güneş enerjisi vadisi','Çöl kuru limanı','Akıllı yük aktarma merkezi',
 'Körfez konut altyapısı','Şehir spor salonu işletmesi','Kıyı lojistik ofisleri','İleri montaj kampüsü','Boğaz bağlantı hattı',
];
const tailArt=['club-7','club-13','club-4','study-16','mega-0'];
export const extraTenders=titles.map((name,i)=>{
 const type=i<5?'Yerel':i<10?'Ticari':i<30?'Kamu':i<40?'Uluslararası':'Premium';
 const premium=type==='Premium';
 const cost=premium?52000000+(i-40)*19000000:180000+i*i*9500;
 return {name,type,cost,reward:Math.round(cost*(premium?.30:.075)),
  days:Math.min(90,7+i*2),xp:Math.floor(i*i/2),company:i>=5,premium,
  ...(premium?{development:2+Math.floor((i-40)/3)}:{}),
  passport:type==='Uluslararası',
  tile:i<45?'tender-'+i:tailArt[i-45]};
});
