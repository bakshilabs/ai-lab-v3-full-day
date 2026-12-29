// Every fruit, vegetable, plant and leaf that a robot looks at, drawn from its traits (the same traits that brain.js reads), with mud,
// shade and light; and the two pictures of a thing that the robot's eye window and the match card show (eye.js uses them).
//
//   tomato(parent, traits, o)    traits as in brain.js DATA.table: colour 'red' | 'green' | 'half' | 'brown' | 'purple', size 'small' | 'medium' |
//                                'big', skin 'smooth' | 'wrinkled' | 'mouldy'. A tomato is about 7 to 11 cm across (o.scale enlarges it)
//   apple(parent, traits, o)     colour 'red' | 'green' | 'brown', size, skin 'smooth' | 'rough' | 'wrinkled' | 'mouldy'; o.kind 'russet' gives the russet's freckles
//   ball(parent, o)              Biscuit's red rubber ball
//   plant(parent, kind, o)       'carrot', 'lettuce', 'kale', 'thistle', 'dock', 'bindweed', 'pumpkin' (a seedling) and, for the beds and fields,
//                                'cabbage', 'bean', 'leek', 'strawberry', 'seedling', 'wheat'. o.mud: splashed brown; o.scale; o.droop (0 to 1): thirsty
//   leaf(parent, o)              Fern's leaf on its own, as big as o.size: o.state 'healthy', 'blight', 'mud', 'old', 'dotted', 'curled'; o.under shows its underside
//   leafTex(state, under)        the drawn picture of that leaf, for a level's magnifying glass
//   pumpkin(parent, o)           a ripe pumpkin (o.size, o.rosette)
//   mosaic(thing, cond)          the 8 by 8 colours that a robot sees, as a list of 64 CSS colours; cond: { mud, shade, shadow, dusk }
//   paintMosaic(ctx, thing, cond, x, y, size)   draws those squares;  paintThing(ctx, thing, x, y, size): a small painted picture of the thing
//   COLOURS: the colour of every trait word
import { THREE, mat, box, cyl, ball as sphere, group, hash, canvasTex } from './mats.js';
export const COLOURS = { red: '#d42f27', green: '#6cab37', half: '#c6a23a', brown: '#6e4a2c', purple: '#47224f', dark: '#4a2422', pale: '#b9c98a', spotted: '#7a9a44', dotted: '#86b04e',
  russet: '#9a6a3a', greening: '#93c04a', rubber: '#d8312c', leafGreen: '#4f9a3a', orange: '#e8741c' };
const SIZE = { small: 0.75, medium: 1, big: 1.28 };
const CALYX = mat('#3f8a2e', { rough: 0.6 });

// a sphere whose surface is pushed in and out: lobes for a tomato, wrinkles for a rotten one, a dip at the top for an apple
function lumpy(r, f) { const g = new THREE.SphereGeometry(r, 28, 20), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = v.clone().normalize(); v.multiplyScalar(f(n)); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; }
const halfTex = canvasTex(64, 64, (x) => { const g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, '#7fb43a'); g.addColorStop(0.45, '#d6a93a'); g.addColorStop(1, '#e8722f'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
export function tomato(parent, t, o = {}) {
  const g = group(parent, ...(o.at || [0, 0, 0])); g.userData.kind = 'fruit'; g.userData.thing = t; const r = 0.045 * SIZE[t.size || 'medium'] * (o.scale || 1);
  const wr = t.skin === 'wrinkled', ph = hash(r * 99);
  const geo = lumpy(r, (n) => 1 + 0.05 * Math.cos(Math.atan2(n.z, n.x) * 5) * (1 - Math.abs(n.y)) - (n.y > 0.85 ? 0.12 : 0) + (wr ? 0.07 * Math.sin(n.x * 23 + ph) * Math.sin(n.z * 19) * Math.cos(n.y * 17) : 0));
  geo.scale(1, wr ? 0.72 : 0.84, 1);
  let m; if (t.colour === 'half') { m = new THREE.MeshPhysicalMaterial({ map: halfTex, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.2 }); }
  else m = mat(COLOURS[t.colour] || '#d42f27', t.skin === 'smooth' ? { clear: true, rough: t.colour === 'purple' ? 0.25 : 0.3 } : { rough: 0.75 });
  const body = new THREE.Mesh(geo, m); body.castShadow = body.receiveShadow = true; body.position.y = r * (wr ? 0.72 : 0.84); g.add(body);
  // the green star of the stalk (a rotten tomato's is brown and dry)
  const cal = group(g, 0, r * (wr ? 1.38 : 1.6), 0), cm = t.colour === 'brown' || wr ? mat('#5a4a2a', { rough: 0.8 }) : CALYX; for (let i = 0; i < 5; i++) { const s = box(cal, 0, 0, 0, r * 0.22, r * 0.05, r * 0.75, cm, { cast: false }); s.geometry.translate(0, 0, r * 0.32); s.rotation.y = i / 5 * Math.PI * 2 + (t.stalk || 0) * 0.4; s.rotation.x = 0.25; }
  cyl(cal, 0, 0, 0, r * 0.09, r * 0.35, cm);
  if (t.skin === 'mouldy') { const M = mat('#f1efe6', { rough: 1 }); for (let i = 0; i < 7; i++) { const a = i * 2.3 + ph, b = 0.3 + (i % 3) * 0.35; sphere(g, Math.cos(a) * r * 0.9 * Math.cos(b - 0.4), body.position.y + Math.sin(b - 0.4) * r * 0.8, Math.sin(a) * r * 0.9 * Math.cos(b - 0.4), r * (0.22 + hash(i, r) * 0.18), M, { seg: 8, seg2: 6 }); }
    for (let i = 0; i < 3; i++) sphere(g, Math.cos(i * 2 + 1) * r * 0.7, body.position.y + r * 0.3, Math.sin(i * 2 + 1) * r * 0.7, r * 0.28, mat('#8a9a6a', { rough: 1 }), { seg: 8, seg2: 6 }); }
  if (wr) for (let i = 0; i < 5; i++) sphere(g, Math.cos(i * 1.7) * r * 0.85, body.position.y + Math.sin(i) * r * 0.3, Math.sin(i * 1.7) * r * 0.85, r * 0.2, mat('#3a2616', { rough: 0.9 }), { seg: 8, seg2: 6, sy: 0.4 });
  g.userData.r = r; g.userData.top = r * 2; return g;
}
// Kit's sweet pepper (backlog plan 3.2): colour 'red' | 'green' | 'orange' (orange, never yellow: yellow is kept for buttons), skin 'smooth' | 'wrinkled'.
// A smooth pepper stands tall on four lobes with a glossy skin and a green stalk; a wrinkled one is slumped and leaning, dull, with deep dark creases
// and a dry brown stalk, so that the skin can be seen at the size of a book page.
const PEPPER = { red: '#c4221b', green: '#3d8a26', orange: '#e8741c' };
export function pepper(parent, t, o = {}) {
  const g = group(parent, ...(o.at || [0, 0, 0])); g.userData.kind = 'fruit'; g.userData.thing = t; const r = 0.045 * SIZE[t.size || 'medium'] * (o.scale || 1);
  const wr = t.skin === 'wrinkled', ph = hash(r * 51, (t.id || '').length);
  const geo = lumpy(r, (n) => { const a = Math.atan2(n.z, n.x); let f = 1 + 0.11 * Math.cos(a * 4) * (1 - Math.abs(n.y) * 0.6) - (n.y > 0.8 ? 0.18 : 0) - (n.y < -0.85 ? 0.08 : 0);
    if (wr) f += 0.13 * Math.sin(n.x * 17 + ph) * Math.sin(n.z * 15 + ph * 2) * Math.cos(n.y * 11) - 0.06 * Math.abs(Math.sin(a * 7 + n.y * 5)); return f; });
  geo.scale(1, wr ? 0.86 : 1.18, 1);
  const col = new THREE.Color(PEPPER[t.colour] || PEPPER.red); if (wr) col.offsetHSL(0, -0.18, -0.12);
  const m = wr ? mat('#' + col.getHexString(), { rough: 0.85 }) : mat('#' + col.getHexString(), { clear: true, rough: 0.22 });
  const body = new THREE.Mesh(geo, m); body.castShadow = body.receiveShadow = true; body.position.y = r * (wr ? 0.86 : 1.18); g.add(body);
  if (wr) { body.rotation.z = 0.22; body.rotation.x = -0.1;
    // the deep creases: dark sunken strips down the sides
    const D = mat('#2a1a10', { rough: 0.95 }); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + ph; const c = box(body, Math.cos(a) * r * 0.86, (hash(i, 7) - 0.5) * r * 0.2 - r * 0.25, Math.sin(a) * r * 0.86, r * 0.09, r * 0.55, r * 0.09, D, { cast: false }); c.rotation.y = -a; c.rotation.z = (hash(i, 3) - 0.5) * 0.4; } }
  const stalk = cyl(g, 0, body.position.y + r * (wr ? 0.8 : 1.05), 0, r * 0.11, r * 0.5, wr ? mat('#6a5030', { rough: 0.9 }) : CALYX); stalk.rotation.z = wr ? 0.6 : 0.15;
  cyl(g, 0, body.position.y + r * (wr ? 0.7 : 0.95), 0, r * 0.3, r * 0.1, wr ? mat('#5a4426', { rough: 0.9 }) : CALYX);
  g.userData.r = r; g.userData.top = r * 2.4; return g;
}
export function apple(parent, t, o = {}) {
  const g = group(parent, ...(o.at || [0, 0, 0])); g.userData.kind = 'fruit'; g.userData.thing = t; const r = 0.042 * SIZE[t.size || 'medium'] * (o.scale || 1), ph = hash(r * 77, 3);
  const wr = t.skin === 'wrinkled', russet = o.kind === 'russet' || t.kind === 'russet' || t.skin === 'rough';
  const geo = lumpy(r, (n) => 1 - 0.22 * Math.exp(-((1 - n.y) * 10)) - 0.1 * Math.exp(-((1 + n.y) * 8)) + 0.03 * Math.cos(Math.atan2(n.z, n.x) * 4) + (wr ? 0.07 * Math.sin(n.x * 21 + ph) * Math.sin(n.z * 17) * Math.cos(n.y * 13) : 0)); geo.scale(1, 0.92, 1);
  let m; if (t.colour === 'red' && !wr) { m = new THREE.MeshPhysicalMaterial({ map: appleTex('red'), roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.25 }); }
  else if (russet) m = new THREE.MeshStandardMaterial({ map: appleTex('russet'), roughness: 0.85, bumpMap: appleTex('russet'), bumpScale: 2 });
  else if (t.colour === 'green') m = new THREE.MeshPhysicalMaterial({ map: appleTex(t.size === 'big' ? 'greening' : 'unripe'), roughness: 0.35, clearcoat: 0.6 });
  else m = mat(COLOURS[t.colour] || '#6e4a2c', { rough: 0.8 });
  const body = new THREE.Mesh(geo, m); body.castShadow = body.receiveShadow = true; body.position.y = r * 0.92; g.add(body);
  const stem = cyl(g, 0, r * 1.55, 0, r * 0.06, r * 0.5, mat('#5a3a1e', { rough: 0.8 })); stem.rotation.z = 0.2;
  if (!wr && t.colour !== 'brown' || russet) { const lf = box(g, r * 0.25, r * 1.85, 0, r * 0.5, r * 0.04, r * 0.24, mat(o.autumn ? '#c0782a' : '#4f8f2e', { rough: 0.7 }), { cast: false }); lf.rotation.z = -0.4; }
  if (t.skin === 'mouldy') { const M = mat('#ece8d8', { rough: 1 }); for (let i = 0; i < 6; i++) { const a = i * 2.1 + ph; sphere(g, Math.cos(a) * r * 0.85, r * (0.6 + (i % 3) * 0.25), Math.sin(a) * r * 0.85, r * (0.2 + hash(i) * 0.15), M, { seg: 8, seg2: 6 }); } }
  if (wr) for (let i = 0; i < 4; i++) sphere(g, Math.cos(i * 1.9) * r * 0.86, r * (0.7 + Math.sin(i) * 0.2), Math.sin(i * 1.9) * r * 0.86, r * 0.22, mat('#2e1e12', { rough: 0.9 }), { seg: 8, seg2: 6, sy: 0.4 });
  g.userData.r = r; g.userData.top = r * 2; return g;
}
const AT = {};
function appleTex(kind) { if (AT[kind]) return AT[kind]; return (AT[kind] = canvasTex(128, 64, (x, w, h) => {
  if (kind === 'red') { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#9e1d1a'); g.addColorStop(0.6, '#cf3a2c'); g.addColorStop(1, '#e48a3a'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 40; i++) { x.strokeStyle = `rgba(240,150,60,${0.25 + hash(i) * 0.3})`; x.lineWidth = 1 + hash(i, 2) * 2; const sx = hash(i, 3) * w; x.beginPath(); x.moveTo(sx, h * 0.15); x.lineTo(sx + (hash(i, 4) - 0.5) * 6, h); x.stroke(); } }
  if (kind === 'russet') { x.fillStyle = '#9a6634'; x.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { x.fillStyle = hash(i, 1) < 0.5 ? 'rgba(70,40,18,0.5)' : 'rgba(200,150,80,0.45)'; x.fillRect(hash(i, 2) * w, hash(i, 3) * h, 1 + hash(i, 4) * 2.5, 1 + hash(i, 5) * 2); } const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(80,110,40,0.35)'); g.addColorStop(0.5, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }
  if (kind === 'greening') { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#79ad35'); g.addColorStop(1, '#b6d45a'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 120; i++) { x.fillStyle = 'rgba(240,250,200,0.5)'; x.fillRect(hash(i, 2) * w, hash(i, 3) * h, 1.5, 1.5); } }
  if (kind === 'unripe') { x.fillStyle = '#5e9a2c'; x.fillRect(0, 0, w, h); }
})); }
export function ball(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0])); g.userData.kind = 'ball'; g.userData.thing = { id: 'ball', colour: 'red', size: 'medium', skin: 'smooth' };
  const r = 0.05 * (o.scale || 1); const b = sphere(g, 0, r, 0, r, new THREE.MeshPhysicalMaterial({ color: '#d72f2a', roughness: 0.45, clearcoat: 0.4 }), { seg: 24, seg2: 16 }); const band = new THREE.Mesh(new THREE.TorusGeometry(r * 1.0, r * 0.08, 8, 32), mat('#f4efe6', { rough: 0.5 })); band.position.y = r; band.rotation.x = 1.2; g.add(band); g.userData.r = r; return g; }

// ---- plants -------------------------------------------------------------------------------------------------------------------------------
const LEAFC = { carrot: '#5fae3c', lettuce: '#8cc94a', kale: '#2f5e4a', thistle: '#6f9e52', dock: '#6e8a2e', bindweed: '#64a845', pumpkin: '#5c9c3a', cabbage: '#6fa58a', bean: '#4e9a3a', leek: '#5f8f6a', strawberry: '#3f8a34', seedling: '#86c45a', wheat: '#b99a52' };
// a flat leaf blade in a shape, bent a little along its length
function blade(len, wid, shape = 'oval', seg = 6) { const s = new THREE.Shape(); const pts = []; for (let i = 0; i <= seg; i++) { const t = i / seg; let w;
    if (shape === 'heart') w = Math.sin(Math.min(1, t * 1.3) * Math.PI) * (1 - t * 0.45) + (t < 0.15 ? 0.35 : 0); else if (shape === 'long') w = Math.sin(t * Math.PI) * 0.5; else if (shape === 'spiky') w = Math.sin(t * Math.PI) * (0.55 + 0.45 * (i % 2)); else if (shape === 'round') w = Math.sin(Math.pow(t, 0.7) * Math.PI) * 1.05; else w = Math.sin(t * Math.PI);
    pts.push([t * len, w * wid / 2]); }
  s.moveTo(0, 0); for (const [x, y] of pts) s.lineTo(x, y); for (const [x, y] of pts.slice().reverse()) s.lineTo(x, -y); const g = new THREE.ShapeGeometry(s, 2); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setY(i, Math.sin(x / len * Math.PI * 0.8) * len * 0.25 - (x / len) * (x / len) * len * 0.15); } g.rotateY(-Math.PI / 2); g.computeVertexNormals(); return g; }
const BL = new Map(); const bladeG = (k, ...a) => { const key = k + a.join(); if (!BL.has(key)) BL.set(key, blade(...a)); return BL.get(key); };
const leafMat = (hex, o = {}) => { const m = mat(hex, { rough: 0.62, side: THREE.DoubleSide, env: 0.6, ...o }); return m; };
export function plant(parent, kind, o = {}) {
  const g = group(parent, ...(o.at || [0, 0, 0]), o.turn || hash(o.seed || 1, 3) * 6); g.userData.kind = 'plant'; g.userData.plant = kind; const k = o.scale || 1, sd = o.seed || 1, droop = o.droop || 0;
  const col = o.autumn && kind !== 'kale' ? '#a98a3a' : LEAFC[kind] || '#5a9a3a', LM = leafMat(col), mud = o.mud ? leafMat(new THREE.Color(col).lerp(new THREE.Color('#6a4a2a'), 0.6).getStyle()) : null;
  const add = (geo, m, rx, ry, rz, y = 0) => { const l = new THREE.Mesh(geo, m); l.rotation.set(rx, ry, rz, 'YXZ'); l.position.y = y; l.castShadow = true; l.receiveShadow = true; g.add(l); return l; };
  const ring = (n, len, wid, shape, tilt, y = 0, m = LM) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + hash(sd, i) * 0.4, mm = mud && i % 2 === 0 ? mud : m; add(bladeG(shape, len * k, wid * k, shape), mm, -tilt + droop * 0.8, a, 0, y * k); } };
  if (kind === 'carrot') { for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + hash(sd, i), st = group(g, 0, 0, 0); st.rotation.set(0, a, 0); const s2 = group(st, 0, 0, 0); s2.rotation.z = -(0.25 + hash(i, sd) * 0.35) - droop * 0.6;
      cyl(s2, 0, 0, 0, 0.006 * k, 0.32 * k, LM, { seg: 4 }); for (let j = 0; j < 6; j++) { const f = box(s2, 0, (0.12 + j * 0.035) * k, 0, 0.09 * k * (1 - j * 0.1), 0.006, 0.014 * k, mud && j < 3 ? mud : LM, { cast: true }); f.rotation.y = j * 0.9; } }
    box(g, 0, -0.01, 0, 0.05 * k, 0.03 * k, 0.05 * k, mat('#e0762a', { rough: 0.6 })); }
  if (kind === 'lettuce') { ring(7, 0.2, 0.2, 'round', 0.25); ring(6, 0.15, 0.16, 'round', 0.85, 0.02, leafMat('#a8d96a')); sphere(g, 0, 0.06 * k, 0, 0.07 * k, leafMat('#c7ea8a'), { sy: 0.8 }); }
  if (kind === 'cabbage') { ring(8, 0.26, 0.24, 'round', 0.2); sphere(g, 0, 0.1 * k, 0, 0.13 * k, leafMat('#a7cda8'), { sy: 0.85 }); ring(5, 0.17, 0.2, 'round', 1.0, 0.06, leafMat('#90bf98')); }
  if (kind === 'kale') { for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + hash(sd, i) * 0.5; add(bladeG('kale', 0.3 * k, 0.13 * k, 'spiky', 10), i % 2 && mud ? mud : LM, -1.05 + droop * 0.5 - (i % 3) * 0.12, a, 0, 0.02); } cyl(g, 0, 0, 0, 0.016 * k, 0.1 * k, leafMat('#466a54')); }
  if (kind === 'thistle') { for (let i = 0; i < 8; i++) add(bladeG('th', 0.26 * k, 0.09 * k, 'spiky', 10), i % 2 && mud ? mud : LM, -0.35 - (i % 2) * 0.3 + droop, i / 8 * Math.PI * 2, 0, 0.0);
    cyl(g, 0, 0, 0, 0.01 * k, 0.32 * k, LM, { seg: 5 }); if (!o.noFlower) { const f = group(g, 0, 0.32 * k, 0); sphere(f, 0, 0, 0, 0.035 * k, leafMat('#5f8a4a'), { seg: 8, seg2: 6 }); cyl(f, 0, 0.02 * k, 0, 0.04 * k, 0.04 * k, mat('#9a3fbf', { rough: 0.8 }), { r2: 0.05 * k, seg: 10 }); for (let j = 0; j < 8; j++) { const sp = box(f, 0, 0.03 * k, 0, 0.006, 0.05 * k, 0.006, mat('#b25ad6', { rough: 0.8 }), { cast: false }); sp.rotation.set(Math.cos(j) * 0.4, 0, Math.sin(j) * 0.4); } } }
  if (kind === 'dock') { for (let i = 0; i < 6; i++) add(bladeG('dock', 0.36 * k, 0.12 * k, 'long'), i % 2 === 0 ? leafMat('#7a6a2e') : LM, -0.5 - (i % 2) * 0.3 + droop, i / 6 * Math.PI * 2 + 0.3, 0, 0.0); for (let i = 0; i < 6; i++) { const v = box(g, 0, 0.01, 0, 0.004, 0.004, 0.2 * k, mat('#9a3a2a', { rough: 0.7 }), { cast: false }); v.rotation.set(-0.5, i / 6 * Math.PI * 2 + 0.3, 0); } }
  if (kind === 'bindweed') { for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + hash(sd, i); add(bladeG('hw', 0.12 * k, 0.11 * k, 'heart'), i % 2 && mud ? mud : LM, -0.3 - (i % 3) * 0.3 + droop, a, 0, (i % 3) * 0.04 * k); }
    for (let i = 0; i < 3; i++) { const st = cyl(g, Math.cos(i * 2.1) * 0.05 * k, 0, Math.sin(i * 2.1) * 0.05 * k, 0.005, 0.22 * k, LM, { seg: 4 }); st.rotation.z = 0.3 * Math.cos(i); }
    if (!o.noFlower) for (let i = 0; i < 3; i++) { const f = group(g, Math.cos(i * 2.1 + 0.5) * 0.09 * k, (0.08 + i * 0.03) * k, Math.sin(i * 2.1 + 0.5) * 0.09 * k); cyl(f, 0, 0, 0, 0.012 * k, 0.04 * k, mat('#f6f4f0', { rough: 0.6 }), { r2: 0.035 * k, seg: 10 }); f.rotation.x = -0.6; } }
  if (kind === 'pumpkin') { for (let i = 0; i < 5; i++) add(bladeG('pk', 0.18 * k, 0.2 * k, 'heart'), LM, -0.25 - (i % 2) * 0.25 + droop, i / 5 * Math.PI * 2, 0, 0.04 * k); cyl(g, 0, 0, 0, 0.012 * k, 0.06 * k, LM); }
  if (kind === 'bean') { for (let i = 0; i < 3; i++) { const p = cyl(g, (i - 1) * 0.15 * k, 0, 0, 0.008 * k, 0.9 * k, mat('#8a6a42', { rough: 0.9 }), { seg: 5 }); p.rotation.z = (i - 1) * 0.12; } for (let i = 0; i < 14; i++) { const l = add(bladeG('bn', 0.1 * k, 0.08 * k, 'heart'), LM, -0.6 + droop * 0.8, hash(i, sd) * 6, 0, (0.1 + (i / 14) * 0.75 * (1 - droop * 0.4)) * k); l.position.x = ((i % 3) - 1) * 0.12 * k; } for (let i = 0; i < 5; i++) box(g, ((i % 3) - 1) * 0.13 * k, (0.25 + i * 0.1) * k, 0.03, 0.012, 0.09 * k, 0.012, leafMat('#6fb44a'), { cast: false }); }
  if (kind === 'leek') { for (let i = 0; i < 4; i++) add(bladeG('lk', 0.34 * k, 0.05 * k, 'long'), LM, -1.1 + droop * 0.6, i / 4 * Math.PI * 2, 0, 0.12 * k); cyl(g, 0, 0, 0, 0.025 * k, 0.16 * k, mat('#e7eedb', { rough: 0.6 })); }
  if (kind === 'strawberry') { ring(6, 0.1, 0.1, 'round', 0.4 - droop * 0.5); for (let i = 0; i < 3; i++) { const b = sphere(g, Math.cos(i * 2.1) * 0.08 * k, 0.025 * k, Math.sin(i * 2.1) * 0.08 * k, 0.018 * k, mat('#d12a3a', { clear: true }), { sy: 1.25, seg: 10, seg2: 8 }); } }
  if (kind === 'seedling') { for (let i = 0; i < 2; i++) add(bladeG('sd', 0.06 * k, 0.04 * k, 'oval'), LM, -0.4 + droop * 1.2, i * Math.PI, 0, 0.05 * k); cyl(g, 0, 0, 0, 0.003, 0.05 * k, LM, { seg: 4 }); }
  if (kind === 'wheat') { for (let i = 0; i < 7; i++) { const s = cyl(g, (hash(i, sd) - 0.5) * 0.1, 0, (hash(sd, i) - 0.5) * 0.1, 0.004, 0.7 * k, LM, { seg: 4 }); s.rotation.z = (hash(i, 5) - 0.5) * 0.2; } }
  if (o.mud) { const sp = mat('#5a3c22', { rough: 1 }); for (let i = 0; i < 6; i++) sphere(g, (hash(i, sd) - 0.5) * 0.2 * k, 0.01, (hash(sd, i) - 0.5) * 0.2 * k, 0.025 * k, sp, { sy: 0.25, seg: 8, seg2: 5 }); }
  return g;
}

// ---- Fern's leaf ------------------------------------------------------------------------------------------------------------------------
const LT = {};
export function leafTex(state = 'healthy', under = false) { const key = state + under; if (LT[key]) return LT[key]; return (LT[key] = canvasTex(512, 512, (x, w, h) => {
  const base = under ? '#9cc27a' : state === 'old' ? '#c9cf86' : state === 'curled' ? '#6e9a3e' : '#4f9a3a';
  x.clearRect(0, 0, w, h); x.save(); x.translate(w / 2, h / 2); x.beginPath(); x.moveTo(0, -230); x.bezierCurveTo(150, -200, 230, -30, 0, 230); x.bezierCurveTo(-230, -30, -150, -200, 0, -230); x.closePath(); x.clip();
  const g = x.createRadialGradient(-40, -60, 20, 0, 0, 260); g.addColorStop(0, new THREE.Color(base).offsetHSL(0, 0, 0.08).getStyle()); g.addColorStop(1, new THREE.Color(base).offsetHSL(0, 0.02, -0.08).getStyle()); x.fillStyle = g; x.fillRect(-256, -256, 512, 512);
  // veins
  x.strokeStyle = under ? 'rgba(230,245,210,0.85)' : 'rgba(210,240,170,0.6)'; x.lineWidth = under ? 7 : 5; x.beginPath(); x.moveTo(0, 230); x.lineTo(0, -225); x.stroke(); x.lineWidth = under ? 3.5 : 2.5;
  for (let i = 0; i < 7; i++) { const y = 170 - i * 55; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(0, y); x.quadraticCurveTo(s * 70, y - 30, s * (150 - Math.abs(i - 3) * 22), y - 75); x.stroke(); } }
  const rnd = (i, j = 0) => hash(i * 3.1 + (under ? 7 : 0), j + state.length);
  if (state === 'blight' || (state === 'dotted' && under)) { for (let i = 0; i < (under ? 9 : 7); i++) { const cx = (rnd(i, 1) - 0.5) * 260, cy = (rnd(i, 2) - 0.5) * 330, r = 16 + rnd(i, 3) * 22;
      x.fillStyle = 'rgba(232,222,150,0.9)'; x.beginPath(); x.arc(cx, cy, r + 9, 0, 7); x.fill(); x.fillStyle = '#5a3a1e'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = '#3a2410'; x.lineWidth = 2.5; for (const rr of [r * 0.4, r * 0.7]) { x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.stroke(); } } }
  if (state === 'mud' && !under) { for (let i = 0; i < 12; i++) { const cx = (rnd(i, 1) - 0.5) * 280, cy = (rnd(i, 2) - 0.5) * 340; x.fillStyle = `rgba(${96 + rnd(i, 4) * 20},${66 + rnd(i, 5) * 10},38,0.9)`; x.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2, rr = (10 + rnd(i, 3) * 16) * (0.6 + rnd(i, k) * 0.7); x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.8); } x.fill(); for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(cx + (rnd(k, i) - 0.5) * 50, cy + (rnd(i, k + 9) - 0.5) * 40, 3 + rnd(k) * 4, 0, 7); x.fill(); } } }
  if (state === 'dotted' && !under) { for (let i = 0; i < 26; i++) { x.fillStyle = 'rgba(225,235,160,0.75)'; x.beginPath(); x.arc((rnd(i, 1) - 0.5) * 260, (rnd(i, 2) - 0.5) * 330, 4 + rnd(i, 3) * 4, 0, 7); x.fill(); } }
  if (state === 'curled') { x.strokeStyle = 'rgba(150,120,60,0.9)'; x.lineWidth = 22; x.beginPath(); x.moveTo(0, -230); x.bezierCurveTo(150, -200, 230, -30, 0, 230); x.bezierCurveTo(-230, -30, -150, -200, 0, -230); x.stroke(); }
  if (state === 'old') { const g2 = x.createLinearGradient(0, -230, 0, 230); g2.addColorStop(0, 'rgba(240,230,170,0.2)'); g2.addColorStop(1, 'rgba(220,200,120,0.25)'); x.fillStyle = g2; x.fillRect(-256, -256, 512, 512); }
  x.restore(); }, { clamp: true })); }
export function leaf(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0])); g.userData.kind = 'leaf'; const size = o.size || 0.3, state = o.state || 'healthy';
  const geo = new THREE.PlaneGeometry(size, size, 24, 24), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / size, y = p.getY(i) / size; let z = -x * x * 0.25 * size + Math.sin((y + 0.5) * Math.PI) * 0.04 * size; if (state === 'curled') z += Math.pow(Math.abs(x) * 2, 3) * 0.22 * size; p.setZ(i, z); } geo.computeVertexNormals();
  const front = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: leafTex(state, false), alphaTest: 0.5, roughness: 0.55, side: THREE.FrontSide, envMapIntensity: 0.7, bumpMap: leafTex(state, false), bumpScale: 1 })); front.castShadow = true; g.add(front);
  const back = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: leafTex(state === 'blight' ? 'blight' : state === 'dotted' ? 'dotted' : 'healthy', true), alphaTest: 0.5, roughness: 0.7, side: THREE.BackSide })); g.add(back);
  cyl(g, 0, -size * 0.62, -0.004, size * 0.012, size * 0.2, leafMat('#4f7f2e')); g.flip = (under) => { g.rotation.y = under ? Math.PI : 0; }; return g; }
export function pumpkin(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0])); g.userData.kind = 'pumpkin'; const r = (o.size || 0.22);
  const geo = lumpy(r, (n) => 1 + 0.08 * Math.cos(Math.atan2(n.z, n.x) * 8) * (1 - Math.abs(n.y)) - (Math.abs(n.y) > 0.8 ? 0.1 : 0)); geo.scale(1, 0.72, 1); const b = new THREE.Mesh(geo, mat('#e2772a', { rough: 0.55, env: 0.7 })); b.position.y = r * 0.7; b.castShadow = b.receiveShadow = true; g.add(b);
  const st = cyl(g, 0, r * 1.3, 0, r * 0.08, r * 0.3, mat('#5a6a2e', { rough: 0.8 })); st.rotation.z = 0.3;
  if (o.rosette) { const ro = group(g, 0, r * 0.9, r * 0.98); const rm = mat('#2f5fbf', { rough: 0.6 }); for (let i = 0; i < 10; i++) { const p = box(ro, 0, 0, 0, r * 0.12, r * 0.28, 0.01, rm, { cast: false }); p.geometry.translate(0, r * 0.12, 0); p.rotation.z = i / 10 * Math.PI * 2; } const c = cyl(ro, 0, 0, 0.004, r * 0.13, 0.01, mat('#f4ecdc', { rough: 0.6 }), { rx: Math.PI / 2 }); for (const s of [-1, 1]) { const t = box(ro, s * r * 0.06, -r * 0.45, 0, r * 0.1, r * 0.35, 0.008, rm, { cast: false }); t.rotation.z = s * 0.25; } }
  return g; }

// ---- what the robot sees, and the small painted picture ------------------------------------------------------------------------------
const C = (h) => new THREE.Color(h);
// The 8 by 8 squares of the robot's eye: the thing's colour as a round patch whose size follows its size, with its skin as a pattern,
// and the condition of the moment over it (mud browns it, shade darkens it and hides a flower, evening shadow darkens red)
export function mosaic(thing, cond = {}) {
  const t = thing || {}, out = [], rr = { small: 2.4, medium: 3.1, big: 3.8 }[t.size] || 3.1, bg = cond.bg || (t.leaf || t.kind ? '#5b4430' : '#8a7a62');
  let col = t.colour === 'half' ? null : COLOURS[t.colour] || COLOURS[t.tone] || '#6cab37'; if (t.tone === 'dark') col = '#2c4a3a'; if (t.tone === 'brown') col = '#6e4a2c';
  if (t.kind === 'russet' || t.skin === 'rough') col = COLOURS.russet;
  const shadowRed = cond.shadow && t.colour === 'red';
  for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
    const dx = i - 3.5, dy = j - 3.6, d = Math.hypot(dx, dy * 1.05), h = hash(i * 1.3 + (t.id || '').length, j * 2.1); let c;
    if (t.leaf) { const shape = { feathery: d < 3.6 && (i + j) % 2 === 0, round: d < 3.4, spiky: d < 3.6 && (h > 0.35 || d < 2), long: Math.abs(dx) < 1.6 && Math.abs(dy) < 3.8, heart: d < 3.3 && !(j < 2 && Math.abs(dx) < 0.8) }[t.leaf];
      c = shape ? C(col).multiplyScalar(0.85 + h * 0.3) : C(bg).multiplyScalar(0.9 + h * 0.2); if (shape && t.flower === 'purple' && !cond.shade && d < 1.2) c = C('#9a3fbf'); if (shape && t.flower === 'white' && !cond.shade && d < 1.1) c = C('#f2f0ea'); }
    else if (t.marks || t.edge) { const inside = d < 3.8; let lc = C({ green: '#4f9a3a', pale: '#c3c98a', spotted: '#5a8a34', dotted: '#5a9a3a' }[t.colour] || '#4f9a3a'); c = inside ? lc.multiplyScalar(0.9 + h * 0.2) : C('#cfd8c8');
      if (inside && t.colour === 'spotted' && h > 0.72) c = C(t.marks === 'rings' ? '#5a3a1e' : '#6a4a2a'); if (inside && t.colour === 'dotted' && h > 0.8) c = C('#c9d88a'); if (inside && t.edge === 'curled' && d > 2.8) c = C('#8a7a3a'); }
    else if (t.weather) { c = C(t.reading <= 2 ? '#9a7a4a' : t.reading <= 4 ? '#5a3e26' : '#3a2a1e'); }
    else { const inside = d < rr; if (!inside) c = C(bg).multiplyScalar(0.85 + h * 0.25);
      else { if (t.colour === 'half') c = C(j < 4 ? '#7fb43a' : '#e0882f'); else c = C(col); c.multiplyScalar(0.85 + h * 0.3 - (dx + dy > 2 ? 0.12 : 0) + (dx + dy < -3 ? 0.12 : 0)); if (j === Math.round(3.6 - rr) && Math.abs(dx) < 1) c = C('#3f8a2e');
        if (t.skin === 'mouldy' && h > 0.62) c = C('#ecebe2'); if (t.skin === 'wrinkled' && h > 0.68) c = C('#3a2616'); } }
    if (shadowRed && c) c.lerp(C('#3a1c22'), 0.55); if (cond.mud || t.zone === 'mud') c.lerp(C('#6a4a2c'), 0.55); if (cond.shade || t.zone === 'shade') c.multiplyScalar(cond.shadeK ?? 0.42).lerp(C('#1c2a30'), cond.shadeK ? 0.12 : 0.25); if (cond.dusk) c.lerp(C('#2a2a50'), 0.25);
    out.push('#' + c.getHexString()); }
  return out;
}
export function paintMosaic(ctx, thing, cond, x, y, size) { const m = mosaic(thing, cond), s = size / 8; for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { ctx.fillStyle = m[j * 8 + i]; ctx.fillRect(x + i * s, y + j * s, Math.ceil(s), Math.ceil(s)); } ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 1; for (let i = 1; i < 8; i++) { ctx.beginPath(); ctx.moveTo(x + i * s, y); ctx.lineTo(x + i * s, y + size); ctx.moveTo(x, y + i * s); ctx.lineTo(x + size, y + i * s); ctx.stroke(); } }
// a small painted picture of a thing, as a person sees it (the left half of the match card's pair is the robot's mosaic; this is what it really is)
export function paintThing(ctx, t, x, y, size, cond = {}) { ctx.save(); ctx.translate(x + size / 2, y + size / 2); const s = size / 2;
  ctx.fillStyle = '#f4ecdc'; ctx.fillRect(-s, -s, size, size);
  if (t.leaf) { const col = t.tone === 'dark' ? '#2f5e4a' : t.tone === 'brown' ? '#6e5a2e' : '#5fae3c'; ctx.fillStyle = col; const n = { feathery: 9, round: 7, spiky: 8, long: 5, heart: 6 }[t.leaf] || 6;
    for (let i = 0; i < n; i++) { ctx.save(); ctx.rotate(i / n * Math.PI * 2); ctx.beginPath(); if (t.leaf === 'heart') { ctx.moveTo(0, 0); ctx.bezierCurveTo(-s * 0.4, -s * 0.3, -s * 0.2, -s * 0.8, 0, -s * 0.55); ctx.bezierCurveTo(s * 0.2, -s * 0.8, s * 0.4, -s * 0.3, 0, 0); }
      else if (t.leaf === 'spiky') { ctx.moveTo(0, 0); for (let k = 0; k <= 6; k++) ctx.lineTo((k % 2 ? 0.16 : 0.07) * s * (k < 3 ? -1 : 1), -k / 6 * s * 0.8); ctx.lineTo(0, -s * 0.85); }
      else if (t.leaf === 'feathery') { ctx.rect(-s * 0.02, -s * 0.8, s * 0.04, s * 0.8); for (let k = 1; k < 6; k++) ctx.rect(-s * 0.12, -k / 6 * s * 0.8, s * 0.24, s * 0.03); }
      else if (t.leaf === 'long') ctx.ellipse(0, -s * 0.45, s * 0.12, s * 0.45, 0, 0, 7); else ctx.ellipse(0, -s * 0.35, s * 0.26, s * 0.36, 0, 0, 7); ctx.fill(); ctx.restore(); }
    if (t.flower === 'purple') { ctx.fillStyle = '#9a3fbf'; ctx.beginPath(); ctx.arc(0, 0, s * 0.14, 0, 7); ctx.fill(); } if (t.flower === 'white') { ctx.fillStyle = '#fbfaf6'; ctx.beginPath(); ctx.arc(s * 0.1, -s * 0.05, s * 0.12, 0, 7); ctx.fill(); }
    if (t.zone === 'mud') { ctx.fillStyle = 'rgba(100,70,40,0.65)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc((hash(i) - 0.5) * s * 1.2, (hash(i, 2) - 0.5) * s * 1.2, s * 0.1, 0, 7); ctx.fill(); } }
    if (t.zone === 'shade') { ctx.fillStyle = 'rgba(20,30,40,0.35)'; ctx.fillRect(-s, -s, size, size); } }
  else if (t.marks || t.edge) { ctx.drawImage(leafTex(t.colour === 'spotted' ? (t.marks === 'splashes' ? 'mud' : 'blight') : t.colour === 'pale' ? 'old' : t.colour === 'dotted' ? 'dotted' : t.edge === 'curled' ? 'curled' : 'healthy').userData.canvas, -s, -s, size, size); }
  else if (t.pepper) { const rr = s * 0.5, col = new THREE.Color(PEPPER[t.colour] || PEPPER.red), wr = t.skin === 'wrinkled'; if (wr) col.offsetHSL(0, -0.18, -0.12); ctx.save(); if (wr) { ctx.rotate(0.22); ctx.scale(1.05, 0.86); }
    const g = ctx.createRadialGradient(-rr * 0.3, -rr * 0.3, rr * 0.1, 0, 0, rr * 1.2); g.addColorStop(0, col.clone().offsetHSL(0, 0, wr ? 0.04 : 0.16).getStyle()); g.addColorStop(1, col.clone().offsetHSL(0, 0, -0.1).getStyle()); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-rr * 0.75, -rr * 0.75); ctx.bezierCurveTo(-rr * 0.2, -rr * 0.95, rr * 0.2, -rr * 0.95, rr * 0.75, -rr * 0.75); ctx.bezierCurveTo(rr * 1.05, -rr * 0.2, rr * 0.95, rr * 0.7, rr * 0.5, rr * 1.0); ctx.bezierCurveTo(rr * 0.25, rr * 0.8, -rr * 0.25, rr * 0.8, -rr * 0.5, rr * 1.0); ctx.bezierCurveTo(-rr * 0.95, rr * 0.7, -rr * 1.05, -rr * 0.2, -rr * 0.75, -rr * 0.75); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = Math.max(1, rr * 0.04); ctx.beginPath(); ctx.moveTo(0, -rr * 0.8); ctx.quadraticCurveTo(rr * 0.08, rr * 0.1, 0, rr * 0.85); ctx.stroke();
    if (wr) { ctx.strokeStyle = '#2a1a10'; ctx.lineWidth = Math.max(1.6, rr * 0.07); for (let i = 0; i < 6; i++) { const x0 = (i / 5 - 0.5) * rr * 1.4; ctx.beginPath(); ctx.moveTo(x0, -rr * 0.6); ctx.quadraticCurveTo(x0 + (i % 2 ? 1 : -1) * rr * 0.18, 0, x0 * 0.8, rr * 0.7); ctx.stroke(); } }
    else { ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.ellipse(-rr * 0.4, -rr * 0.3, rr * 0.12, rr * 0.3, 0.3, 0, 7); ctx.fill(); }
    ctx.fillStyle = wr ? '#6a5030' : '#3f8a2e'; ctx.fillRect(-rr * 0.08, -rr * 1.25, rr * 0.16, rr * 0.45); ctx.restore(); }
  else { const rr = s * ({ small: 0.42, medium: 0.55, big: 0.7 }[t.size] || 0.55); let col = t.colour === 'half' ? null : COLOURS[t.colour] || '#d42f27'; if (t.kind === 'russet' || t.skin === 'rough') col = COLOURS.russet; if (t.kind === 'greening') col = COLOURS.greening;
    const g = ctx.createRadialGradient(-rr * 0.35, -rr * 0.35, rr * 0.1, 0, 0, rr); if (col) { g.addColorStop(0, new THREE.Color(col).offsetHSL(0, 0, 0.15).getStyle()); g.addColorStop(1, new THREE.Color(col).offsetHSL(0, 0, -0.1).getStyle()); } else { g.addColorStop(0, '#9cc24a'); g.addColorStop(0.5, '#d6a93a'); g.addColorStop(1, '#e0702f'); }
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, rr * 0.08, rr, rr * 0.88, 0, 0, 7); ctx.fill();
    if (t.skin === 'mouldy') { ctx.fillStyle = '#f2f0e6'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(Math.cos(i * 2.3) * rr * 0.55, Math.sin(i * 2.3) * rr * 0.5, rr * 0.2, 0, 7); ctx.fill(); } }
    if (t.skin === 'wrinkled') { ctx.strokeStyle = '#2e1e10'; ctx.lineWidth = Math.max(1.5, rr * 0.05); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(Math.cos(i) * rr * 0.3, Math.sin(i * 1.3) * rr * 0.3, rr * 0.3, i, i + 1.6); ctx.stroke(); } }
    if (t.skin === 'rough') { ctx.fillStyle = 'rgba(60,35,15,0.55)'; for (let i = 0; i < 60; i++) ctx.fillRect((hash(i) - 0.5) * rr * 1.6, (hash(i, 2) - 0.5) * rr * 1.5, 2, 2); }
    if (t.id !== 'ball') { ctx.fillStyle = '#3f8a2e'; ctx.fillRect(-rr * 0.06, -rr * 1.05, rr * 0.12, rr * 0.3); } else { ctx.strokeStyle = '#f4efe6'; ctx.lineWidth = rr * 0.12; ctx.beginPath(); ctx.ellipse(0, rr * 0.08, rr * 0.98, rr * 0.3, 0.2, 0, 7); ctx.stroke(); }
    ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.beginPath(); ctx.ellipse(-rr * 0.35, -rr * 0.3, rr * 0.14, rr * 0.22, 0.5, 0, 7); ctx.fill();
    if (cond.shadow || t.shadow) { ctx.fillStyle = 'rgba(30,30,80,0.4)'; ctx.fillRect(-s, -s, size, size); } }
  ctx.restore(); }
