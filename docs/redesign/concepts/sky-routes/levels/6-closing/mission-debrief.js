// The Mission Debrief and Florence's three questions in Sky Routes (docs/redesign/DEBRIEF-AND-QUIZ.md, section 4, game 3; built on 7 Dec 2026).
// The shared code in ../../../debrief/debrief.js runs the board and the questions; this file makes their content from the record skyroutes.v1 and draws
// the board as the rule book page that the closing already had: the fleet-coloured head with the drone badge, a cover that swings open, a ribbon in the
// fleet's colour and stitches down its spine, laid over the town at night, still turning. Nothing here counts or adds up anything the child answered.
// EVERY SENTENCE BELOW IS A PLACEHOLDER from the plan, used word for word. The part of a sentence made from the record is left out when the record does not hold it.
import { use, board, question } from '../../../debrief/debrief.js';
import { $, esc, btn, ui, says, setTray } from '../../../level-kit/shell.js';
import { beep, chime } from '../../../level-kit/sound.js';
import * as BK from './book.js';
// the fixed table of a day in Thirty in the Sky: the second question works out its counts from it (QUIZ-RETHINK.md, section 4, item 4)
import { partEvents, countOf, PART_NAMES, READY as DAY_READY, startRules, CARDS as SKY_CARDS, COUNT_LABEL } from '../5-thirty-in-the-sky/model.js';

export const W = {
  debriefSay: 'Here is your mission debrief. It shows what happened, and what you did.', threeQ: "Florence's three questions",
  qLead: 'I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.', thanks: 'Thank you. Those were my three questions.',
  title: 'Mission Debrief', happened: 'What happened', tradeoff: 'The important trade-off', did: 'What you did', but: 'but',
  notPlayed: (name) => `You did not play ${name} this time.`,
};
const NAME = { pads: 'Landing Pads', rules: 'Sky Rules', way: 'Make Way!', fleet: 'Thirty in the Sky' };
const CLEAR = { narrow: 'a narrow path', wide: 'a wide path', whole: 'the whole sky' };
const INK = '#1f2a44';
const mins = (n) => `${n} ${n === 1 ? 'minute' : 'minutes'}`;

// ---- which levels the record holds -----------------------------------------------------------------------------------------------------------
// A level counts as played when its own field is there and well formed; Thirty in the Sky keeps copies of the pads, the rules and the path, so those count too
export function playedOf(which) {
  const r = BK.raw(which) || {}, ok = (k) => BK.valid(k, r[k]), f = ok('fleet') ? r.fleet : null;
  return { pads: ok('pads') || !!(f && Array.isArray(f.pads)), rules: ok('rules') || !!(f && f.rules), way: ok('way'), wayLine: ok('way') || !!(f && typeof f.way === 'string'), fleet: !!f };
}

// ---- small pictures made from the record -----------------------------------------------------------------------------------------------------
const droneIcon = (c, cls = '') => `<svg class="sr-dr ${cls}" viewBox="0 0 54 40" aria-hidden="true"><g stroke="${INK}" stroke-width="3"><line x1="12" y1="10" x2="42" y2="30"/><line x1="42" y1="10" x2="12" y2="30"/></g><g fill="#fff" stroke="${INK}" stroke-width="2.5">${[[10, 9], [44, 9], [10, 31], [44, 31]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="3.5"/>`).join('')}</g><rect x="17" y="14" width="20" height="12" rx="3" fill="${c}" stroke="${INK}" stroke-width="3"/></svg>`;
// the emergency drone, white with a red cross, and the hospital roof with its pad
const urgent = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><g stroke="${INK}" stroke-width="2.4"><line x1="-11" y1="-8" x2="11" y2="8"/><line x1="11" y1="-8" x2="-11" y2="8"/></g><g fill="#fff" stroke="${INK}" stroke-width="2">${[[-12, -9], [12, -9], [-12, 9], [12, 9]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="7" ry="2.8"/>`).join('')}</g><rect x="-9" y="-6" width="18" height="12" rx="2.5" fill="#fff" stroke="${INK}" stroke-width="2.4"/><path d="M0 -3.6v7.2M-3.6 0h7.2" stroke="#e5484d" stroke-width="2.6"/></g>`;
const hospital = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-26" y="-6" width="52" height="40" fill="#e9eef5" stroke="${INK}" stroke-width="2.6"/><rect x="-30" y="-12" width="60" height="8" rx="2" fill="#c9d3e0" stroke="${INK}" stroke-width="2.6"/><circle cx="0" cy="13" r="10" fill="#fff" stroke="${INK}" stroke-width="2.2"/><path d="M0 7v12M-6 13h12" stroke="#e5484d" stroke-width="3.4"/></g>`;
const house = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-14" y="-2" width="28" height="22" fill="#f1d7b0" stroke="${INK}" stroke-width="2.4"/><path d="M-18 -1L0 -16 18 -1z" fill="#c4553f" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/><rect x="-4" y="8" width="8" height="12" fill="#ffc86a" stroke="${INK}" stroke-width="2"/></g>`;
// the band of pale blue light that the others cleared, as wide as the child chose
const band = (path, x0, x1, y) => (path === 'none' ? `<path d="M${x0} ${y}H${x1}" stroke="${INK}" stroke-width="2.4" stroke-dasharray="6 6" fill="none"/>`
  : path === 'whole' ? `<rect x="2" y="2" width="216" height="${y * 2 - 4}" rx="10" fill="#bfe6ff" opacity=".55" stroke="#5fb7ef" stroke-width="2.4"/>`
    : `<rect x="${x0}" y="${y - (path === 'wide' ? 15 : 7)}" width="${x1 - x0}" height="${path === 'wide' ? 30 : 14}" rx="7" fill="#bfe6ff" stroke="#5fb7ef" stroke-width="2.4"/>`);
// card 1 of the trade-off: the urgent flight along the cleared path to Old Town
const urgentPic = (path) => `<svg class="sr-way" viewBox="0 0 220 92" aria-hidden="true">${band(path, 30, 190, 46)}${hospital(30, 40)}${house(194, 44)}${path === 'none' ? `${droneIcon('#c9c9cf').replace('<svg', '<svg x="92" y="20" width="28" height="20"')}${droneIcon('#c9c9cf').replace('<svg', '<svg x="124" y="52" width="28" height="20"')}` : ''}${urgent(110, 46, 1.15)}</svg>`;
// card 2 of the trade-off: the drones of the child's colour that had to wait, each with a small pause mark, or, with no path, the drones flying on
// max, per and step: the Mission Debrief draws at most 14, seven to a row; the third question draws every one, up to 24, eight to a row and further apart so they can be counted (QUIZ-RETHINK.md, section 4, item 5)
const waitPic = (path, delayed, col, max = 14, per = 7, step = 29) => { const n = path === 'none' ? 5 : Math.min(max, delayed), rows = Math.max(1, Math.ceil(n / per)), wide = Math.max(220, per * step + 6);
  const icons = Array.from({ length: n }, (_, k) => { const x = 8 + (k % per) * step, y = 10 + Math.floor(k / per) * 38;
    return `${droneIcon(col).replace('<svg', `<svg x="${x}" y="${y + 8}" width="27" height="20"`)}${path === 'none' ? `<path d="M${x - 2} ${y + 18}h-6M${x - 2} ${y + 24}h-9" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>` : `<g fill="${INK}"><rect x="${x + 9}" y="${y}" width="3" height="7" rx="1"/><rect x="${x + 15}" y="${y}" width="3" height="7" rx="1"/></g>`}`; }).join('');
  return `<svg class="sr-wait" viewBox="0 0 ${wide} ${rows * 38 + 12}" aria-hidden="true">${icons}${path === 'none' ? '' : delayed > n ? `<text x="${wide - 6}" y="${rows * 38}" text-anchor="end" font-size="15" font-weight="800" fill="${INK}">…</text>` : ''}</svg>`; };
// a paper slip with two drones and the measured gap between them, for the second question; the gap opens on the card Florence was looking for
const slip = (col, gap) => { const w = { 1: 26, 5: 70, 20: 118 }[gap] || 70;
  return `<span class="sr-slip is-rule" style="--gap:${w}px"><span class="sr-pair">${droneIcon(col, 'a')}<span class="sr-meas"><i></i></span>${droneIcon(col, 'b')}</span></span>`; };
// the cab of a sky taxi in the child's colour (from the third question's old picture), drawn small on the pale blue band in front of the emergency drone
// (at x 157 and scale .44, 71 per cent of its first size, so that its rotors keep a clear gap of about 8.6 units from the drone's right rotor and about 2.4 from the house's roof)
const cab = (col, x, y) => `<g class="sr-cab"><g transform="translate(${x} ${y}) scale(.44)"><rect x="-22" y="-10" width="44" height="20" rx="7" fill="${col}" stroke="${INK}" stroke-width="2.8"/><rect x="-12" y="-6" width="24" height="9" rx="3" fill="#cfe9ff" stroke="${INK}" stroke-width="2"/><g fill="#fff" stroke="${INK}" stroke-width="2">${[[-24, -14], [24, -14]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="10" ry="3"/>`).join('')}</g></g></g>`;
// the two small pictures of the counts on the day boards, used as pins in the second question: "!" for a close call, a clock for a late flight
const PIN = {
  close: `<svg class="sr-pin" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#ff8a2a" stroke="${INK}" stroke-width="2"/><rect x="10.4" y="5" width="3.2" height="9" rx="1.2" fill="${INK}"/><circle cx="12" cy="17.6" r="1.8" fill="${INK}"/></svg>`,
  late: `<svg class="sr-pin" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="3" fill="${INK}"/><g fill="#9fe0ff"><rect x="5" y="8.5" width="2.4" height="7" rx="1"/><rect x="9" y="8.5" width="2.4" height="7" rx="1"/><circle cx="13" cy="10" r="1"/><circle cx="13" cy="14" r="1"/><rect x="15" y="8.5" width="2.4" height="7" rx="1"/><rect x="18.6" y="8.5" width="1.4" height="7" rx=".7"/></g></svg>`,
};
const TICK = `<svg class="sr-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#2f9e55" stroke="${INK}" stroke-width="2"/><path d="M7 12.5l3.4 3.4L17.4 8.6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CROSS = `<svg class="sr-mark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#e5484d" stroke="${INK}" stroke-width="2"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`;

// ---- the rule book page: the Mission Debrief ------------------------------------------------------------------------------------------------------
// ctx: { E, rec, P, COL, droneSvg, dayBoard, sameDays, RULE_ICONS, view, ov, zones }
function lines(ctx) { const { E, P, RULE_ICONS } = ctx, SRC = ['pads', 'rules', 'rules', 'rules', 'wayLine', 'fleet', 'fleet', 'fleet', 'fleet'], out = [];
  BK.bookLines(E).forEach((t, i) => { const k = SRC[i]; if (P[k]) out.push({ t, icon: RULE_ICONS[i] || '' }); else { const g = W.notPlayed(NAME[k === 'wayLine' ? 'way' : k]); if (!out.length || out[out.length - 1].t !== g) out.push({ t: g, gap: true }); } });
  return out; }
function cardsOf(ctx) { const { E, rec, P, COL, dayBoard, sameDays } = ctx, f = E.fleet, a = [], b = [];
  // What happened: the two boards that were at the foot of the rule book, "Your first day" and "Your last day"
  if (!P.fleet) a.push({ empty: true, text: W.notPlayed(NAME.fleet) }, { empty: true, text: W.notPlayed(NAME.fleet) });
  else if (sameDays(f.first, f.last)) a.push({ id: 'day', pic: dayBoard('Your day', f.last), text: 'Your first day and your last day went the same way.' });
  else a.push({ id: 'first', pic: dayBoard('Your first day', f.first), text: '' }, { id: 'last', pic: dayBoard('Your last day', f.last), text: '' });
  // The important trade-off: two cards made from way, with "but" between them
  if (!P.way) b.push({ empty: true, text: W.notPlayed(NAME.way) });
  else { const w = rec.way, m = Number.isInteger(w.minutes) ? w.minutes : 0, d = Number.isInteger(w.delayed) ? w.delayed : 0;
    if (w.path === 'none') b.push({ id: 'urgent', pic: urgentPic('none'), text: 'For the emergency, nobody moved aside. No other drone had to wait,' }, { id: 'wait', pic: waitPic('none', 0, COL), text: `but the urgent flight took ${mins(m)}.` });
    else b.push({ id: 'urgent', pic: urgentPic(w.path), text: `For the emergency, the others cleared ${CLEAR[w.path]}. The urgent flight took ${mins(m)},` }, { id: 'wait', pic: waitPic(w.path, d, COL), text: `but ${d} other ${d === 1 ? 'drone' : 'drones'} had to wait.` }); }
  return [{ key: 'happened', heading: W.happened, cards: a }, { key: 'tradeoff', heading: W.tradeoff, cards: b, join: b.length > 1 ? W.but : '' }]; }

// the rule book around the paper sheet: its cover swings open, then the fleet-coloured head with the drone badge, the ribbon and the stitched spine.
// "Mission Debrief" is a plain line above the book's title. The nine rules are written in, one after another; they cannot be clicked and have no yellow,
// but they are alive: under the pointer each wobbles a little with the soft note (data-toy)
function bookFrame(ctx) { return (sheet) => { const { COL, droneSvg } = ctx, book = document.createElement('div'); book.className = 'sr-book'; book.style.setProperty('--fleet', COL);
  sheet.classList.add('sr-paper');
  const title = sheet.querySelector('.dq-title');
  title.insertAdjacentHTML('afterend', `<div class="sr-head"><span class="sr-badge" data-toy>${droneSvg(COL)}</span><h2 data-toy>The Sky Rules of Sky Routes<small>Written by the town's sky planner.</small></h2></div>`);
  const cols = sheet.querySelector('.dq-cols'), col = document.createElement('section'); col.className = 'dq-col sr-did'; col.dataset.col = 'did';
  col.innerHTML = `<h3 class="dq-head" data-toy>${esc(W.did)}</h3><ol class="sr-rules">${lines(ctx).map((l, i) => `<li data-toy class="${l.gap ? 'is-gap' : ''}" style="--i:${i}"><span class="ri">${l.icon || ''}</span><span>${esc(l.t)}</span></li>`).join('')}</ol>`;
  cols.append(col); cols.className = cols.className.replace(/dq-n\d/, `dq-n${cols.children.length}`);
  book.innerHTML = `<div class="sr-cover" aria-hidden="true"><span class="sr-badge">${droneSvg(COL)}</span><b>The Sky Rules of Sky Routes</b></div><i class="sr-ribbon" data-toy></i><i class="sr-spine" data-toy></i>`;
  book.prepend(sheet); return book; }; }

// The page sits under the pills at the top, is as wide as the picture less 48 pixels (at most 1100) and is never taller than the picture less 24 pixels.
// It tries the three headings side by side first, then "What you did" across the foot with the rules in two columns; the words shrink only as far as
// 16 pixels for the sentences and 14 for everything else, and never below
const top = (view) => { const c = $('label') || $('step'); const r = c ? c.getBoundingClientRect() : null; return Math.max(24, r ? Math.round(r.bottom - view.getBoundingClientRect().top) + 6 : 72); };
function fitBook(ctx, b) { const { view } = ctx, el = b.el, book = el.querySelector('.sr-book'); if (!book || !el.isConnected) return;
  const t = top(view), H = view.clientHeight - t - 12, Wd = Math.min(1100, view.clientWidth - 48), big = view.clientHeight > 900;
  el.style.top = `${t}px`; book.style.width = `${Wd}px`;
  const at = (mode, k) => { book.dataset.mode = mode; book.style.setProperty('--k', k.toFixed(3)); return book.offsetHeight; };
  // the largest words that fit, first with the three headings side by side, then with "What you did" across the foot
  for (let k = big ? 1.3 : 1.06; k >= 0.94; k -= 0.03) for (const mode of ['three', 'split', 'two']) if (at(mode, k) <= H) return;
  // otherwise the mode that is shorter at the smallest words, shrunk only as far as it must
  const mode = ['three', 'split', 'two'].map((m) => [m, at(m, 0.82)]).sort((x, y) => x[1] - y[1])[0][0];
  for (let k = 0.94; k >= 0.82; k -= 0.02) if (at(mode, k) <= H) return;
  el.style.top = `${Math.max(8, view.clientHeight - book.offsetHeight - 8)}px`; }

let shown = null, ro = null;
const setup = (ctx) => use({ into: ctx.ov, say: says, tray: (els) => setTray(els), button: (label, kind, fn) => btn(label, kind === 'sun' ? 'sun' : '', fn), note: () => beep(560, 0.09), ding: chime });
export function close() { if (shown) shown.close(); shown = null; if (ro) ro.disconnect(); ro = null; document.body.classList.remove('debrief', 'quiz'); }
export function debrief(ctx, onQuestions) {
  close(); setup(ctx);
  document.body.classList.add('debrief');
  shown = board({ title: W.title, frame: bookFrame(ctx), columns: cardsOf(ctx), cls: 'sr-board' });
  fitBook(ctx, shown); requestAnimationFrame(() => shown && fitBook(ctx, shown)); ro = new ResizeObserver(() => shown && fitBook(ctx, shown)); ro.observe(ctx.view);
  const cv = shown.el.querySelector('.sr-cover'); if (cv) cv.addEventListener('animationend', () => { cv.style.display = 'none'; });
  ui({ step: '', say: [], tray: [btn(W.threeQ, 'sun', () => onQuestions())] });
  $('say').innerHTML = `<p>${esc(W.debriefSay)}</p><div class="q"><small>To talk about together</small><strong>${esc('Which rules did you give the autopilot, and what happened when a rule was missing?')}</strong></div>`;
  return shown; }

// ---- Florence's three questions ------------------------------------------------------------------------------------------------------------------
// the reward for the answer Florence was looking for: three drones of the child's colour loop once over the page
function loop(ctx, el) { const r = el.getBoundingClientRect(), v = ctx.ov.getBoundingClientRect(), box = document.createElement('div'); box.className = 'sr-loop';
  box.style.left = `${r.left - v.left + r.width / 2}px`; box.style.top = `${r.top - v.top + r.height / 2}px`; box.style.setProperty('--r', `${Math.min(r.width, r.height) * 0.42}px`);
  box.innerHTML = [0, 1, 2].map((k) => `<span style="animation-delay:${k * 0.18}s"><i>${droneIcon(ctx.COL)}</i></span>`).join(''); ctx.ov.append(box); setTimeout(() => box.remove(), 3000); }
// The three questions as rethought on 10 Dec 2026 (../../QUIZ-RETHINK.md, sections 2 and 3). Every sentence is word for word from ../../QUIZ-WORDS.md;
// the item numbers in the comments are that file's. The answer Florence is looking for is worked out from the evidence on the screen, never written in.
const later = (fn, ms) => setTimeout(fn, ms);
const pulseEl = (e, delay = 0) => { if (!e) return; later(() => { e.classList.remove('sr-pulse'); void e.offsetWidth; e.classList.add('sr-pulse'); }, delay); };

// ---- question 1: the counts of a day board, and the sentence pairs of item 6 -------------------------------------------------------------------
const DAY_KEYS = ['close', 'finished', 'late', 'noisy'];
const PAIR = {
  close: (n) => (n === 0 ? 'no close calls' : n === 1 ? '1 close call' : `${n} close calls`),
  late: (n) => (n === 0 ? 'no late flights' : n === 1 ? '1 late flight' : `${n} late flights`),
  noisy: (n) => (n === 0 ? 'no noisy moments' : n === 1 ? '1 noisy moment' : `${n} noisy moments`),
  finished: (n) => (n === 0 ? 'no journeys' : n === 1 ? '1 journey' : `${n} journeys`),
};
// the count that differs most between the two days; on a tie, the first of close calls, late flights, noisy moments, journeys finished
const mostDifferent = (a, b) => ['close', 'late', 'noisy', 'finished'].reduce((best, k) => (Math.abs(a[k] - b[k]) > Math.abs(a[best] - b[best]) ? k : best), 'close');
// the four surprises of every day, with their clock times (item 2) and the small picture of their rule in the rule book
const SURPRISES = [['10:00', 'Market day', 5], ['12:00', 'Strong wind', 6], ['14:00', 'A pad closed', 7], ['16:00', 'A sensor broke', 8]];

// ---- question 2: the counts for each gap, worked out from Thirty in the Sky's fixed table ---------------------------------------------------------
// The ready-made good rules, with only the gap changed, run through partEvents for the three parts of the day. On 10 Dec 2026 they gave
// 4 close calls and 0 late flights for 1 drone long, 0 and 0 for 5 drones long, and 0 and 6 for 20 drones long, as the plan expects.
const GOOD = { rush: 'groups', wind: 'slow', pad: 'next', sensor: 'land', way: 'wide' };
export const GAP_COUNTS = [1, 5, 20].map((gap) => { const R = { ...startRules(DAY_READY), ...GOOD, gap }, c = countOf(PART_NAMES.flatMap((p) => partEvents(p, R, [0, 0])));
  return { gap, words: SKY_CARDS.gap.choices.find(([k]) => k === gap)[1], close: c.close, late: c.late }; });
const times = (n) => (n === 1 ? '1 time' : `${n} times`);

// ---- question 3: the four paths of Make Way! ---------------------------------------------------------------------------------------------------
const PATH_NAME = { none: 'No path', narrow: 'Narrow path', wide: 'Wide path', whole: 'The whole sky' };
const PATH_LOWER = { none: 'no path', narrow: 'the narrow path', wide: 'the wide path', whole: 'the whole sky' };
// The game's numbers for each path with Taxi 7 sent down by hand: minutes and the craft made to wait. The plan copied them from the brief of Make Way!
// (none 14 and 0, narrow 10 and 5, wide 6 and 7, whole 6 and 24); its model, as printed by levels/4-make-way/check.mjs and written in that level's
// QUESTIONS.md, gives no path 13 minutes and the narrow path 9, so those numbers are used here, as the plan asks when the two differ.
export const WAY_GAME = { none: { minutes: 13, delayed: 0 }, narrow: { minutes: 9, delayed: 5 }, wide: { minutes: 6, delayed: 7 }, whole: { minutes: 6, delayed: 24 } };
const minutesPh = (n) => (n === 1 ? '1 minute' : `${n} minutes`);
const hadToWait = (n) => (n === 0 ? 'no craft had to wait' : n === 1 ? '1 craft had to wait' : `${n} craft had to wait`);
const didWait = (n) => (n === 0 ? 'none did' : n === 1 ? '1 did' : `${n} did`);
const waited = (n) => (n === 0 ? 'no craft waited' : n === 1 ? '1 craft waited' : `${n} craft waited`);
// the minutes drawn as the figures of a small digital clock
const clockFig = (n) => `<span class="sr-fig" aria-hidden="true">${String(n).padStart(2, '0')}</span>`;
// the flight from the hospital to Old Town along a path, with the cab of a sky taxi waiting out of sight for the movement
const flightPic = (path, col, withCab) => urgentPic(path).replace('</svg>', `${withCab ? cab(col, 157, 46) : ''}</svg>`);

// Which answers of question 3 the evidence supports: 0 when the wide path held up fewer craft, 1 when its medicine was sooner
const wayRight = (L, R) => [L.delayed > R.delayed ? 0 : -1, L.minutes > R.minutes ? 1 : -1].filter((k) => k >= 0);

function qs(ctx) { const { E, rec, P, COL, dayBoard, sameDays, RULE_ICONS } = ctx, f = E.fleet;
  // ---- question 1 ----
  const same = P.fleet && sameDays(f.first, f.last), own = P.fleet && !same, day = own ? f : BK.READY.fleet;
  const bookOf = own ? BK.bookLines(E) : BK.bookLines(BK.effective(BK.readRecord('sample')));   // with the example days, the ready-made record's lines
  const note = own ? '' : `<p class="sr-note">${esc(P.fleet ? 'Your first day and your last day went the same way.' : W.notPlayed(NAME.fleet))}</p>`;
  const surprises = `<p class="sr-line">${esc('Both days had 30 craft and the same four surprises.')}</p><ul class="sr-surprises">${SURPRISES.map(([t, w, i]) => `<li><span class="ri">${RULE_ICONS[i] || ''}</span><span class="sr-time">${t}</span><span>${esc(w)}</span></li>`).join('')}</ul>`;
  const rules4 = `<ol class="sr-four">${[5, 6, 7, 8].map((i, k) => `<li style="--j:${k}"><b class="sr-n">${i + 1}.</b><span class="ri">${RULE_ICONS[i] || ''}</span><span>${esc(bookOf[i])}</span></li>`).join('')}</ol>`;
  const key = mostDifferent(day.first, day.last);
  const q1 = { kind: 'words',
    ask: own ? 'Look at your first day and your last day. The numbers are different. What made them different?' : 'Here are a first day and a last day in Sky Routes. The numbers are different. What made them different?',
    evidence: { pic: `<div class="sr-q1n">${note}${surprises}<div class="sr-days">${dayBoard(own ? 'Your first day' : 'A first day', day.first)}${dayBoard(own ? 'Your last day' : 'A last day', day.last)}</div>${rules4}</div>`,
      // the count Florence names pulses on the first board and then the last; then the four rules for surprises write themselves in, and the zones glow
      move: (el) => { const ds = el.querySelectorAll('.sr-days .day'), li = DAY_KEYS.indexOf(key); pulseEl(ds[0] && ds[0].querySelectorAll('li')[li]); pulseEl(ds[1] && ds[1].querySelectorAll('li')[li], 700);
        later(() => { const four = el.querySelector('.sr-four'); if (four) four.classList.add('is-in'); }, 1500); try { ctx.zones(); } catch (e) { /* the glow is a small extra */ } } },
    answers: [{ text: 'The last day brought different surprises.' }, { text: 'A different number of craft flew.' }, { text: 'The autopilot followed different rules.' }], right: 2,
    yes: () => { if (!own) return `Yes. Both days had thirty craft and the same four surprises. The autopilot does exactly what its rules say, so a day changes only when somebody changes the rules.${same ? ' Your first day and your last day went the same way.' : ''}`;
      const a = PAIR[key](day.first[key]), b = PAIR[key](day.last[key]);
      const pair = key === 'finished' ? `Your first day finished ${a}, and your last day finished ${b}.` : `Your first day had ${a}, and your last day had ${b}.`;
      return `Yes. Both days had thirty craft and the same four surprises. The autopilot did exactly what your rules said each time. You changed the rules, so the day changed. ${pair}`; },
    clue: 'Read the line above the two boards. What was the same on both days?',
    hint: (i) => (i === 0 ? 'Look at the four clock times. They are the same on both days.' : 'Look at “of 30” on both boards. Thirty craft flew on both days.') };

  // ---- question 2 ----
  const G = GAP_COUNTS, mine = P.rules ? E.rules.gap : null, ok2 = G.map((g, i) => (g.close === 0 && g.late === 0 ? i : -1)).filter((i) => i >= 0);
  const n1 = G[0].close, m20 = G[2].late, rule3 = BK.bookLines(E)[2];
  const pins = (k, n) => `<span class="sr-pins">${Array.from({ length: n }, () => PIN[k]).join('')}</span>`;
  const row = (k, n) => `<div class="sr-row" data-k="${k}">${pins(k, n)}<span class="sr-count">${esc(COUNT_LABEL[k](n))}</span><span class="sr-mk">${n === 0 ? TICK : CROSS}</span></div>`;
  const cols = G.map((g) => `<div class="sr-gcol${g.gap === mine ? ' is-mine' : ''}">${g.gap === mine ? `<span class="sr-yours">${esc('Your rule')}</span>` : '<span class="sr-yours" aria-hidden="true"></span>'}<b class="sr-gw">${esc(g.words)}</b>${row('close', g.close)}${row('late', g.late)}</div>`).join('');
  const q2 = { kind: 'pictures', ask: 'Drones must not come too close, and they must not be late. Which gap did both?',
    evidence: { pic: `<div class="sr-q2n">${P.rules ? '' : `<p class="sr-note">${esc(W.notPlayed(NAME.rules))}</p>`}<p class="sr-line">${esc('This is one day of thirty craft, with each gap.')}</p><div class="sr-gaps">${cols}</div></div>`,
      // the ticks and crosses come in one column after another, then "Your rule" above the child's own column
      move: (el) => { el.querySelectorAll('.sr-gcol').forEach((c, k) => later(() => c.classList.add('is-marked'), 250 + k * 450)); later(() => { const m = el.querySelector('.sr-gcol.is-mine'); if (m) m.classList.add('is-told'); }, 250 + G.length * 450); } },
    answers: G.map((g) => ({ text: g.words, pic: slip(COL, g.gap) })), right: ok2,
    yes: () => (P.rules ? `Yes. With 1 drone long, drones came too close ${times(n1)}. With 20 drones long, nobody came too close, but ${m20 === 1 ? '1 flight' : `${m20} flights`} waited a long time. You set the gap, and the autopilot kept it for every drone. Your rule book says: ${rule3}`
      : `Yes. With 1 drone long, drones came too close ${times(n1)}. With 20 drones long, nobody came too close, but ${m20 === 1 ? '1 flight' : `${m20} flights`} waited a long time. The autopilot keeps the gap for every drone.`),
    clue: 'Take one thing at a time. First find the gaps with no close calls. Then look at the late flights for those gaps.',
    hint: (i) => (G[i].gap === 20 ? `With 20 drones long, ${m20 === 1 ? '1 flight was late' : `${m20} flights were late`}. Look for the gap where both rows are empty.` : `With 1 drone long, drones came too close ${times(n1)}. Look for the gap where both rows are empty.`),
    // on the chosen card the two drones move apart to the gap
    pulse: () => { const s = document.querySelector('.dq-picans.is-meant .sr-slip'); if (s) { s.classList.remove('apart'); void s.offsetWidth; s.classList.add('apart'); } } };

  // ---- question 3 ----
  const w = P.way ? rec.way : null, kept = w ? w.path : null;
  const childNums = w ? { minutes: Number.isInteger(w.minutes) ? w.minutes : WAY_GAME[kept].minutes, delayed: Number.isInteger(w.delayed) ? w.delayed : WAY_GAME[kept].delayed } : null;
  let left = w && kept !== 'wide' ? kept : 'whole';
  let L = { path: left, ...(w && kept === left ? childNums : WAY_GAME[left]), yours: !!w && kept === left }, R = { path: 'wide', ...(w && kept === 'wide' ? childNums : WAY_GAME.wide), yours: !!w && kept === 'wide' };
  let ok3 = wayRight(L, R), fellBack = false;
  // a quick child who cleared the way by hand can make neither answer so: then the game's whole sky and wide path are shown, without "Your path"
  if (!ok3.length) { fellBack = !!w; left = 'whole'; L = { path: 'whole', ...WAY_GAME.whole, yours: false }; R = { path: 'wide', ...WAY_GAME.wide, yours: false }; ok3 = wayRight(L, R); }
  const card = (c) => `<div class="sr-pcard${c.yours ? ' is-yours' : ''}" data-path="${c.path}">${c.yours ? `<span class="sr-yours">${esc('Your path')}</span>` : '<span class="sr-yours" aria-hidden="true"></span>'}<b class="sr-pn">${esc(PATH_NAME[c.path])}</b>
    ${flightPic(c.path, COL, c.yours && c.path !== 'none')}<div class="sr-prow" data-row="minutes">${clockFig(c.minutes)}<span>${esc(minutesPh(c.minutes))}</span></div>
    <div class="sr-prow" data-row="wait">${waitPic(c.path, c.delayed, COL, 24, 8, c.path === 'none' ? 46 : 36)}<span>${esc(waited(c.delayed))}</span></div></div>`;
  const q3 = { kind: 'words', ask: `Look at ${PATH_LOWER[left]} and the wide path. What did the wide path do better?`,
    evidence: { pic: `<div class="sr-q3n">${P.way ? '' : `<p class="sr-note">${esc(W.notPlayed(NAME.way))}</p>`}<div class="sr-pcards">${card(L)}${card(R)}</div></div>`,
      // the row that differs pulses on the left card and then on the right; then the taxi on the child's own card sinks down or flies on
      move: (el) => { const rows = ok3.map((k) => (k === 0 ? 'wait' : 'minutes')), cs = el.querySelectorAll('.sr-pcard');
        rows.forEach((r) => { pulseEl(cs[0] && cs[0].querySelector(`[data-row="${r}"]`)); pulseEl(cs[1] && cs[1].querySelector(`[data-row="${r}"]`), 700); });
        const mineCard = el.querySelector('.sr-pcard.is-yours .sr-cab'); if (mineCard) later(() => mineCard.classList.add(w.byHand ? 'is-down' : 'is-on'), 1500); } },
    answers: [{ text: 'Fewer craft had to wait.' }, { text: 'The medicine arrived sooner.' }, { text: 'The drone flew a shorter way.' }], right: ok3,
    yes: () => { const Ln = PATH_LOWER[left], out = [];
      const waitS = `With ${Ln}, ${hadToWait(L.delayed)}. With the wide path, ${didWait(R.delayed)}.`, minS = `With ${Ln}, the medicine took ${minutesPh(L.minutes)}. With the wide path, it took ${minutesPh(R.minutes)}.`;
      out.push(ok3.includes(0) ? `Yes. ${waitS}${ok3.includes(1) ? ` ${minS}` : ''}` : `Yes. ${minS}`);
      if (left === 'whole' && L.minutes === R.minutes) out.push('The medicine was just as fast.');
      out.push(w ? 'You chose the path, and the autopilot cleared it in a moment.' : 'The autopilot clears the path in a moment, and a person chooses it.');   // the second form is for a child who did not play Make Way! (NEW-WORDS.md)
      if (w) { out.push(fellBack ? `You kept ${PATH_LOWER[kept]}. The medicine took ${minutesPh(childNums.minutes)}, and ${hadToWait(childNums.delayed)}.` : `You kept ${PATH_LOWER[kept]}.`);
        if (kept !== 'none') out.push(w.byHand ? 'Taxi 7’s radio was broken, so your rule could not move it. You sent it down by hand.' : 'Taxi 7’s radio was broken, so your rule could not move it. The emergency drone waited for it.'); }
      return out.join(' '); },
    clue: 'Look at one thing at a time. Look at the clocks first, then at the waiting craft. Find the one where the wide path has the smaller number.',
    hint: (i) => (i === 2 ? 'Both flights went the same way, from the hospital to Old Town. Look at the clocks and at the waiting craft.'
      : i === 1 ? (L.minutes === R.minutes ? 'Both clocks show the same time. Look at the waiting craft.' : 'The wide path was not sooner. Look at the waiting craft.')
        : `With ${PATH_LOWER[left]}, ${waited(L.delayed)}. With the wide path, ${waited(R.delayed)}. Look at the clocks.`) };
  return [q1, q2, q3]; }

// Asks the questions from number n (0, 1 or 2), keeps the answer clicked first for each in the record's quiz (or 'skipped'), and then calls onEnd(thanked):
// thanked is true when the child went through all three, so that Florence can say her thanks in the farewell. Nothing is counted or shown as a result
export async function ask(ctx, n, onEnd) { close(); setup(ctx); document.body.classList.add('quiz'); const list = qs(ctx), quiz = [];
  try { const q = BK.stored().quiz; if (Array.isArray(q)) quiz.push(...q.slice(0, n)); } catch (e) { /* none */ }
  while (quiz.length < n) quiz.push('skipped');
  for (let k = n; k < 3; k++) { const q = list[k]; ui({ step: '', say: [], tray: [] }); if (ctx.onQuestion) ctx.onQuestion(k);
    const a = await question({ number: k + 1, of: 3, ...q, lead: k === 0 ? W.qLead : undefined, cls: 'sr-q', reward: (i, el) => { loop(ctx, el); if (q.pulse) q.pulse(); } });
    quiz[k] = a; if (a === 'skipped') { for (let j = k + 1; j < 3; j++) quiz[j] = 'skipped'; BK.write({ quiz }); document.body.classList.remove('quiz'); return onEnd(false); }
    BK.write({ quiz: [...quiz] }); }
  document.body.classList.remove('quiz'); onEnd(true); }
export const placeQuestions = (ctx) => { ctx.ov.style.setProperty('--srtop', `${top(ctx.view)}px`); };
