// Landing Zone Scout: the picture. The chart table at 08:30 with the live model of the basin on it, the four places close up, the evidence of the four checks, the practice landing, the
// flags and their holder, and the people. Everything comes from ../../basin/; the strip of [Rocks] is laid with the same tile and the same rocks as the places close up.
import { C0, V3, placer, stage, share, onLayout, THREE } from '../shared/part.js';
import { tw, wait, ease } from '../../../level-kit/stage.js';
import { CAMERAS, onFloor, ZONES, TRACKS, CRATES } from '../../basin/layout.js';
import { box, cyl, group, beam, canvasTex, picture, mat, glow, COL } from '../../basin/mats.js';
import { marsScene, dotted } from '../../basin/basin.js';
import { petrel, flagPole, dawdle, bouncer } from '../../basin/petrel.js';
import { crew } from '../../basin/folk.js';
import * as SHIP from '../../basin/ship.js';
import { zones, LIMIT } from '../../basin/zones-model.js';
import { tile } from '../../basin/tiles.js';
import { ring3 } from '../../basin/click.js';
import { tip } from '../../basin/alive.js';
import { hash } from '../../basin/layout.js';
export const C = CAMERAS.scout, ticks = [], things = [];
export const S = marsScene('08:30', { indoors: true, half: 7, look: { sunPower: 1.92 } }); S.scene.background = new THREE.Color('#4a3f4c');
const T = SHIP.chartTable(S.g, C), B = T.whole(), whole = group(T.model); for (const k of [...T.model.children]) if (k !== whole) whole.add(k);
const PL = placer(S, C, ticks, things);
export const zara = PL.person('zara', { u: 0.45, v: 0.15, hh: 0.125, d: 9.2, look: C.eye, face: 0.05 }), noor = PL.person('noor', { u: 0.71, v: 0.155, hh: 0.125, d: 8.85, pose: 'glass', look: [1.4, 0.2, 2.2], face: -0.2 });
export const beady = PL.beady({ u: 0.077, v0: 0.41, v1: 0.808, d: 6.6, look: [0, 0.1, 0.4], turn: 0.35, lean: 0.55 });
const W = (p) => T.model.localToWorld(p.clone());

// ---- the whole basin, which rises out of the table and sinks into it ----
export const PLACES = ['A', 'B', 'C', 'D']; let up = 1; export const setBasin = (k) => { up = k; whole.visible = k > 0.03; whole.scale.y = Math.max(0.02, k); T.model.updateMatrixWorld(true); };
export const moveBasin = (on, sec = 0.5) => { const a = up, b = on ? 1 : 0; return a === b ? Promise.resolve() : tw(sec, (k) => setBasin(a + (b - a) * ease(k))); };
const spot = (id, dy = 0) => { const p = B.at(...ZONES[id].at); p.y = B.over(...ZONES[id].at, 4.24) + B.u * 0.3 + dy; return p; };
export const RINGS = Object.fromEntries(PLACES.map((id, i) => { const r = ring3(whole, B.u * 4), p = spot(id); r.root.position.copy(p); r.on(false); r.big = 1; ticks.push((t) => { r.root.position.y = p.y + (Math.sin(t * 2.2 + i * 1.7) + 1) * B.u * 0.35; r.root.scale.setScalar(r.big); }); return [id, r]; }));
// the box of the picture that a thing covers, in per cent
const edge = []; for (let i = 0; i < 16; i++) edge.push(new THREE.Vector3(Math.cos(i * Math.PI / 8), 0, Math.sin(i * Math.PI / 8)));
const bound = (list) => { const x = list.map((p) => p[0]), y = list.map((p) => p[1]); return { left: Math.min(...x), top: Math.min(...y), width: Math.max(...x) - Math.min(...x), height: Math.max(...y) - Math.min(...y) }; };
export const ringRect = (id) => { const p = spot(id), r = B.u * 4.2; return bound(edge.map((e) => share(e.clone().multiplyScalar(r).add(p), whole))); };
export const crateRect = () => { const p = B.at(...CRATES); return bound(edge.map((e) => share(e.clone().multiplyScalar(B.u * 5).add(p), whole))); };
// Beady's pick: a marker with its lens beside the ring. It is a toy and cannot be pressed
let pickAt = null; export function marker(id) { const p = spot(id), g = group(whole, p.x + B.u * 5.4, p.y, p.z - B.u * 0.6), h = 0.42, l = group(g, 0, h, 0); beam(g, [0, 0, 0], [0, h, 0], 0.025, COL.white); g.updateMatrixWorld(true); l.lookAt(...C.eye); for (const [r, cc, zz] of [[0.19, '#ffffff', 0], [0.15, '#2fa3a8', 0.006], [0.085, '#0c1626', 0.012]]) { const e = new THREE.Mesh(new THREE.CircleGeometry(r, 32), new THREE.MeshBasicMaterial({ color: cc })); e.position.z = zz; l.add(e); } things.push({ obj: g, poke: tip(g) }); pickAt = l; return l; }
export const pickShare = () => { const v = new THREE.Vector3(); pickAt.getWorldPosition(v); return share(v); };

// ---- one place close up, eight times larger ----
const SZ = Math.min(T.d, T.w) * 0.86, close = group(T.model), made = {}; let now = null;
const model = (id) => made[id] || (made[id] = (() => { const g = group(close); g.add(SHIP.closeUp(g, id, SZ)); g.scale.set(1.5, 1, 1); g.visible = false; things.push({ obj: g, poke: () => 'step' }); return g; })());
export function showPlace(id, k = 1) { for (const g of Object.values(made)) g.visible = false; now = id; if (!id) return; const g = model(id); g.visible = k > 0.03; g.scale.set(1.5, Math.max(0.02, k), 1); g.position.set(0, 0, 0); }
export async function openPlace(id) { const g = model(id); void g; await moveBasin(false, 0.45); await tw(0.5, (k) => showPlace(id, ease(k))); }
export const closePlace = async () => { const id = now; clearEvidence(); if (id) await tw(0.4, (k) => showPlace(id, 1 - ease(k))); showPlace(null); };
const topAt = (id, x) => { const g = model(id).children[0], i = Math.max(0, Math.min(47, Math.round(x / 1.5 / SZ * 48 + 24))); return g.userData.top(i, 24); };

// ---- the evidence that stands on the table ----
const ev = group(T.model); export const stop = { n: 0 }; export function clearEvidence() { stop.n++; ev.clear(); for (const f of extra) ticks.splice(ticks.indexOf(f), 1); extra.length = 0; if (path) { path.removeFromParent(); path = null; } S.sun.position.copy(SUN0); S.sun.intensity = SUNK; }
const extra = [], extraTick = (f) => { extra.push(f); ticks.push(f); };
export async function slopeSheet(id, sec = 0.45) { const g = group(ev, 0, 0, 0.1), h = SZ * 1.18 * 420 / 900, sh = picture(g, 0, h / 2, 0, SZ * 1.18, h, SHIP.slopeSheet(id), { clear: true }), p = group(ev, 0, 1.15 - h / 2 * Math.cos(0.62), 0.1 + h / 2 * Math.sin(0.62)); sh.renderOrder = 6; p.add(g); g.position.set(0, 0, 0); p.rotation.x = -0.62; for (const x of [-1, 1]) beam(ev, [x * SZ * 0.6, 0.2, 0.55], [x * SZ * 0.6, 1.9, -0.45], 0.05, COL.white); await tw(sec, (k) => { p.scale.y = Math.max(0.02, ease(k)); }); }
// a strip of the place, a hundred metres long, lifted towards the camera, with its rocks and one of Petrel's feet beside it for size
const GROUND = { A: { pale: 0.9, smooth: 0.95, shade: 0.05, kind: 'plain', seed: 51 }, B: { pale: 0.66, smooth: 0.92, shade: 0.05, kind: 'plain', seed: 52 }, C: { pale: 0.4, smooth: 0.95, shade: 0.05, kind: 'stripes', seed: 53 }, D: { pale: 0.86, smooth: 0.95, shade: 0.5, kind: 'slope', seed: 54 } }, HALF = 0.2;
export const pictureOf = (id, w = 220, h = 160) => { const c = document.createElement('canvas'); c.width = w; c.height = h; tile(c.getContext('2d'), w, h, { ...GROUND[id], shade: id === 'D' ? 0.12 : 0.05 }); return c; };
export async function rockStrip(id, sec = 0.6) { const Z = zones(true)[id], L = SZ * 1.42, D = 1.0, g = group(ev, 0, 0, 0), lay = canvasTex(1000, 200, (x, w, h) => { for (let i = 0; i < 4; i++) { x.save(); x.translate(i * w / 4, 0); tile(x, w / 4, h, { ...GROUND[id], seed: GROUND[id].seed + (id === 'C' ? 0 : i) }); x.restore(); } });
  box(g, 0, -0.09, 0, L, 0.18, D, '#8a5a4c'); const top = new THREE.Mesh(new THREE.PlaneGeometry(L, D), new THREE.MeshLambertMaterial({ map: lay })); top.rotation.x = -Math.PI / 2; top.position.y = 0.003; top.receiveShadow = true; g.add(top);
  const n = Z.rocks, spots = []; for (let i = 0; i < n; i++) { const big = i < Z.big, slot = (i * (n === 17 ? 5 : 1)) % n, x = -L / 2 + L * 0.17 + (slot + 0.5) / n * L * 0.8 + (hash(i, 81) - 0.5) * 0.08, z = (slot % 2 ? 1 : -1) * (0.17 + 0.12 * hash(i, 82)) * (n < 4 ? 0.7 : 1), h = big ? HALF * (1.45 + 0.35 * hash(i, 83)) : HALF * (0.45 + 0.3 * hash(i, 83)); box(g, x, h / 2, z, h * 1.15, h, h, COL.rock, { ry: hash(i) * 3 }); if (big) spots.push([x, h, z]); }
  // the foot and, beside it, a post half a metre high: what the foot clears
  { const f = group(g, -L / 2 + L * 0.075, 0, 0.0); cyl(f, 0, 0.035, 0, 0.2, 0.22, 0.07, COL.grey, { n: 14 }); cyl(f, 0, 0.1, 0, 0.08, 0.1, 0.08, COL.dark, { n: 10 }); beam(f, [0, 0.1, 0], [-0.12, 0.62, -0.1], 0.08, COL.pale); box(f, 0.27, HALF / 2, 0.12, 0.05, HALF, 0.05, COL.white); box(f, 0.27, HALF, 0.12, 0.16, 0.02, 0.05, COL.teal); }
  g.rotation.x = 0.42; await tw(sec, (k) => { const e = ease(k); g.position.set(0, 0.25 + 0.75 * e, 0.35 + 0.35 * e); g.scale.setScalar(0.72 + 0.28 * e); }); g.updateMatrixWorld(true); return { triangles: () => spots.map(([x, h, z]) => share(new THREE.Vector3(x, h + 0.02, z), g)), corner: () => share(new THREE.Vector3(L / 2, 0.02, -D / 2), g) }; }
// the drive to the crates: a dotted track, Dawdle on it (or a person on foot, where the way is ten minutes on foot), and the sun going round once for each day
let path = null; const SUN0 = S.sun.position.clone(), SUNK = S.sun.intensity, HOURS = { A: 48, B: 1 / 6, C: 1, D: 3 }, SECS = { A: 8, B: 2, C: 3, D: 4 };
export async function drive(id, onHour = () => {}) { const mine = stop.n, pts = []; TRACKS[id].forEach((p, i, a) => { if (!i) return; const q = a[i - 1], n = Math.max(1, Math.ceil(Math.hypot(p[0] - q[0], p[1] - q[1]))); for (let k = 0; k < n; k++) { const c = q[0] + (p[0] - q[0]) * k / n, r = q[1] + (p[1] - q[1]) * k / n, v = B.at(c, r); v.y = B.over(c, r, 0.6) + B.u * 0.5; pts.push(v); } }); { const v = B.at(...CRATES); v.y += B.u * 0.5; pts.push(v); }
  path = group(whole); path.add(dotted(pts, '#ffffff', { r: B.u * 0.34, gap: B.u * 1.35 })); const len = pts.slice(1).reduce((s, p, i) => s + p.distanceTo(pts[i]), 0), at = (k) => { let d = k * len; for (let i = 1; i < pts.length; i++) { const q = pts[i].distanceTo(pts[i - 1]); if (d <= q || i === pts.length - 1) return [pts[i - 1].clone().lerp(pts[i], Math.min(1, d / q)), pts[i].clone().sub(pts[i - 1])]; d -= q; } return [pts[0], V3([1, 0, 0])]; };
  const foot = id === 'B', who = foot ? crew(path, 'zara', { colour: C0, helmet: true }) : dawdle({ colour: C0 }), k0 = B.u * (foot ? 1.7 : 1.9); if (foot) { who.root.scale.setScalar(k0); who.pose('stand'); } else { path.add(who.root); who.root.scale.setScalar(k0); who.drive(3); } const put = (k) => { const [p, d] = at(k); who.root.position.copy(p); who.root.rotation.y = Math.atan2(d.x, d.z); }; put(0); const f = (t, dt) => who.tick(t, dt); extraTick(f);
  const sun = (h) => { const a = -(h - 8.5) / 24 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), y = SUN0.x * s + SUN0.y * c; S.sun.position.set(SUN0.x * c - SUN0.y * s, Math.max(1.5, y), SUN0.z); S.sun.intensity = SUNK * Math.max(0.12, Math.min(1, y / 7)); };
  const path0 = path; await tw(SECS[id], (k) => { if (stop.n !== mine) return; put(k); const h = 8.5 + HOURS[id] * k; if (HOURS[id] > 2) sun(h); onHour(h, HOURS[id] * k); }); if (!foot && path === path0) who.drive(0); return stop.n === mine; }

// ---- the practice landing: Petrel's outline, in thin teal lines, comes down on the model ----
const practice = () => { const P = petrel({ practice: true, crew: false }); return P; };
// at: the place's model ({ x, y(x), scale }); it stands, it tilts and slides, or one foot finds a rock. onDown is called when it meets the ground
export async function landing(id, { x = 0, z = 0.1, top = (q) => topAt(id, q), k = 0.17, sec = 3, parent = ev, onDown = () => {}, rise = true } = {}) { const how = zones(true)[id].lands, mine = stop.n, P = practice(), g = group(parent, x, 0, z), y0 = top(0); g.add(P.root); P.root.scale.setScalar(k); const foot = 3.75 * k; let rock = null; if (how.how === 'rock') { const h = 2 * foot * Math.tan(how.tilt * Math.PI / 180); rock = box(g, foot, y0 + h / 2 - 0.02, 2.55 * k, h * 1.2, h, h * 1.1, COL.rock, { ry: 0.4 }); }
  P.flame(0.6); const set = (dy, tilt = 0, dx = 0) => { const a = tilt * Math.PI / 180; g.position.x = x + dx; P.root.rotation.z = a; P.root.position.y = dy + (how.how === 'rock' ? foot * Math.sin(a) : 0); }; const live = () => stop.n === mine; await tw(sec, (q) => { if (live()) set(y0 + 2.5 * (1 - ease(q))); }); if (!live()) return false; P.flame(0); onDown();
  if (how.how === 'level') return true; const deg = how.tilt; await tw(how.how === 'rock' ? 0.7 : 0.45, (q) => { if (live()) set(y0, deg * ease(q)); }); if (how.how === 'slides') await tw(1.0, (q) => { if (live()) { const dx = -0.75 * ease(q) * (k / 0.17); g.position.x = x + dx; P.root.position.y = top(dx); } }); await wait(0.9); if (!rise || !live()) return live(); const y1 = P.root.position.y, a1 = P.root.rotation.z, x1 = g.position.x; P.flame(0.5); await tw(1.1, (q) => { if (!live()) return; const e = ease(q); P.root.position.y = y1 + (y0 + 1.0 * (k / 0.17) - y1) * e; P.root.rotation.z = a1 * (1 - e); g.position.x = x1 + (x - x1) * e; }); P.flame(0.25); return live(); }

// ---- the full practice landing of the plan: the places of flags 1 and 2 side by side ----
const duo = group(T.model); let duoAt = {}; const S2 = T.w * 0.32; export const DUO_X = [-T.w * 0.215, T.w * 0.215];
export async function showTwo(ids, sec = 0.6) { duo.clear(); duoAt = {}; ids.forEach((id, i) => { const g = group(duo, DUO_X[i], 0, -T.d * 0.2), m = SHIP.closeUp(g, id, S2); m.scale.set(1.12, 1, 0.6); duoAt[id] = { g, m, i }; things.push({ obj: g, poke: () => 'step' }); }); await tw(sec, (k) => { duo.visible = true; duo.scale.y = Math.max(0.02, ease(k)); }); }
export const hideTwo = async (sec = 0.35) => { if (duo.children.length) await tw(sec, (k) => { duo.scale.y = Math.max(0.02, 1 - ease(k)); }); duo.clear(); clearEvidence(); };
export const landOn = (id, o = {}) => { const { g, m } = duoAt[id]; return landing(id, { ...o, parent: g, x: 0, z: 0, k: 0.105, top: (q) => m.userData.top(Math.max(0, Math.min(47, Math.round(q / 1.12 / S2 * 48 + 24))), 24) }); };
export const duoShare = (i, dz, y = 0) => share(new THREE.Vector3(DUO_X[i], y, -T.d * 0.2 + dz * S2 * 0.3), T.model);

// ---- the flags and their holder; the compare strip ----
const HOLD = (() => { const p = onFloor(C, 0.922, 0.77, 0.1), h = group(S.g, p[0], 0, p[2]); box(h, 0, 0, -0.35, 0.75, 0.22, 1.7, COL.white); box(h, 0, 0.12, -0.35, 0.79, 0.05, 1.74, COL.teal); things.push({ obj: h, poke: () => 'soft' }); return h; })(); HOLD.updateMatrixWorld(true);
export const FLAGS = Object.fromEntries([1, 2, 3, 4].map((n) => { const f = flagPole({ colour: C0, n, h: 0.95, w: 0.6 }), home = HOLD.localToWorld(new THREE.Vector3(-0.32, 0.1, -1.0 + (4 - n) * 0.43)); S.g.add(f.root); f.n = n; f.home = home; f.lift = 0; f.at = null; ticks.push((t) => f.tick(t)); return [n, f]; }));
const flagSpot = (f) => { if (!f.at) return [f.home, -0.75, 1]; const p = spot(f.at); return [W(new THREE.Vector3(p.x - B.u * 2.2, p.y, p.z)), -0.6, 0.86]; };
export function setFlag(f) { const [p, rx, s] = flagSpot(f); f.root.position.copy(p); f.root.position.y += f.lift; f.root.rotation.x = rx; f.root.scale.setScalar(s); f.root.updateMatrixWorld(true); }
export const moveFlag = (f, sec = 0.35) => { const a = f.root.position.clone(), r0 = f.root.rotation.x, s0 = f.root.scale.x, [p, rx, s] = flagSpot(f); return tw(sec, (k) => { const e = ease(k); f.root.position.lerpVectors(a, p, e); f.root.position.y += Math.sin(e * Math.PI) * 0.35; f.root.rotation.x = r0 + (rx - r0) * e; f.root.scale.setScalar(s0 + (s - s0) * e); f.root.updateMatrixWorld(true); }); };
export const holdFlag = (f, p) => { f.root.position.copy(p); f.root.rotation.x = -0.6; f.root.scale.setScalar(0.95); f.root.updateMatrixWorld(true); };
const bx = new THREE.Box3(), corner = new THREE.Vector3(); export const flagRect = (f) => { const c = f.cloth.children[0], q = c.geometry.parameters, L = []; for (const x of [-1, 1]) for (const y of [-1, 1]) L.push(share(corner.set(x * q.width / 2, y * q.height / 2, 0.02).clone(), c)); void bx; const r = bound(L); return { left: r.left - 0.35, top: r.top - 0.9, width: r.width + 0.7, height: r.height + 1.8 }; };
export const holderRect = () => { const L = []; for (const x of [-0.4, 0.4]) for (const z of [-1.2, 0.5]) L.push(share(new THREE.Vector3(x, 0.15, z), HOLD)); return bound(L); };
export const showFlags = (planted) => { for (const f of Object.values(FLAGS)) f.root.visible = !f.at || planted; };
// the strip comes up out of the table's near edge when the first card is pinned to it
const STRIP = (() => { const a = onFloor(C, 0.6, 0.9, 0.1), b = onFloor(C, 0.86, 0.9, 0.1), w = b[0] - a[0], h = group(S.g, (a[0] + b[0]) / 2, 0.03, a[2] + 0.04); box(h, 0, 0, 0, w, 0.08, 0.5, '#e7dfe2'); box(h, 0, 0.05, 0.22, w, 0.08, 0.05, COL.teal); h.visible = false; return h; })(); export const strip = (on) => { if (on && !STRIP.visible) { STRIP.visible = true; tw(0.4, (k) => { STRIP.position.y = 0.03 - 0.3 * (1 - ease(k)); }); } else if (!on) STRIP.visible = false; };

// ---- the end: Tomas wheels a rack of Bouncers past the far side of the table ----
export async function tomasPasses(sec = 4.2) { const T0 = PL.person('tomas', { u: 0.8, v: 0.15, hh: 0.115, d: 10.1, look: C.eye, face: 0.5 }), X1 = T0.root.position.x, g = group(S.g, 0, 0, 0), h = PL.at(0.925, 0.3, 9.6); const s = 0.62; box(g, 0, 0, 0, 2.5 * s, 0.1, 0.9 * s, COL.teal); for (const x of [-1.15, 1.15]) for (const z of [-0.35, 0.35]) { box(g, x * s, -0.35, z * s, 0.07, 0.7, 0.07, COL.grey); cyl(g, x * s, -0.75, z * s, 0.12, 0.12, 0.07, COL.dark, { rx: Math.PI / 2, n: 12 }); } const list = [-0.8, 0, 0.8].map((x, i) => { const b = bouncer({ colour: C0, state: 'bags' }); b.root.position.set(x * s, 0.05, 0); b.root.scale.setScalar(0.72 * s * 1.25); g.add(b.root); b.chute(false); ticks.push((t, dt) => b.tick(t, dt)); things.push({ obj: b.root, poke: () => b.poke() }); void i; return b; });
  g.position.copy(h); g.rotation.x = 0.35; const gx = h.x, from = -11; const put = (k) => { T0.root.position.x = X1 + from * (1 - k); g.position.x = gx + from * (1 - k); }; put(0); T0.reach([X1 + 0.8, h.y + 0.15, h.z], 1); const wob = setTimeout(() => list[1].poke(), sec * 900); void wob; if (sec) await tw(sec, (k) => put(ease(k))); put(1); T0.reach([X1 + 0.8, h.y + 0.15, h.z], 1); list[1].poke(); return T0; }
export const ST = (o) => stage(S, C, { ticks, things, ...o }); for (const f of Object.values(FLAGS)) setFlag(f); void onLayout; void mat; void glow; void LIMIT;
