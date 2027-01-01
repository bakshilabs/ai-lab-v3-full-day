// Triage Desk, level 1 of Rescue Crew (BRIEF.md), built on the shared valley (../../valley/), the level kit and the shared modules
// (instruct, discovery, pressable). In the Call Room at sunrise the child answers six ringing things, chooses three callers for Sam to ring
// back, and hangs the six need cards on three rails; the crew then goes out to the six places in the order of the hooks, and the morning is
// seen through the glass front in six round pictures. Every sentence comes from BRIEF.md or ../../WORDS-WRITTEN.md (W numbers); sentences
// that neither gives are listed in ../../game/NEW-WORDS.md. Every time and outcome comes from ../../valley/day.js.
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, tw, wait, cam, view, glide, SPEED, resize } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { DISCOVERIES } from '../../valley/discoveries.js';
import * as record from '../../valley/record.js';
import { triage, TRIAGE, clock, hm } from '../../valley/day.js';
import { needCard, note, slip, sourceCard, openable, portrait, lamps } from '../../valley/cards.js';
import { speakable } from '../../../explorer/speak.js';
import { clickLevel } from '../../valley/click.js';
import { SOUND } from '../../valley/valley-sound.js';
import { heldBreath, bright } from '../../valley/tune.js';
import { alive } from '../../valley/alive.js';
import { makeScene, LETTERS, SLOT } from './scene.js';

const PART = '1-triage-desk', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 11, town: 'Rescue Crew', level: 'Triage Desk', label: '' });
const ms = (sec) => sec * 1000 / SPEED, later = (sec, fn) => setTimeout(fn, ms(sec));

// ---- the words: the brief's own, and the writer's (W numbers in ../../WORDS-WRITTEN.md) ----------------------------------------------------
const W = {
  p1: 'The calls are coming in.', p2: 'Click a ringing telephone or a blinking lamp to hear what it says.',
  answered: 'Six places need the crew. Some cards have question marks. Nobody told us those things.',
  tally: 'Tally has put the six in order already, and it is very sure. Click Tally’s slip to see how it chose.',
  sam3: 'I have time to ring three of them back before the crew must leave at 8:00. Which three?',
  w11: 'Drag a telephone token on to a card with a question mark, or click the token and then click the card.',
  treeKnown: 'We know everything about the tree already.',
  hang1: 'Hang each card on a rail. The crew goes to the Now rail first, from left to right.',
  hang2: 'You can drag a card, or click it and then click a hook.',
  swap: 'Swap them', leave: 'Leave them', send: 'Send the crew out',
  qmarks: (n) => (n === 1 ? 'One of your cards still has question marks. You can send the crew anyway, or ring someone back first, if Sam has a call left.'   // NEW-WORDS: the brief gives only "Two"
    : `${['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'][n]} of your cards still have question marks. You can send the crew anyway, or ring someone back first, if Sam has a call left.`),
  during: 'Watch the clock under each picture. That is when the crew arrived.',
  pause: 'Pause', carry: 'Carry on',                                                              // W3, W4
  w5: 'The things with a dashed ring round them are worth another look, and you do not have to do anything about them.',
  tryAgain: 'Try the morning again', finish: 'Finish', playAgain: 'Play again',
  again: 'Let us go back to a quarter to eight. Your cards are where you left them, and Sam has three calls again. This time the morning will go twice as fast.',
  endTick: 'The people who could not wait were reached first. You found them by asking about the quiet reports.',
  endOther: 'Everyone has been reached, and everyone is well. The quiet reports hid the people who could not wait. You can come back and try the morning again at any time.',
  juno: 'Juno is on the roof. A family has not come back from the wood.',
  noted: 'Noted.', nowKnow: 'Now we know', markLine: 'Urgent help first',
  hangBtn: 'Hang the cards', startOver: 'Start over', mapWords: 'Valley map',                       // W83, W84, W1
  calls: (n) => [`Sam has no ring-backs left.`, `Sam has 1 of 3 ring-backs left.`, `Sam has 2 of 3 ring-backs left.`, `Sam has all 3 ring-backs left.`][n],   // W82
  w7: ['Nothing happens there, but you can click a ringing telephone.', 'Nothing happens there, but you can click a blinking lamp.', 'Nothing happens there, but you can click a token or a card.'],
  windows: ['How many people?', 'Is it getting worse?', 'Can they wait safely?'],
  where: 'Where this came from', sure: 'Very sure',
  source: 'Tally put first the reports with the most urgent words. After that it took them in the order they came in. Tally does not know what is behind a question mark.',
  name: { A: 'Mr Finch’s car', B: 'Brook House', C: 'The school bus', D: '3 Pine Row', E: 'The tree', F: 'The barn roof' },
  inName: { A: 'Mr Finch’s car', B: 'Brook House', C: 'the school bus', D: '3 Pine Row', E: 'the tree', F: 'the barn roof' },
  report: { A: 'URGENT! URGENT! My car is completely stuck in my drive! Send the plough AT ONCE!', B: 'Sorry to bother you. The heating has gone off at Brook House. I expect it will be fine.',
    C: 'School bus stuck in a drift at the Ford. Eight children and me. The heater is working.', D: 'Power cut. 3 Pine Row.', E: 'TREE DOWN. Mill Lane. ROAD BLOCKED.', F: 'The snow on my barn roof is heavy and the roof is creaking.' },
  back: { A: 'He is indoors with a pot of tea. He wants to drive to the shops.', B: 'Twelve people live here. The lounge is 17 degrees and getting one degree colder every 20 minutes.',
    C: 'The heater has fuel for three hours. The children are singing.', D: 'Mr Ade lives here. His breathing machine is running on its battery. The battery lasts until 9:10.', F: 'The sheep are out in the yard shelter. Nobody is in the barn.' },
  look: { D: 'The lamp for 3 Pine Row blinked once and said only ‘Power cut’. It did not say who lives there. Sam found that out by ringing.', A: 'Mr Finch said ‘urgent’ twice. He was indoors with a pot of tea.' },
  ord: ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'],
  // the brief's words for each outcome (BRIEF.md, "The numbers behind the test")
  ade: (r) => (r.helpedBy === 'kaur' ? `Mr Ade: a neighbour got there first, at ${clock(r.fitted)}. That was too close.` : r.state === 'justInTime' ? `Mr Ade: reached at ${clock(r.time)}, just in time, with ten minutes left.` : `Mr Ade: reached at ${clock(r.time)}. A fresh battery is fitted with time to spare.`),
  brook: (r) => `Brook House: reached at ${clock(r.time)}. The lounge was ${r.degrees} degrees.`,
  brookState: { warm: 'warm enough', coats: 'chilly: everyone is in coats', blankets: 'cold: everyone is wrapped in blankets with hot water bottles' },
  bus: 'The children have sung every song they know.',
  result: (R) => { const f = R.reached[0], o = [R.by.D.hook, R.by.B.hook].sort((a, b) => a - b).map((h) => W.ord[h - 1]);
    return `The crew reached ${W.inName[f.id]} first, at ${clock(f.time)}. Mr Ade and Brook House could not wait, and they were reached ${o[0]} and ${o[1]}.`; },
};
const WHO = { A: 'finch', B: 'lin', C: 'mo', F: 'wyn' };   // the callers' portraits; D and E are sensors
const KIND = { A: 'phone', B: 'phone', C: 'radio', D: 'lamp', E: 'lamp', F: 'phone' };
const ARRIVE = { A: hm(7, 31), B: hm(7, 33), C: hm(7, 36), D: hm(7, 35), E: hm(7, 40), F: hm(7, 44) };
const RING_ORDER = ['D', 'C', 'E', 'F'];   // after the pages, in the order the reports arrive; A and B ring from the start

// ---- the counts (BUILDER-RULES.md section 8) ------------------------------------------------------------------------------------------------
const T0 = performance.now(), C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null }; let busyAt = 0;
const acted = () => { if (C.firstAction == null) C.firstAction = +((performance.now() - T0) / 1000).toFixed(1); };
const busy = (on) => { if (on) busyAt = performance.now(); else if (busyAt) { C.longestWait = Math.max(C.longestWait, +((performance.now() - busyAt) / 1000).toFixed(1)); busyAt = 0; } };
const decide = () => { C.decisions++; acted(); };
document.addEventListener('click', (e) => { if (e.target.closest('[data-instruct]')) C.pages++; }, true);

// ---- the scene ---------------------------------------------------------------------------------------------------------------------------
const X = makeScene(), { s, V, P, S } = X;
const life = alive(s, V);
SOUND.ambience('call');

// ---- the state of the morning ----------------------------------------------------------------------------------------------------------------
const ST = {
  step: 'calls', ringing: new Set(), answered: new Set(), known: new Set(), rung: [], tokens: 3, clockM: hm(7, 30),
  hooks: [null, null, null, null, null, null], held: null, tries: [], firstDone: record.has('triage') && !!record.get('triage').first, run: 0, showing: -1,
  shown: false, w5said: false,
};
const R0 = record.has('triage') ? record.get('triage') : null;
const setClock = (m) => { ST.clockM = m; X.setClock(m); };
setClock(hm(7, 30));
// what a window shows now: the report's own answer, or the ring-back's once Sam has rung
const win = (k, w) => { const I = TRIAGE.incidents[k]; let v = I[w]; if (v === '?' && ST.known.has(k) && I.after[w] !== undefined) v = I.after[w]; return v; };
const answerWord = (w, v) => (v === '?' ? null : w === 'people' ? String(v) : v === 'yes' ? 'Yes' : v === 'no' ? 'No' : v === 'not for long' ? 'Not for long' : String(v));
const hasQ = (k) => ['people', 'worse', 'wait'].some((w) => win(k, w) === '?');

// ---- the layer over the picture --------------------------------------------------------------------------------------------------------------
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined && text !== null) e.textContent = text; return e; };
const layer = el('div', 'rc-layer'); layer.id = 'rc'; view.append(layer);
const rel = () => view.getBoundingClientRect();
const toView = (v3) => { const v = v3.clone().project(cam); return [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight]; };
// the band: small buttons at its left end, Florence's words, and the tray at its right end
const left = el('div', 'rc-left'); $('say').before(left);
const setLeft = (els) => left.replaceChildren(...els);
const say = (ps) => { hideSamBubble(); says(ps); };

// the six ringing things: a yellow plate under each, and the thing itself answers a click on its middle
const things = {};
for (const k of LETTERS) { const b = el('button', 'rc-thing'); b.type = 'button'; b.setAttribute('aria-label', W.name[k]); b.append(el('i', 'rc-plate')); b.hidden = true; b.onclick = () => answer(k); layer.append(b); things[k] = b; }
// the six need cards
const cards = {}, pics = {};
function drawCard(k) { const wins = ['people', 'worse', 'wait'].map((w, i) => { const v = win(k, w); let a = answerWord(w, v); if (w === 'people' && k === 'F' && v !== '?') a = '0\n20 sheep'; return { question: W.windows[i], answer: a }; });
  const c = needCard({ picture: pics[k] || null, place: W.name[k], windows: wins }); c.querySelectorAll('.rc-window-a').forEach((a) => { if (a.textContent.includes('\n')) { a.style.whiteSpace = 'pre-line'; } }); return c; }
for (const k of LETTERS) { const w = el('div', 'rc-cardw'); w.dataset.k = k; w.hidden = true; layer.append(w); cards[k] = w; w.addEventListener('pointerdown', (e) => cardDown(k, e)); }
function refreshCard(k, pop = false) { const w = cards[k], inner = drawCard(k); if (ST.step !== 'test') openable(inner, { label: W.name[k] }); w.replaceChildren(inner);
  if (pop) { inner.classList.add('rc-pop'); later(0.6, () => inner.classList.remove('rc-pop')); } }
// the rails: a wooden frame with three rails, each with its painted name at its left end, two hooks and the numbers 1 to 6 painted by them
const rails = el('div', 'rc-rails'); rails.hidden = true; layer.append(rails);
const hooks = [];
['Now', 'Soon', 'Can wait'].forEach((nm, r) => { const row = el('div', 'rc-rail'); const bar = el('div', 'rc-bar'); bar.append(el('span', 'rc-railname', nm)); row.append(bar);
  for (let i = 0; i < 2; i++) { const n = r * 2 + i; bar.append(el('span', `rc-num n${i}`, String(n + 1))); const h = el('button', `rc-hook h${i}`); h.type = 'button'; h.setAttribute('aria-label', `${nm} ${n + 1}`); h.onclick = () => hookClick(n); row.append(h); hooks.push(h); }
  rails.append(row); });
// Tally's slip, which hangs at the top left of the frame
const tslip = el('div', 'rc-tslip-w'); tslip.hidden = true; layer.append(tslip);
{ const sl = slip({ words: TRIAGE.tally.map((k, i) => `${i + 1}  ${W.name[k]}`).join('\n'), lamps: 3, sure: W.sure }); sl.querySelector('.rc-slip-words').style.whiteSpace = 'pre-line'; openable(sl, { label: W.where }); tslip.append(sl); sl.addEventListener('click', openSource); }
// Sam's three telephone tokens in a rack by his hand, and the plain words that count them
const rack = el('div', 'rc-rack'); rack.hidden = true; layer.append(rack);
const countW = el('div', 'rc-count rc-on-picture'); rack.append(countW);
const rackRow = el('div', 'rc-rackrow'); rack.append(rackRow);
const PHONE_SVG = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="20" width="30" height="13" rx="3" fill="#2a2a30"/><rect x="3" y="11" width="34" height="8" rx="4" fill="#2a2a30"/><rect x="2" y="9" width="9" height="8" rx="2" fill="#2a2a30"/><rect x="29" y="9" width="9" height="8" rx="2" fill="#2a2a30"/><circle cx="20" cy="26" r="4" fill="#ffdf3d"/></svg>';
const tokens = [0, 1, 2].map((i) => { const t = el('button', 'rc-token'); t.type = 'button'; t.innerHTML = PHONE_SVG; t.setAttribute('aria-label', 'telephone token'); t.dataset.instructTry = ''; t.addEventListener('pointerdown', (e) => tokenDown(i, e)); rackRow.append(t); return t; });
// the dashed line from a held token to the card it would land on
const line = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); line.setAttribute('class', 'rc-line'); line.innerHTML = '<line x1="0" y1="0" x2="0" y2="0"/>'; layer.append(line);
// a report's bubble (one at a time), in the open space above the desk, with its tail towards the thing it came from
const bubble = el('div', 'rc-bubblew'); bubble.hidden = true; layer.append(bubble);
const samBubble = el('div', 'rc-bubble rc-sam'); samBubble.hidden = true; layer.append(samBubble);
function hideSamBubble() { samBubble.hidden = true; }
const SAY_SAM = (ps) => { if (ps && ps[0] === W.sam3) { says([]); samBubble.replaceChildren(portrait('sam', 40), el('span', '', W.sam3)); samBubble.hidden = false; placeSam(); } else say(ps); };
function placeSam() { const [x, y] = toView(X.samHand()); samBubble.style.left = `${Math.max(12, x - 40)}px`; samBubble.style.top = `${Math.max(10, y - 190)}px`; }
// "Send the crew out", in its own place at the foot of the glass front beside Bo
const send = btn(W.send, 'sun big rc-send rc-next', () => sendCrew()); send.hidden = true; layer.append(send);
// the result: six round pictures along the top of the glass, two plain cards of facts, the cards learned, and the mark
const rounds = el('div', 'rc-rounds'); rounds.hidden = true; layer.append(rounds);
const facts = el('div', 'rc-facts'); facts.hidden = true; layer.append(facts);
const known = el('div', 'rc-known'); known.hidden = true; layer.append(known);
const markRow = el('div', 'rc-mark rc-on-picture'); markRow.hidden = true; layer.append(markRow);
// the result stands in one column (PROUD-PLAN item 20): the round pictures, the mark (its place kept while it is hidden), the facts at their full
// height, then "Now we know" and its cards on their own row; each 8 pixels under the one above. The round pictures start at 78 pixels, under
// the discovery slip, and are 118 pixels across, so that the column ends above the foot of the picture
function stackResult() { if (rounds.hidden) return; const gap = 8, r0 = rounds.offsetTop + rounds.offsetHeight; markRow.style.top = `${r0 + gap}px`;
  const f0 = r0 + gap + Math.max(36, markRow.offsetHeight) + gap; facts.style.top = `${f0}px`; known.style.top = `${f0 + facts.offsetHeight + gap}px`; known.style.bottom = 'auto'; }
try { const ro = new ResizeObserver(() => stackResult()); [rounds, facts, known, markRow].forEach((e) => ro.observe(e)); } catch (e) { /* older browsers: stackResult is also called by hand */ }
window.addEventListener('resize', () => stackResult());
const firstSmall = el('div', 'rc-firstsmall'); firstSmall.hidden = true; layer.append(firstSmall);
const overlay = el('div', 'rc-overlay'); overlay.hidden = true; layer.append(overlay);
const notedSlip = el('div', 'rc-noted'); notedSlip.hidden = true; layer.append(notedSlip);
notedSlip.append(slip({ words: W.noted }));

// ---- where everything stands: the desk slots and the hooks are worked out from the picture each time it changes size -----------------------
const slotAt = (k) => toView(X.mid(k));
const cardAt = (k) => [SLOT[k][0] * view.clientWidth / 1280, SLOT[k][1] * view.clientHeight / 524];
const hookRect = (n) => { const h = hooks[n].getBoundingClientRect(), v = rel(); return { x: h.left - v.left + h.width / 2, y: h.top - v.top }; };
function cardPlace(k) { const w = cards[k]; if (w.classList.contains('drag')) return;
  const n = ST.hooks.indexOf(k); let x, y; if (n >= 0) { const h = hookRect(n); x = h.x; y = h.y + 22 + 59; } else { [x, y] = cardAt(k); }
  w.style.left = `${Math.round(x - 75)}px`; w.style.top = `${Math.round(y - 59)}px`; w.classList.toggle('hung', n >= 0); }
function layout() { for (const k of LETTERS) { const [x, y] = slotAt(k); things[k].style.left = `${Math.round(x - 62)}px`; things[k].style.top = `${Math.round(y - 100)}px`; cardPlace(k); }
  const sp = toView(X.sendAt()); send.style.left = `${Math.round(sp[0] - (send.offsetWidth || 340) / 2)}px`; send.style.top = `${Math.round(sp[1] - (send.offsetHeight || 70) / 2)}px`; if (!samBubble.hidden) placeSam(); }
let lastSize = ''; (function loop() { const sz = `${view.clientWidth}x${view.clientHeight}`; if (sz !== lastSize) { lastSize = sz; layout(); } requestAnimationFrame(loop); })();
new ResizeObserver(() => later(0.05, layout)).observe(view);

// ---- the bubble of a report ----------------------------------------------------------------------------------------------------------------
function showReport(k, words = W.report[k], who = WHO[k], afterRing = false) {
  const paper = who ? note({ who, time: clock(afterRing ? ST.clockM : ARRIVE[k]), words }) : slip({ words, from: '' });
  if (!who) { const t = el('div', 'rc-slip-from'); t.textContent = clock(ARRIVE[k]); paper.prepend(t); }
  bubble.replaceChildren(paper, el('i', 'rc-tail')); bubble.hidden = false; bubble.dataset.k = k;
  const [x] = cardAt(k), b0 = 345, b1 = tslip.hidden ? 860 : 690, w = Math.min(330, b1 - b0); bubble.style.width = `${w}px`;
  const bx = Math.max(b0, Math.min(b1 - w, x - w / 2)); bubble.style.left = `${bx}px`; bubble.style.top = '12px';
  bubble.querySelector('.rc-tail').style.left = `${Math.max(14, Math.min(w - 30, x - bx - 10))}px`; }
const hideReport = () => { bubble.hidden = true; };
// a click that does nothing useful: the soft note and Florence's kind sentence (W7)
view.addEventListener('click', (e) => { if (document.body.dataset.instruct) return; if (e.target.closest('button, .rc-cardw, .rc-tslip-w, .rc-round, .rc-overlay, .rc-openable, .press-corner, .disc-glass, .disc-slip')) return;
  if (!overlay.hidden) return; if (bubble.hidden === false && ST.step === 'calls') { hideReport(); }
  if (ST.step === 'calls') { beep(330, 0.05); say([[...ST.ringing].some((k) => KIND[k] !== 'lamp') ? W.w7[0] : W.w7[1]]); }
  else if (ST.step === 'ringback' || ST.step === 'hang') { if (ST.held) return; beep(330, 0.05); hideReport(); say([W.w7[2]]); }
  else hideReport(); });

// ---- step 1 and 2: the calls ---------------------------------------------------------------------------------------------------------------
function startRing(k) { if (ST.answered.has(k)) return; ST.ringing.add(k); X.setRing(k, k === 'D' ? 'once' : 'ring'); things[k].hidden = false; setClock(Math.max(ST.clockM, ARRIVE[k]));
  if (KIND[k] === 'lamp') { SOUND.chirp(); if (k === 'E') { const again = () => { if (ST.ringing.has('E')) { SOUND.chirp('toy'); later(1.6, again); } }; later(1.6, again); } }
  else { const chimeOn = () => { if (!ST.ringing.has(k)) return; SOUND.chime(k === 'B' ? 'toy' : 'task'); if (k === 'A') later(0.25, () => ST.ringing.has('A') && SOUND.chime()); later(k === 'A' ? 1.6 : 2.6, chimeOn); }; chimeOn(); } }
function answer(k) { if (!ST.ringing.has(k) || ST.answered.has(k)) return; acted(); ST.ringing.delete(k); ST.answered.add(k); X.setRing(k, 'off'); things[k].hidden = true; X.show(k, false);
  SOUND.click(); later(0.25, () => SOUND.rustle()); showReport(k); refreshCard(k); cards[k].hidden = false; cards[k].classList.add('rc-slide'); later(0.5, () => cards[k].classList.remove('rc-slide')); cardPlace(k);
  if (ST.answered.size === 6) later(1.2, answeredAll); }
async function answeredAll() { if (ST.step !== 'calls') return; ST.step = 'answered'; await hold([W.answered], HOLD); hideReport(); tallyStep(); }
const HOLD = { say: (ps) => say(ps), tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f) };
const PAGEOPTS = (seen, extra = {}) => ({ say: (ps) => say(ps), tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f), seen, ...extra });

async function callsStep(fromStart = true) {
  ST.step = 'calls'; rails.hidden = false; startRing('A'); startRing('B');
  const r = await pages([{ say: [W.p1], show: () => point(() => { const a = slotAt('A'), b = slotAt('E'); return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2, w: b[0] - a[0] + 220, h: b[1] - a[1] + 170 }; }), hide: () => point(null) },
    { say: [W.p2] }], PAGEOPTS('rescuecrew.triage.calls'));
  if (r === 'cancelled') return;
  if (r === 'skipped') say([W.p2]);
  RING_ORDER.forEach((k, i) => later(4 * (i + 1), () => startRing(k)));
}

// ---- step 3: Tally's order and where it came from -------------------------------------------------------------------------------------------
function tallyStep() { ST.step = 'tally'; V.tally.lamps(3); V.tally.print(1.2); SOUND.tick(); later(0.3, () => SOUND.whirr()); tslip.hidden = false; tslip.classList.add('rc-print'); tslip.firstChild.classList.add('rc-next'); say([W.tally]); setTray([]); }
function openSource() { if (ST.step === 'tally') { ST.step = 'tally-source'; acted(); } tslip.firstChild.classList.remove('rc-next');
  const lines = TRIAGE.tally.map((k) => ({ kind: WHO[k] ? 'person' : 'sensor', look: WHO[k], time: clock(ARRIVE[k]), words: W.report[k] }));
  const card = sourceCard({ title: W.where, lines }); const txt = el('p', 'rc-source-why', W.source); card.querySelector('.rc-source-title').after(txt);
  overlay.replaceChildren(card); overlay.className = 'rc-overlay rc-src'; overlay.hidden = false; beep(520, 0.04);
  const close = () => { overlay.hidden = true; overlay.removeEventListener('click', close); if (ST.step === 'tally-source') ringbackStep(); };
  later(0.15, () => overlay.addEventListener('click', close)); }

// ---- step 4: ringing back --------------------------------------------------------------------------------------------------------------------
let shownMe = false;
const hangBtn = btn(W.hangBtn, 'sun rc-still', () => { if (ST.step !== 'ringback') return; C.moveOn++; acted(); hangStep(); });
function trayRing() { const can = ST.rung.length >= 1 || shownMe; hangBtn.classList.toggle('rc-still', ST.tokens > 0); setTray(can ? [hangBtn] : []); }
function drawRack() { tokens.forEach((t, i) => { t.hidden = i >= ST.tokens; }); countW.textContent = W.calls(ST.tokens); }
async function ringbackStep() { ST.step = 'ringback-1'; rack.hidden = false; drawRack(); countW.hidden = false;
  for (const k of LETTERS) refreshCard(k);
  const r = await pages([
    { say: [W.sam3], show: () => point(rackRow), hide: () => point(null) },
    { say: [W.w11], tryIt: { ready: () => ST.rung.length >= 1, showMe: async () => { shownMe = true; const t = tokens[ST.tokens - 1] || tokens[0], tr = t.getBoundingClientRect();
      await ghost([{ at: t, ms: 600, press: true }, { at: () => { const c = cards.E.getBoundingClientRect(); return { x: c.left + 75, y: c.top + 59 }; }, ms: 1100, then: () => { t.classList.add('rc-ghosted'); t.style.transform = `translate(${cards.E.getBoundingClientRect().left + 75 - tr.left - tr.width / 2}px, ${cards.E.getBoundingClientRect().top + 59 - tr.top - tr.height / 2}px)`; } },
        { at: t, ms: 900, then: () => { t.style.transform = ''; later(0.4, () => t.classList.remove('rc-ghosted')); } }]); } },
      show: () => { ST.step = 'ringback-2'; tryMarks(true, 'tokens'); }, hide: () => tryMarks(false) },
  ], { ...PAGEOPTS('rescuecrew.triage.ringback'), say: SAY_SAM });
  if (r === 'cancelled') return;
  hideSamBubble(); ST.step = 'ringback'; say([W.w11]); trayRing(); }
function tryMarks(on, what) { for (const k of LETTERS) { if (on) cards[k].dataset.instructTry = ''; else delete cards[k].dataset.instructTry; } tokens.forEach((t) => { if (on && what === 'tokens') t.dataset.instructTry = ''; else if (!on) delete t.dataset.instructTry; }); }
function ringBack(k, ti) {
  if (!hasQ(k)) { SOUND.knock(); if (k === 'E') { showSamWords(W.treeKnown); } else say([W.w7[2]]); return false; }
  if (ST.tokens <= 0) return false; decide(); ST.tokens--; ST.rung.push(k); drawRack(); SOUND.click(); later(0.3, () => SOUND.rustle());
  const before = new Set(['people', 'worse', 'wait'].filter((w) => win(k, w) === '?')); ST.known.add(k); setClock(ST.clockM + 5);
  showReport(k, W.back[k], k === 'D' ? 'ade' : WHO[k], true); later(0.35, () => { refreshCard(k, true); beep(880, 0.05); });
  if (before.size) found(DISCOVERIES, 'triage.ask', { at: cards[k] });
  if (ST.step === 'ringback') trayRing(); return true; }
function showSamWords(w) { samBubble.replaceChildren(portrait('sam', 40), el('span', '', w)); samBubble.hidden = false; placeSam(); later(3.5, () => { if (samBubble.lastChild && samBubble.lastChild.textContent === w) samBubble.hidden = true; }); }

// ---- tokens: drag one on to a card, or click it and then click the card -----------------------------------------------------------------------
function tokenDown(i, e) { if (!['ringback', 'ringback-2', 'hang', 'ready'].includes(ST.step) || ST.tokens <= i) return; e.preventDefault(); acted();
  const t = tokens[i], r0 = t.getBoundingClientRect(), sx = e.clientX, sy = e.clientY; let moved = false; life.pause(true);
  const mv = (ev) => { const dx = ev.clientX - sx, dy = ev.clientY - sy; if (!moved && Math.hypot(dx, dy) < 6) return; moved = true; t.classList.add('drag'); t.style.transform = `translate(${dx}px, ${dy}px)`; drawLine(r0.left + r0.width / 2 + dx, r0.top + r0.height / 2 + dy, cardUnder(ev.clientX, ev.clientY)); };
  const up = (ev) => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); life.pause(false); t.classList.remove('drag'); t.style.transform = ''; drawLine();
    if (!moved) { holdToken(i); return; } const k = cardUnder(ev.clientX, ev.clientY); if (k) ringBack(k, i); else { beep(330, 0.05); say([W.w7[2]]); } };
  addEventListener('pointermove', mv); addEventListener('pointerup', up); }
function holdToken(i) { if (ST.held && ST.held.token !== undefined) { dropHeld(); return; } dropHeld(); ST.held = { token: i }; tokens[i].classList.add('held'); beep(600, 0.04);
  const follow = (ev) => { if (!ST.held || ST.held.token !== i) { removeEventListener('pointermove', follow); return; } const r = tokens[i].getBoundingClientRect(); drawLine(r.left + r.width / 2, r.top + r.height / 2, cardUnder(ev.clientX, ev.clientY)); };
  addEventListener('pointermove', follow); }
function dropHeld() { if (!ST.held) return; if (ST.held.token !== undefined) tokens[ST.held.token] && tokens[ST.held.token].classList.remove('held'); if (ST.held.card) cards[ST.held.card].classList.remove('held'); ST.held = null; drawLine(); hooksOn(false); }
function cardUnder(x, y) { for (const k of LETTERS) { if (cards[k].hidden) continue; const r = cards[k].getBoundingClientRect(); if (x >= r.left - 8 && x <= r.right + 8 && y >= r.top - 8 && y <= r.bottom + 8) return k; } return null; }
function drawLine(x, y, k) { const l = line.firstChild; if (x === undefined || !k) { line.style.display = 'none'; return; } const v = rel(), c = cards[k].getBoundingClientRect();
  line.style.display = 'block'; l.setAttribute('x1', x - v.left); l.setAttribute('y1', y - v.top); l.setAttribute('x2', c.left + c.width / 2 - v.left); l.setAttribute('y2', c.top + c.height / 2 - v.top); }

// ---- step 5: hanging the cards ---------------------------------------------------------------------------------------------------------------
const startOver = btn(W.startOver, 'sun small rc-still', () => { if (!['hang', 'ready'].includes(ST.step)) return; decide(); dropHeld(); ST.hooks.fill(null); LETTERS.forEach(cardPlace); beep(440, 0.05); afterHang(); });
async function hangStep() { ST.step = 'hang-1'; dropHeld(); setTray([]);
  const r = await pages([
    { say: [W.hang1], show: () => { point(rails); later(1.6, () => { if (ST.step === 'hang-1') point([...rails.querySelectorAll('.rc-num')]); }); }, hide: () => point(null) },
    { say: [W.hang2], tryIt: { ready: () => ST.hooks.some(Boolean), showMe: async () => { const c = cards.E; await ghost([{ at: c, ms: 700, press: true, then: () => c.classList.add('held') }, { at: hooks[5], ms: 1200, press: true, then: () => { ST.hooks[5] = 'E'; cardPlace('E'); } }, { at: () => { const [x, y] = cardAt('E'), v = rel(); return { x: v.left + x, y: v.top + y }; }, ms: 1000, then: () => { ST.hooks[5] = null; c.classList.remove('held'); cardPlace('E'); } }]); } },
      show: () => { ST.step = 'hang-2'; tryMarks(true, 'cards'); hooks.forEach((h) => { h.dataset.instructTry = ''; }); }, hide: () => { tryMarks(false); hooks.forEach((h) => delete h.dataset.instructTry); } },
  ], PAGEOPTS('rescuecrew.triage.hang'));
  if (r === 'cancelled') return;
  ST.step = 'hang'; say([W.hang2]); setLeft([startOver]); afterHang(); }
function hooksOn(on) { hooks.forEach((h, n) => { h.classList.toggle('on', on); h.classList.toggle('full', !!ST.hooks[n]); }); }
function cardDown(k, e) {
  if (ST.held && ST.held.token !== undefined) { e.preventDefault(); const i = ST.held.token; dropHeld(); ringBack(k, i); return; }
  if (['calls', 'answered', 'tally', 'tally-source', 'ringback', 'ringback-1', 'ringback-2'].includes(ST.step)) { if (ST.step !== 'ringback-2' || true) { acted(); showReport(k, ST.known.has(k) && W.back[k] ? W.back[k] : W.report[k], ST.known.has(k) && k === 'D' ? 'ade' : WHO[k], ST.known.has(k) && !!W.back[k]); } return; }
  if (!['hang', 'hang-2', 'ready'].includes(ST.step)) return; e.preventDefault(); acted();
  const w = cards[k], r0 = w.getBoundingClientRect(), sx = e.clientX, sy = e.clientY; let moved = false; life.pause(true);
  const mv = (ev) => { const dx = ev.clientX - sx, dy = ev.clientY - sy; if (!moved && Math.hypot(dx, dy) < 6) return; if (!moved) { moved = true; dropHeld(); w.classList.add('drag'); hooksOn(true); showReport(k, ST.known.has(k) && W.back[k] ? W.back[k] : W.report[k], ST.known.has(k) && k === 'D' ? 'ade' : WHO[k]); }
    const v = rel(); w.style.left = `${r0.left - v.left + dx}px`; w.style.top = `${r0.top - v.top + dy}px`; };
  const up = (ev) => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); life.pause(false);
    if (!moved) { if (ST.held && ST.held.card === k) { dropHeld(); cardPlace(k); return; } dropHeld(); ST.held = { card: k }; w.classList.add('held'); hooksOn(true); beep(600, 0.04); showReport(k, ST.known.has(k) && W.back[k] ? W.back[k] : W.report[k], ST.known.has(k) && k === 'D' ? 'ade' : WHO[k]); return; }
    w.classList.remove('drag'); hooksOn(false); const n = hookUnder(ev.clientX, ev.clientY); if (n === null) { cardPlace(k); beep(330, 0.05); return; } placeOn(k, n); };
  addEventListener('pointermove', mv); addEventListener('pointerup', up); }
function hookUnder(x, y) { let best = null, bd = 1e9; hooks.forEach((h, n) => { const r = h.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; const d = Math.hypot(x - cx, y - cy); if (x > r.left - 20 && x < r.right + 20 && y > r.top - 40 && y < r.bottom + 20 && d < bd) { bd = d; best = n; } }); return best; }
function hookClick(n) { if (!ST.held || ST.held.card === undefined) { if (ST.hooks[n]) { cardDown(ST.hooks[n], { preventDefault() {}, clientX: 0, clientY: 0 }); } return; } const k = ST.held.card; dropHeld(); placeOn(k, n); }
function placeOn(k, n) { const there = ST.hooks[n]; if (there === k) { cardPlace(k); return; }
  if (there) { compare(k, there, n); return; }
  const from = ST.hooks.indexOf(k); if (from >= 0) ST.hooks[from] = null; ST.hooks[n] = k; decide(); beep(620, 0.05); cardPlace(k); afterHang(); }
// two cards side by side, with their three windows lined up, and two equal yellow buttons under them
function compare(k, there, n) { cardPlace(k); hideReport(); ST.step = ST.step === 'hang-2' ? 'hang-2' : 'sidebyside';
  const box = el('div', 'rc-cmp'); const pair = el('div', 'rc-cmp-pair');
  for (const q of [k, there]) { const c = needCard({ picture: pics[q], place: W.name[q], windows: ['people', 'worse', 'wait'].map((w, i) => ({ question: W.windows[i], answer: k === 'F' && w === 'people' && win(q, w) !== '?' ? '0\n20 sheep' : answerWord(w, win(q, w)) })), large: true }); c.querySelectorAll('.rc-window-a').forEach((a) => { a.style.whiteSpace = 'pre-line'; }); pair.append(c); }
  const row = el('div', 'rc-cmp-btns'); const done = (how) => { decide(); overlay.hidden = true; found(DISCOVERIES, 'triage.sidebyside', { at: pair });
    if (how === 'swap') { const from = ST.hooks.indexOf(k); ST.hooks[n] = k; if (from >= 0) ST.hooks[from] = there; else ST.hooks[ST.hooks.indexOf(there) === n ? n : ST.hooks.indexOf(there)] = k; if (from < 0) { /* the card that was there goes back to the desk */ } beep(620, 0.05); }
    if (ST.step === 'sidebyside') ST.step = 'hang'; LETTERS.forEach(cardPlace); afterHang(); };
  row.append(btn(W.swap, 'sun rc-cmp-btn', () => done('swap')), btn(W.leave, 'sun rc-cmp-btn', () => done('leave')));
  box.append(pair, row); overlay.replaceChildren(box); overlay.className = 'rc-overlay rc-cmpw'; overlay.hidden = false; }
function afterHang() { hooksOn(false); const all = ST.hooks.every(Boolean);
  if (all && ['hang', 'ready', 'sidebyside'].includes(ST.step)) { ST.step = 'ready'; send.hidden = false; layout(); const q = ST.hooks.filter((k) => hasQ(k)).length; if (q && ST.tokens >= 0) say([W.qmarks(q)]); else say([W.hang2]); }
  else if (ST.step === 'ready') { ST.step = 'hang'; send.hidden = true; say([W.hang2]); } }

// ---- step 7: the test -------------------------------------------------------------------------------------------------------------------------
let paused = false, pauseBtn = null;
async function sendCrew() { if (ST.step !== 'ready') return; decide(); heldBreath(); ST.step = 'test'; ST.run++; send.hidden = true; dropHeld(); hideReport(); hideSamBubble(); setTray([]); setLeft([]);
  const order = [...ST.hooks], R = triage(order), rungNow = [...ST.rung], sure = ST.known.has('D') && ST.known.has('B');
  for (const k of LETTERS) { cards[k].hidden = true; } rails.hidden = true; tslip.hidden = true; rack.hidden = true; firstSmall.hidden = true;
  const fast = ST.tries.length > 0, runSec = fast ? 5 : 10;
  X.glass(true); await glide(X.GLASS, 1.2); setClock(hm(8)); SOUND.purr(); later(0.6, () => SOUND.scrape());
  // the round pictures of this morning, taken now from the same result
  const shots = Object.fromEntries(R.reached.map((r) => [r.id, X.snap(r.id, 'after', (r.time) / 60, r)]));
  // the wait is counted from here, while "Pause" can be pressed, and not while the morning is paused
  say([W.during]); paused = false; pauseBtn = btn(W.pause, 'sun small rc-still', () => { paused = !paused; pauseBtn.textContent = paused ? W.carry : W.pause; acted(); busy(!paused); }); setLeft([pauseBtn]); busy(true);
  rounds.replaceChildren(); rounds.hidden = false; known.hidden = true; facts.hidden = true; markRow.hidden = true;
  const out = X.driveOut(fast ? 2.4 : 4.2);
  let t = 0, shown = 0; const total = 120; let lastT = performance.now();
  await new Promise((res) => { const step = () => { const now = performance.now(), dt = (now - lastT) / 1000 * SPEED; lastT = now; if (!paused) t += dt; const m = Math.min(total, t / runSec * total); setClock(hm(8) + Math.floor(m));
    while (shown < 6 && m >= (shown + 1) * 20) { addRound(R.reached[shown], shots[R.reached[shown].id]); shown++; }
    if (m >= total) { res(); return; } requestAnimationFrame(step); }; requestAnimationFrame(step); });
  busy(false); await out; setLeft([]);
  const res = { order, rung: rungNow, R, shots, sure, mark: R.mark };
  ST.tries.push(res); showResult(res, true); }
function addRound(r, url) { const k = r.id, w = el('div', 'rc-round'); w.dataset.k = k; const img = el('img'); img.src = url; img.alt = W.name[k]; const ring = el('div', 'rc-roundpic'); ring.append(img);
  if (k === 'D') { const bar = el('i', `rc-batt ${r.state}`); ring.append(bar); }
  if (k === 'B') { const th = el('span', 'rc-thermo', `${r.degrees}°`); ring.append(th); }
  w.append(ring, el('span', 'rc-roundtime rc-on-picture', clock(r.time))); openable(ring, { label: W.name[k] }); ring.addEventListener('click', () => inspect(k)); rounds.append(w); SOUND.chirp('toy'); }

// ---- steps 8 and 9: the result, evidence first, and looking closer -------------------------------------------------------------------------------
function factsOf(res) { const fa = el('div', 'rc-fact', W.ade(res.R.by.D)), fb = el('div', 'rc-fact', W.brook(res.R.by.B)); fb.append(el('small', '', W.brookState[res.R.by.B.state]));
  const out = [fa, fb]; if (res.R.by.C.state === 'sungEverySong') out.push(el('div', 'rc-fact', `${W.name.C}: ${W.bus}`)); return out; }
function knownOf(res) { const wasQ = LETTERS.filter((k) => ['people', 'worse', 'wait'].some((w) => TRIAGE.incidents[k][w] === '?') && !res.rung.includes(k) && !(res.knownBefore || []).includes(k));
  return wasQ; }
async function showResult(res, first) { ST.step = 'result'; ST.showing = ST.tries.indexOf(res);
  if (first) { // the answers behind the question marks are learned when the crew arrives
    res.knownBefore = res.knownBefore || []; const learned = LETTERS.filter((k) => hasQ(k)); res.learned = learned; learned.forEach((k) => ST.known.add(k)); }
  rounds.hidden = false; if (!first) { rounds.replaceChildren(); res.R.reached.forEach((r) => addRound(r, res.shots[r.id])); }
  facts.replaceChildren(...factsOf(res)); facts.hidden = false; speakable(facts);
  known.replaceChildren(); if ((res.learned || []).length) { known.append(el('span', 'rc-knowntitle rc-on-picture', W.nowKnow)); const row = el('div', 'rc-knownrow'); for (const k of res.learned) row.append(drawCard(k)); known.append(row); known.hidden = false; } else known.hidden = true;
  if (ST.tries.length > 1 && ST.showing > 0) { firstSmall.replaceChildren(...ST.tries[0].R.reached.map((r) => { const i = el('img'); i.src = ST.tries[0].shots[r.id]; i.alt = ''; return i; })); firstSmall.hidden = false; } else firstSmall.hidden = true;
  // the record: the first result once, at the end of the first run, and the result on show
  if (first) writeRecord(res);
  if (first && res.mark === 'tick' && res.sure) found(DISCOVERIES, 'triage.need', { at: rounds });
  markRow.hidden = true; setLeft([]); stackResult();
  if (first) { await hold([W.result(res.R)], HOLD); }
  showMark(res); }
function showMark(res) { ST.step = 'mark'; const sym = { tick: '✓', dash: '–', cross: '✕' }[res.mark];
  markRow.replaceChildren(el('span', '', W.markLine), el('i', `mark ${({ tick: 'g', dash: 'f', cross: 'p' })[res.mark]}`, sym)); markRow.hidden = false; stackResult();
  if (res.mark === 'tick') { chime(); bright(); } else if (res.mark === 'cross') SOUND.knock();
  // the places reached later than they could safely wait carry the teal dashed ring
  rounds.querySelectorAll('.rc-round').forEach((w) => { const r = res.R.by[w.dataset.k]; w.classList.toggle('rc-another', (w.dataset.k === 'D' && r.state !== 'fresh') || (w.dataset.k === 'B' && r.state !== 'warm')); });
  const ringed = !!rounds.querySelector('.rc-another'); if (ringed) ST.w5said = true; say(ringed ? [W.w5] : [W.result(res.R)]); // the band never grows: w5 alone when something is ringed (PROUD-PLAN item 2)
  const again = btn(W.tryAgain, `sun ${res.mark === 'tick' ? 'rc-still' : ''}`, () => tryAgain()), fin = btn(W.finish, `sun ${res.mark === 'tick' ? '' : 'rc-still'}`, () => finish());
  setTray([again, fin]); drawTries(); }
function drawTries() { if (ST.tries.length < 2) { setLeft([]); return; } setLeft(ST.tries.map((t, i) => { const b = btn('', 'sun small rc-still rc-trybtn', () => { acted(); showResult(t, false); }); b.setAttribute('aria-label', `${i + 1}`); b.innerHTML = railsPic(t.order); if (i === ST.showing) b.classList.add('on'); return b; })); }
function railsPic(order) { const col = (k) => (k === 'D' || k === 'B' ? '#e8a07a' : '#fbf7ee'); let s2 = '<svg viewBox="0 0 44 36" aria-hidden="true"><rect width="44" height="36" rx="3" fill="#a8703e"/>';
  for (let r = 0; r < 3; r++) { s2 += `<rect x="3" y="${3 + r * 11}" width="38" height="2" fill="#6a4224"/>`; for (let i = 0; i < 2; i++) s2 += `<rect x="${7 + i * 18}" y="${5 + r * 11}" width="14" height="7" fill="${col(order[r * 2 + i])}"/>`; } return `${s2}</svg>`; }
function inspect(k) { if (!['mark', 'result'].includes(ST.step) && ST.step !== 'inspect') return; acted(); const res = ST.tries[ST.showing] || ST.tries[ST.tries.length - 1], r = res.R.by[k];
  const prev = ST.step; ST.step = 'inspect'; const big = el('div', 'rc-insp'); const pic = el('div', 'rc-insp-pic'); const img = el('img'); img.src = res.shots[k]; img.alt = ''; pic.append(img);
  if (k === 'B') pic.append(el('span', 'rc-thermo big', `${r.degrees}°`)); if (k === 'D') pic.append(el('i', `rc-batt big ${r.state}`));
  const paper = WHO[k] ? note({ who: WHO[k], time: clock(ARRIVE[k]), words: W.report[k] }) : slip({ words: W.report[k] }); if (!WHO[k]) paper.prepend(Object.assign(el('div', 'rc-slip-from'), { textContent: clock(ARRIVE[k]) }));
  const side = el('div', 'rc-insp-side'); side.append(paper, el('div', 'rc-insp-time rc-on-picture', `${W.name[k]}  ${clock(r.time)}`)); big.append(pic, side);
  overlay.replaceChildren(big); overlay.className = 'rc-overlay rc-inspw'; overlay.hidden = false; SOUND.camera('toy');
  const keep = $('say').innerHTML; if (W.look[k]) say([W.look[k]]);
  const close = () => { overlay.hidden = true; overlay.removeEventListener('click', close); ST.step = prev === 'inspect' ? 'mark' : prev; if (W.look[k]) $('say').innerHTML = keep; };
  later(0.15, () => overlay.addEventListener('click', close)); }

function writeRecord(res) { const R = res.R, one = { adeAt: clock(R.by.D.fitted), adeBy: R.by.D.helpedBy === 'kaur' ? 'neighbour' : 'crew', brookAt: clock(R.by.B.time), brookDegrees: R.by.B.degrees, mark: R.mark };
  const firstNow = !ST.firstDone; ST.firstDone = true;
  // the first result is written once and never replaced; a morning with no ring-backs keeps the ring-backs of the morning before
  const cur = firstNow ? null : record.get('triage');
  record.put('triage', { rungBack: res.rung.length || !cur ? res.rung.slice(0, 3) : (cur.rungBack || []), order: res.order, first: firstNow ? one : (cur && cur.first) || one, last: one, tries: ST.tries.length });
  record.daybookSet('triage', R.reached.map((r) => ({ time: clock(r.time), answer: null, about: r.id }))); }

// ---- step 10: trying the morning again -------------------------------------------------------------------------------------------------------------
async function tryAgain() { if (ST.step !== 'mark') return; decide(); ST.step = 'again'; setTray([]); setLeft([]); markRow.hidden = true;
  const from = ST.clockM, to = hm(7, 45); tw(2, (k) => setClock(Math.round(from + (to - from) * k))); SOUND.creak();
  await hold([W.again], HOLD);
  rounds.hidden = true; facts.hidden = true; known.hidden = true; X.home(); X.glass(false); await glide(X.DESK, 1.6);
  ST.tokens = 3; ST.rung = []; drawRack(); rack.hidden = false; rails.hidden = false; tslip.hidden = false; for (const k of LETTERS) { refreshCard(k); cards[k].hidden = false; } LETTERS.forEach(cardPlace);
  setClock(hm(7, 45)); ST.step = 'hang'; setLeft([startOver]); say([W.hang2]); afterHang(); }

// ---- step 11: the end ------------------------------------------------------------------------------------------------------------------------------
async function finish() { if (ST.step !== 'mark') return; C.moveOn++; acted(); ST.step = 'end'; setTray([]); setLeft([]); markRow.hidden = true; rounds.hidden = true; facts.hidden = true; known.hidden = true; firstSmall.hidden = true;
  X.glass(false); await glide(X.DESK, 1.6); P.sam.pose('stand'); P.sam.smile(6); P.sam.look(cam.position.toArray()); V.tally.print(1); SOUND.whirr(); notedSlip.hidden = false; placeNoted(); jingle();
  X.driveHome(5);
  try { if (FRAMED) window.parent.postMessage({ rescueCrew: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  const last = ST.tries[ST.tries.length - 1];
  await hold([last && last.mark === 'tick' ? W.endTick : W.endOther], HOLD);
  await hold([W.juno], HOLD);
  setTray([btn(NEXT || W.playAgain, 'sun', () => { C.moveOn++; acted(); try { if (FRAMED) window.parent.postMessage({ rescueCrew: 'next', part: PART }, '*'); else location.href = location.pathname; } catch (e) { location.href = location.pathname; } })]); }
function placeNoted() { const [x, y] = toView(X.tallyAt()); notedSlip.style.left = `${Math.round(Math.max(10, x - 60))}px`; notedSlip.style.top = `${Math.round(Math.max(10, y - 80))}px`; }

// ---- the round map button, the discovery glass, what can be pressed ---------------------------------------------------------------------------------
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.mapWords, label: W.mapWords, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
glass(DISCOVERIES, { slip: 'top' });
clickLevel({ press: '.rc-thing, .rc-token, .rc-hook.on, .rc-send', next: '.rc-next', notNext: '.rc-still', title: ['Rescue Crew', 'Triage Desk'] });

// ---- what a play script may read ---------------------------------------------------------------------------------------------------------------
const centre = (e) => { if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); if (r.width < 2) return null; return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; };
const targets = new Proxy({}, { get(o, key) { const [a, b] = String(key).split(':');
  if (a === 'thing') return centre(things[b]); if (a === 'card') return centre(cards[b]); if (a === 'hook') { const h = hooks[+b - 1], r = h.getBoundingClientRect(); return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; }
  if (a === 'token') return centre(tokens[ST.tokens - 1]); if (a === 'slip') return centre(tslip.firstChild); if (a === 'send') return centre(send);
  if (a === 'round') return centre(rounds.querySelector(`.rc-round[data-k="${b}"] .rc-roundpic`)); if (a === 'overlay') return centre(overlay); if (a === 'desk') { const v = rel(); return [Math.round(v.left + 200), Math.round(v.top + 150)]; } return null; } });
window.rescue = { get step() { return ST.step; }, counts: C, targets, state: ST, part: PART, record: () => record.get('triage'), clock: () => clock(ST.clockM),
  florence: () => $('say').innerText, facts: () => [...facts.querySelectorAll('.rc-fact')].map((f) => f.firstChild.textContent), times: () => [...rounds.querySelectorAll('.rc-round')].map((w) => [w.dataset.k, w.querySelector('.rc-roundtime').textContent]),
  last: () => { const t = ST.tries[ST.tries.length - 1]; return t ? { order: t.order, mark: t.mark, reached: t.R.reached.map((r) => [r.id, clock(r.time)]) } : null; } };

// ---- the start, and the address of each step (?at=) for single pictures --------------------------------------------------------------------------------------
setScene(s); start();
s.tick = (t, dt) => { V.tick(t, dt, cam.position); X.tickThings(t); };
// the pictures at the top of each need card: each place as the reports describe it, taken once when the room is ready
later(0.4, () => { for (const k of LETTERS) pics[k] = X.snap(k, 'before', 7.5); for (const k of LETTERS) if (!cards[k].hidden) refreshCard(k); });

const sleep = (sec) => new Promise((r) => setTimeout(r, sec * 1000));
async function jump(at) {
  const all = () => { for (const k of LETTERS) { ST.answered.add(k); things[k].hidden = true; X.show(k, false); refreshCard(k); cards[k].hidden = false; } rails.hidden = false; layout(); };
  const known3 = (ls) => { ls.forEach((k) => { ST.known.add(k); ST.rung.push(k); ST.tokens--; }); setClock(hm(7, 44) + 5 * ls.length); };
  const hangAll = (order) => { order.forEach((k, i) => { ST.hooks[i] = k; }); LETTERS.forEach(cardPlace); };
  await sleep(0.6);
  if (at === 'calls-1' || at === 'calls-2' || at === 'calls') { callsStep(); if (at === 'calls-2') { await sleep(0.2); document.querySelector('[data-instruct="next"]').click(); } if (at === 'calls') { await sleep(0.2); document.querySelector('[data-instruct="next"]').click(); await sleep(0.2); document.querySelector('[data-instruct="last"], [data-instruct="next"]').click(); } return; }
  all(); setClock(hm(7, 44));
  if (at === 'answered') { answeredAll(); return; }
  if (at === 'tally') { tallyStep(); return; }
  if (at === 'tally-source') { tallyStep(); await sleep(0.3); openSource(); return; }
  tslip.hidden = false;
  if (at === 'ringback-1' || at === 'ringback-2') { ringbackStep(); if (at === 'ringback-2') { await sleep(0.2); document.querySelector('[data-instruct="next"]').click(); } return; }
  rack.hidden = false; drawRack();
  if (at === 'ringback') { ST.step = 'ringback'; ringBack('B', 2); say([W.w11]); return; }
  known3(['B', 'D', 'C']); drawRack(); LETTERS.forEach((k) => refreshCard(k));
  if (at === 'hang-1' || at === 'hang-2') { hangStep(); if (at === 'hang-2') { await sleep(0.2); document.querySelector('[data-instruct="next"]').click(); } return; }
  setLeft([startOver]);
  if (at === 'hang') { ST.step = 'hang'; hangAll(['D', 'B', 'C']); ST.hooks.length = 6; say([W.hang2]); return; }
  if (at === 'sidebyside') { ST.step = 'hang'; hangAll(['D', 'B', 'C']); compare('F', 'D', 0); return; }
  const order = at === 'ready' ? ['D', 'B', 'C', 'F', 'E', 'A'] : [...TRIAGE.tally];
  hangAll(order); ST.step = 'hang'; afterHang();
  if (at === 'ready') return;
  if (at === 'test') { sendCrew(); return; }
  await sendCrewQuick();
  if (at === 'result') return;
  await sleep(0.2); document.querySelector('[data-instruct="hold"]').click(); await sleep(0.3);
  if (at === 'mark') return;
  if (at === 'inspect') { inspect('D'); return; }
  if (at === 'again') { tryAgain(); return; }
  if (at === 'end') { finish(); }
}
// for ?at= only: the morning runs at once
async function sendCrewQuick() { ST.tries = []; const p = sendCrew(); await sleep(0.1); while (ST.step === 'test') await sleep(0.2); }

if (AT) jump(AT); else later(0.5, () => callsStep());
