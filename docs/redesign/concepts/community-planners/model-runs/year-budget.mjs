// Level 3 with the budget. The tin gains 3 coins in spring, 2 in summer and 1 in autumn; unspent coins stay in the tin.
// Prices: sorting shed 3, bus stop 3, wind mast 3, compost corner 1, bike dock 2, sun roofs 2. One upgrade is built in each season.
const PRICE={shed:3,compost:1,bus:3,bike:2,wind:3,sun:2}, IN=[3,2,1];
const TOUCH={shed:'wilf',bus:'halima',wind:'marta'}, SPEAK={bins:'wilf',cars:'marta',power:'halima'};
function lvl(seq,season){const age=id=>{const i=seq.indexOf(id);return i<0||i+1>season?-1:season-(i+1);};
  const power=Math.min(2,(age('wind')>=0?2:0)+(age('sun')>=1?2:age('sun')===0?1:0));
  const bins=Math.min(2,(age('shed')>=0?2:0)+(age('compost')>=1?2:age('compost')===0?1:0));
  const cars=Math.min(2,(age('bus')>=0?2:0)+(age('bike')>=1&&power>=1?2:age('bike')>=0?1:0));
  return {bins,cars,power};}
function afford(seq){let tin=0;for(let i=0;i<3;i++){tin+=IN[i];if(PRICE[seq[i]]>tin)return false;tin-=PRICE[seq[i]];}return tin;}
const ids=Object.keys(PRICE);let n=0,ok=0,fine=0,sets={},clean=0,stuck=0;
for(const a of ids)for(const b of ids)for(const c of ids){if(a===b||b===c||a===c)continue;n++;const left=afford([a,b,c]);if(left===false)continue;ok++;
  const w=lvl([a,b,c],4);if(w.bins===2&&w.cars===2&&w.power===2){fine++;const k=[a,b,c].slice().sort().join('+');sets[k]=(sets[k]||0)+1;if(![a,b,c].some(x=>TOUCH[x]))clean++;}}
console.log(n,'orders;',ok,'fit the tin;',fine,'of those end with all three fine;',clean,'with nobody touched');console.log(sets);
// is there always something the tin can pay for in each season?
for(const a of ids){if(PRICE[a]>3)continue;for(const b of ids){if(b===a)continue;let tin=3-PRICE[a]+2;if(PRICE[b]>tin)continue;tin=tin-PRICE[b]+1;if(!ids.some(c=>c!==a&&c!==b&&PRICE[c]<=tin))stuck++;}}
console.log('pairs after which autumn can pay for nothing:',stuck);
const moods=seq=>{const w=lvl(seq,4),m={};for(const k in SPEAK)m[SPEAK[k]]=w[k];for(const u of seq)if(TOUCH[u])m[TOUCH[u]]=Math.min(m[TOUCH[u]],1);return m;};
for(const s of [['compost','sun','bike'],['bus','sun','compost'],['compost','wind','bike'],['wind','bike','compost'],['shed','sun','compost'],['shed','bus','wind']])
  console.log(s.join('>'),'left',afford(s),[1,2,3,4].map(t=>JSON.stringify(lvl(s,t))).join(' '),JSON.stringify(moods(s)));
