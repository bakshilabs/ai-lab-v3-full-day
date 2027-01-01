// Secret Spill's core: the front half of the house at 16:30 with its front wall away, the four views the camera glides between, the people, the
// level's few props (the junction boxes, the toaster, the biscuit tin, the round hall screen), the pink thread with its knots, the yellow rings
// laid over the devices that can be pressed, the slips and sounds. level.js runs the steps.
import '../../../level-kit/shell.js';
import { says, setTray, btn } from '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, SPEED, cam, view, THREE, canvas, glide, wait, tw, ease } from '../../../level-kit/stage.js';
import { buildHouse } from '../../house/house.js';
import { buildFolk, faceSVG } from '../../house/folk.js';
import { HOURS, PARTY, CAMERAS, H, PEOPLE, ROOMS } from '../../house/layout.js';
import { makeHat } from '../../house/hat.js';
import { bubble, NOOK_FACE } from '../../house/said.js';
import { makeAlive } from '../../house/alive.js';
import { makeVision } from '../../house/vision.js';
import { reduced, unitFor, pixelsAt } from '../../../engage/base.js';
import { note } from '../../../engage/sound.js';
import { pulse } from '../../../engage/wave.js';
import { sound, ambience } from '../../house/house-sound.js';
import { shelf } from '../../house/nook.js';
import { load } from '../../house/record.js';
import { P } from '../../house/parts.js';

export { THREE, view, cam, QS, SPEED, says, setTray, btn, canvas, wait, tw, ease };
export const AT = QS.get('at') || '';
export const NEXT_WORDS = QS.get('next') || '';
const colourName = (() => { try { return QS.get('colour') || load().colour || 'teal'; } catch (e) { return 'teal'; } })();
export const COLOUR = PARTY[colourName] ? colourName : 'teal';
export const PARTY_HEX = PARTY[COLOUR];
export const W = (e, s, y = 0) => P(e, s, y);
export const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
export const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ---- the scene: the front half of the house at 16:30, the front wall away (the house's opening "side") ---------------------------------------
export const s = newScene(60);
export const house = buildHouse(s, { hour: HOURS.spill, open: 'side', colour: COLOUR });
export const folk = buildFolk(house.root, { colour: COLOUR });
export const hat = makeHat(view, { colour: COLOUR, n: 0 });
export const alive = makeAlive(house, folk, { sound });
export const tickers = [];
house.tickers.push((t, dt) => { for (const f of tickers) f(t, dt); });
if (house.van) house.van.visible = false;
const local = (v) => house.root.worldToLocal(v.clone());
const addAt = (obj, e, sv, y) => { obj.position.copy(local(W(e, sv, y))); house.root.add(obj); return obj; };
const lam = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });

// ---- the views. Each glide ends with the next knot or the junction box in clear view (BRIEF.md, "The camera") ----------------------------------
// eye and at are plan points [east, south, height]; fov is the vertical angle. People in the hall are about 200 pixels tall at 1280 by 720.
const V = (e, sv, y) => [e - 27, y, 21 - sv];
export const VIEWS = {
  hall:    { eye: V(26.6, 5.3, 2.05), at: V(26.6, 13.2, 1.95), fov: 40, name: ROOMS.hall.name },
  living:  { eye: V(16.8, 5.9, 2.35), at: V(16.2, 14.0, 2.55), fov: 40, name: ROOMS.living.name },
  landing: { eye: V(28.2, 6.4, 6.05), at: V(28.2, 15.6, 5.25), fov: 40, name: ROOMS.landing.name },
  bath:    { eye: V(34.4, 9.6, 5.95), at: V(34.4, 17.0, 5.55), fov: 40, name: ROOMS.bath.name },
};
Object.assign(s, { eye: [...VIEWS.hall.eye], at: [...VIEWS.hall.at], fov: VIEWS.hall.fov, still: true, minAspect: 1.7 });
export const camState = { view: 'hall', moving: false };
// the room's name in plain white words beside the map button, after each glide
const roomName = el('div', 'ss-room ss-tell'); roomName.hidden = true; view.append(roomName);
let nameT = 0;
export function showRoom(name) { roomName.textContent = name; roomName.hidden = false; roomName.classList.remove('ss-fade'); void roomName.offsetWidth; roomName.classList.add('ss-fade'); clearTimeout(nameT); nameT = setTimeout(() => { roomName.hidden = true; }, 3200); }
export async function goView(name, sec = 1.8, o = {}) {
  const v = VIEWS[name]; if (!v) return; camState.view = name;
  if (o.instant || sec <= 0) { s.eye = [...v.eye]; s.at = [...v.at]; s.fov = v.fov; showRoom(v.name); return; }
  camState.moving = true; snd('whoosh'); await glide({ eye: v.eye, at: v.at, fov: v.fov }, sec); camState.moving = false; showRoom(v.name); }

// ---- projection ----------------------------------------------------------------------------------------------------------------------------
// a world point on the view, in the view's pixels; null when it is behind the camera or out of the picture
export function scr(p, margin = 0) { if (!p) return null; const v = p.clone().project(cam); if (v.z > 1 || v.z < -1) return null; const x = (v.x + 1) / 2 * view.clientWidth, y = (1 - v.y) / 2 * view.clientHeight;
  if (x < -margin || y < -margin || x > view.clientWidth + margin || y > view.clientHeight + margin) return null; return [x, y]; }
export const pageOf = (q) => { const r = view.getBoundingClientRect(); return [r.left + q[0], r.top + q[1]]; };
export const viewOf = (cx, cy) => { const r = view.getBoundingClientRect(); return [cx - r.left, cy - r.top]; };

// ---- the people ---------------------------------------------------------------------------------------------------------------------------
const eyeV = () => new THREE.Vector3(...s.eye);
export const faceCam = (f) => Math.atan2(eyeV().x - f.root.position.x, eyeV().z - f.root.position.z);
export const SPOTS = { ravi: [24.3, 11.4], raviIn: [20.4, 11.5], teddy: [23.45, 13.05, 1.38], juno: [27.6, 11.5], granny: [31.3, 14.0], grannyPhone: [23.3, 16.6] };
export const ROW = { ravi: [24.1, 10.9], teddy: [25.7, 11.0], juno: [29.4, 11.7], granny: [31.3, 14.0] };
export function place(id, e, sv, floor = 0, dy = 0) { const p = folk[id]; p.show().atPlan(e, sv, floor, dy); p.face(faceCam(p)); p.look(eyeV()); return p; }
export const headOf = (id, up = 0.1) => () => { const p = folk[id]; if (!p.root.visible) return null; const v = p.headTop(); v.y += up; return scr(v, 40); };
export const heightPx = (id) => { const p = folk[id], a = scr(p.headTop(), 400), b = scr(p.feet(), 400); return a && b ? Math.round(Math.abs(a[1] - b[1])) : 0; };
// walkers: a person walks along plan points over a number of seconds (the clock decides, never the number of pictures)
const walkers = [];
export function walk(id, pts, sec, o = {}) { const p = folk[id]; p.show(); const w = { p, pts, dur: Math.max(0.05, sec / SPEED), t: 0, o }; walkers.push(w); return new Promise((res) => { w.res = res; }); }
tickers.push((t, dt) => { for (const w of [...walkers]) { w.t += Math.min(dt, 0.1); const f = Math.min(1, w.t / w.dur), seg = w.pts.length - 1, i = Math.min(seg - 1, Math.floor(f * seg)), k = f * seg - i, a = w.pts[i], b = w.pts[i + 1];
  const e = a[0] + (b[0] - a[0]) * k, sv = a[1] + (b[1] - a[1]) * k, dy = (a[2] || 0) + ((b[2] || 0) - (a[2] || 0)) * k, fl = a[3] || 0; w.p.atPlan(e, sv, fl, dy);
  if (!w.o.noTurn) w.p.face(Math.atan2(b[0] - a[0], -(b[1] - a[1])));
  if (!w.o.slide) { const sw = Math.sin(w.t * 10) * 0.5 * (f < 1 ? 1 : 0); w.p.legs[0].rotation.x = sw; w.p.legs[1].rotation.x = -sw; }
  if (f >= 1) { walkers.splice(walkers.indexOf(w), 1); w.p.legs[0].rotation.x = 0; w.p.legs[1].rotation.x = 0; if (w.o.end) w.p.face(w.o.end === 'cam' ? faceCam(w.p) : w.o.end); w.res(); } } });
export function stopWalks() { for (const w of [...walkers]) { walkers.splice(walkers.indexOf(w), 1); w.res(); } }

// ---- the level's props ----------------------------------------------------------------------------------------------------------------------
const brass = lam('#c99a3e', { emissive: '#4a3410', emissiveIntensity: 0.25 });
// a brass junction box where the thread divides: above the sofa in the living room, over the basin in the bathroom
function junction(e, sv, y) { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.3, 0.3), brass); b.castShadow = true; g.add(b);
  for (const x of [-0.14, 0.14]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.06, 10), lam('#7a5524')); r.rotation.x = Math.PI / 2; r.position.set(x, 0, 0.16); g.add(r); }
  return addAt(g, e, sv, y); }
export const JUNCTION = { fork1: [14.9, 13.2, 3.62], fork2: [34.65, 17.7, 6.35] };
export const junctions = { fork1: junction(...JUNCTION.fork1), fork2: junction(...JUNCTION.fork2) };
// the round hall screen on the back wall of the hall, where Dad's face appears when he telephones
export const screen = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const g = new THREE.Group(); const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.08, 40), brass); rim.rotation.x = Math.PI / 2; g.add(rim);
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.55, 40), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); face.position.z = 0.05; g.add(face);
  addAt(g, 27.55, 17.82, 2.15); const x = c.getContext('2d'); let img = null;
  const draw = (on) => { x.fillStyle = on ? '#cfe8f2' : '#1c2436'; x.fillRect(0, 0, 256, 256); if (!on) { x.fillStyle = 'rgba(160,200,230,.18)'; x.beginPath(); x.ellipse(90, 80, 60, 26, -0.5, 0, Math.PI * 2); x.fill(); } else if (img) x.drawImage(img, 18, 22, 220, 220); tex.needsUpdate = true; };
  const im = new Image(); im.onload = () => { img = im; if (api.on) draw(true); }; im.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(faceSVG('dad', 220))}`;
  const api = { g, on: false, set(on) { api.on = on; draw(on); }, at: () => W(27.55, 17.82, 2.85) }; draw(false); return api; })();
// the hall clock is moved to the back wall of the hall, facing the camera, and shows the time only at the telephone (a clock only where time matters)
export function clock(text) { const cl = house.things && house.things.clock; if (!cl || !house.clock) return; house.clock(text); if (text != null) { cl.position.copy(local(W(29.8, 17.72, H.f0 + 2.95))); cl.rotation.y = Math.PI; } }
// the toaster in the kitchen doorway, on a small side table, with two slices that can burn and a grey haze that rises from them
export const toaster = (() => { const g = new THREE.Group(); const top = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.6), lam('#a8754a')); top.position.y = 0.95; g.add(top);
  for (const [x, z] of [[-0.38, -0.24], [0.38, -0.24], [-0.38, 0.24], [0.38, 0.24]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.95, 0.06), lam('#5a3b28')); l.position.set(x, 0.475, z); g.add(l); }
  const body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.3, 0.3), lam('#e8e2d4')); body.position.y = 1.13; body.castShadow = true; g.add(body);
  const toastM = lam('#e8b870'); const slices = [-0.07, 0.07].map((x) => { const sl = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.2), toastM); sl.position.set(x, 1.24, 0); g.add(sl); return sl; });
  const haze = []; const hm = new THREE.MeshBasicMaterial({ color: '#6a6e78', transparent: true, opacity: 0, depthWrite: false });
  for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), hm.clone()); b.position.set(0, 1.35, 0); g.add(b); haze.push(b); }
  addAt(g, 32.75, 12.9, H.f0); g.visible = false;
  const api = { g, burn: 0, show(on) { g.visible = on; }, set(k) { api.burn = k; toastM.color.set('#e8b870').lerp(new THREE.Color('#2a1a10'), k); } };
  tickers.push((t) => { for (let i = 0; i < haze.length; i++) { const b = haze[i], f = ((t * 0.35) + i / haze.length) % 1; b.position.set(Math.sin(t + i) * 0.08 * f, 1.35 + f * 1.3, Math.cos(t * 0.7 + i) * 0.06); b.scale.setScalar(0.6 + f * 1.6); b.material.opacity = api.burn > 0.4 ? (1 - f) * 0.5 * api.burn : 0; } });
  return api; })();
// Granny Wren's biscuit tin, and her tea towel
export const tin = (() => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.16, 20), lam('#3f7f8f')); g.add(c); const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.04, 20), lam('#c99a3e')); lid.position.y = 0.1; g.add(lid);
  g.visible = false; folk.granny.root.add(g); return { g, front() { g.position.set(0, 1.05, 0.38); g.visible = true; }, back() { g.position.set(0.12, 0.95, -0.34); g.visible = true; }, hide() { g.visible = false; } }; })();
export const towel = (() => { const hand = folk.granny.arms[1] && folk.granny.arms[1].hand; const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.42, 0.02), lam('#f2f2ee')); m.position.set(0, -0.32, 0.05); m.visible = false; if (hand) hand.add(m); return m; })();
// the sofa lamp's shade, which flickers when it is chosen; the paper tags hung on the devices (drawn over the picture by level.js)
export const lampShade = (() => { let m = null; const sl = house.things && house.things.sofaLamp; if (sl) sl.traverse((o) => { if (o.isMesh && o.material && o.material.color && o.material.color.getHexString() === 'f6e6c4') m = o; }); if (m) m.material = m.material.clone(); return m; })();
export function flicker() { if (!lampShade) return; const mat = lampShade.material, t0 = performance.now(); const tick = () => { const t = (performance.now() - t0) / 1000; mat.emissive = mat.emissive || new THREE.Color(); mat.emissive.set('#ffd27a'); mat.emissiveIntensity = t < 1.2 ? (Math.sin(t * 40) > 0 ? 0.9 : 0.05) : 0; if (t < 1.2) requestAnimationFrame(tick); }; tick(); }

// ---- the devices of this level, and the places for the yellow rings laid over them ------------------------------------------------------------
export const DEV = { smokeEar: [16.5, 14.5, 3.72], sofaLamp: [13.4, 16.8, 2.0], toothbrush: [34.0, 17.4, 5.42], tap: [35.2, 17.55, 5.55], welcomeBox: [22.3, 12.9, 1.45], welcome: [22.25, 12.9, 2.55] };
export const devAt = (id) => W(...DEV[id]);

// ---- Sensor Vision, and the house's own threads put away: in this level only the pink thread of the spill is drawn ----------------------------------
export const vision = makeVision(house, s, { into: view, onChange: (on) => { snd(on ? 'visionOn' : 'visionOff'); } });
for (const th of Object.values(house.threads || {})) th.set(false);
house.threads = {};

// ---- the pink thread: thick, bright, its dots running away from the speaker ------------------------------------------------------------------
// one route is a list of plan points; branches leave from the junction. The thread glows brightly for 20 seconds and then pales.
const curveOf = (pts) => new THREE.CatmullRomCurve3(pts.map((p) => W(...p)), false, 'centripetal', 0.2);
export const THREADS = {
  spill1: { main: [[22.2, 12.9, 2.6], [22.55, 12.6, 3.5], [22.4, 11.6, 3.6], [21.6, 11.3, 3.55], [19.6, 11.8, 3.66], [17.2, 12.5, 3.7], [JUNCTION.fork1[0] + 0.3, JUNCTION.fork1[1], 3.62]],
    knots: [[22.15, 11.35, 3.3]], branches: { smokeEar: [[15.2, 13.2, 3.62], [15.9, 13.9, 3.75], [16.45, 14.45, 3.72]], sofaLamp: [[14.65, 13.25, 3.6], [13.9, 14.8, 3.5], [13.5, 16.3, 2.9], [13.4, 16.8, 2.05]] } },
  spill2: { main: [[22.2, 12.9, 2.6], [22.9, 12.4, 1.2], [23.45, 12.2, 0.9], [23.45, 13.6, 1.95], [23.45, 15.0, 2.95], [23.45, 16.4, 3.95], [23.6, 17.5, 4.75], [24.8, 17.65, 4.95], [28.0, 17.65, 5.0], [31.0, 17.4, 5.2],
    [32.0, 16.8, 5.75], [33.2, 16.9, 6.3], [JUNCTION.fork2[0] - 0.25, JUNCTION.fork2[1], 6.35]],
    knots: [[23.45, 14.6, 3.05], [31.95, 16.75, 5.8]], branches: { toothbrush: [[34.5, 17.7, 6.3], [34.1, 17.5, 5.9], [34.0, 17.4, 5.48]], tap: [[34.85, 17.7, 6.3], [35.15, 17.6, 5.95], [35.2, 17.55, 5.6]] } },
  spill3: { main: [[22.25, 12.95, 2.62], [22.42, 12.95, 2.1], [22.42, 12.95, 1.6]], knots: [], branches: {} },
};
const threadParts = [];
export const threadState = { on: false, which: null, t0: 0, bright: 1 };
function makeThread(pts, o = {}) { const th = house.thread(W(...pts[0]), W(...pts[pts.length - 1]), { curve: curveOf(pts), width: o.width || 0.075, size: o.size || 0.78, speed: o.speed || 0.16, dense: o.dense || 4.2 }); th.set(false); return th; }
const built = {};
for (const [k, d] of Object.entries(THREADS)) { built[k] = { main: makeThread(d.main), branches: Object.fromEntries(Object.entries(d.branches).map(([id, pts]) => [id, makeThread(pts, { width: 0.05, size: 0.58 })])) }; }
// the fan of thinner threads from the welcome box to every device in the house
const FAN = ['smokeEar', 'sofaLamp', 'toothbrush', 'tap', 'peep', 'calendar', 'hallSpeaker', 'lightSwitches', 'powerMeter', 'musicCupboard', 'shoppingList', 'blink', 'frosty', 'bedsideLight', 'beep', 'doormat'];
const boxP = W(22.42, 12.95, 1.45);
built.spill3.fan = FAN.filter((id) => house.devices[id]).map((id) => { const th = house.thread(boxP, house.devices[id].anchor, { width: 0.03, size: 0.42, speed: 0.2, lift: 0.8 }); th.set(false); return th; });
export function showThread(which, o = {}) { threadState.which = which; threadState.t0 = performance.now(); threadState.fan = !!o.fan; threadState.branches = o.branches !== false; applyThread(); }
export function brightenThread() { threadState.t0 = performance.now(); applyThread(); }
function applyThread() { const on = vision.awake('welcome') && !!threadState.which;   // OS-5: the thread comes up with the speaker that it starts from, when the wave reaches it
 
  for (const [k, b] of Object.entries(built)) { const me = on && k === threadState.which; b.main.set(me); for (const th of Object.values(b.branches)) th.set(me && threadState.branches); if (b.fan) for (const th of b.fan) th.set(me && threadState.fan); } }
tickers.push(() => { const age = (performance.now() - threadState.t0) / 1000; const k = age < 20 ? 1 : Math.max(0.35, 1 - (age - 20) / 2.5); threadState.bright = k;
  for (const b of Object.values(built)) { b.main.bright = k; for (const th of Object.values(b.branches)) th.bright = k; if (b.fan) for (const th of b.fan) th.bright = k * 0.85; } applyThread(); });
export const knotAt = (which, i) => W(...THREADS[which].knots[i]);

// ---- OS-6, engagement round: the thread is plucked. While the pointer is within 26 pixels of the thread, the thread bends towards it, by 6 pixels at most, and a note
// plays one step higher for each tenth of its length; when the pointer leaves, the thread springs back. The bend moves nothing that can be pressed
const pluck = { at: null, u: 0, k: 0, v: 0, dx: 0, dy: 0, tenth: -1, lastNote: 0, n: 0, most: 0 }; export const pluckState = pluck;
view.addEventListener('pointermove', (e) => { pluck.at = e.pointerType === 'touch' ? null : viewOf(e.clientX, e.clientY); }); view.addEventListener('pointerleave', () => { pluck.at = null; });
const uOf = (curve, p) => { let best = 0, d = Infinity; for (let i = 0; i <= 200; i++) { const q = curve.getPointAt(i / 200).distanceToSquared(p); if (q < d) { d = q; best = i / 200; } } return best; };
for (const b of Object.values(built)) { const th = b.main, tick = th.tick; th.rest = Float32Array.from(th.line.geometry.attributes.position.array); th.screen = Array.from({ length: 121 }, (_, i) => th.curve.getPointAt(i / 120));
  th.tick = (t) => { tick(t); if (!th.bent) return; const a = th.pts.geometry.attributes.position.array; for (let i = 0; i < th.n; i++) { const u = ((i / th.n) + t * th.speed) % 1, k = swell(u); a[i * 3] += th.bent.x * k; a[i * 3 + 1] += th.bent.y * k; a[i * 3 + 2] += th.bent.z * k; } }; }
const swell = (u) => Math.exp(-(((u - pluck.u) / 0.09) ** 2));
const rightV = new THREE.Vector3(), upV = new THREE.Vector3(), awayV = new THREE.Vector3();
function bend(th) { const px = pluck.k; if (Math.abs(px) < 0.05 && Math.abs(pluck.v) < 1) { if (th.bent) { th.bent = null; th.line.geometry.attributes.position.array.set(th.rest); th.line.geometry.attributes.position.needsUpdate = true; } return; }
  cam.matrixWorld.extractBasis(rightV, upV, awayV); const w = px / pixelsAt(cam, th.curve.getPointAt(pluck.u), view); th.bent = rightV.clone().multiplyScalar(pluck.dx * w).addScaledVector(upV, -pluck.dy * w);
  const a = th.line.geometry.attributes.position.array, ring = 7; for (let i = 0; i < a.length / 3; i++) { const k = swell(Math.floor(i / ring) / 64); a[i * 3] = th.rest[i * 3] + th.bent.x * k; a[i * 3 + 1] = th.rest[i * 3 + 1] + th.bent.y * k; a[i * 3 + 2] = th.rest[i * 3 + 2] + th.bent.z * k; } th.line.geometry.attributes.position.needsUpdate = true; }
tickers.push((t, dt) => { const b = threadState.which && built[threadState.which]; if (!b) return; const th = b.main; let near = null;
  if (pluck.at && th.line.visible && !camState.moving) { for (let i = 0; i <= 120; i++) { const q = scr(th.screen[i]); if (!q) continue; const d = Math.hypot(pluck.at[0] - q[0], pluck.at[1] - q[1]); if (d < 26 && (!near || d < near.d)) near = { d, u: i / 120, q }; } }
  if (near) { const tenth = Math.min(9, Math.floor(near.u * 10)), now = performance.now(); if (tenth !== pluck.tenth && now - pluck.lastNote > 70) { pluck.tenth = tenth; pluck.lastNote = now; pluck.n++; note(tenth); }
    pluck.u = near.u; const g = Math.min(6, near.d); if (near.d > 0.5) { pluck.dx = (pluck.at[0] - near.q[0]) / near.d; pluck.dy = (pluck.at[1] - near.q[1]) / near.d; } pluck.k += (g - pluck.k) * Math.min(1, dt * 14); pluck.v = 0; }
  else { pluck.tenth = -1; const d = Math.min(dt, 0.033); pluck.v += (-900 * pluck.k - 9 * pluck.v) * d; pluck.k = Math.max(-6, Math.min(6, pluck.k + pluck.v * d)); }
  if (reduced()) { pluck.k = 0; pluck.v = 0; } pluck.most = Math.max(pluck.most, Math.abs(pluck.k)); bend(th); });
// one bead of light runs ahead along the thread, through knot i to the next one or to the junction at its end. It starts where the thread comes into this view (the speaker,
// or the knot before), because from the knot on the thread is soon outside the picture. Like the thread, it is seen through the walls, and it is larger than the thread's own dots
export async function runAhead(which, i) { const c = built[which].main.curve, u0 = i ? uOf(c, knotAt(which, i - 1)) : 0, u1 = THREADS[which].knots[i + 1] ? uOf(c, knotAt(which, i + 1)) : 1, at = knotAt(which, i);
  const path = Array.from({ length: 25 }, (_, j) => c.getPointAt(u0 + (u1 - u0) * j / 24)), done = pulse({ THREE, scene: s.scene, path, sec: 0.7, colour: '#ffffff', unit: unitFor(cam, at, view, { pulse: true }) * 2 });
  const g = s.scene.getObjectByName('engage-pulse'); if (g) g.traverse((m) => { if (m.material) { m.material.depthTest = false; m.renderOrder = 9; } }); await done; }

// ---- the overlay layer: the knots, the yellow rings over devices, the hung tags --------------------------------------------------------------
export const layer = el('div', 'ss-layer'); view.append(layer);
// a thing laid over a world point: it follows the camera every picture and hides when its point is out of the picture
const overs = [];
export function over(node, at, o = {}) { const it = { node, at, dx: o.dx || 0, dy: o.dy || 0, when: o.when || (() => true) }; overs.push(it); layer.append(node); return it; }
export function unover(it) { const i = overs.indexOf(it); if (i >= 0) overs.splice(i, 1); it.node.remove(); }
tickers.push(() => { for (const it of overs) { const p = it.when() ? scr(typeof it.at === 'function' ? it.at() : it.at) : null; if (!p) { it.node.style.display = 'none'; continue; } it.node.style.display = ''; it.node.style.left = `${p[0] + it.dx}px`; it.node.style.top = `${p[1] + it.dy}px`; } });

// ---- sound ---------------------------------------------------------------------------------------------------------------------------------
export function snd(name, ...a) { try { if (sound[name]) sound[name](...a); } catch (e) { /* sound is a nicety */ } }
let AC = null; const ac = () => { try { return AC || (AC = new (window.AudioContext || window.webkitAudioContext)()); } catch (e) { return null; } };
export function tone(f, at = 0, d = 0.2, v = 0.06, type = 'sine', slide = 0) { const c = ac(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.linearRampToValueAtTime(f + slide, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0008, t + d); o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.05); }
// the sounds of this level beside the house's own (BRIEF.md, "Sounds")
let knotN = 0;
export const SFX = {
  slide: () => { tone(1100, 0, 0.55, 0.05, 'sine', -700); },                                  // the soft comic slide-whistle fall as a person is caught out
  teddyLaugh: () => { for (let i = 0; i < 7; i++) tone(980 + (i % 2) * 160 + i * 20, i * 0.08, 0.07, 0.05, 'triangle'); },
  knot: () => { const f = [523, 587, 659, 784, 880, 988][knotN++ % 6]; tone(f, 0, 0.5, 0.08, 'triangle'); tone(f * 2, 0, 0.2, 0.02, 'sine'); },
  stairs: () => { for (let i = 0; i < 13; i++) tone(700 + i * 60, i * 0.06, 0.1, 0.025, 'sine'); },
  brushTune: (sec = 2.4) => { const n = [523, 659, 784, 659, 587, 698, 880, 698]; for (let i = 0; i < Math.round(sec / 0.3); i++) tone(n[i % n.length], i * 0.3, 0.26, 0.045, 'triangle'); },
  tag: () => { snd('flutter'); tone(1600, 0.05, 0.05, 0.03, 'triangle'); },
  dial: () => { tone(420, 0, 0.04, 0.12, 'square'); tone(300, 0.04, 0.05, 0.08, 'square'); },
  ring: () => { for (let k = 0; k < 2; k++) for (let i = 0; i < 8; i++) tone(i % 2 ? 640 : 800, k * 0.7 + i * 0.05, 0.05, 0.035, 'triangle'); },
  breathe: () => { snd('breath'); tone(330, 0.2, 0.6, 0.03, 'sine', -60); },
  ding: () => { tone(1320, 0, 0.7, 0.07); tone(1760, 0.12, 0.6, 0.05); },
  freeze: () => { tone(200, 0, 0.5, 0.05, 'triangle', -40); },
  lid: () => { tone(260, 0, 0.12, 0.08, 'triangle', 120); },
  scroll: () => { for (let i = 0; i < 6; i++) tone(2400 - i * 120, i * 0.05, 0.04, 0.02, 'triangle'); },
  toast: () => { tone(500, 0, 0.12, 0.08, 'square', 300); },
  sizzle: () => snd('patter'),
};
export const resetKnotTone = () => { knotN = 0; };

// ---- bubbles above heads, and the said slip with the tag drawn beside the lines -----------------------------------------------------------------
let bubbles = [];
export function speak(who, text, at) { hush(); const b = bubble(view, { who, text, at }); bubbles.push(b); return b; }
export function hush() { for (const b of bubbles) b.remove(); bubbles = []; }
const nameOf = (who) => (who === 'nook' ? 'Nook' : PEOPLE[who] ? PEOPLE[who].name : who);
const faceOf = (who) => (who === 'nook' ? NOOK_FACE() : faceSVG(who));
let slipEl = null;
// the said slip (house/said.js's look): the lines of a scene, each beside the face of whoever said it, and the tag that led to them. It goes at the
// child's next press. A greeting of one line keeps its slip too, because the brief keeps each greeting's lines with its tag.
export function slip(lines, o = {}) { unslip(); if (!lines || !lines.length) return null; slipEl = el('div', 'os-said ss-said'); slipEl.setAttribute('role', 'log');
  slipEl.innerHTML = lines.map((l) => `<p>${faceOf(l.who)}<span><b>${esc(nameOf(l.who))}:</b> ${esc(l.text)}</span></p>`).join('') + (o.tag ? `<div class="ss-slip-tag">${o.tag}</div>` : '');
  view.append(slipEl); if (!o.keep) setTimeout(() => document.addEventListener('pointerdown', unslip, { once: true, capture: true }), 60); return slipEl; }
export function unslip() { if (slipEl) { slipEl.remove(); slipEl = null; } }
// Florence's words held until the child's next press
export function holdSay(text) { says([text]); const me = text; setTimeout(() => document.addEventListener('pointerdown', (e) => { if (e.target.closest && e.target.closest('#tray')) return; const p = document.querySelector('#say p'); if (p && p.textContent === me) { /* the words stay; the next step replaces them */ } }, { once: true, capture: true }), 60); }

// ---- the toys: everything a child sees answers the pointer (house/alive.js); a click on empty floor or wall gives a small pale ring and a soft tap ---
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let hovT = 0;
export const toyOff = { on: false };
const toyAt = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); const hit = ray.intersectObjects(alive.toys, true).find((h) => { let p = h.object; while (p) { if (!p.visible) return false; p = p.parent; } return true; }); return hit ? hit.object : null; };
canvas.addEventListener('pointermove', (e) => { if (toyOff.on) return; const now = performance.now(); if (now - hovT < 90) return; hovT = now; alive.hover(toyAt(e)); });
export const missed = { fn: null };
canvas.addEventListener('click', (e) => { if (toyOff.on || document.body.dataset.instruct) return; if (alive.poke(toyAt(e))) return; tapRing(e.clientX, e.clientY); snd('pat'); if (missed.fn) missed.fn(e); });
export function tapRing(cx, cy) { const [x, y] = viewOf(cx, cy), ring = el('div', 'ss-tap'); ring.style.left = `${x}px`; ring.style.top = `${y}px`; view.append(ring); setTimeout(() => ring.remove(), 600); }

// ---- the record's shelf, and the hat ----------------------------------------------------------------------------------------------------
export const baseClues = () => shelf({ ...load(), spill: undefined }).length;
export function setHat(n, bump = false) { hat.set(baseClues() + n, bump); if (house.setShelf) house.setShelf(baseClues() + n); }

// ---- the tick ---------------------------------------------------------------------------------------------------------------------------
let frames = 0;
s.tick = (t, dt) => {
  house.tick(t, dt); folk.tick(t, dt); s.viewH = view.clientHeight;
  // Sensor Vision's own yellow rings are put away: in this level the yellow rings are laid over the picture only where a press does something
  for (const x of Object.values(house.devices || {})) if (x.ring) x.ring.visible = false;
  if (++frames === 30) window.ready = true;
};
export function go() { setScene(s); start(); ambience('evening'); }
window.ss = { folk, house, s, cam, THREE, heightPx, goView, camState };
