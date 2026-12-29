// The four reward pictures of stage 1 and the invitation of stage 2 (PART-2-PLAN.md section 9), each built from the shared farm in ../../farm/. shoot.html?shot=... opens one, and
// window.shotReady is true when it has been drawn. Nothing here is loaded by the game.
import '../../../level-kit/shell.js';
import { setScene, start, QS, cam, THREE } from '../../../level-kit/stage.js';
import { mat, box, cyl, ball, rbox, group, hash } from '../../farm/mats.js';
import { farmScene, farmCamera, buildFarm, truck } from '../../farm/farm.js';
import { robot } from '../../farm/robots.js';
import { person, dog, hen, goat, cat } from '../../farm/folk.js';
import { apple } from '../../farm/produce.js';

const shot = QS.get('shot') || 'postcard', CAM = (QS.get('cam') || '').split(',').map(Number), num = (k, d) => (QS.get(k) ? QS.get(k).split(',').map(Number) : d);
const camOf = (o) => (CAM.length >= 6 && CAM.every(Number.isFinite) ? { eye: CAM.slice(0, 3), at: CAM.slice(3, 6), fov: CAM[6] || o.fov } : o);
const ready = (frames = 6) => { let n = 0; const f = () => { if (++n > frames) window.shotReady = true; else requestAnimationFrame(f); }; requestAnimationFrame(f); };

// ---- the postcard, "Pip's first good harvest": the orchard of New Season Harvest at 17:30 -------------------------------------------------------------
async function postcard() {
  const { makeOrchard } = await import('../../levels/5-new-season-harvest/orchard.js');
  const O = makeOrchard({ emblem: 'apple', pumpkin: 'kept' }), p = num('p', [44.5, 2]), g = O.Y(...p), eye = [p[0] + 2.6, g + 1.0, p[1] + 3.4];
  farmCamera(O.s, { ...camOf({ eye, at: [p[0], g + 0.7, p[1]], fov: 42 }), near: 0.05 });
  // places are given as steps along the camera's own view: f steps on from the eye, r steps to the right
  const L = Math.hypot(2.6, 3.4), F = [-2.6 / L, -3.4 / L], R = [-F[1], F[0]], spot = (f, r) => [eye[0] + F[0] * f + R[0] * r, eye[2] + F[1] * f + R[1] * r];
  const put = (o, [x, z], y = 0) => { o.position.set(x, O.Y(x, z) + y, z); return o; }, face = (o, add = 0) => { O.faceTo(o, eye[0], eye[2]); o.rotation.y += add; return o; };
  O.setTime(num('hour', [17.1])[0]);   // the sun of a few minutes earlier than the level's 17:30, because at 17:30 the picture is red and not golden
  O.photoTree.visible = O.trolley.visible = O.biscuit.visible = O.clover.visible = O.people.rosa.visible = O.people.nell.visible = O.ladder.visible = false; for (const a of O.photos) a.mesh.visible = false;
  face(put(O.pip, spot(...num('pip', [3.5, -0.75]))), 0.12); O.pip.emblem(null); O.pip.face('proud'); O.pip.lamp('sure');
  // the arm is held out towards the camera with the hand up, and the apple sits upright in it
  const A = O.pip.parts.arm, [a, b, c, d] = num('arm', [-0.9, 0.35, -1.5, 0]); A.sh.rotation.set(a, 0, b); A.el.rotation.set(c, 0, 0); A.wr.rotation.set(d, 0, 0);
  const ap = apple(A.grip, { id: 'pc', colour: 'red', size: 'medium', skin: 'smooth' }, { scale: 2.3, autumn: true }); ap.position.set(0, -0.1, 0); ap.rotation.x = Math.PI;
  O.pip.look(0.1, 0);
  const { kit, mina, joe } = O.people;
  // the baskets go down, so that both hands are free to cheer
  for (const who of [kit, mina]) { for (const o of [...who.joints.armL.hand.children]) if (o.isGroup && o.position.y < -0.1) o.visible = false; who.pose('stand'); who.joints.armL.sh.rotation.set(-0.15, 0, -2.5); who.joints.armR.sh.rotation.set(-0.15, 0, 2.5); }   // both arms up and out
  face(put(kit, spot(...num('kit', [4.1, -1.75]))), 0.1); kit.face('grin'); face(put(mina, spot(...num('mina', [4.0, 0.3]))), -0.05); mina.face('laugh');
  face(put(joe, spot(...num('joe', [5.6, -0.35]))), 0.1); joe.pose('hold'); joe.face('smile');
  put(O.truck, spot(...num('truck', [8.4, 2.6]))); O.truck.rotation.y = num('tt', [2.5])[0]; O.truck.fill(Array.from({ length: 10 }, (_, i) => [['red'], ['greening', 'red'], ['red', 'russet']][i % 3]));
  // the crates are heaped, so that the apples in them can be seen from below
  const AP = [mat('#c8322a', { clear: true, rough: 0.35 }), mat('#8fbf48', { clear: true, rough: 0.35 }), mat('#d6452c', { clear: true, rough: 0.35 })]; O.crates.forEach((c, i) => { for (let k = 0; k < 13; k++) ball(c, -0.3 + (k % 5) * 0.15, 0.42 + (k > 9 ? 0.1 : (k % 5 === 2 ? 0.05 : 0)), -0.16 + Math.floor(k / 5) * 0.16, 0.085, AP[(k + i) % 7 === 0 ? 1 : (k % 2 ? 0 : 2)], { seg: 12, seg2: 9 }); });
  O.s.sun.intensity *= num('sun', [1.35])[0];
  O.truck.traverse((m) => { if (m.isMesh && m.geometry.type === 'PlaneGeometry') m.visible = false; });   // no words in the picture, so the truck's own sign is left off
  O.s.tick = (t, dt) => { O.tick(Math.min(t, 0.9), dt);   /* held before the first blink */ if (O.s.sky) O.s.sky.tick(t, cam.position); };
  setScene(O.s); start(); ready(8); }

// ---- the cover: the farm map's own camera at 10:00 in summer, everyone in the map's places at the map's size, no signs -------------------------------------
function cover() {
  const s = farmScene(10, { half: 70, centre: [4, 0, -4], minAspect: 1.5 }); farmCamera(s, { ...camOf({ eye: [-16, 24, 64], at: [4, 4, -14], fov: 46 }), near: 0.5, far: 3000 });
  const F = buildFarm(s, { season: 'summer', time: 10, emblem: null, near: [-2, -10] }), FIG = 3.0, cast = [], add = (o, turn) => { o.scale.setScalar(FIG); o.rotation.y = turn; cast.push(o); return o; }, at = (x, z, dy = 0) => [x, F.ground(x, z) + dy, z];
  F.group.traverse((m) => { const t = m.isMesh && m.material.map, c = t && t.userData && t.userData.canvas; if (c && t.wrapS === THREE.ClampToEdgeWrapping && c.width > c.height * 1.2) m.visible = false; });   // no words in the picture: the painted signs are left off
  add(person(s.g, 'nell', { at: at(19.2, -16.2), pose: 'basket', mood: 'smile' }), -1.9); add(person(s.g, 'joe', { at: at(3.5, -19.8), pose: 'hips', mood: 'smile' }), -0.6);
  add(person(s.g, 'kit', { at: at(9.5, -27.5), pose: 'point', mood: 'grin' }), 0.5); add(person(s.g, 'mina', { at: at(12.5, -27), pose: 'cheer', mood: 'smile' }), -0.4); add(dog(s.g, { at: at(7.5, -14.5) }), -0.8);
  for (let i = 0; i < 3; i++) add(hen(s.g, { at: at(9 + i * 2.2, -33.5 + (i % 2) * 1.5), phase: i, colour: ['#9a5a2e', '#f0ede4', '#5a4a3a'][i] }), i * 2.1);
  add(goat(s.g, { at: at(-29.5, -27) }), 1.2); add(cat(s.g, { at: at(-3.4, -19.2, 0.62) }), 0.8);
  for (const [n, x, z, t] of [['pip', -4.4, -14.6, -1.2], ['digby', -30.5, 22.2, Math.PI / 2], ['fern', 24, 0.5, -1.4], ['drip', 14.2, 11.6, 0.4]]) add(robot(s.g, n, { at: at(x, z), lamp: 'sure', mood: 'happy', emblem: null }), t);
  { const T = truck(s.g, { at: at(40.5, -44.2), turn: Math.PI / 2, crates: 0 }); T.scale.setScalar(2.3); cast.push(T); }
  s.tick = (t, dt) => { F.tick(t, dt); for (const o of cast) if (o.tick) o.tick(t, dt); if (s.sky) s.sky.tick(t, cam.position); };
  setScene(s); start(); ready(); }

// ---- the fact: a soft hand picking a strawberry, in a raised bed inside the greenhouse -------------------------------------------------------------------
const RED = mat('#d3202a', { clear: true, rough: 0.3 }), CAP = mat('#4f9a36', { rough: 0.7 }), DOT = mat('#f3dc9a', { rough: 0.6 }), LEAF = [mat('#2f6b2a', { rough: 0.75 }), mat('#3a7a31', { rough: 0.75 }), mat('#275c26', { rough: 0.75 })], STALK = mat('#6fa04a', { rough: 0.8 });
// a strawberry hangs from its cap, which stands at the given point; it is a red ball stretched 1.3 times downwards and narrower at its tip
function strawberry(parent, at, k = 1) { const g = group(parent, ...at), r = 0.05 * k, geo = new THREE.SphereGeometry(r, 28, 20), P = geo.attributes.position;
  for (let i = 0; i < P.count; i++) { const y = P.getY(i) / r, w = y < 0 ? 1 - 0.3 * y * y : 1; P.setXYZ(i, P.getX(i) * w, P.getY(i) * 1.3, P.getZ(i) * w); } geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, RED); m.position.y = -r * 1.3; m.castShadow = m.receiveShadow = true; g.add(m);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2, l = box(g, Math.cos(a) * r * 0.42, -r * 0.16, Math.sin(a) * r * 0.42, r * 0.85, r * 0.1, r * 0.42, CAP, { cast: false }); l.rotation.set(0, -a, -0.35, 'YXZ'); } cyl(g, 0, 0, 0, r * 0.1, r * 1.2, STALK, { seg: 8 });
  for (let i = 0; i < 5; i++) { const a = 0.35 + (i - 2) * 0.62, y = [-0.9, -1.55, -1.1, -1.6, -0.85][i] * r, q = Math.sqrt(Math.max(0.1, 1 - ((y + r * 1.3) / (r * 1.3)) ** 2)) * (y < -r * 1.3 ? 0.95 : 1); ball(g, Math.sin(a) * r * q * 0.99, y, Math.cos(a) * r * q * 0.99, r * 0.085, DOT, { seg: 8, seg2: 6, sy: 1.5 }); }
  return g; }
// a strawberry plant: a mound of seven rounded dark green leaves about 0.3 across
function berryPlant(parent, at, seed) { const g = group(parent, ...at);
  for (let i = 0; i < 7; i++) { const mid = i === 6, a = i / 6 * Math.PI * 2 + seed, R = mid ? 0 : 0.088, l = group(g, Math.cos(a) * R, mid ? 0.135 : 0.09 + hash(i, seed) * 0.03, Math.sin(a) * R); l.rotation.set(0, -a, mid ? 0.12 : -0.42 - hash(i, seed + 2) * 0.2, 'YXZ');
    ball(l, 0, 0, 0, 0.07, LEAF[i % 3], { sy: 0.2, sz: 0.88, seg: 22, seg2: 14 }); box(l, 0, 0.0125, 0, 0.11, 0.003, 0.006, STALK, { cast: false }); cyl(g, Math.cos(a) * R * 0.5, 0, Math.sin(a) * R * 0.5, 0.006, mid ? 0.135 : 0.1, STALK, { seg: 6 }); }
  return g; }
function fact() {
  // the bed stands on the greenhouse's middle path; the greenhouse's own benches and vines are the soft picture behind it
  const X = 27, Z = 0.2, top = 0.62, s = farmScene(12.5, { half: 8, centre: [X, 0, Z] }), berry = [X - 0.02, top + 0.11, Z + 0.2];
  farmCamera(s, { ...camOf({ eye: [X + 0.16, top + 0.35, Z + 0.2 + 0.85], at: [X + 0.05, top + 0.085, Z + 0.17], fov: 30 }), near: 0.02 });
  const F = buildFarm(s, { season: 'summer', time: 12.5, emblem: null, near: [X, Z] });
  F.group.traverse((m) => { m.castShadow = false; });   // soft daylight: the greenhouse's frame draws no bars of shadow over the bed
  const WOOD = mat('#a9743f', { tex: 'planks', rough: 0.8, bump: 0.8 }), STRAW = mat('#ecd092', { tex: 'straw', rough: 1, bump: 1.6 });
  box(s.g, X, 0.02, Z, 1.9, top - 0.05, 0.62, WOOD, { tile: 0.6 }); for (const z of [-0.31, 0.31]) box(s.g, X, top - 0.14, Z + z, 1.96, 0.16, 0.04, WOOD, { tile: 0.6 }); box(s.g, X, top - 0.05, Z, 1.88, 0.05, 0.58, STRAW, { tile: 0.35 });
  for (let i = 0; i < 90; i++) { const st = box(s.g, X - 0.9 + hash(i, 1) * 1.8, top + 0.001, Z - 0.27 + hash(i, 2) * 0.54, 0.07, 0.004, 0.005, mat(i % 2 ? '#e8cf95' : '#c9a35e', { rough: 1 })); st.rotation.set(0, hash(i, 3) * 3, (hash(i, 4) - 0.5) * 0.3); }
  for (const [dx, dz, sd] of [[-0.31, -0.02, 1.2], [-0.08, 0.07, 0.4], [0.35, -0.03, 2.3]]) berryPlant(s.g, [X + dx, top, Z + dz], sd);
  for (const [dx, dy, dz, k] of [[-0.36, 0.1, 0.17, 0.92], [-0.24, 0.085, 0.2, 0.85], [0.13, 0.082, 0.21, 0.88], [0.31, 0.1, 0.17, 0.95], [0.42, 0.085, 0.15, 0.85]]) strawberry(s.g, [X + dx, top + dy, Z + dz], k);
  strawberry(s.g, berry, 1.0);
  { const [lx, ly, lz, rx, rz] = num('leaf', [-0.045, -0.012, 0.046, 0.75, 0.5]), l = group(s.g, berry[0] + lx, berry[1] + ly, berry[2] + lz); l.rotation.set(rx, 0, rz); ball(l, 0, 0, 0, 0.056, LEAF[1], { sy: 0.16, sz: 0.88, seg: 22, seg2: 14 }); box(l, 0, 0.008, 0, 0.09, 0.003, 0.005, STALK, { cast: false }); }   // the leaf it was half hidden under
  // the arm: white enamel with one teal joint, from the upper right, and three soft pale blue fingers closed round the berry. It is not Pip's
  const ENAMEL = mat('#f6f3ec', { clear: true, rough: 0.28 }), TEAL = mat('#13a294', { clear: true, rough: 0.3 }), SOFT = mat('#bcd9ee', { rough: 0.75 });
  const mid = [berry[0], berry[1] - 0.06, berry[2]], [tx, ty, tz] = num('tilt', [0.12, 0, -0.34]), H = group(s.g, ...mid); H.rotation.set(tx, ty, tz);
  for (let i = 0; i < 3; i++) { const f = group(H); f.rotation.y = num('fy', [0.9])[0] + i / 3 * Math.PI * 2; const u = group(f, 0, 0.06, 0.066); u.rotation.x = 0.16; rbox(u, 0, -0.06, 0, 0.03, 0.12, 0.03, 0.012, SOFT); }
  cyl(H, 0, 0.115, 0, 0.055, 0.03, TEAL, { seg: 28 }); cyl(H, 0, 0.145, 0, 0.034, 0.12, ENAMEL, { seg: 24 });
  const el = group(H, 0, 0.29, 0); ball(el, 0, 0, 0, 0.05, TEAL, { seg: 24 }); el.rotation.z = num('el', [-0.55])[0]; cyl(el, 0, 0.03, 0, 0.038, 0.9, ENAMEL, { seg: 24 });
  s.tick = (t, dt) => { F.tick(t, dt); if (s.sky) s.sky.tick(t, cam.position); };
  setScene(s); start(); ready(); }

// ---- the badge: Pip with its picture book, on plain paper ---------------------------------------------------------------------------------------------
function badge() {
  const c = document.createElement('canvas'); c.id = 'badge'; document.body.append(c); const r = new THREE.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(devicePixelRatio); r.setSize(innerWidth, innerHeight, false); r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true;
  const s = new THREE.Scene(); s.background = new THREE.Color('#fffdf6'); s.add(new THREE.HemisphereLight('#ffffff', '#e4dccf', 2.7)); const d = new THREE.DirectionalLight('#fff3dd', 2.4); d.position.set(-3, 5, 6); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.normalBias = 0.01; Object.assign(d.shadow.camera, { left: -1.5, right: 1.5, top: 1.5, bottom: -1.5 }); s.add(d);
  const pip = robot(s, 'pip', { at: [0, 0, 0], lamp: 'sure', mood: 'happy', emblem: null }); pip.rotation.y = num('turn', [0.32])[0]; pip.look(-0.15, 0.1); const A = pip.parts.arm; A.sh.rotation.set(-0.12, 0, 0.04); A.el.rotation.set(-1.83, 0, 0);
  // the open book: a red cover and a cream page with one painted red tomato, held in front of its body
  const B = group(pip, ...num('book', [0, 0.06, 0.34])); B.rotation.x = -0.12; rbox(B, 0, 0, 0, 0.46, 0.6, 0.03, 0.02, mat('#f2604f', { rough: 0.6 })); B.scale.setScalar(num('bk', [1])[0]);
  const pc = document.createElement('canvas'); pc.width = 420; pc.height = 560; const x = pc.getContext('2d'); x.fillStyle = '#fbf4e2'; x.fillRect(0, 0, 420, 560); x.fillStyle = 'rgba(90,60,30,.12)'; x.fillRect(206, 0, 8, 560);
  x.fillStyle = '#d42f27'; x.beginPath(); x.ellipse(210, 306, 140, 126, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,.45)'; x.beginPath(); x.ellipse(150, 250, 24, 38, 0.6, 0, 7); x.fill(); x.fillStyle = '#3f8a2e'; for (let i = 0; i < 5; i++) { x.save(); x.translate(210, 186); x.rotate((i - 2) * 0.75); x.beginPath(); x.ellipse(0, 26, 13, 42, 0, 0, 7); x.fill(); x.restore(); } x.fillRect(203, 138, 14, 50);
  const t = new THREE.CanvasTexture(pc); t.colorSpace = THREE.SRGBColorSpace; const page = new THREE.Mesh(new THREE.PlaneGeometry(0.41, 0.55), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 })); page.position.set(0, 0.3, num('pz', [0.05])[0]); page.receiveShadow = true; B.add(page);
  const v = camOf({ eye: [0, 0.95, 5.2], at: [0.03, 0.55, 0], fov: 17 }), k = new THREE.PerspectiveCamera(v.fov, innerWidth / innerHeight, 0.1, 50); k.position.set(...v.eye); k.lookAt(...v.at);
  for (let i = 0; i < 90; i++) pip.tick(1 + i * 0.016, 0.016); r.render(s, k); requestAnimationFrame(() => { r.render(s, k); window.shotReady = true; }); }

// ---- the invitation of My Robot Farm (section 9): the row view of the page itself on its sample world -----------------------------------------------------
async function invite() {
  const [{ makePatch }, { sampleWorld }] = await Promise.all([import('../../my-farm/patch.js'), import('../../my-farm/sample.js')]), P = makePatch({ emblem: 'bee' }); P.write(sampleWorld());
  const c = P.cells[num('cell', [16])[0]], [x, z] = P.standAt(c, -1), b = P.bot; b.position.set(x, P.GY(x, z), z); b.rotation.y = num('turn', [-0.75])[0]; b.userData.busy = true; P.reach(1, 1); b.updateMatrixWorld(true);
  const h = P.holdPoint(), [ox, oy, oz] = num('hold', [0, -0.45, 0]); c.root.position.set(h.x + ox, h.y + oy, h.z + oz); c.root.rotation.set(0, 0, num('lean', [0.12])[0]); c.root.scale.setScalar(0.85); c.roots.visible = true; c.sticks.visible = true;
  const v = camOf(P.rowPose()); P.lookFrom(() => v, 0); const tick = P.s.tick; P.s.tick = (t, dt) => tick(Math.min(t, 0.9), dt); setScene(P.s); start(); ready(8); }

({ postcard, cover, fact, badge, invite })[shot]();
