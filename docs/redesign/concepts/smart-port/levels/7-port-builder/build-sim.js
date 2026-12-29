// build-sim.js: the rules of Port Builder's dock (../../game/PART-2-PLAN.md, section 8.5), as plain functions with no picture, so that build-sim-check.mjs can prove
// them in Node. dock.js draws what this holds. "Beside" means sharing an edge. Squares are "column,row": column 0 is the west column and row 0 the north row.
//   START                        the first world, and the world after "Start again"
//   canPlace(w, kind, c, r)      whether the piece may stand there now; left(w, kind) how many are left in stock (Infinity for the road)
//   const d = dock(w)            the cargo of a world: the ships at their berths, the bays empty
//   d.sync(w)                    after a piece was put down or taken away; d.step(dt) lets time pass (seconds); d.events is emptied by whoever reads it
//   shipAt(ship), carrierAt(d)   where a ship's middle and the carrier are, in world units
export const COLS = 8, ROWS = 5, S = 6, X0 = 60, Z0 = -12, GATE = '2,0', V = 1;
export const START = { v: V, colour: 0, night: false, cells: { '3,4': 'berth', '4,4': 'crane', '4,3': 'road', '3,3': 'road', '2,3': 'road', '2,2': 'road', '2,1': 'road', '5,3': 'bay', '0,1': 'lamp', '6,0': 'tree' } };
export const STOCK = { berth: 3, crane: 4, road: Infinity, bay: 8, lamp: 6, mast: 3, tree: 8, bench: 4, hut: 3 }, KINDS = Object.keys(STOCK);
export const mid = (c, r) => [X0 + S * c + S / 2, Z0 + S * r + S / 2], at = (k) => k.split(',').map(Number), key = (c, r) => `${c},${r}`, midOf = (k) => mid(...at(k));
export const inside = (c, r) => Number.isInteger(c) && Number.isInteger(r) && c >= 0 && c < COLS && r >= 0 && r < ROWS;
export const besides = (k) => { const [c, r] = at(k); return [[c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]].filter(([x, y]) => inside(x, y)).map(([x, y]) => key(x, y)); };
export const sideOf = (k) => { const [c, r] = at(k); return r === 4 && c < 7 ? 's' : c === 7 && r < 4 ? 'e' : null; };      // the side of the water a quay square lies on; the corner has none
export const alongOf = (k) => { const [c, r] = at(k); return sideOf(k) === 's' ? c : r; };
export const left = (w, kind) => STOCK[kind] - Object.values(w.cells).filter((x) => x === kind).length;
const free = (w, k) => k !== GATE && !w.cells[k];
export function canPlace(w, kind, c, r) { const k = key(c, r); if (!inside(c, r) || !free(w, k) || !(left(w, kind) > 0)) return false;
  if (kind === 'crane') return !!sideOf(k);
  if (kind === 'berth') { const s = sideOf(k), a = alongOf(k); if (!s || !(s === 's' ? a >= 1 && a <= 5 : a >= 1 && a <= 3)) return false; return !Object.keys(w.cells).some((q) => w.cells[q] === 'berth' && sideOf(q) === s && Math.abs(alongOf(q) - a) <= 3); }
  return STOCK[kind] !== undefined; }
// a world from the device, with anything that cannot stand left out
export function tidy(d) { const w = { v: V, colour: [0, 1, 2, 3].includes(d && d.colour) ? d.colour : 0, night: !!(d && d.night), cells: {} }; for (const [k, kind] of Object.entries((d && d.cells) || {})) { const [c, r] = at(k); if (canPlace(w, kind, c, r)) w.cells[k] = kind; } return w; }
export const berthOf = (w, k) => { const s = sideOf(k), a = alongOf(k); let best = null, bd = 3; for (const q of Object.keys(w.cells)) if (w.cells[q] === 'berth' && sideOf(q) === s) { const d = Math.abs(alongOf(q) - a); if (d < bd) { bd = d; best = q; } } return best; };

// ---- the ships: their sizes, and where their six boxes stand on the deck: [along to the bow, across, tier] --------------------------------------------
const BIG = (l) => { const x = -l / 2 + 2.2 + 1.6 + 2.85; return [[x, -1.15, 0], [x, 1.15, 0], [x, -1.15, 1], [x, 1.15, 1], [x + 5.6, -1.15, 0], [x + 5.6, 1.15, 0]]; };
export const SHIPS = { seaOtter: { l: 20, w: 6, slots: BIG(20) }, puffin: { l: 16, w: 5, slots: BIG(16).map((q, i) => (i < 4 ? q : [q[0] - 0.05, 0, i - 4])) }, kittiwake: { l: 19, w: 5.8, slots: BIG(19) } };
const TURN = ['seaOtter', 'puffin', 'kittiwake'], ABOVE = (n, i) => (i < 2 ? i + 2 : n === 'puffin' && i === 4 ? 5 : -1);
const PAL = ['coral', 'teal', 'blue', 'green', 'white', 'rust', 'violet'];
export const T = { wait: 2, slide: 4, next: 5, lift: 5, hook: 0.42, grab: 0.6, lorryAway: 4, lorryGap: 3, lorryBack: 2, speed: 8 }, FAR = 44, ROUND = 1.8;
const ease = (t) => t * t * (3 - 2 * t);
// a ship slides straight in from the sea and straight out again, with a very small move forward, so that no two ships can meet
export function shipAt(s) { const [x, z] = midOf(s.berth), off = s.off * FAR, fwd = s.fwd * 1.4, out = 3 + 0.7 + SHIPS[s.name].w / 2; return s.side === 's' ? { x: x + fwd, z: z + out + off, turn: 0 } : { x: x + out + off, z: z - fwd, turn: Math.PI / 2 }; }
export const slotAlong = (s, i) => { const a = SHIPS[s.name].slots[i][0]; return s.side === 's' ? a : -a; };                    // along the quay, from the berth's middle

// ---- the roads: the shortest way from one square to another, and the place on a way ------------------------------------------------------------------
const isRoad = (w, k) => k === GATE || w.cells[k] === 'road';
export function way(w, from, to) { if (!isRoad(w, from) || !isRoad(w, to)) return null; const prev = { [from]: null }, q = [from]; while (q.length) { const k = q.shift(); if (k === to) { const p = []; for (let x = k; x !== null; x = prev[x]) p.unshift(x); return p; } for (const n of besides(k)) if (isRoad(w, n) && !(n in prev)) { prev[n] = k; q.push(n); } } return null; }
const nearRoads = (w, k) => besides(k).filter((n) => isRoad(w, n));
const wayBeside = (w, from, k) => { let best = null; for (const n of nearRoads(w, k)) { const p = way(w, from, n); if (p && (!best || p.length < best.length)) best = p; } return best; };
// the point d units along the middles of the squares of p, with every corner rounded; ang is the direction of travel
export function onWay(p, d) { const P = p.map(midOf), L = (P.length - 1) * S; d = Math.max(0, Math.min(L, d)); const i = Math.min(P.length - 2, Math.floor(d / S)); if (P.length < 2) return { x: P[0][0], z: P[0][1], ang: null };
  const lin = (e) => { const j = Math.max(0, Math.min(P.length - 2, Math.floor(e / S))), k = e / S - j; return [P[j][0] + (P[j + 1][0] - P[j][0]) * k, P[j][1] + (P[j + 1][1] - P[j][1]) * k]; };
  const n = Math.round(d / S), c = n * S, dir = (j) => [P[j + 1][0] - P[j][0], P[j + 1][1] - P[j][1]]; let q = lin(d), u = dir(i);
  if (n > 0 && n < P.length - 1 && Math.abs(d - c) < ROUND) { const a = dir(n - 1), b = dir(n); if (a[0] !== b[0] || a[1] !== b[1]) { const A = lin(c - ROUND), B = lin(c + ROUND), C = P[n], k = (d - c + ROUND) / (2 * ROUND); q = [0, 1].map((j) => (1 - k) * (1 - k) * A[j] + 2 * k * (1 - k) * C[j] + k * k * B[j]); u = [0, 1].map((j) => (1 - k) * (C[j] - A[j]) + k * (B[j] - C[j])); } }
  return { x: q[0], z: q[1], ang: Math.atan2(-u[1], u[0]) }; }
export const squareAt = (x, z) => key(Math.floor((x - X0) / S), Math.floor((z - Z0) / S));

// ---- the dock at work --------------------------------------------------------------------------------------------------------------------------------
export function dock(w0) { let w = w0, nextId = 1, turn = 0; const d = { events: [], ships: [], berths: {}, cranes: {}, bays: {}, out: 0, taken: new Set(), made: 0, clock: 0 }; const say = (e, o = {}) => d.events.push({ e, ...o });
  const car = d.car = { at: GATE, way: [GATE], d: 0, job: null, box: null, hold: 0, act: null, last: 'out', hop: 0 }, lorry = d.lorry = { phase: 'here', t: 0, box: null };
  const newBox = () => { const b = { id: nextId++, colour: PAL[(nextId * 5 + Math.floor(nextId / 7)) % 7], since: d.clock }; d.made++; return b; }, gone = (b) => { if (b) d.taken.add(b.id); };
  const newShip = (berth, there) => { const s = { id: nextId++, name: TURN[turn++ % 3], berth, side: sideOf(berth), phase: there ? 'at' : 'in', t: 0, off: there ? 0 : 1, fwd: there ? 0 : -1, boxes: Array.from({ length: 6 }, newBox) }; d.ships.push(s); d.berths[berth].ship = s; if (!there) say('ship in', { ship: s }); return s; };
  const send = (s) => { if (s.phase === 'out') return; s.phase = 'out'; s.t = 0; s.from = s.off; s.fwd0 = s.fwd; say('horn', { ship: s }); };
  d.sync = (nw, first = false) => { w = nw; const has = (k, kind) => w.cells[k] === kind;
    for (const k of Object.keys(d.berths)) if (!has(k, 'berth')) { const s = d.berths[k].ship; if (s) send(s); delete d.berths[k]; }
    for (const k of Object.keys(d.cranes)) if (!has(k, 'crane')) { const c = d.cranes[k]; if (c.lift && c.lift.box) gone(c.lift.box); c.foot.forEach(gone); delete d.cranes[k]; }
    for (const k of Object.keys(d.bays)) if (!has(k, 'bay')) { d.bays[k].boxes.forEach(gone); delete d.bays[k]; }
    for (const [k, kind] of Object.entries(w.cells)) { if (kind === 'berth' && !d.berths[k]) { d.berths[k] = { ship: null, wait: T.wait }; if (first) newShip(k, true); } if (kind === 'crane' && !d.cranes[k]) d.cranes[k] = { foot: [], lift: null }; if (kind === 'bay' && !d.bays[k]) d.bays[k] = { boxes: [] }; }
    if (!first) replan(); };
  // the ship that a crane can reach now, and the box it takes: the nearest one with nothing on it, so that two booms never cross
  const reach = (k) => { const b = berthOf(w, k), s = b && d.berths[b] && d.berths[b].ship; return s && s.phase === 'at' ? s : null; }; d.reach = reach;
  const choose = (k, s) => { const me = (alongOf(k) - alongOf(s.berth)) * S, others = Object.entries(d.cranes).filter(([q, c]) => q !== k && c.lift && c.lift.ship === s.id).map(([q, c]) => [(alongOf(q) - alongOf(s.berth)) * S, slotAlong(s, c.lift.slot)]); let best = -1, bd = Infinity;
    s.boxes.forEach((b, i) => { const up = ABOVE(s.name, i); if (!b || (up >= 0 && s.boxes[up])) return; const t = slotAlong(s, i); if (others.some(([a, o]) => Math.abs(t - o) < 1 || (t > o) !== (me > a))) return; const f = Math.abs(t - me) - SHIPS[s.name].slots[i][2] * 0.01; if (f < bd) { bd = f; best = i; } }); return best; };

  // ---- the carrier's jobs, turn and turn about between the two kinds ----
  const inJob = () => { const list = Object.entries(d.cranes).filter(([, c]) => c.foot.length).sort((a, b) => a[1].foot[0].since - b[1].foot[0].since); for (const [k] of list) { const p = wayBeside(w, car.at, k); if (!p) continue; const bay = bayFrom(p.at(-1)); if (bay) return { kind: 'in', from: k, to: bay, way: p }; } return null; };
  const bayFrom = (at) => { let best = null, n = Infinity; for (const [k, b] of Object.entries(d.bays)) { if (b.boxes.length >= 6) continue; const p = wayBeside(w, at, k); if (p && p.length < n) { n = p.length; best = k; } } return best; };
  // an "out" job needs a lorry that is standing at the gate; while it is on its way the carrier fills the bays
  const outJob = () => { if (lorry.phase !== 'here') return null; const list = Object.entries(d.bays).filter(([, b]) => b.boxes.length).sort((a, b) => a[1].boxes[0].since - b[1].boxes[0].since); for (const [k] of list) { const p = wayBeside(w, car.at, k); if (p && way(w, p.at(-1), GATE)) return { kind: 'out', from: k, to: 'gate', way: p }; } return null; };
  const drive = (p) => { car.way = p; car.d = 0; };
  const home = () => { if (car.at === GATE) return; const p = way(w, car.at, GATE); if (p) drive(p); else { car.at = GATE; drive([GATE]); car.hop++; } };       // a carrier on a road that leads nowhere is set down at the gate
  const target = () => { const j = car.job; if (!j) return null; if (!car.box) return wayBeside(w, car.at, j.from); if (j.to === 'gate') return way(w, car.at, GATE); return wayBeside(w, car.at, j.to); };
  function think() { car.act = null; car.job = null;
    if (car.box) { const bay = bayFrom(car.at); if (bay) car.job = { kind: 'in', from: null, to: bay }; else if (way(w, car.at, GATE)) car.job = { kind: 'out', from: null, to: 'gate' }; else { home(); car.job = { kind: 'out', from: null, to: 'gate' }; } drive(target()); return; }
    const a = inJob(), b = outJob(), j = a && b ? (car.last === 'in' ? b : a) : a || b; if (j) { car.job = j; drive(j.way); } else home(); }
  // the child changed the dock while the carrier was on its way: it goes on from the square it is on, or from the gate when that square is no longer a road
  function replan() { const p = onWay(car.way, car.d), k = squareAt(p.x, p.z), on = isRoad(w, k); if (car.act && !car.act.up) { if (on) return; car.box = car.act.box; car.act = null; }
    if (!on) { car.at = GATE; drive([GATE]); car.hop++; return think(); }
    const j = car.job, fine = !j || ((car.box || d.cranes[j.from] || d.bays[j.from]) && (j.to === 'gate' || d.bays[j.to])); if (fine && car.way.every((q) => isRoad(w, q))) return; car.at = k; drive([k]); think(); }
  function carStep(dt) { if (car.act) { car.act.t += dt / T.grab; if (car.act.t < 1) return; const a = car.act; car.act = null;
      if (a.up) { if (car.job && car.job.kind === 'in') say('pick', {}); return go(); }
      const j = a.job; if (j.to === 'gate') { lorry.box = a.box; lorry.phase = 'away'; lorry.t = 0; d.out++; say('lorry', {}); } else if (d.bays[j.to] && d.bays[j.to].boxes.length < 6) { d.bays[j.to].boxes.push(a.box); a.box.since = d.clock; say('down', { box: a.box }); } else { car.box = a.box; return think(); }
      car.last = j.kind; return think(); }
    const L = (car.way.length - 1) * S; if (car.d < L - 1e-6) { car.d = Math.min(L, car.d + dt * T.speed); car.at = squareAt(onWay(car.way, car.d).x, onWay(car.way, car.d).z); if (car.d < L - 1e-6) return; car.at = car.way.at(-1); }
    const j = car.job; if (!j) return think();
    if (!car.box) { const src = d.cranes[j.from] ? d.cranes[j.from].foot : d.bays[j.from] ? d.bays[j.from].boxes : []; const b = src.pop(); if (!b) return think(); car.box = b; car.act = { up: true, t: 0, box: b, from: j.from, tier: src.length }; return; }
    if (j.to === 'gate') { if (lorry.phase !== 'here') return; } else if (!d.bays[j.to] || d.bays[j.to].boxes.length >= 6) return think();
    const b = car.box; car.box = null; car.act = { up: false, t: 0, box: b, job: j, tier: j.to === 'gate' ? 0 : d.bays[j.to].boxes.length }; }
  function go() { const p = target(); if (p) drive(p); else think(); }

  d.step = (time) => { for (let rest = time; rest > 1e-9;) { const dt = Math.min(0.05, rest); rest -= dt; d.clock += dt;
    for (const [k, b] of Object.entries(d.berths)) if (!b.ship) { b.wait -= dt; if (b.wait <= 0 && !d.ships.some((s) => s.phase === 'out' && s.side === sideOf(k) && Math.abs(alongOf(s.berth) - alongOf(k)) < 4)) newShip(k, false); }
    for (const s of [...d.ships]) { if (s.phase === 'in') { s.t += dt / T.slide; const e = 1 - Math.pow(1 - Math.min(1, s.t), 2.2); s.off = 1 - e; s.fwd = e - 1; if (s.t >= 1) { s.phase = 'at'; s.off = s.fwd = 0; say('moored', { ship: s }); } }
      else if (s.phase === 'at') { if (s.boxes.every((x) => !x)) { send(s); const b = d.berths[s.berth]; if (b && b.ship === s) { b.ship = null; b.wait = T.slide + T.next; } } }
      else { s.t += dt / T.slide; const e = Math.pow(Math.min(1, s.t), 1.8); s.off = s.from + (1 - s.from) * e; s.fwd = s.fwd0 + (1 - s.fwd0) * e; if (s.t >= 1) { s.boxes.forEach(gone); d.ships.splice(d.ships.indexOf(s), 1); } } }
    for (const [k, c] of Object.entries(d.cranes)) { if (c.lift) { const l = c.lift, was = l.t; l.t += dt / T.lift; if (was < T.hook && l.t >= T.hook) { const s = d.ships.find((x) => x.id === l.ship); if (s && s.phase === 'at' && s.boxes[l.slot]) { l.box = s.boxes[l.slot]; s.boxes[l.slot] = null; } else { c.lift = null; continue; } } if (l.t >= 1) { c.foot.push(l.box); l.box.since = d.clock; c.lift = null; say('foot', { box: l.box }); } }
      else if (c.foot.length < 2) { const s = reach(k), i = s ? choose(k, s) : -1; if (i >= 0) { c.lift = { ship: s.id, slot: i, t: 0, box: null, pose: { ...shipAt(s), name: s.name } }; say('lift', { crane: k }); } } }
    if (lorry.phase !== 'here') { lorry.t += dt; const [n, lim] = { away: ['gap', T.lorryAway], gap: ['back', T.lorryGap], back: ['here', T.lorryBack] }[lorry.phase]; if (lorry.t >= lim) { if (lorry.phase === 'away') lorry.box = null; lorry.phase = n; lorry.t = 0; } }
    carStep(dt); } };
  // every box that is in the dock now, with where it is (for the check)
  d.boxes = () => [...d.ships.flatMap((s) => s.boxes.filter(Boolean).map((b) => [b, 'ship'])), ...Object.values(d.cranes).flatMap((c) => [...c.foot.map((b) => [b, 'foot']), ...(c.lift && c.lift.box ? [[c.lift.box, 'hook']] : [])]), ...Object.values(d.bays).flatMap((b) => b.boxes.map((x) => [x, 'bay'])), ...(car.box ? [[car.box, 'carrier']] : car.act && !car.act.up ? [[car.act.box, 'carrier']] : []), ...(lorry.box ? [[lorry.box, 'lorry']] : [])];
  d.sync(w, true); return d; }
export const carrierAt = (d) => onWay(d.car.way, d.car.d);
