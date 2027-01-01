// Engine Fire's picture: the bunker of the shared base at blue dusk, the engine on its stand through the slot, the console with its six gauges,
// the junction box, the heat picture and the burn clock, the lever that belongs to this level, and the layer of things drawn over the picture
// (the yellow rings, the evidence cards, the speech bubbles, the pinned strips and the action place). level.js runs the steps.
// Nothing here writes a sentence: every word comes from level.js (BRIEF.md and ../../WORDS-WRITTEN.md).
import '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, SPEED, cam, view, THREE, tw, ease } from '../../../level-kit/stage.js';
import { buildBase, groundAt } from '../../base/base.js';
import { mat, canvasTex } from '../../base/mats.js';
import { display, beacon, warnSign } from '../../base/machines.js';
import { burn, USUAL, PLUGS } from '../../base/engine-model.js';
import { alive } from '../../base/alive.js';
import { sfx, loop } from '../../base/base-sound.js';

export { THREE, view, cam, QS, SPEED, tw, ease, sfx, USUAL, PLUGS };
export const AT = QS.get('at') || '';

// ---- the scene and the base -------------------------------------------------------------------------------------------------------------------
export const s = newScene(40);
export const B = buildBase(s, { room: 'bunker', hour: 19.67, people: [], colour: 'teal', patch: 'kestrel' });
export const R = B.room;
B.setTime(19.67); B.setRocket('hall'); B.setFlags(1, 'teal'); B.rocket.setBadges(0);
B.focus([R.cam.at[0] * 0.5 + R.cam.eye[0] * 0.5, R.cam.at[2] * 0.5 + R.cam.eye[2] * 0.5], 40);
const g = R.group;   // the bunker's own frame: -z points at the engine on the cliff
export const W = (x, y, z) => { g.updateMatrixWorld(true); return g.localToWorld(new THREE.Vector3(x, y, z)); };

// ---- the camera: inside the bunker at a child's eye height, looking out through the slot; it never moves in this level ---------------------------
const TUNE = (n, d) => (QS.has(n) ? QS.get(n).split(',').map(Number) : d);
const [ex, ey, ez, ay, fov0] = TUNE('cam', [0.05, 1.58, 2.0, 1.3, 49]);
const EYE = W(ex, ey, ez), AT_ = W(ex, ay, -6);
export const CAM = { eye: EYE.toArray(), at: AT_.toArray(), fov: fov0, shift: 0.0 };
Object.assign(s, { eye: CAM.eye, at: CAM.at, fov: CAM.fov, still: true, camera: B.camera(CAM), bloom: 0.5 });

// ---- the console's own parts, placed for this level ----------------------------------------------------------------------------------------
// the gauges a little larger, so that each is at least 84 pixels across at 1280 by 720; the heat picture a little smaller, to leave room for the clock
const GX = [-2.17, -1.53, -0.77, -0.13, 0.63, 1.27];   // the gauges along the console's face, in its own frame: pairs side by side, a gap between pairs
PLUGS.forEach((k, i) => { const r = R.gauges[k].root; r.parent.position.x = GX[i]; r.parent.position.y = 0.2; const [gy, gz] = TUNE('gp', [0.16, 0.12]); r.position.y += gy; r.position.z += gz; r.scale.setScalar(1.24); r.userData.home = r.position.clone(); });
R.plugs[0].root.parent.position.x = -2.98; R.heatTop.position.x = 1.98; R.heatTop.scale.setScalar(0.86);
// the burn clock, larger than the room's, so that "Full power: 0 of 30 seconds" can be read: two lines of figures on a dark screen
R.burnClock.root.visible = false;
const clockQ = R.burnClock.root.parent; clockQ.position.x = 2.93;
export const burnClock = display(clockQ, { w: 1.04, h: 0.42, lines: ['', ''], k: 1.12 }); burnClock.root.position.set(...TUNE('clk', [0, 0.2, 0.05]));
// the lever's housing at the right end of the console: a dark steel block with a slot (the lever itself is drawn over it, in the layer)
const lev = new THREE.Group(); g.add(lev); lev.visible = false; const leverAt = new THREE.Vector3(...TUNE('lev', [3.16, 0.0, -2.58])); lev.position.copy(leverAt);
{ const dark = mat('#30343e', { rough: 0.45, metal: 0.5 }), steel = mat('#5a606c', { rough: 0.4, metal: 0.6 });
  const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.02, 0.7), mat('#5c6472', { rough: 0.55 })); b1.position.set(0, 0.51, 0.05); b1.castShadow = b1.receiveShadow = true; lev.add(b1);
  const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.5, 0.36), dark); b2.position.set(0, 1.2, -0.05); b2.rotation.x = -0.3; b2.castShadow = true; lev.add(b2);
  const sl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.02), steel); sl.position.set(0, 1.21, 0.14); sl.rotation.x = -0.3; lev.add(sl); }
// the lever is drawn on the console's front, right of the clock and left of Gus, at a fixed place in the view
const LX = TUNE('lx', [0.772])[0];
export const leverFoot = () => [view.clientWidth * LX, view.clientHeight - 8], leverTop = () => [view.clientWidth * LX + 4, view.clientHeight - 200];
// the red-orange beacon on the console, between the junction box and the gauges, and a triangle beside each gauge
export const beaconL = beacon(R.group, 1.7); beaconL.root.position.set(...TUNE('bea', [-0.45, 0.9, -2.95]));
// the beacon's sweeping beam is left out here: so close to the eye it swept across the whole console as a red disc ("nothing glows"); the dome still turns and lights the room
beaconL.root.traverse((o) => { if (o.isMesh && o.material && o.material.blending === THREE.AdditiveBlending) o.visible = false; });
{ const [ix, iz, ir] = TUNE('imani', [-2.95, -0.95, 1.3]); R.people.imani.root.position.x = ix; R.people.imani.root.position.z = iz; R.people.imani.root.rotation.y = ir; }
export const warn = {}; for (const k of PLUGS) { const w = warnSign(R.gauges[k].root.parent, 0.19); w.root.position.set(0.25, 0.16, 0.06); warn[k] = w; }
// the heat picture's own drawing: an even glow, dimmer at Low, dark when out, and the cold white jet with a thin ring round it
const heatShape = [[0, 0, 1, 1, 1, 1, 0, 0], [0, 0, 1, 1, 1, 1, 0, 0], [0, 1, 1, 1, 1, 1, 1, 0], [0, 1, 1, 1, 1, 1, 1, 0], [1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1, 1]];
export const heatPic = { k: 0, jet: false, set(k, jet) { if (k === heatPic.k && jet === heatPic.jet) return; heatPic.k = k; heatPic.jet = jet; heatT.redraw(); } };
const heatT = canvasTex(256, 192, (x, w, h) => { x.fillStyle = '#0b0f16'; x.fillRect(0, 0, w, h); const K = heatPic.k;
  heatShape.forEach((row, j) => row.forEach((on, i) => { if (!on) return; const v = K * (0.62 + 0.08 * Math.sin(i * 1.7 + j)); x.fillStyle = v > 0.8 ? '#fff2c8' : v > 0.5 ? '#ffb24a' : v > 0.3 ? '#e8622a' : v > 0.12 ? '#7a2a3a' : '#2a1820'; x.fillRect(18 + i * 28, 12 + j * 28, 25, 25); }));
  if (heatPic.jet) { x.fillStyle = '#e6f4ff'; for (const [i, j] of [[7, 1], [7, 2], [8, 2]]) x.fillRect(18 + i * 28 - 6, 12 + j * 28, 22, 22); x.fillStyle = '#9fd0ff'; x.fillRect(18 + 8 * 28 - 6, 12 + 1 * 28, 22, 22);
    x.strokeStyle = '#ffffff'; x.lineWidth = 3; x.beginPath(); x.arc(18 + 7.6 * 28, 12 + 2 * 28, 36, 0, 7); x.stroke(); } });
R.heat.screen.material.map = heatT; R.heat.screen.material.needsUpdate = true;
// the heat picture's own canvas, which level.js copies into the large card when the child clicks the heat picture (proud test, round 1, item E4)
export const heatCanvas = () => heatT.image;
// a warm light from the slot, which the flame lights: it lights the steam, the frame and Gus's face
const flameLight = new THREE.PointLight('#ffd2a0', 0, 7, 1.8); flameLight.position.copy(W(1.2, 1.9, -3.2)); s.scene.add(flameLight);

// (engagement round, item RB-5) a small shelf on the bunker's left wall with three mugs on it, which move a little when the lever goes up. The room had no
// shelf and no mugs, so they were added here, in this level's own picture (game/QUESTIONS.md)
export const mugs = []; { const [sx, sy, sz] = TUNE('shelf', [-3.86, 2.2, -2.95]), sh = new THREE.Group(); sh.position.set(sx, sy, sz); g.add(sh);
  const put = (x, y, z, w, h, d, m2, into = sh) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m2); o.position.set(x, y + h / 2, z); o.castShadow = o.receiveShadow = true; into.add(o); return o; };
  put(0, -0.05, 0, 0.3, 0.05, 1.15, mat('#8a6238', { rough: 0.8 })); for (const z of [-0.4, 0.4]) put(-0.06, -0.2, z, 0.16, 0.15, 0.05, mat('#5a606c', { rough: 0.45, metal: 0.55 }));
  ['#f4f4f0', '#1f9a96', '#e2572c'].forEach((c, i) => { const q = new THREE.Group(); q.position.set(0.02, 0, -0.36 + i * 0.36); sh.add(q); put(0, 0, 0, 0.17, 0.2, 0.17, mat(c, { rough: 0.5 }), q); put(0, 0.05, 0.11, 0.04, 0.1, 0.06, mat(c, { rough: 0.5 }), q); mugs.push({ q, x: 0.02, z: q.position.z, t: 9 }); }); }
// at each step of the lever the mugs hop and slide by about two pixels, one after another, and come back
export function rattleMugs() { mugs.forEach((m2, i) => { m2.t = -0.07 * i; }); }
function mugTick(dt) { for (const m2 of mugs) { if (m2.t > 0.6) continue; m2.t += dt * SPEED; const t = Math.max(0, m2.t), k = Math.max(0, 1 - t / 0.6), a = 0.017 * k; m2.q.position.y = Math.abs(Math.sin(t * 34)) * a; m2.q.position.z = m2.z + Math.sin(t * 27) * a; m2.q.rotation.z = Math.sin(t * 31) * 0.05 * k; } }

// ---- the people -------------------------------------------------------------------------------------------------------------------------------
export const gus = R.people.gus, imani = R.people.imani, tick = B.tick_;
export const GUS_HOME = new THREE.Vector3(...TUNE('gus', [2.45, 0, -0.62]));
gus.at(GUS_HOME.x, 0, GUS_HOME.z).face(TUNE('gusf', [-2.6])[0]).pose('stand'); gus.look(EYE.toArray());
tick.root.position.set(...TUNE('tick', [3.55, 0, -2.05])); tick.root.rotation.y = -0.45; tick.follow(EYE.toArray());
// Gus's torch: a small warm lamp in his hand, shown only when he walks out to the stand
const torch = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.22), new THREE.MeshBasicMaterial({ color: new THREE.Color('#fff0c8').multiplyScalar(2) })); torch.position.set(0, -0.72, 0.12); gus.RA.add(torch); torch.visible = false;
const spanner = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.42, 0.06), mat('#9aa2ae', { metal: 0.8, rough: 0.3 })); spanner.position.set(0, -0.86, 0.1); gus.RA.add(spanner); spanner.visible = false;
// the gulls on the frame of the stand until the first ignition
const m = B.engineMount; export const gullsOn = B.gulls.list.slice(0, 3);
gullsOn.forEach((q, i) => { q.g.position.set(m.x - 1.5 + i * 1.5, m.y + 1.3 + (i === 1 ? 0.25 : 0), m.z + (i === 1 ? 1.4 : -1.4)); q.g.rotation.y = 2.2 + i; q.home = q.g.position.toArray(); });
export function gullsLift() { for (const q of gullsOn) q.fly = 9999; }
export function gullsLand() { for (const q of gullsOn) q.fly = 0.6 + Math.random() * 0.5; }
export function gullsShuffle() { for (const q of gullsOn) q.hop = 0.5; }

// ---- the engine, its steam and its jet ----------------------------------------------------------------------------------------------------------
export const E = B.engine;
const pipeAt = () => { const v = new THREE.Vector3(1.75, -1.9, 1.02); E.root.localToWorld(v); return v; };
const chute = B.chuteOut.clone();
const dir = new THREE.Vector3(m.x - chute.x, 0, m.z - chute.z).normalize().multiplyScalar(-1);   // the flame turns out of the chute, over the sea
// (proud test, round 2, item 2a) the engine's own flame half as wide again, and a tongue of flame out of the chute's mouth, over the sea
E.flame.scale.set(1.5, 1, 1.5);
const TONGUE = TUNE('tongue', [4.5, 0]);   // the tongue's height above the chute, and how far out of the mouth it starts
const tongue = new THREE.Group(); tongue.position.set(chute.x + dir.x * TONGUE[1], chute.y + TONGUE[0], chute.z + dir.z * TONGUE[1]); B.g.add(tongue); tongue.visible = false;
tongue.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
const tongueCones = [[9, 1.7, '#ff8a3a', 1.6, 0.55], [7, 1.2, '#9ad4ff', 2.2, 0.7], [4.5, 0.7, '#ffffff', 3.0, 0.9]].map(([h, r, hex, k, op]) => { const sg = new THREE.Group(); tongue.add(sg);
  const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 32, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
  c.position.y = h / 2; sg.add(c); return sg; });
function setTongue(t) { const k = ENG.kFlame; tongue.visible = k >= 0.02; if (!tongue.visible) return; const full = Math.max(0, (k - 0.22) / 0.78), f = 0.94 + Math.sin(t * 41) * 0.03 + Math.sin(t * 17) * 0.03, L = (0.25 + 0.75 * full) * f;
  tongueCones.forEach((sg, i) => { sg.scale.set(1, L, 1); sg.visible = i > 0 || full > 0.02; }); }
export const ENG = { model: burn({ firing: 'A' }), lever: 'stop', rate: 1, paused: false, warned: false, kFlame: 0, quiv: true, snap: null, shown: {}, held: {}, hold: false };
export function newBurn(firing, o = {}) { ENG.model = burn({ firing, ...o }); ENG.warned = false; ENG.snap = null; ENG.hold = false; return ENG.model; }

// ---- sound ------------------------------------------------------------------------------------------------------------------------------------
const loops = {}; export function hum(name, v, sec = 1) { let L = loops[name]; if (!L || L.pending) { L = loops[name] = loop(name); } L.level(v, sec); }
let buoyT = 6;

// ---- the readings on the six gauges -----------------------------------------------------------------------------------------------------------
// the figures quiver by one either way at Full only; at Low and after a stop they hold, so that Florence's words and the figures agree
export function readings() { if (ENG.snap) return ENG.snap; return ENG.model.readings(); }
export function shownFigure(k) { return ENG.shown[k]; }
let quivT = 0;
function setGauges(dt) { const r = readings(); quivT -= dt; const q = ENG.lever === 'full' && !ENG.paused && !ENG.snap && !ENG.hold && quivT < 0; if (q) quivT = 0.35;
  for (const k of PLUGS) { let v = Math.round(r[k]); if (ENG.lever === 'full' && !ENG.snap && !ENG.hold) v = (ENG.shown[k] !== undefined && !q) ? ENG.shown[k] : v + (q && k !== 'press1' && k !== 'press2' && Math.random() < 0.5 ? (Math.random() < 0.5 ? -1 : 1) : 0);
    v = Math.max(0, Math.min(99, v));   // the quiver never shows a figure the gauge cannot read
    if (ENG.held && ENG.held[k] !== undefined) v = ENG.held[k];
    if (ENG.shown[k] !== v) { ENG.shown[k] = v; R.gauges[k].set(v); } } }

// ---- the tick ---------------------------------------------------------------------------------------------------------------------------------
export const tickers = [];
let T = 0, frames = 0;
export const A = alive(B, { camera: cam, canvas: document.getElementById('c'), busy: () => !!document.querySelector('[data-ef-busy]') });
s.tick = (t, dt) => {
  if (!ENG.paused) T += dt;
  const d = ENG.paused ? 0 : dt;
  // the model: at Full the burn clock counts two burn-seconds for each real second (four on a repeat at twice the speed)
  if (!ENG.paused && !ENG.hold) ENG.model.step(d * SPEED * ENG.rate, ENG.lever);
  B.tick(T, d); A.tick(d);
  const lit = ENG.lever !== 'stop' && !ENG.model.cutOut && !ENG.hold, full = lit && ENG.lever === 'full';
  if (!ENG.paused) { const sg = B.standGroup; sg.userData.x0 = sg.userData.x0 ?? sg.position.x; sg.position.x = sg.userData.x0 + (full ? Math.sin(T * 47) * 0.025 : 0); }
  E.setFlame(full ? 'full' : lit ? 'low' : 0);
  ENG.kFlame += ((full ? 1 : lit ? 0.22 : 0) - ENG.kFlame) * Math.min(1, d * 1.6);
  setTongue(T);
  flameLight.intensity = ENG.kFlame * 5 * (0.93 + Math.sin(T * 37) * 0.04 + Math.sin(T * 13) * 0.03);
  const jet = !!(readings().jet && (lit || ENG.snap));
  // steam rolls out of the chute over the sea; a thin white jet at the side of the engine in firing B
  if (!ENG.paused) { if (ENG.kFlame > 0.4 && Math.random() < ENG.kFlame * 0.9) B.steam.puff(chute.x + dir.x * (2 + 7 * ENG.kFlame), chute.y + 3, chute.z + dir.z * (2 + 7 * ENG.kFlame), 1, 2.6 * ENG.kFlame, [dir.x * 9, 1.2, dir.z * 9]);
    else if (ENG.kFlame > 0.05 && Math.random() < 0.12) B.steam.puff(chute.x, chute.y + 4, chute.z, 1, 0.8, [dir.x * 3, 0.6, dir.z * 3]);
    // the clean burn at twice the speed is the spectacle of the level: a second, larger roll of steam out over the sea
    if (full && ENG.rate >= 2 && ENG.model.clampFixed && Math.random() < 0.8) B.steam.puff(chute.x + dir.x * 4, chute.y + 4, chute.z + dir.z * 4, 1, 4.2, [dir.x * 12, 2.2, dir.z * 12]);
    if (jet && Math.random() < 0.7) { const p = pipeAt(); B.steam.puff(p.x + 0.3, p.y, p.z + 0.3, 1, 0.35, [1.2, 0.3, 2.2]); } }
  heatPic.set(lit ? (full ? 1 : 0.55) : ENG.snap ? 0.55 : 0.08, jet);
  setGauges(d);
  if (!ENG.paused) { const sec = Math.floor(ENG.model.t + 1e-6); burnClock.set(['Full power:', `${sec} of 30 seconds`]); }
  buoyT -= d; if (buoyT < 0) { buoyT = 19 + Math.random() * 8; sfx('buoy'); }
  mugTick(d);
  for (const f of tickers) f(t, d);
  for (const tr of tracked) place(tr);
  if (++frames === 30) window.ready = true;
};
export function go() { setScene(s); start(); burnClock.set(['Full power:', '0 of 30 seconds']); }
// the names printed on the console under the six gauges: plain words, white with a thin dark edge, with no pill or box
export function gaugeNames(names) { for (const k of PLUGS) { const t = el('div', 'ef-tell ef-gname'); t.textContent = names[k]; track(t, () => { const v = new THREE.Vector3(0, -0.62, 0.03); R.gauges[k].root.updateMatrixWorld(true); return R.gauges[k].root.localToWorld(v); }); } }

// ---- the layer over the picture ------------------------------------------------------------------------------------------------------------------
export const layer = document.createElement('div'); layer.className = 'ef-layer'; view.append(layer);
let tracked = [];
export function scr(p) { if (!p) return null; const v = p.clone().project(cam); if (v.z > 1 || v.z < -1) return null; return [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight]; }
export function track(el, where, dx = 0, dy = 0, into = layer) { const t = { el, where, dx, dy }; tracked.push(t); if (!el.parentNode) into.append(el); place(t); return el; }
export function untrack(el) { tracked = tracked.filter((t) => t.el !== el); el.remove(); }
function place(t) { const w0 = typeof t.where === 'function' ? t.where() : t.where; const q = Array.isArray(w0) ? w0 : scr(w0); if (!q) { t.el.style.display = 'none'; return; } t.el.style.display = ''; t.el.style.left = `${q[0] + t.dx}px`; t.el.style.top = `${q[1] + t.dy}px`; }
export const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
// the places of the things in the picture, in world units
const wp = (o, x = 0, y = 0, z = 0) => () => { const v = new THREE.Vector3(x, y, z); o.updateMatrixWorld(true); return o.localToWorld(v); };
export const AT_GAUGE = Object.fromEntries(PLUGS.map((k) => [k, wp(R.gauges[k].root, 0, -0.03, 0.02)]));
export const AT_HEAT = wp(R.heat.screen, 0, 0, 0.02);
export const AT_JUNCTION = () => { const a = new THREE.Vector3(), b = new THREE.Vector3(); R.plugs[2].root.getWorldPosition(a); R.plugs[3].root.getWorldPosition(b); return a.add(b).multiplyScalar(0.5); };
export const AT_PLUG = (i) => wp(R.plugs[i].root, 0, 0.1, 0);
export const AT_GUS_HEAD = () => { const v = new THREE.Vector3(); gus.head.getWorldPosition(v); v.y += 0.42; return v; };
export const AT_GUS_BODY = () => { const v = new THREE.Vector3(); gus.torso.getWorldPosition(v); v.y += 0.3; return v; };
export const AT_TICK = () => { const v = new THREE.Vector3(); tick.root.getWorldPosition(v); v.y += 1.6; return v; };
export const AT_IMANI = () => { const v = new THREE.Vector3(); imani.head.getWorldPosition(v); v.y += 0.4; return v; };
export const AT_ENGINE = () => { const v = new THREE.Vector3(); E.root.getWorldPosition(v); v.y -= 2.4; return v; };
export const AT_CLOCK = wp(burnClock.root, 0, 0, 0.02);
export const AT_LEVER = leverTop;   // a place in the view's pixels

// the gauges of a pair step forward side by side, and go back
export async function stepForward(keys) { for (const k of PLUGS) { const r = R.gauges[k].root, on = keys.includes(k), h = r.userData.home, z0 = r.position.z, s0 = r.scale.x;
    tw(0.35, (q) => { const e = ease(q); r.position.z = z0 + ((on ? h.z + 0.2 : h.z) - z0) * e; r.position.y = h.y + (on ? 0.04 : 0) * e; r.scale.setScalar(s0 + ((on ? 1.46 : 1.24) - s0) * e); }); } }
export function poke(k) { R.gauges[k].poke(); }

// ---- Gus's movements ---------------------------------------------------------------------------------------------------------------------------
// out of the bunker door on the right, then seen through the slot at the stand, and back
const STAND_SPOT = () => { const sg = B.standGroup; sg.updateMatrixWorld(true); return sg.localToWorld(new THREE.Vector3(GUS_STAND[0], GUS_STAND[1], GUS_STAND[2])); };
const GUS_STAND = TUNE('gusstand', [-4.5, 0, 3.6, 1.6]);   // (proud test, round 2, item 2b) where Gus stands at the stand, and his scale there
export async function gusOut(what, sec = 3) {
  torch.visible = what === 'torch'; spanner.visible = what === 'spanner';
  gus.look(null); gus.face(-Math.PI / 2 - 1.2); const p0 = gus.root.position.clone();
  await tw(0.9, (q) => { gus.root.position.set(p0.x + (4.7 - p0.x) * ease(q), 0, p0.z + (0.6 - p0.z) * ease(q)); });
  // at the stand, small through the slot
  g.remove(gus.root); B.g.add(gus.root); const sp = STAND_SPOT(); gus.root.position.set(sp.x, groundAt(sp.x, sp.z), sp.z); gus.face(Math.atan2(m.x - sp.x, m.z - sp.z)); gus.root.scale.setScalar(GUS_STAND[3]); torch.visible = true;   // (proud test, round 2, item 2b) larger at the stand, with his lamp lit
  if (what === 'spanner') { for (let i = 0; i < 3; i++) { gus.pose('hold'); await tw(0.6, (q) => { gus.RA.rotation.x = -1.1 - Math.sin(q * Math.PI) * 0.9; }); sfx('ratchet'); } await tw(Math.max(0.4, sec - 2.2), () => {}); }
  else { gus.pose('point'); await tw(sec, (q) => { gus.root.rotation.y = Math.atan2(m.x - sp.x, m.z - sp.z) + Math.sin(q * Math.PI * 2) * 0.5; }); }
  B.g.remove(gus.root); g.add(gus.root); gus.root.scale.setScalar(1); gus.pose('stand');
  gus.root.position.set(4.7, 0, 0.6); await tw(0.9, (q) => { gus.root.position.set(4.7 + (GUS_HOME.x - 4.7) * ease(q), 0, 0.6 + (GUS_HOME.z - 0.6) * ease(q)); });
  gus.face(-2.75); gus.look(EYE.toArray()); torch.visible = false; spanner.visible = false; }
export function gusPose(n) { gus.pose(n); }
export function gusSwap() { gus.pose('hold'); sfx('clunk'); setTimeout(() => { gus.pose('stand'); sfx('clunk'); }, 1400 / SPEED); }
export const setDamage = (on) => E.setDamage(on);
export function cutPuff() { const p = new THREE.Vector3(); E.root.getWorldPosition(p); B.steam.puff(p.x, p.y - 3, p.z, 10, 1.6, [0, 1.6, 0]); sfx('hiss'); setTimeout(() => sfx('thunk'), 200); }

// ---- the lever, drawn over its housing: a yellow handle in a slot with three notches ---------------------------------------------------------------------
export const NOTCH = ['full', 'low', 'stop'];
export function makeLever(words, onMove) {
  const box = el('div', 'ef-lever'); box.dataset.ef = 'lever'; box.dataset.instructTry = '';
  box.innerHTML = `<div class="ef-track"></div>${NOTCH.map((n, i) => `<button class="ef-notch" type="button" data-ef="notch-${n}" data-instruct-try aria-label="${words[n]}" style="top:${14 + i * 62}px"><i></i></button><span class="ef-nlabel" style="top:${14 + i * 62}px">${words[n]}</span>`).join('')}<button class="ef-handle" type="button" data-ef="handle" data-instruct-try aria-label="${words.lever}"><span></span></button>`;
  const handle = box.querySelector('.ef-handle');
  let pos = 2, enabled = true, drag = null;
  const yOf = (i) => 14 + i * 62 + 29;
  const draw = (y) => { handle.style.top = `${y}px`; };
  const setPos = (i, quiet = false) => { const changed = i !== pos; pos = i; draw(yOf(i)); box.dataset.at = NOTCH[i]; if (changed && !quiet) { sfx('clunk'); onMove(NOTCH[i]); } };
  box.querySelectorAll('.ef-notch').forEach((b, i) => b.addEventListener('click', (e) => { e.stopPropagation(); if (!enabled || drag) return; setPos(i); }));
  handle.addEventListener('pointerdown', (e) => { if (!enabled) return; e.preventDefault(); handle.setPointerCapture(e.pointerId); const r = box.getBoundingClientRect(); drag = { y0: e.clientY, top: r.top, moved: false }; box.dataset.efBusy = ''; handle.classList.add('held'); });
  handle.addEventListener('pointermove', (e) => { if (!drag) return; const y = Math.max(yOf(0), Math.min(yOf(2), e.clientY - drag.top)); if (Math.abs(e.clientY - drag.y0) > 4) drag.moved = true; draw(y);
    const i = Math.round((y - yOf(0)) / 62); if (i !== pos) setPos(i); });
  const up = (e) => { if (!drag) return; const was = drag; drag = null; delete box.dataset.efBusy; handle.classList.remove('held'); draw(yOf(pos)); if (!was.moved) { /* a click on the handle: nothing to do, the notches are clicked */ } };
  handle.addEventListener('pointerup', up); handle.addEventListener('pointercancel', up);
  setPos(2, true);
  return { el: box, handle, get at() { return NOTCH[pos]; }, set(n, quiet = true) { setPos(NOTCH.indexOf(n), quiet); }, enable(v) { enabled = !!v; box.classList.toggle('off', !enabled); },
    // for "Show me": the drawn pointer drags the handle down to a notch, slowly
    async glide(n) { const i = NOTCH.indexOf(n), y0 = yOf(pos), y1 = yOf(i); await tw(0.8, (q) => draw(y0 + (y1 - y0) * ease(q))); setPos(i); },
    notchPt(n) { const b = box.querySelectorAll('.ef-notch')[NOTCH.indexOf(n)].getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
    handlePt() { const b = handle.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; } };
}
