// The opening of Festival Frenzy, "A guide that knows nobody" (levels/0-opening/BRIEF.md), built on the shared world files (../../../world/), the
// world map of ../../../city-streets/journey/world.js, the shared festival ground (../../ground/) and the level kit.
// Two scenes: the world map with the balloon's flight (made only on the title screen, the map and the flight), and the gate at 14:30, which is built
// once, when the balloon lands, and never behind the title screen or the map. Every sentence comes from the brief or ../../WORDS-WRITTEN.md (W1),
// in words.js. ?at=<name> opens one step (title, map, flight, arrive-1, arrive-2, tip, jars, emblem, gate, visitors, same, result, end);
// ?speed=N plays the animations faster, for checking only; ?next=<words> names the last button inside the joined game.
import { says, setTray, btn, setPlace, showTitle } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, QS, cam, view, canvas, renderer, plate, drawSky, tw, wait, SPEED } from '../../../level-kit/stage.js';
import { beep, jingle } from '../../../level-kit/sound.js';
import { pages, hold, point } from '../../../instruct/instruct.js';
import { glass } from '../../../discovery/discovery.js';
import { briefing } from '../../../explorer/briefing.js';
import { REWARDS } from '../../game/rewards-data.js';
import { buildWorld } from '../../../city-streets/journey/world.js';
import { worldState } from '../../../world/state.js';
import { chapterSigns, MAP2, SIGN_AT2 } from '../../../world/signs2.js';
import { arrive as arriveMap, mapLook } from '../../../world/arrive.js';
import { titleBeat } from '../../../world/title.js';
import { DISCOVERIES } from '../../ground/discoveries.js';
import { buildGround } from '../../ground/ground.js';
import { CAMERAS, KINDS, KIND } from '../../ground/layout.js';
import { named, dog } from '../../ground/folk.js';
import { tipBot } from '../../ground/tipbot.js';
import { performer } from '../../ground/acts.js';
import { crowdPlan, buildCrowd } from '../../ground/crowd.js';
import { makeAlive, aliveLabel } from '../../ground/alive.js';
import { snd, ambience } from '../../ground/fest-sound.js';
import { readField, writeField } from '../../ground/record.js';
import { emblemSvg } from '../../ground/signs.js';
import { emblemTex } from '../../ground/tipbot.js';
import { M, cyl, group } from '../../ground/mats.js';
import { W, SMILES, FEEL, EMBLEMS } from './words.js';
import { OFF, HALL, GARDEN, PATH, TIMES, path, flightCam } from './route.js';
import { balloon as makeBalloon, florence as makeFlorence, envelopeMat } from './balloon.js';

const PART = 'opening', AT_ = QS.get('at'), NEXT = QS.get('next'), FRAMED = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const STEPS = ['title', 'map', 'flight', 'arrive-1', 'arrive-2', 'tip', 'jars', 'emblem', 'gate', 'visitors', 'same', 'result', 'end'];
const FLIGHT_KEY = 'festival.flight.seen';
const store = { get(k) { try { return localStorage.getItem(k) === '1'; } catch (e) { return false; } }, set(k) { try { localStorage.setItem(k, '1'); } catch (e) { /* the level still plays */ } } };
// the title screen shows on a new game only: once the flight has been seen, the level opens on the world map and offers "Skip the flight"
const at = STEPS.includes(AT_) ? AT_ : (store.get(FLIGHT_KEY) ? 'map' : 'title'), JOURNEY = ['title', 'map', 'flight'].includes(at);
setPlace({ number: 7, town: 'Festival Frenzy', level: 'A guide that knows nobody', label: '' });
document.getElementById('label').hidden = true;

// ---- the state, the counts and what the play script reads --------------------------------------------------------------------------------------
const ST = { step: at, phase: 'boot', busy: false, emblem: null, flown: false, visitor: -1, round: false, gateBuilt: false, skipped: false };
const C = { moveOn: 0, decisions: 0, pages: 0, actions: 0, longestWait: 0, firstAction: null, journey: 0 };
let waitFrom = null, pagesLeftAt = null;
const busyFrom = () => { if (waitFrom === null) waitFrom = performance.now(); ST.busy = true; };
const readyAgain = () => { ST.busy = false; if (waitFrom !== null) { C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - waitFrom) / 100) / 10); waitFrom = null; } };
const firstActed = () => { if (C.firstAction === null) C.firstAction = pagesLeftAt === null ? 0 : Math.round((performance.now() - pagesLeftAt) / 100) / 10; };
const setStep = (n) => { ST.step = n; document.body.dataset.step = n; };
document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('[data-instruct]')) C.pages++; }, true);
const tell = (what) => { try { if (FRAMED) window.parent.postMessage({ festivalFrenzy: what, part: PART }, '*'); } catch (e) { /* played by itself */ } };
const sayNow = (p) => says([].concat(p).filter(Boolean));

// ---- the layer over the picture ------------------------------------------------------------------------------------------------------------------
const ov = document.createElement('div'); ov.id = 'ov'; view.append(ov);
const el = (tag, cls, html = '', parent = ov) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; if (parent) parent.append(e); return e; };
const told = (text, cls = '', parent = ov) => { const e = el('div', `told ${cls}`, '', parent); e.textContent = text; aliveLabel(e); return e; };
// a yellow thing that is pressable but still: no turning outline and no shine. Only the most likely next press has the outline (setNext)
const still = (b) => { b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.dataset.pressShine = 'no'; b.dataset.pressRing = 'no'; b.classList.remove('next'); return b; };
let nextEl = null;
function setNext(b) { if (nextEl === b) return; if (nextEl) still(nextEl); nextEl = b || null; if (b) { delete b.dataset.pressOwn; delete b.dataset.press; delete b.dataset.pressShine; delete b.dataset.pressRing; b.classList.add('next'); } }
const sp = () => { const e = document.createElement('span'); e.className = 'act-sp'; return e; };
const fadeEl = el('div', 'fade');
// a clear button laid over a person or a thing in the picture: it takes the click and carries the turning outline; the yellow is the plate or ring in the picture
const zone = (label, fn) => { const b = el('button', 'zone'); b.type = 'button'; b.setAttribute('aria-label', label); b.hidden = true; still(b); b.dataset.pressShine = 'no'; b.onclick = (e) => { e.stopPropagation(); fn(); }; return b; };

// ---- helpers ---------------------------------------------------------------------------------------------------------------------------------------
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, mix3 = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); }, ease = (k) => k * k * (3 - 2 * k);
const V = new THREE.Vector3(), BX = new THREE.Box3();
const scr = (p) => { V.copy(p).project(cam); return [(V.x + 1) / 2 * view.clientWidth, (1 - V.y) / 2 * view.clientHeight, V.z]; };
const boxPx = (obj) => { BX.setFromObject(obj); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const x of [BX.min.x, BX.max.x]) for (const y of [BX.min.y, BX.max.y]) for (const z of [BX.min.z, BX.max.z]) { const [a, b] = scr(new THREE.Vector3(x, y, z)); x0 = Math.min(x0, a); y0 = Math.min(y0, b); x1 = Math.max(x1, a); y1 = Math.max(y1, b); }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 }; };
const pageXY = ([x, y]) => { const r = view.getBoundingClientRect(); return { x: Math.round(r.left + x), y: Math.round(r.top + y) }; };
const mid = (e) => { if (!e || e.hidden || e.closest('[hidden]')) return null; const r = e.getBoundingClientRect(); return r.width ? { x: Math.round(r.left + r.width / 2), y: Math.round(r.top + r.height / 2) } : null; };

// =====================================================================================================================================================
// THE JOURNEY: the title screen, the world map, the dive and the flight
// =====================================================================================================================================================
const shift = (p) => [p[0] + OFF[0], p[1], p[2] + OFF[1]];
const MAPV = { eye: shift(MAP2.eye), at: shift(MAP2.at), fov: MAP2.fov };
let sm = null, wg = null, world = null, WS = null, signs = {}, dest = null, arr = null, title = null, arrived = false, bal = null, flo = null, chap = null;
const TOKEN = 3;
// the light of the flight: the map's day, then night, dawn and a bright afternoon (DIRECTION.md section 6, item 3)
const LK = [
  { sky: ['#7fbff0', '#afd8f3', '#dff1f7'], sun: '#fff1d6', sunI: 2.9, hemi: '#e2ecff', hemiI: 1.35, fog: '#dff1f7' },
  { sky: ['#0c1232', '#222e66', '#4f5a96'], sun: '#8a9cff', sunI: 0.55, hemi: '#5a6aa8', hemiI: 0.55, fog: '#28336a' },
  { sky: ['#34508f', '#d99aa8', '#ffd39a'], sun: '#ffb07a', sunI: 1.9, hemi: '#f0c4b8', hemiI: 0.95, fog: '#f2c4a6' },
  { sky: ['#3f93e0', '#9fd0f2', '#ffe9c6'], sun: '#fff1d6', sunI: 3.0, hemi: '#e2ecff', hemiI: 1.4, fog: '#e6eef2' }];
const ca = new THREE.Color(), cb = new THREE.Color();
const cmix = (a, b, k) => '#' + ca.set(a).lerp(cb.set(b), k).getHexString();
let lastLight = -1;
function light(k) { if (!sm || Math.abs(k - lastLight) < 0.01) return; lastLight = k; const i = Math.min(2, Math.floor(k)), f = k - i, A = LK[i], B = LK[i + 1];
  sm.sun.color.set(cmix(A.sun, B.sun, f)); sm.sun.intensity = lerp(A.sunI, B.sunI, f); sm.hemi.color.set(cmix(A.hemi, B.hemi, f)); sm.hemi.intensity = lerp(A.hemiI, B.hemiI, f);
  if (sm.scene.fog) sm.scene.fog.color.set(cmix(A.fog, B.fog, f)); const sky = A.sky.map((c, n) => cmix(c, B.sky[n], f)); drawSky(0, 0, [sky, sky, sky]); }
function sunAround(cx, cz, half) { const d = new THREE.Vector3(...mapLook(null).sun).normalize(), sc = sm.sun.shadow.camera;
  sm.sun.target.position.set(cx, 0, cz); sm.sun.target.updateMatrixWorld(); sm.sun.position.set(cx + d.x * 160, d.y * 160, cz + d.z * 160);
  if (Math.abs(sc.right - half) > 0.5) { Object.assign(sc, { left: -half, right: half, top: half, bottom: -half, near: 1, far: 400 }); sc.updateProjectionMatrix(); } }

if (JOURNEY) {
  sm = newScene(330, mapLook(null)); Object.assign(sm, { still: true, minAspect: 1.7 }); mapLook(sm, { drawSky }); cam.far = 2400;
  wg = new THREE.Group(); wg.position.set(OFF[0], 0, OFF[1]); sm.g.add(wg);
  WS = worldState('fest');
  world = buildWorld(wg, { done: WS.done, streets: true });
  const AT2 = Object.fromEntries(Object.entries(SIGN_AT2).map(([id, p]) => [id, shift(p)]));
  ({ signs, dest } = chapterSigns({ s: sm, plate, state: WS, at: AT2 }));
  if (dest) dest.el.onclick = () => setOff();
  Object.assign(sm, MAPV);
  { const c = sm.sun.shadow.camera, half = 360, k = half / 62, x = -170 + OFF[0], z = 30 + OFF[1], d = mapLook(null).sun; sm.sun.target.position.set(x, 0, z); sm.sun.position.set(x + d[0] * k, d[1] * k, z + d[2] * k); Object.assign(c, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75, near: 1, far: 200 * k }); c.updateProjectionMatrix(); }
  // the balloon waits on the roof of the Grid Hall in Power City, at a size that can be seen from the height of the map; it is not pressable
  bal = makeBalloon(sm.g); bal.root.position.set(HALL[0], HALL[1], HALL[2]); bal.scale(TOKEN);
  // ?flo=dx_dz_height (address only) moves Florence from her garden by dx, dz and gives her a height, for trying where she can be seen from the balloon
  { const q = (new URLSearchParams(location.search).get('flo') || '').split(/[,_]/).map(Number), ok = q.length === 3 && q.every(isFinite); flo = makeFlorence(sm.g, ok ? [GARDEN[0] + q[0], GARDEN[1], GARDEN[2] + q[1]] : GARDEN, ok ? q[2] : 12); }
  chap = told(W.chapter, 'chap'); chap.hidden = true;
}

// ---- the dive, the flight and the landing, all driven from the scene's tick (a change of scene stops the kit's tweens) ------------------------------
let jT = -1, going = false, lastT = 0, burnT = 0, sayHalf = 0;
const T_FLY = TIMES.dive, T_END = T_FLY + TIMES.flight;
function setOff() { if (going || (title && !title.gone) || ST.phase !== 'map') return; if (arr && !arr.over) arr.finish(); going = true; C.moveOn++; firstActed();
  setStep('flight'); ST.phase = 'flight'; ST.flightT0 = performance.now(); if (dest) dest.el.classList.remove('tap'); for (const p of Object.values(signs)) p.hide = true; chap.hidden = true;
  snd.whoosh(); jT = 0; sayHalf = 1; sayNow([W.flight1]); setTray(store.get(FLIGHT_KEY) ? [skipBtn()] : [sp()]); }
function skipBtn() { const b = still(btn(W.skipFlight, 'sun small skip', () => skipFlight())); return b; }
const FU = new URLSearchParams(location.search).get('fu');   // ?fu=0.4 (address only) holds the flight at that part of its way, for a still picture
function flightStep(dt) { jT += dt * SPEED; if (FU !== null && isFinite(+FU)) jT = T_FLY + (+FU) * TIMES.flight; const t = jT, C0 = flightCam(0);
  if (t < T_FLY) { const k = t / TIMES.dive, e = smooth(k); sm.eye = mix3(MAPV.eye, C0.eye, e); sm.at = mix3(MAPV.at, C0.at, smooth(clamp(k * 1.25))); sm.fov = lerp(MAPV.fov, C0.fov, e);
    bal.scale(lerp(TOKEN, 1, smooth(clamp((k - 0.15) / 0.85)))); cam.near = lerp(4, 0.5, e); light(e); sunAround(lerp(MAPV.at[0], HALL[0], e), lerp(MAPV.at[2], HALL[2], e), lerp(330, 70, e)); }
  else if (t < T_END) { const u = clamp((t - T_FLY) / TIMES.flight), F = flightCam(u); bal.scale(1); bal.root.position.set(F.p.x, F.y, F.p.z); bal.root.rotation.y = F.camH;
    sm.eye = F.eye; sm.at = F.at; sm.fov = F.fov; cam.near = 0.5; light(1 + 2 * smooth(clamp((u - 0.05) / 0.85))); sunAround(F.p.x, F.p.z, 70);
    if (u >= 0.5 && sayHalf === 1) { sayHalf = 2; sayNow([W.flight2]); }
    burnT -= dt; if (burnT <= 0 && u < 0.2) { burnT = 1.6; snd.whoosh(); } bal.lift = u < 0.16 ? 1 : 0; }
  else { going = false; jT = -1; C.journey = Math.round((performance.now() - ST.flightT0) / 100) / 10; store.set(FLIGHT_KEY); land(); } }
function skipFlight() { if (ST.phase !== 'flight') return; C.moveOn++; ST.skipped = true; going = false; jT = -1; store.set(FLIGHT_KEY); land(); }

// =====================================================================================================================================================
// THE GATE: the shared ground at 14:30, Marlo, Tip, Crumbs, the three visitors, the rope and the pole of flags
// =====================================================================================================================================================
const CAM0 = { eye: CAMERAS.opening.eye.slice(), at: CAMERAS.opening.at.slice(), fov: CAMERAS.opening.fov };
// the same camera turned 15 degrees to the left, so that the middle of the gate comes towards the middle of the picture (step 4)
const CAM1 = (() => { const e = CAM0.eye, d = [CAM0.at[0] - e[0], CAM0.at[2] - e[2]], a = -15 * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return { eye: e.slice(), at: [e[0] + d[0] * c - d[1] * s, CAM0.at[1], e[2] + d[0] * s + d[1] * c], fov: CAM0.fov }; })();
// a place on the ground seen from camera C: d units ahead and deg degrees to the right of the middle of the picture
const basis = (Cm) => { const f = new THREE.Vector3(Cm.at[0] - Cm.eye[0], 0, Cm.at[2] - Cm.eye[2]).normalize(); return { f, r: new THREE.Vector3(-f.z, 0, f.x) }; };
const spotIn = (Cm, d, deg) => { const { f, r } = basis(Cm), s = d * Math.tan(deg * Math.PI / 180); return [Cm.eye[0] + f.x * d + r.x * s, Cm.eye[2] + f.z * d + r.z * s]; };
const toward = (q, p) => Math.atan2(p[0] - q[0], p[1] - q[1]);
const EYE2 = [CAM0.eye[0], CAM0.eye[2]];
const P = {
  marlo0: spotIn(CAM0, 3.5, -23), tip: spotIn(CAM0, 3.6, 3), crumbs0: spotIn(CAM0, 3.1, -12), marloIn: spotIn(CAM0, 3.6, 58),
  marlo1: spotIn(CAM1, 4.3, -10), crumbs1: spotIn(CAM1, 3.0, 30), plate: spotIn(CAM1, 3.6, 0), behind: spotIn(CAM1, 5.2, -4),
  queue: { ines: spotIn(CAM1, 4.0, -40), tariq: spotIn(CAM1, 3.6, -33.5), wren: spotIn(CAM1, 3.4, -27.5), bo: spotIn(CAM1, 3.4, -22) },
  enter: { ines: spotIn(CAM1, 4.3, -62), tariq: spotIn(CAM1, 3.9, -60), wren: spotIn(CAM1, 3.7, -58), bo: spotIn(CAM1, 3.6, -57) },
  postL: spotIn(CAM1, 2.9, -45), postR: spotIn(CAM1, 2.9, -16),
};
const ORDER = ['ines', 'tariq', 'wren'];
let sg = null, ground = null, R = null, F = {}, tip = null, crumbs = null, crowd = null, alive = null, rope = null, ring = null, tipPlate = null, visPlate = null, drummer = null, ropeShadow = null, dropRope = null, landShadow = null;
const moving = [];
const plateMat = () => M('#ffdf3d', { emissive: ['#ffdf3d', 0.12] });
let TEX = {}, PLAIN = null;
function buildGate() {
  if (ST.gateBuilt) return; ST.gateBuilt = true;
  sg = newScene(40, { haze: 0 }); Object.assign(sg, { still: true, minAspect: 1.7, eye: CAM0.eye.slice(), at: CAM0.at.slice(), fov: CAM0.fov });
  ground = buildGround(sg, { hour: CAMERAS.opening.hour, emblem: null }); R = ground.root;
  // the flags' cloth for each emblem, taken from the ground's own flag texture; every flag then goes back to plain cream
  PLAIN = ground.flags[0].mat.map; for (const n of EMBLEMS) { ground.setEmblem(n); TEX[n] = ground.flags[0].mat.map; } for (const f of ground.flags) { f.mat.map = PLAIN; f.mat.needsUpdate = true; }
  // the tied balloon at the gate is the balloon that flew the child here, so it has the same coral and teal cloth
  ground.basket.traverse((m) => { if (m.isMesh && m.geometry && ((m.geometry.type === 'SphereGeometry' && Math.abs(m.geometry.parameters.radius - 4.2) < 0.01) || (m.geometry.type === 'CylinderGeometry' && Math.abs(m.geometry.parameters.radiusTop - 1.2) < 0.01))) m.material = envelopeMat(); });
  const put = (p, [x, z], a) => { p.at(x, 0, z); p.face(a ?? toward([x, z], EYE2)); moving.push(p); return p; };
  F.marlo = put(named(R, 'marlo'), P.marlo0, toward(P.marlo0, EYE2) + 0.25); F.marlo.look(CAM0.eye);
  tip = tipBot(R, { emblem: null, jars: {} }); tip.at(P.tip[0], 0, P.tip[1]); tip.face(toward(P.tip, EYE2)); moving.push(tip);
  crumbs = dog(R); crumbs.at(P.crumbs0[0], 0, P.crumbs0[1]); crumbs.face(toward(P.crumbs0, EYE2) + 0.6); moving.push(crumbs);
  for (const n of ['ines', 'tariq', 'wren', 'bo']) { F[n] = named(R, n); F[n].root.visible = false; F[n].at(P.enter[n][0], 0, P.enter[n][1]); moving.push(F[n]); }
  F.ines.feel('smile'); F.tariq.feel('grin'); F.wren.feel('smile');
  // the Brass Badgers wait behind the Main Stage's curtain until step 6
  F.badgers = ['badger1', 'badger2', 'badger3', 'badger4'].map((n, i) => { const b = named(R, n); b.at(-2.4 + i * 1.6, 1.3, -18.9); b.face(0); b.pose('holdBoth'); moving.push(b); return b; });
  // the drummer who climbs onto the Taster Turntable in step 7
  drummer = performer(R, 'drum'); const tt = ground.turntable.g.position; drummer.g.position.set(tt.x + 0.4, 0, tt.z + 3.4); drummer.g.rotation.y = 0.9; drummer.g.visible = false; moving.push(drummer);
  // the yellow plate under Tip (step 1, and again from step 6, when a click on Tip opens the round picture again) and the visitors' plate beside Tip
  tipPlate = cyl(R, P.tip[0], 0.03, P.tip[1], 0.55, 0.57, 0.06, plateMat(), 32); tipPlate.visible = false;
  visPlate = cyl(R, P.plate[0], 0.03, P.plate[1], 0.45, 0.47, 0.06, plateMat(), 32); visPlate.visible = false;
  // the rope between two posts in front of the waiting visitors; the post at the right carries a yellow ring
  rope = group(R); rope.visible = false; const post = (p) => { const g2 = group(rope, p[0], 0, p[1]); cyl(g2, 0, 0.5, 0, 0.06, 0.08, 1.0, M('#b48a4a'), 10); cyl(g2, 0, 0.04, 0, 0.2, 0.22, 0.08, M('#6a5a4a'), 16); const k = cyl(g2, 0, 1.03, 0, 0.09, 0.09, 0.08, M('#c9a26a'), 12); return g2; };
  const pl = post(P.postL), pr = post(P.postR); rope.userData.pr = pr;
  ring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.05, 10, 28), plateMat()); ring.position.set(P.postR[0], 0.9, P.postR[1]); ring.rotation.x = Math.PI / 2; rope.add(ring); ring.position.set(0, 0.9, 0); pr.add(ring);
  const a = new THREE.Vector3(P.postL[0], 0.95, P.postL[1]), b = new THREE.Vector3(P.postR[0], 0.95, P.postR[1]);
  const curve = new THREE.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).setY(0.72), b), cord = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.04, 8), M('#b8323a')); cord.castShadow = true; rope.add(cord); rope.userData.cord = cord;
  // the crowd of the afternoon, kept away from the camera
  crowd = buildCrowd(R, crowdPlan(70, { skip: ['tentSpur'] }), { THREE, scale: 1, band: '#3fe0d0', clear: [CAM0.eye[0], CAM0.eye[2], 9] }); moving.push(crowd);
  // the basket's rope that drops into the picture at the landing, and the shadow of the balloon that passes over the ground
  dropRope = cyl(R, 0, 0, 0, 0.035, 0.035, 9, M('#6a4a2a'), 6); dropRope.visible = false;
  landShadow = new THREE.Mesh(new THREE.CircleGeometry(4.6, 40), new THREE.MeshBasicMaterial({ color: '#1d2433', transparent: true, opacity: 0, depthWrite: false })); landShadow.rotation.x = -Math.PI / 2; landShadow.position.y = 0.05; R.add(landShadow);
  // everything answers the mouse
  alive = makeAlive(sg); alive.ground(ground); alive.add(tip, 'tip'); alive.add(F.marlo, 'person'); alive.add(crumbs, 'dog');
  for (const n of ['ines', 'tariq', 'wren', 'bo']) alive.add(F[n], 'visitor'); for (const b of F.badgers) alive.add(b, 'performer', { sound: 'music' });
  sg.tick = (t, dt) => { ground.tick(t, dt); for (const m of moving) if (m.tick) m.tick(t, dt); alive.tick(t, dt); ringPulse(t); if (ST.round) drawRound(t); place(); };
  ground.lookout.clock('14:30');
}
const ringPulse = (t) => { if (document.body.dataset.brief === 'on') { if (ring) ring.scale.setScalar(1); return; } if (ring) ring.scale.setScalar(1 + Math.sin(t * 3) * 0.04); };

// ---- the layer's furniture: zones over Tip, the rope and the visitor; the white ring over the jars; the pole of flags; the round picture -------------
const tipZone = zone('Tip', () => tipClick()), ropeZone = zone('the rope', () => openRope()), visZone = zone('visitor', () => askTip());
const jarRing = el('div', 'jarring'); jarRing.hidden = true;
const suggests = told(W.suggests, 'suggests'); suggests.hidden = true; suggests.style.pointerEvents = 'none';
const pole = el('div', 'pole'); pole.hidden = true; el('div', 'bar', '', pole); const flagRow = el('div', 'flags', '', pole);
const flagBtns = EMBLEMS.map((n) => { const b = el('button', 'flagpick', `<span class="cloth">${emblemSvg(n, 62)}</span><span class="nm">${W.names[n]}</span>`, flagRow); b.type = 'button'; b.dataset.emblem = n; b.setAttribute('aria-label', W.names[n]); still(b);
  b.onclick = (e) => { e.stopPropagation(); chooseFlag(n); }; b.onpointerenter = () => { snd.flutter(true); }; return b; });
const round = el('div', 'round'); round.hidden = true; const roundCv = el('canvas', '', '', round); roundCv.width = roundCv.height = 600;
const counts = el('div', 'counts'); counts.hidden = true; const countEls = W.counts.map((c) => told(c, 'count', counts));
const flyBtn = btn(W.fly, 'sun', () => fly());

// ---- placing the layer over the picture, every picture -----------------------------------------------------------------------------------------------
function cover(b, obj, pad = 8, minW = 70) { if (b.hidden || !obj) return; const x = boxPx(obj), w = Math.max(minW, x.w + pad * 2), h = x.h + pad * 2; Object.assign(b.style, { left: `${x.cx - w / 2}px`, top: `${x.y - pad}px`, width: `${w}px`, height: `${h}px` }); }
function place() { if (!ground) return;
  cover(tipZone, tip.root, 6); cover(visZone, ST.visitor >= 0 ? F[ORDER[ST.visitor]].root : null, 6);
  if (!ropeZone.hidden) { const p = rope.userData.pr, b = boxPx(p), w = Math.max(76, b.w + 40), h = Math.max(110, b.h + 24); Object.assign(ropeZone.style, { left: `${b.cx - w / 2}px`, top: `${b.y - 14}px`, width: `${w}px`, height: `${h}px` }); }
  if (!suggests.hidden) { const b = boxPx(tip.root); suggests.style.left = `${b.cx - suggests.offsetWidth / 2}px`; suggests.style.top = `${Math.max(8, b.y - suggests.offsetHeight - 10)}px`; }
  if (!pole.hidden) layoutPole(); }
// the pole of four flags stands at the right of the picture, clear of Tip and of Marlo (QUESTIONS.md, the opening's items)
function layoutPole() { const t = boxPx(tip.root), w = view.clientWidth, left = w - 16 - pole.offsetWidth; void t; pole.style.left = `${left}px`; pole.style.top = '18px'; }

// ---- the round picture of step 6, drawn by a second camera at the front of the Main Stage -------------------------------------------------------------
const c2 = new THREE.PerspectiveCamera(50, 1, 0.2, 300); let roundT = 0;
const RC = { eye: [0.05, 1.6, -12.2], at: [0.05, 1.62, -17] };
function drawRound(t) { if (t - roundT < 0.09) return; roundT = t; const W2 = canvas.width, H2 = canvas.height; c2.aspect = W2 / H2; c2.updateProjectionMatrix(); c2.position.set(...RC.eye); c2.lookAt(...RC.at); c2.updateMatrixWorld();
  try { renderer.setRenderTarget(null); renderer.render(sg.scene, c2); const x = roundCv.getContext('2d'), s = Math.min(W2, H2); x.drawImage(canvas, (W2 - s) / 2, (H2 - s) / 2, s, s, 0, 0, roundCv.width, roundCv.height); } catch (e) { /* the round stays as it was */ } }
// the heights of the three faces in the round picture, in pixels of its 300-pixel circle (for the play script's check)
function roundFaces() { const out = {}; const W2 = canvas.width, H2 = canvas.height, s = Math.min(W2, H2); c2.aspect = W2 / H2; c2.updateProjectionMatrix(); c2.position.set(...RC.eye); c2.lookAt(...RC.at); c2.updateMatrixWorld();
  for (const n of ORDER) { BX.setFromObject(F[n].head); let y0 = 1e9, y1 = -1e9; for (const x of [BX.min.x, BX.max.x]) for (const y of [BX.min.y, BX.max.y]) for (const z of [BX.min.z, BX.max.z]) { V.set(x, y, z).project(c2); const py = ((1 - V.y) / 2 * H2 - (H2 - s) / 2) / s * 300; y0 = Math.min(y0, py); y1 = Math.max(y1, py); } out[n] = Math.round(y1 - y0); }
  return out; }

// =====================================================================================================================================================
// THE LANDING AND THE STEPS
// =====================================================================================================================================================
async function land() { ST.phase = 'land'; setStep('arrive-1'); setTray([]); sayNow([W.flight2]); busyFrom();
  fadeEl.style.transition = 'opacity .5s'; fadeEl.style.opacity = '1'; await new Promise((r) => setTimeout(r, 520 / SPEED));
  buildGate(); cam.near = 1; cam.far = 400; setScene(sg); ambience.set({ people: 20, evening: 0, stage: 'brass' });
  // the camera settles at a child's eye height in one move, while the balloon's shadow passes and its rope drops into the picture
  F.marlo.at(P.marloIn[0], 0, P.marloIn[1]);
  const from = { eye: [CAM0.eye[0] + 1.2, CAM0.eye[1] + 5.5, CAM0.eye[2] + 3.0], at: [CAM0.at[0], CAM0.at[1] - 1.5, CAM0.at[2]] };
  Object.assign(sg, { eye: from.eye.slice(), at: from.at.slice() });
  await new Promise((r) => requestAnimationFrame(() => r())); fadeEl.style.transition = 'opacity .6s'; fadeEl.style.opacity = '0';
  const ropeAt = spotIn(CAM0, 2.4, 33); dropRope.position.set(ropeAt[0], 12, ropeAt[1]); dropRope.visible = true;
  const sh0 = spotIn(CAM0, 7, 40), sh1 = spotIn(CAM0, 9, -40);
  await tw(TIMES.settle, (q) => { const e = smooth(q); sg.eye = mix3(from.eye, CAM0.eye, e); sg.at = mix3(from.at, CAM0.at, e);
    landShadow.position.x = lerp(sh0[0], sh1[0], q); landShadow.position.z = lerp(sh0[1], sh1[1], q); landShadow.material.opacity = 0.32 * Math.sin(q * Math.PI);
    dropRope.position.y = lerp(12, 4.45, ease(clamp((q - 0.35) / 0.4))); });
  Object.assign(sg, { eye: CAM0.eye.slice(), at: CAM0.at.slice() }); landShadow.material.opacity = 0; snd.stamp(); snd.twang();
  // Marlo hurries up from the Long Walk with her clipboard
  F.marlo.walk([P.marloIn, P.marlo0], 3.4); snd.flutter();
  await wait(1.6); F.marlo.stop(); F.marlo.at(P.marlo0[0], 0, P.marlo0[1]); F.marlo.face(toward(P.marlo0, EYE2) + 0.25); F.marlo.look(CAM0.eye);
  glass(DISCOVERIES, { slip: 'top' }); readyAgain();
  await mission(); showTitle();
  await arrivePages(0); }
// the shared mission briefing card, once in each attempt, over the gate where the journey ends (../../game/PART-2-PLAN.md section 4). The phase stays 'land'
// while it shows, so that the joined game keeps its round corner button out of sight
const mission = () => { ST.phase = 'land'; return briefing({ id: 'fest', text: REWARDS.briefing }); };

// ---- the instruction run: two pages --------------------------------------------------------------------------------------------------------------------
// a rectangle round a thing in the picture, for point(), kept wholly inside the picture
function ringRect(obj, pad = 12) { const b = boxPx(obj), vr = view.getBoundingClientRect(), x0 = Math.max(30, b.x - pad), y0 = Math.max(30, b.y - pad), x1 = Math.min(view.clientWidth - 30, b.x + b.w + pad), y1 = Math.min(view.clientHeight - 30, b.y + b.h + pad); // 30: room for the ring's pulse
  // point() takes x and y as the middle of the ring, not its corner
  return { x: vr.left + (x0 + x1) / 2, y: vr.top + (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 }; }
let swapT = null;
async function arrivePages(from) { ST.phase = 'pages'; alive.pages(true); setNext(null);
  const list = [
    { say: [W.page1], show: () => { setStep('arrive-1'); point(() => ringRect(tip.root)); }, hide: () => point(null) },
    { say: [W.page2], show: () => { setStep('arrive-2'); ST.ringOn = 'marlo'; point(() => ringRect(ST.ringOn === 'marlo' ? F.marlo.root : tip.root)); clearTimeout(swapT); swapT = setTimeout(() => { ST.ringOn = 'tip'; }, 2400 / SPEED); },
      hide: () => { clearTimeout(swapT); point(null); } },
  ].slice(from);
  await pages(list, { say: sayNow, tray: setTray, button: btn, seen: 'festival.opening.told' });
  alive.pages(false); pagesLeftAt = performance.now(); toHello(); }

// ---- step 1: "Click Tip to say hello." ------------------------------------------------------------------------------------------------------------------
function toHello() { ST.phase = 'tip'; setStep('tip'); sayNow([W.hello]); setTray([]); tipPlate.visible = true; tipZone.hidden = false; setNext(tipZone); }
function tipClick() {
  if (ST.phase === 'tip') return meetTip();
  if (['result', 'end'].includes(ST.phase) && !ST.busy) { tip.spin(); snd.tip(); toggleRound(!ST.round); return; }
  tip.spin(); snd.tip(); }

// ---- step 2: Tip spins, sings and shows its empty jars, one tink for each ------------------------------------------------------------------------------
async function meetTip(o = {}) { if (ST.busy) return; if (!o.fast) { C.actions++; firstActed(); } ST.phase = 'jars'; setStep('jars'); setNext(null); tipZone.hidden = true; tipPlate.visible = false; busyFrom();
  if (!o.fast) { tip.spin(); tip.mood('joy'); snd.tip(); snd.creak(); await wait(1.0); tip.mood('happy');
    for (const k of KINDS) { const b = boxPx(tip.jarHit(k)), d = Math.max(30, b.w * 2.2); Object.assign(jarRing.style, { left: `${b.cx - d / 2}px`, top: `${b.cy - d / 2}px`, width: `${d}px`, height: `${d}px` }); jarRing.hidden = false;
      jarRing.classList.remove('go'); void jarRing.offsetWidth; jarRing.classList.add('go'); snd.tink(KINDS.indexOf(k) * 2); await wait(0.42); }
    jarRing.hidden = true; }
  readyAgain(); await hold([W.jars], { say: sayNow, tray: setTray, button: btn }); toEmblem(); }

// ---- step 3: the emblem ---------------------------------------------------------------------------------------------------------------------------------
function toEmblem() { ST.phase = 'emblem'; setStep('emblem'); sayNow([W.emblem]); setTray([]); setNext(null);
  F.marlo.pose('point'); F.marlo.face(toward(P.marlo0, EYE2) - 0.6); pole.hidden = false; pole.classList.remove('up'); void pole.offsetWidth; pole.classList.add('up'); snd.flutter(); layoutPole(); }
// the visible flags, nearest to the camera first
function flagsInView() { const out = []; for (const f of ground.flags) { const p = new THREE.Vector3(); f.cloth.getWorldPosition(p); const [x, y, z] = scr(p); const inside = z < 1 && x > 0 && x < view.clientWidth && y > 0 && y < view.clientHeight;
    out.push({ f, d: p.distanceTo(cam.position), inside }); } return out.sort((a, b) => a.d - b.d); }
let shownFlag = null;
function chooseFlag(n) { if (ST.phase !== 'emblem' || ST.busy) return; firstActed(); C.actions++; ST.emblem = n;
  flagBtns.forEach((b) => b.classList.toggle('chosen', b.dataset.emblem === n)); beep(620 + EMBLEMS.indexOf(n) * 80, 0.06); snd.flutter();
  const near = flagsInView().find((q) => q.inside); if (near) { if (shownFlag && shownFlag !== near.f) { shownFlag.mat.map = PLAIN; shownFlag.mat.needsUpdate = true; } near.f.mat.map = TEX[n]; near.f.mat.needsUpdate = true; shownFlag = near.f; }
  setTray([flyBtn, sp()]); setNext(flyBtn); }
// "Fly this emblem": the emblem runs along every flag in three seconds, appears on Tip's chest, and Marlo stamps it on her clipboard
async function fly(o = {}) { if (ST.phase !== 'emblem' || !ST.emblem || ST.busy) return; const n = ST.emblem; if (!o.fast) { C.decisions++; firstActed(); } ST.phase = 'flying'; setStep('emblem'); busyFrom();
  setTray([]); setNext(null); pole.classList.add('gone'); writeField('emblem', n);
  const list = flagsInView();
  if (!o.fast) { const T0 = performance.now(); let i = 0; await tw(3.0, (q) => { while (i < list.length && q >= i / list.length) { const f = list[i].f; f.mat.map = TEX[n]; f.mat.needsUpdate = true; if (list[i].inside || i % 3 === 0) snd.flutter(); i++; } }); void T0; }
  ground.setEmblem(n); tip.emblem(n); pole.hidden = true; pole.classList.remove('gone');
  // the stamp: Marlo thumps a round rubber stamp onto the clipboard and holds the clipboard up to the camera
  const mark = new THREE.Mesh(new THREE.CircleGeometry(0.15, 28), new THREE.MeshLambertMaterial({ map: emblemTex(n) })); mark.position.set(0, -0.04, 0.153); mark.visible = false; F.marlo.clipboard.add(mark);
  if (!o.fast) { F.marlo.face(toward(P.marlo0, EYE2) + 0.25); F.marlo.pose('point'); tip.spin(); snd.tip(); await wait(0.5); F.marlo.pose('stand'); await wait(0.25); snd.stamp(); }
  mark.visible = true; F.marlo.pose('clipboard'); F.marlo.clipboard.rotation.x = 0.35; F.marlo.look(CAM0.eye); ST.flown = true;
  if (!o.fast) await wait(1.4);
  readyAgain(); await toGate(o); }

// ---- step 4: the camera turns to the gate; three visitors wait behind the rope ----------------------------------------------------------------------------
async function toGate(o = {}) { ST.phase = 'turning'; setStep('gate'); busyFrom(); F.marlo.clipboard.rotation.x = -0.4;
  rope.visible = true; for (const n of ['ines', 'tariq', 'wren', 'bo']) { F[n].root.visible = true; F[n].at(P.enter[n][0], 0, P.enter[n][1]); }
  F.wren.pose('stand'); F.bo.pose('stand'); F.tariq.bounce(true); F.ines.pose('stick');
  const walkIn = () => { for (const n of ['ines', 'tariq', 'wren', 'bo']) F[n].walk([P.enter[n], P.queue[n]], 1.5); F.marlo.walk([P.marlo0, P.marlo1], 1.2); crumbs.sit(false); };
  if (!o.fast) { walkIn(); const from = { eye: CAM0.eye, at: CAM0.at }; await tw(2.4, (q) => { const e = smooth(q); sg.at = mix3(from.at, CAM1.at, e); }); await wait(0.4); }
  Object.assign(sg, { eye: CAM1.eye.slice(), at: CAM1.at.slice() });
  for (const n of ['ines', 'tariq', 'wren', 'bo']) { F[n].stop(); F[n].at(P.queue[n][0], 0, P.queue[n][1]); F[n].face(toward(P.queue[n], EYE2) + 0.2); F[n].look(CAM1.eye); }
  F.marlo.stop(); F.marlo.at(P.marlo1[0], 0, P.marlo1[1]); F.marlo.face(toward(P.marlo1, EYE2) - 0.3); F.marlo.pose('clipboard'); crumbs.at(P.crumbs1[0], 0, P.crumbs1[1]); crumbs.face(toward(P.crumbs1, EYE2)); crumbs.sit(true);
  F.wren.pose('hold');
  ST.phase = 'gate'; sayNow([W.gate]); ropeZone.hidden = false; setNext(ropeZone); readyAgain(); }
// the rope: a click drops it, and the visitors step up to Tip one at a time
async function openRope(o = {}) { if (ST.phase !== 'gate' || ST.busy) return; if (!o.fast) { C.moveOn++; firstActed(); } ST.phase = 'opening'; ropeZone.hidden = true; setNext(null); busyFrom();
  ring.material = M('#c9a26a'); snd.twang(); const cord = rope.userData.cord;
  if (!o.fast) await tw(0.6, (q) => { cord.position.y = -0.8 * ease(q); cord.scale.y = 1; }); cord.position.y = -0.8;
  ST.visitor = -1; readyAgain(); await nextVisitor(o); }
async function nextVisitor(o = {}) { ST.visitor++; const n = ORDER[ST.visitor]; ST.phase = 'stepping'; setStep('visitors'); busyFrom();
  const p = F[n]; visPlate.visible = true;
  if (!o.fast) { p.walk([[p.root.position.x, p.root.position.z], P.behind, P.plate], 1.6); if (n === 'wren') F.bo.walk([[F.bo.root.position.x, F.bo.root.position.z], P.behind, spotIn(CAM1, 3.45, -6)], 1.6); await waitWalk(p); }
  p.stop(); p.at(P.plate[0], 0, P.plate[1]); p.face(toward(P.plate, [tip.root.position.x, tip.root.position.z]) - 0.5); p.look([tip.root.position.x, 1.5, tip.root.position.z]);
  if (n === 'wren') { const b = spotIn(CAM1, 3.45, -6); F.bo.stop(); F.bo.at(b[0], 0, b[1]); F.bo.face(toward(b, EYE2)); }
  ST.phase = 'visitors'; sayNow([W.ask]); visZone.hidden = false; setNext(visZone); readyAgain(); }
const waitWalk = async (p) => { const T0 = performance.now(); while (p.walking() && performance.now() - T0 < 8000) await new Promise((r) => setTimeout(r, 60)); };

// ---- step 5: Tip's first try. Every jar is empty, so every arm points to the first place in Tip's fixed order, the Main Stage -------------------------
async function askTip(o = {}) { if (ST.phase !== 'visitors' || ST.busy) return; const n = ORDER[ST.visitor], p = F[n]; if (!o.fast) { C.actions++; firstActed(); } ST.phase = 'asking'; busyFrom();
  visZone.hidden = true; setNext(null); visPlate.visible = false;
  if (!o.fast) { tip.ring('all', true); snd.tip(); await wait(0.7); tip.ring('all', false);
    for (const a of [[2.2, 0.4, -1.4], [-0.6, 1.9, 0.9], [1.0, -1.2, 2.6]]) { tip.point(a); snd.creak(); await wait(0.32); } }
  tip.point([0, -20]); suggests.hidden = false; p.band(KIND.music.colour); if (!o.fast) { snd.kind('music'); await wait(1.3); }
  // the visitor walks off that way, north along the Long Walk
  const off = [[P.plate[0], P.plate[1]], [-1.3, 21.4], [0.2, 15.5], [0.2, -10]];
  if (!o.fast) { p.walk(off, 1.5); if (n === 'wren') F.bo.walk([[F.bo.root.position.x, F.bo.root.position.z], [-0.9, 21.6], [0.6, 15.5], [0.6, -10]], 1.5); await wait(1.6); }
  else { p.stop(); p.root.visible = false; if (n === 'wren') F.bo.root.visible = false; }
  suggests.hidden = true; readyAgain();
  if (ST.visitor < ORDER.length - 1) { await nextVisitor(o); return; }
  ST.phase = 'same'; setStep('same'); if (!(o.fast && (at === 'result' || at === 'end'))) await hold([W.same], { say: sayNow, tray: setTray, button: btn }); await result(o); }

// ---- step 6: what happened to them, in a round picture at the top right ------------------------------------------------------------------------------
function atStage() { const spots = { ines: [-0.55, -14.1], tariq: [-0.05, -13.8], wren: [0.45, -13.8], bo: [0.82, -13.65] };
  for (const n of ['ines', 'tariq', 'wren', 'bo']) { const p = F[n]; p.stop(); p.root.visible = true; p.at(spots[n][0], 0, spots[n][1]); p.face(0); p.look(RC.eye); }
  const pw = ground.acts.potteryWheel; const pot = pw ? [pw.g.position.x, 1.2, pw.g.position.z] : [10, 1.2, -10];
  F.ines.feel(FEEL[SMILES.ines]); F.ines.clap(1e6); F.tariq.feel(FEEL[SMILES.tariq]); F.tariq.bounce(true); F.wren.feel(FEEL[SMILES.wren]); F.wren.look(pot); F.bo.pose('point'); F.bo.bounce(true); F.bo.look(pot);
  ground.stage.open(1); ground.stage.lit(1); for (const b of F.badgers) b.cheer(1e6); }
function toggleRound(on) { ST.round = on; round.hidden = !on; counts.hidden = !on; if (on) { round.classList.remove('pop'); void round.offsetWidth; round.classList.add('pop'); snd.pop(); roundT = 0; drawRound(performance.now() / 1000 + 1); } }
async function result(o = {}) { ST.phase = 'result'; setStep('result'); atStage(); toggleRound(true); tipPlate.visible = true; tipZone.hidden = false; still(tipZone);
  ambience.set({ stage: 'brass' }); if (!o.fast) { snd.kind('music'); await wait(0.6); }
  if (!(o.fast && at === 'end')) await hold([W.result], { say: sayNow, tray: setTray, button: btn }); await theEnd(o); }

// ---- step 7: the end -----------------------------------------------------------------------------------------------------------------------------------
async function theEnd(o = {}) { ST.phase = 'end'; setStep('end'); toggleRound(false); busyFrom();
  const tt = ground.turntable.g.position, deck = [tt.x, tt.z]; F.marlo.pose('point'); F.marlo.face(toward(P.marlo1, deck) + 0.2); F.marlo.look([tt.x, 1.5, tt.z]);
  drummer.g.visible = true; ground.turntable.turn(0);
  if (!o.fast) { snd.kind('music'); const a = drummer.g.position.clone(), b = new THREE.Vector3(tt.x + 0.2, 0.76, tt.z + 1.2);
    await tw(1.3, (q) => { drummer.g.position.set(lerp(a.x, b.x, q), (q < 0.6 ? 0 : 0.76 * ease((q - 0.6) / 0.4)) + Math.sin(q * Math.PI * 3) * 0.05, lerp(a.z, b.z, q)); }); }
  drummer.g.position.set(tt.x + 0.2, 0.76, tt.z + 1.2); drummer.g.rotation.y = toward([tt.x + 0.2, tt.z + 1.2], EYE2); ground.turntable.turn(1); ambience.set({ stage: 'drums' });
  // Tip rolls a little way towards the turntable and looks back at the camera
  const tp = tip.root.position, d = new THREE.Vector2(tt.x - tp.x, tt.z - tp.z).normalize(), to = [tp.x + d.x * 1.1, tp.z + d.y * 1.1];
  tip.face(Math.atan2(d.x, d.y)); tip.roll(to[0], to[1], 1.2); if (!o.fast) await wait(1.1); else tip.at(to[0], 0, to[1]); tip.face(toward(to, EYE2)); tip.point([0.4, -0.3, 1.1]);
  sayNow([W.end]); tell('end'); readyAgain();
  const last = btn(NEXT || W.playAgain, 'sun', () => { C.moveOn++; ST.phase = 'left'; tell('next'); try { if (!(FRAMED && NEXT)) location.href = location.pathname; } catch (e) { location.href = location.pathname; } });
  setTray([sp(), last]); setNext(last); if (!o.fast) jingle(); }

// =====================================================================================================================================================
// STARTING THE LEVEL, OR OPENING IT AT ONE STEP (?at=)
// =====================================================================================================================================================
if (JOURNEY) {
  sm.tick = (t) => { const dt = lastT ? Math.min(0.1, t - lastT) : 0; lastT = t; if (world) world.tick(t); if (arr) arr.tick(t, dt); if (going && jT >= 0) flightStep(dt); if (bal) bal.tick(t, dt, bal.lift || 0); if (flo) flo.tick(t); };
  setScene(sm);
} else { buildGate(); setScene(sg); }
start();

async function begin() {
  if (JOURNEY) {
    ST.phase = 'map'; setTray([]); sayNow([W.built]);
    arr = arriveMap({ THREE, scene: wg, world, signs: (id) => signs[id], state: WS, wait: at === 'title', note: (f) => beep(f, 0.12),
      done: () => { arrived = true; if (dest) dest.el.classList.add('tap'); if (ST.phase === 'map') sayNow([W.built, W.w1]); } });
    if (at === 'title') { setStep('title'); title = titleBeat({ name: W.game, onStart: () => { C.moveOn++; firstActed(); setStep('map'); chap.hidden = false; ambience.set({ people: 0, stage: null }); tell('start'); arr.begin(); } }); return; }
    setStep('map'); chap.hidden = false; if (at === 'map') return;
    // ?at=flight: the flight from its first second
    arr.finish(); setOff(); C.moveOn--; return; }
  // a step at the gate: the gate at once, the balloon already tied, no journey
  const fast = { fast: true }; glass(DISCOVERIES, { slip: 'top' }); ambience.set({ people: 20, evening: 0, stage: 'brass' });
  if (at === 'arrive-1') await mission();   // a replay begins here
  if (at === 'arrive-1' || at === 'arrive-2') { await arrivePages(at === 'arrive-2' ? 1 : 0); return; }
  if (at === 'tip') { pagesLeftAt = performance.now(); toHello(); return; }
  if (at === 'jars') { pagesLeftAt = performance.now(); ST.phase = 'tip'; await meetTip(); return; }
  if (at === 'emblem') { toEmblem(); return; }
  // the later steps use the record's emblem, or the ready-made value 'kite'
  const em = readField('emblem', 'kite'); ST.emblem = EMBLEMS.includes(em) ? em : 'kite'; ST.phase = 'emblem';
  await fly(fast); if (at === 'gate') return;
  // openRope() brings the first visitor to the plate; each askTip() sends one away and brings the next, and the third goes on to the held sentence
  await openRope(fast); if (at === 'visitors') return;
  await askTip(fast); await askTip(fast); await askTip(fast);
}
requestAnimationFrame(() => requestAnimationFrame(() => begin()));

// ---- what the play script reads ------------------------------------------------------------------------------------------------------------------------
window.fest = {
  get step() { return ST.step; }, get phase() { return ST.phase; }, get busy() { return ST.busy; }, get gateBuilt() { return ST.gateBuilt; }, counts: C, state: ST, part: PART,
  record: () => ({ emblem: readField('emblem', null) }), words: () => document.getElementById('say').innerText.replace(/\s+/g, ' ').trim(),
  targets: () => { const T = {}; T.sign = dest && !dest.hide && arrived ? mid(dest.el) : null; T.start = title && !title.gone ? mid(title.el.querySelector('button')) : null; T.tip = mid(tipZone); T.rope = mid(ropeZone); T.visitor = mid(visZone);
    T.flags = Object.fromEntries(flagBtns.map((b) => [b.dataset.emblem, pole.hidden ? null : mid(b.querySelector('.cloth'))])); T.names = Object.fromEntries(flagBtns.map((b) => [b.dataset.emblem, pole.hidden ? null : mid(b.querySelector('.nm'))]));
    T.round = mid(round); return T; },
  boxes: () => { if (!ground) return {}; const out = {}, things = { marlo: F.marlo.root, tip: tip.root, crumbs: crumbs.root, ines: F.ines.root, tariq: F.tariq.root, wren: F.wren.root, bo: F.bo.root };
    for (const [k, o] of Object.entries(things)) { if (!o.visible) continue; const b = boxPx(o); out[k] = { box: [Math.round(b.x), Math.round(b.y), Math.round(b.x + b.w), Math.round(b.y + b.h)], h: Math.round(b.h) }; }
    out.view = [view.clientWidth, view.clientHeight]; if (ST.round) out.faces = roundFaces();
    const r = round.hidden ? null : round.getBoundingClientRect(), vr = view.getBoundingClientRect(); if (r) out.round = [Math.round(r.left - vr.left), Math.round(r.top - vr.top), Math.round(r.right - vr.left), Math.round(r.bottom - vr.top)];
    return out; },
  flagsWith: () => ground ? ground.flags.map((f) => Object.keys(TEX).find((n) => TEX[n] === f.mat.map) || 'plain') : [],
  tipEmblem: () => { if (!tip || !ST.emblem) return false; const m = tip.body.children.find((q) => q.isMesh && q.geometry && q.geometry.type === 'CircleGeometry'); return !!m && m.material.map === emblemTex(ST.emblem); },
  chosen: () => ST.emblem, picture: () => [canvas.width, canvas.height],
};
