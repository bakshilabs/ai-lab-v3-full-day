// Walks the tram ride of the opening, taken from the real level.js, and prints the tram's and the camera's headings at the five bends (backlog plan 3 and shared plan 2.7).
//   node tram-check.mjs level.js
import fs from 'fs';
const src = fs.readFileSync(process.argv[2], 'utf8');
const grab = (start, endMarker) => { const i = src.indexOf(start); if (i < 0) throw new Error('missing ' + start); const j = src.indexOf(endMarker, i); return src.slice(i, j); };
const code = [
  "const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k; const DEG = Math.PI/180;",
  grab('const STOP =', 'const TIMES'),
  grab('const RIG = [', 'const MAP ='),
  grab('function makePath', '// the tram pulls away'),
  grab('const drive =', '// the hour along'),
  'return { path, rideCam, RIG, L };'
].join('\n').replace('const path = makePath(PATH, 6);', 'const path = makePath(PATH, 6);');
const { path, rideCam, L } = new Function(code)();
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
// camera heading: direction from eye to tram, compared with the tram's forward (cos h, -sin h)
const drive = (u, a = 0.12, d = 0.2) => { const v = 1 / (1 - a / 2 - d / 2); return u < a ? 0.5 * v * u * u / a : u < 1 - d ? v * (u - a / 2) : 1 - 0.5 * v * (1 - u) * (1 - u) / d; };
let worst = 0, worstAt = 0; const N = 23000; let prevAng = null, worstRate = 0, worstRateAt = 0;
const rows = [];
for (let i = 0; i <= N; i++) { const u = i / N, R = rideCam(u); const look = Math.atan2(-(R.at[2] - R.eye[2]), R.at[0] - R.eye[0]); const diff = Math.abs(wrap(look - R.p.h)) / Math.PI * 180;
  const camAng = Math.atan2(-(R.eye[2] - R.p.z), R.eye[0] - R.p.x); const rel = wrap(camAng - R.p.h) / Math.PI * 180;
  if (u < 0.8 && diff > worst) { worst = diff; worstAt = u; }
  if (prevAng != null) { const rate = Math.abs(wrap((rel - prevAng) * Math.PI / 180)) / Math.PI * 180 / (23 / N); if (rate > worstRate) { worstRate = rate; worstRateAt = u; } } prevAng = rel;
  rows.push({ u, d: drive(u) * L, diff, rel, h: R.h, ph: R.p.h, rigOff: Math.abs(wrap(R.h - R.p.h)) / Math.PI * 180 }); }
let worstRig = 0, worstRigAt = 0; for (const r of rows) if (r.rigOff > worstRig) { worstRig = r.rigOff; worstRigAt = r.u; }
// the five bends: closest samples to 37, 53, 86, 135, 164 along the path
for (const D of [37, 53, 86, 135, 164]) { const r = rows.reduce((b, q) => Math.abs(q.d - D) < Math.abs(b.d - D) ? q : b);
  console.log(`bend at ${D} units: ride time ${(r.u * 23).toFixed(2)} s, tram heading ${(r.ph / Math.PI * 180).toFixed(1)} deg, camera rig heading ${(r.h / Math.PI * 180).toFixed(1)} deg (off the tram by ${r.rigOff.toFixed(1)} deg), camera look vs tram ${r.diff.toFixed(1)} deg, camera angle round tram ${Math.abs(r.rel).toFixed(1)} deg`); }
console.log(`largest camera-look vs tram difference before the move into the tram (u<0.8): ${worst.toFixed(1)} deg at ride time ${(worstAt * 23).toFixed(2)} s`);
console.log(`fastest change of the camera's angle round the tram: ${worstRate.toFixed(1)} deg per second at ride time ${(worstRateAt * 23).toFixed(2)} s`);
console.log(`largest difference between the camera rig heading and the tram heading anywhere: ${worstRig.toFixed(1)} deg at ride time ${(worstRigAt * 23).toFixed(2)} s`);
let maxJump = 0; for (let i = 1; i < rows.length; i++) maxJump = Math.max(maxJump, Math.abs(rows[i].ph - rows[i - 1].ph) / Math.PI * 180); console.log(`largest step in the tram heading between samples: ${maxJump.toFixed(2)} deg`);
// the rig's own angle round the tram (RIG ang, measured from the camera rig heading) and the camera's bearing from the tram in the world
{ let pa = null, pw = null, ra = 0, raAt = 0, rw = 0, rwAt = 0; const dt = 23 / N;
  for (let i = 0; i <= N; i++) { const u = i / N, R = rideCam(u); if (u > 0.8) break;
    const rel = wrap(Math.atan2(-(R.eye[2] - R.p.z), R.eye[0] - R.p.x) - R.h) / Math.PI * 180, wb = Math.atan2(-(R.eye[2] - R.p.z), R.eye[0] - R.p.x) / Math.PI * 180;
    if (pa != null) { const a = Math.abs(rel - pa) / dt, w = Math.abs(wrap((wb - pw) * Math.PI / 180)) / Math.PI * 180 / dt; if (a > ra) { ra = a; raAt = u; } if (w > rw) { rw = w; rwAt = u; } } pa = rel; pw = wb; }
  console.log(`fastest change of the rig's angle round the tram (relative to the camera's heading), up to the move into the tram: ${ra.toFixed(1)} deg per second at ${(raAt * 23).toFixed(2)} s`);
  console.log(`fastest change of the camera's bearing from the tram in the world (includes the tram turning at a bend): ${rw.toFixed(1)} deg per second at ${(rwAt * 23).toFixed(2)} s`); }
{ const step = 23 / N, win = Math.round(1 / step); const rel = [], wb = [];
  for (let i = 0; i <= N; i++) { const u = i / N; if (u > 0.8) break; const R = rideCam(u); const b = Math.atan2(-(R.eye[2] - R.p.z), R.eye[0] - R.p.x); rel.push(wrap(b - R.p.h)); wb.push(b); }
  const unwrap = (a) => { const o = [a[0]]; for (let i = 1; i < a.length; i++) o.push(o[i - 1] + wrap(a[i] - a[i - 1])); return o; };
  const R1 = unwrap(rel), W1 = unwrap(wb); let mr = 0, mrAt = 0, mw = 0, mwAt = 0;
  for (let i = 0; i + win < R1.length; i++) { const a = Math.abs(R1[i + win] - R1[i]) * 180 / Math.PI, w = Math.abs(W1[i + win] - W1[i]) * 180 / Math.PI; if (a > mr) { mr = a; mrAt = i * step; } if (w > mw) { mw = w; mwAt = i * step; } }
  console.log(`over any one second up to the move into the tram: largest change of the camera's angle round the tram (against the tram's own heading) ${mr.toFixed(1)} deg (from ${mrAt.toFixed(2)} s); of its bearing in the world ${mw.toFixed(1)} deg (from ${mwAt.toFixed(2)} s)`); }
