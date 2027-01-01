// Shake Test's picture: the Rocket Hall of the shared base at nine in the morning, the top half of Kestrel on the shake table, Priya in her lift,
// Tick and Zara on the floor, and the layer of things drawn over the picture (the control desk with its dials, the yellow rings, the close-up window,
// the histories, the brace trolley, the weighing dial, the bubbles and the board). level.js runs the steps.
// Nothing here writes a sentence: every word comes from level.js (BRIEF.md and ../../WORDS-WRITTEN.md).
import '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, SPEED, cam, view, THREE, tw, ease } from '../../../level-kit/stage.js';
import { buildBase } from '../../base/base.js';
import { mat } from '../../base/mats.js';
import { PARTS } from '../../base/shake-model.js';
import { PLACES } from '../../base/layout.js';
import { alive } from '../../base/alive.js';
import { sfx, loop } from '../../base/base-sound.js';
import * as REC from '../../base/record.js';

export { THREE, view, cam, QS, SPEED, tw, ease, sfx, PARTS };
export const AT = QS.get('at') || '';
const TUNE = (n, d) => (QS.has(n) ? QS.get(n).split(',').map(Number) : d);

// ---- the scene and the base: the child's colour and patch from the record (the opening's choice), or the ready-made ones --------------------------
const look0 = (() => { try { return REC.ready('patch') || {}; } catch (e) { return {}; } })();
export const COLOUR = look0.colour || 'teal', PATCH = look0.patch || 'kestrel';
export const s = newScene(40);
export const B = buildBase(s, { room: 'hall', hour: 9, people: [], colour: COLOUR, patch: PATCH, liftHeight: 2 });
export const R = B.room, K = R.rocketTop, T = R.table, TOP = R.tableTop;
B.setTime(9); B.setFlags(2, COLOUR);
T.updateMatrixWorld(true); const TC = T.getWorldPosition(new THREE.Vector3());
B.focus([TC.x - 3, TC.z - 4], 40);

// ---- (proud test, round 2, item 6) the hall's west and north walls, just inside, so that no sky or grass shows at the picture's sides, and the eight
// parts' own shapes made large enough to be known (the yellow rings keep their size and places)
{ const HP = PLACES.hall, hx0 = HP.x - HP.w / 2, hx1 = HP.x + HP.w / 2, hz0 = HP.z - HP.d / 2, hz1 = HP.z + HP.d / 2, hh = HP.h || 60;
  const wm = new THREE.MeshStandardMaterial({ color: '#5d6675', roughness: 0.9, metalness: 0, side: THREE.DoubleSide });
  const west = new THREE.Mesh(new THREE.PlaneGeometry(hz1 - hz0, hh), wm); west.rotation.y = Math.PI / 2; west.position.set(hx0 + 0.05, hh / 2, (hz0 + hz1) / 2); west.receiveShadow = true; R.group.add(west);
  const north = new THREE.Mesh(new THREE.PlaneGeometry(hx1 - hx0, hh), wm); north.position.set((hx0 + hx1) / 2, hh / 2, hz0 + 0.05); north.receiveShadow = true; R.group.add(north); }
{ const SC = { antennaDish: [2.0, 2.0, 2.0], cameraPod: [2.4, 2.4, 2.4], hatch: [1.4, 1.4, 1.4], solarHinge: [1.4, 1.4, 1.4], fin: [1.6, 1.6, 1.6], pipeBracket: [1.8, 1, 1.8], cableBundle: [2.6, 1, 2.6] };
  if (!QS.has('noscale')) for (const [n, v] of Object.entries(SC)) if (K.parts[n]) K.parts[n].inner.scale.set(...v); }

// ---- the camera: on the hall floor at a child's eye height, in the far corner of the hall, looking across at the table; it never moves -------------
// The brief asks for the whole top half (24 units on a table 2 units high) at least 470 pixels tall. In a hall 18 units across that needs a wide lens.
// The camera looks level and uses a lens shift upwards (no tilt, so the rocket stands straight), and the lens is worked out from the screen's own size
// so that the capsule's tip and the foot of the table are always just inside the picture at 1280 by 720 and at 1366 by 768 (see QUESTIONS.md).
const [ex, ey, ez, hs] = TUNE('cam', [-34.65, 1.3, -10.65, 0.06]);
export const EYE = new THREE.Vector3(ex, ey, ez);
const FW = new THREE.Vector3(TC.x - ex, 0, TC.z - ez).normalize(), RT = new THREE.Vector3(-FW.z, 0, FW.x);
const LOOK = new THREE.Vector3(TC.x, ey, TC.z);
// the top half turns its front (hatch, patch and windows) to the camera, so that the eight parts stand left, middle and right as the brief places them
K.root.rotation.y = Math.atan2(ex - TC.x, ez - TC.z);
export const FIT = { t: 1, s: 0.4, h: hs, w: 0, H: 0 };
const TIP = 1.7 + 0.5 + 0.5 + 24 + 0.55;   // the table's top, the rocket's foot and the capsule's tip, with a hand's width above it
function fitCam(camera) {
  const a = camera.aspect, H = view.clientHeight || 530;
  camera.position.copy(EYE); camera.up.set(0, 1, 0); camera.lookAt(LOOK);
  const d = FW.dot(new THREE.Vector3(TC.x - ex, 0, TC.z - ez)), dn = d - 4.1 * (Math.abs(FW.x) + Math.abs(FW.z));
  const mTop = (TIP - ey) / d, mBot = (0 - ey) / dn, top = 12 / H, bot = 1 - 8 / H;
  const t = (mTop - mBot) / (2 * (bot - top)), sh = top - 0.5 + mTop / (2 * t);
  camera.fov = 2 * Math.atan(t) * 180 / Math.PI; camera.setViewOffset(a, 1, -FIT.h * a, -sh, a, 1); camera.aspect = a;
  const changed = FIT.w !== view.clientWidth || FIT.H !== H; Object.assign(FIT, { t, s: sh, w: view.clientWidth, H });
  if (changed) placeFolk(camera);
}
Object.assign(s, { eye: EYE.toArray(), at: LOOK.toArray(), fov: 80, still: true, camera: fitCam, bloom: 0.5 });

// ---- the people -------------------------------------------------------------------------------------------------------------------------------
export const priya = R.people.priya, zara = R.people.zara, tick = B.tick_, lift = R.lift;
// a place on the floor under a point of the screen (fractions of the picture's width and height), kept inside the hall
const ray = new THREE.Raycaster(), floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const HALL = { x0: TC.x - 1.2 - 9 + 1.3, x1: TC.x - 1.2 + 9 - 1.3, z0: TC.z - 3.4 - 9 + 1.3, z1: TC.z - 3.4 + 9 - 1.3 };
function floorAt(camera, fx, fy) { camera.updateMatrixWorld(true); camera.updateProjectionMatrix(); ray.setFromCamera(new THREE.Vector2(fx * 2 - 1, -(fy * 2 - 1)), camera); const p = new THREE.Vector3(); if (!ray.ray.intersectPlane(floorPlane, p)) return null;
  p.x = Math.max(HALL.x0, Math.min(HALL.x1, p.x)); p.z = Math.max(HALL.z0, Math.min(HALL.z1, p.z)); return p; }
const faceEye = (o, p, turn = 0) => { o.rotation.y = Math.atan2(ex - p.x, ez - p.z) + turn; };
const railZ = new THREE.Group(); B.g.add(railZ); { const tealM = mat('#1f9a96', { rough: 0.5 }); for (const x of [-0.9, 0.9]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.05, 0.08), tealM); m.position.set(x, 0.52, 0); m.castShadow = true; railZ.add(m); }
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.08, 0.08), tealM); top.position.y = 1.02; railZ.add(top); }
// Tick stands on the floor left of the table, Zara leans on her rail beyond Priya's lift (the desk and the trolley stand over the floor in both lower corners;
// see QUESTIONS.md for why Zara is not at the far left)
export const FOLK = { tick: TUNE('tick', [0.513, 0.972]), zara: TUNE('zara', [0.735, 0.962]) };
function placeFolk(camera) {
  const pt = floorAt(camera, FOLK.tick[0], FOLK.tick[1]); if (pt) { tick.root.position.set(pt.x, 0, pt.z); faceEye(tick.root, pt, 0.35); }
  const pz = floorAt(camera, FOLK.zara[0], FOLK.zara[1]); if (pz) { zara.at(pz.x, 0, pz.z); zara.face(Math.atan2(TC.x - pz.x, TC.z - pz.z) - 0.6); railZ.position.set(pz.x + FW.x * 0.55, 0, pz.z + FW.z * 0.55); faceEye(railZ, pz, 0); zara.look(K.parts.hatch.at().toArray()); }
}
tick.follow(EYE.toArray()); zara.pose('mug').lean(0.25);
// Priya's lift stands on the rocket's right; she faces the rocket and holds her paint pen; a torch and a measuring gauge are in her hand when needed
priya.pose('hold'); priya.look(K.parts.solarHinge.at().toArray());
const torch = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.2), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff2cc').multiplyScalar(2) })); torch.position.set(0, -0.7, 0.12); priya.RA.add(torch); torch.visible = false;
const torchLight = new THREE.SpotLight('#fff0d0', 0, 10, 0.32, 0.5, 1.2); s.scene.add(torchLight); s.scene.add(torchLight.target);
const gaugeM = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.08), mat('#2f6fd0', { rough: 0.4 })); gaugeM.position.set(0, -0.76, 0.14); priya.RA.add(gaugeM); gaugeM.visible = false;
export const liftH = { h: 2 };
export function liftTo(part, sec = 1) { const P = K.parts[part]; const y = P ? P.at().y : 3; const h = Math.max(0.6, Math.min(22, y - 1.9)); const h0 = liftH.h; if (Math.abs(h - h0) < 0.05) return Promise.resolve();
  sfx('whirr'); return tw(sec, (q) => { liftH.h = h0 + (h - h0) * ease(q); lift.setHeight(liftH.h); }); }
export function liftDown(sec = 1) { const h0 = liftH.h; return tw(sec, (q) => { liftH.h = h0 + (2 - h0) * ease(q); lift.setHeight(liftH.h); }); }
let torchPart = null;
export function torchOn(part) { torchPart = part || null; torch.visible = !!part; if (!part) { torchLight.intensity = 0; priya.pose('hold'); return; } torchLight.intensity = 60; priya.pose('point'); priya.look(K.parts[part].at().toArray()); }
export function gaugeOn(on) { gaugeM.visible = !!on; if (on) priya.pose('hold'); }
export function priyaPoint(part) { if (!part) { priya.pose('hold'); return; } priya.pose('point'); priya.look(K.parts[part].at().toArray()); }
// Booster leaves at a trot in the long launch shake, and comes back at the end
const cat = B.cat; const catHome = cat ? cat.root.position.clone() : null;
export async function boosterLeaves() { if (!cat) return; const p0 = cat.root.position.clone(), p1 = new THREE.Vector3(TC.x + 7.5, p0.y, TC.z - 6); cat.root.rotation.y = Math.atan2(p1.x - p0.x, p1.z - p0.z);
  await tw(3, (q) => { cat.root.position.lerpVectors(p0, p1, q); cat.root.position.y = p0.y + Math.abs(Math.sin(q * 30)) * 0.06; }); cat.root.visible = false; }
export function boosterBack() { if (!cat || !catHome) return; cat.root.visible = true; cat.root.position.copy(catHome); }

// the two far figures at the back of the hall, strolling slowly
const far = [R.people.painterA, R.people.painterB].filter(Boolean); const farHome = far.map((p) => p.root.position.clone());

// ---- the shake: the table moves as set, a little at strength 1, strongly at 2, wildly at 3 ---------------------------------------------------------------
// up and down bounces; side to side rocks across the picture; both together rolls in a figure of eight
export const SH = { on: false, strength: 1, way: 'U', t: 0, k: 0, rate: 1, tremble: 0, step: 1, grown: 1 };   // step: the share of the strength, which grows in three steps (engagement round, item RB-4)
const AMP = { 1: 0.06, 2: 0.2, 3: 0.38 }, TILT = { 1: 0.005, 2: 0.016, 3: 0.032 };
const tilt = new THREE.Quaternion(), axis = FW.clone(), springs = R.springs || [];
function moveTable(dt) { SH.k += ((SH.on ? 1 : 0) - SH.k) * Math.min(1, dt * (SH.on ? 3 : 2.4));
  SH.grown += (SH.step - SH.grown) * Math.min(1, dt * 5); const k = SH.k * SH.grown, A = AMP[SH.strength] * k, G = TILT[SH.strength] * k, w = Math.PI * 2 * (SH.strength === 3 ? 3.3 : SH.strength === 2 ? 2.6 : 2.0) * (SH.rate || 1); SH.t += dt;
  let x = 0, y = 0, a = 0; const q = SH.t * w;
  if (SH.way === 'U') { y = Math.sin(q) * A; }
  else if (SH.way === 'S') { x = Math.sin(q * 0.7) * A * 1.2; a = Math.sin(q * 0.7) * G; }
  else { x = Math.sin(q * 0.55) * A * 1.1; y = Math.sin(q * 1.1) * A * 0.6; a = Math.sin(q * 0.55) * G; }
  if (SH.strength === 3 && k > 0.05) { x += (Math.random() - 0.5) * A * 0.14; y += (Math.random() - 0.5) * A * 0.14; }
  TOP.position.set(RT.x * x, 1.7 + y, RT.z * x); tilt.setFromAxisAngle(axis, -a); TOP.quaternion.copy(tilt);
  for (const sp of springs) sp.scale.y = 1 + y / 1.2; }
// a part that has come loose rattles while the table still moves
const looseNow = new Set(); export function setLoose(part, on) { if (on) looseNow.add(part); else looseNow.delete(part); }
function rattle(t) { for (const n of looseNow) { const P = K.parts[n]; if (!P || !P.home) continue; const j = SH.k * (SH.strength === 3 ? 0.07 : 0.04); P.inner.position.x = P.home.x + Math.sin(t * 41 + n.length) * j; } }
// two bolts drop from the bolt ring and ring on the floor
const boltM = mat('#c8ccd4', { rough: 0.3, metal: 0.8 }); const bolts = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.32, 8), boltM); m.visible = false; m.castShadow = true; s.scene.add(m); return { m, v: new THREE.Vector3(), on: false, rings: 0 }; });
export function dropBolts() { const p = K.parts.boltRing.at(); bolts.forEach((b, i) => { const sd = i ? 1 : -1; b.m.position.set(p.x + RT.x * sd * 0.6 - FW.x * 0.4, p.y, p.z + RT.z * sd * 0.6 - FW.z * 0.4); b.v.set(RT.x * sd * 1.2 - FW.x * 1.6, 0.6, RT.z * sd * 1.2 - FW.z * 1.6); b.m.visible = true; b.on = true; b.rings = 0; }); }
export function clearBolts() { for (const b of bolts) { b.m.visible = false; b.on = false; } }
function fall(dt) { for (const b of bolts) { if (!b.on) continue; b.v.y -= 22 * dt; b.m.position.addScaledVector(b.v, dt); b.m.rotation.x += dt * 9; b.m.rotation.z += dt * 6;
    if (b.m.position.y < 0.1) { b.m.position.y = 0.1; if (b.rings < 2) { sfx('ring'); b.rings++; b.v.y = Math.abs(b.v.y) * 0.3; b.v.x *= 0.5; b.v.z *= 0.5; } else { b.v.set(0, 0, 0); b.on = false; b.m.rotation.set(Math.PI / 2, 0, b.m.rotation.z); } } } }
// (engagement round, item RB-4) one washer on the lit floor beside the table. After the last beat of a shake it spins on its edge like a coin and settles; done() is called as it lies down
const washer = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.13, 10, 28), boltM); washer.castShadow = true; washer.visible = false; s.scene.add(washer); const WASH = { t: -1, done: null, p: null };
const WASHER_AT = TUNE('washer', [0.695, 0.965]);
export function washerSpin(done, calm = false) { const p = floorAt(cam, WASHER_AT[0], WASHER_AT[1]); if (!p) { done(); return; } WASH.p = p; WASH.t = calm ? 9 : 0; WASH.done = done; washer.visible = true; }
export function washerAway() { washer.visible = false; WASH.t = -1; WASH.done = null; }
function washerTick(dt) { if (WASH.t < 0 || !washer.visible) return; WASH.t += dt * SPEED; const q = Math.min(1, WASH.t / 0.75), up = 1 - q * q; washer.position.set(WASH.p.x, 0.13 + 0.36 * Math.sin(up * Math.PI / 2), WASH.p.z); washer.rotation.set(Math.PI / 2 - up * Math.PI / 2 * 0.95, 0, 0); washer.rotation.order = 'YXZ'; washer.rotation.y = WASH.t < 9 ? q * 15 : 0.4;
  if (q >= 1 && WASH.done) { const f = WASH.done; WASH.done = null; WASH.t = -2; f(); } }
// dust that falls from the gantries through the slab of light in a strong shake
const DN = 520, dustG = new THREE.BufferGeometry(), dustP = new Float32Array(DN * 3), dustV = new Float32Array(DN);
for (let i = 0; i < DN; i++) { dustP[i * 3] = TC.x - 9 + Math.random() * 16; dustP[i * 3 + 1] = -5; dustP[i * 3 + 2] = TC.z - 12 + Math.random() * 16; dustV[i] = 1.2 + Math.random() * 2.2; }
dustG.setAttribute('position', new THREE.BufferAttribute(dustP, 3));
const dust = new THREE.Points(dustG, new THREE.PointsMaterial({ color: '#f2e8d4', size: 0.1, transparent: true, opacity: 0.85, depthWrite: false })); dust.frustumCulled = false; s.scene.add(dust);
export const DUST = { k: 0 };
// (proud test, round 1, item S5: the dust fades and is gone within two seconds of a shake ending; nothing hangs in the air while all is still)
let dustQuiet = 0;
function dustTick(dt) { let moved = false;
  if (DUST.k > 0) { dustQuiet = 0; dust.material.opacity = 0.85; } else if (dustQuiet <= 2) { dustQuiet += dt; dust.material.opacity = 0.85 * Math.max(0, 1 - dustQuiet / 2);
    if (dustQuiet > 2) { for (let i = 0; i < DN; i++) dustP[i * 3 + 1] = -5; dustG.attributes.position.needsUpdate = true; return; } }
  for (let i = 0; i < DN; i++) { let y = dustP[i * 3 + 1]; if (y > -1) { y -= dustV[i] * dt; dustP[i * 3] += Math.sin(y * 0.7 + i) * dt * 0.2; moved = true; if (y < 0) y = -5; dustP[i * 3 + 1] = y; }
    else if (DUST.k > 0 && Math.random() < DUST.k * dt * 0.5) { dustP[i * 3 + 1] = 20 + Math.random() * 24; moved = true; } }
  if (moved) dustG.attributes.position.needsUpdate = true; }
// the gantries tremble with the long launch shake (the camera itself stays still)
const gantries = []; R.group.children.forEach((o) => { if (o.isMesh && o.position.y > 20) gantries.push({ o, y: o.position.y }); });
function tremble(t) { for (const g of gantries) g.o.position.y = g.y + (SH.tremble ? Math.sin(t * 53 + g.y) * 0.05 * SH.tremble * SH.k : 0); }

// ---- sound: the hall's huge quiet, the humming lamp, and the table's drumming, different for each way ------------------------------------------------
const loops = {}; export function hum(name, v, sec = 1) { let L = loops[name]; if (!L || L.pending) { L = loops[name] = loop(name); } L.level(v, sec); }
let drumT = 0, stepT = 6;
function drum(dt) { if (!SH.on) return; drumT -= dt; if (drumT > 0) return; const every = (SH.strength === 3 ? 0.17 : SH.strength === 2 ? 0.25 : 0.4) / (SH.rate || 1); drumT = every;
  if (SH.way === 'U') sfx('thud'); else if (SH.way === 'S') sfx('swish'); else { sfx('thud'); setTimeout(() => sfx('swish'), every * 450); }
  if (SH.strength >= 2 && Math.random() < (SH.strength === 3 ? 0.8 : 0.35)) sfx('rattle'); }

// ---- the tick ---------------------------------------------------------------------------------------------------------------------------------
export const tickers = [];
let T0 = 0, frames = 0;
export const A = alive(B, { camera: cam, canvas: document.getElementById('c'), busy: () => SH.on || !!document.querySelector('[data-st-busy]') });
s.tick = (t, dt) => {
  T0 += dt; B.tick(T0, dt); A.tick(dt); moveTable(dt); rattle(T0); fall(dt); washerTick(dt); dustTick(dt); drum(dt); tremble(T0);
  far.forEach((p, i) => { const h = farHome[i]; p.root.position.x = h.x + Math.sin(T0 * 0.11 + i * 2) * 2.2; p.face(Math.cos(T0 * 0.11 + i * 2) > 0 ? Math.PI / 2 : -Math.PI / 2); });
  if (R.sparrow) R.sparrow.position.y = 34.9 + Math.abs(Math.sin(T0 * 1.7)) * 0.08 * (SH.on ? 4 : 1);
  stepT -= dt; if (stepT < 0) { stepT = 9 + Math.random() * 9; sfx('steps'); }
  if (torch.visible && torchPart) { torch.getWorldPosition(torchLight.position); torchLight.target.position.copy(K.parts[torchPart].at()); }
  for (const f of tickers) f(t, dt);
  for (const tr of tracked) place(tr);
  if (++frames === 30) window.ready = true;
};
export function go() { setScene(s); start(); }

// ---- the layer over the picture ------------------------------------------------------------------------------------------------------------------
export const layer = document.createElement('div'); layer.className = 'st-layer'; view.append(layer);
let tracked = [];
export function scr(p) { if (!p) return null; const v = p.clone().project(cam); if (v.z > 1 || v.z < -1) return null; return [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight]; }
export function track(el, where, dx = 0, dy = 0, into = layer) { const t = { el, where, dx, dy }; tracked.push(t); if (!el.parentNode) into.append(el); place(t); return el; }
export function untrack(el) { tracked = tracked.filter((t) => t.el !== el); el.remove(); }
function place(t) { const w0 = typeof t.where === 'function' ? t.where() : t.where; const q = Array.isArray(w0) ? w0 : scr(w0); if (!q) { t.el.style.display = 'none'; return; } t.el.style.display = ''; t.el.style.left = `${q[0] + t.dx}px`; t.el.style.top = `${q[1] + t.dy}px`; }
export const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
// places in the world
export const AT_PART = Object.fromEntries(PARTS.map((n) => [n, () => { TOP.updateMatrixWorld(true); return K.parts[n].at(); }]));
export const AT_PRIYA = () => { const v = new THREE.Vector3(); priya.head.getWorldPosition(v); v.y += 0.45; return v; };
export const AT_TICK = () => { const v = new THREE.Vector3(); tick.root.getWorldPosition(v); v.y += 1.75; return v; };
export const AT_ZARA = () => { const v = new THREE.Vector3(); zara.head.getWorldPosition(v); v.y += 0.4; return v; };
export const AT_ROCKET = () => new THREE.Vector3(TC.x, 14, TC.z);
// the front of the shake table, in the middle of the side that faces the camera: the weighing dial is set into it
export const AT_TABLE_FRONT = () => new THREE.Vector3(TC.x - FW.x * 4.3, 1.25, TC.z - FW.z * 4.3);

// ---- Kestrel's parts: their state in the picture -----------------------------------------------------------------------------------------------
export function showState(part, state) { K.setPart(part, state); setLoose(part, state === 'loose'); if (part === 'boltRing' && state !== 'loose') clearBolts(); }
export function brace(part, on) { K.setBrace(part, on); }
export function resetParts() { for (const n of PARTS) showState(n, 'firm'); clearBolts(); }
export function hallQuiet() { hum('hum', 0.04, 2); }
