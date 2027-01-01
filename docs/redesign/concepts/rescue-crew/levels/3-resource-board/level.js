// Resource Board, level 3 of Rescue Crew (BRIEF.md), built on the shared valley (../../valley/), the level kit and the shared modules (instruct,
// discovery, pressable). In the Map Room at noon the child shares five helpers among five places on the Snow Table, runs the hour, sees who
// waited, and runs the second hour, when Trundle charges and the school hall must be opened. Every outcome comes from ../../valley/day.js
// (board). Every sentence comes from BRIEF.md or ../../WORDS-WRITTEN.md (W numbers); sentences made from the brief's own patterns, and the
// missing ones, are listed in ../../game/NEW-WORDS.md under "Resource Board".
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { THREE, setScene, start, QS, tw, cam, view, SPEED, ease } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { speakable } from '../../../explorer/speak.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { DISCOVERIES } from '../../valley/discoveries.js';
import * as record from '../../valley/record.js';
import { board, BOARD, clock, hm } from '../../valley/day.js';
import { slip, portrait } from '../../valley/cards.js';
import { clickLevel } from '../../valley/click.js';
import { SOUND } from '../../valley/valley-sound.js';
import { heldBreath, bright } from '../../valley/tune.js';
import { alive } from '../../valley/alive.js';
import { makeScene, ORDER, PIECES, DOCK_DX, DOCK_DY } from './scene.js';

const PART = '3-resource-board', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 11, town: 'Rescue Crew', level: 'Resource Board', label: '' });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const PLACES5 = ORDER.slice(0, 5);

// ---- the words: the brief's own, and the writer's (W numbers in ../../WORDS-WRITTEN.md) --------------------------------------------------------
const W = {
  p1: 'Five places need us, and we have five helpers. Each can do one thing this hour.',
  p2: 'Somebody will have to wait, Commander. You decide who.',
  p3a: 'Click a piece to pick it up, or turn it over to see what it can do.', p3b: 'You can drag a piece, or click it and then click a yellow circle.',
  w8: 'Nothing happens there, but you can pick up a helper from the edge of the table and set it down on a place.',                    // W8
  name: { brook: 'Brook House', bridge: 'The bridge hill', pine: '3 Pine Row', pavilion: 'The cricket pavilion', farm: 'Orchard Farm', school: 'The school hall' },
  need: { brook: ['12 people.', 'Getting colder.', 'Not for long.'], bridge: ['5 people in a milk lorry and two cars.', 'Not getting worse.', 'Yes, they can wait: their engines are warm.'],
    pine: ['1 person.', 'Getting worse.', 'Not for long.'], pavilion: ['3 children.', 'Getting colder.', 'Yes, they can wait a while.'],
    farm: ['0 people, 20 sheep, who are out in the yard.', 'Getting worse.', 'Yes, it can wait.'], school: ['A warm place for this evening.', 'It must be opened and warmed.'] },
  under: { plough: 'Clears roads.', truck: 'Carries heavy things. Four strong people.', van: 'A nurse and her bag. Needs an open road.', trundle: 'Crosses deep snow. Carries a little at a time.', scout: 'Flies anywhere. Carries one small thing.' },
  // what a person says when their piece slides back: the brief's five; elsewhere the piece's own underside line (NEW-WORDS)
  back: { 'plough:brook': 'The road to Brook House is clear already.', 'truck:pine': 'The truck cannot cross the fields.', 'truck:pavilion': 'The truck cannot cross the fields.',
    'van:farm': 'Nobody at the farm needs a nurse.', 'trundle:bridge': 'Trundle cannot tow a lorry.', 'scout:farm': 'Scout can watch the roof, but it cannot shovel.' },
  letWatch: 'Let Scout watch', takeBack: 'Take Scout back',
  shelf: 'Still waiting', neighbour: 'A neighbour got there first. That was too close.',
  slipSure: 'Very sure',
  source: 'Tally sent the nurse to Mr Ade because a nurse is for someone who is unwell, and the plough to open her road. Tally sent Scout to watch because a drone is for looking. Nobody has told Tally that Scout can carry a small battery.',
  go: 'Go ahead', look: 'Look first', change: 'Change it',
  lookSay: 'With Tally’s plan, the three children at the pavilion would wait, and so would the barn.',
  // the name under each piece (WORDS-WRITTEN.md, "Proud test, round 1", Part 4 item 2)
  pieceName: { plough: 'Plough', truck: 'Rescue truck', van: 'Medic van', trundle: 'Trundle', scout: 'Scout' },
  startHour: 'Start the hour', canStart: 'You can start the hour now, or place more pieces first.',
  hourSay: 'Watch the pieces drive out across the Snow Table while the hour goes by.',   // WORDS-WRITTEN, proud test round 2, item 1
  pause: 'Pause', carryOn: 'Carry on', startOver: 'Start over',                                                                     // W3, W4, W84
  mark1: 'People waiting', mark2: 'Fair turns',
  w5: 'The things with a dashed ring round them are worth another look, and you do not have to do anything about them.',             // W5
  tryAgain: 'Try the hour again', compare: 'Compare two plans', onward: 'On to the second hour', finish: 'Finish', playAgain: 'Play again',
  again1: 'Let us go back to noon. Your pieces are where you put them. This time the hour goes twice as fast.',
  again2: 'Your pieces are where you put them. This time the hour goes twice as fast.',                                              // NEW-WORDS (the brief's sentence without noon)
  told: 'They have waited an hour. Sam will ring them now and say when we are coming.',
  hour2: 'It is one o’clock. Trundle must charge. The school hall needs opening for this evening. The places that waited are still waiting.',
  tag: 'Waited one hour', sagging: 'The roof is sagging.', cornerDown: 'One corner has come down. The sheep are safe in the yard. Farmer Wyn will mend it in spring.',
  tallyNew: 'Tally has a new recommendation, and Captain Ife does not like the look of it.',
  mapWords: 'Valley map',                                                                                                            // W1
  // the patterns of the brief's examples, filled in from the result (NEW-WORDS for the forms the brief does not show)
  short: { brook: 'Brook House', bridge: 'the bridge hill', pine: '3 Pine Row', pavilion: 'the pavilion', farm: 'the farm', school: 'the school hall' },
  withPeople: { brook: 'Brook House, with 12 people', bridge: 'the bridge hill, with 5 people', pine: '3 Pine Row, with 1 person', pavilion: 'the pavilion, with 3 children', farm: 'the farm', school: 'the school hall' },
  who: { brook: 'the twelve people at Brook House', bridge: 'the five people on the bridge hill', pine: 'Mr Ade at 3 Pine Row', pavilion: 'the three children at the pavilion', farm: 'the farm', school: 'the school hall' },
};
const NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const join = (xs) => { if (xs.length < 2) return xs.join(''); const comma = xs.some((x) => x.includes(',')); return `${xs.slice(0, -1).join(', ')}${comma ? ', and ' : ' and '}${xs[xs.length - 1]}`; };
const PLURAL = { brook: true, bridge: true, pavilion: true };
W.standLine = (waiting) => (waiting.length ? `As it stands, ${join(waiting.map((p) => W.short[p]))} will wait.` : 'As it stands, nobody will wait.');
W.factHelped = (n) => `Helped this hour: ${n} ${n === 1 ? 'place' : 'places'}.`;
W.factWaiting = (waiting) => `Still waiting: ${waiting.length ? join(waiting.map((p) => W.withPeople[p])) : 'nobody'}.`;
W.result = (n, waiting) => { const a = `${NUM[n]} ${n === 1 ? 'place was' : 'places were'} helped.`; if (!waiting.length) return `${a} Nobody is still waiting.`;
  const many = waiting.length > 1 || PLURAL[waiting[0]]; return `${a} ${cap(join(waiting.map((p) => W.who[p])))} ${many ? 'are' : 'is'} still waiting.`; };
W.end = (h1, h2) => { if (h2.mark === 'tick') { const w = h1.waiting; return h1.peopleWaiting === 0 && w.length ? `Nobody waited twice. In the first hour you chose that ${join(w.map((p) => W.short[p]))} should wait, so that every person was reached.` : 'Nobody waited twice.'; }
  const two = h2.stillWaiting.filter((p) => p !== 'school');
  return `Everyone has been reached now, and everyone is well.${two.length ? ` ${cap(join(two.map((p) => W.short[p])))} waited two hours.` : ''} You can come back and try the hours again at any time.`; };
const WHO = { plough: 'bo', truck: 'ife', van: 'lin', trundle: 'kofi', scout: 'juno' };

// ---- the counts (BUILDER-RULES.md section 8) ---------------------------------------------------------------------------------------------------
const T0 = performance.now(), C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null }; let busyAt = 0;
const acted = () => { if (C.firstAction == null) C.firstAction = +((performance.now() - T0) / 1000).toFixed(1); };
const busy = (on) => { if (on) busyAt = performance.now(); else if (busyAt) { C.longestWait = Math.max(C.longestWait, +((performance.now() - busyAt) / 1000).toFixed(1)); busyAt = 0; } };
const decide = () => { if (ST.demo) return; C.decisions++; acted(); };
document.addEventListener('click', (e) => { if (e.target.closest('[data-instruct]')) { C.pages++; acted(); } }, true);

// ---- the scene -------------------------------------------------------------------------------------------------------------------------------------
const X = makeScene(), { s, V, P } = X;
const life = alive(s, V); for (const id of ORDER) life.add(X.builds[id].root, 'thing');
SOUND.ambience('map');

// ---- the state -------------------------------------------------------------------------------------------------------------------------------------
const emptyPlan = () => Object.fromEntries(PIECES.map((p) => [p, null]));
const ST = {
  step: 'table', hour: 1, at: Object.fromEntries(PIECES.map((p) => [p, { kind: 'tray' }])), anim: {}, held: null, heldFrom: null, drag: null, ptr: [0, 0],
  turned: null, everTurned: new Set(), childDid: false, demo: false, ghosts: false, slipOpen: false, tallyAnswer: null, watchAsk: null,
  run: null, paused: false, clockM: hm(12), tries: { 1: [], 2: [] }, showing: null, w5said: false, waitedBefore: new Set(), plan1: null, h1res: null, hourDone: { 1: false, 2: false },
  round: null, compareOpen: false, cmpOther: 0, recordDone: false, roundBusy: false,
};
const plan = () => { const o = emptyPlan(); for (const p of PIECES) { const a = ST.at[p]; if (a.kind === 'dock' || a.kind === 'front') o[p] = a.place; } return o; };
const placedCount = () => PIECES.filter((p) => ST.at[p].kind === 'dock').length;
const active = () => (ST.hour === 1 ? PLACES5 : [...(ST.h1res ? ST.h1res.waiting : []), 'school']);
const kindAt = (piece, place) => { if (ST.hour === 2 && piece === 'trundle') return null; if (!active().includes(place)) return null;
  if (place === 'school') return BOARD.school[piece] !== undefined ? 'help' : null; const v = BOARD.can[piece] && BOARD.can[piece][place]; if (v === undefined) return null; return v === 'watch' ? 'watch' : 'help'; };
const helpsAt = (piece) => active().filter((pl) => kindAt(piece, pl) === 'help');
const res = () => board(ST.hour === 1 ? plan() : ST.plan1, ST.hour === 2 ? plan() : undefined);
const hourOf = (r) => (ST.hour === 1 ? r.hour1 : r.hour2);
const waitingOf = (h) => (h.stillWaiting || h.waiting);

// ---- the layer over the picture ------------------------------------------------------------------------------------------------------------------
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined && text !== null) e.textContent = text; return e; };
const layer = el('div', 'rb-layer'); layer.id = 'rb'; view.append(layer);
const left = el('div', 'rb-left'); $('say').before(left);
const setLeft = (els) => left.replaceChildren(...els);
const say = (ps) => says(ps);
const HOLD = { say: (ps) => { bubbleHide(); say(ps); }, tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f) };
const proj = (v) => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * view.clientWidth, (1 - p.y) / 2 * view.clientHeight, p.z]; };
const toPage = ([x, y]) => { const r = view.getBoundingClientRect(); return { x: r.left + x, y: r.top + y }; };
const centreOf = (e) => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };

// the waiting shelf: a plain wooden ledge at the left, with painted words, and the cards that slide onto it
const shelf = el('div', 'rb-shelf'); const shelfWords = el('div', 'rb-shelf-words', W.shelf); const shelfList = el('div', 'rb-shelf-list'); shelf.append(shelfWords, shelfList, el('i', 'rb-ledge')); layer.append(shelf);
// the need cards, the docks, the flags and the waiting figures of each place
const cards = {}, docks = {}, flags = {}, waits = {};
for (const id of ORDER) {
  const c = el('div', 'rc-paper rb-card'); c.dataset.place = id; c.append(el('b', 'rb-card-name', W.name[id])); for (const line of W.need[id]) c.append(el('span', 'rb-card-line', line)); c.hidden = id === 'school'; layer.append(c); cards[id] = c;
  docks[id] = [0, 1].map((i) => { const d = el('button', 'rb-dock'); d.type = 'button'; d.dataset.place = id; d.dataset.i = i; d.setAttribute('aria-label', W.name[id]); d.setAttribute('data-instruct-try', ''); d.setAttribute('data-press-shine', 'no');
    const hint = el('img', 'rb-hint'); hint.alt = ''; d.append(hint); d.hidden = id === 'school'; d.addEventListener('click', (e) => dockClick(id, i, e)); layer.append(d); return d; });
  const f = el('button', 'rb-flag'); f.type = 'button'; f.setAttribute('aria-label', W.name[id]); f.innerHTML = '<svg viewBox="0 0 30 36" aria-hidden="true"><rect x="3" y="2" width="3" height="32" rx="1.5" fill="#1d2433"/><path d="M6 3 H27 L22 10 L27 17 H6 Z" fill="var(--crew)"/><path d="M10 9.5 l3.5 3.5 l6.5 -7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  f.append(el('span', 'rb-flag-time')); f.hidden = true; f.addEventListener('click', () => openRound(id, 'flag')); layer.append(f); flags[id] = f;
  const w = el('button', 'rb-wait'); w.type = 'button'; w.setAttribute('aria-label', W.name[id]); const wi = el('img'); wi.alt = ''; wi.src = X.sprites.waiting || ''; w.append(wi); w.hidden = true; w.addEventListener('click', () => openRound(id, 'wait')); layer.append(w); waits[id] = w;
}
document.documentElement.style.setProperty('--crew', record.colour());
// the line of words under the model: plain words, not a button
const standLine = el('div', 'rb-line rc-on-picture'); standLine.hidden = true; layer.append(standLine);
// the dashed line from a held piece to the dock it would land on
const NS = 'http://www.w3.org/2000/svg'; const lineSvg = document.createElementNS(NS, 'svg'); lineSvg.setAttribute('class', 'rb-dash'); const dash = document.createElementNS(NS, 'line'); lineSvg.append(dash); layer.append(lineSvg);
// the pieces, each on a yellow plate in the tray, with a corner tab that turns it over
const pieces = {}, tabs = {}, unders = {};
for (const p of PIECES) {
  const b = el('button', 'rb-piece'); b.type = 'button'; b.dataset.piece = p; b.setAttribute('aria-label', W.under[p]); b.setAttribute('data-instruct-try', '');
  const img = el('img', 'rb-piece-img'); img.alt = ''; img.src = X.sprites[p] || ''; img.draggable = false; b.append(img); b.append(el('span', 'rb-piece-name', W.pieceName[p])); layer.append(b); pieces[p] = b;
  b.addEventListener('pointerdown', (e) => pieceDown(p, e));
  const t = el('button', 'rb-tab'); t.type = 'button'; t.setAttribute('aria-label', W.under[p]); t.setAttribute('data-instruct-try', '');
  t.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15 a7 7 0 1 1 6 4" fill="none" stroke="#1d2433" stroke-width="2.8" stroke-linecap="round"/><path d="M2.5 12.5 L6 16.5 L9.5 12.5" fill="none" stroke="#1d2433" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  t.addEventListener('click', (e) => { e.stopPropagation(); turn(p); }); layer.append(t); tabs[p] = t;
  const u = el('div', 'rc-paper rb-under'); u.hidden = true; layer.append(u); unders[p] = u;
}
// the charging stand for Trundle in the second hour: a toy that rocks and beeps
const stand = el('button', 'rb-stand'); stand.type = 'button'; stand.setAttribute('aria-label', 'Trundle'); stand.innerHTML = '<svg viewBox="0 0 60 40" aria-hidden="true"><rect x="4" y="22" width="52" height="12" rx="3" fill="#6a4a32"/><rect x="40" y="6" width="12" height="18" rx="2" fill="#2a2e38"/><rect x="43" y="10" width="6" height="4" rx="1" fill="#7ae0a0"/><path d="M46 24 V30" stroke="#1d2433" stroke-width="2"/></svg>';
stand.hidden = true; stand.addEventListener('click', () => { acted(); SOUND.beep2(); stand.classList.remove('rock'); void stand.offsetWidth; stand.classList.add('rock'); }); layer.append(stand);
// Tally's slip on its yellow plate at the right end of the table
const TALLY = BOARD.tally;
const slipRows = () => { const w = el('div', 'rb-sliprows'); for (const p of PIECES) { const r = el('div', 'rb-sliprow'); const i = el('img'); i.alt = ''; i.src = X.sprites[p] || ''; r.append(i, el('span', '', W.short[TALLY[p]])); w.append(r); } return w; };
const slipEl = el('button', 'rb-slip'); slipEl.type = 'button'; { const sl = slip({ lamps: 3, sure: W.slipSure, words: '' }); sl.querySelector('.rc-slip-words').replaceWith(slipRows()); slipEl.append(sl); }
slipEl.setAttribute('aria-label', W.slipSure); slipEl.hidden = true; slipEl.addEventListener('click', () => openSlip()); layer.append(slipEl);
// the pale pieces of "Look first"
const ghosts = {}; for (const p of PIECES) { const g = el('img', 'rb-ghost'); g.alt = ''; g.src = X.sprites[p] || ''; g.hidden = true; layer.append(g); ghosts[p] = g; }
// "Start the hour", in its own fixed place under the waiting shelf
const startB = btn(W.startHour, 'sun rb-start', () => startHour()); startB.hidden = true; layer.append(startB);
// "Compare two plans" stands still in the same place once an hour has run, so that the band keeps one row (PROUD-PLAN item 2)
const cmpB = btn(W.compare, 'sun rb-still rb-start rb-cmpb', () => openCompare()); cmpB.hidden = true; layer.append(cmpB);
// the bubble of a person at the table
const bub = el('div', 'rc-paper rb-bubble'); bub.hidden = true; layer.append(bub); let bubWho = null, bubAt = 0;
function bubbleSay(who, words, buttons = []) { bubWho = who; const w = el('div', 'rb-bubble-words', words); bub.replaceChildren(w); if (buttons.length) { const row = el('div', 'rb-bubble-btns'); row.append(...buttons); bub.append(row); }
  bub.hidden = false; bubAt = performance.now(); SOUND.hm(); if (P[who] && P[who].nod) P[who].nod(); }
function bubbleHide() { bub.hidden = true; bubWho = null; }
// the round picture of a real place, the facts, the mark, the overlay of the slip and of the comparison
const round = el('div', 'rb-round'); const roundImg = el('img'); roundImg.alt = ''; round.append(roundImg); round.hidden = true; layer.append(round);
const facts = el('div', 'rb-facts'); facts.hidden = true; layer.append(facts);
const markRow = el('div', 'rb-mark rc-on-picture'); markRow.hidden = true; facts.append(markRow);   // round 2 item 3: the mark is the last line of the facts column
const overlay = el('div', 'rb-overlay'); overlay.hidden = true; layer.append(overlay);
// the sam portraits with a telephone beside the waiting cards
const PHONE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3 h4 l1.5 5 -2.5 1.5 a11 11 0 0 0 5.5 5.5 l1.5 -2.5 5 1.5 v4 a2 2 0 0 1 -2 2 A17 17 0 0 1 4 5 a2 2 0 0 1 2 -2 z" fill="#1d2433"/></svg>';

// ---- placing everything over the picture, every frame ----------------------------------------------------------------------------------------
const bpos = (id) => proj(X.anchors[id].build);
function dockPos(id, i) { const [x, y] = bpos(id); return [x + (i ? DOCK_DX : -DOCK_DX), y + DOCK_DY]; }
function frontPos(id, i) { const [x, y] = bpos(id); return [x + (i ? 18 : -18), y + 12]; }
function homeOf(p) { const a = ST.at[p];
  if (a.kind === 'tray') return proj(X.spots.tray[p]);
  if (a.kind === 'charge') { const [x, y] = proj(X.spots.charge); return [x - 4, y - 18]; }
  if (a.kind === 'dock') return dockPos(a.place, a.i);
  if (a.kind === 'front') { const d = dockPos(a.place, a.i), f = frontPos(a.place, a.i), k = ease(clamp(a.k, 0, 1)), lift = p === 'scout' ? 26 * Math.min(1, a.k * 5) : 0; return [d[0] + (f[0] - d[0]) * k, d[1] + (f[1] - d[1]) * k - lift]; }
  if (a.kind === 'held') return ST.ptr;
  return [0, 0]; }
// every thing over the picture is placed by its left and top, and its transform only centres it on the point, or stands it on it ('b').
// Repair pass (15 Dec 2026): the point used to be in the transform as well. The shared hover of pressable.css (scale: 1.06) then scaled that
// whole translation about the element's own corner, so a hovered piece or tab jumped 6% of its distance from the picture's left and top edges,
// away from the pointer (Scout on the farm's dock jumped about 50 pixels, so the press landed on the dock; the tab of a piece in the tray jumped
// off its piece, so the press landed on the piece). With left and top, the hover grows the thing in place, as pressable.css intends.
const setXY = (e, x, y, anchor = 'c') => { const l = `${Math.round(x)}px`, t = `${Math.round(y)}px`, tr = `translate(-50%, ${anchor === 'b' ? '-100%' : '-50%'})`;
  if (e.style.left !== l) e.style.left = l; if (e.style.top !== t) e.style.top = t; if (e.style.transform !== tr) e.style.transform = tr; };
function place() {
  const now = performance.now(), on = (e, v) => { if (e.hidden === v) e.hidden = !v; };
  const placing = ST.step === 'place' || ST.step === 'table' || ST.step === 'tally';
  const act = active();
  for (const id of ORDER) {
    const [bx, by] = bpos(id);
    // while something waits on the shelf, a card stands clear of it and its small pointer still points at its place (PROUD-PLAN.md, "Small faults", item 7)
    const c = cards[id]; if (!c.hidden) { const cx = shelfList.children.length ? Math.max(bx, 253) : bx; setXY(c, cx, by - 54, 'b'); c.style.setProperty('--tail', `${75 + bx - cx}px`); }
    for (const i of [0, 1]) { const d = docks[id][i], show = placing && act.includes(id); on(d, show); if (show) { const [x, y] = dockPos(id, i); setXY(d, x, y); } }
    // handover pass: at 54 and 58 pixels a flag's time ran under the next place's waiting figure (pictures/a1/mark1.jpg)
    if (!flags[id].hidden) setXY(flags[id], bx + 40, by - 26);
    if (!waits[id].hidden) setXY(waits[id], bx - 40, by - 20);
  }
  // the pieces: where they belong, or on their way there
  for (const p of PIECES) { let [x, y] = homeOf(p); const a = ST.anim[p];
    if (a) { const k = clamp((now - a.t0) / a.ms, 0, 1); if (k >= 1) delete ST.anim[p]; else { const e = ease(k); x = a.from[0] + (x - a.from[0]) * e; y = a.from[1] + (y - a.from[1]) * e - Math.sin(Math.PI * k) * 26; } }
    const b = pieces[p]; setXY(b, x, y); b.dataset.at = ST.at[p].kind;
    const t = tabs[p], tabOn = ST.at[p].kind === 'tray' && placing && !ST.anim[p]; on(t, tabOn); if (tabOn) setXY(t, x + 38, y - 24);
    const u = unders[p]; if (!u.hidden) setXY(u, clamp(x, 120, view.clientWidth - 120), y - 34, 'b'); }
  if (ST.ghosts) for (const p of PIECES) { const pl = TALLY[p], i = PIECES.filter((q) => TALLY[q] === pl).indexOf(p); const [x, y] = dockPos(pl, i); setXY(ghosts[p], x, y); }
  if (!stand.hidden) { const [x, y] = proj(X.spots.charge); setXY(stand, x, y + 14); }
  if (!slipEl.hidden) { const [x, y] = proj(X.spots.slip); setXY(slipEl, Math.min(x, view.clientWidth - 92), y); }
  if (!startB.hidden) { const [x, y] = proj(X.spots.start); setXY(startB, Math.max(x, 100), Math.min(y, view.clientHeight - 30)); }
  // round 2 item 3: the facts and the mark stand in a column on the wall at the left; the shelf stands 10 pixels under that column while it shows
  shelf.style.top = facts.hidden ? '112px' : `${facts.offsetTop + facts.offsetHeight + 10}px`;
  // "Still waiting" shows only while the shelf holds at least one card (PROUD-PLAN item 9)
  shelfWords.hidden = !shelfList.children.length;
  cmpB.hidden = !/^mark/.test(String(ST.step)); if (!cmpB.hidden) { const [x, y] = proj(X.spots.start); setXY(cmpB, Math.max(x, cmpB.offsetWidth / 2 + 12), Math.min(y, view.clientHeight - 30)); }
  if (!standLine.hidden) { const inTray = PIECES.every((q) => ST.at[q].kind === 'tray');
    if (inTray) { const L0 = layer.getBoundingClientRect(); let top = Infinity; for (const q of PIECES) for (const e of [pieces[q], tabs[q]]) { if (e.hidden) continue; const b = e.getBoundingClientRect(); if (b.width > 2) top = Math.min(top, b.top - L0.top); }
      setXY(standLine, view.clientWidth / 2, top - 12, 'b'); }   // round 2 item 3: 12 pixels above the tray's tiles while every piece lies in the tray
    else { const [x, y] = dockPos('pine', 0); setXY(standLine, view.clientWidth / 2, y + 84); void x; } }   // below the pieces' names (PROUD-PLAN item 7)   // handover pass: at 44 the pieces' turn-over tabs covered the sentence
  // round 4: a piece's turned-over note never lies on "As it stands": if it would, it moves to the nearest clear place on the picture, where it covers
  // neither the sentence nor a ring, a piece, a place's card, Tally's slip or a button (found once for each layout, not in every picture)
  if (!standLine.hidden) for (const p of PIECES) { const u = unders[p]; if (u.hidden) continue; const L0 = layer.getBoundingClientRect(), R = (e) => { const b = e.getBoundingClientRect(); return [b.left - L0.left, b.top - L0.top, b.right - L0.left, b.bottom - L0.top]; };
    const meet = (a, b, m = 4) => a[0] < b[2] + m && a[2] > b[0] - m && a[1] < b[3] + m && a[3] > b[1] - m, line = R(standLine), a = R(u); if (!meet(a, line, 0)) { u.dataset.clear = ''; continue; }
    const key = `${p}|${standLine.textContent}|${line.map(Math.round)}|${a.map(Math.round)}`;
    if (u.dataset.clear && u.dataset.clearKey === key) { const [x, y] = u.dataset.clear.split(',').map(Number); setXY(u, x, y, 'b'); continue; }
    const keep = [line], vis = (e) => !e.hidden && !e.closest('[hidden]') && e.getBoundingClientRect().width > 2;
    for (const e of layer.querySelectorAll('.rb-piece, .rb-tab, .rb-dock, .rb-card, .rb-slip, .btn')) if (vis(e)) keep.push(R(e));
    for (const e of document.querySelectorAll('.press-corner-btn')) if (vis(e)) keep.push(R(e));
    const w = a[2] - a[0], h = a[3] - a[1], x0 = (a[0] + a[2]) / 2, y0 = a[3], VW = view.clientWidth, VH = view.clientHeight; let best = null, bd = Infinity;
    for (let x = w / 2 + 8; x <= VW - w / 2 - 8; x += 4) for (let y = h + 8; y <= VH - 2; y += 4) { const d = Math.hypot(x - x0, y - y0); if (d >= bd) continue;
      const r = [x - w / 2, y - h, x + w / 2, y]; if (!keep.some((k) => meet(r, k))) { best = [x, y]; bd = d; } }
    if (best) { u.dataset.clear = best.map(Math.round).join(','); u.dataset.clearKey = key; setXY(u, best[0], best[1], 'b'); } }
  // the dashed line from the held piece to the dock it would land on
  const target = ST.held ? nearestDock(ST.ptr, true) : null;
  if (target) { const [x, y] = dockPos(target.place, target.i); dash.setAttribute('x1', ST.ptr[0]); dash.setAttribute('y1', ST.ptr[1]); dash.setAttribute('x2', x); dash.setAttribute('y2', y); lineSvg.style.display = 'block'; }
  else lineSvg.style.display = 'none';
  for (const id of ORDER) for (const i of [0, 1]) docks[id][i].classList.toggle('aim', !!target && target.place === id && target.i === i);
  // a person's bubble, above their head
  if (!bub.hidden && bubWho && P[bubWho]) { const h = P[bubWho].head.getWorldPosition(new THREE.Vector3()); const [x, y] = proj(h.add(new THREE.Vector3(0, 0.32, 0)));
    const w = bub.offsetWidth, hh = bub.offsetHeight; bub.style.left = `${Math.round(clamp(x - w / 2, 200, view.clientWidth - w - 12))}px`; bub.style.top = `${Math.round(Math.max(8, y - hh - 6))}px`; bub.style.setProperty('--tail', `${Math.round(clamp(x - clamp(x - w / 2, 200, view.clientWidth - w - 12), 20, w - 20))}px`); }
}
function nearestDock([x, y], yellowOnly) { let best = null, bd = 56; const p = ST.held;
  for (const id of active()) for (const i of [0, 1]) { if (yellowOnly && (!p || kindAt(p, id) !== 'help')) continue; const [dx, dy] = dockPos(id, i), d = Math.hypot(dx - x, dy - y); if (d < bd) { bd = d; best = { place: id, i }; } }
  if (!best && !yellowOnly) { for (const id of active()) { const [bx, by] = bpos(id); if (Math.abs(x - bx) < 62 && y > by - 50 && y < by + DOCK_DY + 30) { const free = [0, 1].find((i) => !occupant(id, i)); best = { place: id, i: free === undefined ? 0 : free }; } } }
  return best; }
const occupant = (id, i) => PIECES.find((p) => ST.at[p].kind === 'dock' && ST.at[p].place === id && ST.at[p].i === i) || null;

// ---- every picture -----------------------------------------------------------------------------------------------------------------------------------
s.tick = (t, dt) => { V.tick(t, dt, cam.position); X.tick(t, dt); if (ST.run && !ST.paused) runTick(dt * SPEED); place(); };

// ---- the docks show what can go where while a piece is held --------------------------------------------------------------------------------------
function showDocks() { const p = ST.held;
  for (const id of ORDER) for (const i of [0, 1]) { const d = docks[id][i], yes = !!p && kindAt(p, id) === 'help'; d.classList.toggle('yes', yes); const img = d.querySelector('img'); if (yes) img.src = X.sprites[p] || ''; } }
function lookAll(at) { for (const n of X.CREW) if (P[n] && P[n].look) P[n].look(at); }

// ---- picking up, carrying and putting down a piece ----------------------------------------------------------------------------------------------------
function canTouch() { return ['place', 'table'].includes(ST.step) && !ST.slipOpen && !ST.watchAsk && !ST.roundBusy; }
function pieceDown(p, e) {
  ST.lastDown = { p, step: ST.step, can: canTouch(), kind: ST.at[p].kind, anim: !!ST.anim[p], instruct: document.body.dataset.instruct || null };   // read by play.mjs when a press does not lift a piece
  if (!canTouch() || ST.at[p].kind === 'charge' || ST.anim[p]) return; if (ST.step === 'table' && document.body.dataset.instruct !== 'try') return;
  e.preventDefault(); acted(); clearGhosts(); bubbleHide();
  const r = view.getBoundingClientRect(); ST.ptr = [e.clientX - r.left, e.clientY - r.top];
  if (ST.held && ST.held !== p) dropAt(ST.ptr);   // a click on another piece while one is carried: the first goes down where it can
  if (ST.held === p) return;
  ST.drag = { p, x: e.clientX, y: e.clientY, moved: false };
  lift(p); }
function lift(p) { const a = ST.at[p]; ST.heldFrom = { ...a }; ST.at[p] = { kind: 'held' }; ST.held = p; if (ST.turned === p) unturn();
  pieces[p].classList.add('held'); document.body.classList.add('rb-holding'); showDocks(); SOUND.clunk(); const who = P[WHO[p]];
  if (who) { if (WHO[p] !== 'ife') who.pose('point'); who.look(X.tableTop.getWorldPosition(new THREE.Vector3()).toArray()); } }
function endHold() { const p = ST.held; ST.held = null; ST.heldFrom = null; ST.drag = null; if (p) { pieces[p].classList.remove('held'); const who = P[WHO[p]]; if (who && WHO[p] !== 'ife') who.pose('stand'); } document.body.classList.remove('rb-holding'); showDocks(); }
function goHome(p, kind = { kind: 'tray' }, from) { ST.anim[p] = { from: from || homeOf(p), t0: performance.now(), ms: 420 }; ST.at[p] = kind; }
window.addEventListener('pointermove', (e) => { const r = view.getBoundingClientRect(); ST.ptr = [e.clientX - r.left, e.clientY - r.top];
  if (ST.drag && !ST.drag.moved && Math.hypot(e.clientX - ST.drag.x, e.clientY - ST.drag.y) > 7) ST.drag.moved = true; });
window.addEventListener('pointerup', (e) => { if (!ST.drag || !ST.held) return; const r = view.getBoundingClientRect(); ST.ptr = [e.clientX - r.left, e.clientY - r.top];
  if (ST.drag.moved) dropAt(ST.ptr); else ST.drag = null; /* a click: the piece stays under the pointer until the next click */ });
function dockClick(id, i, e) { if (!ST.held) return; e.stopPropagation(); dropAt(dockPos(id, i), { place: id, i }); }
// a click anywhere else while a piece is carried puts it back; a click on the picture that does nothing gets W8
view.addEventListener('click', (e) => { if (e.target.closest('.rb-piece, .rb-dock, .rb-tab, .rb-bubble, .band, .press-corner, button')) return;
  if (ST.held && !ST.drag) { const p = ST.held, from = ST.ptr.slice(); endHold(); goHome(p, { kind: 'tray' }, from); SOUND.scrape(); return; }
  if (ST.step === 'place' && !ST.held && !ST.slipOpen && !document.body.dataset.instruct) { beep(392, 0.08); say([W.w8]); } });
function dropAt(pt, forced) {
  const p = ST.held; if (!p) return; const t = forced || nearestDock(pt, false), from = pt.slice ? pt.slice() : pt;
  if (!t) { endHold(); goHome(p, { kind: 'tray' }, from); SOUND.scrape(); return; }
  const k = kindAt(p, t.place);
  if (k === 'help') { putOn(p, t.place, t.i, from); return; }
  endHold();
  if (k === 'watch') { askWatch(p, t.place, t.i, from); return; }
  // it cannot help there: it slides back, and its person says why
  goHome(p, { kind: 'tray' }, from); SOUND.scrape(); bubbleSay(WHO[p], W.back[`${p}:${t.place}`] || W.under[p]); }
function putOn(p, id, i, from) { const occ = occupant(id, i); if (occ && occ !== p) goHome(occ, { kind: 'tray' });
  endHold(); ST.anim[p] = { from, t0: performance.now(), ms: 160 }; ST.at[p] = { kind: 'dock', place: id, i };
  SOUND.click(); beep(440 + placedCount() * 70, 0.09);
  const who = P[WHO[p]]; if (who) { who.look(X.anchors[id].build.toArray()); if (who.nod) who.nod(); }
  if (!ST.demo) { ST.childDid = true; decide();
    if (ST.everTurned.has(p) && !got('board.underside')) setTimeout(() => found(DISCOVERIES, 'board.underside', { at: pieces[p] }), 250); }
  afterChange(); }
function askWatch(p, id, i, from) { ST.watchAsk = { p, id, i }; ST.anim[p] = { from, t0: performance.now(), ms: 160 }; ST.at[p] = { kind: 'dock', place: id, i };
  const yes = btn(W.letWatch, 'sun small rb-still', () => { decide(); ST.watchAsk = null; bubbleHide(); SOUND.click(); const occ = PIECES.find((q) => q !== p && ST.at[q].kind === 'dock' && ST.at[q].place === id && ST.at[q].i === i); if (occ) goHome(occ); afterChange(); });
  const no = btn(W.takeBack, 'sun small rb-still', () => { decide(); ST.watchAsk = null; bubbleHide(); goHome(p); SOUND.scrape(); afterChange(); });
  bubbleSay('juno', W.back[`scout:${id}`] || W.under.scout, [yes, no]); }
const got = (id) => { try { return window.discovery && window.discovery.got().includes(id); } catch (e) { return false; } };
// after any change to the pieces: the line under the model, "Start the hour", Florence
function afterChange() { if (ST.step !== 'place') return; const r = hourOf(res()), w = waitingOf(r); standLine.textContent = W.standLine(w); standLine.hidden = false;
  const enough = placedCount() >= (ST.hour === 1 ? 3 : 1), was = !startB.hidden; startB.hidden = !enough; startB.classList.toggle('rb-next', enough);
  if (enough && !was) say([W.canStart]); }

// ---- turning a piece over ---------------------------------------------------------------------------------------------------------------------------------
function turn(p) { if (!canTouch() || ST.at[p].kind !== 'tray') return; if (ST.step === 'table' && document.body.dataset.instruct !== 'try') return; clearGhosts(); bubbleHide();
  if (ST.turned === p) { unturn(); return; } if (ST.turned) unturn();
  ST.turned = p; if (!ST.demo) { ST.childDid = true; if (!ST.everTurned.has(p)) { ST.everTurned.add(p); decide(); } else acted(); }
  const u = unders[p]; u.replaceChildren(el('div', 'rb-under-words', W.under[p])); const row = el('div', 'rb-under-places');
  for (const id of helpsAt(p)) { const i = el('img'); i.alt = W.name[id]; i.title = W.name[id]; i.src = X.sprites[`place_${id}`] || ''; row.append(i); } u.append(row); u.hidden = false;
  pieces[p].classList.add('turned'); SOUND.creak(); }
function unturn() { const p = ST.turned; if (!p) return; ST.turned = null; unders[p].hidden = true; pieces[p].classList.remove('turned'); }

// ---- Tally's slip --------------------------------------------------------------------------------------------------------------------------------------------
const PICS = {
  go: '<svg viewBox="0 0 48 32" aria-hidden="true"><path d="M6 16 H36 M28 8 l8 8 l-8 8" stroke="#1d2433" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="42" cy="16" r="4" fill="#1d2433"/></svg>',
  look: '<svg viewBox="0 0 48 32" aria-hidden="true"><ellipse cx="24" cy="16" rx="18" ry="10" fill="none" stroke="#1d2433" stroke-width="3.5"/><circle cx="24" cy="16" r="5" fill="#1d2433"/></svg>',
  change: '<svg viewBox="0 0 48 32" aria-hidden="true"><circle cx="13" cy="16" r="9" fill="none" stroke="#1d2433" stroke-width="3"/><path d="M24 16 H40 M34 10 l6 6 l-6 6" stroke="#1d2433" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>',
};
function openSlip() { if (ST.step !== 'place' || ST.held || ST.watchAsk) return; acted(); clearGhosts(); bubbleHide(); unturn(); ST.slipOpen = true; ST.step = 'tally'; SOUND.rustle();
  const box = el('div', 'rb-slipopen'), big = slip({ lamps: 3, sure: W.slipSure, words: '' }); big.querySelector('.rc-slip-words').replaceWith(slipRows()); big.classList.add('big');
  const src = el('div', 'rc-paper rc-source rb-source', W.source);
  const row = el('div', 'rb-answers'); for (const k of ['go', 'look', 'change']) { const b = btn('', 'sun rb-answer rb-still', () => answer(k)); b.dataset.answer = k; b.innerHTML = `${PICS[k]}<span>${W[k]}</span>`; row.append(b); }
  box.append(big, src, row); overlay.replaceChildren(box); overlay.className = 'rb-overlay rb-ov-slip'; overlay.hidden = false; }
function closeSlip() { overlay.hidden = true; ST.slipOpen = false; ST.step = 'place'; }
function answer(k) { if (!ST.slipOpen) return; decide(); if (!ST.tallyAnswer) ST.tallyAnswer = k; closeSlip(); SOUND.click();
  if (k === 'go') { for (const p of PIECES) { const pl = TALLY[p], i = PIECES.filter((q) => TALLY[q] === pl).indexOf(p), from = homeOf(p); ST.anim[p] = { from, t0: performance.now() + PIECES.indexOf(p) * 90, ms: 520 }; ST.at[p] = { kind: 'dock', place: pl, i }; }
    setTimeout(() => SOUND.click(), 500); afterChange(); }
  else if (k === 'look') { ST.ghosts = true; for (const p of PIECES) ghosts[p].hidden = false; say([W.lookSay]); }
  else { SOUND.flap(); } }
function clearGhosts() { if (!ST.ghosts) return; ST.ghosts = false; for (const p of PIECES) ghosts[p].hidden = true; }
// a person's bubble stays until the child's next action; Captain Ife's words on the pages and at "told" wait for "Next"
document.addEventListener('pointerdown', (e) => { if (performance.now() - bubAt < 300 || e.target.closest('.rb-bubble, .band')) return; if (document.body.dataset.instruct || ST.step === 'told') return; if (!ST.watchAsk) bubbleHide(); }, true);

// ---- the hour --------------------------------------------------------------------------------------------------------------------------------------------------
function arrival(p, place, h) { const sh = h === 2 ? 60 : 0;
  if (place === 'school') return BOARD.school[p]; const v = BOARD.can[p][place];
  if (typeof v === 'number') return v + sh; if (v === 'comfort') return (p === 'van' ? BOARD.vanComfortAt : BOARD.scoutComfortAt) + sh; if (v === 'lane') return BOARD.vanWithPlough + sh; return hm(12, 10) + sh; }
function startHour() { if (ST.step !== 'place' || placedCount() < (ST.hour === 1 ? 3 : 1)) return; decide(); heldBreath(); clearGhosts(); unturn(); bubbleHide();
  ST.step = 'hour'; startB.hidden = true; startB.classList.remove('rb-next'); standLine.hidden = true; slipEl.hidden = true; setTray([]);
  const h = ST.hour, r = res(), hr = hourOf(r), t0 = hm(11 + h), dur = (ST.tries[h].length ? 0.5 : 1) * (h === 1 ? 9 : 6);
  const moves = PIECES.filter((p) => ST.at[p].kind === 'dock').map((p) => ({ p, place: ST.at[p].place, i: ST.at[p].i, t: arrival(p, ST.at[p].place, h) }));
  for (const m of moves) ST.at[m.p] = { kind: 'front', place: m.place, i: m.i, k: 0 };
  const pops = Object.entries(hr.done).map(([place, d]) => ({ place, t: d.time, by: d.by, done: false }));
  ST.run = { h, t: 0, dur, t0, moves, pops, r, hr, end: null }; ST.paused = false;
  setLeft([pauseB]); pauseB.textContent = W.pause; say([W.hourSay]); busy(true);   // round 2 item 3: the writer's sentence (WORDS-WRITTEN, round 2, item 1)
  return new Promise((resolve) => { ST.run.end = resolve; }).then(() => afterHour()); }
const pauseB = btn(W.pause, 'sun small rb-still rb-pause', () => { if (!ST.run) return; acted(); ST.paused = !ST.paused; pauseB.textContent = ST.paused ? W.carryOn : W.pause; SOUND.click(); });
let rollT = 0;
function runTick(dt) { const R = ST.run; R.t = Math.min(R.dur, R.t + dt); const m = R.t0 + 60 * (R.t / R.dur); setClock(Math.floor(m));
  for (const mv of R.moves) { const start0 = R.t0 + 2; const k = clamp((m - start0) / Math.max(4, mv.t - start0), 0, 1); ST.at[mv.p].k = k; }
  if (R.t - rollT > 0.5) { rollT = R.t; SOUND.tick(); }
  for (const pp of R.pops) if (!pp.done && m >= pp.t) { pp.done = true; popFlag(pp.place, pp.t); }
  if (R.t >= R.dur) { setClock(R.t0 + 60); const end = R.end; ST.run = null; rollT = 0; setLeft([]); busy(false); end(); } }
function setClock(m) { ST.clockM = m; X.S.setTime(Math.floor(m / 60), m % 60); }
function popFlag(id, t) { const f = flags[id]; f.querySelector('.rb-flag-time').textContent = clock(t); f.hidden = false; f.classList.remove('pop'); void f.offsetWidth; f.classList.add('pop'); SOUND.puff();
  const by = ST.run ? (ST.run.hr.done[id] || {}).by : null; const who = by && P[WHO[by]]; if (who && who.nod) who.nod();
  waits[id].hidden = true;
  if (id === 'bridge') X.builds.bridge.set('clear'); if (id === 'school') X.builds.school.set('lit'); if (id === 'brook') X.builds.brook.set('warm'); }

// ---- after the hour: evidence first, then the facts, Florence's sentence, the mark -----------------------------------------------------------------------
async function afterHour() { const h = ST.hour, r = res(), hr = hourOf(r), waiting = waitingOf(hr);
  ST.step = `result${h}`; ST.hourDone[h] = true;
  // the waiting figures and the cards that slide onto the shelf
  for (const id of waiting) { waits[id].hidden = false; waits[id].classList.add('pop'); }
  if (waiting.length) setTimeout(() => { beep(392, 0.16); setTimeout(() => beep(330, 0.22), 160); }, 200);
  if (h === 1) { for (const id of waiting) cards[id].hidden = true; drawShelf(waiting, 1, r); }
  else { drawShelf(waiting, 2, r, true); X.builds.farm.set(r.hour2.farmRoof); cards.school.hidden = true; }
  for (const id of ORDER) { waits[id].classList.add('open'); flags[id].classList.add('open'); }
  const helped = Object.keys(hr.done).length; const tryRec = { h, plan: plan(), r, hr }; ST.tries[h].push(tryRec); ST.showing = ST.tries[h].length - 1;
  facts.replaceChildren(el('div', 'rc-fact', W.factHelped(helped)), el('div', 'rc-fact', W.factWaiting(waiting)), markRow); facts.hidden = false; speakable(facts);
  writeRecord();
  awardWaited(h, hr, waiting);
  await hold([W.result(helped, waiting)], HOLD);
  showMark(tryRec); }
function awardWaited(h, hr, waiting) { if (got('board.waited')) { if (h === 1) ST.waitedBefore = new Set(waiting.filter((p) => BOARD.places[p] && BOARD.places[p].people > 0)); return; }
  let at = null;
  for (const p of ST.waitedBefore) if (hr.done[p]) { at = flags[p]; break; }
  if (!at && h === 1 && ST.tries[1].length === 1 && hr.peopleWaiting === 0) at = shelf;
  if (at) setTimeout(() => found(DISCOVERIES, 'board.waited', { at }), 900);
  if (h === 1) ST.waitedBefore = new Set(waiting.filter((p) => BOARD.places[p] && BOARD.places[p].people > 0)); }
// after: the second hour has run, so a farm still waiting has waited two hours
function drawShelf(waiting, h, r, after = false) { shelfList.replaceChildren();
  for (const id of waiting) { const e = el('div', 'rc-paper rb-shelfcard'); e.dataset.place = id; const top = el('div', 'rb-shelfcard-top'); const pic = el('img'); pic.alt = ''; pic.src = X.sprites[`place_${id}`] || ''; top.append(pic, el('b', '', W.name[id])); e.append(top);
    e.append(el('span', 'rb-card-line', W.need[id][0]));
    if (h === 2 && id !== 'school') e.append(el('span', 'rb-tag', W.tag));
    if (id === 'pine' && r.hour1.neighbour) e.append(el('span', 'rb-card-line', W.neighbour));
    if (id === 'farm' && h === 2) e.append(el('span', 'rb-card-line', after ? W.cornerDown : W.sagging));
    shelfList.append(e); } }
function showMark(t) { const h = t.h, ST2 = t.hr; ST.step = `mark${h}`; const m = ST2.mark, sym = { tick: '✓', dash: '–', cross: '✕' }[m];
  markRow.replaceChildren(el('span', '', h === 1 ? W.mark1 : W.mark2), el('i', `mark ${({ tick: 'g', dash: 'f', cross: 'p' })[m]}`, sym)); markRow.hidden = false;
  if (m === 'tick') { chime(); bright(); } else SOUND.knock();
  const people = waitingOf(ST2).filter((p) => BOARD.places[p] && BOARD.places[p].people > 0); for (const id of ORDER) waits[id].classList.toggle('another', people.includes(id));
  const ringed = people.length > 0; if (ringed) ST.w5said = true; say(ringed ? [W.w5] : [W.result(Object.keys(ST2.done).length, waitingOf(ST2))]); // the band never grows (PROUD-PLAN item 2)
  const again = btn(W.tryAgain, `sun ${m === 'tick' ? 'rb-still' : ''}`, () => tryAgain());
  const on = btn(h === 1 ? W.onward : W.finish, `sun ${m === 'tick' ? '' : 'rb-still'}`, () => (h === 1 ? onward() : finish()));
  setTray([again, on]); drawTries(); }
function drawTries() { const list = ST.tries[ST.hour]; const all = ST.hour === 2 ? [...ST.tries[1].slice(-1), ...list] : list; if (all.length < 2) { setLeft([]); return; }
  setLeft(all.map((t) => { const b = btn('', 'sun small rb-still rb-trybtn', () => { acted(); showTry(t); }); b.setAttribute('aria-label', `${t.h}`); b.append(miniModel(t, true)); if (t === currentTry()) b.classList.add('in'); return b; })); }
const currentTry = () => ST.tries[ST.hour][ST.showing];
// an earlier try shown again: the model as that hour left it
function showTry(t) { if (!String(ST.step).startsWith('mark')) return; if (t.h !== ST.hour) { showHour1(t); return; } ST.showing = ST.tries[t.h].indexOf(t); drawState(t); showMark(t); }
function showHour1(t) { drawState(t); markRow.hidden = false; const m = t.hr.mark; markRow.replaceChildren(el('span', '', W.mark1), el('i', `mark ${({ tick: 'g', dash: 'f', cross: 'p' })[m]}`, { tick: '✓', dash: '–', cross: '✕' }[m]));
  say([W.result(Object.keys(t.hr.done).length, t.hr.waiting)]); }
function drawState(t) { const hr = t.hr, waiting = waitingOf(hr), done = t.h === 2 ? { ...t.r.hour1.done, ...hr.done } : hr.done;
  for (const id of ORDER) { flags[id].hidden = !done[id]; if (done[id]) flags[id].querySelector('.rb-flag-time').textContent = clock(done[id].time); waits[id].hidden = !waiting.includes(id); }
  for (const p of PIECES) { const pl = t.plan[p]; if (pl) { const i = PIECES.filter((q) => t.plan[q] === pl).indexOf(p); ST.at[p] = { kind: 'front', place: pl, i, k: 1 }; } else ST.at[p] = t.h === 2 && p === 'trundle' ? { kind: 'charge' } : { kind: 'tray' }; }
  X.builds.bridge.set(hr.done.bridge || (t.h === 2 && t.r.hour1.done.bridge) ? 'clear' : null); X.builds.farm.set(t.h === 2 ? t.r.hour2.farmRoof : null);
  facts.replaceChildren(el('div', 'rc-fact', W.factHelped(Object.keys(hr.done).length)), el('div', 'rc-fact', W.factWaiting(waiting)), markRow); speakable(facts);
  for (const id of PLACES5) cards[id].hidden = t.h === 2 || waiting.includes(id); cards.school.hidden = true;
  drawShelf(waiting, t.h, t.r, true); }

// a small model of a plan: the places in a row, the pieces under them, and its own small waiting shelf
function miniModel(t, tiny = false) { const m = el('div', `rb-mini${tiny ? ' tiny' : ''}`); const sh = el('div', 'rb-mini-shelf'); const row = el('div', 'rb-mini-row');
  const waiting = waitingOf(t.hr), ids = t.h === 2 ? [...PLACES5, 'school'] : PLACES5;
  for (const id of ids) { const col = el('div', 'rb-mini-col'); const b = el('img', 'rb-mini-place'); b.alt = ''; b.src = X.sprites[`place_${id}`] || ''; col.append(b);
    const ps = el('div', 'rb-mini-pieces'); for (const p of PIECES) if (t.plan[p] === id) { const i = el('img'); i.alt = ''; i.src = X.sprites[p] || ''; ps.append(i); } col.append(ps);
    if (t.hr.done[id]) col.append(el('i', 'rb-mini-flag')); if (waiting.includes(id)) col.classList.add('waits'); row.append(col); }
  if (!tiny) for (const id of waiting) { const w = el('div', 'rb-mini-wait'); const i = el('img'); i.alt = ''; i.src = X.sprites[`place_${id}`] || ''; const f = el('img'); f.alt = ''; f.src = X.sprites.waiting || ''; w.append(i, f); sh.append(w); }
  if (!tiny) m.append(sh); m.append(row); return m; }

// ---- comparing two plans --------------------------------------------------------------------------------------------------------------------------------------
function others() { const t = currentTry(); const list = [];
  if (ST.hour === 1) { const tp = TALLY, r = board(tp); list.push({ h: 1, plan: { ...tp }, r, hr: r.hour1, tally: true }); }
  for (const x of ST.tries[ST.hour]) if (x !== t) list.push(x); return list; }
const samePlan = (a, b) => PIECES.every((p) => (a.plan[p] || null) === (b.plan[p] || null));
function openCompare() { if (!String(ST.step).startsWith('mark')) return; acted(); const list = others(); if (!list.length) return; ST.compareOpen = true; ST.cmpOther = 0; ST.stepBefore = ST.step; ST.step = 'compare'; drawCompare(list); }
function drawCompare(list) { const t = currentTry(), o = list[ST.cmpOther % list.length];
  const box = el('div', 'rb-cmp'); const a = el('div', 'rb-cmp-side'); a.append(miniModel(t)); const b = el('div', 'rb-cmp-side'); b.append(miniModel(o));
  if (list.length > 1) { const prev = btn('', 'sun small rb-still rb-arrow', () => { ST.cmpOther = (ST.cmpOther + list.length - 1) % list.length; drawCompare(list); }); prev.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M13 3 L6 10 L13 17" stroke="#1d2433" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    const next = btn('', 'sun small rb-still rb-arrow', () => { ST.cmpOther = (ST.cmpOther + 1) % list.length; drawCompare(list); }); next.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 3 L14 10 L7 17" stroke="#1d2433" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    prev.setAttribute('aria-label', '<'); next.setAttribute('aria-label', '>'); const arrows = el('div', 'rb-cmp-arrows'); arrows.append(prev, next); b.append(arrows); }
  box.append(a, b); overlay.replaceChildren(box); overlay.className = 'rb-overlay rb-ov-cmp'; overlay.hidden = false; SOUND.rustle();
  if (!samePlan(t, o)) setTimeout(() => { if (!overlay.hidden && !got('board.compare')) found(DISCOVERIES, 'board.compare', { at: box }); }, 500); }
overlay.addEventListener('click', (e) => { if (!ST.compareOpen || e.target.closest('.rb-arrow')) return; if (e.target.closest('.rb-cmp') && e.target !== overlay) { /* a click on the pair keeps it open */ }
  if (e.target === overlay || e.target.closest('.rb-cmp-side')) { ST.compareOpen = false; overlay.hidden = true; ST.step = ST.stepBefore; } });

// ---- the round picture of a real place ---------------------------------------------------------------------------------------------------------------------
function openRound(id, kind) { if (!String(ST.step).match(/^(result|mark)/) && ST.step !== 'picture') return; acted(); if (ST.roundBusy) return;
  const t = ST.tries[ST.hour][ST.showing] || currentTry(); if (!t) return; const hr = t.hr, h = t.h;
  let k = kind === 'flag' ? 'helped' : (h === 2 ? 'waited2' : 'waiting'), by = hr.done[id] ? hr.done[id].by : null; const extra = {};
  if (id === 'pine' && kind === 'wait') { k = 'neighbour'; by = null; }
  if (id === 'pavilion' && kind === 'wait' && t.plan.scout === 'pavilion') extra.comfort = true;
  if (id === 'farm') X.builds.farm.set(h === 2 ? t.r.hour2.farmRoof : null);
  const pic = X.roundPicture(id, k, by, extra); roundImg.src = pic; round.hidden = false; round.classList.remove('open'); void round.offsetWidth; round.classList.add('open');
  ST.stepBefore = ST.step === 'picture' ? ST.stepBefore : ST.step; ST.step = 'picture'; ST.round = id; ST.lastLean = id; SOUND.flap();
  tw(2, (q) => X.leanTo(id, ease(q))); }
function closeRound() { if (ST.round == null) return; round.hidden = true; ST.round = null; ST.step = ST.stepBefore; tw(1, (q) => X.leanTo(ST.lastLean || 'pine', 1 - ease(q))).then(() => X.resetLean()); }
document.addEventListener('pointerdown', (e) => { if (ST.round != null && !e.target.closest('.rb-flag, .rb-wait')) { closeRound(); } }, true);

// ---- the record --------------------------------------------------------------------------------------------------------------------------------------------------
const shape = (hr) => ({ helped: Object.keys(hr.done), waiting: waitingOf(hr), peopleWaiting: hr.peopleWaiting, mark: hr.mark });
function writeRecord() { const t1 = ST.tries[1][ST.tries[1].length - 1], t2 = ST.tries[2][ST.tries[2].length - 1]; if (!t1) return;
  const cur = record.has('board') ? record.get('board') : null, firstNow = !ST.recordDone; ST.recordDone = true;
  const first = firstNow ? shape(ST.tries[1][0].hr) : (cur && cur.first) || shape(ST.tries[1][0].hr);
  let longest = null; if (t2) longest = t2.hr.stillWaiting.find((p) => p !== 'school') || null; if (!longest) longest = t1.hr.waiting.includes('farm') ? 'farm' : t1.hr.waiting[0] || null;
  const out = { tallyAnswer: ST.tallyAnswer || (cur && cur.tallyAnswer) || 'change', hour1: { ...t1.plan }, hour2: t2 ? { ...t2.plan, trundle: undefined } : null, first, last1: shape(t1.hr),
    last2: t2 ? { helped: Object.keys(t2.hr.done), waiting: t2.hr.stillWaiting, mark: t2.hr.mark } : null, waitedLongest: longest, tries: ST.tries[1].length + ST.tries[2].length };
  if (out.hour2) delete out.hour2.trundle; record.put('board', out);
  const lines = [{ time: '12:00', answer: out.tallyAnswer, about: 'tally' }]; for (const t of [t1, t2]) if (t) for (const [pl, d] of Object.entries(t.hr.done)) lines.push({ time: clock(d.time), answer: null, about: pl });
  record.daybookSet('board', lines); }

// ---- trying the hour again -----------------------------------------------------------------------------------------------------------------------------------------
async function tryAgain() { if (!String(ST.step).startsWith('mark')) return; decide(); const h = ST.hour; ST.step = 'again'; setTray([]); setLeft([]); markRow.hidden = true; facts.hidden = true;
  for (const id of ORDER) waits[id].classList.remove('another');
  const from = ST.clockM, to = hm(11 + h); tw(2, (k) => setClock(Math.round(from + (to - from) * k))); SOUND.creak();
  await hold([h === 1 ? W.again1 : W.again2], HOLD);
  resetBoard(h, true); }
// the model as it was at the start of the hour; keep puts the pieces back on the docks where the child put them
function resetBoard(h, keep) { const last = ST.tries[h][ST.tries[h].length - 1];
  for (const id of ORDER) { flags[id].hidden = true; waits[id].hidden = true; waits[id].classList.remove('another', 'open', 'pop'); flags[id].classList.remove('open', 'pop'); }
  X.builds.brook.set(h === 2 && !ST.h1res.waiting.includes('brook') ? 'warm' : 'cold'); X.builds.school.set(null);
  if (h === 1) { X.builds.bridge.set(null); X.builds.farm.set(null); for (const id of PLACES5) cards[id].hidden = false; shelfList.replaceChildren(); }
  else { const r1 = ST.h1res; X.builds.bridge.set(ST.plan1Res.hour1.done.bridge ? 'clear' : null); X.builds.farm.set(r1.waiting.includes('farm') ? 'sagging' : null); drawShelf(r1.waiting, 2, ST.plan1Res, false);
    for (const id of r1.waiting) waits[id].hidden = false; for (const [id, d] of Object.entries(ST.plan1Res.hour1.done)) { flags[id].hidden = false; flags[id].querySelector('.rb-flag-time').textContent = clock(d.time); } cards.school.hidden = false; }
  for (const p of PIECES) { if (h === 2 && p === 'trundle') { ST.at[p] = { kind: 'charge' }; continue; } const pl = keep && last ? last.plan[p] : null;
    if (pl) { const i = PIECES.filter((q) => last.plan[q] === pl).indexOf(p); ST.at[p] = { kind: 'dock', place: pl, i }; } else ST.at[p] = { kind: 'tray' }; }
  setClock(hm(11 + h)); ST.step = 'place'; slipEl.hidden = h !== 1; setTray([]); setLeft([startOverB]); afterChange(); if (startB.hidden) say([W.p3a, W.p3b]); }
const startOverB = btn(W.startOver, 'sun small rb-still', () => { if (ST.step !== 'place' || ST.held) return; acted(); clearGhosts(); unturn(); for (const p of PIECES) if (ST.at[p].kind === 'dock') goHome(p); SOUND.scrape(); afterChange(); });

// ---- on to the second hour -----------------------------------------------------------------------------------------------------------------------------------------
async function onward() { if (ST.step !== 'mark1') return; C.moveOn++; acted(); ST.step = 'told'; setTray([]); setLeft([]); markRow.hidden = true; facts.hidden = true;
  const t = currentTry(); ST.plan1 = { ...t.plan }; ST.plan1Res = t.r; ST.h1res = t.hr; drawState(t);
  for (const id of ORDER) waits[id].classList.remove('another');
  // Sam rings those who waited: a small portrait with a telephone by each waiting card
  if (t.hr.waiting.length) { for (const e of shelfList.children) { const s2 = el('div', 'rb-sam'); s2.append(portrait('sam', 34)); const ph = el('i', 'rb-phone'); ph.innerHTML = PHONE; s2.append(ph); e.append(s2); } SOUND.radio();
    await hold([W.told], { ...HOLD, say: (ps) => { say([]); bubbleSay('ife', ps[0]); } }); bubbleHide(); }
  // the second hour: Trundle to its charging stand, the school hall, the tags
  ST.hour = 2; ST.step = 'hour2-page'; for (const p of PIECES) { if (ST.at[p].kind !== 'tray') goHome(p, p === 'trundle' ? { kind: 'charge' } : { kind: 'tray' }); else if (p === 'trundle') goHome(p, { kind: 'charge' }); }
  stand.hidden = false; X.builds.school.root.visible = true; X.builds.school.groove.visible = true; cards.school.hidden = false; X.builds.farm.set(t.hr.waiting.includes('farm') ? 'sagging' : null);
  for (const id of PLACES5) { cards[id].hidden = true; flags[id].classList.remove('open'); waits[id].classList.remove('open'); }
  drawShelf(t.hr.waiting, 2, t.r, false); X.builds.school.set(null);
  setClock(hm(13)); let timers = [];
  const r = await pages([{ say: [W.hour2], show: () => { point(stand); timers = [setTimeout(() => point(cards.school), 1700), setTimeout(() => point(shelf), 3400)]; }, hide: () => { timers.forEach(clearTimeout); point(null); } }],
    { say: (ps) => say(ps), tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f), seen: 'rescuecrew.board.hour2' });
  if (r === 'cancelled') return;
  ST.step = 'place'; setLeft([startOverB]); setTray([]); afterChange(); }

// ---- the end -----------------------------------------------------------------------------------------------------------------------------------------------------------------
async function finish() { if (ST.step !== 'mark2') return; C.moveOn++; acted(); ST.step = 'end'; setTray([]); setLeft([]); markRow.hidden = true; facts.hidden = true;
  for (const id of ORDER) waits[id].classList.remove('another');
  // the crew straighten up; Bo claps Kofi on the shoulder; Captain Ife lifts her mug to the child
  for (const n of X.CREW) if (P[n]) { P[n].pose(n === 'ife' ? 'mug' : 'stand'); P[n].look(cam.position.toArray()); }
  P.bo.look(P.kofi.head.getWorldPosition(new THREE.Vector3()).toArray()); P.bo.pose('point'); setTimeout(() => { P.bo.pose('stand'); if (P.kofi.nod) P.kofi.nod(); SOUND.knock(); }, 700);
  setTimeout(() => { if (P.ife.smile) P.ife.smile(4); if (P.ife.poke) P.ife.poke(cam.position.toArray()); }, 1100); jingle();
  try { if (FRAMED) window.parent.postMessage({ rescueCrew: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  const t1 = ST.tries[1].find((x) => samePlan(x, { plan: ST.plan1 })) || ST.tries[1][ST.tries[1].length - 1], t2 = currentTry();
  await hold([W.end(t1.hr, t2.hr)], HOLD);
  say([W.tallyNew]);
  setTray([btn(NEXT || W.playAgain, 'sun', () => { C.moveOn++; acted(); try { if (FRAMED) window.parent.postMessage({ rescueCrew: 'next', part: PART }, '*'); else location.href = location.pathname; } catch (e) { location.href = location.pathname; } })]); }

// ---- the opening: three instruction pages ------------------------------------------------------------------------------------------------------------------------
async function opening() {
  ST.step = 'table'; setClock(hm(12)); P.ife.pose('mug'); setTimeout(() => { P.ife.pose('stand'); SOUND.knock(); }, 600);
  const trayEls = () => PIECES.map((p) => pieces[p]);
  const placesRing = () => PLACES5.map((id) => () => { const [x, y] = bpos(id); const q = toPage([x, y]); return { x: q.x, y: q.y + 6, r: 58 }; });
  const r = await pages([
    { say: [W.p1], show: () => { point(placesRing()); ST.pt = setTimeout(() => point(trayEls()), 2200); }, hide: () => { clearTimeout(ST.pt); point(null); } },
    { say: [W.p2], show: () => point(shelf), hide: () => point(null) },
    { say: [W.p3a, W.p3b], tryIt: { ready: () => ST.childDid, showMe: () => showMe() } },
  ], { say: (ps) => (ps && (ps[0] === W.p1 || ps[0] === W.p2) ? (says([]), bubbleSay('ife', ps[0])) : (bubbleHide(), say(ps))), tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f), seen: 'rescuecrew.board.table' });
  if (r === 'cancelled') return;
  bubbleHide(); beginPlacing(); }
function beginPlacing() { ST.step = 'place'; slipEl.hidden = false; SOUND.purr(); setLeft([startOverB]); setTray([]); afterChange(); if (startB.hidden) say([W.p3a, W.p3b]); }
// "Show me": a drawn pointer turns Scout over and back, then lifts the plough to the bridge hill's dock and returns it to the tray; nothing is left placed
function showMe() { const c = (e) => () => centreOf(e); const dk = () => { const q = toPage(dockPos('bridge', 1)); return { x: q.x, y: q.y }; };
  ST.demo = true;
  return ghost([
    { at: c(tabs.scout), press: true, then: () => turn('scout'), after: 1300 },
    { at: c(tabs.scout), press: true, then: () => unturn(), after: 400 },
    { at: c(pieces.plough), press: true, then: () => { lift('plough'); ST.demoCarry = true; }, after: 200 },
    { at: () => { const q = dk(); if (ST.demoCarry) { const r = view.getBoundingClientRect(); ST.ptr = [q.x - r.left, q.y - r.top]; } return q; }, ms: 1100, press: true, then: () => { ST.demoCarry = false; dropAt(dockPos('bridge', 1), { place: 'bridge', i: 1 }); }, after: 900 },
    { at: c(pieces.plough), press: true, then: () => { lift('plough'); ST.demoCarry = true; }, after: 200 },
    { at: () => { const q = toPage(proj(X.spots.tray.plough)); if (ST.demoCarry) { const r = view.getBoundingClientRect(); ST.ptr = [q.x - r.left, q.y - r.top]; } return q; }, ms: 900, press: true, then: () => { ST.demoCarry = false; const p = ST.held; if (p) { endHold(); goHome(p); } }, after: 400 },
  ]).then(() => { ST.demo = false; ST.demoCarry = false; if (ST.held) { const p = ST.held; endHold(); goHome(p); } afterChange(); }); }

// ---- the round map button, the discovery glass, what can be pressed -----------------------------------------------------------------------------------------------
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.mapWords, label: W.mapWords, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
glass(DISCOVERIES, { slip: 'top' });
clickLevel({ press: '.rb-piece, .rb-tab, .rb-dock.yes, .rb-slip, .rb-flag.open, .rb-wait.open, .rb-stand', next: '.rb-next', notNext: '.rb-still',
  off: (e) => (e.matches('.rb-piece') && (e.dataset.at === 'charge' || e.dataset.at === 'front' || !canTouch())) || (e.matches('.rb-tab, .rb-slip') && !canTouch()), title: ['Rescue Crew', 'Resource Board'] });

// ---- what a play script may read ---------------------------------------------------------------------------------------------------------------------------------
const centre = (e) => { if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); if (r.width < 2) return null; return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; };
const targets = new Proxy({}, { get(o, key) { const [a, b, c] = String(key).split(':');
  if (a === 'piece') return centre(pieces[b]); if (a === 'tab') return centre(tabs[b]); if (a === 'slip') return centre(slipEl); if (a === 'start') return centre(startB);
  if (a === 'answer') return centre(overlay.querySelector(`[data-answer="${b}"]`)); if (a === 'flag') return centre(flags[b]); if (a === 'wait') return centre(waits[b]); if (a === 'stand') return centre(stand);
  if (a === 'dock') { if (!docks[b]) return null; let i = c === 'free' ? [0, 1].find((k) => !occupant(b, k)) : +c || 0; if (i === undefined) i = 0; const d = docks[b][i]; if (d.hidden) return null; const v = view.getBoundingClientRect(), [x, y] = dockPos(b, i); return [Math.round(v.left + x), Math.round(v.top + y)]; }
  if (a === 'tray') { const v = view.getBoundingClientRect(), [x, y] = proj(X.spots.tray[b]); return [Math.round(v.left + x), Math.round(v.top + y)]; }
  if (a === 'model') { const v = view.getBoundingClientRect(), [x, y] = bpos('pine'); return [Math.round(v.left + x + 70), Math.round(v.top + y - 120)]; }
  if (a === 'overlay') { const v = view.getBoundingClientRect(); return [Math.round(v.left + v.width / 2), Math.round(v.top + 22)]; }   // a quiet place on the wall, away from the round map button
  if (a === 'shelf') return centre(shelf); if (a === 'compare') return centre(overlay.querySelector('.rb-cmp'));
  return null; } });
window.rescue = { get step() { return ST.step; }, counts: C, targets, state: ST, part: PART, record: () => record.get('board'), clock: () => clock(ST.clockM),
  florence: () => $('say').innerText, bubble: () => (bub.hidden ? '' : bub.innerText), facts: () => [...facts.querySelectorAll('.rc-fact')].map((f) => f.textContent),
  line: () => (standLine.hidden ? '' : standLine.textContent), shelf: () => [...shelfList.children].map((e) => e.dataset.place), plan: () => plan(),
  pieceXY: () => Object.fromEntries(PIECES.map((p) => [p, centre(pieces[p])])),
  last: () => { const t = currentTry(); return t ? { hour: t.h, plan: t.plan, helped: Object.keys(t.hr.done), waiting: waitingOf(t.hr), mark: t.hr.mark } : null; } };

// ---- the start, and the address of each step (?at=) for single pictures ---------------------------------------------------------------------------------------------
setScene(s); start();
const sleep = (sec) => new Promise((r) => setTimeout(r, sec * 1000));
const press = async (sel) => { for (let i = 0; i < 60; i++) { const b = document.querySelector(sel); if (b) { b.click(); return; } await sleep(0.1); } };
const putPlan = (pl) => { for (const p of PIECES) { const place = pl[p]; if (!place) { ST.at[p] = p === 'trundle' && ST.hour === 2 ? { kind: 'charge' } : { kind: 'tray' }; continue; } const i = PIECES.filter((q) => pl[q] === place).indexOf(p); ST.at[p] = { kind: 'dock', place, i }; } afterChange(); };
const TICK = { scout: 'pine', plough: 'bridge', truck: 'brook', trundle: 'pavilion', van: 'brook' };
async function runFast() { const p = startHour(); await sleep(0.2); if (ST.run) ST.run.t = ST.run.dur; return p; }
async function jump(at) {
  await sleep(0.5);
  if (at.startsWith('table')) { opening(); const k = +at.split('-')[1] || 1; for (let i = 1; i < k; i++) { await sleep(0.4); await press('[data-instruct="next"]'); } return; }
  beginPlacing();
  if (at === 'underside') { turn('scout'); return; }
  if (at === 'tally') { openSlip(); return; }
  if (at === 'tally-look') { openSlip(); answer('look'); return; }
  if (at === 'place') { putPlan({ scout: 'pine' }); lift('truck'); const r = dockPos('brook', 1); ST.ptr = [r[0] - 40, r[1] - 30]; return; }
  if (at === 'ready') { putPlan(TALLY); return; }
  putPlan(TALLY); ST.tallyAnswer = 'go';
  if (at === 'hour1') { startHour(); await sleep(4.5 / SPEED); return; }
  runFast(); await sleep(0.8); if (at === 'result1') return;
  await press('[data-instruct="hold"]'); await sleep(0.5);
  if (at === 'mark1') return;
  if (at === 'picture') { openRound('pavilion', 'wait'); return; }
  if (at === 'again') { tryAgain(); return; }
  if (at === 'compare') { ST.step = 'mark1'; tryAgain(); await sleep(0.3); await press('[data-instruct="hold"]'); await sleep(0.3); putPlan(TICK); runFast(); await sleep(0.8); await press('[data-instruct="hold"]'); await sleep(0.5); openCompare(); return; }
  // the tick plan for the rest
  tryAgain(); await sleep(0.3); await press('[data-instruct="hold"]'); await sleep(0.3); putPlan(TICK); runFast(); await sleep(0.8); await press('[data-instruct="hold"]'); await sleep(0.5);
  onward(); await sleep(0.6); if (at === 'told') return;
  await press('[data-instruct="hold"]'); await sleep(0.8); if (at === 'hour2-page') return;
  await press('[data-instruct="last"], [data-instruct="next"]'); await sleep(0.4); putPlan({ truck: 'farm', van: 'school' });
  if (at === 'hour2') { startHour(); await sleep(3 / SPEED); return; }
  runFast(); await sleep(0.8); if (at === 'result2') return;
  await press('[data-instruct="hold"]'); await sleep(0.5); if (at === 'mark2') return;
  if (at === 'end') finish(); }
X.builds.brook.set('cold');
if (AT) jump(AT); else setTimeout(() => opening(), 250);
