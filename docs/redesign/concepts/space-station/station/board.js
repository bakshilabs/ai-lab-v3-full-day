// The cards of the Crew Board, made from the record in one place, so that the board on the map, in Crew Combo and in the Mission Debrief always say the same thing (DIRECTION.md section 9).
//   cards(rec)          rec is record.js's record(). Gives, for what has been played, a list of { id, item, column, level, picture, text }
//                       column: 0 the astronauts, 1 the robots, 2 Florence, or 'plan' and 'day' for the two strips.   picture(ctx, w, h) draws it on a canvas
//   openBoard(into, list, column) shows one column with its sentences in the evidence column.   station.js's crewBoard(..., cards(rec).filter((c) => c.column < 3).map((c) => [c.column, c.picture])) puts them on the wall
// SAYS holds one whole sentence for every case that the record can hold, copied word for word from WORDS-WRITTEN.md. A figure in curly brackets is filled in from the record; pieces are never joined.
// JOBS and HEADINGS are the names of the day's jobs (W-E23) and of the three columns (W-N4).
import { jobPicture, drawKind } from './machines.js';
import { headPicture } from './station.js';
export const SAYS = {
 "W-O23": "The robot turned eight bolts in 4 seconds, and every bolt was the same.",
 "W-O24": "The astronaut caught five floating things in 6 seconds, each from a different place.",
 "W-O25": "Florence read forty gauges at once and ringed the one that was moving.",
 "W-B1": {
  "one": "Reach repeated one catch exactly and put 1 steady crate on the rack.",
  "more": "Reach repeated one catch exactly and put {n} steady crates on the rack.",
  "strap-only": "Reach made the same move on the strap crate each time, and it missed.",
  "none": "All the crates were caught by hand, so Reach did not repeat a catch.",
  "hard-strap-only": "Reach made the same move on the crates with loose straps each time, and it missed."
 },
 "W-B2": {
  "none": "You caught the crate with the loose strap by hand.",
  "one": "You caught the crate with the loose strap by hand, after Reach had missed it once.",
  "more": "You caught the crate with the loose strap by hand, after Reach had missed it {m} times.",
  "hard-none": "You caught both crates with loose straps by hand.",
  "hard-one": "You caught both crates with loose straps by hand, after Reach had missed one of them once.",
  "hard-more": "You caught both crates with loose straps by hand, after Reach had missed them {m} times altogether."
 },
 "W-B3": {
  "clamp": "Zara mended what was not on the diagram, and she held the bent corner with a clamp.",
  "strap": "Zara mended what was not on the diagram, and she held the bent corner with a strap."
 },
 "W-B4": "Bobbin turned the bolts that matched its diagram and held the old panel still.",
 "W-B5": "By hand the trainer took {h} puffs of gas, and with Florence’s corrections it took {g}.",
 "W-B6": {
  "0": "You took over from Autodock before it touched, and Swift docked.",
  "1": "You took over from Autodock after one bump, and Swift docked.",
  "2": "You took over from Autodock after two bumps, and Swift docked.",
  "zara-0": "Zara took over from Autodock before it touched, and Swift docked.",
  "zara-1": "Zara took over from Autodock after one bump, and Swift docked.",
  "zara-2": "Zara took over from Autodock after two bumps, and Swift docked."
 },
 "W-B7": "The Sorter put six jars in their drawers in 6 seconds.",
 "W-B8": {
  "new": "You and Noor gave the mystery sample a new drawer of its own.",
  "known": "You tried a drawer for a kind we know, and then you and Noor gave the mystery sample a new one."
 },
 "W-B9": {
  "first": "The crew bolted the Garden on in the first orbit.",
  "second": "The crew bolted the Garden on in the second orbit.",
  "third": "The crew bolted the Garden on in the third orbit.",
  "later": "The crew bolted the Garden on in orbit {n}."
 }
};
// a card whose sentence is still only its item number in square brackets is left out; cards(rec, { unwritten: true }) shows it, for a test. Every sentence is written now
export const HEADINGS = ['Astronauts', 'Robots', 'Florence'], JOBS = {"unload": ["Unload the crates", "This is the same move, twelve times over."], "path": ["Plan the Garden’s path", "The path has to be worked out from many numbers."], "jars": ["Sort the jars", "There are twenty jars, all of kinds the Sorter knows."], "carry": ["Bring the Garden in", "The Garden has to be guided along its path and docked."], "latch": ["Free the stuck latch", "The latch is stuck in a way that nobody has seen before."], "bolt": ["Bolt the Garden on", "Sixteen bolts each have to be turned in the same way."], "hose": ["Join the air hose", "A soft hose that carries air has to be joined outside."], "spill": ["Gather the spilled things", "Ten small things are floating about, each in a different place."]};
// which case of the record each card is in: [the case or null, the figures]
export const CASE = {
  'W-O23': () => [null], 'W-O24': () => [null], 'W-O25': () => [null],
  'W-B1': (r) => { const c = r.cargo.shown, n = c.repeat.caught; return [n === 1 ? 'one' : n > 1 ? 'more' : c.strap.repeatMisses > 0 ? `${c.harder ? 'hard-' : ''}strap-only` : 'none', { n }]; }, 'W-B2': (r) => { const m = r.cargo.shown.strap.repeatMisses; return [`${r.cargo.shown.harder ? 'hard-' : ''}${m === 0 ? 'none' : m === 1 ? 'one' : 'more'}`, { m }]; },
  'W-B3': (r) => [r.walk.shown.corner.fastening], 'W-B4': () => [null], 'W-B5': (r) => [null, { h: r.dock.shown.hand.puffs, g: r.dock.shown.guided.puffs }], 'W-B6': (r) => { const q = r.dock.shown.real; return [`${q.by === 'child' ? '' : 'zara-'}${Math.min(2, q.bumps)}`]; },
  'W-B7': () => [null], 'W-B8': (r) => [r.sample.shown.drawers.length > 1 ? 'known' : 'new'], 'W-B9': (r) => { const o = r.day.shown.boltedBefore; return [['first', 'second', 'third'].includes(o) ? o : 'later', { n: String(o).replace('orbit ', '') }]; } };
export function sentence(item, r) { const [k, figures = {}] = CASE[item](r), t = k === null ? SAYS[item] : SAYS[item][k]; return t.replace(/\{(\w+)\}/g, (all, q) => (q in figures ? String(figures[q]) : all)); }
const paper = (x, w, h, tone) => { x.fillStyle = '#fffdf8'; x.fillRect(0, 0, w, h); x.fillStyle = tone; x.fillRect(0, h - h * 0.09, w, h * 0.09); };
const T = ['#6fa3d2', '#1f9a96', '#d9793f']; const pair = (a, b, tone) => (x, w, h) => { paper(x, w, h, tone); const s = Math.min(h * 0.72, w * 0.4); a(x, w * 0.3, h * 0.46, s); b(x, w * 0.7, h * 0.46, s); };
const job = (k) => (x, cx, cy, s) => jobPicture(x, k, cx, cy, s), kind = (k) => (x, cx, cy, s) => drawKind(x, k, cx, cy, s), head = (i) => (x, cx, cy, s) => headPicture(x, i, cx, cy, s * 0.46), figure = (t) => (x, cx, cy, s) => { x.fillStyle = '#1f2a44'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `800 ${s * 0.8}px 'Bricolage','Inter',sans-serif`; const wide = x.measureText(String(t)).width; if (wide > s * 0.8) x.font = `800 ${s * 0.8 * s * 0.8 / wide}px 'Bricolage','Inter',sans-serif`; x.fillText(String(t), cx, cy + s * 0.04); };
const gauge = (x, cx, cy, s) => { x.lineWidth = s * 0.08; x.strokeStyle = '#1f2a44'; x.fillStyle = '#ffffff'; x.beginPath(); x.arc(cx, cy, s * 0.42, 0, 7); x.fill(); x.stroke(); x.strokeStyle = '#1f9a96'; x.beginPath(); x.arc(cx, cy, s * 0.28, Math.PI, Math.PI * 1.7); x.stroke(); x.strokeStyle = '#1f2a44'; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + s * 0.16, cy - s * 0.2); x.stroke(); };
const bag = (x, cx, cy, s) => { x.lineWidth = s * 0.05; x.strokeStyle = '#1f2a44'; x.fillStyle = '#e8f3f2'; x.beginPath(); x.ellipse(cx, cy + s * 0.08, s * 0.34, s * 0.38, 0, 0, 7); x.fill(); x.stroke(); for (const q of [-0.18, 0, 0.18]) { x.beginPath(); x.ellipse(cx, cy + s * 0.08, Math.abs(q) * s, s * 0.38, 0, 0, 7); x.stroke(); } x.fillStyle = '#f07f2e'; x.beginPath(); x.arc(cx - s * 0.08, cy + s * 0.14, s * 0.1, 0, 7); x.fill(); };
const paths = (r) => (x, w, h) => { paper(x, w, h, T[2]); x.lineCap = 'round'; x.lineWidth = h * 0.05; for (const [c, k, y] of [['#d9793f', 0.3, 0.3], ['#1f9a96', 0.04, 0.62]]) { x.strokeStyle = c; x.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40; x.lineTo(w * (0.08 + t * 0.56), h * (y + Math.sin(t * 11) * k * (1 - t) * 0.5)); } x.stroke(); } figure(r.dock.shown.hand.puffs)(x, w * 0.82, h * 0.28, h * 0.4); figure(r.dock.shown.guided.puffs)(x, w * 0.82, h * 0.64, h * 0.4); };
// the strip of a rehearsal or a day: three lanes of bars. bars: [lane 0 to 2, from, to, job, stopped]
// px: how many pixels of the canvas make one pixel of the picture. A bar shows its job's picture only where it is at least 28 pixels wide, and then at 24
export const strip = (bars, end, px = 2) => (x, w, h) => { x.fillStyle = '#fffdf8'; x.fillRect(0, 0, w, h); const L0 = h * 0.36, u = (w - L0 - 8) / end, rh = h / 3; for (let i = 0; i < 3; i++) headPicture(x, i, L0 * 0.48, (i + 0.5) * rh, rh * 0.4); x.fillStyle = 'rgba(28,46,92,0.14)'; x.fillRect(L0 + 60 * u, 0, 30 * u, h); for (const [i, a, b, k, stopped] of bars) { x.fillStyle = stopped ? '#e5a48f' : ['#a9cdee', '#86cdc6', '#f3bb9d'][i]; x.beginPath(); x.roundRect(L0 + a * u, i * rh + rh * 0.12, Math.max(rh * 0.2, (b - a) * u - 3), rh * 0.76, rh * 0.12); x.fill(); if ((b - a) * u >= 28 * px && k) jobPicture(x, k, L0 + (a + b) / 2 * u, (i + 0.5) * rh, 24 * px); } };
export function cards(r, { unwritten = false } = {}) { const out = [], add = (item, column, level, picture) => { const text = sentence(item, r); if (unwritten || !text.startsWith('[')) out.push({ id: item.toLowerCase(), item, column, level, picture, text }); };
  if (r.opening) { add('W-O24', 0, 0, pair(bag, head(0), T[0])); add('W-O23', 1, 0, pair(job('bolts'), figure(8), T[1])); add('W-O25', 2, 0, pair(gauge, figure(40), T[2])); }
  if (r.cargo && r.cargo.shown) { add('W-B1', 1, 1, pair(job('crates'), figure(r.cargo.shown.repeat.caught), T[1])); add('W-B2', 0, 1, pair(job('crates'), head(0), T[0])); } if (r.walk && r.walk.shown) { add('W-B3', 0, 2, pair(job('latch'), head(0), T[0])); add('W-B4', 1, 2, pair(job('bolts'), head(1), T[1])); }
  if (r.dock && r.dock.shown) { add('W-B5', 2, 3, paths(r)); add('W-B6', 0, 3, pair(figure(r.dock.shown.real.tookOverAt === null ? 0 : `${r.dock.shown.real.tookOverAt} m`), head(0), T[0])); } if (r.sample && r.sample.shown) { add('W-B7', 1, 4, pair(job('jars'), figure(6), T[1])); add('W-B8', 0, 4, pair(kind('unknown'), head(0), T[0])); }
  if (r.day && r.day.shown) add('W-B9', 'day', 6, pair(job('carry'), figure({ first: 1, second: 2, third: 3 }[r.day.shown.boltedBefore] || +String(r.day.shown.boltedBefore).replace('orbit ', '')), T[1])); return out; }

// The opened board, in the evidence column (950 to 1270 across, 100 to 504 down): one column's heading and up to five rows, each 76 high with its picture 96 by 64 and its sentence in dark words of 15 pixels.
//   openBoard(into, list, column, { onLarge })    list is cards(rec). A click on a row shows that card large; a click on the large card closes it. Gives { el, rows, close }
// Unlike the places in the 3D picture, the rows keep their pixels at both sizes, so that the words never shrink.
const node = (tag, css, text) => { const e = document.createElement(tag); e.style.cssText = css; if (text !== undefined) e.textContent = text; return e; }, drawn = (card, w, h) => { const c = document.createElement('canvas'); c.width = w * 3; c.height = h * 3; card.picture(c.getContext('2d'), w * 3, h * 3); c.style.cssText = `position:static;display:block;flex:none;width:${w}px;height:${h}px;border-radius:6px`; return c; };
export function openBoard(into, list, column, { onLarge = null } = {}) { const el = node('div', `position:absolute;left:${950 / 12.8}%;top:${100 / 5.24}%;width:320px;transform:none;pointer-events:auto;font-family:var(--ui-display)`), rows = []; el.className = 'st-board'; let big = null; const shut = () => { if (big) big.remove(); big = null; };
  el.append(node('div', 'height:24px;font:800 18px/22px var(--ui-display);color:#fff;-webkit-text-stroke:5px #141c30;paint-order:stroke fill', HEADINGS[column])); for (const c of list.filter((q) => q.column === column)) { const b = node('button', 'display:flex;align-items:center;gap:6px;box-sizing:border-box;width:320px;height:78px;padding:0 6px;margin:0;text-align:left;background:#fffdf8;border:0;box-shadow:inset 0 0 0 2px var(--ui-ink),0 3px 0 var(--ui-ink);border-radius:12px;cursor:pointer'); b.type = 'button'; b.className = 'press'; b.append(drawn(c, 78, 52), node('span', 'width:222px;font:600 15px/18px Inter,system-ui,sans-serif;color:#1f2a44', c.text));
    b.onclick = () => { shut(); big = node('button', 'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:5;box-sizing:border-box;width:560px;padding:20px;background:#fffdf8;border:4px solid var(--ui-ink);border-radius:20px;cursor:pointer;pointer-events:auto'); big.type = 'button'; const p = drawn(c, 480, 320); p.style.margin = '0 auto 14px'; big.append(p, node('span', 'display:block;font:700 22px/28px Inter,system-ui,sans-serif;color:#1f2a44', c.text)); big.onclick = shut; into.append(big); if (onLarge) onLarge(c); }; el.append(b); rows.push(b); } into.append(el); return { el, rows, close() { shut(); el.remove(); } }; }
