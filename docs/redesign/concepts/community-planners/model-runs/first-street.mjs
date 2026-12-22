// MG1 model search, with the budget: plots C1, D1 and E1 are sloping ground and each takes one spare coin; slopeMax is the number of spare coins.
// MG1 model search. cols 0..4 W->E, rows 0..3 N->S (row 3 beside the Port Road).
const SOFT=new Set(['0,0','0,1','1,0']); const BUS=[2,1];
const plots=[];for(let r=0;r<4;r++)for(let c=0;c<5;c++){const k=c+','+r;if(SOFT.has(k)||(c===BUS[0]&&r===BUS[1]))continue;plots.push([c,r]);}
const d=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);
const P=JSON.parse(process.argv[2]||'{}');
const slopeMax=P.slopeMax??2; const SLOPE=p=>p[1]===0;
const amirGlad=P.amirGlad??5, amirOk=P.amirOk??3, joyShop=P.joyShop??1, tGlad=P.tGlad??3,tOk=P.tOk??5, wGlad=P.wGlad??2, joyFar=P.joyFar??3;
let best=0,allGlad=0,noUnhappy=0,hist={},ex={};
const n=plots.length;
function moods(shop,school,doc,W,N,H,T,cust){
  const m={};
  const w1=d(W,doc),w2=d(W,shop); m.W=(w1<=wGlad&&w2<=wGlad)?2:(w1<=4&&w2<=4)?1:0;
  const ns=d(N,school); m.N=school[1]===3?0:(ns<=2?2:ns<=4?1:0);
  m.A=cust>=amirGlad?2:cust>=amirOk?1:0;
  const hs=d(H,school); m.H=(H[1]!==3&&hs>=joyFar&&d(H,shop)>joyShop)?2:(H[1]!==3&&hs>=2)?1:0;
  const t=Math.max(d(T,school),d(T,shop),d(T,BUS)); m.T=t<=tGlad?2:t<=tOk?1:0;
  return m;}
for(let a=0;a<n;a++)for(let b=0;b<n;b++){if(b===a)continue;for(let c=0;c<n;c++){if(c===a||c===b)continue;
 for(let w=0;w<n;w++){if(w===a||w===b||w===c)continue;for(let nn=0;nn<n;nn++){if([a,b,c,w].includes(nn))continue;
 for(let h=0;h<n;h++){if([a,b,c,w,nn].includes(h))continue;for(let t=0;t<n;t++){if([a,b,c,w,nn,h].includes(t))continue;
  const sl=[a,b,c,w,nn,h,t].filter(i=>SLOPE(plots[i])).length; if(sl>slopeMax)continue;
  const shop=plots[a]; let cust=0; for(const x of [w,nn,h,t]) if(d(plots[x],shop)<=2)cust++;
  let free=0,freeS=0; for(let i=0;i<n;i++){if([a,b,c,w,nn,h,t].includes(i))continue; if(d(plots[i],shop)<=2){if(SLOPE(plots[i]))freeS++;else free++;}}
  cust+=Math.min(3,free+Math.min(freeS,slopeMax-sl));
  const m=moods(shop,plots[b],plots[c],plots[w],plots[nn],plots[h],plots[t],cust);
  const v=Object.values(m); if(v.includes(0))continue; noUnhappy++;
  const g=v.filter(x=>x===2).length; hist[g]=(hist[g]||0)+1; const key=g+':'+Object.entries(m).filter(e=>e[1]===2).map(e=>e[0]).join('');
  if(!ex[key])ex[key]={n:0,eg:{shop,school:plots[b],doc:plots[c],W:plots[w],N:plots[nn],H:plots[h],T:plots[t]}}; ex[key].n++;
 }}}}}}
console.log('noUnhappy',noUnhappy,'hist',hist); for(const k of Object.keys(ex).sort())console.log(k,ex[k].n,JSON.stringify(ex[k].eg));
