// Container Sort, level 2 of Smart Port (levels/2-container-sort/BRIEF.md), built on the shared port (../../port/) and the level kit.
// Ten boxes come to the turntable one after another. The child turns each box with the hand, reads its slip, may ask the ship for its own list,
// stamps the slip where it is wrong and pulls one of five levers. Then the lorries come to the gate, and Rumble loads each box by its slip.
// Every sentence comes from the brief or ../../WORDS-WRITTEN.md; the sentences that are still missing are listed in ../../game/NEW-WORDS.md,
// and their places use the nearest written sentence. What happens to every box comes from port/sim.js sort().
import { $, btn, says, setTray, setPlace } from '../../../level-kit/shell.js';
import { setScene, start, QS, tw, wait, view, glide, hitBox, SPEED, cam, THREE } from '../../../level-kit/stage.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { pages, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { cornerButton } from '../../../pressable/pressable.js';
import { DISCOVERIES, INSTRUCT_WORDS } from '../../port/discoveries.js';
import * as record from '../../port/record.js';
import { alive } from '../../port/alive.js';
import { clickSetup } from '../../port/click.js';
import { sound, ambience } from '../../port/port-sound.js';
import { spyglass } from '../../port/tube.js';
import { heldBreath, follow, bright } from '../../port/tune.js';   // this also gives the level's own speed to the shared pieces of ../../../engage/
import { pull as handPull } from '../../../engage/hand.js';
import { play } from '../../../engage/carry.js';
import { sfx } from '../../../engage/sound.js';
import { sort, SORT, tallyRow, sortNow, rowAllowed, hhmm } from '../../port/sim.js';
import { makeWorld, TURN_CAM, GATE_CAM, RESULT_CAM, HOUR } from './scene.js';
import { LANE, ROWS_ON_SCREEN, ROW_NAME, LINEPIC, STAMPPIC, miniBox } from './pics.js';

const PART = '2-container-sort', AT = QS.get('at'), NEXT = QS.get('next'), FRAMED = window.parent !== window;
setPlace({ number: 10, town: 'Smart Port', level: 'Container Sort', label: '' });

// ---- the words: the brief's own, and WORDS-WRITTEN.md items 13 and 81 ----------------------------------------------------------------------
const W = {
  told1: 'Tally sorts every box by its slip.', told2: 'Turn the box round and look at it. Drag the box to turn it, or use the arrows.',
  told3: 'If the slip and the box agree, click the lever that Tally has lit.',
  after13: 'The orange diamond means keep this box apart from the others. The Safe Bay is behind a wall.',
  look16: 'This box has a fridge, and there is frost on its doors. Its slip says nothing about cold. You can ask the ship, and you can stamp the slip.',
  ship16: 'The ship’s list says none too. The mistake was made before the ship. The box itself is telling the truth.',
  gone16: 'Box 16 has gone to Long Stay.',
  look17: 'The time has been washed off this slip. Tally reads a blank as no hurry. Who would know the time?',
  ship17: 'The ship’s list says 10:30. Stamp the time on the slip.',
  look18: 'There is an old snowflake sticker on this box. Is there a fridge? Does the slip agree with the ship?',
  noFridge: 'That box has no fridge to plug in. The Cold Row is for boxes with a fridge.',
  tNone: 'The slip says take care: none. I would send it to Long Stay.', tBlank: 'There is no time on this slip. A box with no time is in no hurry. I would send it to Long Stay.',
  tCold: 'The slip says keep cold. I would send it to the Cold Row.', tTo: (r) => `I would send it to ${r === 'long' ? 'Long Stay' : 'the ' + ROW_NAME[r]}.`,
  full: 'The Cold Row is full. I am asking a person.',
  cards: { send03: 'Send box 03 to the Fast Lane now. Its lorry comes at 10:00.', long20: 'Put box 20 in Long Stay.', unplug12: 'Unplug box 12 to make room.' },
  lorries: 'Every box is in a row. Now the lorries come, and Rumble loads each one by its slip.', send: 'Send the lorries',
  count: (n) => `${n} of 11 boxes went on in good order`, all: 'All 11 boxes went on in good order.', allThree: 'You put three slips right, and every agent after Tally could trust them.',
  cause: { 16: 'the fish fingers went soft', 17: 'the medicine was late', 19: 'the pool cleaner stood beside other boxes' }, exactly: 'Tally sorted every one of them exactly as its slip said.',
  mark: 'The boxes went on in good order',
  cardCold: 'You sent this box to the Cold Row, so it stayed cold in the yard. Its slip still said none, so Rumble called an ordinary lorry.',
  told: 'What Tally was told', did: 'What Tally did', toldNext: 'What Tally told Rumble',
  again: 'Sort some again', keep: 'Keep these rows', play: 'Play again', map: 'Go to the map of the port', ask: 'Ask the ship',
  end1: (n) => `A wrong slip does its harm later, with a different agent. You checked the boxes against their slips and put ${n} ${n === 1 ? 'slip' : 'slips'} right.`,
  end0: 'A wrong slip does its harm later, with a different agent. You can come back and look at the boxes that went wrong.',
  lines: { inside: 'Inside', by: 'Goes on by', leaves: 'Leaves at', care: 'Take care' },
  care: { none: 'None', cold: 'Keep cold', apart: 'Keep apart' }, by: { lorry: 'lorry', ship: 'ship', boat: 'hospital boat' },
};
const TIMES = ['10:30', '13:00', '16:00'];
const ORDER = SORT.order.map(String), BOXES = SORT.boxes;
const PROBLEM = { 16: 'fridge', 17: 'side', 18: 'side', 19: 'side' };   // the telling side of each problem box (scene.js facing())

// ---- the state -------------------------------------------------------------------------------------------------------------------------------
const printed = (id) => ({ care: BOXES[id].slip.care, time: BOXES[id].slip.time });
const ST = { step: 'open', i: 0, id: null, choice: {}, stamped: new Set(), changed: new Set(), asked: new Set(), listOn: false, faced: {}, hinted: {}, line: null, coldFull: null,
  sending: false, back: false, tries: [], showing: -1, handoffs: 0, running: false, turnedByChild: 0, demo: false, kept: false, sinceLook: {} };
for (const id of ORDER) ST.choice[id] = { ...printed(id), row: null };
const C = { moveOn: 0, decisions: 0, pages: 0, longestWait: 0, firstAction: null, leftPages: null };
const firstAct = () => { if (C.firstAction === null && C.leftPages !== null) C.firstAction = Math.round((performance.now() - C.leftPages) / 100) / 10; };
const slipNow = (id) => ({ care: ST.choice[id].care, time: ST.choice[id].time });
const proposal = (id) => tallyRow(slipNow(id), sortNow(id), BOXES[id].by);
const inRow = (r) => ORDER.filter((id) => ST.choice[id].row === r && ST.id !== id);

// ---- the world -------------------------------------------------------------------------------------------------------------------------------
const flagRec = record.get('flag');
if (QS.get('cam')) { const v = QS.get('cam').split(',').map(Number); TURN_CAM.eye.splice(0, 3, ...v.slice(0, 3)); TURN_CAM.at.splice(0, 3, ...v.slice(3, 6)); TURN_CAM.fov = v[6] || TURN_CAM.fov; }
if (QS.get('gcam')) { const v = QS.get('gcam').split(',').map(Number); GATE_CAM.eye.splice(0, 3, ...v.slice(0, 3)); GATE_CAM.at.splice(0, 3, ...v.slice(3, 6)); GATE_CAM.fov = v[6] || GATE_CAM.fov; }
if (QS.get('rcam')) { const v = QS.get('rcam').split(',').map(Number); RESULT_CAM.eye.splice(0, 3, ...v.slice(0, 3)); RESULT_CAM.at.splice(0, 3, ...v.slice(3, 6)); RESULT_CAM.fov = v[6] || RESULT_CAM.fov; }
const Wd = makeWorld({ flag: flagRec.flag });
setScene(Wd.s); start(); ambience(HOUR);
let dragging = null;
const life = alive(Wd.s, { port: Wd.port, things: Wd.cast, holding: () => !!dragging });
Wd.extra.push((t) => life.tick(t));
const layer = document.createElement('div'); layer.id = 'cs'; view.append(layer);
const el = (tag, cls, html = '') => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const button = (cls, html, label, fn) => { const b = el('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.addEventListener('click', (e) => { e.stopPropagation(); fn(e); }); layer.append(b); return b; };
if (!FRAMED) cornerButton({ into: view, icon: 'map', says: W.map, label: W.map, buttonClass: 'btn', map: () => { location.href = '../../game/index.html'; } });
glass(DISCOVERIES, { slip: 'top' });
clickSetup({ level: 'sort', press: '.cs-lever, .cs-line.can, .cs-stamp, .cs-ask, .cs-arrow, .cs-card, .cs-plate, .cs-pick, .cs-send, .cs-try', next: '.cs-next', title: 'Container Sort', small: 'Smart Port' });
let floNow = []; const flo = (lines) => { floNow = [].concat(lines).filter(Boolean); says(floNow); };
life.label($('say'));
follow(() => (ST.step === 'test' ? 'full' : null));   // the boxes are sorted to the music's own stage; it is full while the port runs
window.port = { world: Wd, get step() { return ST.step; }, record: () => record.get('sort'), counts: C, state: ST, part: PART, targets: {} };
// hide the shared yard's own three cold boxes: the Cold Row here holds box 03 and the boxes the child sends to it
{ const z = Wd.port.places.coldRow.z; for (const b of Wd.port.yardBoxes) if (Math.abs(b.position.z - z - 0.6) < 0.4 && b.position.x > Wd.port.places.coldRow.x0 && b.position.x < Wd.port.places.coldRow.x1) b.visible = false; }
const COLD_SLOT = (k) => [Wd.port.places.coldRow.x0 + 3 + k * 6, 0, Wd.port.places.coldRow.z + 0.6];
function coldRowShow() { const there = ['03', ...ORDER].filter((id) => (id === '03' ? ST.coldFull !== 'send03' : ST.choice[id].row === 'cold' && ST.id !== id && !(id === '20' && ST.coldFull === 'long20')));
  Wd.port.coldPosts.forEach((p, k) => { const id = there[k]; p.lamp(id && !(id === '12' && ST.coldFull === 'unplug12') ? 1 : 0); });
  for (const id of ['03', '12', '16', '20']) { const b = Wd.BX[id]; if (b === Wd.onTable()) continue; const k = there.indexOf(id); if (k >= 0 && ST.step !== 'test' && ST.step !== 'result' && ST.step !== 'compare') { b.visible = true; b.position.set(...COLD_SLOT(k)); b.rotation.set(0, 0, 0); } else if (ST.step !== 'test' && ST.step !== 'result' && ST.step !== 'compare') b.visible = false; } }

// ---- the slip, the ship's list, the stamps, the levers, the arrows, the tube station's button ----------------------------------------------
const slip = el('div', 'cs-slip paper'); layer.append(slip);
const list = el('div', 'cs-slip cs-list paper'); list.hidden = true; layer.append(list);
const lineVal = (id, k, s) => (k === 'inside' ? BOXES[id].inside : k === 'by' ? W.by[BOXES[id].by] : k === 'leaves' ? (s.time || '') : W.care[s.care || 'none']);
function drawSlip() { const id = ST.id; if (!id) { slip.hidden = true; list.hidden = true; return; } slip.hidden = false; const s = slipNow(id), ch = ST.choice[id];
  slip.innerHTML = `<div class="cs-num">${esc(id)}</div>`;
  for (const k of ['inside', 'by', 'leaves', 'care']) { const can = (k === 'care' || (k === 'leaves' && (!printed(id).time || ST.stamped.has(id + 'leaves')))) && boxStep(); const stamped = ST.stamped.has(id + (k === 'leaves' ? 'leaves' : k === 'care' ? 'care' : ''));
    const pic = k === 'by' ? LINEPIC[BOXES[id].by] : LINEPIC[k]; const v = lineVal(id, k, s);
    const e = el(can ? 'button' : 'div', `cs-line${can ? ' can' : ''}${stamped ? ' stamped' : ''}${ST.line === k ? ' open' : ''}${k === 'leaves' && !v ? ' blank' : ''}`, `<span class="pic">${pic}</span><span class="lab">${esc(W.lines[k])}</span><b class="val">${esc(v)}</b>`);
    e.dataset.line = k; if (can) { e.type = 'button'; e.addEventListener('click', (ev) => { ev.stopPropagation(); openLine(k); }); } slip.append(e); }
  if (ST.listOn) { list.hidden = false; const L = BOXES[id].list || printed(id); list.innerHTML = `<div class="cs-num cs-shipnum"><span class="pic">${LINEPIC.ship}</span>${esc(id)}</div>`;
    for (const k of ['inside', 'by', 'leaves', 'care']) { const pic = k === 'by' ? LINEPIC[BOXES[id].by] : LINEPIC[k]; list.append(el('div', 'cs-line', `<span class="pic">${pic}</span><span class="lab">${esc(W.lines[k])}</span><b class="val">${esc(lineVal(id, k, L))}</b>`)); } } else list.hidden = true; }
// the stamps slide out on Finn's desk when a line is clicked
const stampBox = el('div', 'cs-stamps'); stampBox.hidden = true; layer.append(stampBox);
function openLine(k) { if (!boxStep()) return; ST.line = ST.line === k ? null : k; firstAct(); beep(520, 0.05); drawSlip(); drawStamps(); }
function drawStamps() { stampBox.replaceChildren(); if (!ST.line || !ST.id) { stampBox.hidden = true; return; } stampBox.hidden = false;
  const opts = ST.line === 'care' ? ['none', 'cold', 'apart'] : TIMES;
  for (const o of opts) { const b = el('button', 'cs-stamp', `<span class="face">${ST.line === 'care' ? STAMPPIC[o] : STAMPPIC.time}</span><span>${esc(ST.line === 'care' ? W.care[o] : o)}</span>`); b.type = 'button'; b.dataset.stamp = o;
    b.addEventListener('click', (ev) => { ev.stopPropagation(); stamp(ST.line, o); }); stampBox.append(b); }
  stampBox.classList.remove('out'); void stampBox.offsetWidth; stampBox.classList.add('out'); }
function stamp(k, v) { const id = ST.id; if (!id || !boxStep()) return; const ch = ST.choice[id]; const was = k === 'care' ? ch.care : ch.time;
  if (k === 'care') ch.care = v; else ch.time = v; ST.stamped.add(id + (k === 'care' ? 'care' : 'leaves'));
  if (was !== v) { C.decisions++; ST.changed.add(id); } firstAct(); sound('stamp', { gain: 0.8 }); ST.line = null; drawSlip(); drawStamps();
  const row = slip.querySelector(`[data-line="${k === 'care' ? 'care' : 'leaves'}"]`); if (row) { row.classList.add('thump'); }
  tallyProposes(); }
// the levers: a frame along the bottom of the picture, one tall lever for each row, its name and picture painted on the frame under it
const frame = el('div', 'cs-frame'); layer.append(frame);
const levers = {}, KNOB = 34;   // the knob's way down, in pixels
// SP-1 (docs/redesign/engagement/BUILD-PLAN.md): the lever is pulled down by hand until it drops. It is made again after every pull, and springs back if it is let go too early
function leverAt(r, k, x = 0, y = 0) { const lv = levers[r]; lv.classList.toggle('held', k > 0); lv.style.setProperty('--k', k.toFixed(3)); lv.style.setProperty('--sx', `${x.toFixed(1)}px`); lv.style.setProperty('--sy', `${y.toFixed(1)}px`); }
function leverHand(r) { const lv = levers[r]; lv.hand?.stop(); lv.hand = handPull({ view: lv, hit: () => leverOk(), from: [0, 0], to: [0, KNOB], enough: 0.5, autoSec: 0.28,
  onProgress: (k, { shake }) => leverAt(r, k, ...shake), onDone: () => { leverHand(r); pull(r); } }); }
for (const r of ROWS_ON_SCREEN) { const bay = el('div', 'cs-bay'); bay.style.setProperty('--lane', LANE[r].colour);
  const lv = el('button', 'cs-lever', `<span class="stick"></span><span class="knob"></span>`); lv.type = 'button'; lv.dataset.row = r; lv.setAttribute('aria-label', ROW_NAME[r]);
  lv.addEventListener('click', (ev) => { ev.stopPropagation(); if (leverOk()) levers[r].hand.auto(); });   // a plain click: the lever goes over by itself
  lv.addEventListener('pointerenter', () => { Wd.hover(r); sound('tick', { gain: 0.25 }); }); lv.addEventListener('pointerleave', () => Wd.hover(null));
  bay.append(lv, el('div', 'cs-plaque', `<span class="pic">${LANE[r].svg}</span><span>${esc(ROW_NAME[r])}</span>`)); frame.append(bay); levers[r] = lv; leverHand(r); }
const arrowL = button('cs-arrow l', '<svg viewBox="0 0 40 40"><path d="M30 14a12 12 0 1 0 2 12" fill="none" stroke="#1f2a44" stroke-width="4.5" stroke-linecap="round"/><path d="M33 6v10H23" fill="none" stroke="#1f2a44" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'Turn the box', () => quarter(1));
const arrowR = button('cs-arrow r', '<svg viewBox="0 0 40 40"><path d="M10 14a12 12 0 1 1-2 12" fill="none" stroke="#1f2a44" stroke-width="4.5" stroke-linecap="round"/><path d="M7 6v10h10" fill="none" stroke="#1f2a44" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg>', 'Turn the box', () => quarter(-1));
arrowL.setAttribute('data-instruct-try', ''); arrowR.setAttribute('data-instruct-try', '');
const ask = button('cs-ask', `<span class="pic">${LINEPIC.ship}</span><span>${esc(W.ask)}</span>`, W.ask, () => askShip());
const bub = el('div', 'cs-bub'); bub.hidden = true; layer.append(bub);
const sendBtn = button('cs-send', `<span class="bar"></span><span class="w">${esc(W.send)}</span>`, W.send, () => runTest()); sendBtn.hidden = true;
const clock = el('div', 'cs-clock told'); clock.hidden = true; layer.append(clock);
const cardsBox = el('div', 'cs-cards'); cardsBox.hidden = true; layer.append(cardsBox);
const picks = el('div', 'cs-picks'); picks.hidden = true; layer.append(picks);
const peek = el('div', 'cs-slip paper cs-peek'); peek.hidden = true; layer.append(peek);
const fade = el('div', ''); fade.id = 'csfade'; view.append(fade);
const boxStep = () => ST.step === 'box' && !ST.sending && !ST.full;
const leverOk = () => boxStep() && document.body.dataset.instruct !== 'on' && document.body.dataset.instruct !== 'try';

// ---- turning the box: drag anywhere on it, or a quarter with an arrow --------------------------------------------------------------------
const canTurn = () => (ST.step === 'box' || (ST.step === 'open' && document.body.dataset.instruct === 'try')) && !ST.sending && !!Wd.onTable() && !ST.demo;
const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
const onBox = (e) => { const b = Wd.onTable(); if (!b) return false; const r = Wd.s && $('c').getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); return ray.intersectObject(b, true).length > 0; };
let turnTw = 0;
function turnBy(d, child = true) { Wd.setTurn(Wd.getTurn() + d); if (child) { ST.turnedByChild += Math.abs(d); } }
// SP-2: a box that is let go turns on by its own weight, by up to a quarter, and settles on its nearest side within half a second. Only the child's own turning is counted
const Q4 = Math.PI / 2, near4 = (a) => Math.round(a / Q4) * Q4; let settling = null;
function stopSettle() { if (!settling) return; const goal = settling.goal; settling.a.cancel(); settling = null; return goal; }
function settle(v) { const a0 = Wd.getTurn(), on = Math.abs(v) > Math.PI ? Math.max(-Q4, Math.min(Q4, v * 0.25)) : 0, goal = near4(a0 + on); if (Math.abs(goal - a0) < 1e-3) { Wd.setTurn(goal); return; }
  const me = { goal }; settling = me; me.a = play(on ? 0.5 : 0.3, (k) => { if (Wd.onTable()) Wd.setTurn(a0 + (goal - a0) * (1 - (1 - k) ** 3)); }); me.a.done.then((ok) => { if (!ok) return; if (settling === me) settling = null; sfx('creak'); }); }
async function quarter(dir) { if (!canTurn()) return; firstAct(); const goal0 = stopSettle(), me = ++turnTw, a0 = Wd.getTurn(), a1 = (goal0 ?? near4(a0)) + dir * Q4; sound('crane', { gain: 0.25 }); await tw(0.35, (k) => { if (me === turnTw) Wd.setTurn(a0 + (a1 - a0) * k); }); if (me === turnTw) { Wd.setTurn(a1); ST.turnedByChild += Math.PI / 2; } }
$('c').addEventListener('pointerdown', (e) => { if (e.button !== 0 || !canTurn() || !onBox(e)) return; stopSettle(); turnTw++; dragging = { x0: e.clientX, a0: Wd.getTurn(), last: e.clientX, way: [] }; $('c').setPointerCapture(e.pointerId); view.classList.add('turning'); firstAct(); });
$('c').addEventListener('pointermove', (e) => { if (!dragging) { view.classList.toggle('grab', canTurn() && onBox(e)); return; } const dx = e.clientX - dragging.last; dragging.last = e.clientX; turnBy(-dx * Math.PI / 340); dragging.way.push([performance.now(), -dx * Math.PI / 340]); if (Math.abs(dx) > 0) { const n = performance.now(); if (!dragging.snd || n - dragging.snd > 220) { sound('creak', { gain: 0.18 }); dragging.snd = n; } } });
const endDrag = () => { if (dragging) { const now = performance.now(), v = dragging.way.filter((w) => now - w[0] < 120).reduce((s, w) => s + w[1], 0) / 0.12; dragging = null; view.classList.remove('turning'); if (canTurn()) settle(v); } };
$('c').addEventListener('pointerup', endDrag); $('c').addEventListener('pointercancel', endDrag);
// how long each telling side has faced the camera, for Florence's hints and the noticing discovery
Wd.extra.push((t, dt) => { const id = ST.id; if (!id || !PROBLEM[id] || ST.step !== 'box') return; const f = Wd.facing(); const want = id === '19' ? (f && (f.face === 'side' || f.face === 'fridge')) : (f && f.face === PROBLEM[id]);
  if (want && f.dot > 0.78 && !ST.sending) { ST.faced[id] = (ST.faced[id] || 0) + dt; if (ST.faced[id] >= 0.5 && !ST.hinted[id]) { ST.hinted[id] = true; looked(id); } } });
function looked(id) { found(DISCOVERIES, 'sort.inspect', { at: boxScreen() });
  if (id === '16') flo([W.look16]); if (id === '17') flo([W.look17]); if (id === '18') flo([W.look18]); }
const boxScreen = () => { const b = Wd.onTable(); if (!b) return [640, 260]; const R = Wd.rectOf(b), r = view.getBoundingClientRect(); return [r.left + (R.x0 + R.x1) / 2, r.top + (R.y0 + R.y1) / 2]; };

// ---- Tally's proposal ---------------------------------------------------------------------------------------------------------------------
function tallyProposes() { const id = ST.id; if (!id) { Wd.propose(null); bub.hidden = true; return; } const r = proposal(id), s = slipNow(id);
  Wd.propose(r); const text = s.care === 'cold' ? W.tCold : s.care === 'apart' && r === 'safe' ? `${'The slip says keep apart.'} ${W.tTo('safe')}` : r === 'long' && !s.time ? W.tBlank : r === 'long' ? W.tNone : W.tTo(r);
  bub.textContent = text; bub.hidden = false; sound('tally', { gain: 0.45 }); Wd.tally.face('happy'); markNext(); }

// ---- the lever ------------------------------------------------------------------------------------------------------------------------------
async function pull(r) { if (!leverOk()) { leverAt(r, 0); return; } const id = ST.id, lv = levers[r]; firstAct();
  lv.classList.remove('spring'); void lv.offsetWidth;
  const up = (sec) => wait(sec).then(() => leverAt(r, 0));
  if (!rowAllowed(id, r)) { lv.classList.add('spring'); up(0.55); sound('lever', { gain: 0.5 }); sound('bonk', { gain: 0.35 }); flo([W.noFridge]); return; }
  up(0.5); sound('lever', { gain: 0.8 }); C.decisions++;
  // the full Cold Row: box 20 to the Cold Row while 03, 12 and 16 stand there
  if (r === 'cold' && id === '20' && ST.coldFull !== 'send03' && ['12', '16'].every((b) => ST.choice[b].row === 'cold')) { ST.choice[id].row = 'cold'; await coldFullAsk(); return; }
  if (id === '20' && r !== 'cold') ST.coldFull = null;
  ST.choice[id].row = r; await sendOff(id, r); }
async function sendOff(id, r) { ST.sending = true; stopSettle(); ST.line = null; drawStamps(); bub.hidden = true; Wd.propose(null); markNext(); sound('ring', { gain: 0.4 });
  const wasLooked = !!ST.hinted[id] || ST.asked.has(id);
  await Wd.sendDown(r, ST.i >= 3 ? 2 : 3); ST.sending = false; coldRowShow();
  if (id === '16' && r === 'long' && !wasLooked) flo([W.gone16]); else if (id === '13') flo([W.after13]); else flo([W.told3]);
  await nextBox(); }
async function coldFullAsk() { ST.full = true; Wd.tally.ask(true); Wd.tally.face('wonder'); bub.textContent = W.full; bub.hidden = false; sound('hm', { gain: 0.5 }); markNext();
  cardsBox.replaceChildren(); for (const k of ['send03', 'long20', 'unplug12']) { const b = el('button', 'cs-card', `<span>${esc(W.cards[k])}</span>`); b.type = 'button'; b.dataset.card = k; b.addEventListener('click', async (ev) => { ev.stopPropagation(); cardsBox.hidden = true; ST.full = false; ST.coldFull = k; C.decisions++; Wd.tally.ask(false); Wd.tally.face('happy');
    if (k === 'send03') { coldRowShow(); } await sendOff('20', k === 'long20' ? 'long' : 'cold'); }); cardsBox.append(b); }
  cardsBox.hidden = false; }

// ---- the next box, and bringing a box back ----------------------------------------------------------------------------------------------------
async function nextBox() { if (ST.back) { ST.back = false; ST.id = null; drawSlip(); return toLorries(); }
  ST.i++; if (ST.i >= ORDER.length) { ST.id = null; drawSlip(); return toLorries(); } await showBox(ORDER[ST.i]); }
async function showBox(id, roll = true) { ST.id = id; ST.listOn = false; ST.line = null; ST.step = 'box'; drawSlip(); drawStamps(); const m = sortNow(id); Wd.port.setClock(Math.floor(m / 60), m % 60);
  if (roll) { ST.sending = true; await Wd.rollOn(id); ST.sending = false; } else Wd.putOnTable(id);
  tallyProposes(); drawSlip(); }
function toLorries() { ST.step = 'lorries'; Wd.propose(null); bub.hidden = true; drawSlip(); drawStamps(); coldRowShow(); sendBtn.hidden = false; flo([W.lorries]); setTray([]); markNext(); signsLive(true); }
// a click on a lane sign brings a box back from that row; with more than one box there, small yellow plates with their numbers choose one
const signHits = {};
for (const r of ROWS_ON_SCREEN) { const P = Wd.trackParts[r]; const yellow = new THREE.Mesh(new THREE.BoxGeometry(2.55, 1.15, 0.05), new THREE.MeshStandardMaterial({ color: '#ffd257', emissive: '#ffcf2e', emissiveIntensity: 0.35, roughness: 0.4 })); yellow.position.set(0, P.board.position.y, -0.05); yellow.visible = false; P.post.add(yellow); P.yellow = yellow;
  signHits[r] = hitBox(Wd.s, P.post, 0, P.board.position.y - 0.7, 0, 2.6, 1.4, 0.6, () => signCan(r), () => signClick(r), { lure: false }); }
const signCan = (r) => (ST.step === 'lorries' || ST.step === 'again') && !ST.running && inRow(r).length > 0 && !document.body.dataset.instruct;
function signsLive(on) { for (const r of ROWS_ON_SCREEN) Wd.trackParts[r].yellow.visible = !!on && inRow(r).length > 0; }
function signClick(r) { const ids = inRow(r); if (!ids.length) return; firstAct(); sound('ring', { gain: 0.4 }); if (ids.length === 1) return bringBack(ids[0]);
  picks.replaceChildren(); picks.dataset.row = r; for (const id of ids) { const b = el('button', 'cs-pick', esc(id)); b.type = 'button'; b.dataset.box = id; b.setAttribute('aria-label', id); b.addEventListener('click', (ev) => { ev.stopPropagation(); picks.hidden = true; bringBack(id); }); picks.append(b); } picks.hidden = false; }
async function bringBack(id) { picks.hidden = true; sendBtn.hidden = true; signsLive(false); ST.back = true; ST.again = ST.step === 'again'; if (id === '20' && ST.coldFull) ST.coldFull = null; ST.choice[id].row = null; coldRowShow(); await showBox(id); }
document.addEventListener('pointerdown', (ev) => { if (!picks.hidden && !ev.target.closest('.cs-picks')) picks.hidden = true; if (!peek.hidden && !ev.target.closest('.cs-peek')) peek.hidden = true; }, true);
// box 03's slip can be read by clicking it in the Cold Row
hitBox(Wd.s, Wd.BX['03'], 0, 0, 0, 5.4, 2.4, 2.2, () => Wd.BX['03'].visible && ['box', 'lorries', 'again'].includes(ST.step) && !document.body.dataset.instruct, () => { const s = BOXES['03'].slip; peek.innerHTML = `<div class="cs-num">03</div>` + ['inside', 'by', 'leaves', 'care'].map((k) => `<div class="cs-line"><span class="pic">${k === 'by' ? LINEPIC.lorry : LINEPIC[k]}</span><span class="lab">${esc(W.lines[k])}</span><b class="val">${esc(lineVal('03', k, s))}</b></div>`).join(''); peek.hidden = false; sound('tick', { gain: 0.4 }); }, { lure: false });

// ---- "Ask the ship" -----------------------------------------------------------------------------------------------------------------------------
let asking = false;
async function askShip() { if (!boxStep() || asking || ST.listOn) return; asking = true; firstAct(); const id = ST.id; ask.classList.add('busy'); Wd.stationLamp(0.2);
  await Wd.askShip(3); asking = false; ask.classList.remove('busy'); if (ST.id !== id) return; ST.listOn = true; ST.asked.add(id); drawSlip();
  if (['16', '17', '18', '19'].includes(id)) found(DISCOVERIES, 'sort.test', { at: list });
  if (id === '16') flo([W.ship16]); if (id === '17') flo([W.ship17]); markNext(); }

// ---- the one next press (BRIEF.md "The next press, step by step") ---------------------------------------------------------------------------
function markNext() { for (const e of document.querySelectorAll('.cs-next')) e.classList.remove('cs-next');
  if (ST.step === 'box' && !ST.sending && !ST.full && ST.id && Number(ST.id) <= 15 && !ST.back) { const r = proposal(ST.id); if (levers[r]) levers[r].classList.add('cs-next'); }
  if ((ST.step === 'lorries' || ST.step === 'again') && !sendBtn.hidden) sendBtn.classList.add('cs-next'); }

// ---- the test at the gate ---------------------------------------------------------------------------------------------------------------------
const spy = spyglass({ size: 200, left: 78, top: 14 }); spy.el.classList.add('cs-spy'); Wd.extra.push(() => spy.render());
const choiceNow = () => ({ boxes: Object.fromEntries(ORDER.map((id) => [id, { care: ST.choice[id].care, time: ST.choice[id].time, row: ST.choice[id].row || proposal(id) }])), coldFull: ST.coldFull });
const leavesOf = (id) => { const [h, m] = BOXES[id].leaves.split(':').map(Number); return h * 60 + m; };
let runN = 0;
async function runTest() { if (ST.running) return; ST.running = true; C.moveOn++; firstAct(); const fast = ST.tries.length > 0, K = fast ? 0.5 : 1, me0 = ++runN, me = () => me0 !== runN; heldBreath();
  const ch = choiceNow(), res = sort(ch); sendBtn.hidden = true; signsLive(false); picks.hidden = true; peek.hidden = true; ST.step = 'test'; markNext(); setTray([]); clearResult();
  if (fast) flo([W.lorries]); const T0 = performance.now();
  Wd.propose(null); bub.hidden = true; slip.hidden = true; list.hidden = true; frame.hidden = true;
  // the camera rises and turns in two seconds to stand beside Rumble's gatehouse
  Wd.gateHome(); glide({ eye: GATE_CAM.eye, at: GATE_CAM.at, fov: GATE_CAM.fov }, 2 * K); await wait(2 * K); if (me()) return;
  // the boxes in order of time: those in good order quickly, each of the others with about two seconds of its own
  const ids = [...res.order].sort((a, b) => leavesOf(a) - leavesOf(b));
  const bad = ids.filter((id) => res.states[id].state !== 'good'), good = ids.filter((id) => res.states[id].state === 'good');
  const total = 10 * K, gSec = Math.min(0.6 * K, total * 0.3 / Math.max(1, good.length)), bSec = bad.length ? Math.max(1.2 * K, Math.min(2.0 * K, (total - gSec * good.length) / bad.length)) : 0;
  clock.hidden = false; let tClock = 10 * 60; const setT = (m) => { tClock = m; clock.textContent = hhmm(Math.round(m)); Wd.port.setClock(Math.floor(m / 60), Math.round(m) % 60); }; setT(600);
  window.port.tlog = [];
  for (const id of ids) { if (me()) return; const st = res.states[id], at = leavesOf(id), sec = st.state === 'good' ? gSec : bSec, from = tClock;
    const runClock = tw(sec, (k) => setT(from + (Math.max(at, from) - from) * k + (st.state === 'late' ? 40 * k : 0)));
    window.port.tlog.push(`${id}:${st.state} ${Math.round(performance.now() - T0)}`);
    if (st.state === 'good') { if (BOXES[id].by === 'lorry') await Wd.goodLorry(id, sec); else await wait(sec); }
    else if (st.state === 'spoiled') await Wd.spoiled(id, sec);
    else if (st.state === 'unsafe') await (st.reason === 'slip' ? Wd.unsafeSlip(id, sec) : Wd.unsafeRow(id, sec));
    else if (st.state === 'late') { if (id === '17' || id === '14') { const v = id === '17' ? { eye: [-37.5, 3.2, 8.5], at: [-45, 0.8, 3.2], fov: 30 } : { eye: [14, 4, 10], at: [24, 1, 22], fov: 34 }; spy.show(Wd.s.scene, v); const hb = id === '17' ? Wd.hboat : Wd.puffin, x0 = hb.position.x;
        await Wd.lateLorry(id, sec); await tw(0.01, () => {}); hb.position.x = x0; spy.hide(); } else await Wd.lateLorry(id, sec); }
    else await Wd.muddle(id, sec);
    await runClock; }
  setT(17 * 60); C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - T0) / 100) / 10); ST.running = false; if (me()) return;
  ST.tries.push({ ch, res }); record.first('sort', { good: res.good, states: res.states });
  if (!ST.firstDone) { ST.firstDone = true; }
  showResult(); }

// ---- the result: evidence first, then the count, then the mark ------------------------------------------------------------------------------
let resBits = null, ringAll = null;
const NAME_IN = (id) => BOXES[id].inside;
function clearResult() { point(null); if (resBits) for (const e of resBits.els) e.remove(); resBits = null; closeHandoff(); }
function sentence(res, ch) { if (res.good === 11) { const put = putRight(ch, res).length; return put === 3 ? [W.all, W.allThree] : [W.all]; }
  const out = [`${W.count(res.good)}.`]; const bad = res.order.filter((id) => res.states[id].state !== 'good'), known = bad.filter((id) => W.cause[id]);
  if (known.length) { const parts = known.map((id) => W.cause[id]); let s = parts.length === 1 ? parts[0] : parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1]; s = s[0].toUpperCase() + s.slice(1) + '.'; out.push(s);
    if (bad.every((id) => id !== '03' && ch.boxes[id].row === tallyRow({ care: ch.boxes[id].care, time: ch.boxes[id].time }, sortNow(id), BOXES[id].by))) out.push(W.exactly); }
  return [out.join(' ')]; }
// a slip put right: a box whose slip the child changed, which now says what is true, and which went on in good order
const putRight = (ch, res) => ORDER.filter((id) => ST.changed.has(id) && res.states[id].state === 'good' && (ch.boxes[id].care !== printed(id).care || ch.boxes[id].time !== printed(id).time));
const markOf = (n) => (n >= 11 ? 'g' : n >= 9 ? 'f' : 'p');
function showResult(i = ST.tries.length - 1) { clearResult(); ST.showing = i; const { ch, res } = ST.tries[i]; ST.step = ST.tries.length > 1 && i === ST.tries.length - 1 ? 'compare' : 'result';
  clock.hidden = false; clock.textContent = '17:00'; Wd.s.eye = [...RESULT_CAM.eye]; Wd.s.at = [...RESULT_CAM.at]; Wd.s.fov = RESULT_CAM.fov;   /* RESULT_CAM: PROUD-PLAN item 7 */
  const bad = res.order.filter((id) => res.states[id].state !== 'good'); Wd.setSpoiled(bad.filter((id) => res.states[id].state === 'spoiled'));
  Wd.standForResult(bad, res.order.filter((id) => res.states[id].state === 'good' && BOXES[id].by === 'lorry')); const els = [];
  // each box that did not go on in good order stands on a yellow plate and wears the teal dashed ring; a click opens its hand-off card
  const plates = bad.map((id, j) => { const b = el('button', 'cs-plate', `<span class="num">${esc(id)}</span>`); b.type = 'button'; b.dataset.box = id; b.setAttribute('aria-label', id); b.addEventListener('click', (ev) => { ev.stopPropagation(); openHandoff(id, ch, res); }); layer.append(b); els.push(b); return { id, el: b }; });
  ringAll = bad.map((id) => () => { const p = Wd.BX[id].position, [x, y] = Wd.toView([p.x, 1.3, p.z]), r = view.getBoundingClientRect(); return { x: r.left + x, y: r.top + y, r: 66 }; }); point(ringAll);
  // the count: plain white words on the gatehouse wall, and after a moment the mark
  const words = el('div', 'cs-count told', `<p>${esc(W.count(res.good))}</p>`); layer.append(words); els.push(words); life.label(words);
  const m = markOf(res.good), mark = el('div', `cs-mark told`, `<i class="mk ${m}">${{ g: '✓', f: '–', p: '✕' }[m]}</i><span>${esc(W.mark)}</span>`); mark.hidden = true; layer.append(mark); els.push(mark);
  setTimeout(() => { if (resBits && resBits.mark === mark) { mark.hidden = false; (m === 'g' ? () => { chime(); bright(); } : () => sound('bonk', { gain: 0.4 }))(); } }, 1200 / SPEED);
  // the small row of eleven boxes; a second try keeps the earlier one in small above it
  const mini = el('div', 'cs-mini told'); const rowHtml = (tr, small) => `<div class="cs-minirow${small ? ' first' : ''}"><span class="cs-mrow">${tr.res.order.map((id) => miniBox(BOXES[id].colour, tr.res.states[id].state === 'good')).join('')}</span><p>${esc(W.count(tr.res.good))}</p></div>`;
  mini.innerHTML = (i > 0 ? rowHtml(ST.tries[i - 1], true) : '') + rowHtml(ST.tries[i], false); layer.append(mini); els.push(mini);
  resBits = { els, plates, words, mark, good: res.good === 11 };
  flo(sentence(res, ch));
  // improving: the first result in which a box whose slip the child stamped went on in good order
  const fixed = ORDER.filter((id) => ST.changed.has(id) && res.states[id].state === 'good'); if (fixed.length) found(DISCOVERIES, 'sort.correct', { at: words });
  resultTray(); }
function placeResult() { if (!resBits) return; const vw = view.clientWidth, vh = view.clientHeight;
  const P = resBits.plates.map((p) => { const b = Wd.BX[p.id].position; return Wd.toView([b.x, 3.0, b.z]); });
  for (let it = 0; it < 10; it++) for (let a = 0; a < P.length; a++) for (let c = a + 1; c < P.length; c++) { let dx = P[c][0] - P[a][0], dy = P[c][1] - P[a][1], d = Math.hypot(dx, dy); if (d >= 70) continue; if (d < 0.5) { dx = 1; dy = 0; d = 1; } const k = (70 - d) / 2 / d; P[a][0] -= dx * k; P[a][1] -= dy * k; P[c][0] += dx * k; P[c][1] += dy * k; }
  resBits.plates.forEach((p, i) => { p.el.style.transform = `translate(${Math.max(70, Math.min(vw - 66, P[i][0] - 28))}px, ${Math.max(150, Math.min(vh - 70, P[i][1] - 28))}px)`; });
  const [gx, gy] = Wd.toView([1.8, 4.4, -21.4]); resBits.words.style.transform = `translate(${Math.max(290, Math.min(vw - 470, gx - 120))}px, ${Math.max(16, gy - 30)}px)`;
  const r = resBits.words.getBoundingClientRect(), v = view.getBoundingClientRect(); resBits.mark.style.transform = `translate(${r.left - v.left}px, ${r.bottom - v.top + 4}px)`; }
function resultTray() { const { res } = ST.tries[ST.showing]; const good = res.good === 11;
  const again = btn(W.again, 'cs-again', () => sortAgain()); const keep = btn(W.keep, 'cs-keep', () => keepRows());
  const tries = ST.tries.length > 1 ? ST.tries.map((tr, j) => { const b = el('button', `btn cs-try${j === ST.showing ? ' on' : ''}`, `<span class="cs-mrow s">${tr.res.order.map((id) => miniBox(BOXES[id].colour, tr.res.states[id].state === 'good')).join('')}</span><span>${esc(W.count(tr.res.good))}</span>`); b.type = 'button';
    b.onclick = () => showResult(ST.showing === j && j !== ST.tries.length - 1 ? ST.tries.length - 1 : j); return b; }) : [];
  const box = el('div', 'cs-tries'); box.append(...tries); setTray([again, box, keep]);
  for (const e of document.querySelectorAll('.cs-next')) e.classList.remove('cs-next');
  if (good) keep.classList.add('cs-next'); else if (ST.handoffs === 0 && resBits && resBits.plates.length) resBits.plates[0].el.classList.add('cs-next'); else again.classList.add('cs-next'); }

// ---- the hand-off card of a box: what Tally was told, what Tally did, what Tally told Rumble ---------------------------------------------------
let ho = null;
const slipMini = (id, s) => `<div class="cs-slip paper small"><div class="cs-num">${esc(id)}</div>${['inside', 'by', 'leaves', 'care'].map((k) => { const st = id !== '03' && ((k === 'care' && s.care !== printed(id).care) || (k === 'leaves' && s.time !== printed(id).time)); return `<div class="cs-line${st ? ' stamped' : ''}"><span class="pic">${k === 'by' ? LINEPIC[BOXES[id].by] : LINEPIC[k]}</span><span class="lab">${esc(W.lines[k])}</span><b class="val">${esc(lineVal(id, k, s))}</b></div>`; }).join('')}</div>`;
function openHandoff(id, ch, res) { closeHandoff(); point(null); ST.handoffs++; firstAct(); const st = res.states[id], s = { care: st.care, time: st.time }, row = st.row;
  const did = `<div class="cs-did"><span class="pic big">${LANE[row].svg}</span><b>${esc(ROW_NAME[row])}</b></div>`;
  const line = BOXES[id].fridge && row === 'cold' && st.reason === 'slip' ? W.cardCold : '';
  ho = el('div', 'cs-handoff', `<div class="cs-ho3"><section><h3>${esc(W.told)}</h3><div class="pane">${slipMini(id, s)}</div></section><div class="arrow">→</div><section><h3>${esc(W.did)}</h3><div class="pane">${did}</div></section><div class="arrow">→</div><section><h3>${esc(W.toldNext)}</h3><div class="pane">${slipMini(id, s)}</div></section></div>${line ? `<p class="cs-holine">${esc(line)}</p>` : ''}`);
  layer.append(ho); sound('tubeIn', { gain: 0.6 }); if (ST.step === 'result' || ST.step === 'compare') resultTray(); }
function closeHandoff() { if (ho) { ho.remove(); ho = null; if (resBits && ringAll) point(ringAll); } }
document.addEventListener('pointerdown', (ev) => { if (ho && !ev.target.closest('.cs-handoff, .cs-plate')) closeHandoff(); }, true);

// ---- sort some again, keep these rows, the end -----------------------------------------------------------------------------------------------
async function blink(fn) { fade.classList.add('on'); await wait(0.5); fn(); await wait(0.05); fade.classList.remove('on'); }
async function sortAgain() { clearResult(); spy.hide(); await blink(() => { Wd.gateHome(); Wd.s.eye = [...TURN_CAM.eye]; Wd.s.at = [...TURN_CAM.at]; Wd.s.fov = TURN_CAM.fov; clock.hidden = true; frame.hidden = false; Wd.port.setClock(10, 0); ST.step = 'again'; coldRowShow(); });
  ST.step = 'again'; sendBtn.hidden = false; signsLive(true); flo([W.lorries]); setTray([]); markNext(); }
async function keepRows() { C.moveOn++; const { ch, res } = ST.tries[ST.tries.length - 1]; clearResult();
  const stamped = ORDER.filter((id) => ST.changed.has(id)).map(Number);
  record.put('sort', { boxes: ch.boxes, coldFull: ch.coldFull, stamped, first: record.get('sort').first, last: { good: res.good, states: res.states }, tries: ST.tries.length });
  ST.step = 'end'; setTray([]); const put = putRight(ch, res).length;
  // the yard as the child left it, seen from the turntable; Tally taps its carrier's leg twice
  await blink(() => { Wd.gateHome(); Wd.s.eye = [...TURN_CAM.eye]; Wd.s.at = [...TURN_CAM.at]; Wd.s.fov = TURN_CAM.fov; clock.hidden = true; frame.hidden = true; slip.hidden = true; ST.step = 'end'; coldRowShow(); Wd.port.setClock(17, 0); });
  flo([put ? W.end1(put) : W.end0]); jingle();
  const T = Wd.tally, x0 = T.position.x; for (let k = 0; k < 2; k++) { sound('tally', { gain: 0.6 }); await tw(0.18, (q) => { T.position.x = x0 - Math.sin(q * Math.PI) * 0.12; }); await wait(0.12); }
  try { if (FRAMED && NEXT) window.parent.postMessage({ smartPort: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  const last = btn(NEXT || W.play, 'cs-last', () => { C.moveOn++; if (NEXT) { try { window.parent.postMessage({ smartPort: 'next', part: PART }, '*'); } catch (e) { /* nothing */ } } else location.href = location.pathname; });
  last.classList.add('cs-next'); setTray([last]); }

// ---- every picture: the overlays follow the 3D picture -----------------------------------------------------------------------------------------
function layout() { requestAnimationFrame(layout); const vw = view.clientWidth, vh = view.clientHeight, turnView = !['test', 'result', 'compare'].includes(ST.step);
  const play = turnView && ST.step !== 'end';
  frame.hidden = !play || !ST.id; const showTools = play && (ST.step === 'box' || ST.step === 'open') && !!ST.id;
  // the slip on its clip at the left edge, its top 130 pixels below the top of the picture or more; the ship's list beside it
  slip.style.transform = `translate(14px, ${Math.max(134, Math.round(vh * 0.27))}px)`; list.style.transform = `translate(${14 + slip.offsetWidth + 10}px, ${Math.max(134, Math.round(vh * 0.27))}px)`;
  peek.style.transform = `translate(14px, ${Math.max(134, Math.round(vh * 0.27))}px)`;
  // the arrows at the foot of the turntable, the frame of levers along the bottom
  const fr = frame.getBoundingClientRect(), v = view.getBoundingClientRect(), frTop = fr.top - v.top;
  arrowL.hidden = arrowR.hidden = !showTools || !Wd.onTable();
  // the arrows stand at the two ends of the frame of levers, at the foot of the turntable, so that they cover neither Tally nor the box
  if (!arrowL.hidden) { const fl = fr.left - v.left, frr = fr.right - v.left, y = frTop + 24; arrowL.style.transform = `translate(${fl - 72}px, ${y}px)`; arrowR.style.transform = `translate(${frr + 12}px, ${y}px)`; }
  // the tube station's button on its post at the right edge
  ask.hidden = !showTools || !Wd.onTable(); if (!ask.hidden) { const [sx, sy] = Wd.toView([Wd.stationAt[0], 2.1, Wd.stationAt[2]]); ask.style.transform = `translate(${Math.min(vw - ask.offsetWidth - 10, sx - ask.offsetWidth / 2)}px, ${Math.max(70, sy - ask.offsetHeight - 6)}px)`; }
  // the stamps on Finn's desk
  if (!stampBox.hidden) { const d = Wd.desk.position, [dx, dy] = Wd.toView([d.x, 1.0, d.z]); stampBox.style.transform = `translate(${Math.min(vw - stampBox.offsetWidth - 8, dx - stampBox.offsetWidth / 2)}px, ${Math.min(frTop - stampBox.offsetHeight - 6, dy - stampBox.offsetHeight - 4)}px)`; }
  // Tally's bubble over its head
  if (!bub.hidden) { const [hx, hy] = Wd.headOf(Wd.tally), w = bub.offsetWidth, h = bub.offsetHeight, left = Math.max(slip.offsetWidth + 30 + (list.hidden ? 0 : list.offsetWidth + 16), Math.min(vw - w - 8, hx - w / 2)); bub.style.transform = `translate(${left}px, ${Math.max(70, hy - h - 14)}px)`; bub.style.setProperty('--tail', `${Math.max(14, Math.min(w - 14, hx - left))}px`); }
  if (!cardsBox.hidden) { const bb = bub.hidden ? 0 : bub.getBoundingClientRect().bottom - v.top + 12; cardsBox.style.transform = `translate(${slip.offsetWidth + 34}px, ${Math.max(150, bb, Math.min(frTop - cardsBox.offsetHeight - 70, 9999))}px)`; }
  if (!picks.hidden) { const [px, py] = Wd.signXY(picks.dataset.row); picks.style.transform = `translate(${Math.max(8, Math.min(vw - picks.offsetWidth - 8, px - picks.offsetWidth / 2))}px, ${Math.max(70, py - picks.offsetHeight - 50)}px)`; }
  sendBtn.style.transform = `translate(${Math.round(vw * 0.6)}px, 16px)`;
  clock.style.transform = `translate(${vw - clock.offsetWidth - 18}px, 14px)`;
  placeResult(); }
requestAnimationFrame(layout);

// ---- the instruction pages ---------------------------------------------------------------------------------------------------------------------
const signRing = (r) => () => { const R = Wd.signRect(r), v = view.getBoundingClientRect(); return { x: v.left + (R.x0 + R.x1) / 2, y: v.top + (R.y0 + R.y1) / 2, w: R.x1 - R.x0 + 26, h: R.y1 - R.y0 + 26 }; };
const pageList = [
  { say: [W.told1], show: () => point([slip, signRing(Wd.lit() || 'long')]), hide: () => point(null) },
  { say: [W.told2], tryIt: { ready: () => ST.turnedByChild >= Math.PI / 2 - 0.01, showMe: () => showMe() } },
  { say: [W.told3], show: () => point([levers[Wd.lit() || 'long'], signRing(Wd.lit() || 'long')]), hide: () => point(null) },
];
// "Show me": the drawn pointer drags the box half-way round and lets go; it is not the child's own turn
function showMe() { const r = view.getBoundingClientRect(), [cx, cy] = boxScreen(), a0 = Wd.getTurn();
  return ghost([{ at: { x: cx - 120, y: cy }, ms: 700, press: true, then: () => { ST.demo = true; } },
    { at: { x: cx + 140, y: cy }, ms: 1300, then: () => {}, after: 50 },
    { at: { x: cx + 140, y: cy }, ms: 10, then: () => { ST.demo = false; }, after: 300 }]).then(() => { ST.demo = false; });
}
// the ghost's glide turns the box with it (watched, not the child's own action)
Wd.extra.push(() => { const g = document.querySelector('.ins-ghost, .instruct-ghost, [data-ghost]'); if (!ST.demo) { ST._g = null; return; } if (!g) return; const x = g.getBoundingClientRect().left; if (ST._g == null) ST._g = x; const dx = x - ST._g; ST._g = x; if (dx) turnBy(-dx * Math.PI / 260, false); });
async function runPages(from = 0) { ST.step = 'open'; markNext(); const r = await pages(pageList.slice(from), { say: (ps) => flo(ps), tray: setTray, button: (l, c, f) => { const b = btn(l, c, f); b.addEventListener('click', () => { C.pages++; }); return b; }, seen: 'smartport.sort.told', words: INSTRUCT_WORDS, last: INSTRUCT_WORDS.next });
  ST.demo = false; if (r === 'cancelled') return; C.leftPages = performance.now(); ST.step = 'box'; flo([W.told3]); setTray([]); drawSlip(); tallyProposes(); markNext(); }

// ---- addresses for single pictures (?at=) and the start -----------------------------------------------------------------------------------------
const TALLY_PATH = () => { for (const id of ORDER) ST.choice[id].row = proposal(id); };
async function skipTo(id) { const k = ORDER.indexOf(id); for (let j = 0; j < k; j++) { const b = ORDER[j]; ST.choice[b].row = proposal(b); } ST.i = k; coldRowShow(); await showBox(id, false); }
async function go() { Wd.putOnTable('11'); ST.id = '11'; ST.i = 0; drawSlip(); tallyProposes(); coldRowShow(); await wait(0.3);
  if (!AT) return runPages(0);
  if (AT === 'told1' || AT === 'told2' || AT === 'told3') return runPages({ told1: 0, told2: 1, told3: 2 }[AT]);
  C.leftPages = performance.now(); flo([W.told3]);
  if (AT === 'box11') { ST.step = 'box'; drawSlip(); tallyProposes(); return; }
  if (AT === 'box16' || AT === 'box17' || AT === 'box18') { await skipTo(AT.slice(3)); return; }
  if (AT === 'asked') { await skipTo('16'); Wd.setTurn(Math.PI / 2); ST.listOn = true; ST.asked.add('16'); drawSlip(); flo([W.ship16]); return; }
  if (AT === 'full') { ST.choice['16'].care = 'cold'; ST.changed.add('16'); await skipTo('20'); ST.choice['16'].row = 'cold'; ST.choice['12'].row = 'cold'; coldRowShow(); ST.choice['20'].row = 'cold'; await coldFullAsk(); return; }
  if (AT === 'lorries' || AT === 'again') { TALLY_PATH(); ST.i = ORDER.length; ST.id = null; Wd.onTable() && (Wd.onTable().visible = false); toLorries(); return; }
  if (AT === 'gate' || AT === 'result' || AT === 'end') { TALLY_PATH(); ST.i = ORDER.length; ST.id = null; if (Wd.onTable()) Wd.onTable().visible = false; toLorries(); if (AT === 'gate') { runTest(); return; } await quick(); if (AT === 'end') keepRows(); return; }
  runPages(0); }
async function quick() { const ch = choiceNow(), res = sort(ch); sendBtn.hidden = true; signsLive(false); slip.hidden = true; frame.hidden = true; Wd.s.eye = [...GATE_CAM.eye]; Wd.s.at = [...GATE_CAM.at]; Wd.s.fov = GATE_CAM.fov; ST.tries.push({ ch, res }); showResult(); }
// for the play script: where each target is on the page now
const ctr = (e) => { if (!e || e.hidden) return null; const r = e.getBoundingClientRect(); return r.width ? [r.left + r.width / 2, r.top + r.height / 2] : null; };
window.port.targets = {
  box: () => boxScreen(), arrow: (d) => ctr(d > 0 ? arrowL : arrowR), lever: (r) => ctr(levers[r]), line: (k) => ctr(slip.querySelector(`[data-line="${k}"]`)), stamp: (v) => ctr(stampBox.querySelector(`[data-stamp="${v}"]`)),
  ask: () => ctr(ask), send: () => ctr(sendBtn), card: (k) => ctr(cardsBox.querySelector(`[data-card="${k}"]`)), sign: (r) => { const [x, y] = Wd.signXY(r), v = view.getBoundingClientRect(); return [v.left + x, v.top + y]; },
  pick: (id) => ctr(picks.querySelector(`[data-box="${id}"]`)), plate: (id) => ctr(layer.querySelector(`.cs-plate[data-box="${id}"]`)),
};
window.port.proposal = () => (ST.id ? proposal(ST.id) : null);
window.port.result = () => (ST.tries.length ? { ...ST.tries[ST.showing].res, say: floNow.join(' '), words: resBits ? resBits.words.textContent : '' } : null);
window.port.overlaps = () => { const names = { slip, list, bub, stampBox, ask, frame, arrowL, arrowR, cardsBox }; const R = {}; for (const [k, e] of Object.entries(names)) { if (!e.hidden && e.offsetParent !== null) { const r = e.getBoundingClientRect(); if (r.width) R[k] = r; } }
  const b = Wd.onTable(); if (b && b.visible && ['box', 'open'].includes(ST.step)) { const q = Wd.rectOf(b), v = view.getBoundingClientRect(); R.box = { left: v.left + q.x0, right: v.left + q.x1, top: v.top + q.y0, bottom: v.top + q.y1, width: q.x1 - q.x0 }; }
  const out = []; const ks = Object.keys(R); for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const a = R[ks[i]], c = R[ks[j]]; if (a.left < c.right - 1 && c.left < a.right - 1 && a.top < c.bottom - 1 && c.top < a.bottom - 1 && !(ks[i] === 'bub' && ks[j] === 'box' && a.bottom < c.top + (c.bottom - c.top) * 0.35)) out.push(`${ks[i]} overlaps ${ks[j]}`); }
  const vr = view.getBoundingClientRect(); for (const k of ks) { const a = R[k]; if (a.left < vr.left - 1 || a.right > vr.right + 1 || a.top < vr.top - 1 || a.bottom > vr.bottom + 1) out.push(`${k} is cut by the edge`); }
  return { out, boxWidth: R.box ? Math.round(R.box.width) : null }; };
window.port.sizes = () => { const h = (o) => { const R = Wd.rectOf(o); return Math.round(R.y1 - R.y0); }; return { tally: h(Wd.tally), finn: h(Wd.finn), rumble: h(Wd.rumble), priya: h(Wd.priya), marla: h(Wd.marla) }; };
window.port.end = () => { if (ST.tries.length) keepRows(); };
go();
