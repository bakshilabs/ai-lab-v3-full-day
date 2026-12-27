// The map of Mars as a place to come back to (../../mars-chapter/AGREEMENT.md, section 4.7). Every one of the six places can be pressed, and a press opens that game.
// index.html?from=<id>: the picture starts low over that place and rises to the whole map in one and a half seconds, as the map of Earth does.
// For checking only: ?worlddone= and ?worldstarted= (state3.js), ?marks=<colour> and ?flag=pan (mars.js), ?nogo stays on the page after a press (window.mars.went says where it would have gone).
import { ui, btn, $ } from '../../level-kit/shell.js';
import { newScene, setScene, start, plate, cam, renderer, hover, QS, THREE } from '../../level-kit/stage.js';
import { playPiece, isOn as musicOn, setOn as setMusic, playing } from '../../game/music.js';
import { worldState3, ORDER3, NAMES3 } from './state3.js';
import { VIEW, PLACES, wx, wz } from './layout.js';
import { buildMars, marsLook, readMarks } from './mars.js';
import { marsSigns } from './signs3.js';
import { WORDS as W } from '../words.js';
import { WORDS3 as W3 } from './words3.js';
import { openPassport, passportButton, passportAsked } from '../../explorer/passport.js';
const clamp = (v) => Math.max(0, Math.min(1, v)), mix3 = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k), smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const from = ORDER3.includes(QS.get('from')) ? QS.get('from') : null, state = worldState3(null, { from }), marks = readMarks(), stands = ORDER3.filter((id) => id !== 'station' && state.done.includes(id));
const s = newScene(200); marsLook(s, renderer); Object.assign(s, { still: true, minAspect: 1.7, bloom: 0.3, ao: 0.6 }); cam.far = 2400;
const mars = buildMars(s, { stands, marks, albatross: state.done.includes('mland') || state.started.includes('mland') }); mars.earth.show(state.done.includes('station'));
let going = false; const S = marsSigns({ s, plate, mars, state, map: true, names: marks.mayor && marks.mayor.name ? { mayor: marks.mayor.name } : {}, onPress: (id) => go(id), into: $('view') });
const over = (id) => { if (id === 'station') { const [x, y] = mars.earth.px(), p = mars.at(x, y, 120); return { eye: mix3(VIEW.eye, [p.x, p.y, p.z], 0.35), at: [p.x, p.y, p.z], fov: 36 }; } const [c, r] = PLACES[id].at; return { eye: [wx(c), 44, wz(r) + 50], at: [wx(c), 2, wz(r)], fov: 40 }; };
const START = from ? over(from) : VIEW; Object.assign(s, { eye: [...START.eye], at: [...START.at], fov: START.fov }); let riseT = from ? 0 : 1.5, dive = null, lastT = 0, size = '';
const view = (k, A, B) => ({ eye: mix3(A.eye, B.eye, smooth(k)), at: mix3(A.at, B.at, smooth(clamp(k * 1.25))), fov: A.fov + (B.fov - A.fov) * smooth(k) });
s.tick = (t) => { const dt = lastT ? Math.min(0.25, t - lastT) : 0; lastT = t; const w = $('view').clientWidth, h = $('view').clientHeight; if (size !== w + 'x' + h && S.signs.mland.el.offsetHeight) { size = w + 'x' + h; mars.sky(w, h); S.place(w, h); } mars.tick(t, dt, hover);
  if (riseT < 1.5) riseT += dt; if (!dive) Object.assign(s, view(riseT / 1.5, START, VIEW)); else { dive.t += dt; Object.assign(s, view(dive.t / 0.8, dive.from, dive.to)); if (dive.t >= 0.8 && !dive.went) { dive.went = true; leave(NAMES3[dive.id][2]); } } S.tick(cam, w, h); };
function go(id) { if (going) return; going = true; for (const p of Object.values(S.signs)) p.hide = true; dive = { id, t: 0, from: { eye: [...s.eye], at: [...s.at], fov: s.fov }, to: over(id) }; }
function leave(page) { const url = new URL(page, new URL('../', location.href)).href; window.mars.went = url; if (!QS.has('nogo')) location.href = url; }   // the pages are written as from ../ (concepts/world/)
ui({ say: ORDER3.every((id) => state.done.includes(id)) ? W3.marsAll : W3.mars, tray: [] });
// the row at the top right: the map of Earth, the music, the AI Lab start page
const tools = document.createElement('div'); tools.className = 'world-tools'; const words = () => (musicOn() ? W.musicOn : W.musicOff), music = () => playPiece('flowerbed-fields', 0.14), musicBtn = btn(words(), 'small', () => { setMusic(!musicOn()); musicBtn.textContent = words(); if (musicOn()) music(); });
tools.append(btn(W3.earth, 'small earth', () => leave('index.html?chapter=3')), passportButton({ chapter: 3 }), musicBtn, btn(W.home, 'small home', () => leave('../../../'))); $('view').append(tools); music(); addEventListener('pointerdown', music, { once: true, capture: true });
window.mars = { state, signs: S.signs, S, mars, scene: s, went: null, go, cam, THREE, places: PLACES, music: playing, get rising() { return riseT < 1.5 || !size; } }; setScene(s); start(); if (passportAsked()) openPassport({ chapter: 3 });
