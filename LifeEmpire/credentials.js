export const credentialBenefits={
 privateFlightOps:'Uçak biletlerinde %6 indirim',
 sailingOps:'Tekne kiralama gelirine %8 artış',
 buildingOps:'Emlak kira gelirine %5 artış',
 fleetPlanner:'Kara yolu biletlerinde %4 indirim',
 foodProduction:'Tarım ve hayvancılık projelerinde %4 üretim geliri',
 costControl:'Holding projelerinde %3 malzeme tasarrufu',
 hospitalityOps:'Seyahat sonrası +2 XP',
 industrialPlanning:'Fabrika projelerinde %5 üretim geliri',
 marineFreight:'Deniz yolu biletlerinde %7 indirim',
 eventSales:'İşletme siparişlerinde %5 ek tahsilat',
};
const fare={air:['privateFlightOps',.94],road:['fleetPlanner',.96],sea:['marineFreight',.93]};
export const fareFactor=(s,mode)=>s.licenses?.[fare[mode]?.[0]]?fare[mode][1]:1;
export const rentFactor=(s,asset)=>asset.kind==='boat'&&s.licenses?.sailingOps?1.08:asset.page==='Emlak'&&s.licenses?.buildingOps?1.05:1;
const previousProductionFactor=(s,p)=>p.category==='Fabrika'&&s.licenses?.industrialPlanning?1.05:
 ['Tarım','Hayvancılık'].includes(p.category)&&s.licenses?.foodProduction?1.04:1;

const investmentBenefits={
 business:[.06,['Küçük işletme','Hizmet','Holding']],
 accounting:[.04,['Plaza','Holding']],
 hygiene:[.05,['Küçük işletme','Hizmet']],
 driver:[.03,['Kara','Ulaşım']],
 motor:[.03,['Lojistik']],
 srcBus:[.06,['Ulaşım']],
 srcTruck:[.06,['Kara','Lojistik']],
 captain:[.06,['Deniz']],
 pilot:[.06,['Hava']],
 marineFreight:[.04,['Deniz']],
 hospitalityOps:[.04,['Hizmet']],
 fleetPlanner:[.04,['Kara','Lojistik']],
};
export function investmentCredentialText(id){
 const benefit=investmentBenefits[id];
 return benefit?benefit[1].join(', ')+' yatırımlarına +%'+Math.round(benefit[0]*100)+' brüt gelir':'';
}
export const productionFactor=(s,p)=>previousProductionFactor(s,p)+Object.entries(investmentBenefits)
 .reduce((extra,[id,[rate,categories]])=>extra+(s.licenses?.[id]&&categories.includes(p.category)?rate:0),0);
