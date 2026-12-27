// Mars Farm: the director's prototype of the growing model and of Dibber's step-by-step learning.
// It is not part of any game. It exists to show that the results the briefs ask for can come out of one small honest model.
// Run it with:  node model-prototype.mjs
// The builder of the dome writes dome/grow-model.js and dome/dibber-brain.js from DIRECTION.md section 3 and may start from this file.
// What it showed on 22 December 2026 is written in DIRECTION.md section 3 ("What the prototype showed").
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const CROPS={tomato:{w:2,l:3,h:3,f:2}, lettuce:{w:3,l:2,h:1,f:1}, potato:{w:1,l:2,h:2,f:3}};
function grow(s, crop='tomato'){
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
  const days= early?8: 30-2*H-2*L;
  return {health,count,size,kg,good,water,height,days};
}
const KEYS=['thin','W','F','L','H','early','lampHigh']; const MAX={thin:2,W:4,F:4,L:4,H:4,early:1,lampHigh:1};
function nbrs(s){const o=[];for(const k of KEYS){for(const d of [1,-1]){const v=s[k]+d;if(v>=0&&v<=MAX[k])o.push([{...s,[k]:v},k,d]);}}return o;}
function climb(start,score,crop='tomato'){let s={...start},path=[];for(let i=0;i<20;i++){let b=null,bv=score(grow(s,crop))+1e-9,bk;for(const [n,k,d] of nbrs(s)){const v=score(grow(n,crop));if(v>bv){bv=v;b=n;bk=k+(d>0?'+':'-');}}if(!b)break;s=b;path.push(bk);}return {s,path,o:grow(s,crop)};}
function all(){const o=[];for(let W=0;W<5;W++)for(let L=0;L<5;L++)for(let H=0;H<5;H++)for(let F=0;F<5;F++)for(let thin=0;thin<3;thin++)for(let early=0;early<2;early++)for(let lampHigh=0;lampHigh<2;lampHigh++)o.push({W,L,H,F,thin,early,lampHigh});return o;}
function best(score,crop='tomato'){let bs=-1e9;for(const s of all()){const v=score(grow(s,crop));if(v>bs)bs=v;}return bs;}
const start={W:2,L:3,H:3,F:2,thin:0,early:0,lampHigh:0};
const single={size:o=>o.size, height:o=>o.height, speed:o=>-o.days, water:o=>-o.water};
for(const k in single){const r=climb(start,single[k]);console.log(k,r.path.join(' '),JSON.stringify(r.s),JSON.stringify(r.o));}
// a clumsy start too
const starts=[start,{W:3,L:2,H:2,F:1,thin:0,early:0,lampHigh:0},{W:1,L:4,H:4,F:3,thin:0,early:0,lampHigh:0}];
function measures(o,tank){const left=tank-o.water;return {P:Math.min(10,o.kg*10/16),G:o.good,Wm:clamp(left/tank*10,0,10),Hm:o.health,left};}
const rule=(b,tank)=>o=>{const m=measures(o,tank);return (o.water>tank?-1000:0)+b[0]*m.P+b[1]*m.G+b[2]*m.Wm+b[3]*m.Hm;};
const line=45;
for(const tank of [60,100]){let ok=[],mis=0,n=0;for(let a=0;a<=8;a++)for(let b=0;a+b<=8;b++)for(let c=0;a+b+c<=8;c++){const d=8-a-b-c;n++;const sc=rule([a,b,c,d],tank);let allsame=true,res=[];for(const st of starts){const r=climb(st,sc);if(Math.abs(sc(r.o)-best(sc))>1e-6)allsame=false;res.push(r);}if(!allsame)mis++;const o=res[0].o;if(o.kg>=10&&o.good>=7&&tank-o.water>=line&&o.health>=6)ok.push(''+a+b+c+d);}
console.log('tank',tank,'splits',n,'greedy != best in',mis,'all-tick(from ideal start):',ok.length,ok.join(' '));}
for(const b of [[8,0,0,0],[0,8,0,0],[0,0,8,0],[0,0,0,8],[2,2,2,2],[2,2,3,1],[4,2,1,1]]){const r=climb(start,rule(b,60));console.log(b.join(''),r.path.join(' '),'kg',r.o.kg,'good',r.o.good,'left',60-r.o.water,'health',r.o.health);}
// dome of three racks, plates
function dome(b,tankPerRack,borrow){let tot=0,used=0,minH=10,port=0;for(const crop of ['tomato','lettuce','potato']){const c=CROPS[crop];const st={W:c.w,L:c.l,H:c.h,F:c.f,thin:0,early:0,lampHigh:0};const sc=borrow?(o=>{const m=measures(o,tankPerRack);return b[0]*m.P+b[1]*m.G+b[2]*10+b[3]*m.Hm;}):rule(b,tankPerRack);const r=climb(st,sc,crop);tot+=r.o.kg;used+=r.o.water;minH=Math.min(minH,r.o.health);port+=r.o.kg*(r.o.good>=5?1:r.o.good>=2?0.5:0.25);}
return {kg:tot,used,minH,plates:Math.min(12,Math.floor(port*0.4))};}
console.log('dome 2231 scarce',dome([2,2,3,1],60,false),'borrow',dome([2,2,3,1],60,true));
console.log('dome 2222 scarce',dome([2,2,2,2],60,false),'dome 8000',dome([8,0,0,0],60,false));
// giant rule in dome
{let port=0;for(const crop of ['tomato','lettuce','potato']){const c=CROPS[crop];const st={W:c.w,L:c.l,H:c.h,F:c.f,thin:0,early:0,lampHigh:0};const r=climb(st,o=>o.size,crop);port+=r.o.kg*(r.o.good>=5?1:r.o.good>=2?0.5:0.25);console.log(crop,r.path.join(' '),r.o);}console.log('giant plates',Math.floor(port*0.4));}
