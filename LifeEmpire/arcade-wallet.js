export const dailyTokens=500;
export const medals=[
 ['bronze','Bronz Yıldız','★',1000],
 ['silver','Gümüş Taç','♛',2000],
 ['gold','Altın Zirve','◆',4000],
];
export const arcadeWallet=s=>s.arcade||{tokens:0,grantDay:0,medals:[],history:[]};
export function claimTokens(s){
 const a=arcadeWallet(s);
 if(!a.adult||a.grantDay>=s.day)return s;
 return {...s,arcade:{...a,tokens:a.tokens+dailyTokens,grantDay:s.day}};
}
export function pickMedal(s,id){
 const a=arcadeWallet(s);
 const medal=medals.find(([key])=>key===id);
 if(!a.adult||!medal)return s;
 const owned=a.medals.includes(id);
 if(!owned&&a.tokens<medal[3])return s;
 return {...s,arcade:{...a,tokens:a.tokens-(owned?0:medal[3]),equipped:id,medals:owned?a.medals:[...a.medals,id]}};
}
