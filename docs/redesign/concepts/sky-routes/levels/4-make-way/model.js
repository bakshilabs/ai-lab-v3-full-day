// Make Way!: the sky at 17:30 as plain numbers. Nothing here draws anything and nothing imports three.js, so a plain Node script
// (check.mjs) can run the same flights as the page. Every number comes from levels/4-make-way/BRIEF.md; the few that the brief does not
// give are listed in QUESTIONS.md.
//
// Lengths are measured on the ground, in x and z only: "nothing may fly close to it at any height".
// A place on the emergency line is called by how far along it is (0 at the hospital, 1 at Old Town); `side` is measured along the
// direction (0.361, -0.933), which points to the line's north side.
import { POINTS } from '../../district/layout.js';
import { findWay } from '../../district/routes.js';

export const PATHS = ['none', 'narrow', 'wide', 'whole'];
export const PATH_NAME = { none: 'No path', narrow: 'Narrow path', wide: 'Wide path', whole: 'The whole sky' };
export const PATH_REACH = { none: 0, narrow: 4, wide: 15, whole: Infinity };   // how far the path reaches to each side of the line

export const A = [POINTS.hospitalPad[0], POINTS.hospitalPad[2]], B = [POINTS.stops.oldTown[0], POINTS.stops.oldTown[2]];
export const LEN = Math.hypot(B[0] - A[0], B[1] - A[1]);                              // 99.7
export const U = [(B[0] - A[0]) / LEN, (B[1] - A[1]) / LEN];                          // along the line
export const N = [U[1], -U[0]];                                                       // (0.361, -0.933): the north side
export const at = (f, side = 0) => [A[0] + U[0] * f * LEN + N[0] * side, A[1] + U[1] * f * LEN + N[1] * side];
export const alongOf = (p) => (p[0] - A[0]) * U[0] + (p[1] - A[1]) * U[1];           // in units, from the hospital
export const sideOf = (p) => (p[0] - A[0]) * N[0] + (p[1] - A[1]) * N[1];
// the shortest distance from a point to the emergency line (the segment, not the endless line)
export const toLine = (p) => { const a = Math.max(0, Math.min(LEN, alongOf(p))), q = [A[0] + U[0] * a, A[1] + U[1] * a]; return Math.hypot(p[0] - q[0], p[1] - q[1]); };

export const E_FAST = 6; export let E_SLOW = 2; export const setSlow = (v) => { E_SLOW = v; }; export const FLEET_SPEED = 3, DOWN_SPEED = 3, NEAR_SLOW = 8, NEAR_STOP = 6, PASS_BY = 20, MIN_PER_SEC = 1 / 2.75;
// Timings tuned so that every case of the brief's table falls inside its range (the director's decision 6). See QUESTIONS.md.
// The five crossers fly at 1.6 units a second and Taxi 7 at 1.4, a little slower, so that it is near the line for longer. Taxi 7 is timed to meet the emergency drone when it flies along a wide path,
// so that a Taxi 7 nobody clicks holds it up. The emergency drone stops for any craft still in the air within 6 units ahead of it, and waits
// half a second more after it has passed. A craft that has come down below 12 units no longer slows it.
export const TUNE = { crossSpeed: 1.6, t7Speed: 1.4, t7Meet: 'wide', ahead: true, hold: 0.5, downQuiet: true };
export const minutesOf = (sec) => Math.round(sec * MIN_PER_SEC);
const HEIGHT = { one: 22, low: 18, high: 26 };

// ---- the 24 other craft ----------------------------------------------------------------------------------------------------------------------
// A craft's own way is a function of its own clock: pos(tau) gives [x, z, height, heading]. Its clock stops while it waits.
const pingPong = (len, speed, stop, s0) => { const leg = len / speed, cyc = 2 * (leg + stop); return (tau) => { let t = ((s0 * leg + tau) % cyc + cyc) % cyc; if (t < leg) return { f: t / leg, out: true }; t -= leg; if (t < stop) return { f: 1, out: true, stopped: true }; t -= stop; if (t < leg) return { f: 1 - t / leg, out: false }; return { f: 0, out: false, stopped: true }; }; };
// a polyline [[x, z], ...] and the place a share of the way along it
function polyline(pts) { const L = [0]; for (let k = 1; k < pts.length; k++) L.push(L[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1])); const len = L[L.length - 1];
  return { pts, len, at(f) { const d = Math.max(0, Math.min(1, f)) * len; let k = 1; while (k < pts.length - 1 && L[k] < d) k++; const a = pts[k - 1], b = pts[k], seg = L[k] - L[k - 1] || 1, t = (d - L[k - 1]) / seg; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, b[0] - a[0], b[1] - a[1]]; } }; }
// the height of a craft: one height, or two (18 on the way out and 26 on the way back). It changes smoothly near each end of a way
const heightOf = (heights, out, nearEnd) => { if (heights !== 2) return HEIGHT.one; const h = out ? HEIGHT.low : HEIGHT.high, o = out ? HEIGHT.high : HEIGHT.low; return nearEnd < 1 ? o + (h - o) * (0.5 + 0.5 * nearEnd) : h; };

export const CROSS_AT = [0.15, 0.3, 0.5, 0.7, 0.85], CROSS_KIND = ['drone', 'taxi', 'taxi', 'drone', 'taxi'], CROSS_NORTH = [true, false, true, false, true];
export const OTHER_POINTS = { A: [39, -9], B: [36, -45], D: [-12, -48], E: [-57, -33], F: [6, -36], G: [-36, -48], H: [60, -18], I: [66, -3], J: [-60, 27], K: [-54, 36], L: [-30, 36], M: [-6, 42], N: [10, 48] };
export const OTHER_PAIRS = ['AB', 'AD', 'AH', 'AI', 'BH', 'BF', 'DF', 'DG', 'EG', 'ED', 'FH', 'GF', 'BD', 'JL', 'KM', 'LN', 'JM'];
const TAXI_PAIRS = new Set(['AB', 'BH', 'ED', 'JM', 'LN']);

// Makes the list of the 24 craft for the child's rules: painted cells (closed to the seventeen) and heights (1 or 2).
export function makeFleet(rules, meet = null) {
  const heights = rules && rules.heights === 1 ? 1 : 2, painted = (rules && Array.isArray(rules.painted)) ? rules.painted : [], list = [], notes = [];
  // five crossers, to and fro between 26 units north and 26 units south of their place on the line, each timed to meet the emergency drone
  CROSS_AT.forEach((f, k) => { const tf = meet ? meet[k] : f * LEN / E_FAST, travel = 52, north = CROSS_NORTH[k], sp = k === 2 ? TUNE.t7Speed : TUNE.crossSpeed;
    // s is how far along its round trip (104 units) it is: the first half goes from its own side to the other side
    const s0 = (((26 - sp * tf) % 104) + 104) % 104;
    const pos = (tau) => { const s = (s0 + sp * tau) % 104, first = s < 52, d = first ? 26 - s : -26 + (s - 52), side = north ? d : -d, out = first === north; // out: going south
      const near = Math.min(s, Math.abs(52 - s), 104 - s) / 3; const p = at(f, side), dir = (first ? -1 : 1) * (north ? 1 : -1);
      return [p[0], p[1], heightOf(heights, out, near), Math.atan2(N[0] * dir, N[1] * dir)]; };
    list.push({ id: `crosser${k + 1}`, kind: CROSS_KIND[k], role: 'crosser', place: f, pos, taxi7: k === 2 }); void travel; });
  // two neighbours beside the line, 10 units to its side, to and fro between 0.2 and 0.8 of the way along; both set off towards Old Town
  for (const [id, kind, side, start] of [['nextNorth', 'drone', 10, 0.6], ['nextSouth', 'taxi', -10, 0.4]]) {
    const run = 0.6 * LEN, s0 = (start - 0.2) * LEN;
    const pos = (tau) => { const s = (s0 + FLEET_SPEED * tau) % (2 * run), first = s < run, a = 0.2 * LEN + (first ? s : 2 * run - s), near = Math.min(s, Math.abs(run - s), 2 * run - s) / 3, p = at(a / LEN, side), dir = first ? 1 : -1;
      return [p[0], p[1], heightOf(heights, first, near), Math.atan2(U[0] * dir, U[1] * dir)]; };
    list.push({ id, kind, role: 'neighbour', pos });
  }
  // seventeen others between pairs of points, by findWay with the painted cells closed, stopping 2 seconds at each end
  OTHER_PAIRS.forEach((pair, i) => { const k = i + 1, P = OTHER_POINTS[pair[0]], Q = OTHER_POINTS[pair[1]];
    let pts = null; const way = findWay([P[0], 22, P[1]], [Q[0], 22, Q[1]], painted);
    if (way) pts = way.points.map((q) => [q[0], q[2]]);
    const near = (ps) => { let m = Infinity; const pl = polyline(ps); for (let t = 0; t <= 400; t++) { const q = pl.at(t / 400); m = Math.min(m, toLine(q)); } return m; };
    let straight = !pts; if (pts && near(pts) < 20) { notes.push(`${pair}: the way round comes within ${near(pts).toFixed(1)} units of the line, so it flies straight`); straight = true; }
    if (straight) pts = [P, Q];
    const line = polyline(pts), m = near(pts); if (m < 20) notes.push(`${pair}: even the straight line comes within ${m.toFixed(1)} units`);
    const s0 = (0.37 * k) % 1, pp = pingPong(line.len, FLEET_SPEED, 2, s0);
    const pos = (tau) => { const r = pp(tau), q = line.at(r.f), dir = r.out ? 1 : -1, nearEnd = Math.min(r.f, 1 - r.f) * line.len / 3; return [q[0], q[1], heightOf(heights, r.out, r.stopped ? 0 : nearEnd), Math.atan2(q[2] * dir, q[3] * dir)]; };
    list.push({ id: `other${k}`, pair, kind: TAXI_PAIRS.has(pair) ? 'taxi' : 'drone', role: 'other', pos, minToLine: m });
  });
  return { list, notes, heights };
}

// ---- one flight ------------------------------------------------------------------------------------------------------------------------------
// A run holds the state of the sky from the moment the emergency drone takes off. step(dt) moves everything on by dt seconds of the
// flight's own time (at normal speed). click(id) sends a craft down by hand. Everything that the page draws is read from it.
export function makeRun(path, fleet, groundAt = () => 0) {
  const reach = PATH_REACH[path], hasPath = path !== 'none', R = {
    path, t: 0, along: 0, v: E_FAST, landedAt: null, arrived: false, touchdown: false, warnedAt: null, taxi7Clicked: false, taxi7Passed: false,
    events: [], craft: fleet.list.map((c) => ({ ...c, tau: 0, off: [0, 0, 0], offTo: [0, 0, 0], held: false, released: false, down: false, clicked: false, waitT: 0, waited: false, prev: null, x: 0, z: 0, y: 0, heading: 0, vx: 0, vz: 0, waitingNow: false })),
    stopBy: null, holdUntil: -1, slowNow: false, minGap: Infinity,
  };
  const say = (kind, extra = {}) => R.events.push({ t: R.t, kind, ...extra });
  const place = (c) => { const p = c.pos(c.tau); c.base = p; c.x = p[0] + c.off[0]; c.z = p[1] + c.off[1]; c.y = (c.down ? 0 : p[2]) + c.off[2]; c.heading = p[3]; };
  R.craft.forEach(place);
  R.eAt = () => { const p = at(R.along / LEN); return p; };
  R.eHeight = () => { const d = R.along, rise = Math.min(1, d / 8); if (R.touchdown) return 0; if (R.arrived) return Math.max(0, R.dropY); const fall = Math.max(0, Math.min(1, (d - (LEN - 16)) / 16)); return 15 + 7 * rise - 16 * fall; };
  R.dropY = 6;
  R.reachOf = reach;
  R.obeys = (c) => hasPath && !c.taxi7 && !c.clicked;
  if (path === 'whole') { for (const c of R.craft) if (!c.taxi7) { c.down = true; c.held = true; } say('whole'); }
  else if (hasPath) say('aside');
  R.click = (id) => { const c = R.craft.find((q) => q.id === id); if (!c || c.clicked || R.touchdown) return false; c.clicked = true; c.held = true; c.down = true; c.offTo = [c.x - c.base[0], c.z - c.base[1], 0]; c.off = [...c.offTo];
    if (c.taxi7) R.taxi7Clicked = true; say('hand', { id }); return true; };
  // one step of dt seconds
  R.step = (dt) => {
    if (R.touchdown) return;
    R.t += dt;
    const e = R.eAt();
    // the craft
    for (const c of R.craft) {
      const was = [c.x, c.z];
      const nearest = Math.max(0, Math.min(LEN, alongOf([c.x, c.z])));
      if (!c.released && c.held && !c.down && R.along >= nearest + PASS_BY) { c.released = true; c.held = false; }
      if (c.held && c.down && (c.clicked || path === 'whole') && R.touchdown) { c.held = false; }
      if (!c.held) {
        // the rule: craft inside the path, or about to enter it, move straight out sideways to 3 units outside its edge and hover there
        if (R.obeys(c) && path !== 'whole' && !c.released) {
          const next = c.pos(c.tau + dt), q = [next[0] + c.off[0], next[1] + c.off[1]], a = alongOf(q), s = sideOf(q), na = Math.max(0, Math.min(LEN, a));
          if (a >= 0 && a <= LEN && Math.abs(s) < reach + 3 && R.along < na + PASS_BY) {
            c.held = true; const sNow = sideOf([c.x, c.z]), sign = (sNow === 0 ? s : sNow) >= 0 ? 1 : -1, aNow = alongOf([c.x, c.z]);
            const target = at(aNow / LEN, sign * (reach + 3)); c.offTo = [target[0] - c.base[0], target[1] - c.base[1], 0];
          }
        }
        if (!c.held) c.tau += dt;
      }
      // the offset moves towards where it should be at the fleet's speed; on release it goes back to zero
      if (!c.held && !c.down) c.offTo = [0, 0, 0];
      const d = [c.offTo[0] - c.off[0], c.offTo[1] - c.off[1]], dl = Math.hypot(d[0], d[1]), mv = FLEET_SPEED * dt;
      if (dl > 1e-9) { const k = Math.min(1, mv / dl); c.off[0] += d[0] * k; c.off[1] += d[1] * k; }
      place(c);
      if (c.down) { const floor = groundAt(c.x, c.z) + 3, h = c.base[2] + c.off[2]; c.yNow = c.yNow ?? (c.base[2]); c.yNow = Math.max(floor, c.yNow - DOWN_SPEED * dt); c.y = c.yNow; }
      else { c.yNow = undefined; }
      c.vx = (c.x - was[0]) / dt; c.vz = (c.z - was[1]) / dt;
      c.waitingNow = c.held || c.down;
      if (c.waitingNow && !R.touchdown) { c.waitT += dt; if (c.waitT >= 1 && !c.waited) c.waited = true; }
    }
    // Taxi 7's broken radio: Florence warns when the emergency drone is 0.15 of the way along
    const t7 = R.craft.find((c) => c.taxi7);
    if (hasPath && R.warnedAt === null && R.along >= 0.15 * LEN) { R.warnedAt = R.t; say('warn'); }
    if (R.warnedAt !== null && !R.taxi7Passed && !t7.clicked) { const nearest = Math.max(0, Math.min(LEN, alongOf([t7.x, t7.z]))); if (R.along >= nearest + PASS_BY) R.taxi7Passed = true; }
    // the emergency drone looks after itself
    if (!R.arrived) {
      let stop = null, slow = false;
      for (const c of R.craft) { if (c.ghost) continue; const dx = c.x - e[0], dz = c.z - e[1], dist = Math.hypot(dx, dz); R.minGap = Math.min(R.minGap, dist);
        const landed = c.down && c.y < 12; if (landed) R.minGapLanded = Math.min(R.minGapLanded ?? Infinity, dist);
        if (dist < NEAR_SLOW && !(TUNE.downQuiet && landed)) slow = true;
        const blocks = TUNE.ahead ? (!c.down && alongOf([c.x, c.z]) > R.along - 1) : (c.vx * dx + c.vz * dz) < -1e-6;
        if (dist < NEAR_STOP && blocks) stop = stop || c; }
      if (stop && R.stopBy !== stop.id) R.holdUntil = R.t + TUNE.hold;
      const holding = !stop && R.holdUntil > R.t;
      R.v = stop || holding ? 0 : slow ? E_SLOW : E_FAST;
      if (stop && R.stopBy !== stop.id) { if (stop.taxi7 && !t7.clicked && hasPath) say('taxi7wait'); else say('stop', { craft: stop.kind }); }
      if (!stop && slow && !R.slowNow) say('slow');
      R.stopBy = stop ? stop.id : holding ? R.stopBy : null; R.slowNow = slow && !stop;
      R.along = Math.min(LEN, R.along + R.v * dt);
      if (R.along >= LEN - 1e-9) { R.arrived = true; R.landedAt = R.t; R.dropY = 6; say('arrived'); }
    } else { R.dropY -= 3 * dt; if (R.dropY <= 0) { R.dropY = 0; R.touchdown = true; say('touchdown'); } }
  };
  R.result = () => { const seconds = R.landedAt ?? R.t, delayed = R.craft.filter((c) => c.waited).length, byHand = R.taxi7Clicked, hand = R.craft.filter((c) => c.clicked && !c.taxi7).length;
    return { path, seconds: +seconds.toFixed(2), minutes: minutesOf(seconds), delayed, byHand, hand, clicked: R.craft.filter((c) => c.clicked).map((c) => c.id), minGap: +R.minGap.toFixed(2) }; };
  return R;
}

// Runs a whole flight at once, with the clicks given as { id, at } (at is the flight's seconds), or { id: 'taxi7', afterWarn: s }.
export function simulate(path, rules, clicks = [], dt = 1 / 60, groundAt, meet = meetTimes(rules)) {
  const fleet = makeFleet(rules, meet), R = makeRun(path, fleet, groundAt); const todo = clicks.map((c) => ({ ...c }));
  for (let n = 0; n < 200 * 60 && !R.touchdown; n++) {
    for (const c of todo) { if (c.done) continue; const id = c.id === 'taxi7' ? 'crosser3' : c.id; const when = c.afterWarn !== undefined ? (R.warnedAt !== null ? R.warnedAt + c.afterWarn : Infinity) : c.at; if (R.t >= when) { R.click(id); c.done = true; } }
    R.step(dt);
  }
  return { ...R.result(), run: R };
}

// When each crosser is on the line. The brief: each crosser starts so that, "with nothing waiting", it is on the line at the moment the
// emergency drone reaches its place. With nothing waiting (no path and no clicks) the drone is held up by the crossers before it, so the
// moment is found one crosser at a time: crosser k is timed by a flight with no path in which crossers 1 to k - 1 are already timed and
// crosser k and those after it are left out. See QUESTIONS.md.
const meetCache = new Map();
export function meetTimes(rules, dt = 1 / 60) {
  const key = JSON.stringify(rules || null) + E_SLOW + JSON.stringify(TUNE); if (meetCache.has(key)) return meetCache.get(key);
  const meet = CROSS_AT.map((f) => f * LEN / E_FAST);
  for (let k = 0; k < CROSS_AT.length; k++) { const fleet = makeFleet(rules, meet), R = makeRun(k === 2 && TUNE.t7Meet !== 'none' ? TUNE.t7Meet : 'none', fleet);
    R.craft.forEach((c, i) => { if (c.role === 'crosser' && CROSS_AT.indexOf(c.place) >= k) c.ghost = true; });
    for (let n = 0; n < 200 * 60 && R.along < CROSS_AT[k] * LEN; n++) R.step(dt); meet[k] = R.t; }
  meetCache.set(key, meet); return meet;
}

// ---- the record ------------------------------------------------------------------------------------------------------------------------------
export const READY = { colour: 'orange', pads: [1, 3, 6], rules: { painted: [[4, 7], [10, 3], [11, 3], [10, 7], [11, 7]], zones: { school: true, lake: true, planes: true }, extra: 0, gap: 5, heights: 2 } };
export function readRecord(store) {
  let rec = {}; try { rec = JSON.parse(store.getItem('skyroutes.v1') || '{}') || {}; } catch (e) { rec = {}; }
  const colour = ['orange', 'teal', 'pink', 'purple'].includes(rec.colour) ? rec.colour : READY.colour;
  let pads = READY.pads; try { if (Array.isArray(rec.pads) && rec.pads.length === 3 && rec.pads.every((n) => Number.isInteger(n) && n >= 1 && n <= 8) && new Set(rec.pads).size === 3) pads = rec.pads; } catch (e) { /* ready-made */ }
  let rules = READY.rules; try { const r = rec.rules; if (r && Array.isArray(r.painted) && r.painted.every((c) => Array.isArray(c) && c.length === 2 && c.every(Number.isInteger)) && (r.heights === 1 || r.heights === 2)) rules = r; } catch (e) { /* ready-made */ }
  return { colour, pads, rules };
}
export function writeWay(store, way) { try { let rec = {}; try { rec = JSON.parse(store.getItem('skyroutes.v1') || '{}') || {}; } catch (e) { rec = {}; } rec.way = way; store.setItem('skyroutes.v1', JSON.stringify(rec)); } catch (e) { /* no record */ } }
