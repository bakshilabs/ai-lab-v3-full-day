// The valley of Rescue Crew, built once for every level (DIRECTION.md sections 4 and 16). A level imports this file only, and calls
//   buildValley(s, options)   with the level kit's scene s (from newScene). It builds the snowy valley, Beacon Station, the people, Maple,
//                             the machines and the vehicles, and the light of any hour of the one winter day. It makes no camera of its own,
//                             no activity and no interface: those belong to each level. NOTES are in README.md.
// options: hour (0 to 24), colour (the crew's colour, hex), people (true, false or a list of names), snowfall (0 to 1), centre ([x, z], where the
//          soft shadows are sharpest) and shadowHalf (how far they reach), lit ({ group: k }), open (the station's front wall open), alive (default true)
import { THREE } from '../../level-kit/stage.js';
import { mat, folk, dog, NAMED } from './folk.js';
import { tally, scout, trundle, post, plough, truck, van, bus, flag, setStripes } from './machines.js';
import { buildStation } from './station.js';
import { PLACES, ROADS, BROOK, POSTS, STATION, CAMERAS, COLOURS, CORAL, HILL_TOP, WATER, heightAt, lineDist, seaK, riverK, coastZ, sq } from './layout.js';
export { PLACES, ROADS, CAMERAS, COLOURS, STATION, sq, heightAt };

const C = (h) => new THREE.Color(h);
const box = (g, x, y, z, w, h, d, hex, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m || mat(hex)); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; g.add(b); return b; };
const cyl = (g, x, y, z, r0, r1, h, seg, hex, m) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), m || mat(hex)); c.position.set(x, y, z); c.castShadow = true; c.receiveShadow = true; g.add(c); return c; };
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const SNOW = '#f3f6fc', SNOWM = () => mat(SNOW);

// ---- the light of the one winter day (DIRECTION.md section 4, "Light and weather through the hour") -------------------------------------------
// [hour, sky top, sky middle, horizon, sun colour, sun power, sky light, ground light, light power, haze colour, haze, night, stars, snow tint, sparkle]
const KEYS = [
  [0, '#0d1748', '#1e3074', '#3a4c90', '#b8c8ff', 0.8, '#6a7ed0', '#3a4680', 1.05, '#26346e', 0.0042, 1, 1, '#dfe6ff', 0],
  [5.6, '#18225a', '#3a4a8e', '#8a86b8', '#c8b8ff', 0.45, '#8a92d0', '#5a5a90', 1.05, '#6a6a9e', 0.0058, 0.8, 0.5, '#e4e4ff', 0],
  [6.5, '#3a4f9a', '#8c86c4', '#f2b4b4', '#ffb8c8', 0.9, '#a8b4ee', '#c4a8c8', 1.15, '#cbb8d6', 0.0056, 0.45, 0.05, '#f6e8f4', 0],
  [7.5, '#4a78c8', '#b4a8d8', '#ffc6aa', '#ffb898', 2.3, '#c0c8f0', '#e6c4c4', 1.1, '#e8cad0', 0.0046, 0.15, 0, '#fff0ec', 0.5],
  [10, '#2f7fd8', '#8ec4f0', '#e8f2fc', '#fff2e0', 3.0, '#cfe0ff', '#e8eef8', 1.0, '#dce8f6', 0.0034, 0, 0, '#ffffff', 1],
  [11.3, '#6a96c8', '#b4cce4', '#ecf0f6', '#fff4e8', 2.2, '#dce6f6', '#e4e8f0', 1.2, '#e2e8f0', 0.0044, 0, 0, '#ffffff', 0.5],
  [12, '#b8c2d0', '#d4dae2', '#eef0f2', '#f4f4f4', 1.1, '#e8ecf2', '#d8dce4', 1.65, '#e4e8ee', 0.0058, 0, 0, '#fbfbff', 0.1],
  [14.5, '#5a6070', '#a49a88', '#e0c890', '#ffd8a0', 1.5, '#b8b4b0', '#a89a88', 1.3, '#c8bca4', 0.0066, 0.05, 0, '#fff4e4', 0.15],
  [15.6, '#4a5478', '#8a8ca8', '#c8b8b8', '#e8c0a0', 0.75, '#9aa4c8', '#8a8aa0', 1.15, '#9ea6c0', 0.0092, 0.32, 0, '#eef0fa', 0],
  [17, '#1e2c6a', '#3a4c96', '#6a78b8', '#a8b8ff', 0.55, '#7a8ad8', '#4a5288', 1.1, '#3e4c8c', 0.0078, 0.85, 0.1, '#e2e8ff', 0],
  [18, '#0d1748', '#1e3074', '#3a4c90', '#b8c8ff', 0.9, '#6a7ed0', '#3a4680', 1.05, '#26346e', 0.0042, 1, 1, '#dfe6ff', 0],
  [24, '#0d1748', '#1e3074', '#3a4c90', '#b8c8ff', 0.8, '#6a7ed0', '#3a4680', 1.05, '#26346e', 0.0042, 1, 1, '#dfe6ff', 0],
];
export function valleyLook(hour) { const h = ((hour % 24) + 24) % 24; let i = 0; while (i < KEYS.length - 2 && KEYS[i + 1][0] <= h) i++; const a = KEYS[i], b = KEYS[i + 1], f = (h - a[0]) / (b[0] - a[0] || 1);
  const c = (n) => C(a[n]).lerp(C(b[n]), f), v = (n) => a[n] + (b[n] - a[n]) * f;
  return { top: c(1), mid: c(2), hor: c(3), sunColour: c(4), sunPower: v(5), skyLight: c(6), groundLight: c(7), lightPower: v(8), haze: c(9), hazeK: v(10), night: v(11), stars: v(12), snow: c(13), sparkle: v(14) }; }
// where the light comes from: the low winter sun from the south-east in the morning to the south-west in the afternoon, and the moon at night
export function sunDir(hour) { const night = hour < 6.2 || hour > 16.6; if (night) return new THREE.Vector3(0.35, 0.62, 0.7).normalize(); const az = (hour - 12) * 15 * Math.PI / 180, el = Math.max(5, 24 * Math.sin(Math.PI * (hour - 6.6) / 10.4)) * Math.PI / 180;
  return new THREE.Vector3(-Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).normalize(); }

// ---- small shared pictures ----------------------------------------------------------------------------------------------------------------
function softDot(size = 64, inner = 0.1) { const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d'), g = x.createRadialGradient(size / 2, size / 2, size * inner, size / 2, size / 2, size / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.5, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, size, size); const t = new THREE.CanvasTexture(c); return t; }
const DOT = softDot(64, 0.05), FLAKE = softDot(32, 0.25);

// instanced boxes: many small blocks of the same colour drawn at once (trees, fence posts, caps of snow)
class Inst { constructor() { this.m = new Map(); this.trees = []; this.tree = null; } add(key, x, y, z, w, h, d, ry = 0, rz = 0) { if (!this.m.has(key)) this.m.set(key, []); this.m.get(key).push([x, y, z, w, h, d, ry, rz]); if (this.tree) this.tree.parts.push({ key, i: this.m.get(key).length - 1 }); }
  // everything added by fn belongs to one tree, so that one tree can be moved by itself (RC-3, RC-7); the trees keep the order in which they are planted
  grow(x, y, z, fn) { this.tree = { n: this.trees.length, x, y, z, parts: [], bare: false }; fn(); if (this.tree.parts.length) this.trees.push(this.tree); this.tree = null; }
  build(parent, shadows = true) { const geo = new THREE.BoxGeometry(1, 1, 1), o = new THREE.Object3D(); for (const [key, list] of this.m) { const im = new THREE.InstancedMesh(geo, mat(key), list.length); list.forEach(([x, y, z, w, h, d, ry, rz], i) => { o.position.set(x, y, z); o.rotation.set(0, ry, rz); o.scale.set(w, h, d); o.updateMatrix(); im.setMatrixAt(i, o.matrix); });
    im.castShadow = shadows; im.receiveShadow = true; parent.add(im); im.userData.key = key; for (const tr of this.trees) for (const q of tr.parts) if (q.key === key) { q.im = im; q.m = new THREE.Matrix4(); im.getMatrixAt(q.i, q.m); } } } }
// one tree among the instanced boxes: lean() tilts it about its foot, drop() takes its snow away, asGroup() gives the same tree as a thing of its own
// for the shared toy answers (the boxes among the many are then out of sight until back() is called). at(im, i) finds the tree of a hit on one of the boxes
const SNOWY = ['#f3f6fc', '#f8fbff'];
function treesOf(inst) { const list = inst.trees, by = new Map(), none = new THREE.Matrix4().makeScale(0, 0, 0), a = new THREE.Matrix4(), b = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (const tr of list) for (const p of tr.parts) { p.snow = SNOWY.includes(p.key); if (!by.has(p.im)) by.set(p.im, new Map()); by.get(p.im).set(p.i, tr); }
  const put = (tr, f) => { for (const p of tr.parts) { p.im.setMatrixAt(p.i, tr.out || (p.snow && tr.bare) ? none : f ? f(p.m) : p.m); p.im.instanceMatrix.needsUpdate = true; } };
  return { list, at: (im, i) => (by.get(im) ? by.get(im).get(i) || null : null), near: (x, z, r) => list.filter((tr) => Math.hypot(tr.x - x, tr.z - z) <= r),
    lean(tr, rx, rz) { if (tr.out) return; if (!rx && !rz) { put(tr); return; } a.makeTranslation(-tr.x, -tr.y, -tr.z); b.makeTranslation(tr.x, tr.y, tr.z).multiply(new THREE.Matrix4().makeRotationFromQuaternion(q.setFromEuler(e.set(rx, 0, rz)))).multiply(a); put(tr, (m) => b.clone().multiply(m)); },
    drop(tr) { tr.bare = true; put(tr); }, reset() { for (const tr of list) if (tr.bare) { tr.bare = false; put(tr); } },
    asGroup(tr, parent) { const g = new THREE.Group(); g.position.set(tr.x, tr.y, tr.z); parent.add(g); for (const p of tr.parts) { if (p.snow && tr.bare) continue; const m = new THREE.Mesh(p.im.geometry, p.im.material); m.matrixAutoUpdate = false; m.matrix.makeTranslation(-tr.x, -tr.y, -tr.z).multiply(p.m); m.castShadow = true; m.receiveShadow = true; m.userData.snow = p.snow; m.raycast = () => {}; g.add(m); } tr.out = true; put(tr);
      return { g, back() { parent.remove(g); tr.out = false; put(tr); } }; } }; }

export function buildValley(s, o = {}) {
  const root = new THREE.Group(); s.g.add(root); const H = heightAt; let hour = o.hour ?? 10, colour = o.colour || COLOURS.teal;
  const inst = new Inst(), glows = {}, chimneys = [], toys = [], ticks = [];
  // a window material for each group of windows, so that a level can light them: dim blue-grey when nobody is warm, amber when they are
  const glowMat = (name) => { if (!glows[name]) glows[name] = { m: new THREE.MeshBasicMaterial({ color: '#4a5670' }), k: 0, want: 0 }; return glows[name].m; };
  // ---- the land ----
  const N = 2, W = 300, D = 260, nx = W / N, nz = D / N, geo = new THREE.PlaneGeometry(W, D, nx, nz); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, 8); const p = geo.attributes.position, cols = [];
  const roadNear = (x, z) => { let d = Infinity; for (const r of Object.values(ROADS)) d = Math.min(d, lineDist(x, z, r.pts) - r.w / 2); return d; };
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), h = H(x, z); p.setY(i, h);
    // the snow is never one flat white: a little cream on the rises, a little blue in the hollows, packed snow on the roads, and grey shingle by the water
    const n = hash(Math.round(x * 2), Math.round(z * 2)), up = Math.max(0, Math.min(1, (h - 1) / 6)), rd = roadNear(x, z), wet = h < WATER + 0.25;
    let c = C('#f4f7fd').lerp(C('#fdf8f2'), up * 0.5).lerp(C('#e6edf8'), Math.max(0, -h) * 0.25 + n * 0.08);
    if (rd < 0.3) c.lerp(C('#d9dfea'), 0.75 * Math.min(1, (0.3 - rd) / 0.8 + 0.4)); if (wet) c.lerp(C('#9aa6b4'), 0.6);
    cols.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); geo.computeVertexNormals();
  const snowGround = new THREE.MeshLambertMaterial({ vertexColors: true }); const land = new THREE.Mesh(geo, snowGround); land.receiveShadow = true; root.add(land);
  // far land beyond the edge, so that no camera sees the end of the world
  const farRing = new THREE.Mesh(new THREE.RingGeometry(128, 800, 64, 1), mat('#eef2fa')); farRing.rotation.x = -Math.PI / 2; farRing.position.set(0, 0.6, 8); root.add(farRing);
  // low white hills on the far horizon, paler and bluer with distance through the haze
  for (let i = 0; i < 26; i++) { const a = -Math.PI * 0.95 + i / 26 * Math.PI * 1.25, r = 270 + hash(i, 3) * 90, hh = 8 + hash(i, 5) * 12; const hl = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat(i % 3 ? '#e8eef8' : '#dfe7f4')); hl.scale.set(40 + hash(i, 7) * 50, hh, 30 + hash(i, 9) * 30); hl.position.set(Math.cos(a) * r, 2, Math.sin(a) * r); root.add(hl); }
  // ---- water: the river, the sea, the brook and the frozen pond ----
  const waterM = new THREE.MeshLambertMaterial({ color: '#4d6c8c' }); const sea = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), waterM); sea.rotation.x = -Math.PI / 2; sea.position.set(60, WATER, 60); sea.receiveShadow = true; root.add(sea);
  const ice = new THREE.Mesh(new THREE.CircleGeometry(PLACES.millPond.r + 0.8, 40), new THREE.MeshLambertMaterial({ color: '#e4eef8' })); ice.rotation.x = -Math.PI / 2; ice.position.set(PLACES.millPond.x, WATER - 0.33, PLACES.millPond.z); ice.receiveShadow = true; root.add(ice);
  // floes of ice along the river's edges
  for (let i = 0; i < 60; i++) { const z = -60 + i * 2.1, side = i % 2 ? PLACES.river.x0 + 0.2 : PLACES.river.x1 - 0.2; if (seaK(side, z) > 0.5) continue; inst.add('#e8f0f8', side + (i % 2 ? 1 : -1) * hash(i, 2) * 1.2, WATER + 0.02, z, 1.2 + hash(i, 4) * 1.6, 0.12, 1.4 + hash(i, 6), hash(i, 8)); }
  // ---- the roads: pale grooves of packed snow, with low banks of ploughed snow at their sides ----
  const deck = 1.6, onBridge = (x, z) => x > PLACES.bridge.x - 8 && x < PLACES.bridge.x + 8 && Math.abs(z - PLACES.bridge.z) < 3;
  const roadY = (x, z) => (onBridge(x, z) ? Math.max(H(x, z), deck + (1 - Math.abs(x - PLACES.bridge.x) / 8) * 0.9) : H(x, z));
  const roadM = new THREE.MeshLambertMaterial({ color: '#dde3ee' });
  for (const r of Object.values(ROADS)) { const pts = []; for (let i = 0; i < r.pts.length - 1; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.max(2, Math.ceil(L / 1.2)); for (let k = 0; k < n; k++) pts.push([ax + (bx - ax) * k / n, az + (bz - az) * k / n]); } pts.push(r.pts[r.pts.length - 1]);
    const vs = [], idx = []; pts.forEach(([x, z], i) => { const [px, pz] = pts[Math.max(0, i - 1)], [qx, qz] = pts[Math.min(pts.length - 1, i + 1)], dx = qx - px, dz = qz - pz, l = Math.hypot(dx, dz) || 1, nx2 = -dz / l * r.w / 2, nz2 = dx / l * r.w / 2;
      vs.push(x + nx2, roadY(x + nx2, z + nz2) + 0.05, z + nz2, x - nx2, roadY(x - nx2, z - nz2) + 0.05, z - nz2); if (i) idx.push((i - 1) * 2, (i - 1) * 2 + 1, i * 2, (i - 1) * 2 + 1, i * 2 + 1, i * 2);
      if (i % 3 === 0) for (const s2 of [1, -1]) inst.add('#eef2fa', x + nx2 * s2 * 1.18, roadY(x + nx2 * s2 * 1.18, z + nz2 * s2 * 1.18) + 0.12, z + nz2 * s2 * 1.18, 1.4, 0.36, 0.5, Math.atan2(dx, dz)); });
    const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', new THREE.Float32BufferAttribute(vs, 3)); g2.setIndex(idx); g2.computeVertexNormals(); const m = new THREE.Mesh(g2, roadM); m.receiveShadow = true; root.add(m); }
  // ---- the bridge over the river: stone arches and parapets ----
  const br = new THREE.Group(); br.position.set(PLACES.bridge.x, 0, PLACES.bridge.z); root.add(br); const stone = mat('#a8a4a0'), stoneD = mat('#8a8680');
  for (let i = -3; i <= 3; i++) { const x = i * 2.2, y = deck + (1 - Math.abs(x) / 8) * 0.9; box(br, x, y - 0.4, 0, 2.3, 0.5, 3.8, null, stone); for (const s2 of [-1, 1]) { box(br, x, y + 0.35, s2 * 1.95, 2.3, 0.7, 0.35, null, stoneD); box(br, x, y + 0.78, s2 * 1.95, 2.3, 0.18, 0.5, SNOW); } }
  for (const x of [-4.4, 0, 4.4]) { box(br, x, (WATER + deck) / 2 - 0.4, 0, 1.2, deck - WATER + 0.2, 3.4, null, stoneD); }
  // ---- trees: dark firs with snow on every tier, russet larches, and bare trees with snow along their branches ----
  const fir = (x, z, k = 1, larch = false) => inst.grow(x, H(x, z), z, () => firParts(x, z, k, larch)), bare = (x, z, k = 1) => inst.grow(x, H(x, z), z, () => bareParts(x, z, k));
  const firParts = (x, z, k, larch) => { const y = H(x, z); if (y < WATER + 0.3) return; const ry = hash(x, z) * 3, g1 = larch ? '#8a5a36' : (hash(z, x) > 0.5 ? '#244e3e' : '#2c5a46'), trunk = '#5a3e2a';
    inst.add(trunk, x, y + 0.45 * k, z, 0.34 * k, 0.9 * k, 0.34 * k, ry);
    [[2.5, 1.0, 0.75], [1.9, 0.95, 1.6], [1.3, 0.85, 2.4], [0.7, 0.7, 3.1]].forEach(([w, h, yy], i) => { const ww = w * k * (larch ? 0.86 : 1); inst.add(g1, x, y + (yy + h / 2) * k, z, ww, h * k, ww, ry + i * 0.4); inst.add(SNOW, x, y + (yy + h) * k + 0.07, z, ww * 0.92, 0.2 * k, ww * 0.92, ry + i * 0.4); if (!larch && i < 2) inst.add('#f8fbff', x + ww * 0.36, y + (yy + h * 0.55) * k, z, ww * 0.3, 0.16 * k, ww * 0.5, ry + i * 0.4); }); };
  const bareParts = (x, z, k) => { const y = H(x, z), ry = hash(x, z) * 3; inst.add('#6a4a32', x, y + 1.1 * k, z, 0.3 * k, 2.2 * k, 0.3 * k, ry); for (let i = 0; i < 4; i++) { const a = ry + i * 1.57, l = (0.9 + hash(i, x) * 0.4) * k; inst.add('#6a4a32', x + Math.sin(a) * l * 0.45, y + (1.9 + i * 0.25) * k, z + Math.cos(a) * l * 0.45, 0.16 * k, 0.16 * k, l, a, 0.6); inst.add(SNOW, x + Math.sin(a) * l * 0.45, y + (2.0 + i * 0.25) * k, z + Math.cos(a) * l * 0.45, 0.2 * k, 0.08 * k, l * 0.8, a, 0.6); } };
  const lw = PLACES.larchWood, clear = (x, z) => Math.hypot(x - PLACES.carPark.x, z - PLACES.carPark.z) < 8 || Math.hypot(x - PLACES.heronHut.x, z - PLACES.heronHut.z) < 5.5 || Math.hypot(x - PLACES.firStand.x, z - PLACES.firStand.z) < 4.5 || lineDist(x, z, BROOK) < 2.4 || roadNear(x, z) < 1.5;
  for (let gx = -96; gx < -18; gx += 3.1) for (let gz = 12; gz < 92; gz += 3.1) { const x = gx + (hash(gx, gz) - 0.5) * 2.4, z = gz + (hash(gz, gx) - 0.5) * 2.4; if (x > -21 && z < 18) continue; if (clear(x, z) || H(x, z) < WATER + 0.4 || seaK(x, z) > 0.1) continue; if (x > lw.x + lw.w / 2 + 2 && hash(x, 1) > 0.3) continue; fir(x, z, 0.85 + hash(x, z) * 0.5, hash(z, 3) > 0.62); }
  // the Fir Stand: a close ring of tall firs where the deer shelter
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; fir(PLACES.firStand.x + Math.cos(a) * 3.2, PLACES.firStand.z + Math.sin(a) * 3.2, 1.45); }
  // trees round the valley: behind the station, along the lanes, round Pine Row, by the brook, and the orchard
  const scatter = [[-6, -12], [-2, -14], [14, -12], [18, -2], [-30, -20], [-36, -12], [-40, -2], [-44, 8], [-8, 8], [10, 18], [30, -20], [36, -26], [40, 14], [16, 40], [24, 44], [-12, -28], [-4, -30], [6, -26], [-26, -30], [38, -8], [-34, 20], [-16, 14], [2, 36], [10, 40]];
  scatter.forEach(([x, z], i) => (i % 3 ? fir(x, z, 0.9 + hash(i, 2) * 0.4) : bare(x, z, 1 + hash(i, 1) * 0.3)));
  for (let i = 0; i < 12; i++) bare(PLACES.farm.x - 8 + (i % 4) * 4.2, PLACES.farm.z + 8 + Math.floor(i / 4) * 3.6, 0.75);
  for (let i = 0; i < 9; i++) bare(-58 + i * 5, -40 + (i % 2) * 4, 1.1);
  // hedgerows: low dark lines under snow that give the fields their shape
  const hedge = (pts) => { for (let i = 0; i < pts.length - 1; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 1.4); for (let k = 0; k < n; k++) { const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n, y = H(x, z); if (y < WATER + 0.3) continue; const a = Math.atan2(bx - ax, bz - az); inst.add('#2f4a38', x, y + 0.45, z, 0.9, 0.9, 1.55, a); inst.add(SNOW, x, y + 0.98, z, 0.95, 0.24, 1.5, a); } } };
  hedge([[18, -40], [18, -10]]); hedge([[24, -40], [24, -14]]); hedge([[-20, -24], [10, -24]]); hedge([[-24, 20], [-24, 44]]); hedge([[24, 20], [40, 20], [40, 38]]); hedge([[-6, 32], [14, 32]]); hedge([[28, 6], [38, 6]]); hedge([[-40, -16], [-14, -16]]);
  // fences along the lanes: posts with snow caps
  const fence = (pts) => { for (let i = 0; i < pts.length - 1; i++) { const [ax, az] = pts[i], [bx, bz] = pts[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.ceil(L / 2.2); for (let k = 0; k <= n; k++) { const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n, y = H(x, z); inst.add('#6a5040', x, y + 0.55, z, 0.16, 1.1, 0.16); inst.add(SNOW, x, y + 1.15, z, 0.24, 0.12, 0.24); } inst.add('#7a5a44', (ax + bx) / 2, H((ax + bx) / 2, (az + bz) / 2) + 0.8, (az + bz) / 2, 0.06, 0.08, L, Math.atan2(bx - ax, bz - az)); } };
  fence([[24, 0.8], [36, 0.8]]); fence([[-20, -11], [-2, -11]]); fence([[0, 12.6], [16, 12.6]]); fence([[-20, 12.2], [-4, 12.2]]);

  // ---- buildings: block houses with stepped roofs capped in snow, warm or dim windows, and chimneys that give off steam ----
  // house(x, z, { w, d, h, wall, roof, rot, glow, door, win, chimney, steps }) builds one; it gives back its group
  const house = (x, z, q = {}) => { const g = new THREE.Group(), y = q.y ?? H(x, z); g.position.set(x, y, z); g.rotation.y = q.rot || 0; root.add(g); const w = q.w || 4, d = q.d || 3.6, h = q.h || 2.6, gm = glowMat(q.glow || 'homes');
    box(g, 0, -0.8, 0, w + 0.2, 1.6, d + 0.2, '#8a8478'); box(g, 0, h / 2, 0, w, h, d, null, mat(q.wall || '#efe6d4'));
    const steps = q.steps ?? 3; for (let i = 0; i < steps; i++) { const ww = w + 0.5 - i * (w * 0.16), dd = d + 0.5 - i * (d * 0.3), yy = h + i * 0.42; box(g, 0, yy + 0.2, 0, ww, 0.4, dd, null, mat(q.roof || '#4a5266')); const sn = box(g, 0, yy + 0.43, 0, ww - 0.06, 0.18, dd - 0.06, null, SNOWM()); sn.castShadow = i === steps - 1; box(g, 0, yy + 0.32, dd / 2 - 0.02, ww - 0.1, 0.12, 0.12, '#f8fbff').castShadow = false; }
    box(g, 0, h + steps * 0.42 + 0.18, 0, w * 0.4, 0.26, d * 0.08 + 0.3, null, SNOWM());
    const nW = q.win ?? Math.max(1, Math.round(w / 1.6)); for (const side of [1, -1]) for (let i = 0; i < nW; i++) { const wx = -w / 2 + w * (i + 0.5) / nW; if (side === 1 && q.door !== false && i === Math.floor(nW / 2) && nW > 1 && !q.doorSide) continue;
      box(g, wx, h * 0.55, side * (d / 2 + 0.02), 0.82, 0.92, 0.06, '#f4f2ec'); const pane = box(g, wx, h * 0.55, side * (d / 2 + 0.06), 0.62, 0.72, 0.04, null, gm); pane.castShadow = false; box(g, wx, h * 0.55 - 0.48, side * (d / 2 + 0.12), 0.9, 0.12, 0.2, null, SNOWM()).castShadow = false; }
    if (q.door !== false) { const dx = nW > 1 ? -w / 2 + w * (Math.floor(nW / 2) + 0.5) / nW : w * 0.3; box(g, dx, 0.95, d / 2 + 0.04, 0.8, 1.9, 0.08, q.door || '#3a6a5a'); box(g, dx, 2.0, d / 2 + 0.3, 1.1, 0.12, 0.6, '#4a5266'); box(g, dx, 2.1, d / 2 + 0.3, 1.1, 0.12, 0.6, null, SNOWM()); }
    if (q.chimney !== false) { const cx = w * 0.32, cy = h + steps * 0.42; box(g, cx, cy + 0.4, -d * 0.15, 0.5, 1.2, 0.5, '#8a5a4a'); box(g, cx, cy + 1.06, -d * 0.15, 0.6, 0.14, 0.6, null, SNOWM()); chimneys.push({ g, local: new THREE.Vector3(cx, cy + 1.2, -d * 0.15), on: q.steam !== false, rate: q.steamRate || 1 }); }
    toys.push({ obj: g, kind: 'house', glow: q.glow }); return g; };
  // Pine Row: six cottages along Hillside Lane, numbers 1 to 11; Mr Ade at number 3, and the hen house behind number 9
  const pr = PLACES.pineRow, prCols = ['#efe6d4', '#9fb89a', '#9ab4d0', '#e0a4a0', '#b4a4cc', '#d08a6a'], pine = [];
  for (let i = 0; i < 6; i++) pine.push(house(pr.x - 7.4 + i * 2.95, pr.z - 0.6, { w: 2.5, d: 3.0, h: 2.3, wall: prCols[i], roof: '#4a5266', glow: i === 1 ? 'ade' : i === 4 ? 'pop' : 'pineRow', win: 1, door: ['#3a6a5a', '#8a3a3a', '#3a4a8a', '#5a3a6a', '#3a6a5a', '#6a4a2a'][i] }));
  const hen = new THREE.Group(); hen.position.set(PLACES.henHouse.x, H(PLACES.henHouse.x, PLACES.henHouse.z), PLACES.henHouse.z); root.add(hen); box(hen, 0, 0.6, 0, 1.6, 1.2, 1.2, '#a8703a'); box(hen, 0, 1.3, 0, 1.9, 0.2, 1.5, '#5a4a3a'); box(hen, 0, 1.45, 0, 1.8, 0.16, 1.4, null, SNOWM()); box(hen, 0.4, 0.5, 0.62, 0.42, 0.72, 0.04, '#7a4a2a'); const henWin = box(hen, -0.4, 0.8, 0.62, 0.3, 0.24, 0.04, null, glowMat('hens')); henWin.castShadow = false;
  // Brook House: a long low home with a glass lounge at its east end
  const bh = PLACES.brookHouse, brook = house(bh.x - 2, bh.z, { w: 9, d: 4.2, h: 2.6, wall: '#e8dcc8', roof: '#5a5f72', glow: 'brook', win: 5, door: '#3a5a8a', steps: 2 });
  const lounge = new THREE.Group(); lounge.position.set(bh.x + 4.2, H(bh.x + 4.2, bh.z), bh.z); root.add(lounge); const lg = new THREE.MeshLambertMaterial({ color: '#cfe4f4', transparent: true, opacity: 0.35, depthWrite: false });
  box(lounge, 0, -0.6, 0, 3.8, 1.2, 4.4, '#8a8478'); box(lounge, 0, 1.2, 0, 3.4, 2.3, 4.0, null, lg).castShadow = false; const loungeGlow = box(lounge, 0, 1.1, 0, 3.2, 2.1, 3.8, null, glowMat('lounge')); loungeGlow.castShadow = false; loungeGlow.material.transparent = true; loungeGlow.material.opacity = 0.45;
  for (const x of [-1.7, -0.6, 0.6, 1.7]) box(lounge, x, 1.2, 2.0, 0.1, 2.4, 0.1, '#f4f2ec'); for (const z of [-2, -0.7, 0.7, 2]) box(lounge, 1.7, 1.2, z, 0.1, 2.4, 0.1, '#f4f2ec'); box(lounge, 0, 2.44, 0, 3.7, 0.16, 4.3, '#f4f2ec'); box(lounge, 0, 2.6, 0, 3.6, 0.2, 4.2, null, SNOWM());
  // the school hall, the Health Hut and the bakery at the edge of Eco Town
  const sh = PLACES.schoolHall; house(sh.x, sh.z, { w: 8, d: 5.4, h: 3.6, wall: '#b8644a', roof: '#4a5266', glow: 'school', win: 4, door: '#2a4a6a', rot: Math.PI / 2 });
  const bellT = new THREE.Group(); bellT.position.set(sh.x, H(sh.x, sh.z) + 5.2, sh.z); root.add(bellT); box(bellT, 0, 0.5, 0, 0.9, 1.0, 0.9, '#f4f2ec'); box(bellT, 0, 1.1, 0, 1.1, 0.2, 1.1, '#4a5266'); box(bellT, 0, 1.25, 0, 1.0, 0.14, 1.0, null, SNOWM());
  const hh = PLACES.healthHut; house(hh.x, hh.z, { w: 3.6, d: 3.0, h: 2.4, wall: '#f4f4f0', roof: '#4a6a7a', glow: 'health', win: 2, door: '#2a8a7a' });
  const bk = PLACES.bakery, bakery = house(bk.x, bk.z, { w: 4.4, d: 3.6, h: 3.0, wall: '#e0a87a', roof: '#6a3a3a', glow: 'bakery', win: 2, door: '#5a2a2a', steamRate: 1.6 });
  box(bakery, 0, 2.3, 2.1, 3.6, 0.1, 1.0, '#c84a4a'); box(bakery, 0, 2.38, 2.1, 3.6, 0.1, 1.0, null, SNOWM());
  // Eco Town's roofs along the north edge: a row of small houses in the town's own bright colours
  const ecoCols = ['#c86a5a', '#5a8ac8', '#5aa06a', '#e0a4a0', '#9fb89a', '#b4a4cc', '#d08a6a'];
  for (let i = 0; i < 18; i++) { const x = -34 + i * 5.2 + (hash(i, 1) - 0.5) * 1.5, z = -42 - (i % 3) * 5.4 - hash(i, 2) * 2; if (Math.abs(x - 21) < 3) continue; house(x, z, { w: 3.6 + hash(i, 3), d: 3.2, h: 2.4 + hash(i, 4) * 1.2, wall: ecoCols[i % 7], roof: ['#4a5266', '#6a3a3a', '#3a5a4a'][i % 3], glow: 'eco', win: 2 }); }
  // the Old Mill with its wheel, by Mill Pond, and the warm drain where steam rises beside a heron
  const ml = PLACES.mill, mill = house(ml.x, ml.z, { w: 4.4, d: 4.0, h: 3.4, wall: '#a8a49a', roof: '#4a5266', glow: 'mill', win: 2, rot: 0.2, door: '#6a4a2a' });
  const wheel = new THREE.Group(); wheel.position.set(ml.x + 2.7, H(ml.x, ml.z) + 1.3, ml.z + 0.6); wheel.rotation.y = 0.2; root.add(wheel); const wr = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.14, 6, 18), mat('#6a4a32')); wr.rotation.y = Math.PI / 2; wheel.add(wr); for (let i = 0; i < 8; i++) { const sp = box(wheel, 0, 0, 0, 0.12, 2.8, 0.14, '#6a4a32'); sp.rotation.x = i * Math.PI / 8; } box(wheel, 0, 1.45, 0, 0.5, 0.12, 0.5, null, SNOWM());
  const dr = PLACES.millDrain, drain = new THREE.Group(); drain.position.set(dr.x, H(dr.x, dr.z), dr.z); root.add(drain); const pipe = cyl(drain, 0, 0.4, -0.8, 0.32, 0.32, 1.8, 14, '#5a6070'); pipe.rotation.x = Math.PI / 2; box(drain, 0, 0.9, -1.5, 1.4, 0.8, 0.6, '#8a8478'); box(drain, 0, 1.36, -1.5, 1.5, 0.16, 0.7, null, SNOWM());
  const warm = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 5), new THREE.MeshLambertMaterial({ color: '#6a8aa8' })); warm.rotation.x = -Math.PI / 2; warm.position.set(0, 0.06, 1.8); drain.add(warm); chimneys.push({ g: drain, local: new THREE.Vector3(0, 0.3, 0.6), on: true, rate: 1.4, low: true });
  // the cricket pavilion, Heron Hut in the wood and Mrs Pell's hut on the bridge hill
  const pv = PLACES.pavilion; const pav = house(pv.x, pv.z, { w: 4.2, d: 2.8, h: 2.4, wall: '#f2efe6', roof: '#2e7a5a', glow: 'pavilion', win: 2, door: '#2e7a5a', chimney: false, steps: 2 }); for (const x of [-1.9, -0.6, 0.6, 1.9]) box(pav, x, 1.1, 2.0, 0.14, 2.2, 0.14, '#f2efe6'); box(pav, 0, 2.3, 1.9, 4.4, 0.14, 1.2, '#2e7a5a'); box(pav, 0, 2.42, 1.9, 4.3, 0.14, 1.1, null, SNOWM());
  const hn = PLACES.heronHut; house(hn.x, hn.z, { w: 3.2, d: 2.8, h: 2.2, wall: '#7a5236', roof: '#3a3a40', glow: 'heron', win: 1, door: '#4a2a1a', rot: 0.5 });
  const kp = PLACES.keeperHut; house(kp.x, kp.z, { w: 2.4, d: 2.2, h: 2.1, wall: '#2a5a8a', roof: '#3a3a40', glow: 'keeper', win: 1, door: '#c84a4a', rot: 0 });
  // Orchard Farm: the farmhouse, the long sheep barn with its heavy roof of snow, the yard shelter and the sheep
  const fm = PLACES.farm; house(fm.x + 4, fm.z + 3.5, { w: 4.2, d: 3.4, h: 2.8, wall: '#efe6d4', roof: '#6a3a3a', glow: 'farm', win: 2 });
  const barn = house(fm.x - 2, fm.z - 2.5, { w: 10, d: 4.6, h: 3.2, wall: '#a84a3a', roof: '#4a4a52', glow: 'barn', win: 3, door: '#6a2a2a', chimney: false });
  box(barn, 0, 4.6, 0, 9.6, 0.5, 3.4, null, SNOWM());
  const shelter = new THREE.Group(); shelter.position.set(fm.x - 4, H(fm.x - 4, fm.z + 4), fm.z + 4); root.add(shelter); for (const [x, z] of [[-2, -1.4], [2, -1.4], [-2, 1.4], [2, 1.4]]) box(shelter, x, 1.0, z, 0.18, 2.0, 0.18, '#6a4a32'); box(shelter, 0, 2.05, 0, 4.6, 0.14, 3.4, '#5a4a3a'); box(shelter, 0, 2.2, 0, 4.5, 0.18, 3.3, null, SNOWM()); box(shelter, 0, 1.0, -1.5, 4.4, 2.0, 0.12, '#7a5a3a');
  const sheep = []; for (let i = 0; i < 20; i++) { const sg = new THREE.Group(); const x = -1.6 + (i % 5) * 0.8, z = -1.0 + Math.floor(i / 5) * 0.6; sg.position.set(x, 0, z); sg.rotation.y = hash(i, 4) * 6; shelter.add(sg); box(sg, 0, 0.36, 0, 0.42, 0.34, 0.6, '#f4efe4'); box(sg, 0, 0.42, 0.34, 0.2, 0.22, 0.2, '#2a2a30'); for (const [lx, lz] of [[-0.12, 0.2], [0.12, 0.2], [-0.12, -0.2], [0.12, -0.2]]) box(sg, lx, 0.1, lz, 0.07, 0.2, 0.07, '#2a2a30'); sheep.push(sg); }
  // the allotments: plots under snow, two sheds, a glasshouse, a steaming compost heap and three scarecrows in old coats and hats
  const al = PLACES.allotments; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const x = al.x - 4.5 + i * 3, z = al.z - 2 + j * 2; inst.add('#e8eef8', x, H(x, z) + 0.18, z, 2.4, 0.36, 0.7); inst.add('#6a5040', x - 1.3, H(x, z) + 0.3, z, 0.08, 0.6, 0.08); }
  house(al.x + 6, al.z - 2.4, { w: 2.0, d: 1.6, h: 1.9, wall: '#5a7a4a', roof: '#3a3a40', glow: 'shed', win: 1, chimney: false, steps: 1 }); house(al.x - 7, al.z + 2.4, { w: 1.8, d: 1.6, h: 1.8, wall: '#7a5a8a', roof: '#3a3a40', glow: 'shed', win: 1, chimney: false, steps: 1 });
  const gh = new THREE.Group(); gh.position.set(al.x + 5.6, H(al.x + 5.6, al.z + 2.2), al.z + 2.2); root.add(gh); box(gh, 0, 0.9, 0, 2.4, 1.8, 1.6, null, lg).castShadow = false; for (const x of [-1.2, -0.4, 0.4, 1.2]) box(gh, x, 0.9, 0.8, 0.06, 1.8, 0.06, '#f4f2ec'); box(gh, 0, 1.86, 0, 2.5, 0.12, 1.7, null, SNOWM());
  const compost = new THREE.Group(); compost.position.set(al.x - 2, H(al.x - 2, al.z + 3.4), al.z + 3.4); root.add(compost); box(compost, 0, 0.35, 0, 1.8, 0.7, 1.4, '#5a3e2a'); box(compost, 0, 0.8, 0, 1.2, 0.3, 0.9, '#6a4a32'); for (const s2 of [-1, 1]) box(compost, s2 * 1.0, 0.5, 0, 0.1, 1.0, 1.6, '#7a5a44'); chimneys.push({ g: compost, local: new THREE.Vector3(0, 1.0, 0), on: true, rate: 1.2, low: true });
  const scarecrows = []; for (let i = 0; i < 3; i++) { const sc = new THREE.Group(); const x = al.x - 1 + i * 1.6, z = al.z + 0.6 - (i % 2) * 0.7; sc.position.set(x, H(x, z), z); sc.rotation.y = 0.3 - i * 0.3; root.add(sc); box(sc, 0, 0.9, 0, 0.1, 1.8, 0.1, '#7a5a44'); box(sc, 0, 1.45, 0, 1.3, 0.1, 0.1, '#7a5a44');
    box(sc, 0, 1.3, 0, 0.6, 0.8, 0.34, ['#6a5a3a', '#4a5a6a', '#7a3a3a'][i]); for (const s2 of [-1, 1]) box(sc, s2 * 0.5, 1.42, 0, 0.42, 0.22, 0.26, ['#6a5a3a', '#4a5a6a', '#7a3a3a'][i]); box(sc, 0, 1.96, 0, 0.42, 0.42, 0.38, '#d8c49a'); for (const s2 of [-1, 1]) box(sc, s2 * 0.09, 2.0, 0.2, 0.06, 0.06, 0.02, '#3a2a1a');
    box(sc, 0, 2.24, 0, 0.7, 0.06, 0.6, '#3a3a2a'); box(sc, 0, 2.38, 0, 0.42, 0.24, 0.38, '#3a3a2a'); box(sc, 0, 2.52, 0, 0.44, 0.06, 0.4, null, SNOWM()); scarecrows.push(sc); toys.push({ obj: sc, kind: 'scarecrow' }); }
  const robin = new THREE.Group(); robin.position.set(0, 2.56, 0.05); scarecrows[0].add(robin); box(robin, 0, 0.08, 0, 0.14, 0.14, 0.2, '#7a5a3a'); box(robin, 0, 0.08, 0.06, 0.12, 0.1, 0.06, '#e0602a'); box(robin, 0, 0.18, 0.08, 0.1, 0.1, 0.1, '#7a5a3a');
  // the walkers' car park, with Grandma Bea's snowed-in car and a notice post
  const cp = PLACES.carPark, beaCar = new THREE.Group(); beaCar.position.set(cp.x + 1.6, H(cp.x, cp.z), cp.z - 2.2); beaCar.rotation.y = 1.4; root.add(beaCar); box(beaCar, 0, 0.55, 0, 1.7, 0.7, 3.4, '#4a7ab8'); box(beaCar, 0, 1.15, -0.2, 1.5, 0.55, 1.9, '#4a7ab8'); box(beaCar, 0, 1.15, -0.2, 1.52, 0.4, 1.7, null, mat('#9cc4e0')); box(beaCar, 0, 1.5, -0.2, 1.6, 0.25, 2.0, null, SNOWM()); box(beaCar, 0, 0.98, 1.1, 1.6, 0.16, 1.0, null, SNOWM()); for (const [x, z] of [[-0.8, 1.1], [0.8, 1.1], [-0.8, -1.1], [0.8, -1.1]]) { const w = cyl(beaCar, x, 0.3, z, 0.3, 0.3, 0.2, 12, '#24262c'); w.rotation.z = Math.PI / 2; }
  // Smart Port across the river: a quay, warehouses and three tall cranes on the eastern horizon
  for (let i = 0; i < 3; i++) { const cr = new THREE.Group(); cr.position.set(70 + i * 9, H(70, -14 + i * 12) , -14 + i * 12); root.add(cr); for (const [x, z] of [[-1.4, -1.4], [1.4, -1.4], [-1.4, 1.4], [1.4, 1.4]]) box(cr, x, 6, z, 0.4, 12, 0.4, '#3d6a9a'); box(cr, 0, 12.4, 0, 3.4, 1.2, 3.4, '#3d6a9a'); box(cr, -5, 13.4, 0, 16, 0.6, 0.8, '#3d6a9a'); box(cr, 3.2, 13.6, 0, 1.8, 1.0, 1.4, '#e8e4dc'); box(cr, -5, 13.8, 0, 15, 0.14, 0.7, null, SNOWM()); }
  for (let i = 0; i < 4; i++) house(64 + i * 7, -30 + i * 2, { w: 6, d: 4.4, h: 3.6, wall: ['#8a94a4', '#a85a4a', '#5a7a9a', '#6a8a6a'][i], roof: '#4a5266', glow: 'port', win: 2, chimney: false, steps: 1 });
  for (let i = 0; i < 10; i++) { const x = 60 + (i % 5) * 3.2, z = 6 + Math.floor(i / 5) * 3; box(root, x, H(x, z) + 0.75, z, 2.8, 1.5, 6, ['#c84a3a', '#3a6aa8', '#3a8a6a', '#2a9a9a', '#8a4a8a'][i % 5]); box(root, x, H(x, z) + 1.6, z, 2.8, 0.18, 6, SNOW); }
  // road lamps: posts along every road, whose lamps the evening lights one by one
  const lampM = new THREE.MeshBasicMaterial({ color: '#8a8a7a' }), lampPts = [];
  for (const [name, r] of Object.entries(ROADS)) { if (name === 'drive') continue; let acc = 0; for (let i = 0; i < r.pts.length - 1; i++) { const [ax, az] = r.pts[i], [bx, bz] = r.pts[i + 1], L = Math.hypot(bx - ax, bz - az); for (let d = (12 - acc % 12); d < L; d += 12) { const f = d / L, x = ax + (bx - ax) * f + (bz - az) / L * (r.w / 2 + 0.6), z = az + (bz - az) * f - (bx - ax) / L * (r.w / 2 + 0.6); if (H(x, z) < WATER + 0.3) continue; lampPts.push([x, roadY(x, z), z]); } acc += L; } }
  const lamps = lampPts.map(([x, y, z], i) => { const lp = new THREE.Group(); lp.position.set(x, y, z); root.add(lp); box(lp, 0, 1.6, 0, 0.14, 3.2, 0.14, '#2a2e38'); const head = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.3, 0.42), new THREE.MeshBasicMaterial({ color: '#5a5a5a' })); head.position.y = 3.3; lp.add(head); box(lp, 0, 3.5, 0, 0.56, 0.1, 0.56, '#2a2e38'); box(lp, 0, 3.6, 0, 0.5, 0.1, 0.5, null, SNOWM()); return { lp, head, k: 0, want: 0, order: i }; });
  // the five snow posts
  const posts = {}; for (const [n, [x, z]] of Object.entries(POSTS)) { posts[n] = post(root, +n); posts[n].at(x, H(x, z), z); }
  // a snowman on Mill Pond, hidden until a level shows him; he can wear a rescue hat or a plain scarf
  const snowman = new THREE.Group(); snowman.position.set(PLACES.millPond.x + 1.5, WATER - 0.3, PLACES.millPond.z - 1); root.add(snowman); cyl(snowman, 0, 0.6, 0, 0.7, 0.75, 1.2, 12, SNOW); cyl(snowman, 0, 1.55, 0, 0.5, 0.55, 0.9, 12, SNOW); cyl(snowman, 0, 2.25, 0, 0.34, 0.38, 0.6, 12, SNOW);
  box(snowman, 0, 2.3, 0.38, 0.08, 0.08, 0.3, '#e0702a'); for (const s2 of [-1, 1]) { box(snowman, s2 * 0.13, 2.42, 0.34, 0.07, 0.07, 0.04, '#1d2233'); const arm = box(snowman, s2 * 0.75, 1.65, 0, 0.9, 0.06, 0.06, '#5a3e2a'); arm.rotation.z = s2 * -0.4; }
  const smHat = new THREE.Group(); smHat.position.y = 2.6; snowman.add(smHat); const hatM = new THREE.MeshLambertMaterial({ color: '#3a3a40' }); box(smHat, 0, 0.06, 0, 0.7, 0.08, 0.7, null, hatM); box(smHat, 0, 0.3, 0, 0.46, 0.44, 0.46, null, hatM);
  const smScarf = new THREE.MeshLambertMaterial({ color: '#c84a3a' }); box(snowman, 0, 1.98, 0, 0.8, 0.14, 0.8, null, smScarf); box(snowman, 0.24, 1.7, 0.36, 0.16, 0.5, 0.06, null, smScarf); snowman.visible = false;
  // ---- the station ----
  const stY = H(STATION.at[0], STATION.at[1]); const station = buildStation(root, { colour }); station.root.position.set(STATION.at[0], stY, STATION.at[1]); if (o.open) station.open(true);
  const st = (x, y, z) => [x + STATION.at[0], y + stY, z + STATION.at[1]];
  // the world camera of each level, with the cameras inside the station turned from the station's frame into the world
  const cameras = {}; for (const [k, c] of Object.entries(CAMERAS)) cameras[k] = c.room ? { ...c, eye: st(...c.eye), at: st(...c.at) } : { ...c };
  // ---- the people, Maple and the machines ----
  const people = o.people === false ? {} : folk(root, o.people === true || o.people === undefined ? Object.keys(NAMED) : o.people, colour);
  for (const P of Object.values(people)) { P.root.visible = false; toys.push({ obj: P.root, kind: 'person', who: P }); }
  const maple = dog(root, colour); maple.root.visible = false; toys.push({ obj: maple.root, kind: 'dog', who: maple });
  const machines = { tally: tally(root, colour), scout: scout(root, colour), trundle: trundle(root, colour), plough: plough(root, colour), truck: truck(root, colour), van: van(root, colour), bus: bus(root, colour) };
  for (const m of Object.values(machines)) { m.root.visible = false; toys.push({ obj: m.root, kind: m.kind, who: m }); }
  // by default the three vehicles stand in their bays and Tally in the Call Room
  const inBay = () => { const b = STATION.rooms.bays; [['plough', 3.45], ['truck', 6.25], ['van', 8.9]].forEach(([n, x]) => { machines[n].at(...st(x, 0.04, -0.4)).face(0); machines[n].root.visible = true; }); }; inBay();
  for (const [n, p] of Object.entries(posts)) toys.push({ obj: p.root, kind: 'post', who: p });
  // ---- steam from chimneys, the compost and the drain ----
  const SN = 360, sPos = new Float32Array(SN * 3), sA = new Float32Array(SN), sS = new Float32Array(SN), sAge = new Float32Array(SN).map(() => Math.random() * 4), sSrc = new Int16Array(SN).map((_, i) => i % Math.max(1, chimneys.length));
  const sGeo = new THREE.BufferGeometry(); sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3)); sGeo.setAttribute('alpha', new THREE.BufferAttribute(sA, 1)); sGeo.setAttribute('size', new THREE.BufferAttribute(sS, 1));
  const steamM = new THREE.ShaderMaterial({ uniforms: { map: { value: DOT }, tint: { value: C('#f4f6fa') }, scale: { value: 300 } }, transparent: true, depthWrite: false,
    vertexShader: 'attribute float alpha; attribute float size; varying float va; uniform float scale; void main(){ va = alpha; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / -mv.z; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform sampler2D map; uniform vec3 tint; varying float va; void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(tint, t.a * va); }' });
  const steam = new THREE.Points(sGeo, steamM); steam.frustumCulled = false; root.add(steam); const wp = new THREE.Vector3();
  // ---- falling snow round the camera, and the sparkle of the low sun on the snow ----
  const FN = 5000, fPos = new Float32Array(FN * 3); for (let i = 0; i < FN; i++) { fPos[i * 3] = Math.random() * 60 - 30; fPos[i * 3 + 1] = Math.random() * 30; fPos[i * 3 + 2] = Math.random() * 60 - 30; }
  const fGeo = new THREE.BufferGeometry(); fGeo.setAttribute('position', new THREE.BufferAttribute(fPos, 3));
  const fallM = new THREE.ShaderMaterial({ uniforms: { map: { value: FLAKE }, t: { value: 0 }, k: { value: 0 }, centre: { value: new THREE.Vector3() }, tint: { value: C('#ffffff') }, size: { value: 1 } }, transparent: true, depthWrite: false,
    vertexShader: 'uniform float t; uniform vec3 centre; uniform float size; varying float vk; void main(){ vec3 p = position; p.y = mod(p.y - t * (0.9 + fract(position.x * 7.3) * 0.6), 30.0) - 6.0; p.x += sin(t * 0.7 + position.z) * 0.6; p.z += cos(t * 0.5 + position.x) * 0.5; vec3 w = vec3(centre.x + mod(p.x - centre.x + 30.0, 60.0) - 30.0, centre.y + p.y, centre.z + mod(p.z - centre.z + 30.0, 60.0) - 30.0); vec4 mv = modelViewMatrix * vec4(w, 1.0); gl_PointSize = size * (2.0 + fract(position.z * 3.1) * 3.0) * 26.0 / -mv.z; vk = clamp((-mv.z - 3.0) / 5.0, 0.0, 1.0); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform sampler2D map; uniform float k; uniform vec3 tint; varying float vk; void main(){ vec4 c = texture2D(map, gl_PointCoord); gl_FragColor = vec4(tint, c.a * k * vk); }' });
  const fall = new THREE.Points(fGeo, fallM); fall.frustumCulled = false; root.add(fall);
  const KN = 6000, kPos = new Float32Array(KN * 3), kPh = new Float32Array(KN); let kc = 0; for (let i = 0; kc < KN && i < KN * 3; i++) { const x = Math.random() * 180 - 90, z = Math.random() * 150 - 60, y = H(x, z); if (y < WATER + 0.3) continue; kPos[kc * 3] = x; kPos[kc * 3 + 1] = y + 0.06; kPos[kc * 3 + 2] = z; kPh[kc] = Math.random() * 100; kc++; }
  const kGeo = new THREE.BufferGeometry(); kGeo.setAttribute('position', new THREE.BufferAttribute(kPos, 3)); kGeo.setAttribute('phase', new THREE.BufferAttribute(kPh, 1)); kGeo.setDrawRange(0, kc);
  const sparkM = new THREE.ShaderMaterial({ uniforms: { map: { value: FLAKE }, t: { value: 0 }, k: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'attribute float phase; uniform float t; varying float va; void main(){ va = pow(max(0.0, sin(t * (1.3 + fract(phase) * 2.0) + phase)), 24.0); vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = 3.0 + 120.0 / -mv.z; gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform sampler2D map; uniform float k; varying float va; void main(){ vec4 c = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vec3(1.6,1.55,1.4) * c.a * va * k, 1.0); }' });
  const sparkle = new THREE.Points(kGeo, sparkM); sparkle.frustumCulled = false; root.add(sparkle);
  // ---- the sky: a gradient behind everything, the stars and the moon ----
  const skyC = document.createElement('canvas'); skyC.width = 4; skyC.height = 256; const skyX = skyC.getContext('2d'); const skyT = new THREE.CanvasTexture(skyC); skyT.colorSpace = THREE.SRGBColorSpace; s.scene.background = skyT;
  const stN = 900, stPos = new Float32Array(stN * 3); for (let i = 0; i < stN; i++) { const a = Math.random() * Math.PI * 2, e = 0.08 + Math.random() * 1.4, r = 380; stPos[i * 3] = Math.cos(a) * Math.cos(e) * r; stPos[i * 3 + 1] = Math.sin(e) * r; stPos[i * 3 + 2] = Math.sin(a) * Math.cos(e) * r; }
  const stGeo = new THREE.BufferGeometry(); stGeo.setAttribute('position', new THREE.BufferAttribute(stPos, 3)); const starM = new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false }); const stars = new THREE.Points(stGeo, starM); stars.frustumCulled = false; root.add(stars);
  const moonM = new THREE.SpriteMaterial({ map: DOT, color: new THREE.Color('#f4f0ff').multiplyScalar(1.8), transparent: true, opacity: 0, depthWrite: false, fog: false }); const moon = new THREE.Sprite(moonM); moon.scale.set(26, 26, 1); moon.position.set(140, 150, 230); root.add(moon);
  const moonDisc = new THREE.Sprite(new THREE.SpriteMaterial({ color: new THREE.Color('#fffaf0').multiplyScalar(2.2), transparent: true, opacity: 0, fog: false })); moonDisc.scale.set(9, 9, 1); moonDisc.position.copy(moon.position); root.add(moonDisc);
  inst.build(root); const trees = treesOf(inst);
  // ---- the light of an hour ----
  const sun = s.sun, hemi = s.hemi; let centre = o.centre ? [...o.centre] : [0, 0], half = o.shadowHalf ?? 70, snowfall = o.snowfall ?? 0, hazeScale = o.haze ?? 1;
  const setShadow = () => { sun.shadow.camera.left = -half; sun.shadow.camera.right = half; sun.shadow.camera.top = half; sun.shadow.camera.bottom = -half; sun.shadow.camera.near = 1; sun.shadow.camera.far = 400; sun.shadow.camera.updateProjectionMatrix(); sun.shadow.bias = -0.0004; sun.shadow.normalBias = half > 40 ? 0.08 : 0.03; };
  let look = null; const setHour = (h) => { hour = h; look = valleyLook(h); const d = sunDir(h), cy = H(centre[0], centre[1]); sun.position.set(centre[0] + d.x * 120, cy + d.y * 120, centre[1] + d.z * 120); sun.target.position.set(centre[0], cy, centre[1]); sun.target.updateMatrixWorld(); setShadow();
    sun.color.copy(look.sunColour); sun.intensity = look.sunPower; hemi.color.copy(look.skyLight); hemi.groundColor.copy(look.groundLight); hemi.intensity = look.lightPower;
    if (!s.scene.fog) s.scene.fog = new THREE.FogExp2(look.haze, look.hazeK); s.scene.fog.color.copy(look.haze); s.scene.fog.density = look.hazeK * hazeScale;
    const gr = skyX.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#' + look.top.getHexString()); gr.addColorStop(0.42, '#' + look.mid.getHexString()); gr.addColorStop(0.72, '#' + look.hor.getHexString()); gr.addColorStop(1, '#' + look.haze.getHexString()); skyX.fillStyle = gr; skyX.fillRect(0, 0, 4, 256); skyT.needsUpdate = true;
    snowGround.color.copy(look.snow); starM.opacity = look.stars; moonM.opacity = look.stars * 0.55; moonDisc.material.opacity = look.stars; sparkM.uniforms.k.value = look.sparkle; waterM.color.set('#4d6c8c').lerp(C('#1e2c54'), look.night);
    steamM.uniforms.tint.value.set('#f4f6fa').lerp(C('#9aa6cc'), look.night * 0.8); fallM.uniforms.tint.value.set('#ffffff').lerp(C('#dfe6ff'), look.night);
    station.night(look.night); station.lights(0.35 + look.night * 0.9); station.setTime(h); s.bloom = 0.42 + look.night * 0.4; };
  // ---- the windows, the lamps and the crew's colour ----
  const light = (name, k, now = false) => { const gl = glows[name]; if (!gl) return; gl.want = k; if (now) gl.k = k; };
  // swell: a lit window is drawn larger and warmer, by k from 0 to 1 (Crisis Command's evening); light() says how bright it is, as before
  const swell = (name, k) => { const gl = glows[name]; if (!gl) return; if (!gl.panes) { gl.panes = []; root.traverse((m) => { if (m.isMesh && m.material === gl.m) gl.panes.push([m, m.scale.x, m.scale.y]); }); } gl.warm = k; for (const [m, x, y] of gl.panes) m.scale.set(x * (1 + 0.4 * k), y * (1 + 0.4 * k), m.scale.z); };
  const lightAll = (k, now = true) => { for (const n of Object.keys(glows)) light(n, k, now); };
  const setLamps = (k, now = true) => { for (const l of lamps) { l.want = k; if (now) l.k = k; } };
  const setColour = (hex) => { colour = hex; setStripes(hex); station.setColour(hex); for (const P of Object.values(people)) P.setScarf(hex); maple.setScarf(hex); };
  // the windows lit at the start of a level: o.lit, or the time of day (every home warm after the evening, only the bakery's at dawn)
  const startLit = o.lit || (hour < 7 ? { bakery: 1, keeper: 0.7 } : hour >= 17 ? Object.fromEntries(Object.keys(glows).map((k) => [k, 1])) : { bakery: 1, keeper: 1, school: 0.3, eco: 0.3, health: 0.6, port: 0.4 });
  for (const [k, v] of Object.entries(startLit)) light(k, v, true); setLamps(hour >= 16.8 || hour < 6.8 ? (hour >= 16.8 ? 1 : 0) : 0, true);
  setColour(colour); setHour(hour); setShadow();
  const ember = C('#ff9838'), warmest = C('#ffb050'), amber = C('#ffb050'), dim = C('#4a5670'), off = C('#5a5a5a');
  // ---- every picture ----
  const tick = (t, dt, camPos) => {
    for (const gl of Object.values(glows)) { gl.k += Math.max(-dt / 1.4, Math.min(dt / 1.4, gl.want - gl.k)); gl.m.color.copy(dim).lerp(gl.warm ? warmest.copy(amber).lerp(ember, gl.warm) : amber, gl.k).multiplyScalar(1 + gl.k * (1.3 + (look ? look.night : 0) * 0.9)); }
    for (const l of lamps) { l.k += Math.max(-dt / 0.8, Math.min(dt / 0.8, l.want - l.k)); l.head.material.color.copy(off).lerp(amber, l.k).multiplyScalar(1 + l.k * 2.2); }
    // steam: each puff rises from its chimney, drifts, grows and fades over four seconds
    for (let i = 0; i < SN; i++) { if (!chimneys.length) break; sAge[i] += dt; const ch = chimneys[sSrc[i]], life = 4.2; if (sAge[i] > life) { sAge[i] -= life; } const f = sAge[i] / life; ch.g.localToWorld(wp.copy(ch.local));
      sPos[i * 3] = wp.x + f * 1.6 + Math.sin(i + f * 4) * 0.2; sPos[i * 3 + 1] = wp.y + f * (ch.low ? 1.6 : 2.8); sPos[i * 3 + 2] = wp.z + Math.cos(i * 1.7) * 0.2 * f; sA[i] = ch.on ? Math.sin(Math.PI * Math.min(1, f * 1.2)) * 0.42 * (ch.low ? 1.3 : 1) * Math.min(2.2, ch.rate || 1) : 0; sS[i] = (0.5 + f * 1.8) * (ch.low ? 1.3 : 1); }
    sGeo.attributes.position.needsUpdate = true; sGeo.attributes.alpha.needsUpdate = true; sGeo.attributes.size.needsUpdate = true;
    fallM.uniforms.t.value = t; fallM.uniforms.k.value = snowfall; if (camPos) fallM.uniforms.centre.value.copy(camPos); sparkM.uniforms.t.value = t; wheel.rotation.x = t * 0.15;
    station.tick(t, dt); for (const P of Object.values(people)) if (P.root.visible) P.tick(t, dt); if (maple.root.visible) maple.tick(t, dt); for (const m of Object.values(machines)) if (m.root.visible) m.tick(t, dt); for (const p2 of Object.values(posts)) p2.tick(t, dt);
    sheep.forEach((sg, i) => { sg.children[1].position.y = 0.42 - Math.max(0, Math.sin(t * 0.8 + i)) * 0.06; }); for (const f of ticks) f(t, dt); };
  const V = { root, trees, station, people, maple, ...machines, machines, posts, lamps, snowman: { root: snowman, show(on = true, hat = 'plain') { snowman.visible = on; hatM.color.set(hat === 'rescue' ? colour : '#3a3a40'); smScarf.color.set(hat === 'rescue' ? '#c84a3a' : colour); } },
    scarecrows, compost, drain, beaCar, hen, lounge, sheep, pine, places: PLACES, cameras, toys, chimneys,
    get hour() { return hour; }, setHour, setSnowfall(k) { snowfall = k; }, setHaze(k) { hazeScale = k; setHour(hour); }, setCentre(c, h2) { centre = [...c]; if (h2) half = h2; setHour(hour); }, setColour, light, lightAll, swell, lamps: setLamps, roadLamps: lamps,
    lit(name) { return glows[name] ? glows[name].want : 0; }, groundAt: (x, z) => H(x, z), roadY, st, stY, inBay, onTick(f) { ticks.push(f); }, steamOn(name, on) { for (const c of chimneys) if (c.name === name) c.on = on; }, tick };
  return V;
}
