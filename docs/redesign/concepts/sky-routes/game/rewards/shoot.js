// The four reward pictures of stage 1 (PART-2-PLAN.md section 10), each built from the shared town in ../../district/. shoot.html?shot=... opens one, and
// window.shotReady is true when it has been drawn. Nothing here is loaded by the game. The fleet is orange in every picture.
import '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, THREE } from '../../../level-kit/stage.js';
import { B, FAMILY } from '../../../level-kit/blocks.js';
import { buildDistrict, districtLook, applyLook } from '../../district/district.js';
import { drone, taxi, emergencyDrone, pad, child, nurse, grandmother, setCraftNight } from '../../district/craft.js';
import { buildLand } from '../../district/land.js';
import { waterMat } from '../../district/water.js';
import { vbox, bake } from '../../district/bake.js';
import { treeParts, LEAVES } from '../../district/flora.js';

const shot = QS.get('shot') || 'postcard', CAM = (QS.get('cam') || '').split(',').map(Number);
const camOf = (o) => (CAM.length >= 6 && CAM.every(Number.isFinite) ? { eye: CAM.slice(0, 3), at: CAM.slice(3, 6), fov: CAM[6] || o.fov } : o);
const ready = (frames = 6) => { let n = 0; const f = () => { if (++n > frames) window.shotReady = true; else requestAnimationFrame(f); }; requestAnimationFrame(f); };
const put = (s, v) => Object.assign(s, { ...v, still: true, minAspect: 0.1 });
// a craft that has already flown a part of its circle, so that its trail lies behind it
const circle = (c, { cx, cz, r, y, w, a }) => { for (let k = 60; k >= 0; k--) { const q = a - (k / 60) * (15 / r) * Math.sign(w), h = w > 0 ? Math.atan2(-Math.sin(q), Math.cos(q)) : Math.atan2(Math.sin(q), -Math.cos(q)); c.set(cx + Math.cos(q) * r, y, cz + Math.sin(q) * r, h); } c.setTilt(0.12, 0); return c; };

// ---- the postcard, "thirty lights over the hill": the last view of Thirty in the Sky at 19:00, the family and the grandmother near the camera ---------
function postcard() {
  const v = camOf({ eye: [-66, 12.5, -34], at: [12, 12, 2], fov: 50 }), look = districtLook({ time: 19, view: 'street' }), s = newScene(70, look); applyLook(s, look, { centre: [12, -18] });
  const town = buildDistrict(s.g, { hour: 19, minute: 0, night: look.night, pads: [1, 3, 6], colour: 'orange' }); put(s, v); setCraftNight(look.night);
  // the tree and the flagpole of the Hill Top green, the pale cone over its pad and the tower's turning beam are left out of this picture, as in the closing level
  if (town.hillTree) town.hillTree.visible = false; const cut = [];
  town.group.traverse((o) => { if (o.isMesh && o.material && o.material.blending === THREE.AdditiveBlending && o.geometry && (o.geometry.type === 'ConeGeometry' || (o.geometry.type === 'CylinderGeometry' && o.parent && Math.hypot(o.parent.position.x + 57, o.parent.position.z + 33) < 8))) cut.push(o);
    if (o.type === 'Group' && Math.abs(o.position.x + 51.6) < 0.05 && Math.abs(o.position.y - 16.4) < 0.05 && Math.abs(o.position.z + 38.6) < 0.05) o.visible = false;
    if (!o.isMesh || o.isInstancedMesh || !o.parent || o.parent.name !== 'district-static' || !o.geometry || !o.geometry.attributes.position) return;
    const pa = o.geometry.attributes.position, p = new THREE.Vector3(); let hit = false; o.updateMatrixWorld();
    for (let i = 0; i < pa.count; i++) { p.fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld); if (p.x > -51.85 && p.x < -51.35 && p.z > -38.85 && p.z < -38.35 && p.y > 8.95 && p.y < 17.35) { pa.setXYZ(i, pa.getX(i), -50, pa.getZ(i)); hit = true; } }
    if (hit) { pa.needsUpdate = true; o.geometry.computeBoundingSphere(); } });
  cut.forEach((o) => o.removeFromParent()); if (town.people && town.people.grandmother) town.people.grandmother.group.visible = false;
  // thirty craft with their lights and trails, on the circles of the district's own picture hilltop-19, all of the orange fleet
  const fleet = []; for (let k = 0; k < 30; k++) { const c = k % 7 === 3 ? taxi(s.g, { colour: 'orange', high: true }) : drone(s.g, { colour: 'orange', high: true }); c.trail(true, 16);
    fleet.push(circle(c, { cx: -40 + (k % 6) * 18 + Math.sin(k) * 4, cz: -34 + Math.floor(k / 6) * 13, r: 5 + (k % 4) * 1.5, y: [18, 22, 26][k % 3], w: k % 2 ? 1 : -1, a: k * 1.3 })); }
  // the drone that comes down on the Hill Top pad with its parcel, 2 units above it
  const d = drone(s.g, { colour: 'orange' }); d.set(-57, 9.3 + 2 + 0.82, -33, -1.2); fleet.push(d);
  // the four people, each at `ahead` units from the camera and `side` units to its right, turned three-quarters towards it
  const e = v.eye, l = Math.hypot(v.at[0] - e[0], v.at[2] - e[2]), dx = (v.at[0] - e[0]) / l, dz = (v.at[2] - e[2]) / l, at = (ahead, side) => [e[0] + dx * ahead - dz * side, 9, e[2] + dz * ahead + dx * side], back = Math.atan2(-dx, -dz);
  const kid = child(s.g, { ...FAMILY[0], pack: '#ffd257' }, { at: at(6.3, 1.6), heading: back - 0.75 }).setArms(['down', 'up']).lookUp(true);
  const p1 = child(s.g, FAMILY[1], { at: at(7.9, 2.5), heading: back - 0.6 }).lookUp(true), p2 = child(s.g, FAMILY[2], { at: at(8, 3.65), heading: back - 0.55 }).lookUp(true);
  const gran = grandmother(s.g, { at: at(6.6, 3.85), heading: back - 0.45 }).setArms(['down', 'up']);
  // her new glasses, as in Pilot Licence
  { const g = new THREE.Group(), N = '#1f2a44', o = { raw: true, shadow: false }; gran.group.add(g); for (const sx of [-0.13, 0.13]) { B(g, sx, 0.29, 0.17, 0.04, 1.44, 0.03, N, o); B(g, sx, 0.29, 0.17, 0.04, 1.54, 0.03, N, o); for (const ex of [-0.075, 0.075]) B(g, sx + ex, 0.29, 0.025, 0.04, 1.44, 0.13, N, o); } B(g, 0, 0.29, 0.1, 0.04, 1.5, 0.03, N, o); }
  const lamp = new THREE.PointLight('#ffd9a8', +(QS.get('lamp') || 60), 20, 2); lamp.position.set(e[0] - dz * 1.5 + dx * 0.4, e[1] + 1.2, e[2] + dx * 1.5); s.g.add(lamp);
  s.tick = (t) => { town.tick(t); for (const c of fleet) c.tick(0.3); void kid; void p1; void p2; };
  setScene(s); start(); ready(8); }

// ---- the cover: the district's own view street-9 --------------------------------------------------------------------------------------------------
function cover() {
  const v = camOf({ eye: [16.5, 3.4, 30], at: [12, 16, -18], fov: 56 }), look = districtLook({ time: 9, view: 'street' }), s = newScene(70, look); applyLook(s, look, { centre: [12, -18] });
  const town = buildDistrict(s.g, { hour: 9, minute: 0, night: look.night, pads: [], colour: 'orange' }); put(s, v); const fleet = [];
  for (const [k, [cx, cz, r, y]] of [[-30, -8, 10, 18], [20, 12, 12, 22], [60, -14, 8, 26], [-52, 18, 10, 22], [-2, -44, 11, 18], [52, 26, 9, 22], [-12, 26, 12, 26], [36, -22, 8, 18]].entries()) fleet.push(circle(drone(s.g, { colour: 'orange' }), { cx, cz, r, y, w: 1, a: k * 0.8 }));
  s.tick = (t) => { town.tick(t); for (const c of fleet) c.tick(0.3); }; setScene(s); start(); ready(8); }

// ---- the fact: the emergency drone over the river, far from the town and from both bridges --------------------------------------------------------
function fact() {
  const v = camOf({ eye: [340, 7.4, -70], at: [352, 4.4, -110], fov: 40 }), look = districtLook({ time: 12, view: 'street' }), s = newScene(70, look); applyLook(s, look, { centre: [v.at[0], v.at[2]] }); put(s, v);
  const WIN = new THREE.MeshLambertMaterial({ color: '#7fb4d8' }), land = buildLand(s.g, { WIN, water: waterMat({ width: 5 }), digitMat: new THREE.MeshBasicMaterial({ color: '#1f2a44' }) });
  // the picture is described from its camera: `at(ahead, side)` is a place on the ground so many units in front of it and to its right
  const e = v.eye, l = Math.hypot(v.at[0] - e[0], v.at[2] - e[2]), dx = (v.at[0] - e[0]) / l, dz = (v.at[2] - e[2]) / l, at = (ahead, side) => [e[0] + dx * ahead - dz * side, 0, e[2] + dz * ahead + dx * side], back = Math.atan2(-dx, -dz);
  const d = emergencyDrone(s.g), p = at(9, -1.9); d.set(p[0], e[1] + 0.4, p[2], Math.atan2(-dz, dx) - 0.35); d.setTilt(0.1, 0);
  // one farm, built as the land's own farms are (district/land.js); none of the land's eight stands near this stretch of the river
  { const [x, , z] = at(48, 11), q = new THREE.Group(), roof = '#c9573f', win = (a, b) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1, 0.1), WIN); m.position.set(a, 1.9, b); q.add(m); m.userData.keep = true; }; q.position.set(x, 0, z); q.rotation.y = back + 0.35; s.g.add(q);
    vbox(q, 0, 0, 20, 16, -0.05, 0.07, '#e6dccb', { shadow: false }); vbox(q, -4, -2, 6, 5, 0, 4, '#f6f3ea'); for (let k = 0; k < 3; k++) vbox(q, -4, -2, 6.6 - k * 1.8, 5.6 - k * 1.6, 4 + k * 0.6, 0.6, roof); vbox(q, -2.6, -2.6, 0.7, 0.7, 4.2, 2.2, '#c9b79a');
    vbox(q, -4, 0.53, 0.9, 0.1, 0, 1.9, '#2f86d8', { shadow: false }); vbox(q, 4.5, 1, 7, 9, 0, 5, '#f6f3ea'); for (let k = 0; k < 3; k++) vbox(q, 4.5, 1, 7.6 - k * 2.2, 9.6 - k * 0.4, 5 + k * 0.7, 0.7, roof); vbox(q, 4.5, 5.55, 3.6, 0.1, 0, 3.6, '#8a5a34', { shadow: false });
    for (const [a, b, k] of [[-11, -6, 0], [10, -7, 1], [-9, -9, 2]]) treeParts(q, a, b, { kind: 'oak', k: 1.2, ry: k, shadow: true, col: LEAVES[k] }); bake(q, { name: 'farm' }); win(-5.2, 0.55); win(-2.8, 0.55); }
  pad(s.g, { at: at(29, 5), colour: '#ffffff' }); const n = nurse(s.g, { at: at(27.5, 7.4), heading: back - 0.2 }).setArms(['down', 'up']), c = child(s.g, { ...FAMILY[0], cap: undefined }, { at: at(27, 8.7), heading: back - 0.2 }).setArms(['up', 'down']); void n; void c;
  s.tick = (t) => { land.tick(t); d.tick(0.3); }; setScene(s); start(); ready(8); }

// ---- the badge: one drone of the fleet with its parcel over one pad, on plain paper ---------------------------------------------------------------
function badge() {
  const c = document.createElement('canvas'); c.id = 'badge'; document.body.append(c); const r = new THREE.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(devicePixelRatio); r.setSize(innerWidth, innerHeight, false); r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true;
  const s = new THREE.Scene(); s.background = new THREE.Color('#fffdf6'); s.add(new THREE.HemisphereLight('#ffffff', '#d9c5a8', 2.1)); const sun = new THREE.DirectionalLight('#fff3dd', 2.4); sun.position.set(4, 10, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03; Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); s.add(sun);
  setCraftNight(0); const P = pad(s, { at: [0, 0, 0], colour: 'orange' }), d = drone(s, { colour: 'orange' }); void P; d.set(0, 0.3 + 1.5 + 0.82, 0, 0);
  const v = camOf({ eye: [-4.6, 5.2, 10.5], at: [0, 1.45, 0], fov: 32 }), k = new THREE.PerspectiveCamera(v.fov, innerWidth / innerHeight, 0.1, 200); k.position.set(...v.eye); k.lookAt(...v.at);
  r.render(s, k); requestAnimationFrame(() => { d.tick(0.3); r.render(s, k); window.shotReady = true; }); }

({ postcard, cover, fact, badge })[shot]();
