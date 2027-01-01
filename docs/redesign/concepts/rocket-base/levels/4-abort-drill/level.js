// Abort Drill: the steps of the level (BRIEF.md, "Step by step"). scene.js builds the picture and the escape, draw.js the small drawings; this file
// draws the fail-safe board, its drill clock and the rail under it over the picture, runs the two opening pages, the first drill, the page for the plug,
// looking at the troubles, wiring, single drills, the escape, the full drill, the strip, trying again and the end, and keeps the record, the counts and
// the discoveries. Every sentence a child reads is from BRIEF.md or ../../WORDS-WRITTEN.md (W16 to W28, W118). Every outcome is decided by
// base/abort-model.js.
import { says, setTray, btn, MARK, setPlace } from '../../../level-kit/shell.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { showTitle } from '../../../pressable/pressable.js';
import { speakable } from '../../../explorer/speak.js';
import { DISCOVERIES } from '../../base/discoveries.js';
import * as REC from '../../base/record.js';
import { drill as outcomeOf, reason as reasonOf, SOCKETS, RESPONSES } from '../../base/abort-model.js';
import { THREE, view, QS, SPEED, sfx as sfx0, AT, B, K, imani, zara, tomas, flop, flump, tick, layer, el, scr, track, tickers, go, at4, DS, dsk, PAUSE, probe, what, FRAME,
  VIEW, beacon, escapeAt, escapeEnd, liftShake, amb } from './scene.js';
import { setSpeed } from '../../../engage/base.js';
import { breath, music, after } from '../../../engage/breath.js';
setSpeed(SPEED);
import { troublePic, POST_PIC, goesOn, parachute, octagon, PLAY, miniBoard, FLOP_INSET, BADGE_SVG } from './draw.js';

// ---- the words (BRIEF.md and WORDS-WRITTEN.md) ------------------------------------------------------------------------------------------------
const WD = {
  told1Imani: 'If something goes wrong on launch day, there may be no time to think. So we do the thinking today. This board tells Kestrel what to do by itself. That is called a fail-safe.',
  told1: 'Flop and Flump are the two test dummies. They sit in the astronauts’ seats for every drill, so nobody can be hurt.',
  told2: 'The troubles are on the left, and each has one socket for before the engines start and one for after lift-off. On the right are the four things Kestrel can do.',
  tickPlan: 'Ordinary plan. Nothing goes wrong. Carry on.',
  first: 'Tick’s plan has every wire in Carry on. Press the disc under a socket to run that drill and see what Carry on does.',
  stopped: 'Nothing answered the trouble, so the drill was stopped. Flop and Flump are only dummies.',
  plug: 'Now give Kestrel a better plan. Drag a plug to a different post, or click a plug and then click a post.',
  lampsFirst: 'It helps to know what each trouble means before you choose its plan.',
  miss: 'Push the plug into one of the four posts.',
  // what Florence says after a single drill (BRIEF.md step 5 and W19 to W26)
  said: {
    'pad.carryOn': 'Nothing answered the trouble. The countdown carried on without anybody looking, and that is not safe.',
    'hatch.pad.hold': 'Hold worked. Tomas looked, the hatch was shut, and the clock started again.',
    'compass.pad.hold': 'Hold worked. Compass was given time to find its sources again.',
    'pressure.pad.hold': 'Hold worked. The engines were never lit, so Gus could look at them.',
    'pad.pilot': 'That did nothing. There is nothing to steer on the pad.',
    'air.carryOn': 'Nothing answered the trouble, and the rocket was already in the air. That is not safe.',
    'air.hold': 'Hold did nothing. A rocket in the air cannot be held.',
    'hatch.air.pilot': 'Hand control worked. Zara looked at the hatch handle from her seat and read the second sensor.',
    'compass.air.pilot': 'Hand control worked. Zara steered while Compass could not tell.',
    'pressure.air.pilot': 'That did nothing. Nobody can fly a rocket whose engines are failing.',
    escape: 'Escape kept the crew safe and gave up the flight.',
  },
  moment: 'The same trouble needed a different plan after lift-off. The moment matters.',
  offer: 'When your board is ready, Captain Imani will run all six drills one after another.',
  // proud test, round 1 (WORDS-WRITTEN.md, P4-3): while a drill runs, and while the escape runs
  // P4-4: the two lines of a chip for an earlier try
  chipSafe: (n) => `${n} of 6 drills ended safely`, chipKept: (k) => `${k} of 6 flights went on`,
  drillPad: 'This drill is on the pad, before the engines start, and Flop and Flump are sitting in the seats.',
  drillAir: 'This drill is after lift-off, with Kestrel already up in the air.',
  drillEscape: 'The escape tower is carrying the capsule away from Kestrel, and the parachutes will open to bring Flop and Flump down.',
  escapeImani: 'Both dummies safe. But that capsule is wet through, and Kestrel will not fly this month.',
  strip: (safe, kept) => [`${safe} of 6 drills ended safely.`, `${kept} of 6 flights went on.`],
  noneOne: 'One drill had no safe plan. Look at its socket and try a different post.',
  noneMany: (n) => `${NUM[n]} drills had no safe plan. Look at their sockets and try a different post.`,
  gentler: 'Every drill ended safely. Some of these troubles have a gentler safe plan that keeps the flight as well. Escape is for when nothing else is safe.',
  best: 'Every drill ended safely. For failing engines after lift-off, Escape was the best plan there was.',
  endImani: 'Now Kestrel knows what to do when we do not have time to tell it.',
  end: 'The four tests are done. Launch is before dawn tomorrow.',
  // the names printed on the board and the drill clock (BRIEF.md)
  lamps: { hatch: 'Hatch sensor blinks', compass: 'Compass says: I cannot tell', pressure: 'Engine pressure falls' },
  cards: { hatch: 'The hatch has two sensors. One of them is blinking. Nobody knows yet whether the hatch is shut.', compass: 'Compass has fewer than two sources it can use. It has said so.',
    pressure: 'The engines’ pressure is falling. They are losing their push.' },
  heads: { pad: 'On the pad, before the engines start', air: 'After lift-off' },
  posts: { carryOn: 'Carry on', hold: 'Hold the countdown', pilot: 'Hand control to the pilot', escape: 'Escape' },
  results: { goesOn: 'Safe. Flight goes on.', lost: 'Safe. Flight lost.', none: 'No safe plan.' },
  why: { 'no-plan': 'Drill stopped: no safe plan', 'cannot-hold': 'Drill stopped: a rocket in the air cannot be held.', 'nothing-to-steer': 'Drill stopped: there is nothing to steer yet.',
    'no-engines': 'Drill stopped: the pilot cannot fly without engines.' },
  holding: 'Holding', liftOff: 'Pretend lift-off',
  // the buttons (BRIEF.md and W16, W118)
  reset: 'All plugs back to “Carry on”', runAll: 'Run all six drills', change: 'Change the board and drill again', finish: 'Finish', playAgain: 'Play again', next: 'Next', pause: 'Pause', play: 'Play',
  drillNames: ['First drill', 'Second drill', 'Third drill', 'Fourth drill', 'Fifth drill', 'Sixth drill', 'Seventh drill', 'Eighth drill', 'Ninth drill', 'Tenth drill'],
  who: { imani: 'Captain Imani', tick: 'Tick' },
  // the live drill (../../game/PART-2-WORDS-WRITTEN.md, A-live-*)
  live: { go: 'On to the live drill', imani: 'Now three alarms will come without warning. Each one gives you less time than the one before.',
    say: 'You can click the lit lamp to see what the trouble is, then click a plan. If the clock runs out, your board answers with the plug you wired.',
    by: { hand: 'Answered by you', board: 'Answered by your board' }, timeout: 'The clock ran out, so your board answered with the plan you had wired.',
    again: 'Click a disc to run that alarm again. You can also let the clock run out to see what your board does by itself.',
    best: 'Every alarm ended safely. For the hatch alarm, a gentler plan than escaping at once was safe too. The aim was the safest answer, not the quickest.',
    other: { goesOn: (n) => `In alarm ${n}, the crew were safe and the flight went on.`, lost: (n) => `In alarm ${n}, the crew were safe, but the flight was lost.`, none: (n) => `In alarm ${n}, the plan did not keep the crew safe.` },
    otherEnd: 'You can run any alarm again.' },
};
const NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
const clockText = (n) => (n < 0 ? `T-minus ${-n}` : `T-plus ${n}`);
const NEXT_WORDS = QS.get('next') || '';
setPlace({ number: 4, town: 'Rocket Base', level: 'Abort Drill', label: '' });

// ---- small helpers ----------------------------------------------------------------------------------------------------------------------------
const sfx = (n) => { try { return sfx0(n); } catch (e) { return false; } };
const call = (o, f, ...a) => { try { if (o && typeof o[f] === 'function') return o[f](...a); } catch (e) { /* the base may not have this movement */ } return undefined; };
const centreOf = (e) => { const b = e.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; };
const H = (words, next = WD.next) => hold([].concat(words), { say: says, tray: setTray, button: btn, next });
const wpos = (o, dy = 0) => { const v = new THREE.Vector3(); o.getWorldPosition(v); v.y += dy; return v.toArray(); };
// time that stops with "Pause": every wait and every movement of a drill runs on the picture's own tick
const fast = () => S.fast * SPEED;
function pwait(sec) { return new Promise((res) => { let t = 0; const fn = (_, dt) => { t += dt * fast(); if (t >= sec) { tickers.splice(tickers.indexOf(fn), 1); res(); } }; tickers.push(fn); }); }
function ptw(sec, f) { return new Promise((res) => { let t = 0; const fn = (_, dt) => { t += dt * fast(); const q = Math.min(1, t / Math.max(0.001, sec)); f(q, t); if (q >= 1) { tickers.splice(tickers.indexOf(fn), 1); res(); } }; tickers.push(fn); }); }
const easeIO = (q) => q * q * (3 - 2 * q);
const base = window.base = { step: '', counts: null, probe, what, record: () => recordValue(), targets: () => targets(), paused: () => PAUSE.on,
  state: () => ({ phase: S.phase, wiring: { ...S.wiring }, results: { ...S.results }, looked: [...S.looked], drills: S.drills.length, fulls: S.fulls.map((f) => ({ safe: f.safe, kept: f.kept })), running: S.running,
    bar: S.bar ? { sock: S.bar.s, left: 1 - S.bar.t / S.bar.sec } : null, live: S.live ? Object.fromEntries(Object.entries(S.live.res).map(([s, v]) => [s, { by: v.now.by, outcome: v.now.outcome, before: v.before ? v.before.by : null }])) : null,
    clock: clockEl.querySelector('.time').textContent, msg: clockEl.querySelector('.msg').textContent, say: document.getElementById('say').textContent, held: S.held ? S.held.sock : null, mode: VIEW.mode }) };
const setStep = (n) => { base.step = n; document.body.dataset.adStep = n; };

// ---- the counts (BRIEF.md, "The counts expected") ---------------------------------------------------------------------------------------------
const C = base.counts = { moveOn: 0, decisions: 0, nexts: 0, longestWait: 0, firstAction: null };
const T0 = performance.now(); let lastPress = T0, firstClick = true;
document.addEventListener('pointerdown', (e) => { const now = performance.now(); if (!(e.target.closest && e.target.closest('button'))) return; if (!PAUSE.on) C.longestWait = Math.max(C.longestWait, Math.round((now - lastPress) / 100) / 10); lastPress = now;
  if (C.firstAction === null) C.firstAction = Math.round((now - T0) / 100) / 10; if (firstClick) { firstClick = false; amb('wind', 0.035, 2); } }, true);
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button'); if (!b) return; const k = b.dataset.instruct;
  if (k === 'next' || k === 'last' || k === 'hold') C.nexts++; if (['finish', 'end'].includes(b.dataset.ad)) C.moveOn++; }, true);

// ---- the state of the level ---------------------------------------------------------------------------------------------------------------------
const startWiring = () => Object.fromEntries(SOCKETS.map((s) => [s, 'carryOn']));
const S = { phase: 'pages', wiring: startWiring(), results: {}, undrilled: new Set(), looked: new Set(), drills: [], fulls: [], ranAt: { pad: false, air: false }, ranBoth: new Set(),
  movedAfterDrill: false, touched: false, held: null, running: false, fast: 1, escSeen: false, once: [], line: [], offered: false, first: null, cardOpen: null, momentSaid: false, lit: null, live: null, liveRun: false, liveRec: null, bar: null };
const toRec = { carryOn: 'carry', hold: 'hold', pilot: 'pilot', escape: 'escape' }, trRec = { hatch: 'hatch', compass: 'compass', pressure: 'engine' };
const wireKey = (s) => { const [t, w] = s.split('.'); return `${trRec[t]}${w === 'pad' ? 'Pad' : 'Air'}`; };
function recordValue() { return { wiring: Object.fromEntries(SOCKETS.map((s) => [wireKey(s), toRec[S.wiring[s]]])), looked: [...S.looked].map((t) => trRec[t]),
  drills: S.drills.map((d) => ({ trouble: trRec[d.trouble], moment: d.moment, response: toRec[d.response], outcome: d.outcome })), first: S.first,
  last: S.fulls.length ? { safe: S.fulls[S.fulls.length - 1].safe, kept: S.fulls[S.fulls.length - 1].kept } : null, tries: S.fulls.length, ...(S.liveRec ? { live: S.liveRec } : {}) }; }
const writeRecord = () => { if (AT || QS.get('record') === 'none') return; try { REC.save('abort', recordValue()); } catch (e) { /* the device keeps nothing */ } };

// Florence's words in play: her standing words, and words said once, which take their place until the child's next click (the band never grows)
function florence(lines) { if (lines) S.line = [].concat(lines); says(S.once.length ? S.once : S.line); }
function once(lines) { S.once = [].concat(lines); florence(); }
document.addEventListener('pointerdown', (e) => { if (S.phase === 'pages' || S.phase === 'held' || S.phase === 'live' || S.running) return; if (e.target.closest && e.target.closest('.band, .spk')) return;
  if (S.once.length) { S.once = []; florence(); } if (bubbleEl && bubbleEl.dataset.until === 'click') bubbleOff(); }, true);

// ---- the fail-safe board ------------------------------------------------------------------------------------------------------------------------------
// Laid out in its own frame of 530 by 368 design pixels and scaled with the picture (scene.js FRAME.board). The lamps on the left, two columns of
// sockets with their discs and result pictures, the four posts on the right, and the wires drawn between them under the discs and the plugs.
const BW = FRAME.board.w, BH = FRAME.board.h;
const ROW_Y = (r) => 50 + r * 104, COL_X = { pad: 108, air: 228 }, POST_Y = (i) => 50 + i * 77, POST_X = 404;
// each wire has its own lane, a short way left of the posts, so that it can be followed by eye from its socket to its post
const LANE = { 'hatch.pad': 352, 'hatch.air': 361, 'compass.pad': 370, 'compass.air': 379, 'pressure.pad': 388, 'pressure.air': 397 };
const TR = ['hatch', 'compass', 'pressure'];
const WIRE_COL = { 'hatch.pad': '#c0397a', 'hatch.air': '#3b6fd6', 'compass.pad': '#e07a1f', 'compass.air': '#8a4fc8', 'pressure.pad': '#3f9a3a', 'pressure.air': '#3a3f4a' };
const WIRE_DASH = { 'hatch.pad': '', 'hatch.air': '7 5', 'compass.pad': '2 4', 'compass.air': '12 4 3 4', 'pressure.pad': '1.5 7', 'pressure.air': '18 6' };
const board = el('div', 'ad-board'); board.dataset.ad = 'board'; layer.append(board);
board.innerHTML = '<i class="ad-leg l"></i><i class="ad-leg r"></i><div class="ad-face"></div>';
for (const w of ['pad', 'air']) { const h = el('div', 'ad-head ad-ink'); h.dataset.ad = `head-${w}`; h.textContent = WD.heads[w]; h.style.left = `${COL_X[w]}px`; board.append(h); }
// the posts
const POSTS = {};
RESPONSES.forEach((r, i) => { const p = el('div', 'ad-post'); p.dataset.ad = `post-${r}`; p.dataset.post = r; p.style.top = `${POST_Y(i)}px`; p.style.left = `${POST_X}px`;
  p.innerHTML = `<span class="pic">${POST_PIC[r](28)}</span><span class="nm">${WD.posts[r]}</span><span class="slots">${'<i></i>'.repeat(6)}</span>`; board.append(p); POSTS[r] = p;
  p.addEventListener('click', (e) => { if (!barOpen()) return; e.stopPropagation(); const f = S.bar.done; f({ by: 'hand', resp: r }); }); });
// the wires, under the cells and the plugs
const SVGNS = 'http://www.w3.org/2000/svg';
const wires = document.createElementNS(SVGNS, 'svg'); wires.setAttribute('class', 'ad-wires'); wires.setAttribute('width', BW); wires.setAttribute('height', BH); wires.setAttribute('viewBox', `0 0 ${BW} ${BH}`); board.append(wires);
const WIRE = {};
for (const s of SOCKETS) { const g = document.createElementNS(SVGNS, 'g'); const a = document.createElementNS(SVGNS, 'path'), b2 = document.createElementNS(SVGNS, 'path'), sp = document.createElementNS(SVGNS, 'circle');
  a.setAttribute('stroke', WIRE_COL[s]); a.setAttribute('stroke-width', '5'); a.setAttribute('fill', 'none'); a.setAttribute('stroke-linecap', 'round');
  b2.setAttribute('stroke', '#ffffff'); b2.setAttribute('stroke-width', '2'); b2.setAttribute('fill', 'none'); b2.setAttribute('stroke-dasharray', WIRE_DASH[s] || '0 1000'); b2.setAttribute('opacity', '0.9');
  sp.setAttribute('r', '6'); sp.setAttribute('fill', '#fff7c2'); sp.setAttribute('stroke', '#ffffff'); sp.setAttribute('stroke-width', '2'); sp.style.display = 'none';
  g.append(a, b2, sp); wires.append(g); WIRE[s] = { g, a, b: b2, sp }; }
// the lamps, the cells (socket, disc and result picture) and the plugs
const LAMP = {}, CELL = {}, PLUG = {};
TR.forEach((t, r) => { const y0 = ROW_Y(r);
  const l = el('button', 'ad-lamp'); l.type = 'button'; l.dataset.ad = `lamp-${t}`; l.style.top = `${y0 + 2}px`; l.innerHTML = `<span class="glass">${troublePic(t, 40, '#dfe6f2')}</span>`; l.setAttribute('aria-label', WD.lamps[t]);
  const n = el('div', 'ad-lampname ad-ink'); n.textContent = WD.lamps[t]; n.style.top = `${y0 + 70}px`; board.append(l, n); LAMP[t] = l;
  l.addEventListener('click', (e) => { e.stopPropagation(); lookAt(t); });
  for (const w of ['pad', 'air']) { const s = `${t}.${w}`; const c = el('div', `ad-cell ${w}`); c.dataset.ad = `cell-${s}`; c.style.left = `${COL_X[w]}px`; c.style.top = `${y0}px`;
    c.innerHTML = `<i class="hole" style="--c:${WIRE_COL[s]}"></i><button type="button" class="ad-disc" data-ad="disc-${s}" aria-label="${WD.lamps[t]}">${PLAY}</button><div class="res"></div>`;
    board.append(c); CELL[s] = c; c.querySelector('.ad-disc').addEventListener('click', (e) => { e.stopPropagation(); if (S.phase === 'live-done') liveAgain(s); else runOne(s); });
    const p = el('button', 'ad-plug'); p.type = 'button'; p.dataset.ad = `plug-${s}`; p.dataset.sock = s; p.style.setProperty('--c', WIRE_COL[s]); p.innerHTML = '<i></i>'; board.append(p); PLUG[s] = p; } });
const HOLE = (s) => { const [t, w] = s.split('.'), r = TR.indexOf(t); return [COL_X[w] + 104, ROW_Y(r) + (w === 'pad' ? 10 : 36)]; };
const SLOT = (s, post) => { const [t, w] = s.split('.'); return [POST_X + 15 + (w === 'pad' ? 0 : 22), POST_Y(RESPONSES.indexOf(post)) + 14 + TR.indexOf(t) * 22]; };
// a line through the points with rounded corners
function rounded(P, r = 7) { let d = `M${P[0][0]} ${P[0][1]}`;
  for (let i = 1; i < P.length - 1; i++) { const [a, b, c] = [P[i - 1], P[i], P[i + 1]]; const l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]); const k = Math.min(r, l1 / 2, l2 / 2);
    if (k < 0.5) { d += ` L${b[0]} ${b[1]}`; continue; } const p1 = [b[0] - (b[0] - a[0]) / l1 * k, b[1] - (b[1] - a[1]) / l1 * k], p2 = [b[0] + (c[0] - b[0]) / l2 * k, b[1] + (c[1] - b[1]) / l2 * k];
    d += ` L${p1[0].toFixed(1)} ${p1[1].toFixed(1)} Q${b[0]} ${b[1]} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; }
  const z = P[P.length - 1]; return `${d} L${z[0]} ${z[1]}`; }
function wirePath(s, end) { const [hx, hy] = HOLE(s), [px, py] = end, w = s.split('.')[1], y0 = ROW_Y(TR.indexOf(s.split('.')[0])), lane = LANE[s];
  const into = px > lane ? [px - 9, py] : [px, py];
  if (w === 'pad') return rounded([[hx, hy], [hx + 10, hy], [hx + 10, y0 + 1], [lane, y0 + 1], [lane, py], into]);
  return rounded([[hx, hy], [lane, hy], [lane, py], into]); }
let holdXY = null;
function drawWires() { for (const s of SOCKETS) { const held = S.held && S.held.sock === s && holdXY; const end = held ? holdXY : SLOT(s, S.wiring[s]); const d = wirePath(s, end); WIRE[s].a.setAttribute('d', d); WIRE[s].b.setAttribute('d', d);
  const p = PLUG[s]; p.style.left = `${end[0]}px`; p.style.top = `${end[1]}px`; p.classList.toggle('held', !!held); } }
// the result picture under a socket: its shape and its words, painted on the board (never colour alone, never yellow)
const RES_PIC = { goesOn: () => goesOn(22), lost: () => parachute(24), none: () => octagon(22) };
function drawResult(s) { const o = S.results[s], c = CELL[s].querySelector('.res'); c.innerHTML = o ? `${RES_PIC[o]()}<span>${WD.results[o]}</span>` : ''; c.classList.remove('live'); c.dataset.o = o || ''; if (o) { c.classList.remove('in'); void c.offsetWidth; c.classList.add('in'); } }
// a live alarm's result: its picture and its words, with who answered in small ink words; when the alarm has been run again, the earlier result stays at half
// size to the left of the new one with its own small words, and a small arrowhead between them shows which came first. The socket on the right keeps its result at its right side, so that both have room
function drawLive(s) { const v = S.live && S.live.res[s], c = CELL[s].querySelector('.res'); c.classList.toggle('live', !!v); if (!v) return; const small = { goesOn: () => goesOn(12), lost: () => parachute(13), none: () => octagon(12) };
  c.innerHTML = `${v.before ? `<span class="was">${small[v.before.outcome]()}<small>${WD.live.by[v.before.by]}</small></span><svg class="then" width="10" height="14" viewBox="0 0 10 14"><path d="M2 2l6 5-6 5" fill="none" stroke="#1f2a44" stroke-width="2.5" stroke-linecap="round"/></svg>` : ''}<span class="is">${RES_PIC[v.now.outcome]()}<span>${WD.results[v.now.outcome]}<small>${WD.live.by[v.now.by]}</small></span></span>`;
  c.dataset.o = v.now.outcome; c.classList.remove('in'); void c.offsetWidth; c.classList.add('in'); }
function drawLook(on = new Set()) { for (const s of SOCKETS) CELL[s].classList.toggle('look', on.has(s)); }
function drawBoard() { drawWires(); for (const s of SOCKETS) drawResult(s); drawLamps(); drawEnabled(); }
// the drill clock on top of the board
const clockEl = el('div', 'ad-clock'); clockEl.dataset.ad = 'clock'; clockEl.innerHTML = `<span class="inset"></span><span class="oct">${octagon(30)}</span><span class="txt"><b class="time"></b><span class="msg"></span></span>`; board.append(clockEl);
// between drills the clock shows, dimmed, where every drill starts (QUESTIONS.md)
function setClock(n, msg = '', oct = false) { clockEl.classList.toggle('idle', n === null); clockEl.querySelector('.time').textContent = clockText(n === null ? -32 : n); clockEl.querySelector('.msg').textContent = msg; clockEl.classList.toggle('stop', !!oct); }
function setInset(on) { clockEl.querySelector('.inset').innerHTML = on ? FLOP_INSET : ''; clockEl.classList.toggle('inset-on', !!on); }
// the live drill's bar under the drill clock: white, with a dark edge, and it runs empty from right to left
const barEl = el('div', 'ad-bar', '<i></i>'); barEl.dataset.ad = 'bar'; barEl.hidden = true; board.append(barEl);
// the spark that runs from a lit lamp straight to the post that the child pressed
const direct = document.createElementNS(SVGNS, 'svg'); direct.setAttribute('class', 'ad-wires ad-direct'); direct.setAttribute('width', BW); direct.setAttribute('height', BH); direct.setAttribute('viewBox', `0 0 ${BW} ${BH}`); direct.innerHTML = '<circle r="7" fill="#fff7c2" stroke="#1f2a44" stroke-width="2" style="display:none"/>'; board.append(direct);
// the lamp's card beside it
const card = el('div', 'ad-card'); card.dataset.ad = 'card'; card.hidden = true; board.append(card);
// Tick's sign over its head: white words with a thin dark edge, no box
const tickSign = el('div', 'ad-tell ad-ticksign'); tickSign.hidden = true; track(tickSign, () => { const q = scr(at4.tickTop()); return q ? [Math.min(q[0] + 40, view.clientWidth - 10), Math.min(q[1] + 110, view.clientHeight - 30)] : null; });

// the rail under the board: the button that puts all plugs back, and the main button in its own fixed place; the earlier drills above, by the clock
const rail = el('div', 'ad-rail'); layer.append(rail);
const resetB = el('button', 'btn ad-y ad-small'); resetB.type = 'button'; resetB.dataset.ad = 'reset'; resetB.dataset.pressOwn = ''; resetB.dataset.press = 'quiet'; resetB.textContent = WD.reset; resetB.hidden = true; rail.append(resetB);
const mainB = el('button', 'btn ad-y ad-main'); mainB.type = 'button'; mainB.dataset.ad = 'runall'; mainB.hidden = true; rail.append(mainB);
const chips = el('div', 'ad-chips'); chips.dataset.ad = 'chips'; layer.append(chips);
const strip = el('div', 'ad-strip'); strip.dataset.ad = 'strip'; strip.hidden = true; layer.append(strip);
document.addEventListener('pointerdown', (e) => { if (!strip.hidden && S.phase !== 'printing' && S.phase !== 'result' && !e.target.closest('.ad-strip, .ad-chip')) strip.hidden = true; }, true);
// everything over the picture is laid out in design pixels and scaled with the picture
function placeDesign(e, x, y) { const [px, py] = DS(x, y), k = dsk(); e.style.left = `${px}px`; e.style.top = `${py}px`; e.style.transform = `scale(${k})`; }
tickers.push(() => { placeDesign(board, FRAME.board.x, FRAME.board.y); placeDesign(rail, FRAME.board.x, 470); placeDesign(chips, 948, 4); placeDesign(strip, 342, 6); placeBubble();
  layer.classList.toggle('beach', VIEW.mode === 'beach'); });

// ---- bubbles: one at a time, Imani's to the left of her head, Tick's on the rail by Tick ----------------------------------------------------------
let bubbleEl = null;
function bubble(who, text, until = '') { bubbleOff(); const e = el('div', `ad-bubble ${who}`); e.dataset.ad = `bubble-${who}`; e.dataset.until = until; const n = el('span', 'who'); n.textContent = WD.who[who];
  e.append(n, document.createTextNode(text)); layer.append(e); speakable(e); bubbleEl = e; placeBubble(); return e; }
function bubbleOff() { if (bubbleEl) bubbleEl.remove(); bubbleEl = null; }
function placeBubble() { const e = bubbleEl; if (!e) return; const k = dsk(); e.style.transform = `scale(${k})`;
  // Imani's long opening words sit over the empty top of the board (nothing on it can be pressed while the pages show); her later words sit in the
  // sky between Flop's window and the drill clock, so that neither the window nor the small picture in the clock's corner is covered
  // (proud test, round 1, item A2: Tick's bubble stands with its foot 12 design pixels above the band, so that all its words show)
  const low = !e.classList.contains('wide') && !e.classList.contains('imani');
  const [x, y] = e.classList.contains('wide') ? DS(664, 4) : e.classList.contains('imani') ? DS(344, 2) : DS(760, 518); e.style.left = `${x}px`; e.style.top = `${low ? y - e.offsetHeight * k : y}px`; }

// ---- "Pause": a small still yellow button at the left end of the band while a drill runs --------------------------------------------------------------
const PAUSE_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.6" height="12" rx="1" fill="currentColor"/><rect x="9.4" y="2" width="3.6" height="12" rx="1" fill="currentColor"/></svg>';
const PLAY_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2 L14 8 L4 14 Z" fill="currentColor"/></svg>';
const pauseB = btn('', 'ad-pause', () => setPaused(!PAUSE.on)); pauseB.dataset.pressOwn = ''; pauseB.dataset.press = 'quiet'; pauseB.dataset.ad = 'pause'; pauseB.type = 'button';
function drawPause() { pauseB.innerHTML = `${PAUSE.on ? PLAY_SVG : PAUSE_SVG}<span>${PAUSE.on ? WD.play : WD.pause}</span>`; pauseB.classList.toggle('paused', PAUSE.on); }
function setPaused(v) { PAUSE.on = !!v; drawPause(); amb('wind', PAUSE.on ? 0.0001 : 0.035, 0.1); document.body.classList.toggle('ad-paused', PAUSE.on); if (S.bar) { drawLamps(); drawEnabled(); } }
drawPause();
tickers.push(() => { const tray = document.getElementById('tray'), want = S.running || !!S.bar || PAUSE.on; if (want && !pauseB.isConnected) tray.prepend(pauseB); else if (!want && pauseB.isConnected) pauseB.remove(); });

// ---- which things can be pressed now, and which press is the next one (BRIEF.md, "Where the words wait, and which press is the next one") --------------
const canWire = () => (S.phase === 'wiring' || S.phase === 'plug') && !S.running;
const canDrill = () => (S.phase === 'first' || S.phase === 'wiring') && !S.running && !S.held;
const barOpen = () => !!S.bar && !PAUSE.on;   // a live alarm waits for its answer: the lit lamp and the four posts can be pressed
const canLook = (t) => (S.phase === 'wiring' && !S.running && !S.held) || (barOpen() && t === S.lit);
function drawLamps() { for (const t of TR) { LAMP[t].classList.toggle('lit', S.cardOpen === t || S.lit === t); LAMP[t].classList.toggle('pressable', S.phase === 'wiring'); LAMP[t].classList.toggle('blink', !!S.bar && S.lit === t); } }
function drawEnabled() {
  for (const s of SOCKETS) { const d = CELL[s].querySelector('.ad-disc'); d.disabled = !(canDrill() || canAgain(s)); PLUG[s].disabled = !canWire(); PLUG[s].classList.toggle('pressable', S.phase === 'wiring' || S.phase === 'plug'); }
  for (const t of TR) LAMP[t].disabled = !canLook(t);
  for (const p of Object.values(POSTS)) p.classList.toggle('ask', barOpen());
  resetB.hidden = !(S.phase === 'wiring' && SOCKETS.some((s) => S.wiring[s] !== 'carryOn')); resetB.disabled = S.running || !!S.held;
  mainB.disabled = S.running || !!S.held; board.classList.toggle('holding', !!S.held); updateNext(); }
function updateNext() { let pick = null;
  if (S.running || S.held || ['pages', 'held', 'plug', 'printing', 'end', 'full', 'live', 'live-done'].includes(S.phase)) pick = null;
  else if (S.phase === 'first') pick = CELL['hatch.pad'].querySelector('.ad-disc');
  else if (S.phase === 'wiring') { const u = SOCKETS.find((s) => S.undrilled.has(s)); if (u) pick = CELL[u].querySelector('.ad-disc');
    else { const t = TR.find((x) => !S.looked.has(x)); pick = t ? LAMP[t] : (S.offered && !mainB.hidden ? mainB : null); } }
  else if (S.phase === 'result') pick = SOCKETS.some((s) => S.results[s] === 'none') ? mainB : null;   // otherwise "Finish" in the band, which the kit picks
  for (const e of [...Object.values(CELL).map((c) => c.querySelector('.ad-disc')), ...Object.values(LAMP), mainB, resetB, ...Object.values(PLUG)]) e.classList.toggle('next', e === pick && !e.hidden && !e.disabled); }

// ---- looking at the troubles (step 3) -------------------------------------------------------------------------------------------------------------
function lookAt(t) { if (!canLook(t)) return; if (S.bar) S.bar.looked = true; sfx('beep'); S.cardOpen = t; S.looked.add(t);
  card.innerHTML = `<b>${WD.lamps[t]}</b><span>${WD.cards[t]}</span>`; card.style.top = `${ROW_Y(TR.indexOf(t)) - 4}px`; card.hidden = false; speakable(card); drawLamps(); drawEnabled();
  if (S.looked.size === 3) found(DISCOVERIES, 'abort.triggers', { at: centreOf(LAMP[t]) }); }
function closeCard() { if (S.cardOpen === null) return; S.cardOpen = null; card.hidden = true; drawLamps(); }
document.addEventListener('pointerdown', (e) => { if (S.cardOpen !== null && !S.bar && !e.target.closest('.ad-lamp, .ad-card')) closeCard(); }, true);

// ---- wiring (step 4): drag a plug to a post, or click a plug and then a post -----------------------------------------------------------------------------
let pend = null;
function boardXY(cx, cy) { const r = board.getBoundingClientRect(), k = dsk(); return [(cx - r.left) / k, (cy - r.top) / k]; }
function pickUp(s, cx, cy, click) { S.held = { sock: s, click, from: S.wiring[s], fresh: click }; S.touched = true; holdXY = boardXY(cx, cy); sfx('pock'); closeCard(); drawWires(); drawEnabled(); }
function putDown(post) { const h = S.held; if (!h) return; S.held = null; holdXY = null; const s = h.sock;
  if (post && post !== S.wiring[s]) { S.wiring[s] = post; C.decisions++; sfx('plug'); if (S.results[s]) S.movedAfterDrill = true; delete S.results[s]; S.undrilled.add(s); drawResult(s); drawLook(new Set()); }
  else if (post) sfx('plug');
  else { sfx('pock'); once(WD.miss); }
  drawWires(); drawEnabled(); }
for (const s of SOCKETS) { const p = PLUG[s];
  p.addEventListener('pointerdown', (e) => { if (!canWire()) return; e.preventDefault(); e.stopPropagation(); if (S.held) { if (S.held.sock === s) putDown(S.held.from); return; }
    pend = { x: e.clientX, y: e.clientY, drag: false, s }; pickUp(s, e.clientX, e.clientY, false);
    const up = (ev) => { document.removeEventListener('pointerup', up, true); const q = pend; pend = null; if (!S.held) return;
      if (q && q.drag) { ev.stopPropagation(); dropAt(ev.clientX, ev.clientY); } else { S.held.click = true; S.held.fresh = true; } };
    document.addEventListener('pointerup', up, true); }); }
document.addEventListener('pointermove', (e) => { if (!S.held || document.querySelector('.ins-ghost')) return; holdXY = boardXY(e.clientX, e.clientY); if (pend && !pend.drag && Math.hypot(e.clientX - pend.x, e.clientY - pend.y) > 6) pend.drag = true; drawWires(); }, true);
document.addEventListener('click', (e) => { if (!S.held || !S.held.click) return; if (S.held.fresh) { S.held.fresh = false; return; } if (e.target.closest('.press-corner, .band')) return;
  e.stopPropagation(); e.preventDefault(); dropAt(e.clientX, e.clientY); }, true);
function dropAt(x, y) { const hits = document.elementsFromPoint(x, y); const post = hits.map((h) => h.closest && h.closest('.ad-post')).find(Boolean);
  const onPlug = hits.map((h) => h.closest && h.closest('.ad-plug')).find(Boolean);
  if (post) putDown(post.dataset.post); else if (onPlug && S.held && onPlug.dataset.sock === S.held.sock) putDown(S.held.from); else putDown(null); }
resetB.addEventListener('click', (e) => { e.stopPropagation(); if (S.running || S.held) return; sfx('pock');
  for (const s of SOCKETS) if (S.wiring[s] !== 'carryOn') { S.wiring[s] = 'carryOn'; if (S.results[s]) S.movedAfterDrill = true; delete S.results[s]; S.undrilled.add(s); drawResult(s); }
  setTimeout(() => sfx('plug'), 160); drawWires(); drawEnabled(); });

// ---- the people's movements in a drill ------------------------------------------------------------------------------------------------------------
let camLook0 = null;
const hatchPt = () => wpos(K.hatch);
async function shake(p) { const h = new THREE.Vector3(); p.head.getWorldPosition(h); const keep = p.lookAt;
  for (const dx of [1, -1, 1]) { p.look([h.x + dx * 3, h.y, h.z + 2]); await pwait(0.16); } p.look(keep); }
function dummies(k) { flop.flop(k); flump.flop(k); }
async function propUp() { tomas.lean(0.6); tomas.pose('hold'); await pwait(0.25); dummies(0.15); sfx('flop'); await pwait(0.2); tomas.lean(0); tomas.pose('stick'); }

// ---- one drill: the start, the trouble, the response and the result (BRIEF.md, "How a drill looks") ------------------------------------------------------
// short: the full drill's form of about two seconds. Every wait runs on the picture's tick, so "Pause" stops it where it is.
async function runDrill(s, { short = false } = {}) {
  const [t, w] = s.split('.'), resp = S.wiring[s], out = outcomeOf(t, w, resp);
  if (!short) await breath({ sec: 0.4 });   // (engagement round) the held breath before a test
  const spark = WIRE[s].sp, path = WIRE[s].a; S.once = [w === 'pad' ? WD.drillPad : WD.drillAir]; florence(); setInset(false); S.lit = null; drawLamps(); for (const p of Object.values(POSTS)) p.classList.remove('lit');
  // the start: the clock runs to its moment; after lift-off a soft rumble and a shake stand for a pretend lift-off
  const from = w === 'pad' ? -32 : -1, to = w === 'pad' ? -30 : 5;
  if (!short) { dummies(0.15); let shown = null, lifted = false;
    await ptw(2.0, (q) => { const n = Math.round(from + (to - from) * q); if (n !== shown) { shown = n; setClock(n); if (n !== from) sfx('beep'); }
      if (w === 'air' && n >= 0 && !lifted) { lifted = true; sfx('rumble'); tickSign.textContent = WD.liftOff; tickSign.hidden = false; }
      if (w === 'air') liftShake(n >= 0 ? Math.min(1, 0.4 + q) : 0); });
  } else { setClock(to); if (w === 'air') { tickSign.textContent = WD.liftOff; tickSign.hidden = false; liftShake(0.7); } else { tickSign.hidden = true; liftShake(0); } }
  // the trouble lamp lights with the two-note chime, and a spark runs along the wire from the socket to its post
  S.lit = t; drawLamps(); sfx('chime'); await pwait(short ? 0.15 : 0.45); sfx('spark');
  const L = path.getTotalLength(); spark.style.display = '';
  await ptw(short ? 0.3 : 0.55, (q) => { const p = path.getPointAtLength(L * q); spark.setAttribute('cx', p.x); spark.setAttribute('cy', p.y); });
  spark.style.display = 'none'; POSTS[resp].classList.add('lit');
  await respond(t, w, resp, to, short); zara.look(camLook0); imani.look(camLook0);
  // the result picture under the socket
  S.results[s] = out; S.undrilled.delete(s); drawResult(s); if (out === 'goesOn') sfx('note'); S.once = [];
  return { trouble: t, moment: w, response: resp, outcome: out }; }
// what Kestrel and its people do for one answer, from the drill clock's figure `to`; the live drill plays the same (short) form
async function respond(t, w, resp, to, short) { const out = outcomeOf(t, w, resp), why = reasonOf(t, w, resp);
  let n = to; const runOn = (sec) => { const n0 = n; return ptw(sec, (q, tt) => { const m = n0 + Math.floor(tt); if (m !== n) { n = m; setClock(m); } }); };
  const stop = async (msg) => { liftShake(0); setClock(n, msg, true); dummies(1); sfx('fall'); sfx('flop'); await shake(imani); };
  const sec = short ? 0.5 : 1;
  if (resp === 'escape') { S.once = [WD.drillEscape]; florence(); await escapeRun(short); }
  else if (resp === 'carryOn') { await runOn(2 * sec); await stop(WD.why[why]); }
  else if (resp === 'hold' && w === 'pad') { sfx('clunk'); setClock(n, WD.holding, true);
    if (t === 'hatch') { tomas.pose('point'); tomas.lean(0.7); tomas.look(hatchPt()); await pwait(0.8 * sec); tomas.lean(0.2); call(tomas, 'nod'); await pwait(0.7 * sec); tomas.pose('stick'); tomas.lean(0); tomas.look(null); }
    else { imani.pose('clip'); imani.look(wpos(imani.root, 1.0 * imani.root.scale.y)); await pwait(0.5 * sec); call(imani, 'nod'); await pwait(0.9 * sec); imani.pose('stand'); imani.look(camLook0); }
    setClock(n); sfx('beep'); await runOn(0.6 * sec); }
  else if (resp === 'hold') { setClock(n, '', true); sfx('clunk'); await pwait(0.35 * sec); setClock(n, ''); await runOn(1.4 * sec); await stop(WD.why[why]); }
  else if (resp === 'pilot' && out === 'goesOn') { zara.pose('stick'); sfx('clack');
    if (t === 'hatch') { zara.pose('point'); zara.look(hatchPt()); await pwait(0.5 * sec); zara.pose('stick'); }
    await ptw(1.6 * sec, (q) => { zara.lean(Math.sin(q * Math.PI * 3) * 0.6); }); zara.lean(0); zara.pose('hold'); }
  else if (resp === 'pilot' && w === 'pad') { zara.pose('stick'); zara.look(wpos(zara.root, 0.6)); sfx('clack'); await pwait(0.5 * sec); zara.look(wpos(imani.head)); await pwait(0.4 * sec);
    zara.pose('pocket'); zara.lean(-0.3); await pwait(0.4 * sec); zara.lean(0); await runOn(0.8 * sec); await stop(WD.why[why]); zara.pose('hold'); }
  else { zara.pose('stick'); sfx('clack'); await ptw(0.9 * sec, (q) => zara.lean(-q * 0.7)); await pwait(0.4 * sec); zara.lean(0); await stop(WD.why[why]); zara.pose('hold'); }
  liftShake(0); tickSign.hidden = true; }

// the escape: in full the first time any drill is run with Escape (9 seconds, with the cut to the beach and back), then the short form of 3 seconds
async function escapeRun(short) {
  const full = !S.escSeen; S.escSeen = true; const total = full ? 9 : 3, dur = full ? 9 : short ? 1.4 : 3; const fired = new Set();
  const at = (k, f, name) => { if (!fired.has(name) && k >= f) { fired.add(name); return true; } return false; };
  const up = at4.capsule().toArray(); imani.look(up); zara.look(up); tomas.look(up);
  await ptw(dur, (q) => { const tt = q * total; escapeAt(tt, !full);
    if (at(tt, 0, 'whoosh')) { sfx('whoosh'); if (B.gulls) B.gulls.lift(4); } if (at(tt, 0.2, 'pop')) sfx('pop');
    if (full) { if (at(tt, 3.3, 'flap')) sfx('flap'); if (at(tt, 6.25, 'splash')) sfx('splash'); if (at(tt, 7.4, 'crane')) sfx('clunk'); }
    else if (at(tt, 1.0, 'crane')) sfx('clunk'); });
  escapeEnd(); tomas.look(null); setInset(true); return full; }

// a single drill, run from its disc (step 5)
async function runOne(s) {
  if (!canDrill()) return; closeCard(); if (bubbleEl) bubbleOff();
  const wasFirst = S.phase === 'first'; S.running = true; layer.dataset.adBusy = ''; const escFirst = S.wiring[s] === 'escape' && !S.escSeen;
  setStep(wasFirst ? 'first-drill' : escFirst ? 'escape' : 'drill'); drawEnabled(); S.once = []; florence();
  const d = await runDrill(s); S.drills.push(d); S.ranAt[d.moment] = true;
  S.running = false; delete layer.dataset.adBusy;
  if (wasFirst) { S.phase = 'held'; setStep('stopped'); drawEnabled(); await H(WD.stopped); await plugPage(); return; }
  // what Florence says: the outcome and its reason; the escape's first time, Imani's bubble too; and, once, that the moment matters
  const said = d.response === 'escape' ? WD.said.escape : WD.said[`${s}.${d.response}`] || WD.said[`${d.moment}.${d.response}`];
  const lines = [said]; const other = `${d.trouble}.${d.moment === 'pad' ? 'air' : 'pad'}`;
  if (S.results[other] && !S.ranBoth.has(d.trouble)) { S.ranBoth.add(d.trouble);
    if (!S.momentSaid) { S.momentSaid = true; lines.push(WD.moment); } }
  if (escFirst) { bubble('imani', WD.escapeImani, 'click'); call(imani, 'nod'); }
  setStep(escFirst ? 'escaped' : 'drilled');
  // the full drill is offered after three drills with at least one at each moment (step 9)
  if (!S.offered && S.drills.length >= 3 && S.ranAt.pad && S.ranAt.air) { S.offered = true; mainB.textContent = WD.runAll; mainB.dataset.ad = 'runall'; mainB.hidden = false; S.line = [WD.offer]; if (lines.length < 2) lines.push(WD.offer); }
  once(lines); drawEnabled(); }

// ---- the page for the plug (step 2) --------------------------------------------------------------------------------------------------------------------
async function plugPage() {
  S.phase = 'plug'; setStep('plug'); S.touched = false; for (const s of SOCKETS) PLUG[s].dataset.instructTry = ''; for (const r of RESPONSES) POSTS[r].dataset.instructTry = ''; drawEnabled();
  const P = [{ say: [WD.plug], show() { setStep('plug'); point(SOCKETS.map((s) => PLUG[s]), { pad: 6 }); },
    tryIt: { ready: () => S.touched, showMe: async () => { const s = 'hatch.pad', home = S.wiring[s];
      await ghost([{ at: () => centreOf(PLUG[s]), press: true, then: () => { const c = centreOf(PLUG[s]); pickUp(s, c.x, c.y, true); S.held.fresh = false; S.touched = false; } },
        { at: () => { const r = POSTS[home].getBoundingClientRect(); return { x: r.left + r.width * 0.7, y: r.top + r.height / 2 }; }, ms: 1100, press: true, then: () => { putDown(home); S.touched = false; } }]); } } }];
  await pages(P, { say: says, tray: setTray, button: btn }); point(null);
  if (S.held) putDown(S.held.from);
  for (const s of SOCKETS) delete PLUG[s].dataset.instructTry; for (const r of RESPONSES) delete POSTS[r].dataset.instructTry;
  wiring(); }
// the drawn pointer of "Show me": while it carries the plug, the wire follows it
tickers.push(() => { if (!S.held || !S.held.click) return; const g = document.querySelector('.ins-ghost'); if (!g) return;
  const r = g.getBoundingClientRect(); holdXY = boardXY(r.left + 2, r.top + 2); drawWires(); });

// ---- wiring, looking and drilling until the child runs the full drill (steps 3 to 9) --------------------------------------------------------------------
let mainWait = null;
mainB.addEventListener('click', (e) => { e.stopPropagation(); if (mainB.disabled || S.running || S.held) return; const f = mainWait; mainWait = null; if (f) f(mainB.dataset.ad); });
function wiring() { S.phase = 'wiring'; setStep('wiring'); drawLook(new Set()); strip.hidden = true;
  if (S.fulls.length) { mainB.textContent = WD.runAll; mainB.dataset.ad = 'runall'; mainB.hidden = false; S.offered = true; florence([WD.offer]); }
  else florence([S.offered ? WD.offer : WD.lampsFirst]);
  drawEnabled(); }
async function play() {
  for (;;) {
    await new Promise((res) => { mainWait = res; });
    C.decisions++; await fullDrill();
    let r = await result(); if (r === 'live') r = await liveDrill(); if (r === 'finish') break;
    S.fast = 2; wiring(); }
  await end(); }

// ---- the full drill (step 10) and its result (step 11) ---------------------------------------------------------------------------------------------
async function fullDrill() {
  S.phase = 'full'; S.running = true; layer.dataset.adBusy = ''; setStep('full-drill'); closeCard(); bubbleOff(); mainB.hidden = true; resetB.hidden = true; drawLook(new Set()); strip.hidden = true;
  for (const s of SOCKETS) { delete S.results[s]; drawResult(s); } drawEnabled(); S.once = []; florence();
  await breath({ sec: 0.4 }); imani.pose('point'); sfx('whistle'); await pwait(0.6); imani.pose('stand');
  for (const s of SOCKETS) { const d = await runDrill(s, { short: true }); S.drills.push(d); await pwait(0.2); if (flop.flopK > 0.5) await propUp(); else dummies(0.15); }
  setClock(null); for (const p of Object.values(POSTS)) p.classList.remove('lit'); S.lit = null; drawLamps(); S.undrilled.clear();
  S.running = false; delete layer.dataset.adBusy; }
function stripHTML(f, withMark) { const [a, b2] = WD.strip(f.safe, f.kept);
  return `<div class="mini">${miniBoard(f.results, f.wiring, SOCKETS, 56, 42)}</div><div class="lines"><p>${a}${withMark ? ` <i class="mark ${f.mark}">${MARK[f.mark]}</i>` : ''}</p><p>${b2}</p></div>`; }
async function result() {
  S.phase = 'printing'; setStep('result'); drawEnabled(); const v = SOCKETS.map((s) => S.results[s]), safe = v.filter((o) => o && o !== 'none').length, kept = v.filter((o) => o === 'goesOn').length;
  const f = { safe, kept, mark: safe === 6 ? 'g' : safe >= 4 ? 'f' : 'p', results: { ...S.results }, wiring: { ...S.wiring } }; S.fulls.push(f);
  if (!S.first) S.first = { safe, kept };
  // the strip prints from the drill clock, and Imani reads it
  strip.innerHTML = stripHTML(f, false); strip.hidden = false; strip.classList.remove('printing'); void strip.offsetWidth; strip.classList.add('printing'); sfx('ratchet'); imani.pose('clip');
  await pwait(1.4); call(imani, 'nod');
  const none = SOCKETS.filter((s) => S.results[s] === 'none'); const extra = none.length === 1 ? WD.noneOne : none.length > 1 ? WD.noneMany(none.length) : kept >= 5 ? WD.best : WD.gentler;
  // (item A3: the strip's two lines are shown in the strip only; the band keeps one sentence and never grows)
  S.once = []; florence([extra]); drawLook(new Set(none)); await pwait(1.2);
  // the mark comes last, for safety only
  strip.innerHTML = stripHTML(f, true); speakable(strip); sfx(f.mark === 'g' ? 'ding' : 'note'); if (f.mark === 'g') { music({ mood: 'bright' }); after(6, () => music({ mood: null })); } imani.pose('stand');
  addChip(); writeRecord();
  if (safe === 6 && S.movedAfterDrill) found(DISCOVERIES, 'abort.safest', { at: centreOf(board) });
  S.phase = 'result'; setStep('result-done');
  return new Promise((resolve) => {
    // until the live drill has been run once in this visit, the way on leads to it
    const on = S.liveRun ? 'finish' : 'live-go', fin = btn(S.liveRun ? WD.finish : WD.live.go, 'sun', () => { setTray([]); mainWait = null; resolve(S.liveRun ? 'finish' : 'live'); }); fin.type = 'button'; fin.dataset.ad = on; setTray([fin]);
    mainB.textContent = WD.change; mainB.dataset.ad = 'change'; mainB.hidden = false; drawEnabled();
    mainWait = () => { setTray([]); strip.hidden = true; resolve('change'); }; }); }
// earlier full drills stay listed and can be shown again without running (the first and the latest two; QUESTIONS.md)
function addChip() { chips.innerHTML = ''; const list = S.fulls.map((f, i) => [f, i]); const show = list.length <= 3 ? list : [list[0], ...list.slice(-2)];
  for (const [f, i] of show) { const b = el('button', 'ad-chip'); b.type = 'button'; b.dataset.ad = `chip-${i + 1}`; b.dataset.pressOwn = ''; b.dataset.press = 'quiet';
    b.innerHTML = `${miniBoard(f.results, f.wiring, SOCKETS, 30, 22)}<span><b>${WD.drillNames[i] || WD.drillNames[WD.drillNames.length - 1]}</b><small>${WD.chipSafe(f.safe)}</small><small>${WD.chipKept(f.kept)}</small></span>`;
    b.addEventListener('click', (e) => { e.stopPropagation(); if (S.running) return; strip.innerHTML = stripHTML(f, true); strip.hidden = false; speakable(strip); strip.classList.remove('printing'); sfx('note'); }); chips.append(b); } }

// ---- the live drill (../../game/PART-2-PLAN.md section 5; BRIEF.md, "The live drill") -------------------------------------------------------------------
// Three alarms come without warning, each with a shorter clock. The child answers with a post, or the board answers with the child's own plug.
const ALARMS = [{ s: 'hatch.pad', clock: -40, sec: 20 }, { s: 'compass.pad', clock: -8, sec: 14 }, { s: 'pressure.air', clock: 5, sec: 8 }];
const canAgain = (s) => S.phase === 'live-done' && !S.running && !S.bar && ALARMS.some((a) => a.s === s);
const saidFor = (s, resp) => (resp === 'escape' ? WD.said.escape : WD.said[`${s}.${resp}`] || WD.said[`${s.split('.')[1]}.${resp}`]);
function dress(on) { board.classList.toggle('live', on); chips.hidden = on; const used = ALARMS.map((a) => a.s); for (const s of SOCKETS) { const dim = on && !used.includes(s); CELL[s].classList.toggle('dim', dim); CELL[s].classList.toggle('bright', on && !dim); PLUG[s].classList.toggle('dim', dim); WIRE[s].g.style.opacity = dim ? '.4' : ''; } }
// the bar: it runs on the picture's own tick at its own time (never the quicker form of a second try), and waits for "Pause" and for an instruction page
function runBar(a) { return new Promise((res) => { const fill = barEl.querySelector('i'), B2 = S.bar = { s: a.s, sec: a.sec, t: 0, looked: false, done: null }; barEl.hidden = false; fill.style.width = '100%';
  const fn = (_, dt) => { if (document.body.dataset.instruct) return; B2.t += dt * SPEED; fill.style.width = `${Math.max(0, 100 * (1 - B2.t / B2.sec))}%`; barEl.classList.toggle('low', B2.t / B2.sec > 0.7); if (B2.t >= B2.sec) B2.done({ by: 'board', resp: S.wiring[a.s] }); };
  B2.done = (r) => { const i = tickers.indexOf(fn); if (i < 0) return; tickers.splice(i, 1); S.bar = null; barEl.hidden = true; barEl.classList.remove('low'); closeCard(); res({ ...r, looked: B2.looked }); }; tickers.push(fn); }); }
async function alarm(a) { const [t, w] = a.s.split('.'); setInset(false); for (const p of Object.values(POSTS)) p.classList.remove('lit'); layer.dataset.adBusy = '';
  setStep(`alarm-${ALARMS.indexOf(a) + 1}`); CELL[a.s].classList.add('now'); setClock(a.clock); S.lit = t; sfx('chime'); beacon.on(true); const wait = runBar(a); drawLamps(); drawEnabled();
  const ans = await wait, out = outcomeOf(t, w, ans.resp); S.running = true; S.once = []; drawLamps(); drawEnabled(); sfx('spark');
  if (ans.by === 'hand') { C.decisions++; const c = direct.firstElementChild, y0 = ROW_Y(TR.indexOf(t)) + 34, y1 = POST_Y(RESPONSES.indexOf(ans.resp)) + 36; c.style.display = ''; await ptw(0.45, (q) => { c.setAttribute('cx', 54 + (POST_X + 8 - 54) * q); c.setAttribute('cy', y0 + (y1 - y0) * q); }); c.style.display = 'none'; }
  else { const sp = WIRE[a.s].sp, path = WIRE[a.s].a, L = path.getTotalLength(); sp.style.display = ''; await ptw(0.45, (q) => { const p = path.getPointAtLength(L * q); sp.setAttribute('cx', p.x); sp.setAttribute('cy', p.y); }); sp.style.display = 'none'; }
  POSTS[ans.resp].classList.add('lit'); const line = S.line; S.line = []; await respond(t, w, ans.resp, a.clock, true); S.line = line; S.once = []; zara.look(camLook0); imani.look(camLook0); beacon.on(false);
  const now = { by: ans.by, looked: ans.looked, response: ans.resp, outcome: out }, had = S.live.res[a.s]; S.live.res[a.s] = { now, before: had ? had.now : null }; drawLive(a.s); if (out === 'goesOn') sfx('note');
  (S.live.by[a.s] = S.live.by[a.s] || new Set()).add(ans.by); if (S.live.by[a.s].size === 2) found(DISCOVERIES, 'abort.timing', { at: centreOf(CELL[a.s]) });
  if (flop.flopK > 0.5) propUp(); else dummies(0.15);
  S.running = false; S.lit = null; drawLamps(); drawEnabled(); setStep(`answered-${ALARMS.indexOf(a) + 1}`);
  await H([...(ans.by === 'board' ? [WD.live.timeout] : []), saidFor(a.s, ans.resp)]); delete layer.dataset.adBusy; setClock(null); CELL[a.s].classList.remove('now'); setInset(false); POSTS[ans.resp].classList.remove('lit'); return now; }
// Florence's one sentence, or her three, made from the latest result of each alarm
function liveSays() { const v = ALARMS.map((a) => S.live.res[a.s].now); const best = ['goesOn', 'goesOn', 'lost'].every((o, i) => v[i].outcome === o) && v.some((x) => x.looked && x.by === 'hand');
  return best ? [WD.live.best] : [[...v.map((x, i) => WD.live.other[x.outcome](i + 1)), WD.live.otherEnd].join(' ')]; }
async function liveDrill() {
  S.phase = 'live'; strip.hidden = true; mainB.hidden = true; S.once = []; drawLook(new Set()); S.live = { res: {}, by: {} };
  for (const s of SOCKETS) { delete S.results[s]; drawResult(s); } dress(true); drawEnabled(); setClock(null); setStep('live');
  bubble('imani', WD.live.imani); call(imani, 'nod'); await H([WD.live.say]); bubbleOff();
  S.line = [WD.live.say]; const first = [];
  for (const a of ALARMS) { florence(); await pwait(2 / S.fast); const r = await alarm(a); const [t, w] = a.s.split('.'); first.push({ trouble: trRec[t], when: w, by: r.by, looked: r.looked, response: toRec[r.response], outcome: r.outcome }); }
  S.liveRun = true; S.liveRec = { answers: first, tries: 1 }; writeRecord();
  await H(liveSays()); return liveDone([WD.live.again]); }
let liveEnd = null;
// the result of the live drill: any alarm can be run again, the board can be changed, or the level is finished
function liveDone(line) { S.phase = 'live-done'; setStep('live-done'); florence(line); mainB.textContent = WD.change; mainB.dataset.ad = 'change'; mainB.hidden = false; drawEnabled();
  return new Promise((resolve) => { const leave = (r) => { setTray([]); mainWait = null; mainB.hidden = true; for (const a of ALARMS) CELL[a.s].querySelector('.res').classList.remove('live'); S.live = null; dress(false);
      S.results = { ...S.fulls[S.fulls.length - 1].results }; for (const s of SOCKETS) drawResult(s); resolve(r); };   // the live results go, and the board shows the latest full drill again
    liveEnd = leave; liveTray(); }); }
function liveTray() { const fin = btn(WD.finish, 'sun', () => liveEnd('finish')); fin.type = 'button'; fin.dataset.ad = 'finish'; setTray([fin]); mainWait = () => liveEnd('change'); }
async function liveAgain(s) { if (!canAgain(s)) return; S.phase = 'live'; setTray([]); mainB.hidden = true; mainWait = null; S.once = []; S.line = [WD.live.say]; florence(); await alarm(ALARMS.find((a) => a.s === s));
  S.phase = 'live-done'; setStep('live-done'); florence(liveSays()); mainB.hidden = false; drawEnabled(); liveTray(); }

// ---- the end (step 14) ----------------------------------------------------------------------------------------------------------------------------------
const badge = el('div', 'ad-badge'); badge.innerHTML = BADGE_SVG; badge.hidden = true; layer.append(badge);
async function end() {
  S.phase = 'end'; setStep('end'); setTray([]); mainB.hidden = true; resetB.hidden = true; strip.hidden = true; drawLook(new Set()); drawEnabled(); says([' ']);
  // Tomas lifts Flop and Flump out and sits them against the rail, where they flop over
  tomas.pose('hold'); tomas.lean(0.6); await pwait(0.5); sfx('flop'); dummies(1); tomas.lean(0); tomas.pose('stand'); await pwait(0.4);
  // Imani paints a small parachute badge on a card for the Evidence Wall
  imani.pose('clip'); badge.hidden = false; const from = scr(at4.imaniHead()) || DS(606, 140), to = DS(470, 260);
  const place = (q) => { badge.style.left = `${from[0] + (to[0] - from[0]) * q}px`; badge.style.top = `${from[1] + 120 + (to[1] - from[1] - 120) * q - Math.sin(q * Math.PI) * 50}px`; badge.style.transform = `translate(-50%, -50%) scale(${dsk() * (0.6 + 0.4 * q)})`; };
  place(0); await pwait(0.6); await ptw(1.1, (q) => place(easeIO(q))); sfx('ding'); imani.pose('stand');
  B.setFlags(5, B.colour); writeRecord(); try { parent.postMessage({ rocketBase: 'end', part: 'abort' }, '*'); } catch (e) { /* alone */ }
  bubble('imani', WD.endImani); sfx('tune'); says([WD.end]);
  const b = btn(NEXT_WORDS || WD.playAgain, 'sun', () => { if (NEXT_WORDS) { try { parent.postMessage({ rocketBase: 'next', part: 'abort' }, '*'); } catch (e) { /* alone */ } } else location.href = location.pathname + (QS.get('speed') ? `?speed=${QS.get('speed')}` : ''); });
  b.type = 'button'; b.dataset.ad = 'end'; setTray([b]); }

// ---- the two opening pages and the start of play (step 1) ----------------------------------------------------------------------------------------------
const headRing = (fn, r) => () => { const q = scr(fn()); if (!q) return null; const v = view.getBoundingClientRect(); return { x: v.left + q[0], y: v.top + q[1], r: r * dsk() }; };
let ringT = 0;
const PAGES = [
  { say: [WD.told1], show() { setStep('told-1'); const me = ++ringT;
      const say = () => { if (me !== ringT) return; if (document.querySelector('.press-title:not(.gone)')) { setTimeout(say, 200); return; } bubble('imani', WD.told1Imani).classList.add('wide'); placeBubble(); };
      say(); point([headRing(at4.flop, 50), headRing(at4.flump, 50)]); }, hide() { ++ringT; bubbleOff(); } },
  { say: [WD.told2], show() { setStep('told-2'); const me = ++ringT; const seq = [Object.values(LAMP), [...board.querySelectorAll('.ad-head')], Object.values(POSTS)]; let i = 0;
      const next = () => { if (me !== ringT) return; point(seq[i % seq.length], { pad: 6 }); i++; setTimeout(next, 1800); }; next(); }, hide() { ++ringT; } },
];
async function told(from = 0) {
  S.phase = 'pages'; tomas.pose('stick'); setTimeout(() => { tomas.pose('point'); call(tomas, 'nod'); call(flump, 'poke'); setTimeout(() => tomas.pose('stick'), 900); }, 900);
  const ip = wpos(imani.head); imani.look([ip[0] + 6, ip[1], ip[2] - 8]); setTimeout(() => imani.look(camLook0), 1500);
  const run = pages(PAGES, { say: says, tray: setTray, button: btn, seen: 'rocketbase.abort.told' });
  for (let i = 0; i < from; i++) { const b = document.querySelector('[data-instruct="next"]'); if (b) b.click(); }
  await run; point(null); bubbleOff(); C.nexts = Math.max(0, C.nexts - from); }
function playBegins() { S.phase = 'first'; setStep('board'); try { tick.print(['']); tick.eyes('teal'); } catch (e) { /* Tick may not print here */ } sfx('ratchet');
  bubble('tick', WD.tickPlan); florence([WD.first]); drawEnabled(); }

// ---- where a press goes, for the play script (it presses with the mouse; here it only finds things) ---------------------------------------------
function targets() { const r = (e) => { if (!e || !e.isConnected || e.hidden) return null; const b = e.getBoundingClientRect(); return b.width ? [Math.round(b.left + b.width / 2), Math.round(b.top + b.height / 2)] : null; };
  const out = {}; for (const e of document.querySelectorAll('[data-ad], [data-instruct]')) { const k = e.dataset.ad || `instruct-${e.dataset.instruct}`; const p = r(e); if (p) out[k] = p; } return out; }

// ---- the order of the level, and ready-made states for ?at= (the brief's names); nothing is written to the device from them ---------------------------
const ORDER = ['told-1', 'told-2', 'board', 'first-drill', 'stopped', 'plug', 'lamps', 'wiring', 'escape', 'beach', 'full-drill', 'result', 'live', 'alarm', 'live-result', 'end'];
const BEST = { 'hatch.pad': 'hold', 'compass.pad': 'hold', 'pressure.pad': 'hold', 'hatch.air': 'pilot', 'compass.air': 'pilot', 'pressure.air': 'escape' };
function ready({ wiringTo = null, drilled = false, looked = 0 } = {}) { if (wiringTo) S.wiring = { ...wiringTo }; S.offered = drilled; S.ranAt = { pad: drilled, air: drilled };
  for (const t of TR.slice(0, looked)) S.looked.add(t); if (drilled) { for (const s of SOCKETS) { const [t, w] = s.split('.'); S.results[s] = outcomeOf(t, w, S.wiring[s]); S.drills.push({ trouble: t, moment: w, response: S.wiring[s], outcome: S.results[s] }); } } drawBoard(); }
async function main() {
  go(); glass(DISCOVERIES); camLook0 = imani.lookAt; setClock(null); drawBoard();
  const at = ORDER.includes(AT) ? AT : '', i = at ? ORDER.indexOf(at) : 0;
  if (!at || i <= 1) { showTitle(view, 'Rocket Base', 'Abort Drill', 3000); await pwait(0.4); await told(i); }
  if (!at || i <= 3) { playBegins(); if (at === 'first-drill') setTimeout(() => runOne('hatch.pad'), 600); await new Promise((res) => { const f = () => { if (S.phase === 'wiring') res(); else setTimeout(f, 200); }; f(); }); }
  else if (at === 'stopped') { S.results['hatch.pad'] = 'none'; S.drills.push({ trouble: 'hatch', moment: 'pad', response: 'carryOn', outcome: 'none' }); drawBoard(); setClock(-28, WD.why['no-plan'], true); dummies(1);
    S.phase = 'held'; setStep('stopped'); drawEnabled(); await H(WD.stopped); await plugPage(); }
  else if (at === 'plug') { S.results['hatch.pad'] = 'none'; S.drills.push({ trouble: 'hatch', moment: 'pad', response: 'carryOn', outcome: 'none' }); drawBoard(); await plugPage(); }
  else if (at === 'lamps') { S.results['hatch.pad'] = 'none'; drawBoard(); wiring(); setTimeout(() => { lookAt('hatch'); lookAt('compass'); }, 400); }
  else if (at === 'wiring') { ready({ wiringTo: { ...startWiring(), 'hatch.pad': 'hold', 'hatch.air': 'pilot' }, looked: 3 }); S.results['hatch.pad'] = 'goesOn'; S.undrilled.add('hatch.air'); drawBoard(); wiring();
    setTimeout(() => { const c = centreOf(PLUG['compass.pad']); pickUp('compass.pad', c.x, c.y, true); S.held.fresh = false; const r = POSTS.hold.getBoundingClientRect(); holdXY = boardXY(r.left - 40, r.top + 20); drawWires(); }, 500); }
  else if (at === 'escape' || at === 'beach') { ready({ wiringTo: { ...startWiring(), 'pressure.air': 'escape', 'hatch.pad': 'hold' }, looked: 3 }); S.ranAt = { pad: true, air: false }; S.drills.push({ trouble: 'hatch', moment: 'pad', response: 'hold', outcome: 'goesOn' }); S.results['hatch.pad'] = 'goesOn'; drawBoard(); wiring();
    setTimeout(() => { runOne('pressure.air'); if (at === 'beach') { const wt = () => { if (VIEW.mode === 'beach') setTimeout(() => setPaused(true), 1500); else setTimeout(wt, 100); }; wt(); } }, 500); }
  else if (at === 'full-drill' || at === 'result') { ready({ wiringTo: BEST, drilled: true, looked: 3 }); S.escSeen = true; wiring(); if (at === 'result') S.fast = 6;
    setTimeout(() => { mainB.click(); if (at === 'result') { const wt = () => { if (S.phase === 'result') S.fast = 1; else setTimeout(wt, 100); }; wt(); } }, 500); }
  else if (at === 'live' || at === 'alarm' || at === 'live-result') { ready({ wiringTo: BEST, drilled: true, looked: 3 }); S.escSeen = true; S.fulls.push({ safe: 6, kept: 5, mark: 'g', results: { ...S.results }, wiring: { ...S.wiring } }); addChip(); wiring();
    if (at === 'live') { const r = await liveDrill(); if (r === 'finish') { await end(); return; } wiring(); }
    else { S.phase = 'live'; S.live = { res: {}, by: {} }; S.liveRun = true; for (const s of SOCKETS) { delete S.results[s]; drawResult(s); } dress(true); mainB.hidden = true; const now = (by, response, outcome, looked) => ({ now: { by, response, outcome, looked }, before: null });
      S.live.res['hatch.pad'] = now('hand', 'hold', 'goesOn', true); S.live.res['compass.pad'] = now('hand', 'hold', 'goesOn', false); S.live.by['hatch.pad'] = new Set(['hand']); drawLive('hatch.pad'); drawLive('compass.pad'); drawEnabled(); S.line = [WD.live.say]; florence();
      if (at === 'alarm') { const half = () => { if (S.bar && S.bar.t >= S.bar.sec / 2) { lookAt('pressure'); setPaused(false); S.bar.sec = 1e9; S.bar.t = 5e8; } else setTimeout(half, 60); }; half(); await alarm(ALARMS[2]); }   // for the picture, the third alarm stands half-way through its bar
      else { S.live.res['hatch.pad'] = { now: { by: 'board', response: 'hold', outcome: 'goesOn', looked: false }, before: { by: 'hand', response: 'hold', outcome: 'goesOn', looked: true } }; S.live.res['pressure.air'] = { now: { by: 'board', response: 'escape', outcome: 'lost', looked: false }, before: { by: 'hand', response: 'hold', outcome: 'none', looked: false } }; for (const a of ALARMS) drawLive(a.s); }
      const r = await liveDone([WD.live.again]); if (r === 'finish') { await end(); return; } wiring(); } }
  else if (at === 'end') { ready({ wiringTo: BEST, drilled: true, looked: 3 }); S.fulls.push({ safe: 6, kept: 5, mark: 'g', results: { ...S.results }, wiring: { ...S.wiring } }); addChip(); await end(); return; }
  await play(); }
main();
