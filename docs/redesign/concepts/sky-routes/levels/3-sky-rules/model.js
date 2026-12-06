// Sky Rules: the sums behind the eight flights. Nothing here draws anything, so a plain Node script can check it (check-model.mjs).
// Every number comes from BRIEF.md, sections "The eight flights" and "What the gap rule does at a meeting".
//
// A test is { painted: [[i, j], ...], gap: 1 | 5 | 20, heights: 1 | 2 } and the child's pads (three site numbers).
// runTest(rules, pads) gives back every flight's way and timeline, every meeting, wait and pin, and the result rows' numbers.
import { POINTS, SITES, AREAS, CLOSED } from '../../district/layout.js';
import { findWay, cellOf, cellMiddle, lineCells, areasCrossed } from '../../district/routes.js';

export const SPEED = 29;          // units a second, for every craft in this level (raise only this if a wave is longer than 12 seconds)
export const RISE = 1;            // seconds to rise from the ground to the flying height, and to come down again
export const MEET = 4;            // two flights closer than this, at the same height, have a meeting
export const GAP_WORDS = { 1: '1 drone long', 5: '5 drones long', 20: '20 drones long' };
const key = (i, j) => `${i},${j}`;

// The cells that cannot be painted: the launch point, the hospital, the three taxi stops, the child's three pads and the four cells that are always closed
export function lockedCells(pads) {
  const s = new Map(), add = (p, why) => { const [i, j] = cellOf(p[0], p[2]); s.set(key(i, j), why); };
  add(POINTS.launch, 'launch'); add(POINTS.hospitalPad, 'hospital'); for (const p of Object.values(POINTS.stops)) add(p, 'stop');
  for (const n of pads) { const site = SITES[n - 1]; if (site) s.set(key(...site.cell), 'pad'); }
  for (const c of CLOSED) s.set(key(...c), 'closed');
  return s;
}
// which area a cell belongs to, or null
export const areaOf = (i, j) => { for (const [name, list] of Object.entries(AREAS)) if (list.some((c) => c[0] === i && c[1] === j)) return name; return null; };

// The eight flights of the table, in the order of the table
export function flightsFor(pads) {
  const P = (n) => SITES[(pads[n] || [1, 3, 6][n]) - 1].at, L = POINTS.launch, S = POINTS.stops;
  return [
    { n: 1, craft: 'drone', from: L, to: P(0), wave: 1, leave: 0 },
    { n: 2, craft: 'taxi', from: L, to: S.west, wave: 1, leave: 0 },
    { n: 3, craft: 'taxi', from: S.west, to: L, wave: 1, leave: 0, backOf: 2 },
    { n: 4, craft: 'taxi', from: L, to: S.lakeside, wave: 2, leave: 0 },
    { n: 6, craft: 'drone', from: L, to: POINTS.hospitalPad, wave: 2, leave: 2 },
    { n: 7, craft: 'drone', from: L, to: P(1), wave: 2, leave: 4 },
    { n: 5, craft: 'taxi', from: S.oldTown, to: L, wave: 3, arrive: 8 },
    { n: 8, craft: 'drone', from: P(2), to: L, wave: 3, arrive: 8 },
  ];
}
const same = (a, b) => Math.abs(a[0] - b[0]) < 1e-6 && Math.abs(a[2] - b[2]) < 1e-6;
const isLaunch = (p) => same(p, POINTS.launch);

// ---- one flight's nominal path: rise 1 second, fly the way at the flying height, come down 1 second --------------------------------------
// legs are { a, b, dur } in nominal time τ from 0; pos(τ) gives the point
function pathOf(f, way, cruise) {
  const pts = way.points.map((p) => [p[0], cruise, p[2]]), legs = [], start = [f.from[0], f.from[1], f.from[2]], end = [f.to[0], f.to[1], f.to[2]];
  legs.push({ a: start, b: pts[0], dur: RISE, vertical: true });
  for (let k = 1; k < pts.length; k++) { const a = pts[k - 1], b = pts[k], l = Math.hypot(b[0] - a[0], b[2] - a[2]); if (l > 1e-9) legs.push({ a, b, dur: l / SPEED }); }
  legs.push({ a: pts[pts.length - 1], b: end, dur: RISE, vertical: true });
  let t = 0; for (const g of legs) { g.t0 = t; t += g.dur; }
  const total = t;
  const pos = (tau) => { tau = Math.max(0, Math.min(total, tau)); let g = legs[legs.length - 1]; for (const q of legs) if (tau <= q.t0 + q.dur) { g = q; break; } const k = g.dur ? (tau - g.t0) / g.dur : 1; return [g.a[0] + (g.b[0] - g.a[0]) * k, g.a[1] + (g.b[1] - g.a[1]) * k, g.a[2] + (g.b[2] - g.a[2]) * k]; };
  // the nominal time at which the flight is `d` units of flying (on the ground plan) before nominal time tau; never before the end of the rise
  const before = (tau, d) => Math.max(RISE, tau - d / SPEED);
  return { legs, total, pos, before, cruisePts: pts };
}

// ---- the actual timeline: the nominal path with waits put in ----------------------------------------------------------------------------
// an insertion is { tau, dur, kind: 'ground' | 'hover' | 'pass', ... }. While it lasts the flight stays at pos(tau) (or flies its half circle).
function timeline(path, leave, ins) {
  const list = [...ins].sort((a, b) => a.tau - b.tau);
  const waits = list.reduce((s, q) => s + q.dur, 0), end = leave + path.total + waits;
  // actual time t → [x, y, z] and what the flight is doing
  const at = (t) => {
    let u = t - leave; if (u <= 0) return { p: path.pos(0), state: 'ground', before: true };
    let shift = 0;
    for (const q of list) {
      const startActual = q.tau + shift;
      if (u < startActual) break;
      if (u < startActual + q.dur + (q.kind === 'pass' ? q.span : 0)) {
        const v = u - startActual;
        if (q.kind === 'pass') {
          const hover = q.dur + q.span - q.arcDur;
          if (v < hover) return { p: path.pos(q.tau), state: 'waiting', q };
          const a = (v - hover) / q.arcDur, c = q.centre, d = q.dir, r = q.right, R = 5;
          return { p: [c[0] - d[0] * R * Math.cos(Math.PI * a) + r[0] * R * Math.sin(Math.PI * a), c[1], c[2] - d[1] * R * Math.cos(Math.PI * a) + r[1] * R * Math.sin(Math.PI * a)], state: 'passing', q };
        }
        return { p: path.pos(q.tau), state: q.kind === 'ground' ? 'ground' : 'waiting', q };
      }
      shift += q.dur;
    }
    if (u - shift >= path.total) return { p: path.pos(path.total), state: 'landed' };
    return { p: path.pos(u - shift), state: 'flying' };
  };
  return { at, end, waits, leave };
}

// the direction of travel (unit, on the ground plan) at nominal time tau
const dirAt = (path, tau) => { const a = path.pos(tau - 0.05), b = path.pos(tau + 0.05), dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz); return l > 1e-6 ? [dx / l, dz / l] : null; };
const vel = (path, tau) => { const a = path.pos(tau - 0.05), b = path.pos(tau + 0.05); return [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; };
const angle = (u, v) => { const lu = Math.hypot(...u), lv = Math.hypot(...v); if (lu < 1e-6 || lv < 1e-6) return 0; return Math.acos(Math.max(-1, Math.min(1, (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (lu * lv)))) * 180 / Math.PI; };

// A repair of the shared way-finding, made here because the district may not be changed (see QUESTIONS.md). findWay's first and last pieces run
// from the start point itself, not from the middle of its cell, so a corner step can cut through a closed cell (flight 8 from site 6 cut
// through Heron Lake). Where the first or last piece crosses a closed cell, the way goes through the middle of the start's (or end's) cell first.
function mendWay(way, painted) {
  if (!way || way.straight) return way;
  const shut = new Set([...painted, ...CLOSED].map((c) => key(...c))), pts = [...way.points], n = pts.length;
  const cuts = (a, b) => lineCells(a, b).some(([i, j]) => shut.has(key(i, j)) && key(i, j) !== key(...cellOf(a[0], a[2])) && key(i, j) !== key(...cellOf(b[0], b[2])));
  const mid = (p) => { const [i, j] = cellOf(p[0], p[2]), [x, z] = cellMiddle(i, j); return [x, p[1], z]; };
  if (n > 2 && cuts(pts[n - 2], pts[n - 1])) pts.splice(n - 1, 0, mid(pts[n - 1]));
  if (n > 2 && cuts(pts[0], pts[1])) pts.splice(1, 0, mid(pts[0]));
  const flat = (a, b) => Math.hypot(b[0] - a[0], b[2] - a[2]); let length = 0; for (let k = 1; k < pts.length; k++) length += flat(pts[k - 1], pts[k]);
  return { ...way, points: pts, length, ratio: length / flat(pts[0], pts[pts.length - 1]) };
}

export function runTest(rules, pads = [1, 3, 6]) {
  const painted = (rules.painted || []).map((c) => [c[0], c[1]]), gap = rules.gap || 1, two = rules.heights === 2;
  const flights = flightsFor(pads).map((f) => ({ ...f }));
  // ways
  const byN = {}; for (const f of flights) byN[f.n] = f;
  for (const f of flights) {
    if (f.backOf) { const w = byN[f.backOf].way; f.way = w ? { ...w, points: [...w.points].reverse() } : null; }
    else f.way = mendWay(findWay(f.from, f.to, painted), painted);
    f.ratio = f.way ? (f.way.straight ? 1 : f.way.ratio) : null;
    f.cruise = two ? (isLaunch(f.from) ? 18 : 26) : 22;
    if (f.way) { f.path = pathOf(f, f.way, f.cruise); f.areas = areasCrossed(f.way.points); }
  }
  // leave times of wave 3: so that each arrives at second 8. If that would be before second 0, the whole wave is moved later (see QUESTIONS.md)
  for (const f of flights) if (f.arrive !== undefined) f.leave = f.path ? f.arrive - f.path.total : 0;
  const w3 = flights.filter((f) => f.wave === 3 && f.path), lo = Math.min(0, ...w3.map((f) => f.leave)); for (const f of w3) f.leave -= lo;

  // meetings, as if nothing waited
  const meetings = [];
  for (const w of [1, 2, 3]) {
    const list = flights.filter((f) => f.wave === w && f.path);
    for (let a = 0; a < list.length; a++) for (let b = a + 1; b < list.length; b++) {
      const A = list[a], B = list[b]; if (A.cruise !== B.cruise) continue;
      const t0 = Math.max(A.leave, B.leave), t1 = Math.min(A.leave + A.path.total, B.leave + B.path.total); if (t1 < t0) continue;
      let best = Infinity, bt = null;
      for (let k = 0; t0 + k * 0.1 <= t1 + 1e-9; k++) { const t = t0 + k * 0.1, p = A.path.pos(t - A.leave), q = B.path.pos(t - B.leave), d = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]); if (d < best - 1e-6) { best = d; bt = t; } }
      if (best < MEET) {
        const ta = bt - A.leave, tb = bt - B.leave, p = A.path.pos(ta), q = B.path.pos(tb), headOn = angle(vel(A.path, ta), vel(B.path, tb)) > 150;
        const lo = A.n < B.n ? A : B, hi = A.n < B.n ? B : A;
        meetings.push({ wave: w, a: lo.n, b: hi.n, t: bt, at: [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2], headOn, dist: best });
      }
    }
  }

  // what the gap rule does at each meeting
  const ins = {}; for (const f of flights) ins[f.n] = [];
  const pins = [], closeCalls = [];
  const tauOf = (f, t) => t - f.leave, atTakeOff = (f, t) => tauOf(f, t) <= RISE + 1e-6;
  for (const m of meetings) {
    const A = byN[m.a], B = byN[m.b];
    if (gap === 1) { closeCalls.push(m); pins.push({ kind: 'close', at: m.at, wave: m.wave, t: m.t, text: `Flights ${m.a} and ${m.b} passed here with only 1 drone's length between them.`, a: m.a, b: m.b }); continue; }
    if (gap === 5) {
      if (m.headOn) {
        for (const F of [A, B]) { const tm = tauOf(F, m.t), d = dirAt(F.path, tm) || [1, 0], c = F.path.pos(tm), tau = Math.max(RISE, tm - 5 / SPEED);
          const arcDur = Math.PI * 5 / SPEED, span = 10 / SPEED;
          ins[F.n].push({ kind: 'pass', tau, dur: 3, span, arcDur, centre: c, dir: d, right: [-d[1], d[0]], meeting: m }); }
        pins.push({ kind: 'headon', at: m.at, wave: m.wave, t: m.t, text: `Flights ${m.a} and ${m.b} met head-on here and had to pass round each other.`, a: m.a, b: m.b });
      } else {
        const F = B; if (atTakeOff(F, m.t)) ins[F.n].push({ kind: 'ground', tau: 0, dur: 1, meeting: m });
        else ins[F.n].push({ kind: 'hover', tau: F.path.before(tauOf(F, m.t), 10), dur: 1, meeting: m });
      }
    }
    if (gap === 20) for (const F of [A, B]) { if (atTakeOff(F, m.t)) ins[F.n].push({ kind: 'ground', tau: 0, dur: 3, meeting: m }); else ins[F.n].push({ kind: 'hover', tau: F.path.before(tauOf(F, m.t), 20), dur: 3, meeting: m }); }
  }
  // with a gap of 20, a flight that leaves from the same place as an earlier flight of its wave is held 2 seconds more on the ground
  if (gap === 20) for (const w of [1, 2, 3]) { const list = flights.filter((f) => f.wave === w && f.path); list.forEach((f, k) => { if (list.slice(0, k).some((e) => same(e.from, f.from))) ins[f.n].push({ kind: 'ground', tau: 0, dur: 2, hold: true }); }); }

  // timelines, waits, lateness
  for (const f of flights) {
    if (!f.path) { f.flew = false; f.late = false; continue; }
    f.flew = true; f.tl = timeline(f.path, f.leave, ins[f.n]); f.waits = f.tl.waits; f.ins = ins[f.n];
    f.late = f.waits >= 3 - 1e-9 || f.ratio > 1.5;
    // a pin for every wait (the waits on the ground before take-off are one pin); the half circle of a head-on meeting has its own pin above
    const ground = f.ins.filter((q) => q.kind === 'ground').reduce((s, q) => s + q.dur, 0);
    if (ground) { const p = f.path.pos(0); pins.push({ kind: 'wait', at: [p[0], p[1], p[2]], wave: f.wave, t: f.leave, text: `Flight ${f.n} waited here for ${ground} ${ground === 1 ? 'second' : 'seconds'}.`, a: f.n, s: ground }); }
    let shift = 0; for (const q of [...f.ins].sort((a, b) => a.tau - b.tau)) { if (q.kind === 'hover') { const p = f.path.pos(q.tau); pins.push({ kind: 'wait', at: p, wave: f.wave, t: f.leave + q.tau + shift, text: `Flight ${f.n} waited here for ${q.dur} ${q.dur === 1 ? 'second' : 'seconds'}.`, a: f.n, s: q.dur }); } shift += q.dur; }
  }
  // the three areas: the first flight of the whole test (by wave, then by time) to enter each one
  const AREA_PIN = { school: (n) => `Flight ${n} flew over the school here.`, lake: (n) => `Flight ${n} flew over Heron Lake here.`, planes: (n) => `Flight ${n} met an aeroplane here.` };
  const areaCells = {}; for (const [name, list] of Object.entries(AREAS)) areaCells[name] = new Set(list.map((c) => key(...c)));
  const entries = [];
  for (const f of flights) if (f.flew) for (const name of Object.keys(AREAS)) if (f.areas[name]) {
    for (let t = f.leave; t <= f.tl.end + 1e-9; t += 0.05) { const { p } = f.tl.at(t), [i, j] = cellOf(p[0], p[2]); if (areaCells[name].has(key(i, j))) { entries.push({ area: name, n: f.n, craft: f.craft, wave: f.wave, t, at: p }); break; } }
  }
  const firsts = {}; for (const e of entries.sort((a, b) => a.wave - b.wave || a.t - b.t)) if (!firsts[e.area]) firsts[e.area] = e;
  for (const e of Object.values(firsts)) pins.push({ kind: e.area, at: e.at, wave: e.wave, t: e.t, text: AREA_PIN[e.area](e.n), a: e.n });

  // the waves
  const waves = [1, 2, 3].map((w) => { const list = flights.filter((f) => f.wave === w); return { w, flights: list.map((f) => f.n), length: Math.max(0, ...list.filter((f) => f.flew).map((f) => f.tl.end)) }; });

  // the result's numbers
  const flown = { school: !!firsts.school, lake: !!firsts.lake, planes: !!firsts.planes };
  const flewN = flights.filter((f) => f.flew).length, noWay = 8 - flewN, onTime = flights.filter((f) => f.flew && !f.late).length;
  const headOnSlow = gap !== 1 && meetings.some((m) => m.headOn);
  const longWay = flights.some((f) => !f.flew || f.ratio > 1.5);
  return { rules: { painted, gap, heights: two ? 2 : 1 }, pads, flights, byN, meetings, closeCalls, pins, firsts, entries, waves, flown, onTime, noWay, headOnSlow, longWay,
    late: flights.filter((f) => f.late).map((f) => f.n), longestWave: Math.max(...waves.map((w) => w.length)) };
}

// the record's `rules` for a test
export function rulesRecord(rules) {
  const p = new Set(rules.painted.map((c) => key(...c))), zones = {}; for (const [name, list] of Object.entries(AREAS)) zones[name] = list.every((c) => p.has(key(...c)));
  const extra = rules.painted.filter((c) => !areaOf(c[0], c[1])).length;
  return { painted: rules.painted.map((c) => [c[0], c[1]]), zones, extra, gap: rules.gap, heights: rules.heights };
}
// the cells of an address, "4.7,10.3" → [[4, 7], [10, 3]]
export const parseCells = (s) => (s || '').split(',').map((q) => q.trim()).filter(Boolean).map((q) => q.split('.').map(Number)).filter((c) => c.length === 2 && c.every(Number.isFinite));
