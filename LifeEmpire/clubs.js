export const venues=[
 {name:'Şehir Stadı',hall:'Şehir Salonu',capacity:14000,cost:480000,tile:'club-0'},
 {name:'Bölge Arenası',hall:'Bölge Spor Salonu',capacity:34000,cost:1450000,tile:'club-1'},
 {name:'İmparatorluk Stadı',hall:'İmparatorluk Arenası',capacity:64000,cost:3900000,tile:'club-2'},
];
export const coaches=[
 {name:'Deniz Koral',bonus:2,wage:2400},
 {name:'Ekin Taner',bonus:4,wage:5900},
 {name:'Sarp Doruk',bonus:7,wage:10500},
];
export const sponsors=[
 {name:'Poyraz Enerji',income:4000,days:24},
 {name:'MaviHat Lojistik',income:6200,days:36},
 {name:'Nova Finans',income:8600,days:48},
];
export function playerProgress(player,season){
 const age=(player.age||25)+Math.max(0,season-(player.joinedSeason||1));
 const decline=Math.max(0,age-30);
 return {...player,age,power:Math.max(40,player.power-decline*2),value:Math.round(player.value*.86**decline),retired:age>=36};
}
export function matchIncome(club,sport){
 const venue=venues[club.venue];
 const capacity=venue?Math.round(venue.capacity*(sport==='basketball'?.4:1)):3000*(club.stadium||1);
 const ticket=club.ticket??60;
 const attendance=Math.round(capacity*Math.max(.25,.92-ticket/700));
 return {attendance,tickets:attendance*ticket,store:club.storePrice?Math.round(attendance*(club.storePrice<180?.055:.025))*club.storePrice:0};
}
