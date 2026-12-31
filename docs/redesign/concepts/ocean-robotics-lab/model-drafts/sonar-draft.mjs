export const H = [
 [1,1,1,1,1,2,2,2,2,2],
 [1,1,4,1,1,2,2,3,3,2],
 [1,4,0,4,1,2,2,3,3,2],
 [1,1,4,1,1,1,2,2,2,2],
 [1,1,1,1,6,1,6,1,1,1],
 [1,1,1,1,1,1,1,1,1,1],
 [2,2,1,1,1,1,1,6,6,1],
 [2,2,2,1,1,1,6,2,2,5],
 [2,2,2,1,1,1,1,2,2,1],
 [2,2,2,1,1,1,1,1,1,1]];
const line = (side, x, y) => { const o = []; if (side==='N') for (let j=0;j<y;j++) o.push(H[j][x]); if (side==='S') for (let j=9;j>y;j--) o.push(H[j][x]); if (side==='W') for (let i=0;i<x;i++) o.push(H[y][i]); if (side==='E') for (let i=9;i>x;i--) o.push(H[y][i]); return o; };
export const seen = (side, x, y) => !line(side, x, y).some((h) => h >= H[y][x] + 2);
const hidden = (sides, spot) => { const o = []; for (let y=0;y<10;y++) for (let x=0;x<10;x++) { if (sides.some((s) => seen(s,x,y))) continue; if (spot && Math.abs(x-spot[0])<=1 && Math.abs(y-spot[1])<=1) continue; o.push(`${x},${y}`); } return o; };
const S = ['N','E','S','W'];
for (const s of S) console.log('one', s, hidden([s]).length, hidden([s]).join(' '));
for (let a=0;a<4;a++) for (let b=a+1;b<4;b++) console.log('two', S[a]+S[b], hidden([S[a],S[b]]).join(' '));
for (let a=0;a<4;a++) { const t = S.filter((_,i)=>i!==a); console.log('three', t.join(''), hidden(t).join(' ')); }
console.log('four', hidden(S).join(' '), '| spot on well', hidden(S,[2,2]).join(' '));
