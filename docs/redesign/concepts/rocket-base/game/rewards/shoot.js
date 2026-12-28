// The scenes of shoot.html (PART-2-PLAN.md, section 11): the postcard in the child's colour, the cover, the fact's picture and the badge. The crowd's view of
// the lift-off, its flame and its white column are copied from levels/5-t-minus-60/scene.js (LAWNV, lawnFolk, flame, plume), and the parachutes from
// levels/4-abort-drill/scene.js (chute), because those files do not export them. Nothing here is loaded by the game.
import '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, fit, cam } from '../../../level-kit/stage.js';
import { buildBase, groundAt } from '../../base/base.js';
import { kestrel } from '../../base/rocket.js';
import { mat, BANDS } from '../../base/mats.js';
import { crowd } from '../../base/folk.js';
import { ROCKET_AT } from '../../base/layout.js';

const NUM = (n, d) => (QS.has(n) ? QS.get(n).split(',').map(Number) : d), V = (...a) => new THREE.Vector3(...a);
const camOf = (o) => { const c = NUM('cam', []); return c.length >= 6 ? { ...o, eye: c.slice(0, 3), at: c.slice(3, 6), fov: c[6] || o.fov } : o; };
let s;

// the flame of the third round: three plain strong cones, drawn over the steam. len is the length of the outermost one
function flameOf(parent, len, w = 1) { const g = new THREE.Group(); parent.add(g);
  [[1.3, 9, '#fff3c0', 1], [2.2, 14, '#ffc21f', 0.95], [3.0, 20, '#ff5a14', 0.9]].forEach(([r, h, c, o], i) => { const k = len / 20, m = new THREE.Mesh(new THREE.ConeGeometry(r * w, h * k, 24, 1, true), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false })); m.rotation.x = Math.PI; m.position.y = -h * k / 2; m.renderOrder = 40 - i; g.add(m); });
  return g; }

function postcard() {
  const colour = QS.get('colour') || 'coral', RISE = NUM('rise', [14])[0];
  s = newScene(40); const B = buildBase(s, { room: 'control', hour: NUM('hour', [6.3])[0], people: [], colour, patch: 'kestrel', rocket: 'pad', tower: true, badges: 4, floods: NUM('floods', [0.12])[0], centre: [-2, 10], shadowHalf: 50 }), K = B.rocket, G = B.room.group;
  B.setFlags(5, colour); B.setWind(1); if (B.crawler) B.crawler.root.visible = false; if (B.controlWarmMesh) B.controlWarmMesh.visible = false;
  const RW = (x, y, z) => { G.updateMatrixWorld(true); return G.localToWorld(V(x, y, z)); }; [-9, -4.5, 0, 4.5, 9].forEach((x, i) => { const p = RW(x + 2, 0, -24); B.flags[i].f.position.set(p.x, 0, p.z); });
  // the crowd's view (LAWNV): x, z, eye height, how far ahead the crowd stands, tip, lens, lens shift, the turn to the right in degrees. The postcard is a narrower
  // shape than the level's picture, so the camera turns less far (17 degrees and not 33) and the floodlights are weaker, so that the flame is the brightest thing
  const [PX, PZ] = ROCKET_AT.pad, L = NUM('lawnv', [5, 95, 1.1, 3.0, 0, 62, 0.40, 17]), slide = NUM('left', [0])[0];
  const eye = V(L[0], groundAt(L[0], L[1]) + L[2], L[1]), dir = V(PX - L[0], 0, PZ - L[1]).normalize(), aim = dir.clone().applyAxisAngle(V(0, 1, 0), -L[7] * Math.PI / 180), right = V(-aim.z, 0, aim.x);
  const SPOTS = NUM('spots', [0.15, 0.85, 1.4, 1.95, 2.35]), TURN = [1.5, 0.3, 1.6, 0.5, 1.5], POSE = NUM('poses', [2, 1, 2, 1, 2]);
  const g = new THREE.Group(); B.g.add(g); const folk = crowd(g, SPOTS.map((o, i) => { const x = L[0] + aim.x * (L[3] + (i % 2) * 0.7) + right.x * o, z = L[1] + aim.z * (L[3] + (i % 2) * 0.7) + right.z * o; return [x, groundAt(x, z), z, Math.atan2(PX - x, PZ - z) + TURN[i]]; }));
  folk.forEach((p, i) => { p.look([PX, 18, PZ]); if (POSE[i] === 1) p.pose('point'); if (POSE[i] === 2) p.cheer(600); });
  const lamp = new THREE.PointLight('#ffb878', NUM('lamp', [34])[0], 22, 1.2), c = eye.clone().addScaledVector(aim, L[3]).addScaledVector(right, 1.62); lamp.position.copy(c).addScaledVector(V(PX - c.x, 0, PZ - c.z).normalize(), 5); lamp.position.y += 3; s.scene.add(lamp);
  // Kestrel has risen: the whole flame under it, the top of the steam, and the white column between them
  K.root.position.y += RISE; const F = NUM('flame', [13.6, 1]); flameOf(K.root, F[0], F[1]);
  for (let i = 0; i < 120; i++) { for (let n = 0; n < 2; n++) { const a = Math.random() * Math.PI * 2; B.steam.puff(PX + Math.cos(a) * 4, 2, PZ + Math.sin(a) * 4, 1, 3.2 * 0.9, [Math.cos(a) * 5, 0.2, Math.sin(a) * 5]); } B.steam.tick(0, 0.05); }
  eye.addScaledVector(right, -slide); const at = eye.clone().addScaledVector(aim, 10), SH = NUM('shift', [L[6]])[0];
  Object.assign(s, { eye: eye.toArray(), at: at.toArray(), fov: L[5], still: true, bloom: NUM('bloom', [0.25])[0], camera: (k) => { const a = k.aspect; k.position.copy(eye); k.up.set(0, 1, 0); k.lookAt(at); k.fov = L[5]; k.setViewOffset(a, 1, 0, -SH, a, 1); k.aspect = a; } });
  s.tick = (t, dt) => { B.tick(t, 0); for (const p of folk) p.tick(t, dt); };
}

function cover() {   // the base map's own place and lens (MAPCAM in ../game.js), looking a little higher, so that the whole of Kestrel is in the picture
  s = newScene(60); const B = buildBase(s, { hour: 16, rocket: 'pad', people: [], flags: 0, centre: [4, 4], shadowHalf: 74 }); if (B.crawler) B.crawler.root.visible = false;
  Object.assign(s, camOf({ eye: [-4, 36, 84], at: [-4, 23, 0], fov: 36 }), { still: true, minAspect: 2.4, bloom: 0.4 }); s.tick = (t, dt) => B.tick(t, dt);
}

const cyl = (g, x, y, z, r0, r1, h, m, seg = 48) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, seg), m); o.position.set(x, y + h / 2, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
const box = (g, x, y, z, w, h, d, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };

function fact() {
  const [X, Z] = NUM('pad', [31, 78]); s = newScene(60); const B = buildBase(s, { hour: 11, rocket: 'none', people: [], flags: 0, animals: false, centre: [X, Z], shadowHalf: 50 }); if (B.crawler) B.crawler.root.visible = false;
  const y0 = 0.9, P = new THREE.Group(); P.position.set(X, y0, Z); s.g.add(P);
  cyl(P, 0, -6, 0, 10.4, 10, 6.8, mat('#b9bcc2', { rough: 0.8 })); cyl(P, 0, 0.8, 0, 9.4, 9.4, 0.06, mat('#1f9a96', { rough: 0.7 })); cyl(P, 0, 0.86, 0, 6.6, 6.6, 0.06, mat('#f6f6f2', { rough: 0.7 }));
  const R = new THREE.Group(); R.position.y = 8.9; P.add(R); const white = mat('#f6f7f8', { rough: 0.45 }), dark = mat('#2c3039', { rough: 0.5, metal: 0.3 });
  cyl(R, 0, 0, 0, 3, 3, 30, white); cyl(R, 0, 21, 0, 3.05, 3.05, 2.2, mat('#4fb3e8', { rough: 0.45 })); cyl(R, 0, 30, 0, 2.7, 2.7, 0.5, dark); cyl(R, 0, -1.3, 0, 1.7, 1.2, 1.4, dark, 32);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.5, L = new THREE.Group(); L.rotation.y = a; R.add(L); const leg = box(L, 0, 0.9, 5.0, 0.9, 0.5, 7.2, dark); leg.rotation.x = 0.62; const st = box(L, 0, 3.6, 4.4, 0.35, 0.35, 5.2, dark); st.rotation.x = 1.08; box(L, 0, -1.25, 7.9, 1.6, 0.35, 1.6, dark);
    const q = new THREE.Group(); q.rotation.y = a + 0.75; q.position.y = 27.6; R.add(q); for (const x of [-0.75, 0, 0.75]) { box(q, x, 0, 3.9, 0.22, 1.72, 0.4, dark); box(q, 0, x, 3.9, 1.72, 0.22, 0.4, dark); } box(q, 0, 0, 3.4, 0.3, 0.3, 0.9, dark); }
  flameOf(R, 9, 0.5).position.y = -1.2;
  for (let i = 0; i < 60; i++) { if (i % 2)  { const a = Math.random() * Math.PI * 2; B.steam.puff(X + Math.cos(a) * 3, y0 + 1.6, Z + Math.sin(a) * 3, 1, 1.7, [Math.cos(a) * 5.5 - 1.6, -0.3, Math.sin(a) * 5.5 - 0.8]); } B.steam.tick(0, 0.05); }
  const C = camOf({ eye: [X - 56, y0 + 10, Z + 21], at: [X - 2, y0 + 10, Z - 10], fov: 48 }), E = V(...C.eye), A = V(...C.at), SH = 0.24, f = A.clone().sub(E).normalize(), r = f.clone().cross(V(0, 1, 0)).normalize(), u = r.clone().cross(f);
  // the pale dashed line of its way down: from the top left of the sky to the nose
  const nose = V(X, y0 + 8.9 + 31.4, Z), D = E.distanceTo(nose), far = (x, y) => { const h = Math.tan(C.fov * Math.PI / 360); return E.clone().addScaledVector(f, D).addScaledVector(r, x * h * D * 4 / 3).addScaledVector(u, (y + SH * 2) * h * D); };
  const curve = new THREE.QuadraticBezierCurve3(far(-0.94, 0.88), far(...NUM('bend', [0.3, 0.99])), nose); const dm = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.9, fog: false, toneMapped: false });
  const n = 15; for (let i = 0; i < n; i++) { const a = curve.getPointAt((i + 0.1) / n), b = curve.getPointAt((i + 0.65) / n), o = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, a.distanceTo(b), 8), dm); o.position.copy(a.clone().add(b).multiplyScalar(0.5)); o.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); s.g.add(o); }
  Object.assign(s, C, { still: true, bloom: 0.3, camera: (k) => { const a = k.aspect; k.position.copy(E); k.up.set(0, 1, 0); k.lookAt(A); k.fov = C.fov; k.setViewOffset(a, 1, 0, -SH, a, 1); k.aspect = a; } });   // a level camera with a lens shift, so that the booster stands upright s.tick = (t) => { B.tick(t, 0); };
}

function badge() {
  const paper = '#fffdf6'; s = newScene(20, { haze: 0, sun: [-14, 26, 22], sunPower: 1.9, lightPower: 1.7, sunColour: '#fff4e0', skyLight: '#ffffff', groundLight: '#fff2dc' }); s.scene.background = new THREE.Color(paper);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.MeshBasicMaterial({ color: paper, toneMapped: false, fog: false })); back.position.z = -40; s.g.add(back);
  const hold = new THREE.Group(); s.g.add(hold); const K = kestrel(hold, { part: 'top' }), C = K.capsule; hold.attach(C); K.root.visible = false; const ck = 0.62; C.scale.setScalar(ck); C.position.set(0, -10.4, 0); C.rotation.y = 0.35;
  for (const n of ['antennaDish', 'cameraPod', 'boltRing', 'hatch']) if (K.parts[n]) for (const l of K.parts[n].line) l.visible = false;
  const R2 = 2.7, band = new THREE.Mesh(new THREE.CylinderGeometry(R2 * 0.915, R2 * 1.0, 1.35, 48), mat(BANDS.coral || '#f2664e', { rough: 0.45 })); band.scale.set(1.035, 1, 1.035); band.position.y = 1.0; C.add(band); cyl(C, 0, -0.35, 0, R2 * 0.8, R2, 0.4, mat('#5a606c', { rough: 0.5 }));
  const top = V(0, -10.4 + 10.2 * ck, 0), lm = mat('#3a3f4a');
  // the three canopies of Abort Drill's escape, twelve gores each, with every line led to the capsule's tip
  const chute = (x, y, z, r, tilt) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.z = tilt; hold.add(g); const n = 12; for (let i = 0; i < n; i++) g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 3, 10, i * Math.PI * 2 / n, Math.PI * 2 / n, 0, Math.PI * 0.47), mat(i % 2 ? '#f6f4ee' : '#e8602a', { rough: 0.8, side: 'double' })));
    g.updateMatrixWorld(true); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, p = g.localToWorld(V(Math.cos(a) * r * 0.99, r * Math.cos(Math.PI * 0.47), Math.sin(a) * r * 0.99)), o = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, p.distanceTo(top), 6), lm); o.position.copy(p.clone().add(top).multiplyScalar(0.5)); o.quaternion.setFromUnitVectors(V(0, 1, 0), p.clone().sub(top).normalize()); hold.add(o); } };
  chute(0, 2.3, -2.6, 3.3, 0); chute(-3.3, 0.6, 0.6, 3.3, 0.3); chute(3.3, 0.8, 0, 3.3, -0.3);
  Object.assign(s, camOf({ eye: [0, -9, 40], at: [0, -3.1, 0], fov: 27 }), { still: true, minAspect: 1, bloom: 0, ao: 0 });
}

({ postcard, cover, fact, badge })[QS.get('shot')]();
let n = 0; const tick = s.tick; s.tick = (t, dt) => { if (tick) tick(t, dt); fit(); if (++n === 8) window.shotReady = true; }; void cam;
setScene(s); start();
