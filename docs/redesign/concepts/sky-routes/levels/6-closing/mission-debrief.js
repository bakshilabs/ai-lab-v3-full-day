// The Mission Debrief and Florence's three questions in Sky Routes (docs/redesign/DEBRIEF-AND-QUIZ.md, section 4, game 3; built on 7 Dec 2026).
// The shared code in ../../../debrief/debrief.js runs the board and the questions; this file makes their content from the record skyroutes.v1 and draws
// the board as the rule book page that the closing already had: the fleet-coloured head with the drone badge, a cover that swings open, a ribbon in the
// fleet's colour and stitches down its spine, laid over the town at night, still turning. Nothing here counts or adds up anything the child answered.
// EVERY SENTENCE BELOW IS A PLACEHOLDER from the plan, used word for word. The part of a sentence made from the record is left out when the record does not hold it.
import { use, board, question } from '../../../debrief/debrief.js';
import { $, esc, btn, ui, says, setTray } from '../../../level-kit/shell.js';
import { beep, chime } from '../../../level-kit/sound.js';
import * as BK from './book.js';

export const W = {
  debriefSay: 'Here is your mission debrief. It shows what happened, and what you did.', threeQ: "Florence's three questions",
  qLead: 'I have three questions about today. There is no score. If you are not sure, I will give you a hint.', thanks: 'Thank you. Those were my three questions.',
  title: 'Mission Debrief', happened: 'What happened', tradeoff: 'The important trade-off', did: 'What you did', but: 'but',
  notPlayed: (name) => `You did not play ${name} this time.`,
};
const NAME = { pads: 'Landing Pads', rules: 'Sky Rules', way: 'Make Way!', fleet: 'Thirty in the Sky' };
const CLEAR = { narrow: 'a narrow path', wide: 'a wide path', whole: 'the whole sky' };
const INK = '#1f2a44';
const mins = (n) => `${n} ${n === 1 ? 'minute' : 'minutes'}`;
const calls = (n) => (n === 1 ? 'close call' : 'close calls');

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
const waitPic = (path, delayed, col) => { const n = path === 'none' ? 5 : Math.min(14, delayed), per = 7, rows = Math.max(1, Math.ceil(n / per));
  const icons = Array.from({ length: n }, (_, k) => { const x = 8 + (k % per) * 29, y = 10 + Math.floor(k / per) * 38;
    return `${droneIcon(col).replace('<svg', `<svg x="${x}" y="${y + 8}" width="27" height="20"`)}${path === 'none' ? `<path d="M${x - 2} ${y + 18}h-6M${x - 2} ${y + 24}h-9" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>` : `<g fill="${INK}"><rect x="${x + 9}" y="${y}" width="3" height="7" rx="1"/><rect x="${x + 15}" y="${y}" width="3" height="7" rx="1"/></g>`}`; }).join('');
  return `<svg class="sr-wait" viewBox="0 0 220 ${rows * 38 + 12}" aria-hidden="true">${icons}${path === 'none' ? '' : delayed > n ? `<text x="214" y="${rows * 38}" text-anchor="end" font-size="15" font-weight="800" fill="${INK}">…</text>` : ''}</svg>`; };
// the hospital roof and the child's path, with the stray taxi (the third question): the taxi moves back on to the path when Florence has her answer
const taxiPic = (path, col) => `<svg class="sr-taxi" viewBox="0 0 320 170" aria-hidden="true"><rect x="0" y="0" width="320" height="170" rx="12" fill="#2b3350"/>
  ${[[24, 128], [70, 140], [250, 132], [292, 120]].map(([x, y]) => `<rect x="${x - 16}" y="${y}" width="32" height="${170 - y}" fill="#3c4566" stroke="#151a2c" stroke-width="2"/><rect x="${x - 6}" y="${y + 10}" width="12" height="9" fill="#ffc86a"/>`).join('')}
  ${band(path, 60, 270, 74).replace('width="216" height="144"', 'width="316" height="166"').replace('x="2" y="2"', 'x="2" y="2"')}
  ${hospital(52, 70)}${house(282, 72)}${urgent(170, 74, 1.4)}
  <g class="sr-cab"><g transform="translate(150 128)"><rect x="-22" y="-10" width="44" height="20" rx="7" fill="${col}" stroke="${INK}" stroke-width="2.8"/><rect x="-12" y="-6" width="24" height="9" rx="3" fill="#cfe9ff" stroke="${INK}" stroke-width="2"/><g fill="#fff" stroke="${INK}" stroke-width="2">${[[-24, -14], [24, -14]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="10" ry="3"/>`).join('')}</g></g></g>
  <path class="sr-guide" d="M150 116C150 104 128 98 112 98" fill="none" stroke="#fff4d6" stroke-width="3" stroke-dasharray="5 6" stroke-linecap="round"/></svg>`;
// a paper slip with two drones, for the second question; the child's own rule has a measured gap between them that opens to the child's gap
const slip = (col, gap) => { const w = gap ? { 1: 26, 5: 70, 20: 118 }[gap] || 70 : 0;
  return `<span class="sr-slip${gap ? ' is-rule' : ''}" style="--gap:${w}px"><span class="sr-pair">${droneIcon(col, 'a')}${gap ? `<span class="sr-meas"><i></i></span>` : `<span class="sr-fog">?</span>`}${droneIcon(col, 'b')}</span></span>`; };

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
function qs(ctx) { const { E, rec, P, COL, dayBoard, sameDays, RULE_ICONS } = ctx, f = E.fleet;
  const same = P.fleet && sameDays(f.first, f.last), days = P.fleet ? (same ? `${dayBoard('Your day', f.last)}<p class="sr-same">${esc('Your first day and your last day went the same way.')}</p>` : `${dayBoard('Your first day', f.first)}${dayBoard('Your last day', f.last)}`)
    : `<span class="sr-gapcard">${esc(W.notPlayed(NAME.fleet))}</span><span class="sr-gapcard">${esc(W.notPlayed(NAME.fleet))}</span>`;
  const q1 = { ask: 'Thirty drones flew by themselves all day. Why did they need your rules?', kind: 'words',
    evidence: { pic: `<div class="sr-q1${same ? ' is-one' : ''}">${days}</div>`, move: () => ctx.zones() },
    answers: [{ text: 'The rules told them where not to fly and how far apart to stay.' }, { text: 'Without rules the drones could not take off.' }, { text: 'The rules made the drones fly faster.' }], right: 0,
    yes: () => { const base = 'Yes. The autopilot flew every drone, inside the rules you gave it.'; if (!P.fleet) return base; const n = f.first.close, m = f.last.close;
      return n === m ? `${base} Both days had ${n} ${calls(n)}.` : `${base} Your first day had ${n} ${calls(n)}, and your last day had ${m}.`; },
    hint: 'The autopilot chooses each turn. Who told it where it must not fly?' };
  const rule3 = P.rules ? BK.bookLines(E)[2] : BK.bookLines(BK.effective(BK.readRecord('sample')))[2], gap = P.rules ? E.rules.gap : BK.SAMPLE.rules.gap;
  const page = lines(ctx).map((l) => `<li class="${l.gap ? 'is-gap' : ''}"><span class="ri">${l.icon || ''}</span><span>${esc(l.t)}</span></li>`).join('');
  const q2 = { ask: 'Click the rule that tells a drone exactly what to do.', kind: 'pictures',
    evidence: { pic: `<div class="sr-q2"><div class="sr-minihead" style="--fleet:${COL}">${ctx.droneSvg(COL)}<b>The Sky Rules of Sky Routes</b></div><ol class="sr-rules">${page}</ol></div>` },
    answers: [{ text: rule3, pic: slip(COL, gap) }, { text: 'Drones should be careful.', pic: slip(COL, 0) }, { text: 'Drones should do their best.', pic: slip(COL, 0) }], right: 0,
    yes: () => (P.rules ? 'Yes. That is your own rule. It says exactly how big the gap is, so the autopilot can follow it and you can test it.' : 'Yes. It says exactly how big the gap is, so the autopilot can follow it and you can test it.'),
    hint: "A drone cannot measure 'careful'. Which rule gives it something it can measure?",
    // two drones on the slip move apart to the child's gap
    pulse: () => { const s = document.querySelector('.dq-picans .sr-slip.is-rule'); if (s) { s.classList.remove('apart'); void s.offsetWidth; s.classList.add('apart'); } } };
  const way = P.way ? rec.way : null, path = way ? way.path : 'none';
  const q3 = { ask: 'The autopilot flies every drone. When does a person need to step in?', kind: 'words',
    evidence: { pic: `<div class="sr-q3">${P.way ? '' : `<span class="sr-gapcard">${esc(W.notPlayed(NAME.way))}</span>`}${taxiPic(path, COL)}</div>`, move: (el) => { const s = el.querySelector('.sr-taxi'); if (s) { s.classList.remove('back'); void s.getBoundingClientRect(); s.classList.add('back'); } } },
    answers: [{ text: 'When something happens that no rule covers.' }, { text: 'Every time a drone turns.' }, { text: 'Never. The autopilot can decide everything.' }], right: 0,
    yes: () => (way && way.byHand ? 'Yes. In Make Way! a taxi strayed, no rule covered it, and you guided it yourself.' : 'Yes. In Make Way! a taxi strayed and no rule covered it. That is a moment for a person.'),
    hint: 'Think of the stray taxi. Did any of your rules cover it?' };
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
