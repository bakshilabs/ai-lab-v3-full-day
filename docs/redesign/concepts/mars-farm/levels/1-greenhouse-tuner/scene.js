// Greenhouse Tuner: the picture (BRIEF.md in this folder). Two racks stand in the one Garden Dome of ../../dome/: tomatoes on rack 1 and red lettuce on rack 3, each seen from the side by a camera of its own,
// with a panel of four controls, a test board and Yusuf; and one wide view of both racks for the held result. This file draws and answers; it knows no step of the level and no sentence.
//   station('tomato' | 'lettuce')   { plants, care(i, v), dials, grow(care, k), effects, strips, clip(card) }       view(name, seconds)   the camera: 'tomato', 'lettuce', 'both'
import { setScene, start, cam, canvas, view as box0, THREE, project, tw, ease } from '../../../level-kit/stage.js';
import * as L from '../../dome/layout.js';
import { mat, flat, box, ball, group, canvasTex, COL, pressMat, words } from '../../dome/mats.js';
import * as D from '../../dome/dome.js';
import * as T from '../../dome/tools.js';
import { MARKS } from '../../dome/frame.js';
import { plant } from '../../dome/plants.js';
import { crew, settle, bees } from '../../dome/folk.js';
import { alive, ANSWERS, tip } from '../../dome/alive.js';
import { bestCare, signs } from '../../dome/grow-model.js';
import { colour } from '../../dome/record.js';
const INK = COL.ink, V = (...a) => new THREE.Vector3(...a), KEYS = ['W', 'L', 'H', 'F'], lerp = (a, b, k) => a + (b - a) * k;
export const VIEWS = { tomato: L.shot({ eye: [-3.75, 1.7, 2.52], yaw: 0.62, hor: 219, fov: 32 }), lettuce: L.shot({ eye: [3.75, 1.7, 2.52], yaw: -0.62, hor: 219, fov: 32 }), both: L.shot({ eye: [0, 2.0, 9.2], yaw: 0, hor: 196, fov: 44 }) };
const s = D.farmScene('tuner', {}), hex = colour().hex, garden = D.garden(s.scene, { outside: { colour: hex }, dust: 0.25 });
let camera = VIEWS.tomato; s.camera = (c) => L.camera(camera)(c); s.eye = camera.eye; s.at = camera.at; s.fov = camera.fov;
const canRect = () => canvas.getBoundingClientRect(), page = (v) => project(v.x, v.y, v.z, canRect()), at3 = (o, x, y, z) => { o.updateWorldMatrix(true, false); return o.localToWorld(V(x, y, z)); };
export const pageOf = (o, x = 0, y = 0, z = 0) => page(at3(o, x, y, z));

// ---- what is only alive ----
const toys = [], names = {}; const toy = (name, obj, poke, root = null) => { toys.push({ obj, poke, root }); names[name] = root || obj; };

// ---- one control: the drawing of the dome, made once for each setting, and a handle that can stand between two settings while it is dragged ----
const ANG = (v) => -2.2 + v * 1.1, GREY = mat('#a4a8b0');
function dial(parent, spot, i, value) { const g = group(parent); g.position.copy(spot.position); g.scale.copy(spot.scale); const faces = {}; let now = value, free = null, live = true;
  const make = (v) => { const c = T.control(g, i, v, NAMES[i]); if (i === 3) { const r = group(c.root, 0, 0.1, 0.09), t = new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.022, 12, 40), mat(COL.press)); t.castShadow = true; r.add(t); box(r, 0, 0.142, 0.02, 0.05, 0.05, 0.05, '#5b6573'); r.rotation.z = -ANG(v); c.handle = r; }
    if (!live) paint(c.root, false); return c; };
  const paint = (root, on) => root.traverse((m) => { if (!m.isMesh) return; if (!on && m.material === pressMat()) { m.material = GREY; m.userData.was = true; } else if (on && m.userData.was) { m.material = pressMat(); m.userData.was = false; } });
  const show = () => { const c = faces[now] || (faces[now] = make(now)); for (const k of Object.keys(faces)) faces[k].root.visible = +k === now; const h = c.handle; if (i === 2) h.position.y = -0.112 + (free ?? now) * 0.084; else h.rotation.z = -ANG(free ?? now); return c; };
  // where things are, in the control's own flat plan: the notches, the middle of the dial and the handle
  const notch = (n) => (i === 2 ? [-0.164, -0.112 + n * 0.084] : [Math.sin(ANG(n)) * 0.235, 0.1 + Math.cos(ANG(n)) * 0.235 * 0.86]), handle = (v = free ?? now) => (i === 2 ? [0, -0.112 + v * 0.084] : [Math.sin(ANG(v)) * 0.13, 0.1 + Math.cos(ANG(v)) * 0.13]);
  const P = { i, g, get value() { return now; }, get shown() { return free ?? now; }, set(v, f = null) { now = v; free = f; show(); return P; }, notch: (n) => pageOf(g, ...notch(n), 0.1), handle: (v) => pageOf(g, ...handle(v), 0.16), middle: () => pageOf(g, 0, i === 2 ? 0.056 : 0.1, 0.12), corners: () => [pageOf(g, -0.39, 0.33, 0.06), pageOf(g, 0.39, -0.33, 0.06)], press(on) { live = on; for (const c of Object.values(faces)) paint(c.root, on); } };
  show(); return P; }
let NAMES = ['', '', '', '']; export const setNames = (n) => { NAMES = n; };

// ---- one paper strip of the test board: the plant as it ended, the four settings and, when it is drawn, the mark. Its yellow edge says that it can be pressed ----
const SW = 1.46, SH = 0.375;
function makeStrip(parent, crop, care) { const g = group(parent); let mark = null; box(g, 0, 0, -0.012, SW + 0.07, SH + 0.07, 0.02, INK, { shadow: true }); box(g, 0, 0, -0.004, SW + 0.045, SH + 0.045, 0.02, COL.press); box(g, 0, 0, 0.004, SW, SH, 0.02, COL.paper);
  const t = canvasTex(780, 200, (x) => { x.fillStyle = COL.paper; x.fillRect(0, 0, 780, 200); KEYS.forEach((k, i) => { T.icon(x, i, 236 + i * 111, 60, 1.6); words(x, String(care[k]), 236 + i * 111, 146, 80, { ink: INK, edge: null }); }); if (mark) MARKS[mark](x, 706, 100, 36); }); const f = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshLambertMaterial({ map: t })); f.position.z = 0.0155; f.receiveShadow = true; g.add(f);
  const p = plant(g, crop, { care, grown: 1, seed: 4 }); p.parts.roots.visible = false; p.root.scale.setScalar(crop === 'tomato' ? 0.19 : 0.21); p.root.position.set(-0.56, crop === 'tomato' ? -0.165 : -0.13, 0.08); return { root: g, care, crop, mark(m) { mark = m; t.redraw(); }, get marked() { return mark; }, k: 0, slot: 0, from: null }; }

// ---- a station: a rack with its panel, its board and its small true answers ----
function station(crop) { const C = VIEWS[crop], R = L.rig(C), g = group(s.scene); g.position.set(C.eye[0], 0, C.eye[2]); g.rotation.y = C.yaw; const S = { crop, C, R, g, strips: [], care: { W: 1, L: 1, H: 1, F: 1 }, dials: [] }, start0 = { W: 2, L: 2, H: 2, F: 2 };
  const r = S.rack = D.rack(g, { crop, care: start0, grown: 0.1, seed: 3, panel: true, names: NAMES, light: 0.8, plantK: crop === 'tomato' ? 0.83 : 1.04 }), p0 = R.at(660, 330, 5.25); r.root.position.set(p0[0], 0, p0[2]);
  S.dials = r.controls.map((c, i) => { c.root.visible = false; return dial(r.root, c.root, i, 1); }); S.plants = r.plants;
  // the lamp: its own copies of the glowing materials, so that it can be turned up and down, and a soft sheet of light behind the plants
  const lights = [], bars = []; r.root.traverse((m) => { if (m.isPointLight) lights.push(m); }); r.lampBar.traverse((m) => { if (m.isMesh && m.material.isMeshBasicMaterial) { m.material = m.material.clone(); bars.push([m.material, m.material.color.clone()]); } }); const top = r.lampBar.position.y;
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: canvasTex(8, 128, (x) => { const q = x.createLinearGradient(0, 0, 0, 128); q.addColorStop(0, 'rgba(255,205,244,1)'); q.addColorStop(1, 'rgba(255,205,244,0)'); x.fillStyle = q; x.fillRect(0, 0, 8, 128); }) })); sheet.position.set(0, top - 0.78, -0.3); r.root.add(sheet);
  // warm air above the heater: thin wavy lines that rise; and drops of feed that fall into the pipe
  const airT = canvasTex(256, 256, (x) => { x.strokeStyle = '#fff'; x.lineWidth = 7; x.lineCap = 'round'; for (let i = 0; i < 5; i++) { x.globalAlpha = 0.55 + 0.45 * (i % 2); x.beginPath(); for (let y = 0; y <= 256; y += 8) x[y ? 'lineTo' : 'moveTo'](28 + i * 50 + Math.sin(y / 256 * 12.566 + i) * 10, y); x.stroke(); } }); airT.wrapT = THREE.RepeatWrapping; const fade = canvasTex(8, 128, (x) => { const q = x.createLinearGradient(0, 0, 0, 128); q.addColorStop(0, '#000'); q.addColorStop(0.5, '#999'); q.addColorStop(1, '#fff'); x.fillStyle = q; x.fillRect(0, 0, 8, 128); });
  const air = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.35), new THREE.MeshBasicMaterial({ map: airT, alphaMap: fade, transparent: true, depthWrite: false, opacity: 0.1 })); air.position.set(0.45, 1.05 + 0.7, 0.34); air.renderOrder = 5; r.root.add(air);
  const drops = Array.from({ length: 5 }, (_, i) => { const d = ball(r.root, 1.63, 0.95, 0.2, 0.03, '#4fae62', { n: 12 }); d.scale.y = 1.35; d.renderOrder = 6; return { d, k: i / 5 }; });
  const eff = { W: 1, L: 1, H: 1, F: 1 }; r.flow(0);
  S.effects = () => ({ ...eff }); S.tick = (t, dt) => { for (const k of KEYS) eff[k] += (S.care[k] - eff[k]) * Math.min(1, dt * 14); r.flow(S.rush > t ? 12 : eff.W * 1.15); r.tick(t, dt); for (const l of lights) l.intensity = 0.8 * (0.5 + eff.L * 1.08) * (S.sol || 1); const b = 0.42 + eff.L * 0.2; for (const [m, c] of bars) m.color.copy(c).multiplyScalar(b * 1.05); sheet.material.opacity = 0.05 * eff.L;
    airT.offset.y -= dt * (0.05 + eff.H * 0.2); air.material.opacity = 0.17 * eff.H; for (const q of drops) { q.k += dt * eff.F * 0.32; if (q.k > 1) q.k -= 1; const f = Math.min(1, q.k * 1.7); q.d.visible = eff.F > 0.3 && q.k < 0.6; q.d.position.y = 0.95 - f * f * 0.24; } };
  // growing: seedlings that turn, sol by sol, into what the model says. One plant is drawn again at each picture, and the last drawing is exact
  // each plant answers the pointer over its whole shape, gaps between the leaves too: a box that is never drawn, as tall as the plant
  const shape = S.plants.map((p) => { const b = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.1), new THREE.MeshBasicMaterial({ visible: false })); r.root.add(b); return b; });
  let turn = 0; const put = (p, o) => { p.set(o); const h = Math.max(0.2, p.height * p.root.scale.y), b = shape[S.plants.indexOf(p)]; b.scale.set(crop === 'tomato' ? 0.55 : 0.7, h, 1); b.position.set(p.root.position.x, p.root.position.y + h / 2, p.root.position.z); p.parts.roots.scale.set(1.45, 1.35 / p.root.scale.y, 1.45); }; const mid = (care, k) => { const B = bestCare(crop), q = ease(Math.min(1, k * 1.25)); return { ...Object.fromEntries(KEYS.map((n) => [n, lerp(B[n], care[n], q)])), thin: 0, early: 0, lampHigh: 0 }; }; const full = (c) => ({ ...c, thin: 0, early: 0, lampHigh: 0 });
  S.seed = () => { leafAt = null; for (const p of S.plants) put(p, { care: full(bestCare(crop)), grown: 0.1 }); }; S.grow = (care, k) => { leafAt = null; if (k >= 1) { for (const p of S.plants) put(p, { care: full(care), grown: 1 }); return; } put(S.plants[turn++ % 4], { care: mid(care, k), grown: 0.1 + 0.9 * k }); };
  // a true point of a leaf near the place wished for, so that a ring never lies round a gap between leaves
  let leafAt = null; const leafNear = (p, x, y, z) => { if (leafAt) return leafAt; const q = p.parts.leaves.children[0].geometry.attributes.position, n = 30; let bd = 1e9; leafAt = [x, y, z]; for (let i = 0; i + n < q.count; i += n) { let a = 0, b = 0, c = 0; for (let j = 0; j < n; j++) { a += q.getX(i + j) / n; b += q.getY(i + j) / n; c += q.getZ(i + j) / n; } const e = Math.hypot(a - x, b - y, (c - z) * 0.6); if (e < bd) { bd = e; leafAt = [a, b, c]; } } return leafAt; };
  // the places on the plants that a ring or a note belongs to: leaves on the first plant, fruit on the second, stem on the third, roots on the fourth
  S.spot = (part, care) => { const g0 = signs(full(care), crop), [a, b, c, d] = S.plants; if (part === 'roots') return pageOf(d.root, 0, crop === 'tomato' ? -0.29 : -0.22, 0.1);
    if (part === 'fruit') { const f = b.parts.fruit.children[0]; if (f) { f.updateWorldMatrix(true, false); return page(f.getWorldPosition(V())); } return pageOf(b.root, 0, 0.5, 0.1); }
    if (part === 'stem') { const h = c.height, k = crop === 'tomato' ? 0.6 : g0.bolt ? 0.8 : 0.24, tall = crop === 'tomato' ? h : h, lean = crop === 'tomato' ? 0.13 * g0.thin * tall * k * k : 0; return pageOf(c.root, lean, Math.max(0.1, tall * k), 0.05); }
    return crop === 'tomato' ? pageOf(a.root, ...leafNear(a, -0.24, a.height * 0.68, 0.2)) : pageOf(a.root, ...leafNear(a, -0.26, 0.24 * Math.max(0.6, a.height), 0.24)); };
  // the test board
  const bd = S.board = group(g); bd.position.set(...R.at(1125, 245, 5.2)); box(bd, 0, -0.85, -0.06, 0.1, 2.6, 0.08, '#8a94a0'); box(bd, 0, 0, 0, 1.56, 1.78, 0.06, '#d9dfe1');
  const slotY = (i) => 0.63 - i * 0.43; const place = (q) => { q.root.position.set(0, slotY(q.slot), 0.045); };
  S.addStrip = async (care, m, quick) => { const q = makeStrip(bd, crop, care); if (S.strips.length === 4) { const o = S.strips.pop(); bd.remove(o.root); } for (const o of S.strips) o.was = o.slot, o.slot++; S.strips.unshift(q); q.slot = 0; if (quick) { q.mark(m); S.strips.forEach(place); return q; } q.root.position.set(2.2, slotY(0), 0.3); await tw(0.7, (k) => { const e = ease(k); q.root.position.set(2.2 * (1 - e), slotY(0), 0.045 + 0.25 * (1 - e)); for (const o of S.strips) if (o !== q) o.root.position.y = slotY(o.was) + (slotY(o.slot) - slotY(o.was)) * e; }); S.strips.forEach(place); return q; };
  S.openStrip = async (q, on) => { q.open = on; await tw(0.3, (k) => { const e = on ? ease(k) : 1 - ease(k); q.root.position.set(-0.52 * e, slotY(q.slot) * (1 - e) + 0.28 * e, 0.045 + 0.5 * e); q.root.scale.setScalar(1 + 0.36 * e); }); };
  S.stripBox = (q) => { const [a, b] = pageOf(q.root, -SW / 2 - 0.02, SH / 2 + 0.02, 0.02), [c, d] = pageOf(q.root, SW / 2 + 0.02, -SH / 2 - 0.02, 0.02); return [a, b, c - a, d - b]; }; S.clearStrips = () => { for (const q of S.strips) bd.remove(q.root); S.strips = []; };
  // the care card, clipped to the left post of the rack
  S.card = null; S.clip = async (title, care, from) => { if (S.card) r.root.remove(S.card); const c = S.card = T.careCard(r.root, title, KEYS.map((k) => care[k]), { w: 0.5 }), to = V(-1.78, 2.05, 0.32); if (!from) { c.position.copy(to); return; } const a = r.root.worldToLocal(from.clone()); await tw(1.1, (k) => { const e = ease(k); c.position.lerpVectors(a, to, e); c.position.y += Math.sin(e * Math.PI) * 0.12; c.position.z += Math.sin(e * Math.PI) * 0.25; c.rotation.z = Math.sin(e * Math.PI) * 0.2; }); c.position.copy(to); c.rotation.z = 0; };
  S.press = (on) => S.dials.forEach((d) => d.press(on)); S.set = (care) => { S.care = { ...care }; S.dials.forEach((d, i) => d.set(care[KEYS[i]])); };
  r.plants.forEach((p, i) => toy(`${crop}-plant-${i + 1}`, shape[i], ANSWERS.plant(p), p.root)); toy(`${crop}-lamp`, r.lampBar, tip(r.lampBar, 'lampUp')); toy(`${crop}-board`, bd, tip(bd, 'wood'));
  { const hb = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.3, 0.3), new THREE.MeshBasicMaterial({ visible: false })); hb.position.set(0, 0.8, 0.12); r.root.add(hb); toy(`${crop}-pipe`, hb, () => { S.rush = performance.now() / 1000 + 1.2; return 'glug'; }, r.pipe); }
  const spots = crop === 'tomato' ? [[545, 92], [800, 78], [905, 190], [345, 200]] : [[545, 120], [800, 96], [905, 170], [345, 150]]; S.bees = bees(g, { n: 4, size: 0.55, spots: spots.map(([x, y], i) => R.at(x, y, 4.5 + i * 0.1)) }); S.bees.list.forEach((b, i) => toy(`${crop}-bee-${i + 1}`, b.obj, () => S.bees.poke(i)));
  S.set(S.care); S.seed(); return S; }
let ST = null; export const stations = () => ST;

// ---- Yusuf, who walks with the child from one rack to the next ----
let Y = null; const yAt = { tomato: null, lettuce: null };
function placeYusuf(name) { if (name === 'both') { const C = VIEWS.both, R = L.rig(C), d = (Y.height * 0.95 * R.F) / 392, p = R.floor(425, d); both.g.add(Y.root); Y.root.position.set(p[0], 0, p[2]); Y.face(Math.atan2(-p[0], -p[2]) + 0.35); Y.pose('show').look(C.eye); return; }
  const S = ST[name], d = (Y.height * 0.95 * S.R.F) / 396, p = S.R.floor(170, d); S.g.add(Y.root); Y.root.position.set(p[0], 0, p[2]); Y.at(p[0], 0, p[2]).turn(0.6).pose('show'); const v = at3(S.plants[0].root, 0, 0.95, 0); Y.look([v.x, v.y, v.z]); }
export const yusuf = { look(where) { if (where === 'eye') Y.look(camera.eye); else { const S = ST[where || VIEW], v = at3(S.plants[0].root, 0, 0.95, 0); Y.look([v.x, v.y, v.z]); } }, pose: (n) => Y.pose(n), nod: () => Y.nod(), wave: () => Y.wave(), cheer: () => Y.cheer(), hand: () => { const v = V(); Y.holds.getWorldPosition(v); return v; } };

// ---- the wide view: both racks, and a board with the two care cards, large ----
const both = { g: null, cards: null }; function wide() { const C = VIEWS.both, R = L.rig(C), g = both.g = group(s.scene); g.position.set(C.eye[0], 0, C.eye[2]); const b = both.board = group(g); b.position.set(...R.at(738, 190, 5)); box(b, 0, -1.4, -0.08, 0.12, 2.8, 0.1, '#8a94a0'); box(b, 0, 0, 0, 3.0, 1.98, 0.08, '#d9dfe1'); box(b, 0, 1.0, 0.01, 3.06, 0.08, 0.12, '#8a94a0'); b.visible = false; toy('both-board', b, tip(b, 'wood')); }
export function showCards(list) { const b = both.board; if (both.cards) both.cards.forEach((c) => b.remove(c)); both.cards = list.map(([title, care], i) => { const c = T.careCard(b, title, KEYS.map((k) => care[k]), { w: 1.3 }); c.position.set((i - 0.5) * 1.46, -0.02, 0.07); return c; }); b.visible = true; } export const cardBox = (i) => { const c = both.cards[i], [a, b] = pageOf(c, -0.65, 0.78, 0.02), [d, e] = pageOf(c, 0.65, -0.78, 0.02); return [a, b, d - a, e - b]; };

// ---- the camera ----
let VIEW = 'tomato', gl = 0; export const nowView = () => VIEW;
export async function view(name, sec = 2) { const from = camera, to = VIEWS[name], id = ++gl, was = VIEW; VIEW = name; let swapped = false; const swap = () => { if (swapped) return; swapped = true; placeYusuf(name); }; for (const n of ['tomato', 'lettuce']) { ST[n].press(n === name); ST[n].board.visible = name !== 'both'; } both.board.visible = name === 'both';
  if (!sec) { camera = to; swap(); return; } if (was === 'both' || name === 'both') swap(); const mix = (p, q, e) => p.map((v, i) => lerp(v, q[i], e)); await tw(sec, (k) => { if (id !== gl) return; const e = ease(k); camera = { eye: mix(from.eye, to.eye, e), at: mix(from.at, to.at, e), fov: lerp(from.fov, to.fov, e) }; if (e > 0.5) swap(); }); if (id === gl) { camera = to; swap(); } }

// ---- the light of a sol, while sols pass: phase 0 is morning; the light sinks and comes back once ----
const sun0 = s.sun.position.clone(), power = [s.sun.intensity, s.hemi.intensity]; export function solLight(phase) { const q = phase === null ? 1 : 0.5 + 0.5 * Math.cos(phase * 6.283); s.sun.intensity = power[0] * (0.3 + 0.7 * q); s.hemi.intensity = power[1] * (0.68 + 0.32 * q); if (phase === null) s.sun.position.copy(sun0); else s.sun.position.set(sun0.x + Math.sin(phase * 6.283) * 7, sun0.y - 4 * (1 - q), sun0.z); }

let A = null; const onTick = new Set(); export const everyTick = (f) => { onTick.add(f); return () => onTick.delete(f); };
export function build(busy) { ST = { tomato: station('tomato'), lettuce: station('lettuce') }; wide(); const mid = D.rack(s.scene, { crop: 'potato', grown: 0.45, seed: 9, light: 0.6 }); mid.root.position.set(L.RACKS[1].x, 0, L.RACKS[1].z); toy('rack-2', mid.root, tip(mid.root, 'leafy')); const P = garden.out.toys.pennant;
  Y = crew(ST.tomato.g, 'yusuf', { colour: hex, eye: VIEWS.tomato.eye }); placeYusuf('tomato'); settle(Y); toy('yusuf', Y.hit, () => Y.poke(), Y.root);
  s.tick = (t, dt) => { const near = VIEW === 'both' ? ['tomato', 'lettuce'] : [VIEW]; for (const n of near) { ST[n].tick(t, dt); ST[n].bees.tick(t, dt); } Y.tick(t, dt); if (P) P.root.rotation.y = Math.sin(t * 1.4) * 0.2; for (const f of onTick) f(t, dt); if (A) A.tick(dt); };
  start(); setScene(s); A = alive(toys, { camera: cam, canvas, busy }); return ST; }

// ---- which part of which plant a press on the picture meets ----
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); export function partAt(x, y, crop) { const r = canRect(); v2.set((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2); ray.setFromCamera(v2, cam); const h = ray.intersectObjects(ST[crop].plants.map((p) => p.root), true)[0]; for (let o = h && h.object; o; o = o.parent) if (o.userData.part) return o.userData.part; return null; }

// ---- for the scripts only: where the toys are, how they stand, and where the yellow things of the picture are ----
export const toyInfo = () => Object.fromEntries(Object.entries(names).filter(([n]) => (VIEW === 'both' ? !/bee/.test(n) : n.startsWith(VIEW) || n === 'yusuf')).map(([n, o]) => { o.updateWorldMatrix(true, true); const b = new THREE.Box3().setFromObject(o), c = b.getCenter(V()); return [n, { at: page(c).map(Math.round), y: o.position.y }]; }));
export function yellow() { const V0 = box0.getBoundingClientRect(), out = []; s.scene.updateMatrixWorld(true); s.scene.traverse((m) => { if (!m.isMesh || m.material !== pressMat()) return; for (let o = m; o; o = o.parent) if (!o.visible) return; m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox, xs = [], ys = []; for (let i = 0; i < 8; i++) { const v = m.localToWorld(V(i & 1 ? b.min.x : b.max.x, i & 2 ? b.min.y : b.max.y, i & 4 ? b.min.z : b.max.z)).project(cam); xs.push(((v.x + 1) / 2) * V0.width); ys.push(((1 - v.y) / 2) * V0.height); } if (Math.max(...xs) > 0 && Math.min(...xs) < V0.width) out.push([Math.min(...xs) - 5, Math.min(...ys) - 5, Math.max(...xs) - Math.min(...xs) + 10, Math.max(...ys) - Math.min(...ys) + 10].map(Math.round)); }); return out; }
