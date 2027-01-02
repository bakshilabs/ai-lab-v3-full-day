// Port Rush, level 5 of Smart Port and its final challenge (levels/5-port-rush/BRIEF.md), built on the shared port (../../port/) and the level kit.
// The whole team works by itself through a hard evening. The child sets six switches to "Agents decide" or "Ask me first", lets the port run
// for three hours (18 seconds each, 9 on a repeat), answers the questions that arrive by canister, and reads the evening's result: when the
// medicine reached the hospital, what went wrong, how many boxes moved, and how often the port waited. Every sentence comes from the brief or
// ../../WORDS-WRITTEN.md through words.js; the missing ones are listed in ../../game/NEW-WORDS.md. What happens is decided by port/sim.js rush().
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, wait, view, SPEED, THREE, glide } from '../../../level-kit/stage.js';
import { chime, jingle } from '../../../level-kit/sound.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { speakable } from '../../../explorer/speak.js';   // a switch's card and an agent's question can be read aloud
import { DISCOVERIES, INSTRUCT_WORDS } from '../../port/discoveries.js';
import * as record from '../../port/record.js';
import { alive } from '../../port/alive.js';
import { clickSetup } from '../../port/click.js';
import { sound, ambience } from '../../port/port-sound.js';
import { spyglass } from '../../port/tube.js';
import { heldBreath, follow, bright, music } from '../../port/tune.js';   // this also gives the level's own speed to the shared pieces of ../../../engage/
import { reduced, run as over } from '../../../engage/base.js';
import { chord, sfx } from '../../../engage/sound.js';
import { wave } from '../../../engage/wave.js';
import { TRIM } from '../../port/agents.js';
import { rush, RUSH } from '../../port/sim.js';
import { makeWorld, EV_MIN, WORK as WORK0 } from './scene.js';
import { KINDS, ENDS, NAME, Q, NOTE, W, NEXT_OF, lines, marks, florence, between, endFlorence, marlaEnd } from './words.js';

const PART = '5-port-rush', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 10, town: 'Smart Port', level: 'Port Rush', label: '' });
const EVENTS = RUSH.events, HOUR_S = 18;
const kindOf = (id) => EVENTS.find((e) => e.id === id).kind, agentOf = (id) => EVENTS.find((e) => e.id === id).agent;

// ---- the state ----------------------------------------------------------------------------------------------------------------------------------
const ST = { step: 'pages', sw: { 1: null, 2: null, 3: null, 4: null, 5: null, 6: null }, cardKind: null, cardSeen: false, demo: false, heldDone: false,
  min: 0, running: false, paused: false, q: null, ev: null, answers: {}, plan: {}, done: new Set(), cans: [], shots: {}, spyUntil: 0, medUntil: 0, spyView: null, medShown: false,
  tries: [], showing: -1, fast: false, shiftNo: 0, hourAsked: 0, hourAlone: 0, inspected: new Set(), kept: null };
const C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null, leftPages: null };
const firstAct = () => { if (C.firstAction === null && C.leftPages !== null) C.firstAction = Math.round((performance.now() - C.leftPages) / 100) / 10; };

// ---- the world --------------------------------------------------------------------------------------------------------------------------------------
const flagRec = record.get('flag');
const Wd = makeWorld({ flag: flagRec.flag });
// ?face=key,agent,dy,dist,up,fov tries a view of an agent's face from the front in the spyglass, as in ?at=spy&k=e5&face=e5,lofty,1.9,3,0.3,18 (for checking only; PROUD-PLAN round 4)
for (const t of QS.getAll('face')) { const [k, who, ...v] = t.split(','), q = v.map(Number); if (Wd.AG[who] && q.length === 4 && q.every(Number.isFinite)) Wd.FACES[k] = () => Wd.front(Wd.AG[who], ...q); }
// in this level the cranes' booms are open frames of four rails, so that the port shows through them in the working view (PROUD-PLAN round 4 item 8);
// the shared port is not changed, so the map and the other levels keep their solid booms
for (const L of ['A', 'B', 'C']) { const bm = Wd.port.cranes[L].boom, g0 = bm.children[0], P = g0.geometry.parameters; g0.visible = false;
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, P.depth), g0.material); r.position.set(sx * (P.width / 2 - 0.11), sy * (P.height / 2 - 0.11), g0.position.z); r.castShadow = true; bm.add(r); } }
{ const v = (QS.get('cam') || '').split(',').map(Number); if (v.length >= 6) { Wd.s.eye = v.slice(0, 3); Wd.s.at = v.slice(3, 6); if (v[6]) Wd.s.fov = v[6]; } }   // ?cam=ex,ey,ez,ax,ay,az,fov tries another camera, for checking only
const WORK = { eye: [...WORK0.eye], at: [...WORK0.at], fov: WORK0.fov };
{ const v = (QS.get('work') || '').split(',').map(Number); if (v.length >= 6) { WORK.eye = v.slice(0, 3); WORK.at = v.slice(3, 6); if (v[6]) WORK.fov = v[6]; } }   // ?work=ex,ey,ez,ax,ay,az,fov tries another working view, for checking only
const ROOM = { eye: [...Wd.s.eye], at: [...Wd.s.at], fov: Wd.s.fov };
// the camera between the room (CAM) and the glass (WORK): a glide in play, at once for single pictures (?at=)
const camTo = (v, sec) => { if (AT) { Wd.s.eye = [...v.eye]; Wd.s.at = [...v.at]; Wd.s.fov = v.fov; } else glide(v, sec); };
setScene(Wd.s); start(); ambience(19);
const life = alive(Wd.s, { port: Wd.port, things: Wd.cast, holding: () => false });
Wd.extra.push((t) => life.tick(t));
const layer = document.createElement('div'); layer.id = 'pr'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const button = (cls, html, label, fn, into = layer) => { const b = el('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.addEventListener('click', (e) => { e.stopPropagation(); fn(e); }); into.append(b); return b; };
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.map, label: W.map, buttonClass: 'btn', map: () => { location.href = '../../game/index.html'; } });
glass(DISCOVERIES, { slip: 'top' });
clickSetup({ level: 'rush', press: '.pr-pic, .pr-end, .pr-cap, .pr-ans, .pr-shot, .pr-try, .pr-go, .pr-pause', next: '.pr-next', title: 'Port Rush', small: 'Smart Port', lures: false });
let floNow = []; const flo = (l) => { floNow = [].concat(l).filter(Boolean); says(floNow); };
life.label($('say'));
const instr = () => document.body.dataset.instruct || '';
window.port = { world: Wd, get step() { return ST.step; }, record: () => record.get('rush'), counts: C, state: ST, part: PART, targets: {} };
Wd.sounds(true);

// ---- pictures for the six kinds of thing (the same picture on a switch and on the canisters of its kind) -----------------------------------
const PIC = {
  1: '<svg viewBox="0 0 64 48"><rect x="4" y="14" width="34" height="20" rx="2" fill="#2c5aa8"/><path d="M38 20h10l8 8v6H38z" fill="#1f7f86"/><circle cx="14" cy="37" r="5" fill="#2a2b30"/><circle cx="46" cy="37" r="5" fill="#2a2b30"/><circle cx="50" cy="11" r="9" fill="#fff" stroke="#1f2a44" stroke-width="2.5"/><path d="M50 5v6h4" stroke="#1f2a44" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>',
  2: '<svg viewBox="0 0 64 48"><rect x="3" y="22" width="24" height="16" rx="1.5" fill="#ec6a52"/><rect x="37" y="22" width="24" height="16" rx="1.5" fill="#1f9a96"/><path d="M14 16c6-10 30-10 36 0" stroke="#1f2a44" stroke-width="3" fill="none"/><path d="M46 11l5 6-8 1z" fill="#1f2a44"/><path d="M50 44c-6 6-30 6-36 0" stroke="#1f2a44" stroke-width="3" fill="none" transform="translate(0 -2)"/></svg>',
  3: '<svg viewBox="0 0 64 48"><path d="M16 4h28l6 6v34H16z" fill="#f7f1e2" stroke="#1f2a44" stroke-width="2.5"/><ellipse cx="33" cy="26" rx="12" ry="9" fill="#9fb3c8" opacity=".8"/><path d="M28 21c0-6 10-6 10 0 0 4-5 4-5 8" stroke="#1f2a44" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="33" cy="35" r="2" fill="#1f2a44"/></svg>',
  4: '<svg viewBox="0 0 64 48"><path d="M30 44V18" stroke="#1f2a44" stroke-width="3"/><path d="M30 18l-12-6M30 18l12-6M30 18v-12" stroke="#1f2a44" stroke-width="2.5"/><circle cx="16" cy="11" r="5" fill="#ec7a2c"/><circle cx="44" cy="11" r="5" fill="#ec7a2c"/><circle cx="30" cy="5" r="4" fill="#ec7a2c"/><path d="M44 28h16M40 35h18M46 42h12" stroke="#5f86b8" stroke-width="3" stroke-linecap="round"/></svg>',
  5: '<svg viewBox="0 0 64 48"><rect x="8" y="16" width="38" height="26" rx="2" fill="#7f5ac2"/><rect x="23" y="20" width="8" height="18" fill="#fff"/><rect x="18" y="25" width="18" height="8" fill="#fff"/><rect x="24" y="21" width="6" height="16" fill="#2f6fd0"/><rect x="19" y="26" width="16" height="6" fill="#2f6fd0"/><path d="M54 40V10M47 17l7-8 7 8" stroke="#1f2a44" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  6: '<svg viewBox="0 0 64 48"><path d="M4 32h46l-6 10H10z" fill="#d9573e"/><rect x="10" y="24" width="10" height="8" fill="#f4f2ec"/><rect x="24" y="26" width="10" height="6" fill="#2c5aa8"/><path d="M52 44V6h-16M52 10l-14 12" stroke="#ec6a52" stroke-width="3" fill="none"/><path d="M38 6v12" stroke="#2a2b30" stroke-width="1.5"/><rect x="34" y="18" width="8" height="5" fill="#3a3f48"/></svg>',
};

// ---- the board of six switches, on the desk at the bottom left -----------------------------------------------------------------------------
const board = el('div', 'pr-board'); layer.append(board);
const SW = {};
for (let k = 1; k <= 6; k++) { const cell = el('div', 'pr-sw'); cell.dataset.k = k; board.append(cell);
  const top = el('div', 'pr-swtop'); cell.append(top);
  const pic = button('pr-pic', PIC[k], KINDS[k].switch, () => picClick(k), top); pic.dataset.k = k;
  top.append(el('p', 'pr-swtext', esc(KINDS[k].switch)));
  const rock = el('div', 'pr-rocker'); cell.append(rock); const bar = el('i', 'pr-bar'); rock.append(bar);
  const state = el('p', 'pr-state'); cell.append(state);
  const ends = {}; for (const end of ['agents', 'ask']) { ends[end] = button(`pr-end pr-${end}`, `<span>${esc(ENDS[end])}</span>`, ENDS[end], () => endClick(k, end), rock); ends[end].dataset.k = k; ends[end].dataset.end = end; }
  SW[k] = { cell, pic, rock, bar, ends, state }; }
const mugOnBoard = el('i', 'pr-mug'); mugOnBoard.innerHTML = '<svg viewBox="0 0 40 40"><path d="M8 10h20v22a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" fill="#f2ece0" stroke="#1f2a44" stroke-width="2"/><path d="M28 15h3a5 5 0 0 1 0 10h-3" stroke="#1f2a44" stroke-width="2.5" fill="none"/><path d="M14 4c-2 2 2 3 0 5M20 4c-2 2 2 3 0 5" stroke="#9aa7b8" stroke-width="2" fill="none"/></svg>'; mugOnBoard.hidden = true; board.append(mugOnBoard);
// the card behind a switch's picture: one sentence about what the agents would do alone
const swCard = el('div', 'pr-swcard'); swCard.hidden = true; layer.append(swCard);
function drawSwitch(k, tilt = null) { const v = tilt ?? ST.sw[k], s = SW[k]; s.rock.dataset.v = v || 'level'; s.state.textContent = ST.sw[k] ? ENDS[ST.sw[k]] : ''; for (const end of ['agents', 'ask']) s.ends[end].classList.toggle('on', v === end); }
const canSetNow = () => ['board', 'between'].includes(ST.step) || (ST.step === 'pages' && instr() === 'try' && ST.tryPage === 3);
function picClick(k) { if (instr() === 'on' || (instr() === 'try' && ST.tryPage !== 2)) return;
  if (ST.cardKind === k) { closeSwCard(); return; } openSwCard(k); if (!ST.demo) { ST.cardSeen = true; firstAct(); } sound('tick', { gain: 0.3 }); }
function openSwCard(k) { ST.cardKind = k; swCard.innerHTML = `<i class="pr-swcardpic">${PIC[k]}</i><p>${esc(KINDS[k].alone)}</p>`; swCard.hidden = false; speakable(swCard); for (let j = 1; j <= 6; j++) SW[j].pic.classList.toggle('open', j === k); }
function closeSwCard() { ST.cardKind = null; swCard.hidden = true; for (let j = 1; j <= 6; j++) SW[j].pic.classList.remove('open'); }
function endClick(k, end) { if (!canSetNow()) { sound('tick', { gain: 0.15 }); return; } closeSwCard();
  if (ST.sw[k] !== end) { ST.sw[k] = end; C.decisions++; firstAct(); } sound('lever', { gain: 0.7 }); drawSwitch(k);
  if (ST.step === 'board') boardSay(); markNext(); }
const allSet = () => [1, 2, 3, 4, 5, 6].every((k) => ST.sw[k]);

// ---- the tower's own instruments: the digital clock on the window frame and the wind gauge ---------------------------------------------------
const instrEl = el('div', 'pr-instr'); layer.append(instrEl);
const clockEl = el('div', 'pr-clock'); instrEl.append(clockEl);
const gauge = el('div', 'pr-gauge', '<div class="pr-cups"><i></i><i></i><i></i></div><p class="pr-windw pr-white"></p>'); instrEl.append(gauge);   /* the three cups and one white phrase, no box (PROUD-PLAN round 2 item 5) */
const cups = gauge.querySelector('.pr-cups'), windEl = gauge.querySelector('.pr-windw'); let cupA = 0; windEl.textContent = W.wind(12);
const windAt = (m) => Math.round(m < 120 ? 12 + m * 0.15 : m < 135 ? 30 + (m - 120) : m < 150 ? 45 : 45 - (m - 150) * 0.3);
const hhmm = (m) => { const t = 17 * 60 + 30 + Math.floor(m); return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };

// ---- the rack of canisters along the bottom of the window ----------------------------------------------------------------------------------
const rack = el('div', 'pr-rack'); layer.append(rack); const slots = el('div', 'pr-slots'); rack.append(slots);
for (let i = 0; i < 8; i++) slots.append(el('div', 'pr-slot'));
const medWords = el('p', 'pr-med pr-white'); medWords.hidden = true; layer.append(medWords);
function addCanister(id, asked, quick = false) { const slot = slots.children[ST.cans.length]; const k = kindOf(id);
  const c = el('div', `pr-can${asked ? ' ask' : ''}${quick ? '' : ' fly'}`); c.innerHTML = `<i class="pr-glass"><i class="pr-light"></i><i class="pr-kind">${PIC[k]}</i></i>${asked ? '<i class="pr-flag"></i>' : ''}`;
  const cap = button('pr-cap', '', '', () => capClick(id), c); cap.dataset.id = id; slot.append(c);
  let note = null; if (!asked) { note = el('p', `pr-note${quick ? ' open' : ''}`, esc(NOTE[id])); slot.prepend(note); if (!quick) setTimeout(() => note.classList.add('open'), 500 / SPEED); }
  ST.cans.push({ id, asked, el: c, cap, note }); if (!quick) { sound('tubeIn', { gain: 0.9 }); if (asked) setTimeout(() => sound('bell', { gain: 0.6 }), 300); } return c; }
function clearRack() { for (const s of slots.children) s.replaceChildren(); ST.cans = []; }
// the two pale sample canisters for the held sentence
function samples(on) { for (const e of rack.querySelectorAll('.pr-sample')) e.remove(); if (!on) return [];
  return [true, false].map((ask, i) => { const c = el('div', `pr-can pr-sample${ask ? ' ask' : ''}`); c.innerHTML = `<i class="pr-glass"><i class="pr-light"></i></i>${ask ? '<i class="pr-flag"></i>' : ''}`; slots.children[i].append(c); return c; }); }

// ---- the spyglass at the top right, and the pictures behind each event ---------------------------------------------------------------------------
const spy = spyglass({ size: 220, right: 16, top: 12, into: view }); spy.el.classList.add('pr-spy'); Wd.extra.push(() => spy.render());
// SP-3: how wide the round picture is. It is twice its size while the hospital's windows light, and 220 pixels at every other time
const SPY = 220; let spySize = SPY, spyGoal = SPY, spyGrow = 0;
function sizeSpy(to, sec = 0.35) { spyGoal = to; const me = ++spyGrow, a = spySize; if (to > a) spy.renderer.setSize(to, to, false); if (reduced()) sec = 0.01; over(sec, (k) => { if (me !== spyGrow) return; spySize = Math.round(a + (to - a) * k * k * (3 - 2 * k)); spy.el.style.width = spy.el.style.height = `${spySize}px`; if (k >= 1 && to < a) spy.renderer.setSize(to, to, false); }); }
// twice its size, or as much as there is room for above the canisters and their notes
const spyBig = () => { const lt = layer.getBoundingClientRect(), x = lt.right - 16 - SPY * 2 - 12; let top = rack.offsetTop + 32; for (const e of rack.querySelectorAll('.pr-cap, .pr-flag, .pr-note')) { const isNote = e.classList.contains('pr-note'), q = e.getBoundingClientRect(), y = isNote ? e.parentNode.getBoundingClientRect().bottom - 82 - e.offsetHeight : q.top; if (q.right > x && (isNote || q.height > 2)) top = Math.min(top, y - lt.top); } return Math.min(SPY * 2, top - 12 - 14); };
let spyNow = null; function setSpy(key) { if (key === spyNow) return; if (spyNow === 'hospital') sizeSpy(SPY, key ? 0.35 : 0.01); spyNow = key; if (key === 'hospital') sizeSpy(spyBig()); if (!key) { spy.hide(); return; } spy.show(Wd.s.scene, (Wd.FACES[key] || Wd.VIEWS[key])()); }
let snapR = null; const SNAP_W = 480, SNAP_H = 270;
function snapshot(key, exact = false) { if (!snapR) { snapR = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); snapR.setPixelRatio(1); snapR.setSize(SNAP_W, SNAP_H, false); snapR.outputColorSpace = THREE.SRGBColorSpace; snapR.toneMapping = THREE.ACESFilmicToneMapping; snapR.shadowMap.enabled = true; }
  const v = Wd.VIEWS[key](), c = new THREE.PerspectiveCamera(exact ? v.fov : v.fov * 1.25, SNAP_W / SNAP_H, 0.05, 3000); c.position.set(...v.eye); c.lookAt(...v.at); c.updateMatrixWorld(); c.updateProjectionMatrix();
  snapR.render(Wd.s.scene, c); const img = document.createElement('canvas'); img.width = SNAP_W; img.height = SNAP_H; img.getContext('2d').drawImage(snapR.domElement, 0, 0); return img.toDataURL('image/jpeg', 0.86); }
// the moment each event's picture is taken (a few minutes after it, when what happened can be seen), and the hour's most telling moment
const SNAP_AT = { e1: 13, e2: 34, e3: 47, e4: 64, e5: 74, e6: 102, e7: 143, e8: 163 };
// the strip's three pictures, each at its own moment (PROUD-PLAN round 2 item 4): the dinners at 18:04 and the gust at 19:56 in their own views;
// the River Steps three minutes before the medicine reaches the hospital, in the old view, because the plan's view of Asha did not pass
const STRIP_VIEW = { dinners: ['dinners', true], steps: ['steps', false], gust: ['gust', true] };
const stripAt = () => { const T = medMin(); return [['dinners', 34], ...(T !== null ? [['steps', T - 3]] : []), ['gust', 146]]; };
const medMin = () => (ST.plan.medicine ? (([h, m]) => (h - 17) * 60 + m - 30)(ST.plan.medicine.split(':').map(Number)) : null);

// ---- the cards over the lower middle of the window: an agent's question, or the hand-off card behind a canister ------------------------------------
const qCard = el('div', 'pr-qcard'); qCard.hidden = true; layer.append(qCard);
const evCard = el('div', 'pr-evcard'); evCard.hidden = true; layer.append(evCard);
const face = (a) => `<i class="pr-face" style="--trim:${TRIM[a]}"><i class="pr-eyes"><i></i><i></i></i><i class="pr-mouth"></i></i>`;
function openQuestion(id) { const a = agentOf(id), q = Q[id]; ST.q = id; qCard.innerHTML = `<div class="pr-qhead">${face(a)}<b>${NAME[a]}</b></div><div class="pr-qbody"><p class="pr-qtext">${esc(q.ask)}</p><div class="pr-answers"></div></div>`;
  const box = qCard.querySelector('.pr-answers'); for (const [k, words] of Object.entries(q.answers)) { const b = button('pr-ans', esc(words), words, () => answer(id, k), box); b.dataset.ans = k; }
  qCard.hidden = false; speakable(qCard); Wd.flags(a); Wd.turnPeople(true); flo([q.ask]); markNext(); }
function answer(id, k) { if (ST.q !== id) return; C.decisions++; ST.answers[id] = k; ST.plan[id] = k; qCard.hidden = true; ST.q = null; Wd.flags(null); Wd.turnPeople(false); sound('stamp', { gain: 0.5 });
  if (id === 'e5' || id === 'e4') planMedicine(); ST.cans.find((c) => c.id === id).answer = k; flo([Q[id].answers[k]]); markNext(); }
function capClick(id) { if (instr()) return; if (ST.ev === id) { closeEv(); return; } openEv(id); }
function openEv(id, big = false) { const a = agentOf(id), c = ST.cans.find((x) => x.id === id) || ST.tries[ST.showing]?.cans.find((x) => x.id === id); if (!c) return; ST.ev = id; qCard.hidden = true;
  // (PROUD-PLAN round 4) the clock stands still while a card is open, so a card opened before its picture's minute (SNAP_AT) never got its picture and showed
  // an empty grey pane for as long as it was open. The picture is now taken at once, of the port as it will stand at that minute, and the port is put back.
  if (ST.step === 'hour' && !ST.shots[id] && ST.done.has(id) && SNAP_AT[id] && !ST.snapDone.has(id) && ST.q !== id) { Wd.setMin(SNAP_AT[id], ST.plan); ST.shots[id] = snapshot(id); ST.snapDone.add(id); Wd.setMin(ST.min, ST.plan); }
  const did = ST.shots[id] || (ST.tries[ST.showing] && ST.tries[ST.showing].shots[id]) || '';
  const nextWords = c.asked ? Q[id].answers[c.answer || RUSH.alone[kindOf(id)]] : NOTE[id];
  evCard.className = `pr-evcard${big ? ' big' : ''}`;
  evCard.innerHTML = `<section><h3>${esc(W.title.told(a))}</h3><div class="pr-pane pr-paper"><p>${esc(Q[id].told)}</p></div></section><i class="pr-arrow">→</i>`
    + `<section class="pr-didsec"><h3>${esc(W.title.did(a))}</h3><div class="pr-pane pr-did">${did ? `<img alt="" src="${did}"><i class="pr-veil"></i>` : ''}</div></section><i class="pr-arrow">→</i>`
    + `<section><h3>${esc(W.title.next(a, NEXT_OF[id]))}</h3><div class="pr-pane pr-paper"><p>${esc(nextWords)}</p></div></section>`;
  evCard.hidden = false; for (const x of ST.cans) x.cap.classList.toggle('open', x.id === id);
  if (['hour', 'between'].includes(ST.step) && !ST.demo) { ST.inspected.add(a); if (ST.inspected.size >= 2) found(DISCOVERIES, 'rush.inspect', { at: c.el }); }   // the canisters of two different agents in one shift (game/PART-2-PLAN.md section 3)
  sound('tubeOut', { gain: 0.4 }); markNext(); }
function closeEv() { ST.ev = null; evCard.hidden = true; for (const x of ST.cans) x.cap.classList.remove('open'); if (ST.q) qCard.hidden = false; markNext(); }

// ---- the result: three small pictures, four lines, two marks ---------------------------------------------------------------------------------------
const res = el('div', 'pr-res'); res.hidden = true; layer.append(res);
const prev = el('div', 'pr-prev'); prev.hidden = true; layer.append(prev);
const MARK = { g: '✓', f: '–', p: '✕' };
const STRIP = ['e2', 'e5', 'e7'];
function drawRes(tr, into, small = false) { const r = tr.r, L = lines(r), M = marks(r), wrongAt = { 0: r.wrong.includes('dinners'), 1: !r.onTime, 2: r.wrong.includes('wind') };
  into.innerHTML = `<div class="pr-strip">${STRIP.map((id, i) => `<button type="button" class="pr-shot${wrongAt[i] ? ' look' : ''}" data-i="${i}" aria-label="${esc(['17:30', '18:30', '19:30'][i])}"><img alt="" src="${tr.strip[i] || ''}"></button>`).join('')}</div>`
    + `<div class="pr-lines">${L.map((l, i) => `<p class="pr-white">${esc(l)}${i === 0 ? `<i class="pr-mark ${M[0].mark}" aria-label="${esc(M[0].text)}">${MARK[M[0].mark]}</i>` : i === 1 ? `<i class="pr-mark ${M[1].mark}" aria-label="${esc(M[1].text)}">${MARK[M[1].mark]}</i>` : ''}</p>`).join('')}</div>`;
  if (!small) into.querySelectorAll('.pr-shot').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); openEv(STRIP[+b.dataset.i], true); }));
  else into.querySelectorAll('.pr-shot').forEach((b) => { b.tabIndex = -1; b.disabled = true; }); }

// ---- the one next press (BRIEF.md "The next press, step by step") ------------------------------------------------------------------------------------
function markNext() { for (const e of document.querySelectorAll('.pr-next')) e.classList.remove('pr-next'); if (instr()) return; const tray = $('tray'); let n = null;
  if (ST.step === 'board' && allSet()) n = tray.querySelector('.pr-go');
  if (ST.step === 'between') n = tray.querySelector('.pr-go');
  if (ST.step === 'result') { const r = ST.tries[ST.showing]?.r; n = tray.querySelector(r && r.onTime && !r.wrong.length ? '.pr-keep' : '.pr-again'); }
  if (ST.step === 'end') n = tray.querySelector('.pr-last');
  if (n && !n.hidden) n.classList.add('pr-next'); }

// ---- the board step ------------------------------------------------------------------------------------------------------------------------------------
function boardSay() { if (allSet()) flo([W.set]); else flo([W.told3]); boardTray(); }
function boardTray() { const go = btn(W.start[0], 'pr-go', () => startShift()); go.hidden = !allSet(); setTray([go]); markNext(); }
function toBoard() { ST.step = 'board'; board.classList.remove('run'); res.hidden = true; prev.hidden = true; instrEl.hidden = false; rack.classList.remove('rolled'); closeEv(); point(null); medWords.hidden = true; for (let k = 1; k <= 6; k++) drawSwitch(k); boardSay(); }

// ---- running the shift ---------------------------------------------------------------------------------------------------------------------------------
function resetShift() { Wd.hospitalDark(); ST.min = 0; ST.answers = {}; ST.plan = {}; ST.done = new Set(); ST.inspected = new Set(); ST.shots = {}; ST.medShown = false; ST.q = null; clearRack(); closeEv(); qCard.hidden = true; medWords.hidden = true; Wd.flags(null); Wd.turnPeople(false); ST.spyUntil = 0; ST.medUntil = 0; ST.snapDone = new Set(); ST.stripShots = {}; Wd.setMin(0, ST.plan); }
async function startShift() { if (ST.step !== 'board' || !allSet()) return; firstAct(); ST.shiftNo++; ST.fast = ST.tries.length > 0; resetShift(); res.hidden = true; prev.hidden = true;
  if (!ST.heldDone) { ST.step = 'ready'; setTray([]); const sm = samples(true); point(sm, { pad: 8 }); await hold([W.held], { say: flo, tray: setTray, button: (l, c, f) => btn(l, c, () => { C.moveOn++; f(); }), words: INSTRUCT_WORDS }); point(null); samples(false); ST.heldDone = true; }
  runHour(1); }
const hourOf = (m) => Math.min(3, Math.floor(m / 60) + 1);
function runHour(h) { ST.step = 'hour'; ST.hour = h; ST.running = true; ST.paused = false; ST.hourAsked = 0; ST.hourAlone = 0; ST.hourT0 = performance.now(); ST.pauseMs = 0; for (let k = 1; k <= 6; k++) SW[k].cell.classList.add('locked');
  board.classList.add('run'); camTo(WORK, 1.2); if (!ST.quiet) heldBreath();
  sound('flaps', { gain: 0.5 }); if (h > 1) flo([floNow[0]]); pauseTray(); markNext(); }
function pauseTray() { const p = btn(ST.paused ? W.carry : W.pause, 'pr-pause small', () => togglePause()); setTray([p]); }
function togglePause() { if (ST.step !== 'hour') return; ST.paused = !ST.paused; if (ST.paused) ST.pausedAt = performance.now(); else ST.pauseMs += performance.now() - ST.pausedAt; sound('tick', { gain: 0.4 }); pauseTray(); }
// one frame of the clock: it stands still while the port is paused, while a question waits, and while a card is open
let lastT = performance.now();
function frame(now) { requestAnimationFrame(frame); const dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
  if (ST.step === 'hour' && ST.running && !ST.paused && !ST.q && !ST.ev) { const per = (ST.fast ? HOUR_S / 2 : HOUR_S) / SPEED; let m = ST.min + dt * 60 / per; const end = ST.hour * 60;
    const next = EVENTS.find((e) => !ST.done.has(e.id) && EV_MIN[e.id] <= m); if (next) m = EV_MIN[next.id]; if (m >= end) m = end; ST.min = m; tickWorld();
    if (next) event(next.id); else if (m >= end) endHour(); }
  // the wind gauge's cups, faster as the wind rises
  cupA += dt * (60 + windAt(ST.min) * 12) * (ST.step === 'hour' && !ST.paused ? 1 : 0.4); cups.style.transform = `rotate(${cupA}deg)`;
  storm(dt); tuneNow(); spyglassNow(); layout(); }
requestAnimationFrame(frame);
function tickWorld() { Wd.setMin(ST.min, ST.plan); clockEl.textContent = hhmm(ST.min); windEl.textContent = W.wind(windAt(ST.min));
  for (const [id, at] of Object.entries(SNAP_AT)) if (ST.min >= at && !ST.snapDone.has(id) && ST.done.has(id)) { ST.snapDone.add(id); ST.shots[id] = snapshot(id);
    // (final-check repair, 17 Dec 2026) a card opened before its picture was taken showed an empty grey pane: the picture is put in as soon as it is taken
    if (ST.ev === id && !evCard.hidden) { const pane = evCard.querySelector('.pr-did'); if (pane && !pane.querySelector('img')) pane.innerHTML = `<img alt="" src="${ST.shots[id]}"><i class="pr-veil"></i>`; } }
  const T = medMin();
  for (const [k, at] of stripAt()) if (ST.min >= at && !ST.snapDone.has(k)) { ST.snapDone.add(k); ST.stripShots[k] = snapshot(...STRIP_VIEW[k]); }
  if (T !== null && ST.min >= T && !ST.medShown) { ST.medShown = true; medWords.textContent = `Medicine at the hospital ${ST.plan.medicine}`; medWords.hidden = false; if (!ST.quiet) medicineCame(); } }   /* 3000 to 4500: at least four seconds at the arrival (PROUD-PLAN item 2) */
// SP-3: a held breath while the boat reaches the steps; then the hospital at twice its size for its 4.5 seconds, and its windows light floor by floor with a row of notes and a chord.
// When the medicine comes late the same windows light together, calmly, with a small chord and nothing else
async function medicineCame() { const onTime = rush({ switches: ST.sw, answers: ST.answers }).onTime, shift = ST.shiftNo; ST.spyView = 'steps'; ST.medUntil = ST.spyUntil = performance.now() + (600 + 4500) / SPEED; Wd.hospitalWaits(); flo([]); music({ dip: 0, sec: 0.3 / SPEED });
  await heldBreath(0.6, false); music({ rise: 0.8 / SPEED }); if (ST.spyView !== 'steps') return; ST.spyView = 'hospital'; if (ST.shiftNo !== shift || !ST.cans.length) return;
  const all = Wd.hospOrder, glow = (i, sec) => over(sec, (k) => { if (ST.cans.length) Wd.lightHospital(i, 2.4 * k); });
  if (!onTime) { chord({ size: 's' }); for (const i of all) glow(i, 1.6); return; }
  bright(); await wait(0.3); await wave({ from: [0, 0, 0], things: all.map((i, k) => ({ at: [1 + k, 0, 0], on: () => glow(i, 0.25) })), sec: 1.6, size: 'm' }); }
// SP-4: while the wind is over the safe limit, drops are blown sideways across the window every half a second and the quay lamps sway; each gust has its own sound. It stands still when the clock does
const SAFE = 40; let stormT = 0, gust = 0; const stormOn = () => ST.step === 'hour' && windAt(ST.min) > SAFE;
function storm(dt) { const on = stormOn(), runs = on && ST.running && !ST.paused && !ST.q && !ST.ev; if (runs) { stormT += dt * SPEED; while (stormT >= 0.5) { stormT -= 0.5; if (gust % 4 === 0) sfx('whoosh', { gain: 0.5 }); Wd.blowDrops(gust++); } }
  swayK += ((runs ? 1 : 0) - swayK) * Math.min(1, dt * 3); Wd.sway(performance.now() / 1000, reduced() ? 0 : swayK); }
let swayK = 0;
// what the level asks of the music (section 2.19): low while the switches are planned, full while the port runs, thin with a pulse in the storm, bright for the medicine
let pulsing = false; follow(() => (['board', 'ready', 'between'].includes(ST.step) ? 'low' : ST.step === 'hour' ? (stormOn() ? 'thin' : 'full') : null));
function tuneNow() { const p = stormOn(); if (p !== pulsing) { pulsing = p; music({ layer: 'pulse', on: p ? true : null }); } }
function spyglassNow() { let k = null; const T = medMin();
  if (ST.step === 'result' || ST.step === 'end') k = null;
  else if (ST.ev) k = ST.ev; else if (ST.q) k = ST.q; else if (performance.now() < ST.spyUntil) k = ST.spyView;
  else if (ST.step === 'hour' && T !== null && ST.min >= T - 10 && ST.min < T) k = 'steps';
  setSpy(k && Wd.VIEWS[k] ? k : null); Wd.hospitalSeen(spyNow === 'hospital');
  if (spyNow === 'hospital' && spyGoal > spyBig() + 1) sizeSpy(spyBig(), 0.3); }   // a note is about to open under the large picture: it makes room first
function planMedicine() { const r = rush({ switches: ST.sw, answers: ST.answers }); if (ST.done.has('e5')) ST.plan.medicine = r.medicine; }
// an event: a question when its kind is set to "Ask me first", a note when the agents settle it alone
function event(id, quick = false) { ST.done.add(id); const k = kindOf(id), asked = ST.sw[k] === 'ask';
  if (asked) { ST.hourAsked++; addCanister(id, true, quick); if (quick) return; openQuestion(id); }
  else { ST.hourAlone++; ST.plan[id] = RUSH.alone[k]; if (id === 'e5' || id === 'e4') planMedicine(); addCanister(id, false, quick); if (quick) return; flo([NOTE[id]]); if (performance.now() >= ST.medUntil) { ST.spyView = id; ST.spyUntil = performance.now() + 3000 / SPEED; }   // SP-3: the hospital keeps its 4.5 seconds
     sound(agentOf(id), { gain: 0.5 }); }
  if (id === 'e4') { Wd.kitti.horn && Wd.kitti.horn(); } }
function endHour() { ST.running = false; const h = ST.hour; C.longestWait = Math.max(C.longestWait, Math.round(((performance.now() - ST.hourT0 - ST.pauseMs) / 1000) * SPEED * 10) / 10);
  if (h < 3) { ST.step = 'between'; board.classList.remove('run'); camTo(ROOM, 1.0); for (let k = 1; k <= 6; k++) SW[k].cell.classList.remove('locked'); flo([between(ST.hourAsked, ST.hourAlone)]); const go = btn(W.start[h], 'pr-go', () => { if (ST.step !== 'between') return; C.moveOn += 0; runHour(h + 1); }); setTray([go]); markNext(); sound('flaps', { gain: 0.4 }); return; }
  finishShift(); }

// ---- the result, evidence first ---------------------------------------------------------------------------------------------------------------------
function finishShift() { const r = rush({ switches: ST.sw, answers: ST.answers }); for (let k = 1; k <= 6; k++) SW[k].cell.classList.remove('locked'); board.classList.remove('run'); camTo(ROOM, 1.0);
  const T = medMin(); const strip = [ST.stripShots.dinners, T !== null && T <= 120 && ST.stripShots.steps ? ST.stripShots.steps : ST.shots.e5, ST.stripShots.gust];
  const tr = { r, sw: { ...ST.sw }, answers: { ...ST.answers }, strip, shots: { ...ST.shots }, cans: ST.cans.map((c) => ({ id: c.id, asked: c.asked, answer: c.answer })) };
  ST.tries.push(tr); if (ST.tries.length === 1) record.first('rush', { moved: r.moved, asks: r.asks, wrong: [...r.wrong], medicine: r.medicine, onTime: r.onTime });
  showTry(ST.tries.length - 1, true);
  if (r.onTime && !r.wrong.length) found(DISCOVERIES, 'rush.coordinate', { at: res.querySelector('.pr-shot[data-i="1"]') }); }
const differs = (a, b) => [1, 2, 3, 4, 5, 6].some((k) => a.sw[k] !== b.sw[k]) || Object.keys({ ...a.answers, ...b.answers }).some((k) => a.answers[k] !== b.answers[k]);
function showTry(i, fresh = false) { ST.step = 'result'; ST.showing = i; closeEv(); instrEl.hidden = true; medWords.hidden = true; rack.classList.add('rolled'); const tr = ST.tries[i], newest = ST.tries.length - 1;
  drawRes(tr, res); res.hidden = false; res.classList.toggle('slide', fresh); point(null);
  // the first shift in small above, when a different later shift is on show (or the newest above the first, when the first is shown large)
  const other = i === 0 ? (newest > 0 ? newest : -1) : 0; const together = other >= 0 && differs(tr, ST.tries[other]);
  if (together) { drawRes(ST.tries[other], prev, true); prev.hidden = false; } else prev.hidden = true;
  const marksEls = res.querySelectorAll('.pr-mark'); marksEls.forEach((m) => { m.style.visibility = 'hidden'; }); setTimeout(() => marksEls.forEach((m) => { m.style.visibility = ''; }), (fresh ? 1600 : 200) / SPEED);
  const say = [florence(tr.r)]; if (together && i === newest && i > 0) say.push(W.changed); flo(say);
  if (fresh && tr.r.onTime && !tr.r.wrong.length) { chime(); bright(); } else if (fresh) sound('bonk', { gain: 0.25 });
  if (together && i > 0 && fresh) found(DISCOVERIES, 'rush.compare', { at: res.querySelector('.pr-strip') });
  resultTray(); }
function resultTray() { const again = btn(W.again, 'pr-again', () => runAgain()); const keep = btn(W.keep, 'pr-keep', () => keepShift());
  const tries = ST.tries.map((t, i) => { const b = btn('', `pr-try small${i === ST.showing ? ' on' : ''}`, () => { if (ST.step !== 'result') return; showTry(i === ST.showing ? ST.tries.length - 1 : i); }); b.innerHTML = lines(t.r).map((l) => `<span>${esc(l)}</span>`).join(''); return b; });
  const box = el('div', 'pr-tries'); box.append(...(tries.length > 1 ? tries : [])); setTray([again, box, keep]); markNext(); }
function runAgain() { if (ST.step !== 'result') return; C.moveOn += 0; res.hidden = true; prev.hidden = true; resetShift(); toBoard(); }
async function keepShift() { if (ST.step !== 'result') return; C.moveOn++; const tr = ST.tries[ST.showing], r = tr.r; ST.kept = tr; closeEv(); res.hidden = true; prev.hidden = true; setTray([]);
  for (let k = 1; k <= 6; k++) { ST.sw[k] = tr.sw[k]; drawSwitch(k); }
  const f = ST.tries[0].r, ans = {}; for (const e of EVENTS) ans[e.id] = rush({ switches: tr.sw, answers: tr.answers }).answers[e.id];
  record.put('rush', { switches: { ...tr.sw }, answers: ans, first: record.get('rush').first || { moved: f.moved, asks: f.asks, wrong: [...f.wrong], medicine: f.medicine, onTime: f.onTime }, last: { moved: r.moved, asks: r.asks, wrong: [...r.wrong], medicine: r.medicine, onTime: r.onTime }, tries: ST.tries.length });
  ST.step = 'ending'; instrEl.hidden = false; Wd.turnPeople(true); Wd.mg.visible = false; mugOnBoard.hidden = false; sound('bong', { pitch: 'white', gain: 0.25 }); bubble(marlaEnd(r)); await wait(0.6);
  ST.step = 'end'; flo([endFlorence(r)]); jingle();
  try { if (FRAMED && NEXT) window.parent.postMessage({ smartPort: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  const last = btn(NEXT || W.play, 'pr-last', () => { C.moveOn++; if (NEXT) { try { window.parent.postMessage({ smartPort: 'next', part: PART }, '*'); } catch (e) { /* nothing */ } } else location.href = location.pathname; });
  setTray([last]); markNext(); }

// ---- Marla's bubble -------------------------------------------------------------------------------------------------------------------------------
const bub = el('p', 'pr-bubble'); bub.hidden = true; layer.append(bub);
function bubble(words) { bub.textContent = words || ''; bub.hidden = !words; }

// ---- every picture: the overlays follow the 3D picture --------------------------------------------------------------------------------------------
const setXY = (e, x, y) => { e.style.left = `${Math.round(x)}px`; e.style.top = `${Math.round(y)}px`; };
function layout() { const vw = view.clientWidth, vh = view.clientHeight;
  // the board at the bottom left; the rack along the bottom at the right of it; the clock and the gauge at the top, clear of the spyglass
  const bw = board.offsetWidth, rw = rack.offsetWidth; setXY(board, 12, vh - board.offsetHeight - 10); setXY(rack, Math.max(bw + 20, vw - rw - 8), vh - rack.offsetHeight - 10);
  setXY(instrEl, vw - 16 - spySize - 18 - instrEl.offsetWidth, 12);
  // (final-check repair, 17 Dec 2026) the cards stand above the notes that are open over the canisters too, not only above the rack, so that they never cut a note, and
  // they keep left of the spyglass (regionR) when they are wider than the room beside the rack; the large card keeps inside the picture
  const lt = layer.getBoundingClientRect().top, notesT = [...rack.querySelectorAll('.pr-note.open')].reduce((m, n) => { const q = n.getBoundingClientRect(); return q.height > 2 ? Math.min(m, q.top - lt) : m; }, rack.offsetTop);
  const rackL = rack.offsetLeft, rackT = Math.min(rack.offsetTop, notesT), regionL = rackL, regionR = spyNow ? vw - 16 - spySize - 14 : vw - 12;
  if (!qCard.hidden) setXY(qCard, Math.max(12, Math.min(regionL + Math.max(0, (regionR - regionL - qCard.offsetWidth) / 2), regionR - qCard.offsetWidth)), Math.max(70, rackT - qCard.offsetHeight - 8));
  if (!evCard.hidden) { if (evCard.classList.contains('big')) setXY(evCard, Math.max(12, Math.min(regionL + Math.max(0, (vw - 12 - regionL - evCard.offsetWidth) / 2), vw - 12 - evCard.offsetWidth)), Math.max(64, rackT - evCard.offsetHeight - 8)); else setXY(evCard, Math.max(12, Math.min(regionL + Math.max(0, (regionR - regionL - evCard.offsetWidth) / 2), regionR - evCard.offsetWidth)), Math.max(70, rackT - evCard.offsetHeight - 8)); }
  if (!swCard.hidden) setXY(swCard, 12, board.offsetTop - swCard.offsetHeight - 8);
  /* beside the spyglass, at its left under the clock, and no longer over the board of switches or under a question (PROUD-PLAN item 2) */
  if (!medWords.hidden) setXY(medWords, vw - 16 - spySize - 14 - medWords.offsetWidth, instrEl.offsetTop + instrEl.offsetHeight + 10);
  if (!res.hidden) setXY(res, regionL + Math.max(0, (vw - 12 - regionL - res.offsetWidth) / 2), rackT - res.offsetHeight - 8);
  if (!prev.hidden) setXY(prev, regionL + Math.max(0, (vw - 12 - regionL - prev.offsetWidth) / 2), Math.max(8, res.offsetTop - prev.offsetHeight - 6));
  if (!bub.hidden) { const [x, y, ok] = Wd.headOf(Wd.marla); if (ok) setXY(bub, Math.max(90, Math.min(bw - bub.offsetWidth, x - bub.offsetWidth / 2)), Math.max(70, Math.min(board.offsetTop - bub.offsetHeight - 10, y - bub.offsetHeight - 14))); }
  board.classList.toggle('try2', instr() === 'try' && ST.tryPage === 2); board.classList.toggle('try3', instr() === 'try' && ST.tryPage === 3);
  board.classList.toggle('off', instr() === 'on');
  for (let k = 1; k <= 6; k++) { const s = SW[k]; if (instr() === 'try' && ST.tryPage === 2) s.pic.setAttribute('data-instruct-try', ''); else s.pic.removeAttribute('data-instruct-try');
    for (const e of Object.values(s.ends)) { if (instr() === 'try' && ST.tryPage === 3) e.setAttribute('data-instruct-try', ''); else e.removeAttribute('data-instruct-try'); } } }

// ---- the instruction pages ---------------------------------------------------------------------------------------------------------------------------
const pageBtn = (l, c, f) => { const b = btn(l, c, f); b.addEventListener('click', () => { C.pages++; }); return b; };
const run = [
  { say: [W.told1], show: () => { ST.tryPage = 1; bubble(W.marla1); point([board]); }, hide: () => { point(null); bubble(null); } },
  { say: [W.told2], show: () => { ST.tryPage = 2; }, hide: () => { ST.tryPage = 0; closeSwCard(); }, tryIt: { ready: () => ST.cardSeen, showMe: () => showMe2() } },
  { say: [W.told3], show: () => { ST.tryPage = 3; }, hide: () => { ST.tryPage = 0; }, tryIt: { ready: () => [1, 2, 3, 4, 5, 6].some((k) => ST.sw[k]), showMe: () => showMe3() } },
];
const at0 = (e) => () => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
function showMe2() { return ghost([{ at: at0(SW[1].pic), ms: 800, press: true, then: () => { ST.demo = true; openSwCard(1); }, after: 2600 / SPEED },
  { at: at0(SW[1].pic), ms: 300, press: true, then: () => { closeSwCard(); ST.demo = false; } }]).then(() => { ST.demo = false; }); }
function showMe3() { return ghost([{ at: at0(SW[2].ends.ask), ms: 800, press: true, then: () => { drawSwitch(2, 'ask'); sound('lever', { gain: 0.5 }); }, after: 1200 / SPEED },
  { at: at0(SW[2].rock), ms: 500, press: true, then: () => { drawSwitch(2); } }]); }
async function runPages(from = 0) { ST.step = 'pages'; const r = await pages(run.slice(from), { say: (ps) => flo(ps), tray: setTray, button: pageBtn, seen: 'smartport.rush.told', words: INSTRUCT_WORDS, last: W.next });
  if (r === 'cancelled') return; C.leftPages = performance.now(); ST.tryPage = 0; toBoard(); }
// a click on the empty window: closes an open card, and gives the soft note
view.addEventListener('click', (e) => { if (e.target.closest('button, .pr-qcard, .pr-evcard, .pr-swcard, .press-corner, .band')) return; if (ST.cardKind && !ST.demo) closeSwCard(); if (ST.ev) closeEv(); });

// ---- addresses for single pictures (?at=) and the start ---------------------------------------------------------------------------------------------
const setAll = (v) => { for (let k = 1; k <= 6; k++) { ST.sw[k] = typeof v === 'object' ? v[k] : v; drawSwitch(k); } };
const GOOD = { 1: 'agents', 2: 'agents', 3: 'ask', 4: 'ask', 5: 'ask', 6: 'ask' }, GOOD_ANS = { e2: 'open', e4: 'one', e5: 'first', e7: 'stop' };
// plays a shift in an instant up to a minute, answering each question from a list; the pictures behind each event are taken on the way
function fastTo(target, ans = {}, stopAtQuestion = false) { ST.quiet = true; ST.step = 'hour'; for (let k = 1; k <= 6; k++) SW[k].cell.classList.add('locked');
  const pending = (m) => [...Object.entries(SNAP_AT).filter(([id, at]) => at <= m && ST.done.has(id) && !ST.snapDone.has(id)).map(([, at]) => at), ...stripAt().filter(([k, at]) => at <= m && !ST.snapDone.has(k)).map(([, at]) => at)].sort((a, b) => a - b);
  for (const e of EVENTS) { const m = EV_MIN[e.id]; if (m > target) break; for (const at of pending(m)) { ST.min = at; tickWorld(); }
    ST.min = m; tickWorld(); const asked = ST.sw[e.kind] === 'ask';
    if (asked && stopAtQuestion && m === target) { ST.done.add(e.id); addCanister(e.id, true, true); openQuestion(e.id); ST.quiet = false; return; }
    event(e.id, true); if (asked) { ST.answers[e.id] = ans[e.id] || e.answers[0]; ST.plan[e.id] = ST.answers[e.id]; ST.cans[ST.cans.length - 1].answer = ST.answers[e.id]; if (e.id === 'e5' || e.id === 'e4') planMedicine(); } }
  for (const at of stripAt().filter(([k, a]) => a <= target && !ST.snapDone.has(k)).map(([, a]) => a).sort((a, b) => a - b)) { ST.min = at; tickWorld(); }
  for (let m = 0; m <= target; m += 1) { if (Object.values(SNAP_AT).includes(m) || (medMin() !== null && m === medMin() - 3) || m === target) { ST.min = m; tickWorld(); } }
  ST.min = target; tickWorld(); ST.quiet = false; }
async function go() { Wd.setMin(0, {}); clockEl.textContent = hhmm(0); setTray([]); ST.snapDone = new Set(); ST.stripShots = {}; await wait(0.3);
  if (!AT) return runPages(0);
  if (['told1', 'told2', 'told3'].includes(AT)) return runPages({ told1: 0, told2: 1, told3: 2 }[AT]);
  ST.heldDone = AT !== 'ready'; C.leftPages = performance.now(); toBoard();
  if (AT === 'board') { openSwCard(4); return; }
  if (AT === 'set') { setAll('agents'); boardSay(); return; }
  if (AT === 'ready') { setAll('agents'); boardSay(); startShift(); return; }
  if (AT === 'hour1') { setAll('agents'); ST.shiftNo = 1; runHour(1); fastTo(14); ST.step = 'hour'; runHour(1); ST.running = false; return; }
  if (AT === 'paused') { setAll('agents'); ST.shiftNo = 1; runHour(1); fastTo(22); runHour(1); togglePause(); openEv('e1'); return; }
  if (AT === 'question') { setAll({ ...GOOD, 1: 'ask' }); runHour(1); fastTo(10, {}, true); ST.step = 'hour'; ST.running = true; pauseTray(); return; }
  if (AT === 'note') { setAll('agents'); runHour(1); fastTo(11); runHour(1); ST.running = false; ST.spyView = 'e1'; ST.spyUntil = performance.now() + 60000; flo([NOTE.e1]); return; }
  if (AT === 'between') { setAll(GOOD); runHour(1); fastTo(60, GOOD_ANS); ST.hour = 1; ST.hourAsked = 1; ST.hourAlone = 2; ST.hourT0 = performance.now(); ST.pauseMs = 0; endHour(); return; }
  if (AT === 'kittiwake') { setAll(GOOD); runHour(1); fastTo(60, GOOD_ANS, true); ST.step = 'hour'; ST.hour = 2; ST.running = true; pauseTray(); return; }
  if (AT === 'medicine') { setAll(GOOD); runHour(2); fastTo(92, GOOD_ANS); ST.step = 'hour'; ST.hour = 2; ST.running = false; ST.spyView = 'steps'; ST.spyUntil = performance.now() + 60000; pauseTray(); return; }
  if (AT === 'wind') { setAll('agents'); runHour(3); fastTo(140); ST.step = 'hour'; ST.hour = 3; ST.running = false; ST.spyView = 'e7'; ST.spyUntil = performance.now() + 60000; flo([NOTE.e7]); pauseTray(); return; }
  if (AT === 'spy') { const k = QS.get('k') || 'e1'; setAll('agents'); ST.shiftNo = 1; runHour(hourOf(SNAP_AT[k] || 13)); fastTo(SNAP_AT[k] || 13); ST.step = 'hour'; ST.running = false; ST.spyView = k; ST.spyUntil = performance.now() + 600000; pauseTray(); return; }   // ?at=spy&k=<key> holds the spyglass on one event, for checking only
  // ?at=card&k=<key>&m=<minute> opens an event's card at a minute of a shift left to the agents, as a child who clicks the canister just after it arrives (for checking only; PROUD-PLAN round 4)
  if (AT === 'card') { const k = QS.get('k') || 'e7', m = +QS.get('m') || EV_MIN[k] + 1; setAll('agents'); ST.shiftNo = 1; runHour(hourOf(m)); fastTo(m); ST.step = 'hour'; ST.running = true; pauseTray(); openEv(k); return; }
  if (AT === 'result') { setAll('agents'); fastTo(180); finishShift(); return; }
  if (AT === 'compare' || AT === 'end') { setAll('agents'); fastTo(180); finishShift(); runAgain(); setAll(GOOD); ST.tries.length && (ST.fast = true); resetShift(); fastTo(180, GOOD_ANS); finishShift(); if (AT === 'end') await keepShift(); return; }
  runPages(0); }
go();

// ---- for the play script: where each target is on the page now, the result, and what overlaps what ------------------------------------------------------
const ctr = (e) => { if (!e || e.hidden || e.offsetParent === null) return null; const r = e.getBoundingClientRect(); return r.width ? [r.left + r.width / 2, r.top + r.height / 2] : null; };
window.port.targets = { pic: (k) => ctr(SW[k].pic), end: (k, e) => ctr(SW[k].ends[e]), cap: (id) => ctr((ST.cans.find((c) => c.id === id) || {}).cap), answer: (k) => ctr(qCard.querySelector(`[data-ans="${k}"]`)),
  shot: (i) => ctr(res.querySelector(`.pr-shot[data-i="${i}"]`)), empty: () => { const v = view.getBoundingClientRect(); return [v.left + v.width * 0.3, v.top + v.height * 0.1]; } };
window.port.result = () => { if (!ST.tries.length || ST.showing < 0) return null; const tr = ST.tries[ST.showing]; return { ...tr.r, events: undefined, costs: undefined, say: floNow.join(' '), lines: [...res.querySelectorAll('.pr-lines p')].map((p) => p.textContent.replace(/[✓–✕]$/, '').trim()), small: prev.hidden ? [] : [...prev.querySelectorAll('.pr-lines p')].map((p) => p.textContent) }; };
window.port.overlaps = () => { const R = {}; const add = (k, e) => { if (e && !e.hidden && e.offsetParent !== null && getComputedStyle(e).display !== 'none') { const r = e.getBoundingClientRect(); if (r.width) R[k] = r; } };
  add('board', board); add('rack', rack); add('question', qCard); add('card', evCard); add('strip', res); add('earlier', prev); add('spy', spy.el); add('clock', instrEl); add('swcard', swCard); add('medicine', medWords);
  const out = [], v = view.getBoundingClientRect(), keys = Object.keys(R);
  for (let i = 0; i < keys.length; i++) { const a = R[keys[i]]; if (a.left < v.left - 1 || a.right > v.right + 1 || a.top < v.top - 1 || a.bottom > v.bottom + 1) out.push(`${keys[i]} leaves the picture`);
    for (let j = i + 1; j < keys.length; j++) { const b = R[keys[j]]; if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) out.push(`${keys[i]} overlaps ${keys[j]}`); } }
  return { out, rects: Object.fromEntries(keys.map((k) => [k, [Math.round(R[k].left), Math.round(R[k].top), Math.round(R[k].width), Math.round(R[k].height)]])) }; };
window.port.sizes = () => { const m = Wd.rectOf(Wd.marla), f = Wd.rectOf(Wd.finn); return { marla: Math.round(m.y1 - m.y0), finn: Math.round(f.y1 - f.y0) }; };
