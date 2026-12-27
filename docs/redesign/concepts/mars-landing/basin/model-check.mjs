// node model-check.mjs : runs every table of the briefs against the model files. It prints each table and ends with the number of checks that did not come out.
import { beadySays, right, beadyWith, SHELF, DRAWER, ROW, CARDS } from './beady-model.js';
import * as RB from '../reference/beady-model.mjs';
import * as RD from '../reference/descent-model.mjs';
import { zones, beadyPick, standsLevel, plan } from './zones-model.js';
import * as F from './bouncer-model.js';
import * as G from './glide-model.js';
import * as D from './descent-model.js';
import * as T from './touchdown-model.js';
import * as L from './layout.js';
let n = 0, bad = 0; const ok = (what, got, want) => { n++; const v = JSON.stringify(got) === JSON.stringify(want); if (!v) bad++; console.log(`${v ? 'ok  ' : 'FAIL'} ${what}${v ? '' : `  got ${JSON.stringify(got)}  the brief says ${JSON.stringify(want)}`}`); };
const say = (r) => `${r.safe ? 'S' : 'N'}${r.confidence}`;
console.log('\nBeady (level 1)');
ok('the first row at the start', ['e1', 'e2', 'e3', 't3', 't4'].map((k) => say(beadySays(k))).join(' '), 'S99 N99 N99 S99 N73');
ok('the test row at the start', Object.keys(ROW).map((k) => say(beadySays(k))).join(' '), 'S99 N99 S99 N73 S95 N99');
for (const [adds, want, r] of [[[], 'S99 N73 S95 N99', 2], [['d1', 'd2', 'd3'], 'S99 N72 S97 N99', 2], [['d4'], 'N99 N73 N93 N99', 4], [['d6'], 'S99 S99 S90 N69', 3], [['d7'], 'S99 S81 S91 S99', 4], [['d4', 'd6', 'd7'], 'N99 S99 N97 S99', 6], [['d5', 'd6', 'd7'], 'N62 S99 N99 S99', 6], [['d4', 'd5', 'd7'], 'N99 S82 N99 S99', 6]]) { ok(`after ${adds.join(', ') || 'nothing'}: t3 to t6`, ['t3', 't4', 't5', 't6'].map((k) => say(beadySays(k, adds))).join(' '), want); ok('   right of six', right(adds), r); }
ok('what Beady goes by at the start', beadyWith().w.map((v) => +v.toFixed(2)), [0.57, 0.38, 0.44]); ok('   after d4, d6, d7', beadyWith(['d4', 'd6', 'd7']).w.map((v) => +v.toFixed(2)), [0.37, 0.3, 0.41]);
let same = true; const ks = Object.keys(DRAWER); for (let m = 0; m < 256; m++) { const a = ks.filter((_, i) => m >> i & 1), ref = RB.train([...RB.SHELF, ...a.map((k) => [k, ...RB.DRAWER[k]])]); for (const k in ROW) if (JSON.stringify(RB.read(ref, RB.ROW[k])) !== JSON.stringify(beadySays(k, a))) same = false; } ok('the same answers as the reference for all 256 choices from the drawer', same, true);
console.log('\nThe four places (level 2)');
const row = (z) => [say(z.beady), z.beady.lamps, z.slope, z.rocks, z.big, z.km, z.lands.tilt]; const Z = zones(false);
ok('Pale Pan', row(Z.A), ['S97', 3, 2, 2, 0, 22, 0]); ok('Crate Flats', row(Z.B), ['S84', 2, 3, 17, 6, 0.3, 14]); ok('Striped Shelf', row(Z.C), ['N55', 0, 3, 3, 0, 4, 0]); ok('Kettle Rim, no slopes learned', row(Z.D), ['S99', 3, 19, 1, 0, 12, 19]); ok('Kettle Rim, slopes learned', say(zones(true).D.beady) + zones(true).D.beady.lamps, 'N882');
ok('Beady’s pick', [beadyPick(false), beadyPick(true)], ['D', 'A']); ok('stands level', ['A', 'B', 'C', 'D'].map(standsLevel), [true, false, true, false]); ok('plans', [['A', 'C', 'B', 'D'], ['C', 'A', 'D', 'B'], ['A', 'B', 'C', 'D'], ['D', 'C', 'A', 'B']].map((p) => plan(p).ok), [true, true, false, false]);
for (const k of 'ABCD') { const km = L.lengthKm(L.TRACKS[k]); ok(`the track from ${k} on the map is ${km.toFixed(1)} km`, Math.abs(km - Z[k].km) < Math.max(0.1, Z[k].km * 0.04), true); }
console.log('\nThe Bouncers (level 3)');
ok('the windows', [1, 2, 3].map(F.windowOf), [60, 60, 40]); for (const s of [1, 2]) for (const m of [1, 2, 3]) { const f = F.SETS[s][m].fooled; ok(`set ${s} moment ${m}: ${f} fooled; each peg and none`, [...F.HOOKS, null].map((p) => F.drop(s, m, p).metres), [...F.HOOKS, null].map((p) => (p === f ? 0 : m === 3 ? 900 : 600))); }
ok('the hold at moment 3: the gauge drops half a metre a second', F.SETS[1][3].hold.gauge[0] - F.SETS[1][3].hold.gauge[1], 0.5);
console.log('\nThe glide (level 4)');
ok('heights at 0, 60, 120, 180, 200 s', [0, 60, 120, 180, 200].map(G.heightAt), [6000, 4500, 3000, 1500, 1000]);
const g = (c, s = 1, f = 0) => { const r = G.glide(s, c, f); return [r.off, r.good]; };
ok('nothing', g([]), [1333, false]); ok('Beady alone from the start', g([{ at: 0, lever: 'lens' }]), [2667, false]); ok('Ping at any second before 180', Array.from({ length: 180 }, (_, t) => G.glide(1, [{ at: t, lever: 'dish' }])).every((r) => r.off === 0 && r.good), true);
const at185 = G.glide(1, [{ at: 185, lever: 'dish' }]); ok('Ping at 185 s: off before, and at the end', [Math.round(at185.log[184]), at185.off, at185.good], [1083, 333, false]); ok('the second choice at any second above 2,000 m', Array.from({ length: 160 }, (_, t) => G.glide(1, [{ at: t, aim: 'second' }])).every((r) => r.off === 0 && r.good && r.aim === 'second'), true);
ok('the second choice cannot be reached at 2,000 m', G.canReach('second', 2000), false); ok('flown again from 4,500 m, nothing', g([], 1, G.AGAIN_FROM), [1333, false]); ok('set 2: the first choice under dust at 80 s, and "both" slides as Beady alone', [G.secondsAt(4000), g([], 2)[0], g([{ at: 0, lever: 'lens' }], 2)[0]], [80, 4000, 4000]);
ok('set 3: the second choice needs the dish as well', [G.glide(3, [{ at: 0, aim: 'second' }]).good, G.glide(3, [{ at: 0, aim: 'second' }, { at: 0, lever: 'dish' }]).good], [false, true]);
ok('Beady: the neighbour at the dust and ten seconds later, the first choice, the wall', [G.beadyAt(1, 'neighbour', 4500, Z.B.beady).confidence, G.beadyAt(1, 'neighbour', 4250, Z.B.beady).confidence, G.beadyAt(1, 'first', 3000, Z.C.beady).confidence, G.beadyAt(1, 'front', 1500).confidence], [84, 97, 98, 99]);
console.log('\nThe descent (level 5)');
const P = { wait: 20, go: 'guide' }, Q = { wait: 10, go: 'guide' }; const paths = { 'guide, guide, own to spot 1': [[Q, Q, { wait: 10, go: 1 }], '62.5/0 lands'], 'looks at everything, hovers once at gate 3': [[P, P, { wait: 20, hover: 1, go: 1 }], '50/0 lands'], 'lets the guide go, then spot 1 after the alarm': [[P, P, P, { wait: 10, go: 1 }], '26.9/1 lands'], 'nothing at all': [[P, P, P, P, P], '19.3/2 off'], 'own to 2 at gate 1, guide, guide, own to 1': [[{ wait: 5, go: 2 }, Q, Q, { wait: 10, go: 1 }], '23.6/1 lands'], 'takes over at every gate, 2, 3, 2, then 1': [[{ wait: 5, go: 2 }, { wait: 5, go: 3 }, { wait: 5, go: 2 }, { wait: 5, go: 1 }], '27.4/1 lands'], 'own to 1 at every gate': [[{ wait: 5, go: 1 }, { wait: 5, go: 1 }, { wait: 5, go: 1 }], '66.3/0 lands'] };
for (const s of [1, 2, 3]) for (const [name, [p, want]] of Object.entries(paths)) { const r = D.fly(s, p); ok(`set ${s}: ${name}`, `${r.fuel}/${r.alarms} ${r.ok ? 'lands' : 'off'}`, want); if (JSON.stringify(r) !== JSON.stringify(RD.fly(s, p))) { bad++; console.log('FAIL not the same as the reference'); } }
ok('called off at gate 3 again when nothing is done', D.fly(1, [P, P, P, P, P]).at, 'gate 3 again'); ok('gates', D.GATES, [800, 400, 150]); ok('set 3, gate 3: Beady says not safe, 80, of spot 3, as at gates 1 and 2', [D.READINGS[3][3], D.READINGS.early[3]], [[false, 80], [false, 80]]);
for (const s of [1, 2, 3]) { const R = D.READINGS[s], best = Object.entries(R).filter(([, r]) => r && r[0]).sort((a, b) => b[1][1] - a[1][1])[0]; ok(`set ${s}: the guide heads for a spot that Beady calls safe with the highest confidence`, R[D.GUIDE[s][2]][0] && R[D.GUIDE[s][2]][1] === best[1][1], true); }
for (const a of [1280 / 530, 1366 / 578]) for (const h of D.GATES) { const c = L.descentCamera(h); let clear = true, small = 1; const where = []; for (const k of [1, 2, 3]) { const q = L.onPicture(c, L.SPOTS[k].at, a), rw = c.ring * q.perMetre / a, rh = c.ring * q.perMetre * 0.55; where.push(`${(q.x * 100).toFixed(0)}/${(q.y * 100).toFixed(0)}`); small = Math.min(small, rw * 2); if (q.x - rw < 0 || q.x + rw > 1 || q.y + rh > 1) clear = false; for (const b of Object.values(L.DESCENT_KEEP)) if (q.x + rw > b[0] && q.x - rw < b[2] && q.y + rh > b[1] && q.y - rh < b[3]) clear = false; } ok(`the three rings at ${h} m stand clear of Petrel, the screens and the corner (${where.join(' ')} per cent, at least ${(small * 100).toFixed(1)} per cent wide)`, clear, true); }
ok('Dawdle starts at the place of the answers, where it can drive, and faces west', [L.COUNTRY.start, L.canDrive(...L.COUNTRY.start), +(-Math.sin(L.COUNTRY.face)).toFixed(3)], [[120, 470], true, 1]);
console.log('\nTouchdown (level 6)');
for (const [c, t, want, mark] of [['rise', 'rock', 8, 'tick'], ['rise', 'clear', 8, 'tick'], ['set', 'rock', 16, 'cross'], ['set', 'clear', 4, 'dash'], ['aside', 'rock', 17, 'cross'], ['aside', 'clear', 17, 'cross']]) { const r = T.result(c, t); ok(`${c}, ${t}`, [r.used, r.mark], [want, mark]); ok('   as the reference', r.used, RD.touchdown(c, t)); }
ok('the least fuel that can be left, from 20', Math.min(...['rise', 'set', 'aside'].flatMap((c) => ['rock', 'clear'].map((t) => T.result(c, t, 20).left))), 3);
console.log(`\n${n} checks, ${bad} did not come out.`); process.exit(bad ? 1 : 0);
