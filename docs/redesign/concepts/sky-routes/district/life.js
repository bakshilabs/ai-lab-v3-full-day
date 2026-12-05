// Life that never stops (LOOK-AND-FEEL-UPGRADE.md, A6): about forty walkers with faces on the pavements and the paths, two electric buses, eight
// small cars and six cyclists that keep to the left and wait at the crossroads, and two dogs that run in Kite Park. Everything runs from the town's
// own tick. Nothing here is a level's business.
//
//   buildWalkers(g)   gives back { tick(t, night) }: the walkers, drawn as a few instanced meshes
//   buildTraffic(g)   gives back { tick(t, night), list }: the buses, cars and cyclists on the north half of Tower Road and on Long Street
//   buildDogs(g)      gives back { tick(t, night) }
import { THREE, hash } from '../../level-kit/blocks.js';
import { bake, vbox } from './bake.js';

const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// ---- walkers ---------------------------------------------------------------------------------------------------------------------------------
// the ways they walk: [x1, z1, x2, z2]. Tower Road's pavements leave out the stretch in front of the street view's camera at (16.5, 3.4, 30).
const WAYS = [[14.5, -58, 14.5, -6], [14.5, 6, 14.5, 21], [21.5, -56, 21.5, -6], [21.5, 6, 21.5, 20], [14.5, 38, 14.5, 56], [21.5, 38, 21.5, 55],
  [-80, -3.5, 12, -3.5], [24, -3.5, 78, -3.5], [-80, 3.5, 12, 3.5], [34.5, 3.5, 60, 3.5], [-20, 18, 8, 18], [-6, 10, -6, 26], [-2, -26, 13, -26], [-2, -10, 9, -10], [-2.2, -25, -2.2, -11]];
const SHIRT = ['#e5484d', '#5aa9e6', '#2bb3a3', '#ff8a2a', '#8a63e6', '#f0509b', '#3f8a56', '#2f86d8', '#f4f1e6', '#c9573f'], LEGS = ['#2b3a55', '#3b4a66', '#5b5d68', '#6d4c3a'],
  SKINS = ['#f1c9a0', '#c98d5e', '#8a5a3c', '#f6d7b8'], HAIRS = ['#3a2a1c', '#7a4a22', '#1f2a44', '#b5553a', '#d9d4c8'];
export function buildWalkers(g, { n = 40 } = {}) {
  const P = [   // [w, h, d, pivot y, colour list] for each part; sizes for a grown-up about 2 units tall
    ['legL', 0.2, 0.86, 0.24], ['legR', 0.2, 0.86, 0.24], ['body', 0.6, 0.74, 0.36], ['armL', 0.16, 0.66, 0.18], ['armR', 0.16, 0.66, 0.18], ['head', 0.42, 0.42, 0.4], ['hair', 0.46, 0.16, 0.44], ['eyes', 0.26, 0.07, 0.03]];
  const box = new THREE.BoxGeometry(1, 1, 1), mats = {}, meshes = {};
  const eyeGeo = (() => { const a = new THREE.BoxGeometry(0.28, 1, 1); a.translate(-0.36, 0, 0); const b = a.clone(); b.translate(0.72, 0, 0); const pos = [...a.attributes.position.array, ...b.attributes.position.array], nor = [...a.attributes.normal.array, ...b.attributes.normal.array], idx = [...a.index.array, ...b.index.array.map((v) => v + 24)];
    const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); e.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); e.setIndex(idx); return e; })();
  for (const [name] of P) { const m = new THREE.InstancedMesh(name === 'eyes' ? eyeGeo : box, mats[name] = new THREE.MeshLambertMaterial({ color: '#ffffff' }), n); m.castShadow = name !== 'eyes'; m.receiveShadow = true; m.frustumCulled = false; g.add(m); meshes[name] = m; }
  const who = Array.from({ length: n }, (_, i) => { const w = WAYS[i % WAYS.length], k = 0.92 + hash(i, 2) * 0.14;
    const col = { legL: LEGS[i % 4], legR: LEGS[i % 4], body: SHIRT[(i * 7) % 10], armL: SHIRT[(i * 7) % 10], armR: SHIRT[(i * 7) % 10], head: SKINS[i % 4], hair: HAIRS[(i * 3) % 5], eyes: '#1f2a44' };
    for (const [name] of P) meshes[name].setColorAt(i, new THREE.Color(col[name]));
    const L = Math.hypot(w[2] - w[0], w[3] - w[1]), v = 1.05 + hash(i, 5) * 0.35, pause = 2 + hash(i, 7) * 4;
    return { w, k, L, v, pause, off: hash(i, 9) * 200, stay: i % 7 === 3 }; });
  for (const m of Object.values(meshes)) m.instanceColor.needsUpdate = true;
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3(), O = new THREE.Object3D();
  // one part: placed at (lx, ly, lz) in the walker's own frame, turned about x by sw at its top
  const put = (name, i, x, z, head, k, lx, ly, lz, w, h, d, sw = 0) => { O.position.set(x, 0, z); O.rotation.set(0, head, 0); O.scale.setScalar(k); O.updateMatrix();
    const local = new THREE.Matrix4().makeTranslation(lx, ly, lz).multiply(new THREE.Matrix4().makeRotationX(sw)).multiply(new THREE.Matrix4().makeTranslation(0, -h / 2, 0)).multiply(new THREE.Matrix4().makeScale(w, h, d));
    M4.multiplyMatrices(O.matrix, local); meshes[name].setMatrixAt(i, M4); };
  const hide = (i) => { M4.makeScale(0, 0, 0); for (const [name] of P) meshes[name].setMatrixAt(i, M4); };
  function tick(t, night = 0) {
    const shown = Math.round(6 + (n - 6) * (1 - smooth(0.45, 1, night)));
    who.forEach((p, i) => { if (i >= shown && !p.stay && i >= 6) return hide(i);
      const { w, L, v, pause } = p, leg = L / v, per = 2 * (leg + pause), u = ((t + p.off) % per + per) % per;
      let f, dir, moving = true; if (u < leg) { f = u / leg; dir = 1; } else if (u < leg + pause) { f = 1; dir = 1; moving = false; } else if (u < 2 * leg + pause) { f = 1 - (u - leg - pause) / leg; dir = -1; } else { f = 0; dir = -1; moving = false; }
      const x = w[0] + (w[2] - w[0]) * f, z = w[1] + (w[3] - w[1]) * f, head = Math.atan2((w[2] - w[0]) * dir, (w[3] - w[1]) * dir) + (moving ? 0 : (hash(i, 3) < 0.5 ? 1.57 : -1.57));
      const s = moving ? Math.sin(t * v * 4.2 + i) * 0.5 : 0, k = p.k * 1.16;
      put('legL', i, x, z, head, k, -0.14, 0.86, 0, 0.2, 0.86, 0.24, s); put('legR', i, x, z, head, k, 0.14, 0.86, 0, 0.2, 0.86, 0.24, -s);
      put('body', i, x, z, head, k, 0, 1.6, 0, 0.6, 0.74, 0.36); put('armL', i, x, z, head, k, -0.39, 1.56, 0, 0.16, 0.66, 0.18, -s * 0.8); put('armR', i, x, z, head, k, 0.39, 1.56, 0, 0.16, 0.66, 0.18, s * 0.8);
      put('head', i, x, z, head, k, 0, 2.06, 0, 0.42, 0.42, 0.4); put('hair', i, x, z, head, k, 0, 2.2, -0.02, 0.46, 0.16, 0.44); put('eyes', i, x, z, head, k, 0, 1.92, 0.205, 0.13, 0.07, 0.03); });
    for (const m of Object.values(meshes)) m.instanceMatrix.needsUpdate = true;
  }
  tick(0); return { tick, meshes };
}

// ---- traffic -----------------------------------------------------------------------------------------------------------------------------------
// Lanes keep to the left: Tower Road southbound at x = 19.5 and northbound at x = 16.5; Long Street eastbound at z = -1.5 and westbound at z = 1.5.
// Only the north half of Tower Road carries traffic, so that it never passes the street view's camera south of the crossroads.
const ROUTES = {
  south: [[19.5, -330], [19.5, -6], [21.5, -3.2], [24, -1.5], [430, -1.5]],     // down Tower Road, left into Long Street, east
  north: [[430, 1.5], [24, 1.5], [18.5, -0.5], [16.5, -6], [16.5, -330]],       // west along Long Street, right into Tower Road, north
  east: [[-430, -1.5], [430, -1.5]], west: [[430, 1.5], [-430, 1.5]],
};
function routeOf(pts) { const segs = []; let s = 0; for (let i = 1; i < pts.length; i++) { const [ax, az] = pts[i - 1], [bx, bz] = pts[i], l = Math.hypot(bx - ax, bz - az); segs.push({ ax, az, bx, bz, l, s }); s += l; } return { pts, segs, len: s }; }
const R = Object.fromEntries(Object.entries(ROUTES).map(([k, p]) => [k, routeOf(p)]));
// where on a route each stops for the lights (the distance from its start), and the bus stop at (16.5, -12) for the northbound buses
const STOPLINE = { south: R.south.segs[1].s - 0.4, north: R.north.segs[1].s - 0.4, east: 430 + 13.6, west: 430 - 22.4 };
const BUSSTOP = R.north.segs[3].s + 6;
const at = (r, s) => { s = ((s % r.len) + r.len) % r.len; let g = r.segs[r.segs.length - 1]; for (const q of r.segs) if (s <= q.s + q.l) { g = q; break; } const f = (s - g.s) / g.l; return [g.ax + (g.bx - g.ax) * f, g.az + (g.bz - g.az) * f, Math.atan2(g.bx - g.ax, g.bz - g.az)]; };
const CARS = ['#e5484d', '#2f86d8', '#f4f1e6', '#2bb3a3', '#8a63e6', '#3b4a66', '#ff8a2a', '#dfe3e8'];
export function buildTraffic(g) {
  const HEAD = new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff4dc').multiplyScalar(2.4) }), TAIL = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff3b3b').multiplyScalar(1.6) });
  const GLASS = new THREE.MeshLambertMaterial({ color: '#2a3c5e' });
  const make = (kind, col) => { const p = new THREE.Group(); g.add(p); const lights = new THREE.Group(); p.add(lights);
    const lamp = (x, y, z, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.22, 0.08), mat); m.position.set(x, y, z); lights.add(m); };
    if (kind === 'bus') { vbox(p, 0, 0, 2.4, 9, 0.45, 2.6, '#f6f3ea'); vbox(p, 0, 0, 2.42, 9.02, 0.45, 0.5, '#2bb3a3', { shadow: false }); vbox(p, 0, 0, 2.2, 7, 3.05, 0.35, '#dfe3e8');
      for (const s of [-1, 1]) vbox(p, s * 1.215, 0.3, 0.04, 7.6, 1.6, 1.0, '#2a3c5e', { shadow: false }); vbox(p, 0, 4.51, 2.1, 0.04, 1.4, 1.3, '#2a3c5e', { shadow: false });
      for (const z of [-3, 3]) for (const s of [-1, 1]) vbox(p, s * 1.1, z, 0.3, 1, 0, 0.95, '#1f2a44');
      lamp(-0.8, 0.9, 4.52, HEAD); lamp(0.8, 0.9, 4.52, HEAD); lamp(-0.8, 1.0, -4.52, TAIL); lamp(0.8, 1.0, -4.52, TAIL); }
    else if (kind === 'car') { vbox(p, 0, 0, 1.8, 3.8, 0.3, 0.75, col); vbox(p, 0, -0.25, 1.6, 2.0, 1.05, 0.65, col); vbox(p, 0, -0.25, 1.62, 1.7, 1.12, 0.48, '#2a3c5e', { shadow: false });
      for (const z of [-1.25, 1.25]) for (const s of [-1, 1]) vbox(p, s * 0.82, z, 0.25, 0.7, 0, 0.7, '#1f2a44');
      lamp(-0.6, 0.7, 1.91, HEAD); lamp(0.6, 0.7, 1.91, HEAD); lamp(-0.6, 0.75, -1.91, TAIL); lamp(0.6, 0.75, -1.91, TAIL); }
    else { vbox(p, 0, 0, 0.1, 1.7, 0.75, 0.08, '#3b4a66'); for (const z of [-0.6, 0.6]) vbox(p, 0, z, 0.08, 0.7, 0.05, 0.7, '#1f2a44'); vbox(p, 0, 0.15, 0.14, 0.14, 0.75, 0.6, '#3b4a66');
      vbox(p, 0, -0.1, 0.5, 0.36, 1.3, 0.7, col); vbox(p, 0, 0.05, 0.36, 0.36, 2.0, 0.36, '#f1c9a0'); vbox(p, 0, 0.05, 0.4, 0.42, 2.3, 0.18, '#e5484d'); for (const s of [-1, 1]) vbox(p, s * 0.14, 0.15, 0.12, 0.5, 0.75, 0.6, '#2b3a55');
      lamp(0, 0.9, 0.9, HEAD); }
    bake(p, { name: kind }); return { p, lights }; };
  const list = [];
  const add = (kind, route, s, v, col) => { const m = make(kind, col); list.push({ ...m, kind, route, r: R[route], s, v0: v, v: v, len: kind === 'bus' ? 9 : kind === 'car' ? 3.8 : 1.7, wait: 0, served: -1 }); };
  add('bus', 'north', 430 - 60, 5.5); add('bus', 'south', 300, 5.5);
  [['east', 430 - 40], ['east', 430 + 50], ['west', 430 - 70], ['west', 430 + 30], ['south', 318], ['north', 430 - 25], ['south', 200], ['north', 430 + 90]].forEach(([r, s], k) => add('car', r, s, 7 + hash(k, 2) * 2, CARS[k]));
  [['east', 430 - 18], ['west', 430 - 50], ['north', 430 - 2], ['south', 310], ['east', 430 + 20], ['west', 430 + 10]].forEach(([r, s], k) => add('bike', r, s, 3.2, CARS[(k + 3) % 8]));
  let last = null;
  function tick(t, night = 0) {
    const dt = last == null ? 0 : Math.max(0, Math.min(0.1, t - last)); last = t;
    const phase = Math.floor(t / 8) % 2;   // 0: Long Street goes, 1: Tower Road goes; the lights change every 8 seconds
    for (const c of list) { const [x, z, h] = at(c.r, c.s); c.x = x; c.z = z; c.h = h; }
    for (const c of list) {
      let v = c.v0; const s = ((c.s % c.r.len) + c.r.len) % c.r.len, red = (c.route === 'east' || c.route === 'west') ? phase === 1 : phase === 0, line = STOPLINE[c.route] - c.len / 2;
      if (red && s < line && s > line - 24) v = Math.min(v, Math.max(0, (line - s) * 0.7));
      // the buses wait at the stop by the tower for four seconds each time round
      if (c.kind === 'bus' && c.route === 'north') { const d = BUSSTOP - s; if (d > 0 && d < 20 && c.served !== Math.floor(t / 60)) v = Math.min(v, Math.max(0, d * 0.6)); if (d <= 0.2 && d > -0.5 && c.served !== Math.floor(t / 60)) { c.wait += dt; v = 0; if (c.wait > 4) { c.served = Math.floor(t / 60); c.wait = 0; } } }
      // keep a gap to whatever is ahead in the same lane
      const fx = Math.sin(c.h), fz = Math.cos(c.h);
      for (const o of list) { if (o === c) continue; const dx = o.x - c.x, dz = o.z - c.z, ahead = dx * fx + dz * fz, side = Math.abs(-dx * fz + dz * fx); if (ahead > 0 && ahead < 20 && side < 1.3) v = Math.min(v, Math.max(0, (ahead - (c.len + o.len) / 2 - 1.6) * 0.8)); }
      c.v += (v - c.v) * Math.min(1, dt * 3); c.s += c.v * dt;
      const [x, z, h] = at(c.r, c.s); c.p.position.set(x, 0, z); c.p.rotation.y = h; c.lights.visible = night > 0.3 || c.kind === 'bike'; }
  }
  tick(0); return { tick, list };
}

// ---- two dogs that run in Kite Park ----------------------------------------------------------------------------------------------------------
export function buildDogs(g) {
  const dogs = ['#c98a4a', '#f4f1e6'].map((col, k) => { const p = new THREE.Group(); g.add(p); const body = new THREE.Group(); p.add(body);
    vbox(body, 0, 0, 0.36, 0.8, 0.35, 0.34, col); vbox(body, 0, 0.45, 0.3, 0.32, 0.6, 0.3, col); vbox(body, 0, 0.66, 0.16, 0.16, 0.62, 0.12, '#1f2a44', { shadow: false });
    vbox(body, 0, -0.45, 0.08, 0.3, 0.62, 0.08, col); for (const s of [-1, 1]) vbox(body, s * 0.12, 0.42, 0.06, 0.1, 0.84, 0.14, '#6d4c3a');
    for (const z of [-0.3, 0.3]) for (const s of [-1, 1]) vbox(body, s * 0.12, z, 0.1, 0.1, 0, 0.36, col);
    bake(body, { name: 'dog' }); return { p, body }; });
  function tick(t, night = 0) { dogs.forEach(({ p, body }, k) => { const a = t * 0.55 + k * 2.6, cx = k ? -15.5 : 3.8, cz = k ? 22 : 23.4; const x = cx + Math.sin(a) * 3.6, z = cz + Math.sin(a * 2) * 2.2, dx = Math.cos(a) * 3.6, dz = Math.cos(a * 2) * 4.4;
    p.position.set(x, 0, z); p.rotation.y = Math.atan2(dx, dz); body.position.y = Math.abs(Math.sin(t * 9 + k)) * 0.12; p.visible = night < 0.9; }); }
  tick(0); return { tick };
}
