// Cargo Catch: the steps of the level (BRIEF.md, "Step by step" and "The measures"). scene.js draws the picture and ../../station/cargo-model.js holds the numbers.
// The level runs on its own clock, T, in seconds. A press is judged at the moment the child pressed (the event's own time) and not at the next picture drawn, so that a slow
// computer never spoils a good catch. "Pause" and every held place stop the clock. Every sentence is from ../../WORDS-WRITTEN.md, by its number.
import { says, setTray, btn, MARK } from '../../../level-kit/shell.js'; import { QS, SPEED } from '../../../level-kit/stage.js';
import { runKey } from '../../../mars-chapter/shell/attempt.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js'; import { glass, found } from '../../../discovery/discovery.js'; import { showTitle } from '../../../pressable/pressable.js';
import { pauseButton, soundWon } from '../../../mars-chapter/shell/figures.js';
import { DISCOVERIES } from '../../station/discoveries.js'; import { result, READY } from '../../station/record.js'; import { sfx, hum, whirr } from '../../station/station-sound.js'; import { nod } from '../../station/alive.js'; import { heldBreath, bright } from '../../station/tune.js'; import { slow } from '../../../engage/breath.js'; import { sfx as made } from '../../../engage/sound.js'; import { reduced } from '../../../engage/base.js';
import * as M from '../../station/cargo-model.js'; import * as Z from './scene.js';
const { view, canvas } = Z;

// ---- the words ----
const plural = (n, one, more) => (n === 1 ? one : more.replace('{b}', n)), W = {
  l1: 'You are in the Dome on Lantern Station, and you are going to work the robot arm with Tomas.',
  c1: 'This week’s cargo is drifting past, and every crate is turning. Reach will catch them.',
  c2: 'Nothing stops by itself up here, so each crate keeps drifting and turning. The claw has to close on the striped handle.',
  c3: 'Move the claw over the crate. When the two marks meet, click to close the claw.',
  c4: 'Click a crate while the claw is well away from it, and you will see how it is moving.',
  c5: 'Start catching',
  c6: 'Click when the two marks meet. A crate that gets away will come round again.',
  size: 'Size', sizes: { small: 'small', mid: 'medium', large: 'large' }, cross: 'Time to cross', turning: 'Turning', steady: 'steady', changing: 'changing', seconds: (n) => `${n} seconds`,
  c8: 'Nine more crates are coming. Reach can do the same catch again and again.',
  c9: 'Every crate I have measured turns once every 4 seconds, so I can give Reach that move to repeat. That is automation, which means a machine doing a job by itself, the same way each time.',
  c10: 'This crate has a loose strap. Each time the strap flaps, the way the crate turns changes.',
  c11: 'Reach has made exactly the same move twice. This crate’s loose strap changes its turn each time it flaps.',
  c11more: (m) => `Reach has made exactly the same move ${m} times. This crate’s loose strap changes its turn each time it flaps.`,
  c12: 'Four crates are left, and each one turns steadily.',
  c13: (n, s) => `Steady crates Reach caught by repeating: ${n} of ${s}`,
  c14: (n, b) => `Crates you caught by hand: ${n} of 12, with ${b === 0 ? 'no bumps' : b === 1 ? '1 bump' : `${b} bumps`}`,
  c15: (m) => (m === 0 ? 'The strap crate was caught by hand.' : `The strap crate was caught by hand after ${m === 1 ? '1 miss' : `${m} misses`} by Reach.`),
  straps2: (a, b) => { const t = (m) => (m === 1 ? 'once' : `${m} times`); return a === 0 && b === 0 ? 'Both strap crates were caught by hand.' : a > 0 && b > 0 ? `Both strap crates were caught by hand. Before that, Reach missed the first one ${t(a)} and the second one ${t(b)}.` : a > 0 ? `Both strap crates were caught by hand. Reach missed the first one ${t(a)}, and it did not miss the second one.` : `Both strap crates were caught by hand. Reach did not miss the first one, and it missed the second one ${t(b)}.`; },
  hardSome: (r, h) => `All twelve crates are on the rack. Reach repeated its catch for ${r} of them, and you caught ${h} by hand, including both crates with loose straps.`,
  hardNone: 'All twelve crates are on the rack, and you caught every one of them by hand, including both crates with loose straps.',
  both: (r, h) => `All twelve crates are on the rack. Reach repeated its catch for ${r} of them, and you caught ${h} by hand, including the one with the loose strap.`,
  allHand: (b) => `You caught all twelve crates by hand, with ${plural(b, '1 bump', b === 0 ? 'no bumps' : '{b} bumps')}.`,
  kept: (m) => `Reach made the same miss on the strap crate ${m} times. Then you caught it by hand, and now all twelve crates are on the rack.`,
  mixture: (r, h) => `All twelve crates are on the rack. Reach caught ${r} of them by repeating, and you caught ${h} by hand.`,
  c17: 'Catch again', same: 'The same crates', harder: 'Harder crates', hand: 'By hand', repeat: 'Reach repeats',
  gap: 'Distance from the middle', cm: (n) => (n === 1 ? 'centimetre' : 'centimetres'), each: 'Time for each crate', sec: 'seconds', bumps: 'Bumps',
  steadyOff: 'Steady the claw: off', steadyOn: 'Steady the claw: on', c21: 'I am holding the claw beside the crate and moving with it. You still choose when to grip.',
  goOn: QS.get('next') || 'Go on' };
const h = (size, cross, strap = false) => ({ size, cross, strap });
const HARD = [h('small', 7), h('small', 6.5), h('small', 6.5), h('mid', 6), h('small', 6), h('mid', 7, true), h('small', 6.5), h('small', 6), h('mid', 6), h('mid', 7, true), h('small', 6), h('small', 6)];

// ---- the clock ----
let T = 0, last = performance.now(), paused = false, held = false, frozen = null; const stopped = () => paused || held || frozen !== null;
const at = (ts) => (stopped() ? T : T + (ts - last) / 1000 * SPEED * pace), clocks = []; let pace = 1; const setPace = (r) => { advance(); pace = r; };   // pace: below 1 only for the moment after a steady catch
function advance(now = performance.now()) { const t = at(now), dt = Math.max(0, t - T); last = now; if (dt > 0) T = t; return dt; }
const after = (sec, f) => { clocks.push({ t: T + sec, f }); }, sleep = (sec) => new Promise((r) => after(sec, r)), real = (ms) => new Promise((r) => setTimeout(r, ms / SPEED));
const setHeld = (v) => { advance(); held = v; if (!v) aim = { ...clawNow() }; };

// ---- the state ----
const Q = { mode: 'hand', steady: false, saidSteady: false, i: 0, rows: [], measures: M.measures(), looked: false, strap: { misses: 0, bumps: 0, by: null }, strapsDone: [], first: null, hard: false, run: 1, practice: false, tags: [], modesOpen: false, wasBump: 0 };
const blank = () => { Q.i = 0; Q.rows = []; Q.measures = M.measures(); Q.strap = { misses: 0, bumps: 0, by: null }; Q.strapsDone = []; Q.tags = []; };
let K = null, waiting = null;    // K: the crate that is free now
const station = window.station = { step: '', holdMiss: false, look: () => lookAt(), get T() { return T; }, record: () => recordValue(), counts: { moveOn: 0, decisions: 0, nexts: 0, firstAction: null, longestWait: 0 }, targets: (lead) => targets(lead), state: Q, freeze: (t) => { if (t === null) { frozen = null; last = performance.now(); } else { frozen = t; if (K) T = K.start + t; } }, get crate() { return K; } };
const CN = station.counts, setStep = (n) => { station.step = n; document.body.dataset.step = n; };

// ---- the claw follows the pointer. Its places are kept with their times, so that a press can be judged where the claw was when the child pressed ----
let aim = { x: -3.5, y: 1.6 }, trail = [{ t: 0, x: -3.5, y: 1.6 }], own = null, snap = 0, act = null, motor = null, lastClaw = null; const HOME = { x: -3.5, y: 1.6 };
const clawNow = () => trail[trail.length - 1];
const kt = (t = T) => (K ? t - K.start : 0);
function target(t) { if (Q.steady && K && K.state === 'free' && Q.mode === 'hand') { const q = t - K.start; if (q > -0.4 && q <= K.c.cross) { const hx = M.crateX(K.c, q), hy = M.crateY(K.c, q); return Math.hypot(aim.x - hx, aim.y - hy) < 0.45 ? aim : M.steadied(K.c, q); } } return aim; }
function runClaw(to) { let c = clawNow(); while (c.t < to - 1e-6) { const dt = Math.min(0.02, to - c.t), t = c.t + dt; const goal = target(t), beside = Q.steady && goal !== aim; const p = beside && Math.hypot(goal.x - c.x, goal.y - c.y) < 0.25 ? goal : M.follow(c, goal, dt); c = { t, x: p.x, y: p.y }; trail.push(c); } while (trail.length > 400) trail.shift(); }
function clawAt(t) { let b = trail[0]; for (const p of trail) { if (p.t > t) break; b = p; } return b; }
function rewind(t) { while (trail.length > 1 && clawNow().t > t) trail.pop(); }
const inZone = (p) => ({ x: Math.max(-3.7, Math.min(4.7, p.x)), y: Math.max(-2.7, Math.min(2.1, p.y)) });   // the claw never leaves the catch zone, so it never lies over the evidence
const setAim = (p, t) => { runClaw(t); rewind(t); aim = inZone(p); }; const putClaw = (x, y) => { trail = [{ t: T, x, y }]; };

// ---- a crate's place at any moment ----
const smooth = (k) => { const q = Math.max(0, Math.min(1, k)); return q * q * (3 - 2 * q); };
const from = (k) => (k.c.strap ? M.strapStart(k.tries) : 0), degAt = (k, q) => M.turnAt(k.c, q, from(k));
function place(k, t) { const q = t - k.start;
  if (k.state === 'bumped') { const b = t - k.hitAt, e = Math.min(1, b / 2.6), v = Math.min(4, 0.5 + b * 1.5 * M.ZONE / k.c.cross); return { p: Z.world(k.hx + v * (b < 0.2 ? b / 0.2 : 1), k.hy - b * 0.35, Z.D * (1 + 1.1 * smooth(e))), deg: k.hdeg + b * 130 + Math.sin(b * 14) * 14 * (1 - e), tilt: Math.sin(b * 9) * 0.4 * (1 - e), on: b < 2.6 }; }
  if (k.state === 'float') { return { p: Z.world(k.fx + Math.sin(k.ft * 0.5) * 0.12, k.fy + Math.sin(k.ft * 0.8) * 0.1), deg: k.fdeg + strapTurn(k.ft), tilt: 0, on: true }; }
  if (q < 0) { const e = Math.min(1, -q / k.arrive); if (-q > k.arrive) return { on: false, p: [0, 0, 0], deg: 0, tilt: 0 }; const x = M.crateX(k.c, 0) - 0.4 * smooth(e), y = M.crateY(k.c, 0); return { p: Z.world(x, y + 1.9 * smooth(e), Z.D * (1 + 2.2 * smooth(e))), deg: k.c.strap ? 40 + 60 * q : degAt(k, q), tilt: 0, on: true }; }
  if (q > k.c.cross) { const e = Math.min(1, (q - k.c.cross) / 2); return { p: Z.world(M.crateX(k.c, k.c.cross) + 0.9 * (q - k.c.cross), M.crateY(k.c, q), Z.D * (1 + 1.6 * smooth(e))), deg: degAt(k, q), tilt: 0, on: e < 1 }; }
  return { p: Z.world(M.crateX(k.c, q), M.crateY(k.c, q)), deg: degAt(k, q), tilt: 0, on: true }; }
const strapTurn = (t) => { let a = 0, l = t; for (let i = 0; l > 0; i++) { const d = Math.min(2, l); a += 360 / M.FLAPS[i % 12] * d; l -= d; } return a; };
const newCrate = (c, i, start, arrive = 2.2) => ({ c, i, start: start, arrive, state: 'free', bumps: 0, tries: 0, tried: 0, look: false, spent: 0, seen: T, steadied: false, view: Z.makeCrate(c, i) });

// ---- a catch, a bump and a look ----
function grip(t, X, Y) { if (!K || Q.mode === 'repeat' || act) return look(X, Y, t) || empty(); const q = t - K.start; if (K.state !== 'free' || q < 0 || q > K.c.cross) return look(X, Y, t) || empty();
  const claw = clawAt(t), gap = Math.hypot(claw.x - M.crateX(K.c, q), claw.y - M.crateY(K.c, q)); if (gap > 1.5) return look(X, Y, t) || empty();
  if (CN.firstAction === null && !Q.practice) CN.firstAction = Math.round((performance.now() - lastPage) / 100) / 10; const r = M.close(K.c, q, claw, { from: from(K), bumps: K.bumps }); if (r.caught) caught('hand', q, r.precision); else bumped('hand', q); }
const empty = () => { snap = T; sfx('tick'); };
// a catch as near the middle of the handle as the steadied claw itself holds (runClaw: 0.25 units, which is 12.5 centimetres) gets a slow moment and a light round the claw; at any other catch by hand the crate swings by 6 degrees and settles. Nothing says which it was
const STEADY_CM = 0.25 * M.CM, swing = (u) => { const k = Math.min(1, u / 0.9); return 7.2 * Math.sin(k * Math.PI * 3) * (1 - k); };
function caught(by, q, cm) { const k = K; k.state = 'caught'; k.steadied = by === 'hand' && Q.steady; k.at = q; const near = by === 'hand' && cm <= STEADY_CM; if (near) made('clunk'); else sfx('claw'); const p = place({ ...k, state: 'free' }, k.start + q); act = { kind: 'catch', t0: T, k, p: p.p, deg: p.deg, by, loose: by === 'hand' && !near && !reduced() }; k.look = false; closeCard(); if (near) { act.near = true; slow(setPace, { rate: 1 / 3, sec: 0.2 }); act.pulse = true; }
  if (Q.practice) { Q.practised = true; return; }
  if (by === 'hand') { Q.measures.S.hand.seconds += Math.max(0, k.spent); Q.measures.caught('hand', cm); } else { Q.measures.S.repeat.seconds += M.REPEAT_SECONDS; Q.measures.caught('repeat', 0); }
  Q.tags[k.i] = by; row(k).by = by; row(k).steady = k.steadied; if (k.c.strap) { Q.strap.by = by; Q.strapsDone.push(Q.strap); if (Q.strapsDone.length < straps()) Q.strap = { misses: 0, bumps: 0, by: null }; }
  drawStrip(); drawMeasures(); if (k.i % 3 === 2 || k.c.strap) Z.tomas.cheer(); else Z.tomas.thumb();
  if (Q.tags.some((x) => x === 'hand') && Q.tags.some((x) => x === 'repeat')) found(DISCOVERIES, 'cargo.modes', { at: STRIP });
  const done = waiting; waiting = null; if (done) done(by); }
const straps = () => (Q.hard ? 2 : 1), row = (k) => (Q.rows[k.i] = Q.rows[k.i] || { by: null, hand: 0, repeat: 0, steady: false, strap: k.c.strap });
function bumped(by, q) { const k = K, f = from(k); sfx('bump'); const p = place({ ...k, state: 'free' }, k.start + q), x = M.crateX(k.c, q), y = M.crateY(k.c, q), deg = p.deg; Z.tomas.wince(); act = { kind: 'bump', t0: T, at: [x, y] };
  if (by === 'repeat' && k.tried > 0 && firstMiss) { Z.paleCopy(k.c, p.p, firstMiss.deg); act.pale = true; act.hold = 1.5; } if (by === 'repeat' && !firstMiss) firstMiss = { deg }; const wait = act.hold || 0;
  Object.assign(k, { state: wait ? 'stuck' : 'bumped', hitAt: T + wait, hx: x, hy: y, hdeg: deg }); k.look = false; closeCard(); if (wait) act.until = T + wait;
  if (Q.practice) { k.start = T + 5; return; }
  if (k.c.strap) Q.strap.bumps++; k.bumps += by === 'hand' ? 1 : 0; row(k)[by]++; if (by === 'hand') { Q.measures.S.hand.bumps++; } else if (!k.c.strap) Q.measures.S.repeat.bumps++; else { Q.strap.misses++; k.tried++; }
  k.tries++; k.start = T + M.BACK; drawStrip(); drawMeasures(); if (by === 'repeat' && k.tried >= 2) after(wait + 1.0, missedNow); else if (by === 'hand' && k.bumps === 3) help(); void f; }
let firstMiss = null;
// after three bumps on one crate the drawn pointer shows the catch once: it goes to the crate and presses at the moment the two marks meet. It catches nothing; the catch is the child's
async function help() { const k = K, q = await new Promise((res) => { const iv = setInterval(() => { if (K !== k || k.state === 'caught') { clearInterval(iv); res(null); } else if (k.state === 'free' && kt() > 0.8 && !stopped()) { clearInterval(iv); res(kt()); } }, 60); }); if (q === null) return; const when = k.c.strap ? nextNear(k, q + 1.4) : M.nextLined(k.c, q + 1.4); if (when === null || when > k.c.cross) return;
  await ghost([{ at: () => { const [x, y] = Z.pagePoint(Z.world(M.crateX(k.c, when), M.crateY(k.c, when))); return { x, y }; }, ms: Math.max(300, (when - kt()) * 1000 / SPEED - 100), press: true }]); }
function nextNear(k, q) { for (let t = Math.max(0, q); t < k.c.cross; t += 0.02) if (M.offLine(degAt(k, t)) < 6) return t; return null; }
// a look: the crate carries on, and Florence draws its way ahead and its turn
function look(X, Y, t) { if (!K || !K.view.root.visible || (K.state !== 'free' && K.state !== 'float') || (Q.practice && station.step !== 'told-4')) return false; const m = Z.toModel(X, Y), q = K.state === 'float' ? null : t - K.start; const c = q === null ? { x: K.fx, y: K.fy } : { x: M.crateX(K.c, q), y: M.crateY(K.c, q) };
  if (Math.hypot(m.x - c.x, m.y - c.y) > M.SIZES[K.c.size] * 0.62) return false; lookAt(); return true; }
function lookAt(show = false) { K.look = true; card(K.c); sfx('soft'); if (show) return; CN.decisions++; Q.looked = true; after(0.1, () => { if (K) { const [x, y] = Z.pagePoint(place(K, T).p); found(DISCOVERIES, 'cargo.look', { at: [x, y] }); } }); }

// ---- Reach's repeat: one move of four seconds ----
function repeatPlan(k) { const q = kt(); if (k.c.strap) return M.repeat(k.c, k.tries); const r = M.repeat(k.c, 0); if (q <= r.at - 0.9) return r; const n = M.nextLined(k.c, q + 0.9); return n !== null && n < k.c.cross ? { caught: true, at: n, precision: 0 } : null; }
function runRepeat() { if (!K || Q.mode !== 'repeat' || K.state !== 'free' || act) { return null; } const q = kt(); if (!K.plan || K.plan.tries !== K.tries) { if (K.c.strap && q > 0.3) return null; const r = repeatPlan(K); K.plan = { r, tries: K.tries, t0: T, a: { ...clawNow() } }; } const P = K.plan; if (!P.r) return null;
  if (q >= P.r.at) { putClaw(M.crateX(K.c, P.r.at), M.crateY(K.c, P.r.at)); if (P.r.caught) caught('repeat', P.r.at, 0); else bumped('repeat', P.r.at); return null; }
  const e = smooth((T - P.t0) / Math.max(0.2, (K.start + P.r.at - 0.55) - P.t0)), x = M.crateX(K.c, P.r.at), y = M.crateY(K.c, P.r.at); const c = { x: P.a.x + (x - P.a.x) * e, y: P.a.y + (y - P.a.y) * e }; putClaw(c.x, c.y); return c; }

// ---- one crate from its arrival to the rack ----
async function runCrate(c, i, o = {}) { const quick = Q.mode === 'repeat' && o.after; K = newCrate(c, i, o.start ?? (quick ? o.after + M.REPEAT_SECONDS : T + 2.6), quick ? 1.0 : 2.2); firstMiss = null; row(K); if (o.on) o.on(K); drawStrip(); const k = K; k.t0 = K.start;
  await new Promise((r) => { waiting = r; }); return k; }
let missedNow = () => {};

// ---- what is drawn over the picture: Florence's two marks, a crate's way and its turn, and the yellow ring on a crate to look at ----
const over = document.createElement('canvas'); over.className = 'cc-over'; over.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:1'; canvas.after(over); const g = over.getContext('2d'); let ovW = 0, ovH = 0, unit = 70;
const line = (pts, w, col, dash = []) => { g.setLineDash(dash); g.lineWidth = w; g.strokeStyle = col; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke(); };
const TEAL = '#0a8f87', PAPER = '#ffffff';
function drawOver() { const r = Math.min(2, devicePixelRatio || 1); if (ovW !== view.clientWidth * r || ovH !== view.clientHeight * r) { ovW = over.width = view.clientWidth * r; ovH = over.height = view.clientHeight * r; } g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, ovW, ovH); g.lineCap = 'round'; unit = Z.unitPx(); if (!K || !K.view.root.visible) return;
  g.save(); g.beginPath(); g.rect(Z.viewPoint(Z.world(4.7, 0))[0], 0, view.clientWidth, view.clientHeight); g.clip();   // nothing is drawn over Tomas
  overCrate(); g.restore(); }
function overCrate() { const pl = place(K, T), c = Z.viewPoint(pl.p), q = kt(), S = M.SIZES[K.c.size] * unit;
  if (K.look && K.state === 'free' && q >= -0.2) { const pts = []; for (let t = Math.max(q, 0); t <= K.c.cross + 0.6; t += 0.2) pts.push(Z.viewPoint(Z.world(M.crateX(K.c, t), M.crateY(K.c, t)))); if (pts.length > 1) { line(pts, 7, 'rgba(20,28,48,.55)', [2, 15]); line(pts, 4, PAPER, [2, 15]); } }
  if (K.look) turnMarks(c, S * 0.86, pl.deg, K.c.strap);
  if (K.ring && (K.state === 'float')) { g.setLineDash([]); g.lineWidth = 11; g.strokeStyle = '#1f2a44'; g.beginPath(); g.arc(...c, S * 0.78 + Math.sin(performance.now() / 320) * 3, 0, 7); g.stroke(); g.lineWidth = 6; g.strokeStyle = '#ffd257'; g.stroke(); }
  if (!K.c.strap && K.state === 'free' && q >= -0.6 && q <= K.c.cross && (Q.mode === 'hand' || Q.practice)) { const n = M.nextLined(K.c, q), was = n - 2, gone = q - was, R = 0.72 * unit; let left = (n - q) / 2, merged = left < 0.02; if (gone < 0.24 && was >= 0) { merged = true; left = 0; }
    const a = left * Math.PI * 0.86; for (const d of [-1, 1]) { const A = -Math.PI / 2 + d * a, p = (rr) => [c[0] + Math.cos(A) * rr, c[1] + Math.sin(A) * rr], len = merged ? 17 : 11; line([p(R - len), p(R + len)], merged ? 14 : 11, PAPER); line([p(R - len), p(R + len)], merged ? 9 : 6, TEAL); } g.setLineDash([]); g.lineWidth = 5; g.strokeStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(...c, R, -Math.PI / 2 - a, -Math.PI / 2 + a, false); g.lineWidth = 2.5; g.strokeStyle = 'rgba(10,143,135,.75)'; if (!merged) g.stroke(); }
}
// the turn as small marks round the crate: evenly set for a steady turn, unevenly for one that changes, with an arrow's head on the way it turns
function turnMarks(c, R, deg, strap) { const n = 12, gaps = strap ? M.FLAPS.map((f) => 1 / f) : Array(n).fill(1), sum = gaps.reduce((a, b) => a + b, 0); let a = -deg * Math.PI / 180; for (let i = 0; i < n; i++) { const big = i === 0, p = (rr) => [c[0] + Math.cos(a) * rr, c[1] + Math.sin(a) * rr]; if (big) { line([p(R - 9), p(R + 11)], 10, 'rgba(20,28,48,.7)'); line([p(R - 9), p(R + 11)], 6, '#7fe6dc'); } else { line([p(R - 5), p(R + 5)], 8, 'rgba(20,28,48,.6)'); line([p(R - 5), p(R + 5)], 4.5, PAPER); } a -= gaps[i] / sum * Math.PI * 2; } g.setLineDash([]); }

// ---- the evidence column: three measures, the catch strip, the look card ----
const el = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; }, esc = (x) => String(x);
const layer = el('div', 'cc-layer'); view.append(layer); const col = el('div', 'cc-col'); layer.append(col); const MEAS = el('div', 'cc-meas'), STRIP = el('div', 'cc-strip'), CARD = el('div', 'cc-card'); CARD.hidden = true; const FIGURES = el('div', 'cc-paper'); FIGURES.append(MEAS, STRIP); col.append(FIGURES, CARD); [MEAS, STRIP].forEach(nod);
const svgPic = (kind, size = 22, ink) => { const c = document.createElement('canvas'); c.width = c.height = 66; Z.pic(c.getContext('2d'), kind, 33, 34, 31, ink || (kind === 'hand' ? '#a4511f' : '#0c6f6b')); return `<img alt="" src="${c.toDataURL()}" width="${size}" height="${size}">`; }; const HAND = svgPic('hand'), CLAW = svgPic('claw'), HAND_B = svgPic('hand', 30, '#1f2a44'), CLAW_B = svgPic('claw', 30, '#1f2a44'), STRAP = '<svg width="26" height="20" viewBox="0 0 26 20" aria-hidden="true"><path d="M2 5c5-5 8 5 12 1s7-3 10 0" fill="none" stroke="#2c4f9a" stroke-width="5" stroke-linecap="round"/><path d="M14 10c4 1 5 5 9 6" fill="none" stroke="#2c4f9a" stroke-width="4" stroke-linecap="round"/></svg>', WATCH = '<svg width="20" height="22" viewBox="0 0 20 22" aria-hidden="true"><path d="M8 1.5h4M10 2v3" stroke="#1f2a44" stroke-width="2.6" stroke-linecap="round"/><circle cx="10" cy="13" r="7.4" fill="none" stroke="#1f2a44" stroke-width="2.8"/><path d="M10 13V9" stroke="#1f2a44" stroke-width="2.4" stroke-linecap="round"/></svg>';
let watchEl = null, lastWatch = '';
function drawMeasures() { const who = Q.mode, m = Q.measures.show(who); MEAS.innerHTML = `<p class="cc-who"><span>${who === 'hand' ? W.hand : W.repeat}</span><span class="cc-watch">${WATCH}<b></b></span></p>${[[W.gap, m.precision, m.precision === null ? '' : W.cm(m.precision)], [W.each, m.each, m.each === null ? '' : W.sec], [W.bumps, who === 'repeat' ? m.collisions + totalMisses() : m.collisions, '']].map(([a, b, c]) => `<div><i>${a}</i><b>${b === null ? '–' : b}</b><u>${c}</u></div>`).join('')}`; watchEl = MEAS.querySelector('.cc-watch b'); lastWatch = ''; }
const totalMisses = () => [...Q.strapsDone, ...(Q.strapsDone.includes(Q.strap) ? [] : [Q.strap])].reduce((a, x) => a + x.misses, 0);
function drawStrip() { const N = 12, one = (who) => { let out = ''; for (let i = 0; i < N; i++) { const r = Q.rows[i]; out += `<span class="cc-slot${K && K.i === i && K.state !== 'caught' && !Q.practice ? ' now' : ''}">${r && r.by === who ? (who === 'hand' ? HAND : CLAW) : '<i></i>'}<em>${r ? '<b></b>'.repeat(Math.min(6, r[who])) : ''}</em>${r && r.by === who && r.steady ? '<s></s>' : ''}</span>`; } return out; }; STRIP.innerHTML = `<p>${W.hand}</p><div>${one('hand')}</div><p>${W.repeat}</p><div>${one('repeat')}</div>`; }
const SIZEPIC = (z) => { const k = { small: 15, mid: 20, large: 26 }[z]; return `<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><rect x="${15 - k / 2}" y="${15 - k / 2}" width="${k}" height="${k}" rx="3" fill="#dfe6ee" stroke="#1f2a44" stroke-width="2.4"/><rect x="${15 - k / 2}" y="${15 - k / 10}" width="${k}" height="${k / 5}" fill="#1f9a96"/></svg>`; }, WAYPIC = '<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><path d="M27 15H6M12 8l-7 7 7 7" fill="none" stroke="#1f2a44" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const TURNPIC = (strap) => { let a = -90, o = ''; const gs = strap ? [14, 62, 26, 80, 30, 58, 18, 72] : Array(8).fill(45); for (const s of gs) { const r = a * Math.PI / 180; o += `<path d="M${15 + Math.cos(r) * 8} ${15 + Math.sin(r) * 8}L${15 + Math.cos(r) * 13} ${15 + Math.sin(r) * 13}" stroke="#1f2a44" stroke-width="3" stroke-linecap="round"/>`; a += s; } return `<svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">${o}<circle cx="15" cy="15" r="3" fill="#0a8f87"/></svg>`; };
function card(c) { CARD.innerHTML = [[SIZEPIC(c.size), W.size, W.sizes[c.size]], [WAYPIC, W.cross, W.seconds(c.cross)], [TURNPIC(c.strap), W.turning, c.strap ? W.changing : W.steady]].map(([p, a, b]) => `<div>${p}<span>${a}</span><b>${b}</b></div>`).join(''); CARD.hidden = false; }
const closeCard = () => { CARD.hidden = true; };

// ---- Tomas's bubble ----
let bub = null; const bubble = (text) => { if (bub) bub.remove(); bub = null; if (text) { bub = el('div', 'cc-bubble'); bub.textContent = text; layer.append(bub); sfx('hm'); Z.tomas.nod(); } };

// ---- the band: "Pause", the two ways of catching, "Steady the claw" and the story button keep their places ----
const PB = pauseButton({ onPause: () => { advance(); paused = true; }, onResume: () => { last = performance.now(); paused = false; } }); PB.el.dataset.cc = 'pause';
const modeB = (k) => { const b = btn('', 'cc-mode', () => setMode(k)); b.type = 'button'; b.dataset.cc = k; b.innerHTML = `${k === 'hand' ? HAND_B : CLAW_B}<span>${W[k]}</span><i aria-hidden="true">${MARK.g}</i>`; return b; }, HB = modeB('hand'), RB = modeB('repeat');
const SB = btn(W.steadyOff, 'cc-steady', () => { setAim({ ...aim }, T); Q.steady = !Q.steady; CN.decisions++; if (Q.steady && !Q.saidSteady) { Q.saidSteady = true; says(W.c21); saidNow = 'c21'; } drawTray(); }); SB.type = 'button'; SB.dataset.cc = 'steady';
let choosing = null, saidNow = '';
function drawTray(kind = tray) { tray = kind; const show = (b, v) => { b.classList.toggle('gone', !v); b.disabled = !v; };
  const modes = Q.modesOpen; for (const [b, k] of [[HB, 'hand'], [RB, 'repeat']]) { show(b, modes); const on = !choosing && Q.mode === k && modes; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.dataset.press = on ? 'off' : 'wait'; b.dataset.pressRing = 'no'; b.dataset.pressOwn = ''; }
  show(SB, !choosing && Q.mode === 'hand'); SB.textContent = Q.steady ? W.steadyOn : W.steadyOff; SB.setAttribute('aria-pressed', Q.steady ? 'true' : 'false'); SB.dataset.press = 'quiet'; SB.dataset.pressOwn = ''; SB.dataset.pressShine = 'no'; if (kind === 'live') setTray([PB.el, HB, RB, SB]); }
let tray = '';
function live() { const s = K && K.c.strap; const want = Q.mode === 'hand' ? (s ? 'c10' : 'c6') : s && K.c.strap && Q.strap.misses >= 2 ? 'c11' : Q.hard || Q.run > 1 ? (s ? 'c10' : 'c9') : 'c9'; if (want !== saidNow && !(saidNow === 'c21' && Q.mode === 'hand' && Q.steady && !s)) { saidNow = want; says(want === 'c11' && Q.strap.misses > 2 ? W.c11more(Q.strap.misses) : W[want]); } }
function setMode(k) { const was = Q.mode; Q.mode = k; if (k === 'repeat' && was !== k) heldBreath(); if (choosing) { CN.decisions++; const f = choosing; choosing = null; drawTray(); drawMeasures(); live(); f(k); return; } if (was === k) return; CN.decisions++; runClaw(T); aim = { ...clawNow() }; if (K) K.plan = null; drawTray(); drawMeasures(); live(); }
const choose = () => new Promise((r) => { choosing = r; drawTray('live'); });
const H = async (words, rest = HOME) => { setHeld(true); Q.restAt = rest; await hold([].concat(words), { say: says, tray: setTray, button: btn, next: 'Next' }); saidNow = ''; };

// ---- the pointer ----
canvas.addEventListener('pointerleave', () => { if (Q.practice && !stopped()) { runClaw(T); aim = { ...HOME }; } });   // on the told pages the claw goes back to its place when the pointer goes to a button
canvas.addEventListener('pointermove', (e) => { if (stopped() || Q.mode !== 'hand') return; if (Q.practice && station.step !== 'told-3') return; const t = Math.min(at(performance.now()), at(e.timeStamp)); setAim(Z.toModel(e.clientX, e.clientY), Math.max(trail[0].t, t)); });
canvas.addEventListener('pointerdown', (e) => { if (paused || Q.idle) return; if (held) { if (!look(e.clientX, e.clientY, T)) empty(); return; } const t = Math.min(at(performance.now()), at(e.timeStamp)); if (Q.mode === 'hand') setAim(Z.toModel(e.clientX, e.clientY), t); grip(t, e.clientX, e.clientY); });
canvas.addEventListener('pointermove', (e) => { let on = false; if (K && K.view.root.visible && (K.state === 'free' || K.state === 'float')) { const [x, y] = Z.pagePoint(place(K, T).p); on = Math.hypot(e.clientX - x, e.clientY - y) < M.SIZES[K.c.size] * unit * 0.62; } view.classList.toggle('can', on); });
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button'); if (!b) return; const k = b.dataset.instruct; if (k === 'next' || k === 'last' || k === 'hold') CN.nexts++; if (k === 'last' || k === 'hold' || b.dataset.cc === 'go') CN.moveOn++; }, true); let lastPage = performance.now();
document.addEventListener('pointerdown', () => { if (!motor) { hum(true); motor = whirr(); } }, true);

// ---- every picture drawn ----
let idle = 0, look2 = 0;
function tick(t0, real) { const now = performance.now(), dt = advance(now); if (!stopped()) for (const c of [...clocks]) if (T >= c.t) { clocks.splice(clocks.indexOf(c), 1); c.f(); }
  if (K) { if (K.state === 'free' && Q.mode === 'hand' && !Q.practice && T > Math.max(K.t0, K.start - M.BACK) && T > K.t0) K.spent += dt; if (K.state === 'free' && kt() > K.c.cross + (Q.practice ? 0.6 : 2)) { K.start = T + (Q.practice ? 1.2 : 2.4); K.arrive = Q.practice ? 1.2 : 2.2; K.plan = null; if (K.c.strap) K.tries++; K.look = false; closeCard(); }
    if (K.state === 'bumped' && T - K.hitAt > 2.6 && kt() > -K.arrive) { K.state = 'free'; K.plan = null; } if (K.state === 'stuck' && T >= K.hitAt) { K.state = 'bumped'; Z.dropPale(); } if (K.state === 'float') K.ft += Math.min(0.1, real) * SPEED; }
  if (station.holdMiss && act && act.pale && frozen === null && T - act.t0 > 0.3) frozen = 0;   // for the pictures only: the second miss, held still
  // where the claw is, and the crate it carries
  let q = 0.12, claw = null, d = Z.CLAW_D(); if (Q.mode === 'repeat' && !held) runRepeat(); else if (!act && !held && Q.mode === 'hand') runClaw(T); if (held && !act && Q.restAt) { const c = clawNow(), k = Math.min(1, real * 4); putClaw(c.x + (Q.restAt.x - c.x) * k, c.y + (Q.restAt.y - c.y) * k); }   // while everything waits, the claw waits too, clear of the figures
 
  if (act && act.kind === 'catch') { const k = act.k, u = T - act.t0, home = !Q.practice; q = 0.84; const sway = act.loose ? swing(u) : 0;
    if (u < 0.3 || !home) { const p = u > 0.3 ? 0 : 0; void p; claw = [...Z.px(M.crateX(k.c, k.at) + (home ? 0 : 0), M.crateY(k.c, k.at))]; k.view.pose(act.p, act.deg + sway); if (!home && u > 1.3) { act = null; k.start = T + 3.4; Object.assign(k, { state: 'bumped', hitAt: T, hx: M.crateX(k.c, k.at), hy: M.crateY(k.c, k.at), hdeg: k.view.deg || 0 }); putClaw(M.crateX(k.c, k.at) , M.crateY(k.c, k.at)); } }
    else { const e = smooth((u - 0.3) / 0.8), A = act.p, B = Z.rackPlace(k.i), D0 = 4 - A[2], mid = Math.sin(e * Math.PI) * 0.7, p = [A[0] + (B[0] - A[0]) * e, A[1] + (B[1] - A[1]) * e + mid, A[2] + (B[2] - A[2]) * e + mid]; void D0; const near = Math.round((act.deg + 90) / 180) * 180 - 90, deg = act.deg + (near - act.deg) * e + sway; k.view.pose(p, deg, 1 + (Z.RACK_SIZE / k.view.size - 1) * e); claw = p;
      if (u > 1.1) { const by = act.by; k.view.remove(); Z.putOnRack(k.i, by, k.c.strap); sfx('latch'); const c = Z.toModel(...Z.pagePoint(B)); putClaw(Math.max(-6.2, c.x), Math.max(-1.6, c.y)); act = null; if (K === k) K = null; } } }
  else if (act && act.kind === 'bump') { const u = T - act.t0, wait = act.hold || 0; q = u < 0.12 ? 0.55 : u < wait ? 0.55 : 0.1; const back = Math.max(0, u - wait); claw = Z.px(act.at[0] - Math.sin(Math.min(1, back / 0.5) * Math.PI / 2) * 0.5, act.at[1] + Math.min(1, back / 0.5) * 0.45); if (back > 0.5) { putClaw(act.at[0] - 0.5, act.at[1] + 0.45); act = null; } }
  if (!claw) { const c = clawNow(); claw = Z.px(c.x, c.y); if (T - snap < 0.28 && snap > 0) q = 0.7; }
  if (Q.folded) { const e = smooth((T - Q.folded) / 1.2), a = Z.px(Q.foldFrom.x, Q.foldFrom.y); claw = [a[0] + (985 - a[0]) * e, a[1] + (52 - a[1]) * e]; q = e; }
  const P = K && K.state !== 'caught' && !(K.state === 'stuck') ? place(K, T) : K && K.state === 'stuck' ? { p: Z.world(K.hx, K.hy), deg: K.hdeg, tilt: 0, on: true } : null; if (P) { K.view.show(P.on); if (P.on) K.view.pose(P.p, P.deg, 1, P.tilt); K.view.flap(K.state === 'float' ? K.ft * 2 : T * 1.7); }
  const eyeOn = P && P.on ? P.p : Z.world(-2, -0.4); if (claw.length === 2) Z.setClaw(claw, d, q, eyeOn); else { const v = Z.pagePoint(claw), r = canvas.getBoundingClientRect(); Z.setClaw([(v[0] - r.left) / r.width * 1280, (v[1] - r.top) / r.height * 524], 4 - claw[2] - 0.5, q, eyeOn); }
  const cl = claw.length === 2 ? claw : null; if (motor && cl) { const v = lastClaw ? Math.hypot(cl[0] - lastClaw[0], cl[1] - lastClaw[1]) / Math.max(0.016, real) / 210 : 0; motor.speed(paused ? 0 : Math.min(1, v)); lastClaw = cl; }
  if (act && act.pulse) { act.pulse = false; Z.pulseClaw(); }
  if ((look2 += real) > 0.25) { look2 = 0; Z.tomas.look(P && P.on ? P.p : Z.world(-1, -0.4)); }
  if (watchEl) { const s = Math.floor(Q.measures.S[Q.mode].seconds + (K && Q.mode === 'hand' && K.state !== 'caught' ? K.spent : 0) + (K && Q.mode === 'repeat' && !K.c.strap && K.state === 'free' ? Math.max(0, Math.min(4, kt())) : 0)), x = `${s}`; if (x !== lastWatch) { lastWatch = x; watchEl.textContent = x; } }
  if (Q.knotting) Z.tomasHand(t0);
  const nothing = !document.querySelector('#tray button:not(:disabled):not(.mf-pause):not(.cc-steady)') && !(K && K.view.root.visible); if (nothing && !paused) { idle += real; CN.longestWait = Math.max(CN.longestWait, Math.round(idle * 10) / 10); } else idle = 0;
  drawOver(); }

// ---- the steps ----
const DEMO = { size: 'mid', cross: 9, strap: false };
async function told(n = 1) { Q.practice = true; col.classList.add('told'); Q.practised = false; Q.mode = 'hand'; K = newCrate(DEMO, 0, T + 0.4, 1.2); K.start = T - 2; Z.farCrates(3); drawStrip(); const handle = () => { if (!K || !K.view.root.visible) return null; const [x, y] = Z.pagePoint(K.view.root.position.toArray()); return { x, y, r: 0.78 * unit }; }; Q.idle = true;
  const list = [{ say: [W.l1], show() { setStep('told-1'); bubble(W.c1); }, hide() { bubble(null); } }, { say: [W.c2], show() { setStep('told-2'); point(handle); }, hide() { point(null); } },
    { say: [W.c3], show() { setStep('told-3'); Q.idle = false; Q.practised = false; }, hide() { Q.idle = true; aim = { ...HOME }; }, tryIt: { ready: () => Q.practised, showMe } },
    { say: [W.c4], show() { setStep('told-4'); aim = { ...HOME }; const iv = setInterval(() => { if (station.step !== 'told-4') return clearInterval(iv); if (K && K.state === 'free' && kt() > 0.6 && kt() < K.c.cross - 1 && !K.look) lookAt(true); }, 200); }, hide() { closeCard(); if (K) K.look = false; } }];
  const run = pages(list, { say: says, tray: setTray, button: btn, last: W.c5, seen: runKey('spacestation', 'spacestation.cargo.told') }); for (let i = 1; i < n; i++) { const b = document.querySelector('[data-instruct="next"]'); if (b) b.click(); else { Q.practised = true; await real(400); const c = document.querySelector('[data-instruct="next"]'); if (c) c.click(); } } if (n > 1) CN.nexts = 0;
  await run; point(null); closeCard(); Q.idle = false; Q.practice = false; col.classList.remove('told'); if (K) { K.view.remove(); K = null; } act = null; lastPage = performance.now(); }
async function showMe() { Q.idle = true; const good = () => K && K.state === 'free' && !act && kt() > 0.6 && kt() < K.c.cross - 3.2; while (!good()) await real(80); const n = M.nextLined(K.c, kt() + 1.6), x = M.crateX(K.c, n), y = M.crateY(K.c, n), k = K; setAim({ x, y }, T);
  await ghost([{ at: () => { const [a, b] = Z.pagePoint(Z.world(x, y)); return { x: a, y: b }; }, ms: Math.max(300, (n - kt()) * 1000 / SPEED - 100), press: true, then: () => { if (k.state === 'free') { T = k.start + n; last = performance.now(); putClaw(x, y); caught('hand', n, 0); } }, after: 900 }]); Q.idle = station.step !== 'told-3'; }

let lastStart = 0;
async function crates(list, offset, o = {}) { for (let j = o.skip || 0; j < list.length; j++) { const c = list[j], i = offset + j; setStep(c.strap ? 'strap' : offset === 0 && !Q.hard ? 'hand' : j > list.findIndex((x) => x.strap) ? 'rest-row' : 'nine'); const was = Q.mode; Z.farCrates(Math.min(3, 11 - i)); const k = await runCrate(c, i, { after: was === 'repeat' && lastStart > T - 4.2 ? lastStart : 0, on: () => live() }); lastStart = k.start; if (k.i === 4 && offset) void 0;
    if (c.strap) { Z.showStop(false); Z.dropPale(); await sleep(1.4); if (!Q.hard) await rest(); else knot(i); lastStart = 0; } } await sleep(1.5); }
async function knot(i) { Q.knotting = true; await real(1100); Z.knotOn(i); sfx('latch'); Q.knotting = false; Z.tomasRest(); }
async function asked() { setStep('asked'); bubble(W.c8); await H(W.c9); bubble(null); Q.modesOpen = true; says(W.c9); saidNow = 'c9'; await choose(); setHeld(false); }
async function rest() { setStep('rest'); await knot(7); Z.tomas.thumb(); await H(W.c12); says(W.c12); saidNow = 'c12'; await choose(); setHeld(false); lastStart = 0; }
// held after Reach's second miss: the stop sign, the crate still turning in the picture with a yellow ring, and the choice
missedNow = async () => { const k = K; if (!k || !k.c.strap) return; setStep('missed'); act = null; Z.dropPale(); Object.assign(k, { state: 'float', fx: Q.hard ? 3.0 : 0.9, fy: -0.25, ft: 0, fdeg: 40, ring: true, look: false }); putClaw(-1.6, 1.35); aim = { x: -1.6, y: 1.35 }; Z.showStop(true); sfx('stop'); const says11 = Q.strap.misses > 2 ? W.c11more(Q.strap.misses) : W.c11; await H(says11, { x: -1.6, y: 1.35 }); says(says11); saidNow = 'c11'; const m = await choose(); k.ring = false; k.look = false; closeCard(); Z.showStop(false);
  Object.assign(k, { state: 'bumped', hitAt: T, hx: k.fx, hy: k.fy, hdeg: 0, start: T + 5, arrive: 2.2, plan: null }); setHeld(false); setStep('strap'); void m; };

// ---- the rack: the claw folds away, the measures stand side by side, the result lines come and then their marks ----
let sheet = null; const cell = (v, u) => (v === null ? '–' : `<b>${v}</b> ${u}`);
function measureRows(R, cls = '') { const a = R.measures; return ['hand', 'repeat'].map((w) => { const m = a[w], none = m.cm === null; return `<tr class="${cls}"><th>${w === 'hand' ? HAND_B : CLAW_B}${W[w]}</th><td>${none ? '–' : cell(m.cm, W.cm(m.cm))}</td><td>${none ? '–' : cell(m.seconds, W.sec)}</td><td><b>${m.collisions}</b>${w === 'repeat' && a.strap.collisions ? ` <span class="cc-plus">${STRAP}<b>${a.strap.collisions}</b></span>` : ''}</td></tr>`; }).join(''); }
function recordValue() { const S = Q.measures, a = S.show('hand'), b = S.show('repeat'), all = [...new Set([...Q.strapsDone, Q.strap])]; return { hand: { caught: Q.tags.filter((x) => x === 'hand').length - Q.strapsDone.length, bumps: a.collisions }, repeat: { caught: Q.tags.filter((x) => x === 'repeat').length, misses: S.S.repeat.bumps }, strap: { repeatMisses: totalMisses(), caughtBy: all[0].by, ...(Q.hard ? { crates: 2 } : {}) }, measures: { hand: { cm: a.precision, seconds: a.each, collisions: a.collisions }, repeat: { cm: b.precision, seconds: b.each, collisions: b.collisions }, strap: { collisions: totalMisses() } }, ...(Q.hard ? { harder: true } : {}) }; }
const byHand = (R) => R.hand.caught + (R.strap.crates || 1);   // the record counts the strap crate by itself; the child's sentences count it with the crates caught by hand
const say16 = (R) => { const r = R.repeat.caught, hh = byHand(R), m = R.strap.repeatMisses; if (Q.hard) return r > 0 ? W.hardSome(r, hh) : W.hardNone; if (r === 0 && m === 0) return W.allHand(R.hand.bumps);  if (m >= 3) return W.kept(m); if (r >= 3) return W.both(r, hh); return W.mixture(r, hh); };
async function rack(quick = false) { setStep('rack'); Q.modesOpen = false; Q.idle = true; setTray([PB.el]); closeCard(); Q.foldFrom = { ...clawNow() }; Q.folded = T; if (!quick) await sleep(1.3); Z.tomas.cheer(); const R = Q.shownR || recordValue(), straps = Q.shownR ? [{ misses: R.strap.repeatMisses }] : Q.strapsDone; col.classList.add('done');
  const steadyN = Q.hard ? HARD.filter((c) => !c.strap).length : M.PART_TWO.filter((c) => !c.strap).length, lines = [[W.c13(R.repeat.caught, steadyN), R.repeat.caught === steadyN ? 'g' : 'f'], [W.c14(byHand(R), R.hand.bumps), R.hand.bumps === 0 ? 'g' : 'f'], ...(Q.hard ? [[W.straps2(straps[0].misses, straps[1].misses), 'g']] : straps.map((s) => [W.c15(s.misses), 'g']))];
  sheet = el('div', 'cc-sheet', `<table><thead><tr><th></th><th>${W.gap}</th><th>${W.each}</th><th>${W.bumps}</th></tr></thead><tbody>${Q.first ? measureRows(Q.first, 'was') : ''}${measureRows(R)}</tbody></table>${lines.map(([t, m]) => `<p><i class="mark ${m}">${MARK[m]}</i><span>${t}</span></p>`).join('')}`); layer.append(sheet); says(say16(R));
  if (!Q.at) { if (QS.get('record') !== 'none') result('cargo', R, { tags: [...Q.tags], looked: Q.looked }); if (R.strap.repeatMisses >= 1 && R.strap.caughtBy === 'hand' && R.repeat.caught >= 3) found(DISCOVERIES, 'cargo.choose', { at: Z.pagePoint(Z.rackPoint()) }); }
  try { parent.postMessage({ spaceStation: 'end', part: 'cargo' }, '*'); } catch (e) { /* played alone */ }
  if (!quick) await real(1100); sheet.classList.add('marked'); soundWon(); bright();
  return new Promise((res) => { const again = btn(W.c17, 'cc-again', () => { CN.decisions++; res('again'); }); again.type = 'button'; again.dataset.cc = 'again'; again.dataset.pressOwn = ''; again.dataset.press = 'quiet'; again.dataset.pressShine = 'no'; const go = btn(W.goOn, 'sun next', () => { setStep('end'); try { parent.postMessage({ spaceStation: 'next', part: 'cargo' }, '*'); } catch (e) { /* played alone */ } sfx('tick'); void res; }); go.type = 'button'; go.dataset.cc = 'go'; PB.el.remove(); setTray([again, go]); if (!Q.first) Q.first = R; Q.lastR = R; }); }
async function again() { setStep('again'); const pick = await new Promise((res) => { const one = (t, k) => { const b = btn(t, 'cc-mode', () => res(k)); b.type = 'button'; b.dataset.cc = k; b.dataset.press = 'wait'; b.dataset.pressRing = 'no'; b.dataset.pressOwn = ''; return b; }; setTray([one(W.same, 'same'), one(W.harder, 'harder')]); }); CN.decisions++; startAgain(pick === 'harder'); return row2(pick === 'harder'); }
function startAgain(hard) { if (sheet) sheet.remove(); sheet = null; col.classList.remove('done'); Q.first = Q.lastR || Q.first; Q.shownR = null; Q.run++; Q.hard = hard; blank(); Z.clearRack(); Z.showWing(hard); Q.folded = 0; Q.idle = false; Q.steady = false; Q.mode = 'hand'; Q.modesOpen = false; act = null; putClaw(HOME.x, HOME.y); pinFirst(); drawMeasures(); drawStrip(); drawTray('live'); saidNow = ''; }
let pinned = null; function pinFirst() { if (pinned) pinned.remove(); if (!Q.first) return; const m = Q.first.measures; pinned = el('div', 'cc-pin', ['hand', 'repeat'].map((w) => `<div>${w === 'hand' ? HAND : CLAW}<span>${m[w].cm === null ? '–' : `${m[w].cm} ${W.cm(m[w].cm)}`}</span><span>${m[w].seconds === null ? '–' : `${m[w].seconds} ${W.sec}`}</span><span>${W.bumps} ${m[w].collisions}</span></div>`).join('')); layer.append(pinned); }
async function row2(hard) { const open = () => { Q.modesOpen = true; drawTray('live'); }; if (hard) { open(); await crates(HARD, 0); } else { await crates(M.PART_ONE, 0); open(); await crates(M.PART_TWO, 3); } if (pinned) { pinned.remove(); pinned = null; } return rackLoop(); }
async function rackLoop(quick) { for (;;) { const r = await rack(quick); if (r === 'again') { await again(); return; } } }

// ---- where a press goes, for the scripts only: the places of the buttons and of the crate, now and at the next moment its handle is upright ----
function targets(lead = 1.5) { const out = { buttons: {}, crate: null, meet: null, now: Date.now() }; for (const b of document.querySelectorAll('button')) { const r = b.getBoundingClientRect(); if (r.width && !b.disabled && getComputedStyle(b).visibility !== 'hidden') out.buttons[b.dataset.cc || b.dataset.instruct || b.className] = [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }
  if (K && (K.state === 'free' || K.state === 'float')) { const t = at(performance.now()), q = t - K.start; if (K.state === 'float') out.crate = Z.pagePoint(Z.world(K.fx, K.fy)); else { if (q > 0 && q < K.c.cross) out.crate = Z.pagePoint(Z.world(M.crateX(K.c, q), M.crateY(K.c, q))); const n = K.c.strap ? nextNear(K, q + lead) : M.nextLined(K.c, Math.max(0, q + lead)); out.meet = n !== null && n < K.c.cross && n >= 0 && !stopped() ? { at: Date.now() + (n - q) * 1000 / SPEED, p: Z.pagePoint(Z.world(M.crateX(K.c, n), M.crateY(K.c, n))) } : null; } out.strap = K.c.strap; out.i = K.i; } return out; }

// ---- the order of the level, and the names for ?at= ----
function give(n, tags, o = {}) { Q.at = true; Q.tags = tags.slice(0, n); Q.tags.forEach((by, i) => { Q.rows[i] = { by, hand: i < 2 && by === 'hand' ? 1 : 0, repeat: 0, steady: !!o.steady && i === 1, strap: i === 7 }; Z.putOnRack(i, by, i === 7, i === 7 && n > 8); const m = Q.measures; if (by === 'hand') { m.caught('hand', 14); m.S.hand.seconds += 11; } else { m.caught('repeat', 0); m.S.repeat.seconds += 4; } }); Q.measures.S.hand.bumps = Math.min(2, n); if (n > 7) { Q.rows[7].repeat = 2; Q.strap = { misses: 2, bumps: 2, by: 'hand' }; Q.strapsDone = [Q.strap]; } drawStrip(); drawMeasures(); }
async function main() { const AT = QS.get('at') || '', TG = READY.cargo.tags; drawMeasures(); drawStrip(); putClaw(HOME.x, HOME.y); aim = { ...HOME }; Z.go(tick, () => !!(K && !Q.practice && !held)); glass(DISCOVERIES, { slip: 'top' }); window.ready = true;
  const part2 = async (skip = 0) => { await crates(M.PART_TWO, 3, { skip }); await rackLoop(); }, open = (mode) => { Q.modesOpen = true; Q.mode = mode; drawTray('live'); drawMeasures(); };
  const told1 = /^told-(\d)$/.exec(AT); if (!AT || told1) { showTitle(view, 'Space Station', 'Cargo Catch', 3000); await told(told1 ? +told1[1] : 1); }
  if (!AT || told1 || AT === 'hand' || AT === 'looked' || AT === 'steady') { drawTray('live'); live(); if (AT === 'looked') after(4.2, () => lookAt()); if (AT === 'steady') { SB.click(); } await crates(M.PART_ONE, 0); await asked(); return part2(); }
  if (AT === 'asked') { give(3, TG); await asked(); return part2(); }
  if (AT === 'nine') { give(3, TG); open('repeat'); return part2(); }
  if (AT === 'strap' || AT === 'missed') { give(7, TG); open('repeat'); if (AT === 'missed') { const on = setInterval(() => { if (K) { clearInterval(on); K.tried = 2; K.tries = 2; row(K).repeat = 2; Q.strap.misses = 2; drawStrip(); drawMeasures(); missedNow(); } }, 50); } return part2(4); }
  if (AT === 'rest') { give(8, TG); Q.modesOpen = true; await rest(); return part2(5); }
  if (AT === 'rack' || AT === 'rack-figures') { give(12, TG); Q.shownR = READY.cargo.first; return rackLoop(AT === 'rack-figures'); }
  if (AT === 'again') { give(12, TG); Q.first = Q.lastR = READY.cargo.first; Q.folded = -9; Q.foldFrom = { ...HOME }; says(W.mixture(8, 4)); return again(); }
  if (AT === 'again-hidden') { Q.first = Q.lastR = READY.cargo.first; startAgain(true); return row2(true); } }
main();
