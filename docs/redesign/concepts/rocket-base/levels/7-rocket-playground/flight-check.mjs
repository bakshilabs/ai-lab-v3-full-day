// node docs/redesign/concepts/rocket-base/levels/7-rocket-playground/flight-check.mjs   proves the flight of the foam rocket (../../game/PART-2-PLAN.md, section 9.4)
import { makeFlight, FINS, STAND_X, TALL, TOP } from './flight.js';
const DT = 1 / 60, names = ['small', 'swept', 'round'], beach = (x) => (Math.abs(x - STAND_X) < 0.7 ? { y: 0.8, kind: 'stand' } : x < 21 ? { y: 0, kind: 'grass' } : x < 33.6 ? { y: -(x - 21) * 0.357, kind: 'sand' } : { y: -4.5, kind: 'sea' });
let bad = 0; const ok = (yes, text) => { console.log(`${yes ? 'ok  ' : 'BAD '} ${text}`); if (!yes) bad++; };
for (let k = 0; k < FINS.length; k++) {
  let F = makeFlight({ floor: beach }), e = null, t = 0, peak = 0; F.launch(); while (!e && t < 60) { e = F.step(DT, 0, 0, k); t += DT; peak = Math.max(peak, F.y); }
  ok(e && Math.abs(F.x - STAND_X) <= 0.5, `${names[k]} fins, no stick: down at x ${F.x.toFixed(2)} after ${t.toFixed(1)} seconds, ${peak.toFixed(1)} up at most`);
  ok(e && e.type === (k === 2 ? 'stand' : 'flop'), `${names[k]} fins, no stick: the rocket ${e && e.type}s (${(-e.was.vy).toFixed(2)} a second downward)`);
  F = makeFlight({ floor: beach }); F.launch(); for (t = 0; t < 1; t += DT) F.step(DT, 0, 0.5, k); while (F.vy > 0.3) F.step(DT, 0, 0.5, k); const y0 = F.y; for (t = 0; t < 8; t += DT) F.step(DT, 0, 0.5, k);
  ok(F.phase === 'fly' && F.y >= Math.min(y0, TOP) - 0.1, `${names[k]} fins, stick up at 0.5: from ${y0.toFixed(1)} to ${F.y.toFixed(1)} in 8 seconds`);
}
let lo = 99, hi = -99, up = -99, seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
for (let k = 0; k < FINS.length; k++) for (let n = 0; n < 4000; n++) { const F = makeFlight({ floor: beach }); F.launch(); let sx = 0, sy = 1, hold = 0; const wild = n % 4; for (let i = 0; i < 1500; i++) { if (--hold < 0) { hold = 20 + rnd() * (wild ? 200 : 900); sx = wild === 1 ? Math.sign(rnd() - 0.5) : rnd() * 2 - 1; sy = wild === 2 ? 1 : rnd() < 0.7 ? 0.5 + rnd() / 2 : 0; } const e = F.step(DT, sx, sy, k); if (e && e.type !== 'off' && e.type !== 'stand') break; lo = Math.min(lo, F.x); hi = Math.max(hi, F.x); up = Math.max(up, F.y); } }
for (let k = 0; k < FINS.length; k++) for (const dir of [-1, 1]) { const F = makeFlight({ floor: beach }); F.launch(); for (let i = 0; i < 6000; i++) { F.step(DT, i < 120 ? -dir : dir, 1, k); lo = Math.min(lo, F.x); hi = Math.max(hi, F.x); up = Math.max(up, F.y); } }
ok(lo >= 4 && hi <= 48, `12006 flights stay between x ${lo.toFixed(2)} and ${hi.toFixed(2)}`); ok(up + TALL <= 15.5, `no nose rises above ${(up + TALL).toFixed(2)} (the plan's limit is 15.5)`);
console.log(bad ? `${bad} BAD` : 'THE FLIGHT IS AS THE PLAN ASKS'); process.exit(bad ? 1 : 0);
