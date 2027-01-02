// Shake Test: the steps of the level (BRIEF.md, "Step by step"). scene.js builds the picture and draw.js the small drawings; this file runs the two
// opening pages, the ordinary test, the page for the dials, the child's own shakes, the close-up window, Priya's gauge, the braces and the weighing dial,
// the long launch shake and its result, "Change the braces and test again" and the end, and keeps the record, the counts and the discoveries.
// Every sentence a child reads is from BRIEF.md or ../../WORDS-WRITTEN.md (W14, W15, W29, W30). The board's count comes from the shake model, and
// Florence says the board's own words, so that the two always agree.
import { says, setTray, btn, MARK, setPlace } from '../../../level-kit/shell.js';
import { wait } from '../../../level-kit/stage.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { showTitle } from '../../../pressable/pressable.js';
import { speakable } from '../../../explorer/speak.js';
import { DISCOVERIES } from '../../base/discoveries.js';
import * as REC from '../../base/record.js';
import { shake as runModel, launchShake, weight, MEASURE, MAX_BRACES, BRACES } from '../../base/shake-model.js';
import { view, QS, SPEED, tw, ease, sfx as sfx0, PARTS, AT, B, K, SH, DUST, layer, el, scr, track, tickers, go, AT_PART, AT_PRIYA, AT_TICK, AT_ZARA, AT_ROCKET, AT_TABLE_FRONT,
  priya, zara, tick, liftTo, liftDown, torchOn, gaugeOn, priyaPoint, showState, brace as braceIn3D, resetParts, dropBolts, boosterLeaves, boosterBack, hallQuiet, washerSpin, washerAway } from './scene.js';
import { setSpeed, reduced } from '../../../engage/base.js';
import { sfx as made } from '../../../engage/sound.js';
import { breath, jolt, music, after } from '../../../engage/breath.js';
import { cam } from '../../../level-kit/stage.js';
setSpeed(SPEED);
import { waySVG, lineSVG, GAUGE_SVG, BRACE_SVG, closeSVG, weighSVG, needleAngle, WARN_SVG, miniSVG, BADGE_SVG } from './draw.js';

// ---- the words (BRIEF.md and WORDS-WRITTEN.md) ------------------------------------------------------------------------------------------------
const WD = {
  told1Priya: 'Every bolt has a paint line across it. If a line breaks, that bolt moved. The paint cannot be wrong.',
  told1: 'This is the top half of Kestrel on the shake table.',
  told2Tick: 'Ordinary test. Strength 1. Up and down. Ready.',
  told2: 'Tick has set the ordinary test.',
  pressShake: 'Press Shake.',
  passedTick: 'Nothing moved. Test passed.',
  passed: 'Nothing moved in a gentle shake.',
  dialsPriya: 'That is how a rocket shakes on the back of a lorry. Now try a launch.',
  dials: 'Turn the dials to choose a different shake. You choose how hard and which way.',
  W14: 'To turn a dial, drag its handle, or click the place on the dial that you want.',
  setting: 'Launch is strength 2. A rocket in flight shakes in more than one way.',
  read: 'Now see what moved. Click a part to look at its paint line.',
  firm: 'Held firm. The line is whole.', moved: 'Moved a little. The line has a step in it.', loose: 'Came loose. The line is broken.',
  ask: 'Ask Priya to measure it',
  measure: 'A paint line shows that it moved. Priya’s gauge shows how far, and whether that matters.',
  answer: { pipeBracket: 'It moved 2 millimetres. The limit is 1. It needs a brace.', cableBundle: 'It moved 4 millimetres. Cables are made to bend, and their limit is 10. It is fine.',
    cameraPod: 'It moved 1 millimetre, and only in a shake harder than launch. It is on the limit. I would not spend a brace on it, but I will write it down.' },
  again7: 'Try another shake, or start fitting braces. A part that held in one shake may not hold in another.',
  notBoth: 'You have not yet tried both ways together. A launch shakes both ways at once.',
  compare: 'This part held in one shake and not in the other. The shake you choose changes what you find.',
  brace1: 'A brace holds a part firm in any shake. Drag a brace onto a part, or click a brace and then click the part.',
  brace2: 'Each brace adds weight, and Kestrel can carry four.',
  W15: 'Take every brace off',
  heavyPriya: 'Too heavy. With five braces Kestrel could not reach space. Take one off.',
  heavy: 'Kestrel is too heavy to fly. Take a brace off before the launch shake.',
  launchBtn: 'Run the long launch shake',
  launch: 'When you are ready, run the long launch shake. It is strength 2, both ways together, and it is the test that counts.',
  boltOnly: 'The bolt ring held when it was shaken up and down, and held when it was shaken side to side. It came loose only when both happened together.',
  change: 'Change the braces and test again', finish: 'Finish', twice: 'This time the table shakes twice as fast.',
  miss: 'Drop the brace on one of the eight parts.',
  zaraEnd: 'Thank you for shaking it before I am inside.',
  end: 'Kestrel will fly with your braces on it.', endBolt: 'An ordinary shake would never have found the bolt ring.',
  playAgain: 'Play again', next: 'Next', shake: 'Shake',
  // names printed in the picture: the dials, the weighing dial, the people (BRIEF.md)
  howHard: 'How hard', whichWay: 'Which way', strength: { 1: '1 Gentle', 2: '2 Launch', 3: '3 Harder than launch' }, way: { U: 'Up and down', S: 'Side to side', B: 'Both together' },
  weight: 'Weight', tooHeavyLine: 'Too heavy to reach space', priya: 'Priya', tick: 'Tick', zara: 'Zara',
  // the parts as the level names them, with their "the" (W30)
  part: { antennaDish: 'the antenna dish', hatch: 'the hatch', cameraPod: 'the camera pod', cableBundle: 'the cable bundle', solarHinge: 'the solar panel hinge', pipeBracket: 'the fuel pipe bracket', boltRing: 'the bolt ring', fin: 'the fin' },
  tries: ['First try', 'Second try', 'Third try', 'Fourth try', 'Fifth try', 'Sixth try', 'Seventh try', 'Eighth try', 'Ninth try', 'Tenth try'],
};
// W29 and W30: the board, and Florence says the same words
const list = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const boardWords = (r) => (r.loose.length === 0 ? '8 of 8 parts held. Nothing came loose.' : `${r.held} of 8 parts held. Came loose: ${list(r.loose.map((p) => WD.part[p]))}.`);
const markOf = (held) => (held === 8 ? 'g' : held >= 6 ? 'f' : 'p');
const NEXT_WORDS = QS.get('next') || '';
setPlace({ number: 2, town: 'Rocket Base', level: 'Shake Test', label: '' });

// ---- small helpers ----------------------------------------------------------------------------------------------------------------------------
const sfx = (n) => { try { return sfx0(n); } catch (e) { return false; } };
const sleep = (sec) => wait(sec);
const call = (o, f, ...a) => { try { if (o && typeof o[f] === 'function') return o[f](...a); } catch (e) { /* the base may not have this movement */ } return undefined; };
const H = (words, next = WD.next) => hold([].concat(words), { say: says, tray: setTray, button: btn, next });
const pagePt = (p) => { const q = Array.isArray(p) ? p : scr(p); if (!q) return null; const r = view.getBoundingClientRect(); return { x: r.left + q[0], y: r.top + q[1] }; };
const base = window.base = { step: '', counts: null, record: () => recordValue(), targets: () => targets(), shaking: () => SH.on, state: () => ({ phase: S.phase, own: S.own.length, braces: [...S.braces], held: !!S.held, board: boardEl.textContent }) };
const setStep = (n) => { base.step = n; document.body.dataset.stStep = n; };

// ---- the counts (BRIEF.md, "The counts expected") ---------------------------------------------------------------------------------------------
const C = base.counts = { moveOn: 0, decisions: 0, nexts: 0, longestWait: 0, firstAction: null };
const T0 = performance.now(); let lastPress = T0, firstClick = true;
document.addEventListener('pointerdown', (e) => { const now = performance.now(); if (!(e.target.closest && e.target.closest('button'))) return; C.longestWait = Math.max(C.longestWait, Math.round((now - lastPress) / 100) / 10); lastPress = now;
  if (C.firstAction === null) C.firstAction = Math.round((now - T0) / 100) / 10; if (firstClick) { firstClick = false; hallQuiet(); } }, true);
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button'); if (!b) return; const k = b.dataset.instruct;
  if (k === 'next' || k === 'last' || k === 'hold') C.nexts++; if (b.dataset.st === 'finish' || b.dataset.st === 'end') C.moveOn++; }, true);

// ---- the state of the level --------------------------------------------------------------------------------------------------------------------
const S = { phase: 'pages', strength: 1, way: 'U', dialsOn: false, dialMoved: false, own: [], last: null, readSince: new Set(), readOwn: new Set(), seen: {}, hist: {}, measured: [],
  braces: [], braceAt: {}, looseEver: new Set(), bothTried: false, first: null, lastRes: null, launches: [], twice: false, held: null, braceTaught: false,
  once: { both: false, compare: false }, onceLine: '', line: [], closeup: null, busy: false, all: [] };
function recordValue() { return { tried: S.own.map((r) => ({ strength: r.strength, way: r.way })), seen: JSON.parse(JSON.stringify(S.seen)), measured: [...S.measured], braces: [...S.braces],
  bothTried: S.bothTried, first: S.first, last: S.lastRes, tries: S.launches.length }; }
const writeRecord = () => { if (AT || QS.get('record') === 'none') return; try { REC.save('shake', recordValue()); } catch (e) { /* the device keeps nothing */ } };

// Florence's words in play: her standing words, and a sentence she says once, which stays until the child's next click
// A sentence said once takes the place of the standing words until the next click, so that the band never grows taller than it is (a taller band
// makes the picture smaller, and everything in it would jump).
function florence(lines) { if (lines) S.line = [].concat(lines); says(S.onceLine ? [S.onceLine] : S.line); }
function once(line) { S.onceLine = line; florence(); }
let measureBubble = false;
document.addEventListener('pointerdown', (e) => { if (S.phase === 'pages' || (e.target.closest && e.target.closest('.spk'))) return; if (S.onceLine) { S.onceLine = ''; florence(); } if (measureBubble) { measureBubble = false; bubbleOff(); gaugeOn(false); } }, true);

// ---- the control desk at the bottom left: two dials, "Shake", "Run the long launch shake", and the board -----------------------------------------
const desk = el('div', 'st-desk'); desk.dataset.st = 'desk'; layer.append(desk);
const dialsBox = el('div', 'st-dials'); desk.append(dialsBox);
const ANG = { 0: -38, 1: 0, 2: 38 };
function makeDial(kind, title, places, labelOf) {
  const box = el('div', 'st-dial'); box.dataset.st = `dial-${kind}`;
  const t = el('div', 'st-dtitle st-tell'); t.textContent = title; box.append(t);
  const body = el('div', 'st-dbody'); box.append(body);
  const knob = el('div', 'st-knob'); const ptr = el('i', 'st-pointer'); knob.append(ptr);
  const handle = el('button', 'st-handle'); handle.type = 'button'; handle.dataset.st = `handle-${kind}`; handle.dataset.instructTry = ''; handle.setAttribute('aria-label', title); handle.innerHTML = '<span></span>'; knob.append(handle); body.append(knob);
  const col = el('div', 'st-places'); body.append(col);
  const notches = places.map((v, i) => { const row = el('div', 'st-prow'); const n = el('button', 'st-notch'); n.type = 'button'; n.dataset.st = `place-${kind}-${v}`; n.dataset.instructTry = ''; n.setAttribute('aria-label', labelOf(v)); n.innerHTML = '<i></i>';
    const lab = el('span', 'st-plabel'); lab.innerHTML = labelOf(v, true); row.append(n, lab); col.append(row); n.addEventListener('click', (e) => { e.stopPropagation(); if (!dialOK()) return; setDial(kind, v, true); }); return n; });
  const D = { kind, box, knob, handle, ptr, notches, places, at: 0,
    draw(ang) { const a = ang ?? ANG[D.at]; ptr.style.transform = `rotate(${a}deg)`; handle.style.transform = `rotate(${a}deg) translateX(25px) rotate(${-a}deg)`; },
    placePt(v) { const b = notches[places.indexOf(v)].getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; },
    handlePt() { const b = handle.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; } };
  // dragging the handle turns the dial round its centre to the nearest place
  let drag = null;
  handle.addEventListener('pointerdown', (e) => { if (!dialOK()) return; e.preventDefault(); e.stopPropagation(); handle.setPointerCapture(e.pointerId); drag = { moved: false, x0: e.clientX, y0: e.clientY }; box.dataset.stBusy = ''; handle.classList.add('held'); });
  handle.addEventListener('pointermove', (e) => { if (!drag) return; if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 4) drag.moved = true; const k = knob.getBoundingClientRect(), cx = k.left + k.width / 2, cy = k.top + k.height / 2;
    let a = Math.atan2(e.clientY - cy, e.clientX - cx) * 180 / Math.PI; a = Math.max(-48, Math.min(48, a)); D.draw(a); const i = Math.max(0, Math.min(2, Math.round(a / 38) + 1)); if (places[i] !== places[D.at]) setDial(kind, places[i], true, true); });
  const up = () => { if (!drag) return; drag = null; delete box.dataset.stBusy; handle.classList.remove('held'); D.draw(); };
  handle.addEventListener('pointerup', up); handle.addEventListener('pointercancel', up);
  D.draw(); return D; }
const dialS = makeDial('strength', WD.howHard, [1, 2, 3], (v) => WD.strength[v]);
const dialW = makeDial('way', WD.whichWay, ['U', 'S', 'B'], (v, html) => (html ? `${waySVG(v, 18)}<span>${WD.way[v]}</span>` : WD.way[v]));
dialsBox.append(dialS.box, dialW.box);
const dialOK = () => S.dialsOn && !S.busy && !S.held && (S.phase === 'explore' || S.phase === 'dials');
function setDial(kind, v, byChild = false, dragging = false) {
  const D = kind === 'strength' ? dialS : dialW, i = D.places.indexOf(v); if (i < 0) return; const changed = i !== D.at; D.at = i; if (!dragging) D.draw();
  if (kind === 'strength') S.strength = v; else S.way = v;
  if (changed) { sfx('dial'); showArrows(true); if (byChild) { S.dialMoved = true; C.decisions++; } } updateNext(); }
function dialsEnable(on) { S.dialsOn = !!on; desk.classList.toggle('dials-off', !on); }
// the buttons on the desk: yellow, the child's own presses (not the kit's "sun", so that only this level chooses the next press)
const btnBox = el('div', 'st-btns'); desk.append(btnBox);
const shakeB = el('button', 'btn st-y st-shake'); shakeB.type = 'button'; shakeB.dataset.st = 'shake'; shakeB.textContent = WD.shake; btnBox.append(shakeB);
const launchB = el('button', 'btn st-y st-launch'); launchB.type = 'button'; launchB.dataset.st = 'launch'; launchB.textContent = WD.launchBtn; btnBox.append(launchB); launchB.hidden = true;
const changeB = el('button', 'btn st-y st-change'); changeB.type = 'button'; changeB.dataset.st = 'change'; changeB.textContent = WD.change; btnBox.append(changeB); changeB.hidden = true;
// the board on the front of the desk: the count of the long launch shake, then its mark
const boardBox = el('div', 'st-board'); boardBox.dataset.st = 'board'; boardBox.hidden = true; desk.append(boardBox);
const boardMini = el('span', 'st-bmini'), boardEl = el('span', 'st-btext'), boardMark = el('i', 'mark'); boardBox.append(boardMini, boardEl, boardMark);
function board(text, mark = null, mini = '') { boardBox.hidden = false; desk.classList.add('showing-board'); boardEl.textContent = text; boardMini.innerHTML = mini; boardMark.className = mark ? `mark ${mark}` : 'mark'; boardMark.textContent = mark ? MARK[mark] : ''; }
function boardOff() { boardBox.hidden = true; desk.classList.remove('showing-board'); }

// ---- the arrows beside the table, which show the way the table will move ---------------------------------------------------------------------------
const arrows = el('div', 'st-arrows st-tell'); arrows.dataset.st = 'arrows'; track(arrows, () => { const q = scr(AT_TABLE_FRONT()); return q && [q[0] - 92, q[1] - 46]; });
let arrowsT = 0; function showArrows(pulse) { arrows.innerHTML = waySVG(S.way, 46); arrows.dataset.way = S.way; if (pulse) { arrows.classList.remove('go'); void arrows.offsetWidth; arrows.classList.add('go'); clearTimeout(arrowsT); arrowsT = setTimeout(() => arrows.classList.remove('go'), 1600); } }
showArrows(false);

// ---- the weighing dial in the front of the table ---------------------------------------------------------------------------------------------
const weigh = el('div', 'st-weigh'); weigh.dataset.st = 'weigh'; weigh.innerHTML = `${weighSVG()}<b class="st-wname">${WD.weight}</b>`; track(weigh, AT_TABLE_FRONT);
const heavyTag = el('div', 'st-heavy st-tell'); heavyTag.innerHTML = `<span class="tri">${WARN_SVG}</span><span>${WD.tooHeavyLine}</span>`; track(heavyTag, () => { const q = scr(AT_TABLE_FRONT()); return q && [q[0] + 52, q[1] - 22]; });
function drawWeight() { const w = weight(S.braces); weigh.querySelector('.needle').style.transform = `rotate(${needleAngle(w.steps)}deg)`; heavyTag.classList.toggle('over', w.over); weigh.classList.toggle('over', w.over); }

// ---- the brace trolley at the bottom right, and "Take every brace off" -------------------------------------------------------------------------------
const trolley = el('div', 'st-trolley'); trolley.dataset.st = 'trolley'; layer.append(trolley);
const plates = Array.from({ length: BRACES }, (_, i) => { const b = el('button', 'st-plate'); b.type = 'button'; b.dataset.st = `brace-${i + 1}`; b.innerHTML = BRACE_SVG; trolley.append(b);
  b.addEventListener('pointerdown', (e) => pickStart(e, { from: 'trolley' })); return b; });
const takeAll = el('button', 'btn st-y st-small'); takeAll.type = 'button'; takeAll.dataset.st = 'take-all'; takeAll.textContent = WD.W15; takeAll.dataset.pressOwn = ''; takeAll.hidden = true; layer.append(takeAll);
takeAll.addEventListener('click', (e) => { e.stopPropagation(); if (S.busy || S.held) return; for (const p of [...S.braces]) unbrace(p); sfx('clack'); afterBraces(); });
function drawTrolley() { const n = BRACES - S.braces.length - (S.held && S.held.from === 'trolley' ? 1 : 0); plates.forEach((b, i) => { b.classList.toggle('empty', i >= n); b.disabled = i >= n; }); takeAll.hidden = S.braces.length === 0 || S.phase !== 'explore'; }

// ---- the eight yellow rings, the braces on the rocket, the histories and the thin lines that join them -----------------------------------------------
const lines = el('div', 'st-lines'); lines.innerHTML = '<svg width="100%" height="100%"></svg>'; layer.prepend(lines); const linesSvg = lines.firstChild;
const rings = {}, onRocket = {}, hist = {};
const LEFT = ['antennaDish', 'hatch', 'cableBundle', 'pipeBracket'], RIGHT = ['cameraPod', 'boltRing', 'solarHinge', 'fin'];
for (const p of PARTS) {
  const r = el('button', 'st-ring'); r.type = 'button'; r.dataset.st = `ring-${p}`; r.setAttribute('aria-label', WD.part[p]); r.hidden = true; layer.append(r);
  r.addEventListener('click', (e) => { e.stopPropagation(); if (S.held) return; openPart(p); }); rings[p] = r;
  const h = el('button', 'st-onrocket'); h.type = 'button'; h.dataset.st = `fitted-${p}`; h.innerHTML = BRACE_SVG; h.hidden = true; layer.append(h); onRocket[p] = h;
  h.addEventListener('pointerdown', (e) => pickStart(e, { from: p }));
  const hs = el('div', `st-hist st-tell ${LEFT.includes(p) ? 'left' : 'right'}`); hs.dataset.st = `hist-${p}`; hs.hidden = true; layer.append(hs); hist[p] = hs; }
const READ_ORDER = ['antennaDish', 'solarHinge', 'pipeBracket', 'boltRing', 'cableBundle', 'cameraPod', 'hatch', 'fin'];
const RING = 58;
let ringPos = {};
function layoutRings() {
  const W = view.clientWidth, Hh = view.clientHeight, deskTop = Hh - deskH();
  const tgt = {}; for (const p of PARTS) tgt[p] = scr(AT_PART[p]()) || [W / 2, Hh / 2];
  const pos = {}; for (const p of PARTS) pos[p] = [...tgt[p]];
  const wq = scr(AT_TABLE_FRONT()) || [W / 2, Hh - 40];
  for (let it = 0; it < 40; it++) {
    for (let i = 0; i < PARTS.length; i++) for (let j = i + 1; j < PARTS.length; j++) { const a = pos[PARTS[i]], b = pos[PARTS[j]]; let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy); const need = RING + 8;
      if (d < need) { if (d < 0.01) { dx = 1; dy = 0; d = 1; } const k = (need - d) / 2 / d; a[0] -= dx * k; a[1] -= dy * k; b[0] += dx * k; b[1] += dy * k; } }
    for (const p of PARTS) { const a = pos[p]; let dx = a[0] - wq[0], dy = a[1] - wq[1], d = Math.hypot(dx, dy) || 1; const need = RING / 2 + 50; if (d < need) { a[0] += dx / d * (need - d); a[1] += dy / d * (need - d); }
      // a ring keeps close to its part: pulled back gently
      a[0] += (tgt[p][0] - a[0]) * 0.04; a[1] += (tgt[p][1] - a[1]) * 0.04; a[1] = Math.max(RING / 2 + 6, Math.min(deskTop - RING / 2 - 4, a[1])); } }
  ringPos = pos;
  for (const p of PARTS) { const r = rings[p]; r.style.left = `${pos[p][0]}px`; r.style.top = `${pos[p][1]}px`; const h = onRocket[p]; h.style.left = `${pos[p][0] - RING / 2 - 4}px`; h.style.top = `${pos[p][1] + RING / 2 - 8}px`; }
  // the histories: in a margin on each side of the rocket, in the order of their parts from top to bottom, never down to the desk or the trolley
  const rx = (scr(AT_ROCKET()) || [W * 0.56, 0])[0];
  for (const side of [LEFT, RIGHT]) { const shown = side.filter((p) => !hist[p].hidden).sort((a, b) => tgt[a][1] - tgt[b][1]); let y = 14;
    // (proud test, round 1, item S3) each row is stacked under the one before it, and if the stack runs down to the desk the whole stack moves up
    // together, so that no two rows touch (before, each row was pushed up on its own and the lowest rows fell on top of each other)
    const tops = []; for (const p of shown) { const hgt = Math.max(hist[p].offsetHeight || 0, 50), top = Math.max(y, tgt[p][1] - hgt / 2); tops.push([p, top, hgt]); y = top + hgt + 10; }
    const over = tops.length ? Math.max(0, tops[tops.length - 1][1] + tops[tops.length - 1][2] - (deskTop - 14)) : 0;
    for (const [p, top] of tops) { const e = hist[p]; e.style.top = `${Math.max(14, top - over)}px`;
      if (side === LEFT) { e.style.left = ''; e.style.right = `${W - (rx - 96)}px`; } else { e.style.right = ''; e.style.left = `${rx + 96}px`; } } }
  // thin lines: from each displaced ring to its part, and from each history to its ring
  let svg = ''; const ln = (a, b, dash = false) => { svg += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#1f2a44" stroke-width="3.2" stroke-linecap="round"/><line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"${dash ? ' stroke-dasharray="4 3"' : ''}/>`; };
  if (ringsOn) for (const p of PARTS) { const a = pos[p], b = tgt[p]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d > RING / 2 + 2) { const k = (RING / 2) / d; ln([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], b); svg += `<circle cx="${b[0]}" cy="${b[1]}" r="3.2" fill="#fff" stroke="#1f2a44" stroke-width="1.6"/>`; } }
  for (const p of PARTS) { const e = hist[p]; if (e.hidden) continue; const r = e.getBoundingClientRect(), v = view.getBoundingClientRect(); const left = LEFT.includes(p); const a = [left ? r.right - v.left + 4 : r.left - v.left - 4, r.top - v.top + 14]; const b = [pos[p][0] + (left ? -RING / 2 : RING / 2), pos[p][1]]; ln(a, b, true); }
  if (priyaTail) { const q = scr(AT_PRIYA()); if (q && bubbleEl) { const r = bubbleEl.getBoundingClientRect(), v = view.getBoundingClientRect(); ln([r.left - v.left + 2, r.top - v.top + 26], [q[0] + 6, q[1] + 8]); } }
  linesSvg.innerHTML = svg; }
let ringsOn = false;
function showRings(on) { ringsOn = !!on; for (const p of PARTS) rings[p].hidden = !on; }
const deskH = () => 150;
tickers.push(() => layoutRings());

// ---- bubbles: Priya's to the right of the rocket with a thin line to her, Tick's above him, Zara's above her ------------------------------------------
let bubbleEl = null, priyaTail = false;
function bubble(who, text) { bubbleOff(); const e = el('div', `st-bubble ${who}`); e.dataset.st = `bubble-${who}`; const n = el('span', 'who'); n.textContent = WD[who]; e.append(n, document.createTextNode(text)); layer.append(e); speakable(e); bubbleEl = e; priyaTail = who === 'priya'; placeBubble(); return e; }
function bubbleOff() { if (bubbleEl) bubbleEl.remove(); bubbleEl = null; priyaTail = false; }
function placeBubble() { const e = bubbleEl; if (!e) return; const W = view.clientWidth, Hh = view.clientHeight, bw = e.offsetWidth, bh = e.offsetHeight, deskTop = Hh - deskH();
  if (e.classList.contains('priya')) { const rx = (scr(AT_ROCKET()) || [W * 0.56, 0])[0], q = scr(AT_PRIYA()) || [rx + 80, Hh / 2]; const x = Math.min(W - bw - 14, Math.max(rx + 240, q[0] + 150)); const y = Math.max(12, Math.min(Hh - 230 - bh, q[1] - bh / 2));
    e.style.left = `${x}px`; e.style.top = `${y}px`; e.style.transform = 'none'; return; }
  const q = scr(e.classList.contains('tick') ? AT_TICK() : AT_ZARA()) || [W / 2, Hh / 2]; const x = Math.max(bw / 2 + 10, Math.min(W - bw / 2 - 10, q[0]));
  let bottom = q[1] - 10; if (e.classList.contains('tick')) bottom = Math.min(bottom, deskTop - 14); else bottom = Math.min(bottom, Hh - 220);
  e.style.left = `${x}px`; e.style.top = `${Math.max(bh + 10, bottom)}px`; e.style.transform = 'translate(-50%, -100%)'; e.style.setProperty('--tail', `${Math.max(20, Math.min(bw - 20, bw / 2 + (q[0] - x)))}px`); }
tickers.push(() => placeBubble());

// ---- the close-up window at the top left, and "Ask Priya to measure it" under it -------------------------------------------------------------------
const close = el('div', 'st-close'); close.dataset.st = 'closeup'; close.hidden = true; layer.append(close);
const closePic = el('div', 'st-cpic'), closeWords = el('div', 'st-cwords'); close.append(closePic, closeWords);
const askB = el('button', 'btn st-y st-ask'); askB.type = 'button'; askB.dataset.st = 'ask'; askB.textContent = WD.ask; askB.hidden = true; layer.append(askB);
askB.addEventListener('click', (e) => { e.stopPropagation(); measure(S.closeup); });
function closeOff() { close.hidden = true; askB.hidden = true; S.closeup = null; torchOn(null); }
// an earlier try, shown again in the same place without running
const tryCard = el('div', 'st-trycard'); tryCard.dataset.st = 'try-card'; tryCard.hidden = true; layer.append(tryCard);
tryCard.addEventListener('click', () => { tryCard.hidden = true; });
document.addEventListener('pointerdown', (e) => { if (!tryCard.hidden && !e.target.closest('.st-try')) tryCard.hidden = true; }, true);

async function openPart(p) {
  if (S.busy || S.phase !== 'explore' || !S.last) return;
  tryCard.hidden = true; bubbleOff(); measureBubble = false; gaugeOn(false);
  const st = S.last.states[p]; S.closeup = p; sfx('note');
  closePic.innerHTML = closeSVG(p, st); closeWords.textContent = WD[st]; close.dataset.state = st; close.hidden = false; speakable(close); askB.hidden = !(st === 'moved' && MEASURE[p]);
  if (!S.readSince.has(p)) { S.readSince.add(p); addHistory(p, { kind: 'look', strength: S.last.strength, way: S.last.way, state: st, launch: !!S.last.launch, ordinary: !!S.last.ordinary }); }
  if (S.last.own || S.last.launch) S.readOwn.add(p);
  // the discovery: the third part read after a shake of the child's own. Florence's sentence about a part with two different results is said once
  if (S.own.length && S.readOwn.size >= 3) found(DISCOVERIES, 'shake.inspect', { at: pagePt(ringPos[p]) });
  const looks = (S.hist[p] || []).filter((h) => h.kind === 'look'), states = new Set(looks.map((h) => h.state));
  if (states.size >= 2 && !S.once.compare) { S.once.compare = true; once(WD.compare); }
  // Florence's standing words after three parts have been read
  if (S.readSince.size >= 3 && S.own.length >= 1) florence(S.own.length >= 2 && !weight(S.braces).over ? [WD.launch] : [WD.again7]);
  updateNext();
  liftTo(p, 0.8).then(() => { if (S.closeup === p && !S.busy) torchOn(p); });
}
function addHistory(p, h) { (S.hist[p] = S.hist[p] || []).push(h); if (h.kind === 'look' && !h.ordinary) (S.seen[p] = S.seen[p] || []).push({ strength: h.strength, way: h.way, state: h.state }); drawHistory(p); }
function drawHistory(p) { const e = hist[p], hs = S.hist[p] || []; e.hidden = hs.length === 0;
  e.innerHTML = hs.map((h) => (h.kind === 'look' ? `<span class="h ${h.state}">${lineSVG(h.state)}<small><b>${h.strength}</b>${waySVG(h.way, 13)}</small></span>` : `<span class="h m">${GAUGE_SVG}<small><b>${h.mm}</b>mm</small></span>`)).join(''); }

// Priya measures a part that moved a little: her gauge on it for two seconds, then the true answer
async function measure(p) {
  if (!p || S.busy || !MEASURE[p]) return; S.busy = true; askB.hidden = true; await liftTo(p, 0.8); gaugeOn(true); sfx('clack'); setStep('measuring');
  await sleep(2); S.busy = false; if (!S.measured.includes(p)) S.measured.push(p);
  addHistory(p, { kind: 'measure', mm: MEASURE[p].mm });
  bubble('priya', WD.answer[p]); once(WD.measure); measureBubble = false; setTimeout(() => { measureBubble = true; }, 0);
  // the discovery: a second, different part has been measured, and Priya's answer for it is on the screen (game/PART-2-PLAN.md section 3)
  if (new Set(S.measured).size >= 2) found(DISCOVERIES, 'shake.compare', { at: pagePt(ringPos[p]) });
  setStep('measure'); updateNext(); }

// ---- the braces: drag one onto a part, or click it and then click the part; drag or click it back to the trolley -------------------------------------
const ghostB = el('div', 'st-bghost'); ghostB.innerHTML = BRACE_SVG; ghostB.hidden = true; layer.append(ghostB);
let pend = null, lastXY = [0, 0];
document.addEventListener('pointermove', (e) => { const v = view.getBoundingClientRect(); lastXY = [e.clientX - v.left, e.clientY - v.top]; if (S.held) moveGhost(); if (pend && !pend.drag && Math.hypot(e.clientX - pend.x, e.clientY - pend.y) > 6) { pend.drag = true; } }, true);
function moveGhost() { ghostB.style.left = `${lastXY[0]}px`; ghostB.style.top = `${lastXY[1]}px`; }
async function pickStart(e, from) {
  e.preventDefault(); e.stopPropagation(); if (S.busy || S.phase !== 'explore' || !S.braceUnlocked) return; if (S.held) { dropAt(e.clientX, e.clientY); return; }
  const v = view.getBoundingClientRect(); lastXY = [e.clientX - v.left, e.clientY - v.top];
  if (!S.braceTaught) { S.braceTaught = true; await bracePages(0); take(from, true); return; }
  pend = { x: e.clientX, y: e.clientY, drag: false }; take(from, false);
  const up = (ev) => { document.removeEventListener('pointerup', up, true); const p = pend; pend = null; if (p && p.drag) { ev.stopPropagation(); dropAt(ev.clientX, ev.clientY); } else if (S.held) { S.held.click = true; S.held.fresh = true; } };
  document.addEventListener('pointerup', up, true); }
function take(from, click) {
  if (from.from !== 'trolley') unbrace(from.from, true);
  S.held = { from: from.from, click }; ghostB.hidden = false; moveGhost(); sfx('clunk'); layer.classList.add('holding'); closeOff(); drawTrolley(); drawWeight(); updateNext(); }
// in the click-and-click way, the next click places the brace
document.addEventListener('click', (e) => { if (!S.held || !S.held.click) return; if (S.held.fresh) { S.held.fresh = false; return; } if (!e.target.closest('#view')) return; if (e.target.closest('.press-corner')) return; e.stopPropagation(); e.preventDefault(); dropAt(e.clientX, e.clientY); }, true);
function dropAt(x, y) {
  const hits = document.elementsFromPoint(x, y); const ring = hits.find((h) => h.classList && h.classList.contains('st-ring') && !h.hidden); const onTrolley = hits.some((h) => h.closest && h.closest('.st-trolley'));
  const fitted = hits.find((h) => h.classList && h.classList.contains('st-onrocket') && !h.hidden);
  const part = ring ? ring.dataset.st.replace('ring-', '') : fitted ? fitted.dataset.st.replace('fitted-', '') : null;
  const held = S.held; S.held = null; ghostB.hidden = true; layer.classList.remove('holding');
  if (part && !S.braces.includes(part)) { putBrace(part); C.decisions++; }
  else if (part) { sfx('thunk'); S.held = held; S.held.click = true; ghostB.hidden = false; layer.classList.add('holding'); }   // that part has a brace already: the brace stays in the hand
  else { sfx('thunk'); if (!onTrolley) once(WD.miss); }
  drawTrolley(); afterBraces(); }
function putBrace(p) { S.braces.push(p); S.braceAt[p] = S.all.length; braceIn3D(p, true); onRocket[p].hidden = false; sfx('clack'); }
function unbrace(p, quiet = false) { S.braces = S.braces.filter((x) => x !== p); braceIn3D(p, false); onRocket[p].hidden = true; delete S.braceAt[p]; if (!quiet) sfx('clunk'); }
function afterBraces() { drawWeight(); drawTrolley(); const w = weight(S.braces);
  if (w.over && !S.wasOver) { S.wasOver = true; bubble('priya', WD.heavyPriya); florence([WD.heavy]); setStep('too-heavy'); }
  else if (!w.over && S.wasOver) { S.wasOver = false; if (bubbleEl && bubbleEl.classList.contains('priya')) bubbleOff(); florence(S.own.length >= 2 ? [WD.launch] : [WD.again7]); setStep('braces'); }
  else if (S.braces.length && S.phase === 'explore' && base.step !== 'too-heavy') setStep('braces');
  launchB.hidden = !(S.own.length >= 2 && S.phase === 'explore') || w.over; updateNext(); }
async function bracePages(from = 0) {
  const prev = S.phase; S.phase = 'pages'; updateNext();
  const P = [
    { say: [WD.brace1], show() { setStep('brace-1'); point(trolley, { pad: 8 }); setTimeout(() => { if (base.step === 'brace-1') point(PARTS.map((p) => () => { const q = ringPos[p]; return q && pagePt(q) && { ...pagePt(q), r: RING / 2 + 6 }; })); }, 1600 / SPEED); } },
    { say: [WD.brace2], show() { setStep('brace-2'); point(weigh, { pad: 10 }); } },
  ];
  const run = pages(P, { say: says, tray: setTray, button: btn, seen: 'rocketbase.shake.braces' });
  for (let i = 0; i < from; i++) { const b = document.querySelector('[data-instruct="next"]'); if (b) b.click(); }
  await run; point(null); S.phase = prev; florence(); setStep('braces'); }

// ---- the next press: exactly one thing has the turning outline, and nothing while a brace is held -------------------------------------------------------
const NEXTABLE = () => [shakeB, launchB, changeB, dialS.handle, ...Object.values(rings)];
function updateNext() { let pick = null;
  if (S.held || S.busy || S.phase === 'pages' || S.phase === 'held') pick = null;
  else if (S.phase === 'ordinary') pick = shakeB;
  else if (S.phase === 'dials') pick = S.dialMoved ? null : dialS.handle;
  else if (S.phase === 'result') pick = (S.lastRes && S.lastRes.held < 8) ? changeB : null;
  else if (S.phase === 'explore') {
    const afterShake = S.last && (S.last.own || S.last.launch);
    if (afterShake && S.readSince.size < 3) pick = rings[READ_ORDER.find((p) => !S.readSince.has(p))];
    else if (S.own.length < 2) pick = shakeB;
    else if (!launchB.hidden) pick = launchB; }
  for (const e of NEXTABLE()) e.classList.toggle('next', e === pick && !e.hidden); }
tickers.push(() => { shakeB.disabled = S.busy || S.held || !(S.phase === 'explore' || S.phase === 'ordinary'); launchB.disabled = S.busy || !!S.held; });

// ---- a shake: Priya puts back what came loose, then the table shakes as set, and a part that comes loose does so in view -------------------------------
async function putBack() { const loose = PARTS.filter((p) => K.parts[p].state === 'loose'); closeOff(); bubbleOff(); for (const p of PARTS) rings[p].classList.remove('again');
  if (loose.length) { await liftTo(loose[0], 0.5); priyaPoint(loose[0]); sfx('squeak'); await sleep(0.5); }
  resetParts(); priyaPoint(null); }
// (engagement round, item RB-4) the rings for looking are away while the table shakes; the shake grows in three steps, with a jolt of 1, 2 and 3 pixels at the strongest
// setting only; and after the last beat there is a breath of one second in which one washer spins and settles. The music is at 20 per cent while the table runs.
// What breaks and what holds is decided by the shake model, as before
const STEPS = [[0, 0.5], [1 / 3, 0.75], [2 / 3, 1]], JOLTS = [0.06, 0.47, 0.88];
async function runShake(strength, way, o = {}) {
  const ringed = ringsOn; showRings(false); washerAway(); await breath({ sec: 0.4 });
  const sec = (o.sec || 5) / (S.twice && !o.first ? 2 : 1);
  const res = o.launch ? launchShake(S.braces) : runModel(strength, way, S.braces);
  Object.assign(SH, { strength, way, t: 0, rate: S.twice && !o.first ? 2 : 1, tremble: o.launch ? 1 : 0 }); SH.on = true; SH.step = SH.grown = STEPS[0][1]; music({ mood: 'alone', much: 0.8, sec: 0.4 });
  if (strength >= 2) DUST.k = strength === 3 ? 2.2 : o.launch ? 2.6 : 0.9;
  if (strength >= 2) zara.pose('mug');
  // what comes loose does so in view, one part after another; the long launch's fuel pipe bracket gives way at the end
  const order = res.loose.slice().sort(() => Math.random() - 0.5); const timers = []; const at = (q, f) => timers.push(setTimeout(f, q * sec * 1000 / SPEED));
  for (const [q, k] of STEPS) at(q, () => { SH.step = k; }); if (strength === 3) JOLTS.forEach((q, i) => at(q, () => { jolt(cam, { strength: i + 1 }); }));
  order.forEach((p, i) => { const late = o.launch && p === 'pipeBracket' && !runModel(2, 'B', S.braces).loose.includes(p); const at = late ? 0.82 : 0.28 + (0.45 * (i + 0.5)) / Math.max(1, order.length);
    timers.push(setTimeout(() => { if (p === 'pipeBracket' && late) showState(p, 'moved'); showState(p, 'loose'); if (p === 'boltRing') dropBolts(); sfx('thunk'); priyaPoint(p); }, at * sec * 1000 / SPEED)); });
  await sleep(sec); SH.on = false; DUST.k = 0; timers.forEach(clearTimeout);
  for (const p of PARTS) showState(p, res.states[p]); if (res.states.boltRing === 'loose' && !order.includes('boltRing')) dropBolts();
  const rest = breath({ sec: 1, sound: false, music: false }); await sleep(0.1); await new Promise((done) => washerSpin(() => { made('clink'); done(); }, reduced())); await rest;
  music({ mood: null, sec: 0.8 }); SH.step = 1; priyaPoint(null); if (ringed) showRings(true);
  return res; }

// ---- the steps -----------------------------------------------------------------------------------------------------------------------------------
async function ordinary() {
  S.phase = 'ordinary'; setStep('ordinary'); dialsEnable(false); setDial('strength', 1); setDial('way', 'U'); says([WD.pressShake]); boardOff(); updateNext();
  await new Promise((res) => { shakeB.onclick = () => { if (S.phase !== 'ordinary' || S.busy) return; shakeB.onclick = null; res(); }; });
  S.busy = true; setStep('ordinary-shake'); updateNext(); const r = await runShake(1, 'U', { sec: 4, first: true }); S.busy = false; S.last = { ...r, own: false, ordinary: true };
  S.phase = 'held'; updateNext(); }
async function passed() {
  setStep('passed'); call(tick, 'print', [WD.passedTick]); sfx('note'); bubble('tick', WD.passedTick);
  await H(WD.passed); bubbleOff(); }
async function dialsPage() {
  S.phase = 'dials'; dialsEnable(true); S.dialMoved = false;
  const P = [{ say: [WD.dials, WD.W14], show() { setStep('dials'); bubble('priya', WD.dialsPriya); point([dialS.box, dialW.box], { pad: 6 }); updateNext(); }, hide() { bubbleOff(); },
    tryIt: { ready: () => S.dialMoved, showMe: async () => { await ghost([{ at: () => dialS.placePt(2), press: true, then: () => { S.dialMoved = true; setDial('strength', 2, false); } }]); } } }];
  await pages(P, { say: says, tray: setTray, button: btn }); point(null); updateNext(); }
function enterExplore(words) { S.phase = 'explore'; setStep('explore'); dialsEnable(true); showRings(true); S.braceUnlocked = !!S.own.length || S.braceUnlocked; boardOff(); changeB.hidden = true; shakeB.hidden = false;
  launchB.hidden = !(S.own.length >= 2) || weight(S.braces).over; trolley.classList.toggle('locked', !S.braceUnlocked); drawTrolley(); if (words) florence(words); updateNext(); }

// one shake of the child's own
shakeB.addEventListener('click', async () => {
  if (S.phase !== 'explore' || S.busy || S.held) return;
  S.busy = true; setStep('shaking'); trolley.classList.add('shaking'); updateNext(); tryCard.hidden = true;
  await putBack();
  if (S.twice) florence([WD.twice]);
  const r = await runShake(S.strength, S.way, { sec: 5 });
  S.busy = false; trolley.classList.remove('shaking'); const shot = { ...r, own: true }; S.own.push(shot); S.all.push([...r.loose]); S.last = shot; S.readSince = new Set(); if (r.way === 'B') S.bothTried = true;
  for (const p of r.loose) S.looseEver.add(p);
  improveAfter(r, false);
  S.braceUnlocked = true; trolley.classList.remove('locked');
  launchB.hidden = !(S.own.length >= 2) || weight(S.braces).over;
  florence([WD.read]); setStep('explore'); drawTrolley();
  if (S.own.length >= 2 && !S.bothTried && !S.once.both) { S.once.both = true; once(WD.notBoth); }
  updateNext(); writeRecordQuiet(); });
const writeRecordQuiet = () => { if (S.first) writeRecord(); };

// shake.improve: a part that came loose in a shake of the child's own was braced and then held; or Priya's answer was followed
function improveAfter(r, launch) {
  for (const p of S.braces) if (S.looseEver.has(p) && S.braceAt[p] !== undefined && r.states[p] === 'firm' && wasLooseBefore(p)) { found(DISCOVERIES, 'shake.improve', { at: pagePt(ringPos[p]) }); return; }
  if (S.measured.includes('pipeBracket') && S.braces.includes('pipeBracket')) { found(DISCOVERIES, 'shake.improve', { at: pagePt(ringPos.pipeBracket) }); return; }
  if (launch) { for (const p of ['cableBundle', 'cameraPod']) if (S.measured.includes(p) && !S.braces.includes(p)) { found(DISCOVERIES, 'shake.improve', { at: pagePt(ringPos[p]) }); return; } } }
// the part came loose in a shake that happened before its brace went on
const wasLooseBefore = (p) => S.all.slice(0, S.braceAt[p]).some((l) => l.includes(p));

// the long launch shake: the test that counts
launchB.addEventListener('click', () => { if (S.phase !== 'explore' || S.busy || S.held || weight(S.braces).over) return; longLaunch(); });
async function longLaunch() {
  S.busy = true; S.phase = 'launch'; setStep('launch'); updateNext(); tryCard.hidden = true;
  await putBack();
  // the dials turn by themselves to "2 Launch" and "Both together"
  await tw(0.6, (q) => { dialS.draw(ANG[dialS.at] + (ANG[1] - ANG[dialS.at]) * ease(q)); dialW.draw(ANG[dialW.at] + (ANG[2] - ANG[dialW.at]) * ease(q)); }); setDial('strength', 2); setDial('way', 'B');
  if (S.twice) florence([WD.twice]);
  zara.pose('stand'); boosterLeaves();
  const r = await runShake(2, 'B', { sec: 8, launch: true });
  S.launches.push({ braces: [...S.braces], held: r.held, loose: [...r.loose], states: r.states }); S.all.push([...r.loose]); for (const p of r.loose) S.looseEver.add(p);
  S.last = { ...r, launch: true }; S.readSince = new Set();
  await result(r); }
async function result(r) {
  S.phase = 'result'; setStep('result-evidence'); showRings(true);
  // evidence first: Priya's lift visits each part that came loose and she shines her torch on it; it gets the teal dashed ring
  for (const p of r.loose) { await liftTo(p, 0.6); torchOn(p); rings[p].classList.add('again'); sfx('note'); await sleep(1); }
  torchOn(null);
  const words = boardWords(r), mini = miniSVG(S.braces, r.loose); board(words, null, mini); sfx('note');
  const extra = r.loose.includes('boltRing') && !S.bothTried ? [WD.boltOnly] : [];
  S.onceLine = ''; florence([words, ...extra]); setStep('result');
  await sleep(0.9);
  const mark = markOf(r.held); board(words, mark, mini); sfx(mark === 'g' ? 'ding' : 'note'); if (mark === 'g') { music({ mood: 'bright' }); after(6, () => music({ mood: null })); }
  const res = { held: r.held, loose: [...r.loose] }; if (!S.first) S.first = res; S.lastRes = res; addTry(S.launches.length - 1, words, mark);
  improveAfter(r, true); writeRecord();
  S.busy = false; changeB.hidden = false; shakeB.hidden = true; launchB.hidden = true; takeAll.hidden = true; dialsEnable(false);
  const fin = btn(WD.finish, 'sun', () => choose('finish')); fin.type = 'button'; fin.dataset.st = 'finish'; setTray([fin]); updateNext();
  return new Promise((res2) => { resultDone = res2; }); }
let resultDone = null;
function choose(c) { if (!resultDone) return; const f = resultDone; resultDone = null; C.decisions++; setTray([]); f(c); }
changeB.addEventListener('click', () => { if (S.phase !== 'result') return; choose('change'); });

// the earlier long launch shakes, listed under the board as buttons, each shown again without running
const triesBox = el('div', 'st-tries'); triesBox.dataset.st = 'tries'; layer.append(triesBox);
function addTry(i, words, mark) { const b = el('button', 'st-try'); b.type = 'button'; b.dataset.st = `try-${i + 1}`; const L = S.launches[i];
  b.innerHTML = `${miniSVG(L.braces, L.loose)}<span><b>${WD.tries[Math.min(i, WD.tries.length - 1)]}</b><small>${L.held} of 8</small></span><i class="mark ${mark}">${MARK[mark]}</i>`;
  b.addEventListener('click', (e) => { e.stopPropagation(); closeOff(); tryCard.innerHTML = `<div class="tc-pic">${miniSVG(L.braces, L.loose).replace('width="22" height="36"', 'width="66" height="108"')}</div><div class="tc-words"><b>${WD.tries[Math.min(i, WD.tries.length - 1)]}</b><span>${words}</span><i class="mark ${mark}">${MARK[mark]}</i></div>`; tryCard.hidden = false; sfx('note'); });
  triesBox.append(b); }

// ---- the end ------------------------------------------------------------------------------------------------------------------------------------
async function end() {
  S.phase = 'end'; setStep('end'); setTray([]); closeOff(); boardOff(); changeB.hidden = true; shakeB.hidden = true; launchB.hidden = true; takeAll.hidden = true; dialsEnable(false); showRings(false); updateNext();
  for (const p of PARTS) { onRocket[p].hidden = true; hist[p].hidden = true; }
  says([' ']); boosterBack(); await liftDown(0.8); priya.pose('hold'); sfx('squeak');
  const badge = el('div', 'st-badge'); badge.innerHTML = BADGE_SVG; layer.append(badge);
  const W = view.clientWidth, Hh = view.clientHeight, from = scr(AT_PRIYA()) || [W * 0.62, Hh * 0.6], to = [W - 170, Hh - 300];
  const at = (q) => { badge.style.left = `${from[0] + (to[0] - from[0]) * q}px`; badge.style.top = `${from[1] + (to[1] - from[1]) * q - Math.sin(q * Math.PI) * 70}px`; };
  at(0); await sleep(0.8); await tw(1.3, (q) => at(ease(q))); sfx('ding');
  zara.pose('point'); call(zara, 'wave'); bubble('zara', WD.zaraEnd); B.setFlags(3, B.colour); writeRecord();
  try { parent.postMessage({ rocketBase: 'end', part: 'shake' }, '*'); } catch (e) { /* alone */ }
  const boltFound = S.braces.includes('boltRing') && (S.looseEver.has('boltRing'));
  sfx('tune'); says(boltFound ? [WD.end, WD.endBolt] : [WD.end]);
  const b = btn(NEXT_WORDS || WD.playAgain, 'sun', () => { if (NEXT_WORDS) { try { parent.postMessage({ rocketBase: 'next', part: 'shake' }, '*'); } catch (e) { /* alone */ } } else location.href = location.pathname + (QS.get('speed') ? `?speed=${QS.get('speed')}` : ''); });
  b.type = 'button'; b.dataset.st = 'end'; setTray([b]); }

// ---- the two opening pages -------------------------------------------------------------------------------------------------------------------------
const PAGES = [
  { say: [WD.told1], show() { setStep('told-1'); bubble('priya', WD.told1Priya); priyaPoint('boltRing'); sfx('squeak'); point(() => { const q = scr(AT_PART.boltRing()); return q && { ...pagePt(q), w: 96, h: 56 }; }); }, hide() { bubbleOff(); priyaPoint(null); } },
  { say: [WD.told2], show() { setStep('told-2'); bubble('tick', WD.told2Tick); sfx('note'); call(tick, 'print', [WD.told2Tick]); point([dialS.box, dialW.box], { pad: 6 }); }, hide() { bubbleOff(); } },
];
async function told(from = 0) {
  S.phase = 'pages'; const run = pages(PAGES, { say: says, tray: setTray, button: btn, seen: 'rocketbase.shake.told' });
  for (let i = 0; i < from; i++) { const b = document.querySelector('[data-instruct="next"]'); if (b) b.click(); }
  await run; point(null); C.nexts = Math.max(0, C.nexts - from); }

// ---- where a press goes, for the play script (it presses with the mouse; here it only finds things) ---------------------------------------------
function targets() { const r = (e) => { if (!e || !e.isConnected || e.hidden) return null; const b = e.getBoundingClientRect(); return b.width ? [Math.round(b.left + b.width / 2), Math.round(b.top + b.height / 2)] : null; };
  const out = {}; for (const e of document.querySelectorAll('[data-st], [data-instruct]')) { const k = e.dataset.st || `instruct-${e.dataset.instruct}`; const p = r(e); if (p) out[k] = p; } return out; }

// ---- ready-made states for ?at= (the brief's names); nothing is written to the device ---------------------------------------------------------------
function readyShake(strength, way) { const r = runModel(strength, way, S.braces); const shot = { ...r, own: true }; S.own.push(shot); S.all.push([...r.loose]); S.last = shot; S.readSince = new Set(); if (way === 'B') S.bothTried = true; for (const p of r.loose) S.looseEver.add(p); for (const p of PARTS) showState(p, r.states[p]); return shot; }
function readyRead(parts) { for (const p of parts) { const st = S.last.states[p]; S.readSince.add(p); S.readOwn.add(p); addHistory(p, { kind: 'look', strength: S.last.strength, way: S.last.way, state: st }); } }
function readyBraces(parts) { for (const p of parts) putBrace(p); afterBraces(); }

// ---- the order of the level ----------------------------------------------------------------------------------------------------------------------
const ORDER = ['told-1', 'told-2', 'ordinary', 'passed', 'dials', 'explore', 'closeup', 'measure', 'brace-1', 'brace-2', 'braces', 'too-heavy', 'result', 'end'];
async function main() {
  go(); glass(DISCOVERIES, { slip: 'top' }); drawWeight(); drawTrolley(); dialsEnable(false); trolley.classList.add('locked');
  const at = ORDER.includes(AT) ? AT : '', i = at ? ORDER.indexOf(at) : 0;
  if (!at || i <= 1) { showTitle(view, 'Rocket Base', 'Shake Test', 3000); await sleep(0.4); await told(i); }
  if (i <= 2) await ordinary(); else { S.last = { ...runModel(1, 'U', []), own: false, ordinary: true }; }
  if (i <= 3) await passed();
  if (i <= 4) await dialsPage();
  if (i >= 5) {
    // the sample path's first two shakes, the parts it read and Priya's measures, as far as the named step needs
    setDial('strength', 2); setDial('way', 'S'); readyShake(2, 'S'); S.braceUnlocked = true;
    if (i >= 6 && i !== 6) readyRead(['antennaDish', 'solarHinge', 'pipeBracket', 'cableBundle']);
    if (i >= 7) { readyBraces(['antennaDish', 'solarHinge']); setDial('way', 'U'); for (const p of PARTS) showState(p, 'firm'); readyShake(2, 'U'); }
    if (i >= 8) { readyRead(['pipeBracket', 'cableBundle']); S.measured.push('pipeBracket', 'cableBundle'); addHistory('pipeBracket', { kind: 'measure', mm: 2 }); addHistory('cableBundle', { kind: 'measure', mm: 4 }); }
    if (i >= 10) { S.braceTaught = true; readyBraces(['pipeBracket']); }
    if (i >= 11 && at !== 'braces') readyBraces(['cableBundle', 'boltRing']);
  }
  if (at === 'result' || at === 'end') { unbrace('boltRing', true); afterBraces(); }
  if (i >= 5 && i <= 11) {
    enterExplore(i >= 7 ? [WD.launch] : [WD.read]); drawTrolley();
    if (at === 'closeup') { S.readSince = new Set(); await sleep(0.3); openPart('solarHinge'); }
    if (at === 'measure') { S.readSince.delete('pipeBracket'); S.hist.pipeBracket = (S.hist.pipeBracket || []).filter((h) => h.kind !== 'measure' && !(h.strength === 2 && h.way === 'U')); drawHistory('pipeBracket'); await sleep(0.3); await openPart('pipeBracket'); await sleep(0.2); measure('pipeBracket'); }
    if (at === 'brace-1' || at === 'brace-2') { S.braceTaught = true; await bracePages(at === 'brace-2' ? 1 : 0); }
    if (at === 'too-heavy') { S.wasOver = false; afterBraces(); }
  } else if (i < 5) enterExplore([WD.setting]);
  // the loop of play: explore until the long launch shake, its result, and the choice
  if (at === 'end') { S.phase = 'end'; readyLaunchDone(); await end(); return; }
  for (;;) {
    let c;
    if (at === 'result' && !S.launches.length) { enterExplore(); c = await new Promise((res) => { longLaunch().then(res); }); }
    else c = await new Promise((res) => { const watch = setInterval(() => { if (resultDone) { clearInterval(watch); const f = resultDone; resultDone = (x) => { f(x); res(x); }; } }, 120); });
    if (c === 'finish') break;
    S.twice = true; for (const p of PARTS) rings[p].classList.remove('again'); enterExplore(S.own.length >= 2 ? [WD.launch] : [WD.again7]); afterBraces();
  }
  await end(); }
// for ?at=end: one long launch with the sample path's braces, already shown
function readyLaunchDone() { unbrace('cableBundle', true); readyBraces(['boltRing']); S.all.push(['boltRing']); const r = launchShake(S.braces); S.launches.push({ braces: [...S.braces], held: r.held, loose: [], states: r.states }); S.first = { held: 7, loose: ['boltRing'] }; S.lastRes = { held: r.held, loose: [...r.loose] }; S.looseEver.add('boltRing'); }
main();
