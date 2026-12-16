// The twenty attractions and the short act each performs (DIRECTION.md section 4, "The landmarks" and "The twenty attractions").
// Every attraction has one or two people who run it, a sign with its name and its kind's picture, its kind's flag, and a small act it performs whenever
// it is looked at: the potter throws a pot, the goalkeeper dives, the pizza is spun on a finger. Each is plainly of its kind at a glance.
//   buildAct(parent, attraction, o)   one attraction at its cell, its front towards its path. o: { people: true, pale: false }
//   It gives back { id, g, people, hit, front: [x, z], faceTo, perform(), tick(t, dt), sign, flag }
//   kindFlag(parent, kind, h)          a kind's flag on a pole, in its own shape and colour, that flutters
//   nameSign(parent, text, kind, w)    a wooden sign with dark words and the kind's picture
//   performer(parent, act)             one performer of an act (used by Pick the Line-up for the tasters), as { people, props, perform(), tick }
// The Main Stage, the Little Stage and the Brass Badgers' and Luna Loop's own stages are built here too; ground.js places the bigger landmarks.
import { THREE, M, G, box, slab, cyl, ball, group, hash, T, woodMat, canvasMat, leafMat, INK } from './mats.js';
import { KIND, cellX, cellZ, CREAM } from './layout.js';
import { SIGN, drawPath, FLAG } from './signs.js';
import { person, named, visitor } from './folk.js';

const FACING = { s: 0, n: Math.PI, e: Math.PI / 2, w: -Math.PI / 2 };
// ---- flags, signs and small furniture --------------------------------------------------------------------------------------------------------
const flagGeos = new Map();
function flagGeo(shape, s = 0.7) { const k = shape + s; if (flagGeos.has(k)) return flagGeos.get(k); const pts = FLAG[shape], sh = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? sh.lineTo(x * s, -y * s) : sh.moveTo(x * s, -y * s))); const g = new THREE.ShapeGeometry(sh, 6); flagGeos.set(k, g); return g; }
const flaps = []; export const flutter = (t, wind = 1) => { for (const f of flaps) { f.rotation.y = f.userData.r0 + Math.sin(t * 3.1 * wind + f.userData.ph) * 0.22 * wind; f.rotation.x = Math.sin(t * 2.3 + f.userData.ph) * 0.05 * wind; } };
export function kindFlag(parent, kind, h = 2.6, s = 0.62) { const g = group(parent); cyl(g, 0, h / 2, 0, 0.035, 0.045, h, woodMat('#a07a4a'), 6); ball(g, 0, h + 0.04, 0, 0.06, '#e9e3d6', 8);
  const f = new THREE.Mesh(flagGeo(KIND[kind].flag, s), M(KIND[kind].colour, { side: true })); f.position.set(0.035, h - 0.02, 0); f.castShadow = true; f.userData.r0 = 0; f.userData.ph = hash(h, s) * 6; g.add(f); flaps.push(f); g.userData.flag = f; return g; }
const signTexs = new Map();
export function signTex(text, kind, o = {}) { const k = text + kind + (o.pale ? 'p' : ''); if (signTexs.has(k)) return signTexs.get(k);
  const t = T((x, w, h) => { x.fillStyle = o.pale ? '#e8e2d6' : '#f2e2c0'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(120,80,40,0.18)'; for (let i = 0; i < 4; i++) x.fillRect(0, i * h / 4, w, 2); x.strokeStyle = '#8a5a32'; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8);
    if (kind) drawPath(x, SIGN[KIND[kind].sign], 16, h / 2 - 34, 68, KIND[kind].colour); x.fillStyle = '#2a1d14'; let fs = 46; x.font = `800 ${fs}px system-ui, -apple-system, Segoe UI, sans-serif`; while (x.measureText(text).width > w - (kind ? 112 : 40) && fs > 20) { fs -= 2; x.font = `800 ${fs}px system-ui, -apple-system, Segoe UI, sans-serif`; } x.textBaseline = 'middle'; x.fillText(text, kind ? 96 : 20, h / 2 + 2); }, 512, 112);
  signTexs.set(k, t); return t; }
export function nameSign(parent, text, kind, w = 2.2) { const g = group(parent); const h = w * 112 / 512; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.06), [M('#8a5a32'), M('#8a5a32'), M('#8a5a32'), M('#8a5a32'), new THREE.MeshLambertMaterial({ map: signTex(text, kind) }), M('#8a5a32')]); b.castShadow = true; g.add(b); g.userData.board = b; return g; }
const bareName = (n) => n.replace(/^the /, '').replace(/^./, (c) => c.toUpperCase());
// a cart or stall with a striped awning on four posts
function stall(g, w, d, a, b, o = {}) { slab(g, 0, 0, 0, w, 0.9, d * 0.55, woodMat(o.wood || '#d9b98a')); slab(g, 0, 0.9, 0.0, w + 0.1, 0.06, d * 0.6, M('#e9dcc0'));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(g, sx * (w / 2 - 0.06), 1.1, sz * (d / 2 - 0.1), 0.04, 0.04, 2.2, woodMat('#b08a5a'), 6);
  const aw = new THREE.Mesh(new THREE.BoxGeometry(w + 0.4, 0.06, d + 0.3), canvasMat(a, b, 8)); aw.position.set(0, 2.25, 0.05); aw.rotation.x = 0.12; aw.castShadow = true; g.add(aw);
  for (let i = 0; i < 8; i++) { const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.0, (w + 0.4) / 16, 0.22, 3), M(i % 2 ? b : a)); sc.position.set(-w / 2 - 0.2 + (i + 0.5) * (w + 0.4) / 8, 2.08, d / 2 + 0.2); sc.rotation.x = Math.PI; g.add(sc); }
  if (o.wheels) for (const s of [-1, 1]) { const wh = cyl(g, s * (w / 2 - 0.3), 0.32, d * 0.3, 0.32, 0.32, 0.08, M('#6b4a2a'), 14); wh.rotation.z = Math.PI / 2; } return g; }
// a peaked tent of striped canvas, open at the front
function tent(g, w, d, h, a, b) { const mat = canvasMat(a, b, 10); slab(g, 0, 0, -d / 2 + 0.05, w, h, 0.1, mat); for (const s of [-1, 1]) slab(g, s * (w / 2 - 0.05), 0, 0, 0.1, h, d, mat);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.hypot(w, d) * 0.56, h * 0.55, 4, 1), mat); roof.position.set(0, h + h * 0.27, 0); roof.rotation.y = Math.PI / 4; roof.castShadow = true; g.add(roof); ball(g, 0, h + h * 0.56, 0, 0.1, '#e9e3d6', 8);
  for (let i = 0; i < 10; i++) { const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.0, w / 20, 0.24, 3), M(i % 2 ? b : a)); sc.position.set(-w / 2 + (i + 0.5) * w / 10, h - 0.1, d / 2 + 0.02); sc.rotation.x = Math.PI; g.add(sc); } return g; }
function stool(g, x, z, h = 0.45) { cyl(g, x, h / 2, z, 0.18, 0.2, h, woodMat('#c9a26a'), 10); }

// ---- the performers' props ---------------------------------------------------------------------------------------------------------------------------
function drumProp(r = 0.32, h = 0.5) { const g = group(null); cyl(g, 0, h / 2, 0, r, r * 0.9, h, M('#c84a3a'), 16); cyl(g, 0, h, 0, r * 1.02, r * 1.02, 0.03, M('#f4ecdc'), 16); cyl(g, 0, h * 0.1, 0, r * 0.95, r * 0.95, 0.04, M('#e8d2a8'), 16); return g; }
function tubaProp() { const g = group(null); const bell = cyl(g, 0, 0.5, 0, 0.3, 0.08, 0.5, G('#d49a52', 1.05), 16, { open: true }); bell.material.side = THREE.DoubleSide; const coil = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.06, 8, 18), M('#c98a48')); coil.position.set(0, 0.05, 0); g.add(coil); cyl(g, 0.16, 0.2, 0, 0.05, 0.05, 0.4, M('#c98a48'), 8); return g; }
function ukuProp() { const g = group(null); const b = ball(g, 0, 0, 0, 0.16, M('#c98a52'), 12); b.scale.set(1, 1.2, 0.4); box(g, 0, 0.32, 0, 0.05, 0.36, 0.03, '#7a4a2a'); return g; }
function knightProp() { const g = group(null); box(g, 0, -0.3, 0, 0.5, 0.18, 0.5, '#f4ecdc'); box(g, 0, 0.1, 0, 0.36, 0.7, 0.36, '#f4ecdc'); box(g, 0, 0.5, 0.12, 0.3, 0.36, 0.5, '#f4ecdc'); box(g, 0, 0.7, -0.05, 0.12, 0.2, 0.32, '#e0d4bc'); return g; }
function robotProp() { const g = group(null); box(g, 0, 0.1, 0, 0.36, 0.22, 0.46, '#14a3a0'); box(g, 0, 0.3, 0.05, 0.24, 0.18, 0.22, '#e9e3d6'); for (const s of [-1, 1]) box(g, s * 0.07, 0.32, 0.165, 0.05, 0.05, 0.01, G('#9ff6ec', 1.6)); for (const s of [-1, 1]) for (const z of [-0.14, 0.14]) { const w = cyl(g, s * 0.2, 0.06, z, 0.07, 0.07, 0.05, M('#2a2f3c'), 10); w.rotation.z = Math.PI / 2; } return g; }
function pizzaProp() { const g = group(null); const p = cyl(g, 0, 0, 0, 0.42, 0.42, 0.04, M('#f2d8a0'), 20); for (let i = 0; i < 7; i++) { const a = i * 0.9, r = 0.22; cyl(p, Math.cos(a) * r, 0.03, Math.sin(a) * r, 0.06, 0.06, 0.02, M('#d8483a'), 8); } return g; }
function trayProp(colours = ['#f0705a', '#7b52c9', '#14a3a0', '#4fae3e', '#f2a0c0']) { const g = group(null); box(g, 0, 0, 0, 0.7, 0.04, 0.4, '#e9e3d6'); colours.forEach((c, i) => { box(g, -0.28 + i * 0.14, 0.16, 0, 0.09, 0.22, 0.05, c); box(g, -0.28 + i * 0.14, 0.02, 0, 0.02, 0.1, 0.02, '#e8d2a8'); }); return g; }
function kebabProp() { const g = group(null); box(g, 0, 0.2, 0, 0.02, 0.6, 0.02, '#e8d2a8'); ['#d8483a', '#4fae3e', '#f2a040', '#7b52c9', '#f0705a'].forEach((c, i) => ball(g, 0, -0.02 + i * 0.1, 0, 0.055, M(c), 8)); return g; }
function hoopProp() { const h = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.03, 6, 28), M('#7b52c9')); h.rotation.x = Math.PI / 2; const g = group(null); g.add(h); return g; }
function brushProp(c = '#2f5fb8') { const g = group(null); box(g, 0, 0, 0, 0.04, 0.4, 0.04, '#8a5a32'); box(g, 0, -0.24, 0, 0.07, 0.1, 0.05, c); return g; }
function mirrorProp() { const g = group(null); box(g, 0, 0, 0, 0.5, 0.8, 0.05, '#7a5a3a'); box(g, 0, 0, 0.03, 0.42, 0.72, 0.02, G('#cfeefc', 1.05)); return g; }
function controllerProp() { const g = group(null); box(g, 0, 0, 0, 1.3, 0.32, 0.4, '#2a2f3c'); for (const s of [-1, 1]) box(g, s * 0.62, -0.1, 0, 0.3, 0.42, 0.4, '#2a2f3c'); box(g, -0.32, 0.18, 0, 0.26, 0.06, 0.08, '#e9e3d6'); box(g, -0.32, 0.18, 0, 0.08, 0.06, 0.26, '#e9e3d6'); ball(g, 0.3, 0.18, 0.05, 0.07, M('#f0705a'), 8); ball(g, 0.45, 0.18, -0.05, 0.07, M('#14a3a0'), 8); return g; }
function badgeProp() { const g = group(null); box(g, 0, 0, 0, 0.3, 0.3, 0.3, '#6a6f7c'); box(g, 0, 0.25, 0, 0.06, 0.2, 0.06, '#3a3f4c'); return g; }
function looperProp() { const g = group(null); box(g, 0, 0.06, 0, 0.6, 0.12, 0.34, '#262a3a'); for (let i = 0; i < 4; i++) cyl(g, -0.2 + i * 0.13, 0.13, 0, 0.045, 0.045, 0.03, G(['#3fe0d0', '#c08af0', '#ff9a7a', '#7fe08a'][i], 1.6), 10); return g; }
function micProp() { const g = group(null); cyl(g, 0, 0.75, 0, 0.02, 0.02, 1.5, M('#3a3f4c'), 6); ball(g, 0, 1.52, 0, 0.06, M('#2a2f3c'), 8); cyl(g, 0, 0.01, 0, 0.2, 0.2, 0.02, M('#3a3f4c'), 10); return g; }
function ropeProp(len = 2.2) { const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-len / 2, 0, 0), new THREE.Vector3(0, -0.9, 0), new THREE.Vector3(len / 2, 0, 0)); const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.02, 4, false), M('#f0705a')); const g = group(null); g.add(m); return g; }

// ---- the performer of each act: who they are and the beat they perform --------------------------------------------------------------------------
const LOOK = {
  drum: { skin: '#7d5238', hair: '#1a1a22', style: 'short', shirt: '#7b52c9', legs: '#33384a' },
  loop: 'luna', brass: 'badger1',
  strum: { skin: '#d9a679', hair: '#5a3720', style: 'long', shirt: '#7b52c9', legs: '#2b3a55', cap: null },
  controller: { skin: '#f2cba4', hair: '#c98a3e', style: 'short', shirt: '#14a3a0', legs: '#33384a', k: 0.9 },
  mirror: { skin: '#b07a52', hair: '#2a1d14', style: 'bun', shirt: '#14a3a0', legs: '#2b3a55', glasses: true },
  knight: { skin: '#f6dcc0', hair: '#8a5a2e', style: 'plaits', shirt: '#14a3a0', legs: '#4a4a58', k: 0.92 },
  robot: { skin: '#c98d5e', hair: '#1a1a22', style: 'curly', shirt: '#14a3a0', legs: '#33384a', k: 0.9 },
  pizza: { skin: '#f2cba4', hair: '#2a1d14', style: 'short', shirt: '#fbf8f0', legs: '#4a4a58', cap: '#fbf8f0' },
  noodles: { skin: '#f6dcc0', hair: '#1a1a22', style: 'bun', shirt: '#f0705a', legs: '#33384a' },
  lolly: { skin: '#d9a679', hair: '#9a3e26', style: 'curly', shirt: '#f0705a', legs: '#2b3a55' },
  kebab: { skin: '#7d5238', hair: '#2a1d14', style: 'long', shirt: '#f0705a', legs: '#4a4a58' },
  dive: { skin: '#b07a52', hair: '#1a1a22', style: 'short', shirt: '#4fae3e', legs: '#1f2a44', shoes: '#f4f4f4' },
  climb: { skin: '#f2cba4', hair: '#c98a3e', style: 'plaits', shirt: '#4fae3e', legs: '#2b3a55', k: 0.92 },
  skip: { skin: '#d9a679', hair: '#2a1d14', style: 'long', shirt: '#4fae3e', legs: '#33384a', k: 0.8 },
  hoop: { skin: '#7d5238', hair: '#1a1a22', style: 'curly', shirt: '#4fae3e', legs: '#4a4a58' },
  pot: { skin: '#f6dcc0', hair: '#5a3720', style: 'bun', shirt: '#2f5fb8', legs: '#4a4a58', glasses: true },
  badge: { skin: '#c98d5e', hair: '#2a1d14', style: 'short', shirt: '#2f5fb8', legs: '#33384a' },
  kite: { skin: '#f2cba4', hair: '#9a3e26', style: 'long', shirt: '#2f5fb8', legs: '#2b3a55' },
  paint: { skin: '#b07a52', hair: '#1a1a22', style: 'streak', hairTint: '#f0705a', shirt: '#2f5fb8', legs: '#4a4a58' },
};
// one performer of an act, standing at the origin of parent and facing +z, with their props. perform() plays one beat; tick() keeps the loop going
export function performer(parent, act, o = {}) { const g = group(parent), L = LOOK[act], people = [], props = {};
  const mk = (look, x = 0, z = 0, extra = {}) => { const p = typeof look === 'string' ? named(g, look, { band: false, ...extra }) : person(g, { band: false, feel: 'grin', ...look, ...extra }); p.at(x, 0, z); people.push(p); return p; };
  let beat = 0, beatK = 0; const me = { g, people, props, act };
  const P = mk(act === 'controller' || act === 'skip' ? L : L, act === 'controller' || act === 'skip' ? -0.55 : 0, 0);
  if (act === 'controller') { mk(LOOK.controller, 0.55, 0, { hair: '#1a1a22', skin: '#7d5238', style: 'curly' }); props.c = group(g, 0, 1.05, 0.45); props.c.add(controllerProp()); people.forEach((p) => p.pose('holdBoth')); }
  if (act === 'skip') { mk(LOOK.skip, 0.75, 0, { skin: '#f2cba4', hair: '#c98a3e', style: 'plaits' }); props.r = group(g, 0.1, 0.95, 0.05); props.r.add(ropeProp(1.3)); }
  if (act === 'drum') { props.d = group(g, 0, 0, 0.55); props.d.add(drumProp(0.34, 0.62)); P.pose('holdBoth'); }
  if (act === 'brass') { props.t = P.hold(tubaProp(), 'R'); props.t.position.set(-0.25, 0.2, 0.25); P.pose('holdBoth'); }
  if (act === 'loop') { props.l = group(g, 0, 0, 0.6); props.l.add(looperProp()); props.m = group(g, 0.45, 0, 0.45); props.m.add(micProp()); }
  if (act === 'strum') { props.u = P.hold(ukuProp(), 'L'); props.u.rotation.z = 0.9; props.u.position.set(0.2, 0.25, 0.2); P.pose('holdBoth'); }
  if (act === 'mirror') { props.m = P.hold(mirrorProp(), 'R'); props.m.position.set(0, 0.2, 0.25); P.pose('hold'); }
  if (act === 'knight') { props.k = group(g, 0, 0.9, 0.45); props.k.add(knightProp()); props.k.scale.setScalar(1.15); P.pose('holdBoth'); }
  if (act === 'robot') { props.r = group(g, 0.2, 0, 0.9); props.r.add(robotProp()); props.r.scale.setScalar(1.5); P.pose('point'); }
  if (act === 'pizza') { props.p = group(g, 0.4, 2.35, 0.25); props.p.add(pizzaProp()); P.pose('point'); }
  if (act === 'noodles') { props.b = group(g, 0, 1.1, 0.42); cyl(props.b, 0, 0.1, 0, 0.24, 0.16, 0.22, M('#f4ecdc'), 14); cyl(props.b, 0, 0.21, 0, 0.21, 0.21, 0.02, M('#f2d8a0'), 14); P.pose('hold'); }
  if (act === 'lolly') { props.t = group(g, 0, 1.25, 0.45); props.t.add(trayProp()); P.pose('holdBoth'); }
  if (act === 'kebab') { props.k = P.hold(kebabProp(), 'R'); props.k.position.set(0, 0.1, 0.12); P.pose('hold'); }
  if (act === 'dive') { P.pose('up'); }
  if (act === 'climb') { }
  if (act === 'hoop') { props.h = group(g, 0, 1.0, 0); props.h.add(hoopProp()); P.pose('up'); }
  if (act === 'pot') { props.w = group(g, 0, 0, 0.6); cyl(props.w, 0, 0.35, 0, 0.12, 0.2, 0.7, woodMat('#a07a4a'), 10); cyl(props.w, 0, 0.72, 0, 0.36, 0.36, 0.05, M('#9aa2b0'), 20); props.pot = cyl(props.w, 0, 0.88, 0, 0.13, 0.16, 0.28, M('#c47a52'), 14); P.pose('holdBoth'); }
  if (act === 'badge') { props.b = group(g, 0, 0.95, 0.45); props.b.add(badgeProp()); P.pose('hold'); }
  if (act === 'kite') { props.e = group(g, 0.5, 0, 0.6); box(props.e, 0, 0.9, 0, 0.05, 1.8, 0.05, '#8a5a32'); const k = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.9, 4, 1), M('#7b52c9')); k.scale.z = 0.08; k.position.set(0, 1.3, 0.06); props.e.add(k); props.br = P.hold(brushProp('#14a3a0'), 'R'); P.pose('point'); }
  if (act === 'paint') { props.br = P.hold(brushProp('#f0705a'), 'R'); P.pose('point'); }
  me.perform = () => { beat = 1.4; beatK = 0; for (const p of people) p.feel('grin'); };
  me.tick = (t, dt) => { const on = beat > 0; if (on) { beat -= dt; beatK += dt; } const s = on ? 1.8 : 1, tt = t * s;
    for (const p of people) p.tick(t, dt);
    if (act === 'drum') { people[0].LA.g.rotation.x = -0.9 + Math.max(0, Math.sin(tt * 9)) * 0.6; people[0].RA.g.rotation.x = -0.9 + Math.max(0, Math.sin(tt * 9 + Math.PI)) * 0.6; }
    if (act === 'brass') { props.t.rotation.z = Math.sin(tt * 3) * 0.08; people[0].body.rotation.y = Math.sin(tt * 1.5) * 0.15; }
    if (act === 'loop') { people[0].body.rotation.z = Math.sin(tt * 2.6) * 0.08; people[0].head.rotation.z = Math.sin(tt * 2.6 + 1) * 0.12; }
    if (act === 'strum') { people[0].RA.g.rotation.x = -1.0 + Math.sin(tt * 10) * 0.25; }
    if (act === 'controller') { people.forEach((p, i) => (p.body.position.y = Math.abs(Math.sin(tt * 4 + i * 1.6)) * 0.08)); props.c.rotation.z = Math.sin(tt * 3) * 0.12; }
    if (act === 'mirror') { props.m.rotation.y = Math.sin(tt * 4) * 0.5; }
    if (act === 'knight') { props.k.position.y = 0.9 + Math.abs(Math.sin(tt * 3)) * 0.06; people[0].L.rotation.x = Math.sin(tt * 3) * 0.3; people[0].R.rotation.x = -Math.sin(tt * 3) * 0.3; }
    if (act === 'robot') { props.r.position.x = 0.2 + Math.sin(tt * 1.6) * 0.6; props.r.rotation.y = Math.cos(tt * 1.6) > 0 ? Math.PI / 2 : -Math.PI / 2; }
    if (act === 'pizza') { props.p.rotation.y = tt * 7; props.p.position.y = 2.35 + Math.abs(Math.sin(tt * 2)) * 0.25; }
    if (act === 'noodles') { props.b.rotation.y = Math.sin(tt * 2) * 0.3; people[0].LA.g.rotation.x = -1.2 + Math.sin(tt * 6) * 0.2; }
    if (act === 'lolly') { props.t.position.y = 1.25 + Math.sin(tt * 2.2) * 0.08; }
    if (act === 'kebab') { props.k.rotation.y = tt * 3; }
    if (act === 'dive') { const k = (Math.sin(tt * 1.4) + 1) / 2, d = Math.pow(k, 4); people[0].root.position.x = d * 0.8; people[0].body.rotation.z = -d * 1.1; people[0].root.position.y = d * 0.4; }
    if (act === 'climb') { people[0].root.position.y = 0.4 + (Math.sin(tt * 0.8) + 1) * 0.9; people[0].LA.g.rotation.x = -2.6 + Math.sin(tt * 3) * 0.3; people[0].RA.g.rotation.x = -2.6 - Math.sin(tt * 3) * 0.3; }
    if (act === 'skip') { props.r.rotation.x = tt * 6; people.forEach((p, i) => (p.root.position.y = Math.max(0, Math.sin(tt * 6 + i * 0.4)) * 0.18)); people.forEach((p, i) => { p.RA.g.rotation.x = -0.9; p.RA.g.rotation.z = i ? -0.6 : 0.6; }); }
    if (act === 'hoop') { props.h.position.x = Math.cos(tt * 9) * 0.12; props.h.position.z = Math.sin(tt * 9) * 0.12; people[0].body.rotation.y = Math.sin(tt * 9) * 0.08; }
    if (act === 'pot') { props.w.children[1].rotation.y = tt * 8; props.pot.scale.y = 1 + Math.abs(Math.sin(tt * 0.9)) * 0.4; }
    if (act === 'badge') { props.b.children[0].children[1].position.y = 0.25 - Math.abs(Math.sin(tt * 3)) * 0.08; }
    if (act === 'kite' || act === 'paint') { people[0].RA.g.rotation.z = -0.3 + Math.sin(tt * 4) * 0.3; people[0].RA.g.rotation.x = -1.4 + Math.cos(tt * 4) * 0.25; } };
  return me; }

// ---- the attractions ------------------------------------------------------------------------------------------------------------------------------
// each builder draws the attraction in its own space: the front faces +z, the performer stands a little behind the front, and the ground is at y = 0
const BUILD = {
  drumCircle(g) { const plat = cyl(g, 0, 0.08, 0, 1.5, 1.55, 0.16, woodMat('#d9b98a'), 24); plat.receiveShadow = true; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3; if (Math.sin(a) > 0.6) continue; const d = group(g, Math.cos(a) * 1.1, 0.16, Math.sin(a) * 1.1 - 0.1); d.add(drumProp(0.22, 0.42)); } },
  littleStage(g) { slab(g, 0, 0, -0.2, 2.8, 0.7, 2.0, woodMat('#d9b98a')); slab(g, 0, 0.7, -1.15, 2.9, 2.4, 0.1, canvasMat('#7b52c9', '#f6ecd6', 10)); const roof = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.1, 2.5), canvasMat('#7b52c9', '#f6ecd6', 10)); roof.position.set(0, 3.25, -0.2); roof.rotation.x = -0.08; roof.castShadow = true; g.add(roof); for (const s of [-1, 1]) cyl(g, s * 1.45, 1.95, 0.95, 0.05, 0.05, 2.6, woodMat('#b08a5a'), 6); for (let i = 0; i < 5; i++) slab(g, -1.0 + i * 0.5, 0, 0.98, 0.36, 0.12 + 0.12 * 0, 0.1, woodMat('#c9a26a')); },
  ukuleleTree(g) { cyl(g, 0, 1.3, -0.4, 0.28, 0.36, 2.6, woodMat('#8a6040'), 10); for (const [x, y, z, r] of [[0, 3.2, -0.4, 1.3], [-0.8, 2.7, -0.2, 0.9], [0.8, 2.8, -0.6, 0.95], [0.1, 3.9, -0.6, 0.85]]) { const b = ball(g, x, y, z, r, leafMat(), 10); b.scale.y = 0.85; } const ring = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.14, 6, 20), woodMat('#c9a26a')); ring.rotation.x = Math.PI / 2; ring.position.set(0, 0.42, -0.4); g.add(ring); },
  pixelTent(g) { tent(g, 2.8, 2.2, 2.3, '#14a3a0', '#f6ecd6'); const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.0), new THREE.MeshBasicMaterial({ map: T((x, w, h) => { x.fillStyle = '#122a3a'; x.fillRect(0, 0, w, h); const c = ['#3fe0d0', '#ff7a6a', '#b48aff', '#7fe08a', '#ffffff']; for (let i = 0; i < 70; i++) { x.fillStyle = c[i % 5]; x.fillRect(Math.floor(hash(i, 1) * 16) * 8, Math.floor(hash(i, 2) * 10) * 8, 8, 8); } }, 128, 80, { nearest: true }), color: new THREE.Color(1.3, 1.3, 1.3) })); scr.position.set(0, 1.5, -1.0); g.add(scr); },
  mazeOfMirrors(g) { const mat = canvasMat('#14a3a0', '#2f5fb8', 8); const hx = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 2.1, 6, 1, true), mat); hx.position.y = 1.05; g.add(hx); hx.castShadow = true; const roof = new THREE.Mesh(new THREE.ConeGeometry(1.55, 1.1, 6), mat); roof.position.y = 2.65; roof.castShadow = true; g.add(roof); for (let i = 0; i < 3; i++) { const a = -0.5 + i * 0.5; const p = box(g, Math.sin(a) * 1.37, 1.0, Math.cos(a) * 1.37, 0.55, 1.5, 0.04, G('#d6f2fb', 1.0)); p.rotation.y = a; } },
  giantChess(g) { const t = T((x, w, h) => { for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { x.fillStyle = (i + j) % 2 ? '#2f3a4a' : '#f4ecdc'; x.fillRect(i * w / 6, j * h / 6, w / 6, h / 6); } }, 96, 96, { nearest: true }); const b = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.06, 2.6), new THREE.MeshLambertMaterial({ map: t })); b.position.set(0, 0.03, -0.4); b.receiveShadow = true; g.add(b);
    for (const [x, z, c, h] of [[-0.9, -1.3, '#f4ecdc', 0.7], [0.0, -1.3, '#f4ecdc', 0.9], [0.9, -0.9, '#2f3a4a', 0.8], [-0.4, 0.0, '#2f3a4a', 0.6], [0.5, 0.4, '#f4ecdc', 0.55]]) { cyl(g, x, h / 2 + 0.06, z, 0.16, 0.24, h, M(c), 10); ball(g, x, h + 0.12, z, 0.14, M(c), 10); } },
  robotRace(g) { slab(g, 0, 0, -0.2, 2.8, 0.15, 1.4, M('#5a6a7a')); for (let i = 0; i < 6; i++) slab(g, -1.2 + i * 0.48, 0.15, -0.2, 0.24, 0.01, 0.05, M('#f4ecdc'), { shadow: false }); slab(g, 1.05, 0.15, -0.2, 0.5, 0.3, 1.2, M('#14a3a0')); for (let i = 0; i < 8; i++) slab(g, -1.4 + i * 0.4, 0.15, -0.95, 0.2, 0.2, 0.1, M(i % 2 ? '#f4ecdc' : '#2a2f3c')); },
  pizzaWheel(g) { stall(g, 2.4, 1.8, '#f0705a', '#f6ecd6', { wheels: true }); const oven = ball(g, -0.65, 1.15, -0.2, 0.4, M('#c4704a'), 12); oven.scale.y = 0.75; const sw = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.07, 8, 24), M('#f0705a')); sw.position.set(0.8, 3.0, 0.2); g.add(sw); for (let i = 0; i < 6; i++) { const sp = box(g, 0.8, 3.0, 0.2, 0.04, 0.9, 0.04, '#f6ecd6'); sp.rotation.z = i * Math.PI / 6; } g.userData.spin = sw; },
  noodleCart(g) { stall(g, 2.2, 1.7, '#f0705a', '#f6ecd6', { wheels: true, wood: '#c9a26a' }); for (let i = 0; i < 3; i++) cyl(g, -0.6 + i * 0.45, 1.02, 0.25, 0.14, 0.1, 0.12, M('#f4ecdc'), 10); const pot = cyl(g, 0.7, 1.15, -0.15, 0.28, 0.28, 0.4, M('#6a6f7c'), 14); g.userData.steamAt = [0.7, 1.5, -0.15]; },
  iceLollyLab(g) { stall(g, 2.2, 1.7, '#f0705a', '#7b52c9', { wood: '#e9e3d6' }); slab(g, 0, 0.9, 0.0, 1.8, 0.25, 0.7, M('#cfeefc', { op: 0.75 })); for (let i = 0; i < 6; i++) { const c = ['#f0705a', '#7b52c9', '#14a3a0', '#4fae3e', '#f2a0c0', '#ff9a5a'][i]; box(g, -0.7 + i * 0.28, 1.35, 0.0, 0.12, 0.3, 0.05, c); box(g, -0.7 + i * 0.28, 1.15, 0.0, 0.03, 0.14, 0.03, '#e8d2a8'); } },
  fruitKebabBar(g) { stall(g, 2.3, 1.7, '#f0705a', '#4fae3e'); for (let i = 0; i < 4; i++) { const b = cyl(g, -0.75 + i * 0.5, 1.0, 0.1, 0.2, 0.14, 0.14, woodMat('#c9a26a'), 12); for (let j = 0; j < 4; j++) ball(g, -0.75 + i * 0.5 + (hash(i, j) - 0.5) * 0.18, 1.12, 0.1 + (hash(j, i) - 0.5) * 0.18, 0.07, M(['#d8483a', '#4fae3e', '#f2a040', '#7b52c9'][i]), 8); } },
  goalWall(g) { slab(g, 0, 0, -0.9, 3.0, 2.2, 0.25, woodMat('#d9c09a')); slab(g, 0, 0.3, -0.76, 1.9, 1.3, 0.03, M('#4fae3e'), { shadow: false }); for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) box(g, -0.7 + i * 0.35, 0.55 + j * 0.4, -0.74, 0.03, 0.3, 0.01, '#e9f6e0', { shadow: false }); slab(g, 0, 0, -0.4, 3.0, 0.02, 1.2, M('#5abf4a'), { shadow: false }); },
  climbingWall(g) { const w = slab(g, 0, 0, -0.8, 2.6, 4.2, 0.3, woodMat('#e2c89a')); const holds = ['#4fae3e', '#f0705a', '#7b52c9', '#14a3a0', '#2f5fb8']; for (let i = 0; i < 26; i++) { const h = ball(g, -1.1 + hash(i, 1) * 2.2, 0.4 + hash(i, 2) * 3.6, -0.62, 0.08 + hash(i, 3) * 0.05, M(holds[i % 5]), 6); h.scale.z = 0.6; } slab(g, 0, 0, -0.1, 2.6, 0.2, 1.4, M('#2f5fb8')); for (const s of [-1, 1]) cyl(g, s * 1.25, 2.2, -1.05, 0.08, 0.08, 4.4, woodMat('#a07a4a'), 8); },
  skippingSquare(g) { const t = T((x, w, h) => { x.fillStyle = '#7fc96a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#fbf6ec'; x.lineWidth = 6; x.strokeRect(6, 6, w - 12, h - 12); for (let i = 0; i < 4; i++) { x.fillStyle = ['#f0705a', '#7b52c9', '#14a3a0', '#2f5fb8'][i]; x.fillRect(16 + i * 26, h - 34, 20, 20); } }, 128, 128); const sq = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.04, 2.6), new THREE.MeshLambertMaterial({ map: t })); sq.position.set(0, 0.02, -0.3); sq.receiveShadow = true; g.add(sq); },
  hoopLane(g) { for (let i = 0; i < 3; i++) { cyl(g, -1.0 + i * 1.0, 0.7, -0.9, 0.04, 0.04, 1.4, woodMat('#a07a4a'), 6); const h = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.04, 6, 20), M(['#4fae3e', '#7b52c9', '#14a3a0'][i])); h.position.set(-1.0 + i * 1.0, 1.55, -0.9); g.add(h); } slab(g, 0, 0, -0.2, 2.8, 0.02, 0.9, M('#c9b48a'), { shadow: false }); },
  potteryWheel(g) { slab(g, 0, 0, -0.9, 2.6, 2.3, 0.12, woodMat('#d9b98a')); for (let j = 0; j < 2; j++) { slab(g, 0, 0.9 + j * 0.6, -0.78, 2.3, 0.05, 0.28, woodMat('#b08a5a')); for (let i = 0; i < 6; i++) cyl(g, -0.95 + i * 0.38, 1.05 + j * 0.6, -0.76, 0.08, 0.1, 0.2 + hash(i, j) * 0.1, M(['#c47a52', '#2f5fb8', '#e8dcc8', '#7b52c9'][(i + j) % 4]), 10); } const roof = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.08, 1.7), canvasMat('#2f5fb8', '#f6ecd6', 8)); roof.position.set(0, 2.4, -0.2); roof.rotation.x = 0.15; roof.castShadow = true; g.add(roof); for (const s of [-1, 1]) cyl(g, s * 1.3, 1.15, 0.5, 0.04, 0.04, 2.3, woodMat('#b08a5a'), 6); },
  badgeBench(g) { slab(g, 0, 0, -0.1, 2.4, 0.85, 0.9, woodMat('#c9a26a')); for (let i = 0; i < 12; i++) { const b = cyl(g, -1.0 + (i % 6) * 0.4, 0.88, -0.3 + Math.floor(i / 6) * 0.35, 0.1, 0.1, 0.02, M(['#f0705a', '#7b52c9', '#14a3a0', '#4fae3e', '#2f5fb8', '#f6ecd6'][i % 6]), 12); } const um = new THREE.Mesh(new THREE.ConeGeometry(1.6, 0.6, 10, 1, true), canvasMat('#2f5fb8', '#f6ecd6', 10)); um.position.set(0, 2.6, -0.1); g.add(um); cyl(g, 0, 1.3, -0.1, 0.04, 0.04, 2.6, woodMat('#b08a5a'), 6); },
  kiteWorkshop(g) { for (const s of [-1, 1]) cyl(g, s * 1.25, 1.3, -0.8, 0.05, 0.05, 2.6, woodMat('#a07a4a'), 6); box(g, 0, 2.55, -0.8, 2.6, 0.06, 0.06, woodMat('#a07a4a')); const kc = ['#7b52c9', '#f0705a', '#14a3a0', '#4fae3e']; for (let i = 0; i < 4; i++) { const k = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.66, 4, 1), M(kc[i])); k.scale.z = 0.08; k.position.set(-0.9 + i * 0.6, 2.0, -0.8); g.add(k); g.userData['k' + i] = k; } slab(g, 0, 0, -0.1, 1.6, 0.8, 0.7, woodMat('#d9b98a')); },
  paintWall(g) { slab(g, 0, 0, -0.8, 2.9, 2.0, 0.2, M('#f6f1e4')); const t = T((x, w, h) => { x.fillStyle = '#f6f1e4'; x.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { x.fillStyle = ['#f0705a', '#7b52c9', '#14a3a0', '#4fae3e', '#2f5fb8', '#ff9a5a'][i % 6]; x.beginPath(); x.arc(hash(i, 1) * w, hash(i, 2) * h, 6 + hash(i, 3) * 18, 0, 7); x.fill(); } }, 256, 176); const face = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.9), new THREE.MeshLambertMaterial({ map: t })); face.position.set(0, 1.0, -0.69); g.add(face); for (let i = 0; i < 4; i++) cyl(g, -1.0 + i * 0.4, 0.12, -0.3, 0.1, 0.1, 0.24, M(['#f0705a', '#7b52c9', '#14a3a0', '#2f5fb8'][i]), 10); },
};
// where each performer stands in the attraction's own space, so that they face the path
const PERF_AT = { drumCircle: [0, 0.16, -0.2], littleStage: [0, 0.7, -0.4], ukuleleTree: [0.55, 0, 0.2], pixelTent: [0, 0, 0.1], mazeOfMirrors: [0.2, 0, 1.6], giantChess: [0.8, 0, 0.4], robotRace: [-0.6, 0, 0.8],
  pizzaWheel: [0.2, 0, -0.75], noodleCart: [0, 0, -0.75], iceLollyLab: [0, 0, -0.75], fruitKebabBar: [0, 0, -0.75], goalWall: [-0.3, 0, -0.45], climbingWall: [0, 0, -0.45], skippingSquare: [0, 0, -0.3], hoopLane: [0.4, 0, -0.2], potteryWheel: [0, 0, -0.35], badgeBench: [0, 0, -0.85], kiteWorkshop: [-0.4, 0, -0.1], paintWall: [-0.4, 0, -0.1] };

export function buildAct(parent, a, o = {}) { const [x, z] = [cellX(a.cell[0]), cellZ(a.cell[1])], g = group(parent, x, 0, z); g.rotation.y = FACING[a.face] || 0; g.name = a.id;
  if (BUILD[a.id]) BUILD[a.id](g);
  // the sign with the attraction's name and its kind's picture, on two posts at the front left, and the kind's flag at the front right
  const sg = group(g, -0.95, 0, 1.25); for (const s of [-1, 1]) cyl(sg, s * 0.7, 0.75, 0, 0.035, 0.035, 1.5, woodMat('#8a6a4a'), 6); const sign = nameSign(sg, bareName(a.name), a.kind, 1.7); sign.position.y = 1.42;
  const flag = kindFlag(g, a.kind, 3.0); flag.position.set(1.25, 0, 1.15);
  let perf = null; if (o.people !== false) { perf = performer(g, a.act); perf.g.position.set(...(PERF_AT[a.id] || [0, 0, 0])); }
  const hit = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.0, 2.8), new THREE.MeshBasicMaterial({ visible: false })); hit.position.set(0, 1.5, -0.2); g.add(hit);
  const me = { id: a.id, a, g, people: perf ? perf.people : [], hit, sign, flag, front: [cellX(a.front[0]), cellZ(a.front[1])], perf, name: a.name };
  hit.userData.who = me;
  me.perform = () => { if (perf) perf.perform(); if (g.userData.spin) g.userData.spinT = 1.2; };
  me.tick = (t, dt) => { if (perf) perf.tick(t, dt); if (g.userData.spin) { g.userData.spin.rotation.z += dt * (g.userData.spinT > 0 ? 6 : 0.6); if (g.userData.spinT > 0) g.userData.spinT -= dt; } };
  me.poke = me.perform;
  return me; }

// ---- the Main Stage: a great curved roof over a wide timber stage, with lights and a curtain -----------------------------------------------------
export function mainStage(parent) { const g = group(parent, cellX(9.5), 0, cellZ(1) - 0.6); g.name = 'mainStage';
  slab(g, 0, 0, 0, 16.5, 1.3, 7.0, woodMat('#d9b98a')); for (let i = 0; i < 4; i++) slab(g, -1.5 + i * 1.0, 0, 3.7 + i * 0.0, 0.9, 0.3 + 0.0, 0.5, woodMat('#c9a26a'));
  slab(g, 0, 0, 3.55, 16.5, 0.18, 0.12, M('#7b52c9')); for (const s of [-1, 1]) slab(g, s * 2.4, 0, 3.85, 1.4, 0.65, 0.7, woodMat('#c9a26a'));
  // the curved roof: a shell of striped violet and cream canvas on timber ribs
  const roofMat = canvasMat('#7b52c9', '#f6ecd6', 14), arc = (r, len, mat) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 40, 1, true, Math.PI * 0.27, Math.PI * 0.69), mat); m.rotation.z = Math.PI / 2; m.position.set(0, 1.0, -0.4); m.scale.z = 0.62; m.castShadow = true; m.receiveShadow = true; g.add(m); return m; };
  const shell = arc(7.4, 17.4, roofMat); shell.material.side = THREE.DoubleSide;
  for (const x of [-8.6, 0, 8.6]) { const rib = arc(7.55, 0.34, woodMat('#a07a4a')); rib.position.x = x; }
  slab(g, 0, 1.3, -3.25, 16.5, 7.2, 0.2, canvasMat('#3a2a5a', '#4a3a6a', 12));
  const curtain = { l: slab(g, -4.2, 1.3, -1.0, 8.4, 5.6, 0.2, M('#8a2a4a')), r: slab(g, 4.2, 1.3, -1.0, 8.4, 5.6, 0.2, M('#8a2a4a')) };
  // lights on a truss: violet, teal, coral and white, never the button yellow
  box(g, 0, 7.2, 1.6, 15.5, 0.24, 0.24, M('#3a3f4c')); const lights = []; for (let i = 0; i < 9; i++) { const c = ['#c08af0', '#3fe0d0', '#ff9a7a', '#ffffff'][i % 4], L = group(g, -7 + i * 1.75, 6.95, 1.6); box(L, 0, 0, 0, 0.3, 0.36, 0.3, '#2a2f3c'); const lens = box(L, 0, -0.2, 0.05, 0.22, 0.05, 0.22, G(c, 1.0), { shadow: false }); lights.push({ L, lens, c }); }
  const hit = new THREE.Mesh(new THREE.BoxGeometry(16.5, 8, 7.5), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 4; g.add(hit);
  const me = { g, curtain, lights, hit, front: [cellX(9.5), cellZ(3)], name: 'the Main Stage' }; hit.userData.who = me;
  me.open = (k) => { curtain.l.position.x = -4.2 - k * 3.6; curtain.r.position.x = 4.2 + k * 3.6; curtain.l.scale.x = curtain.r.scale.x = 1 - k * 0.6; };
  me.lit = (k) => { for (const l of lights) l.lens.material = G(l.c, 0.9 + k * 2.2); };
  me.poke = () => { me.flash = 0.6; };
  me.tick = (t, dt) => { if (me.flash > 0) { me.flash -= dt; for (const l of lights) l.L.rotation.x = Math.sin(t * 20) * 0.2; } };
  me.open(0); return me; }
