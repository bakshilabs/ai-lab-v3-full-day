// Crane Scheduler, level 3 of Smart Port (levels/3-crane-scheduler/BRIEF.md), built on the shared port (../../port/) and the level kit.
// Three agents booked the cranes on lists of their own, and the cranes dithered. The child makes one plan that all of them can see: hour by
// hour from 10:00 to 16:00, the child slides the three cranes along their one rail and works the hour, with the tide falling to low water at
// 14:00. From 11:00 the port clock runs: a thin white ring round its figures fills in 20 seconds, and when it is full the next hour is worked from
// wherever the cranes stand (game/PART-2-PLAN.md section 5). Every sentence comes from the brief or ../../WORDS-WRITTEN.md; the sentences that are still missing are listed in ../../game/NEW-WORDS.md,
// and their places use the nearest written sentence. What every hour lifts comes from port/sim.js cranes(), never from this file.
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, tw, wait, view, SPEED, THREE } from '../../../level-kit/stage.js';
import { chime, jingle } from '../../../level-kit/sound.js';
import { pages, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { speakable } from '../../../explorer/speak.js';   // the card of the tide, the sign and the buffer can be read aloud
import { DISCOVERIES, INSTRUCT_WORDS } from '../../port/discoveries.js';
import * as record from '../../port/record.js';
import { alive } from '../../port/alive.js';
import { clickSetup } from '../../port/click.js';
import { sound, ambience } from '../../port/port-sound.js';
import { spyglass } from '../../port/tube.js';
import { heldBreath, follow, bright } from '../../port/tune.js';   // this also gives the level's own speed to the shared pieces of ../../../engage/
import { cranes as simCranes, CRANES } from '../../port/sim.js';
import { BERTHS, QUAY_EDGE, RAIL_Z, tideY } from '../../port/layout.js';
import { makeWorld, HOUR, PX, PLACE_LIST, SHIP_NAME } from './scene.js';

const PART = '3-crane-scheduler', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 10, town: 'Smart Port', level: 'Crane Scheduler', label: '' });

// ---- the words: the brief's own, and WORDS-WRITTEN.md items 17 to 21, 49 and 81 ---------------------------------------------------------------
const W = {
  lists: [['beacon', 'Beacon', 'All three cranes to Northern Star, because of the tide'], ['tally', 'Tally', 'Crane B to Sea Otter first, for the cold boxes'], ['rumble', 'Rumble', 'Crane A to Puffin, for the waiting lorries']],
  told1: 'Beacon, Tally and Rumble each booked the cranes. None of them could see the others’ lists.', told2: 'Watch crane B.',
  told3: 'Nobody was wrong. They needed one plan that they could all see. You are going to make it.', start: 'Start the six hours again',
  lofty: 'Two jobs both say they come first. I am asking a person.', muddle: 'In two hours the cranes lifted 1 load',
  plan1: 'Three things are true for everyone. Click the tide board, the sign on crane C, and the buffer between two cranes to find them.',
  plan2: 'Then slide the cranes to where they should work this hour. Drag a crane by its cab, or click the cab and then click a white square.',
  cards: { tide: 'Low water is at 14:00. Northern Star is deep. It must be empty by 14:00 or it will sit on the mud until this evening.',
    sign: 'Jonah is oiling crane C. It cannot move or lift until 11:00.', buffer: 'The cranes share one rail. They cannot pass each other.' },
  work: 'Work this hour', pause: 'Pause', carry: 'Carry on',   // WORDS-WRITTEN.md items 2 and 3
  clock: 'From now on the clock keeps going. The next hour starts when the ring round the clock is full. You can click “Pause” at any time.',   // K-clock of ../../game/PART-2-WORDS-WRITTEN.md
  paused: 'The clock is waiting. You can still move the cranes. Click “Carry on” to start the ring again.',   // K-paused of the same file
  low: (n) => `It is low water, and Northern Star still has ${n} ${n === 1 ? 'load' : 'loads'} on deck. It must wait for this evening’s tide.`,
  sailed: (k, t) => `${SHIP_NAME[k]} sailed at ${t}`, waiting: 'Northern Star is waiting for the evening tide', still: (k, n) => `${SHIP_NAME[k]} still has ${n} ${n === 1 ? 'load' : 'loads'}`,
  idle: (n) => (n === 0 ? 'No crane stood with nothing to lift.' : n === 1 ? 'A crane stood with nothing to lift for 1 hour.' : `A crane stood with nothing to lift for ${n} hours.`),
  allGood: 'All 3 ships sailed on time and no crane stood idle. Every agent got what it needed from one plan.',
  onTime: (n) => (n === 3 ? 'All 3 ships sailed on time.' : `${n} of 3 ships sailed on time.`),
  starFew: 'Northern Star missed the tide, because only one crane worked on it in the first hours.', missed: (k) => `${SHIP_NAME[k]} missed the tide.`,
  markShips: 'The ships sailed on time', markIdle: 'No crane stood idle',
  again: 'Plan the six hours again', board: 'Put my plan on the Port Board', play: 'Play again', map: 'Go to the map of the port',
  onBoard: 'Your plan is on the Port Board, where every agent can see it. Nobody needs a list of their own now.',
  onBoardLate: 'Your plan is on the Port Board, where every agent can see it. Northern Star is still waiting for the tide. You can come back and plan the six hours again.',
};
const crList = (ls) => ls.map((c) => `crane ${c}`).reduce((a, b, i, all) => (i === 0 ? b : i === all.length - 1 ? `${a} and ${b}` : `${a}, ${b}`), '');
// Florence after an hour, made from that hour of the result: the loads lifted, and the cause, which crane had nothing to lift (BRIEF.md step 5)
function hourSay(hr) { const n = Object.values(hr.lifts).filter(Boolean).length; const lifted = n === 0 ? 'In that hour the cranes lifted no loads' : `In that hour the cranes lifted ${n} ${n === 1 ? 'load' : 'loads'}`;
  if (hr.idle.length) return `${lifted}, and ${crList(hr.idle)} had nothing to lift.`; if (hr.oiled) return `${lifted}, and crane C was being oiled.`; return `${lifted}.`; }

// ---- the state -------------------------------------------------------------------------------------------------------------------------------
const START = { ...CRANES.start }, FULL = { star: CRANES.ships.star.loads, otter: CRANES.ships.otter.loads, puffin: CRANES.ships.puffin.loads };
const pad = (plan) => { const p = plan.map((x) => ({ ...x })); while (p.length < 6) p.push({ ...(p[p.length - 1] || START) }); return p; };
const ST = { step: 'open', h: 0, plan: [], cur: { ...START }, chosen: null, cards: new Set(), anyMoved: false, triedMove: false, tries: [], showing: -1, running: false, demo: false, viewing: -1, muddle: 0, ring: 0, paused: false, ringHeld: false, tideRead: false };
const C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null, leftPages: null };
const firstAct = () => { if (C.firstAction === null && C.leftPages !== null) C.firstAction = Math.round((performance.now() - C.leftPages) / 100) / 10; };

// ---- the world -------------------------------------------------------------------------------------------------------------------------------
const flagRec = record.get('flag');
const Wd = makeWorld({ flag: flagRec.flag });
setScene(Wd.s); start(); ambience(HOUR);
let drag = null;
const life = alive(Wd.s, { port: Wd.port, things: Wd.cast, holding: () => !!drag });
Wd.extra.push((t) => life.tick(t));
const layer = document.createElement('div'); layer.id = 'cr'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const button = (cls, html, label, fn) => { const b = el('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.addEventListener('click', (e) => { e.stopPropagation(); fn(e); }); layer.append(b); return b; };
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.map, label: W.map, buttonClass: 'btn', map: () => { location.href = '../../game/index.html'; } });
glass(DISCOVERIES);
clickSetup({ level: 'cranes', press: '.cr-ring, .cr-plate, .cr-thing, .cr-frame.can, .cr-try', next: '.cr-next', noNext: '.cr-pause', title: 'Crane Scheduler', small: 'Smart Port', lures: false });
let floNow = []; const flo = (lines) => { floNow = [].concat(lines).filter(Boolean); says(floNow); };
life.label($('say'));
window.port = { world: Wd, get step() { return ST.step; }, record: () => record.get('cranes'), counts: C, state: ST, part: PART, targets: {} };

// ---- the spyglass at the top right: Lofty's face, Jonah at crane C, the Port Board ---------------------------------------------------------------
const spy = spyglass({ size: 220, right: 16, top: 16 }); spy.el.classList.add('cr-spy'); Wd.extra.push(() => spy.render());
const wpos = (o, dy = 0) => { const v = new THREE.Vector3(); o.getWorldPosition(v); v.y += dy; return [v.x, v.y, v.z]; };
const SPY = {
  lofty: () => { const [x, y, z] = wpos(Wd.lofty, 1.2); return { eye: [x + 0.6, y + 0.5, z - 6.2], at: [x, y + 0.05, z], fov: 22 }; },
  jonah: () => { const [x, y, z] = wpos(Wd.jonah, 0.9); return { eye: [x - 3.2, y + 0.7, z + 1.4], at: [x, y + 0.1, z], fov: 34 }; },
  board: () => ({ eye: [Wd.BOARD.x + 9, 3.6, Wd.BOARD.z - 6], at: [Wd.BOARD.x, 2.9, Wd.BOARD.z], fov: 44 }),
};
let spyOn = null; const spyShow = (k) => { spyOn = k; if (!k) { spy.hide(); return; } spy.show(Wd.s.scene, SPY[k]()); };
Wd.extra.push(() => { if (spyOn && spy.el.style.display !== 'none') { const v = SPY[spyOn](); spy.camera.position.set(...v.eye); spy.camera.lookAt(...v.at); } });

// ---- the screen furniture ----------------------------------------------------------------------------------------------------------------------
// the three paper lists of the agents, shown beside the spyglass while the muddle plays
const lists = el('div', 'cr-lists'); lists.hidden = true; layer.append(lists);
lists.innerHTML = W.lists.map(([k, name, text]) => `<div class="cr-list paper" data-agent="${k}"><b>${esc(name)}</b><p>${esc(text)}</p></div>`).join('');
const bub = el('div', 'cr-bub'); bub.hidden = true; layer.append(bub);
const muddleWords = el('div', 'cr-words told'); muddleWords.hidden = true; layer.append(muddleWords);
// the cab rings, the yellow plates on the squares a crane can reach, and the three things that tell what is true for everyone
const rings = {}; for (const L of ['A', 'B', 'C']) { const r = button('cr-ring', `<span class="l">${L}</span>`, `Crane ${L}`, () => {}); r.dataset.crane = L; r.setAttribute('data-instruct-try', ''); r.hidden = true; rings[L] = r; }
const plates = {}; for (const P of PLACE_LIST) { const p = button('cr-plate', '', P, () => placeClick(P)); p.dataset.place = P; p.setAttribute('data-instruct-try', ''); p.hidden = true; plates[P] = p; }
const things = { tide: button('cr-thing', '', 'The tide board', () => openCard('tide')), sign: button('cr-thing', '', 'The sign on crane C', () => openCard('sign')),
  bufAB: button('cr-thing', '', 'The buffer', () => openCard('buffer')), bufBC: button('cr-thing', '', 'The buffer', () => openCard('buffer')) };
for (const [k, t] of Object.entries(things)) { t.dataset.thing = k; t.hidden = true; }
const card = el('div', 'cr-card paper'); card.hidden = true; layer.append(card);
// the thin white ring round the port clock's figures, which fills while the clock runs (it only tells, so it cannot be clicked)
const clockRing = el('div', 'cr-clock'); clockRing.hidden = true; layer.append(clockRing);
// the strip of six small frames along the top, the earlier plan's strip pale above it
const stripPale = el('div', 'cr-strip pale'); stripPale.hidden = true; layer.append(stripPale);
const strip = el('div', 'cr-strip'); layer.append(strip);
// the result: white words at each berth and over the rail, and the two marks
const resWords = el('div', 'cr-res'); resWords.hidden = true; layer.append(resWords);
const marks = el('div', 'cr-marks told'); marks.hidden = true; layer.append(marks);
const fade = el('div', ''); fade.id = 'crfade'; view.append(fade);
const instructOn = () => !!document.body.dataset.instruct;

// ---- the state of the port at a time, set at once (going back, an earlier plan, a frame of the strip) ------------------------------------------
function leftAfter(plan, h) { if (h === 0) return { ...FULL }; return { ...simCranes(pad(plan.slice(0, h))).hours[h - 1].left }; }
function applyState(h, plan, places) { const left = leftAfter(plan, h);
  for (const k of ['star', 'otter', 'puffin']) { const from = CRANES.ships[k].from; let st = 'in';
    if (k === 'puffin' && h < from) st = 'away'; else if (left[k] === 0) st = 'gone'; else if (k === 'star' && h >= 4) st = 'mud';
    Wd.shipState(k, st); Wd.setLoads(k, left[k]); }
  Wd.pufSign.visible = h < 2; Wd.resetHoists(); Wd.placeCranes(places); Wd.setTideAt(10 + h); Wd.setClock(10 + h);
  Wd.lofty.ask(false); Wd.lofty.face('happy'); }
const allSailed = (plan, h) => { const l = leftAfter(plan, h); return h >= 2 && l.star === 0 && l.otter === 0 && l.puffin === 0; };

// ---- the strip: one small frame for each hour worked, the cranes as letters over the three berths -------------------------------------------
const ORDER_ON_SCREEN = ['E2', 'E1', 'M2', 'M1', 'W2', 'W1'];   // the camera looks south, so the East berth is at the left
const SHIPCOL = { star: '#2b3f7a', otter: '#1f9a96', puffin: '#f2f0ea' }, BERTH_OF = { star: 0, otter: 1, puffin: 2 };
function frameSvg(plan, k) { const p = plan[k], left = leftAfter(plan, k), X = (P) => 12.5 + ORDER_ON_SCREEN.indexOf(P) * 25;
  const t = `${10 + k}:00`, txt = (x, y, s, size, anchor = 'middle') => `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" class="o">${s}</text><text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" class="i">${s}</text>`;
  let ships = ''; for (const s of ['star', 'otter', 'puffin']) { if (s === 'puffin' && k < 2) continue; if (left[s] === 0) continue; const bx = BERTH_OF[s] * 50 + 4;
    ships += `<path d="M${bx} 62 h42 l-4 12 h-34 z" fill="${SHIPCOL[s]}" stroke="#1f2a44" stroke-width="1.5"/>`; for (let i = 0; i < left[s]; i++) ships += `<rect x="${bx + 3 + i * 6.5}" y="55" width="5.5" height="6" fill="#fff" stroke="#1f2a44" stroke-width="1"/>`; }
  let marksP = ''; for (const P of ORDER_ON_SCREEN) marksP += `<rect x="${X(P) - 3}" y="51" width="6" height="3" fill="#fff" opacity=".85"/>`;
  return `<svg viewBox="0 0 150 80" aria-hidden="true">${txt(4, 16, t, 15, 'start')}<line x1="2" y1="53" x2="148" y2="53" stroke="#1f2a44" stroke-width="3.5"/><line x1="2" y1="53" x2="148" y2="53" stroke="#fff" stroke-width="1.6"/>${marksP}${ships}${['A', 'B', 'C'].map((L) => txt(X(p[L]), 45, L, 22)).join('')}</svg>`; }
function drawStrip(into, plan, h, clickable = false, onPick = null) { into.replaceChildren(); for (let k = 0; k < h; k++) { const f = el(clickable ? 'button' : 'div', `cr-frame${clickable ? ' can' : ''}${ST.viewing === k && clickable ? ' on' : ''}`, frameSvg(plan, k)); if (clickable) { f.type = 'button'; f.dataset.frame = k; f.setAttribute('aria-label', `${10 + k}:00`); f.addEventListener('click', (e) => { e.stopPropagation(); onPick(k); }); } into.append(f); } }
const stripNow = () => drawStrip(strip, ST.plan, ST.h);

// ---- choosing, dragging and placing a crane --------------------------------------------------------------------------------------------------
const planning = () => (ST.step === 'plan' && !ST.running) || (document.body.dataset.instruct === 'try' && ST.tryPage);
const canMove = (L) => planning() && !(ST.h === 0 && L === 'C') && !ST.demo;
const IDX = (P) => PLACE_LIST.indexOf(P);
// the places a crane can reach this hour without passing another crane: between its two neighbours
function reach(L) { const P = ST.cur; const lo = L === 'A' ? 0 : IDX(P[L === 'B' ? 'A' : 'B']) + 1, hi = L === 'C' ? 5 : IDX(P[L === 'A' ? 'B' : 'C']) - 1; const out = []; for (let i = lo; i <= hi; i++) if (PLACE_LIST[i] !== P[L]) out.push(PLACE_LIST[i]); return out; }
const limits = (L) => { const P = ST.cur; return [L === 'A' ? PX.W1 : PX[P[L === 'B' ? 'A' : 'B']] + 12, L === 'C' ? PX.E2 : PX[P[L === 'A' ? 'B' : 'C']] - 12]; };
const nearest = (L, x) => { const ok = [ST.cur[L], ...reach(L)]; return ok.reduce((a, b) => (Math.abs(PX[b] - x) < Math.abs(PX[a] - x) ? b : a)); };
function choose(L) { ST.chosen = ST.chosen === L ? null : L; sound('tick', { gain: 0.4 }); if (ST.chosen) Wd.showDash(PX[ST.cur[L]]); else Wd.showDash(null); markNext(); }
async function moveTo(L, P, child = true) { const was = ST.cur[L]; if (P === was) return; ST.cur = { ...ST.cur, [L]: P }; ST.chosen = null; Wd.showDash(null);
  if (child) { C.decisions++; ST.anyMoved = true; ST.triedMove = true; firstAct(); } await Wd.rollTo(L, PX[P], 0.35 + 0.08 * Math.abs(IDX(P) - IDX(was))); markNext(); stripNow(); }
function placeClick(P) { const L = ST.chosen || (drag && drag.L); if (!L || !canMove(L) || !reach(L).includes(P)) return; moveTo(L, P); }
// a crane that is pressed against the crane beside it stops at the buffer with a soft iron clang, and the buffer's card opens
function bufferHit(L, dir) { sound('ring', { gain: 0.6 }); sound('bonk', { gain: 0.25 }); openCard('buffer', true); }
for (const L of ['A', 'B', 'C']) { const r = rings[L];
  r.addEventListener('pointerdown', (e) => { if (e.button !== 0) return; if (!canMove(L)) { if (L === 'C' && ST.h === 0 && planning()) { sound('bonk', { gain: 0.3 }); openCard('sign'); } return; } e.preventDefault(); r.setPointerCapture(e.pointerId); drag = { L, x0: e.clientX, y0: e.clientY, moved: false, clang: false, start: ST.cur[L] }; });
  r.addEventListener('pointermove', (e) => { if (!drag || drag.L !== L) return; if (!drag.moved && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 7) return; if (!drag.moved) { drag.moved = true; ST.chosen = L; firstAct(); sound('crane', { gain: 0.35 }); }
    const x = Wd.railX(e.clientX, e.clientY); if (x == null) return; const [lo, hi] = limits(L), cx = Math.max(lo, Math.min(hi, x)); Wd.CR[L].place(cx); Wd.showDash(PX[nearest(L, cx)]);
    if ((x < lo - 2.5 && L !== 'A') || (x > hi + 2.5 && L !== 'C')) { if (!drag.clang) { drag.clang = true; bufferHit(L); } } else if (x > lo + 1 && x < hi - 1) drag.clang = false; });
  const up = (e) => { if (!drag || drag.L !== L) return; const d = drag; drag = null; if (!d.moved) { choose(L); return; } const P = nearest(L, Wd.CR[L].x); ST.chosen = null; Wd.showDash(null);
    if (P !== d.start) { ST.cur = { ...ST.cur, [L]: P }; C.decisions++; ST.anyMoved = true; ST.triedMove = true; stripNow(); } Wd.rollTo(L, PX[P], 0.2); markNext(); };
  r.addEventListener('pointerup', up); r.addEventListener('pointercancel', up);
  r.addEventListener('click', (e) => e.stopPropagation()); }
document.addEventListener('pointerdown', (ev) => { if (ST.chosen && !ev.target.closest('.cr-ring, .cr-plate')) { ST.chosen = null; Wd.showDash(null); markNext(); }
  if (!card.hidden && !ev.target.closest('.cr-card, .cr-thing, .cr-ring')) closeCard(); }, true);

// ---- the three things that are true for everyone ----------------------------------------------------------------------------------------------
function openCard(kind, fromBuffer = false) { if (instructOn() && !fromBuffer) return; card.innerHTML = `<p>${esc(W.cards[kind])}</p>`; card.hidden = false; card.dataset.kind = kind; speakable(card); sound('tick', { gain: 0.5 });
  if (kind === 'sign') { spyShow('jonah'); sound('creak', { gain: 0.35 }); } else if (spyOn === 'jonah') spyShow(null);
  if (!instructOn()) { firstAct(); ST.cards.add(kind); if (kind === 'tide' && ST.step === 'plan' && !ST.running && ST.h === 0) ST.tideRead = true; if (ST.cards.size === 3) found(DISCOVERIES, 'cranes.inspect', { at: card }); } markNext(); }
function closeCard() { card.hidden = true; if (spyOn === 'jonah') spyShow(null); }

// ---- working an hour ----------------------------------------------------------------------------------------------------------------------------
let hourRun = 0;
follow(() => (ST.step === 'hour' ? 'full' : ST.step === 'plan' ? 'low' : null));   // the music is low while an hour is planned and full while the port works it
async function workHour() { if (ST.running || ST.step !== 'plan' || ST.h >= 6) return; if (ST.h === 0) heldBreath(); firstAct(); ST.running = true; ST.ring = 0; ST.chosen = null; Wd.showDash(null); closeCard(); markNext();
  const me = ++hourRun, T = ST.fast ? 2 : 4, T0 = performance.now(), h = ST.h; ST.step = 'hour';
  ST.plan.push({ ...ST.cur }); const res = simCranes(pad(ST.plan)), hr = res.hours[h]; setTray([]); window.port.lastHour = hr;
  // the cranes that can lift swing one load each; two cranes at one ship take the two top loads
  const jobs = [], per = {}; for (const L of ['A', 'B', 'C']) { const k = hr.lifts[L]; if (!k) continue; per[k] = (per[k] || 0); jobs.push(Wd.lift(L, k, T * 0.6, () => me === hourRun, per[k]++)); }
  if (hr.idle.length) { spyShow('lofty'); Wd.lofty.face('wonder'); } else if (spyOn === 'lofty') spyShow(null);
  const y0 = tideY(10 + h), y1 = tideY(11 + h); const tide = tw(T * 0.6, (q) => { if (me === hourRun) Wd.setTideAt(10 + h + q); });
  await Promise.all(jobs); await tide; if (me !== hourRun) return;
  await Wd.setClock(11 + h, true, T * 0.08); ST.h = h + 1; stripNow();
  // the ships that are finished toot and sail; Puffin comes at 12:00; Northern Star goes on the mud at 14:00 if loads are left
  const left = hr.left, moves = [];
  for (const k of ['star', 'otter', 'puffin']) if (left[k] === 0 && Wd.SH[k].g.visible && !(k === 'puffin' && h + 1 <= 2 && false)) { const was = h === 0 ? FULL[k] : res.hours[h - 1].left[k]; if (was > 0) moves.push(Wd.sail(k, T * 0.28)); }
  if (ST.h === 2) { moves.push(Wd.arrive('puffin', T * 0.28)); Wd.pufSign.visible = false; }
  if (ST.h === 4 && left.star > 0) moves.push(Wd.toMud(T * 0.16));
  await Promise.all(moves); if (me !== hourRun) return;
  Wd.lofty.face('happy'); if (spyOn === 'lofty') spyShow(null);
  C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - T0) / 100) / 10 * SPEED);
  ST.running = false;
  const say = [ST.h === 1 && ST.tries.length === 0 ? W.clock : hourSay(hr)]; if (ST.h === 4 && left.star > 0) say.push(W.low(left.star));
  if (ST.h >= 6 || allSailed(ST.plan, ST.h)) { flo(say); return finishPlan(); }
  ST.step = 'plan'; flo(say); planTray(); markNext(); if (ST.paused && card.hidden) sayPaused(true); }
// from 11:00 a small still button beside "Work this hour" stops the ring and lets it go on again; at 10:00 nothing runs
function planTray() { const w = btn(W.work, 'cr-work', workHour); if (ST.h === 0) { setTray([w]); return; }
  const b = btn(ST.paused ? W.carry : W.pause, 'sun small cr-pause', togglePause); b.dataset.pressShine = 'no'; setTray([b, w]); }
function togglePause() { if (ST.running || ST.step !== 'plan' || ST.h === 0) return; ST.paused = !ST.paused; sound('tick', { gain: 0.4 }); planTray(); markNext(); sayPaused(); }
// while the port is paused, Florence's band gains one last line. If that would make more than four lines, the line stands alone until "Carry on".
// The next flo() takes it away. After an hour that is worked while the port stays paused (fresh) the line comes back under the news, but never in place of it
function sayPaused(fresh = false) { says(floNow); if (!ST.paused) return; if (!W.paused) { console.log('words missing: K-paused'); return; }
  const line = () => { const p = el('p', 'cr-paused-say', esc(W.paused)); $('say').append(p); }; line();
  const n = [...$('say').querySelectorAll('p')].reduce((s, p) => s + Math.round(p.getBoundingClientRect().height / parseFloat(getComputedStyle(p).lineHeight)), 0); if (n > 4) { if (fresh) $('say').lastElementChild.remove(); else { $('say').replaceChildren(); line(); } } }

// ---- the running clock -----------------------------------------------------------------------------------------------------------------------------
// The ring runs only while an hour after the first is being planned. It waits while a crane is held or chosen, while a card, an instruction page or the discovery
// book is open, and while the port is paused. It never takes a crane out of the child's hand
const RING_S = 20, SOON = [0.75, 0.8, 0.85, 0.9, 0.95];   // from the first of these the ring beats, and at each one there is a soft tick
const ringOn = () => ST.step === 'plan' && !ST.running && ST.h >= 1 && ST.h < 6;
const ringWaits = () => !!drag || !!ST.chosen || !card.hidden || instructOn() || ST.paused || ST.ringHeld || !!document.querySelector('.disc-shade-book');
let ringT = performance.now();
function ringFrame() { const now = performance.now(), dt = Math.min(1, (now - ringT) / 1000); ringT = now; const runs = ringOn() && !ringWaits(), was = ST.ring;
  if (runs) { ST.ring = Math.min(1, was + dt * SPEED / RING_S); if (SOON.some((k) => was < k && ST.ring >= k)) sound('tick', { gain: 0.25 }); }
  clockRing.classList.toggle('soon', (runs || AT === 'soon') && ringOn() && ST.ring >= SOON[0]); if (runs && ST.ring >= 1) workHour(); }

// ---- the result: the quay as the six hours left it, then the white words, Florence's sentence and the two marks -------------------------------
let marksT = 0;
function resultOf(plan) { const r = simCranes(pad(plan)); return { ...r, onTime: 3 - r.late.length }; }
function finishPlan() { const res = resultOf(ST.plan); const tr = { plan: ST.plan.map((p) => ({ ...p })), h: ST.h, res };
  ST.tries.push(tr); const first = ST.tries.length === 1;
  if (first) record.first('cranes', { onTime: res.onTime, idle: res.idle, done: res.done });
  showResult(ST.tries.length - 1, true); }
// the first hours: did at most one crane work on Northern Star in each of the hours 10:00 and 11:00?
const fewOnStar = (res) => res.hours.slice(0, 2).every((hr) => Object.values(hr.lifts).filter((k) => k === 'star').length <= 1);
function sentence(res) { if (res.onTime === 3 && res.idle === 0) return [W.allGood]; const out = [W.onTime(res.onTime)];
  if (res.late.includes('star')) out.push(fewOnStar(res) ? W.starFew : W.missed('star'));
  for (const k of ['otter', 'puffin']) if (res.late.includes(k)) out.push(W.missed(k));
  if (res.onTime === 3 && res.idle > 0) out.push(W.idle(res.idle)); return [out.join(' ')]; }
const markShips = (n) => (n === 3 ? 'g' : n === 2 ? 'f' : 'p'), markIdle = (n) => (n <= 1 ? 'g' : n <= 3 ? 'f' : 'p');
function lineOf(res, k) { if (res.done[k] && !res.late.includes(k)) return W.sailed(k, res.done[k].padStart(5, '0')); if (k === 'star' && res.late.includes('star')) return W.waiting; return W.still(k, res.left[k]); }
function showResult(i, fresh = false) { ST.showing = i; ST.viewing = -1; const { plan, h, res } = ST.tries[i]; ST.step = 'result'; ST.chosen = null; closeCard(); spyShow(null);
  applyState(h, plan, plan[h - 1]); if (res.late.includes('star')) Wd.shipState('star', 'mud'); for (const L of ['A', 'B', 'C']) rings[L].hidden = true;
  // the strips: the plan on show, with the one before it pale above it
  // PROUD-PLAN item 5: at a result only the newest strip stands over the picture; the earlier plan lives only in its button in the band
  stripPale.hidden = true; drawStrip(strip, plan, h, true, (k) => viewHour(k));
  resWords.innerHTML = ['star', 'otter', 'puffin'].map((k) => `<p class="told cr-line" data-ship="${k}">${esc(lineOf(res, k))}</p>`).join('') + `<p class="told cr-line cr-idle">${esc(W.idle(res.idle))}</p>`; resWords.hidden = false;
  for (const p of resWords.querySelectorAll('p')) life.label(p);
  const ms = markShips(res.onTime), mi = markIdle(res.idle), sym = { g: '✓', f: '–', p: '✕' }, wd = { g: 'tick', f: 'dash', p: 'cross' };
  marks.innerHTML = `<div class="cr-mark"><i class="mk ${ms}" aria-label="${wd[ms]}">${sym[ms]}</i><span>${esc(W.markShips)}</span></div><div class="cr-mark"><i class="mk ${mi}" aria-label="${wd[mi]}">${sym[mi]}</i><span>${esc(W.markIdle)}</span></div>`; marks.hidden = true;
  const me = ++marksT; setTimeout(() => { if (me === marksT && ST.step === 'result' && ST.viewing < 0) { marks.hidden = false; (ms === 'g' && mi === 'g' ? () => { chime(); if (fresh) bright(); } : () => sound('bonk', { gain: 0.35 }))(); } }, (fresh ? 1400 : 300) / SPEED);
  // a late ship wears the teal dashed ring
  point(res.late.map((k) => () => { const r = Wd.rectOf(Wd.SH[k].g), v = view.getBoundingClientRect(); return { x: v.left + (r.x0 + r.x1) / 2, y: v.top + (r.y0 + r.y1) / 2, w: Math.min(360, r.x1 - r.x0 + 30), h: Math.min(170, r.y1 - r.y0 + 30) }; }));
  flo(sentence(res));
  // every ship in time, and not by a lucky first plan: a second or later plan, or the tide board read before this plan's 10:00 hour was worked (PART-2-PLAN.md section 3)
  if (fresh) { if (res.onTime === 3 && (ST.tries.length >= 2 || ST.tideRead)) found(DISCOVERIES, 'cranes.bottleneck', { at: strip });
    if (ST.tries.length >= 2) { const a = pad(ST.tries[ST.tries.length - 2].plan), b = pad(plan); if (a.some((p, j) => p.A !== b[j].A || p.B !== b[j].B || p.C !== b[j].C)) found(DISCOVERIES, 'cranes.compare', { at: strip }); } }
  resultTray(); }
function viewHour(k) { const { plan, h } = ST.tries[ST.showing]; if (ST.viewing === k) { showResult(ST.showing); return; } ST.viewing = k; sound('flaps', { gain: 0.35 }); point(null); resWords.hidden = true; marks.hidden = true; marksT++;
  applyState(k, plan, plan[k]); drawStrip(strip, plan, h, true, (j) => viewHour(j)); flo([hourSay(simCranes(pad(plan)).hours[k])]); resultTray(); }
function resultTray() { const { res } = ST.tries[ST.showing]; const again = btn(W.again, 'cr-again', () => planAgain()), keep = btn(W.board, 'cr-keep', () => putOnBoard());
  const tries = ST.tries.length > 1 ? ST.tries.map((tr, j) => { const b = el('button', `btn cr-try${j === ST.showing ? ' on' : ''}`, `<span class="cr-mini">${tr.plan.map((p, k) => `<i>${frameSvg(tr.plan, k)}</i>`).join('')}</span><span>${esc(W.onTime(tr.res.onTime).replace(/\.$/, ''))}</span>`); b.type = 'button'; b.onclick = () => showResult(j); return b; }) : [];
  const box = el('div', 'cr-tries'); box.append(...tries); setTray([again, box, keep]); ST.goodNow = res.late.length === 0 && res.idle <= 1; markNext(); }
async function blink(fn) { fade.classList.add('on'); await wait(0.5); fn(); await wait(0.05); fade.classList.remove('on'); }
async function planAgain() { point(null); marksT++; resWords.hidden = true; marks.hidden = true; const last = ST.tries[ST.tries.length - 1];
  await blink(() => { hourRun++; ST.plan = []; ST.h = 0; ST.cur = { ...START }; ST.viewing = -1; ST.fast = true; ST.tideRead = false; ST.ring = 0; applyState(0, [], START); stripPale.hidden = false; drawStrip(stripPale, last.plan, last.h); stripNow(); });
  ST.step = 'plan'; flo([W.plan2]); planTray(); markNext(); }

// ---- the Port Board ------------------------------------------------------------------------------------------------------------------------------
async function putOnBoard() { if (ST.step !== 'result') return; C.moveOn++; const tr = ST.tries[ST.showing], { res } = tr; point(null); marksT++; resWords.hidden = true; marks.hidden = true;
  record.put('cranes', { plan: pad(tr.plan), first: record.get('cranes').first || { onTime: ST.tries[0].res.onTime, idle: ST.tries[0].res.idle, done: ST.tries[0].res.done }, last: { onTime: res.onTime, idle: res.idle, done: res.done }, tries: ST.tries.length });
  ST.step = 'board'; setTray([]); drawStrip(strip, tr.plan, tr.h); applyState(tr.h, tr.plan, tr.plan[tr.h - 1]); if (res.late.includes('star')) Wd.shipState('star', 'mud');
  Wd.pinPapers(); Wd.port.board.set([]); Wd.lofty.ask(true); spyShow('board'); flo(res.late.length ? [W.onBoardLate] : [W.onBoard]);
  // the flaps clatter and the plan appears row by row; the three lists fall away; the agents turn to look and give their notes; Lofty lowers its flag
  const rows = pad(tr.plan); for (let k = 1; k <= 6; k++) { Wd.boardRows(rows.slice(0, k)); sound('flaps', { gain: 0.5 }); await wait(0.28); }
  await Wd.dropPapers(1.4); for (const [a, v] of [[Wd.beacon, 'beacon'], [Wd.tally, 'tally'], [Wd.rumble, 'rumble']]) { a.rotation.y += 0.9; sound(v, { gain: 0.6 }); a.face('happy'); if (a.nod) a.nod(); await wait(0.45); }
  Wd.lofty.ask(false); sound('lofty', { gain: 0.6 }); Wd.atlas.face('proud'); jingle();
  ST.step = 'end';
  try { if (FRAMED && NEXT) window.parent.postMessage({ smartPort: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  const last = btn(NEXT || W.play, 'cr-last', () => { C.moveOn++; if (NEXT) { try { window.parent.postMessage({ smartPort: 'next', part: PART }, '*'); } catch (e) { /* nothing */ } } else location.href = location.pathname; });
  setTray([last]); markNext(); }

// ---- the one next press (BRIEF.md "The next press, step by step") ---------------------------------------------------------------------------
function markNext() { for (const e of document.querySelectorAll('.cr-next')) e.classList.remove('cr-next'); const tray = $('tray'); let n = null;
  if (ST.step === 'plan' && !ST.running && !instructOn()) { const before = ST.h === 0 && ST.tries.length === 0 && !ST.anyMoved;
    if (before && ST.cards.size < 3) n = !ST.cards.has('tide') ? things.tide : !ST.cards.has('sign') ? things.sign : things.bufAB; else n = tray.querySelector('.cr-work'); }
  if (ST.step === 'result') n = tray.querySelector(ST.goodNow ? '.cr-keep' : '.cr-again');
  if (ST.step === 'end') n = tray.querySelector('.cr-last');
  if (n) n.classList.add('cr-next'); }

// ---- every picture: the overlays follow the 3D picture ---------------------------------------------------------------------------------------------
const setXY = (e, x, y) => { e.style.left = `${Math.round(x)}px`; e.style.top = `${Math.round(y)}px`; };
function box(e, R, pad = 8, min = 60) { let w = R.x1 - R.x0 + pad * 2, h = R.y1 - R.y0 + pad * 2; const cx = (R.x0 + R.x1) / 2, cy = (R.y0 + R.y1) / 2; w = Math.max(min, w); h = Math.max(min, h); setXY(e, cx - w / 2, cy - h / 2); e.style.width = `${Math.round(w)}px`; e.style.height = `${Math.round(h)}px`; }
// the ring: a pale track and a white line that grows clockwise from the top of the clock
let ringKey = ''; function drawRing(R) { const w = Math.round(R.x1 - R.x0) + 12, h = Math.round(R.y1 - R.y0) + 12, key = `${w}x${h}`; setXY(clockRing, (R.x0 + R.x1) / 2 - w / 2, (R.y0 + R.y1) / 2 - h / 2);
  if (key !== ringKey) { ringKey = key; const r = 14, a = 4, x = w - a, y = h - a, d = `M${w / 2} ${a}H${x - r}A${r} ${r} 0 0 1 ${x} ${a + r}V${y - r}A${r} ${r} 0 0 1 ${x - r} ${y}H${a + r}A${r} ${r} 0 0 1 ${a} ${y - r}V${a + r}A${r} ${r} 0 0 1 ${a + r} ${a}Z`;
    clockRing.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path class="u" d="${d}"/><path class="t" d="${d}"/><path class="e" d="${d}" pathLength="100"/><path class="f" d="${d}" pathLength="100"/></svg>`; }
  for (const p of clockRing.querySelectorAll('.e, .f')) p.style.strokeDasharray = `${(ST.ring * 100).toFixed(1)} 200`; }
function layout() { requestAnimationFrame(layout); ringFrame(); const vw = view.clientWidth, vh = view.clientHeight, tryPage = document.body.dataset.instruct === 'try' && ST.tryPage;
  const showPlan = (ST.step === 'plan' && !ST.running) || tryPage;
  for (const L of ['A', 'B', 'C']) { const r = rings[L], show = showPlan && (tryPage ? L !== 'C' : canMove(L) || drag); r.hidden = !(show && (canMove(L) || (drag && drag.L === L))); if (!r.hidden) { const [x, y] = Wd.cabXY(L); setXY(r, x - 36, y - 36); r.classList.toggle('held', ST.chosen === L); } }
  const L = ST.chosen; const can = L ? reach(L) : [];
  for (const P of PLACE_LIST) { const p = plates[P]; p.hidden = !(showPlan && L && can.includes(P)); if (!p.hidden) { const [x, y] = Wd.placeXY(P); setXY(p, x - 30, y - 30); } }
  const thingsOn = ['plan', 'hour'].includes(ST.step) && !tryPage || (ST.step === 'plan');
  things.tide.hidden = !thingsOn; if (!things.tide.hidden) box(things.tide, Wd.rectOf(Wd.TB.group), 6);
  things.sign.hidden = !thingsOn; if (!things.sign.hidden) box(things.sign, Wd.rectOf(Wd.signMesh), 6);
  things.bufAB.hidden = !thingsOn; if (!things.bufAB.hidden) box(things.bufAB, Wd.rectOf(Wd.buffers.A.east), 10, 60);
  things.bufBC.hidden = !thingsOn; if (!things.bufBC.hidden) box(things.bufBC, Wd.rectOf(Wd.buffers.B.east), 10, 60);
  clockRing.hidden = !ringOn(); clockRing.classList.toggle('paused', ST.paused); if (!clockRing.hidden) drawRing(Wd.rectOf(Wd.clockMesh));
  // the strips along the top, starting 80 pixels from the left so that the round map button stays clear
  setXY(stripPale, 80, 6); setXY(strip, 80, stripPale.hidden ? 6 : 6 + 92);
  // the agents' lists beside the spyglass; Lofty's bubble under the spyglass; the muddle's words over the rail
  setXY(lists, 84, 8);
  if (!bub.hidden) setXY(bub, vw - bub.offsetWidth - 16, 252);
  if (!muddleWords.hidden) { const [x, y] = Wd.toView([0, 9.5, RAIL_Z]); setXY(muddleWords, x - muddleWords.offsetWidth / 2, y - muddleWords.offsetHeight / 2); }
  // the card at the bottom middle of the picture, over the apron, under the squares and the cabs
  // (handover pass: at 0.47 of the height the card lay over the tide board and the buffers, which are targets; it now sits at the foot of
  //  the picture, clear of the discovery slip at the bottom left)
  setXY(card, Math.max((vw - card.offsetWidth) / 2, 470), vh - card.offsetHeight - 16);
  if (!resWords.hidden) { const ls = resWords.querySelectorAll('.cr-line'); const bx = { star: BERTHS.East.x, otter: BERTHS.Middle.x, puffin: BERTHS.West.x };
    resWords.style.left = '0px'; resWords.style.top = '0px';
    // (handover pass: a ship's line never rises into the strip, or into the pale strip of the last plan above it)
    const stripFoot = (stripPale.hidden ? 6 : 6 + 92) + strip.offsetHeight + 8;
    ls.forEach((p) => { const k = p.dataset.ship; let x, y; if (k) { [x, y] = Wd.toView([bx[k], 11, QUAY_EDGE + 4]); y = Math.max(y - p.offsetHeight, stripFoot); } else { [x, y] = Wd.toView([11, 0.5, RAIL_Z - 4]); /* over the apron at the left, clear of Marla and Finn (PROUD-PLAN item 5) */ } p.style.left = `${Math.round(Math.max(8, Math.min(vw - p.offsetWidth - 8, x - p.offsetWidth / 2)))}px`; p.style.top = `${Math.round(y)}px`; }); }
  // (handover pass: the marks keep clear of the discovery slip at the bottom left)
  if (!marks.hidden) setXY(marks, Math.max((vw - marks.offsetWidth) / 2, 470), vh - marks.offsetHeight - 16); }
requestAnimationFrame(layout);

// ---- the muddle: what happened when each agent booked the cranes alone (a fixed scene of 8 seconds, not a result of the numbers) ----------------
async function muddleOnce(me) { const ok = () => me === ST.muddle; applyState(0, [], START); muddleWords.hidden = true; bub.hidden = true; Wd.lofty.ask(false); Wd.lofty.face('happy');
  const B = Wd.CR.B, roll = async (x, sec) => { const x0 = B.x; sound('crane', { gain: 0.35 }); await tw(sec, (k) => { if (ok()) B.place(x0 + (x - x0) * (k * k * (3 - 2 * k))); }); };
  // 10:00: crane B rolls towards the East berth, stops, rolls back, stops, and goes again; crane A waits behind it; crane C is being oiled
  await roll(PX.M2 + 9, 1.2); if (!ok()) return; await wait(0.35); if (!ok()) return; await roll(PX.M2 + 1, 1.0); if (!ok()) return; await wait(0.35); if (!ok()) return;
  const tideA = tw(4, (q) => { if (ok()) Wd.setTideAt(10 + q * 0.5); });
  await roll(PX.M2 + 8, 1.1); if (!ok()) return; await Wd.setClock(11, true, 0.35); if (!ok()) return;
  // 11:00: crane C lifts one load from Northern Star, and crane B goes on dithering
  const c = Wd.lift('C', 'star', 3.2, ok); await roll(PX.M2 + 2, 1.2); if (!ok()) return; await wait(0.3); if (!ok()) return; await roll(PX.M2 + 7, 1.2); if (!ok()) return; await c; if (!ok()) return; await tideA;
  muddleEnd(); }
// the muddle's last picture: 12:00, Lofty's flag up, everything stopped, the white words over the rail and Lofty's bubble
function muddleEnd() { Wd.setClock(12); Wd.CR.B.place(PX.M2 + 7); Wd.CR.A.place(PX.M1); Wd.CR.C.place(PX.E2); Wd.resetHoists(); Wd.setLoads('star', FULL.star - 1); Wd.setTideAt(11);
  Wd.lofty.ask(true); Wd.lofty.face('wonder'); sound('lofty', { gain: 0.5 }); muddleWords.textContent = W.muddle; muddleWords.hidden = false; bub.textContent = W.lofty; bub.hidden = false; spyShow('lofty'); }
async function muddleLoop() { const me = ++ST.muddle; spyShow('lofty'); while (me === ST.muddle) { await muddleOnce(me); if (me !== ST.muddle) break; await wait(2); } }
const muddleStop = () => { ST.muddle++; };

// ---- the instruction pages ---------------------------------------------------------------------------------------------------------------------------
const ringOf = (e, pad = 12) => () => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width + pad * 2, h: r.height + pad * 2 }; };
const pageBtn = (l, c, f) => { const b = btn(l, c, f); b.addEventListener('click', () => { C.pages++; }); return b; };
const run1 = [
  { say: [W.told1], show: () => { lists.hidden = false; spyShow('board'); Wd.pinPapers(); point([...lists.querySelectorAll('.cr-list')]); }, hide: () => point(null) },
  { say: [W.told2], show: () => { lists.hidden = false; muddleLoop(); }, hide: () => { muddleStop(); } },
  { say: [W.told3], show: () => { lists.hidden = false; muddleStop(); muddleEnd(); }, hide: () => {} },
];
const run2 = [
  { say: [W.plan1], show: () => { ST.tryPage = false; point([ringOf(things.tide, 6), ringOf(things.sign, 6), ringOf(things.bufAB, 4)]); }, hide: () => point(null) },
  { say: [W.plan2], show: () => { ST.tryPage = true; }, hide: () => { ST.tryPage = false; ST.chosen = null; Wd.showDash(null); }, tryIt: { ready: () => ST.triedMove, showMe: () => showMe() } },
];
// "Show me": the drawn pointer drags crane A one square towards the West berth and back, which shows the action and gives no plan away
function showMe() { const cabAt = (x) => { const [cx, cy] = Wd.cabXY('A'), v = view.getBoundingClientRect(), [px] = Wd.toView([x, 14.4, RAIL_Z + 4.2]), [ax] = Wd.toView([Wd.CR.A.x, 14.4, RAIL_Z + 4.2]); return { x: v.left + cx + (px - ax), y: v.top + cy }; };
  const from = PX[ST.cur.A], to = PX.W2;
  return ghost([{ at: () => cabAt(from), ms: 700, press: true, then: () => { ST.demo = true; Wd.showDash(to); } },
    { at: () => cabAt(to), ms: 900, then: () => { Wd.rollTo('A', to, 0.5); }, after: 700 },
    { at: () => cabAt(from), ms: 900, then: () => { Wd.rollTo('A', from, 0.5); Wd.showDash(null); }, after: 500 }]).then(() => { ST.demo = false; Wd.showDash(null); Wd.CR.A.place(PX[ST.cur.A]); }); }
async function runPages1(from = 0) { ST.step = 'open'; const r = await pages(run1.slice(from), { say: (ps) => flo(ps), tray: setTray, button: pageBtn, seen: 'smartport.cranes.told', words: INSTRUCT_WORDS, last: W.start });
  if (r === 'cancelled') return; muddleStop(); lists.hidden = true; bub.hidden = true; muddleWords.hidden = true; spyShow(null);
  await blink(() => { applyState(0, [], START); Wd.port.board.set([]); });
  return runPages2(0); }
async function runPages2(from = 0) { ST.step = 'plan'; ST.h = 0; ST.plan = []; ST.cur = { ...START }; stripNow(); planTray(); flo([W.plan1]);
  const r = await pages(run2.slice(from), { say: (ps) => flo(ps), tray: setTray, button: pageBtn, seen: 'smartport.cranes.told2', words: INSTRUCT_WORDS, last: INSTRUCT_WORDS.next });
  ST.demo = false; ST.tryPage = false; if (r === 'cancelled') return; toPlan(); }
function toPlan() { C.leftPages = performance.now(); ST.step = 'plan'; ST.chosen = null; Wd.showDash(null); flo([W.plan1]); planTray(); stripNow(); markNext(); }

// ---- addresses for single pictures (?at=) and the start ----------------------------------------------------------------------------------------------
const SAMPLE1 = [{ A: 'M1', B: 'M2', C: 'E2' }, { A: 'M1', B: 'M2', C: 'E2' }, { A: 'M1', B: 'E1', C: 'E2' }, { A: 'M1', B: 'E1', C: 'E2' }, { A: 'W1', B: 'E1', C: 'E2' }, { A: 'W1', B: 'E1', C: 'E2' }];
const SAMPLE2 = [{ A: 'M1', B: 'E1', C: 'E2' }, { A: 'M1', B: 'E1', C: 'E2' }, { A: 'M1', B: 'E1', C: 'E2' }, { A: 'W1', B: 'M2', C: 'E2' }, { A: 'W1', B: 'M2', C: 'E2' }, { A: 'W1', B: 'M2', C: 'E2' }];
// plays hours at once, as if worked (for ?at= only)
function instant(list, upto = list.length) { for (let k = 0; k < upto; k++) { ST.plan.push({ ...list[k] }); ST.h++; if (allSailed(ST.plan, ST.h)) break; } ST.cur = { ...ST.plan[ST.plan.length - 1] }; applyState(ST.h, ST.plan, ST.cur); stripNow(); }
async function go() { applyState(0, [], START); stripNow(); await wait(0.3);
  if (!AT) return runPages1(0);
  if (AT === 'lists' || AT === 'muddle' || AT === 'told3') return runPages1({ lists: 0, muddle: 1, told3: 2 }[AT]);
  if (AT === 'plan1' || AT === 'plan2') return runPages2({ plan1: 0, plan2: 1 }[AT]);
  toPlan();
  if (AT === 'plan10') return;
  if (AT === 'card') { openCard('tide'); return; }
  if (AT === 'hour') { workHour(); return; }
  if (AT === 'clock' || AT === 'soon') { ST.ringHeld = true; ST.ring = AT === 'soon' ? 0.9 : 0.5; clockRing.classList.toggle('held', AT === 'soon'); instant(SAMPLE1, 2); flo([hourSay(simCranes(pad(ST.plan)).hours[1])]); planTray(); markNext(); return; }   /* 12:00 with the ring half full, standing still (test picture T8); ?at=soon is the same in the last seconds, at the beat's widest */
  if (AT === 'lowwater') { ST.ringHeld = true; instant(SAMPLE1, 4); planTray(); flo([hourSay(simCranes(pad(ST.plan)).hours[3]), W.low(leftAfter(ST.plan, 4).star)]); markNext(); return; }
  if (AT === 'result' || AT === 'again') { instant(SAMPLE1); finishPlan(); if (AT === 'again') await planAgain(); return; }
  if (AT === 'result2') { instant(SAMPLE1); finishPlan(); ST.plan = []; ST.h = 0; instant(SAMPLE2); finishPlan(); return; }   /* the second result with both tries (for checking; final-check repair 17 Dec 2026) */
  if (AT === 'board' || AT === 'end') { instant(SAMPLE1); finishPlan(); ST.plan = []; ST.h = 0; instant(SAMPLE2); finishPlan(); await putOnBoard(); return; }
  runPages1(0); }
// for the play script: where each target is on the page now
const ctr = (e) => { if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); return r.width ? [r.left + r.width / 2, r.top + r.height / 2] : null; };
window.port.targets = { ring: (L) => ctr(rings[L]), plate: (P) => ctr(plates[P]), thing: (k) => ctr(things[k]), pause: () => ctr(document.querySelector('#tray .cr-pause')), frame: (k) => ctr(strip.querySelector(`[data-frame="${k}"]`)),
  cab: (L) => { const [x, y] = Wd.cabXY(L), v = view.getBoundingClientRect(); return [v.left + x, v.top + y]; },
  railAt: (P) => { const [x] = Wd.toView([PX[P], 14.4, RAIL_Z + 4.2]), [, y] = Wd.cabXY('A'), v = view.getBoundingClientRect(); return [v.left + x, v.top + y]; } };
window.port.result = () => (ST.tries.length && ST.showing >= 0 ? { ...ST.tries[ST.showing].res, say: floNow.join(' '), lines: [...resWords.querySelectorAll('.cr-line')].map((p) => p.textContent) } : null);
window.port.overlaps = () => { const R = {}; const add = (k, e) => { if (e && !e.hidden && e.offsetParent !== null) { const r = e.getBoundingClientRect(); if (r.width) R[k] = r; } };
  add('strip', strip.children.length ? strip : null); add('stripPale', stripPale); add('spy', spy.el.style.display === 'none' ? null : spy.el); add('card', card); add('lists', lists); add('bub', bub); add('marks', marks); add('clock', clockRing);
  for (const L of ['A', 'B', 'C']) add(`ring${L}`, rings[L]); for (const P of PLACE_LIST) add(`plate${P}`, plates[P]); for (const k of Object.keys(things)) add(k, things[k]);
  resWords.querySelectorAll('.cr-line').forEach((p, i) => { if (!resWords.hidden) add(`line${i}`, p); });
  const out = []; const ks = Object.keys(R); for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const a = R[ks[i]], c = R[ks[j]]; if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1) out.push(`${ks[i]} overlaps ${ks[j]}`); }
  const vr = view.getBoundingClientRect(); for (const k of ks) { const a = R[k]; if (a.left < vr.left - 1 || a.right > vr.right + 1 || a.top < vr.top - 1 || a.bottom > vr.bottom + 1) out.push(`${k} is cut by the edge`); }
  return { out }; };
window.port.sizes = () => { const h = (o) => { const R = Wd.rectOf(o); return Math.round(R.y1 - R.y0); }; return { craneA: h(Wd.CR.A.group), craneB: h(Wd.CR.B.group), craneC: h(Wd.CR.C.group), marla: h(Wd.marla), finn: h(Wd.finn), jonah: h(Wd.jonah), lofty: h(Wd.lofty) }; };
window.port.world = Wd;
window.port.end = () => { if (ST.tries.length) putOnBoard(); };
go();
