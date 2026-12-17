// Surprise Countdown's core: the whole house at 17:30, at blue dusk, opened like a doll's house, seen from the front garden (the camera stays there for the half hour; only the ending cuts into the Sun Room, in level.js);
// the people with large heads and how they walk; the close-up window; the hall clock over the front door; the layer of things drawn over the
// picture (rings, chips, the lever, Juno's list, the timetable); bubbles, sounds and small helpers. level.js runs the steps.
import '../../../level-kit/shell.js';
import { says, setTray, btn } from '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, SPEED, cam, view, THREE, renderer, canvas, wait, tw, ease } from '../../../level-kit/stage.js';
import { buildHouse } from '../../house/house.js';
import { buildFolk, faceSVG } from '../../house/folk.js';
import { HOURS, PARTY, CAMERAS, H, PEOPLE, ROOMS } from '../../house/layout.js';
import { makeHat } from '../../house/hat.js';
import { bubble, makeSaid, NOOK_FACE } from '../../house/said.js';
import { makeAlive } from '../../house/alive.js';
import { makeVision } from '../../house/vision.js';
import { sound, ambience } from '../../house/house-sound.js';
import { canvasTex, P } from '../../house/parts.js';
import { load } from '../../house/record.js';

export { THREE, view, cam, QS, SPEED, says, setTray, btn, canvas, wait, tw, ease, faceSVG, NOOK_FACE, H, PEOPLE };
export const AT = QS.get('at') || '';
export const NEXT_WORDS = QS.get('next') || '';
const colourName = (() => { try { return QS.get('colour') || load().colour || 'teal'; } catch (e) { return 'teal'; } })();
export const COLOUR = PARTY[colourName] ? colourName : 'teal';
export const PARTY_HEX = PARTY[COLOUR];
export const W = (e, s, y = 0) => P(e, s, y);
export const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
export const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ---- the scene: the whole house at 17:30 from the front garden (the house's postcard camera), opened like a doll's house ------------------------
export const s = newScene(60);
export const house = buildHouse(s, { hour: HOURS.countdown, open: 'whole', colour: COLOUR });
const C = CAMERAS.countdown;
Object.assign(s, { eye: [...C.eye], at: [...C.at], fov: C.fov, still: true, minAspect: 1.7 });
export const folk = buildFolk(house.root, { colour: COLOUR });
export const hat = makeHat(view, { colour: COLOUR, n: 0 });
export const alive = makeAlive(house, folk, { sound });
export const said = makeSaid(view);
export const dev = house.devices;
if (house.van) house.van.visible = false;
s.viewH = view.clientHeight;
// the Sun Room dressed for the party: the bunting, the balloons and plates on the long table, the lanterns not yet lit, the cake with its flowers
house.dress({ bunting: true, balloons: true, plates: true, lanterns: false, cake: 10, candles: false });
// the house's own 3D rings and threads are put away: this level draws its yellow rings over the picture, only where a press does something
for (const th of Object.values(house.threads || {})) th.set(false);
const vis = (o3) => { let p = o3; while (p) { if (!p.visible) return false; p = p.parent; } return true; };

// ---- the people, each with a large head (BRIEF.md, "Sizes"): at least 80 pixels tall, with large heads ---------------------------------------
export const BIG = 1.12, HEAD = 1.7;
export const CAST = ['juno', 'teddy', 'granny', 'ravi', 'mabel', 'pia', 'leo', 'okoro', 'dad', 'mum'];
for (const id of CAST) { const f = folk[id]; if (!f) continue; f.root.scale.setScalar(BIG); f.bigHead(HEAD); }
const eyeV = () => new THREE.Vector3(...s.eye);
export const faceCam = (f) => Math.atan2(eyeV().x - f.root.position.x, eyeV().z - f.root.position.z);
export function place(id, e, sv, floor = 0, o = {}) { const p = folk[id]; p.show().atPlan(e, sv, floor, o.dy || 0); p.face(o.face == null ? faceCam(p) : o.face); if (o.pose) p.pose(o.pose); if (o.expr) p.expr(o.expr); p.look(eyeV()); p.plan = [e, sv, floor]; return p; }
// walkers: a person walks along plan points [east, south] on one floor over a number of seconds; the clock decides, never the number of pictures
const walkers = [];
export function walk(id, pts, sec, o = {}) { stopWalk(id); const p = folk[id]; p.show(); const w = { id, p, pts, dur: Math.max(0.05, sec), t: 0, o, floor: o.floor || 0 }; walkers.push(w); return new Promise((res) => { w.res = res; }); }
export function stopWalk(id) { for (const w of [...walkers]) if (!id || w.id === id) { walkers.splice(walkers.indexOf(w), 1); w.p.legs[0].rotation.x = 0; w.p.legs[1].rotation.x = 0; w.res(false); } }
export const walking = (id) => walkers.some((w) => w.id === id);
export const clockRate = { k: 1 };   // while the half hour is paused, people stand still (level.js sets it to 0)
function walkTick(dt) { for (const w of [...walkers]) { w.t += Math.min(dt, 0.1) * clockRate.k; const f = Math.min(1, w.t / w.dur);
  let L = 0; const segs = []; for (let i = 1; i < w.pts.length; i++) { const d = Math.hypot(w.pts[i][0] - w.pts[i - 1][0], w.pts[i][1] - w.pts[i - 1][1]); segs.push(d); L += d; }
  let d = f * L, i = 0; while (i < segs.length - 1 && d > segs[i]) { d -= segs[i]; i++; } const a = w.pts[i], b = w.pts[i + 1] || a, k = segs[i] ? Math.min(1, d / segs[i]) : 1;
  const e = a[0] + (b[0] - a[0]) * k, sv = a[1] + (b[1] - a[1]) * k; w.p.atPlan(e, sv, w.floor, w.o.dy || 0); w.p.plan = [e, sv, w.floor];
  if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 0.01) w.p.face(Math.atan2(b[0] - a[0], -(b[1] - a[1])));
  const sw = Math.sin(w.t * 10) * 0.5 * (f < 1 && clockRate.k ? 1 : 0); w.p.legs[0].rotation.x = sw; w.p.legs[1].rotation.x = -sw;
  if (f >= 1) { walkers.splice(walkers.indexOf(w), 1); w.p.legs[0].rotation.x = 0; w.p.legs[1].rotation.x = 0; if (w.o.end !== false) w.p.face(w.o.end == null ? faceCam(w.p) : w.o.end); w.res(true); } } }
export const heightPx = (id) => { const p = folk[id]; if (!vis(p.root)) return 0; const a = scr(p.headTop(), 400), b = scr(p.feet(), 400); return a && b ? Math.round(Math.abs(a[1] - b[1])) : 0; };

// ---- projection ----------------------------------------------------------------------------------------------------------------------------
export function scr(p, margin = 0) { if (!p) return null; const v = p.clone().project(cam); if (v.z > 1 || v.z < -1) return null; const x = (v.x + 1) / 2 * view.clientWidth, y = (1 - v.y) / 2 * view.clientHeight;
  if (x < -margin || y < -margin || x > view.clientWidth + margin || y > view.clientHeight + margin) return null; return [x, y]; }
export const pageOf = (q) => { const r = view.getBoundingClientRect(); return [r.left + q[0], r.top + q[1]]; };

// ---- the hall clock, drawn large over the front door, in figures ------------------------------------------------------------------------------
let clockText = '';
const clockTex = canvasTex(512, 170, () => {});
export const clockMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 0.83), new THREE.MeshBasicMaterial({ map: clockTex, toneMapped: false }));
clockMesh.position.copy(W(27, 8.55, 3.95)); clockMesh.rotation.y = 0.08; house.root.add(clockMesh);
export function setClock(text, o = {}) { if (text === clockText && !o.force) return; clockText = text; const c = clockTex.image, x = c.getContext('2d');
  x.fillStyle = '#5a3d24'; x.fillRect(0, 0, 512, 170); x.fillStyle = o.dark ? '#0b1228' : '#16203a'; x.fillRect(12, 12, 488, 146);
  x.fillStyle = o.dark ? '#5a7090' : '#9ff0c8'; x.font = '800 124px ui-monospace, Menlo, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 256, 90); clockTex.needsUpdate = true; }
export const clockOf = (min) => { const h = 17 + Math.floor((30 + min) / 60), m = Math.floor((30 + min) % 60); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; };
setClock('17:30');

// ---- the close-up window: a second small camera at the top left, under the round map button, that always shows whoever is speaking -------------
// kinds: { who } a person's face; { at, from } a thing in the house; { sun: true } the Sun Room from the end of its table; { img } a drawn picture
export const close = (() => {
  const box = el('div', 'sc-close'), cv = document.createElement('canvas'), still = document.createElement('img'); still.hidden = true; box.append(cv, still); view.append(box);
  const r2 = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); r2.outputColorSpace = THREE.SRGBColorSpace; r2.toneMapping = renderer.toneMapping; r2.toneMappingExposure = renderer.toneMappingExposure;
  r2.shadowMap.enabled = true; r2.shadowMap.type = THREE.PCFSoftShadowMap; r2.setPixelRatio(2); r2.setSize(220, 220, false);
  const c2 = new THREE.PerspectiveCamera(30, 1, 0.1, 200); let what = { who: 'juno' }, lastT = 0;
  const aim = () => {
    if (what.who) { const f = folk[what.who]; const h = f.facePoint ? f.facePoint() : f.headTop(); const d = cam.position.clone().sub(h); d.y = Math.max(d.y * 0.3, 0.4); d.normalize();
      c2.fov = 30; c2.position.copy(h).addScaledVector(d, 4.2); c2.lookAt(h.x, h.y - 0.25, h.z); return; }
    if (what.sun) { const P2 = CAMERAS.party; c2.fov = 50; c2.position.set(...P2.eye); c2.position.y += 0.6; c2.lookAt(P2.at[0], P2.at[1] - 0.3, P2.at[2]); return; }
    if (what.at) { const a = what.at.clone ? what.at : new THREE.Vector3(...what.at), d = (what.from || cam.position).clone().sub(a).normalize(); c2.fov = what.fov || 34; c2.position.copy(a).addScaledVector(d, what.dist || 4.5); c2.lookAt(a); }
  };
  const api = { el: box, get what() { return what; },
    show(w) { what = w || { who: 'juno' }; still.hidden = !what.img; if (what.img) still.src = what.img; lastT = -1; api.draw(performance.now() / 1000, true); },
    draw(t, force) { if (!force && t - lastT < 1 / 24) return; lastT = t; if (what.img) return; try { aim(); c2.aspect = 1; c2.updateProjectionMatrix(); r2.render(s.scene, c2); } catch (e) { /* the window keeps its last picture */ } },
    snap() { if (what.img) return what.img; api.draw(0, true); return cv.toDataURL('image/jpeg', 0.86); },
    // a still picture of the house from any camera, for the result's small pictures (the window draws its own picture again at once)
    still(eye, at, fov = 20, w = 330, h = 216) { try { const c3 = new THREE.PerspectiveCamera(fov, w / h, 0.1, 300); c3.position.copy(eye); c3.lookAt(at); r2.setPixelRatio(1); r2.setSize(w, h, false); r2.render(s.scene, c3);
      const url = cv.toDataURL('image/jpeg', 0.84); r2.setPixelRatio(2); r2.setSize(220, 220, false); lastT = -1; api.draw(0, true); return url; } catch (e) { return ''; } },
  };
  return api;
})();
// Dad on his bicycle, for the close-up window while he is away from the house: a drawn picture in the house's block style, at dusk on the lane
export const DAD_PIC = (() => { const face = faceSVG('dad', 120).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3b82"/><stop offset=".62" stop-color="#8a76b4"/><stop offset="1" stop-color="#e9a6a0"/></linearGradient></defs>
  <rect width="220" height="220" fill="url(#g)"/><rect y="168" width="220" height="52" fill="#3f6a4a"/><rect y="176" width="220" height="16" fill="#8f8478"/><circle cx="170" cy="40" r="3" fill="#fff6dc"/><circle cx="40" cy="30" r="2" fill="#fff6dc"/>
  <rect x="60" y="150" width="110" height="10" rx="5" fill="#2f5fa8"/><circle cx="58" cy="182" r="20" fill="none" stroke="#1f2a44" stroke-width="6"/><circle cx="168" cy="182" r="20" fill="none" stroke="#1f2a44" stroke-width="6"/>
  <path d="M58 182 L100 150 L150 150 L168 182 M100 150 L112 182" stroke="#c43a3a" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M140 140 l20 -4" stroke="#1f2a44" stroke-width="6" stroke-linecap="round"/>
  <svg x="50" y="22" width="120" height="120" viewBox="0 0 32 32">${face}</svg></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`; })();

// ---- the layer of things drawn over the picture, and things that follow a world point --------------------------------------------------------
export const layer = el('div', 'sc-layer'); view.append(layer);
const overs = [];
export function over(node, at, o = {}) { const it = { node, at, dx: o.dx || 0, dy: o.dy || 0, when: o.when || (() => true) }; overs.push(it); (o.into || layer).append(node); return it; }
function overTick() { for (const it of overs) { const p = it.when() ? scr(typeof it.at === 'function' ? it.at() : it.at, 60) : null; if (!p) { it.node.style.display = 'none'; continue; } it.node.style.display = ''; it.node.style.left = `${Math.round(p[0] + it.dx)}px`; it.node.style.top = `${Math.round(p[1] + it.dy)}px`; } }

// ---- Sensor Vision: its button at the bottom left; its device cards open beside the close-up window ---------------------------------------------
export const vision = makeVision(house, s, { into: view, onChange: (on) => snd(on ? 'visionOn' : 'visionOff') });
vision.button.dataset.instructTry = '';

// ---- sound -------------------------------------------------------------------------------------------------------------------------------
export function snd(name, ...a) { try { if (sound[name]) sound[name](...a); } catch (e) { /* sound is a nicety */ } }
let AC = null; const ac = () => { try { return AC || (AC = new (window.AudioContext || window.webkitAudioContext)()); } catch (e) { return null; } };
export function tone(f, at = 0, d = 0.2, v = 0.06, type = 'sine', slide = 0) { const c = ac(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.linearRampToValueAtTime(f + slide, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0008, t + d); o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.05); }
// the sounds of this level beside the house's own (BRIEF.md, "Sounds")
let tune = null;
export const SFX = {
  tick: (fast = false) => tone(fast ? 1900 : 1500, 0, 0.035, 0.035, 'square'),
  askOpen: () => { tone(660, 0, 0.25, 0.05, 'sine', 200); tone(990, 0.12, 0.3, 0.04); },
  askClose: () => tone(700, 0, 0.35, 0.04, 'sine', -260),
  buzz: () => tone(210, 0, 0.9, 0.03, 'sawtooth', 40),
  doorbell: () => { tone(988, 0, 0.7, 0.09, 'triangle'); tone(784, 0.36, 0.9, 0.09, 'triangle'); },
  bicycle: () => { tone(2600, 0, 0.12, 0.05, 'triangle'); tone(2600, 0.18, 0.18, 0.05, 'triangle'); },
  clunk: () => { tone(90, 0, 0.3, 0.2, 'triangle', -30); tone(60, 0.05, 0.5, 0.12, 'sine'); },
  windDown: () => tone(320, 0, 1.2, 0.05, 'sawtooth', -260),
  windUp: () => tone(120, 0, 0.8, 0.04, 'sawtooth', 220),
  key: () => { tone(1800, 0, 0.05, 0.05, 'square'); tone(1300, 0.12, 0.08, 0.06, 'square'); tone(900, 0.3, 0.12, 0.06, 'triangle'); },
  breath: () => { snd('breath'); tone(200, 0.3, 2.4, 0.02, 'sine', 140); },
  shout: () => { for (let i = 0; i < 5; i++) tone(520 + i * 40, i * 0.05, 0.3, 0.05, 'sawtooth', 160); },
  spoon: () => { tone(2900, 0, 0.08, 0.04, 'triangle'); tone(2400, 0.09, 0.12, 0.03, 'triangle'); },
  cheer: () => { snd('popper'); for (let i = 0; i < 12; i++) tone(500 + Math.random() * 500, 0.2 + i * 0.07, 0.18, 0.04, 'triangle', 120); },
  laugh: () => { for (let i = 0; i < 6; i++) tone(300 - i * 12, i * 0.12, 0.09, 0.06, 'triangle'); },
  sing: () => { const n = [392, 392, 440, 392, 523, 494]; n.forEach((f, i) => tone(f, i * 0.4, 0.36, 0.04, 'sine')); },
  // the party music: from Nook's speakers, clean; or from the old record player, with a crackle. It is the only music in this level.
  music(on, from = 'speakers') { if (tune) { clearInterval(tune); tune = null; } if (!on) return; const n = [392, 392, 440, 392, 523, 494, 392, 392, 440, 392, 587, 523]; let i = 0;
    tune = setInterval(() => { if (!clockRate.k) return; tone(n[i % n.length], 0, 0.34, from === 'player' ? 0.035 : 0.045, from === 'player' ? 'triangle' : 'sine'); if (from === 'player' && Math.random() < 0.5) tone(5000 + Math.random() * 2000, 0.1, 0.02, 0.01, 'square'); i++; }, 420); },
};

// ---- bubbles above heads, one at a time -------------------------------------------------------------------------------------------------------
let bub = null;
export function speak(who, text, at) { hush(); const where = at || (() => { const f = folk[who]; if (!f || !vis(f.root)) return null; const v = f.headTop(); v.y += 0.15; return scr(v, 40); }); bub = bubble(view, { who, text, at: where }); return bub; }
export function hush() { if (bub) { bub.remove(); bub = null; } }

// ---- the toys: everything a child sees answers the pointer (house/alive.js); a click on empty floor gives a small pale ring and a soft tap ---------
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let hovT = 0;
export const toyOff = { on: false };
const toyAt = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); const hit = ray.intersectObjects(alive.toys, true).find((h) => vis(h.object)); return hit ? hit.object : null; };
canvas.addEventListener('pointermove', (e) => { if (toyOff.on) return; const now = performance.now(); if (now - hovT < 90) return; hovT = now; alive.hover(toyAt(e)); });
export const missed = { fn: null };
canvas.addEventListener('click', (e) => { if (toyOff.on || document.body.dataset.instruct === 'on') return; if (alive.poke(toyAt(e))) return;
  const r = view.getBoundingClientRect(), ring = el('div', 'sc-tap'); ring.style.left = `${e.clientX - r.left}px`; ring.style.top = `${e.clientY - r.top}px`; view.append(ring); setTimeout(() => ring.remove(), 600); snd('pat'); if (missed.fn) missed.fn(e); });

// ---- the house's lamps, for Nook's main switch: off, only the path lights and the Sun Room's own lanterns stay on -------------------------------
export function houseLamps(k) { for (const id of Object.keys(ROOMS)) if (id !== 'sun' && house.lamp) house.lamp(id, k); if (house.lanternLight) house.lanternLight.intensity = 6 * Math.max(0.25, k); }

// ---- the tick ---------------------------------------------------------------------------------------------------------------------------
export const tickers = [];
let frames = 0;
s.tick = (t, dt) => {
  house.tick(t, dt); folk.tick(t, dt); s.viewH = view.clientHeight;
  for (const x of Object.values(dev)) if (x.ring) x.ring.visible = false;
  walkTick(dt * SPEED); for (const f of tickers) f(t, Math.min(dt, 0.1)); overTick(); close.draw(t);
  if (++frames === 30) window.ready = true;
};
export function go() { setScene(s); start(); ambience('dusk'); }
window.sc = { folk, house, s, cam, THREE, heightPx, scr, W, close };
