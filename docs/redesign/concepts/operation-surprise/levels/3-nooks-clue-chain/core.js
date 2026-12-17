// Nook's Clue Chain's core: the hall at 15:00 seen from just inside the front door, the people, Nook's hub, the stage over the picture on which the
// clue machine is drawn (machine.js), the toys, small sounds and helpers. level.js runs the steps. The camera never moves in this level.
import '../../../level-kit/shell.js';
import { says, setTray, btn } from '../../../level-kit/shell.js';
import { newScene, setScene, start, QS, SPEED, cam, view, THREE, canvas } from '../../../level-kit/stage.js';
import { buildHouse } from '../../house/house.js';
import { buildFolk } from '../../house/folk.js';
import { HOURS, PARTY, CAMERAS, H } from '../../house/layout.js';
import { makeHat } from '../../house/hat.js';
import { bubble, makeSaid } from '../../house/said.js';
import { makeAlive } from '../../house/alive.js';
import { sound, ambience } from '../../house/house-sound.js';
import { shelf } from '../../house/nook.js';
import { load } from '../../house/record.js';
import { P } from '../../house/parts.js';

export { THREE, view, cam, QS, SPEED, says, setTray, btn, canvas };
export const AT = QS.get('at') || '';
export const NEXT_WORDS = QS.get('next') || '';
const colourName = (() => { try { return QS.get('colour') || load().colour || 'teal'; } catch (e) { return 'teal'; } })();
export const COLOUR = PARTY[colourName] ? colourName : 'teal';
export const PARTY_HEX = PARTY[COLOUR];
export const W = (e, s, y = 0) => P(e, s, y);

// ---- the scene: the hall at 15:00, the camera of the house's postcard "chain" (just inside the front door, at a child's eye height) ----------------
export const s = newScene(60);
export const house = buildHouse(s, { hour: HOURS.chain, open: 'none', colour: COLOUR });
const C = CAMERAS.chain;
Object.assign(s, { eye: C.eye, at: C.at, fov: C.fov, still: true, minAspect: 1.7 });
export const folk = buildFolk(house.root, { colour: COLOUR });
export const hat = makeHat(view, { colour: COLOUR, n: 0 });
export const alive = makeAlive(house, folk, { sound });
export const said = makeSaid(view);
if (house.van) house.van.visible = false;
for (const x of Object.values(house.devices || {})) if (x.ring) x.ring.visible = false;

// Nook's hub hangs lower and a little further east in the stairwell than in the house, so that it hangs under the row of portholes and its pan can be
// seen (QUESTIONS.md). Its rod is lengthened to reach the ceiling.
export const HUB = { e: 30.25, s: 14.6, y: 3.05 };
{ const hb = house.hub, was = hb.root.position.y, p = W(HUB.e, HUB.s, HUB.y), loc = hb.root.parent.worldToLocal(p.clone()); hb.root.position.copy(loc);
  const rod = hb.root.children[0]; if (rod) { const d = was - loc.y; rod.scale.y = 1 + d / Math.max(0.5, H.roof - H.f0 - (was - 0.05)); rod.position.y = hb.r * 0.9; } }
// an eyelid inside the hub's globe, so that Nook's eye can be half shut (practice mode) and open wide when it has a guess
export const lid = (() => { const hb = house.hub, r = hb.r, m = new THREE.Mesh(new THREE.SphereGeometry(r * 0.3, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#f2e8d4' }));
  m.position.set(0, 0, r * 0.5); m.scale.z = 0.42; hb.eye.add(m); const api = { k: 0.5, goal: 0.5, m };
  // k: 0 open wide, 1 shut. The lid is a dome turned down over the iris
  api.tick = (dt) => { api.k += Math.max(-dt * 4, Math.min(dt * 4, api.goal - api.k)); m.rotation.x = -Math.PI / 2 + (1 - api.k) * 1.35; m.visible = api.k > 0.04; };
  return api; })();
export function hubPx() { const hb = house.hub, q = new THREE.Vector3(); hb.root.getWorldPosition(q); const top = q.clone(); top.y += hb.r; const bot = q.clone(); bot.y -= hb.r + 0.45;
  return { c: scr(q), top: scr(top), bot: scr(bot), r: Math.abs((scr(top) || [0, 0])[1] - (scr(q) || [0, 0])[1]) }; }

// ---- the people: Juno and Teddy on the stairs with their chins on the banister, Granny Wren in the kitchen doorway with a cup of tea -------------
export const SPOTS = { juno: [23.75, 13.55, 0.98], teddy: [23.75, 14.55, 1.62], granny: [31.25, 13.95, 0] };
const eyeV = new THREE.Vector3(...C.eye);
export const faceCam = (f) => Math.atan2(eyeV.x - f.root.position.x, eyeV.z - f.root.position.z);
for (const id of ['juno', 'teddy']) { const [e, sv, dy] = SPOTS[id]; folk[id].show().atPlan(e, sv, 0, dy).pose('chin').expr(id === 'juno' ? 'o' : 'grin'); folk[id].face(faceCam(folk[id]) * 0.55 + 0.75); }
{ const [e, sv] = SPOTS.granny; folk.granny.show().atPlan(e, sv, 0, 0).pose('hold').expr('smile'); folk.granny.face(faceCam(folk.granny)); }
// Granny's cup of tea (a cup with a saucer), held in front of her
export const cup = (() => { const g = new THREE.Group(), white = new THREE.MeshLambertMaterial({ color: '#fbfaf4' });
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.18, 18), white); c.position.y = 0.09; g.add(c);
  const tea = new THREE.Mesh(new THREE.CircleGeometry(0.11, 18), new THREE.MeshLambertMaterial({ color: '#b07a4a' })); tea.rotation.x = -Math.PI / 2; tea.position.y = 0.17; g.add(tea);
  const sau = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.03, 22), white); g.add(sau);
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.018, 6, 12), white); h.position.set(0.15, 0.1, 0); g.add(h);
  const p = W(SPOTS.granny[0] - 0.05, SPOTS.granny[1] - 0.42, H.f0 + 1.02); g.position.copy(house.root.worldToLocal(p.clone())); house.root.add(g); return { g, tea }; })();
export const heads = { juno: () => scr(headTopOf('juno')), teddy: () => scr(headTopOf('teddy')), granny: () => scr(headTopOf('granny')) };
export function headTopOf(id) { return folk[id].headTop(); }

// ---- the stage over the picture: a 1280 by 530 board that is scaled to the picture, so that the clue machine keeps its shape at every size ----------
export const DW = 1280, DH = 530;
export const stage = document.createElement('div'); stage.className = 'cc-stage'; view.append(stage);
export const geo = { k: 1, ox: 0, oy: 0 };
function fitStage() { const w = view.clientWidth, h = view.clientHeight; const k = Math.min(w / DW, h / DH); geo.k = k; geo.ox = (w - DW * k) / 2; geo.oy = (h - DH * k) / 2;
  stage.style.transform = `translate(${geo.ox}px, ${geo.oy}px) scale(${k})`; }
new ResizeObserver(fitStage).observe(view); fitStage();
// a point on the stage, in page pixels; and a page point on the stage
export const pageOf = (x, y) => { const r = view.getBoundingClientRect(); return [r.left + geo.ox + x * geo.k, r.top + geo.oy + y * geo.k]; };
export const stageOf = (cx, cy) => { const r = view.getBoundingClientRect(); return [(cx - r.left - geo.ox) / geo.k, (cy - r.top - geo.oy) / geo.k]; };
// a world point on the view, in the view's pixels; and on the stage
export function scr(p) { if (!p) return null; const v = p.clone().project(cam); if (v.z > 1 || v.z < -1) return null; return [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight]; }
export const onStage = (p) => { const q = scr(p); return q ? [(q[0] - geo.ox) / geo.k, (q[1] - geo.oy) / geo.k] : null; };
export const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

// ---- sound -------------------------------------------------------------------------------------------------------------------------------
export function snd(name, ...a) { try { if (sound[name]) sound[name](...a); } catch (e) { /* sound is a nicety */ } }
let AC = null; const ac = () => { try { return AC || (AC = new (window.AudioContext || window.webkitAudioContext)()); } catch (e) { return null; } };
export function tone(f, at = 0, d = 0.2, v = 0.06, type = 'sine', slide = 0) { const c = ac(); if (!c) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.linearRampToValueAtTime(f + slide, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0008, t + d); o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + 0.05); }
// the sounds this level needs beside the house's own: each marble's own pitch as it rolls, the bright click of a join, a drop into the brass pan,
// a cork's soft pop, a funnel's glassy clink, the porthole scenes' doorbell, oven bell, milk bottle, Teddy's three notes and the stair lights' ripple
export const SFX = {
  roll: (k = 0) => { const f = [880, 990, 1110, 1245, 1400][k % 5]; for (let i = 0; i < 5; i++) tone(f - i * 40, i * 0.07, 0.06, 0.025, 'triangle'); },
  join: () => { tone(2200, 0, 0.08, 0.09, 'square'); tone(1650, 0.03, 0.18, 0.08, 'triangle'); tone(2600, 0.08, 0.16, 0.05, 'triangle'); },
  drop: (k = 0) => { tone(520 + k * 40, 0, 0.14, 0.1, 'triangle', -120); tone(1500, 0.02, 0.1, 0.03, 'triangle'); },
  pop: () => { tone(320, 0, 0.09, 0.12, 'sine', -180); tone(160, 0.04, 0.08, 0.05, 'triangle'); },
  clinkGlass: () => { tone(2400, 0, 0.16, 0.06, 'triangle'); tone(3100, 0.05, 0.14, 0.04, 'triangle'); },
  doorbell: () => { tone(988, 0, 0.6, 0.07, 'triangle'); tone(784, 0.3, 0.8, 0.07, 'triangle'); },
  ovenBell: () => { tone(1760, 0, 0.5, 0.06); tone(1760, 0.18, 0.5, 0.05); },
  bottle: () => { tone(500, 0, 0.12, 0.06, 'triangle', 300); tone(1300, 0.14, 0.12, 0.05, 'triangle'); },
  teddy: () => { tone(523, 0, 0.14, 0.05, 'triangle'); tone(587, 0.14, 0.14, 0.05, 'triangle'); tone(659, 0.28, 0.2, 0.05, 'triangle', 60); },
  ripple: () => { for (let i = 0; i < 8; i++) tone(1400 + i * 120, i * 0.06, 0.12, 0.02, 'sine'); },
  sad: () => { tone(330, 0, 0.3, 0.04, 'sine', -60); },
  shutter: () => { for (let i = 0; i < 3; i++) tone(700 - i * 90, i * 0.05, 0.06, 0.04, 'triangle'); },
};

// ---- bubbles above heads -------------------------------------------------------------------------------------------------------------------
let bubbles = [];
export function speak(who, text, at) { hush(); const b = bubble(view, { who, text, at }); bubbles.push(b); return b; }
export function hush() { for (const b of bubbles) b.remove(); bubbles = []; }

// ---- Florence's words held until the child's next press ---------------------------------------------------------------------------------
// when a held sentence goes, Florence's box falls back to the step's own sentence (setFloor), so that it is never empty (BUILDER-RULES 4.7; handover pass)
let floor = '';
export function setFloor(text) { floor = text || ''; }
export function holdSay(text) { says([text]); const me = text; setTimeout(() => document.addEventListener('pointerdown', (e) => { if (e.target.closest && e.target.closest('#tray')) return; const p = document.querySelector('#say p'); if (p && p.textContent === me && floor && floor !== me) says([floor]); }, { once: true, capture: true }), 60); }

// ---- the toys: everything a child sees answers the pointer (house/alive.js); a click on empty floor or wall gives a small pale ring and a soft tap ---
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let hovT = 0;
export const toyOff = { on: false };
const toyAt = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); const hit = ray.intersectObjects(alive.toys, true).find((h) => { let p = h.object; while (p) { if (!p.visible) return false; p = p.parent; } return true; }); return hit ? hit.object : null; };
canvas.addEventListener('pointermove', (e) => { if (toyOff.on) return; const now = performance.now(); if (now - hovT < 90) return; hovT = now; alive.hover(toyAt(e)); });
canvas.addEventListener('click', (e) => { if (toyOff.on || document.body.dataset.instruct) return; if (alive.poke(toyAt(e))) return; tapRing(e.clientX, e.clientY); snd('pat'); });
export function tapRing(cx, cy) { const r = view.getBoundingClientRect(), ring = el('div', 'cc-tap'); ring.style.left = `${cx - r.left}px`; ring.style.top = `${cy - r.top}px`; view.append(ring); setTimeout(() => ring.remove(), 600); }

// ---- the record's shelf, and the hat ----------------------------------------------------------------------------------------------------
export const baseClues = () => shelf({ ...load(), chain: undefined }).length;
export function setHat(n, bump = false) { hat.set(baseClues() + n, bump); house.setShelf(baseClues() + n); }

// ---- the tick ---------------------------------------------------------------------------------------------------------------------------
export const tickers = [];
export const clock = { t: 0 };
let frames = 0;
s.tick = (t, dt) => {
  const d = Math.min(dt, 0.1) * SPEED; clock.t += d;
  house.tick(t, dt); folk.tick(t, dt); s.viewH = view.clientHeight; lid.tick(d);
  for (const x of Object.values(house.devices || {})) if (x.ring) x.ring.visible = false;
  for (const f of tickers) f(clock.t, d);
  if (++frames === 30) window.ready = true;
};
export function go() { setScene(s); start(); ambience('hall'); }
window.cc = { folk, house, s, cam, THREE, geo };
