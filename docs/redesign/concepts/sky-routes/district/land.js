// The country round the town (LOOK-AND-FEEL-UPGRADE.md, A1 and A2.3): a great disc of ground, a quilt of fields with hedges, woods and farms, the
// roads running on, the river, the ridge that Lookout Hill ends, four rings of hills, Eco Town, City Streets and the far rocket. It is all scenery:
// nothing here is in layout.js, groundAt does not know of it, and no level enters it. Everything is merged into few meshes as it is built.
//
//   buildLand(g, { WIN, water, digitMat })  builds it into g and gives back { tick(t), turbines, counts }
import { THREE, hash } from '../../level-kit/blocks.js';
import { bake, vbox, patch } from './bake.js';
import { treeParts as treeAt, LEAVES } from './flora.js';

const CX = -3, CZ = -3;
const oval = (x, z) => Math.sqrt(((x - CX) / 84) ** 2 + ((z - CZ) / 63) ** 2);
// how far a place lies outside the plot's oval, roughly in units
const outside = (x, z) => (oval(x, z) - 1) * 66;
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const segDist = (px, pz, [ax, az], [bx, bz]) => { const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz, t = l ? Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l)) : 0; return Math.hypot(px - ax - t * dx, pz - az - t * dz); };
const lineDist = (px, pz, pts) => { let d = Infinity; for (let i = 1; i < pts.length; i++) d = Math.min(d, segDist(px, pz, pts[i - 1], pts[i])); return d; };
const ca = new THREE.Color(), cb = new THREE.Color();
const mix = (a, b, t) => '#' + ca.set(a).lerp(cb.set(b), Math.max(0, Math.min(1, t))).getHexString();

// ---- the lines of the land ----------------------------------------------------------------------------------------------------------------
export const ROADS_OUT = {
  towerSouth: [[18, 57], [18, 150], [27, 220], [48, 310], [86, 420]],   // runs south and bends gently east after 150
  towerNorth: [[18, -63], [18, -300]],
  longEast: [[81, 0], [420, 0]], longWest: [[-87, 0], [-420, 0]],
  westRoad: [[-66, 36], [-66, 96]], shoreLane: [[60, -45], [60, -105]],    // each ends at a farm gate
  link: [[18, 106], [52, 103], [80, 99], [112, 93]],                       // from Tower Road in Eco Town to City Streets, over the brook
};
export const RIVER = [[51, -52], [51, -70], [56, -84], [70, -98], [105, -110], [155, -114], [205, -107], [255, -100], [305, -92], [360, -86], [420, -80]];
const BROOK = [[88, 28], [83, 64], [76, 99], [71, 140], [65, 190], [58, 250]];
const ECO = { x: -21, z: 125, a: 75, b: 45 }, CITY = { x: 132, z: 84 }, ROCKET = { x: 300, z: -150 };
const inEco = (x, z, m = 0) => ((x - ECO.x) / (ECO.a + m)) ** 2 + ((z - ECO.z) / (ECO.b + m)) ** 2 < 1;
const inCity = (x, z, m = 0) => Math.hypot(x - CITY.x, z - CITY.z) < 44 + m;
// the clear way the craft sample view looks along, across Eco Town's green (see QUESTIONS.md)
const inCraftView = (x, z) => z > 70 && z < 180 && Math.abs(x) < 0.36 * (z - 75) + 7;
// the craft close-up (demo shot 'craft', eye (0, 1.6, 75) looking south) must see hills and clouds behind the craft, so no tree of the land stands
// in its view, whichever part of the land puts it there (see QUESTIONS.md)
const treeParts = (p, x, z, o) => (inCraftView(x, z) ? null : treeAt(p, x, z, o));
// the ridge north-west of Lookout Hill: four steps along this line (A2.3)
const RIDGE_FROM = [-72, -46], RIDGE_DIR = [-0.72, -0.69], RIDGE = [[48, 14, 46, 62], [84, 20, 44, 70], [120, 26, 46, 78], [160, 32, 52, 86]];   // [distance, top, length along, width across]
const ridgeAt = (d) => [RIDGE_FROM[0] + RIDGE_DIR[0] * d, RIDGE_FROM[1] + RIDGE_DIR[1] * d];
const inRidge = (x, z, m = 0) => RIDGE.some(([d, , l, w]) => { const [cx, cz] = ridgeAt(d), u = (x - cx) * RIDGE_DIR[0] + (z - cz) * RIDGE_DIR[1], v = -(x - cx) * RIDGE_DIR[1] + (z - cz) * RIDGE_DIR[0]; return Math.abs(u) < l / 2 + m && Math.abs(v) < w / 2 + m; });

// a flat strip along a line, for roads, the river and banks: width w, at height y
function strip(pts, w, y, { step = 3, off = 0 } = {}) {
  const P = []; for (let i = 1; i < pts.length; i++) { const [ax, az] = pts[i - 1], [bx, bz] = pts[i], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / step)); for (let k = i === 1 ? 0 : 1; k <= n; k++) P.push([ax + (bx - ax) * k / n, az + (bz - az) * k / n]); }
  const pos = [], idx = [], uv = []; let len = 0;
  P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l;
    if (i) len += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]);
    pos.push(p[0] + nx * (off - w / 2), y, p[1] + nz * (off - w / 2), p[0] + nx * (off + w / 2), y, p[1] + nz * (off + w / 2)); uv.push(0, len / w, 1, len / w);
    if (i) { const q = i * 2; idx.push(q - 2, q, q - 1, q - 1, q, q + 1); } });
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  // the strip's normals point up whichever way it was wound
  const nn = geo.attributes.normal; for (let i = 0; i < nn.count; i++) nn.setXYZ(i, 0, 1, 0);
  return { geo, points: P };
}
const DUMMY = new THREE.MeshLambertMaterial();
const asMesh = (p, geo, col, vc, shadow = false) => { const m = new THREE.Mesh(geo, DUMMY); m.userData.vc = vc; m.userData.col = col; m.castShadow = shadow; m.receiveShadow = true; p.add(m); return m; };
// is the strip wound so that its faces look down? then flip the index
function faceUp(geo) { const p = geo.attributes.position, I = geo.index; if (I.count < 3) return geo; const a = new THREE.Vector3().fromBufferAttribute(p, I.getX(0)), b = new THREE.Vector3().fromBufferAttribute(p, I.getX(1)), c = new THREE.Vector3().fromBufferAttribute(p, I.getX(2));
  const n = b.clone().sub(a).cross(c.clone().sub(a)); if (n.y < 0) { const arr = I.array; for (let i = 0; i < arr.length; i += 3) { const t = arr[i + 1]; arr[i + 1] = arr[i + 2]; arr[i + 2] = t; } I.needsUpdate = true; } return geo; }

export function buildLand(g, { WIN, water, digitMat }) {
  const land = new THREE.Group(); land.name = 'land'; g.add(land);
  const r = rng(20261205), counts = {};
  // eight sectors and two distances, each merged on its own so that what is out of view is not drawn; the near ones cast shadows
  const SECT = []; for (let s = 0; s < 16; s++) { const q = new THREE.Group(); q.name = 'land-' + s; land.add(q); SECT.push(q); }
  const sect = (x, z) => { const a = Math.atan2(z - CZ, x - CX), s = ((Math.floor((a + Math.PI) / (Math.PI / 4)) % 8) + 8) % 8, d = Math.hypot(x - CX, z - CZ); return SECT[s + (d < 150 ? 0 : 8)]; };
  const near = (x, z) => Math.hypot(x - CX, z - CZ) < 135;
  const win = (p, x, z, w, d, y, h, ry = 0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), WIN); m.scale.set(w, h, d); m.position.set(x, y + h / 2, z); m.rotation.y = ry; m.userData.key = r() * 100; p.add(m); return m; };

  // ---- 1. the ground: a disc of radius 900, grass green at the plot, #a8d48a at 300, and the horizon's colour at the edge -----------------------
  { const geo = new THREE.RingGeometry(0.01, 900, 120, 36); geo.rotateX(-Math.PI / 2); const P = geo.attributes.position, col = new Float32Array(P.count * 3), a = new THREE.Color('#8fcf6a'), b = new THREE.Color('#a8d48a'), c = new THREE.Color();
    for (let i = 0; i < P.count; i++) { const rr = Math.hypot(P.getX(i), P.getZ(i)); c.copy(a).lerp(b, Math.max(0, Math.min(1, (rr - 100) / 200))); col.set([c.r, c.g, c.b], i * 3); }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const m = patch(new THREE.MeshLambertMaterial({ vertexColors: true }), { tint: true, clouds: true, horizon: 1, far: true, hole: true });
    const disc = new THREE.Mesh(geo, m); disc.position.set(CX, -0.08, CZ); disc.receiveShadow = true; disc.userData.keep = true; disc.name = 'ground-disc'; land.add(disc); land.userData.disc = disc; }

  // ---- 4. the roads go on, with their lines, a hedge on one side and roadside trees every 15 units on the other --------------------------------
  const roadLines = Object.values(ROADS_OUT);
  for (const [name, pts] of Object.entries(ROADS_OUT)) {
    const p = sect(...pts[pts.length - 1]), q = sect(...pts[0]);
    const { geo, points } = strip(pts, 6, 0.012); faceUp(geo); asMesh(q, geo, '#5b5d68', 'plain');
    // the dashed middle line
    for (let i = 2; i < points.length - 1; i += 2) { const [ax, az] = points[i], [bx, bz] = points[i + 1], a = Math.atan2(bx - ax, bz - az); vbox(sect(ax, az), (ax + bx) / 2, (az + bz) / 2, 0.2, 1.8, 0.012, 0.012, '#f4f1e6', { ry: a, shadow: false }); }
    // the hedge on one side, and the trees on the other; none within 8 units of the plot
    let lastTree = -99, run = 0;
    for (let i = 1; i < points.length; i++) { const [ax, az] = points[i - 1], [bx, bz] = points[i], l = Math.hypot(bx - ax, bz - az), nx = -(bz - az) / l, nz = (bx - ax) / l, mx = (ax + bx) / 2, mz = (az + bz) / 2; run += l;
      if (outside(mx, mz) < 8 || inEco(mx, mz, -4) || inCity(mx, mz)) continue;
      const side = name === 'link' ? -1 : 1; vbox(sect(mx, mz), mx + nx * 4.4 * side, mz + nz * 4.4 * side, 1, l + 0.2, 0, 1.2, '#3f8a45', { vc: 'hedge', ry: Math.atan2(bx - ax, bz - az), shadow: near(mx, mz) });
      if (run - lastTree >= 15 && !(name === 'link')) { lastTree = run; const tx = mx - nx * 4.6 * side, tz = mz - nz * 4.6 * side; treeParts(sect(tx, tz), tx, tz, { kind: hash(tx, tz) < 0.3 ? 'poplar' : 'oak', k: 0.9 + hash(tz, tx) * 0.4, ry: hash(tx * 3, tz) * 3, shadow: near(tx, tz), col: LEAVES[Math.floor(hash(tx, tz * 2) * 4)] }); } }
    // a farm gate at the end of West Road and Shore Lane
    if (name === 'westRoad' || name === 'shoreLane') { const [ex, ez] = pts[pts.length - 1], gp = sect(ex, ez); for (const s of [-2.6, 2.6]) vbox(gp, ex + s, ez, 0.3, 0.3, 0, 1.4, '#8a5a34'); for (const y of [0.4, 0.8, 1.2]) vbox(gp, ex, ez, 5, 0.12, y, 0.12, '#f4f1e6'); }
  }

  // ---- 8. the river: out of Heron Lake's north shore, north and then east, 5 wide, out of sight between the hills, with two stone bridges ----------
  { const narrow = strip([[51, -39.2], [51, -52]], 1.3, 0.02); faceUp(narrow.geo); const nm = new THREE.Mesh(narrow.geo, water); nm.receiveShadow = true; nm.userData.keep = true; land.add(nm);
    for (const s of [-0.85, 0.85]) vbox(SECT[2], 51 + s, -45.6, 0.4, 12.8, 0, 0.35, '#b39f80');   // the stone sides of the narrow channel between two Lakeside Homes
    const riv = strip(RIVER, 5, 0.02); faceUp(riv.geo); const rm = new THREE.Mesh(riv.geo, water); rm.receiveShadow = true; rm.userData.keep = true; land.add(rm);
    for (const off of [-3, 3]) { const bank = strip(RIVER, 1.1, 0.008, { off }); faceUp(bank.geo); asMesh(SECT[2], bank.geo, '#ecd9a6', 'plain'); }
    const brook = strip(BROOK, 3, 0.02); faceUp(brook.geo); const bm = new THREE.Mesh(brook.geo, water); bm.receiveShadow = true; bm.userData.keep = true; land.add(bm);
    for (const off of [-2, 2]) { const bank = strip(BROOK, 0.9, 0.008, { off }); faceUp(bank.geo); asMesh(SECT[1], bank.geo, '#ecd9a6', 'plain'); }
    // the bridges: Shore Lane over the river, a farm track over the river, and the road from Eco Town to City Streets over the brook
    const bridge = (x, z, ry, len, wid) => { const p = sect(x, z); vbox(p, x, z, wid, len, 0, 0.5, '#b8ad98', { ry }); const ux = Math.sin(ry), uz = Math.cos(ry);
      for (const s of [-1, 1]) { vbox(p, x + uz * s * (wid / 2 - 0.3), z - ux * s * (wid / 2 - 0.3), 0.6, len, 0.5, 0.8, '#c9bea8', { ry }); vbox(p, x + uz * s * (wid / 2 - 0.3), z - ux * s * (wid / 2 - 0.3), 0.7, 1.6, -0.4, 0.9, '#a89c86', { ry }); } };
    bridge(60, -89, 0, 11, 7); bridge(185, -112, 0, 10, 4.6); bridge(77, 99.5, Math.PI / 2 - 0.13, 9, 7);
    const track = strip([[185, -150], [185, -70]], 3.6, 0.01); faceUp(track.geo); asMesh(SECT[10], track.geo, '#cdbf94', 'plain'); }

  // ---- 5. Eco Town, City Streets, and 6. the far rocket -------------------------------------------------------------------------------------------
  const ROOFS = ['#d9553f', '#ff8a2a', '#c9573f', '#e98a5a'];
  const ecoHomes = [];
  { const cand = []; for (let i = -8; i <= 8; i++) for (let j = -5; j <= 5; j++) { const x = ECO.x + i * 9.6 + (hash(i, j) - 0.5) * 3, z = ECO.z + j * 9.2 + (hash(j, i) - 0.5) * 3;
      if (!inEco(x, z) || lineDist(x, z, ROADS_OUT.towerSouth) < 7 || lineDist(x, z, ROADS_OUT.link) < 6.5 || inCraftView(x, z) || lineDist(x, z, BROOK) < 6) continue; cand.push([x, z, hash(i * 3, j * 7)]); }
    cand.sort((a, b) => a[2] - b[2]);
    for (const [x, z, h] of cand.slice(0, 60)) { const p = sect(x, z), ry = Math.floor(h * 40) % 4 * Math.PI / 2 + (hash(x, z) - 0.5) * 0.3, w = 4.6 + hash(z, x) * 1.4, d = 4.2 + hash(x * 2, z) * 1.2, hh = 3 + hash(x, z * 2) * 1.2, roof = ROOFS[Math.floor(hash(x * 5, z) * 4)];
      const q = new THREE.Group(); q.position.set(x, 0, z); q.rotation.y = ry; p.add(q); ecoHomes.push([x, z]);
      vbox(q, 0, 0, w, d, 0, hh, hash(z, x * 3) < 0.5 ? '#f6f3ea' : '#f3e2c4', { shadow: false }); for (let st = 0; st < 3; st++) vbox(q, 0, 0, w + 0.4 - st * 1.5, d + 0.4 - st * 1.3, hh + st * 0.5, 0.5, roof, { shadow: false });
      win(q, w * 0.2, d / 2 + 0.03, 1.1, 0.08, hh * 0.35, 0.9); }
    // round trees among the homes
    const ball = new THREE.SphereGeometry(1, 7, 5);
    for (let k = 0; k < 46; k++) { const x = ECO.x + (r() - 0.5) * 2 * ECO.a, z = ECO.z + (r() - 0.5) * 2 * ECO.b; if (!inEco(x, z, -3) || inCraftView(x, z) || lineDist(x, z, ROADS_OUT.towerSouth) < 6 || lineDist(x, z, ROADS_OUT.link) < 5 || ecoHomes.some(([hx, hz]) => Math.hypot(hx - x, hz - z) < 5)) continue;
      const p = sect(x, z), s = 1.6 + r() * 0.9; vbox(p, x, z, 0.4, 0.4, 0, 1.6, '#8a5a34', { vc: 'trunk', shadow: false }); vbox(p, x, z, s * 2, s * 2, 1.2, s * 1.9, LEAVES[k % 4], { vc: 'hedge', geo: ball, shadow: false }); }
  }
  // three small wind turbines of Eco Town, which turn
  const turbines = [];
  for (const [x, z] of [[-86, 112], [-78, 146], [-60, 160]]) { const p = new THREE.Group(); p.position.set(x, 0, z); p.rotation.y = 0.5; land.add(p); p.userData.keep = true;
    const white = new THREE.MeshLambertMaterial({ color: '#fbfbf6' }); const pole = new THREE.Mesh(new THREE.BoxGeometry(0.6, 12, 0.6), white); pole.position.y = 6; p.add(pole);
    const hub = new THREE.Group(); hub.position.set(0, 12, 0.6); p.add(hub); for (let k = 0; k < 3; k++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.4, 4.2, 0.12), white); bl.position.y = 2.1; const a = new THREE.Group(); a.rotation.z = k * Math.PI * 2 / 3; a.add(bl); hub.add(a); }
    hub.userData.keep = true; turbines.push(hub); }
  // City Streets: fourteen cream and grey blocks between 18 and 30 tall round a clock tower 31 tall, whose clock is digital and lit
  { const p = SECT[9], BL = ['#efe6d6', '#f3e2c4', '#c9ced6', '#aeb6c2'];
    for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2 + hash(k, 3) * 0.2, rr = 17 + (k % 2) * 13 + hash(k, 5) * 4, x = CITY.x + Math.cos(a) * rr, z = CITY.z + Math.sin(a) * rr * 0.9, w = 8 + hash(k, 7) * 4, d = 8 + hash(k, 9) * 4, h = 18 + hash(k, 11) * 12, ry = -a;
      const q = new THREE.Group(); q.position.set(x, 0, z); q.rotation.y = ry; p.add(q); vbox(q, 0, 0, w, d, 0, h, BL[k % 4], { shadow: false }); vbox(q, 0, 0, w + 0.4, d + 0.4, h, 0.6, '#9aa3b0', { shadow: false });
      for (let y = 3; y < h - 2; y += 3.2) { win(q, 0, d / 2 + 0.05, w - 1.2, 0.1, y, 1.3); win(q, w / 2 + 0.05, 0, 0.1, d - 1.2, y, 1.3); win(q, 0, -d / 2 - 0.05, w - 1.2, 0.1, y, 1.3); win(q, -w / 2 - 0.05, 0, 0.1, d - 1.2, y, 1.3); } }
    const t = new THREE.Group(); t.position.set(CITY.x, 0, CITY.z); p.add(t); vbox(t, 0, 0, 5, 5, 0, 26, '#efe6d6', { shadow: false }); vbox(t, 0, 0, 5.6, 5.6, 26, 3.6, '#c9573f', { shadow: false }); vbox(t, 0, 0, 4, 4, 29.6, 1.4, '#efe6d6', { shadow: false });
    for (let k = 0; k < 4; k++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.6), digitMat); f.position.set(Math.sin(k * Math.PI / 2) * 2.82, 27.8, Math.cos(k * Math.PI / 2) * 2.82); f.rotation.y = k * Math.PI / 2; f.userData.keep = true; t.add(f); }
    // a square round the clock tower, and the road into it
    vbox(p, CITY.x, CITY.z, 30, 26, -0.04, 0.06, '#d9cfbd', { shadow: false }); }
  // the far rocket for Rocket Base, white with a red gantry, small and pale
  { const p = SECT[15], x = ROCKET.x, z = ROCKET.z, pale = 'pale0.35';
    vbox(p, x, z, 22, 22, -0.05, 0.6, '#c9ced6', { vc: pale, shadow: false });
    vbox(p, x, z, 4.4, 4.4, 0.5, 38, '#fbfbf6', { vc: pale, shadow: false }); vbox(p, x, z, 3.6, 3.6, 38.5, 6, '#fbfbf6', { vc: pale, shadow: false }); vbox(p, x, z, 2.4, 2.4, 44.5, 3.2, '#fbfbf6', { vc: pale, shadow: false }); vbox(p, x, z, 1, 1, 47.7, 2.3, '#e5484d', { vc: pale, shadow: false });
    vbox(p, x, z, 4.5, 4.5, 30, 1.2, '#e5484d', { vc: pale, shadow: false }); for (const [fx, fz] of [[2.6, 0], [-2.6, 0], [0, 2.6], [0, -2.6]]) vbox(p, x + fx, z + fz, fx ? 1 : 0.3, fz ? 1 : 0.3, 0.5, 6, '#e5484d', { vc: pale, shadow: false });
    const gx = x + 6.5; for (const [a, b] of [[-1.3, -1.3], [1.3, -1.3], [1.3, 1.3], [-1.3, 1.3]]) vbox(p, gx + a, z + b, 0.5, 0.5, 0.5, 44, '#d23a3f', { vc: pale, shadow: false });
    for (let y = 4; y < 44; y += 5) { vbox(p, gx, z - 1.3, 3, 0.4, y, 0.4, '#d23a3f', { vc: pale, shadow: false }); vbox(p, gx, z + 1.3, 3, 0.4, y, 0.4, '#d23a3f', { vc: pale, shadow: false }); }
    for (const y of [20, 34]) vbox(p, gx - 2.6, z, 3, 0.6, y, 0.6, '#d23a3f', { vc: pale, shadow: false }); }

  // ---- A2.3 the ridge: four wooded steps rising to 14, 20, 26 and 32 north-west of Lookout Hill, with layered rock faces ----------------------------
  const oct = new THREE.CylinderGeometry(0.5, 0.5, 1, 10);
  { let prev = 9; for (const [d, top, l, w] of RIDGE) { const [x, z] = ridgeAt(d), ry = Math.atan2(RIDGE_DIR[0], RIDGE_DIR[1]), p = sect(x, z);
      vbox(p, x, z, w, l, 0, top - 1.2, '#b39f80', { ry, geo: oct, shadow: near(x, z) }); vbox(p, x, z, w * 1.002, l * 1.002, top * 0.45, 1.4, '#c9b79a', { ry, geo: oct, shadow: false });
      vbox(p, x, z, w * 0.98, l * 0.98, top - 1.2, 1.2, mix('#8fcf6a', '#a6dd80', (top - 14) / 18), { vc: 'ground', ry, geo: oct, shadow: false });
      for (let k = 0; k < 16; k++) { const u = (r() - 0.5) * l * 0.8, v = (r() - 0.5) * w * 0.8, tx = x + u * RIDGE_DIR[0] - v * RIDGE_DIR[1], tz = z + u * RIDGE_DIR[1] + v * RIDGE_DIR[0]; if (Math.hypot(u / l, v / w) > 0.42) continue;
        treeParts(sect(tx, tz), tx, tz, { kind: r() < 0.45 ? 'fir' : 'oak', k: 1 + r() * 0.5, y: top, ry: r() * 3, shadow: near(tx, tz), col: LEAVES[Math.floor(r() * 4)] }); }
      prev = top; } }

  // ---- 3. the fields: woods and farms first, then about 220 patches in six colours with hedges and trees, out to 260 units ---------------------------
  const woods = [], farms = [];
  const clear = (x, z, m = 0) => outside(x, z) > 12 + m && !inEco(x, z, 6 + m) && !inCity(x, z, 4 + m) && !roadLines.some((l) => lineDist(x, z, l) < 4.6 + m) && lineDist(x, z, RIVER) > 4 + m && lineDist(x, z, BROOK) > 3 + m && !inRidge(x, z, 2 + m) && Math.hypot(x - ROCKET.x, z - ROCKET.z) > 16 + m;
  for (let tries = 0; woods.length < 12 && tries < 500; tries++) { const a = r() * Math.PI * 2, d = 95 + r() * 160, x = CX + Math.cos(a) * d, z = CZ + Math.sin(a) * d, rad = 9 + r() * 8;
    if (!clear(x, z, rad) || woods.some((w) => Math.hypot(w.x - x, w.z - z) < w.rad + rad + 25)) continue; woods.push({ x, z, rad, n: 15 + Math.floor(r() * 16) }); }
  for (let tries = 0; farms.length < 8 && tries < 800; tries++) { const a = r() * Math.PI * 2, d = 90 + r() * 150, x = CX + Math.cos(a) * d, z = CZ + Math.sin(a) * d;
    if (outside(x, z) < 40 || !clear(x, z, 14) || woods.some((w) => Math.hypot(w.x - x, w.z - z) < w.rad + 22) || farms.some((f) => Math.hypot(f.x - x, f.z - z) < 60)) continue; farms.push({ x, z, ry: r() * Math.PI }); }
  for (const w of woods) { const p = sect(w.x, w.z); for (let k = 0; k < w.n; k++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * w.rad, x = w.x + Math.cos(a) * d, z = w.z + Math.sin(a) * d;
      treeParts(p, x, z, { kind: r() < 0.35 ? 'fir' : r() < 0.15 ? 'poplar' : 'oak', k: 0.9 + r() * 0.6, ry: r() * 3, lean: (r() - 0.5) * 0.06, shadow: near(x, z), col: LEAVES[Math.floor(r() * 4)] }); }
    vbox(p, w.x, w.z, w.rad * 2.2, w.rad * 2.2, -0.06, 0.07, '#7fb86a', { vc: 'ground', geo: oct, shadow: false }); }
  for (const f of farms) { const p = sect(f.x, f.z), q = new THREE.Group(); q.position.set(f.x, 0, f.z); q.rotation.y = f.ry; p.add(q); const roof = hash(f.x, f.z) < 0.5 ? '#c9573f' : '#6d7684', sh = near(f.x, f.z);
    vbox(q, 0, 0, 20, 16, -0.05, 0.07, '#e6dccb', { shadow: false });
    vbox(q, -4, -2, 6, 5, 0, 4, '#f6f3ea', { shadow: sh }); for (let st = 0; st < 3; st++) vbox(q, -4, -2, 6.6 - st * 1.8, 5.6 - st * 1.6, 4 + st * 0.6, 0.6, roof, { shadow: sh }); vbox(q, -2.6, -2.6, 0.7, 0.7, 4.2, 2.2, '#c9b79a', { shadow: sh });
    win(q, -5.2, 0.55, 1.1, 0.1, 1.4, 1); win(q, -2.8, 0.55, 1.1, 0.1, 1.4, 1); vbox(q, -4, 0.53, 0.9, 0.1, 0, 1.9, '#2f86d8', { shadow: false });
    vbox(q, 4.5, 1, 7, 9, 0, 5, '#f6f3ea', { shadow: sh }); for (let st = 0; st < 3; st++) vbox(q, 4.5, 1, 7.6 - st * 2.2, 9.6 - st * 0.4, 5 + st * 0.7, 0.7, roof, { shadow: sh }); vbox(q, 4.5, 5.55, 3.6, 0.1, 0, 3.6, '#8a5a34', { shadow: false });
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), WIN); lamp.position.set(0.5, 3.2, 5.2); lamp.userData.key = r() * 100; q.add(lamp);
    for (let k = 0; k < 3; k++) treeParts(p, f.x + (r() - 0.5) * 22, f.z + (r() - 0.5) * 22, { kind: 'oak', k: 1 + r() * 0.4, ry: r() * 3, shadow: sh, col: LEAVES[k] }); }
  const busy = (x, z, m) => woods.some((w) => Math.hypot(w.x - x, w.z - z) < w.rad + m) || farms.some((f) => Math.hypot(f.x - x, f.z - z) < 13 + m);
  const FC = ['#b9dc7a', '#a6d06a', '#d6e08a', '#8fcf6a', '#c9b86a', '#7fb86a'], ANG = [0, 0.09, -0.06, 0.12, -0.1, 0.04, 0.15, -0.03];
  const fields = [];
  const corners = (f) => { const c = Math.cos(f.t), s = Math.sin(f.t); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [f.x + a * f.w / 2 * c - b * f.d / 2 * s, f.z + a * f.w / 2 * s + b * f.d / 2 * c]); };
  const overlap = (A, B) => { if (Math.hypot(A.x - B.x, A.z - B.z) > (Math.hypot(A.w, A.d) + Math.hypot(B.w, B.d)) / 2) return false; const ca2 = corners(A), cb2 = corners(B);
    for (const f of [A, B]) for (const t of [f.t, f.t + Math.PI / 2]) { const ax = Math.cos(t), az = Math.sin(t), pa = ca2.map(([x, z]) => x * ax + z * az), pb = cb2.map(([x, z]) => x * ax + z * az); if (Math.max(...pa) < Math.min(...pb) + 0.5 || Math.max(...pb) < Math.min(...pa) + 0.5) return false; } return true; };
  for (let s = 0; s < 8; s++) { const t = ANG[s], c = Math.cos(t), sn = Math.sin(t), cols = [], rows = [];
    for (let u = -290; u < 290;) { const w = 22 + r() * 18; cols.push([u, u + w]); u += w; } for (let v = -290; v < 290;) { const d = 20 + r() * 16; rows.push([v, v + d]); v += d; }
    for (const [u0, u1] of cols) for (const [v0, v1] of rows) { const parts = (v1 - v0 > 34 && r() < 0.5) ? [[v0, (v0 + v1) / 2], [(v0 + v1) / 2, v1]] : [[v0, v1]];
      for (const [a0, a1] of parts) { const uc = (u0 + u1) / 2, vc = (a0 + a1) / 2, x = CX + uc * c - vc * sn, z = CZ + uc * sn + vc * c, ang = Math.atan2(z - CZ, x - CX), sec = ((Math.floor((ang + Math.PI) / (Math.PI / 4)) % 8) + 8) % 8;
        if (sec !== s || Math.hypot(x - CX, z - CZ) > 272) continue;
        // a patch that does not fit is tried again smaller (two thirds, then half, but never under 18 units with its gap), so that the quilt runs right up to the plot, the roads and the river
        for (const k of [1, 0.66, 0.5]) { const f = { x, z, w: (u1 - u0) * k - 1.6, d: (a1 - a0) * k - 1.6, t };
          if (f.w < 16.4 || f.d < 16.4) break; const pts = [[x, z], ...corners(f)]; if (!pts.every(([px, pz]) => clear(px, pz)) || pts.some(([px, pz]) => busy(px, pz, 2))) continue;
          if (fields.some((o) => overlap(o, f))) continue; fields.push(f); break; } } } }
  // then the gaps that the eight grids leave (by the roads, the river and where two grids meet) are filled with loose patches, up to about 220
  for (let tries = 0; fields.length < 225 && tries < 6000; tries++) { const a = r() * Math.PI * 2, d = 60 + r() * 212, x = CX + Math.cos(a) * d, z = CZ + Math.sin(a) * d, sec = ((Math.floor((a + Math.PI) / (Math.PI / 4)) % 8) + 8) % 8;
    const f = { x, z, w: 16.4 + r() * 22, d: 16.4 + r() * 20, t: ANG[sec] + (r() - 0.5) * 0.06 };
    const pts = [[x, z], ...corners(f)]; if (!pts.every(([px, pz]) => clear(px, pz)) || pts.some(([px, pz]) => busy(px, pz, 2)) || fields.some((o) => overlap(o, f))) continue; fields.push(f); }
  for (const [k, f] of fields.entries()) { const p = sect(f.x, f.z), col = FC[Math.floor(hash(k * 1.3, 7) * 6)];
    vbox(p, f.x, f.z, f.w, f.d, -0.07, 0.06, col, { vc: 'ground', ry: -f.t, shadow: false });
    if (hash(k, 11) < 0.2) { const along = f.w > f.d, n = Math.floor((along ? f.d : f.w) / 2.4); for (let i = 0; i < n; i++) { const o = -((along ? f.d : f.w) / 2) + 1.2 + i * 2.4, c = Math.cos(f.t), s = Math.sin(f.t);
        const x = f.x + (along ? -o * s : o * c), z = f.z + (along ? o * c : o * s); vbox(p, x, z, along ? f.w - 1 : 0.8, along ? 0.8 : f.d - 1, -0.012, 0.01, mix(col, '#4a6a2a', 0.2), { vc: 'ground', ry: -f.t, shadow: false }); } }
    // hedges along about half of the edges, with a tree every 20 units or so
    const cs = corners(f); for (let e = 0; e < 4; e++) { if (hash(k * 3 + e, 5.5) > 0.5) continue; const [ax, az] = cs[e], [bx, bz] = cs[(e + 1) % 4], l = Math.hypot(bx - ax, bz - az), mx = (ax + bx) / 2, mz = (az + bz) / 2, ox = (mx - f.x) / Math.hypot(mx - f.x, mz - f.z), oz = (mz - f.z) / Math.hypot(mx - f.x, mz - f.z);
      const hx = mx + ox * 0.75, hz = mz + oz * 0.75; if (!clear(hx, hz, -3)) continue; vbox(p, hx, hz, 1, l, 0, 1.2, '#3f8a45', { vc: 'hedge', ry: Math.atan2(bx - ax, bz - az), shadow: near(hx, hz) });
      for (let tt = 8 + hash(k, e) * 6; tt < l - 4; tt += 18 + hash(tt, k) * 6) { const tx = ax + (bx - ax) * tt / l + ox * 0.75, tz = az + (bz - az) * tt / l + oz * 0.75; treeParts(p, tx, tz, { kind: hash(tx, tz) < 0.18 ? 'poplar' : 'oak', k: 0.85 + hash(tz, tx) * 0.45, ry: hash(tx, tz * 3) * 3, lean: (hash(tz, tx * 2) - 0.5) * 0.06, shadow: near(tx, tz), col: LEAVES[Math.floor(hash(tx * 2, tz) * 4)] }); } } }
  counts.fields = fields.length; counts.woods = woods.length; counts.farms = farms.length; counts.ecoHomes = ecoHomes.length;

  // ---- 7. four rings of rolling hills at about 300, 400, 520 and 680, each a chain of stepped mounds that fade towards the horizon ------------------
  const RINGS = [[300, 26, 10, 20, 0.3], [400, 24, 18, 32, 0.5], [520, 28, 28, 48, 0.68], [680, 30, 40, 70, 0.84]];
  const GAPS = [[Math.atan2(423, 89), 5], [Math.atan2(-297, 21), 5], [0, 4], [Math.PI, 4], [-0.36, 9]];   // the roads' ends, the river and the rocket
  const inGap = (a, ring) => ring < 2 && GAPS.some(([b, w]) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) < w * Math.PI / 180);
  const hillGroup = new THREE.Group(); hillGroup.name = 'hills'; land.add(hillGroup);
  RINGS.forEach(([R, n, h0, h1, k], ring) => { const rg = new THREE.Group(); hillGroup.add(rg);
    for (let i = 0; i < n; i++) { const a = (i + r() * 0.5) / n * Math.PI * 2 - Math.PI; if (inGap(a, ring)) continue;
      const west = Math.max(0, -Math.cos(a)), rr = (ring === 0 ? R - 100 * west ** 1.5 : R) + (r() - 0.5) * R * 0.08, x = CX + Math.cos(a) * rr, z = CZ + Math.sin(a) * rr;
      if (ring === 0 && (inRidge(x, z, 10) || inEco(x, z, 20) || inCity(x, z, 20))) continue;
      const L = (2 * Math.PI * rr / n) * (1.25 + r() * 0.35), D = (45 + r() * 40) * (1 + ring * 0.35), H = h0 + r() * (h1 - h0), T = 3 + Math.floor(r() * 3), ry = -a + Math.PI / 2;
      for (let t = 0; t < T; t++) { const f = 1 - 0.78 * t / T; vbox(rg, x, z, L * f, D * f, H * t / T - 0.1, H / T + 0.1, mix('#8fcf6a', '#a6dd80', t / T * 0.6 + (r() - 0.5) * 0.2), { vc: 'land' + k, geo: oct, ry, shadow: false }); }
      if (ring === 0) for (let w = 0; w < 9; w++) { const u = (r() - 0.5) * L * 0.6, v = (r() - 0.5) * D * 0.5, tx = x + u * Math.cos(ry) + v * Math.sin(ry), tz = z - u * Math.sin(ry) + v * Math.cos(ry);
        const top = H * (1 - Math.max(Math.abs(u) / (L * 0.5), Math.abs(v) / (D * 0.5))) * 0.9; treeParts(rg, tx, tz, { kind: r() < 0.5 ? 'fir' : 'oak', k: 1.6 + r() * 0.6, y: Math.max(0, top), ry: r() * 3, far: 0.3, shadow: false, col: LEAVES[Math.floor(r() * 4)] }); } }
    bake(rg, { name: 'hills-' + ring }); });

  // merge every sector
  for (const q of SECT) bake(q, { name: q.name });
  return { group: land, turbines, counts, tick(t) { for (const [k, h] of turbines.entries()) h.rotation.z = -t * 1.2 - k; } };
}
