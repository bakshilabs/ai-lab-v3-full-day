// Every part of the game at full size, each with its one trick, and the function that puts any invention together from a list of parts,
// in the child's colour and with the child's maker's mark (DIRECTION.md sections 3, 11 and 14).
//
//   part(id, parent)            one part by itself; gives back a Group with userData { id, trick() }
//   invention(parent, inv, o)   a whole invention: inv is { wayUp, seat, extras }. o.scale (0.3 is toy size), o.mode ('stand', the default, stands
//                               by itself on its own frame; 'tower' hangs a hoist from o.ropeTop, the height of a beam above the root, and lays a
//                               crawler or a carpet on o.stairs, a function from 0 to 1 to [x, y] up a flight), o.lift (0 to 1, how far up the seat is)
//     gives back { root, carrier (what rises), seatAt (where Pickle sits, in the carrier), parts { id: Group }, tick(t, dt), trick(id), lift(k) }
//   STAMPS, stampTexture(name)   the six maker's marks; setMark(name) changes every mark already drawn
//   toyStairs(parent, o)        a tiny copy of the tower stairs for the models (Idea Storm and Crazy Brief)
import { THREE } from '../../level-kit/stage.js';
import { M, G, COL, T, TM, box, cyl, ball, group, childMat, CHILD } from './mats.js';
import { PARTS } from './judge.js';
export { PARTS };

// ---- the maker's marks ----------------------------------------------------------------------------------------------------------------
export const STAMPS = ['spanner', 'bolt', 'paw', 'cog', 'bulb', 'kite'];
export function drawStamp(x, name, cx, cy, r, ink) { x.save(); x.translate(cx, cy); x.fillStyle = ink; x.strokeStyle = ink; x.lineCap = 'round'; x.lineJoin = 'round'; const s = r / 50;
  x.scale(s, s);
  if (name === 'spanner') { x.rotate(-0.7); x.lineWidth = 14; x.beginPath(); x.moveTo(0, -28); x.lineTo(0, 30); x.stroke(); x.beginPath(); x.arc(0, -34, 16, 0, 7); x.fill(); x.globalCompositeOperation = 'destination-out'; x.fillRect(-6, -54, 12, 22); x.globalCompositeOperation = 'source-over'; x.beginPath(); x.arc(0, 34, 12, 0, 7); x.fill(); }
  if (name === 'bolt') { x.beginPath(); x.moveTo(8, -44); x.lineTo(-22, 6); x.lineTo(-2, 6); x.lineTo(-10, 44); x.lineTo(22, -8); x.lineTo(2, -8); x.closePath(); x.fill(); }
  if (name === 'paw') { x.beginPath(); x.ellipse(0, 14, 20, 16, 0, 0, 7); x.fill(); for (const [px, py] of [[-24, -10], [-9, -26], [9, -26], [24, -10]]) { x.beginPath(); x.ellipse(px, py, 8, 10, 0, 0, 7); x.fill(); } }
  if (name === 'cog') { x.beginPath(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, rr = i % 2 ? 30 : 40; x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.closePath(); x.fill(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(0, 0, 12, 0, 7); x.fill(); x.globalCompositeOperation = 'source-over'; }
  if (name === 'bulb') { x.beginPath(); x.arc(0, -10, 26, Math.PI * 0.8, Math.PI * 2.2); x.lineTo(10, 20); x.lineTo(-10, 20); x.closePath(); x.fill(); x.fillRect(-12, 24, 24, 6); x.fillRect(-10, 33, 20, 6); }
  if (name === 'kite') { x.beginPath(); x.moveTo(0, -42); x.lineTo(26, -6); x.lineTo(0, 26); x.lineTo(-26, -6); x.closePath(); x.fill(); x.lineWidth = 4; x.beginPath(); x.moveTo(0, 26); x.quadraticCurveTo(14, 36, 0, 44); x.stroke(); }
  x.restore(); }
const markTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return { c, t, name: '' }; })();
export function setMark(name = 'cog', hex = CHILD.hex) { const x = markTex.c.getContext('2d'); x.clearRect(0, 0, 128, 128); x.fillStyle = '#fbf3e4'; x.beginPath(); x.arc(64, 64, 60, 0, 7); x.fill(); x.lineWidth = 8; x.strokeStyle = hex; x.beginPath(); x.arc(64, 64, 54, 0, 7); x.stroke();
  drawStamp(x, name, 64, 64, 38, hex); markTex.name = name; markTex.t.needsUpdate = true; }
setMark('cog');
export const stampTexture = () => markTex.t;
const MARK_MAT = new THREE.MeshLambertMaterial({ map: markTex.t, transparent: true, alphaTest: 0.1 });
// a small round badge with the maker's mark, facing +z
export function badge(g, x, y, z, r = 0.09, ry = 0) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), MARK_MAT); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); return m; }

// ---- the textures that move ------------------------------------------------------------------------------------------------------------
const trackTex = () => { const c = document.createElement('canvas'); c.width = 64; c.height = 16; const x = c.getContext('2d'); x.fillStyle = '#23252b'; x.fillRect(0, 0, 64, 16); for (let i = 0; i < 64; i += 8) { x.fillStyle = '#4a4e58'; x.fillRect(i, 0, 4, 16); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; };
const carpetTex = () => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#9a2f45'; x.fillRect(0, 0, 64, 128); x.fillStyle = '#e6b27a'; x.fillRect(0, 0, 6, 128); x.fillRect(58, 0, 6, 128);
  for (let y = 8; y < 128; y += 32) { x.fillStyle = '#1f8f8a'; x.beginPath(); x.moveTo(32, y); x.lineTo(44, y + 12); x.lineTo(32, y + 24); x.lineTo(20, y + 12); x.closePath(); x.fill(); x.fillStyle = '#f2e6cc'; x.fillRect(30, y + 10, 4, 4); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; };

const STEEL = () => M('#a9b2bd', { shine: 90, specK: 0.55 }), CU = () => M(COL.copper, { shine: 80, specK: 0.5 }), INKM = () => M('#22252c');
const BALLOON_COLS = ['#ef6a55', '#1f9e96', '#f2e6cc', '#2c3f78', '#86427a', '#e58a5a', '#5fc7b8', '#d24a6a', '#f6b8a0'];

// ---- the seats: each is built with its bottom at y = 0, its long side along x, and gives the height at which Pickle sits --------------------
function seat(id, g) { const s = group(g); s.userData.id = id; let sitY = 0.06, top = 0.45;
  if (id === 'basket') { const geo = new THREE.CylinderGeometry(0.64, 0.56, 0.44, 28, 1, true); const m = new THREE.Mesh(geo, TM(T.wicker(), 8, 2, { side: THREE.DoubleSide })); m.scale.z = 0.58; m.position.y = 0.22; m.castShadow = m.receiveShadow = true; s.add(m);
    const bot = new THREE.Mesh(new THREE.CircleGeometry(0.56, 28), M('#8a5a2a')); bot.rotation.x = -Math.PI / 2; bot.scale.y = 0.58; bot.position.y = 0.02; s.add(bot);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.04, 8, 32), M('#c88a44')); rim.rotation.x = Math.PI / 2; rim.scale.y = 0.58; rim.position.y = 0.44; s.add(rim);
    for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 6, 12, Math.PI), M('#c88a44')); h.position.set(sx * 0.6, 0.44, 0); h.rotation.y = Math.PI / 2; s.add(h); } top = 0.44; }
  if (id === 'hammock') { const cl = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 1.2, 18, 1, true, Math.PI / 2, Math.PI), TM(T.stripes('#f2e6cc', '#1f8f8a', 10), 1, 1, { side: THREE.DoubleSide })); cl.rotation.z = Math.PI / 2; cl.position.y = 0.36; cl.castShadow = true; s.add(cl);
    for (const sx of [-1, 1]) { cyl(s, sx * 0.62, 0.36, 0, 0.035, 0.035, 0.8, M(COL.copper, { shine: 70 }), { rx: Math.PI / 2 }).position.set(sx * 0.62, 0.36, 0); } sitY = 0.04; top = 0.4; }
  if (id === 'bucket') { cyl(s, 0, 0, 0, 0.3, 0.24, 0.42, STEEL(), { seg: 22 }); const h = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.015, 6, 20, Math.PI), M('#6e7686')); h.position.y = 0.42; s.add(h);
    for (const y of [0.1, 0.32]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.255 + y * 0.12, 0.012, 6, 22), M('#7e8896')); r.rotation.x = Math.PI / 2; r.position.y = y; s.add(r); } sitY = 0.42; top = 0.42; }
  if (id === 'pod') { // a padded box with a door at the +x end and a shiny cardboard roof
    const pad = new THREE.MeshLambertMaterial({ map: quiltTex() }); box(s, 0, 0, 0, 1.25, 0.62, 0.68, pad); box(s, 0, 0, 0, 1.3, 0.08, 0.72, childMat(1)); for (const sx of [-1, 1]) box(s, sx * 0.63, 0, 0, 0.06, 0.66, 0.72, childMat(0.85));
    const door = group(s, 0.66, 0.08, 0); const dm = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 22), childMat(1.05)); dm.rotation.z = Math.PI / 2; dm.position.set(0.01, 0.24, 0); door.add(dm); const win = new THREE.Mesh(new THREE.CircleGeometry(0.12, 18), M('#bfe8f0', { shine: 120, em: 0.15 })); win.rotation.y = Math.PI / 2; win.position.set(0.035, 0.26, 0); door.add(win); s.userData.door = door;
    const roof = group(s, 0, 0.62, 0); const cardboard = M('#cfd6de', { shine: 140, specK: 0.9 }); for (const sz of [-1, 1]) { const r = box(roof, 0, 0, sz * 0.19, 1.36, 0.04, 0.46, cardboard); r.rotation.x = sz * 0.5; r.position.y = 0.12; } box(roof, 0, 0.22, 0, 1.38, 0.05, 0.06, M('#aab4bf', { shine: 100 }));
    sitY = 0.1; top = 0.62; badge(s, -0.3, 0.36, 0.345); }
  if (id === 'tub') { const geo = new THREE.CylinderGeometry(0.68, 0.6, 0.58, 30, 1, true); const m = new THREE.Mesh(geo, new THREE.MeshPhongMaterial({ map: T.ribs('#9aa4b0'), shininess: 70, specular: new THREE.Color('#ffffff').multiplyScalar(0.4), side: THREE.DoubleSide })); m.scale.z = 0.56; m.position.y = 0.29; m.castShadow = m.receiveShadow = true; s.add(m);
    const bot = new THREE.Mesh(new THREE.CircleGeometry(0.6, 28), M('#7e8896')); bot.rotation.x = -Math.PI / 2; bot.scale.y = 0.56; bot.position.y = 0.02; s.add(bot);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.035, 8, 36), STEEL()); rim.rotation.x = Math.PI / 2; rim.scale.y = 0.56; rim.position.y = 0.58; s.add(rim); for (const sx of [-1, 1]) { const h = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.022, 6, 12, Math.PI), STEEL()); h.position.set(sx * 0.7, 0.5, 0); h.rotation.y = Math.PI / 2; s.add(h); } sitY = 0.08; top = 0.58; }
  s.userData.sitY = sitY; s.userData.top = top; return s; }
let QUILT = null; function quiltTex() { if (QUILT) return QUILT; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#efe2c8'; x.fillRect(0, 0, 64, 64); const gr = x.createRadialGradient(16, 16, 2, 16, 16, 20);
  gr.addColorStop(0, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(120,90,60,0.22)'); for (const [px, py] of [[16, 16], [48, 16], [16, 48], [48, 48]]) { x.save(); x.translate(px - 16, py - 16); x.fillStyle = gr; x.fillRect(0, 0, 32, 32); x.restore(); x.fillStyle = '#b08a60'; x.beginPath(); x.arc(px - 16, py - 16, 2.2, 0, 7); x.fill(); }
  QUILT = new THREE.CanvasTexture(c); QUILT.wrapS = QUILT.wrapT = THREE.RepeatWrapping; QUILT.repeat.set(3, 2); QUILT.colorSpace = THREE.SRGBColorSpace; return QUILT; }

// ---- the extras, each placed on the seat's brackets ------------------------------------------------------------------------------------------
function extra(id, g, top = 0.45) { const e = group(g); e.userData.id = id;
  if (id === 'cushion') { const c = ball(e, 0, 0.12, 0, 0.3, M('#7a3f6e', { shine: 20 }), { scale: [1.75, 0.38, 1.0] }); c.position.y = 0.11; for (const sx of [-1, 1]) ball(e, sx * 0.5, 0.11, 0, 0.05, M('#5e2f55')); }
  if (id === 'strap') { const st = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.035, 6, 24, Math.PI), childMat(0.9)); st.rotation.y = Math.PI / 2; st.scale.set(1, 0.55, 1); st.position.set(0.05, top, 0); st.castShadow = true; e.add(st); box(e, 0.05, top + 0.16, 0, 0.14, 0.1, 0.06, STEEL()); }
  if (id === 'bell') { cyl(e, 0, 0, 0, 0.025, 0.025, 0.5, M('#5a616e')); const b = group(e, 0, 0.5, 0); cyl(b, 0, -0.16, 0, 0.05, 0.15, 0.18, M('#d99a5a', { shine: 110, specK: 0.8 })); ball(b, 0, -0.18, 0, 0.035, M('#8e4a26')); e.userData.swing = b; }
  if (id === 'horn') { const h = group(e, 0, 0.42, 0); const trumpet = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.03, 0.5, 20, 1, true), M('#d99a5a', { shine: 110, specK: 0.8, side: THREE.DoubleSide })); trumpet.rotation.z = -Math.PI / 2; trumpet.position.x = 0.25; h.add(trumpet);
    const bulb = ball(h, -0.08, 0, 0, 0.12, M('#c8343a', { shine: 60 }), { scale: [1.2, 1, 1] }); cyl(e, 0, 0, 0, 0.025, 0.025, 0.42, M('#5a616e')); e.userData.bulb = bulb; }
  if (id === 'glitter') { const tube = group(e, 0, 0.2, 0); cyl(tube, 0, 0, 0, 0.09, 0.07, 0.36, M('#86427a', { shine: 80 })); ball(tube, 0, 0.38, 0, 0.1, M('#ef6a55', { shine: 100 }));
    const sp = []; const cols = ['#ffffff', '#ff9ac8', '#8ff0e0', '#ffd6a0', '#c8a0ff']; for (let i = 0; i < 22; i++) { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.035 + Math.random() * 0.03), G(cols[i % 5], 1.8)); m.userData = { p: Math.random(), x: (Math.random() - 0.5) * 0.5, z: (Math.random() - 0.5) * 0.3 }; e.add(m); sp.push(m); } e.userData.sparks = sp; }
  if (id === 'umbrella') { const u = group(e, 0, 0, 0); cyl(u, 0, 0, 0, 0.025, 0.025, 1.25, M('#3a3f4a')); const can = new THREE.Mesh(new THREE.ConeGeometry(0.78, 0.36, 10, 1, true), TM(T.stripes('#ef6a55', '#f2e6cc', 10), 1, 1, { side: THREE.DoubleSide })); can.position.y = 1.32; can.castShadow = true; u.add(can); ball(u, 0, 1.52, 0, 0.04, M('#3a3f4a')); e.userData.canopy = can; }
  if (id === 'step') { const s = group(e, 0, 0, 0); box(s, 0, 0, 0, 0.5, 0.2, 0.5, TM(T.planks(), 0.5, 0.5)); box(s, 0.12, 0.2, 0, 0.26, 0.18, 0.5, TM(T.planks(), 0.3, 0.5)); badge(s, -0.12, 0.12, 0.255, 0.06); }
  return e; }

// ---- the ways up ------------------------------------------------------------------------------------------------------------------------
function rocket(g, x, z) { const r = group(g, x, 0, z); cyl(r, 0, 0.2, 0, 0.17, 0.17, 1.05, M('#f4f0e8', { shine: 80 })); for (const y of [0.45, 0.95]) cyl(r, 0, y, 0, 0.175, 0.175, 0.1, M('#ef6a55', { shine: 60 }));
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.42, 20), M('#ef6a55', { shine: 70 })); nose.position.y = 1.46; nose.castShadow = true; r.add(nose);
  for (let i = 0; i < 3; i++) { const f = box(r, Math.sin(i * 2.09) * 0.2, 0.12, Math.cos(i * 2.09) * 0.2, 0.04, 0.4, 0.22, CU()); f.rotation.y = i * 2.09; }
  cyl(r, 0, 0.02, 0, 0.1, 0.14, 0.18, M('#3a3f4a', { shine: 40 })); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.05, 8, 18), G('#f6efe6', 1.0, { op: 0, add: true })); ring.rotation.x = Math.PI / 2; ring.position.y = -0.05; r.add(ring); r.userData.puff = ring;
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.5, 14), G('#ffb070', 2.4, { op: 0.9, add: true })); flame.rotation.x = Math.PI; flame.position.y = -0.24; flame.visible = false; r.add(flame); r.userData.flame = flame; return r; }
function balloon(g, x, y, z, hex, from) { const b = group(g, x, y, z); const m = ball(b, 0, 0, 0, 0.3, M(hex, { shine: 120, specK: 0.7 }), { scale: [1, 1.18, 1], seg: 24, seg2: 18 }); m.castShadow = true; const k = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.08, 8), M(hex)); k.position.y = -0.37; k.rotation.x = Math.PI; b.add(k);
  if (from) { const pts = [new THREE.Vector3(0, -0.4, 0), new THREE.Vector3(from[0] - x, from[1] - y, from[2] - z)]; const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: '#f2efe8' })); b.add(l); } return b; }
function helix(r, turns, h, tube) { const pts = []; for (let i = 0; i <= turns * 32; i++) { const a = i / 32 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * r, i / (turns * 32) * h, Math.sin(a) * r)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), turns * 40, tube, 8, false); }
function rope(g, a, b, hex = '#d9c49a', w = 0.025) { const d = new THREE.Vector3(...b).sub(new THREE.Vector3(...a)), len = d.length(); const m = new THREE.Mesh(new THREE.CylinderGeometry(w, w, len, 6), M(hex)); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.castShadow = true; g.add(m); return m; }
export { rope };

// The frame in the child's colour: a cradle with two side rails and a cross bar, on which the seat sits, with the maker's mark
function cradle(g, w = 1.36, y = 0) { const c = group(g, 0, y, 0); for (const sz of [-1, 1]) box(c, 0, 0, sz * 0.4, w, 0.08, 0.07, childMat(1)); for (const sx of [-1, 1]) box(c, sx * (w / 2 - 0.05), 0, 0, 0.08, 0.08, 0.86, childMat(0.9)); badge(c, -w / 2 + 0.22, 0.04, 0.44, 0.07); return c; }

// one part by itself, for the pegboards, the rail and the sheet of parts
export function part(id, parent, o = {}) { const g = group(parent); g.userData.id = id; const k = PARTS[id].kind;
  if (k === 'seat') { const s = seat(id, g); badge(s, 0.2, 0.2, id === 'bucket' ? 0.3 : id === 'pod' ? 0.345 : 0.38, 0.06); g.userData.trick = trickOf(s); }
  else if (k === 'extra') { const e = extra(id, g); g.userData.trick = trickOf(e); }
  else { const inv = invention(g, { wayUp: id, seat: null, extras: [] }, { bare: true }); g.userData.trick = () => inv.trick(id); g.userData.inv = inv; g.userData.tick = inv.tick; }
  return g; }
// each part's one trick (DIRECTION.md section 11): a balloon bobs, a rocket puffs one ring, the spring wobbles, the tracks turn a notch, the bell tinkles,
// the horn gives a small honk, the umbrella opens and shuts; the seats give a small wobble of their own
const TRICKS = new Set(); function trickOf(obj) { return () => { obj.userData.t = 0.9; TRICKS.add(obj); }; }

// ---- the whole invention ------------------------------------------------------------------------------------------------------------------
export function invention(parent, inv = {}, o = {}) {
  const root = group(parent); if (o.scale) root.scale.setScalar(o.scale);
  const way = inv.wayUp, sid = inv.seat, extras = (inv.extras || []).filter((e) => PARTS[e]);
  const base = group(root), carrier = group(root), parts = {}; const anim = [];
  let seatY = 0.6, lift = { from: [0, 0.6, 0], to: [0, 3, 0] };
  // ---- the way up --------------------------------------------------------------------------------------------------------------------
  if (way === 'balloons') { const w = group(carrier); parts.balloons = w; seatY = 0.06; const ringY = 1.55; const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 6, 16), CU()); ring.rotation.x = Math.PI / 2; ring.position.y = ringY; w.add(ring);
    for (const [x, z] of [[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]]) rope(w, [x, 0.46, z], [0, ringY, 0], '#efe8da', 0.012);
    const spots = [[0, 2.45, 0], [-0.42, 2.25, 0.18], [0.42, 2.28, -0.12], [0.18, 2.75, 0.3], [-0.22, 2.8, -0.28], [0.5, 2.7, 0.32], [-0.5, 2.62, 0.38], [0.02, 3.05, -0.05], [0.34, 2.2, 0.42]];
    w.userData.balloons = spots.map((p, i) => balloon(w, p[0], p[1], p[2], BALLOON_COLS[i], [0, ringY, 0])); lift = { from: [0, 0, 0], to: [0, 3.4, 0] }; }
  if (way === 'rockets') { const w = group(carrier); parts.rockets = w; seatY = 0.42; box(w, 0, 0.3, 0, 1.4, 0.1, 0.5, childMat(0.9)); w.userData.rockets = [rocket(w, 0, -0.56), rocket(w, 0, 0.56)];
    for (const sz of [-1, 1]) for (const y of [0.5, 1.0]) { const band = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.03, 6, 18), childMat(1)); band.rotation.x = Math.PI / 2; band.position.set(0, y, sz * 0.56); w.add(band); }
    for (const sz of [-1, 1]) box(w, 0, 0.34, sz * 0.32, 0.12, 0.08, 0.3, childMat(1)); badge(w, 0.55, 0.36, 0.26, 0.06); lift = { from: [0, 0, 0], to: [0, 6, 0] }; }
  if (way === 'spring') { const w = group(base); parts.spring = w; box(w, 0, 0, 0, 1.2, 0.1, 0.8, M('#5a616e', { shine: 50 })); const coil = new THREE.Mesh(helix(0.36, 7, 1.05, 0.06), M('#b8c0ca', { shine: 120, specK: 0.8 })); coil.position.y = 0.1; coil.castShadow = true; w.add(coil); w.userData.coil = coil;
    seatY = 1.25; const plat = box(carrier, 0, 1.15, 0, 1.3, 0.1, 0.8, childMat(1)); badge(carrier, 0.45, 1.2, 0.405, 0.06); lift = { from: [0, 0, 0], to: [0, 4, 0] }; parts.spring.userData.plat = plat; }
  if (way === 'crawler') { const w = group(carrier); parts.crawler = w; const tt = trackTex(); tt.repeat.set(6, 1);
    for (const sz of [-1, 1]) { const tr = group(w, 0, 0, sz * 0.42); box(tr, 0, 0.0, 0, 1.4, 0.36, 0.22, new THREE.MeshLambertMaterial({ map: tt })); for (const sx of [-0.6, -0.2, 0.2, 0.6]) { const wh = cyl(tr, sx, 0.18, 0.12, 0.13, 0.13, 0.03, M('#5a616e', { shine: 50 }), { rx: Math.PI / 2 }); wh.position.set(sx, 0.18, sz * 0.12); } }
    box(w, 0, 0.36, 0, 1.3, 0.14, 0.7, childMat(1)); box(w, -0.62, 0.5, 0, 0.18, 0.34, 0.5, M('#3a3f4a', { shine: 40 })); cyl(w, -0.66, 0.84, 0.1, 0.05, 0.05, 0.25, M('#2a2a33')); badge(w, 0.3, 0.44, 0.355, 0.06); w.userData.tracks = tt; seatY = 0.5; lift = { from: [0, 0, 0], to: [0, 4, 0], stairs: true }; }
  if (way === 'carpet') { const w = group(base); parts.carpet = w; const ct = carpetTex(); ct.repeat.set(1, 4); const steps = o.mode === 'tower' ? 0 : 4;
    // standing by itself it lies over four wooden steps, with a roller at each end
    for (let i = 0; i < steps; i++) box(w, 0, 0, -i * 0.32, 1.1, 0.24 * (i + 1), 0.32, TM(T.planks(), 0.4, 0.4));
    const len = Math.hypot(steps * 0.32, steps * 0.24) + 0.2, belt = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, len), new THREE.MeshLambertMaterial({ map: ct })); belt.position.set(0, steps * 0.12 + 0.06, -steps * 0.16 + 0.12); belt.rotation.x = Math.atan2(steps * 0.24, steps * 0.32); belt.castShadow = belt.receiveShadow = true; w.add(belt);
    for (const [y, z] of [[0.08, 0.28], [steps * 0.24 + 0.06, -steps * 0.32 + 0.1]]) cyl(w, 0, y - 0.02, z, 0.09, 0.09, 1.0, CU(), { rz: Math.PI / 2 }).position.set(0, y, z);
    badge(w, 0.36, 0.12, 0.3, 0.06); w.userData.belt = ct; seatY = 0.14; lift = { from: [0, 0, 0], to: [0, 4, 0], stairs: true }; carrier.position.set(0, 0.06, 0.14); }
  if (way === 'hoist') { const w = group(base); parts.hoist = w; const top = o.mode === 'tower' ? (o.ropeTop || 14) : o.bare ? 1.5 : 3.1; seatY = 0.5; if (o.bare) box(w, -0.3, 0, 0, 0.1, top + 0.1, 0.1, childMat(1)), box(w, -0.05, top, 0, 0.6, 0.1, 0.1, childMat(1));
    if (o.mode !== 'tower' && !o.bare) { // a gantry of two A-frames in the child's colour, so that the hoist stands by itself
      for (const sx of [-1, 1]) { const a = group(w, sx * 0.95, 0, 0); for (const sz of [-1, 1]) { const leg = box(a, 0, 0, sz * 0.38, 0.1, 3.2, 0.1, childMat(1)); leg.rotation.x = sz * 0.12; } }
      box(w, 0, 3.05, 0, 2.1, 0.12, 0.14, childMat(1.05)); badge(w, -0.6, 3.11, 0.075, 0.06); }
    const pul = group(w, 0, top - 0.08, 0); const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 8, 20), M('#8e4a26', { shine: 50 })); pul.add(wheel); cyl(pul, 0, 0, 0, 0.04, 0.04, 0.14, M('#3a3f4a'), { rx: Math.PI / 2 }).position.set(0, 0, 0); w.userData.pulley = wheel;
    // the winch at the foot, with a crank
    const winch = group(w, 0.95, 0, 0.55); box(winch, 0, 0, 0, 0.5, 0.36, 0.4, M('#5a616e', { shine: 40 })); const drum = cyl(winch, 0, 0.5, 0, 0.14, 0.14, 0.36, TM(T.copper(), 1, 1, { phong: 60 }), { rz: Math.PI / 2 }); drum.position.set(0, 0.5, 0);
    const crank = group(winch, 0.22, 0.5, 0); box(crank, 0, 0, 0, 0.04, 0.3, 0.04, M('#3a3f4a')); cyl(crank, 0.08, 0.1, 0, 0.03, 0.03, 0.14, M('#a6744a'), { rz: Math.PI / 2 }).position.set(0.08, 0.13, 0); w.userData.crank = crank; badge(winch, -0.1, 0.2, 0.205, 0.06);
    // the rope: from the pulley down to the sling over the seat, and down the other side to the winch
    w.userData.rope = rope(w, [0.16, top - 0.08, 0], [0.95, 0.68, 0.55], '#d9c49a', 0.022);
    const sling = group(carrier); w.userData.sling = sling; const hookY = 1.45; rope(sling, [0, hookY, 0], [-0.16, top - 0.08, 0], '#d9c49a', 0.022).userData.main = true; ball(sling, 0, hookY, 0, 0.06, M('#3a3f4a', { shine: 60 }));
    for (const [x, z] of [[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]]) rope(sling, [x, 0.5 + 0.38, z], [0, hookY, 0], '#d9c49a', 0.015);
    lift = { from: [0, 0, 0], to: [0, top - 2.6, 0] }; }
  if (o.bare) { root.userData.parts = parts; }
  // ---- the seat and the cradle -------------------------------------------------------------------------------------------------------
  const seatG = group(carrier, 0, seatY, 0); let sitY = seatY + 0.06;
  if (way && way !== 'carpet' && !o.bare) cradle(seatG, 1.38, -0.05);
  if (sid) { const s = seat(sid, seatG); parts[sid] = s; sitY = seatY + s.userData.sitY; }
  // ---- the extras: the first on the left bracket, the second on the right, the third at the back; the cushion goes in the seat, the strap
  //      over it, the umbrella above, the glitter trail underneath and the low step on the ground in front ---------------------------------
  const top = sid ? seatG.children.find((c) => c.userData.id === sid).userData.top : 0.2, brackets = [[-0.82, 0.1, 0.3], [0.82, 0.1, 0.3], [-0.82, 0.1, -0.3]]; let bi = 0;
  for (const id of extras) { let e;
    if (id === 'cushion') { e = extra(id, seatG, top); e.position.y = sid ? (seatG.children.find((c) => c.userData.id === sid).userData.sitY) : 0.02; sitY += 0.14; }
    else if (id === 'strap') e = extra(id, seatG, sid ? top + 0.1 : 0.4);
    else if (id === 'umbrella') { e = extra(id, seatG, top); e.position.set(-0.1, 0.1, -0.36); }
    else if (id === 'glitter') { e = extra(id, seatG, top); e.position.set(-0.62, -0.38, 0); }
    else if (id === 'step') { e = extra(id, base, 0); e.position.set(1.05, 0, 0.1); }
    else { const b = brackets[bi++ % 3]; e = extra(id, seatG, top); e.position.set(b[0], b[1], b[2]); box(seatG, b[0], b[1] - 0.06, b[2], 0.18, 0.06, 0.18, childMat(0.9)); }
    parts[id] = e; }
  // ---- movement --------------------------------------------------------------------------------------------------------------------------
  let liftK = 0; const P = parts;
  const setLift = (k) => { liftK = k; const a = lift.from, b = lift.to; if (o.path) { const [x, y, z] = o.path(k); carrier.position.set(x, y, z); } else if (!lift.stairs || o.mode === 'tower') carrier.position.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + (way === 'carpet' ? 0.06 : 0), a[2] + (b[2] - a[2]) * k + (way === 'carpet' ? 0.14 : 0));
    if (way === 'hoist' && P.hoist.userData.sling) { /* the rope between pulley and hook is redrawn by stretching */ const main = P.hoist.userData.sling.children.find((c) => c.userData.main); if (main) { const top = (o.mode === 'tower' ? (o.ropeTop || 14) : o.bare ? 1.5 : 3.1) - 0.08, hookY = 1.45, len = top - (hookY + carrier.position.y); main.scale.y = Math.max(0.01, len / (top - hookY)); main.position.y = hookY + len / 2; } } };
  if (o.lift) setLift(o.lift);
  const api = { root, base, carrier, parts, seatAt: new THREE.Vector3(0, sitY, 0), inv: { wayUp: way, seat: sid, extras },
    lift: setLift, get liftK() { return liftK; },
    trick(id) { const p = P[id]; if (p) { p.userData.t = 0.9; TRICKS.add(p); } },
    tick(t, dt) {
      // the balloons bob, the rope sways, the glitter sparkles drift down and fade, the belt and the tracks move when lifting
      if (P.balloons) P.balloons.userData.balloons.forEach((b, i) => { b.position.y += Math.sin(t * 1.3 + i) * 0.0009; b.rotation.z = Math.sin(t * 0.9 + i) * 0.06; });
      if (P.glitter) for (const m of P.glitter.userData.sparks) { const u = m.userData; u.p = (u.p + dt * 0.55) % 1; m.position.set(-0.2 - u.p * 0.9 + u.x * 0.3, 0.2 - u.p * 0.7, u.z + Math.sin(u.p * 9) * 0.05); m.scale.setScalar(Math.sin(u.p * Math.PI) * 1.2); m.rotation.y = t * 3 + u.x * 9; }
      for (const p of [...TRICKS]) { if (!p.parent) { TRICKS.delete(p); continue; } p.userData.t -= dt; const k = Math.max(0, p.userData.t), s = Math.sin(k * 16) * k; const id = p.userData.id;
        if (id === 'balloons') p.position.y = Math.abs(Math.sin(k * 7)) * 0.25 * k;
        else if (id === 'rockets') p.userData.rockets.forEach((r) => { const q = 1 - k / 0.9; r.userData.puff.scale.setScalar(1 + q * 3); r.userData.puff.material.opacity = (1 - q) * 0.8; r.userData.puff.position.y = -0.1 - q * 0.5; });
        else if (id === 'spring') p.userData.coil.scale.y = 1 + s * 0.25;
        else if (id === 'crawler') p.userData.tracks.offset.x += dt * 1.2 * (k > 0 ? 1 : 0);
        else if (id === 'carpet') p.userData.belt.offset.y -= dt * 0.8 * (k > 0 ? 1 : 0);
        else if (id === 'hoist') { p.userData.crank.rotation.x += dt * 8 * (k > 0 ? 1 : 0); p.userData.pulley.rotation.z += dt * 5 * (k > 0 ? 1 : 0); }
        else if (id === 'bell') p.userData.swing.rotation.z = s * 0.5;
        else if (id === 'horn') p.userData.bulb.scale.set(1.2 - Math.abs(s) * 0.5, 1 + Math.abs(s) * 0.3, 1);
        else if (id === 'umbrella') p.userData.canopy.scale.set(1 - Math.abs(Math.sin(k * 3.5)) * 0.7, 1 + Math.abs(Math.sin(k * 3.5)) * 0.8, 1 - Math.abs(Math.sin(k * 3.5)) * 0.7);
        else if (id === 'pod' && p.userData.door) p.userData.door.rotation.z = Math.sin(k / 0.9 * Math.PI) * 1.2;
        else p.rotation.z = s * 0.08;
        if (k <= 0) { TRICKS.delete(p); p.rotation.z = 0; } } } };
  return api;
}

// ---- a tiny copy of the tower stairs, for the models: two flights against a slice of brick wall, with a landing; its top landing is at
//      y = 1.4 and its foot at x = 0.2. o.scale makes it larger. It gives back { root, foot, top } -----------------------------------------
export function toyStairs(parent, o = {}) { const g = group(parent); if (o.scale) g.scale.setScalar(o.scale);
  const brick = new THREE.MeshLambertMaterial({ map: T.brick() }); const wall = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.9, 0.12), brick); wall.position.set(0.5, 0.95, -0.3); wall.castShadow = wall.receiveShadow = true; g.add(wall);
  const iron = M('#3a3f4a', { shine: 40 }); for (let i = 0; i < 7; i++) box(g, 0.2 + i * 0.12, i * 0.2, 0, 0.14, 0.04, 0.32, iron); box(g, 1.1, 1.36, -0.06, 0.4, 0.05, 0.44, iron);
  for (const x of [0.2, 1.3]) box(g, x, 0, 0.16, 0.03, 1.6, 0.03, iron); box(g, 0.74, 0.96, 0.17, 1.15, 0.03, 0.03, iron).rotation.z = Math.atan2(1.2, 0.84);
  return { root: g, foot: [0.2, 0, 0.05], top: [1.1, 1.4, -0.06] }; }
