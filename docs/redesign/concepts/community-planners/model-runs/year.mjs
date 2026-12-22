const U={shed:{n:'bins'},compost:{n:'bins'},bus:{n:'cars'},bike:{n:'cars'},sun:{n:'power'},wind:{n:'power'}};
function lvl(seq,season){ // seq: array of 3 ids built in seasons 1..3; season 1..4
  const age=id=>{const i=seq.indexOf(id);return i<0||i+1>season?-1:season-(i+1);};
  const power=Math.min(2,(age('wind')>=0?2:0)+(age('sun')>=1?2:age('sun')===0?1:0));
  const bins=Math.min(2,(age('shed')>=0?2:0)+(age('compost')>=1?2:age('compost')===0?1:0));
  const cars=Math.min(2,(age('bus')>=0?2:0)+(age('bike')>=1&&power>=1?2:age('bike')>=0?1:0));
  return {bins,cars,power};}
const ids=Object.keys(U);let clean=[],allfine=0,n=0;
for(const a of ids)for(const b of ids)for(const c of ids){if(a===b||b===c||a===c)continue;n++;const w=lvl([a,b,c],4);
 if(w.bins===2&&w.cars===2&&w.power===2){allfine++;if(![a,b,c].some(x=>['shed','bus','wind'].includes(x)))clean.push([a,b,c].join('>'));}}
console.log(n,'orders; all three fine in winter:',allfine,'; with no side effect:',clean.length,clean.join('  '));
for(const s of [['compost','sun','bike'],['bike','compost','sun'],['shed','bus','wind'],['sun','bike','compost']])console.log(s.join('>'),[1,2,3,4].map(t=>JSON.stringify(lvl(s,t))).join(' '));
