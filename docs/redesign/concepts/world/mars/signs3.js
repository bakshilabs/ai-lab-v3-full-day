// The signs of the map of Mars (../../mars-chapter/AGREEMENT.md, sections 4.4, 4.5 and 4.7). It uses the kit's plate() and ../world.css and ../world-map.css.
//   const S = marsSigns({ s, plate, mars, state, map, onPress, into });
//     map false, a game's opening:  the game being opened has the yellow board with its number, its name and the word for next (arrive3's done() makes it pressable); a finished
//                                   place has a small round green tick low over it; a later place has a small grey round with its number beside its plot. The names show under the pointer
//     map true, the map screen:     every place can be pressed: a finished one is a round yellow tick, another is a yellow board with its word; the next one has the turning outline
//   S.signs[id], S.dest;  S.place(w, h) puts them in the picture and is called when its shape changes;  S.tick() keeps the white leader lines on their places
// A sign's middle is the agreement's share of the picture above Florence's band (PLACES in layout.js). plate() hangs a sign by its foot, so half its height is added.
import { ORDER3, NAMES3 } from './state3.js';
import { PLACES } from './layout.js';
import { WORDS as W } from '../words.js';
import { THREE } from '../../level-kit/blocks.js';
export function marsSigns({ s, plate, mars, state, map = false, names = {}, onPress = () => {}, into }) {
  const signs = {}, kind = {}, NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'mars-leaders'); svg.setAttribute('aria-hidden', 'true'); into.insertBefore(svg, into.querySelector('.plates')); const lines = {};
  for (const id of ORDER3) { const [n, name0] = NAMES3[id], name = names[id] || name0, fin = state.done.includes(id), begun = state.started.includes(id), nxt = id === state.next; let p;
    const round = (cls, mark) => { p = plate(s, '', [0, 0, 0], `wround ${cls}`); p.el.innerHTML = `<i class="wr-mark" aria-hidden="true">${mark}</i><span class="wr-name"></span>`; p.el.lastChild.textContent = name; p.el.setAttribute('aria-label', name); };
    if (map && fin) { round('tick tap', '✓'); kind[id] = 'sign'; p.el.dataset.pressShine = 'no'; }
    else if (map || id === state.here) { p = plate(s, '', [0, 0, 0], `town wsign ch2${map ? ' tap' : ''}${map && nxt ? ' next' : ''}`); const word = begun ? W.started : nxt ? W.next : ''; p.el.innerHTML = `<b>${n}</b> <span></span> ${word ? `<em>${word}</em>` : ''}`; p.el.querySelector('span').textContent = name; kind[id] = 'sign'; }
    else { round(fin ? 'tick' : 'later', fin ? '✓' : n); p.el.dataset.told = 'picture'; kind[id] = fin ? 'low' : 'plot'; }
    if (map) { p.el.setAttribute('role', 'button'); p.el.onclick = () => onPress(id); } p.el.dataset.place = id; signs[id] = p;
    if (kind[id] === 'sign') { const g = document.createElementNS(NS, 'g'); for (const c of ['edge', 'line', 'post']) { const l = document.createElementNS(NS, 'line'); l.setAttribute('class', c); g.append(l); } svg.append(g); lines[id] = g; } }
  const v = new THREE.Vector3(), foot = (id) => (id === 'station' ? null : mars.places[id].top);
  // where the leader line ends at a place, as the eye of the whole map sees it
  const aim = (id, eye, w, h) => { if (id === 'station') return mars.earth.px(); const up = !mars.plots[id].visible; v.copy(foot(id)); if (!up) v.y = Math.max(0.5, v.y - (id === 'signal' ? 13 : 30)); v.project(eye); return [((v.x + 1) / 2) * w, ((1 - v.y) / 2) * h]; };
  const spot = (id, w, h) => { const P = PLACES[id], m = (!map && P.movedOpening) || P.moved || [0, 0]; return [P.sign[0] * w + m[0], P.sign[1] * h + m[1]]; };
  // the round tick of a finished place on the map screen stands on its own leader line, its middle NEAR pixels from the line's end (ANSWERS.md, section 4). No two are nearer than
  // 60 pixels: the later game's goes 20 further out until that holds. A tick never stands on its landmark: it goes 10 further out at a time, to 150 pixels at most, until a circle of 25 pixels
  // round its middle is clear of the box round the landmark in the picture. Space Station's line ends 96 pixels short of the Earth, outside Lantern's path, and its tick is NEAR further out
  const NEAR = 44, FAR = 150, CLEAR = 25, EARTHCLEAR = 96, ticks = {};
  const boxOf = (id, w, h) => { const b = [1e9, 1e9, -1e9, -1e9]; for (const q of mars.places[id].dome || mars.places[id].body) { v.copy(q).project(mars.eye); const X = ((v.x + 1) / 2) * w, Y = ((1 - v.y) / 2) * h; b[0] = Math.min(b[0], X); b[1] = Math.min(b[1], Y); b[2] = Math.max(b[2], X); b[3] = Math.max(b[3], Y); } return b; };
  const off = ([x, y], b) => Math.hypot(Math.max(b[0] - x, 0, x - b[2]), Math.max(b[1] - y, 0, y - b[3]));   // how far a point is from a box
  function tickPlaces(w, h) { const put = []; for (const id of ORDER3) if (map && state.done.includes(id)) { const [ex, ey] = aim(id, mars.eye, w, h), [sx, sy] = spot(id, w, h), L = Math.hypot(sx - ex, sy - ey) || 1; let d = id === 'station' ? EARTHCLEAR + NEAR : NEAR, at; const go = () => { at = [ex + ((sx - ex) / L) * d, ey + ((sy - ey) / L) * d]; }; go(); if (id !== 'station') for (const b = boxOf(id, w, h); d < FAR && off(at, b) < CLEAR;) { d = Math.min(FAR, d + 10); go(); } for (let n = 0; n < 6 && put.some((q) => Math.hypot(q[0] - at[0], q[1] - at[1]) < 60); n++) { d += 20; go(); } ticks[id] = at; put.push(at); } }
  function place(w, h) { tickPlaces(w, h); for (const id of ORDER3) { const p = signs[id];
    if (map && state.done.includes(id)) { p.pos.copy(mars.at(ticks[id][0], ticks[id][1] + (p.el.offsetHeight || 62) - 19, 230)); continue; }
    if (kind[id] === 'sign') { const [x, y] = spot(id, w, h), mark = p.el.querySelector('.wr-mark'), high = p.el.offsetHeight || 41;   // a hidden sign has no height yet: it is placed again when it shows
      p.pos.copy(mars.at(x, y + (mark ? high - 19 : high / 2), 230)); }
    else if (id === 'station') { const [x, y] = mars.earth.px(); p.pos.copy(mars.at(x, y + 90, 400)); }
    else if (kind[id] === 'low') { let low = -1e9, l = 1e9, r = -1e9; for (const q of mars.places[id].body) { v.copy(q).project(mars.eye); const X = ((v.x + 1) / 2) * w, Y = ((1 - v.y) / 2) * h; low = Math.max(low, Y); l = Math.min(l, X); r = Math.max(r, X); } p.pos.copy(mars.at((l + r) / 2, low + (p.el.offsetHeight || 54) + 2, 230)); }   // the whole tick is below the model
    else p.pos.copy(mars.places[id].foot).setX(mars.places[id].foot.x + (kind[id] === 'plot' ? 9 : 0)); } }
  function tick(cam, w, h) { svg.setAttribute('viewBox', `0 0 ${w} ${h}`); for (const id in lines) { const p = signs[id], g = lines[id], hid = p.hide || p.el.style.display === 'none'; g.style.display = hid ? 'none' : ''; if (hid) continue; v.copy(p.pos).project(cam); const sx = ((v.x + 1) / 2) * w, sy = ((1 - v.y) / 2) * h, hgt = p.el.offsetHeight, round = p.el.classList.contains('wround'), cy = round ? sy - hgt + 19 : sy - hgt / 2, [tx, ty] = aim(id, cam, w, h);
      // from the edge of the sign that faces the place to just short of the place
      const dx = tx - sx, dy = ty - cy, L = Math.hypot(dx, dy) || 1, hw = round ? 19 : p.el.offsetWidth / 2, hh2 = round ? 19 : hgt / 2, k = Math.min(hw / Math.abs(dx || 1e-6), hh2 / Math.abs(dy || 1e-6)), x1 = sx + dx * k, y1 = cy + dy * k, end = id === 'station' ? Math.max(k, 1 - EARTHCLEAR / L) : 1; g.style.display = k >= end ? 'none' : '';
      const [edge, line, post] = g.children; for (const l of [edge, line]) { l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', sx + dx * end); l.setAttribute('y2', cy + dy * end); } const u = Math.min(1, 12 / Math.max(1, L * (end - k))); post.setAttribute('x1', x1); post.setAttribute('y1', y1); post.setAttribute('x2', x1 + dx * (end - k) * u); post.setAttribute('y2', y1 + dy * (end - k) * u); } }
  return { signs, dest: signs[state.here] || null, place, tick, kind, boxOf, ticks }; }
