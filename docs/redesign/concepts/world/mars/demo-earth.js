// For checking sky3.js: demo.html?here=station is a stand-in for Space Station's opening on the map of Earth, and demo.html?here=station&screen=map is the world map
// screen as it will be in chapter 3, built the way ../world-map.js builds it (CHANGES-NEEDED.md gives the change to that file). Nothing here is a page for children.
import { ui, says, btn, $ } from '../../level-kit/shell.js';
import { newScene, setScene, start, plate, cam, drawSky, renderer, QS, THREE } from '../../level-kit/stage.js';
import { beep } from '../../level-kit/sound.js';
import { cornerButton } from '../../pressable/pressable.js';
import { buildWorld, town, wx, wz } from '../../city-streets/journey/world.js';
import { ORDER, ORDER2, ALL } from '../state.js';
import { roundSign, SIGN_AT2, MAP2 } from '../signs2.js';
import { chapter2Towns } from '../towns2.js';
import { arrive, mapLook } from '../arrive.js';
import { titleBeat } from '../title.js';
import { WORDS as W } from '../words.js';
import { worldState3, NAMES3 } from './state3.js';
import { sky3 } from './sky3.js';
const map = QS.get('screen') === 'map', state = worldState3(map ? null : 'station');
const s = newScene(330, mapLook(null)); mapLook(s, { drawSky, renderer, THREE }); Object.assign(s, { still: true, minAspect: 1.7, bloom: 0.4, ao: 0.6 }, MAP2); cam.far = 2400;
{ const c = s.sun.shadow.camera, half = 360, k = half / 62, [x, z] = [-170, 30], d = mapLook(null).sun; s.sun.target.position.set(x, 0, z); s.sun.position.set(x + d[0] * k, d[1] * k, z + d[2] * k); Object.assign(c, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75, far: 200 * k }); c.updateProjectionMatrix(); }
const world = buildWorld(s.g, { done: ALL, streets: true }); chapter2Towns(world, { done: ALL });
const signs = {}; const AT = { ...SIGN_AT2, fest: [wx(7), 30, wz(-14.3)], inv: [wx(9.7), 30, wz(-29.5)], surp: [wx(-11.1), 30, wz(8.8)], port: [wx(28.6), 30, wz(12.3)], resc: [wx(10.3), 8, wz(19.9)], rock: [wx(36.3), 30, wz(-37.3)] };   // the places of ../world-map.js
for (const id of ALL) { if (!map || ORDER.includes(id)) { signs[id] = roundSign(s, plate, id, 'tick', false, SIGN_AT2); if (map) { signs[id].el.classList.add('tap'); delete signs[id].el.dataset.told; signs[id].el.dataset.pressShine = 'no'; } }
  else { const t = town(id), p = plate(s, '', AT[id], 'town wsign ch2 tap done'); p.el.innerHTML = `<b>${t.n}</b> <span>${t.name}</span> <em class="fin">${W.done}</em>`; signs[id] = p; } }
// all twelve are uncovered together: arrive() is told that only chapter 1 is finished, so it shows the six of chapter 2 at the same moment as chapter 1's, with the chord;
// their models are already in full colour, because chapter2Towns() above did its work first
const a = arrive({ THREE, scene: s, world, signs: (id) => signs[id], state: map ? { done: ALL, here: null, chapter: 2 } : { done: ORDER, here: null, chapter: 2 }, wait: !map, instant: map, note: (f) => beep(f, 0.12), done: () => { if (!map) says(['(Here the opening shows its first sentence, about the journey so far.)']); } });
const k = sky3({ s, plate, view: $('view'), state, map, words: W, wait: !map, onStation: () => { window.demo.pressed = 'station'; }, onMars: () => { window.demo.pressed = 'mars'; } });
k.onOver = () => { if (!map) { beep(784, 0.12); says(['(Here it asks for the click on the sign.)']); } };
let lastT = 0; s.tick = (t) => { const dt = lastT ? Math.min(0.25, t - lastT) : 0; lastT = t; world.tick(t); a.tick(t, dt); if (!map && a.over && a.T > 2) k.begin(); Object.assign(s, k.view(MAP2)); k.tick(t, dt, $('view').clientWidth, $('view').clientHeight); };
cornerButton({ into: $('view'), label: 'Map', buttonClass: 'btn', icon: map ? 'home' : 'map', map: () => {} }); ui({ say: map ? W.world : [], tray: [] });
if (map) { const d = document.createElement('div'); d.className = 'world-tools'; d.append(btn(W.musicOn, 'small', () => {})); $('view').append(d); }
const title = map ? null : titleBeat({ name: NAMES3.station[1], onStart: () => a.begin() });
window.demo = { arrive: a, sky: k, signs, start: () => title && title.press(), pressed: null, cam }; setScene(s); start();
