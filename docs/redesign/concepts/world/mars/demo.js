// For checking: a stand-in for the opening of a game on Mars. demo.html?here=mland | mbase | mfarm | signal | mayor (here=station opens demo-earth.js, the map of Earth).
// It does what an opening will do: the title over the game's cover, the veil of dust, the arrival, and a press on the sign. The ride itself belongs to each game.
import { ui, btn, says, $ } from '../../level-kit/shell.js';
import { newScene, setScene, start, plate, cam, renderer, hover, QS } from '../../level-kit/stage.js';
import { beep } from '../../level-kit/sound.js';
import { cornerButton } from '../../pressable/pressable.js';
import { titleBeat } from '../title.js';
import { worldState3, ORDER3, NAMES3 } from './state3.js';
import { VIEW } from './layout.js';
import { buildMars, marsLook, readMarks } from './mars.js';
import { marsSigns } from './signs3.js';
import { arrive3 } from './arrive3.js';
import { titleView } from './title3.js';
const here = ORDER3.includes(QS.get('here')) ? QS.get('here') : 'mland', state = worldState3(here), marks = readMarks();
const s = newScene(200); marsLook(s, renderer); Object.assign(s, { still: true, minAspect: 1.7, bloom: 0.3, ao: 0.6, eye: [...VIEW.eye], at: [...VIEW.at], fov: VIEW.fov }); cam.far = 2400;
const mars = buildMars(s, { stands: [], marks, albatross: true }), S = marsSigns({ s, plate, mars, state, map: false, into: $('view') }), dest = S.dest; let pressed = false;
dest.el.onclick = () => { if (pressed) return; pressed = true; if (!a.over) a.finish(); beep(660, 0.1); window.demo.pressed = here; };
const a = arrive3({ s, mars, signs: S.signs, state, wait: true, title: titleView({ s, mars, state }), note: (f) => beep(f, 0.12), done: () => { dest.el.classList.add('tap'); says(['(Here the opening shows its own first sentence.)']); } });
let lastT = 0, size = ''; s.tick = (t) => { const dt = lastT ? Math.min(0.25, t - lastT) : 0; lastT = t; a.tick(t, dt); const w = $('view').clientWidth, h = $('view').clientHeight; const now = `${w}x${h}x${dest.el.offsetHeight}`; if (size !== now) { size = now; mars.sky(w, h); S.place(w, h); } mars.tick(t, dt, hover); S.tick(cam, w, h); };
cornerButton({ into: $('view'), label: 'Map', buttonClass: 'btn', map: () => {} }); ui({ say: [], tray: [] });
const title = titleBeat({ name: NAMES3[here][1], onStart: () => a.begin() });
window.demo = { s, arrive: a, title, start: () => title.press(), signs: S.signs, mars, pressed: null }; setScene(s); start();
