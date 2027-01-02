// T-Minus 60's picture: the room of Launch Control of the shared base (base/rooms.js, 'control') at 05:40 on day three, before dawn. The camera stands
// at the back of the room at a child's eye height, looking north-east over the consoles to the great window; through it Kestrel stands on the pad
// under the floodlights, Mars is a small red point low in the east, thin high cloud races from left to right, and the five flags hang limp on the
// lawn in front of a roped-off crowd. Gus and Priya sit at consoles with their backs to the camera, Wen stands by the right-hand end of the window
// with a mug, Captain Imani stands nearest the camera on the right, Tick stands in the front row. Zara and Tomas are seen on the crew screen, which is
// drawn by a small second picture of their capsule (crewScreen). This file also holds the balloon that rises past the window and the lift-off in three
// views. level.js draws the Evidence Wall, the balloon panel, the countdown clock and the decision desk over the picture and runs the steps.
// Nothing here writes a sentence: every word comes from level.js (BRIEF.md and ../../WORDS-WRITTEN.md).
import '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, SPEED, cam, view, THREE, renderer } from '../../../level-kit/stage.js';
import { buildBase, groundAt } from '../../base/base.js';
import { mat } from '../../base/mats.js';
import { alive } from '../../base/alive.js';
import { sfx, loop } from '../../base/base-sound.js';
import { person, NAMED, LAUNCH_SUIT, crowd } from '../../base/folk.js';
import { compass as makeCompass, beacon as makeBeacon } from '../../base/machines.js';
import { ROCKET_AT } from '../../base/layout.js';
import * as REC from '../../base/record.js';
import { reduced } from '../../../engage/base.js';

export { THREE, view, cam, QS, SPEED, sfx };
export const AT = QS.get('at') || '';
const TUNE = (n, d) => (QS.has(n) ? QS.get(n).split(',').map(Number) : d);

// ---- the scene and the base, with the child's own Kestrel: colour, patch, the braces of Shake Test and the four badges --------------------------------
const look0 = (() => { try { return REC.ready('patch') || {}; } catch (e) { return {}; } })();
export const COLOUR = look0.colour || 'teal', PATCH = look0.patch || 'kestrel';
const braces = (() => { try { const s = REC.ready('shake'); return (s && s.braces) || []; } catch (e) { return []; } })();
export const s = newScene(40);
export const B = buildBase(s, { room: 'control', hour: 5.67, people: [], colour: COLOUR, patch: PATCH, rocket: 'pad', tower: true, badges: 4, braces, floods: 1, centre: [-2, 10], shadowHalf: 50 });
export const R = B.room, G = R.group, K = B.rocket;
B.setTime(5.67); B.setFlags(5, COLOUR); B.setWind(0); K.setTower(true); K.setBadges(4); for (const b of braces) K.setBrace(b, true);
const [PX, PZ] = ROCKET_AT.pad;
// room coordinates (the room's own frame: -z is the window) to the world
const RW = (x, y, z) => { G.updateMatrixWorld(true); return G.localToWorld(new THREE.Vector3(x, y, z)); };

// ---- Kestrel through the window -----------------------------------------------------------------------------------------------------------------
// From the back of the room the pad is about forty units away, so the whole of Kestrel would be far taller than the window (QUESTIONS.md, question 3 of
// the base's builder). In this level only, the pad, its tower, masts and floodlights and Kestrel are drawn at a smaller scale about the foot of the pad,
// which looks the same as the real rocket seen from further away; the two lift-off views outside put them back at full size.
const PAD_K = TUNE('padk', [0.3])[0];
const padHome = { pos: B.padGroup.position.clone(), scale: B.padGroup.scale.clone() }, rocketHome = { pos: K.root.position.clone(), scale: K.root.scale.clone() };
const rocketRot0 = K.root.rotation.clone();
let floodK = 1; const floodHome = B.flood.map((f) => ({ f, p: f.position.clone(), t: f.target.position.clone(), d: f.distance, i: f.intensity }));
// a light brought k times nearer lights k times smaller things; its strength is scaled by k squared so that the small pad is lit as the full-size one is
export function padScale(k) { const o = new THREE.Vector3(PX, 0, PZ);
  B.padGroup.scale.setScalar(k); B.padGroup.position.copy(o).multiplyScalar(1 - k);
  K.root.scale.setScalar(k); K.root.position.set(PX, rocketHome.pos.y * k, PZ);
  for (const q of floodHome) { q.f.position.copy(q.p).sub(o).multiplyScalar(k).add(o); q.f.target.position.copy(q.t).sub(o).multiplyScalar(k).add(o); q.f.distance = q.d * k; q.f.intensity = q.i * k * k * floodK; }
  VIEW.padK = k; }
export const VIEW = { mode: 'room', padK: 1, shake: 0, lift: 0, lens: 0 };
padScale(PAD_K);
// the crawler is not at the pad on launch morning
if (B.crawler) B.crawler.root.visible = false;
// the warm glass of the building is for outside pictures only
if (B.controlWarmMesh) B.controlWarmMesh.visible = false;

// ---- the camera: at the back of the room at a child's eye height, looking north-east over the consoles to the window; it does not move until the
// launch. The design frame: everything over the picture is laid out in a frame of 1280 by 530 (the picture at 1280 by 720), scaled to the picture and
// set on its foot, so that it keeps its place at 1280 by 720 and at 1366 by 768 ---------------------------------------------------------------------
export const DESIGN = { w: 1280, h: 530 };
export function dsk() { const W0 = view.clientWidth || 1280, H0 = view.clientHeight || 530; return Math.min(W0 / DESIGN.w, H0 / DESIGN.h); }
export function DS(x, y) { const W0 = view.clientWidth || 1280, H0 = view.clientHeight || 530, k = dsk(); return [x * k + (W0 - DESIGN.w * k) / 2, y * k + (H0 - DESIGN.h * k)]; }
// where the brief's people stand in the design frame: the top of the head and the foot (or the seat) in design pixels
export const FRAME = {
  gus: { head: [418, 262], foot: [418, 540] }, priya: { head: [548, 268], foot: [548, 548] },
  wen: { head: [1046, 118], foot: [1046, 398] }, imani: { head: [1196, 84], foot: [1196, 452] }, tick: { head: [872, 300], foot: [872, 452] },
};
const C0 = TUNE('cam', [-0.4, 1.4, 5.3, 0.6, 3.2, -12, 48, 0.0]);
export const EYE = RW(C0[0], C0[1], C0[2]), LOOK = RW(C0[3], C0[4], C0[5]);
// (proud test, round 3, items 2c and 2d) the two outside views of the lift-off (named 'lawn' and 'beach' in the code, from earlier rounds).
// The crowd's view: at a child's eye height on the open grass south of the base, among five of the crowd, with a level camera (a lens shift upward);
// Kestrel stands whole left of the clock with the tower on its left, and climbs on its flame with a white column under it.
// The third view: from the same place, tipped up 24 degrees; Kestrel climbs straight on and out of the top of the picture while the five watch.
const LAWNV = TUNE('lawnv', [5, 95, 1.1, 3.0, 0, 62, 0.40, 33]);  // (proud test, round 3, item 2c) on the open grass south of the base   // x, z, eye height, how far ahead the crowd stands, how far the camera tips up (degrees), lens
const BEACHV = TUNE('beachv', [5, 95, 1.1, 50, 60, 0, 24]);  // (proud test, round 3, item 2d) the crowd's place, looking up // x, z, eye height, the bearing east of north, lens, lens shift, how far the camera tips up (degrees)
const lawnEye = new THREE.Vector3(LAWNV[0], groundAt(LAWNV[0], LAWNV[1]) + LAWNV[2], LAWNV[1]);
const lawnDir = new THREE.Vector3(PX - LAWNV[0], 0, PZ - LAWNV[1]).normalize(), lawnRight = new THREE.Vector3(-lawnDir.z, 0, lawnDir.x);
// (round 3, now the default; the switches stay for checking) lawnv's 7th value is a lens shift upward with a level camera, its 8th turns the camera to the right (degrees),
// so that Kestrel stands left of the clock; lawnspots are the people's places across; lawnlook is how high above the pad they look
const LAWN_SPOTS = TUNE('lawnspots', [0.1, 0.9, 1.7, 2.4, 3.0]), LAWN_LOOK = TUNE('lawnlook', [18])[0], LAWN_TURN = TUNE('lawnturn', [1.5, 0.3, 1.6, 0.5, 1.5]);   // lawnturn: how far each person's body is turned from facing the pad (radians)
const lawnYaw = (LAWNV[7] || 0) * Math.PI / 180, lawnAim = lawnDir.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), -lawnYaw), lawnAimR = new THREE.Vector3(-lawnAim.z, 0, lawnAim.x);
export const lawnFolk = (() => { const spots = LAWN_SPOTS.map((o, i) => { const x = LAWNV[0] + lawnAim.x * (LAWNV[3] + (i % 2) * 0.7) + lawnAimR.x * o, z = LAWNV[1] + lawnAim.z * (LAWNV[3] + (i % 2) * 0.7) + lawnAimR.z * o;
  return [x, groundAt(x, z), z, Math.atan2(PX - x, PZ - z) + (LAWN_TURN[i] || 0)]; });
  const g = new THREE.Group(); B.g.add(g); const folk = crowd(g, spots); for (const p of folk) p.look([PX, LAWN_LOOK, PZ]); g.visible = false; return { g, folk }; })();
// (round 3) lawnpose: what each of the five does in the crowd's view: 0 stands, 1 points up at Kestrel, 2 cheers with both arms
const LAWN_POSE = TUNE('lawnpose', [1, 0, 2, 0, 1]); let lawnPosed = false;
function lawnTick(t, dt) { if (!lawnFolk.g.visible || !LAWN_POSE.length) return; if (!lawnPosed) { lawnPosed = true; lawnFolk.folk.forEach((p, i) => { if (LAWN_POSE[i] === 1) p.pose('point'); if (LAWN_POSE[i] === 2) p.cheer(30); }); } for (const p of lawnFolk.folk) p.tick(t, dt); flapTick(t, dt); }
// (engagement round, item RB-3) the backs of the five people's coats: a flat piece of the same colour that hangs from the shoulders, still until the roar reaches them. gust(k) makes them flap
const hems = lawnFolk.folk.map((p, i) => { const h = new THREE.Group(); h.position.set(0, 0.56, -0.215); p.torso.add(h); const body = p.torso.children.find((m) => m.isMesh), m = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.82, 0.05), body.material); m.position.y = -0.41; m.castShadow = true; h.add(m); return { h, i, p }; });
const GUST = { k: 0, want: 0 }; export function gust(k) { GUST.want = k; if (!k) GUST.k = 0; }
function flapTick(t, dt) { GUST.k += (GUST.want - GUST.k) * Math.min(1, dt * 6); const k = reduced() ? GUST.k * 0.5 : GUST.k; for (const { h, i, p } of hems) { const w = reduced() ? 0 : Math.sin(t * 17 + i * 1.9) * 0.22 + Math.sin(t * 29 + i) * 0.1; h.rotation.x = k * (0.62 + w); if (k > 0.02) p.torso.rotation.x -= k * 0.07; } }
// the light of the engine comes before its sound: k from 0 to 1 raises the warm light on the crowd and lowers the sun, so that the shadows on the grass grow longer
const sunY = { v: null }; export function lawnDawn(k) { lawnLamp.intensity = LAWN_LIGHT[0] * (0.12 + 0.88 * k); if (sunY.v === null) sunY.v = s.sun.position.y; s.sun.position.y = sunY.v * (1 - 0.5 * k); if (k >= 1) return; }
export function sunBack() { if (sunY.v !== null) { s.sun.position.y = sunY.v; sunY.v = null; } }
const beachEye = new THREE.Vector3(BEACHV[0], groundAt(BEACHV[0], BEACHV[1]) + BEACHV[2], BEACHV[1]), beachB = BEACHV[3] * Math.PI / 180;
export const CAMS = {
  lawn: () => { const t = LAWNV[4] * Math.PI / 180; return { eye: lawnEye, at: lawnEye.clone().addScaledVector(lawnAim, 10 * Math.cos(t)).add(new THREE.Vector3(0, 10 * Math.sin(t), 0)), fov: LAWNV[5], shift: LAWNV[6] || 0 }; },
  beach: () => ({ eye: beachEye, at: beachEye.clone().add(new THREE.Vector3(Math.sin(beachB) * 50, 50 * Math.tan((BEACHV[6] || 0) * Math.PI / 180), -Math.cos(beachB) * 50)), fov: BEACHV[4], shift: BEACHV[5] }),
};
// the trail's own curve (base.js), so that in the beach view Kestrel flies at the head of its trail
export function trailPoint(t) { return new THREE.Vector3(PX + Math.pow(t, 2.2) * 460, 6 + t * 230, PZ - Math.pow(t, 1.6) * 60); }
export const CAMFIT = { w: 0, h: 0 };
let shakeT = 0;
function fitCam(camera) {
  const a = camera.aspect;
  if (VIEW.mode !== 'room') { const C = CAMS[VIEW.mode](); camera.position.copy(C.eye); shakeT += 0.016; if (VIEW.shake && !reduced()) { camera.position.x += Math.sin(shakeT * 53) * 0.03 * VIEW.shake; camera.position.y += Math.sin(shakeT * 41) * 0.03 * VIEW.shake; }
    camera.up.set(0, 1, 0); camera.lookAt(C.at); camera.fov = C.fov; if (C.shift) camera.setViewOffset(a, 1, 0, -C.shift, a, 1); else camera.clearViewOffset(); camera.aspect = a; camera.updateProjectionMatrix(); return; }
  shakeT += 0.016; camera.position.copy(EYE); if (VIEW.shake && !reduced()) { camera.position.x += Math.sin(shakeT * 61) * 0.012 * VIEW.shake; camera.position.y += Math.sin(shakeT * 47 + 1) * 0.016 * VIEW.shake; }
  camera.up.set(0, 1, 0); camera.lookAt(LOOK); camera.fov = C0[6]; const lens = C0[7] + (VIEW.lens || 0); if (lens) camera.setViewOffset(a, 1, 0, -lens, a, 1); else camera.clearViewOffset(); camera.aspect = a;
  if (CAMFIT.w !== view.clientWidth || CAMFIT.h !== view.clientHeight || CAMFIT.a !== a) { CAMFIT.w = view.clientWidth; CAMFIT.h = view.clientHeight; CAMFIT.a = a; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); fitFolk(camera); }
}
Object.assign(s, { eye: EYE.toArray(), at: LOOK.toArray(), fov: C0[6], still: true, camera: fitCam, bloom: +(QS.get('bloom') || 0.32) });

// ---- the people ---------------------------------------------------------------------------------------------------------------------------------------
export const gus = R.people.gus, priya = R.people.priya, wen = R.people.wen, imani = R.people.imani, tick = B.tick_;
// the chairs that the base put under Gus and Priya move with them
for (const p of [gus, priya]) { const x0 = p.root.position.x, z0 = p.root.position.z; const take = []; G.traverse((o) => { if (o.isMesh && o.parent === G && Math.abs(o.position.x - x0) < 0.02 && o.position.z > z0 + 0.05 && o.position.z < z0 + 0.7) take.push(o); }); for (const o of take) p.root.attach(o); }
const _v = new THREE.Vector3();
export function scr(p) { if (!p) return null; const v = p.clone().project(cam); if (v.z > 1 || v.z < -1) return null; return [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight]; }
const headTop = (p, k = 0.64) => () => p.head.localToWorld(_v.set(0, k, 0)).clone();
// a person (or Tick) is placed with its feet where the ray through the wanted foot pixel meets the floor, and is then scaled about the feet until the top
// of the head reaches its wanted pixel, so that nobody floats and nobody sinks; a seated person's foot pixel is where the chair stands
const ray = new THREE.Raycaster(), floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
function standAt(camera, root, topPt, headPx, footPx) {
  const W0 = view.clientWidth, H0 = view.clientHeight; floor.constant = -RW(0, 0.01, 0).y; root.scale.setScalar(1);
  ray.setFromCamera(new THREE.Vector2(footPx[0] / W0 * 2 - 1, -(footPx[1] / H0) * 2 + 1), camera); const hit = new THREE.Vector3(); if (!ray.ray.intersectPlane(floor, hit)) return;
  root.position.copy(root.parent.worldToLocal(hit));
  for (let i = 0; i < 8; i++) { root.updateMatrixWorld(true); const a = scr(topPt()); if (!a) return; const want = footPx[1] - headPx[1], have = footPx[1] - a[1]; if (have > 1) root.scale.multiplyScalar(Math.max(0.5, Math.min(2, want / have))); }
}
// which way each person faces: Gus and Priya towards the window (backs to the camera) until asked, Wen half towards the window, Imani half to the child
export const FACE = { gus: 0, priya: 0, wen: 0, imani: 0, tick: 0 };
function faceAngle(p, toward) { const w = new THREE.Vector3(); p.root.getWorldPosition(w); const L = p.root.parent; const a = L.worldToLocal(toward.clone()), b = L.worldToLocal(w.clone()); return Math.atan2(a.x - b.x, a.z - b.z); }
export function turnTo(p, k) { // k 0: back to the camera, facing the window; k 1: turned round to face the camera
  const win = RW(0, 1.5, -20), me = EYE.clone(); const a0 = faceAngle(p, win), a1 = faceAngle(p, me); let d = a1 - a0; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; p.root.rotation.y = a0 + d * k; }
function fitFolk(camera) {
  const A = (q) => DS(...q), F = FRAME;
  for (const [n, p] of [['gus', gus], ['priya', priya], ['wen', wen], ['imani', imani]]) standAt(camera, p.root, headTop(p), A(F[n].head), A(F[n].foot));
  standAt(camera, tick.root, () => tick.root.localToWorld(_v.set(0, 2.0, 0)).clone(), A(F.tick.head), A(F.tick.foot));
  turnTo(gus, TURN.gus); turnTo(priya, TURN.priya); turnTo(wen, 0.35 + 0.65 * TURN.wen); turnTo(imani, 0.6 + 0.4 * TURN.imani); turnTo(tick, 1);
  imani.look(EYE.toArray()); fitCrewBeacon(camera);
}
export const TURN = { gus: 0, priya: 0, wen: 0, imani: 0 };
export function turnTick() { turnTo(gus, TURN.gus); turnTo(priya, TURN.priya); turnTo(wen, 0.35 + 0.65 * TURN.wen); turnTo(imani, 0.6 + 0.4 * TURN.imani); }
// the base's own crew screen, countdown clock and Evidence Wall in the room are replaced by level.js's own, drawn over the picture where the brief puts them
if (R.crewScreen) R.crewScreen.root.visible = false; if (R.countdown) R.countdown.root.visible = false; if (R.timeOfDay) R.timeOfDay.root.visible = false; if (R.evidenceWall) R.evidenceWall.visible = false;
// Wen's console: the red-orange warning beacon, which turns only during a warning
export const beacon = makeBeacon(G, 1.6); beacon.root.position.set(5.2, 0.83, -2.9); if (beacon.on) beacon.on(false);
// (Part 2, stage 3) the Crew console's own beacon, which turns only during the hatch warning; level.js shows it on the runs that have one
export const crewBeacon = makeBeacon(G, 1); crewBeacon.root.position.copy(G.worldToLocal(EYE.clone().lerp(LOOK, 0.3))); crewBeacon.root.visible = false;
function fitCrewBeacon(camera) { const [x, y] = DS(...TUNE('crewbeacon', [604, 280])), H0 = view.clientHeight, W0 = view.clientWidth, h = TUNE('crewbeaconsize', [44])[0] * dsk(), g = crewBeacon.root; g.scale.setScalar(1);
  ray.setFromCamera(new THREE.Vector2(x / W0 * 2 - 1, -(y / H0) * 2 + 1), camera); g.position.copy(G.worldToLocal(ray.ray.at(3.4, new THREE.Vector3())));
  g.updateMatrixWorld(true); const a = scr(g.localToWorld(_v.set(0, 0.37, 0)).clone()), b = scr(g.localToWorld(_v.set(0, 0, 0)).clone()); if (a && b && b[1] - a[1] > 0.5) g.scale.setScalar(h / (b[1] - a[1])); }
// a soft fill so that the faces in the front of the room can be read in the dim light (blue from the window, warm from the consoles)
const faceFill = new THREE.PointLight('#cfe0ff', 5, 14, 1.6); faceFill.position.copy(RW(1.5, 3.2, 3.6)); s.scene.add(faceFill);
const warmFill = new THREE.PointLight('#ffd6a8', 3, 10, 1.6); warmFill.position.copy(RW(-2, 1.6, 1.2)); s.scene.add(warmFill);
// the light of the launch floods the room for a moment
const launchLight = new THREE.PointLight('#fff0dc', 0, 80, 1.2); launchLight.position.copy(RW(0, 2.5, -14)); s.scene.add(launchLight);

// ---- outside: the flags on the lawn in front of the window, the crowd behind its rope, Mars, the high cloud, the vapour from Kestrel -------------------
{ const xs = [-9, -4.5, 0, 4.5, 9]; B.flags.forEach((q, i) => { const p = RW(xs[i] + 2, 0, -24); q.f.position.set(p.x, 0, p.z); }); }
{ const spots = []; for (let i = 0; i < 14; i++) { const p = RW(-11 + i * 1.6, 0, -19.5 - (i % 2) * 0.9); spots.push([p.x, 0, p.z, -2.4 + (i % 3) * 0.3]); } B.addCrowd(spots); }
// Mars: one small steady reddish point of light, low in the east, to the right of the rocket
// (in the room's own frame, so that it stands to the right of the rocket as the camera sees it)
const MARS = TUNE('mars', [20, 16, -80]);
export const mars = new THREE.Mesh(new THREE.SphereGeometry(0.85, 16, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff7a52').multiplyScalar(1.5), fog: false }));
mars.position.copy(RW(...MARS)); s.scene.add(mars);
// a few thin streaks of cloud very high up, which move quickly from left to right across the window
const cloudM = new THREE.MeshBasicMaterial({ color: '#b9c6e8', transparent: true, opacity: 0.3, depthWrite: false, fog: false });
export const clouds = [0, 1, 2, 3, 4].map((i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(60 + i * 14, 2.2 + (i % 2)), cloudM); m.userData.k = i; s.scene.add(m); return m; });
const right = new THREE.Vector3(), up0 = new THREE.Vector3(), fwd0 = new THREE.Vector3();
function placeClouds(t) { const dirR = RW(1, 0, 0).sub(RW(0, 0, 0)).normalize(), dirF = RW(0, 0, -1).sub(RW(0, 0, 0)).normalize();
  for (const m of clouds) { const k = m.userData.k, span = 520, x = ((t * (30 + k * 6) * WINDOW.cloudSpeed + k * 117) % span) - span / 2; const c = EYE.clone().addScaledVector(dirF, 190 + k * 18).addScaledVector(dirR, x); c.y = 120 + k * 16;
    m.position.copy(c); m.lookAt(EYE.x, c.y - 30, EYE.z); } }
export const WINDOW = { cloudSpeed: 1, look: 0 };
// a thin thread of white vapour from Kestrel
let ventT = 0;
function vapour(dt) { ventT += dt; if (VIEW.lift > 0 || !K.root.visible) return; if (ventT > 0.35) { ventT = 0; const k = VIEW.padK; B.steam.puff(PX + 2.2 * k, (3.8 + 40) * k, PZ, 1, 0.6 * k, [0.2, 0.05, 0]); } }

// ---- the balloon that Wen's team sends up: it lifts off by the weather station and rises past the window ---------------------------------------------
export const balloon = new THREE.Group(); s.scene.add(balloon); balloon.visible = false;
{ const b = new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 16), mat('#f6f6f2', { rough: 0.35 })); b.scale.y = 1.15; balloon.add(b); const line = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 2.4, 4), mat('#30343e')); line.position.y = -2.2; balloon.add(line);
  const box0 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.2, 0.25), mat('#e2572c')); box0.position.y = -3.4; balloon.add(box0); }
// q from 0 to 1: from the ground to the right of the window up past its top
export function balloonAt(q) { balloon.visible = q > 0 && q < 1; const a = RW(5.5, 0, -15), b = RW(4.2, 26, -17); balloon.position.copy(a).lerp(b, q); balloon.position.x += Math.sin(q * 9) * 0.4; balloon.rotation.z = Math.sin(q * 7) * 0.12; }

// ---- the lift-off: flame and white steam under Kestrel, the light, and the trail --------------------------------------------------------------------
const flame = new THREE.Group(); K.root.add(flame); flame.visible = false;
{ const core = new THREE.Mesh(new THREE.ConeGeometry(1.3, 9, 18, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(2.4), transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide }));
  core.rotation.x = Math.PI; core.position.y = -4.6; flame.add(core);
  const blue = new THREE.Mesh(new THREE.ConeGeometry(2.2, 14, 18, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color('#9fd4ff').multiplyScalar(1.6), transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }));
  blue.rotation.x = Math.PI; blue.position.y = -7; flame.add(blue);
  // (proud test, round 2, item 1b) a third, outer cone so that the flame reads against the white steam
  const outer = new THREE.Mesh(new THREE.ConeGeometry(3.0, 20, 18, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff9a4a').multiplyScalar(1.4), transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide }));
  outer.rotation.x = Math.PI; outer.position.y = -10; flame.add(outer); flame.userData.parts = [core, blue, outer]; flame.userData.base = [0.95, 0.55, 0.4];
  // (round 3, now the default; ?flame3=0 gives the old flame) a flame that reads without glow: plain strong colours that the tone mapping does not wash out,
  // drawn over the steam. Values: the outer, middle and inner opacity, and how much longer the whole flame is
  if (QS.get('flame3') !== '0') { const F3 = TUNE('flame3', [1]); const cols = ['#fff3c0', '#ffc21f', '#ff5a14'], ops = [F3[1] || 1, F3[2] || 0.95, F3[3] || 0.9];
    [core, blue, outer].forEach((m, i) => { m.material = new THREE.MeshBasicMaterial({ color: cols[i], transparent: true, opacity: ops[i], depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false }); m.renderOrder = 40 - i; });
    flame.userData.base = ops; } }
// (proud test, round 2, item 1e) in the beach view the flame is drawn larger, so that it is seen as a bright point at the head of the trail
export const FLAME = { size: 1 };
export function setFlame(k) { flame.visible = k > 0.01; const z = FLAME.size; flame.scale.set((0.4 + 0.6 * k) * z, (0.2 + 0.8 * k) * z, (0.4 + 0.6 * k) * z); flame.userData.parts.forEach((m, i) => { m.material.opacity = flame.userData.base[i] * Math.min(1, k * 1.4); }); launchLight.intensity = VIEW.mode === 'room' ? k * 260 : 0; }
// steam from the water under the pad: k is how strong; it rolls out sideways
export function padSteam(n, k = 1) { const s0 = VIEW.padK; for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2; B.steam.puff(PX + Math.cos(a) * 4 * s0, 2 * s0, PZ + Math.sin(a) * 4 * s0, 1, 3.2 * s0 * k, [Math.cos(a) * 5 * s0, 1.5 * s0, Math.sin(a) * 5 * s0]); } }
// (round 3) a column of white steam that Kestrel leaves under its flame as it climbs, for the crowd's view: n puffs each frame, of size k
export function column(n, k = 1) { const y0 = K.root.position.y; for (let i = 0; i < n; i++) B.steam.puff(K.root.position.x, y0 - 14 * FLAME.size - Math.random() * 6, K.root.position.z, 1, 2.2 * k, [-1.6, -2.5, -0.8]); }
// (round 3, ?plume=top radius,bottom radius,opacity) the white trail Kestrel leaves in the two views from the grass: one plain white column from the pad
// up to the end of the flame, which grows as Kestrel climbs. It is a shape of its own, not puffs, so it is the same on a fast and on a slow machine
const PLUME = TUNE('plume', [1.4, 3.4, 0.9]); const plumeG = new THREE.Group(); B.g.add(plumeG); plumeG.visible = false;
if (PLUME[0]) { for (const [k, o] of [[1, PLUME[2] || 0.9], [1.5, 0.35]]) { const g0 = new THREE.CylinderGeometry(PLUME[0] * k, (PLUME[1] || 3.4) * k, 1, 20, 1, true); g0.translate(0, 0.5, 0);
  const m = new THREE.Mesh(g0, new THREE.MeshBasicMaterial({ color: '#f6f7fb', transparent: true, opacity: o, depthWrite: false, toneMapped: false, fog: false })); m.renderOrder = 30; plumeG.add(m); } }
export function plume(on) { const y0 = 3, top = K.root.position.y - 15 * FLAME.size, dx = K.root.position.x - PX; if (!on || !PLUME[0] || top < y0 + 1) { plumeG.visible = false; return; }
  plumeG.visible = true; plumeG.position.set(PX, y0, PZ); plumeG.rotation.z = -Math.atan2(dx, top - y0); plumeG.scale.set(1, Math.hypot(dx, top - y0), 1); }
// how high Kestrel has climbed, in units of the full-size rocket (the room's view scales it with the pad)
export function rise(h) { VIEW.lift = h; K.root.position.y = (rocketHome.pos.y + h) * VIEW.padK; }
// the trail grows from the pad as Kestrel climbs (0 to 1)
const trailCount = B.trail.geometry.index ? B.trail.geometry.index.count : 0;
// (round 3, ?trailfix) the trail's tube is laid out by its length and Kestrel flies by t, so the drawn part is found from the length up to t;
// without this the trail's end runs on ahead of Kestrel's nose
const TRAIL_LEN = (() => { const L = [0]; let p0 = trailPoint(0); for (let i = 1; i <= 200; i++) { const p1 = trailPoint(i / 200); L.push(L[i - 1] + p1.distanceTo(p0)); p0 = p1; } return L; })();
const trailLen = (t) => { const x = Math.max(0, Math.min(1, t)) * 200, i = Math.min(199, Math.floor(x)); return (TRAIL_LEN[i] + (TRAIL_LEN[i + 1] - TRAIL_LEN[i]) * (x - i)) / TRAIL_LEN[200]; };
export function trail(q) { if (QS.has('trailfix')) q = trailLen(q); B.setTrail(q > 0); if (trailCount) { const n = Math.floor(trailCount * Math.min(1, q) / 6) * 6; B.trail.geometry.setDrawRange(0, n); } }
export function scorch(on) { if (B.padScorch) B.padScorch.material.opacity = on ? 0.82 : 0; }
// the cut between views: the room's view keeps the small pad; outside, everything is at its full size
// (proud test, round 1, item L1a) the first view of the lift-off: the room's lens is shifted so that the whole window shows below the clock, and the
// small pad is drawn a little smaller still, so that the whole of Kestrel fits in the window as it clears the frame
export const LIFT_ROOM = { lens: TUNE('liftlens', [0.085])[0], padk: TUNE('liftpadk', [0.255])[0] };
export function liftRoom(on) { VIEW.lens = on ? LIFT_ROOM.lens : 0; padScale(on ? LIFT_ROOM.padk : PAD_K); if (VIEW.lift) rise(VIEW.lift); }
// (round 3) the flame's warm light on the crowd's faces: a light a few steps in front of them, towards the pad, lit only in the crowd's view
const LAWN_LIGHT = TUNE('lawnlight', [14, 5, 3]); const lawnLamp = new THREE.PointLight('#ffb878', 0, 22, 1.2); s.scene.add(lawnLamp);
{ const mid = LAWN_SPOTS.reduce((a0, b0) => a0 + b0, 0) / Math.max(1, LAWN_SPOTS.length); const c = lawnEye.clone().addScaledVector(lawnAim, LAWNV[3]).addScaledVector(lawnAimR, mid); lawnLamp.position.copy(c).addScaledVector(new THREE.Vector3(PX - c.x, 0, PZ - c.z).normalize(), LAWN_LIGHT[1] || 5); lawnLamp.position.y += LAWN_LIGHT[2] || 3; }
// engagement review C, Rocket Base, number 1: outside, the glow is turned down, so that Kestrel's red bands, windows and fins are read in the light of its flame; the room has its own glow back
const BLOOM0 = s.bloom; export function glow(k) { s.bloom = Math.min(BLOOM0, k); }
// outside, the pad's four floodlights are turned low as well: at full strength they burn the white paint and the tall building's face to plain white
export function setView(mode) { floodK = mode === 'room' ? 1 : TUNE('outflood', [0.04])[0]; s.bloom = mode === 'room' ? BLOOM0 : Math.min(BLOOM0, TUNE('outbloom', [0.06])[0]); lawnLamp.intensity = (mode === 'lawn' || (mode === 'beach' && QS.get('beachfolk') !== '0')) ? LAWN_LIGHT[0] : 0; VIEW.mode = mode; VIEW.lens = 0; padScale(mode === 'room' ? PAD_K : 1); K.root.rotation.copy(rocketRot0); lawnFolk.g.visible = mode === 'lawn' || (mode === 'beach' && QS.get('beachfolk') !== '0'); /* (round 3) the five stay in the third view; ?beachfolk=0 hides them */ CAMFIT.w = 0; layer.classList.toggle('outside', mode !== 'room'); crewWrap.classList.toggle('outside', mode !== 'room'); }

// ---- the crew screen: Zara and Tomas in their white suits in the capsule, with Compass between them, drawn by a small second picture ---------------------
export const crewWrap = document.createElement('div'); crewWrap.className = 'tm-crew';
const crewCanvas = document.createElement('canvas'); crewCanvas.width = 520; crewCanvas.height = 300; crewWrap.append(crewCanvas);
const crewR = (() => { try { const r = new THREE.WebGLRenderer({ canvas: crewCanvas, antialias: true }); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = renderer.toneMapping; r.toneMappingExposure = renderer.toneMappingExposure; r.setPixelRatio(1); r.setSize(520, 300, false); return r; } catch (e) { return null; } })();
const crewScene = new THREE.Scene(); crewScene.background = new THREE.Color('#1c2433');
const crewCam = new THREE.PerspectiveCamera(30, 520 / 300, 0.1, 40); crewCam.position.set(0, 1.25, 4.4); crewCam.lookAt(0, 1.05, 0);
crewScene.add(new THREE.HemisphereLight('#dfe8ff', '#3a3040', 1.6)); { const l = new THREE.DirectionalLight('#ffffff', 2.2); l.position.set(1, 3, 4); crewScene.add(l); const f = new THREE.PointLight('#9fd8ff', 6, 8, 1.5); f.position.set(0, 1.6, 1.6); crewScene.add(f); }
{ const wall = new THREE.Mesh(new THREE.BoxGeometry(6, 3, 0.2), mat('#c9ced6', { tex: 'panel', rep: [3, 2], rough: 0.6 })); wall.position.set(0, 1.4, -1.1); crewScene.add(wall);
  for (const sx of [-1, 1]) { const seat = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.3, 0.3), mat('#3a404c', { rough: 0.6 })); seat.position.set(sx * 0.82, 0.85, -0.55); seat.rotation.x = -0.15; crewScene.add(seat); }
  const panel = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.35, 0.3), mat('#2a303c', { rough: 0.5 })); panel.position.set(0, 0.2, 0.6); crewScene.add(panel); }
export const zara = person(crewScene, { ...NAMED.zara, ...LAUNCH_SUIT }), tomas = person(crewScene, { ...NAMED.tomas, ...LAUNCH_SUIT });
zara.at(-0.82, 0, -0.35).face(0).pose('sit'); tomas.at(0.82, 0, -0.35).face(0).pose('sit'); zara.look([0, 1.3, 4.4]); tomas.look([0, 1.3, 4.4]);
const compassC = makeCompass(crewScene); compassC.root.position.set(0, 1.25, -0.9); compassC.root.scale.setScalar(0.9);
export const CREW = { lean: 0, grin: 0 };
// (Part 2, stage 3) the hatch as the crew see it from inside, on the wall at Tomas's side, with its handle; it is there on the runs with the hatch warning
const hatchIn = new THREE.Group(); hatchIn.position.set(...TUNE('hatchin', [1.95, 1.3, -0.95])); crewScene.add(hatchIn); hatchIn.visible = false;
{ const f = new THREE.Mesh(new THREE.BoxGeometry(0.98, 1.3, 0.08), mat('#e8a23a', { rough: 0.5 })); hatchIn.add(f); const d = new THREE.Mesh(new THREE.BoxGeometry(0.82, 1.14, 0.12), mat('#f1f2f5', { rough: 0.5 })); hatchIn.add(d); const h = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.1, 0.12), mat('#e2572c', { rough: 0.5 })); h.position.set(-0.12, 0.05, 0.12); hatchIn.add(h); }
export function hatchRun(on) { crewBeacon.root.visible = !!on; hatchIn.visible = !!on; if (!on) crewBeacon.on(false); }
// Tomas reaches over and presses the hatch from inside: q from 0 to 1, out and back
export function pressHatch(q) { const k = Math.min(1, Math.sin(Math.PI * q) * 1.6), L = tomas.root; L.rotation.y = 0.9 * k; L.position.x = 0.82 + 0.16 * k; if (tomas.L && tomas.R) { const w = q > 0 && q < 1; for (const [s0, r] of [['L', -1.5], ['R', 0]]) if (w && r) tomas[s0].rotation.x = -0.6 + (r + 0.6) * k + (k > 0.98 ? Math.sin(q * 40) * 0.08 : 0); } if (q <= 0 || q >= 1) { L.rotation.y = 0; L.position.x = 0.82; tomas.pose('sit'); } }
// the pad camera: one picture of the capsule's closed hatch with the crew arm beside it, taken with the main picture's own renderer and copied out
const PADCAM = TUNE('padcam', [-0.2, 0.9, 4.8, 36, -0.4, 0.5]);   // (small faults, item 1: the plan's fallback distance) place, lens and the point looked at, all from the hatch
// an ink frame round the hatch, for this one picture only: the hatch is a pale plate on a pale hull
let hatchFrame = null;
export function padPicture(cv) { try { const at = K.parts.hatch.at(), k = VIEW.padK, c = new THREE.PerspectiveCamera(PADCAM[3], canvasEl().width / canvasEl().height, 0.02, 900); c.position.set(at.x + PADCAM[0] * k, at.y + PADCAM[1] * k, at.z + PADCAM[2] * k); c.lookAt(at.x + PADCAM[4] * k, at.y + PADCAM[5] * k, at.z);
    const lamp = new THREE.PointLight('#fff4e0', 14 * k * k, 30 * k, 1.4); lamp.position.set(at.x + 3 * k, at.y + 3 * k, at.z + 6 * k); s.scene.add(lamp); const hid = clouds.filter((m) => m.visible); for (const m of hid) m.visible = false;
    if (!hatchFrame) { hatchFrame = new THREE.Mesh(new THREE.BoxGeometry(1.62, 1.82, 0.1), mat('#1f2a44', { rough: 0.5 })); hatchFrame.position.set(0, 0, 0.1); } K.parts.hatch.inner.add(hatchFrame);
    renderer.render(s.scene, c); K.parts.hatch.inner.remove(hatchFrame); const src = canvasEl(), h = src.height, w = h * cv.width / cv.height; cv.getContext('2d').drawImage(src, (src.width - w) / 2, 0, w, h, 0, 0, cv.width, cv.height); s.scene.remove(lamp); lamp.dispose(); for (const m of hid) m.visible = true; return true; } catch (e) { return false; } }
const canvasEl = () => renderer.domElement;
let crewT = 0;
function crewTick(t, dt) { zara.tick(t, dt); tomas.tick(t, dt); if (compassC.tick) compassC.tick(t, dt);
  // pressed back in their seats after lift-off
  for (const p of [zara, tomas]) { p.root.position.z = -0.35 - CREW.lean * 0.12; p.lean(-CREW.lean * 0.4); }
  crewT += dt; if (crewR && crewT > 1 / 20) { crewT = 0; try { crewR.render(crewScene, crewCam); } catch (e) { /* the small picture is not drawn */ } } }

// ---- sound: the hum of the room ----------------------------------------------------------------------------------------------------------------------
const loops = {}; export function amb(name, v, sec = 1) { let L = loops[name]; if (!L || L.pending) { L = loops[name] = loop(name); } L.level(v, sec); }

// ---- the tick -------------------------------------------------------------------------------------------------------------------------------------------
export const tickers = [];
let TT = 0, frames = 0;
export const A = alive(B, { camera: cam, canvas: document.getElementById('c'), busy: () => !!document.querySelector('[data-tm-busy]') || VIEW.mode !== 'room' });
for (const p of [zara, tomas]) { /* the crew are in their own small picture; they answer through the screen's own toy in level.js */ }
export const PAUSE = { on: false };
s.tick = (t, dt) => {
  if (!PAUSE.on) { TT += dt; B.tick(TT, dt); A.tick(dt); placeClouds(TT); vapour(dt); if (beacon.tick) beacon.tick(TT, dt); if (crewBeacon.tick) crewBeacon.tick(TT, dt); crewTick(TT, dt); if (R.tick) R.tick(TT, dt); lawnTick(TT, dt); }
  for (const f of tickers.slice()) f(t, PAUSE.on ? 0 : dt);
  if (++frames === 30) window.ready = true;
};
export function go() { setScene(s); start(); }

// ---- the layer over the picture --------------------------------------------------------------------------------------------------------------------------
export const layer = document.createElement('div'); layer.className = 'tm-layer'; view.append(layer); layer.append(crewWrap);
export const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
// for checking the framing while building: where the people, the rocket, the window and Mars stand in the picture
export function probe() { const p = (v) => (v && scr(v) ? scr(v).map(Math.round) : null);
  const box = (o) => { const b = new THREE.Box3().setFromObject(o); const cs = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = scr(new THREE.Vector3(x, y, z)); if (q) cs.push(q); }
    if (!cs.length) return null; return [Math.round(Math.min(...cs.map((c) => c[0]))), Math.round(Math.min(...cs.map((c) => c[1]))), Math.round(Math.max(...cs.map((c) => c[0]))), Math.round(Math.max(...cs.map((c) => c[1])))]; };
  return { view: [view.clientWidth, view.clientHeight], k: dsk(), rocket: box(K.root), gusHead: p(headTop(gus)()), priyaHead: p(headTop(priya)()), wenHead: p(headTop(wen)()), wenFeet: p(wen.root.getWorldPosition(new THREE.Vector3())),
    imaniHead: p(headTop(imani)()), imaniFeet: p(imani.root.getWorldPosition(new THREE.Vector3())), tick: p(tick.root.localToWorld(new THREE.Vector3(0, 2, 0))), mars: p(mars.position.clone()),
    winTop: p(RW(0, 6.2, -5.8)), winLow: p(RW(0, 1.1, -5.5)), flag: p(B.flags[2].f.position.clone().setY(8)), beacon: p(beacon.root.getWorldPosition(new THREE.Vector3())), cork: p(RW(-8.0, 2.6, -0.4)) }; }
