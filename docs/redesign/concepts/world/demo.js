// A demonstration page that stands in for a game's opening, so that the title beat and the arrival can be seen and checked before any game is joined.
// demo.html?here=robot | wild | power, or a game of chapter 2: fest | inv | surp | port | resc | rock (the signs then come from signs2.js). It does what an opening will do: build the world with streets: true, make the six signs, cover the map with arrive()'s
// clouds behind the title beat, and on "Start" play the music and call begin(). When the arrival ends, the destination's sign becomes the next press;
// pressing it (at any moment) calls finish() and starts a stand-in dive of three seconds. The dive and the band's words here are the demo's own, not a game's.
// window.demo: { arrive, title, start(), holdDive(seconds), music() } for the picture script.
import { ui, btn, says } from '../level-kit/shell.js';
import { newScene, setScene, start, plate, cam, drawSky, renderer, QS, THREE } from '../level-kit/stage.js';
import { beep } from '../level-kit/sound.js';
import { cornerButton } from '../pressable/pressable.js';
import { buildWorld, town, wx, wz } from '../city-streets/journey/world.js';
import { playPiece, playing } from '../game/music.js';
import { worldState, ORDER, ORDER2 } from './state.js';
import { chapterSigns, MAP2 } from './signs2.js';
import { arrive, mapLook } from './arrive.js';
import { titleBeat } from './title.js';
import { WORDS as W } from './words.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, mix3 = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const here = ['robot', 'wild', 'power', ...ORDER2].includes(QS.get('here')) ? QS.get('here') : 'robot', state = worldState(here);

const s = newScene(330, mapLook(null)); mapLook(s, { drawSky, renderer, THREE }); Object.assign(s, { still: true, minAspect: 1.7, bloom: 0.4, ao: 0.6 }); cam.far = 2400;
{ const c = s.sun.shadow.camera, half = 360, k = half / 62, [x, z] = [-170, 30], d = mapLook(null).sun; s.sun.target.position.set(x, 0, z); s.sun.position.set(x + d[0] * k, d[1] * k, z + d[2] * k); Object.assign(c, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75, far: 200 * k }); c.updateProjectionMatrix(); }
const world = buildWorld(s.g, { done: state.done, streets: true });

// the opening's own signs, in the openings' style: a finished town's sign only tells; the destination's becomes the next press when the arrival ends
const SIGN_AT = { eco: [wx(0), 30, wz(-1)], roads: [wx(25), 32, wz(-6)], sky: [wx(3), 32, wz(-21)], robot: [wx(-32), 28, wz(13)], wild: [wx(-2), 26, wz(17)], power: [wx(-25), 30, wz(-9)] };
let signs = {};
if (state.chapter === 2) signs = chapterSigns({ s, plate, state }).signs;
else for (const id of ORDER) { const t = town(id), d = state.done.includes(id), me = id === here, p = plate(s, '', SIGN_AT[id], `town${d ? ' done' : ''}${me ? ' nexttown' : ''}`);
  p.el.innerHTML = `<b>${t.n}</b>${t.name}${d ? `<em>${W.done}</em>` : ''}${me ? `<em>${W.next}</em>` : ''}`; signs[id] = p; }
const dest = signs[here];
dest.el.onclick = () => go();

// the arrival, covered by the clouds until "Start"
const a = arrive({ THREE, scene: s, world, signs: (id) => signs[id], state, wait: true, note: (f) => beep(f, 0.12),
  done: () => { dest.el.classList.add('tap'); says(['(Here the opening shows its own first sentence.)']); } });

const MAP = state.chapter === 2 ? MAP2 : { eye: [-176, 392, 314], at: [-166, 0, 18], fov: 40 };
const t0 = town(here), LOW = { eye: [wx(t0.c[0]) - 4, 34, wz(t0.c[1]) + 60], at: [wx(t0.c[0]), 0, wz(t0.c[1])], fov: 46 };
Object.assign(s, MAP);
let diveT = -1, diveHeld = false, lastT = 0;
s.tick = (t) => { const dt = lastT ? Math.min(0.25, t - lastT) : 0; lastT = t; world.tick(t); a.tick(t, dt);
  if (diveT >= 0) { if (!diveHeld) diveT = Math.min(3, diveT + dt); const k = diveT / 3, e = smooth(k); Object.assign(s, { eye: mix3(MAP.eye, LOW.eye, e), at: mix3(MAP.at, LOW.at, smooth(clamp(k * 1.3))), fov: lerp(MAP.fov, LOW.fov, e) }); } };
function go() { if (diveT >= 0) return; if (!a.over) a.finish(); for (const p of Object.values(signs)) p.hide = true; diveT = 0; beep(660, 0.1); }

// the corner's round map button exists in a game; the title hides it
cornerButton({ into: document.getElementById('view'), label: 'Map', buttonClass: 'btn', map: () => {} });
ui({ say: [], tray: [] });
let wanted = null;
const title = titleBeat({ name: t0.name, onStart: () => { wanted = { name: 'flowerbed-fields', vol: 0.14 }; playPiece(wanted.name, wanted.vol); a.begin(); } });
window.demo = { arrive: a, title, start: () => title.press(), holdDive: (sec) => { if (diveT < 0) go(); diveT = sec; diveHeld = true; }, music: () => ({ wanted, now: playing() }) };
setScene(s); start();
