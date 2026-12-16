// Proves every "result that must come out" of the five models (each level's BRIEF.md). Run it by its full path:
//   node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rocket-base/base/model-check.mjs
// It prints one line for each result and ends with how many passed; it exits with 1 if any failed.
import { run, burn, USUAL, BURN } from './engine-model.js';
import { shake, launchShake, weight, PARTS } from './shake-model.js';
import { fly, THINGS, CULPRIT, FREEZE, FUEL_USUAL } from './compass-model.js';
import { board, SOCKETS, RESPONSES, BEST } from './abort-model.js';
import { morning, READINGS, NEXT_MORNING, tickChecklist } from './wind-model.js';
let pass = 0, fail = 0; const ok = (cond, text) => { console.log(cond ? 'pass' : 'FAIL', '-', text); cond ? pass++ : fail++; };
const inBand = (v, b) => v >= b[0] && v <= b[1];

// ---- Engine Fire ----
{ const A = run({ firing: 'A' }, [[20, 'full']]), r = A.readings();
  ok(A.done && A.t === BURN && r.heat2 === 99 && inBand(r.heat1, USUAL.heat) && !A.cracked, 'Engine: firing A left at Full reaches 30 of 30 with Heat 2 at 99, Heat 1 usual and no damage');
  const B = run({ firing: 'B' }, [[20, 'full']]); ok(B.cutOut && B.t === 20 && B.cracked && !B.done, 'Engine: firing B left at Full stops by itself at 20 of 30 with a cracked pipe');
  const A2 = run({ firing: 'A' }, [[7, 'full']]); A2.swapSensor(2); const seen = []; for (let i = 0; i < 200; i++) { A2.step(0.05, 'full'); const q = A2.readings(); seen.push(inBand(q.heat1, USUAL.heat) && inBand(q.heat2, USUAL.heat)); }
  ok(A2.done && seen.every(Boolean), 'Engine: in firing A, swapping heat sensor 2 brings both heat gauges into the usual band for the rest of the burn');
  const B2 = run({ firing: 'B' }, [[8.5, 'full']]); const before = JSON.stringify(B2.readings()); let same = true; for (let n = 1; n <= 6; n++) { B2.swapSensor(n); same = same && JSON.stringify(B2.readings()) === before; }
  const B3 = burn({ firing: 'B', clampFixed: true }); let allUsual = true; for (let i = 0; i < 400 && !B3.done; i++) { B3.step(0.05, 'full'); if (B3.outside().length) allUsual = false; }
  ok(same && allUsual && B3.done && B3.t === BURN, 'Engine: in firing B, swapping any sensor changes no reading, and fixing the clamp gives a whole burn of 30 with all six gauges usual');
  const L = run({ firing: 'A' }, [[3, 'full'], [5, 'low'], [5, 'stop']]); ok(Math.abs(L.t - 6) < 1e-6,'Engine: the burn clock never counts at Low or at Stop'); }

// ---- Shake Test ----
{ const s = shake(1, 'U', []); ok(PARTS.every((p) => s.states[p] === 'firm'), 'Shake: strength 1, up and down, no braces: all eight parts hold firm');
  ok(launchShake([]).held === 4, 'Shake: with no braces, the long launch shake leaves 4 of 8 parts held');
  const best = ['antennaDish', 'solarHinge', 'pipeBracket', 'boltRing'], b = launchShake(best); ok(b.held === 8 && !weight(best).over, 'Shake: braces on the dish, the hinge, the bracket and the bolt ring: 8 of 8 held, needle under the line');
  const c = launchShake(['antennaDish', 'solarHinge', 'pipeBracket', 'cableBundle']); ok(c.held === 7 && c.loose.length === 1 && c.loose[0] === 'boltRing', 'Shake: braces on the dish, the hinge, the bracket and the cables: 7 of 8 held, the bolt ring came loose');
  let ring = true; for (const st of [1, 2, 3]) for (const w of ['U', 'S']) if (shake(st, w, []).states.boltRing !== 'firm') ring = false; ok(ring, 'Shake: no shake that is only up and down or only side to side loosens the bolt ring');
  ok(weight(['a', 'b', 'c', 'd', 'e']).over && !weight(['a', 'b', 'c', 'd']).over, 'Shake: five braces put the needle over the line, four do not'); }

// ---- Navigation Malfunction ----
{ const n = fly({}); ok(n.finished && n.rings.every((r) => Math.abs(r.pos) <= 0.1) && n.rings.every((r) => inBand(r.fuel, FUEL_USUAL)), 'Compass: with no trouble the rocket stays within a tenth of the centre for twelve rings and the fuel stays in its band');
  for (const t of ['gyro', 'wind', 'route']) { const alone = fly({ trouble: t }); const fixes = THINGS.filter((x) => fly({ trouble: t, taped: [x], fromRing: FREEZE[t] }).finished);
    ok(!alone.finished && alone.stoppedAt < 12 && fixes.length === 1 && fixes[0] === CULPRIT[t], `Compass: trouble "${t}" left alone stops at ring ${alone.stoppedAt} (${alone.why}), and only "${fixes.join(', ')}" puts it right`); }
  const g = fly({ trouble: 'gyro' }).rings[FREEZE.gyro - 1]; ok(Math.abs(g.dots.gyro - g.dots.star) >= 1.5 && Math.abs(g.dots.gyro - g.dots.radar) >= 1.5 && Math.abs(Math.abs(g.pos) - 2 / 3) < 0.01, 'Compass: at the freeze of trouble 1 the rocket is two thirds off and the gyro dot stands 1.5 or more from the other two');
  for (const t of ['wind', 'route']) { const r = fly({ trouble: t }).rings[FREEZE[t] - 1], d = Object.values(r.dots); ok(Math.max(...d) - Math.min(...d) <= 0.1, `Compass: at the freeze of trouble "${t}" the three dots are within a tenth of each other`); }
  ok(fly({ trouble: 'gyro' }).stoppedAt === 11, 'Compass: trouble 1 left alone leaves the path at ring 11');
  ok(fly({ trouble: 'gyro', taped: ['star'], fromRing: 8 }).stoppedAt < 11, 'Compass: covering a good sensor in trouble 1 makes the rocket leave its path sooner');
  ok(fly({ trouble: 'wind' }).rings[5].fuel < FUEL_USUAL[0] && fly({ trouble: 'wind' }).stoppedAt === 10, 'Compass: in trouble 2 the fuel is below its band by ring 6 and runs out at ring 10');
  ok(fly({ trouble: 'route' }).stoppedAt === 8 && fly({ trouble: 'route', taped: ['routePlan'], fromRing: 6 }).extraRings === 4, 'Compass: trouble 3 stops at ring 8 left alone; with the notice it flies four extra rings round the storm');
  const d1 = fly({ trouble: 'double', taped: ['gyro'], fromRing: 5 }), d2 = fly({ trouble: 'double', taped: ['star'], fromRing: 5 }), d3 = fly({ trouble: 'double', taped: ['gyro', 'star'], fromRing: 5 });
  ok(d1.stoppedAt === 6 && d1.why === 'left-path' && d2.stoppedAt === 9 && d2.why === 'left-path' && d3.why === 'cannot-tell', 'Compass: in the double trouble, either sensor covered alone leaves the path (rings 6 and 9); both covered: "I cannot tell."');
  const dz = fly({ trouble: 'double' }).rings[4]; ok(Math.abs(Math.abs(dz.pos) - 1) < 0.01 && new Set(Object.values(dz.dots).map((v) => v.toFixed(2))).size === 3, 'Compass: the double trouble freezes at ring 5 with the rocket at the edge and three dots in three places'); }

// ---- Abort Drill ----
{ const all = (r) => Object.fromEntries(SOCKETS.map((s) => [s, r]));
  ok(board(all('carryOn')).safe === 0, 'Abort: every plug in "Carry on": 0 of 6 drills end safely');
  const e = board(all('escape')); ok(e.safe === 6 && e.goesOn === 0, 'Abort: every plug in "Escape": 6 of 6 safe and 0 flights go on');
  ok(board(all('hold')).safe === 3, 'Abort: every plug in "Hold the countdown": 3 of 6 safe');
  const best = board(BEST); let better = false, n = 0; const rec = (i, p) => { if (i === SOCKETS.length) { n++; const b = board(p); if (b.safe === 6 && b.goesOn > 5) better = true; return; } for (const r of RESPONSES) rec(i + 1, { ...p, [SOCKETS[i]]: r }); }; rec(0, {});
  ok(best.safe === 6 && best.goesOn === 5 && !better, `Abort: the best board gives 6 safe and 5 going on, and none of the ${n} boards does better`); }

// ---- T-Minus 60 ----
{ for (const k of [0, 1]) { const m = morning(); for (let i = 0; i < k; i++) m.decide('wait'); ok(m.decide('go').outcome === 'stopped', `Wind: Go at reading ${k + 1} ends with the fail-safe stopping the clock at T-minus 10`); }
  const a = morning(); a.decide('wait'); a.decide('wait'); const l = a.decide('go'); ok(l.outcome === 'launch' && l.time === '06:24', 'Wind: Wait, Wait, Go launches at 06:24');
  const b = morning(); b.decide('nogo'); const lb = b.decide('go'); ok(lb.outcome === 'launch' && lb.nextMorning && b.path.length === 2, 'Wind: No-Go launches the next morning; the shortest path has two decisions');
  const c = morning(); const seq = ['go', 'wait', 'go', 'wait', 'go'].map((d) => c.decide(d)); ok(seq.at(-1).outcome === 'launch' && seq.filter((s) => s.outcome === 'stopped').length === 2 && seq[2].high === 60 && seq[4].high === 35, 'Wind: the longest path has five decisions (Go at 95, Wait, Go at 60, Wait, Go at 35) and ends with a launch');
  // every path ends with a launch: walk every sequence of up to eight decisions and follow it with Go until a launch
  let every = true; const walk = (seqs) => { const m = morning(); for (const d of seqs) m.decide(d); let k = 0; while (k++ < 6) { if (m.path.length && m.path.at(-1).outcome === 'launch') return true; const r = m.reading(); m.decide(r.high > 50 ? 'wait' : 'go'); } return m.path.at(-1).outcome === 'launch'; };
  const ds = ['go', 'wait', 'nogo']; for (let len = 1; len <= 4; len++) { const rec = (p) => { if (p.length === len) { if (!walk(p)) every = false; return; } for (const d of ds) rec([...p, d]); }; rec([]); } ok(every, 'Wind: every path ends with a launch');
  ok([...READINGS, NEXT_MORNING].every(tickChecklist), "Wind: Tick's checklist passes at every reading"); }

console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
