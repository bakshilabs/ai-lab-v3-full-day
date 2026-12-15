// Navigation Malfunction's picture: the simulator cockpit of the shared base (base/rooms.js, 'cockpit') at 12:30 on day two, seen from the
// right-hand seat. The window holds the simulated flight: the Earth's curve, the twelve rings of the path with a faint line through their
// centres, the storm bank of trouble 3 and the side path round it. Zara sits at the left, Tomas leans in through the hatch at the right, and
// Compass sits on the panel in the middle. level.js runs the steps and draws the instrument panel, the switches and the cards over the picture.
// Nothing here writes a sentence: every word comes from level.js (BRIEF.md and ../../WORDS-WRITTEN.md).
import '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, SPEED, cam, view, THREE, tw, ease } from '../../../level-kit/stage.js';
import { buildBase } from '../../base/base.js';
import { mat } from '../../base/mats.js';
import { alive } from '../../base/alive.js';
import { sfx, loop } from '../../base/base-sound.js';
import * as REC from '../../base/record.js';

export { THREE, view, cam, QS, SPEED, tw, ease, sfx };
export const AT = QS.get('at') || '';
const TUNE = (n, d) => (QS.has(n) ? QS.get(n).split(',').map(Number) : d);

// ---- the scene and the base -----------------------------------------------------------------------------------------------------------------
const look0 = (() => { try { return REC.ready('patch') || {}; } catch (e) { return {}; } })();
export const COLOUR = look0.colour || 'teal', PATCH = look0.patch || 'kestrel';
export const s = newScene(40);
export const B = buildBase(s, { room: 'cockpit', hour: 12.5, people: [], colour: COLOUR, patch: PATCH });
export const R = B.room, G = R.group;
B.setTime(12.5); B.setFlags(3, COLOUR);
const room = R.instruments[0].parent.parent;   // the cockpit's own group (the instruments sit on its panel)
// level.js draws the instrument panel's face over the picture (its three instruments, the screen "Where are we?", the fuel gauge, the cards and
// the roll of tape), so the base's small versions of them are hidden here; the panel's body stays
for (const q of R.instruments) q.visible = false; R.whereScreen.root.visible = false; R.fuelGauge.root.visible = false; R.tape.visible = false;
const W = (x, y, z) => { G.updateMatrixWorld(true); return G.localToWorld(new THREE.Vector3(x, y, z)); };

// ---- the design frame: everything over the picture is laid out in a frame of 1280 by 530 (the picture at 1280 by 720), scaled to the picture and
// set on its foot, so that the panel, the switches and the people keep their places at 1280 by 720 and at 1366 by 768 ------------------------------
export const DESIGN = { w: 1280, h: 530 };
export function dsk() { const W0 = view.clientWidth || 1280, H0 = view.clientHeight || 530; return Math.min(W0 / DESIGN.w, H0 / DESIGN.h); }
export function DS(x, y) { const W0 = view.clientWidth || 1280, H0 = view.clientHeight || 530, k = dsk(); return [x * k + (W0 - DESIGN.w * k) / 2, y * k + (H0 - DESIGN.h * k)]; }
// where the brief's things stand in the design frame (see QUESTIONS.md for why the window spans the middle between Zara and Tomas)
export const FRAME = { winTop: 92, winBot: 286, compass: [640, 318], compassR: 62, zaraHead: [168, 70], zaraKnee: 470, tomasHead: [1130, 70], tomasLow: 378 };

// ---- the camera: the child's own eyes in the right-hand seat, looking straight forward; it never moves ---------------------------------------------
// The camera looks level (no tilt, so that the cockpit stands straight). Its lens and a lens shift are worked out from the picture's own size so that
// the window's top and bottom edges land on FRAME.winTop and FRAME.winBot.
const [ex, ey, ez] = TUNE('cam', [0.08, 1.5, 1.5]);
export const EYE = W(ex, ey, ez), LOOK = W(ex, ey, -8);
const WIN_TOP = W(0, 2.56, -1.45), WIN_BOT = W(0, 1.32, -1.45);
export const CAMFIT = { t: 0.6, c: 0, w: 0, h: 0 };
function fitCam(camera) {
  const H0 = view.clientHeight || 530, a = camera.aspect, d = EYE.z - WIN_TOP.z;
  const tTop = (WIN_TOP.y - EYE.y) / d, tBot = (WIN_BOT.y - EYE.y) / d, fT = DS(0, FRAME.winTop)[1] / H0, fB = DS(0, FRAME.winBot)[1] / H0;
  const t = (tTop - tBot) / (2 * (fB - fT)), c = tTop - 2 * t * (0.5 - fT);
  camera.position.copy(EYE); camera.up.set(0, 1, 0); camera.lookAt(LOOK); camera.fov = 2 * Math.atan(t) * 180 / Math.PI;
  camera.setViewOffset(a, 1, 0, -c / (2 * t), a, 1); camera.aspect = a; CAMFIT.t = t; CAMFIT.c = c;
  if (CAMFIT.w !== view.clientWidth || CAMFIT.h !== H0) { CAMFIT.w = view.clientWidth; CAMFIT.h = H0; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); fitFolk(camera); }
}
Object.assign(s, { eye: EYE.toArray(), at: LOOK.toArray(), fov: 60, still: true, camera: fitCam, bloom: +(QS.get('bloom') || 0.38) });

// ---- the people -------------------------------------------------------------------------------------------------------------------------------
export const zara = R.people.zara, tomas = R.people.tomas, compass = B.compass;
// Zara in the left-hand seat in three-quarter view at the left edge; Tomas leaning in at the round hatch at the right edge (BRIEF.md sizes)
const seat = zara.root.parent; seat.position.set(-1.2, 0, 0.15); seat.rotation.y = -0.62;
// Tomas: the base's hatch cannot be seen from the child's seat, so he stands inside the cockpit at the right edge, near the camera, in three-quarter
// view with his tablet, turned towards the panel (QUESTIONS.md)
tomas.root.parent.remove(tomas.root); room.add(tomas.root); tomas.root.position.set(1.45, 0, 0.2); tomas.root.rotation.y = -1.25; tomas.lean(0).pose('hold');
compass.root.position.set(0.08, 1.1, -1.28);
// Each thing is fitted by calculation to its place in the design frame: its size from two points (the top of the head and the knee or the belt),
// then its place from the top of the head, a few times over. The camera looks along -z, so the picture's right and up are the world's x and y.
const _v = new THREE.Vector3();
function px(camera, v) { const q = v.clone().project(camera); return [(q.x + 1) / 2 * view.clientWidth, (1 - q.y) / 2 * view.clientHeight]; }
function fitThing(camera, grp, topPt, lowPt, want) {
  for (let i = 0; i < 10; i++) {
    grp.updateMatrixWorld(true); let a = px(camera, topPt()), b = px(camera, lowPt());
    if (want.size) { const h = Math.hypot(b[0] - a[0], b[1] - a[1]); if (h > 1) grp.scale.multiplyScalar(Math.max(0.6, Math.min(1.6, want.size / h))); grp.updateMatrixWorld(true); a = px(camera, topPt()); }
    const depth = EYE.z - topPt().z, wpp = 2 * CAMFIT.t * depth / (view.clientHeight || 530);
    grp.position.x += (want.at[0] - a[0]) * wpp; grp.position.y -= (want.at[1] - a[1]) * wpp; }
}
function fitFolk(camera) {
  const k = dsk();
  const zTop = () => zara.head.localToWorld(_v.set(0, 0.64, 0)).clone(), zKnee = () => zara.L.localToWorld(_v.set(0, -0.62, 0.1)).clone();
  fitThing(camera, seat, zTop, zKnee, { at: DS(...FRAME.zaraHead), size: (FRAME.zaraKnee - FRAME.zaraHead[1]) * k });
  const tTop = () => tomas.head.localToWorld(_v.set(0, 0.62, 0)).clone();
  fitThing(camera, tomas.root, tTop, tTop, { at: DS(...FRAME.tomasHead) });
  const cLow = () => compass.root.localToWorld(_v.set(0, -0.3, 0.06)).clone();
  fitThing(camera, compass.root, () => compass.root.localToWorld(_v.set(0, 0, 0.06)).clone(), cLow, { at: DS(...FRAME.compass), size: FRAME.compassR * k });
}
// the light: blue, from the window and the instruments, so that both faces are lit from in front and can be read (the base's lamp beside Zara is
// turned down, because it made her pale suit glow)
room.traverse((o) => { if (o.isPointLight) o.intensity *= 0.55; });
const faceL = new THREE.PointLight('#bcd6ff', 3.2, 6, 1.6); faceL.position.set(-0.2, 1.9, -1.0); room.add(faceL);
const faceR = new THREE.PointLight('#bcd6ff', 2.2, 5, 1.6); faceR.position.set(0.9, 1.9, -0.2); room.add(faceR);
const panelGlow = new THREE.PointLight('#7fd8ff', 1.6, 4, 1.6); panelGlow.position.set(0.05, 0.95, -0.6); room.add(panelGlow);
export const at3 = { zaraHead: () => { const v = new THREE.Vector3(); zara.head.getWorldPosition(v); v.y += 0.32; return v; },
  tomasHead: () => { const v = new THREE.Vector3(); tomas.head.getWorldPosition(v); v.y += 0.3; return v; },
  compass: () => { const v = new THREE.Vector3(); compass.root.getWorldPosition(v); return v; } };

// ---- the simulated flight -----------------------------------------------------------------------------------------------------------------------
// The rocket's progress is `F.prog`: 0 at the start, i when ring i passes round the window. The rocket's sideways place is `F.x` in ring-widths
// (positive to the right); the whole line of rings slides the other way in the window. A ring-width in the picture is the rings' own radius.
export const F = { prog: 0, x: 0, wobble: 0, storm: 0, side: false, stations: null, earth: 0 };
const RW = 1.7, ringList = R.ringList, rings = R.rings; rings.position.set(0, 0, 0);
const WIN = W(0, 1.94, -1.45);   // the middle of the window
const dir = WIN.clone().sub(EYE).normalize();
const toG = (v) => G.worldToLocal(v.clone());
// the distance of a ring that is j rings ahead: the next ring sits well inside the window; the twelve lead away and upward
const D = (j) => (j <= 1 ? 1.0 + 7.4 * j : 8.4 + 5.0 * (j - 1));
function stationPos(j, lateral) { const p = EYE.clone().addScaledVector(dir, D(j)); p.y += Math.max(0, j - 1) * 0.42; p.x += lateral * RW; return toG(p); }
// four extra rings for the side path round the storm (made like the base's rings)
const sideRings = [0, 1, 2, 3].map((i) => { const q = ringList[0].clone(true); q.children.forEach((c) => { if (c.material && c.material.map) { c.visible = false; } }); rings.add(q); q.visible = false; return q; });
// the faint line through the centres of the rings
const lineG = new THREE.BufferGeometry(); const LINE_N = 16; lineG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(LINE_N * 3), 3));
const pathLine = new THREE.Line(lineG, new THREE.LineBasicMaterial({ color: new THREE.Color('#8ff0e0').multiplyScalar(1.2), transparent: true, opacity: 0.45, fog: false, depthWrite: false })); G.add(pathLine); pathLine.frustumCulled = false;
// the storm bank across rings 8 and 9: dark blue-grey cloud, with a slow flicker of light inside it (never brighter than twice a second)
const storm = new THREE.Group(); G.add(storm); storm.visible = false; const stormM = new THREE.MeshStandardMaterial({ color: '#4a5878', roughness: 1, transparent: true, opacity: 0, depthWrite: false, fog: false, emissive: '#1c2640' });
for (let i = 0; i < 26; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(1.3 + Math.random() * 1.6, 14, 10), stormM); b.position.set((Math.random() - 0.5) * 7.5, (Math.random() - 0.35) * 4.2, (Math.random() - 0.5) * 9); b.scale.y = 0.7; storm.add(b); }
const stormLight = new THREE.PointLight('#dfe8ff', 0, 30, 1.2); storm.add(stormLight);
// the side path's offsets, in ring-widths to the right, for the stations after ring 7 (the four extra rings), then back to the centre for 10 to 12
const SIDE = [1.6, 2.8, 2.8, 1.6];
export function plainStations() { return Array.from({ length: 12 }, (_, i) => ({ ring: i + 1, side: 0 })); }
export function sideStations() { const st = []; for (let i = 1; i <= 7; i++) st.push({ ring: i, side: 0 }); SIDE.forEach((k, i) => st.push({ ring: 0, extra: i, side: k })); for (let i = 10; i <= 12; i++) st.push({ ring: i, side: 0 }); return st; }
F.stations = plainStations();
const earth = (() => { let e = null; G.traverse((o) => { if (!e && o.isMesh && o.geometry && o.geometry.parameters && o.geometry.parameters.radius === 60) e = o; }); return e; })();
const halo = (() => { let e = null; G.traverse((o) => { if (!e && o.isMesh && o.geometry && o.geometry.parameters && o.geometry.parameters.radius === 61.5) e = o; }); return e; })();
const earthY0 = earth ? earth.position.y : 0;
function drawFlight(t) {
  const st = F.stations, n = st.length, rx = F.x + F.wobble; const pts = [];
  for (const q of ringList) q.visible = false; for (const q of sideRings) q.visible = false;
  // where the rocket is along the stations: the side path bends the rocket's own line as well, so that the next ring stays ahead
  const sideAt = (p) => { const i = Math.floor(p), f = p - i; const a = i >= 1 && i <= n ? st[i - 1].side : 0, b = i + 1 <= n ? st[i].side : 0; return a + (b - a) * ease(Math.max(0, Math.min(1, f))); };
  const me = F.side ? sideAt(F.prog) : 0;
  for (let k = 0; k < n; k++) { const S0 = st[k], j = (k + 1) - F.prog; if (j < 0.3 || j > 12.5) continue;   // a ring is gone once it reaches the window
    const q = S0.ring ? ringList[S0.ring - 1] : sideRings[S0.extra]; q.visible = true; const lat = S0.side - me - rx; q.position.copy(stationPos(j, lat)); q.lookAt(toG(EYE).add(new THREE.Vector3(0, 0, 0))); q.rotation.set(0, 0, 0);
    const near = Math.max(0, Math.min(1, j / 0.6)); q.children.forEach((c) => { if (c.material && 'opacity' in c.material) { c.material.transparent = true; } }); q.scale.setScalar(1); q.userData.near = near;
    pts.push(q.position.clone()); }
  // rings 8 and 9 on the side path stay inside the storm, dim
  if (F.side) for (const r of [8, 9]) { const q = ringList[r - 1], j = r - F.prog; if (j < 0.3) continue; q.visible = true; q.position.copy(stationPos(j, -me - rx)); q.rotation.set(0, 0, 0); }
  // the line through the centres
  const a = lineG.attributes.position.array; for (let i = 0; i < LINE_N; i++) { const p = pts[Math.min(i, pts.length - 1)] || new THREE.Vector3(0, -99, 0); a[i * 3] = p.x; a[i * 3 + 1] = p.y; a[i * 3 + 2] = p.z; } lineG.attributes.position.needsUpdate = true; pathLine.visible = pts.length > 1;
  // the storm bank over stations 8 and 9 of the planned route
  storm.visible = F.storm > 0.01; if (storm.visible) { const j = 8.5 - F.prog; storm.position.copy(stationPos(Math.max(0.6, j), -me - rx)); stormM.opacity = 0.92 * F.storm * Math.max(0, Math.min(1, (j - 1.2) / 1.2)); storm.visible = stormM.opacity > 0.01; stormLight.intensity = F.storm * (Math.sin(t * 2.6) > 0.96 ? 40 : 0); }
  // the Earth's curve sinks slowly as the rocket climbs
  if (earth) { earth.position.y = earthY0 - F.earth * 0.6; if (halo) halo.position.y = earth.position.y; }
}

// ---- sound: the low hum of the simulator --------------------------------------------------------------------------------------------------------
const loops = {}; export function hum(name, v, sec = 1) { let L = loops[name]; if (!L || L.pending) { L = loops[name] = loop(name); } L.level(v, sec); }

// ---- the tick -----------------------------------------------------------------------------------------------------------------------------------
export const tickers = [];
let T0 = 0, frames = 0;
export const A = alive(B, { camera: cam, canvas: document.getElementById('c'), busy: () => !!document.querySelector('[data-nm-busy]') });
export const PAUSE = { on: false };
s.tick = (t, dt) => {
  if (!PAUSE.on) { T0 += dt; B.tick(T0, dt); A.tick(dt); }
  drawFlight(T0);
  for (const f of tickers) f(t, PAUSE.on ? 0 : dt);
  for (const tr of tracked) place(tr);
  if (++frames === 30) window.ready = true;
};
export function go() { setScene(s); start(); }

// ---- the layer over the picture ------------------------------------------------------------------------------------------------------------------
export const layer = document.createElement('div'); layer.className = 'nm-layer'; view.append(layer);
let tracked = [];
export function scr(p) { if (!p) return null; const v = p.clone().project(cam); if (v.z > 1 || v.z < -1) return null; return [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight]; }
export function track(el, where, dx = 0, dy = 0, into = layer) { const t = { el, where, dx, dy }; tracked.push(t); if (!el.parentNode) into.append(el); place(t); return el; }
export function untrack(el) { tracked = tracked.filter((t) => t.el !== el); el.remove(); }
function place(t) { const w0 = typeof t.where === 'function' ? t.where() : t.where; const q = Array.isArray(w0) ? w0 : scr(w0); if (!q) { t.el.style.display = 'none'; return; } t.el.style.display = ''; t.el.style.left = `${q[0] + t.dx}px`; t.el.style.top = `${q[1] + t.dy}px`; }
export const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
// for checking the framing while building: where the people and Compass stand in the picture
export function probe() { const p = (v) => scr(v) && scr(v).map(Math.round); const zh = new THREE.Vector3(), zk = new THREE.Vector3(), th = new THREE.Vector3(), tf = new THREE.Vector3();
  zara.head.getWorldPosition(zh); zh.y += 0.3; zara.L.getWorldPosition(zk); tomas.head.getWorldPosition(th); th.y += 0.3; tomas.root.getWorldPosition(tf);
  const c = new THREE.Vector3(); compass.root.getWorldPosition(c); const cr = c.clone(); cr.x += 0.3 * compass.root.scale.x;
  return { view: [view.clientWidth, view.clientHeight], zaraHead: p(zh), zaraKnee: p(zk), tomasHead: p(th), tomasFoot: p(tf), compass: p(c), compassEdge: p(cr),
    winTL: p(W(-1.62, 2.56, -1.45)), winBR: p(W(1.62, 1.32, -1.45)), panelTop: p(W(0, 1.0, -1.25)) }; }
