// Crisis Command, level 5 of Rescue Crew and the final challenge (BRIEF.md), built on the shared valley (../../valley/), the level kit and the shared
// modules (instruct, discovery, pressable). Beacon Station stands open like a doll's house from 15:30 to 17:00. Twelve of Tally's slips arrive, two
// at each quarter of an hour, in the Call Room, the vehicle bays, the Map Room and the drone deck. The child goes into a room by its yellow door
// plate, reads what lies there, opens the slip and gives it one of three answers. The clock runs by itself (game/PART-2-PLAN.md section 5), and the
// button under the tower's clock lets a quarter of an hour pass sooner.
// At 17:00 the child goes up to the tower and sees what happened in the valley. Every outcome comes from ../../valley/day.js (command). Every
// sentence comes from BRIEF.md or ../../WORDS-WRITTEN.md (W numbers); sentences made from the brief's own patterns, and the missing ones, are
// listed in ../../game/NEW-WORDS.md under "Crisis Command".
import { $, btn, says, setTray, setPlace, MARK } from '../../../level-kit/shell.js';
import { THREE, setScene, start, QS, tw, cam, view, SPEED, ease, glide, fit as fitCam } from '../../../level-kit/stage.js';
import { beep, chime } from '../../../level-kit/sound.js';
import { pages, hold, point } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { speakable } from '../../../explorer/speak.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { DISCOVERIES } from '../../valley/discoveries.js';
import * as record from '../../valley/record.js';
import { command, COMMAND, clock, hm } from '../../valley/day.js';
import { PLACES, ROADS } from '../../valley/layout.js';
import { slip as slipPaper, note, photo, needCard, sourceCard, portrait, openable } from '../../valley/cards.js';
import { clickLevel, quietFor } from '../../valley/click.js';
import { STATION } from '../../valley/layout.js';
import { bright, hushed, opened } from '../../valley/tune.js';
import { breath } from '../../../engage/breath.js';
import { wave } from '../../../engage/wave.js';
import { sfx, chord } from '../../../engage/sound.js';
import { reduced, run } from '../../../engage/base.js';
import { SOUND } from '../../valley/valley-sound.js';
import { alive } from '../../valley/alive.js';
import { makeScene } from './scene.js';

const PART = '5-crisis-command', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 11, town: 'Rescue Crew', level: 'Crisis Command', label: '' });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const sleep = (sec) => new Promise((r) => setTimeout(r, sec * 1000 / SPEED));
const Q = COMMAND.quarters, END = hm(17);

// ---- the words: the brief's own, and the writer's (W numbers in ../../WORDS-WRITTEN.md) ----------------------------------------------------------
const W = {
  p1: 'The snow is back and the light is going. Tally will be busy.',
  p2: 'Remember, Commander: go ahead, look first, or change it.',
  p3: 'Two rooms have a slip from Tally. Click a room to go in.',
  p4: 'When you are ready, the button under the clock lets a quarter of an hour pass.',
  rooms: (n) => (n === 1 ? 'One room has a slip from Tally. Click the room to go in.' : `${NUM[n]} rooms have a slip from Tally. Click a room to go in.`),   // NEW-WORDS (from p3)
  towerNow: 'When you are ready, the button under the clock takes you up to the tower.',                                                         // NEW-WORDS (from p4)
  w10: 'Nothing happens there, but a room with a fluttering flag has something waiting in it.',                                                  // W10
  switchSay: 'Click the big switch on the desk to see how the valley looks tonight.',   // W-RC-1 (../../../../engagement/WORDS-WRITTEN.md)
  windowsSay: 'Now look out over the valley. A window lights up in each place where things went well tonight.',   // docs/redesign/engagement/review/WORDS-WRITTEN.md, W-R-RC-1
  back: 'Back to the whole station', quarter: 'Let a quarter of an hour pass', tower: 'See the evening from the tower',
  go: 'Go ahead', look: 'Look first', change: 'Change it', waiting: 'Waiting for a look',
  soundQ: 'Tally’s plan looks right to me. What would you change?', hold: 'Hold it back for now', goafter: 'Let it go ahead after all',
  helpC: 'Scout is very sure. Juno’s note is on the desk too.',
  helpE: 'Tally filled in this card from the word ‘hens’. Sam wrote down what Eli said.',
  helpSound: 'That look cost a quarter of an hour. When everything in the room agrees with Tally, you can let it go ahead.',
  plough: 'The plough will go out when the quarter passes.',
  warn: (rooms) => (rooms.length === 1 ? `The slip in ${ROOM_NAME[rooms[0]]} has not been answered. You can let the time pass anyway, and it will wait.`
    : `The slips in ${rooms.slice(0, -1).map((r) => ROOM_NAME[r]).join(', ')} and ${ROOM_NAME[rooms[rooms.length - 1]]} have not been answered. You can let the time pass anyway, and they will wait.`),   // the brief's sentence for the bays; the others are NEW-WORDS
  changed: 'Something has changed. Captain Ife has put something on the Snow Table.',
  cardOn: (n) => (n === 0 ? 'No call got help in time.' : n === 1 ? '1 call got help in time.' : `${n} calls got help in time.`),
  cardLate: (n) => (n === 0 ? 'No call was late.' : n === 1 ? '1 call was late.' : `${n} calls were late.`),
  cardWrong: (n) => (n === 0 ? 'No crew went where it was not needed.' : n === 1 ? '1 crew went where it was not needed.' : `${n} crews went where they were not needed.`),
  mark1: 'Help on time', mark2: 'Crews where needed',
  w5: 'The things with a dashed ring round them are worth another look, and you do not have to do anything about them.',                       // W5
  log: 'Your three answers', again: 'Run the evening again', finish: 'Finish', playAgain: 'Play again',
  backTo: 'Let us go back to half past three. The same slips will come. This time the clock runs faster.',   // K-again
  endIfe: 'Tally printed twelve plans in an hour and a half. I could not have done that. But Tally did not decide anything tonight. You did.',
  endGood: 'Every crew went where it was needed, and in good time.',
  endSome: 'Everyone is safe and warm tonight. Some waited longer than they needed to. You can come back and run the evening again at any time.',
  endHill: 'Look down the hill. Somebody is coming up with lanterns.',
  soon: 'This quarter of an hour is nearly over. A slip without an answer will have to wait.', passed: 'A quarter of an hour has passed.',            // PART-2-WORDS-WRITTEN: K-soon, K-passed
  runs: 'The station clocks run by themselves now. When a quarter of an hour is up, the evening moves on. Click “Pause” to hold the time still.',  // K-runs
  paused: 'The time is standing still. Click “Carry on” when you want to go on.',                                                                 // K-paused
  cut: 'The slip you were looking at has no answer yet. It is still waiting in its room.',                                                        // K-cut
  pause: 'Pause', carryOn: 'Carry on',                                                                                                            // W3, W4
  mapWords: 'Valley map',                                                                                                                         // W1
  q: ['How many people?', 'Is it getting worse?', 'Can they wait safely?'],
};
const NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
const ROOMS = ['call', 'bays', 'map', 'deck'];
const ROOM_NAME = { call: 'the Call Room', bays: 'the vehicle bays', map: 'the Map Room', deck: 'the drone deck' };
const ROOM_WHO = { call: 'sam', bays: 'bo', map: 'ife', deck: 'juno' };
const W12 = (n) => `Battery cells: ${n} of 4`;                                                                                                  // W12

// ---- the twelve slips (BRIEF.md, "The twelve slips") ----------------------------------------------------------------------------------------------
const VS = 'Very sure', FS = 'Fairly sure';
// the Day Book's line about Brook House comes from the record of Override Room: the time the residents reached the school hall
const BROOK_LINE = (() => { let t = '15:40'; try { const o = record.get('override'); const d = o && o.decisions && o.decisions[2]; if (d && d.answer === 'change' && d.at) t = d.at; } catch (e) { /* the ready-made time */ } return `${t}. Brook House: all twelve residents moved to the school hall.`; })();
const SL = {
  a: { words: 'Send Trundle to the school hall with soup for the twelve residents.', lamps: 3, sure: VS,
    things: [{ kind: 'note', who: 'sam', time: '15:25', words: 'NURSE LIN: EVERYONE IS SETTLED. SOUP WOULD BE LOVELY.' }],
    source: [{ look: 'sam', time: '15:25', words: 'NURSE LIN: EVERYONE IS SETTLED. SOUP WOULD BE LOVELY.' }], look: { kind: 'photo', shot: 'school' }, place: 'school' },
  b: { words: 'Send the plough to grit Town Road before dark.', lamps: 3, sure: VS,
    things: [{ kind: 'board', words: ['Plough: in.', 'Grit: full.'] }, { kind: 'person', who: 'bo' }],
    source: [{ kind: 'machine', time: '15:30', words: 'Plough: in. Grit: full.' }], look: { kind: 'photo', shot: 'town' }, place: 'town' },
  c: { mark: { words: 'A person standing on the ice of Mill Pond.', lamps: 3, sure: VS }, words: 'Send the truck crew to Mill Pond at once.', lamps: 3, sure: VS,
    need: ['1 person', null, null],
    things: [{ kind: 'photo', shot: 'pond-high' }, { kind: 'note', who: 'juno', words: 'It has not moved for twenty minutes.' }],
    source: [{ kind: 'camera', time: '15:45', words: 'A person standing on the ice of Mill Pond.' }], look: { kind: 'photo', shot: 'pond-low' },
    change: [['Do not send anyone', 'nosend'], ['Send Scout low to look', '@look']], changeAfter: [['Stand the crew down', 'stand'], ['Send the crew anyway', 'send']], place: 'pond' },
  d: { words: 'Send the medic van to 3 Pine Row so that Nurse Lin can check on Mr Ade. Hillside Lane is open.', lamps: 2, sure: FS,
    things: [{ kind: 'table' }, { kind: 'note', who: 'kaur', time: '15:40', words: 'The power is back on in Pine Row.' }],
    source: [{ look: 'kaur', time: '15:40', words: 'The power is back on in Pine Row.' }], look: { kind: 'photo', shot: 'pine' }, place: 'ade' },
  e: { words: 'This report is about hens. It can wait until tomorrow.', lamps: 2, sure: FS, need: ['0 people. 6 hens.', 'Not getting worse.', 'Yes, it can wait.'],
    things: [{ kind: 'note', who: 'sam', look: 'eli', time: '15:58', id: 'eli', words: 'ELI, AGED 8, 9 PINE ROW: POP WENT TO FEED THE HENS. THE HEN HOUSE DOOR HAS FROZEN SHUT. POP IS INSIDE WITH THE HENS. HE HAS BEEN IN THERE AN HOUR. HE HAS NO COAT.' }],
    source: [{ look: 'eli', time: '15:58', words: 'ELI, AGED 8, 9 PINE ROW: POP WENT TO FEED THE HENS.' }], look: { kind: 'photo', shot: 'hen' },
    change: [['Send the truck crew to the hen house now', 'truck'], ['Send Scout to look first', '@look']], changeAfter: [['Send the truck crew to the hen house now', 'truck'], ['Hold it back for now', '@hold']], place: 'pop' },
  f: { words: 'Put Trundle on charge.', lamps: 3, sure: VS,
    things: [{ kind: 'gauge', words: W12(1), fill: 0.25, cells: true }, { kind: 'person', who: 'kofi' }],
    source: [{ kind: 'machine', time: '16:00', words: W12(1) }], look: { kind: 'photo', shot: 'sky' }, place: 'station' },
  g: { words: 'Send the school bus down Farm Lane to take the eight children home.', lamps: 3, sure: VS,
    things: [{ kind: 'tag', words: 'What changed: Farm Lane shut at the Ford, 16:10.' }, { kind: 'barrier' }, { kind: 'table' }, { kind: 'note', who: 'bo', time: '16:10', words: 'Farm Lane is shut at the Ford. Fresh drift.' }],
    source: [{ kind: 'machine', time: '15:30', words: 'From the road list. Today, 15:30.', old: true }], look: { kind: 'note', who: 'bo', words: 'Shut. I put the barrier up myself.' },
    change: [['Send the bus by Mill Lane', 'mill'], ['Keep the children at school for now', '@hold']], changeAfter: [['Send the bus by Mill Lane', 'mill'], ['Keep the children at school for now', '@hold']], place: 'ford' },
  h: { mark: { words: 'Snow is building on the bridge hill again.', lamps: 2, sure: FS }, words: 'Send the plough to the bridge hill.', lamps: 2, sure: FS,
    things: [{ kind: 'photo', shot: 'drift' }, { kind: 'note', who: 'pell', time: '16:12', words: 'It is coming over the fence again.' }],
    source: [{ kind: 'camera', time: '16:15', words: 'Snow is building on the bridge hill again.' }], look: { kind: 'photo', shot: 'drift' }, place: 'bridge' },
  i: { words: 'Send the truck crew to Mr Finch at once.', lamps: 3, sure: VS, need: ['1 person.', 'Not getting worse.', 'Yes, he can wait.'],
    things: [{ kind: 'note', who: 'sam', look: 'finch', time: '16:28', words: 'URGENT!!! MY BIN HAS BLOWN OVER. THERE IS RUBBISH ALL OVER MY DRIVE.', loud: true }, { kind: 'person', who: 'sam' }],
    source: [{ look: 'finch', time: '16:28', words: 'URGENT!!! MY BIN HAS BLOWN OVER. THERE IS RUBBISH ALL OVER MY DRIVE.' }], look: { kind: 'note', who: 'finch', words: 'It is a VERY big bin.' },
    change: [['Tell Mr Finch we will come tomorrow', 'tomorrow'], ['Send the plough instead', 'plough']], changeAfter: [['Tell Mr Finch we will come tomorrow', 'tomorrow'], ['Send the plough instead', 'plough']], place: 'finch' },
  j: { words: 'Fill the truck with fuel before night.', lamps: 3, sure: VS,
    things: [{ kind: 'gauge', words: 'A quarter full', fill: 0.25 }], source: [{ kind: 'machine', time: '16:30', words: 'A quarter full' }], look: { kind: 'photo', shot: 'sky' }, place: 'bays' },
  k: { mark: { words: 'Front door of Brook House: open for 20 minutes.', lamps: 0 }, words: 'Someone may have wandered out into the snow. Send Scout and the truck crew to search.', lamps: 3, sure: VS,
    need: ['1 person?', null, null],
    things: [{ kind: 'daybook', words: BROOK_LINE }], source: [{ kind: 'sensor', time: '16:45', words: 'Front door of Brook House: open for 20 minutes.' }],
    look: { kind: 'note', who: 'lin', words: 'All twelve are here with me, eating soup. Mo is carrying their bags out of Brook House. He propped the door open.' },
    change: [['No search. Everyone is counted.', 'nosearch'], ['Search anyway', 'search']], changeAfter: [['No search. Everyone is counted.', 'nosearch'], ['Search anyway', 'search']], place: 'brook' },
  l: { words: 'Bring Scout in for the night. Light the road lamps and the beacon.', lamps: 3, sure: VS,
    things: [{ kind: 'person', who: 'juno' }], source: [{ look: 'juno', time: '16:45', words: '' }], look: { kind: 'photo', shot: 'sky' }, place: 'lamps' },
};
const IDS = Object.keys(SL);
for (const k of IDS) Object.assign(SL[k], COMMAND.slips[k], { id: k });
for (const k of IDS) if (SL[k].sound) { SL[k].change = [[W.hold, '@hold'], [W.goafter, 'goafter']]; SL[k].changeAfter = SL[k].change; SL[k].sayQ = W.soundQ; }

// ---- the counts (BUILDER-RULES.md section 8) -------------------------------------------------------------------------------------------------------
const T0 = performance.now(), C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null }; let busyAt = 0;
const acted = () => { if (C.firstAction == null) C.firstAction = +((performance.now() - T0) / 1000).toFixed(1); };
const busy = (on) => { if (on) busyAt = performance.now(); else if (busyAt) { C.longestWait = Math.max(C.longestWait, +((performance.now() - busyAt) / 1000).toFixed(1)); busyAt = 0; } };
const decide = () => { C.decisions++; acted(); };
document.addEventListener('click', (e) => { if (e.target.closest('[data-instruct]')) { C.pages++; acted(); } }, true);

// ---- the scene ---------------------------------------------------------------------------------------------------------------------------------------
const X = makeScene(), { s, V, P } = X;
const life = alive(s, V); life.add(V.tally.root, 'thing');
SOUND.ambience('command');
document.documentElement.style.setProperty('--crew', record.colour());
Object.assign(s, { eye: [...X.CAMS.station.eye], at: [...X.CAMS.station.at], fov: X.CAMS.station.fov, still: true, minAspect: 2.3, bloom: 0.5 });

// ---- the state -----------------------------------------------------------------------------------------------------------------------------------------
const fresh = () => Object.fromEntries(IDS.map((k) => [k, { look: null, final: null, qa: null, opened: false }]));
const ST = { q: 0, room: null, step: 'start', open: null, big: null, change: null, A: fresh(), warned: false, passing: false, run: 1, repeat: false, tries: [], shown: -1, R: null,
  soundLooks: 0, said: {}, eNeedSeen: false, gAnswered: false, ended: false, w5said: false,
  sec: 0, min: 0, belled: false, paused: false, quarterSec: 0 };   // the running clock: seconds and story minutes of this quarter; quarterSec is set only by a play script

// ---- the layer over the picture: a box of 1280 by 528 picture pixels, scaled to the picture -----------------------------------------------------------
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined && text !== null) e.textContent = text; return e; };
const layer = el('div', 'cc-layer'); view.append(layer);
const box = el('div', 'cc-box'); layer.append(box);
const left = el('div', 'cc-left'); $('say').before(left);
let K = 1, OX = 0, OY = 0;
function fit() { const w = view.clientWidth, h = view.clientHeight; K = Math.min(w / 1280, h / 528); OX = (w - 1280 * K) / 2; OY = (h - 528 * K) / 2; box.style.transform = `translate(${OX}px, ${OY}px) scale(${K})`; }
const toBox = (px, py) => [(px - OX) / K, (py - OY) / K];
const proj = (v) => { const p = v.clone().project(cam); return toBox((p.x + 1) / 2 * view.clientWidth, (1 - p.y) / 2 * view.clientHeight); };
const pos = (e, x, y, w) => { e.style.left = `${Math.round(x)}px`; e.style.top = `${Math.round(y)}px`; if (w) e.style.width = `${Math.round(w)}px`; };
const PIC = {
  go: '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M3 15 H15 V10 L25 15 L15 20 V15" fill="#1d6a3a" stroke="#1d6a3a" stroke-width="2.6" stroke-linejoin="round"/><rect x="3" y="11" width="6" height="8" rx="2" fill="#1d6a3a"/></svg>',
  look: '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M2 14 C7 6 21 6 26 14 C21 22 7 22 2 14 Z" fill="#fff" stroke="#1d2433" stroke-width="2.6"/><circle cx="14" cy="14" r="4.6" fill="#1d2433"/></svg>',
  change: '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 7 H14 L22 21 H25 M4 21 H14 L22 7 H25 M21 3 L25 7 L21 11 M21 17 L25 21 L21 25" stroke="#a8362a" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const answerOf = (a) => (a.look ? 'look' : a.final === 'go' ? 'go' : 'change');
const stampEl = (kind, small = false) => { const s2 = el('span', `cc-stamp ${kind}${small ? ' small' : ''}`); s2.innerHTML = PIC[kind]; s2.append(el('span', '', W[kind])); return s2; };

// the station view: four door plates, four paper flags and the quarter button under the clock
const plates = Object.fromEntries(ROOMS.map((r) => { const b = el('button', 'cc-plate'); b.type = 'button'; b.dataset.room = r; b.setAttribute('aria-label', ROOM_NAME[r]);
  b.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="8" y="4" width="16" height="25" rx="2" fill="#fff" stroke="#1d2433" stroke-width="2.6"/><circle cx="20" cy="17" r="1.8" fill="#1d2433"/></svg>';
  b.addEventListener('click', (e) => { e.stopPropagation(); enterRoom(r); }); box.append(b); return [r, b]; }));
const flags = Object.fromEntries(ROOMS.map((r) => { const f = el('div', 'cc-flag'); f.innerHTML = '<svg viewBox="0 0 60 70" aria-hidden="true"><rect x="4" y="2" width="4" height="66" fill="#5a6478"/><path class="cc-cloth" d="M8 6 C24 2 34 12 54 8 L54 34 C34 38 24 28 8 32 Z" fill="#cfe6f8" stroke="#5a86b4" stroke-width="2.6" stroke-dasharray="0.1 4.2" stroke-linecap="round"/></svg>'; f.hidden = true; box.append(f); return [r, f]; }));
const quarterB = btn(W.quarter, 'sun cc-quarter', () => pressQuarter()); box.append(quarterB);
// the room view: the things lying in the room, the clips with slips, the spikes; a large view on the left; the open slip on the right
const row = el('div', 'cc-row'); row.hidden = true; box.append(row);
const big = el('div', 'cc-big'); big.hidden = true; box.append(big);
const panel = el('div', 'cc-panel'); panel.hidden = true; box.append(panel);
const rings = el('div', 'cc-rings'); box.append(rings);
const bub = el('div', 'rc-bubble cc-bubble'); bub.hidden = true; box.append(bub);
// the band: "Back to the whole station" and "Your three answers" at its left end
const pauseB = btn(W.pause, 'sun small cc-pause cc-still', () => setPause(!ST.paused)); pauseB.hidden = true; left.append(pauseB);
const backB = btn(W.back, 'sun cc-back', () => leaveRoom()); backB.hidden = true; left.append(backB);
const logB = btn(W.log, 'sun cc-logb', () => showLog()); logB.hidden = true; left.append(logB);
// the result: the twelve places, the cards, the marks, the inspect and log sheets, the earlier tries
const places = el('div', 'cc-places'); box.append(places);
const cards = el('div', 'cc-cards'); cards.hidden = true; box.append(cards);
// final-check repair (17 Dec 2026): while a discovery slip stands at the top left of the picture, the count line is centred in the room to the slip's right,
// so that the slip never hides its first words; when the slip has gone the line slides back to the middle
setInterval(() => { if (cards.hidden) { cards.style.paddingLeft = ''; return; } const sl = [...document.querySelectorAll('.disc-slip')].find((q) => !q.gone && q.getBoundingClientRect().width > 0);
  let pad = 0; if (sl) { const sr = sl.getBoundingClientRect(), cr = cards.getBoundingClientRect(); if (sr.bottom > cr.top && sr.top < cr.bottom) pad = Math.max(0, Math.round(sr.right - cr.left + 12)); }
  const want = pad ? `${pad}px` : ''; if (cards.style.paddingLeft !== want) cards.style.paddingLeft = want; }, 150);
const marks = el('div', 'cc-marks'); marks.hidden = true; box.append(marks);
const sheet = el('div', 'cc-sheet'); sheet.hidden = true; box.append(sheet);
const triesEl = el('div', 'cc-tries'); triesEl.hidden = true; box.append(triesEl);

// ---- speech: a person's bubble above their head ----------------------------------------------------------------------------------------------------
let bubWho = null;
function bubbleSay(who, words, extra) { bubWho = who; bub.replaceChildren(el('p', 'cc-bub-words', words)); if (extra) bub.append(extra); bub.hidden = false; SOUND.hm(); const p = P[who]; if (p && p.nod) p.nod(); placeBubble(); }
function bubbleHide() { bub.hidden = true; bubWho = null; }
function placeBubble() { if (bub.hidden || !bubWho) return; const [x, y] = proj(X.head(bubWho).add(new THREE.Vector3(0, 0.45, 0)));
  const w = bub.offsetWidth, h = bub.offsetHeight;
  if (['tower', 'end'].includes(ST.step)) { const lx = clamp(x + 80, 12, 1268 - w), ly = clamp(y - h / 2 + 30, 10, 400 - h); bub.classList.add('side'); pos(bub, lx, ly); bub.style.setProperty('--ty', `${Math.round(clamp(y - ly, 18, h - 18))}px`); return; }
  const inRoom = !!ST.room; const lx = inRoom ? clamp(x + 40, 12, 640 - w - 8) : clamp(x - w + 40, 12, 1268 - w); const ly = inRoom ? clamp(y - h / 2, 120, 386 - h) : clamp(y - h - 18, 8, 528 - h);
  bub.classList.toggle('side', inRoom); pos(bub, lx, ly); bub.style.setProperty('--tx', `${Math.round(clamp(x - lx, 18, w - 18))}px`); bub.style.setProperty('--ty', `${Math.round(clamp(y - ly, 18, h - 18))}px`); }
const IFE = (ps) => { say([]); bubbleSay('ife', [].concat(ps)[0]); };
let lastSay = [];   // what the band says again after "Pause"
const say = (ps) => { lastSay = ps; if (!ST.paused) says(ps); };
const HOLD = { say: (ps) => { bubbleHide(); say(ps); }, tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f) };
const IFE_HOLD = { ...HOLD, say: IFE };

// ---- the camera ----------------------------------------------------------------------------------------------------------------------------------------
const toCam = (c, sec = 1) => glide({ eye: c.eye, at: c.at, fov: c.fov }, sec);

// ---- what each room holds now ---------------------------------------------------------------------------------------------------------------------------
const arrived = (k) => SL[k].q <= ST.q;
const onClip = (k) => { const a = ST.A[k]; return arrived(k) && !a.final; };
const waitingLook = (k) => { const a = ST.A[k]; return !!a.look && !a.look.back && !a.final; };
const unanswered = (k) => onClip(k) && !waitingLook(k);
const spiked = (k) => { const a = ST.A[k]; return (a.final && a.qa === ST.q) || (a.look && a.look.q === ST.q && !a.final); };
const slipsIn = (r) => IDS.filter((k) => SL[k].room === r && arrived(k) && (onClip(k) || spiked(k) || SL[k].q === ST.q || (ST.A[k].look && ST.A[k].look.back && ST.A[k].qa === ST.q)));
const flagged = () => ROOMS.filter((r) => IDS.some((k) => SL[k].room === r && unanswered(k)));

function drawStation() {
  const on = !ST.room && ['station', 'quarter', 'last', 'unanswered', 'pages'].includes(ST.step) || ST.step === 'passing';
  const fl = flagged(); const seen = !ST.room && ST.step !== 'tower' && ST.step !== 'result' && ST.step !== 'marks' && ST.step !== 'end' && ST.step !== 'inspect' && ST.step !== 'log' && ST.step !== 'again';
  for (const r of ROOMS) { plates[r].hidden = !seen; plates[r].classList.toggle('cc-flagged', fl.includes(r) && on); flags[r].hidden = !seen || !fl.includes(r); }
  const allIn = fl.length === 0; quarterB.hidden = !seen || ST.step === 'passing'; quarterB.textContent = ST.q >= 6 ? W.tower : W.quarter;
  quarterB.classList.toggle('cc-ready', allIn && on); quarterB.classList.toggle('cc-still', !allIn); }
function placeStation() {
  if (ST.room) return; const A = { call: [-4.55, 0, 3.3], bays: [6.2, 0, 3.3], map: [-4.55, 3.42, 3.3], deck: [6.2, 3.42, 3.0] };
  for (const r of ROOMS) { const [x, y] = proj(X.w(...A[r])); pos(plates[r], x - 32, y - 52); pos(flags[r], x + 36, y - 106); }
  const [qx, qy] = proj(X.w(0, 8.35, 2.0)); quarterB.style.left = `${Math.round(qx)}px`; quarterB.style.top = `${Math.round(qy)}px`; }

// the things of a room, the clips and the spikes, laid along the foot of the room view's left half
function drawRoom() {
  row.replaceChildren(); rings.replaceChildren(); if (!ST.room) { row.hidden = true; return; } row.hidden = false; const r = ST.room;
  const ks = slipsIn(r);
  for (const k of ks) { const sl = SL[k], a = ST.A[k];
    for (const [i, th] of sl.things.entries()) { if (['person', 'table', 'barrier'].includes(th.kind)) continue; if (th.kind === 'tag' && !X.barrier.visible) continue; row.append(token(th, k, i)); }
    if (a.look && a.look.back) row.append(token({ kind: 'answer', ...sl.look }, k, 'look'));
    if (onClip(k)) { const c = el('button', 'cc-clip'); c.type = 'button'; c.dataset.k = k; c.setAttribute('aria-label', sl.words); const mini = el('span', 'cc-mini'); mini.append(el('i'), el('i'), el('i')); const lp = el('span', 'cc-mini-lamps'); for (let i = 0; i < 3; i++) lp.append(el('b', i < sl.lamps ? 'on' : '')); mini.append(lp); c.append(mini);
      if (waitingLook(k)) { c.classList.add('waiting'); const w = el('span', 'cc-waittag', W.waiting); c.append(w); } else c.classList.add('cc-unanswered');
      c.addEventListener('click', (e) => { e.stopPropagation(); openSlip(k); }); row.append(c); }
    else if (a.final) { const sp = el('button', 'cc-spike'); sp.type = 'button'; sp.dataset.k = k; sp.append(el('i', 'cc-spike-pin'), stampEl(answerOf(a), true)); if (spiked(k)) { sp.classList.add('ring'); sp.addEventListener('click', (e) => { e.stopPropagation(); takeBack(k); }); } else sp.disabled = true; row.append(sp); } }
  // the people, the Snow Table, the bay board, the barrier: a small still yellow ring each
  const ringThings = new Map(); for (const k of ks) for (const th of SL[k].things) if (['person', 'table', 'barrier'].includes(th.kind) && (th.kind !== 'barrier' || X.barrier.visible)) ringThings.set(th.kind + (th.who || ''), { th, k });
  ringThings.set(`person${ROOM_WHO[r]}`, ringThings.get(`person${ROOM_WHO[r]}`) || { th: { kind: 'person', who: ROOM_WHO[r] }, k: null });
  if (r === 'bays') ringThings.set('board', ringThings.get('board') || { th: { kind: 'boardRing' }, k: null });
  for (const [key, { th, k }] of ringThings) { const b = el('button', 'cc-ring'); b.type = 'button'; b.dataset.thing = key; b.setAttribute('data-rc-press', ''); b.addEventListener('click', (e) => { e.stopPropagation(); openThing(th, k, b); }); rings.append(b); }
  placeRings(); }
function placeRings() { if (!ST.room) return; for (const b of rings.children) { const key = b.dataset.thing; const p = ringAt(key); if (!p) { b.hidden = true; continue; } b.hidden = false; const [x, y] = proj(p); pos(b, x - 28, y - 28); } }
function ringAt(key) { const S = X.S;
  if (key.startsWith('person')) { const who = key.slice(6); const p = P[who]; if (!p || !p.root.visible) return null; return p.root.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, who === 'sam' ? 1.05 : 1.15, 0)); }
  if (key === 'table') return S.snowTable.root.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(-0.9, 0.12, -0.9));
  if (key === 'barrier') return X.barrier.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.1, 0));
  if (key === 'board' || key === 'boardRing') return S.rooms.bays.board.getWorldPosition(new THREE.Vector3());
  return null; }

// a small token of a thing lying in the room; a click shows it large on the left
function token(th, k, i) { const b = el('button', `cc-tok cc-tok-${th.kind}`); b.type = 'button'; b.dataset.k = k; b.dataset.i = i;
  if (th.kind === 'note' || (th.kind === 'answer' && th.who)) { b.classList.add('rc-paper', 'rc-note', 'cc-tok-note'); b.append(portrait(th.look || th.who, 42)); if (th.time) b.append(el('span', 'rc-time', th.time)); }
  else if (th.kind === 'photo' || th.kind === 'answer') { b.classList.add('rc-paper', 'rc-photo', 'cc-tok-photo'); const img = el('img'); img.alt = ''; img.src = shotOf(th.shot); b.append(img); }
  else if (th.kind === 'board') { b.classList.add('cc-tok-board'); for (const w of th.words) b.append(el('span', '', w)); }
  else if (th.kind === 'gauge') { b.classList.add('rc-paper', 'cc-tok-gauge'); b.append(gauge(th)); }
  else if (th.kind === 'tag') { b.classList.add('rc-paper', 'cc-tok-tag'); b.append(el('span', '', th.words)); }
  else if (th.kind === 'daybook') { b.classList.add('rc-paper', 'cc-tok-daybook'); b.append(el('span', 'cc-db-words', th.words)); }
  openable(b, {}); b.setAttribute('aria-label', th.words ? [].concat(th.words).join(' ') : th.kind);
  b.addEventListener('click', (e) => { e.stopPropagation(); openThing(th, k, b); }); return b; }
function gauge(th) { const g = el('div', 'cc-gauge'); const bar = el('i', 'cc-gauge-bar'); const fill = el('b'); fill.style.width = `${Math.round(th.fill * 100)}%`; bar.append(fill); g.append(bar, el('span', 'cc-gauge-words', th.words)); return g; }
const SHOT = {}; const shotOf = (key) => { if (!SHOT[key]) SHOT[key] = X.photo(key); return SHOT[key]; };

// a thing shown large on the left, beside the open slip
function openThing(th, k, from) { if (!canTouch()) return; acted(); closeChange();
  const key = `${k}:${th.kind}:${th.who || th.shot || ''}`; if (ST.big === key) { closeBig(); return; }
  let paper;
  if (th.kind === 'note' || (th.kind === 'answer' && th.who)) paper = note({ who: th.who, look: th.look, time: th.time || (th.kind === 'answer' ? clock(Q[Math.min(5, ST.A[k].look.q + 1)]) : ''), words: th.words });
  else if (th.kind === 'photo' || th.kind === 'answer') paper = photo({ picture: shotOf(th.shot), words: th.words });
  else if (th.kind === 'board' || th.kind === 'boardRing') { paper = el('div', 'cc-board'); for (const w of (th.words || SL.b.things[0].words)) paper.append(el('span', '', w)); }
  else if (th.kind === 'gauge') { paper = el('div', 'rc-paper cc-big-gauge'); paper.append(gauge(th)); }
  else if (th.kind === 'tag' || th.kind === 'barrier') { paper = photo({ picture: shotOf('table'), words: SL.g.things[0].words }); }
  else if (th.kind === 'table') paper = photo({ picture: shotOf('table') });
  else if (th.kind === 'daybook') { paper = el('div', 'rc-paper cc-daybook'); paper.append(el('div', 'cc-db-line', th.words)); }
  else if (th.kind === 'person') { paper = el('div', 'cc-person'); paper.append(portrait(th.who, 150)); const p = P[th.who]; if (p) { p.nod(); p.smile(2); } SOUND.hm(); }
  if (!paper) return; if (paper.classList.contains('rc-note')) speakable(paper); ST.big = key; big.replaceChildren(paper); big.hidden = false; big.classList.remove('pop'); void big.offsetWidth; big.classList.add('pop'); SOUND.rustle();
  // the two discoveries of noticing (BRIEF.md "Discoveries in this level")
  if ((th.kind === 'tag' || th.kind === 'barrier') && !ST.A.g.final && !ST.A.g.look) found(DISCOVERIES, 'command.changed', { at: from });
  if (th.id === 'eli' && ST.eNeedSeen && !ST.A.e.final && !ST.A.e.look) found(DISCOVERIES, 'command.note', { at: big.firstChild }); }
function closeBig() { if (!ST.big) return; ST.big = null; big.hidden = true; }

// ---- entering and leaving a room ----------------------------------------------------------------------------------------------------------------
function canTouch() { return !ST.paused && !document.body.dataset.instruct && !ST.passing && (ST.step === 'room' || ST.step === 'slip' || ST.step === 'change' || ST.step === 'source'); }
async function enterRoom(r) { if (ST.room || ST.passing || ST.paused || document.body.dataset.instruct || !['station', 'quarter', 'last', 'unanswered'].includes(ST.step)) return; acted();
  ST.room = r; ST.step = 'entering'; SOUND.click(); bubbleHide(); drawStation(); await toCam(X.CAMS[r], 1); ST.step = 'room'; drawRoom(); backB.hidden = false; backDraw();
  const p = P[ROOM_WHO[r]]; if (p) { p.look([...X.CAMS[r].eye]); setTimeout(() => p.look(null), 2500); }
  say([W.p2]); }
const says0 = () => $('say').innerText.trim().length > 0;
function backDraw() { const r = ST.room; if (!r) return; const done = !IDS.some((k) => SL[k].room === r && unanswered(k)); backB.classList.toggle('cc-go', done); backB.classList.toggle('cc-still', !done); }
async function leaveRoom(bySelf = false) { if (ST.paused) return; if (!ST.room || ST.passing || ST.step === 'change') { if (ST.step === 'change') closeChange(); else return; } if (!bySelf) acted(); closeSlip(); closeBig(); bubbleHide();
  ST.room = null; ST.step = 'entering'; backB.hidden = true; row.hidden = true; rings.replaceChildren(); SOUND.click(); await toCam(X.CAMS.station, 1); ST.step = ST.q >= 6 ? 'last' : 'station'; drawStation(); stationWords(); }
function stationWords() { const n = flagged().length; if (n) say([n === 2 && ST.q === 0 && ST.run === 1 ? W.p3 : W.rooms(n)]); else say([ST.q >= 6 ? W.towerNow : W.p4]); }

// ---- a slip open on the right ------------------------------------------------------------------------------------------------------------------------
function openSlip(k) { if (!canTouch()) return; acted(); closeChange(); const sl = SL[k], a = ST.A[k]; ST.open = k; ST.step = 'slip'; a.opened = true; V.tally.poke(); SOUND.whirr();
  panel.replaceChildren(); const col = el('div', 'cc-panel-in');
  if (sl.mark) { const m = slipPaper({ words: sl.mark.words, lamps: sl.mark.lamps, sure: sl.mark.sure }); m.classList.add('cc-mark'); col.append(m); }
  const sp = slipPaper({ words: sl.words, lamps: sl.lamps, sure: sl.sure }); openable(sp, { label: sl.words }); sp.classList.add('cc-slip'); sp.addEventListener('click', (e) => { e.stopPropagation(); openSource(k); }); col.append(sp);
  if (sl.need) { const nc = needCard({ large: true, windows: sl.need.map((ans, i) => ({ question: W.q[i], answer: ans })) }); nc.classList.add('cc-need'); col.append(nc); if (k === 'e') ST.eNeedSeen = true; }
  const ans = el('div', 'cc-answers'); const back = a.look && a.look.back;
  for (const kind of back ? ['go', 'change'] : ['go', 'look', 'change']) { const b = el('button', `btn sun cc-ans cc-ans-${kind}`); b.type = 'button'; b.dataset.answer = kind; b.innerHTML = PIC[kind]; b.append(el('span', '', W[kind])); b.addEventListener('click', (e) => { e.stopPropagation(); answer(k, kind); }); ans.append(b); }
  col.append(ans); panel.append(col); speakable(col); panel.hidden = false; panel.classList.remove('pop'); void panel.offsetWidth; panel.classList.add('pop');
  // Florence's help is about how to check, never what to answer (BRIEF.md step 3)
  if (k === 'c' && !ST.said.c) { ST.said.c = true; say([W.helpC]); }
  else if (k === 'e' && !ST.said.e) { ST.said.e = true; say([W.helpE]); }
  else if (sl.sound && ST.soundLooks >= 2 && !ST.said.sound) { ST.said.sound = true; say([W.helpSound]); } }
function closeSlip() { ST.open = null; panel.hidden = true; if (ST.step === 'slip' || ST.step === 'source') ST.step = 'room'; }
function openSource(k) { if (!canTouch()) return; acted(); closeChange(); const key = `${k}:source`; if (ST.big === key) { closeBig(); return; }
  const card = sourceCard({ lines: SL[k].source.map((l) => ({ ...l, oldWords: 'old news' })) }); ST.big = key; big.replaceChildren(card); big.hidden = false; big.classList.remove('pop'); void big.offsetWidth; big.classList.add('pop'); SOUND.rustle(); }

// ---- the three answers ------------------------------------------------------------------------------------------------------------------------------
function answer(k, kind) { if (ST.open !== k || !canTouch()) return; const sl = SL[k], a = ST.A[k];
  if (kind === 'change') { openChange(k); return; }
  if (kind === 'look') { decide(); a.look = { q: ST.q, back: false }; if (sl.sound) ST.soundLooks++; stamp(k, 'look'); return; }
  decide(); a.final = 'go'; a.qa = ST.q; stamp(k, 'go'); }
function openChange(k) { const sl = SL[k], a = ST.A[k], who = ROOM_WHO[sl.room]; closeBig(); ST.step = 'change'; ST.change = k;
  const opts = (a.look && a.look.back ? sl.changeAfter : sl.change); const row2 = el('div', 'cc-choices');
  for (const [label, val] of opts) { const b = el('button', 'btn sun cc-choice'); b.type = 'button'; b.textContent = label; b.dataset.answer = val; b.addEventListener('click', (e) => { e.stopPropagation(); choose(k, val); }); row2.append(b); }
  bubbleSay(who, sl.sayQ || ' ', row2); if (!sl.sayQ) bub.querySelector('.cc-bub-words').remove(); placeBubble(); }
function closeChange() { if (ST.step !== 'change') return; ST.change = null; bubbleHide(); ST.step = ST.open ? 'slip' : 'room'; }
function choose(k, val) { if (ST.change !== k) return; const sl = SL[k], a = ST.A[k]; bubbleHide(); ST.change = null; ST.step = 'slip';
  if (val === '@hold') { decide(); closeSlip(); SOUND.flap(); drawRoom(); backDraw(); return; }   // the slip stays on its clip, and whatever it was for waits
  if (val === '@look') { decide(); a.look = { q: ST.q, back: false }; stamp(k, 'look'); return; }
  decide(); a.final = val; a.qa = ST.q; stamp(k, val === 'goafter' ? 'go' : 'change'); }
// the slip folds onto the spike with the stamp of its answer, the room's person acts, and Florence says what will now happen
function stamp(k, kind) { const sl = SL[k]; closeSlip(); closeBig(); SOUND.flump(); setTimeout(() => SOUND.click(), 180 / SPEED);
  const who = P[ROOM_WHO[sl.room]]; if (who) { who.nod(); const was = sl.room === 'call' ? 'write' : sl.room === 'map' ? 'point' : 'hold'; who.pose(sl.room === 'call' ? 'mug' : 'point'); setTimeout(() => who.pose(was), 1600); }
  if (sl.room === 'deck' && kind !== 'change') { X.setVehicle('scout', 0.04); setTimeout(() => X.setVehicle('scout', X.where.scout > 0.5 ? 1 : 0), 900); SOUND.hum(); }
  if (sl.room === 'call') SOUND.click();
  const a = ST.A[k]; say([(k === 'b' || k === 'h') && a.final === 'go' ? W.plough : ST.q >= 6 ? W.towerNow : W.p4]);
  writeDaybook(); drawRoom(); backDraw(); }
// the vehicles leave when the quarter passes (RC-6, as the engagement review C recommends): then a small window at the top of the picture shows the garage from the yard. The
// door rolls up in 0.4 seconds, its light falls on the snow, and the vehicle drives past in 1 second. The vehicles of that quarter go one after another, 0.5 seconds apart.
// Nothing else is changed by it: the quarters, the record and the place where each vehicle stands are the game's own, as before
const gar = { list: [], t: 0, next: 0, shown: 0 }; const garW = el('div', 'cc-garage'); garW.hidden = true; garW.append(X.garagePic); box.append(garW);
function sendOut(v) { const at = Math.max(gar.t, gar.next); gar.next = at + 0.5; gar.list.push({ v, at }); gar.shown++; }
function garageTick(d) { if (!gar.list.length) return; gar.t += d; const few = reduced(), shows = [];
  for (const q of [...gar.list]) { const u = gar.t - q.at; if (u < 0) continue; if (!q.said) { q.said = true; if (q.v !== 'scout') { sfx('ratchet'); setTimeout(() => SOUND.purr('task'), 400 / SPEED); } else SOUND.hum('task'); }
    if (u > 1.75) { gar.list.splice(gar.list.indexOf(q), 1); continue; } const k = clamp((u - 0.4) / 1, 0, 1); shows.push({ v: q.v, door: few ? 1 : clamp(u / 0.4, 0, 1), k: few ? 0.5 : k * k * (2 - k) }); }
  garW.hidden = !shows.length; if (shows.length) X.garage(shows); if (!gar.list.length) { garW.hidden = true; gar.t = gar.next = 0; } }
function takeBack(k) { if (!canTouch() || !spiked(k)) return; decide(); const a = ST.A[k];
  if (a.final) { a.final = null; a.qa = null; } else if (a.look) { if (SL[k].sound) ST.soundLooks = Math.max(0, ST.soundLooks - 1); a.look = null; }
  SOUND.creak(); writeDaybook(); drawRoom(); backDraw(); }

// ---- the answers in day.js's words ------------------------------------------------------------------------------------------------------------------
// A slip answered in a later quarter than the one it came in counts as held back (QUESTIONS.md): a sound slip, the hen house and the bus are late.
function dayString(k) { const a = ST.A[k], sl = SL[k]; if (!a.final) return '';
  const fin = a.final === 'goafter' ? 'goafter' : a.final; if (a.look) return `look:${fin}`;
  if (a.qa > sl.q && (sl.sound || (k === 'e' && fin === 'truck') || (k === 'g' && fin === 'mill'))) return `look:${fin}`;
  return fin; }
const dayAnswers = () => Object.fromEntries(IDS.map((k) => [k, dayString(k)]));

// where every vehicle is, made from the answers and from day.js (the truck's two quarters at the snowman, Pop Harris's time)
function trips() { const R = command(dayAnswers()), out = []; const A = ST.A; const qa = (k) => A[k].qa;
  const add = (v, o, b) => { if (o != null && o >= 0) out.push({ v, out: o, back: b }); };
  const fin = (k) => A[k].final;
  if (fin('a') && fin('a') !== 'nosend') add('trundle', qa('a'), qa('a') + 1);
  if (fin('b')) add('plough', qa('b'), qa('b') + 1);
  if (R.slips.c.truckAway.length) add('truck', R.slips.c.truckAway[0], R.slips.c.truckAway[1]);
  if (A.c.look) add('scout', A.c.look.q, A.c.look.q + 1);
  if (fin('d')) add('van', qa('d'), qa('d') + 1);
  const pop = R.slips.e.pop; if (A.e.look) add('scout', A.e.look.q, A.e.look.q + 1); if (fin('e') || pop === hm(16, 45)) { const o = (pop - Q[0]) / 15 - 1; add('truck', o, o + 1); }
  if (fin('h') === 'go' || fin('h') === 'goafter') add('plough', qa('h'), qa('h') + 2);
  if (fin('i') === 'go') add('truck', qa('i'), qa('i') + 1); if (fin('i') === 'plough') add('plough', qa('i'), qa('i') + 1);
  if (fin('k') === 'go' || fin('k') === 'search') { add('truck', qa('k'), qa('k') + 2); add('scout', qa('k'), qa('k') + 2); }
  return out; }
const awayAt = (list, v, t) => list.some((x) => x.v === v && x.out < t && x.back >= t);

// ---- a quarter of an hour passes ------------------------------------------------------------------------------------------------------------------
async function pressQuarter() { if (ST.room || ST.passing || ST.paused || document.body.dataset.instruct) return; if (!['station', 'quarter', 'last', 'unanswered'].includes(ST.step)) return; acted();
  const left2 = ROOMS.filter((r) => IDS.some((k) => SL[k].room === r && unanswered(k)));
  if (left2.length && !ST.warned) { ST.warned = true; ST.step = ST.q >= 6 ? 'last' : 'unanswered'; beep(392, 0.08); say([W.warn(left2)]); drawStation(); return; }
  if (ST.q >= 6) { ST.warned = false; toTower(); return; }
  C.moveOn++; await passQuarter(); }
// while it passes no door can be entered, so the door buttons are grey (cc-passing)
async function passQuarter(bySelf = false, cut = false) { layer.classList.add('cc-passing'); try { await quarterPasses(bySelf, cut); } finally { layer.classList.remove('cc-passing'); } }
async function quarterPasses(bySelf, cut) { ST.warned = false; ST.passing = true; ST.step = 'passing'; drawStation(); drawPause(); point(null); bubbleHide(); if (bySelf) say(cut ? [W.passed, W.cut] : [W.passed]);
  const from = ST.q, to = ST.q + 1, began = Q[from] + ST.min, dur = ST.repeat ? 2 : 4, list = trips(); busy(true);
  const moving = ['plough', 'truck', 'van', 'trundle', 'scout'].map((v) => ({ v, a: awayAt(list, v, from) ? 1 : 0, b: awayAt(list, v, to) ? 1 : 0 })).filter((m) => m.a !== m.b);
  for (const m of moving) { if (m.v !== 'scout' && m.v !== 'trundle') SOUND.puff(); else SOUND.hum(); if (m.b) sendOut(m.v); }
  if (IDS.some((k) => SL[k].room === 'call' && ST.A[k].final && ST.A[k].qa === from)) { P.sam.pose('mug'); SOUND.click(); }
  const newRooms = IDS.filter((k) => SL[k].q === to).map((k) => SL[k].room);
  if (newRooms.length) X.tallyAt(X._tallyRoom || 'call');
  const lampsNow = from === 5 && ST.A.l.final && !ST.A.l.look && ST.A.l.qa === 5;
  await tw(dur, (k) => { const m0 = began + (Q[from] + 15 - began) * k; X.setTime(Math.round(m0)); for (const m of moving) X.setVehicle(m.v, m.a + (m.b - m.a) * ease(clamp(k * 1.25, 0, 1)));
    if (newRooms.length) X.tallyTo(newRooms[newRooms.length - 1], clamp(k * 1.3, 0, 1));
    if (lampsNow && k > 0.5) V.lamps(1, false); });
  busy(false); P.sam.pose('write'); if (newRooms.length) X._tallyRoom = newRooms[newRooms.length - 1];
  ST.q = to; clockBack(); X.setTime(to < 6 ? Q[to] : END); SOUND.chime();
  for (const k of IDS) { const a = ST.A[k]; if (a.look && !a.back && a.look.q === from) a.look.back = true; }
  ST.passing = false; drawStation(); writeDaybook();
  // the clock closed a slip without an answer: the two sentences wait for "Next" (PROUD-PLAN.md, "Small faults", item 3)
  if (bySelf && cut) { ST.step = 'quarter-cut'; await hold([W.passed, W.cut], HOLD); }
  // 16:15: the snow thickens and Captain Ife puts a striped barrier on the Snow Table's Farm Lane
  if (to === 3) { ST.step = 'quarter-1615'; V.setSnowfall(1.0); P.ife.pose('point'); P.ife.look(X.w(-4.4, 4.4, 0.3).toArray()); SOUND.knock(); await sleep(0.6); X.barrier.visible = true; SOUND.clink(); await sleep(1.4); V.setSnowfall(0.75); P.ife.look(null);
    await hold([W.changed], HOLD); }
  ST.step = ST.q >= 6 ? 'last' : 'station'; drawStation(); stationWords(); }

// ---- the clock runs by itself (game/PART-2-PLAN.md section 5) --------------------------------------------------------------------------------------------
// A quarter lasts 120 seconds in the first run and 80 when the evening is run again. The time counts only while the child can act: not while a page or a
// held sentence shows, not while the camera glides or a quarter passes, not while "Pause" is on, and not after 17:00. ?clock=off keeps it still.
const CLOCK_ON = QS.get('clock') !== 'off', COUNTS = ['station', 'unanswered', 'room', 'slip', 'change', 'source'];
const quarterLen = () => ST.quarterSec || (ST.repeat ? 80 : 120);
const clockBack = () => { ST.sec = 0; ST.min = 0; ST.belled = false; };
function setPause(on) { if (on === ST.paused) return; acted(); ST.paused = on; life.pause(on); pauseB.textContent = on ? W.carryOn : W.pause; pauseB.classList.toggle('cc-on', on); pauseB.classList.toggle('cc-still', !on);
  layer.classList.toggle('cc-paused', on); left.classList.toggle('cc-paused', on); SOUND.click(); says(on ? [W.paused] : lastSay); }
function drawPause() { pauseB.hidden = !(CLOCK_ON && ST.q < 6 && !ST.passing && !document.body.dataset.instruct && (COUNTS.includes(ST.step) || ST.step === 'entering')); }
let clockAt = performance.now();
setInterval(() => { const now = performance.now(), dt = Math.min(3, (now - clockAt) / 1000) * SPEED; clockAt = now; drawPause();
  if (!CLOCK_ON || ST.paused || ST.passing || ST.q >= 6 || document.hidden || document.body.dataset.instruct || !COUNTS.includes(ST.step)) return;
  ST.sec += dt; const m = Math.min(14, Math.floor(ST.sec / quarterLen() * 15)); if (m !== ST.min) { ST.min = m; X.setTime(Q[ST.q] + m, undefined, m >= 13); }
  if (m >= 13 && !ST.belled) { ST.belled = true; SOUND.chime(); if (!ST.room) { bubbleHide(); say([W.soon]); } else if (ST.step === 'room' && !ST.big) say([W.soon]); }
  if (ST.sec >= quarterLen()) timeUp(); }, 200);
// the quarter is up: whatever lies open closes without an answer, the child comes back to the whole station, and the quarter passes without the warning
// Florence says so when the slip that lay open (or the slip of the note, photograph or source card that lay open) has no answer yet
async function timeUp() { const openK = ST.open || (ST.big ? ST.big.split(':')[0] : null), cut = !!SL[openK] && unanswered(openK); closeChange(); closeSlip(); closeBig(); if (ST.room) await leaveRoom(true); await passQuarter(true, cut); }

// ---- 17:00: the tower, and the result evidence first -------------------------------------------------------------------------------------------------
const PLACE = (() => { const pr = PLACES.pineRow, house = (i) => [pr.x - 7.4 + i * 2.95, pr.z - 0.6], st = (x, z) => { const p = X.st(x, 0, z); return [p[0], p[2]]; };
  return { school: { at: [PLACES.schoolHall.x, PLACES.schoolHall.z], glow: 'school' }, town: { at: ROADS.town.pts[2] }, pond: { at: [PLACES.millPond.x + 1.5, PLACES.millPond.z - 1] },
    ade: { at: house(1), glow: 'ade' }, pop: { at: house(4), glow: 'pop' }, station: { at: st(0.95, 2.2) }, ford: { at: [PLACES.ford.x, PLACES.ford.z - 3] }, bridge: { at: [PLACES.bridgeHill.x, PLACES.bridgeHill.z] },
    finch: { at: house(5), glow: 'pineRow' }, bays: { at: st(6.25, 3) }, brook: { at: [PLACES.brookHouse.x, PLACES.brookHouse.z], glow: 'brook' }, lamps: { at: [PLACES.beaconCross.x, PLACES.beaconCross.z] } }; })();
const placeV = (k) => { const p = PLACE[SL[k].place].at; return new THREE.Vector3(p[0], V.groundAt(p[0], p[1]) + 1.2, p[1]); };
// the time help came for a slip that was late: day.js's own time where it gives one, or the quarter after the slip was finally answered (QUESTIONS.md)
function lateTime(R, k) { if (k === 'e') return clock(R.slips.e.pop); if (k === 'g' && R.slips.g.home) return clock(R.slips.g.home); const a = ST.A[k]; if (!a.final) return clock(END); return clock(Q[Math.min(5, a.qa)] + 15); }
async function toTower() { if (ST.step !== 'last') return; C.moveOn++; acted(); ST.step = 'tower'; drawStation(); say([]); setTray([]); point(null);
  writeDaybook(); const R = command(dayAnswers()); ST.R = R;
  // the camera rises to the watch tower's window; Captain Ife stands beside it; the road lamps are lit, or she lights them now
  for (const n of ['sam', 'bo', 'kofi', 'juno']) P[n].look(null);
  P.ife.at(...X.st(X.IFE_TOWER[0], X.IFE_TOWER[1], X.IFE_TOWER[2])).face(X.IFE_TOWER[3]); P.ife.pose('stand'); V.lightAll(0.15, true);
  for (const k of IDS) { const g = PLACE[SL[k].place].glow; if (g) V.light(g, 0, true); }
  V.setSnowfall(0.35); P.ife.look([...X.CAMS.tower.eye]); await toCam(X.CAMS.tower, ST.repeat ? 1.2 : 2);
  // a held breath, and then the one great switch on the desk is the next press; after 6 seconds without a press it is thrown by itself
  hushed(0.5); const h0 = s.hemi.intensity; await breath({ sec: 0.8, music: false, dim: (k) => { s.hemi.intensity = h0 * (1 - 0.35 * k); } }); await bigSwitch(); P.ife.nod();
  // the camera looks out over the valley in the blue evening, and the twelve places show what happened, in the order of the clock
  busy(true); say([W.windowsSay]); quietFor(Infinity); await outOfTower(h0); X.desk.visible = false;   /* the switch has done its work: nothing yellow stays in the tower that cannot be pressed */
  const lit = lightValley(R); V.setCentre(resultCam().at ? [resultCam().at[0], resultCam().at[2]] : [0, 0], 70); ST.step = 'result';   // round 2 item 6: the band while the windows come on
  const r = { R, answers: dayAnswers(), A: JSON.parse(JSON.stringify(ST.A)), counts: { onTime: R.onTime, late: R.late, wrong: R.wrong.length } }; ST.tries.push(r); ST.shown = ST.tries.length - 1;
  writeRecord(r); await showPlaces(r, false, lit); busy(false);
  showCards(r); if (R.onTime >= 10 && R.wrong.length === 0) found(DISCOVERIES, 'command.evening', { at: cards });
  await hold([resultSentence(R)], HOLD); showMarks(r); }
// the result's view: from the valley camera's side, nearer, aimed at the middle of the twelve places
let RC = null;
// engagement review C, Rescue Crew, number 3: the camera does not fly out through the tower's roof. The light dips for 0.2 seconds, the picture cuts to a place outside the tower's
// windows that looks out over the valley, and the rest of the second is a glide from there to the view of the whole valley
async function outOfTower(h0) { const c = resultCam(), e = new THREE.Vector3(...c.eye), f = new THREE.Vector3(...c.at).sub(e).setY(0).normalize(), t = new THREE.Vector3(...X.CAMS.tower.eye), side = new THREE.Vector3(-f.z, 0, f.x);
  const dip = (k) => { s.hemi.intensity = h0 * (1 - 0.65 * k); }; await tw(0.1, dip);
  const eye = t.clone().addScaledVector(side, 6).addScaledVector(f, -1), at = eye.clone().addScaledVector(f, 40).setY(eye.y - 9);
  await toCam({ eye: eye.toArray(), at: at.toArray(), fov: c.fov }, 0.01); await tw(0.1, (k) => dip(1 - k)); s.hemi.intensity = h0; await toCam(c, 0.8); }
function resultCam() { if (RC) return RC; const c = new THREE.Vector3(); for (const k of IDS) c.add(placeV(k)); c.multiplyScalar(1 / IDS.length);
  const v = X.CAMS.valley, d = new THREE.Vector3(v.eye[0] - v.at[0], v.eye[1] - v.at[1], v.eye[2] - v.at[2]).normalize();
  let far = 0; for (const k of IDS) far = Math.max(far, placeV(k).distanceTo(c));
  // the camera comes nearer along the same line until the twelve places fill the picture from 80 pixels inside the left edge to 80 inside the right,
  // keeping their rings clear of the counts at the top and the marks at the bottom (PROUD-PLAN item 10)
  const at = [c.x, c.y - 1.5, c.z], W0 = view.clientWidth || 1280, H0 = view.clientHeight || 528, tc = new THREE.PerspectiveCamera(40, W0 / H0, 0.1, 2000);
  const span = (dd, lift = 0) => { tc.position.copy(c).addScaledVector(d, dd); tc.lookAt(...at); tc.updateMatrixWorld(); const up = new THREE.Vector3(0, 1, 0).applyQuaternion(tc.quaternion);
    tc.position.addScaledVector(up, lift); tc.updateMatrixWorld(); tc.updateProjectionMatrix(); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const k of IDS) { const p = placeV(k).project(tc), [x, y] = toBox((p.x + 1) / 2 * W0, (1 - p.y) / 2 * H0); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    return { x0, x1, y0, y1, up }; };
  // the points of the places must lie between 182 (their rings then clear the counts at the top) and 440 (above the marks), and 80 inside each side
  const fits = (dd) => { const q = span(dd); return q.x0 >= 80 && q.x1 <= 1200 && q.y1 - q.y0 <= 440 - 182; };
  let lo = far * 0.4, hi = far / Math.tan((40 / 2) * Math.PI / 180) * 0.95; for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; if (fits(m)) hi = m; else lo = m; }
  // then the camera moves up or down (not round), so that the places sit in the middle of that band
  const q0 = span(hi), perPx = 2 * hi * Math.tan((40 / 2) * Math.PI / 180) / 528, lift = ((182 + 440) / 2 - (q0.y0 + q0.y1) / 2) * perPx;
  const eye = c.clone().addScaledVector(d, hi).addScaledVector(q0.up, lift), at2 = new THREE.Vector3(...at).addScaledVector(q0.up, lift);
  RC = { eye: eye.toArray(), at: at2.toArray(), fov: 40 }; return RC; }
// the great switch: a yellow ring round its grip, with the turning outline, as round everything that can be pressed in this level's pictures
const switchB = el('button', 'cc-ring cc-switch'); switchB.type = 'button'; switchB.hidden = true; switchB.setAttribute('data-rc-press', ''); switchB.setAttribute('aria-label', W.switchSay); box.append(switchB); let throwIt = null; switchB.addEventListener('click', (e) => { e.stopPropagation(); if (throwIt) throwIt(true); });
const placeSwitch = () => { if (switchB.hidden) return; const [x, y] = proj(X.gripAt()); pos(switchB, x - 46, y - 46); };
async function bigSwitch() { X.switchTo(0); X.desk.visible = true; P.ife.pose('point'); ST.step = 'switch'; busy(false); switchB.hidden = false; placeSwitch(); say([W.switchSay]); C.thrown = null;
  const byChild = await new Promise((res) => { const t = setTimeout(() => throwIt(false), 6000 / SPEED); throwIt = (me) => { clearTimeout(t); throwIt = null; res(me); }; }); if (byChild) { C.moveOn++; acted(); } C.thrown = byChild ? 'child' : 'itself';
  switchB.hidden = true; ST.step = 'tower'; sfx('clunk'); run(0.16, (k) => X.switchTo(k)); setTimeout(() => P.ife.pose('stand'), 900 / SPEED); }
// RC-1: the five road lamps (the lamps of the valley in five parts, from the station outwards) and then the twelve places light in one wave of 2.4 seconds,
// each with its note, ending in a large chord. A place that stays dark is a quiet gap: nothing lights and nothing sounds when its turn comes. Lamps that the
// child has had lit already flare once more, so that they answer too
function lightValley(R) { const order = IDS.slice().sort((p, q) => SL[p].q - SL[q].q), c = [STATION.at[0], STATION.at[1]], far = (l) => Math.hypot(l.lp.position.x - c[0], l.lp.position.z - c[1]), all = [...V.roadLamps].sort((a, b) => far(a) - far(b)), things = [];
  for (let i = 0; i < 5; i++) things.push({ at: [i + 1, 0, 0], on: () => { for (const l of all.slice(Math.floor(i * all.length / 5), Math.floor((i + 1) * all.length / 5))) { l.want = 1; if (l.k > 0.5) l.k = 2; } } });
  let last = 5; order.forEach((k, i) => { if (R.slips[k].end !== 'onTime') return; last = i + 6; things.push({ at: [last, 0, 0], on: () => { const g = PLACE[SL[k].place].glow; if (g) { V.light(g, 1, false); V.swell(g, 1); } addPool(k, 'onTime'); C.lit++; } }); });
  clearPools(); C.lit = 0; for (const k of IDS) { const g = PLACE[SL[k].place].glow; if (g) { V.light(g, 0, true); V.swell(g, 0); } }
  return run(0.3, () => {}).then(() => wave({ from: [0, 0, 0], things, sec: 2.4 * last / 17, size: 'l' })); }
// round 2 item 6: a flat square of light on the snow in front of each place as its window comes on: amber when it went as it should, blue-grey when
// late or not needed (the flag for "not needed" stays, so colour is never alone)
const pools = []; const clearPools = () => { for (const m of pools.splice(0)) { m.parent && m.parent.remove(m); m.material.dispose(); } }; const poolGeo = new THREE.PlaneGeometry(2.2, 2.2); /* a lit place's pool is 40 per cent larger and warmer (RC-1) */ poolGeo.rotateX(-Math.PI / 2);
function addPool(k, end) { const p = PLACE[SL[k].place].at, e = resultCam().eye, dx = e[0] - p[0], dz = e[2] - p[1], L = Math.hypot(dx, dz) || 1, x = p[0] + dx / L * 2.0, z = p[1] + dz / L * 2.0;
  const ok = end === 'onTime', m = new THREE.Mesh(poolGeo, new THREE.MeshBasicMaterial({ color: ok ? '#ffa848' : '#7f93b8', transparent: true, opacity: ok ? 0.72 : 0.25, blending: ok ? THREE.NormalBlending : THREE.AdditiveBlending, fog: !ok, depthWrite: false }));
  if (ok) m.scale.set(1.4, 1, 1.4); m.position.set(x, V.groundAt(x, z) + 0.05, z); m.renderOrder = 3; V.root.add(m); pools.push(m); }
async function showPlaces(r, quick, lit = null) { places.replaceChildren(); if (!lit) clearPools(); const R = r.R; X.showSnowman(true, R.slips.c.end === 'wrong' ? 'rescue' : 'plain');
  const order = IDS.slice().sort((p, q) => SL[p].q - SL[q].q);
  if (lit) { await lit; quietFor(3); opened(); } else for (const k of IDS) { const g = PLACE[SL[k].place].glow; if (g) { V.light(g, 0, true); V.swell(g, 0); } }
  for (const k of order) { const end = R.slips[k].end, m = el('div', `cc-place ${end}`); m.dataset.k = k;
    const ring = el('button', 'cc-ring cc-place-ring'); ring.type = 'button'; ring.setAttribute('data-rc-press', ''); ring.setAttribute('aria-label', SL[k].words); ring.addEventListener('click', (e) => { e.stopPropagation(); inspect(k); }); m.append(ring);
    if (end === 'late') m.append(el('span', 'cc-place-time rc-on-picture', lateTime(R, k)));
    if (end === 'wrong') { const f = el('span', 'cc-place-flag'); f.innerHTML = '<svg viewBox="0 0 40 46" aria-hidden="true"><rect x="3" y="2" width="3" height="42" fill="#3a3e48"/><path d="M6 4 H36 V24 H6 Z" fill="#f4f0e4" stroke="#1d2433" stroke-width="2"/><path d="M12 9 L30 19 M30 9 L12 19" stroke="#a8362a" stroke-width="3.2" stroke-linecap="round"/></svg>'; m.append(f); }
    places.append(m); placePlaces(); if (!lit || end !== 'onTime') addPool(k, end);
    const g = PLACE[SL[k].place].glow; if (g && !lit) { V.light(g, end === 'onTime' ? 1 : 0, false); if (end === 'onTime') V.swell(g, 1); }   // amber when it went as it should, blue-grey when late or not needed (PROUD-PLAN item 10)
    if (!lit) { if (end === 'onTime') beep(660, 0.06, 'triangle', 0.04); else if (end === 'late') beep(440, 0.08, 'triangle', 0.035); else SOUND.knock(); }
    if (k === 'c' && end === 'wrong') { SOUND.laugh(); }
    }
  // the other windows of the valley stay softer than the windows of the twelve decisions that went as they should
  const mine = new Set(IDS.map((k) => PLACE[SL[k].place].glow).filter(Boolean)); const keep = {}; for (const k of IDS) { const g = PLACE[SL[k].place].glow; if (g) keep[g] = Math.max(keep[g] ?? 0, R.slips[k].end === 'onTime' ? 1 : 0); }
  V.lightAll(0.45, false); for (const g of mine) V.light(g, keep[g], false); }
// each ring, 40 pixels across, stands 30 pixels above its place on a thin stalk; the rings of decisions that share one building stand in a row above it,
// 8 pixels apart, and no two rings touch (PROUD-PLAN item 10)
const RING = 40, STALK = 30, GAP = 8;
function placePlaces() { const list = [...places.children].map((m) => { const [x, y] = proj(placeV(m.dataset.k)); return { m, x, y, key: SL[m.dataset.k].place }; });
  const groups = new Map(); for (const q of list) { if (!groups.has(q.key)) groups.set(q.key, []); groups.get(q.key).push(q); }
  for (const g of groups.values()) { const n = g.length, cx = g.reduce((a, q) => a + q.x, 0) / n, cy = g.reduce((a, q) => a + q.y, 0) / n; g.sort((a, b) => a.m.dataset.k.localeCompare(b.m.dataset.k));
    g.forEach((q, i) => { q.rx = cx + (i - (n - 1) / 2) * (RING + GAP); q.ry = cy - STALK - RING / 2; q.bx = cx; q.by = cy; }); }
  // rings of different buildings that would still touch are moved apart sideways
  const all = list.slice().sort((a, b) => a.rx - b.rx); for (let pass = 0; pass < 4; pass++) for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const a = all[i], b = all[j];
    if (Math.abs(a.ry - b.ry) < RING + GAP && Math.abs(a.rx - b.rx) < RING + GAP) { const push = (RING + GAP - Math.abs(a.rx - b.rx)) / 2 + 0.5, s2 = a.rx <= b.rx ? 1 : -1; a.rx -= push * s2; b.rx += push * s2; } }
  // round 2 item 6: a late time at the station stands 8 pixels under the station's lowest ring, not over the station where the count line runs
  const stationRings = list.filter((q) => q.key === 'station'), stationLow = stationRings.length ? Math.max(...stationRings.map((q) => q.ry + RING / 2)) : 0;
  for (const q of stationRings) { const t = q.m.querySelector('.cc-place-time'); if (t) { t.style.top = `${Math.round(stationLow - (q.ry - RING / 2) + 8)}px`; t.style.zIndex = '2'; } }
  for (const q of list) { pos(q.m, q.rx - RING / 2, q.ry - RING / 2); const dx = q.bx - q.rx, dy = q.by - (q.ry + RING / 2); q.m.style.setProperty('--sx', `${dx.toFixed(1)}px`); q.m.style.setProperty('--sl', `${Math.hypot(dx, dy).toFixed(1)}px`); q.m.style.setProperty('--sa', `${Math.atan2(-dx, dy).toFixed(3)}rad`); } }
const cap = (s2) => s2.charAt(0).toUpperCase() + s2.slice(1);
function resultSentence(R) { let s2 = `${cap(NUM[R.onTime].toLowerCase())} of the twelve went as they should.`;
  if (R.slips.e.end === 'late' && R.slips.e.pop === hm(16, 30) && R.slips.c.truckAway.includes(2)) s2 += ' Pop Harris waited until 16:30, because the truck crew were at the snowman.';
  return s2; }
function cardsOf(c, small = false) { const g = el('div', `cc-cardset${small ? ' small' : ''}`); for (const w of [W.cardOn(c.onTime), W.cardLate(c.late), W.cardWrong(c.wrong)]) g.append(el('div', 'rc-paper cc-card', w)); return g; }
function showCards(r) { cards.replaceChildren(cardsOf(r.counts)); if (ST.tries.length > 1 && r !== ST.tries[0]) { const f = cardsOf(ST.tries[0].counts, true); f.prepend(el('span', 'cc-first-label', '')); cards.append(f); } cards.hidden = false; SOUND.rustle(); }
function markOf(m) { return el('i', `mark ${m === 'tick' ? 'g' : m === 'dash' ? 'f' : 'p'}`, MARK[m === 'tick' ? 'g' : m === 'dash' ? 'f' : 'p']); }
function showMarks(r, quiet = false) { ST.step = 'marks'; const R = r.R; marks.replaceChildren();
  [[W.mark1, R.marks[0]], [W.mark2, R.marks[1]]].forEach(([w, m]) => { const line = el('div', 'cc-markline rc-on-picture'); line.append(el('span', '', w), markOf(m)); marks.append(line); }); marks.hidden = false;
  if (!quiet) { if (R.marks[0] === 'tick' && R.marks[1] === 'tick') { chime(); bright(); } else SOUND.knock(); }
  const both = R.marks[0] === 'tick' && R.marks[1] === 'tick';
  for (const m of places.children) m.classList.toggle('another', !both && m.classList.contains('late') || !both && m.classList.contains('wrong'));
  const ringed = [...places.children].some((m) => m.classList.contains('another')); if (ringed) ST.w5said = true; say(ringed ? [W.w5] : [resultSentence(R)]); // the band never grows (PROUD-PLAN item 2)
  logB.hidden = false; drawTries();
  const againB = btn(W.again, `sun cc-again${both ? ' cc-still' : ''}`, () => runAgain()), finB = btn(W.finish, `sun cc-finish${both ? '' : ' cc-still'}`, () => toEnd());
  setTray([againB, finB]); }
function drawTries() { triesEl.replaceChildren(); if (ST.tries.length < 2) { triesEl.hidden = true; return; }
  ST.tries.forEach((t, i) => { const b = el('button', `btn sun cc-try${i === ST.shown ? ' on' : ''}`); b.type = 'button'; b.append(windowsPic(t), el('span', 'cc-try-words', `${W.cardOn(t.counts.onTime)} ${W.cardLate(t.counts.late)} ${W.cardWrong(t.counts.wrong)}`)); b.dataset.pressRing = 'no';
    b.addEventListener('click', (e) => { e.stopPropagation(); showTry(i); }); triesEl.append(b); }); triesEl.hidden = false; }
function windowsPic(t) { const s2 = el('span', 'cc-winpic'); for (const k of IDS) s2.append(el('i', t.R.slips[k].end)); return s2; }
async function showTry(i) { if (!['marks', 'inspect', 'log'].includes(ST.step)) return; acted(); closeSheet(); ST.shown = i; const t = ST.tries[i]; await showPlaces(t, true); cards.replaceChildren(cardsOf(t.counts)); if (i !== 0) { const f = cardsOf(ST.tries[0].counts, true); cards.append(f); } showMarks(t, true); }

// ---- inspecting one place, and the log of the three answers -----------------------------------------------------------------------------------------------
function inspect(k) { if (!['marks', 'inspect', 'log'].includes(ST.step)) return; acted(); const t = ST.tries[ST.shown], a = t.A[k], sl = SL[k], R = t.R;
  ST.step = 'inspect'; sheet.replaceChildren(); sheet.className = 'cc-sheet inspect';
  const c1 = el('div', 'cc-col'); if (sl.mark) c1.append(slipPaper({ words: sl.mark.words, lamps: sl.mark.lamps, sure: sl.mark.sure })); c1.append(slipPaper({ words: sl.words, lamps: sl.lamps, sure: sl.sure }));
  const c2 = el('div', 'cc-col cc-col-ans'); if (a.final || a.look) { if (a.look) c2.append(stampEl('look')); if (a.final) c2.append(stampEl(a.final === 'go' || a.final === 'goafter' ? 'go' : 'change')); }
  const c3 = el('div', 'cc-col'); const th = sl.things.find((x) => !['person', 'table', 'barrier', 'tag'].includes(x.kind)) || sl.things[0];
  if (th.kind === 'note') c3.append(note({ who: th.who, look: th.look, time: th.time, words: th.words })); else if (th.kind === 'photo') c3.append(photo({ picture: shotOf(th.shot) })); else if (th.kind === 'gauge') { const g = el('div', 'rc-paper cc-big-gauge'); g.append(gauge(th)); c3.append(g); } else if (th.kind === 'board') { const b2 = el('div', 'cc-board'); for (const w of th.words) b2.append(el('span', '', w)); c3.append(b2); } else if (th.kind === 'daybook') { const d = el('div', 'rc-paper cc-daybook'); d.append(el('div', 'cc-db-line', th.words)); c3.append(d); } else if (th.kind === 'person') { const p = el('div', 'cc-person'); p.append(portrait(th.who, 110)); c3.append(p); }
  if (a.look && sl.look) { if (sl.look.kind === 'photo') c3.append(photo({ picture: shotOf(sl.look.shot) })); else c3.append(note({ who: sl.look.who, words: sl.look.words })); }
  sheet.append(c1, c2, c3); sheet.hidden = false; cards.hidden = true; SOUND.rustle();
  const line = inspectSentence(k, a, R); say([line || resultSentence(R)]); }
function inspectSentence(k, a, R) { const end = R.slips[k].end, sl = SL[k];
  if (k === 'c' && a.look) return 'Tally was very sure about the pond. Juno’s note said the shape had not moved for twenty minutes. A look showed a snowman.';
  if (k === 'c' && a.final === 'nosend') return 'It was a snowman. You did not know that when you decided. When it might be a person on ice, a look costs little.';
  if (k === 'e' && !a.look && a.final === 'truck' && end === 'onTime') return 'Tally read the word ‘hens’. Sam’s note said a person was shut in without a coat. You changed it at once, and Pop was out by 16:15.';
  if (sl.sound && end === 'onTime') return `Everything in ${ROOM_NAME[sl.room].replace('the vehicle bays', 'the bays')} agreed with Tally, and you let it go ahead. That was all it needed.`;   // the brief's sentence for the bays; the other rooms are NEW-WORDS
  return null; }
function closeSheet() { sheet.hidden = true; if (ST.step === 'inspect' || ST.step === 'log') { ST.step = 'marks'; cards.hidden = false; } }
function showLog() { if (!['marks', 'inspect', 'log'].includes(ST.step)) return; acted(); if (ST.step === 'log') { closeSheet(); return; } const t = ST.tries[ST.shown]; ST.step = 'log'; sheet.replaceChildren(); sheet.className = 'cc-sheet log';
  for (const kind of ['go', 'look', 'change']) { const col = el('div', 'cc-logcol'); col.append(stampEl(kind)); for (const k of IDS) { const a = t.A[k]; if (!a.final && !a.look) continue; if (answerOf(a) !== kind) continue; col.append(el('div', 'cc-logslip', SL[k].words)); } sheet.append(col); }
  speakable(sheet); sheet.hidden = false; cards.hidden = true; SOUND.rustle(); }

// ---- the record and the Day Book --------------------------------------------------------------------------------------------------------------------------
const shapeOf = (A) => Object.fromEntries(IDS.map((k) => { const a = A[k]; const ans = answerOf(a); const fin = a.final; return [k, { answer: a.final || a.look ? ans : null, then: a.look ? fin : fin && fin !== 'go' ? fin : null, at: a.qa != null ? clock(Q[Math.min(5, a.qa)]) : a.look ? clock(Q[a.look.q]) : null }]; }));
const resOf = (R) => ({ onTime: R.onTime, late: R.late, wrong: R.wrong.length, popAt: clock(R.pop), marks: R.marks });
function writeRecord(r) { const cur = record.has('command') ? record.get('command') : null; const out = { answers: shapeOf(r.A), last: resOf(r.R), tries: (cur && cur.tries ? cur.tries : 0) + 1 };
  out.first = cur && cur.first ? cur.first : resOf(r.R); record.put('command', out); }
function writeDaybook() { const lines = []; for (const k of IDS) { const a = ST.A[k]; if (a.look) lines.push({ time: clock(Q[a.look.q]), answer: 'look', about: k }); if (a.final) lines.push({ time: clock(Q[Math.min(5, a.qa)]), answer: a.final === 'go' ? 'go' : 'change', about: k }); }
  lines.sort((p, q) => (p.time < q.time ? -1 : p.time > q.time ? 1 : 0)); record.daybookSet('command', lines); }

// ---- running the evening again, and the end ----------------------------------------------------------------------------------------------------------------
async function runAgain() { if (!['marks', 'inspect', 'log'].includes(ST.step)) return; C.decisions++; acted(); ST.step = 'again'; closeSheet(); ST.step = 'again'; setTray([]); logB.hidden = true; marks.hidden = true; cards.hidden = true; triesEl.hidden = true; places.replaceChildren();
  await toCam(X.CAMS.station, 1.6); resetEvening(); const from = END, to = Q[0]; tw(1.6, (k) => X.setTime(Math.round(from + (to - from) * ease(k)))); SOUND.creak();
  await hold([W.backTo], HOLD); ST.step = 'station'; drawStation(); stationWords(); }
function resetEvening() { clearPools(); X.desk.visible = false; for (const k of IDS) { const g = PLACE[SL[k].place].glow; if (g) V.swell(g, 0); } clockBack(); ST.q = 0; ST.A = fresh(); ST.run++; ST.repeat = true; ST.warned = false; ST.room = null; ST.open = null; ST.big = null; X.barrier.visible = false; V.setSnowfall(0.55); V.lamps(0, true); V.lightAll(0, true);
  for (const v of ['plough', 'truck', 'van', 'trundle', 'scout']) X.setVehicle(v, 0); X.showSnowman(false, 'plain'); X.tallyAt('call'); X._tallyRoom = 'call';
  for (const [n, p] of Object.entries(X.HOME)) { P[n].at(...X.st(p[0], p[1], p[2])).face(p[3]); P[n].pose(n === 'sam' ? 'write' : n === 'ife' ? 'point' : n === 'kofi' ? 'stand' : 'hold'); P[n].look(null); }
  X.setTime(Q[0]); }
async function toEnd() { if (!['marks', 'inspect', 'log'].includes(ST.step)) return; C.moveOn++; acted(); closeSheet(); ST.step = 'end'; setTray([]); logB.hidden = true; marks.hidden = true; cards.hidden = true; triesEl.hidden = true; places.replaceChildren();
  await toCam(X.CAMS.tower, 2); P.ife.look([...X.CAMS.tower.eye]); P.ife.pose('point'); setTimeout(() => { P.ife.pose('stand'); if (P.ife.smile) P.ife.smile(4); }, 900); V.station.beacon(true); chord({ size: 'l' });   /* the recorded tune belongs to the reward */
  try { if (FRAMED) window.parent.postMessage({ rescueCrew: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  const R = ST.tries[ST.tries.length - 1].R;
  await hold([W.endIfe], IFE_HOLD); bubbleHide(); await hold([R.onTime === 12 ? W.endGood : W.endSome], HOLD); await hold([W.endHill], HOLD); say([W.endHill]);
  setTray([btn(NEXT || W.playAgain, 'sun', () => { C.moveOn++; acted(); try { if (FRAMED) window.parent.postMessage({ rescueCrew: 'next', part: PART }, '*'); else location.href = location.pathname; } catch (e) { location.href = location.pathname; } })]); }

// ---- a click on the snow, the sky or a wall that does nothing: the soft note and W10 ---------------------------------------------------------------------------
view.addEventListener('click', (e) => { if (e.target.closest('button, .band, .press-corner, .cc-big, .cc-panel, .rc-bubble, .cc-row, .cc-sheet, .disc-slip, .ins-layer, .cc-cards, .spk')) return;
  if (ST.paused) { beep(392, 0.08); return; }
  if (ST.step === 'change') { closeChange(); return; } if (ST.big) { closeBig(); return; } if (ST.open) { closeSlip(); return; }
  if (['inspect', 'log'].includes(ST.step)) { closeSheet(); return; }
  if (['station', 'quarter', 'room', 'last'].includes(ST.step) && !document.body.dataset.instruct) { beep(392, 0.08); say([W.w10]); } });

// ---- every picture ---------------------------------------------------------------------------------------------------------------------------------------
let heldFor = 0;   // "Pause" holds everything that moves: the valley's own time stands still
s.tick = (t0, dt0) => { if (ST.paused) heldFor += dt0; const t = t0 - heldFor, dt = ST.paused ? 0 : dt0; garageTick(dt * SPEED); V.tick(t, dt, cam.position); placeSwitch(); placeStation(); placeRings(); placeBubble(); if (places.childElementCount) placePlaces();
  for (const r of ROOMS) if (!flags[r].hidden) flags[r].style.setProperty('--f', `${Math.sin(t * 5 + r.length) * 6}deg`); };
window.addEventListener('resize', () => { fit(); });

// ---- the round map button, the discovery glass, what can be pressed ------------------------------------------------------------------------------------------
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.mapWords, label: W.mapWords, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
glass(DISCOVERIES, { slip: 'top' });
clickLevel({ press: '.cc-plate, .cc-quarter, .cc-clip, .cc-spike.ring, .cc-tok, .cc-ring, .cc-ans, .cc-choice, .cc-back, .cc-pause, .cc-logb, .cc-try',
  next: '.cc-switch, .cc-plate.cc-flagged, .cc-quarter.cc-ready, .cc-clip.cc-unanswered, .cc-back.cc-go, .cc-pause.cc-on', notNext: '.cc-still, .cc-logb, .cc-try, .cc-back:not(.cc-go)',
  off: (e) => (ST.paused && !!e.closest('.cc-layer, .cc-left') && !e.matches('.cc-pause')) || (e.matches('.cc-plate, .cc-quarter') && (ST.room || ST.passing)) || (e.matches('.cc-clip, .cc-tok, .cc-ring:not(.cc-place-ring):not(.cc-switch), .cc-spike') && !canTouch()) || (e.matches('.cc-place-ring') && !['marks', 'inspect', 'log'].includes(ST.step)),
  title: ['Rescue Crew', 'Crisis Command'] });

// ---- what a play script may read -----------------------------------------------------------------------------------------------------------------------------
const centre = (e) => { if (!e || e.hidden || e.closest('[hidden]')) return null; const r = e.getBoundingClientRect(); if (r.width < 2) return null; return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; };
const targets = new Proxy({}, { get(o, key) { const [a, b] = String(key).split(':');
  if (a === 'plate') return centre(plates[b]); if (a === 'quarter') return centre(quarterB); if (a === 'pause') return centre(pauseB); if (a === 'clip') return centre(row.querySelector(`.cc-clip[data-k="${b}"]`)); if (a === 'spike') return centre(row.querySelector(`.cc-spike[data-k="${b}"]`));
  if (a === 'tok') { const [k, i] = b.split('.'); return centre(row.querySelector(`.cc-tok[data-k="${k}"][data-i="${i}"]`)); } if (a === 'ring') return centre(rings.querySelector(`[data-thing="${b}"]`));
  if (a === 'ans') return centre(panel.querySelector(`.cc-ans-${b}`)); if (a === 'slipwords') return centre(panel.querySelector('.cc-slip')); if (a === 'choice') return centre(bub.querySelectorAll('.cc-choice')[+b]);
  if (a === 'place') return centre(places.querySelector(`.cc-place[data-k="${b}"] .cc-ring`)); if (a === 'try') return centre(triesEl.children[+b]);
  if (a === 'snow') { const r = view.getBoundingClientRect(); return [Math.round(r.left + r.width * 0.5), Math.round(r.top + r.height * 0.9)]; }
  return null; } });
window.rescue = { get step() { return ST.step; }, counts: C, targets, state: ST, part: PART, record: () => record.get('command'), clock: () => clock(ST.q < 6 ? Q[ST.q] + ST.min : END), quarterLen, setQuarter: (sec) => { ST.quarterSec = sec; },   // setQuarter: a slow machine plays the sample path with longer quarters
  florence: () => $('say').innerText, bubble: () => (bub.hidden ? '' : bub.innerText), cards: () => (cards.hidden ? '' : cards.innerText), marks: () => (marks.hidden ? '' : marks.innerText),
  result: () => (ST.R ? { onTime: ST.R.onTime, late: ST.R.late, wrong: ST.R.wrong.length, pop: clock(ST.R.pop), marks: ST.R.marks } : null), answers: () => dayAnswers(), where: () => ({ ...X.where }), sent: () => gar.shown, sendThree: () => { for (const k of ['b', 'd', 'a']) { ST.A[k].final = 'go'; ST.A[k].qa = ST.q; } drawStation(); }, garageOn: () => !garW.hidden, garageNow: () => gar.list.map((q) => q.v), lit: () => C.lit, thrown: () => C.thrown };

// ---- the start, and the address of each step (?at=) for single pictures -------------------------------------------------------------------------------------
fit(); drawStation(); setScene(s); start(); setTimeout(() => { fit(); }, 100);
const CLOCK_SEEN = 'instruct:seen:rescuecrew.command.clock';   // the sentence about the running clock is met once
const clockSeen = () => { try { return localStorage.getItem(CLOCK_SEEN) === '1'; } catch (e) { return false; } }, clockMark = () => { try { localStorage.setItem(CLOCK_SEEN, '1'); } catch (e) { /* nothing kept */ } };
async function opening() {
  ST.step = 'pages'; drawStation();
  const r = await pages([
    { say: [W.p1] }, { say: [W.p2] },
    { say: [W.p3], show: () => point(['call', 'bays'].flatMap((rm) => [plates[rm], flags[rm]])), hide: () => point(null) },
    { say: [W.p4], show: () => point(quarterB), hide: () => point(null) },
    { say: [W.runs], show: () => { point(null); clockMark(); } },
  ], { say: (ps) => { const w = [].concat(ps)[0]; if (w === W.p1 || w === W.p2) IFE(ps); else { bubbleHide(); say(ps); } }, tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f), seen: 'rescuecrew.command.start' });
  if (r === 'cancelled') return; bubbleHide(); if (!clockSeen()) { await hold([W.runs], HOLD); clockMark(); } ST.step = 'station'; drawStation(); stationWords(); }
// a slip given its fitting answer quietly, for the addresses further on
const FIT = { a: 'go', b: 'go', c: 'look:stand', d: 'go', e: 'truck', f: 'go', g: 'mill', h: 'go', i: 'tomorrow', j: 'go', k: 'look:nosearch', l: 'go' };
function quietAnswer(k, val = FIT[k]) { const a = ST.A[k]; if (val.startsWith('look:')) { a.look = { q: SL[k].q, back: true }; a.final = val.slice(5); a.qa = SL[k].q + 1; } else { a.final = val; a.qa = SL[k].q; } }
async function quietTo(q) { for (let i = 0; i < q; i++) { for (const k of IDS) if (SL[k].q === i) quietAnswer(k); } for (const k of IDS) { const a = ST.A[k]; if (a.look && a.look.q >= q) { a.look.back = false; a.final = null; a.qa = null; } if (a.qa != null && a.qa >= q) { a.final = null; a.qa = null; } }
  ST.q = q; X.setTime(q < 6 ? Q[q] : END); const list = trips(); for (const v of ['plough', 'truck', 'van', 'trundle', 'scout']) X.setVehicle(v, awayAt(list, v, q) ? 1 : 0); if (q >= 3) X.barrier.visible = true; }
async function jump(at) {
  await sleep(0.6); try { localStorage.setItem('instruct:seen:rescuecrew.command.start', '1'); } catch (e) { /* nothing kept */ }
  if (/^start-[1-5]$/.test(at)) { try { localStorage.removeItem('instruct:seen:rescuecrew.command.start'); } catch (e) { /* nothing kept */ } opening(); const n = +at.slice(6); for (let i = 1; i < n; i++) { await sleep(0.4); document.querySelector('[data-instruct="next"]').click(); } return; }
  if (at === 'station') { ST.step = 'station'; drawStation(); stationWords(); return; }
  const slipQ = { a: 0, b: 0, c: 1, d: 1, e: 2, f: 2, g: 3, h: 3, i: 4, j: 4, k: 5, l: 5 };
  if (at.startsWith('room-')) { const r = at.slice(5); ST.step = 'station'; await enterRoom(r); return; }
  if (at.startsWith('slip-')) { const k = at.slice(5); await quietTo(slipQ[k]); ST.step = 'station'; drawStation(); await enterRoom(SL[k].room); openSlip(k); return; }
  if (at === 'source' || at === 'thing' || at === 'change' || at === 'answered') { await quietTo(2); ST.step = 'station'; await enterRoom('call'); openSlip('e');
    if (at === 'source') openSource('e'); if (at === 'thing') openThing(SL.e.things[0], 'e', row.querySelector('.cc-tok')); if (at === 'change') answer('e', 'change'); if (at === 'answered') { answer('e', 'change'); choose('e', 'truck'); } return; }
  if (at === 'quarter') { await quietTo(1); for (const k of ['c', 'd']) { ST.A[k].final = 'go'; ST.A[k].qa = 1; } ST.step = 'station'; drawStation(); stationWords(); return; }
  if (at === 'unanswered') { await quietTo(1); ST.step = 'station'; drawStation(); pressQuarter(); return; }
  if (at === 'passing') { await quietTo(0); ST.A.a.final = 'go'; ST.A.a.qa = 0; ST.A.b.final = 'go'; ST.A.b.qa = 0; ST.step = 'station'; drawStation(); pressQuarter(); return; }
  if (at === 'quarter-1615') { await quietTo(2); for (const k of ['e', 'f']) quietAnswer(k); ST.step = 'station'; drawStation(); pressQuarter(); return; }
  if (at === 'look-back') { await quietTo(1); ST.A.c.look = { q: 1, back: false }; ST.A.d.final = 'go'; ST.A.d.qa = 1; ST.step = 'station'; drawStation(); await pressQuarter(); await enterRoom('deck'); return; }
  if (at === 'last') { await quietTo(6); ST.step = 'last'; drawStation(); stationWords(); return; }
  if (['tower', 'result', 'marks', 'inspect', 'log', 'again', 'end'].includes(at)) { await quietTo(6); ST.step = 'last'; drawStation(); const p = toTower(); if (at === 'tower') return; await waitFor(() => document.querySelector('[data-instruct="hold"]')); if (at === 'result') return;
    document.querySelector('[data-instruct="hold"]').click(); await sleep(0.3);
    if (at === 'inspect') inspect('c'); if (at === 'log') showLog(); if (at === 'again') runAgain(); if (at === 'end') toEnd(); return p; }
}
async function waitFor(f) { for (let i = 0; i < 300; i++) { if (f()) return; await sleep(0.1); } }
if (AT) jump(AT); else setTimeout(() => opening(), 250);
