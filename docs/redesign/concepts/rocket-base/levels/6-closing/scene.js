// The closing's picture: the roof terrace of Launch Control (base/rooms.js, 'terrace') at 06:35 on day three, just after sunrise. The camera stands on
// the terrace at a child's eye height, close to the people, looking north-east and a little up, so that the white trail of the launch rises from behind
// the empty, steaming pad on the left and curves over their heads. The people stand and sit along the rail, placed by pixel in a design frame of 1280 by
// 530 (as T-Minus 60 does), so that they keep the brief's sizes at 1280 by 720 and at 1366 by 768. This file also holds the small radio on the rail, the
// round picture of the capsule (a second small picture, as T-Minus 60's crew screen), Tick's curl of paper, the test cards on the folding table, and the
// views of step 8: the camera rising up the trail, the world of twelve games far below, and the dark sky with the red disc.
// Nothing here writes a sentence: every word comes from level.js (BRIEF.md and ../../WORDS-WRITTEN.md).
import '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, SPEED, cam, view, THREE, renderer, drawSky } from '../../../level-kit/stage.js';
import { buildBase } from '../../base/base.js';
import { mat } from '../../base/mats.js';
import { alive } from '../../base/alive.js';
import { sfx, loop } from '../../base/base-sound.js';
import { person, NAMED, LAUNCH_SUIT } from '../../base/folk.js';
import { ROCKET_AT } from '../../base/layout.js';
import * as REC from '../../base/record.js';
import { buildWorld } from '../../../city-streets/journey/world.js';
import { mapLook } from '../../../world/arrive.js';
import { MAP2 } from '../../../world/signs2.js';
import { ALL } from '../../../world/state.js';

export { THREE, view, cam, QS, SPEED, sfx };
export const AT = QS.get('at') || '';
const TUNE = (n, d) => (QS.has(n) ? QS.get(n).split(',').map(Number) : d);

// ---- the scene and the base: Kestrel has flown, the pad is scorched, the trail stands in the sky ---------------------------------------------------
const look0 = (() => { try { return REC.ready('patch') || {}; } catch (e) { return {}; } })();
export const COLOUR = look0.colour || 'teal', PATCH = look0.patch || 'kestrel';
export const s = newScene(40);
export const B = buildBase(s, { room: 'terrace', hour: 6.58, people: [], colour: COLOUR, patch: PATCH, rocket: 'flown', flags: 5, centre: [0, 0], shadowHalf: 60 });
export const R = B.room, G = R.group, K = B.rocket;
B.setRocket('flown'); B.setTime(6.58); B.setFlags(5, COLOUR); B.setWind(0.25); B.setTrail(true); if (K && K.root) K.root.visible = false;
const [PX, PZ] = ROCKET_AT.pad;
const RW = (x, y, z) => { G.updateMatrixWorld(true); return G.localToWorld(new THREE.Vector3(x, y, z)); };
if (B.controlWarmMesh) B.controlWarmMesh.visible = false;
// (round 3, now the default; ?uptrail=lean east,height,lean north,radius to try others, ?uptrail=0 for the old arch) the closing's own white trail: it climbs steeply from the pad, so that the look upward can follow it
// all the way and it reads as the path Kestrel took up; the base's leaning trail, which from the terrace looks like an arch that comes down, is hidden
if (QS.get('uptrail') !== '0') { const U = TUNE('uptrail', [220, 900, 40, 1.6]); const [le = 220, hi = 900, ln = 40, ra = 1.6] = U; B.setTrail(false);
  // (round 4: small faults) above t = 0.15 the lean grows no more (the trail goes on along its tangent there), so that its top no longer bends over like a hook; ?upt0=1 gives the round 3 trail back for checking
  const T0 = +(QS.get("upt0") || 0.15), bend = (t) => (t <= T0 ? t * t : T0 * T0 + 2 * T0 * (t - T0));
  const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push(new THREE.Vector3(PX + le * bend(t), 6 + hi * t, PZ - ln * bend(t))); }
  const curve = new THREE.CatmullRomCurve3(pts), geo = new THREE.TubeGeometry(curve, 120, ra, 12), pa = geo.attributes.position, c0 = new THREE.Vector3();
  for (let i = 0; i < pa.count; i++) { const k = Math.floor(i / 13) / 120, p = curve.getPointAt(Math.min(1, k)); c0.set(pa.getX(i), pa.getY(i), pa.getZ(i)).sub(p).multiplyScalar(1 + k * 4).add(p); pa.setXYZ(i, c0.x, c0.y, c0.z); }
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#f6f7fb', transparent: true, opacity: 0.85, depthWrite: false, fog: false })); B.g.add(m); }
// the warm, low light of just after sunrise, from the right (the sun is in the east, to the right of the camera)
{ const L = B.look; s.sun.color.set('#ffc9a0'); s.sun.intensity = Math.max(s.sun.intensity, 2.6); s.hemi.color.set('#cfe2ff'); s.hemi.groundColor.set('#e6b89a'); void L; }

// ---- the camera: on the terrace, at a child's eye height, looking north-east and a little up; it moves only in step 8 -------------------------------
// C0: the eye in the terrace's own frame (x, y, z), then the turn to the right of the terrace's own "forward" in degrees, the tilt upward, and the fov
const C0 = TUNE('cam', [-0.4, 1.0, -2.0, 40, 19, 64]);
export const VIEW = { up: 0, mode: 'terrace' };
// (round 3; the values of upv are now the default, the switches stay for checking) ?upq holds the look upward at one moment (0 to 1); ?upv is the turn, the tilt and the lift of the eye at its end
if (QS.has('upq')) VIEW.up = +QS.get('upq'); const UPV = TUNE('upv', [-26, 50, 3.5]);
export const DESIGN = { w: 1280, h: 530 };
export function dsk() { const W0 = view.clientWidth || 1280, H0 = view.clientHeight || 530; return Math.min(W0 / DESIGN.w, H0 / DESIGN.h); }
export function DS(x, y) { const W0 = view.clientWidth || 1280, H0 = view.clientHeight || 530, k = dsk(); return [x * k + (W0 - DESIGN.w * k) / 2, y * k + (H0 - DESIGN.h * k)]; }
const EYE = () => RW(C0[0], C0[1], C0[2]);
function lookDir(yawDeg, pitchDeg) { const a = yawDeg * Math.PI / 180, p = pitchDeg * Math.PI / 180;
  const f = RW(0, 0, -1).sub(RW(0, 0, 0)).normalize(), r = RW(1, 0, 0).sub(RW(0, 0, 0)).normalize();
  const d = f.clone().multiplyScalar(Math.cos(a)).addScaledVector(r, Math.sin(a)); d.y = 0; d.normalize(); d.multiplyScalar(Math.cos(p)); d.y = Math.sin(p); return d; }
export const CAMFIT = { w: 0, h: 0, a: 0, layout: '' };
const easeIO = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
function fitCam(camera) {
  const a = camera.aspect, u = easeIO(VIEW.up);
  // the rise: the eye lifts a little and the look turns up the white trail, from the faces to high in the sky
  const e = EYE(); e.y += u * UPV[2]; const d = lookDir(C0[3] + UPV[0] * u, C0[4] + UPV[1] * u);
  camera.position.copy(e); camera.up.set(0, 1, 0); camera.lookAt(e.clone().add(d)); camera.fov = C0[5]; camera.clearViewOffset(); camera.aspect = a;
  if (CAMFIT.w !== view.clientWidth || CAMFIT.h !== view.clientHeight || CAMFIT.a !== a || CAMFIT.layout !== LAYOUT.key) { CAMFIT.w = view.clientWidth; CAMFIT.h = view.clientHeight; CAMFIT.a = a; CAMFIT.layout = LAYOUT.key; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); fitFolk(camera); }
}
// the low sun of just after sunrise stands to the right of the view, so that its pink-gold light comes from the right (BRIEF.md); the base's own sun
// for 06:35 stands almost straight ahead of this camera, so the level turns the sun's direction (and the sky's sun with it) for this view only
const SUNK = TUNE('sun', [0.3, 0.96, 0.2]);
export function aimSun() { const c = RW(0, 0, 0); B.focus([c.x, c.z], 34); const f = lookDir(C0[3], 0), r = new THREE.Vector3().crossVectors(f, new THREE.Vector3(0, 1, 0)).normalize();
  const d = f.clone().multiplyScalar(SUNK[0]).addScaledVector(r, SUNK[1]); d.y = SUNK[2]; d.normalize(); const L = { ...B.look, dir: d.toArray() }; B.sky.set(L);
  s.sun.position.set(c.x + d.x * 120, Math.max(8, d.y * 120), c.z + d.z * 120); s.sun.target.position.set(c.x, c.y, c.z); s.sun.target.updateMatrixWorld(); s.sun.color.set('#ffc49a'); s.sun.intensity = Math.max(2.8, s.sun.intensity); }
aimSun();
Object.assign(s, { eye: EYE().toArray(), at: EYE().add(lookDir(C0[3], C0[4])).toArray(), fov: C0[5], still: true, camera: fitCam, bloom: +(QS.get('bloom') || 0.3) });

// ---- the people ---------------------------------------------------------------------------------------------------------------------------------------
export const imani = R.people.imani || B.people.imani, gus = R.people.gus || B.people.gus, priya = R.people.priya || B.people.priya, wen = R.people.wen || B.people.wen;
export const flop = R.people.flop, flump = R.people.flump, tick = B.tick_;
const _v = new THREE.Vector3();
export function scr(p) { if (!p) return null; const v = p.clone().project(cam); if (v.z > 1 || v.z < -1) return null; return [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight]; }
export const headTop = (p, k = 0.64) => () => p.head.localToWorld(_v.set(0, k, 0)).clone();
const ray = new THREE.Raycaster(), floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
// a person (or Tick, or a chair with Flop or Flump on it) is placed with its feet where the ray through the wanted foot pixel meets the terrace's floor,
// and is then scaled about the feet until the top of the head reaches its wanted pixel, so that nobody floats and nobody sinks
function standAt(camera, root, topPt, headPx, footPx) {
  const W0 = view.clientWidth, H0 = view.clientHeight; floor.constant = -RW(0, 0.01, 0).y; root.scale.setScalar(1);
  ray.setFromCamera(new THREE.Vector2(footPx[0] / W0 * 2 - 1, -(footPx[1] / H0) * 2 + 1), camera); const hit = new THREE.Vector3(); if (!ray.ray.intersectPlane(floor, hit)) return;
  root.position.copy(root.parent.worldToLocal(hit));
  for (let i = 0; i < 8; i++) { root.updateMatrixWorld(true); const a = scr(topPt()); if (!a) return; const want = footPx[1] - headPx[1], have = footPx[1] - a[1]; if (have > 1) root.scale.multiplyScalar(Math.max(0.5, Math.min(2, want / have))); }
}
// where everybody stands in the design frame: the top of the head and the foot (or the foot of the chair), in design pixels. "main" is the picture of
// steps 1, 2, 7 and 8. "side" is for the clipboard and the question sheet: Gus steps to the left edge, Priya and Wen to the right edge, so that the head
// and one arm of each shows beside the sheet; the others stand behind it.
const FRAMES = {
  main: { flop: { head: [64, 318], foot: [66, 580] }, flump: { head: [170, 314], foot: [172, 578] }, tick: { head: [300, 262], foot: [300, 548] },
    gus: { head: [462, 196], foot: [462, 536] }, imani: { head: [676, 150], foot: [676, 545] }, priya: { head: [868, 198], foot: [868, 536] }, wen: { head: [1110, 178], foot: [1110, 528] } },
  side: { flop: { head: [130, 330], foot: [134, 600] }, flump: { head: [240, 326], foot: [244, 598] }, tick: { head: [360, 290], foot: [360, 570] },
    gus: { head: [62, 196], foot: [62, 540] }, imani: { head: [676, 150], foot: [676, 545] }, priya: { head: [1176, 198], foot: [1176, 540] }, wen: { head: [1212, 168], foot: [1212, 528] } },
};
export function jobFrame(who) { const M = FRAMES.main, f = JSON.parse(JSON.stringify(M)); if (f[who]) { f[who].head[1] -= 12; f[who].foot[1] += 46; } FRAMES[`job-${who}`] = f; return f; }
export const LAYOUT = { key: 'main', from: null, to: 'main', k: 1 };
export function setLayout(key, sec = 0.9) { if (LAYOUT.to === key) return; LAYOUT.from = curFrame(); LAYOUT.to = key; LAYOUT.k = sec > 0 ? 0 : 1; LAYOUT.sec = sec; }
function curFrame() { const F = FRAMES[LAYOUT.to], P = LAYOUT.from; if (!P || LAYOUT.k >= 1) return F; const k = easeIO(LAYOUT.k), o = {};
  for (const n of Object.keys(F)) o[n] = { head: F[n].head.map((v, i) => P[n].head[i] + (v - P[n].head[i]) * k), foot: F[n].foot.map((v, i) => P[n].foot[i] + (v - P[n].foot[i]) * k) }; return o; }
const chairOf = (p) => (p && p.root.parent && p.root.parent !== G ? p.root.parent : null);
export const FACE = { imani: 1, gus: 1, priya: 1, wen: 1 };
function faceAngle(p, toward) { const w = new THREE.Vector3(); p.root.getWorldPosition(w); const L = p.root.parent; const a = L.worldToLocal(toward.clone()), b = L.worldToLocal(w.clone()); return Math.atan2(a.x - b.x, a.z - b.z); }
// k 1: turned to the camera; k 0: turned to the sea and the trail
function turnTo(p, k) { const sea = RW(0, 1.5, -30), me = cam.position.clone(); const a0 = faceAngle(p, sea), a1 = faceAngle(p, me); let d = a1 - a0; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; p.root.rotation.y = a0 + d * k; }
function fitFolk(camera) {
  const F = curFrame(), A = (q) => DS(...q);
  for (const [n, p] of [['gus', gus], ['imani', imani], ['priya', priya], ['wen', wen]]) if (p) standAt(camera, p.root, headTop(p), A(F[n].head), A(F[n].foot));
  for (const [n, p] of [['flop', flop], ['flump', flump]]) { const c = chairOf(p); if (c) standAt(camera, c, headTop(p), A(F[n].head), A(F[n].foot)); }
  if (tick) standAt(camera, tick.root, () => tick.root.localToWorld(_v.set(0, 2.0, 0)).clone(), A(F.tick.head), A(F.tick.foot));
  for (const [n, p] of [['gus', gus], ['imani', imani], ['priya', priya], ['wen', wen]]) if (p) turnTo(p, FACE[n]);
  for (const p of [flop, flump]) { const c = chairOf(p); if (c) { c.rotation.y = 0; const a = faceAngle({ root: c }, cam.position.clone()); c.rotation.y = a; } }
  if (tick) turnTo(tick, 1);
  placeTable(camera); placeRadio(camera);
  // (proud test, round 2, item 4a) Wen looks at the sky above the child: the camera's own place, 2 units to its right and 5 units up
  if (wen) { camera.updateMatrixWorld(true); const r = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0).setY(0).normalize(); wen.look(camera.position.clone().addScaledVector(r, 2).add(new THREE.Vector3(0, 5, 0)).toArray()); }
}
export function turnFace() { for (const [n, p] of [['gus', gus], ['imani', imani], ['priya', priya], ['wen', wen]]) if (p) turnTo(p, FACE[n]); }
// (round 2, item 4a) Wen's look is set in fitFolk, from the camera
for (const p of [imani, gus, priya]) if (p) p.look(EYE().toArray());

// ---- the folding table in front of Imani, with the four test cards and the row of pinned decision cards on it --------------------------------------
let table = null; G.traverse((o) => { if (!table && o.isGroup && o.parent === G && Math.abs(o.position.x + 0.4) < 0.01 && Math.abs(o.position.z + 3.6) < 0.01) table = o; });
const TABLE_AT = TUNE('table', [820, 640, 760, 482]);   // the foot of the table and the top of its near edge, in design pixels
function placeTable(camera) { if (!table) return; const top = () => table.localToWorld(_v.set(0, 0.74, 0.4)).clone(); standAt(camera, table, top, DS(TABLE_AT[2], TABLE_AT[3]), DS(TABLE_AT[0], TABLE_AT[1])); table.rotation.y = 0.1; }
if (table) { const cardM = (hex) => new THREE.MeshLambertMaterial({ color: hex });
  const top = new THREE.Group(); top.position.y = 0.755; table.add(top);
  // the four test cards of the Evidence Wall, each with its coloured badge
  ['#e2572c', '#3b6fd6', '#1f9a96', '#8a4fc8'].forEach((hex, i) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.006, 0.34), cardM('#fbf8f0')); c.position.set(-0.58 + i * 0.3, 0, -0.12); c.rotation.y = (i - 1.5) * 0.06; c.castShadow = true; top.add(c);
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.008, 20), cardM(hex)); b.position.set(0, 0.006, -0.08); c.add(b);
    for (let k = 0; k < 3; k++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.18 - k * 0.03, 0.007, 0.018), cardM('#9aa0aa')); l.position.set(0, 0.006, 0.04 + k * 0.05); c.add(l); } });
  // the row of pinned decision cards, smaller, in a line nearer the edge
  for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.006, 0.14), cardM('#f4efe2')); c.position.set(-0.3 + i * 0.26, 0.002, 0.22); c.castShadow = true; top.add(c);
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), cardM(i === 2 ? '#1f9a96' : '#e2572c')); pin.position.set(0, 0.02, -0.04); c.add(pin); } }

// ---- the small radio on the rail ---------------------------------------------------------------------------------------------------------------------
export const radio = new THREE.Group(); G.add(radio);
{ const body = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.2, 0.12), mat('#2f3f5c', { rough: 0.5 })); body.position.y = 0.1; body.castShadow = true; radio.add(body);
  const grille = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.13, 0.01), mat('#c8ccd4', { metal: 0.5, rough: 0.4 })); grille.position.set(-0.07, 0.1, 0.065); radio.add(grille);
  const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 16), mat('#e2572c')); dial.rotation.x = Math.PI / 2; dial.position.set(0.1, 0.12, 0.065); radio.add(dial);
  const lampM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff6a4a').multiplyScalar(1.6) }); const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.014, 10, 8), lampM); lamp.position.set(0.1, 0.05, 0.065); radio.add(lamp); radio.userData.lamp = lampM;
  const aerial = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.42, 6), mat('#c8ccd4', { metal: 0.7 })); aerial.position.set(0.13, 0.4, 0); aerial.rotation.z = -0.3; radio.add(aerial); }
const RADIO_AT = TUNE('radio', [948, 398]);   // where the radio stands in the design frame: on the rail between Priya and Wen
const railPlane = new THREE.Plane();
function placeRadio(camera) { // the radio stands on the top of the rail (y 1.56, z -6.12 in the terrace's frame), where the ray through its pixel meets the rail's plane
  const W0 = view.clientWidth, H0 = view.clientHeight, p = DS(...RADIO_AT); G.updateMatrixWorld(true);
  const n = RW(0, 0, 1).sub(RW(0, 0, 0)).normalize(); railPlane.setFromNormalAndCoplanarPoint(n, RW(0, 1.56, -6.12));
  ray.setFromCamera(new THREE.Vector2(p[0] / W0 * 2 - 1, -(p[1] / H0) * 2 + 1), camera); const hit = new THREE.Vector3(); if (!ray.ray.intersectPlane(railPlane, hit)) return;
  const loc = G.worldToLocal(hit.clone());
  if (Math.abs(loc.x) <= 8.2) { radio.position.set(loc.x, 1.56, -6.12); radio.rotation.y = 0.15; }
  else { // the pixel looks past the end of the far rail: the radio stands on the side rail instead (x ±8.62 in the terrace's frame)
    const sx = Math.sign(loc.x) * 8.62, nx = RW(1, 0, 0).sub(RW(0, 0, 0)).normalize(); railPlane.setFromNormalAndCoplanarPoint(nx, RW(sx, 1.56, 0)); const h2 = new THREE.Vector3();
    if (ray.ray.intersectPlane(railPlane, h2)) { const l2 = G.worldToLocal(h2); radio.position.set(sx, 1.56, Math.max(-6.0, Math.min(6.0, l2.z))); } else radio.position.set(Math.sign(loc.x) * 8.2, 1.56, -6.12);
    radio.rotation.y = -Math.sign(loc.x) * 1.2; }
  radio.scale.setScalar(2.4); }
export function radioPoint() { return radio.localToWorld(_v.set(0, 0.24, 0)).clone(); }
export function radioLamp(on) { radio.userData.lamp.color.set(on ? '#ff6a4a' : '#5a3a34').multiplyScalar(on ? 1.8 : 1); }

// ---- Imani's clipboard: a board with paper and a steel clip in her two hands ---------------------------------------------------------------------------
export const clip = new THREE.Group();
if (imani) { imani.torso.add(clip); clip.position.set(0, 0.05, 0.34); clip.rotation.x = -0.35;
  const bd = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.025), mat('#a8784a', { rough: 0.7 })); bd.castShadow = true; clip.add(bd);
  const pp = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.46, 0.006), mat('#fbf8f0')); pp.position.set(0, -0.03, 0.016); clip.add(pp);
  for (let k = 0; k < 5; k++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.26 - (k % 2) * 0.06, 0.012, 0.004), mat('#8a909c')); l.position.set(-0.02, 0.1 - k * 0.07, 0.021); clip.add(l); }
  const cl = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.07, 0.04), mat('#c8ccd4', { metal: 0.8, rough: 0.3 })); cl.position.set(0, 0.27, 0.03); clip.add(cl); }
export function clipPoint() { return clip.localToWorld(_v.set(0, 0, 0.03)).clone(); }

// ---- the steam from the water under the empty pad, and a gentle drift of the trail ----------------------------------------------------------------
let steamT = 0;
function padSteam(dt) { steamT += dt; if (steamT < 0.28) return; steamT = 0; const a = Math.random() * Math.PI * 2; B.steam.puff(PX + Math.cos(a) * 3, 2, PZ + Math.sin(a) * 3, 1, 2.4, [Math.cos(a) * 1.5 + 1.2, 1.4, Math.sin(a) * 1.5]); }

// ---- the round picture of the capsule: Zara and Tomas floating a little in their straps, with the curve of the Earth behind them --------------------
export const capWrap = document.createElement('div'); capWrap.className = 'cl-capsule'; capWrap.hidden = true;
const capCanvas = document.createElement('canvas'); capCanvas.width = 440; capCanvas.height = 440; capWrap.append(capCanvas);
const capR = (() => { try { const r = new THREE.WebGLRenderer({ canvas: capCanvas, antialias: true, alpha: false }); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = renderer.toneMapping; r.toneMappingExposure = renderer.toneMappingExposure; r.setPixelRatio(1); r.setSize(440, 440, false); return r; } catch (e) { return null; } })();
const capScene = new THREE.Scene(); capScene.background = new THREE.Color('#05070f');
const capCam = new THREE.PerspectiveCamera(42, 1, 0.1, 200); capCam.position.set(0, 1.35, 3.6); capCam.lookAt(0, 1.2, 0);
capScene.add(new THREE.HemisphereLight('#dfe8ff', '#2a3040', 1.4)); { const l = new THREE.DirectionalLight('#fff4e4', 2.6); l.position.set(3, 3, 4); capScene.add(l); const f = new THREE.PointLight('#9fd8ff', 4, 8, 1.5); f.position.set(0, 1.8, 1.6); capScene.add(f); }
// the Earth: a great blue curve low in the window, with a thin glowing edge of air
{ const earth = new THREE.Mesh(new THREE.SphereGeometry(30, 64, 32), new THREE.MeshStandardMaterial({ color: '#2f6fc8', roughness: 0.8, emissive: '#0d2a5a', emissiveIntensity: 0.4 })); earth.position.set(0, -29.4, -12); capScene.add(earth);
  const land = new THREE.Mesh(new THREE.SphereGeometry(30.05, 64, 32, 0.3, 0.6, 0.02, 0.08), new THREE.MeshStandardMaterial({ color: '#6aa84a', roughness: 0.9 })); land.position.copy(earth.position); capScene.add(land);
  const air = new THREE.Mesh(new THREE.SphereGeometry(30.9, 64, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color('#7fc4ff').multiplyScalar(1.4), transparent: true, opacity: 0.32, side: THREE.BackSide, depthWrite: false })); air.position.copy(earth.position); capScene.add(air);
  const sg = new THREE.BufferGeometry(), pts = []; for (let i = 0; i < 160; i++) pts.push((Math.random() - 0.5) * 60, Math.random() * 30 + 1, -30 - Math.random() * 20); sg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  capScene.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: 0.16 }))); }
// the small red light far ahead, which Tomas points at in step 8
export const capRed = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff6a3c').multiplyScalar(1.8) })); capRed.position.set(5.2, 6.4, -24); capRed.visible = false; capScene.add(capRed);
// the inside of the capsule: the frame of its round window, and the two seats with their straps
{ const ring = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.25, 12, 48), mat('#c9ced6', { rough: 0.5, metal: 0.3 })); ring.position.set(0, 1.2, -1.3); capScene.add(ring);
  for (const sx of [-1, 1]) { const seat = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.3, 0.25), mat('#3a404c', { rough: 0.6 })); seat.position.set(sx * 0.8, 0.9, -0.6); seat.rotation.x = -0.15; capScene.add(seat);
    for (const k of [-0.22, 0.22]) { const st = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.03), mat('#e2572c')); st.position.set(sx * 0.8 + k, 1.15, -0.42); capScene.add(st); } } }
export const zara = person(capScene, { ...NAMED.zara, ...LAUNCH_SUIT }), tomas = person(capScene, { ...NAMED.tomas, ...LAUNCH_SUIT });
zara.at(-0.8, 0.12, -0.35).face(0).pose('sit'); tomas.at(0.8, 0.12, -0.35).face(0).pose('sit'); zara.look([0, 1.3, 3.6]); tomas.look([0, 1.3, 3.6]);
export const CAP = { point: 0 };
let capT = 0, capAcc = 0;
function capTick(dt) { if (capWrap.hidden) return; capT += dt; capAcc += dt;
  zara.root.position.y = 0.12 + Math.sin(capT * 1.3) * 0.05; tomas.root.position.y = 0.12 + Math.sin(capT * 1.1 + 1.5) * 0.05; zara.root.rotation.z = Math.sin(capT * 0.9) * 0.04; tomas.root.rotation.z = Math.sin(capT * 0.8 + 1) * 0.04;
  zara.tick(capT, dt); tomas.tick(capT, dt);
  if (CAP.point) { tomas.RA.rotation.x = -2.0; tomas.RA.rotation.z = -0.5; tomas.look(capRed.position.toArray()); }
  if (capR && capAcc > 1 / 24) { capAcc = 0; try { capR.render(capScene, capCam); } catch (e) { /* the small picture is not drawn */ } } }

// ---- Tick's long curl of paper that says "Lift-off" over and over (the words are drawn by level.js) -----------------------------------------------------
export const tickPrint = () => (tick ? tick.root.localToWorld(_v.set(...TUNE('curl', [0.42, 0.82, 0.3]))).clone() : null);

// ---- sound: a light morning breeze, the flags, the sea and the gulls ------------------------------------------------------------------------------------
const loops = {}; export function amb(name, v, sec = 1) { let L = loops[name]; if (!L || L.pending) { L = loops[name] = loop(name); } try { L.level(v, sec); } catch (e) { /* no sound */ } }

// ---- the world of twelve games far below, for a moment during the rise (its own scene, as the opening's journey has it) -------------------------------
export let world = null, sm = null;
// `done`: the finished games. The world is built once, with the list of the first call
export function makeWorld(done = ALL) { if (sm) return sm; sm = newScene(330, mapLook(null)); Object.assign(sm, { still: true, minAspect: 1.7 }); try { mapLook(sm, { drawSky }); } catch (e) { /* plain sky */ }
  const wg = new THREE.Group(); sm.g.add(wg); world = buildWorld(wg, { done, streets: true });
  const at = MAP2.at, c = sm.sun.shadow.camera, half = 360, k = half / 62, dd = mapLook(null).sun; sm.sun.target.position.set(at[0], 0, at[2] + 30); sm.sun.position.set(at[0] + dd[0] * k, dd[1] * k, at[2] + 30 + dd[2] * k);
  Object.assign(c, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75, near: 1, far: 200 * k }); c.updateProjectionMatrix();
  Object.assign(sm, { eye: [...MAP2.eye], at: [...MAP2.at], fov: MAP2.fov }); WORLDVIEW.k = 0;
  sm.camera = (camera) => { const q = easeIO(WORLDVIEW.k), e = MAP2.eye, a = MAP2.at; camera.position.set(e[0], e[1] * (1 + 0.35 * q), e[2] * (1 + 0.25 * q)); camera.up.set(0, 1, 0); camera.lookAt(a[0], a[1], a[2] - 30 * q); camera.fov = MAP2.fov + 6 * q; camera.far = 4000; camera.near = 2; camera.clearViewOffset(); };
  sm.tick = (t, dt) => { for (const f of tickers.slice()) f(t, dt); if (world && world.tick) world.tick(t, dt); };
  return sm; }
export const WORLDVIEW = { k: 0 };
export function showWorld(done) { makeWorld(done); setScene(sm); VIEW.mode = 'world'; }
export function showTerrace() { setScene(s); VIEW.mode = 'terrace'; cam.far = 400; cam.near = 0.1; CAMFIT.w = 0; }

// ---- the tick ---------------------------------------------------------------------------------------------------------------------------------------------
export const tickers = [];
let TT = 0, frames = 0;
export const A = alive(B, { camera: cam, canvas: document.getElementById('c'), busy: () => !!document.querySelector('[data-cl-busy]') || VIEW.mode !== 'terrace' || VIEW.up > 0 });
export const PAUSE = { on: false };
s.tick = (t, dt) => {
  if (LAYOUT.k < 1) { LAYOUT.k = Math.min(1, LAYOUT.k + dt / (LAYOUT.sec || 0.9)); CAMFIT.w = 0; LAYOUT.key = `${LAYOUT.to}:${LAYOUT.k.toFixed(3)}`; }
  TT += dt; B.tick(TT, dt); A.tick(dt); padSteam(dt); if (R.tick) R.tick(TT, dt); capTick(dt);
  for (const f of tickers.slice()) f(t, dt);
  if (++frames === 30) window.ready = true;
};
export function go() { setScene(s); start(); }

// ---- the layer over the picture --------------------------------------------------------------------------------------------------------------------------
export const layer = document.createElement('div'); layer.className = 'cl-layer'; view.append(layer); layer.append(capWrap);
export const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
// for checking the framing while building: where the people, the radio, the pad and the trail stand in the picture
export function probe() { const p = (v) => (v && scr(v) ? scr(v).map(Math.round) : null);
  const box = (o) => { const b = new THREE.Box3().setFromObject(o); const cs = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = scr(new THREE.Vector3(x, y, z)); if (q) cs.push(q); }
    if (!cs.length) return null; return [Math.round(Math.min(...cs.map((c) => c[0]))), Math.round(Math.min(...cs.map((c) => c[1]))), Math.round(Math.max(...cs.map((c) => c[0]))), Math.round(Math.max(...cs.map((c) => c[1])))]; };
  const h = (pp) => (pp ? [p(headTop(pp)()), p(pp.root.getWorldPosition(new THREE.Vector3()))] : null);
  return { view: [view.clientWidth, view.clientHeight], k: dsk(), imani: h(imani), gus: h(gus), priya: h(priya), wen: h(wen), flop: h(flop), flump: h(flump), tick: tick ? p(tick.root.localToWorld(new THREE.Vector3(0, 2, 0))) : null,
    radio: p(radioPoint()), clip: p(clipPoint()), pad: p(new THREE.Vector3(PX, 2, PZ)), trailTop: p(new THREE.Vector3(PX + 460, 236, PZ - 60)), trailMid: p(new THREE.Vector3(PX + 100, 121, PZ - 26)), table: table ? box(table) : null }; }
