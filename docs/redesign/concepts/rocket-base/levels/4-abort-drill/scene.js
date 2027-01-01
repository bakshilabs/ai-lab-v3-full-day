// Abort Drill's picture: the top platform of the launch tower of the shared base (base/rooms.js, 'tower') at 17:00 on day two. The capsule of
// Kestrel fills the left half, with its hatch open towards the camera, Flump strapped in the hatch and Flop's painted face at a window; the escape
// tower stands above it. Captain Imani stands in the middle at the rail, Tomas kneels by the hatch, Zara stands at the right edge by the practice
// stick, and Tick is at the far right. level.js draws the fail-safe board in the right half and runs the steps. This file also holds the escape:
// the capsule's leap, the wide view from the beach with three parachutes and the splash, and the crane that sets a second practice capsule.
// Nothing here writes a sentence: every word comes from level.js (BRIEF.md and ../../WORDS-WRITTEN.md).
import '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, SPEED, cam, view, THREE, tw, ease } from '../../../level-kit/stage.js';
import { buildBase } from '../../base/base.js';
import { mat } from '../../base/mats.js';
import { beacon as makeBeacon } from '../../base/machines.js';
import { alive } from '../../base/alive.js';
import { sfx, loop } from '../../base/base-sound.js';
import { ROCKET_AT, SEA_Y, eastCoast } from '../../base/layout.js';
import * as REC from '../../base/record.js';
import { reduced } from '../../../engage/base.js';
import { music } from '../../../engage/breath.js';

export { THREE, view, cam, QS, SPEED, tw, ease, sfx };
export const AT = QS.get('at') || '';
const TUNE = (n, d) => (QS.has(n) ? QS.get(n).split(',').map(Number) : d);

// ---- the scene and the base -----------------------------------------------------------------------------------------------------------------
const look0 = (() => { try { return REC.ready('patch') || {}; } catch (e) { return {}; } })();
export const COLOUR = look0.colour || 'teal', PATCH = look0.patch || 'kestrel';
const [PX, PZ] = ROCKET_AT.pad;
export const s = newScene(40);
export const B = buildBase(s, { room: 'tower', hour: 17, people: [], colour: COLOUR, patch: PATCH, tower: true, centre: [PX - 4, PZ + 6], shadowHalf: 46 });
export const R = B.room, G = R.group, K = B.rocket;
B.setTime(17); B.setFlags(4, COLOUR); K.setTower(true); K.setBadges(3);
export const TX = B.tower.position.x, TY = B.towerTop;

// ---- the design frame: everything over the picture is laid out in a frame of 1280 by 530 (the picture at 1280 by 720), scaled to the picture and
// set on its foot, so that the board and the people keep their places at 1280 by 720 and at 1366 by 768 ------------------------------------------
export const DESIGN = { w: 1280, h: 530 };
export function dsk() { const W0 = view.clientWidth || 1280, H0 = view.clientHeight || 530; return Math.min(W0 / DESIGN.w, H0 / DESIGN.h); }
export function DS(x, y) { const W0 = view.clientWidth || 1280, H0 = view.clientHeight || 530, k = dsk(); return [x * k + (W0 - DESIGN.w * k) / 2, y * k + (H0 - DESIGN.h * k)]; }
// where the brief's people stand in the design frame: the top of the head and the size (head to feet) in design pixels
export const FRAME = {
  imani: { head: [606, 112], size: 338 }, zara: { head: [1228, 150], size: 306 }, tomas: { head: [TUNE('tomasX', [448])[0], 250], foot: [TUNE('tomasX', [448])[0], 520], size: 270 }, tick: { head: [1228, 368], size: 164 },
  board: { x: 652, y: 96, w: 530, h: 368 },   // the fail-safe board (drawn by level.js), with its drill clock above it
};

// ---- the camera: on the platform at a child's eye height, looking east along the crew arm; it does not move except for the cut to the beach ------
// The base's camera stood behind a column of the tower, which hid the capsule; this one stands further along the deck, between the tower and the
// capsule, still looking east along the crew arm (QUESTIONS.md). Kestrel is turned again so that its open hatch faces this camera.
const T0 = TUNE('cam', [PX - 4.2, TY + 1.3, PZ + 4.9, PX + 6, TY + 1.2, PZ + 7.5, 84, 0.12]);
export const EYE = new THREE.Vector3(T0[0], T0[1], T0[2]), LOOK = new THREE.Vector3(T0[3], T0[4], T0[5]);
{ const turn = TUNE('turn', [0.25])[0]; K.root.rotation.y = Math.atan2(EYE.x - PX, EYE.z - PZ) + turn; K.root.updateMatrixWorld(true); }
export const VIEW = { mode: 'platform', shake: 0, fov: T0[6], shift: T0[7] };
// the beach: low on the sand of the south-east, oystercatchers in front, looking north over the calm sea to the tower and the splash
const SPLASH = new THREE.Vector3(eastCoast(14) + 14, SEA_Y + 0.2, 12);
// the eye stands low on the sand just behind the running oystercatchers; it looks out over the sea to where the capsule comes down
const OY = B.oyster && B.oyster.list.length ? B.oyster.list[0].g.position.clone() : new THREE.Vector3(25, -3.4, 33);
const TB = TUNE('beach', [-1.2, 1.9, 2.6, -3, 11, 1, 58]);
export const BEACH = { eye: new THREE.Vector3(OY.x + TB[0], OY.y + TB[1], OY.z + TB[2]), at: new THREE.Vector3(SPLASH.x + TB[3], TB[4], SPLASH.z + TB[5]), fov: TB[6] };
// where the capsule is when the picture cuts to the beach: already over the sea, lower, with its parachutes about to open
const DROP = SPLASH.clone().add(new THREE.Vector3(...TUNE('drop', [-6, 18, 3])));
export const CAMFIT = { w: 0, h: 0 };
let shakeT = 0;
function fitCam(camera) {
  const a = camera.aspect;
  if (VIEW.mode === 'beach') { camera.position.copy(BEACH.eye); camera.up.set(0, 1, 0); camera.lookAt(BEACH.at); camera.fov = BEACH.fov; camera.clearViewOffset(); camera.aspect = a; return; }
  shakeT += 0.016; const sh = reduced() ? 0 : VIEW.shake;   // (engagement round, item RB-7)
  camera.position.copy(EYE); if (sh) { camera.position.x += Math.sin(shakeT * 61) * 0.02 * sh; camera.position.y += Math.sin(shakeT * 47 + 1) * 0.03 * sh; }
  camera.up.set(0, 1, 0); camera.lookAt(LOOK); camera.fov = VIEW.fov; if (VIEW.shift) camera.setViewOffset(a, 1, 0, -VIEW.shift, a, 1); else camera.clearViewOffset(); camera.aspect = a;
  if (CAMFIT.w !== view.clientWidth || CAMFIT.h !== view.clientHeight || CAMFIT.a !== a) { CAMFIT.w = view.clientWidth; CAMFIT.h = view.clientHeight; CAMFIT.a = a; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); fitFolk(camera); }
}
Object.assign(s, { eye: EYE.toArray(), at: LOOK.toArray(), fov: VIEW.fov, still: true, camera: fitCam, bloom: +(QS.get('bloom') || 0.3) });

// ---- the people -------------------------------------------------------------------------------------------------------------------------------
export const imani = R.people.imani, zara = R.people.zara, tomas = R.people.tomas, flop = R.people.flop, flump = R.people.flump, tick = B.tick_;
// Tomas kneels just outside the open hatch, between it and the camera, facing it; Flump fills the hatch's opening so that his face can be read
{ const hw = new THREE.Vector3(); K.hatch.getWorldPosition(hw); const d = new THREE.Vector3(EYE.x - hw.x, 0, EYE.z - hw.z).normalize(); const [tk, ts] = TUNE('tomasAt', [1.1, -0.7]);
  const side = new THREE.Vector3(-d.z, 0, d.x); const q = hw.clone().addScaledVector(d, tk).addScaledVector(side, ts); tomas.at(q.x, TY, q.z).face(Math.atan2(hw.x - q.x, hw.z - q.z)); tomas.look(hw.toArray()); }
{ const [fs, fy] = TUNE('flump', [0.8, -0.6]); flump.root.scale.setScalar(fs); flump.root.position.y = fy; }
// Each person is fitted by calculation to their place in the design frame: their size from the top of the head to the feet, then their place
// from the top of the head, a few times over, moving across the picture (along the camera's right and up), so that the brief's sizes come out.
const _v = new THREE.Vector3();
export function scr(p) { if (!p) return null; const v = p.clone().project(cam); if (v.z > 1 || v.z < -1) return null; return [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight]; }
function fitThing(camera, grp, topPt, lowPt, want) {
  const right = new THREE.Vector3(), up = new THREE.Vector3(), fwd = new THREE.Vector3(); camera.matrixWorld.extractBasis(right, up, fwd); fwd.negate();
  const H0 = view.clientHeight || 530, t = Math.tan(camera.fov * Math.PI / 360);
  for (let i = 0; i < 12; i++) {
    grp.updateMatrixWorld(true); let a = scr(topPt()), b = scr(lowPt()); if (!a || !b) return;
    if (want.size) { const h = Math.hypot(b[0] - a[0], b[1] - a[1]); if (h > 1) grp.scale.multiplyScalar(Math.max(0.6, Math.min(1.6, want.size / h))); grp.updateMatrixWorld(true); a = scr(topPt()); }
    const depth = topPt().sub(camera.position).dot(fwd), wpp = 2 * t * depth / H0;
    const wp = new THREE.Vector3(); grp.getWorldPosition(wp); wp.addScaledVector(right, (want.at[0] - a[0]) * wpp).addScaledVector(up, -(want.at[1] - a[1]) * wpp);
    grp.position.copy(grp.parent.worldToLocal(wp)); }
}
const headTop = (p, k = 0.64) => () => p.head.localToWorld(_v.set(0, k, 0)).clone();
const feet = (p) => () => p.root.localToWorld(_v.set(0, 0, 0)).clone();
// a person stands on the platform's floor: the feet go where the ray through the wanted foot pixel meets the floor, and the person is then scaled
// about the feet until the top of the head reaches its wanted pixel, so nobody floats and nobody sinks
const ray = new THREE.Raycaster(), floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
function standAt(camera, root, topPt, headPx, footPx, faceTo = null) {
  const W0 = view.clientWidth, H0 = view.clientHeight; floor.constant = -TY; root.scale.setScalar(1);
  ray.setFromCamera(new THREE.Vector2(footPx[0] / W0 * 2 - 1, -(footPx[1] / H0) * 2 + 1), camera); const hit = new THREE.Vector3(); if (!ray.ray.intersectPlane(floor, hit)) return;
  root.position.copy(root.parent.worldToLocal(hit)); if (faceTo) root.rotation.y = Math.atan2(faceTo.x - hit.x, faceTo.z - hit.z);
  for (let i = 0; i < 8; i++) { root.updateMatrixWorld(true); const a = scr(topPt()); if (!a) return; const want = footPx[1] - headPx[1], have = footPx[1] - a[1]; if (have > 1) root.scale.multiplyScalar(Math.max(0.5, Math.min(2, want / have))); }
}
function fitFolk(camera) {
  const k = dsk(), A = (q) => DS(...q), F = FRAME, eye = camera.position;
  standAt(camera, imani.root, headTop(imani), A(F.imani.head), A([F.imani.head[0], F.imani.head[1] + F.imani.size]), eye);
  standAt(camera, zara.root, headTop(zara), A(F.zara.head), A([F.zara.head[0], F.zara.head[1] + F.zara.size]), eye);
  standAt(camera, tick.root, () => tick.root.localToWorld(_v.set(0, 2.0, 0)).clone(), A(F.tick.head), A([F.tick.head[0], F.tick.head[1] + F.tick.size]), eye);
  { const hw = new THREE.Vector3(); K.hatch.getWorldPosition(hw); standAt(camera, tomas.root, headTop(tomas), A(F.tomas.head), A(F.tomas.foot), eye);
    // (proud test, round 2, item 3) Tomas faces the child, turned 0.5 of a radian towards the hatch, and looks at the hatch
    { const tp = new THREE.Vector3(); tomas.root.getWorldPosition(tp); const ac = tomas.root.rotation.y, ah = Math.atan2(hw.x - tp.x, hw.z - tp.z); let d = ah - ac; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      tomas.root.rotation.y = ac + Math.sign(d) * Math.min(Math.abs(d), TUNE('tomasTurn', [0.5])[0]); }
    // (round 4: small faults) he still stands turned towards the hatch, but looks at the child, so that his eyes are seen (?tomasLook=hatch for the old look)
    tomas.pose('stick'); tomas.look(QS.get('tomasLook') === 'hatch' ? hw.toArray() : eye.toArray()); }
  imani.look(eye.toArray()); zara.look(eye.toArray());
  // the practice stick's stand stays at Zara's side: it is moved with her, in front of her right hand
  if (stand) { const z = new THREE.Vector3(); zara.root.getWorldPosition(z); const right = new THREE.Vector3(), up = new THREE.Vector3(), f = new THREE.Vector3(); camera.matrixWorld.extractBasis(right, up, f);
    stand.position.copy(stand.parent.worldToLocal(z.clone().addScaledVector(right, -0.55 * zara.root.scale.x).addScaledVector(f, 0.35 * zara.root.scale.x))); stand.scale.setScalar(zara.root.scale.x); }
  if (beacon) fitThing(camera, beacon.root, () => beacon.root.localToWorld(_v.set(0, 0.37, 0)).clone(), () => beacon.root.localToWorld(_v.set(0, 0, 0)).clone(), { at: A(TUNE('beaconAt', [788, 476])), size: TUNE('beaconSize', [44])[0] * k });
  // the floodlight with Booster on it, at the foot of the picture on the left; the two gulls on the rail between Imani and the board
  if (flood) fitThing(camera, flood, () => flood.localToWorld(_v.set(0, 0.55, 0)).clone(), () => flood.localToWorld(_v.set(0, 0, 0)).clone(), { at: A([96, 470]), size: 46 * k });
  if (B.gulls) { const [g1, g2] = B.gulls.list; for (const [q, at, sz] of [[g1, [478, 470], 34], [g2, [520, 482], 36]]) { const top = () => q.g.localToWorld(_v.set(0, 0.36, 0)).clone(), low = () => q.g.localToWorld(_v.set(0, 0, 0)).clone();
    q.g.scale.setScalar(1); fitThing(camera, q.g, top, low, { at: A(at), size: sz * k }); q.home = q.g.position.toArray(); } }
}
// the stand with the practice stick (the base's own stand, found by its place beside Zara), the floodlight and Booster
let stand = null, flood = null;
G.traverse((o) => { if (o.isGroup && o !== G && o.parent === G && !stand && o.children.length >= 5 && Math.abs(o.position.y - TY) < 0.01 && o.position.x > TX + 1.5 && o.position.x < TX + 3) stand = o; });
G.traverse((o) => { if (o.isGroup && o !== G && o.parent === G && !flood && o.position.x < TX - 1) flood = o; });
if (flood && B.cat) { flood.add(B.cat.root); B.cat.root.position.set(0, 0.55, 0); B.cat.root.rotation.y = 0.8; }

// the warning beacon on the rail: it turns only during an alarm of the live drill (Part 2, stage 3)
export const beacon = makeBeacon(G, 1); beacon.root.position.copy(G.worldToLocal(EYE.clone().lerp(LOOK, TUNE('beaconDepth', [0.2])[0])));

// the light of 17:00: low gold-pink from the left, with a soft fill on the faces so that they read
const faceFill = new THREE.PointLight('#ffd9c0', 6, 14, 1.6); faceFill.position.set(TX + 0.5, TY + 2.4, PZ + 6.4); G.add(faceFill);
const boardFill = new THREE.PointLight('#ffe6cc', 3, 12, 1.6); boardFill.position.set(TX + 4.5, TY + 2.6, PZ + 5.6); G.add(boardFill);
export const at4 = {
  imaniHead: () => { const v = new THREE.Vector3(); imani.head.getWorldPosition(v); v.y += 0.4 * imani.root.scale.y; return v; },
  zaraHead: () => { const v = new THREE.Vector3(); zara.head.getWorldPosition(v); v.y += 0.4 * zara.root.scale.y; return v; },
  tomasHead: () => { const v = new THREE.Vector3(); tomas.head.getWorldPosition(v); return v; },
  tickTop: () => tick.root.localToWorld(new THREE.Vector3(0, 2.0, 0)),
  flop: () => { const v = new THREE.Vector3(); flop.head.getWorldPosition(v); return v; },
  flump: () => { const v = new THREE.Vector3(); flump.head.getWorldPosition(v); return v; },
  capsule: () => K.capsule.localToWorld(new THREE.Vector3(0, 4, 0)),
};

// ---- the escape: the tower's four nozzles fire, the capsule leaps up and away over the sea, three parachutes open, it comes down on the sea ----
const cap = K.capsule, capHome = { parent: cap.parent, pos: cap.position.clone(), quat: cap.quaternion.clone(), scale: cap.scale.clone() };
const flames = []; { const fm = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(2.2), transparent: true, opacity: 0.95, depthWrite: false });
  const fm2 = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffe0b0').multiplyScalar(1.6), transparent: true, opacity: 0.55, depthWrite: false });
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; const g = new THREE.Group(); g.position.set(Math.sin(a) * 0.55, 0.05, Math.cos(a) * 0.55); g.rotation.set(Math.cos(a) * 0.6 + Math.PI, 0, -Math.sin(a) * 0.6); K.tower.add(g);
    const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.6, 10), fm); c1.position.y = 0.8; g.add(c1); const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.3, 2.6, 10), fm2); c2.position.y = 1.3; g.add(c2); g.visible = false; flames.push(g); } }
// three orange and white parachutes, made of gores, with their lines to the top of the capsule
function chute(r = 3.2) { const g = new THREE.Group(); const n = 12; for (let i = 0; i < n; i++) { const m = mat(i % 2 ? '#f6f4ee' : '#e8602a', { rough: 0.8, side: 'double' });
    const gore = new THREE.Mesh(new THREE.SphereGeometry(r, 3, 8, i * Math.PI * 2 / n, Math.PI * 2 / n, 0, Math.PI * 0.42), m); gore.castShadow = true; g.add(gore); }
  const lm = new THREE.LineBasicMaterial({ color: '#3a3f4a' }); const pts = []; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; pts.push(new THREE.Vector3(Math.cos(a) * r * 0.97, r * Math.cos(Math.PI * 0.42), Math.sin(a) * r * 0.97), new THREE.Vector3(0, -r * 2.2, 0)); }
  g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), lm)); return g; }
const chutes = new THREE.Group(); B.g.add(chutes); chutes.visible = false; const CH = [[-2.8, 0, 0.4], [2.8, 0.3, -0.2], [0, 0.8, -2.6]].map(([x, y, z]) => { const c = chute(); c.position.set(x, y, z); chutes.add(c); return c; });
// the splash: a ring of white water that spreads, and spray that rises and falls
const splash = new THREE.Group(); splash.position.copy(SPLASH); B.g.add(splash); splash.visible = false;
const ringM = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.8, depthWrite: false }); const sRing = new THREE.Mesh(new THREE.RingGeometry(1, 1.6, 40), ringM); sRing.rotation.x = -Math.PI / 2; splash.add(sRing);
const spray = []; for (let i = 0; i < 26; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.35 + Math.random() * 0.3, 8, 6), new THREE.MeshLambertMaterial({ color: '#f4f8fb', transparent: true, opacity: 0.85 })); splash.add(d); spray.push({ d, a: Math.random() * Math.PI * 2, v: 3 + Math.random() * 4, u: 4 + Math.random() * 5 }); }
// a small far parachute for the short form, and the crane's hook and cable that set a second practice capsule on Kestrel
const farChute = chute(2.4); B.g.add(farChute); farChute.visible = false;
const crane = new THREE.Group(); B.g.add(crane); crane.visible = false;
const cableM = mat('#2a2e36', { rough: 0.6 }); const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 6), cableM); crane.add(cable);
const hook = new THREE.Group(); crane.add(hook); { const bar = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.3, 0.3), mat('#e8602a')); hook.add(bar); for (const sx of [-1, 1]) { const st = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.4, 6), cableM); st.position.set(sx * 2.1, -1.2, 0); st.rotation.z = sx * 0.5; hook.add(st); } const h = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.08, 8, 16, Math.PI * 1.4), mat('#5a606c', { metal: 0.6 })); h.position.y = 0.4; hook.add(h); }

export const ESC = { on: false, t: 0, short: false };
let capWorld0 = null, path = null;
function resetCapsule() { capHome.parent.attach(cap); cap.position.copy(capHome.pos); cap.quaternion.copy(capHome.quat); cap.scale.copy(capHome.scale); for (const f of flames) f.visible = false; chutes.visible = false; splash.visible = false; crane.visible = false; farChute.visible = false; }
// the capsule's way: up from the top of Kestrel, then away to the right (south-east) and down to the sea; a smooth curve that never passes through the tower
function makePath() { cap.updateMatrixWorld(true); const p0 = new THREE.Vector3(); cap.getWorldPosition(p0); capWorld0 = p0.clone();
  return new THREE.CatmullRomCurve3([p0, p0.clone().add(new THREE.Vector3(1, 14, 3)), p0.clone().add(new THREE.Vector3(10, 34, 16)), new THREE.Vector3(SPLASH.x - 6, 48, SPLASH.z + 4), new THREE.Vector3(SPLASH.x - 1, 30, SPLASH.z + 1), new THREE.Vector3(SPLASH.x, 12, SPLASH.z), SPLASH.clone()]); }
// where the escape stands at time t (seconds), in the full form of 9 seconds or the short form of 3; it is played from the level's own ticker so that
// "Pause" stops it where it is
export function escapeAt(t, short = false) {
  if (!path) path = makePath();
  if (short) { // the whoosh, the capsule gone, a parachute in the far sky, and the crane
    const fly = Math.min(1, t / 0.9); if (t < 1.0) { if (cap.parent !== B.g) B.g.attach(cap); cap.position.copy(capWorld0).add(new THREE.Vector3(fly * 4, fly * fly * 40, fly * 9)); for (const f of flames) { f.visible = true; f.scale.setScalar(0.8 + Math.sin(t * 40) * 0.15); } }
    else { for (const f of flames) f.visible = false; if (cap.parent === B.g) { resetCapsule(); } }
    farChute.visible = t > 0.6; farChute.position.set(capWorld0.x + 42, capWorld0.y + 10 - t * 3, capWorld0.z + 22); farChute.scale.setScalar(1.2);
    craneAt(t < 1.0 ? -1 : Math.min(1, (t - 1.0) / 1.8)); return; }
  // 0 to 2.6 s: on the platform, the tower fires and the capsule leaps up and away to the right over the sea
  if (t < 2.6) { VIEW.mode = 'platform'; if (cap.parent !== B.g) B.g.attach(cap); const q = Math.min(1, t / 2.6), e = Math.pow(q, 1.6) * 0.42; cap.position.copy(path.getPointAt(e)); cap.rotation.z = -q * 0.5; cap.rotation.x = q * 0.25;
    for (const f of flames) { f.visible = t < 1.8; f.scale.setScalar(0.7 + Math.min(1, t * 3) * 0.6 + Math.sin(t * 40) * 0.12); } chutes.visible = false; splash.visible = false; crane.visible = false; return; }
  // 2.6 to 7.4 s: the wide view from the beach; three parachutes open with a flap, the capsule swings and comes down on the calm sea; the boat comes
  if (t < 7.4) { VIEW.mode = 'beach'; if (cap.parent !== B.g) B.g.attach(cap); for (const f of flames) f.visible = false; const q = (t - 2.6) / 4.8; const d = Math.min(1, Math.max(0, (t - 2.6) / 3.65));
    const p = DROP.clone().lerp(SPLASH, d * (0.55 + 0.45 * d)); cap.position.copy(p); cap.position.y = Math.max(SPLASH.y - 1.6, p.y - (t > 6.25 ? (t - 6.25) * 0.6 : 0));
    const open = Math.max(0, Math.min(1, (t - 3.3) / 0.5)); chutes.visible = t > 3.3 && t < 7.0; chutes.position.copy(cap.position).add(new THREE.Vector3(0, 11 + 2 * open, 0)); chutes.scale.set(0.3 + 0.7 * open, 0.3 + 0.7 * open, 0.3 + 0.7 * open);
    const swing = Math.sin((t - 3.3) * 2.2) * 0.22 * (1 - q); cap.rotation.set(swing * 0.5, 0, swing - 0.1); for (const [i, c] of CH.entries()) c.rotation.z = Math.sin(t * 1.3 + i) * 0.06;
    if (t > 6.6) { chutes.position.y -= (t - 6.6) * 6; chutes.rotation.z = (t - 6.6) * 0.8; }
    const sp = t - 6.25; splash.visible = sp > 0; if (sp > 0) { sRing.scale.setScalar(1 + sp * 5); ringM.opacity = Math.max(0, 0.85 - sp * 0.6); for (const d of spray) { const tt = Math.min(sp, 1.4); d.d.position.set(Math.cos(d.a) * d.v * tt, Math.max(0, d.u * tt - 6 * tt * tt), Math.sin(d.a) * d.v * tt); d.d.material.opacity = Math.max(0, 0.9 - sp * 0.7); } }
    if (B.boat) { const b0 = BOAT0; B.boat.position.set(b0.x + (SPLASH.x - 7 - b0.x) * Math.min(1, q * 1.1), b0.y + Math.sin(t * 2) * 0.08, b0.z + (SPLASH.z + 5 - b0.z) * Math.min(1, q * 1.1)); B.boat.rotation.y = Math.atan2(SPLASH.x - b0.x, SPLASH.z - b0.z) - Math.PI / 2; }
    return; }
  // 7.4 to 9 s: back on the platform, a crane sets a second practice capsule on top of Kestrel
  VIEW.mode = 'platform'; splash.visible = false; chutes.visible = false; if (cap.parent === B.g) resetCapsule(); craneAt(Math.min(1, (t - 7.4) / 1.5)); }
const BOAT0 = B.boat ? B.boat.position.clone() : null;
// the crane: k 0 has the capsule high above Kestrel on its cable, k 1 has it set down and the hook lifted away; k -1 hides it
function craneAt(k) { if (k < 0) { crane.visible = false; return; } cap.updateMatrixWorld(true); crane.visible = k < 1;
  const top = new THREE.Vector3(); K.tower.localToWorld(top.set(0, 8.4, 0)); const drop = (1 - ease(Math.min(1, k))) * 9;
  cap.position.copy(capHome.pos); cap.position.y += drop; cap.updateMatrixWorld(true); K.tower.localToWorld(top.set(0, 8.6, 0));
  hook.position.copy(top).add(new THREE.Vector3(0, 0.4, 0)); const topY = top.y + 30; cable.position.set(top.x, (top.y + topY) / 2 + 0.6, top.z); cable.scale.y = topY - top.y; }
export function escapeEnd() { resetCapsule(); VIEW.mode = 'platform'; ESC.on = false; if (B.boat && BOAT0) { B.boat.position.copy(BOAT0); B.boat.rotation.y = 0; } path = null; }
// a pretend lift-off: a soft rumble and a shake of the picture (never sudden)
// (engagement round) while the pretend lift-off shakes the tower, the music falls to 20 per cent
export function liftShake(k) { if (!!k !== !!VIEW.shake) music(k ? { mood: 'alone', much: 0.8, sec: 0.4 } : { mood: null, sec: 0.8 }); VIEW.shake = k; }

// ---- sound: wind in the steelwork and the sea far below --------------------------------------------------------------------------------------
const loops = {}; export function amb(name, v, sec = 1) { let L = loops[name]; if (!L || L.pending) { L = loops[name] = loop(name); } L.level(v, sec); }

// ---- the tick -----------------------------------------------------------------------------------------------------------------------------------
export const tickers = [];
let TT = 0, frames = 0;
export const A = alive(B, { camera: cam, canvas: document.getElementById('c'), busy: () => !!document.querySelector('[data-ad-busy]') || VIEW.mode !== 'platform' });
export const PAUSE = { on: false };
s.tick = (t, dt) => {
  if (!PAUSE.on) { if (beacon.tick) beacon.tick(TT, dt); TT += dt; B.tick(TT, dt); A.tick(dt); if (B.oyster && VIEW.mode === 'beach') B.oyster.tick(TT * 2.5); }
  for (const f of tickers.slice()) f(t, PAUSE.on ? 0 : dt);
  for (const tr of tracked) place(tr);
  if (++frames === 30) window.ready = true;
};
export function go() { setScene(s); start(); }

// ---- the layer over the picture ------------------------------------------------------------------------------------------------------------------
export const layer = document.createElement('div'); layer.className = 'ad-layer'; view.append(layer);
let tracked = [];
export function track(el, where, dx = 0, dy = 0, into = layer) { const t = { el, where, dx, dy }; tracked.push(t); if (!el.parentNode) into.append(el); place(t); return el; }
function place(t) { const w0 = typeof t.where === 'function' ? t.where() : t.where; const q = Array.isArray(w0) ? w0 : scr(w0); if (!q) { t.el.style.display = 'none'; return; } t.el.style.display = ''; t.el.style.left = `${q[0] + t.dx}px`; t.el.style.top = `${q[1] + t.dy}px`; }
export const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
// for checking while building: what the picture shows at a pixel (the chain of parents of the first thing hit)
export function what(x, y) { const rc = new THREE.Raycaster(); rc.setFromCamera(new THREE.Vector2(x / view.clientWidth * 2 - 1, -(y / view.clientHeight) * 2 + 1), cam); const h = rc.intersectObjects(s.scene.children, true).filter((q) => q.object.visible && q.object.material && q.object.material.visible !== false)[0]; if (!h) return null;
  const chain = []; for (let o = h.object; o && chain.length < 8; o = o.parent) chain.push(`${o.type}${o.name ? ':' + o.name : ''}@${o.position.toArray().map((v) => v.toFixed(1)).join(',')}`); return { d: h.distance.toFixed(2), col: h.object.material.color && h.object.material.color.getHexString(), chain }; }
// for checking the framing while building: where the people, the dummies and the capsule stand in the picture
export function probe() { const p = (v) => (v && scr(v) ? scr(v).map(Math.round) : null); const box = (o) => { const b = new THREE.Box3().setFromObject(o); const cs = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const q = scr(new THREE.Vector3(x, y, z)); if (q) cs.push(q); }
    if (!cs.length) return null; return [Math.round(Math.min(...cs.map((c) => c[0]))), Math.round(Math.min(...cs.map((c) => c[1]))), Math.round(Math.max(...cs.map((c) => c[0]))), Math.round(Math.max(...cs.map((c) => c[1])))]; };
  return { view: [view.clientWidth, view.clientHeight], imaniHead: p(headTop(imani)()), imaniFeet: p(feet(imani)()), zaraHead: p(headTop(zara)()), zaraFeet: p(feet(zara)()), tomasHead: p(headTop(tomas)()), tomasLow: p(tomas.L.localToWorld(new THREE.Vector3(0, -0.86, 0.2))),
    tickTop: p(at4.tickTop()), tickFeet: p(feet(tick)()), flopFace: box(flop.head), flumpFace: box(flump.head), capsule: box(cap), hatch: p(K.hatch.localToWorld(new THREE.Vector3())) }; }
