import {grow,CROPS,bestCare,portions} from './model-2-racks-and-trial.mjs';
const NAMES=['tomato','lettuce','potato'];const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const KEYS=['thin','W','F','L','H','early','lampHigh'];
function run(b,cap,G0=180){const MAX={thin:2,W:4,F:4,L:4,H:4,early:1,lampHigh:1,...cap};
 let S=NAMES.map(bestCare).map(s=>{const t={...s};for(const k in cap)t[k]=Math.min(t[k],cap[k]);return t;});
 const sc=S=>{const O=S.map((s,i)=>grow(s,NAMES[i]));const U=O.reduce((a,o)=>a+o.water,0);return b[0]*Math.min(10,O.reduce((a,o)=>a+o.kg,0)/4)+b[1]*mean(O.map(o=>o.good))+b[2]*(G0-U)/G0*10+b[3]*Math.min(...O.map(o=>o.health));};
 const path=[];for(let it=0;it<40;it++){let bv=sc(S)+1e-9,bb=null,bk;for(let i=0;i<3;i++)for(const k of KEYS)for(const d of[1,-1]){const v=S[i][k]+d;if(v<0||v>MAX[k])continue;const T=S.map(s=>({...s}));T[i][k]=v;const x=sc(T);if(x>bv){bv=x;bb=T;bk=NAMES[i][0]+':'+k+(d>0?'+':'-');}}if(!bb)break;S=bb;path.push(bk);}
 const O=S.map((s,i)=>grow(s,NAMES[i]));return {path:path.join(' '),plates:Math.min(12,Math.round(portions(O)*0.42)),kg:O.map(o=>o.kg).join(','),good:O.map(o=>o.good).join(','),health:O.map(o=>o.health).join(','),U:O.reduce((a,o)=>a+o.water,0)};}
for(const [n,cap] of [['none',{}],['L<=2',{L:2}],['L<=1',{L:1}],['H<=1',{H:1}],['F<=1',{F:1}]])for(const b of [[2,2,3,1],[2,2,2,2],[4,2,1,1],[3,1,3,1]])console.log(n,b.join(''),JSON.stringify(run(b,cap)));
