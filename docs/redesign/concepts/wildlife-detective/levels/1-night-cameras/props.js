// Night Cameras: the few things this level needs that the shared reserve does not give. They are listed in NOTES.md so that they can move into
// the reserve later. None of them is land, water, an animal or a person.
//   stickProp     a long measuring stick laid on the ground, in two bands each about as long as an otter's body (the brief compares lengths with
//                 "the stick's first band"; the reserve's upright stick has bands of a quarter of a unit, which cannot make that true)
//   reedStem      a short green reed stem, for the water vole to eat
//   web           a spider's web across the nest hole at Kingfisher Bank
//   desk, monitor, spotterBox, corkBoard   the furniture of the Hide's night watch: a low timber desk, Spotter's screen in a timber frame, Spotter's
//                 own small box with one glass eye and five lamps, and a cork board on a stand
import { THREE, Boxes, vcMat, jit, hash } from '../../reserve/common.js';
import { GUESS } from '../../reserve/machines.js';
const grp = (parent, pos = [0, 0, 0], ry = 0) => { const g = new THREE.Group(); g.position.set(...pos); g.rotation.y = ry; parent.add(g); return g; };
const add = (g, b, mat = vcMat('plain'), shadow = true) => { const m = b.mesh(mat, { shadow }); g.add(m); return m; };
const glowMat = (hex, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), toneMapped: true });
export const BAND = 1.1;

export function stickProp(parent, pos, ry = 0, s = 1) { const g = grp(parent, pos, ry), b = new Boxes();
  for (let i = 0; i < 2; i++) b.box((-BAND / 2 + i * BAND) * s - BAND / 2 * s + BAND * s / 2, 0, 0, BAND * s, 0.06 * s, 0.13 * s, i ? '#f2f2ee' : '#d9533e', { top: i ? '#fbfbf6' : '#e8664f' });
  for (const x of [-BAND, 0, BAND]) b.box(x * s, 0, 0, 0.035 * s, 0.085 * s, 0.16 * s, '#232a31');
  add(g, b); g.userData.kind = 'stick'; return g; }

export function reedStem(parent, pos) { const g = grp(parent, pos, 0.4), b = new Boxes(); b.box(0, 0, 0, 0.018, 0.018, 0.34, '#6f9a3e', { rx: 0.5 }); b.box(0.01, 0.06, 0.12, 0.05, 0.004, 0.12, '#88b24c', { rx: 0.7 }); add(g, b); return g; }

export function web(parent, pos, ry = 0, r = 0.26) { const g = grp(parent, pos, ry), m = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(1.3), transparent: true, opacity: 0.75, depthWrite: false });
  const line = (x0, y0, x1, y1) => { const L = Math.hypot(x1 - x0, y1 - y0), q = new THREE.Mesh(new THREE.BoxGeometry(L, 0.006, 0.004), m); q.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0); q.rotation.z = Math.atan2(y1 - y0, x1 - x0); g.add(q); };
  const N = 9; for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2; line(0, 0, Math.cos(a) * r, Math.sin(a) * r); }
  for (let k = 1; k <= 4; k++) { const rr = r * k / 4.4; for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, b2 = (i + 1) / N * Math.PI * 2; line(Math.cos(a) * rr, Math.sin(a) * rr, Math.cos(b2) * rr * 0.97, Math.sin(b2) * rr * 0.97); } }
  g.userData.kind = 'web'; return g; }

// the kingfishers' nest hole and their bare perch on the face of Kingfisher Bank. The reserve's own hole and perch lie inside the bank's earth
// (the land there stands 2.4 high, and the hole is at 1.65, behind the face), so this level puts a hole and a perch on the face that can be seen.
// (the face that can be seen stands at x = 15.0 from z = -9 to -11.2, found by casting a ray at it)
export function nestBank(parent) { const g = grp(parent), b = new Boxes(), hole = [14.97, 1.62, -9.6], perch = [13.75, 2.43, -10.83];
  b.box(hole[0] - 0.02, hole[1] - 0.25, hole[2], 0.1, 0.5, 0.36, '#2a1e16'); b.box(hole[0] - 0.02, hole[1] - 0.18, hole[2], 0.1, 0.36, 0.5, '#2a1e16');
  b.box(hole[0] + 0.02, hole[1] - 0.3, hole[2], 0.04, 0.6, 0.62, '#c8a274');                                                  // a pale sandy rim round it
  b.box(14.4, 2.3, -10.65, 1.7, 0.13, 0.13, '#7a7066', { ry: -0.25, rz: -0.08 }); b.box(13.85, 2.42, -11.0, 0.6, 0.07, 0.07, '#8a8076', { ry: 0.5, rz: 0.2 });
  add(g, b, vcMat('wet')); g.hole = hole; g.perch = perch; return g; }

// a low timber desk: top w (along local x) by d (local z), standing h high
export function desk(parent, pos, ry, w, d, h) { const g = grp(parent, pos, ry), b = new Boxes();
  for (let i = 0; i < 6; i++) b.box(-w / 2 + (i + 0.5) * w / 6, h - 0.06, 0, w / 6 * 0.98, 0.06, d, jit('#8d6c4c', i, 3, 0.07), { top: jit('#a07d58', i, 4, 0.06) });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(sx * (w / 2 - 0.08), 0, sz * (d / 2 - 0.08), 0.08, h - 0.06, 0.08, '#5f4733');
  b.box(0, h * 0.35, d / 2 - 0.08, w - 0.2, 0.05, 0.04, '#5f4733'); add(g, b, vcMat('wet')); return g; }

// Spotter's screen in a timber frame, facing local +z. Its glass is lit from behind while a photograph is on it, and it casts a cool light into the Hide
export function monitor(parent, pos, ry, w, h, foot = 0.45) { const g = grp(parent, pos, ry), b = new Boxes(), f = 0.07, ft = Math.max(foot, f + 0.05);
  b.box(0, -f, -0.05, w + 2 * f, f, 0.12, '#6e5238', { top: '#86664a' }); b.box(0, h, -0.05, w + 2 * f, f, 0.12, '#6e5238', { top: '#86664a' });
  for (const s of [-1, 1]) b.box(s * (w / 2 + f / 2), 0, -0.05, f, h, 0.12, '#6e5238');
  b.box(0, 0, -0.1, w, h, 0.04, '#141a1c'); b.box(0, -ft + 0.04, -0.12, 0.14, ft - f - 0.04, 0.1, '#5f4733'); b.box(0, -ft, -0.12, 0.5, 0.04, 0.3, '#5f4733');
  add(g, b, vcMat('wet')); const glass = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glowMat('#0d1519', 1)); glass.position.set(0, h / 2, -0.07); g.add(glass);
  const light = new THREE.PointLight('#bcd4ff', 0, 4.5, 1.6); light.position.set(0, h / 2, 0.6); g.add(light);
  g.glass = glass; g.setGlow = (k) => { glass.material.color.set('#0d1519').lerp(new THREE.Color('#5d7482'), k); light.intensity = 1.6 * k; }; g.userData.kind = 'screen'; return g; }

// Spotter's own small box with one glass eye and five lamps, which sits on top of the screen. setLamps(n) lights n of the five lamps in violet
export function spotterBox(parent, pos, ry) { const g = grp(parent, pos, ry), b = new Boxes();
  b.box(0, 0, 0, 0.42, 0.2, 0.2, '#4b5560', { top: '#56616c' }); b.box(0, 0.2, 0, 0.44, 0.03, 0.22, '#3b4450'); b.box(-0.12, 0.04, 0.1, 0.13, 0.13, 0.02, '#1c242b');
  add(g, b); const lens = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.03), new THREE.MeshPhongMaterial({ color: '#0c1218', specular: '#c9d6f0', shininess: 120 })); lens.position.set(-0.12, 0.105, 0.11); g.add(lens);
  const iris = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.01), glowMat('#a8b8ff', 2.2)); iris.position.set(-0.12, 0.105, 0.128); g.add(iris);
  const lamps = []; for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.032, 0.02), glowMat('#3a3348', 1)); l.position.set(0.0 + i * 0.045, 0.1, 0.105); g.add(l); lamps.push(l); }
  let lit = 0, blink = 0; g.setLamps = (n) => { lit = n; lamps.forEach((l, i) => l.material.color.copy(i < n ? new THREE.Color(GUESS).multiplyScalar(2.6) : new THREE.Color('#3a3348'))); };
  g.userData.kind = 'spotter'; g.userData.machine = true; g.iris = iris;
  g.look = () => { blink = 0.6; }; g.act = () => new Promise((res) => { let k = 0; const step = () => { k++; g.setLamps(k % 2 ? 5 : lit); if (k < 6) setTimeout(step, 90); else { g.setLamps(lit); res(); } }; step(); });
  g.tick = (t, dt) => { blink = Math.max(0, blink - dt); iris.scale.setScalar(1 + Math.sin(t * 2.1) * 0.08 + blink * 0.6); iris.position.x = -0.12 + Math.sin(t * 0.7) * 0.012; };
  return g; }

// a cork board on a stand, facing local +z, w wide and h high, with its bottom edge at local y = 0
export function corkBoard(parent, pos, ry, w, h, leg = 0.32) { const g = grp(parent, pos, ry), b = new Boxes(), f = 0.05; leg = Math.max(0.05, leg);
  const n = 14, m = 6; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) b.box(-w / 2 + (i + 0.5) * w / n, j * h / m, 0, w / n * 1.01, h / m * 1.01, 0.04, jit('#b98a5a', i, j, 0.1));
  b.box(0, -f, 0.0, w + 2 * f, f, 0.08, '#6e5238'); b.box(0, h, 0.0, w + 2 * f, f, 0.08, '#6e5238'); for (const s of [-1, 1]) b.box(s * (w / 2 + f / 2), -f, 0, f, h + 2 * f, 0.08, '#6e5238');
  for (const s of [-1, 1]) b.box(s * (w / 2 - 0.1), -leg, -0.08, 0.06, leg, 0.06, '#5f4733');
  add(g, b, vcMat('plain')); g.userData.kind = 'board'; return g; }

// the yellow handle on the inside of the shutter: grey while it cannot be clicked, yellow when it can
export function handle(parent, pos, ry) { const g = grp(parent, pos, ry), mat = new THREE.MeshLambertMaterial({ color: '#6f685c' }); const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.09, 0.09), mat); g.add(m);
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.05, 0.12), mat); p.position.set(s * 0.22, 0, -0.06); g.add(p); }
  g.setOn = (on) => { mat.color.set(on ? '#ffdf3d' : '#6f685c'); if (on) mat.color.multiplyScalar(1.35); mat.emissive = new THREE.Color(on ? '#5a4800' : '#000000'); }; return g; }
export { hash };
