const P=['bench','play','stall','garden','bikes'];const owner={bench:'wilf',play:'twins',stall:'amir',garden:'halima',bikes:'tovi'};
function moods(a){const m={};for(const p of P){const i=a.indexOf(p);m[p]=i<0?1:2;}
 const adj=(x,y)=>{const i=a.indexOf(x),j=a.indexOf(y);return i>=0&&j>=0&&Math.abs(i-j)===1;};
 for(const p of ['stall','bikes']){const i=a.indexOf(p);if(i===1||i===2)m[p]=1;}
 if(adj('play','garden'))m.garden=0; if(adj('play','bikes'))m.play=0; return m;}
function perms(arr,k){if(k===0)return[[]];const o=[];arr.forEach((x,i)=>{for(const r of perms(arr.filter((_,j)=>j!==i),k-1))o.push([x,...r]);});return o;}
let best={};for(const a of perms(P,4)){const m=moods(a);const v=Object.values(m);if(v.includes(0))continue;const w=P.find(p=>!a.includes(p));const g=v.filter(x=>x===2).length;if(!best[w]||g>best[w].g)best[w]={g,a};}
console.log(best);
// Florence progression
function forW(cards,cur){let bestA=null,bs=null;const slots=[0,1,2,3];
 const pieces=cards;const all=perms([0,1,2,3],pieces.length);
 for(const pl of all){const a=[null,null,null,null];pieces.forEach((p,i)=>a[pl[i]]=p);const m=moods(a);if(pieces.some(p=>m[p]===0))continue;
  const g=pieces.filter(p=>m[p]===2).length;const mv=pieces.filter(p=>cur.indexOf(p)>=0&&cur.indexOf(p)!==a.indexOf(p)).length;const s=[-g,mv,...pl];
  if(!bs||s.join()<bs.join()&&false){} if(!bs||cmp(s,bs)<0){bs=s;bestA=a;}}return bestA;}
function cmp(x,y){for(let i=0;i<x.length;i++){if(x[i]!==y[i])return x[i]-y[i];}return 0;}
for(const order of [['play','garden','stall','bench'],['bench','stall','bikes','play'],['play','bikes','stall','garden'],['garden','play','bikes','stall']]){let cur=[null,null,null,null];const out=[];for(let i=1;i<=order.length;i++){cur=forW(order.slice(0,i),cur);out.push(JSON.stringify(cur));}console.log(order.join('>'),out.join(' -> '));}
