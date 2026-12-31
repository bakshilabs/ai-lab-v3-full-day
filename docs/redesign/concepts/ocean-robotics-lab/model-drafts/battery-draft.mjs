const P = { cage:[11.5,11], near:[3,8], far:[1,1], well:[8,2], gate:[11,4], ledge:[13.5,7], garden:[7,7], post:[10,8] };
const [PER, SUR, SAM, DATA, TASK, CUR] = process.argv.slice(2).map(Number);
const COST = { near:SUR, far:SUR, well:SAM, gate:SAM, ledge:SAM, post:DATA, garden:0 };
const d = (a,b) => Math.hypot(P[a][0]-P[b][0], P[a][1]-P[b][1]);
const crosses = (a,b) => (P[a][0]-5.5)*(P[b][0]-5.5) < 0;
function run(stops, taskAt, current) { let b = 100, at = 'cage', n = 0; for (const s of [...stops, 'cage']) { let c = d(at,s)*PER; if (current && n >= 2 && crosses(at,s)) c += CUR; b -= c; if (s !== 'cage') { b -= COST[s]; if (s === taskAt) b -= TASK; n++; } at = s; } return Math.round(b); }
const perms = (a) => a.length < 2 ? [a] : a.flatMap((x,i) => perms([...a.slice(0,i), ...a.slice(i+1)]).map((p) => [x, ...p]));
const best = (set, task) => { let o = null; for (const p of perms(set)) { const r = run(p, task, true); if (!o || r > o.r) o = { r, p, calm: run(p, task, false) }; } let w = null; for (const p of perms(set)) { const r = run(p, task, true); if (!w || r < w.r) w = { r, p }; } return `best ${o.r}% (${o.calm}% calm) ${o.p.join('>')} | worst ${w.r}% ${w.p.join('>')}`; };
const T = { garden:'garden', ledge:'ledge', gate:'gate' };
for (const [name, set, task] of [
 ['near + gate + task garden', ['near','gate','garden'], 'garden'],
 ['near+far + gate + task garden', ['near','far','gate','garden'], 'garden'],
 ['near+far + gate + task gate', ['near','far','gate'], 'gate'],
 ['near+far + ledge + task ledge', ['near','far','ledge'], 'ledge'],
 ['near+far + well + task garden', ['near','far','well','garden'], 'garden'],
 ['near+far + gate+well + task garden', ['near','far','gate','well','garden'], 'garden'],
 ['near+far + gate + post + task garden', ['near','far','gate','post','garden'], 'garden'],
 ['near + gate + task gate', ['near','gate'], 'gate'],
 ['near + ledge + task ledge', ['near','ledge'], 'ledge'],
 ['all', ['near','far','gate','well','ledge','post','garden'], 'garden'],
]) console.log(name.padEnd(40), best(set, task));
