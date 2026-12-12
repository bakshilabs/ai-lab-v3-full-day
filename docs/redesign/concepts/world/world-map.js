// The world map screen (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md, section 3.4): the world that a child can come back to from any game.
// The six towns of chapter 1 each have a sign that can be pressed; finished towns are in full colour with a tick; the ribbon of light runs along the roads
// through the finished towns; towns 7 to 12 are pale landmarks without signs. One press on a sign dives towards that town and opens its game.
//
// Address: index.html?from=<id>, where id is the game the child came from ('eco', 'roads', 'sky', 'robot', 'wild', 'power'): the camera starts low over
// that town and rises to the whole world in one and a half seconds. For checking only: ?worlddone= and ?worldstarted= (state.js), ?corner=on shows the round
// house button off the site, ?nogo stays on the page after a press (window.world.went says where it would have gone), ?hold=<seconds> holds the rise there.
import { ui, btn, $ } from '../level-kit/shell.js';
import { newScene, setScene, start, plate, cam, drawSky, renderer, QS, THREE } from '../level-kit/stage.js';
import { cornerButton } from '../pressable/pressable.js';
import { buildWorld, TOWNS, town, wx, wz } from '../city-streets/journey/world.js';
import { playPiece, isOn as musicOn, setOn as setMusic, playing } from '../game/music.js';
import { worldState, ORDER, NAMES } from './state.js';
import { arrive, mapLook } from './arrive.js';
import { WORDS as W } from './words.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, mix3 = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const ONSITE = /\/eco-town\/concepts\/world\//.test(location.pathname);
const state = worldState(null), from = ORDER.includes(QS.get('from')) ? QS.get('from') : null;

// ---- the scene, in the look of every world map (arrive.js MAP_LOOK) ----------------------------------------------------------------------------------
const s = newScene(330, mapLook(null)); mapLook(s, { drawSky, renderer, THREE });
Object.assign(s, { still: true, minAspect: 1.7, bloom: 0.4, ao: 0.6 }); cam.far = 2400;
const world = buildWorld(s.g, { done: state.done, streets: true });
// the sun's shadows cover the whole map
{ const c = s.sun.shadow.camera, half = 360, k = half / 62, [x, z] = [-170, 30], d = mapLook(null).sun; s.sun.target.position.set(x, 0, z); s.sun.position.set(x + d[0] * k, d[1] * k, z + d[2] * k); Object.assign(c, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75, far: 200 * k }); c.updateProjectionMatrix(); }

// ---- the signs: all six can be pressed; the first town that is not finished is the next press ----------------------------------------------------
const SIGN_AT = { eco: [wx(0), 30, wz(-1)], roads: [wx(25), 32, wz(-6)], sky: [wx(3), 32, wz(-21)], robot: [wx(-32), 28, wz(13)], wild: [wx(-2), 26, wz(17)], power: [wx(-25), 30, wz(-9)] };
let going = false;
const signs = {};
for (const id of ORDER) { const t = town(id), isDone = state.done.includes(id), isStarted = state.started.includes(id), isNext = id === state.next;
  const p = plate(s, '', SIGN_AT[id], `town wsign tap${isDone ? ' done' : ''}${isNext ? ' next' : ''}`);
  p.el.innerHTML = `<b>${t.n}</b><span>${t.name}</span>${isDone ? `<em class="fin">${W.done}</em>` : isStarted ? `<em>${W.started}</em>` : isNext ? `<em>${W.next}</em>` : ''}`;
  p.el.setAttribute('role', 'button'); p.el.onclick = () => go(id); signs[id] = p; }

// ---- the ribbon, the movers and the clouds, drawn at once (no cloud sequence here) -----------------------------------------------------------------
const a = arrive({ THREE, scene: s, world, signs: (id) => signs[id], state, instant: true });

// ---- the camera: it starts low over the town the child came from and rises to the whole world --------------------------------------------------------
const MAP = { eye: [-176, 392, 314], at: [-166, 0, 18], fov: 40 };
const low = (id) => { const t = town(id), x = wx(t.c[0]), z = wz(t.c[1]); return { eye: [x - 8, 70, z + 92], at: [x, 0, z], fov: 44 }; };
const START = from ? low(from) : MAP; Object.assign(s, { eye: [...START.eye], at: [...START.at], fov: START.fov });
let riseT = from ? 0 : 1.5; const RISE = 1.5, HOLD = QS.has('hold') ? +QS.get('hold') : null;
let dive = null;   // { id, t, from: view, to: view }
const view = (k, A, B) => { const e = smooth(k), f = smooth(clamp(k * 1.25)); return { eye: mix3(A.eye, B.eye, e), at: mix3(A.at, B.at, f), fov: lerp(A.fov, B.fov, e) }; };
let lastT = 0;
s.tick = (t) => { const dt = lastT ? Math.min(0.25, t - lastT) : 0; lastT = t; world.tick(t); a.tick(t, dt);
  if (HOLD !== null) riseT = HOLD; else if (riseT < RISE) riseT += dt;
  if (!dive) { const v = view(riseT / RISE, START, MAP); Object.assign(s, v); }
  else { dive.t += dt; const v = view(dive.t / 0.8, dive.from, dive.to); Object.assign(s, v); if (dive.t >= 0.8 && !dive.went) { dive.went = true; leave(dive.id); } } };

// ---- a press on a sign: the camera dives towards that town for 0.8 seconds and the game opens ------------------------------------------------------
function go(id) { if (going) return; going = true; for (const p of Object.values(signs)) p.hide = true; const t = town(id), x = wx(t.c[0]), z = wz(t.c[1]);
  dive = { id, t: 0, from: { eye: [...s.eye], at: [...s.at], fov: s.fov }, to: { eye: [x, 60, z + 70], at: [x, 0, z], fov: 44 } }; }
function leave(id) { const url = new URL(NAMES[id][1], location.href).href; window.world.went = url; if (!QS.has('nogo')) location.href = url; }

// ---- the band: Florence's sentence; the corner: the round house button (on the site only); the music button at the top right ------------------------
const all = ORDER.every((id) => state.done.includes(id));
ui({ say: all ? W.worldAll : W.world, tray: [] });
const HOUSE = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M3 11.5L12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/></svg>';
if (ONSITE || QS.get('corner') === 'on') {
  // Until the round button's builder adds icon: 'home' and says to cornerButton() (section 3.5), the house is put in here and the words under the pointer are this page's own
  const c = cornerButton({ into: $('view'), label: W.home, buttonClass: 'btn', map: () => { location.href = new URL('../../../', location.href).href; } });
  c.el.querySelector('svg').outerHTML = HOUSE; const says = document.createElement('span'); says.className = 'world-says'; says.dataset.told = 'picture'; says.textContent = W.home; c.el.append(says); c.el.classList.add('world-corner'); }
const tools = document.createElement('div'); tools.className = 'world-tools';
const musicWords = () => (musicOn() ? W.musicOn : W.musicOff);
const musicBtn = btn(musicWords(), 'small', () => { setMusic(!musicOn()); musicBtn.textContent = musicWords(); if (musicOn()) music(); });
tools.append(musicBtn); $('view').append(tools);

// ---- music: Flowerbed Fields, quietly; at once when the browser allows it after the press that brought the child here, and otherwise from the first press --
let wanted = null; const music = () => { wanted = { name: 'flowerbed-fields', vol: 0.14 }; playPiece(wanted.name, wanted.vol); };
music(); addEventListener('pointerdown', music, { once: true, capture: true });

window.world = { state, went: null, arrive: a, signs, music: () => ({ wanted, on: musicOn(), now: playing() }), go, get rising() { return riseT < RISE; } };
setScene(s); start();
