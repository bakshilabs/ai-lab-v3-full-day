// The five towns of chapter 1 on the horizon, as the closing of Power City sees them from the Grid Hall's roof (BRIEF.md, "The second view", and
// DIRECTION.md section 14). The shared city has small neighbours of its own (city/ground.js), but from the roof they are a few pixels wide, so this level
// hides them and builds its own, a little larger than life and each with its own outline: a tower with drones, a clock tower, a valley of roofs, trees and
// a cabin, and a barn. Each town is dark until the child sends it light; then its windows come on, its beacon shines in the child's colour, and it
// answers with its own small sign of life (the family's windows floor by floor, the clock and a bus, the tower's lights and three drones, the barn's doors
// and a waving robot, the porch lamp and an otter). This could move into the shared city later (NOTES.md).
//   const T = buildTowns(parent, { eye, colour })   eye is where the roof camera stands; colour is the child's colour
//   T.list[i]: { id, name, g, ring (world point for the yellow ring), lineTo (world point where its light line ends), shot (close camera, world eye and at),
//              light(k), answer() (starts its sign of life), lit, hit (meshes for the pointer), shimmer() }
//   T.tick(t, dt) every picture; T.pulse() makes every beacon pulse once
import { THREE } from '../../../level-kit/stage.js';

const lam = (hex) => new THREE.MeshLambertMaterial({ color: hex, fog: false });
const glow = (hex, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), fog: false });
const geo = new THREE.BoxGeometry(1, 1, 1);
// a box whose bottom stands at y
function bx(g, x, y, z, w, h, d, m) { const o = new THREE.Mesh(geo, m); o.scale.set(w, h, d); o.position.set(x, y + h / 2, z); g.add(o); return o; }
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const AMB = '#ffb469';
// a soft round glow, drawn once
let dotT = null; function dot() { if (dotT) return dotT; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); dotT = new THREE.CanvasTexture(c); return dotT; }
const halo = (hex, size, op = 0.8) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot(), color: hex, transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.scale.set(size, size, 1); return s; };

// a window material that turns on: k 0 is dark glass, 1 is fully lit
function winMat(hex = AMB, on = 2.3) { const m = glow('#1d2236', 1); m.userData = { hex, on, k: 0 }; m.set = (k) => { m.userData.k = k; m.color.set('#1d2236').lerp(new THREE.Color(hex).multiplyScalar(on), k); }; return m; }

// where each town stands: a bearing from the roof camera (degrees, 0 is east, positive to the south) and a distance, chosen so that from the east view
// they stand in the brief's order from left to right, the nearest (Eco Town) in the middle
// (the east view looks 10 degrees north of east, and keeps its right-hand third for the beacon and the family)
export const PLACE = { skyTower: { b: -46, d: 215 }, clockTower: { b: -35, d: 250 }, ecoTown: { b: -24, d: 140 }, rangerStation: { b: -12.5, d: 185 }, redBarn: { b: -1, d: 175 } };

export function buildTowns(parent, { eye, colour }) {
  const root = new THREE.Group(); root.name = 'closingTowns'; parent.add(root);
  const child = new THREE.Color(colour), list = [], movers = [];
  const make = (id, name) => { const p = PLACE[id], a = p.b * Math.PI / 180, x = eye[0] + Math.cos(a) * p.d, z = eye[2] + Math.sin(a) * p.d;
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = Math.atan2(eye[0] - x, eye[2] - z); root.add(g);
    const T = { id, name, g, lit: false, k: 0, want: 0, wins: [], hit: [], beacon: null, shim: 0 }; list.push(T); return T; };
  const toWorld = (T, p) => { T.g.updateMatrixWorld(true); return new THREE.Vector3(...p).applyMatrix4(T.g.matrixWorld).toArray(); };
  // the beacon on top of each town: a small orb in the child's colour, dim until the town is lit
  const beaconOn = (T, y, size = 5) => { const b = new THREE.Group(); b.position.set(0, y, 0); T.g.add(b); const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(size * 0.28, 1), glow(colour, 0.25)); b.add(orb);
    const h = halo(colour, size * 3.2, 0); b.add(h); T.beacon = { b, orb, h, pulse: 0, size }; };
  // a soft ground under each town, so that it stands on its own patch of land
  const pad = (T, w, d, hex) => bx(T.g, 0, -0.4, 0, w, 0.5, d, lam(hex));
  // an unseen box for the pointer
  const hitOf = (T, y, w, h, d) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ visible: false })); m.scale.set(w, h, d); m.position.set(0, y + h / 2, 0); T.g.add(m); T.hit.push(m); };

  // ---- Sky Routes: the Sky Tower, a slim tower with a glass room at the top, a drone pad and three drones ----------------------------------
  { const T = make('skyTower', 'Sky Routes'), g = T.g; pad(T, 60, 46, '#6f8a62');
    const w = winMat(AMB, 2.2), top = winMat('#bfe8ff', 1.9); T.wins.push(w, top);
    bx(g, 0, 0, 0, 9, 84, 9, lam('#3b4a66')); for (let y = 8; y < 82; y += 6.5) bx(g, 0, y, 0, 9.3, 1.3, 9.3, w);
    bx(g, 0, 84, 0, 19, 2, 19, lam('#1f2a44')); bx(g, 0, 86, 0, 17, 8, 17, top); bx(g, 0, 94, 0, 19, 1.6, 19, lam('#1f2a44')); bx(g, 0, 95.6, 0, 1, 8, 1, lam('#c8d0dc'));
    for (const [x, z, h, c] of [[-17, 4, 26, '#dfe3e8'], [15, -6, 34, '#c9d3de'], [19, 10, 18, '#e8e2d6'], [-22, -10, 16, '#d0d8e0']]) { bx(g, x, 0, z, 10, h, 10, lam(c)); for (let y = 4; y < h - 2; y += 5) bx(g, x, y, z, 10.3, 1.4, 10.3, w); }
    // the drone pad in front of the tower, and three drones with small lights that rise from it
    bx(g, 2, 0, 14, 16, 1.2, 12, lam('#5a6478')); bx(g, 2, 1.2, 14, 13, 0.2, 9, glow('#e8eef6', 0.9));
    const drones = []; for (let i = 0; i < 3; i++) { const d = new THREE.Group(); d.position.set(-3 + i * 5, 2, 14); g.add(d); bx(d, 0, 0, 0, 2.6, 0.7, 2.6, lam('#f4f6f8'));
      for (const [x, z] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) bx(d, x, 0.6, z, 1.6, 0.12, 0.3, lam('#2a3344'));
      const l = new THREE.Mesh(geo, glow(colour, 0.2)); l.scale.set(0.8, 0.5, 0.8); l.position.y = -0.2; d.add(l); const hl = halo(colour, 5, 0); hl.position.y = -0.3; d.add(hl); drones.push({ d, l, hl, i }); }
    beaconOn(T, 100, 7); hitOf(T, 0, 50, 100, 30);
    T.ring = toWorld(T, [0, 34, 6]); T.lineTo = toWorld(T, [0, 5, 22]);
    T.shot = { eye: toWorld(T, [26, 24, 70]), at: toWorld(T, [2, 30, 6]), fov: 42 };
    let up = -1; T.answer = () => { up = 0; };
    movers.push((t, dt) => { if (up >= 0) up = Math.min(1, up + dt / 2.6); for (const D of drones) { const r = up < 0 ? 0 : Math.max(0, Math.min(1, up * 1.6 - D.i * 0.25)); const e = r * r * (3 - 2 * r);
      D.d.position.y = 2 + e * (16 + D.i * 7) + (up >= 1 ? Math.sin(t * 1.6 + D.i * 2) * 0.8 : 0); D.d.position.x = -3 + D.i * 5 + e * (D.i - 1) * 6; D.d.rotation.y = e * (1 + D.i) + (up >= 1 ? t * 0.3 : 0);
      D.l.material.color.copy(child).multiplyScalar(0.2 + 2.6 * Math.min(1, r * 3)); D.hl.material.opacity = 0.9 * Math.min(1, r * 3); } }); }

  // ---- City Streets: the clock tower with its digital clock, the street beneath it and a bus -------------------------------------------------
  { const T = make('clockTower', 'City Streets'), g = T.g; pad(T, 70, 50, '#6b7f60');
    const w = winMat(AMB, 2.2); T.wins.push(w);
    bx(g, 0, 0, 0, 11, 44, 11, lam('#a8533a')); bx(g, 0, 44, 0, 13, 1.6, 13, lam('#e8dcc4')); bx(g, 0, 45.6, 0, 8, 7, 8, lam('#a8533a')); bx(g, 0, 52.6, 0, 9.4, 1.2, 9.4, lam('#e8dcc4')); bx(g, 0, 53.8, 0, 1.2, 6, 1.2, lam('#2a2a33'));
    for (let y = 6; y < 30; y += 7) bx(g, 0, y, 0, 11.3, 2.2, 3, w);
    // the digital clock: figures on a dark face, which glow when the tower has its light
    const cv = document.createElement('canvas'); cv.width = 256; cv.height = 96; const cx = cv.getContext('2d'); const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const face = new THREE.MeshBasicMaterial({ map: tex, fog: false }); const drawClock = (on) => { cx.fillStyle = '#141826'; cx.fillRect(0, 0, 256, 96); cx.font = '800 68px ui-monospace, Menlo, monospace'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = on ? '#bff6ff' : '#2a3044'; cx.fillText('19:00', 128, 52); tex.needsUpdate = true; face.color.setScalar(on ? 1.9 : 1); };
    drawClock(false); for (const s of [1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(10, 3.75), face); m.position.set(0, 37.5, s * 5.62); g.add(m); } bx(g, 0, 35.3, 5.3, 10.6, 4.4, 0.5, lam('#1f2a44'));
    for (const [x, z, h, c] of [[-20, 2, 18, '#e9a66b'], [19, -4, 22, '#dfe3e8'], [-15, -14, 14, '#c9573f'], [16, 12, 13, '#8fb4c8'], [-27, 12, 11, '#d6c39a'], [27, 8, 15, '#c48a6a']]) { bx(g, x, 0, z, 11, h, 11, lam(c)); for (let y = 3; y < h - 2; y += 4.5) bx(g, x, y, z, 11.3, 1.5, 11.3, w); }
    // the street in front of the tower, and the bus
    bx(g, 0, -0.1, 12, 70, 0.3, 7, lam('#3c4150')); for (let x = -32; x < 34; x += 6) bx(g, x, 0.2, 12, 2.6, 0.06, 0.4, lam('#e8e2d0'));
    const bus = new THREE.Group(); bus.position.set(-40, 0, 12); g.add(bus); bx(bus, 0, 0.6, 0, 11, 3.6, 3.6, lam('#2f8f9d')); bx(bus, 0, 4.2, 0, 11.2, 0.4, 3.7, lam('#e8eef2')); const bw = winMat('#ffe2b0', 2.0); bx(bus, 0.4, 2.2, 0, 9.4, 1.5, 3.8, bw); for (const x of [-3.6, 3.6]) for (const z of [-1.8, 1.8]) bx(bus, x, 0, z, 1.4, 1.4, 0.4, lam('#1a1a22'));
    const head = halo('#fff2d6', 4, 0); head.position.set(5.8, 1.6, 0); bus.add(head);
    T.clock = drawClock; beaconOn(T, 62, 6); hitOf(T, 0, 60, 62, 30);
    T.ring = toWorld(T, [0, 30, 4]); T.lineTo = toWorld(T, [0, 5, 22]);
    T.shot = { eye: toWorld(T, [10, 18, 58]), at: toWorld(T, [0, 26, 4]), fov: 46 };
    let run = -1; T.answer = () => { drawClock(true); run = 0; bw.set(1); head.material.opacity = 0.9; };
    movers.push((t, dt) => { if (run < 0) return; run += dt; const k = (run % 9) / 9; bus.position.x = -40 + k * 80; }); }

  // ---- Eco Town: a valley of homes with red and blue roofs, and the family's own home at the front --------------------------------------------
  { const T = make('ecoTown', 'Eco Town'), g = T.g; pad(T, 90, 60, '#6e9a58');
    // (PROUD-PLAN round 2, item 7 = round 1, item 24) each side of the valley is three steps, each a third lower than the last towards the camera
    // (18, 12 and 6 high, over the same 56 deep as the slab it replaces), with twelve of the shared city's own trees on it (city/places.js, tree():
    // a trunk and three leafy cubes in the city's greens), drawn at 1.7 times, the size of the valley's other trees
    const LEAVES = ['#4f8a3a', '#5f9c44', '#3f7a34', '#6aa84a', '#4a8a50'];
    const cityTree = (x, y, z, sc, i) => { bx(g, x, y, z, 0.36 * sc, 1.6 * sc, 0.36 * sc, lam('#6a4a30')); bx(g, x, y + 1.4 * sc, z, 2.4 * sc, 1.6 * sc, 2.2 * sc, lam(LEAVES[i % 5]));
      bx(g, x + 0.2 * sc, y + 2.8 * sc, z - 0.1 * sc, 1.7 * sc, 1.1 * sc, 1.7 * sc, lam(LEAVES[(i + 1) % 5])); bx(g, x - 0.5 * sc, y + 2.1 * sc, z + 0.4 * sc, 1.1 * sc, 0.9 * sc, 1.0 * sc, lam(LEAVES[(i + 2) % 5])); };
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const d = 56 / 3, z = -32 + d * (k + 0.5), h = 18 * (1 - k / 3);
      bx(g, s * 40, 0, z, 22, h, d, lam(k === 1 ? '#5f8650' : '#557a48'));
      for (let n = 0; n < 4; n++) { const i = (s + 1) * 6 + k * 4 + n; cityTree(s * 40 + (n % 2 ? 5 : -5) + (hash(i, 4) - 0.5) * 3, h, z + (n < 2 ? -4.5 : 4.5) + (hash(i, 5) - 0.5) * 2, 1.7, i); } }
    const w = winMat(AMB, 2.2); T.wins.push(w);
    const WALLS = ['#fbf4e4', '#f4ead2', '#fff8ea', '#efe2c8'], ROOFS = ['#d2553a', '#3f78b5', '#c8643f', '#2e9b5a'];
    for (let i = 0; i < 15; i++) { const x = -24 + (i % 5) * 12 + (hash(i, 1) - 0.5) * 3, z = -20 + Math.floor(i / 5) * 9 + (hash(i, 2) - 0.5) * 2, h = 5 + hash(i, 3) * 3; if (Math.abs(x) < 7 && z > -4) continue;
      bx(g, x, 0, z, 7, h, 6, lam(WALLS[i % 4])); bx(g, x, h, z, 7.8, 1.2, 6.8, lam(ROOFS[i % 4])); bx(g, x, h + 1.2, z, 5.2, 1.1, 6.8, lam(ROOFS[i % 4])); if (i % 3 === 0) bx(g, x, h + 1.25, z + 1.6, 4.6, 0.3, 2.6, lam('#24325a'));
      bx(g, x, h * 0.35, z + 3.02, 5, 1.4, 0.1, w); bx(g, x, h * 0.72, z + 3.02, 5, 1.2, 0.1, w); }
    for (let i = 0; i < 12; i++) { const x = (hash(i, 7) - 0.5) * 60, z = -26 + hash(i, 8) * 34; bx(g, x, 0, z, 0.8, 2.5, 0.8, lam('#6a4a30')); bx(g, x, 2.2, z, 4, 4, 4, lam(['#3f7a34', '#4f8a3a', '#2f6a3a'][i % 3])); }
    // the family's home: three floors and an attic, cream walls and a red roof, at the front of the valley
    const floors = [0, 1, 2, 3].map(() => winMat(AMB, 2.6)); const H = 3.4;
    bx(g, 0, 0, 6, 9, H * 3, 8, lam('#fff6e2')); bx(g, 0, H * 3, 6, 10, 1.4, 9, lam('#c94a32')); bx(g, 0, H * 3 + 1.4, 6, 7.4, 1.6, 9, lam('#c94a32')); bx(g, 0, H * 3 + 3, 6, 4.4, 1.6, 9, lam('#c94a32')); bx(g, 0, H * 3 + 1.6, 10.55, 3, 2.2, 0.1, floors[3]);
    for (let f = 0; f < 3; f++) for (const x of [-2.4, 2.4]) bx(g, x, f * H + 0.9, 10.05, 2.6, 1.9, 0.1, floors[f]);
    bx(g, 0, 0, 10.1, 1.6, 2.4, 0.1, lam('#6a4428'));
    bx(g, 0, H * 3 + 1.5, 7.5, 6, 0.3, 3, lam('#24325a'));
    beaconOn(T, 22, 5); hitOf(T, 0, 70, 22, 50);
    T.ring = toWorld(T, [0, 22, 6]); T.lineTo = toWorld(T, [0, 5, 28]);
    T.shot = { eye: toWorld(T, [9, 8, 34]), at: toWorld(T, [0, 7, 6]), fov: 40 };
    let run = -1; T.answer = () => { run = 0; }; T.floors = floors;
    movers.push((t, dt) => { if (run < 0) return; run += dt; floors.forEach((m, f) => m.set(Math.max(0, Math.min(1, (run - 0.25 - f * 0.6) * 3)))); }); }

  // ---- the river reserve: the Ranger Station on stilts among trees, its porch lamp, and an otter in the bright water ------------------------------
  { const T = make('rangerStation', 'The river reserve'), g = T.g; pad(T, 70, 56, '#557f48');
    const water = new THREE.MeshLambertMaterial({ color: '#1b3a52', emissive: new THREE.Color('#000000'), fog: false }); bx(g, 0, -0.2, 15, 80, 0.4, 9, water);
    const w = winMat(AMB, 2.2); T.wins.push(w);
    for (const [x, z] of [[-5, -4], [5, -4], [-5, 4], [5, 4]]) bx(g, x, 0, z, 1, 7, 1, lam('#5a3a24'));
    bx(g, 0, 7, 0, 14, 0.8, 11, lam('#7a5232')); bx(g, 0, 7.8, -1, 12, 6.5, 8, lam('#a8784a')); bx(g, 0, 14.3, -1, 14, 1.4, 10.5, lam('#3f7a4a')); bx(g, 0, 15.7, -1, 9, 1.4, 8, lam('#3f7a4a'));
    bx(g, -3, 9.5, 3.05, 3, 2.4, 0.1, w); bx(g, 3, 9.5, 3.05, 3, 2.4, 0.1, w); bx(g, 0, 7.8, 3.05, 1.6, 3.2, 0.1, lam('#5a3a24'));
    for (const x of [-6.5, 6.5]) bx(g, x, 7.8, 5.2, 0.3, 1.4, 0.3, lam('#5a3a24')); bx(g, 0, 9.0, 5.2, 13.2, 0.3, 0.3, lam('#5a3a24'));
    bx(g, -5.6, 0, 7, 1.2, 0.4, 6, lam('#7a5232'));
    const lamp = new THREE.Mesh(geo, glow('#3a3020', 1)); lamp.scale.set(0.9, 1.2, 0.9); lamp.position.set(4.6, 11.4, 4.0); g.add(lamp); const lh = halo('#ffe0b0', 9, 0); lh.position.copy(lamp.position); g.add(lh);
    for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2, r = 15 + hash(i, 1) * 12, x = Math.cos(a) * r, z = Math.sin(a) * r * 0.8 - 6; if (z > 8) continue; const h = 8 + hash(i, 2) * 8;
      bx(g, x, 0, z, 1, h * 0.45, 1, lam('#5a3a24')); bx(g, x, h * 0.4, z, h * 0.75, h * 0.8, h * 0.75, lam(['#2f6a3a', '#3f7a34', '#2a5e34'][i % 3])); bx(g, x, h * 1.1, z, h * 0.45, h * 0.4, h * 0.45, lam(['#3f7a34', '#356f3a'][i % 2])); }
    // the otter: a head with small ears and a nose, that shows in the bright water
    const ot = new THREE.Group(); ot.position.set(-2, -1.6, 14.5); g.add(ot); bx(ot, 0, 0, 0, 1.5, 1.4, 1.5, lam('#6a4426')); for (const s of [-1, 1]) bx(ot, s * 0.55, 1.35, -0.1, 0.35, 0.35, 0.3, lam('#4a2e18')); bx(ot, 0, 0.45, 0.78, 0.8, 0.6, 0.3, lam('#c8a070')); bx(ot, 0, 0.75, 0.95, 0.3, 0.22, 0.1, lam('#1a1410'));
    for (const s of [-1, 1]) bx(ot, s * 0.38, 0.95, 0.76, 0.18, 0.18, 0.05, glow('#ffffff', 1.4));
    const ripple = new THREE.Mesh(new THREE.RingGeometry(1.2, 1.6, 24), new THREE.MeshBasicMaterial({ color: '#cfe8ff', transparent: true, opacity: 0, fog: false, side: THREE.DoubleSide })); ripple.rotation.x = -Math.PI / 2; ripple.position.set(-2, 0.05, 14.5); g.add(ripple);
    beaconOn(T, 21, 5); hitOf(T, 0, 50, 22, 40);
    T.ring = toWorld(T, [0, 22, 0]); T.lineTo = toWorld(T, [10, 5, 24]);
    T.shot = { eye: toWorld(T, [9, 11, 25]), at: toWorld(T, [0, 8, 2]), fov: 46 };
    let run = -1; T.answer = () => { run = 0; };
    movers.push((t, dt) => { if (run < 0) return; run += dt; const on = Math.min(1, run * 3); lamp.material.color.set('#3a3020').lerp(new THREE.Color('#fff0d0').multiplyScalar(3), on); lh.material.opacity = 0.95 * on; water.emissive.set('#000000').lerp(new THREE.Color('#2a6a8a'), on * 0.9);
      const up = Math.max(0, Math.min(1, (run - 0.8) * 1.5)); ot.position.y = -1.6 + up * 1.4 + Math.sin(t * 2) * 0.12 * up; ripple.material.opacity = up * (0.5 + 0.3 * Math.sin(t * 3)); ripple.scale.setScalar(1 + ((t * 0.6) % 1) * 0.8); }); }

  // ---- Robot Farm: the red barn with its great doors, a silo, crop rows and a white robot in the doorway ------------------------------------------
  { const T = make('redBarn', 'Robot Farm'), g = T.g; pad(T, 72, 56, '#7f9a4e');
    for (let r = 0; r < 7; r++) bx(g, -12, 0, -22 + r * 3.2, 40, 0.8, 1.4, lam(r % 2 ? '#5f8a3a' : '#6f9a44'));
    const w = winMat(AMB, 2.2); T.wins.push(w);
    const red = lam('#b8322a'), dark = lam('#7a2420'), white = lam('#f2ece0');
    bx(g, 0, 0, 0, 24, 13, 16, red); for (const s of [-1, 1]) { const r = bx(g, s * 6.4, 13, 0, 13.4, 1.6, 16.8, dark); r.rotation.z = s * -0.5; r.position.y = 15.6; }
    bx(g, 0, 17.2, 0, 3, 3.2, 16.8, dark); bx(g, 0, 13, 8.05, 24.4, 0.6, 0.2, white);
    // the great doors: a glowing room behind, and two doors standing open
    const inside = new THREE.Mesh(geo, glow('#3a2418', 1)); inside.scale.set(9, 9, 0.2); inside.position.set(0, 4.5, 7.6); g.add(inside);
    for (const s of [-1, 1]) { const d = new THREE.Group(); d.position.set(s * 4.6, 0, 8.1); g.add(d); bx(d, -s * 2.3, 0, 0, 4.4, 9.2, 0.3, red); bx(d, -s * 2.3, 0, 0.18, 4.4, 0.4, 0.1, white); bx(d, -s * 2.3, 8.8, 0.18, 4.4, 0.4, 0.1, white); const x = bx(d, -s * 2.3, 4.4, 0.18, 0.4, 6.2, 0.1, white); x.rotation.z = 0.78 * s; d.rotation.y = s * -1.9; }
    bx(g, -8.5, 8.5, 8.05, 2.6, 2.6, 0.1, w); bx(g, 8.5, 8.5, 8.05, 2.6, 2.6, 0.1, w);
    const silo = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.6, 22, 20), lam('#cfd4dc')); silo.position.set(17, 11, -2); g.add(silo); const cap = new THREE.Mesh(new THREE.SphereGeometry(3.7, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), lam('#9aa2ae')); cap.position.set(17, 22, -2); g.add(cap);
    // the robot: a white body, a head with a glowing face, and an arm that waves
    const rb = new THREE.Group(); rb.position.set(0, 0, 9.6); g.add(rb); bx(rb, -0.6, 0, 0, 0.7, 1.8, 0.7, lam('#d8dde6')); bx(rb, 0.6, 0, 0, 0.7, 1.8, 0.7, lam('#d8dde6')); bx(rb, 0, 1.8, 0, 2.4, 2.4, 1.6, lam('#f6f8fa'));
    bx(rb, 0, 4.3, 0, 1.8, 1.5, 1.5, lam('#f6f8fa')); const eyes = glow('#2a3344', 1); for (const s of [-1, 1]) bx(rb, s * 0.42, 4.8, 0.76, 0.36, 0.36, 0.05, eyes); bx(rb, 0, 5.8, 0, 0.12, 0.8, 0.12, lam('#9aa2ae'));
    const arm = new THREE.Group(); arm.position.set(1.45, 3.9, 0); rb.add(arm); bx(arm, 0, -2.2, 0, 0.6, 2.2, 0.6, lam('#d8dde6')); bx(rb, -1.45, 1.7, 0, 0.6, 2.2, 0.6, lam('#d8dde6'));
    beaconOn(T, 23, 5); hitOf(T, 0, 50, 24, 30);
    T.ring = toWorld(T, [0, 22, 0]); T.lineTo = toWorld(T, [-8, 5, 24]);
    T.shot = { eye: toWorld(T, [12, 9, 46]), at: toWorld(T, [0, 5, 4]), fov: 40 };
    let run = -1; T.answer = () => { run = 0; };
    movers.push((t, dt) => { if (run < 0) return; run += dt; const on = Math.min(1, run * 2); inside.material.color.set('#3a2418').lerp(new THREE.Color(AMB).multiplyScalar(2.4), on); eyes.color.set('#2a3344').lerp(child.clone().multiplyScalar(2.2), on);
      const wv = run > 0.5 && (run < 3.4 || (run % 6) < 1.6); arm.rotation.z += ((wv ? 2.6 + Math.sin(t * 9) * 0.4 : 0) - arm.rotation.z) * Math.min(1, dt * 8); }); }

  // ---- lighting a town, the beacons' pulse, and the pointer's shimmer ------------------------------------------------------------------------------------
  for (const T of list) { T.light = (k) => { T.want = k; if (k > 0.5) T.lit = true; }; T.shimmer = () => { T.shim = 1; }; }
  let pulse = -1; const api = { root, list, byId: (id) => list.find((T) => T.id === id), pulse() { pulse = 0; },
    tick(t, dt) { for (const T of list) { T.k += (T.want - T.k) * Math.min(1, dt * 2.5); if (T.shim > 0) T.shim = Math.max(0, T.shim - dt * 1.4);
        const sh = T.shim * (0.5 + 0.5 * Math.sin(t * 22)); for (const m of T.wins) m.set(Math.min(1.25, T.k * (1 + 0.35 * sh)));
        const B = T.beacon; const p = pulse >= 0 ? Math.max(0, Math.sin(Math.min(1, pulse) * Math.PI)) : 0; B.orb.material.color.copy(child).multiplyScalar(0.25 + T.k * (2.2 + 3 * p)); B.h.material.opacity = T.k * (0.65 + 0.25 * Math.sin(t * 1.6) + 0.6 * p); B.h.scale.setScalar(B.size * 3.2 * (1 + 1.4 * p)); }
      if (pulse >= 0) { pulse += dt / 1.6; if (pulse > 1) pulse = -1; }
      for (const f of movers) f(t, dt); } };
  return api;
}
