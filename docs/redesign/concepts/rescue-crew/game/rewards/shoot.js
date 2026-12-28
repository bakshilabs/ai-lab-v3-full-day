// The four reward pictures of stage 1 (PART-2-PLAN.md section 10), each built from the shared valley in ../../valley/. shoot.html?shot=... opens one, and
// window.shotReady is true when it has been drawn. Every picture uses the teal crew colour and the lantern emblem. Nothing here is loaded by the game.
import '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, cam, THREE } from '../../../level-kit/stage.js';
import { buildValley } from '../../valley/valley.js';
import { buildStation } from '../../valley/station.js';
import { trundle } from '../../valley/machines.js';
import { person, mat, NAMED } from '../../valley/folk.js';
import { COLOURS, CORAL, STATION, ROADS, heightAt } from '../../valley/layout.js';
import * as record from '../../valley/record.js';
import { emblem } from '../../levels/6-lanterns-on-the-hill/pics.js';

const shot = QS.get('shot') || 'postcard', CAM = (QS.get('cam') || '').split(',').map(Number), num = (k, d) => (QS.has(k) ? +QS.get(k) : d);
const camOf = (o) => (CAM.length >= 6 && CAM.every(Number.isFinite) ? { eye: CAM.slice(0, 3), at: CAM.slice(3, 6), fov: CAM[6] || o.fov } : o);
const ready = (frames = 8) => { let n = 0; const f = () => { if (++n > frames) window.shotReady = true; else requestAnimationFrame(f); }; requestAnimationFrame(f); };
const box = (g, x, y, z, w, h, d, hex, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m || mat(hex)); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; g.add(b); return b; };
const cyl = (g, x, y, z, r, h, hex, m, r1 = r) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r1, r, h, 18), m || mat(hex)); c.position.set(x, y, z); c.castShadow = c.receiveShadow = true; g.add(c); return c; };
const bright = (hex, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) });
const picture = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
// the lantern emblem in white on the crew's colour, for the station's flag
const emblemTex = async () => { const i = new Image(); i.src = `data:image/svg+xml;utf8,${encodeURIComponent(emblem('lantern', '#ffffff', 200).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))}`; await i.decode().catch(() => {});
  return picture(480, 304, (x, w, h) => { x.fillStyle = COLOURS.teal; x.fillRect(0, 0, w, h); try { x.drawImage(i, w / 2 - 110, h / 2 - 110, 220, 220); } catch (e) { /* the flag stays plain */ } }); };

// a road lamp of the valley: a group whose lamp head stands 3.3 above its foot
const LAMPS = (g) => g.children.length === 4 && Math.abs(g.children[1].position.y - 3.3) < 0.01;

// ---- the postcard: the station on the night everyone was reached, 17:20, the crew at work as in Crisis Command --------------------------------------
async function postcard() {
  record.useSample('none');
  const { makeScene } = await import('../../levels/5-crisis-command/scene.js');
  const X = makeScene(), { s, V, P, S, st } = X; V.setColour(COLOURS.teal);
  X.setTime(17 * 60 + 20); V.setSnowfall(0.25); V.lightAll(1); V.lamps(1); S.lights(1); S.beacon(true, COLOURS.teal); V.scout.lamp(true); V.trundle.cells(4); V.tally.lamps(3);
  // Scout hovers a little above its pad: from this low camera the deck itself hides the pad
  V.scout.at(...st(X.PAD[0] + 0.9, X.PAD[1] + 1.7, X.PAD[2] + 1.6)).face(-0.4); V.scout.fly(true);
  { const t = await emblemTex(); S.flagpole.cloth.material.map = t; S.flagpole.cloth.material.color.set('#ffffff'); S.flagpole.cloth.material.needsUpdate = true; }
  // the plough half out of its bay, its headlamps on
  V.plough.at(...st(X.BAY.plough, 0.04, 2.2)).face(0); V.plough.lamps(true); V.bus.root.visible = false;
  // in the yard, nearest the camera: Nurse Lin and Mr Ade with lanterns raised, Maple beside them. They stand on a low bank of snow (yy)
  const v = { eye: [-4 + num('ex', 0), 2.6, 26 + num('back', 4)], at: [1.5, 6.6, 0], fov: 40 }, near = num('near', 3), yy = num('yy', 0.9), zz = num('pz', 22.1) + near;
  P.lin.root.visible = P.ade.root.visible = false;
  const eye = st(...v.eye), stand = (n, x, z, turn, y = yy) => { const p = person(V.root, { ...NAMED[n], name: n, bag: null, lantern: true }); p.at(...st(x, y, z)); p.lanternOn(1); p.face(Math.atan2(v.eye[0] - x, v.eye[2] - z) + turn); p.look(eye); p.smile(99); return p; };
  const lin = stand('lin', num('lx', -4.5), zz - 0.3, 0.35), ade = stand('ade', num('ax', -3.3), zz, -0.35), RAISE = num('raise', -2.15);
  const mx = num('mx', -1.95), mz = zz - num('mb', 2.6); V.maple.lie(false); V.maple.at(...st(mx, num('my', yy - 0.35), mz)).face(num('mt', 1.2));
  { const bank = mat('#e8eefb'); for (const [x, z, w, d] of [[-4.2, zz, 3.4, 2.6], [mx, mz, 1.8, 2.2]]) box(V.root, ...st(x, yy - (x === mx ? 1.1 : 0.75), z), w, 1.5, d, null, bank); }
  // the one road lamp that would stand in front of the deck, with Juno and Scout behind it, is left out of the picture
  for (const l of V.root.children) if (l.isGroup && LAMPS(l) && Math.abs(l.position.x - st(4, 0, 0)[0]) < 6 && l.position.z > st(0, 0, 6)[2] && l.position.z < v.eye[2]) l.visible = false;
  // a warm light from the two lanterns on the faces beside them
  { const l = new THREE.PointLight('#ffc890', num('lamp', 5), 9, 1.4); l.position.set(...st(-4.4, yy + 2.0, zz + 1.6)); V.root.add(l); }
  // five lanterns on poles from them towards the station's door
  const L0 = [num('sx', 0.4), mz - 5], L1 = [0.2, 5.2]; for (let i = 0; i < 5; i++) { const f = i / 4, x = L0[0] + (L1[0] - L0[0]) * f, z = L0[1] + (L1[1] - L0[1]) * f, [wx, , wz] = st(x, 0, z), g = new THREE.Group(); g.position.set(wx, heightAt(wx, wz), wz); V.root.add(g);
    cyl(g, 0, 0.9, 0, 0.05, 1.8, '#6a4a30'); box(g, 0, 2.02, 0, 0.3, 0.4, 0.3, null, bright('#ffb24a', 2.4)); box(g, 0, 2.25, 0, 0.4, 0.07, 0.4, '#3a3a40'); box(g, 0, 1.8, 0, 0.38, 0.06, 0.38, '#3a3a40');
    if (i % 2 === 0) { const l = new THREE.PointLight('#ffb870', 3, 7, 1.5); l.position.set(0, 2.1, 0.4); g.add(l); } }
  const hang = new THREE.Quaternion(), c = camOf({ eye, at: st(...v.at), fov: v.fov }); Object.assign(s, c, { still: true, minAspect: 0.1 });
  V.setCentre([(c.eye[0] + c.at[0]) / 2, (c.eye[2] + c.at[2]) / 2], 26); 
  s.tick = (t, dt) => { V.tick(t, dt, cam.position); lin.tick(t, dt); ade.tick(t, dt);
    // the lantern arm is lifted to the side, with the lantern hanging straight down from the hand
    for (const p of [lin, ade]) { p.arms[0].rotation.set(RAISE, 0, num('out', -0.85)); p.root.updateMatrixWorld(true); p.arms[0].getWorldQuaternion(hang); p.lantern.quaternion.copy(hang.invert()); }
    V.maple.head.rotation.x = -0.35; V.maple.head.rotation.y = 0; };
  setScene(s); start(); ready(); }

// ---- the cover: the valley in the morning, from the valley map's own camera, 1.5 times nearer as the game page has it ----------------------------------
function cover() {
  const s = newScene(90, { haze: 0 }), V = buildValley(s, { hour: 9, colour: COLOURS.teal, people: true, haze: 0.45 }), C = V.cameras.valley;
  V.setCentre([(C.eye[0] + C.at[0]) / 2 - 20, (C.eye[2] + C.at[2]) / 2 - 20], 90); V.station.beacon(false); V.station.brazierOn(false); V.bus.root.visible = V.tally.root.visible = V.scout.root.visible = V.trundle.root.visible = V.maple.root.visible = false;
  const [a, b] = ROADS.hillside.pts.slice(1, 3), x = (a[0] + b[0]) / 2, z = (a[1] + b[1]) / 2; V.plough.at(x, heightAt(x, z) + 0.05, z).face(Math.atan2(b[0] - a[0], b[1] - a[1]));
  Object.assign(s, camOf({ eye: C.eye.map((v, k) => C.at[k] + (v - C.at[k]) / 1.5), at: [...C.at], fov: C.fov }), { still: true, minAspect: 0.1 });
  s.tick = (t, dt) => V.tick(t, dt, cam.position); setScene(s); cam.far = 1400; start(); ready(); }

// ---- the fact: a rescue robot on a training course in the station's yard, 10:00 -------------------------------------------------------------------------
function fact() {
  const s = newScene(60), V = buildValley(s, { hour: 10, colour: COLOURS.teal, people: true, haze: 0.6 }), st = V.st; V.bus.root.visible = false;
  for (const m of ['tally', 'scout', 'trundle']) V[m].root.visible = false; V.maple.root.visible = false; V.station.beacon(false); V.station.setTime(10, 0);
  const O = [2.6, 0, num('oz', 6.3)], g = new THREE.Group(); g.position.set(...st(...O)); V.root.add(g);
  // the heap, the ramp and the robot are turned together, so that the robot climbs from the right towards the left and a little towards the camera, and its lens shows
  const h = new THREE.Group(); h.rotation.y = num('turn', 116) * Math.PI / 180; h.position.set(num('hx', -0.35), 0, 0.3); g.add(h);
  // the heap: twelve plain grey blocks, one wooden ramp and one plank, 2.4 wide and 0.8 high in all
  const GR = ['#9aa0a8', '#8a9098', '#aab0b6', '#7e848c'];
  [[-0.85, 0.2, -0.55, 0.7, 0.4, 0.6, 0.1], [-0.2, 0.22, -0.65, 0.6, 0.44, 0.5, -0.15], [0.45, 0.2, -0.6, 0.7, 0.4, 0.55, 0.08], [1.0, 0.18, -0.35, 0.5, 0.36, 0.6, 0.3], [-0.9, 0.18, 0.15, 0.6, 0.36, 0.7, -0.2], [0.98, 0.17, 0.3, 0.55, 0.34, 0.5, -0.1],
    [-0.5, 0.58, -0.5, 0.8, 0.36, 0.5, 0.2], [0.35, 0.58, -0.55, 0.9, 0.34, 0.5, -0.12], [0.85, 0.5, -0.1, 0.5, 0.3, 0.55, 0.25], [-0.75, 0.5, 0.05, 0.5, 0.28, 0.5, 0.1], [0.0, 0.2, -0.05, 1.2, 0.38, 0.6, 0.02], [-0.02, 0.56, -0.12, 0.7, 0.3, 0.5, 0.05]]
    .forEach(([x, y, z, ww, hh, d, r], i) => { box(h, x, y, z, ww, hh, d, GR[i % 4]).rotation.y = r; });
  const wood = mat('#b07a44'), ramp = box(h, -0.05, 0.3, 0.85, 1.25, 0.07, 1.6, null, wood); ramp.rotation.x = 0.42; for (let i = 0; i < 4; i++) { const b = box(h, -0.05, 0.1 + i * 0.14 + 0.04, 1.42 - i * 0.32, 1.2, 0.05, 0.06, '#7a5230'); b.rotation.x = 0.42; }
  { const p = box(h, 0.75, 0.62, 0.35, 0.3, 0.06, 1.5, null, wood); p.rotation.set(0.5, 0.25, 0); }
  // two striped barriers and four orange cones: a practice course
  const barrier = (x, z, r) => { const q = new THREE.Group(); q.position.set(x, 0, z); q.rotation.y = r; g.add(q); for (let i = 0; i < 6; i++) box(q, -0.75 + i * 0.3, 0.72, 0, 0.3, 0.2, 0.08, i % 2 ? '#f4f4f4' : CORAL); for (const k of [-0.8, 0.8]) { box(q, k, 0.42, 0, 0.08, 0.84, 0.08, '#5a4a3a'); box(q, k, 0.04, 0, 0.1, 0.08, 0.5, '#5a4a3a'); } return q; };
  barrier(-2.1, -0.4, 0.5); barrier(num('bx', 2.75), num('bz', 2.35), num('br', -0.35));
  for (const [x, z] of [[-1.7, 1.5], [1.3, 2.0], [-1.45, -1.5], [1.75, -1.3]]) { const q = new THREE.Group(); q.position.set(x, 0, z); g.add(q); box(q, 0, 0.03, 0, 0.42, 0.06, 0.42, '#d8622a'); cyl(q, 0, 0.32, 0, 0.17, 0.54, '#f07a2a', null, 0.04); cyl(q, 0, 0.34, 0, 0.125, 0.12, '#f8f4ec', null, 0.095); }
  // the robot: Trundle's family, with two dark tracks in place of its runners and a camera on a short mast
  const T = trundle(h, COLOURS.teal, false), R = T.root, body = R.children[0]; for (const m of [...body.children]) if (m.isMesh && Math.abs(Math.abs(m.position.x) - 0.36) < 0.01 && m.position.y < 0.35) m.visible = false;
  for (const k of [-1, 1]) { box(body, k * 0.4, 0.17, 0, 0.22, 0.3, 1.5, '#2a2e36'); for (let i = 0; i < 5; i++) box(body, k * 0.52, 0.15, -0.56 + i * 0.28, 0.05, 0.15, 0.15, '#9aa2ae'); for (let i = 0; i < 7; i++) box(body, k * 0.4, 0.325, -0.66 + i * 0.22, 0.23, 0.03, 0.08, '#4a505a'); }
  box(body, 0.1, 1.24, 0.1, 0.07, 0.5, 0.07, '#4a505a'); const cam3 = new THREE.Group(); cam3.position.set(0.1, 1.56, 0.12); body.add(cam3); box(cam3, 0, 0, 0, 0.3, 0.22, 0.26, '#2a2e38');
  { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 20), bright('#3a8ae0', 1.1)); l.rotation.x = Math.PI / 2; l.position.set(-0.05, 0, 0.14); cam3.add(l); box(cam3, 0.09, 0.05, 0.135, 0.06, 0.06, 0.02, null, bright('#ffd49a', 1.8)).castShadow = false; }
  R.position.set(num('rx', -0.1), num('ry', 0.42), num('rz', 0.75)); R.rotation.order = 'YXZ'; R.rotation.set(num('rp', -0.4), Math.PI + num('rt', 0), 0);
  // Juno behind the barrier at the right, with the tablet turned towards the camera; its screen shows what the robot's camera sees
  const J = person(g, { ...NAMED.juno, name: 'juno', scarf: COLOURS.teal, tablet: false }), jx = num('jx', 2.65), jz = num('jz', 1.75); J.at(jx, 0, jz).face(num('jt', -0.45)); J.pose('hold'); J.smile(99);
  const tab = new THREE.Group(); J.root.add(tab); tab.position.set(num('tx', -0.05), num('ty', 1.12), num('tz', 0.62)); tab.rotation.set(-0.15, 20 * Math.PI / 180, 0);
  box(tab, 0, 0, 0, 0.74, 0.54, 0.05, '#232833'); const TX = picture(592, 416, (x, w, h) => { const r = (c, a, b, p, q) => { x.fillStyle = c; x.fillRect(a, b, p, q); };
    r('#3a4452', 0, 0, w, h); r('#566272', 40, 30, 512, 330); r('#6d7a8a', 80, 60, 432, 280); r('#2c3440', 0, 340, w, 76); r('#4a5562', 0, 0, 90, 230); r('#414c59', 480, 0, 112, 260); r('#5c6877', 0, 250, 120, 130); r('#535f6d', 470, 280, 122, 110); r('#4a5562', 150, 0, 300, 58); r('#8a6238', 60, 90, 26, 290); r('#8a6238', 500, 40, 22, 330);
    // the teddy bear in its rescue scarf
    r('#b5814c', 236, 120, 40, 40); r('#b5814c', 316, 120, 40, 40); r('#e0b888', 248, 132, 16, 16); r('#e0b888', 328, 132, 16, 16); r('#c08d55', 232, 140, 128, 104); r('#e8c89a', 268, 194, 56, 42); r('#1d2233', 262, 172, 14, 18); r('#1d2233', 316, 172, 14, 18); r('#1d2233', 286, 196, 20, 14);
    r('#b5814c', 224, 262, 144, 100); r('#e0b888', 262, 280, 68, 66); r('#b5814c', 196, 268, 40, 58); r('#b5814c', 356, 268, 40, 58); r('#c08d55', 210, 336, 60, 44); r('#c08d55', 322, 336, 60, 44); r(COLOURS.teal, 228, 240, 136, 30); r(COLOURS.teal, 318, 262, 32, 62); });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.46), new THREE.MeshBasicMaterial({ map: TX, toneMapped: false })); scr.position.z = 0.028; tab.add(scr);
  // the camera is 1.1 above the yard, 7 from the robot and a little to its left
  const c = camOf({ eye: st(O[0] - 1.6, 1.1, O[2] + 0.75 + 6.8), at: st(O[0] + num('atx', 0.55), num('aty', 1.3), O[2] + 0.75), fov: 42 }); Object.assign(s, c, { still: true, minAspect: 0.1 }); J.look(c.eye);
  V.setCentre([c.at[0], c.at[2]], 14);
  s.tick = (t, dt) => { V.tick(t, dt, cam.position); T.tick(t, dt); J.tick(t, dt); J.arms[0].rotation.set(-1.0, 0, 0.12); J.arms[1].rotation.set(-1.0, 0, -0.12); };
  setScene(s); start(); ready(); }

// ---- the badge: the lantern room of the watch tower alone, on plain paper --------------------------------------------------------------------------------
function badge() {
  const c = document.createElement('canvas'); c.id = 'badge'; document.body.append(c); const r = new THREE.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(devicePixelRatio); r.setSize(innerWidth, innerHeight, false); r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true;
  const s = new THREE.Scene(); s.background = new THREE.Color('#fffdf6'); s.add(new THREE.HemisphereLight('#ffffff', '#d9b8a8', 2.0)); const d = new THREE.DirectionalLight('#fff3dd', 2.4); d.position.set(-9, 26, 16); d.target.position.set(0, 11, 0); s.add(d.target); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.normalBias = 0.05; Object.assign(d.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); s.add(d);
  const S = buildStation(s, { colour: COLOURS.teal }), F = STATION.tower.floor; S.beacon(true, '#ffcf8a'); S.night(0.6); S.beacon.visible = true;
  // only the tower, from the lantern room's floor upwards
  for (const k of S.root.children) k.visible = k === S.tower; const bb = new THREE.Box3(), mid = new THREE.Vector3();
  for (const k of S.tower.children) if (k.isMesh) { bb.setFromObject(k).getCenter(mid); if (mid.y < F - 0.8) k.visible = false; }
  S.beaconGroup = S.tower.children.find((k) => k.isGroup && k.position.y > F + 4); if (S.beaconGroup) S.beaconGroup.traverse((m) => { if (m.isMesh && m.geometry.type === 'ConeGeometry') m.visible = false; });
  // the glass is a warm light, so that the ring of windows reads at the size of a badge
  s.traverse((m) => { if (m.isMesh && m.material && m.material.transparent && m.material.opacity < 0.5 && m.geometry.type === 'BoxGeometry') { m.material = new THREE.MeshBasicMaterial({ color: '#ffd38c', transparent: true, opacity: 0.62, depthWrite: false }); } });
  const v = camOf({ eye: [2.2, F - 1.6, 27], at: [0, F + 1.95, 0], fov: 23.5 }), k = new THREE.PerspectiveCamera(v.fov, innerWidth / innerHeight, 0.1, 200); k.position.set(...v.eye); k.lookAt(...v.at);
  r.render(s, k); requestAnimationFrame(() => { r.render(s, k); window.shotReady = true; }); }

({ postcard, cover, fact, badge })[shot]();
