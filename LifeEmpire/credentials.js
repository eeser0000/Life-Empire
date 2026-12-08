export const credentialBenefits={
 privateFlightOps:'Uçak biletlerinde %6 indirim',
 sailingOps:'Tekne kiralama gelirine %8 artış',
 buildingOps:'Emlak kira gelirine %5 artış',
 fleetPlanner:'Kara yolu biletlerinde %4 indirim',
 foodProduction:'Tarım ve hayvancılık projelerinde %4 üretim geliri',
 costControl:'Holding projelerinde %3 malzeme tasarrufu',
 hospitalityOps:'Seyahat sonrası +2 mutluluk',
 industrialPlanning:'Fabrika projelerinde %5 üretim geliri',
 marineFreight:'Deniz yolu biletlerinde %7 indirim',
 eventSales:'İşletme siparişlerinde %5 ek tahsilat',
};
const fare={air:['privateFlightOps',.94],road:['fleetPlanner',.96],sea:['marineFreight',.93]};
export const fareFactor=(s,mode)=>s.licenses?.[fare[mode]?.[0]]?fare[mode][1]:1;
export const rentFactor=(s,asset)=>asset.kind==='boat'&&s.licenses?.sailingOps?1.08:asset.page==='Emlak'&&s.licenses?.buildingOps?1.05:1;
export const productionFactor=(s,p)=>p.category==='Fabrika'&&s.licenses?.industrialPlanning?1.05:
 ['Tarım','Hayvancılık'].includes(p.category)&&s.licenses?.foodProduction?1.04:1;
