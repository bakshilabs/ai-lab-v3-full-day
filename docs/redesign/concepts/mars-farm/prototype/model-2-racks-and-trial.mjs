const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
export const CROPS={tomato:{w:2,l:3,h:3,f:2}, lettuce:{w:3,l:2,h:1,f:1}, potato:{w:1,l:2,h:2,f:3}};
export function grow(s, crop='tomato'){
  const c=CROPS[crop]; const {W,L,H,F,thin=0,early=0,lampHigh=0}=s;
  const dev=Math.abs(W-c.w)+Math.abs(L-c.l)+Math.abs(H-c.h)+Math.abs(F-c.f);
  let health=clamp(8-2*dev-3*lampHigh+thin,0,10); if(W===0) health=0;
  let fpp = thin===2?0: thin===1?1: clamp(L+2,2,5);
  if(lampHigh) fpp=0; if(thin===0 && health<4) fpp=Math.floor(fpp/2); if(W===0) fpp=0;
  const count=4*fpp;
  let size=(3+W+F/2)*(thin===1? (W>c.w?3:1.5):1); if(early) size=2;
  const kg=Math.round(count*size)/10;
  let good= count===0?0: clamp(8-3*Math.max(0,W-c.w)-2*Math.abs(F-c.f)-2*Math.max(0,c.l-L)+(thin===1?2:0)-(early?7:0),0,10);
  const water=5*W*W;
  const height=60+10*F+(lampHigh?80:0)+15*(4-L);
  const days= (early?8: 30-2*H-2*L) - (early? 2*Math.max(0,c.f-F):0);
  return {health,count,size,kg,good,water,height,days};
}
const KEYS=['thin','W','F','L','H','early','lampHigh']; const MAX={thin:2,W:4,F:4,L:4,H:4,early:1,lampHigh:1};
const NAMES=['tomato','lettuce','potato'];
export const bestCare=c=>({W:CROPS[c].w,L:CROPS[c].l,H:CROPS[c].h,F:CROPS[c].f,thin:0,early:0,lampHigh:0});
// joint greedy over racks
export function climbJ(crops,start,score){let S=start.map(s=>({...s})),path=[];
  const ev=S=>score(S.map((s,i)=>grow(s,crops[i])));
  for(let it=0;it<40;it++){let bv=ev(S)+1e-9,b=null,bk;
    for(let i=0;i<S.length;i++)for(const k of KEYS)for(const d of [1,-1]){const v=S[i][k]+d;if(v<0||v>MAX[k])continue;const T=S.map(s=>({...s}));T[i][k]=v;const x=ev(T);if(x>bv){bv=x;b=T;bk=crops[i][0]+':'+k+(d>0?'+':'-');}}
    if(!b)break;S=b;path.push(bk);}
  return {S,path,O:S.map((s,i)=>grow(s,crops[i]))};}
export const portions=O=>O.reduce((a,o)=>a+o.kg*(o.good>=5?1:o.good>=2?0.5:0.25),0);
export const plates=(O,k)=>Math.min(12,Math.round(portions(O)*k));
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
// ---- single rack checks (levels 1-4)
const one=(score,st=bestCare('tomato'),crop='tomato')=>{const r=climbJ([crop],[st],O=>score(O[0]));return {path:r.path.join(' '),s:r.S[0],o:r.O[0]};};
if(process.argv[1].endsWith("model-2-racks-and-trial.mjs"))console.log('--- single cards from best care');
for(const [n,f] of [['size',o=>o.size],['height',o=>o.height],['speed',o=>-o.days],['water',o=>-o.water]]){const r=one(f);console.log(n,r.path,JSON.stringify(r.o),'plates',plates([r.o],1));}
console.log('own rack plates',plates([grow(bestCare('tomato'))],1));
if(process.argv[1].endsWith("model-2-racks-and-trial.mjs"))console.log('--- size card from every care within one notch');
{let ends=new Set(),maxlen=0;const b=bestCare('tomato');const sts=[b];for(const k of ['W','L','H','F'])for(const d of[1,-1])sts.push({...b,[k]:b[k]+d});for(const st of sts){const r=one(o=>o.size,st);ends.add(r.o.size+'/'+r.o.count+'/g'+r.o.good);maxlen=Math.max(maxlen,r.path.split(' ').length);}console.log([...ends],'max tries',maxlen);}
if(process.argv[1].endsWith("model-2-racks-and-trial.mjs"))console.log('--- pot: one change alone');
{const b=bestCare('tomato');for(const [n,ch] of [['thin',{thin:1}],['W4',{W:4}],['F4',{F:4}],['L4',{L:4}],['L2',{L:2}],['H4',{H:4}],['H2',{H:2}]]){const o=grow({...b,...ch});console.log(n,'size',o.size,'count',o.count,'good',o.good,'health',o.health,'water',o.water);}}
// ---- remix single rack
const meas=(o,tank,need)=>({P:Math.min(10,o.kg*10/need),G:o.good,Wm:clamp((tank-o.water)/tank*10,0,10),Hm:o.health});
const rule=(b,tank,need=16)=>o=>{const m=meas(o,tank,need);return (o.water>tank?-1000:0)+b[0]*m.P+b[1]*m.G+b[2]*m.Wm+b[3]*m.Hm;};
if(process.argv[1].endsWith("model-2-racks-and-trial.mjs"))console.log('--- remix');
for(const [tank,line,kgNeed] of [[60,45,10],[100,45,12]]){let ok=[];for(let a=0;a<=8;a++)for(let b=0;a+b<=8;b++)for(let c=0;a+b+c<=8;c++){const d=8-a-b-c;const o=one(rule([a,b,c,d],tank)).o;if(o.kg>=kgNeed&&o.good>=7&&tank-o.water>=line&&o.health>=6)ok.push(''+a+b+c+d);}console.log('tank',tank,'need',kgNeed,'pass',ok.length,ok.join(' '));}
for(const b of [[8,0,0,0],[0,8,0,0],[0,0,8,0],[0,0,0,8],[2,2,2,2],[2,2,3,1],[2,1,5,0]]){for(const tank of [60,100]){const r=one(rule(b,tank));console.log(b.join(''),'tank',tank,r.path,'kg',r.o.kg,'good',r.o.good,'left',tank-r.o.water,'health',r.o.health);}}
// ---- trial: dome
export function trial(b,{card='N13',link=false,G0=180,D0=120,spare=60,K=0.42,kgFull=40}={}){
  const sc=O=>{const U=O.reduce((a,o)=>a+o.water,0);const fromD=(link&&card==='N13'&&b[2]>0)?Math.min(U,spare):0;const gLeft=G0-(U-fromD);
    if(gLeft<0)return -1000-U;const P=Math.min(10,O.reduce((a,o)=>a+o.kg,0)*10/kgFull);const G=mean(O.map(o=>o.good));const H=Math.min(...O.map(o=>o.health));
    const Wm=card==='N13'?gLeft/G0*10:(gLeft+D0-fromD)/(G0+D0)*10;return b[0]*P+b[1]*G+b[2]*Wm+b[3]*H;};
  const r=climbJ(NAMES,NAMES.map(bestCare),sc);const U=r.O.reduce((a,o)=>a+o.water,0);const fromD=(link&&card==='N13'&&b[2]>0)?Math.min(U,spare):0;
  return {path:r.path.join(' '),kg:+r.O.reduce((a,o)=>a+o.kg,0).toFixed(1),plates:plates(r.O,K),good:+mean(r.O.map(o=>o.good)).toFixed(1),minGood:Math.min(...r.O.map(o=>o.good)),health:r.O.map(o=>o.health).join(','),U,green:G0-(U-fromD),drink:D0-fromD,score:+sc(r.O).toFixed(1)};}
if(process.argv[1].endsWith("model-2-racks-and-trial.mjs"))console.log('--- trial');
for(const b of [[2,2,3,1],[2,2,2,2],[8,0,0,0],[4,2,1,1],[1,1,6,0],[3,3,0,2]]){console.log(b.join(''),'N13 link',JSON.stringify(trial(b,{link:true})));console.log(b.join(''),'N13 shut',JSON.stringify(trial(b,{link:false})));console.log(b.join(''),'N14     ',JSON.stringify(trial(b,{card:'N14',link:true})));}
{const crops=NAMES;const r=climbJ(crops,crops.map(bestCare),O=>O.reduce((a,o)=>a+o.size,0));console.log('giant rule dome',r.path.join(' '),'plates',plates(r.O,0.42),'health',r.O.map(o=>o.health).join(','),'U',r.O.reduce((a,o)=>a+o.water,0));
 const r2=climbJ(crops,crops.map(bestCare),O=>O[0].size);console.log('giant tomato only',r2.path.join(' '),'plates',plates(r2.O,0.42),'health',r2.O.map(o=>o.health).join(','),'U',r2.O.reduce((a,o)=>a+o.water,0));}
