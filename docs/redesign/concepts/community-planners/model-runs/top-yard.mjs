const idx=(c,r)=>r*3+c; let hist={},ex={},nu=0,total=0;
function moods(f){
  let H=0,P=0,four=0; const shade=new Array(9).fill(false);
  for(let r=0;r<3;r++)for(let c=0;c<3;c++){const v=f[idx(c,r)];H+=v;if(v>0)P++;if(v===4)four++;
    if(v>=3&&r>=1)shade[idx(c,r-1)]=true; if(v===4&&r>=2)shade[idx(c,r-2)]=true;}
  let D=0;for(let i=0;i<9;i++)if(f[i]>0&&shade[i])D++;
  // largest sunny green group
  const seen=new Array(9).fill(false);let S=0;
  for(let i=0;i<9;i++){if(seen[i]||f[i]>0||shade[i])continue;let q=[i],n=0;seen[i]=true;while(q.length){const p=q.pop();n++;const c=p%3,r=(p-c)/3;for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){const cc=c+dc,rr=r+dr;if(cc<0||cc>2||rr<0||rr>2)continue;const j=idx(cc,rr);if(seen[j]||f[j]>0||shade[j])continue;seen[j]=true;q.push(j);}}S=Math.max(S,n);}
  const s2=new Array(9).fill(false);let B=0,q=[];for(let r=0;r<3;r++){const j=idx(0,r);if(f[j]===0){s2[j]=true;q.push(j);}}
  while(q.length){const p=q.pop();B++;const c=p%3,r=(p-c)/3;for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){const cc=c+dc,rr=r+dr;if(cc<0||cc>2||rr<0||rr>2)continue;const j=idx(cc,rr);if(s2[j]||f[j]>0)continue;s2[j]=true;q.push(j);}}
  return {list:H>=12?2:H>=10?1:0, doors:P>=6?2:P>=4?1:0, climb:2, play:S>=4?2:S===3?1:0, birds:B>=3?2:B===2?1:0, sun:D===0?2:D===1?1:0, H,P,S,B,D};
}
const f=new Array(9).fill(0);
for(let n=0;n<5**9;n++){let x=n;for(let i=0;i<9;i++){f[i]=x%5;x=(x-f[i])/5;}total++;
  const m=moods(f);const v=[m.list,m.doors,m.climb,m.play,m.birds,m.sun];if(v.includes(0))continue;nu++;
  const names=['list','doors','climb','play','birds','sun'];const g=v.filter(x=>x===2).length;hist[g]=(hist[g]||0)+1;
  const key=g+':'+names.filter((_,i)=>v[i]!==2).join(',');if(!ex[key])ex[key]={n:0,eg:f.join('')};ex[key].n++;}
console.log(total,'noUnhappy',nu,hist);for(const k of Object.keys(ex).sort().reverse().slice(0,14))console.log(k,ex[k].n,ex[k].eg);
console.log('max homes',JSON.stringify(moods([4,4,4,4,4,4,4,4,4])));
console.log(JSON.stringify(moods([3,3,2,0,0,2,0,0,2])), JSON.stringify(moods([2,2,2,2,0,2,0,0,2])), JSON.stringify(moods([4,4,4,0,0,0,0,0,0])));
