// Community Planners: what the opening and the closing (levels/7-closing) share. Nothing here holds a sentence.
//   layer()          the layer #lay of the brief's own pixels, 1280 by 570, laid over the picture and scaled with it: { lay, el, page, K }
//   still(b)         a small button that never moves;  film(sec, frame)  a film that is worked out from the clock, with { paused };  pauseTray(...)  "Pause" and "Carry on"
//   greyYard(s, V, o)  the yard as the child first finds it, from the deck on the winter morning, with the five neighbours, their boxes and a birdcage: { site, deck, people, things, tick }
//   snap(s, frames)  a copy of the picture on the stage, as a canvas of 1280 by 570
import { $, btn, setTray } from '../../../level-kit/shell.js';
import { SPEED, view, canvas, resize } from '../../../level-kit/stage.js';
import { b, group, COL } from '../../yard/mats.js';
import { buildSite, buildDeck, standAt, asThings } from '../../yard/site.js';
import { suitcase } from '../../yard/folk.js';
import { clouds } from '../../yard/light.js';
export const MAPSKY = [[-22, 17.5, -110, 0.6], [22, 20, -112, 0.75], [60, 17, -110, 0.5]];
export const sleep = (s) => new Promise((r) => setTimeout(r, s * 1000 / SPEED));
export const el = (tag, id, cls = '', html = '') => { const e = document.createElement(tag); if (id) e.id = id; e.className = cls; e.innerHTML = html; return e; };
export function layer() { const lay = el('div', 'lay'); view.append(lay); const o = { lay, el, K: 1, OFF: 0, page: ([x, y]) => { const r = view.getBoundingClientRect(); return [r.left + x * o.K, r.top + o.OFF + y * o.K]; } }, fit = () => { o.K = view.clientWidth / 1280; o.OFF = view.clientHeight / 2 - 285 * o.K; lay.style.transform = `translate(0, ${o.OFF}px) scale(${o.K})`; }; new ResizeObserver(fit).observe(view); fit(); return o; }
export const still = (e) => { e.dataset.pressOwn = ''; e.dataset.press = 'quiet'; e.dataset.pressShine = 'no'; return e; };
// a film from the clock, so that a slow first drawing never swallows it;  F.now is the film that is playing
export const F = { now: null }; export const film = (sec, frame) => new Promise((res) => { F.now = { t: 0, sec, frame, res, last: performance.now(), paused: false }; });
export const filmAt = () => F.now && { t: F.now.t, sec: F.now.sec, paused: F.now.paused };
export function runFilm(t) { const f = F.now; if (!f) return; const now = performance.now(); if (!f.paused) { f.t = Math.min(f.sec, f.t + Math.min(1, (now - f.last) / 1000) * SPEED); f.last = now; f.frame(f.t / f.sec, t); if (f.t >= f.sec) { F.now = null; f.res(); } } else f.last = now; }
export const endFilm = () => { const f = F.now; if (!f) return; F.now = null; f.frame(1, 0); f.res(); };
const PAUSE = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 4h4.500v16H6zM13.500 4H18v16h-4.500z" fill="currentColor"/></svg>', PLAY = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 3.500l14 8.500-14 8.500z" fill="currentColor"/></svg>';
export function pauseButton(words) { let on = false; const from = performance.now() + 600; const e = still(btn('', 'pause small', () => { if (performance.now() < from || !F.now) return; on = !on; F.now.paused = on; draw(); })), draw = () => { e.innerHTML = `${on ? PLAY : PAUSE}<span>${on ? words.carryOn : words.pause}</span>`; }; e.dataset.id = 'pause'; draw(); return e; }
// ---- the grey yard ----
export const GROUP = [['wilf', 446, 556, 172, null, 0.2], ['marta', 530, 548, 170, null, 0.1], ['bram', 578, 560, 118, null, 0.2], ['esme', 620, 556, 116, null, -0.2], ['amir', 690, 552, 174, null, 0], ['halima', 772, 546, 170, null, -0.1], ['tovi', 852, 556, 122, null, -0.25]];
export function boxesAt(g, V, list) { return list.map(([px, py, tall, hex, bag]) => { const p = V.ground(px, py), k = V.tall(p, tall), q = group(g, ...p, V.turn(p) + (px % 7 - 3) * 0.08); q.userData.live = true; if (bag) suitcase(q, 0, 0, 0, hex, k * 1.4); else { b(q, 0, 0, 0, k * 1.25, k, k, hex); b(q, 0, k * 0.99, 0, k * 0.2, 0.02 * k, k, '#e2cda4', { sh: false }); b(q, 0, k * 0.3, k * 0.5, k * 0.5, k * 0.3, 0.02 * k, COL.paper, { sh: false }); } return { kind: 'box', obj: q, p: null }; }); }
function birdcage(g, V, px, py, tall) { const p = V.ground(px, py); return { kind: 'box', obj: cageAt(g, ...p, V.tall(p, tall), V.turn(p)), p: null }; }
export function cageAt(g, x, y, z, k, turn = 0) { const q = group(g, x, y, z, turn); q.scale.setScalar(k); q.userData.live = true; b(q, 0, 0, 0, 0.62, 0.1, 0.62, COL.teal); b(q, 0, 0.8, 0, 0.62, 0.06, 0.62, COL.teal); b(q, 0, 0.86, 0, 0.3, 0.08, 0.3, COL.teal); for (let i = 0; i < 5; i++) for (const z of [-0.28, 0.28]) { b(q, -0.28 + i * 0.14, 0.1, z, 0.022, 0.7, 0.022, '#f3ead6', { sh: false }); b(q, z, 0.1, -0.28 + i * 0.14, 0.022, 0.7, 0.022, '#f3ead6', { sh: false }); } b(q, 0, 0.36, 0, 0.5, 0.03, 0.03, COL.timber); b(q, 0.02, 0.38, 0, 0.16, 0.2, 0.18, '#5aa0d8'); b(q, 0.06, 0.56, 0, 0.13, 0.12, 0.13, '#8cc3e8'); return q; }
export function greyYard(s, V, o = {}) { const site = buildSite(s, { stage: 0 }), deck = buildDeck(s, V), sky = clouds(s, MAPSKY, { hex: '#e9eaec', op: 0.7 }), folk = o.folk === false ? [] : standAt(s.g, V, GROUP), people = Object.fromEntries(folk.map((p) => [p.name, p])), box = o.folk === false ? [] : [...boxesAt(s.g, V, [[322, 562, 42, '#b98a5a'], [334, 538, 32, '#a87a4c'], [905, 540, 36, '#b98a5a'], [922, 564, 34, '#c9566b', 1], [286, 556, 32, '#3f6fae', 1]]), birdcage(s.g, V, 374, 562, 60)];
  return { site, deck, people, things: [...site.things, ...sky.things, ...asThings([deck.greta, ...folk]), ...box], tick(t, dt) { site.tick(t, dt); sky.tick(t); deck.greta?.tick(t, dt); folk.forEach((p) => p.tick(t, dt)); } }; }
// the picture on the stage as a canvas: resize() draws at once, and the copy is taken in the same turn, while the drawing is still there
export function snap(w = 1280, h = 570) { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); resize(); const r = Math.max(w / canvas.width, h / canvas.height), W = canvas.width * r, H = canvas.height * r; x.drawImage(canvas, (w - W) / 2, (h - H) / 2, W, H); return c; }
void $; void setTray;
