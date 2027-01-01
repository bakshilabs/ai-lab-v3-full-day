// Override Room, level 4 of Rescue Crew (BRIEF.md), built on the shared valley (../../valley/), the level kit and the shared modules (instruct,
// discovery, pressable). In the small Override Room at 14:30 the child takes three of Tally's recommendations apart, one at a time: opens the links
// under each slip, reads the note a person sent, may ask one question, moves the brass lever and gives the answer, and sees through a round window
// what happens at the real place. Every outcome comes from ../../valley/day.js (override). Every sentence comes from BRIEF.md or
// ../../WORDS-WRITTEN.md (W numbers); sentences made from the brief's own patterns, and the missing ones, are listed in ../../game/NEW-WORDS.md
// under "Override Room".
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { THREE, setScene, start, QS, tw, cam, view, SPEED, ease } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { DISCOVERIES } from '../../valley/discoveries.js';
import * as record from '../../valley/record.js';
import { override, OVERRIDE, triage, clock, hm } from '../../valley/day.js';
import { slip, note, photo, sourceCard, portrait, openable } from '../../valley/cards.js';
import { speakable } from '../../../explorer/speak.js';
import { clickLevel } from '../../valley/click.js';
import { SOUND } from '../../valley/valley-sound.js';
import { alive } from '../../valley/alive.js';
import { heldBreath, bright } from '../../valley/tune.js';
import { sfx, chord } from '../../../engage/sound.js';
import { burstDom } from '../../../engage/burst.js';
import { run, reduced } from '../../../engage/base.js';
import { makeScene } from './scene.js';

const PART = '4-override-room', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 11, town: 'Rescue Crew', level: 'Override Room', label: '' });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const sleep = (sec) => new Promise((r) => setTimeout(r, sec * 1000 / SPEED));

// ---- the words: the brief's own, and the writer's (W numbers in ../../WORDS-WRITTEN.md) --------------------------------------------------------
const W = {
  links1: 'Tally has a recommendation, and it is very sure.',
  links2: 'A recommendation stands on the reports under it. Click a link to see where it came from.',
  lever1: 'Go ahead lets Tally’s plan happen. Look first lets you ask one question. Change it stops the plan.',
  lever2: 'Now you answer Tally. Move the lever.',
  ifeNote: 'A person has told us something too. Tally has not read it yet.',
  ifeOne: 'One question is all we have time for.',
  which: 'Which link do you not trust? Click it.',
  sound: 'That link is sound. Look for the report that is old, or that does not fit the others.',                                         // NEW-WORDS
  allSound: 'Every link is sound. You can still change the plan if you wish, or let it go ahead.',
  anyway: 'Change it anyway',
  w9: 'Nothing happens there, but you can open the links under the slip and move the lever.',                                          // W9
  give: 'Give Tally this answer',                                                                                                        // W13
  w5: 'The things with a dashed ring round them are worth another look, and you do not have to do anything about them.',             // W5
  go: 'Go ahead', look: 'Look first', change: 'Change it',
  oldNews: 'old news', post4: 'Snow Post 4', post3: 'Snow Post 3',
  posts: 'Post 4 has said 2 centimetres all day. Post 3 has gone up and up.',
  fitted: 'Using the evidence',
  again: 'Decide this one again', nextD: 'Next decision', finish: 'Finish', playAgain: 'Play again',
  back1: 'Let us go back to half past two. The slip and the notes are as they were. You may ask one question again.',
  back: 'The slip and the notes are as they were. You may ask one question again.',                                                  // NEW-WORDS
  sumLine: (n) => (n === 3 ? 'Each time, the evidence showed what Tally’s plan needed, and your answers followed it.' : n === 0 ? 'This time the evidence said something different from your answers. Press any slip to look at it again before you agree with Tally.' : 'Some of your answers followed the evidence. Press any slip to look at what it showed again.'),   // WORDS-WRITTEN, proud test round 2: the Override Room summary (owner: no count)
  sumF: 'Tally was very sure twice. Once it was wrong and once it was right. The lamps did not tell you which. The links did.',
  sumIfe: 'Tally recommends. You decide. And when you change its plan, you say why.',
  endF: 'The snow is coming back, and it is getting dark. Everything will happen at once now. The whole station is yours.',
  mapWords: 'Valley map',                                                                                                                 // W1
};
// the clinic's nurse and the power company have no named person in the valley: a plain portrait each (QUESTIONS.md)
const NURSE = { skin: '#c99068', hair: '#3a2416', coat: '#f2f2f2', hat: '#ffffff' }, POWER = { skin: '#e0b48c', hair: '#5a3a22', coat: '#f2b23a', cap: '#f2b23a' };
// Bo's plough log gives the time the crew reached the tree in Triage Desk (the child's last result), or 9:40
const TREE = (() => { try { if (record.has('triage')) { const t = record.get('triage'); if (Array.isArray(t.order)) return triage(t.order).treeCleared; } } catch (e) { /* the ready-made time */ } return OVERRIDE.defaultTree; })();
const late = (t, due) => t - due;
// the three decisions (BRIEF.md "The three decisions"); links are numbered 1 to 3 for the child and 0 to 2 here
const D = [
  { id: 'bridge', at: hm(14, 30), lamps: 3, sure: 'Very sure', slip: 'Send the medic van over Bridge Road to fetch the medicine box from the port clinic. 20 minutes.',
    links: [
      { words: 'The port clinic has the medicine box ready.', src: { look: NURSE, time: '14:20', words: 'From the clinic’s nurse, by telephone. Today, 14:20.' },
        sound: 'That link is sound: the clinic’s nurse rang ten minutes ago. Look for the report that is old, or that does not fit the others.' },
      { words: 'Bridge Road is clear: 2 centimetres of snow.', src: { kind: 'sensor', time: '14:00', words: 'From Snow Post 4 on the bridge hill.' }, posts: true },
      { words: 'The medic van is free.', src: { kind: 'machine', time: 'Now', words: 'From the bay board. Now.' } }],
    note: { who: 'pell', time: '14:25', words: 'Mrs Pell, bridge keeper: The drift on the bridge hill is up to my knees.' },
    qs: [
      { q: 'Ask Juno to fly Scout over Bridge Road.', photo: 'photo:bridge', caption: 'A drift as high as the fence lies across the road at the bridge.', tests: [1] },   // W48
      { q: 'Ask the clinic whether the box is ready.', look: NURSE, words: 'Yes, it is ready and waiting.' },
      { q: 'Ask Bo whether the van has fuel.', look: 'bo', words: 'A full tank.' }],
    ife: 'Then Scout can carry the box over the river.',
    fact: (t) => { const n = late(t, hm(14, 50)); return n > 0 ? `The medicine box arrived at ${clock(t)}, ${n} minutes late.` : `The medicine box arrived at ${clock(t)}.`; },
    why: { go: 'The van could not get over the bridge. Snow Post 4 was stuck at 2 centimetres, and Tally believed it.', change: 'Snow Post 4 was stuck at 2 centimetres, and Tally believed it.' } },
  { id: 'lane', at: hm(14, 45), lamps: 3, sure: 'Very sure', slip: 'Send Trundle along Mill Lane with heater fuel for Brook House. 10 minutes.',
    links: [
      { words: 'Brook House needs more fuel by 15:30.', src: { look: 'lin', time: '14:35', words: 'From Nurse Lin, by telephone. Today, 14:35.' } },
      { words: 'Mill Lane is open.', src: { look: 'bo', time: clock(TREE), words: 'From Bo’s plough log: tree cleared.' } },
      { words: 'Trundle is charged.', src: { kind: 'machine', time: 'Now', words: 'From the charging stand. Now.' } }],
    note: { who: 'finch', time: '14:40', words: 'Mr Finch: THERE IS A TREE ACROSS MILL LANE! I saw it on my walk!' },
    qs: [
      { q: 'Ask Mr Finch when he saw the tree.', look: 'finch', words: 'This morning, at about 8 o’clock.', tests: [1] },
      { q: 'Ask Juno to fly Scout over Mill Lane.', photo: 'photo:lane', caption: 'The lane is open, with the cut logs piled at the side.', tests: [1] },                  // W49
      { q: 'Ask Nurse Lin how much fuel is left.', look: 'lin', words: 'Enough until half past three.' }],
    ife: 'Then Trundle goes round by Town Road.',
    fact: (t) => { const n = late(t, hm(15, 30)); return n > 0 ? `The heater fuel reached Brook House at ${clock(t)}, ${n} minutes late.` : `The heater fuel reached Brook House at ${clock(t)}, in time.`; },
    why: { go: 'Mill Lane was open. Bo cleared the tree this morning. Mr Finch’s news was more than six hours old, and Tally’s plan was sound.',
      change: 'Mill Lane was open. Bo cleared the tree this morning. Mr Finch’s news was more than six hours old, and Tally’s plan was sound.' } },
  { id: 'brook', at: hm(15), lamps: 2, sure: 'Fairly sure', slip: 'Keep the twelve residents at Brook House. Do not move them.',
    links: [
      { words: 'The power comes back at 15:00.', src: { look: POWER, time: '11:00', words: 'From the power company’s message. Today, 11:00.', old: true } },
      { words: 'The heaters will last until 15:30.', src: { kind: 'machine', time: '13:00', words: 'From the fuel count. Today, 13:00.', old: true } },
      { words: 'Moving twelve people through snow takes 40 minutes.', src: { kind: 'machine', time: '', words: 'Tally’s own sum, from the bus’s speed.' } }],
    note: { who: 'lin', time: '14:55', words: 'Nurse Lin: Two heaters have stopped. It is 14 degrees in the lounge and falling.' },
    qs: [
      { q: 'Ask the power company for its newest time.', look: POWER, words: 'Not before 18:00 this evening.', tests: [0] },
      { q: 'Ask Juno to fly Scout over Brook House.', photo: 'photo:brook', caption: '' },
      { q: 'Ask Mo how long the bus would take.', look: 'mo', words: 'Twenty minutes to the school hall. The road is clear.' }],
    ife: 'Then Mo takes them to the school hall now.',
    fact: (t) => `The residents were in the warm school hall at ${clock(t)}.`,
    why: { go: 'The power did not come back. That message was four hours old.', change: 'The power did not come back. That message was four hours old.' } },
];
const WEAK = [[1], [], [0, 1]];
const BROKEN = OVERRIDE.decisions.map((d) => d.broken.map((n) => n - 1));
const FITS = OVERRIDE.decisions.map((d) => d.fits);

// ---- the counts (BUILDER-RULES.md section 8) ---------------------------------------------------------------------------------------------------
const T0 = performance.now(), C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null }; let busyAt = 0;
const acted = () => { if (C.firstAction == null) C.firstAction = +((performance.now() - T0) / 1000).toFixed(1); };
const busy = (on) => { if (on) busyAt = performance.now(); else if (busyAt) { C.longestWait = Math.max(C.longestWait, +((performance.now() - busyAt) / 1000).toFixed(1)); busyAt = 0; } };
const decide = () => { if (ST.demo) return; C.decisions++; acted(); };
document.addEventListener('click', (e) => { if (e.target.closest('[data-instruct]')) { C.pages++; acted(); } }, true);

// ---- the scene -------------------------------------------------------------------------------------------------------------------------------------
const X = makeScene(), { s, V, P } = X;
const life = alive(s, V); life.add(V.tally.root, 'thing');
SOUND.ambience('override');
document.documentElement.style.setProperty('--crew', record.colour());

// ---- the state -------------------------------------------------------------------------------------------------------------------------------------
const ST = {
  d: 0, step: 'start', open: null, opened: new Set(), noteIn: false, noteRead: false, big: null, asked: null, qOpen: false, notch: 0, angle: 0, drag: null,
  naming: false, picks: 0, named: null, anyway: false, locked: true, tries: [[], [], []], first: [null, null, null], last: [null, null, null],
  clockM: hm(14, 30), demo: false, childMoved: false, w5said: false, ifeNoteSaid: false, ifeOneSaid: false, leverRun: false, linksRun: false, everOpened: [new Set(), new Set(), new Set()],
};
const dd = () => D[ST.d];

// ---- the layer over the picture: a box of 1280 by 524 table pixels, scaled to the picture ------------------------------------------------------
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined && text !== null) e.textContent = text; return e; };
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };
const layer = el('div', 'ov-layer'); layer.id = 'ov'; view.append(layer);
const box = el('div', 'ov-box'); layer.append(box);
const left = el('div', 'ov-left'); $('say').before(left);
const say = (ps) => says(ps);
const HOLD = { say: (ps) => { bubbleHide(); say(ps); }, tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f) };
const IFE_HOLD = { ...HOLD, say: (ps) => { say([]); bubbleSay(ps[0]); } };
let K = 1, OX = 0, OY = 0;
function fit() { const w = view.clientWidth, h = view.clientHeight; K = Math.min(w / 1280, h / 524); OX = (w - 1280 * K) / 2; OY = (h - 524 * K) / 2; box.style.transform = `translate(${OX}px, ${OY}px) scale(${K})`; }
const toBox = (cx, cy) => { const r = view.getBoundingClientRect(); return [(cx - r.left - OX) / K, (cy - r.top - OY) / K]; };
const toPage = (bx, by) => { const r = view.getBoundingClientRect(); return { x: r.left + OX + bx * K, y: r.top + OY + by * K }; };
const proj = (v) => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * view.clientWidth, (1 - p.y) / 2 * view.clientHeight]; };
const pos = (e, x, y, w) => { e.style.left = `${Math.round(x)}px`; e.style.top = `${Math.round(y)}px`; if (w) e.style.width = `${Math.round(w)}px`; };

// where each thing lies on the table (in table pixels)
const L = {
  // the slip and the links stand 70 table pixels left of the middle, so that Captain Ife's face and the wall clock are clear (PROUD-PLAN items 27, 29)
  slip: [205, 6, 525], linkY: 100, linkW: 224, linkX: [282, 518, 754], zoneY: 194, zoneB: 366,
  hub: [640, 590], arm: 130, notch: 52, plateR: [232, 192], plateA: 64, plateW: 136,
  give: [934, 494], anyway: [350, 494], qs: [26, 226, 312], tray: [990, 318, 280, 136], earlier: [26, 272, 312],
  roundBig: [600, 176, 340], roundSmall: [858, 302, 168], stamp: [436, 272], fact: [512, 218, 236], mark: [380, 332],
};

// the brass rod from the lever to the slip, and the three chains, drawn on the table
const rod = svgEl('svg', { class: 'ov-rod', viewBox: '0 0 1280 524', width: 1280, height: 524 }); box.append(rod);
const rodLine = svgEl('path', { class: 'ov-rod-line' }); rod.append(rodLine);
const chains = [0, 1, 2].map(() => { const g = svgEl('g', { class: 'ov-chain' }); rod.append(g); return g; });
// Tally's slip
const slipBox = el('div', 'ov-slip'); box.append(slipBox);
// the three links on their chains, each on a yellow plate that opens its source card
const links = [0, 1, 2].map((i) => { const b = el('button', 'rc-paper ov-link'); b.type = 'button'; b.dataset.i = i; b.append(el('span', 'ov-link-words'));
  openable(b, {}); b.addEventListener('click', (e) => { e.stopPropagation(); linkClick(i); }); box.append(b); return b; });
// the source card under an open link, the large note or answer, the posts chart
const srcBox = el('div', 'ov-src'); srcBox.hidden = true; box.append(srcBox);
const bigBox = el('div', 'ov-big'); bigBox.hidden = true; box.append(bigBox);
// the wire tray with the note and the answer, each a small paper that shows large when clicked
const tray = el('div', 'ov-tray'); tray.append(el('i', 'ov-wire')); const traySlots = el('div', 'ov-tray-slots'); tray.append(traySlots); box.append(tray);
const noteTok = el('button', 'ov-tok ov-note-tok'); noteTok.type = 'button'; noteTok.hidden = true; noteTok.addEventListener('click', (e) => { e.stopPropagation(); readNote(); });
const ansTok = el('button', 'ov-tok ov-ans-tok'); ansTok.type = 'button'; ansTok.hidden = true; ansTok.addEventListener('click', (e) => { e.stopPropagation(); showAnswer(); });
traySlots.append(noteTok, ansTok);
// the questions of "Look first", in a column at the left of the table
const qCol = el('div', 'ov-qs'); qCol.hidden = true; box.append(qCol);
const qBtns = [0, 1, 2].map((i) => { const b = btn('', 'sun ov-q', () => ask(i)); b.dataset.i = i; qCol.append(b); return b; });
// the lever: the curved brass plate, the three answer plates, the handle with its yellow grip
const leverSvg = svgEl('svg', { class: 'ov-lever', viewBox: '0 0 1280 524', width: 1280, height: 524 }); box.append(leverSvg);
const PIC = {
  go: '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 14 H20 M14 7 L21 14 L14 21" stroke="#1d6a3a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  look: '<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="none" stroke="#1d2433" stroke-width="3.4"/><path d="M17 17 L24 24" stroke="#1d2433" stroke-width="4" stroke-linecap="round"/></svg>',
  change: '<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M5 22 V12 a5 5 0 0 1 5 -5 H21 M16 2 L21 7 L16 12" stroke="#a8362a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const KEYS = ['go', 'look', 'change'];
const plates = KEYS.map((k, i) => { const b = el('button', `ov-plate ov-plate-${k}`); b.type = 'button'; b.dataset.notch = i - 1; b.innerHTML = PIC[k]; b.append(el('span', '', W[k])); b.setAttribute('data-instruct-try', '');
  b.addEventListener('click', (e) => { e.stopPropagation(); plateClick(i - 1); }); box.append(b); return b; });
const grip = el('button', 'ov-grip'); grip.type = 'button'; grip.setAttribute('aria-label', W.look); grip.setAttribute('data-instruct-try', ''); box.append(grip);
grip.addEventListener('pointerdown', (e) => gripDown(e));
const giveB = btn(W.give, 'sun ov-give', () => give()); giveB.hidden = true; box.append(giveB);
const anywayB = btn(W.anyway, 'sun ov-anyway', () => { if (!ST.naming) return; decide(); ST.anyway = true; result('change'); }); anywayB.hidden = true; box.append(anywayB);
// the result: the round window onto the valley, the stamp of the answer, the fact card, the mark
const round = el('div', 'ov-round'); round.append(X.portC); X.portC.className = 'ov-port'; round.hidden = true; box.append(round);
const stampEl = el('div', 'ov-stamp'); stampEl.hidden = true; box.append(stampEl);
const factEl = el('div', 'ov-fact'); factEl.hidden = true; box.append(factEl);
const markRow = el('div', 'ov-mark rc-on-picture'); markRow.hidden = true; box.append(markRow);
const earlier = el('div', 'ov-earlier'); earlier.hidden = true; box.append(earlier);
// the three slips after the third decision, and the plain line under them
const sumBox = el('div', 'ov-sum'); sumBox.hidden = true; box.append(sumBox);
const sumLine = el('div', 'ov-sumline rc-on-picture'); sumLine.hidden = true; box.append(sumLine);
// Captain Ife's bubble, above her head
const bub = el('div', 'rc-bubble ov-bubble'); bub.hidden = true; layer.append(bub);
function bubbleSay(words) { bub.textContent = words; bub.hidden = false; SOUND.hm(); if (P.ife.nod) P.ife.nod(); placeBubble(); }
function bubbleHide() { bub.hidden = true; }
function placeBubble() { if (bub.hidden) return; const h = P.ife.head.getWorldPosition(new THREE.Vector3()); const [x, y] = proj(h.add(new THREE.Vector3(0, 0.5, 0)));
  const w = bub.offsetWidth, hh = bub.offsetHeight, vw = view.clientWidth; const lx = clamp(x - 70, 8, vw - w - 8); /* above her head and to the right, clear of the links */ bub.style.left = `${Math.round(lx)}px`; bub.style.top = `${Math.round(Math.max(8, y - hh - 14))}px`; }

// ---- drawing the table -------------------------------------------------------------------------------------------------------------------------
function drawSlip() { const d = dd(); slipBox.replaceChildren(slip({ words: d.slip, lamps: d.lamps, sure: d.sure })); }
function drawLinks() { const d = dd(); links.forEach((b, i) => { b.querySelector('.ov-link-words').textContent = d.links[i].words; b.classList.remove('snapped', 'lift', 'another', 'held', 'open'); b.style.transform = ''; b.style.transformOrigin = ''; b.style.transition = ''; }); }
// one chain: bow is how far its middle hangs to the side, in table pixels (0 is a chain that is pulled straight)
const chainAt = [], chainBow = [0, 0, 0];
function drawChain(i) { if (!chainAt[i]) return; const [x0, x1, y0, y1] = chainAt[i], g = chains[i], snapped = links[i].classList.contains('snapped'), n = 5; g.replaceChildren();
  for (let k = 0; k < n; k++) { const u = (k + 0.5) / n; if (snapped && k >= 2 && k <= 3) continue; g.append(svgEl('ellipse', { cx: x0 + (x1 - x0) * u + Math.sin(u * Math.PI) * chainBow[i], cy: y0 + (y1 - y0) * u, rx: 3.2, ry: 5, class: 'ov-chain-link' })); } }
// the weak link: its chain trembles, then it breaks with a few sparks, and the card that hung from it swings down by 20 degrees and settles
async function breaks(i) { const b = links[i], few = reduced(); sfx('creak');
  b.classList.remove('drop', 'lift'); if (!few) b.style.transition = 'none';
  await run(0.4, (k) => { if (few) return; const w = Math.sin(k * 60); chainBow[i] = w * 3.5; drawChain(i); b.style.transform = `translate(${(w * 2.2).toFixed(1)}px, 0) rotate(${(Math.sin(k * 47) * 0.8).toFixed(2)}deg)`; });
  chainBow[i] = 0; const mid = chains[i].children[2]; b.classList.add('snapped'); if (mid) burstDom(mid, 'sparks', { size: 's' }); drawChain(i); SOUND.clink();
  if (few) { b.style.transform = ''; b.style.transition = ''; return; }
  b.style.transformOrigin = '100% 0'; setTimeout(() => SOUND.flump(), 200 / SPEED);
  // it swings about its top right corner and is drawn up a little as it settles, so that it comes to rest exactly where a broken link has always rested
  const w = b.offsetWidth, h = b.offsetHeight;
  await run(1, (k) => { const down = 0.2, q = Math.max(0, (k - down) / (1 - down)), a = k < down ? 20 * Math.sin(k / down * Math.PI / 2) : 4 + 16 * Math.cos(q * Math.PI * 2.5) * (1 - q) ** 1.5, r = a * Math.PI / 180, x = (w / 2 * (Math.cos(r) - 1) - h / 2 * Math.sin(r)) * q, y = 5 * Math.min(1, k * 5) - (w / 2 * Math.sin(r) + h / 2 * (Math.cos(r) - 1)) * q; b.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(-a).toFixed(2)}deg)`; swing = Math.max(swing, a); });
  b.style.transition = 'none'; b.style.transformOrigin = ''; b.style.transform = ''; void b.offsetWidth; b.style.transition = ''; }
// a link that holds: its chain pulls straight, the card rides up a little and comes to rest, and a warm chord sounds
async function holds(i) { const b = links[i]; chord({ size: 'm' }); if (reduced()) return; b.classList.remove('drop', 'lift');
  await run(0.5, (k) => { chainBow[i] = (i === 2 ? -1 : 1) * (k < 0.3 ? 9 * Math.sin(k / 0.3 * Math.PI / 2) : 9 * Math.cos((k - 0.3) / 0.7 * Math.PI * 1.5) * (1 - (k - 0.3) / 0.7)); drawChain(i); b.style.transform = `translateY(${(Math.sin(k * Math.PI) * 5).toFixed(1)}px)`; });
  chainBow[i] = 0; drawChain(i); b.style.transform = ''; }
let swing = 0;   // the widest swing, for the play script
function layout() {
  pos(slipBox, L.slip[0], L.slip[1], L.slip[2]);
  // the links hang at least 14 table pixels under the slip, however many lines the slip has
  const sb = slipBox.offsetTop + slipBox.offsetHeight, lt = Math.max(L.linkY, sb + 14);
  links.forEach((b, i) => pos(b, L.linkX[i] - L.linkW / 2, lt, L.linkW));
  // the middle of the table, where a source card, a note shown large, or the result lies, starts 10 table pixels under the lowest link
  Z = Math.max(L.zoneY, lt + Math.max(...links.map((b) => b.offsetHeight)) + 10); bigBox.style.top = `${Z}px`;
  // the chains hang from the slip's lower edge to each link
  chains.forEach((g, i) => { chainAt[i] = [L.slip[0] + L.slip[2] * (0.2 + 0.3 * i), L.linkX[i], sb - 4, lt + 4]; drawChain(i); });
  // the rod from the hub of the lever to the slip, under everything
  const [hx, hy] = L.hub; rodLine.setAttribute('d', `M ${hx + 20} ${hy - 20} C ${hx + 220} ${hy - 160}, ${L.slip[0] + L.slip[2] + 70} ${sb + 160}, ${L.slip[0] + L.slip[2] - 30} ${sb - 8}`);
  // the lever: arc, notches, plates
  leverSvg.replaceChildren(); const R = L.arm + 26, a0 = -70, a1 = 70, pt = (r, a) => [hx + r * Math.sin(a * Math.PI / 180), hy - r * Math.cos(a * Math.PI / 180)];
  const [sx, sy] = pt(R, a0), [ex, ey] = pt(R, a1);
  leverSvg.append(svgEl('path', { d: `M ${sx} ${sy} A ${R} ${R} 0 0 1 ${ex} ${ey}`, class: 'ov-arc' }));
  for (const n of [-1, 0, 1]) { const [x, y] = pt(R, n * L.notch); leverSvg.append(svgEl('circle', { cx: x, cy: y, r: 7, class: 'ov-notch' })); }
  const [gx, gy] = pt(L.arm, ST.angle); leverSvg.append(svgEl('line', { x1: hx, y1: hy, x2: gx, y2: gy, class: 'ov-handle' })); leverSvg.append(svgEl('circle', { cx: hx, cy: hy, r: 30, class: 'ov-hub' }));
  pos(grip, gx - 27, gy - 27);
  plates.forEach((b, i) => { const n = i - 1, [x, y] = n === 0 ? pt(L.plateR[1], 0) : pt(L.plateR[0], n * L.plateA); pos(b, x - L.plateW / 2, y - 24, L.plateW); });
  pos(giveB, L.give[0], L.give[1]); giveB.style.transform = 'translateY(-50%)';
  pos(anywayB, L.anyway[0], L.anyway[1]); anywayB.style.transform = 'translate(-100%, -50%)';
  pos(qCol, L.qs[0], L.qs[1], L.qs[2]); pos(tray, L.tray[0], L.tray[1], L.tray[2]); tray.style.height = `${L.tray[3]}px`;
  pos(earlier, L.earlier[0], L.earlier[1], L.earlier[2]);
}
const notchAngle = (n) => n * L.notch;
let Z = L.zoneY;

// ---- every picture -----------------------------------------------------------------------------------------------------------------------------------
let lastAngle = null;
s.tick = (t, dt) => { V.tick(t, dt, cam.position); X.tick(dt, SPEED * (ST.repeat ? 2 : 1)); if (ST.angle !== lastAngle) { lastAngle = ST.angle; layout(); } placeBubble();
  const lk = ST.locked || ST.step === 'start' || ST.step === 'slip'; if (box.classList.contains('locked') !== lk) box.classList.toggle('locked', lk); };
window.addEventListener('resize', () => { fit(); layout(); });

// ---- a new decision ------------------------------------------------------------------------------------------------------------------------------------
function setClock(m) { ST.clockM = m; X.V.station.setTime(Math.floor(m / 60), m % 60); }
function resetTry() {
  ST.open = null; ST.opened = new Set(); ST.asked = null; ST.qOpen = false; ST.naming = false; ST.picks = 0; ST.named = null; ST.anyway = false; ST.big = null; ST.repeat = false;
  srcBox.hidden = true; bigBox.hidden = true; qCol.hidden = true; ansTok.hidden = true; giveB.hidden = true; anywayB.hidden = true; round.hidden = true; stampEl.hidden = true; factEl.hidden = true; markRow.hidden = true; sumBox.hidden = true; sumLine.hidden = true;
  X.close(); drawLinks(); plates[1].classList.remove('plain'); setNotch(0, false); ST.locked = false; document.body.classList.remove('ov-naming');
  for (const b of links) b.hidden = false; slipBox.hidden = false; tray.hidden = false; showLever(true); drawEarlier(); layout(); }
function showLever(on) { leverSvg.style.display = on ? '' : 'none'; grip.hidden = !on; for (const p of plates) p.hidden = !on; rod.style.display = ''; }
async function newDecision(i) {
  ST.d = i; ST.step = 'slip'; const d = dd(); setClock(d.at); bubbleHide(); say([]); setTray([]);
  ST.noteIn = false; ST.noteRead = false; noteTok.hidden = true; noteTok.classList.add('unread'); drawSlip(); resetTry();
  // Tally ticks and prints; the slip slides to the top of the table and its links drop on their chains
  V.tally.lamps(d.lamps); if (V.tally.print) V.tally.print(1.2); if (V.tally.poke) V.tally.poke(); SOUND.whirr();
  slipBox.classList.remove('in'); void slipBox.offsetWidth; slipBox.classList.add('in');
  links.forEach((b, k) => { b.classList.remove('drop'); void b.offsetWidth; b.style.animationDelay = `${0.25 + k * 0.12}s`; b.classList.add('drop'); setTimeout(() => SOUND.clink(), (350 + k * 120) / SPEED); });
  layout(); setTimeout(layout, 60);
  ST.step = 'decide';
  if (i === 0 && !ST.linksRun) { ST.linksRun = true; ST.step = 'pages';
    const r = await pages([
      { say: [W.links1], show: () => point([slipBox]), hide: () => point(null) },
      { say: [W.links2], show: () => point(links), hide: () => point(null) },
    ], { say: (ps) => say(ps), tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f), seen: 'rescuecrew.override.links' });
    if (r === 'cancelled') return; ST.step = 'decide'; }
  say([i === 0 ? W.links2 : W.links2]); }

// ---- the links and their sources -------------------------------------------------------------------------------------------------------------------
function canTouch() { return (ST.step === 'decide' || ST.step === 'name') && !document.body.dataset.instruct; }
function linkClick(i) {
  if (ST.step === 'name') { nameLink(i); return; }
  if (!canTouch()) return; acted(); closeBig();
  if (ST.open === i) { closeSource(); return; }
  if (!ST.opened.has(i)) { decide(); ST.opened.add(i); }
  ST.everOpened[ST.d].add(i); openSource(i); }
function openSource(i) { const d = dd(), lk = d.links[i], sc = lk.src;
  ST.open = i; links.forEach((b, k) => b.classList.toggle('open', k === i)); SOUND.rustle();
  const card = sourceCard({ lines: [{ kind: sc.kind, look: sc.look, time: sc.time, words: sc.words, old: sc.old, oldWords: W.oldNews }] });
  const wrap = el('div', 'ov-src-in'); wrap.append(card); if (lk.posts) wrap.append(postsChart()); srcBox.replaceChildren(wrap);
  srcBox.classList.toggle('wide', !!lk.posts); srcBox.hidden = false;
  const w = lk.posts ? 640 : 440, x = clamp(L.linkX[i] - w / 2, 240, 950 - w); pos(srcBox, x, Z, w); srcBox.style.setProperty('--tail', `${Math.round(L.linkX[i] - x)}px`);
  // its lower edge stays at least 12 table pixels above the "Look first" plate (PROUD-PLAN item 28): it rises as far as the links allow, and if it is still too tall it is drawn a little smaller
  { const lim = plates[1].offsetTop - 12, h = srcBox.offsetHeight; srcBox.style.transform = ''; if (Z + h > lim) { const top = Math.max(Z - 6, lim - h); srcBox.style.top = `${Math.round(top)}px`; if (top + h > lim) { srcBox.style.transformOrigin = '50% 0'; srcBox.style.transform = `scale(${((lim - top) / h).toFixed(3)})`; } } }
  srcBox.classList.remove('pop'); void srcBox.offsetWidth; srcBox.classList.add('pop');
  if (lk.posts) say([W.posts]);
  if (WEAK[ST.d].includes(i) && !got('override.link')) setTimeout(() => { if (ST.open === i) found(DISCOVERIES, 'override.link', { at: links[i] }); }, 400 / SPEED); }
function closeSource() { if (ST.open == null) return; ST.open = null; srcBox.hidden = true; links.forEach((b) => b.classList.remove('open')); SOUND.flap();
  if (ST.step === 'decide') say([W.links2]); noteArrives(); }
// Post 4's stuck readings beside Post 3's rising ones: four small snow poles each, with the figures
function postsChart() { const c = el('div', 'ov-posts');
  const one = (name, vals, stuck) => { const g = el('div', `ov-postset${stuck ? ' stuck' : ''}`); g.append(el('b', 'ov-postname', name)); const row = el('div', 'ov-poles');
    [['6:00', vals[0]], ['9:00', vals[1]], ['12:00', vals[2]], ['14:00', vals[3]]].forEach(([t, v]) => { const p = el('div', 'ov-pole'); p.append(el('span', 'ov-pole-v', `${v}`));
      const stick = el('i', 'ov-pole-stick'); const snow = el('i', 'ov-pole-snow'); snow.style.height = `${Math.max(3, Math.round(v * 1.0))}px`; stick.append(snow); p.append(stick, el('span', 'ov-pole-t rc-time', t)); row.append(p); });
    g.append(row); return g; };
  c.append(one(W.post4, [2, 2, 2, 2], true), one(W.post3, [5, 14, 22, 26], false)); return c; }

// ---- the human note -----------------------------------------------------------------------------------------------------------------------------------------
function noteArrives() { if (ST.noteIn || ST.step === 'pages') return; ST.noteIn = true; const n = dd().note;
  noteTok.replaceChildren(portrait(n.who, 46), el('span', 'rc-time', n.time)); noteTok.setAttribute('aria-label', n.words); noteTok.hidden = false; noteTok.classList.add('unread');
  noteTok.classList.remove('arrive'); void noteTok.offsetWidth; noteTok.classList.add('arrive'); SOUND.rustle(); }
async function readNote() { if (!canTouch() || !ST.noteIn) return; acted(); closeSource(); if (ST.big === 'note') { closeBig(); return; }
  const n = dd().note; showBig(note({ who: n.who, time: n.time, words: n.words }), 'note'); SOUND.rustle();
  const first = !ST.noteRead; ST.noteRead = true; noteTok.classList.remove('unread');
  if (first && ST.d === 0 && !ST.ifeNoteSaid) { ST.ifeNoteSaid = true; ST.step = 'held'; P.ife.look(X.eye); await hold([W.ifeNote], IFE_HOLD); bubbleHide(); ST.step = 'decide'; closeBig(); leverPages(); } }
function showBig(paper, kind) { ST.big = kind; const w = el('div', 'ov-big-in'); w.append(paper); bigBox.replaceChildren(w); bigBox.className = `ov-big ov-big-${kind}`; bigBox.hidden = false;
  bigBox.classList.remove('pop'); void bigBox.offsetWidth; bigBox.classList.add('pop'); }
function closeBig() { if (!ST.big) return; ST.big = null; bigBox.hidden = true; }

// ---- the lever -----------------------------------------------------------------------------------------------------------------------------------------------------
async function leverPages() { if (ST.leverRun || ST.d !== 0) return; ST.leverRun = true; ST.step = 'pages'; let tm = [];
  const r = await pages([
    { say: [W.lever1], show: () => { point(plates[0]); tm = [setTimeout(() => point(plates[1]), 1500), setTimeout(() => point(plates[2]), 3000), setTimeout(() => point(plates), 4500)]; }, hide: () => { tm.forEach(clearTimeout); point(null); } },
    { say: [W.lever2], tryIt: { ready: () => ST.childMoved, showMe: () => showMe() } },
  ], { say: (ps) => say(ps), tray: (els) => setTray(els), button: (l, c, f) => btn(l, c, f), seen: 'rescuecrew.override.lever' });
  if (r === 'cancelled') return; ST.step = 'decide'; afterLever(); }
function leverOk() { return !ST.locked && (ST.step === 'decide' || ST.step === 'name' || (ST.step === 'pages' && document.body.dataset.instruct === 'try')); }
function leverFirst() { if (!ST.noteIn) { noteArrives(); return true; } if (ST.d === 0 && !ST.leverRun) { leverPages(); return true; } return false; }
function setNotch(n, sound = true) { ST.notch = n; ST.angle = notchAngle(n); if (sound) { SOUND.clunk(); beep(150, 0.06); } grip.classList.toggle('mid', n === 0); afterLever(); }
function animTo(n) { const from = ST.angle, to = notchAngle(n); ST.notch = n; return tw(0.28, (k) => { ST.angle = from + (to - from) * ease(k); }).then(() => setNotch(n)); }
function afterLever() { const outer = ST.notch !== 0 && !ST.locked && (ST.step === 'decide' || ST.step === 'name');
  if (ST.naming && ST.notch !== 1) { ST.naming = false; ST.step = 'decide'; document.body.classList.remove('ov-naming'); anywayB.hidden = true; say([W.links2]); }
  giveB.hidden = !outer || ST.naming || ST.step === 'pages'; giveB.classList.toggle('ov-next', !giveB.hidden);
  plates.forEach((p, i) => p.classList.toggle('at', i - 1 === ST.notch));
  if (ST.notch !== 0 && ST.qOpen) foldQuestions(); }
function gripDown(e) { if (!leverOk()) return; e.preventDefault(); acted(); if (ST.step !== 'pages' && leverFirst()) return; closeSource(); closeBig();
  ST.drag = { x: e.clientX, y: e.clientY, moved: false, id: e.pointerId }; try { grip.setPointerCapture(e.pointerId); } catch (er) { /* the window still hears the pointer */ } grip.classList.add('held'); }
window.addEventListener('pointermove', (e) => { if (!ST.drag) return; if (Math.hypot(e.clientX - ST.drag.x, e.clientY - ST.drag.y) > 6) ST.drag.moved = true; if (!ST.drag.moved) return;
  const [bx, by] = toBox(e.clientX, e.clientY), a = Math.atan2(bx - L.hub[0], L.hub[1] - by) * 180 / Math.PI; ST.angle = clamp(a, -L.notch - 6, L.notch + 6); });
window.addEventListener('pointerup', () => { if (!ST.drag) return; const d = ST.drag; ST.drag = null; grip.classList.remove('held');
  if (!d.moved) { gripClick(); return; } const n = Math.round(ST.angle / L.notch); const was = ST.notch; animTo(clamp(n, -1, 1)).then(() => { if (n !== was || n !== 0) moved(); }); });
function gripClick() { if (ST.notch === 0) toggleQuestions(); }
function plateClick(n) { if (!leverOk()) return; acted(); if (ST.step !== 'pages' && leverFirst()) return; closeSource(); closeBig();
  if (n === 0 && ST.notch === 0) { toggleQuestions(); return; } if (n === 0 && ST.asked != null && ST.notch === 0) return;
  animTo(n).then(() => moved()); }
function moved() { if (!ST.demo) ST.childMoved = true; if (ST.notch === 0) say([W.links2]); }

// ---- "Look first": one question ----------------------------------------------------------------------------------------------------------------------------------------
function toggleQuestions() { if (ST.step === 'pages' || ST.asked != null || ST.locked) return; if (ST.qOpen) { foldQuestions(); return; }
  const d = dd(); qBtns.forEach((b, i) => { b.textContent = d.qs[i].q; b.hidden = false; }); qCol.hidden = false; ST.qOpen = true; qCol.classList.remove('pop'); void qCol.offsetWidth; qCol.classList.add('pop'); SOUND.flap(); }
function foldQuestions() { ST.qOpen = false; qCol.hidden = true; }
async function ask(i) { if (!ST.qOpen || ST.asked != null || ST.step !== 'decide') return; decide(); const d = dd(), q = d.qs[i];
  ST.asked = i; qBtns.forEach((b, k) => { if (k !== i) b.hidden = true; }); SOUND.radio(); ST.step = 'asking'; busy(true);
  await sleep(0.5); foldQuestions(); setClock(ST.clockM + OVERRIDE.askCost); SOUND.tick();
  const t = clock(ST.clockM); let paper;
  if (q.photo) { paper = photo({ picture: X.photo(q.photo), words: q.caption || undefined }); ansTok.replaceChildren(Object.assign(el('img', 'ov-tok-photo'), { src: paper.querySelector('img').src, alt: '' })); }
  else { paper = note({ look: q.look, time: t, words: q.words }); ansTok.replaceChildren(portrait(q.look, 46), el('span', 'rc-time', t)); }
  if (!q.photo || q.caption) speakable(paper);   // the answer to the child's one question (a photograph without words has nothing to read)
  ST.answerPaper = paper; ansTok.setAttribute('aria-label', q.q); ansTok.hidden = false; ansTok.classList.remove('arrive'); void ansTok.offsetWidth; ansTok.classList.add('arrive');
  showBig(paper, q.photo ? 'photo' : 'note'); SOUND.rustle(); busy(false);
  plates[1].classList.add('plain');
  if (q.tests && q.tests.some((k) => ST.opened.has(k)) && !got('override.question')) setTimeout(() => found(DISCOVERIES, 'override.question', { at: bigBox.querySelector('.rc-paper') || ansTok }), 500 / SPEED);
  if (!ST.ifeOneSaid) { ST.ifeOneSaid = true; ST.step = 'held'; await hold([W.ifeOne], IFE_HOLD); bubbleHide(); }
  ST.step = 'decide'; say([W.lever2]); afterLever(); }
function showAnswer() { if (!canTouch() || !ST.answerPaper) return; acted(); closeSource(); if (ST.big === 'answer') { closeBig(); return; } showBig(ST.answerPaper, ST.answerPaper.matches('.rc-photo') ? 'photo' : 'note'); ST.big = 'answer'; SOUND.rustle(); }

// ---- giving the answer, and naming the link ---------------------------------------------------------------------------------------------------------------------------
function give() { if (ST.step !== 'decide' || ST.notch === 0 || ST.locked) return; decide(); closeSource(); closeBig(); SOUND.clunk();
  if (ST.notch === -1) { result('go'); return; }
  ST.step = 'name'; ST.naming = true; ST.picks = 0; giveB.hidden = true; document.body.classList.add('ov-naming'); say([W.which]);
  links.forEach((b) => { b.classList.remove('lift'); void b.offsetWidth; b.classList.add('lift'); }); }
async function nameLink(i) { if (!ST.naming || ST.locked) return; decide(); const b = links[i];
  if (BROKEN[ST.d].includes(i)) {
    if (ST.named == null) ST.named = i + 1; ST.locked = true; ST.step = 'snap'; await breaks(i);
    if (ST.picks === 0 && (ST.d === 0 || ST.d === 2) && !got('override.reason')) setTimeout(() => found(DISCOVERIES, 'override.reason', { at: b }), 400 / SPEED);
    ST.picks++; await sleep(0.3); ST.step = 'held'; P.ife.look(X.eye); await hold([dd().ife], IFE_HOLD); bubbleHide(); result('change'); return; }
  ST.picks++;
  holds(i);
  if (ST.d === 1 && ST.picks >= 2) { say([W.allSound]); anywayB.hidden = false; return; }
  say([dd().links[i].sound || W.sound]); }

// ---- the result, evidence first ---------------------------------------------------------------------------------------------------------------------------------------
const got = (id) => { try { return window.discovery && window.discovery.got().includes(id); } catch (e) { return false; } };
function outcome(i, answer, asked) { const ans = D.map((_, k) => (k === i ? { answer, asked } : { answer: 'go', asked: null })); return override(ans, TREE).decisions[i]; }
async function result(answer, quiet = false) { if (!quiet) heldBreath();
  const i = ST.d, d = dd(); ST.step = 'result'; ST.locked = true; ST.naming = false; document.body.classList.remove('ov-naming'); giveB.hidden = true; anywayB.hidden = true; foldQuestions(); closeSource(); closeBig(); bubbleHide(); say([]); setTray([]);
  if (answer === 'go') setNotch(-1, false); else setNotch(1, false);
  const r = outcome(i, answer, ST.asked), tr = { d: i, answer, asked: ST.asked, named: answer === 'change' ? ST.named : null, time: r.time, mark: r.mark, opened: new Set(ST.opened) };
  ST.tries[i].push(tr); if (!ST.first[i]) ST.first[i] = tr; ST.last[i] = tr; writeRecord();
  if (answer === 'change' && d.ife && !BROKEN[i].length) { /* decision 2: Captain Ife gives the other way as the plan changes */ P.ife.look(X.eye); if (!quiet) { ST.step = 'held'; await hold([d.ife], IFE_HOLD); bubbleHide(); ST.step = 'result'; } }
  // the round window opens over the slip and shows the real place for six seconds (three on a repeat)
  const repeat = ST.tries[i].length > 1; ST.repeat = repeat; X.open(`${d.id}:${answer}`);
  round.classList.remove('small'); place(round, L.roundBig); round.hidden = false; round.classList.remove('open'); void round.offsetWidth; round.classList.add('open'); SOUND.flap();
  if (!quiet) { busy(true); await tw(repeat ? 3 : 6, () => {}); busy(false); } else X.tick(6, 1);
  // then the window steps aside, and the slip, the stamp of the answer and the window stand side by side with the fact card
  round.classList.add('small'); place(round, [L.roundSmall[0], Z + 100, L.roundSmall[2]]); setClock(r.time); SOUND.tick();
  drawStamp(stampEl, tr); pos(stampEl, L.stamp[0] - 56, Z + 4); stampEl.hidden = false;
  factEl.replaceChildren(el('span', 'ov-fact-words', d.fact(r.time))); pos(factEl, L.fact[0], Z, L.fact[2]); factEl.hidden = false; SOUND.rustle();
  drawEarlier();
  if (!quiet) { ST.step = 'held'; await hold([d.why[answer]], HOLD); }
  showMark(tr); }
function place(e, [cx, cy, size]) { pos(e, cx - size / 2, cy - size / 2); e.style.width = e.style.height = `${size}px`; }
function drawStamp(target, tr) { target.replaceChildren(); const k = tr.answer; const s2 = el('div', `ov-stamp-in ${k}`); s2.innerHTML = PIC[k]; s2.append(el('span', '', W[k]));
  if (tr.asked != null) { const q = el('i', 'ov-stamp-q'); q.innerHTML = PIC.look; s2.append(q); } target.append(s2); }
function showMark(tr) { const i = tr.d; ST.step = 'mark'; const m = tr.mark;
  markRow.replaceChildren(el('span', '', W.fitted), el('i', `mark ${m === 'tick' ? 'g' : 'p'}`, m === 'tick' ? '✓' : '✕')); markRow.hidden = false; pos(markRow, L.mark[0], plates[1].offsetTop - 12 - markRow.offsetHeight); /* 12 table pixels above the "Look first" plate (PROUD-PLAN item 28) */
  if (m === 'tick') { chime(); bright(); if (P.ife.nod) P.ife.nod(); if (P.ife.smile) P.ife.smile(3); } else SOUND.knock();
  links.forEach((b, k) => b.classList.toggle('another', m === 'cross' && !tr.opened.has(k)));
  // the band never grows (PROUD-PLAN item 2): w5 alone when something is ringed, else the result sentence alone
  const ringed = links.some((b) => b.classList.contains('another')); if (ringed) ST.w5said = true; say(ringed ? [W.w5] : [dd().why[tr.answer]]);
  const againB = btn(W.again, `sun ${m === 'tick' ? 'ov-still' : ''}`, () => decideAgain());
  const on = i < 2 && !ST.fromSummary;   // a decision reopened from the three slips goes back to them with "Finish"
  const onB = btn(on ? W.nextD : W.finish, `sun ${m === 'tick' ? '' : 'ov-still'}`, () => (on ? nextDecision() : toSummary()));
  setTray([againB, onB]); }
// the mark judges the child's answer, so it always stands with its label, W.fitted; the two newest earlier answers show (PROUD-PLAN.md, "Small faults", item 1)
function drawEarlier() { const list = ST.tries[ST.d].slice(0, -1).slice(-2); if (!list.length || ST.step === 'summary') { earlier.hidden = true; return; }
  earlier.replaceChildren(...list.map((t) => { const e = el('div', 'ov-early'); const st = el('div', 'ov-stamp small'); drawStamp(st, t); const body = el('div', 'ov-early-body'), mk = el('div', 'ov-early-mark'); mk.append(el('span', '', W.fitted), el('i', `mark ${t.mark === 'tick' ? 'g' : 'p'}`, t.mark === 'tick' ? '✓' : '✕')); body.append(el('span', 'ov-early-words', D[t.d].fact(t.time)), mk); e.append(st, body); return e; }));
  earlier.hidden = ST.step !== 'result' && ST.step !== 'mark' && ST.step !== 'held'; }

// ---- the record ---------------------------------------------------------------------------------------------------------------------------------------------------------------
const shapeOf = (t) => (t ? { asked: t.asked, answer: t.answer, named: t.named, at: clock(t.time) } : null);
// record.put keeps an earlier `first` whole, so `first` is written once all three first answers are known (or kept from an earlier play)
function writeRecord() {
  const cur = record.has('override') ? record.get('override') : null, ready = record.get('override');
  const decisions = [0, 1, 2].map((i) => shapeOf(ST.last[i]) || (cur && cur.decisions ? cur.decisions[i] : ready.decisions[i]));
  const fitted = [0, 1, 2].filter((i) => decisions[i] && decisions[i].answer === FITS[i]).length;
  const out = { decisions, fitted, tries: ST.tries.reduce((n, t) => n + t.length, 0) };
  const oldFirst = cur && Array.isArray(cur.first) && cur.first.every(Boolean) ? cur.first : null;
  if (oldFirst) out.first = oldFirst; else if (ST.first.every(Boolean)) out.first = ST.first.map(shapeOf);
  record.put('override', out);
  const lines = []; for (let i = 0; i < 3; i++) { const t = ST.last[i]; if (!t) continue;
    if (t.asked != null) lines.push({ time: clock(D[i].at), answer: 'look', about: D[i].id });
    lines.push({ time: clock(D[i].at + (t.asked != null ? OVERRIDE.askCost : 0)), answer: t.answer, about: D[i].id, named: t.named }); }
  record.daybookSet('override', lines); }

// ---- trying again, the next decision ----------------------------------------------------------------------------------------------------------------------------------------
async function decideAgain() { if (ST.step !== 'mark' && ST.step !== 'summary') return; decide(); const d = dd(); ST.step = 'again'; setTray([]); markRow.hidden = true; factEl.hidden = true; stampEl.hidden = true; round.hidden = true; X.close();
  sumBox.hidden = true; sumLine.hidden = true; for (const b of links) b.classList.remove('another'); tray.hidden = false; links.forEach((b) => { b.hidden = false; }); slipBox.hidden = false; drawSlip(); drawLinks();
  const from = ST.clockM, to = d.at; tw(1.6, (k) => setClock(Math.round(from + (to - from) * ease(k)))); SOUND.creak();
  ST.step = 'held'; await hold([ST.d === 0 ? W.back1 : W.back], HOLD);
  ST.noteIn = true; noteTok.hidden = false; ansTok.hidden = true; ST.answerPaper = null; resetTry(); setClock(d.at); ST.step = 'decide'; say([W.links2]); }
function nextDecision() { if (ST.step !== 'mark') return; C.moveOn++; acted(); earlier.hidden = true; for (const b of links) b.classList.remove('another'); ST.answerPaper = null; newDecision(ST.d + 1); }

// ---- after the third decision -------------------------------------------------------------------------------------------------------------------------------------------------
async function toSummary(quiet = false) { if (ST.step !== 'mark' && !quiet) return; if (!quiet) { C.moveOn++; acted(); }
  ST.step = 'summary'; ST.fromSummary = false; setTray([]); bubbleHide(); for (const e of [markRow, factEl, stampEl, round, earlier, srcBox, bigBox, qCol, giveB, anywayB]) e.hidden = true; X.close();
  for (const b of links) { b.hidden = true; b.classList.remove('another'); } slipBox.hidden = true; tray.hidden = true; noteTok.hidden = true; ansTok.hidden = true; showLever(false); rod.style.display = 'none';
  const n = [0, 1, 2].filter((i) => ST.last[i] && ST.last[i].mark === 'tick').length;
  sumBox.replaceChildren(...D.map((d, i) => { const t = ST.last[i]; const col = el('div', 'ov-sumcol');
    const sl = el('div', 'ov-sumslip'); sl.append(slip({ words: d.slip, lamps: d.lamps, sure: d.sure })); openable(sl.firstChild, {}); sl.dataset.i = i; sl.addEventListener('click', () => reopen(i)); col.append(sl);
    if (t) { const row = el('div', 'ov-sumrow'); const st = el('div', 'ov-stamp small'); drawStamp(st, t); row.append(st, el('span', 'ov-sumlabel rc-on-picture', W.fitted), el('i', `mark ${t.mark === 'tick' ? 'g' : 'p'}`, t.mark === 'tick' ? '✓' : '✕')); col.append(row, el('div', 'ov-sumfact', d.fact(t.time))); }
    return col; }));
  sumBox.hidden = false; sumLine.textContent = W.sumLine(n); sumLine.hidden = false; SOUND.rustle();
  if (quiet) { setTray([btn(W.finish, 'sun', () => toEnd())]); return; }
  await hold([W.sumF], HOLD); P.ife.look(X.eye); await hold([W.sumIfe], IFE_HOLD); bubbleHide();
  say([W.sumLine(n)]); setTray([btn(W.finish, 'sun', () => toEnd())]); }
async function reopen(i) { if (ST.step !== 'summary') return; decide(); ST.d = i; const d = dd(); sumBox.hidden = true; sumLine.hidden = true; slipBox.hidden = false; tray.hidden = false; showLever(true); rod.style.display = '';
  drawSlip(); ST.noteIn = true; ST.noteRead = true; const n = d.note; noteTok.replaceChildren(portrait(n.who, 46), el('span', 'rc-time', n.time)); noteTok.hidden = false; noteTok.classList.remove('unread'); ansTok.hidden = true; ST.answerPaper = null;
  ST.fromSummary = true; await decideAgainFromSummary(); }
async function decideAgainFromSummary() { const d = dd(); ST.step = 'again'; setTray([]); drawLinks(); const from = ST.clockM, to = d.at; tw(1.6, (k) => setClock(Math.round(from + (to - from) * ease(k)))); SOUND.creak();
  ST.step = 'held'; await hold([ST.d === 0 ? W.back1 : W.back], HOLD); resetTry(); setClock(d.at); ST.step = 'decide'; say([W.links2]); }

// ---- the end ---------------------------------------------------------------------------------------------------------------------------------------------------------------------
async function toEnd() { if (ST.step !== 'summary') return; C.moveOn++; acted(); ST.step = 'end'; setTray([]); sumBox.hidden = true; sumLine.hidden = true;
  X.snowAgain(); SOUND.scrape(); P.ife.pose('stand'); P.ife.look(X.eye); setTimeout(() => { if (P.ife.smile) P.ife.smile(4); }, 600); V.tally.lamps(0); jingle();
  try { if (FRAMED) window.parent.postMessage({ rescueCrew: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  await hold([W.endF], HOLD); say([W.endF]);
  setTray([btn(NEXT || W.playAgain, 'sun', () => { C.moveOn++; acted(); try { if (FRAMED) window.parent.postMessage({ rescueCrew: 'next', part: PART }, '*'); else location.href = location.pathname; } catch (e) { location.href = location.pathname; } })]); }

// ---- a click on the table or the room that does nothing: the soft note and W9 ----------------------------------------------------------------------------------------------
view.addEventListener('click', (e) => { if (e.target.closest('button, .band, .press-corner, .ov-src, .ov-big, .rc-bubble, .ov-tray, .disc-slip, .ins-layer')) return;
  if (ST.big) { closeBig(); return; } if (ST.open != null) { closeSource(); return; }
  if (ST.qOpen && ST.asked == null) { foldQuestions(); return; }
  if ((ST.step === 'decide') && !document.body.dataset.instruct) { beep(392, 0.08); say([W.w9]); } });

// ---- "Show me": a drawn pointer drags the handle to "Go ahead" and back to the middle; no answer is given --------------------------------------------------------------------
function showMe() { const g = () => { const r = grip.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
  ST.demo = true;
  return ghost([
    { at: g, press: true, then: () => { grip.classList.add('held'); return tw(0.9, (k) => { ST.angle = notchAngle(-1) * ease(k); }); }, after: 100 },
    { at: g, ms: 300, then: () => { grip.classList.remove('held'); setNotch(-1); }, after: 900 },
    { at: g, press: true, then: () => { grip.classList.add('held'); return tw(0.9, (k) => { ST.angle = notchAngle(-1) * (1 - ease(k)); }); }, after: 100 },
    { at: g, ms: 300, then: () => { grip.classList.remove('held'); setNotch(0); }, after: 400 },
  ]).then(() => { ST.demo = false; setNotch(0, false); }); }

// ---- the round map button, the discovery glass, what can be pressed ----------------------------------------------------------------------------------------------------------
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.mapWords, label: W.mapWords, buttonClass: 'btn sun', map: () => { location.href = '../../game/index.html'; } });
glass(DISCOVERIES, { slip: 'top' });
clickLevel({ press: '.ov-link, .ov-tok, .ov-grip, .ov-plate:not(.plain), .ov-q, .ov-give, .ov-anyway, .ov-sumslip .rc-openable', next: '.ov-note-tok.unread, .ov-give, .ov-grip.ov-try', notNext: '.ov-still',
  off: (e) => (e.matches('.ov-link') && !canTouch()) || (e.matches('.ov-grip, .ov-plate') && !leverOk()) || (e.matches('.ov-tok') && !canTouch()) || (e.matches('.ov-sumslip .rc-openable') && ST.step !== 'summary'),
  title: ['Rescue Crew', 'Override Room'] });
// on the tryIt page the lever is the one thing to move: its grip carries the turning outline
setInterval(() => { grip.classList.toggle('ov-try', document.body.dataset.instruct === 'try' && !ST.childMoved && !ST.demo); }, 250);

// ---- what a play script may read ---------------------------------------------------------------------------------------------------------------------------------------------
const centre = (e) => { if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); if (r.width < 2) return null; return [Math.round(r.left + r.width / 2), Math.round(r.top + r.height / 2)]; };
const targets = new Proxy({}, { get(o, key) { const [a, b] = String(key).split(':');
  if (a === 'link') return centre(links[+b]); if (a === 'note') return centre(noteTok); if (a === 'answer') return centre(ansTok); if (a === 'q') return qCol.hidden ? null : centre(qBtns[+b]);
  if (a === 'grip') return centre(grip); if (a === 'plate') return centre(plates[KEYS.indexOf(b)]); if (a === 'give') return centre(giveB); if (a === 'anyway') return centre(anywayB);
  if (a === 'notch') { const n = KEYS.indexOf(b) - 1, ang = notchAngle(n) * Math.PI / 180, p = toPage(L.hub[0] + L.arm * Math.sin(ang), L.hub[1] - L.arm * Math.cos(ang)); return [Math.round(p.x), Math.round(p.y)]; }
  if (a === 'sumslip') return centre(sumBox.querySelectorAll('.ov-sumslip')[+b]); if (a === 'big') return centre(bigBox);
  if (a === 'table') { const p = toPage(640, 300); return ST.open != null || ST.big ? null : [Math.round(p.x), Math.round(p.y)]; }
  return null; } });
window.rescue = { get step() { return ST.step; }, counts: C, targets, state: ST, part: PART, record: () => record.get('override'), clock: () => clock(ST.clockM),
  florence: () => $('say').innerText, bubble: () => (bub.hidden ? '' : bub.innerText), get swing() { return swing; }, chain: (i) => +chainBow[i].toFixed(2), fact: () => (factEl.hidden ? '' : factEl.textContent), lever: () => ST.notch,
  last: () => { const t = ST.last[ST.d]; return t ? { d: ST.d, answer: t.answer, asked: t.asked, named: t.named, time: clock(t.time), mark: t.mark } : null; } };

// ---- the start, and the address of each step (?at=) for single pictures -------------------------------------------------------------------------------------------------------
fit(); drawSlip(); drawLinks(); layout(); setScene(s); start(); setTimeout(() => { fit(); layout(); }, 100);
const press = async (sel) => { for (let i = 0; i < 60; i++) { const b = document.querySelector(sel); if (b) { b.click(); return; } await sleep(0.1); } };
const IDS = ['bridge', 'lane', 'brook'];
// a decision decided quietly with its fitting answer, for the addresses further on
async function quietly(i) { await newDecisionQuiet(i); ST.noteIn = true; ST.noteRead = true; noteArrivesQuiet(); const a = FITS[i]; ST.named = a === 'change' ? BROKEN[i][0] + 1 : null; await result(a, true); }
async function newDecisionQuiet(i) { ST.d = i; const d = dd(); setClock(d.at); drawSlip(); ST.noteIn = false; ST.noteRead = false; noteTok.hidden = true; resetTry(); V.tally.lamps(d.lamps); ST.step = 'decide'; }
function noteArrivesQuiet() { const n = dd().note; noteTok.replaceChildren(portrait(n.who, 46), el('span', 'rc-time', n.time)); noteTok.hidden = false; noteTok.classList.remove('unread'); }
async function jump(at) {
  await sleep(0.5); ST.linksRun = true; ST.leverRun = true; ST.ifeNoteSaid = true; ST.ifeOneSaid = true;
  if (at === 'links-1' || at === 'links-2') { ST.linksRun = false; ST.leverRun = false; ST.ifeNoteSaid = false; newDecision(0); if (at === 'links-2') { await sleep(0.5); await press('[data-instruct="next"]'); } return; }
  if (at === 'lever-1' || at === 'lever-2') { ST.leverRun = false; await newDecisionQuiet(0); noteArrives(); ST.noteRead = true; noteTok.classList.remove('unread'); leverPages(); if (at === 'lever-2') { await sleep(0.5); await press('[data-instruct="next"]'); } return; }
  if (at === 'summary' || at === 'end') { for (const i of [0, 1, 2]) await quietly(i); await toSummary(true); if (at === 'end') { await sleep(0.3); toEnd(); } return; }
  const [id, part] = at.split('-'); const i = IDS.indexOf(id); if (i < 0) return;
  for (let k = 0; k < i; k++) await quietly(k);
  await newDecisionQuiet(i); say([W.links2]);
  if (!part) return;
  const src = i === 2 ? 0 : 1;
  if (part === 'source') { linkClick(src); return; }
  noteArrives();
  if (part === 'note') return;
  ST.noteRead = true; noteTok.classList.remove('unread');
  if (part === 'lever') { animTo(FITS[i] === 'go' ? -1 : 1); return; }
  if (part === 'questions') { toggleQuestions(); return; }
  if (part === 'answer') { linkClick(src); closeSource(); toggleQuestions(); ask(i === 1 ? 0 : 0); return; }
  if (part === 'name' || part === 'sound') { await animTo(1); give(); if (part === 'sound') { nameLink(0); await sleep(0.3); nameLink(2); } return; }
  if (part === 'result' || part === 'mark') { await animTo(FITS[i] === 'go' ? -1 : 1); ST.named = FITS[i] === 'change' ? BROKEN[i][0] + 1 : null;
    if (part === 'result') { ST.step = 'decide'; result(FITS[i] === 'go' ? 'go' : 'change'); return; } await result(FITS[i], true); return; }
}
if (AT) jump(AT); else setTimeout(() => newDecision(0), 250);
