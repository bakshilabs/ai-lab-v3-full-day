// The world map screen (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md, section 3.4): the world that a child can come back to from any game.
// The seven towns of chapter 1 (Community Planners is the one without a number) each have a sign that can be pressed; finished towns are in full colour with a tick; the ribbon of light runs along the roads
// through the finished towns; towns 7 to 12 are pale landmarks without signs. One press on a sign dives towards that town and opens its game.
//
// Address: index.html?from=<id>, where id is the game the child came from ('eco', 'plan', 'roads', 'sky', 'robot', 'wild', 'power'): the camera starts low over
// that town and rises to the whole world in one and a half seconds. For checking only: ?worlddone= and ?worldstarted= (state.js), ?corner=on shows the round
// house button off the site, ?badge=1 shows the bare map from straight above for the Future Earth Explorer badge (../explorer/art/explorer-badge.mjs), ?nogo stays on the page after a press (window.world.went says where it would have gone), ?hold=<seconds> holds the rise there.
import { ui, btn, $ } from '../level-kit/shell.js';
import { newScene, setScene, start, plate, cam, drawSky, renderer, QS, THREE } from '../level-kit/stage.js';
import { cornerButton } from '../pressable/pressable.js';
import { buildWorld, TOWNS, town, wx, wz } from '../city-streets/journey/world.js';
import { playPiece, isOn as musicOn, setOn as setMusic, playing } from '../game/music.js';
import { worldState, CHAPTER1, ORDER2, ORDER3, ALL, NAMES, chapter2Reached, chapter3Reached } from './state.js';
import { sky3, TICKS3 } from './mars/sky3.js';
import { SIGN_AT2 as SIGN_AT_ALL, roundSign, MAP2 } from './signs2.js';
import { arrive, mapLook } from './arrive.js';
import { WORDS as W } from './words.js';
import { word } from '../explorer/words.js';
import { openPassport, passportButton, passportAsked } from '../explorer/passport.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, mix3 = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const ONSITE = /\/eco-town\/concepts\/world\//.test(location.pathname);
// Chapter 2 (games 7 to 12): the map shows all twelve towns when the child comes from a game of chapter 2 (?from=fest), when ?chapter=2 is given, or when
// a game of chapter 2 is finished or started on this device. Otherwise it is the chapter 1 map, exactly as before.
// Chapter 3 (games 13 to 18): a child who comes from a game on Mars is sent on to the map of Mars; from Space Station, or once a game of chapter 3 is reached,
// this map shows all the towns of Earth finished, with Space Station's sign and the red disc of Mars in the sky (mars/sky3.js)
if (ORDER3.includes(QS.get('from')) && QS.get('from') !== 'station') location.replace(`mars/index.html${location.search}`);
const BADGE = QS.has('badge'); if (BADGE) { const st = document.createElement('style'); st.textContent = '.band, .plates, .world-tools, .press-corner, #label { display: none !important; }'; document.head.append(st); }   // the badge's picture: nothing but the world
const CH3 = QS.get('from') === 'station' || QS.get('chapter') === '3' || chapter3Reached();
const CH2 = CH3 || ORDER2.includes(QS.get('from')) || QS.get('chapter') === '2' || chapter2Reached();
const state = CH3 ? worldState(null, { chapter: 3 }) : CH2 ? worldState(null, { chapter: 2 }) : worldState(null), from = (CH2 ? ALL : CHAPTER1).includes(QS.get('from')) ? QS.get('from') : null;

// ---- the scene, in the look of every world map (arrive.js MAP_LOOK) ----------------------------------------------------------------------------------
const s = newScene(330, mapLook(null)); mapLook(s, { drawSky, renderer, THREE });
Object.assign(s, { still: true, minAspect: 1.7, bloom: 0.4, ao: 0.6 }); cam.far = 2400;
const world = buildWorld(s.g, { done: state.done, streets: true });
// the sun's shadows cover the whole map
{ const c = s.sun.shadow.camera, half = 360, k = half / 62, [x, z] = [-170, 30], d = mapLook(null).sun; s.sun.target.position.set(x, 0, z); s.sun.position.set(x + d[0] * k, d[1] * k, z + d[2] * k); Object.assign(c, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75, far: 200 * k }); c.updateProjectionMatrix(); }

// ---- the signs: all seven can be pressed; the first town that is not finished is the next press ----------------------------------------------------
// Eco Town's sign stands a little lower and City Streets' a little higher than in the openings, so that the two signs and Power City's do not touch (16 Dec 2026)
const SIGN_AT = { eco: [wx(0), 24, wz(-1)], plan: [wx(19.5), 26, wz(7.5)], roads: [wx(25), 40, wz(-6)], sky: [wx(3), 32, wz(-21)], robot: [wx(-32), 28, wz(13)], wild: [wx(-2), 26, wz(17)], power: [wx(-25), 30, wz(-9)] };
let going = false;
const signs = {};
const num = (t) => (`${t.n}` ? `<b>${t.n}</b> ` : '');   // a town without a number has a sign with its name only
if (!CH2) for (const id of CHAPTER1) { const t = town(id), isDone = state.done.includes(id), isStarted = state.started.includes(id), isNext = id === state.next;
  const p = plate(s, '', SIGN_AT[id], `town wsign tap${isDone ? ' done' : ''}${isNext ? ' next' : ''}${num(t) ? '' : ' nonum'}`);
  p.el.innerHTML = `${num(t)}<span>${t.name}</span> ${isDone ? `<em class="fin">${W.done}</em>` : isStarted ? `<em>${W.started}</em>` : isNext ? `<em>${W.next}</em>` : ''}`;
  p.el.setAttribute('role', 'button'); p.el.onclick = () => go(id); signs[id] = p; }
// chapter 2: the seven towns of chapter 1 are small round yellow ticks that can be pressed (the name shows under the pointer); the six of chapter 2 have the
// signs above, and the first of them that is not finished is the next press
// on this screen the six signs of chapter 2 are a little smaller (world-map.css, .wsign.ch2) and stand where none touches another sign or a tick, each over
// or beside its own town: Rocket Base's above Impossible Inventions', Rescue Crew's just south of its town, the others above theirs (16 Dec 2026). The
// openings keep SIGN_AT2 of signs2.js, where only one large sign shows
const SIGN_AT_CH2 = { ...SIGN_AT_ALL, fest: [wx(7), 30, wz(-14.3)], inv: [wx(9.7), 30, wz(-29.5)], surp: [wx(-11.1), 30, wz(8.8)], port: [wx(28.6), 30, wz(12.3)],
  resc: [wx(10.3), 8, wz(19.9)], rock: [wx(36.3), 30, wz(-37.3)] };
const AT3 = { ...SIGN_AT_ALL }; for (const id in TICKS3) { const [x, y, z] = TICKS3[id]; AT3[id] = [wx(x), y, wz(z)]; }   // in chapter 3 all twelve are small round ticks
if (CH2) for (const id of ALL) { const t = town(id), ch1 = CH3 || CHAPTER1.includes(id), isDone = state.done.includes(id), isStarted = state.started.includes(id), isNext = id === state.next; let p;
  if (ch1) { p = roundSign(s, plate, id, 'tick', false, CH3 ? AT3 : SIGN_AT_ALL); p.el.classList.add('tap'); delete p.el.dataset.told; p.el.dataset.pressShine = 'no'; }
  else { p = plate(s, '', SIGN_AT_CH2[id], `town wsign ch2 tap${isDone ? ' done' : ''}${isNext ? ' next' : ''}`);
    p.el.innerHTML = `<b>${t.n}</b> <span>${t.name}</span> ${isDone ? `<em class="fin">${W.done}</em>` : isStarted ? `<em>${W.started}</em>` : isNext ? `<em>${W.next}</em>` : ''}`; }
  p.el.setAttribute('role', 'button'); p.el.onclick = () => go(id); signs[id] = p; }

// ---- the way to Game 0, "Start here": a small yellow board on a post with a flag, on the grass at the lower left. It can always be pressed and never has the travelling outline ------
const INTRO_AT = [CH3 ? -455 : CH2 ? -440 : -392, 0, 180];
const intro = plate(s, '', INTRO_AT, 'town wsign nonum intro'); intro.el.innerHTML = `<i class="in-flag" aria-hidden="true"></i><span>${word('W-starthere-name')}</span><i class="in-post" aria-hidden="true"></i>`;
intro.el.dataset.pressable = ''; intro.el.setAttribute('role', 'button'); intro.el.onclick = () => { if (going) return; going = true; const url = new URL('../start-here/index.html', location.href).href; window.world.went = url; if (!QS.has('nogo')) location.href = url; };

// ---- the ribbon, the movers and the clouds, drawn at once (no cloud sequence here) -----------------------------------------------------------------
const a = arrive({ THREE, scene: s, world, signs: (id) => signs[id], state: CH3 ? { done: ALL, here: null, chapter: 2 } : state, instant: true });
const k3 = CH3 ? sky3({ s, plate, view: $('view'), state, map: true, words: W, ...(BADGE ? { marsAt: [0.72, 0.17] } : {}), onStation: () => { if (going) return; going = true; leave('station'); }, onMars: () => { if (going) return; going = true; location.href = new URL('mars/index.html', location.href).href; } }) : null;

// ---- the camera: it starts low over the town the child came from and rises to the whole world --------------------------------------------------------
const MAP = BADGE ? { eye: [-75, 640, -59.5], at: [-75, 0, -60], fov: 40 } : CH2 ? MAP2 : { eye: [-176, 392, 314], at: [-166, 0, 18], fov: 40 };
const low = (id) => { const t = town(id), x = wx(t.c[0]), z = wz(t.c[1]); return { eye: [x - 8, 70, z + 92], at: [x, 0, z], fov: 44 }; };
const START = from ? low(from) : MAP; Object.assign(s, { eye: [...START.eye], at: [...START.at], fov: START.fov });
let riseT = from ? 0 : 1.5; const RISE = 1.5, HOLD = QS.has('hold') ? +QS.get('hold') : null;
let dive = null;   // { id, t, from: view, to: view }
const seen = (v) => (k3 && !BADGE ? k3.view(v) : v);
const view = (k, A, B) => { const e = smooth(k), f = smooth(clamp(k * 1.25)); return { eye: mix3(A.eye, B.eye, e), at: mix3(A.at, B.at, f), fov: lerp(A.fov, B.fov, e) }; };
let lastT = 0;
s.tick = (t) => { const dt = lastT ? Math.min(0.25, t - lastT) : 0; lastT = t; world.tick(t); a.tick(t, dt);
  if (HOLD !== null) riseT = HOLD; else if (riseT < RISE) riseT += dt;
  if (!going) { const up = riseT >= RISE; for (const id in signs) if (id !== from) signs[id].hide = !up; intro.hide = !up; }   // while the camera rises only the sign of the town the child came from shows; the others would slide under the band and the picture's edge
  if (!dive) { const v = view(riseT / RISE, START, MAP); Object.assign(s, seen(v)); }
  else { dive.t += dt; const v = view(dive.t / 0.8, dive.from, dive.to); Object.assign(s, v); if (dive.t >= 0.8 && !dive.went) { dive.went = true; leave(dive.id); } }
  if (k3) k3.tick(t, dt, $('view').clientWidth, $('view').clientHeight); };

// ---- a press on a sign: the camera dives towards that town for 0.8 seconds and the game opens ------------------------------------------------------
function go(id) { if (going) return; going = true; for (const p of [...Object.values(signs), intro, ...(k3 ? [k3.sign, k3.mars].filter(Boolean) : [])]) p.hide = true; const t = town(id), x = wx(t.c[0]), z = wz(t.c[1]);
  dive = { id, t: 0, from: { eye: [...s.eye], at: [...s.at], fov: s.fov }, to: { eye: [x, 60, z + 70], at: [x, 0, z], fov: 44 } }; }
function leave(id) { const url = new URL(NAMES[id][1], location.href).href; window.world.went = url; if (!QS.has('nogo')) location.href = url; }

// ---- the band: Florence's sentence; the corner: the round house button (on the site only); the music button at the top right ------------------------
const all = (CH2 ? ALL : CHAPTER1).every((id) => state.done.includes(id));
// all twelve finished: the second form for twelve towns is not written yet (NEW-WORDS.md, worldAll2), so the usual sentence stands until it is
ui({ say: all ? (CH2 ? W.worldAll2 || W.world : W.worldAll) : W.world, tray: [] });
if (ONSITE || QS.get('corner') === 'on') {
  // the round house button: one step up from the world map, to the AI Lab start page (section 3.3); the words under the pointer come from cornerButton's says
  cornerButton({ into: $('view'), label: W.home, says: W.home, icon: 'home', buttonClass: 'btn', map: () => { location.href = new URL('../../../', location.href).href; } }); }
const tools = document.createElement('div'); tools.className = 'world-tools';
const musicWords = () => (musicOn() ? W.musicOn : W.musicOff);
const musicBtn = btn(musicWords(), 'small', () => { setMusic(!musicOn()); musicBtn.textContent = musicWords(); if (musicOn()) music(); });
tools.append(passportButton({ chapter: CH3 ? 3 : CH2 ? 2 : 1 }), musicBtn); $('view').append(tools);   // the Explorer Passport, to the left of the music button

// ---- music: Flowerbed Fields, quietly; at once when the browser allows it after the press that brought the child here, and otherwise from the first press --
let wanted = null; const music = () => { wanted = { name: 'flowerbed-fields', vol: 0.14 }; playPiece(wanted.name, wanted.vol); };
music(); addEventListener('pointerdown', music, { once: true, capture: true });

window.world = { chapter: CH3 ? 3 : CH2 ? 2 : 1, sky: k3, state, went: null, arrive: a, signs, music: () => ({ wanted, on: musicOn(), now: playing() }), go, get rising() { return riseT < RISE; } };
setScene(s); start(); if (passportAsked()) openPassport({ chapter: window.world.chapter });   // ?passport=1: the start page's button
