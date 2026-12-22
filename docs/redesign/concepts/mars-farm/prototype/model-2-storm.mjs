import {grow,CROPS,bestCare,climbJ,portions} from './model-2-racks-and-trial.mjs';
const NAMES=['tomato','lettuce','potato'];const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const P=JSON.parse(process.argv[2]||'{}');const G0=P.G0??90,D0=P.D0??120,need=P.need??80,K=P.K??0.42,full=P.full??12;
const spare=D0-need;const W=[4,3,2,1];
function state(O,cards){const U=O.reduce((a,o)=>a+o.water,0);const own=cards.includes('N13')&&!cards.includes('N14');
  let fromD= own?Math.min(U,spare):Math.max(0,Math.min(spare,U-G0));const g=G0-(U-fromD);return {U,fromD,g,d:D0-fromD,ok:g>=0};}
const M={N15:(O)=>Math.min(10,portions(O)*K/full*10),N6:O=>mean(O.map(o=>o.good)),N14:(O,s)=>(s.g+s.d)/(G0+D0)*10,N16:O=>Math.min(...O.map(o=>o.health)),
 N9:O=>O[0].size/27*10,N10:O=>Math.max(...O.map(o=>o.height))/240*10,N11:O=>mean(O.map(o=>(30-o.days)/26*10)),N13:(O,s)=>s.g/G0*10};
export function storm(cards){const sc=O=>{const s=state(O,cards);if(!s.ok)return -1000-s.U;return cards.reduce((a,c,i)=>a+(c?W[i]*M[c](O,s):0),0);};
  const st=P.start?NAMES.map(()=>({W:P.start[0],L:P.start[1],H:P.start[2],F:P.start[3],thin:0,early:0,lampHigh:0})):NAMES.map(bestCare);const r=climbJ(NAMES,st,sc);const s=state(r.O,cards);const pl=Math.min(12,Math.round(portions(r.O)*K*12/full));
  const res={plates:pl,good:+mean(r.O.map(o=>o.good)).toFixed(1),g:s.g,d:s.d,health:Math.min(...r.O.map(o=>o.health)),path:r.path.join(' '),size:r.O[0].size,tall:Math.max(...r.O.map(o=>o.height)),days:r.O.map(o=>o.days).join(',')};
  res.marks=[pl>=12?'T':pl>=8?'-':'x', res.good>=7?'T':res.good>=4?'-':'x', (s.d>=(P.dline??D0)&&s.g>=(P.gline??1))?'T':(s.d>need?'-':'x'), res.health>=6?'T':res.health>=4?'-':'x'].join('');return res;}
const perms=a=>a.length<=1?[a]:a.flatMap((x,i)=>perms([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
if(process.argv[3]!=='q'){
console.log('params',G0,D0,need,K,full);
const tally={};for(const p of perms(['N15','N6','N14','N16'])){const r=storm(p);console.log(p.join(' '),r.marks,r.plates,r.good,'g',r.g,'d',r.d,'h',r.health,r.path);}
for(const c of [['N15','N6','N13','N16'],['N13','N15','N6','N16'],['N9','N15','N6','N14'],['N15','N9','N6','N14'],['N15','N6','N14','N9'],['N10','N15','N6','N14'],['N15','N10','N14','N16'],['N11','N15','N6','N14'],['N15','N11','N14','N16'],['N9'],['N10'],['N11'],['N13'],['N15'],['N14'],['N6'],['N16'],['N9','N10','N11','N13']]){const r=storm(c);console.log(c.join(' '),'|',r.marks,r.plates,r.good,'g',r.g,'d',r.d,'h',r.health,'size',r.size,'tall',r.tall,'days',r.days,r.path);}
// all 1680 ordered sets of four
const all=['N15','N6','N14','N16','N9','N10','N11','N13'];let n=0,ok=0,okNeed=0;const mind=[];for(const a of all)for(const b of all)for(const c of all)for(const d of all){if(new Set([a,b,c,d]).size<4)continue;n++;const r=storm([a,b,c,d]);mind.push(r.d);if(r.marks==='TTTT'){ok++;}}
console.log('ordered sets',n,'four ticks',ok,'min drink',Math.min(...mind));}
