// T-Minus 60: the steps of the level (BRIEF.md, "Step by step"). scene.js builds the room of Launch Control, the window, the balloon, the crew screen and
// the lift-off; this file draws the countdown clock, the Evidence Wall, the balloon panel, Tick's checklist and the decision desk over the picture, runs
// the two opening pages, the poll of the five stations, the count, the warning, looking closer, the decision and its evidence, the waits, the No-Go,
// the fail-safe, the launch, the result, trying again and the end, and keeps the record, the counts and the discoveries. Every sentence a child reads is
// from BRIEF.md or ../../WORDS-WRITTEN.md (W37 to W44, W115 to W118, W119 to W157). Every outcome is decided by base/wind-model.js and base/evidence.js.
import { says, setTray, btn, setPlace } from '../../../level-kit/shell.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { showTitle } from '../../../pressable/pressable.js';
import { speakable } from '../../../explorer/speak.js';
import { DISCOVERIES, markCompare } from '../../base/discoveries.js';
import * as REC from '../../base/record.js';
import { lines as cardLines, PART, list, cap } from '../../base/evidence.js';
import { READINGS, NEXT_MORNING, TESTED_TO, covers } from '../../base/wind-model.js';
import { covers as hatchCovers, isHatchRun, SHOWS, WAIT_MINUTES, WAIT_SECONDS } from '../../base/hatch-model.js';
import { THREE, view, QS, SPEED, sfx as sfx0, AT, B, K, gus, priya, wen, imani, tick, zara, tomas, layer, el, tickers, go, DS, dsk, PAUSE, probe, VIEW, TURN, turnTick,
  beacon, crewBeacon, hatchRun, pressHatch, padPicture, WINDOW, clouds, balloonAt, setFlame, padSteam, rise, trail, scorch, setView, FLAME, CREW, crewWrap, amb, liftRoom, trailPoint, column, plume, gust, lawnDawn, sunBack, FRAME, CAMFIT, glow } from './scene.js';
import { setSpeed } from '../../../engage/base.js';
import { hold as holdDown } from '../../../engage/hand.js';
import { hum as rising } from '../../../engage/sound.js';
import { breath, jolt, music } from '../../../engage/breath.js';
import { cam } from '../../../level-kit/stage.js';
setSpeed(SPEED);

// ---- the words (BRIEF.md and WORDS-WRITTEN.md) ------------------------------------------------------------------------------------------------
const NUMW = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'];
const WD = {
  told1Imani: 'T-minus 60 means 60 seconds before lift-off. The clock is holding there until you have asked every station. Each one answers Go or No-Go.',
  told1: 'This is Launch Control on launch morning. Kestrel is on the pad, outside the window.',                                   // W38
  told2: ['Your four test cards are on the wall on the left.', 'You can click any card at any time to read it.'],                  // brief, W39
  poll: 'Click each of the five stations to ask if it is ready.',
  allGoImani: 'Five stations, five Go. Test Director, the clock is yours.',
  allGo: 'Everything on the ground looks ready. Press Start the clock.',
  tickSign: 'Ground wind 5. Under 20. All twelve checks pass. Continuing.',
  holdImani: 'Hold the clock.',
  held: 'The weather balloon has just reported from high above the pad. The wind up there is 95 kilometres an hour. On the ground it is 5.',   // W40
  waitImani: 'Any warning stops the clock until the Test Director has decided. Take your time.',
  lookCloser: 'The clock will wait for you. Look closer before you decide.',
  lookBalloon: (r) => `The wind is ${r.ground} on the ground, ${r.middle} in the middle and ${r.high} high up. The black line at 50 is the strongest wind Kestrel has been tested for.`,
  lookWindow: 'The flags on the lawn are not moving. The clouds far above are moving fast.',
  lookTick: 'Tick checked every line on its list, and every line passed. There is no line on Tick’s list about the wind high up.',
  lookShake: 'In the long launch shake, at strength 2, eight of eight parts held. That is the shaking of a launch through wind up to 50. Kestrel has not been proved in anything stronger.',
  shake3: (l) => `You did try strength 3. In it, ${l} came loose.`,                                                                   // W154
  shakeNo3: 'You did not try strength 3, so nothing stronger than a launch shake was tried.',                                          // W155
  lookWen: 'The high wind may drop within the hour. Or it may not. I cannot promise either.',
  lookCard: (topic) => `This card is about ${topic}. It does not tell us about the wind.`,
  know: (h) => `Here is what we know. The high wind is ${h}. Kestrel is tested to 50. Tick’s list does not look that high. Nobody knows when the wind will drop. The decision is yours.`,
  meanings: 'Go starts the clock again now. Wait keeps the clock stopped while Wen sends up another balloon. No-Go stops the launch for today, and we try again tomorrow.',
  pin: 'Which piece of evidence is your decision built on? Drag it to the tray, or click it and then click the tray.',
  covered: (c, name, h) => `You chose ${c}, and you pinned ${name}: ${h} up high, tested to 50. That is a decision you can explain to anybody.`,
  hope: 'Wen could not promise anything, so that is a hope. Is there something that measures the wind?',
  notAbout: (topic) => `That card is about ${topic}. It does not tell us about the wind high up. You can pin something else, or keep it.`,
  pinOther: 'You can pin something else, or keep it.',
  reading: (h) => `The high wind is ${h}. Kestrel is tested to 50.`,
  droppedWen: 'It has dropped. 35 up high.',
  noMoreWait: 'The wind is inside what we tested. There is nothing more to wait for.',
  failImani: 'The fail-safe stopped the count. After your drill, I wired the balloon into it.',
  fail: 'Kestrel has never been tested in wind that strong, so its fail-safe stopped the clock. We are holding at T-minus 10.',
  noGoRoom: 'No-Go for today. Make the rocket safe.',
  noGoImani: 'No-Go is a real answer. The rocket is safe, the crew is safe, and Mars will still be there tomorrow.',
  noGo: 'The launch is stopped for today, and everybody will come back tomorrow morning.',                                              // W43
  nextMorning: 'It is the next morning. The high wind is 30. Kestrel is tested to 50.',
  nothingToWait: 'The wind is inside what we tested, and every station is Go. There is no warning to wait for.',
  sayGo: 'Test Director says Go.',
  lift: ['Lift-off.', 'Kestrel is climbing straight and steady.', 'The engines are burning cleanly. Compass is on course.'],
  inSpace: 'Kestrel is in space. Thank you for every test.',
  // proud test, round 1 (WORDS-WRITTEN.md, P4-5, P4-6 and P4-7)
  tenSeconds: 'Ten seconds to lift-off.', zaraCalls: 'Zara is calling from space, and Kestrel is flying well.',
  meaningLines: ['Go starts the clock now.', 'Wait holds the clock for a new balloon.', 'No-Go stops the launch until tomorrow.'],
  resultWait: 'You waited twice while the wind was stronger than anything Kestrel had been tested in, and you said Go when it dropped inside the tested range.',
  resultStopped: (w, g) => `You said Go at ${w}, and the fail-safe stopped the count. Then you waited, and said Go at ${g}.`,
  resultNoGo: 'You chose No-Go, and the next morning you said Go when the wind was inside what Kestrel had been tested for.',          // W156
  resultStoppedNoGo: (w) => `You said Go at ${w}, and the fail-safe stopped the count. Then you chose No-Go, and Kestrel flew the next morning.`,   // W157
  end: 'Kestrel flew because it was tested, and because you stopped the clock when the evidence said stop.',
  // the stations' answers (BRIEF.md step 2 and 3, W140 to W153)
  gus: { go: 'The engine burned its full 30 seconds after we fixed the pipe clamp. Engine is Go.', replaced: 'The engine shut itself down, we replaced the pipe, and then it burned its full 30 seconds. Engine is Go.',
    fixed: 'The night team’s burn ran the full 30 seconds with no warning. Engine is Go.', no: 'The engine has not yet made a clean burn of 30 seconds. Engine is No-Go.',
    fix: 'One No-Go stops the count. The night team can fire the engine now.' },
  priya: { go: (n) => (n ? `Eight of eight parts held in the launch shake, with your ${NUMW[n] || n} ${n === 1 ? 'brace' : 'braces'}. Structure is Go.` : 'Eight of eight parts held in the launch shake. Structure is Go.'),
    fixed: (p) => `We fitted a brace on ${p} this morning. Structure is Go.`, no: (l) => `${cap(l)} came loose in your last launch shake. Structure is No-Go.`,
    fix: (p) => `One No-Go stops the count. Priya’s team can fit a brace on ${p} now.` },
  crew: { go3: 'Compass has met three kinds of trouble, and I know when to take over. Crew and navigation are Go.', go2: 'Compass has met two kinds of trouble, and I know when to take over. Crew and navigation are Go.',
    fixed: 'I practised taking over from Compass this morning. Crew and navigation are Go.', no: 'I have not yet practised taking over from Compass. Crew and navigation are No-Go.',
    fix: 'One No-Go stops the count. Zara can practise taking over now.' },
  imani: { go: 'Every drill has a safe plan. Fail-safe is Go.', fixed: 'I set the last plugs myself, so every drill has a safe plan. Fail-safe is Go.', no: 'Not every drill has a safe plan yet. Fail-safe is No-Go.',
    fix: 'One No-Go stops the count. Captain Imani can set the plugs now.' },
  wen: { go: 'Clear sky. Ground wind 5. Weather is Go.', next: 'Clear sky. The wind is 5 on the ground, and 30 high up. Weather is Go.' },
  // the names and the labels printed in the room (BRIEF.md and W37)
  station: { gus: 'Engine', priya: 'Structure', crew: 'Crew and navigation', wen: 'Weather', imani: 'Fail-safe' },
  who: { gus: 'Gus', priya: 'Priya', crew: 'Zara', wen: 'Wen', imani: 'Captain Imani' },
  panel: 'Wind speed in kilometres an hour', heights: { high: 'High', middle: 'Middle', ground: 'Ground' }, tested: 'Tested to here', groundLine: 'Ground wind under 20',
  tray: 'The evidence for my decision',
  titles: { engine: 'Engine Fire', shake: 'Shake Test', nav: 'Navigation Malfunction', drill: 'Abort Drill' },
  topics: { engine: 'the engine', nav: 'navigation', drill: 'the emergency drill' },
  names: { balloon: 'the balloon reading', shake: 'the Shake Test card', engine: 'the Engine card', nav: 'the Navigation card', drill: 'the Emergency drill card', tick: 'Tick’s checklist', forecast: 'Wen’s forecast', hpanel: 'the hatch panel', cam: 'the pad camera', zara: 'the capsule screen' },
  tags: { balloon: 'Balloon reading', tick: 'Tick’s checklist', forecast: 'Wen’s forecast', hpanel: 'Hatch panel', cam: 'Pad camera', zara: 'Capsule screen' },
  choice: { go: 'Go', wait: 'Wait', nogo: 'No-Go' },
  row: (d) => `${d.time}. ${d.hatch ? WD.hatch.row : `High wind ${d.highWind}`}. ${WD.choice[d.choice]}. Evidence: ${WD.names[d.pinned]}.`,
  clock: { tminus: (n) => `T-minus ${n}`, holding: 'and holding', fail: 'Fail-safe: high wind beyond tested range.', lift: 'Lift-off', nextMorning: 'The next morning' },
  start: 'Start the clock', fixNow: 'Fix it now', sendBalloon: 'Send up a balloon', keep: 'Keep decision and evidence', takeBack: 'Take it back and choose again',   // W41, W42
  // the hatch warning (../../game/PART-2-WORDS-WRITTEN.md, N-hatch-* and D-count.compare-hatch)
  hatch: { warn: 'Hatch sensor 2 is blinking', tick: 'Hatch sensor 1 reads shut. All 12 checks pass. Tick is continuing.', held: 'One of the hatch’s two sensors has started to blink. The other one reads shut.',
    panel: 'Sensor 1 reads shut, and sensor 2 is blinking.', cam: 'The camera on the crew arm shows that the hatch is closed.', zara: 'I can see the hatch handle from my seat, and it is locked.',
    know: 'Sensor 2 is blinking. Sensor 1, the camera and Zara all show that the hatch is shut. What to do is your decision.',
    waited: 'Tomas pressed the hatch, and nothing changed. Sensor 2 still blinks, and sensor 1, the camera and Zara still show it shut.', nogo: 'The launch is stopped for today. The team will fit a new sensor tonight.',
    guide: 'The evidence you pinned does not show what this decision needs. The hatch panel, the pad camera and Zara on the capsule screen show whether the hatch is shut.', row: 'Hatch sensor 2 blinking',
    resultGo: 'You looked closer, and the evidence showed that the hatch was shut. You said Go. Looking closer can end in Go too.',
    resultOther: (c) => `You chose ${c}. Hatch sensor 2 was blinking, and sensor 1, the camera and Zara all showed that the hatch was shut.`,
    lamp1: 'Sensor 1', lamp2: 'Sensor 2', shut: 'Shut', blink: 'Blinking', tickLine: 'Hatch sensor 1 reads shut', meaningWait: 'Wait holds the clock while the crew check the hatch.',
    coveredGo: 'You chose Go, and you pinned something that shows the hatch is shut. That is a decision you can explain to anybody.',
    coveredWait: 'You chose Wait, and you pinned the panel where one sensor is blinking. Waiting gives the crew time to check the hatch.',
    pressing: 'Tomas is pressing the hatch from inside to check it.' },
  again: 'Run launch morning again', finish: 'Finish', playAgain: 'Play again', next: 'Next', pause: 'Pause', play: 'Play',                // W118
};
const NEXT_WORDS = QS.get('next') || '';
setPlace({ number: 5, town: 'Rocket Base', level: 'T-Minus 60', label: '' });

// ---- small helpers ----------------------------------------------------------------------------------------------------------------------------
const sfx = (n) => { try { return sfx0(n); } catch (e) { return false; } };
const call = (o, f, ...a) => { try { if (o && typeof o[f] === 'function') return o[f](...a); } catch (e) { /* the base may not have this movement */ } return undefined; };
const centreOf = (e) => { const b = e.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; };
const H = (words, next = WD.next) => hold([].concat(words), { say: says, tray: setTray, button: btn, next });
const fast = () => S.fast * SPEED;
function pwait(sec, real = false) { return new Promise((res) => { let t = 0; const fn = (_, dt) => { t += dt * (real ? SPEED : fast()); if (t >= sec) { tickers.splice(tickers.indexOf(fn), 1); res(); } }; tickers.push(fn); }); }
function ptw(sec, f, real = false) { return new Promise((res) => { let t = 0; const fn = (_, dt) => { t += dt * (real ? SPEED : fast()); const q = Math.min(1, t / Math.max(0.001, sec)); f(q, t); if (q >= 1) { tickers.splice(tickers.indexOf(fn), 1); res(); } }; tickers.push(fn); }); }
const easeIO = (q) => q * q * (3 - 2 * q);
function placeDesign(e, x, y) { const [px, py] = DS(x, y), k = dsk(); e.style.left = `${px}px`; e.style.top = `${py}px`; e.style.transform = `scale(${k})`; }

// ---- the record of the four tests (from the device, or the ready-made values; ?rec= leaves one test unfinished, for checking) -----------------------
const clone = (o) => JSON.parse(JSON.stringify(o));
const RV = { engine: clone(REC.ready('engine') || {}), shake: clone(REC.ready('shake') || {}), nav: clone(REC.ready('nav') || {}), abort: clone(REC.ready('abort') || {}) };
for (const r of (QS.get('rec') || '').split(',').filter(Boolean)) {
  if (r === 'bolt') { RV.shake.last = { held: 7, loose: ['boltRing'] }; RV.shake.braces = (RV.shake.braces || []).filter((p) => p !== 'boltRing'); }
  if (r === 'engine') RV.engine.clean = false;
  if (r === 'nav') RV.nav.double = { ...(RV.nav.double || {}), handedOver: false };
  if (r === 'abort') RV.abort.last = { safe: 5, kept: 4 };
  if (r === 's3') { RV.shake.tried = [...(RV.shake.tried || []), { strength: 3, way: 'B' }]; RV.shake.seen = { ...(RV.shake.seen || {}), cameraPod: [{ strength: 3, way: 'B', state: 'loose' }] }; }
}
const STATIONS = ['gus', 'priya', 'crew', 'wen', 'imani'];
const REC_STATION = { gus: 'engine', priya: 'structure', crew: 'crew', wen: 'weather', imani: 'failsafe' };
const CARD_OF = { gus: 'engine', priya: 'shake', crew: 'nav', imani: 'abort' };
const readyNow = (st) => (st === 'gus' ? !!RV.engine.clean : st === 'priya' ? (RV.shake.last || {}).held === 8 : st === 'crew' ? !!(RV.nav.double && RV.nav.double.handedOver)
  : st === 'imani' ? (RV.abort.last || {}).safe === 6 : true);
const loosePart = () => ((RV.shake.last || {}).loose || [])[0] || 'boltRing';

// ---- the state of the level ---------------------------------------------------------------------------------------------------------------------
const S = { phase: 'pages', asked: new Set(), go: {}, fixes: [], fixPart: null, opened: new Set(), looked: new Set(), fwd: null, ri: 0, nextDay: false, n: 60, stopped: false, stoppedNow: false,
  waits: 0, decision: null, pinned: null, held: null, touched: false, keepWait: null, run: [], runs: [], fast: 1, running: false, noPress: false, meaningsSaid: false, pinPageDone: false,
  firstWritten: false, line: [], launched: null, hatch: false, ran: 0, had: false, seen: new Set(), hatchMeanings: false };
// (Part 2, stage 3) on a run with the hatch warning the wind is inside what Kestrel was tested for, as on the morning after a No-Go
const reading = () => (S.nextDay || S.hatch ? NEXT_MORNING : READINGS[S.ri]);
const timeOfDay = () => (S.nextDay ? (S.clockTime || '05:40') : S.clockTime || '05:40');
const base = window.base = { step: '', counts: null, probe, record: () => recordValue(), targets: () => targets(), paused: () => PAUSE.on,
  state: () => ({ phase: S.phase, asked: [...S.asked], go: { ...S.go }, fixes: [...S.fixes], looked: [...S.looked], hatch: S.hatch, seen: [...S.seen], opened: [...S.opened], fwd: S.fwd, reading: reading(), nextDay: S.nextDay, n: S.n,
    stopped: S.stopped, decision: S.decision, pinned: S.pinned, held: S.held ? S.held.item : null, run: S.run.map((d) => ({ ...d })), runs: S.runs.length, running: S.running, mode: VIEW.mode,
    clock: clockEl.querySelector('.time').textContent, msg: clockEl.querySelector('.msg').textContent, tod: clockEl.querySelector('.tod').textContent, say: document.getElementById('say').textContent,
    bubble: bubbleEl ? bubbleEl.textContent : '', tickSign: tickSign.hidden ? '' : tickSign.textContent, can: decisionState(), cards: cardText() }) };
const setStep = (n) => { base.step = n; document.body.dataset.tmStep = n; };

// ---- the counts (BRIEF.md, "The counts expected") ---------------------------------------------------------------------------------------------
const C = base.counts = { moveOn: 0, decisions: 0, nexts: 0, longestWait: 0, firstAction: null };
const T0 = performance.now(); let firstClick = true, quietFrom = null;
document.addEventListener('pointerdown', (e) => { if (!(e.target.closest && e.target.closest('button'))) return; const now = performance.now();
  if (C.firstAction === null) C.firstAction = Math.round((now - T0) / 100) / 10; if (firstClick) { firstClick = false; amb('murmur', 0.012, 2); } }, true);
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button'); if (!b) return; const k = b.dataset.instruct;
  if (k === 'next' || k === 'last' || k === 'hold') C.nexts++; if (['finish', 'end'].includes(b.dataset.tm)) C.moveOn++; }, true);
// the longest time with nothing to press: the stations' "Go" in turn, a fix, a balloon's climb, the fade to the next morning and the lift-off
tickers.push(() => { const now = performance.now(); if (S.noPress && !PAUSE.on) { if (quietFrom === null) quietFrom = now; C.longestWait = Math.max(C.longestWait, Math.round((now - quietFrom) / 100) / 10); } else quietFrom = null; });

// ---- the record of this level (BRIEF.md, "The record") ------------------------------------------------------------------------------------------
function recordValue(run = S.run) { const first = run[0] || null;
  return { fixes: [...S.fixes], looked: [...S.looked], decisions: run.map((d) => ({ time: d.time, highWind: d.highWind, choice: d.choice, pinned: d.pinned, covered: d.covered })),
    stoppedByFailsafe: run.some((d) => d.stopped), launched: S.launched, first: first ? { choice: first.choice, pinned: first.pinned, covered: first.covered } : null, tries: S.runs.length || 1 }; }
const writeRecord = () => { if (AT || QS.get('record') === 'none' || S.firstWritten || S.hatch) return; S.firstWritten = true; try { REC.save('count', recordValue(S.runs[S.runs.length - 1] || S.run)); } catch (e) { /* the device keeps nothing */ } };

// ---- small drawings ---------------------------------------------------------------------------------------------------------------------------
const SV = (w, h, inner, cls = '') => `<svg class="${cls}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${inner}</svg>`;
const TEAL = (s = 18) => SV(s, s, `<circle cx="${s / 2}" cy="${s / 2}" r="${s / 2 - 2}" fill="#1f9a96" stroke="#fff" stroke-width="2"/>`);
const OCT = (s = 18) => { const r = s / 2 - 1, c = s / 2, p = []; for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; p.push(`${(c + r * Math.cos(a)).toFixed(1)},${(c + r * Math.sin(a)).toFixed(1)}`); }
  return SV(s, s, `<polygon points="${p.join(' ')}" fill="#c8402c" stroke="#fff" stroke-width="2"/><rect x="${s * 0.25}" y="${s * 0.43}" width="${s * 0.5}" height="${s * 0.14}" fill="#fff"/>`); };
const DIM = (s = 18) => SV(s, s, `<circle cx="${s / 2}" cy="${s / 2}" r="${s / 2 - 2}" fill="#3a404c" stroke="#8a909c" stroke-width="2"/>`);
const TRI = (s = 40) => SV(s, s, `<path d="M${s / 2} 3 L${s - 3} ${s - 4} L3 ${s - 4} Z" fill="#ff8a2a" stroke="#1f2a44" stroke-width="3" stroke-linejoin="round"/><rect x="${s / 2 - 2.5}" y="${s * 0.34}" width="5" height="${s * 0.3}" rx="2" fill="#1f2a44"/><circle cx="${s / 2}" cy="${s * 0.76}" r="3" fill="#1f2a44"/>`);
const BADGE = {
  engine: (s = 26) => SV(s, s, `<circle cx="13" cy="13" r="12" fill="#e2572c"/><path d="M13 5 C17 10 19 13 17 17 C16 20 10 20 9 17 C8 14 10 12 11 9 C12 12 13 12 13 5 Z" fill="#ffd257"/>`),
  shake: (s = 26) => SV(s, s, `<circle cx="13" cy="13" r="12" fill="#3b6fd6"/><path d="M5 13 L8 8 L11 18 L14 8 L17 18 L20 9 L22 13" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/>`),
  nav: (s = 26) => SV(s, s, `<circle cx="13" cy="13" r="12" fill="#1f9a96"/><path d="M13 4 L16 13 L13 22 L10 13 Z" fill="#fff"/><path d="M13 4 L16 13 L10 13 Z" fill="#e2572c"/>`),
  drill: (s = 26) => SV(s, s, `<circle cx="13" cy="13" r="12" fill="#8a4fc8"/><path d="M5 12 C6 6 20 6 21 12 Z" fill="#fff"/><path d="M5 12 L13 20 L21 12 M9 12 L13 20 L17 12" fill="none" stroke="#fff" stroke-width="1.4"/>`),
};
BADGE.abort = BADGE.drill;
const WEN_PIC = (s = 26) => SV(s, s, `<circle cx="13" cy="13" r="12" fill="#5a6272"/><path d="M6 16 C6 11 12 10 13 12 C14 8 21 9 20 14 C22 14 22 18 19 18 L8 18 C6 18 5 17 6 16 Z" fill="#fff"/>`);
const BALLOON_PIC = (s = 26) => SV(s, s, `<circle cx="13" cy="13" r="12" fill="#24407a"/><ellipse cx="13" cy="10" rx="5" ry="6" fill="#fff"/><path d="M13 16 L13 22" stroke="#fff" stroke-width="1.4"/><rect x="11.5" y="21" width="3" height="3" fill="#e2572c"/>`);
const TICK_PIC = (s = 26) => SV(s, s, `<circle cx="13" cy="13" r="12" fill="#c9ced6"/><rect x="8" y="6" width="10" height="14" rx="1" fill="#fff" stroke="#1f2a44" stroke-width="1.2"/><path d="M10 10 H16 M10 13 H16 M10 16 H14" stroke="#1f2a44" stroke-width="1.2"/>`);
const HATCH_PIC = (s = 26) => SV(s, s, `<circle cx="13" cy="13" r="12" fill="#5a6272"/><rect x="7" y="6" width="12" height="14" rx="2" fill="#fff" stroke="#1f2a44" stroke-width="1.4"/><circle cx="10.5" cy="10" r="1.8" fill="#1f9a96"/><circle cx="15.5" cy="10" r="1.8" fill="#ff8a2a"/>`);
const CAM_PIC = (s = 26) => SV(s, s, `<circle cx="13" cy="13" r="12" fill="#24407a"/><rect x="5" y="9" width="11" height="8" rx="1.5" fill="#fff"/><path d="M16 12 L21 9.5 V16.5 L16 14 Z" fill="#fff"/>`);
const CREW_PIC = (s = 26) => SV(s, s, `<circle cx="13" cy="13" r="12" fill="#1f9a96"/><circle cx="13" cy="10" r="4" fill="#fff"/><path d="M6 21 C7 15 19 15 20 21 Z" fill="#fff"/>`);
const PIC = { hpanel: HATCH_PIC, cam: CAM_PIC, zara: CREW_PIC, balloon: BALLOON_PIC, tick: TICK_PIC, forecast: WEN_PIC, engine: BADGE.engine, shake: BADGE.shake, nav: BADGE.nav, drill: BADGE.drill };
const PAUSE_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.6" height="12" rx="1" fill="currentColor"/><rect x="9.4" y="2" width="3.6" height="12" rx="1" fill="currentColor"/></svg>';
const PLAY_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2 L14 8 L4 14 Z" fill="currentColor"/></svg>';
// a windsock on its pole: it hangs at no wind and stands straight out at 60 or more; at 60 or more it flaps
function sock(x, y, speed, size = 1) { const k = Math.min(1, speed / 60), a = (1 - k) * 78 * Math.PI / 180, L = 30 * size, w0 = 7 * size, w1 = 3 * size;
  const ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L, nx = -Math.sin(a), ny = Math.cos(a);
  const pts = [[x + nx * w0, y + ny * w0], [ex + nx * w1, ey + ny * w1], [ex - nx * w1, ey - ny * w1], [x - nx * w0, y - ny * w0]].map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');
  const stripes = [0.33, 0.66].map((q) => { const cx = x + Math.cos(a) * L * q, cy = y + Math.sin(a) * L * q, w = w0 + (w1 - w0) * q; return `<line x1="${(cx + nx * w).toFixed(1)}" y1="${(cy + ny * w).toFixed(1)}" x2="${(cx - nx * w).toFixed(1)}" y2="${(cy - ny * w).toFixed(1)}" stroke="#fff" stroke-width="${2.6 * size}"/>`; }).join('');
  return `<g class="${k >= 1 ? 'tm-flap' : ''}" style="transform-origin:${x}px ${y}px"><line x1="${x}" y1="${y - 4 * size}" x2="${x}" y2="${y + 30 * size}" stroke="#d8dde6" stroke-width="${2 * size}"/><polygon points="${pts}" fill="#ff7a2a"/>${stripes}</g>`; }
// the balloon panel's picture: three heights from High at the top to Ground at the foot; each has its word, its windsock, a bar along the speed scale
// from 0 to 100 and its figure; one thick black line crosses the scale at 50, "Tested to here"
function panelSVG(r, wide = false) { const w = wide ? 452 : 150, h = wide ? 150 : 168, top = wide ? 22 : 18, rowH = wide ? 42 : 50, x0 = wide ? 130 : 34, x1 = wide ? 400 : 116, sz = wide ? 1 : 0.8;
  const X = (v) => x0 + (x1 - x0) * Math.min(100, v) / 100; let g = '';
  ['high', 'middle', 'ground'].forEach((k, i) => { const y = top + i * rowH, v = r[k], cy = y + rowH / 2 + (wide ? 0 : 6);
    g += `<text x="${wide ? 8 : 4}" y="${wide ? cy + 5 : y + 12}" class="t">${WD.heights[k]}</text>`;
    g += `<rect x="${x0}" y="${cy - 5}" width="${x1 - x0}" height="10" rx="5" fill="rgba(255,255,255,.18)"/><rect x="${x0}" y="${cy - 5}" width="${Math.max(4, X(v) - x0)}" height="10" rx="5" fill="${v > TESTED_TO ? '#ff9a4a' : '#9ff0e4'}"/>`;
    g += sock(wide ? 92 : 14, cy - 10 * sz, v, sz);
    g += `<text x="${x1 + 6}" y="${cy + 5}" class="f">${v}</text>`; });
  const lx = X(TESTED_TO); g += `<rect x="${lx - 2.5}" y="${top - 6}" width="5" height="${rowH * 3 + 4}" fill="#0c0f14"/><text x="${lx}" y="${h - 2}" class="t s" text-anchor="middle">${WD.tested}</text>`;
  return `<svg class="scale" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><style>.t{font:800 ${wide ? 15 : 12}px system-ui,sans-serif;fill:#fff;paint-order:stroke;stroke:#0d1530;stroke-width:3px}.s{font-size:${wide ? 14 : 11}px}.f{font:800 ${wide ? 17 : 13}px ui-monospace,Menlo,monospace;fill:#fff;paint-order:stroke;stroke:#0d1530;stroke-width:3px}@keyframes tmf{0%{transform:rotate(-4deg)}50%{transform:rotate(5deg)}100%{transform:rotate(-4deg)}}.tm-flap{animation:tmf .35s linear infinite}</style>${g}</svg>`; }
// Tick's checklist: twelve lines with a teal circle each; the fifth is "Ground wind under 20", the others are printed as lines
function tickListHTML(big, shown = 12) { let h = ''; for (let i = 0; i < 12; i++) { const vis = i < shown ? '' : ' style="visibility:hidden"'; h += `<div class="ln"${vis}>${i === 4 ? `<b>${big ? WD.groundLine : ''}</b>` : i === 7 && S.hatch && big ? `<b>${WD.hatch.tickLine}</b>` : ''}<i${(i === 4 || (i === 7 && S.hatch)) && big ? ' style="flex:0 0 0"' : ''}></i>${TEAL(big ? 16 : 10)}</div>`; } return h; }

// ---- what is drawn over the picture -------------------------------------------------------------------------------------------------------------
const fade = el('div', 'tm-fade tm-keep'); layer.append(fade);
// the countdown clock on the wall above the window, with the time of day beside it
const clockEl = el('div', 'tm-clock tm-d tm-keep'); clockEl.dataset.tm = 'clock'; clockEl.innerHTML = `<span class="oct">${OCT(34)}</span><span class="txt"><b class="time"></b><span class="msg"></span></span><span class="tod"></span>`; layer.append(clockEl);
function setClock(n, msg = '', oct = false) { if (typeof n === 'number') S.n = n; const t = clockEl.querySelector('.time'); t.textContent = typeof n === 'string' ? n : WD.clock.tminus(S.n);
  clockEl.querySelector('.msg').textContent = msg; clockEl.classList.toggle('stop', !!oct); clockEl.querySelector('.tod').textContent = S.clockTime || '05:40'; }
function setTod(t) { S.clockTime = t; clockEl.querySelector('.tod').textContent = t; }
// the Evidence Wall: the four cards, made from the record, and the rows of pinned decisions under them
const wall = el('div', 'tm-wall tm-d'); wall.dataset.tm = 'wall'; wall.innerHTML = '<i class="tm-shelf"></i><i class="tm-tin"></i>'; layer.append(wall);
const CARD = {}, CARD_KEYS = ['engine', 'shake', 'nav', 'drill'];
CARD_KEYS.forEach((k, i) => { const c = el('button', 'tm-card'); c.type = 'button'; c.dataset.tm = `card-${k}`; c.style.left = `${8 + (i % 2) * 158}px`; c.style.top = `${10 + Math.floor(i / 2) * 150}px`;
  c.innerHTML = `<span class="bd">${BADGE[k](24)}<b>${WD.titles[k]}</b></span><small></small>`; c.addEventListener('click', (e) => { e.stopPropagation(); clickCard(k); }); wall.append(c); CARD[k] = c; });
const rowsEl = el('div', 'tm-rows'); wall.append(rowsEl);
function cardSentences(k) { const fx = [...S.fixes].map((f) => ({ engine: 'engine', structure: 'shake', crew: 'nav', failsafe: 'abort' }[f])).filter(Boolean); fx.part = S.fixPart;
  const L = cardLines(RV, fx); return L[k === 'drill' ? 'abort' : k] || []; }
function cardText() { const o = {}; for (const k of CARD_KEYS) o[k] = cardSentences(k); return o; }
function drawCards() { for (const k of CARD_KEYS) CARD[k].querySelector('small').textContent = cardSentences(k)[1] || ''; }
// the balloon panel at the right of the window, beside Wen
const panel = el('button', 'tm-panel tm-d'); panel.type = 'button'; panel.dataset.tm = 'panel'; layer.append(panel);
function drawPanel() { panel.innerHTML = `<span class="lbl">${WD.panel}</span>${panelSVG(reading())}<span class="warn">${TRI(40)}</span>`; }
panel.addEventListener('click', (e) => { e.stopPropagation(); lookAt('balloon'); });
// Tick's checklist, printed at its side
const tickList = el('div', 'tm-ticklist small tm-d'); tickList.dataset.tm = 'ticklist'; layer.append(tickList);
// Tick's sign over its head: white words with a thin dark edge, no box
// (proud test, round 1, item C2) Tick's words in a speech bubble at Tick, not in the window's middle
const tickSign = el('div', 'tm-bubble tm-tickb tm-d'); tickSign.hidden = true; layer.append(tickSign);
// the stations: a yellow ring on each person (or the screen) while they can be asked, the station's name printed on its console with its lamp
const AT_ST = { gus: { ring: [418, 310, 64], name: [418, 408] }, priya: { ring: [548, 316, 64], name: [526, 412] }, crew: { ring: [720, 356, 0], name: [720, 250] },
  wen: { ring: [1034, 176, 62], name: [1100, 408] }, imani: { ring: [1160, 160, 74], name: [1206, 412] } };   // (proud test, round 1, item C6) Weather stands clear of Tick's paper
const RING = {}, NAME = {}, FIX = {};
for (const st of STATIONS) { const a = AT_ST[st]; const r = el('button', `tm-ring tm-d${st === 'crew' ? ' square' : ''}`); r.type = 'button'; r.dataset.tm = `ring-${st}`; r.hidden = true;
  if (st === 'crew') { r.style.width = '272px'; r.style.height = '160px'; } else { r.style.width = r.style.height = `${a.ring[2] * 2}px`; }
  r.addEventListener('click', (e) => { e.stopPropagation(); ask(st); }); layer.append(r); RING[st] = r;
  const n = el('div', 'tm-name tm-tell tm-d'); n.dataset.tm = `name-${st}`; n.innerHTML = `<span class="lamp">${DIM(16)}</span><span>${WD.station[st]}</span>`; layer.append(n); NAME[st] = n;
  const f = el('button', 'btn tm-y tm-fix tm-d'); f.type = 'button'; f.dataset.tm = `fix-${st}`; f.textContent = WD.fixNow; f.hidden = true; f.addEventListener('click', (e) => { e.stopPropagation(); fix(st); }); layer.append(f); FIX[st] = f; }
function lamp(st, v) { NAME[st].querySelector('.lamp').innerHTML = v === 'go' ? TEAL(16) : v === 'no' ? OCT(16) : DIM(16); }
// the rings of the things to look at closely: the window, Tick and Wen (the balloon panel and the cards are pressed themselves)
const LOOKR = {};
for (const [k, w, h] of [['window', 486, 132], ['tick', 104, 150], ['wen', 132, 132]]) { const r = el('button', 'tm-ring tm-d'); r.type = 'button'; r.dataset.tm = `look-${k}`; r.hidden = true; r.style.width = `${w}px`; r.style.height = `${h}px`;
  if (k === 'window') r.style.borderRadius = '18px'; /* (proud test, round 2, item 7) a frame with rounded corners fitted to the middle panes, below the clock */ r.addEventListener('click', (e) => { e.stopPropagation(); lookAt(k === 'wen' ? 'wen' : k); }); layer.append(r); LOOKR[k] = r; }
// (Part 2, stage 3) the run with the hatch warning: the hatch panel on the Crew console with the console's sign, the pad camera's screen, and their rings
const hpanel = el('button', 'tm-hpanel tm-d'); hpanel.type = 'button'; hpanel.dataset.tm = 'look-hpanel'; hpanel.hidden = true; layer.append(hpanel);
const camScreen = el('button', 'tm-cam tm-d'); camScreen.type = 'button'; camScreen.dataset.tm = 'look-cam'; camScreen.hidden = true; const camPic = document.createElement('canvas'); camPic.width = 640; camPic.height = 384; camScreen.append(camPic); layer.append(camScreen);
const zaraRing = el('button', 'tm-ring square tm-d'); zaraRing.type = 'button'; zaraRing.dataset.tm = 'look-zara'; zaraRing.hidden = true; zaraRing.style.width = '260px'; zaraRing.style.height = '160px'; layer.append(zaraRing);
LOOKR.hpanel = hpanel; LOOKR.cam = camScreen; LOOKR.zara = zaraRing;
for (const k of ['hpanel', 'cam', 'zara']) LOOKR[k].addEventListener('click', (e) => { e.stopPropagation(); lookAt(k); });
const lampsHTML = (warned) => `<span class="lamps"><span><i class="steady"></i><b>${WD.hatch.lamp1}</b><small>${WD.hatch.shut}</small></span><span><i class="${warned ? 'blink' : 'steady'}"></i><b>${WD.hatch.lamp2}</b><small>${warned ? WD.hatch.blink : WD.hatch.shut}</small></span></span>`;
function drawHatch(warned) { S.warned = warned; hpanel.innerHTML = `<span class="sign">${warned ? `${TRI(22)}<span>${WD.hatch.warn}</span>` : `<span>${WD.tags.hpanel}</span>`}</span>${lampsHTML(warned)}`; hpanel.classList.toggle('warned', warned); }
function hatchSet(on) { S.hatch = on; hatchRun(on); hpanel.hidden = !on; camScreen.hidden = !on; zaraRing.hidden = true; if (on) { drawHatch(false); setTimeout(() => padPicture(camPic), 0); } S.seen = new Set(); drawPanel(); }
const bell = (v) => { beacon.on && beacon.on(v && !S.hatch); crewBeacon.on(v && S.hatch); };
// the one place where a thing comes forward, in the upper middle of the picture
const fwd = el('div', 'tm-fwd tm-d'); fwd.dataset.tm = 'forward'; fwd.hidden = true; layer.append(fwd);
fwd.addEventListener('click', (e) => { e.stopPropagation(); closeFwd(); });
// the decision desk across the foot of the picture
const desk = el('div', 'tm-desk tm-d'); desk.dataset.tm = 'desk'; layer.append(desk);
const tray = el('div', 'tm-tray'); tray.dataset.tm = 'tray'; tray.innerHTML = `<span class="lbl">${WD.tray}</span>`; desk.append(tray);
const takeB = el('button', 'btn tm-y tm-takeback'); takeB.type = 'button'; takeB.dataset.tm = 'takeback'; takeB.dataset.pressOwn = ''; takeB.dataset.press = 'quiet'; takeB.textContent = WD.takeBack; takeB.hidden = true; desk.append(takeB);
const DEC = {};
[['go', 500], ['wait', 642], ['nogo', 784]].forEach(([d, x]) => { const b = el('button', 'tm-decide'); b.type = 'button'; b.dataset.tm = `decide-${d}`; b.dataset.pressOwn = ''; b.dataset.press = 'quiet'; b.textContent = WD.choice[d]; b.style.left = `${x}px`;
  b.addEventListener('click', (e) => { e.stopPropagation(); choose(d); }); desk.append(b); DEC[d] = b; });
const balloonB = el('button', 'btn tm-y tm-balloon'); balloonB.type = 'button'; balloonB.dataset.tm = 'balloon'; balloonB.textContent = WD.sendBalloon; balloonB.hidden = true; desk.append(balloonB);
const mainB = el('button', 'btn tm-y tm-main'); mainB.type = 'button'; mainB.dataset.tm = 'main'; mainB.hidden = true; desk.append(mainB);
// (engagement round, item RB-2) the launch key, at the right end of the desk, for the last five seconds of the count. The child presses it and holds it; a plain click keeps it
// down; and if nobody holds it at three, Wen's hand does. The count and the lift-off do not wait for it, and nothing about it is recorded
const KEY_WORDS = 'Come and hold the launch key with me for the last five seconds.';   // W-RB-1, said by Wen
const keyB = el('button', 'btn tm-y tm-key'); keyB.type = 'button'; keyB.dataset.tm = 'launch-key'; keyB.hidden = true; keyB.setAttribute('aria-label', KEY_WORDS);
keyB.innerHTML = '<svg viewBox="0 0 64 40" width="64" height="40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="square"><circle cx="15" cy="20" r="10"/><path d="M26 20 H58 M48 20 V31 M57 20 V29"/></g></svg>'; desk.append(keyB);
const wenHand = el('div', 'tm-hand'); wenHand.setAttribute('aria-hidden', 'true'); wenHand.hidden = true; wenHand.innerHTML = '<i class="sleeve"></i><i class="palm"></i><i class="thumb"></i>'; desk.append(wenHand);
const KEY = { h: null, mine: false, wen: false, tone: null };
function keyDraw() { keyB.classList.toggle('down', KEY.mine || KEY.wen); keyB.classList.toggle('held', KEY.wen && !KEY.mine); keyB.classList.toggle('next', !KEY.mine && !KEY.wen); if (!KEY.mine && KEY.tone) { KEY.tone.stop(); KEY.tone = null; } }
// engagement review C, Rocket Base: for the last ten seconds Wen steps out from behind the wind board, which goes away, so that her face, her bubble and her sleeve are seen together. wenOut(false) puts everything back
const WEN_IN = { x: FRAME.wen.head[0], ring: AT_ST.wen.ring, name: AT_ST.wen.name }; let wenK = 0;
function wenOut(on) { const at = (k) => { const x = WEN_IN.x + (936 - WEN_IN.x) * k; FRAME.wen.head[0] = FRAME.wen.foot[0] = x; CAMFIT.w = 0; AT_ST.wen.ring = [x, WEN_IN.ring[1], WEN_IN.ring[2]]; placeAll(); }; layer.classList.toggle('wen-out', on); if (NAME.wen) NAME.wen.style.visibility = on ? 'hidden' : '';   // her bubble names her, and her hand would lie over the word
  if (!on) { if (wenK) { wenK = 0; at(0); TURN_TO.wen = 0; } return; } wenK = 1; TURN_TO.wen = 1; ptw(0.7, (q) => { if (wenK) at(1 - (1 - q) ** 2); }, true); }
function keyOn() { says([]); KEY.mine = KEY.wen = false; keyB.hidden = false; wenHand.hidden = true; wenHand.classList.remove('on'); const b = bubble('wen', KEY_WORDS); b.classList.add('key'); b.dataset.at = '[872, 328]'; placeAll();
  KEY.h = holdDown({ view, sec: 5, autoSec: 5, sound: false, hit: (e) => keyB.contains(e.target) && !KEY.wen, next: () => keyB.classList.contains('next'), onHint: (k) => { keyB.style.translate = k ? `0 ${Math.round(k * 80)}px` : ''; },
    onProgress: () => { if (!KEY.mine) { KEY.mine = true; sfx('clunk'); keyDraw(); } }, onRelease: () => { KEY.mine = false; keyDraw(); } }); keyDraw(); }
keyB.addEventListener('click', (e) => { e.stopPropagation(); if (KEY.h && !KEY.wen) KEY.h.auto(); });
// each frame of the count: the low tone rises with it while the child holds the key, and from three Wen's hand comes down if the key is up
function keyCount(left) { if (!KEY.h) return; if (KEY.mine) { if (!KEY.tone) KEY.tone = rising({ from: 110, to: 330 }); KEY.tone.set(1 - left / 5); }
  if (left <= 3 && !KEY.mine && !KEY.wen) { KEY.wen = true; wenHand.hidden = false; void wenHand.offsetWidth; wenHand.classList.add('on'); sfx('clunk'); keyDraw(); } }
tickers.push(() => { if (PAUSE.on && KEY.tone) { KEY.tone.stop(); KEY.tone = null; } });
function keyOff() { if (KEY.h) KEY.h.stop(); KEY.h = null; KEY.mine = KEY.wen = false; if (KEY.tone) KEY.tone.stop(); KEY.tone = null; keyB.hidden = true; keyB.classList.remove('next', 'down', 'held'); wenHand.hidden = true; if (bubbleEl && bubbleEl.classList.contains('key')) bubbleOff(); }
// the plates on the seven things that can be pinned
const PLATE = {};
for (const k of ['balloon', 'tick', 'forecast', 'hpanel', 'cam', 'zara', 'shake', 'engine', 'nav', 'drill']) { const p = el('button', 'tm-plate'); p.type = 'button'; p.dataset.tm = `plate-${k}`; p.dataset.pressOwn = ''; p.dataset.press = 'quiet'; p.dataset.item = k; p.hidden = true;
  p.innerHTML = SV(18, 18, '<circle cx="9" cy="9" r="6" fill="#c8402c" stroke="#1f2a44" stroke-width="2"/><path d="M9 14 L9 18" stroke="#1f2a44" stroke-width="2"/>');
  if (['shake', 'engine', 'nav', 'drill'].includes(k)) { p.style.right = '-12px'; p.style.top = '-12px'; CARD[k].append(p); } else { p.classList.add('tm-d'); layer.append(p); } PLATE[k] = p; }
const PLATE_AT = { balloon: [840, 82], tick: [884, 300], forecast: [1004, 186], hpanel: [820, 92], cam: [506, 96], zara: [840, 268] };
// bubbles: one at a time, each in its own place beside the person who speaks, never over a station
const BUB_AT = { gus: [292, 110], priya: [400, 122], crew: [540, 160], wen: [538, 104], imani: [884, 2] };   // Imani's wide bubble keeps 16 pixels clear of the edge
let bubbleEl = null;
function bubble(who, text) { bubbleOff(); const e = el('div', `tm-bubble ${who}${who === 'imani' ? ' wide' : ''}${S.hatch && S.phase !== 'held' ? ' hatch' : ''}`); e.dataset.tm = `bubble-${who}`; const n = el('span', 'who'); n.textContent = WD.who[who];
  e.append(n, document.createTextNode(text)); layer.append(e); speakable(e); bubbleEl = e; placeAll(); return e; }
function bubbleOff() { if (bubbleEl) bubbleEl.remove(); bubbleEl = null; }
// the "Go" of each station when the room is asked once more
const goMarks = [];
function goMark(st) { const e = el('div', 'tm-go tm-tell tm-d'); e.innerHTML = `${TEAL(22)}<span>${WD.choice.go}</span>`; e.dataset.at = st; layer.append(e); goMarks.push(e); placeAll(); }
// everything over the picture keeps its place in the design frame at 1280 by 720 and at 1366 by 768
function placeAll() {
  placeDesign(clockEl, 430, 6); placeDesign(wall, 8, 100); placeDesign(panel, 852, 88); placeDesign(tickList, 904, 312); placeDesign(desk, 0, 438);
  // (round 4: small faults) the opened balloon reading stands below the window's ring and between the Evidence Wall and Tick's ring, so that it covers no ring
  placeDesign(fwd, ...(S.fwd === 'balloon' ? [348, 248] : ['hpanel', 'cam', 'tick'].includes(S.fwd) && S.hatch ? [30, 104] : [372, 96])); placeDesign(tickSign, ...(S.hatch ? [1060, 306] : [668, 344]));
  placeDesign(hpanel, 676, 100); placeDesign(camScreen, 362, 104); placeDesign(zaraRing, 584, 276);
  placeDesign(crewWrap, 590, 282);
  for (const st of STATIONS) { const a = AT_ST[st]; if (st === 'crew') placeDesign(RING[st], 584, 276); else placeDesign(RING[st], a.ring[0] - a.ring[2], a.ring[1] - a.ring[2]);
    placeDesign(NAME[st], a.name[0], a.name[1]); NAME[st].style.transform += ' translateX(-50%)'; placeDesign(FIX[st], a.name[0] - 60, a.name[1] - 64); }
  placeDesign(LOOKR.window, 352, 110); placeDesign(LOOKR.tick, ...(S.hatch ? [894, 307] : [820, 296])); LOOKR.tick.style.width = S.hatch ? '170px' : '104px'; LOOKR.tick.style.height = S.hatch ? '137px' : '150px'; LOOKR.tick.classList.toggle('square', S.hatch); placeDesign(LOOKR.wen, 980, 110);
  for (const k of Object.keys(PLATE_AT)) placeDesign(PLATE[k], ...PLATE_AT[k]);
  if (bubbleEl) { const who = [...bubbleEl.classList].find((c) => BUB_AT[c]); placeDesign(bubbleEl, ...(bubbleEl.dataset.at ? JSON.parse(bubbleEl.dataset.at) : who === 'crew' && S.hatch && S.phase !== 'held' ? [344, 208] : BUB_AT[who] || [540, 104])); }
  for (const g of goMarks) { const a = AT_ST[g.dataset.at]; const [x, y] = g.dataset.at === 'imani' ? [1120, 120] : g.dataset.at === 'crew' ? [720, 252] : [a.ring[0], a.ring[1] - a.ring[2] - 4]; placeDesign(g, x, y); g.style.transform += ' translate(-50%, -100%)'; }
}
tickers.push(() => { placeAll(); document.body.classList.toggle('tm-out', VIEW.mode !== 'room'); });

// ---- "Pause": a small still yellow button at the left end of the band while the countdown clock runs ----------------------------------------------------
const pauseB = btn('', 'tm-pause', () => setPaused(!PAUSE.on)); pauseB.dataset.pressOwn = ''; pauseB.dataset.press = 'quiet'; pauseB.dataset.tm = 'pause'; pauseB.type = 'button';
function drawPause() { pauseB.innerHTML = `${PAUSE.on ? PLAY_SVG : PAUSE_SVG}<span>${PAUSE.on ? WD.play : WD.pause}</span>`; }
function setPaused(v) { PAUSE.on = !!v; drawPause(); document.body.classList.toggle('tm-paused', PAUSE.on); amb('murmur', PAUSE.on ? 0.0001 : 0.012, 0.1); }
drawPause();
tickers.push(() => { const t = document.getElementById('tray'), want = S.running || PAUSE.on; if (want && !pauseB.isConnected) t.prepend(pauseB); else if (!want && pauseB.isConnected) pauseB.remove(); });

// ---- the people turn round when they are asked ----------------------------------------------------------------------------------------------------
const TURN_TO = { gus: 0, priya: 0, wen: 0, imani: 0 };
tickers.push((_, dt) => { let moved = false; for (const k of Object.keys(TURN_TO)) { const d = TURN_TO[k] - TURN[k]; if (Math.abs(d) > 0.002) { TURN[k] += d * Math.min(1, dt * 5); moved = true; } } if (moved) turnTick(); });

// ---- which things can be pressed now, and which press is the next one (BRIEF.md, "Where the words wait, and which press is the next one") --------------
const LOOK_ORDER = ['balloon', 'tick', 'window', 'shake', 'wen'], HATCH_ORDER = ['hpanel', 'cam', 'zara', 'tick'];
const lookEl = (k) => (S.hatch && k === 'zara' ? zaraRing : k === 'balloon' ? panel : k === 'shake' ? CARD.shake : LOOKR[k]);
function decisionState() { return Object.fromEntries(Object.entries(DEC).map(([d, b]) => [d, b.classList.contains('off') ? 'off' : b.classList.contains('chosen') ? 'chosen' : b.classList.contains('can') ? 'can' : 'grey'])); }
function canDecide(d) { if (!['decide', 'pin'].includes(S.phase)) return false; if (d === 'go') return !(S.stopped && reading().high > TESTED_TO); if (d === 'wait') return !(S.waits >= 2 && !S.nextDay); return true; }
function drawDesk() {
  for (const [d, b] of Object.entries(DEC)) { const on = ['decide', 'pin'].includes(S.phase); b.classList.toggle('off', d === 'wait' && S.waits >= 2 && !S.nextDay && on);
    b.classList.toggle('can', on && canDecide(d) && S.decision !== d); b.classList.toggle('chosen', S.decision === d); b.disabled = !on || !canDecide(d); }
  const pinning = S.phase === 'pin';
  for (const [k, p] of Object.entries(PLATE)) p.hidden = !pinning || (S.hatch ? ['balloon', 'forecast'] : SHOWS).includes(k);
  tray.classList.toggle('lift', !!S.held); tray.classList.toggle('full', !!S.pinned);
  takeB.hidden = !(pinning && S.decision); updateNext(); }
function updateNext() { let pick = null;
  if (S.running || S.noPress || ['pages', 'held', 'know', 'decide', 'pin', 'end'].includes(S.phase)) pick = null;
  else if (S.phase === 'poll') { const bad = STATIONS.find((st) => S.go[st] === false); if (bad) pick = FIX[bad]; else { const st = STATIONS.find((x) => !S.asked.has(x)); pick = st ? RING[st] : (!mainB.hidden ? mainB : null); } }
  else if (S.phase === 'look') { const k = S.hatch ? HATCH_ORDER.find((x) => !S.seen.has(x)) : LOOK_ORDER.find((x) => !S.looked.has(x)); pick = k ? lookEl(k) : null; }
  else if (S.phase === 'balloon') pick = balloonB;
  const all = [...Object.values(RING), ...Object.values(FIX), ...Object.values(LOOKR), panel, ...Object.values(CARD), mainB, balloonB];
  for (const e of all) e.classList.toggle('next', e === pick && !e.hidden && !e.disabled); }
function drawLookRings() { const on = S.phase === 'look' || S.phase === 'decide' || S.phase === 'know';
  for (const [k, r] of Object.entries(LOOKR)) { if (r === hpanel || r === camScreen) r.classList.toggle('ringed', on && S.hatch); else r.hidden = !on || (k === 'zara' ? !S.hatch : S.hatch && k !== 'tick'); }
  panel.classList.toggle('ringed', on && !S.hatch); for (const k of CARD_KEYS) CARD[k].classList.toggle('ringed', on && !S.hatch); updateNext(); }

// ---- the Evidence Wall's cards and the one thing forward ------------------------------------------------------------------------------------------
function closeFwd() { S.fwd = null; fwd.hidden = true; fwd.innerHTML = ''; for (const k of CARD_KEYS) CARD[k].classList.remove('out'); }
function showFwd(key, html, plain = false) { S.fwd = key; fwd.className = `tm-fwd tm-d${plain ? ' plain' : ''}`; fwd.innerHTML = html; fwd.dataset.k = key; if (S.hatch) fwd.dataset.hatch = ''; else delete fwd.dataset.hatch; fwd.hidden = false; placeAll(); speakable(fwd); for (const k of CARD_KEYS) CARD[k].classList.toggle('out', key === k); }
function cardFwd(k) { const s = cardSentences(k); showFwd(k, `<h3>${BADGE[k](28)}${WD.titles[k]}</h3>${s.map((x) => `<p>${x}</p>`).join('')}`); }
function clickCard(k) {
  if (S.phase === 'pages' || S.phase === 'held') return;
  if (S.phase === 'pin') { pinClick(k); return; }
  if (S.fwd === k) { closeFwd(); sfx('pock'); return; }
  sfx('swish'); cardFwd(k); S.opened.add(k);
  if (['look', 'know', 'decide'].includes(S.phase)) lookAt(k, true);
  reviewFound(CARD[k]); }
function reviewFound(at) { if (S.asked.size === 5 && STATIONS.every((st) => S.go[st]) && S.opened.size) found(DISCOVERIES, 'count.review', { at: centreOf(at) }); }
document.addEventListener('pointerdown', (e) => { if (S.fwd && !e.target.closest('.tm-fwd, .tm-card, .tm-panel, .tm-hpanel, .tm-cam, .tm-ring, .tm-plate, .band, .press-corner')) closeFwd(); }, true);

// ---- the poll (steps 1 to 4) ------------------------------------------------------------------------------------------------------------------------
function answerOf(st) { const fixed = S.fixes.includes(REC_STATION[st]);
  if (st === 'gus') return S.go.gus === false ? WD.gus.no : fixed ? WD.gus.fixed : (RV.engine.last || {}).damage ? WD.gus.replaced : WD.gus.go;
  if (st === 'priya') { if (S.go.priya === false) return WD.priya.no(list(((RV.shake.last || {}).loose || [loosePart()]).map((p) => PART[p] || p))); if (fixed) return WD.priya.fixed(PART[S.fixPart] || S.fixPart); return WD.priya.go((RV.shake.braces || []).length); }
  if (st === 'crew') { if (S.go.crew === false) return WD.crew.no; if (fixed) return WD.crew.fixed; return ((RV.nav.solved || []).length >= 3) ? WD.crew.go3 : WD.crew.go2; }
  if (st === 'imani') return S.go.imani === false ? WD.imani.no : fixed ? WD.imani.fixed : WD.imani.go;
  return S.nextDay || S.hatch ? WD.wen.next : WD.wen.go; }
async function ask(st) {
  if (S.phase !== 'poll' || S.noPress) return; if (S.asked.has(st) && S.go[st] !== false) { bubble(st, answerOf(st)); return; }
  S.asked.add(st); RING[st].hidden = true; sfx('note');
  if (TURN_TO[st] !== undefined) TURN_TO[st] = 1; if (st === 'crew') { call(zara, 'wave'); }
  const ok = readyNow(st); S.go[st] = ok; bubble(st, answerOf(st)); lamp(st, ok ? 'go' : 'no'); sfx(ok ? 'ding' : 'clunk');
  const card = CARD_OF[st]; if (card) { const k = card === 'abort' ? 'drill' : card; CARD[k].classList.remove('gleam'); void CARD[k].offsetWidth; CARD[k].classList.add('gleam'); }
  if (!ok) { FIX[st].hidden = false; says([st === 'priya' ? WD.priya.fix(PART[loosePart()]) : WD[st].fix]); }
  afterAsk(); }
function afterAsk() {
  if (STATIONS.every((st) => S.asked.has(st) && S.go[st])) allGo();
  else if (!STATIONS.some((st) => S.go[st] === false)) says([WD.poll]);
  reviewFound(wall); updateNext(); }
async function fix(st) { if (S.noPress) return; FIX[st].hidden = true; S.noPress = true; layer.dataset.tmBusy = ''; bubbleOff(); updateNext(); sfx('steps');
  if (st === 'gus') { call(gus, 'pose', 'clip'); await pwait(0.6); sfx('rumble'); amb('engine', 0.05, 0.5); await pwait(1.6); amb('engine', 0.0001, 0.6); await pwait(0.8); call(gus, 'pose', 'sit'); }
  else if (st === 'priya') { const p = loosePart(); S.fixPart = p; sfx('ratchet'); await pwait(1.2); try { K.setBrace(p, true); } catch (e) { /* the base may not brace this part */ } sfx('clunk'); await pwait(1.8); }
  else if (st === 'crew') { await ptw(2.4, (q) => { CREW.lean = Math.sin(q * Math.PI * 3) * 0.6; }); CREW.lean = 0; sfx('clack'); await pwait(0.6); }
  else if (st === 'imani') { call(imani, 'pose', 'clip'); for (let i = 0; i < 3; i++) { await pwait(0.7); sfx('plug'); } await pwait(0.9); call(imani, 'pose', 'stand'); }
  S.fixes.push(REC_STATION[st]); if (st === 'priya' && !S.fixPart) S.fixPart = loosePart(); S.go[st] = true; drawCards();
  const card = CARD_OF[st]; if (card) { const k = card === 'abort' ? 'drill' : card; CARD[k].classList.remove('gleam'); void CARD[k].offsetWidth; CARD[k].classList.add('gleam'); }
  S.noPress = false; delete layer.dataset.tmBusy; lamp(st, 'go'); sfx('ding'); bubble(st, answerOf(st)); afterAsk(); }
function allGo() { S.phase = 'poll'; setStep('all-go'); call(imani, 'nod'); TURN_TO.imani = 1; bubble('imani', WD.allGoImani); says([WD.allGo]);
  mainB.textContent = WD.start; mainB.dataset.tm = 'start'; mainB.hidden = false; updateNext(); }
let mainWait = null;
mainB.addEventListener('click', (e) => { e.stopPropagation(); const f = mainWait; if (f) { mainWait = null; f(); return; } if (mainB.dataset.tm === 'start' && S.phase === 'poll') startClock(); });

// ---- the count and the warning (steps 5 and 6) -----------------------------------------------------------------------------------------------------
async function countTo(to, sec, real = false) { const from = S.n; let shown = from;
  await ptw(sec, (q) => { const n = Math.round(from + (to - from) * q); if (n !== shown) { shown = n; setClock(n); sfx('beep'); } }, real); setClock(to); }
async function startClock(fromN = 60) {
  mainB.hidden = true; bubbleOff(); closeFwd(); for (const st of STATIONS) RING[st].hidden = true; S.phase = 'count'; setStep('count'); S.running = true; says([' ']); updateNext();
  TURN_TO.gus = 0; TURN_TO.priya = 0; TURN_TO.imani = 0; TURN_TO.wen = 0.2; setClock(fromN); amb('murmur', 0.006, 1);
  // Tick's checklist scrolls, line by line, each with a small teal circle
  const lines = Math.max(0, fromN - 52); let shown = 0; tickList.innerHTML = tickListHTML(false, 0);
  const sc = (_, dt) => { if (S.phase !== 'count') { tickers.splice(tickers.indexOf(sc), 1); return; } const want = Math.min(12, Math.floor((60 - S.n + 0.5) * 12 / 8)); if (want !== shown) { shown = want; tickList.innerHTML = tickListHTML(false, shown); } };
  tickers.push(sc);
  await countTo(52, Math.max(0.1, lines), false); tickList.innerHTML = tickListHTML(false, 12);
  await warning(); }
async function warning() {
  S.phase = 'warning'; setStep('warning'); sfx('chime'); bell(true); if (S.hatch) drawHatch(true); else panel.classList.add('warning'); call(wen, 'pose', 'stand'); TURN_TO.wen = 0.6;
  showTickSign(); call(tick, 'eyes', 'teal');
  call(imani, 'pose', 'point'); bubble('imani', WD.holdImani); await countTo(50, 2);
  sfx('clunk'); setClock(50, WD.clock.holding, true); S.running = false; call(imani, 'pose', 'stand'); amb('murmur', 0.012, 1);
  S.phase = 'held'; setStep('held'); updateNext(); await H(S.hatch ? WD.hatch.held : WD.held);
  startLook(); }
function showTickSign() { tickSign.textContent = S.hatch ? WD.hatch.tick : WD.tickSign; tickSign.classList.toggle('below', S.hatch); tickSign.hidden = false; speakable(tickSign); }
function startLook() { S.phase = 'look'; setStep('look'); if (!S.hatch) tickSign.hidden = true;   /* on the hatch run Tick's sign covers no ring, and it stays until the child looks at something */ bubble('imani', WD.waitImani); says([WD.lookCloser]); drawLookRings(); }

// ---- looking closer (steps 7 and 8) ---------------------------------------------------------------------------------------------------------------
function lookAt(k, fromCard = false) {
  if (S.hatch && S.phase === 'pin') { if (['hpanel', 'cam', 'zara', 'tick'].includes(k)) pinClick(k); return; }
  if (S.hatch && k !== 'balloon') { lookHatch(k); return; }
  if (S.phase === 'pin') { if (['balloon', 'tick', 'wen'].includes(k)) pinClick(k === 'wen' ? 'forecast' : k); return; }
  if (!['look', 'know', 'decide'].includes(S.phase) && !(k === 'balloon')) return;
  if (S.hatch || !['look', 'know', 'decide'].includes(S.phase)) { if (S.phase === 'pages' || S.phase === 'held') return; toggleBalloon(); return; }
  S.looked.add(k); let words = null;
  if (k === 'balloon') { if (S.fwd === 'balloon') { closeFwd(); return; } sfx('swish'); showFwd('balloon', `<h3>${BALLOON_PIC(28)}${WD.panel}</h3>${panelSVG(reading(), true)}`); words = [WD.lookBalloon(reading())]; }
  else if (k === 'tick') { if (S.fwd === 'tick') { closeFwd(); return; } sfx('ratchet'); call(tick, 'print', ['']); showFwd('tick', `<h3>${TICK_PIC(28)}</h3><div class="tm-ticklist big">${tickListHTML(true)}</div>`); words = [WD.lookTick]; }
  else if (k === 'window') { closeFwd(); sfx('whoosh'); clouds.forEach((m) => { m.material.opacity = 0.75; }); WINDOW.cloudSpeed = 2.2; setTimeout(() => { clouds.forEach((m) => { m.material.opacity = 0.3; }); WINDOW.cloudSpeed = 1; }, 3500); words = [WD.lookWindow]; }
  else if (k === 'wen') { closeFwd(); TURN_TO.wen = 1; bubble('wen', WD.lookWen); sfx('note'); }
  else if (k === 'shake') { words = [WD.lookShake, shake3Line()]; if (!fromCard) cardFwd('shake'); }
  else if (['engine', 'nav', 'drill'].includes(k)) { words = [WD.lookCard(WD.topics[k])]; if (!fromCard) cardFwd(k); }
  if (words && S.phase !== 'know') says(words.filter(Boolean));
  if ((k === 'tick' && S.looked.has('balloon')) || (k === 'balloon' && S.looked.has('tick'))) awardCompare(k);
  updateNext();
  if (S.phase === 'look' && S.looked.size >= 2 && !S.knowShown) knowHold(); }
function awardCompare(k) { let got = false; try { got = !!(JSON.parse(localStorage.getItem(DISCOVERIES.key)) || {}).got['count.compare']; } catch (e) { /* not yet */ } if (!got) markCompare(S.hatch); found(DISCOVERIES, 'count.compare', { at: centreOf(fwd.hidden ? lookEl(k) : fwd) }); }
// the four things to look at on the run with the hatch warning; the cards of the wall can still be read, and they say nothing about the hatch
function lookHatch(k) { if (!['look', 'know', 'decide'].includes(S.phase) || !['hpanel', 'cam', 'zara', 'tick'].includes(k)) return; tickSign.hidden = true;
  if (k !== 'zara' && S.fwd === k) { closeFwd(); return; } S.seen.add(k);
  if (k === 'hpanel') { sfx('swish'); showFwd('hpanel', `<h3>${HATCH_PIC(28)}${WD.tags.hpanel}</h3><div class="tm-hatchbig">${lampsHTML(S.warned)}</div><p>${WD.hatch.panel}</p>`); }
  else if (k === 'cam') { sfx('swish'); showFwd('cam', `<h3>${CAM_PIC(28)}${WD.tags.cam}</h3><p>${WD.hatch.cam}</p>`); const c = document.createElement('canvas'); c.className = 'tm-campic'; c.width = camPic.width; c.height = camPic.height; c.getContext('2d').drawImage(camPic, 0, 0); fwd.querySelector('h3').after(c); }
  else if (k === 'zara') { closeFwd(); call(zara, 'wave'); bubble('crew', WD.hatch.zara); sfx('note'); }
  else { sfx('ratchet'); call(tick, 'print', ['']); showFwd('tick', `<h3>${TICK_PIC(28)}</h3><div class="tm-ticklist big">${tickListHTML(true)}</div>`); }
  if (S.seen.has('tick') && SHOWS.some((x) => S.seen.has(x))) awardCompare(k === 'zara' ? 'zara' : k);
  updateNext(); if (S.phase === 'look' && S.seen.size >= 2 && !S.knowShown) knowHold(); }
function toggleBalloon() { if (S.fwd === 'balloon') { closeFwd(); return; } sfx('swish'); showFwd('balloon', `<h3>${BALLOON_PIC(28)}${WD.panel}</h3>${panelSVG(reading(), true)}`); }
function shake3Line() { const tried3 = (RV.shake.tried || []).some((t) => t.strength === 3); if (!tried3) return WD.shakeNo3;
  const loose = Object.entries(RV.shake.seen || {}).filter(([, v]) => v.some((x) => x.strength === 3 && x.state === 'loose')).map(([p]) => PART[p] || p); return loose.length ? WD.shake3(list(loose)) : ''; }
async function knowHold() { S.knowShown = true; S.phase = 'know'; setStep('know'); updateNext();
  // the child may go on looking before pressing "Next"; a later look replaces Florence's words, and the sum comes back with the button
  await H(S.hatch ? WD.hatch.know : WD.know(reading().high)); S.phase = 'decide'; setStep('decide'); decideNow(); }

// ---- the decision (steps 9 to 11) ---------------------------------------------------------------------------------------------------------------------
function decideNow(extra = []) { S.phase = 'decide'; S.decision = null; S.pinned = null; drawTray(); drawLookRings();
  const w = [...extra]; if (S.hatch ? !S.hatchMeanings : !S.meaningsSaid) { if (S.hatch) S.hatchMeanings = true; else S.meaningsSaid = true; w.push(...WD.meaningLines.map((x, i) => (S.hatch && i === 1 ? WD.hatch.meaningWait : x))); } if (w.length) says(w); S.line = w; drawDesk(); setStep(S.nextDay ? 'next-morning' : 'decide'); }
async function choose(d) {
  if (!canDecide(d) || S.decision === d) return; sfx('thunk'); const first = !S.decision; S.decision = d;
  if (S.phase === 'pin') { drawDesk(); if (S.pinned) answer(); return; }
  S.phase = 'pin'; setStep('pin'); closeFwd(); drawDesk();
  if (first && !S.pinPageDone) { S.pinPageDone = true; await pinPage(); } else says([WD.pin]); }
async function pinPage() { setStep('pin-try'); S.touched = false; for (const p of Object.values(PLATE)) p.dataset.instructTry = ''; tray.dataset.instructTry = ''; for (const k of CARD_KEYS) CARD[k].dataset.instructTry = '';
  panel.dataset.instructTry = ''; takeB.dataset.instructTry = ''; for (const b of Object.values(DEC)) b.dataset.instructTry = '';
  const P = [{ say: [WD.pin], show() { point(tray, { pad: 8 }); },
    tryIt: { ready: () => S.touched, showMe: async () => { const p = PLATE.engine;
      await ghost([{ at: () => centreOf(p), press: true, then: () => { pickUp('engine', true); S.touched = false; } },
        { at: () => centreOf(CARD.engine), ms: 900, press: true, then: () => { putBack(); S.touched = false; } }]); } } }];
  S.onPinPage = true; await pages(P, { say: says, tray: setTray, button: btn, seen: 'rocketbase.count.pin' }); S.onPinPage = false; point(null);
  for (const e of [...Object.values(PLATE), tray, panel, takeB, ...Object.values(DEC), ...CARD_KEYS.map((k) => CARD[k])]) delete e.dataset.instructTry;
  if (S.held) putBack(); setStep('pin'); if (S.pinned) answer(); else says([WD.pin]); }
// pinning: drag a plate to the tray, or click a plate and then click the tray
let pend = null;
const heldCard = el('div', 'tm-held-card'); heldCard.hidden = true; document.body.append(heldCard);
function tag(k) { return WD.tags[k] || WD.titles[k]; }
function pickUp(k, click) { if (S.phase !== 'pin') return; S.held = { item: k, click, fresh: click }; S.touched = true; heldCard.innerHTML = `${PIC[k](20)} ${tag(k)}`; heldCard.hidden = false; PLATE[k].classList.add('held'); sfx('pock'); drawDesk();
  const c = centreOf(PLATE[k]); heldCard.style.left = `${c.x}px`; heldCard.style.top = `${c.y}px`; }
function putBack() { if (!S.held) return; PLATE[S.held.item].classList.remove('held'); S.held = null; heldCard.hidden = true; sfx('pock'); drawDesk(); }
function pinIt(k) { if (S.held) PLATE[S.held.item].classList.remove('held'); S.held = null; heldCard.hidden = true; S.pinned = k; S.touched = true; sfx('pop'); setTimeout(() => sfx('thud'), 90); drawTray(); drawDesk(); answer(); }
function pinClick(k) { if (S.phase !== 'pin') return; if (S.held && S.held.item === k) { putBack(); return; } pickUp(k, true); S.held.fresh = false; }
for (const p of Object.values(PLATE)) {
  p.addEventListener('pointerdown', (e) => { if (S.phase !== 'pin' || document.querySelector('.ins-ghost')) return; e.preventDefault(); e.stopPropagation(); const k = p.dataset.item;
    if (S.held) { if (S.held.item === k) { putBack(); return; } PLATE[S.held.item].classList.remove('held'); S.held = null; }
    pend = { x: e.clientX, y: e.clientY, drag: false }; pickUp(k, false);
    const up = (ev) => { document.removeEventListener('pointerup', up, true); const q = pend; pend = null; if (!S.held) return;
      if (q && q.drag) { ev.stopPropagation(); dropAt(ev.clientX, ev.clientY); } else { S.held.click = true; S.held.fresh = true; } };
    document.addEventListener('pointerup', up, true); });
  p.addEventListener('click', (e) => { e.stopPropagation(); }); }
document.addEventListener('pointermove', (e) => { if (!S.held || document.querySelector('.ins-ghost')) return; heldCard.style.left = `${e.clientX}px`; heldCard.style.top = `${e.clientY}px`;
  if (pend && !pend.drag && Math.hypot(e.clientX - pend.x, e.clientY - pend.y) > 6) pend.drag = true; }, true);
document.addEventListener('click', (e) => { if (!S.held || !S.held.click) return; if (S.held.fresh) { S.held.fresh = false; return; } if (e.target.closest('.press-corner, .band')) return;
  e.stopPropagation(); e.preventDefault(); dropAt(e.clientX, e.clientY); }, true);
function dropAt(x, y) { const hits = document.elementsFromPoint(x, y); if (hits.some((h) => h.closest && h.closest('.tm-tray'))) pinIt(S.held.item); else putBack(); }
tickers.push(() => { const g = document.querySelector('.ins-ghost'); if (!g || !S.held) return; const r = g.getBoundingClientRect(); heldCard.style.left = `${r.left + 14}px`; heldCard.style.top = `${r.top + 14}px`; });
function drawTray() { tray.querySelector('.tm-pinned')?.remove(); if (S.pinned) { const c = el('div', 'tm-pinned'); c.innerHTML = `<i class="pin"></i>${PIC[S.pinned](22)}<span>${tag(S.pinned)}</span>`; tray.append(c); }
  tray.classList.toggle('full', !!S.pinned); }
// Florence answers from what was pinned, without a tick or a cross; then the way on keeps the decision with its evidence
function answer() { const d = S.decision, k = S.pinned, h = reading().high; if (!d || !k || S.onPinPage) return;
  if (S.nextDay && d !== 'go') { says([WD.nothingToWait]); setTray([]); setTimeout(() => { if (S.phase === 'pin' && S.nextDay) { S.phase = 'decide'; decideNow(); } }, 2600 / SPEED); return; }
  let w;
  if (S.hatch) w = hatchCovers(d, k, S.waits) ? (d === 'go' ? WD.hatch.coveredGo : WD.hatch.coveredWait) : WD.hatch.guide;
  else if (covers(d, h, k)) w = WD.covered(WD.choice[d], WD.names[k], h);
  else if (k === 'forecast') w = WD.hope;
  else if (k === 'tick') w = `${WD.lookTick} ${WD.pinOther}`;
  else if (['engine', 'nav', 'drill'].includes(k)) w = WD.notAbout(WD.topics[k]);
  else w = WD.pinOther;
  says([w]); const kb = btn(WD.keep, 'sun', () => keep()); kb.type = 'button'; kb.dataset.tm = 'keep'; setTray([kb]); updateNext(); }
takeB.addEventListener('click', (e) => { e.stopPropagation(); if (S.phase !== 'pin') return; sfx('pock'); if (S.held) putBack(); setTray([]); decideNow(S.line); });
function keep() { const d = S.decision, k = S.pinned, r = reading(); if (!d || !k || S.phase !== 'pin') return; setTray([]); sfx('ring');
  const cov = S.hatch ? hatchCovers(d, k, S.waits) : covers(d, r.high, k); const dec = { time: timeOfDay(), highWind: r.high, hatch: S.hatch, choice: d, pinned: k, covered: cov, stopped: false }; S.run.push(dec); C.decisions += 2;
  if (cov) found(DISCOVERIES, 'count.justify', { at: centreOf(tray) });
  S.phase = 'acting'; S.decision = d; drawDesk(); for (const p of Object.values(PLATE)) p.hidden = true; takeB.hidden = true;
  if (d === 'wait') return waited(); if (d === 'nogo') return noGo(); return r.high > TESTED_TO ? failsafe(dec) : launch(); }

// ---- Wait: a balloon goes up (step 11) -------------------------------------------------------------------------------------------------------------
async function waited() { if (S.hatch) return hatchWait(); S.phase = 'balloon'; setStep('balloon'); balloonB.hidden = false; updateNext();
  await new Promise((res) => { mainWait = null; balloonB.onclick = (e) => { e.stopPropagation(); balloonB.onclick = null; res(); }; });
  balloonB.hidden = true; S.noPress = true; S.phase = 'rising'; setStep('balloon-up'); updateNext(); sfx('squeak'); setTimeout(() => sfx('whoosh'), 300);
  const h0 = S.hour || 5.67, t0 = timeOfDay(); const [hh, mm] = t0.split(':').map(Number); const m0 = hh * 60 + mm;
  await ptw(6, (q) => { balloonAt(easeIO(q)); B.setTime(h0 + q * 0.333); const m = m0 + Math.round(q * 20); setTod(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`); });
  balloonAt(0); S.hour = h0 + 0.333; S.waits++; S.ri = Math.min(READINGS.length - 1, S.ri + 1); setTod(reading().time); drawPanel(); sfx('note'); S.noPress = false;
  S.dec = null; S.decision = null; S.pinned = null; drawTray();
  const r = reading(); const extra = [WD.reading(r.high)];
  if (r.high <= TESTED_TO) { panel.classList.remove('warning'); bell(false); bubble('wen', WD.droppedWen); TURN_TO.wen = 1; extra.push(WD.noMoreWait); }
  S.phase = 'decide'; decideNow(extra); }

// ---- Wait on the run with the hatch warning: Tomas presses the hatch from inside, and nothing changes ------------------------------------------------------
async function hatchWait() { S.phase = 'rising'; S.noPress = true; drawLookRings(); setStep('hatch-wait'); says([WD.hatch.pressing]); bubbleOff(); tickSign.hidden = true; updateNext(); const [hh, mm] = timeOfDay().split(':').map(Number), m0 = hh * 60 + mm;
  let struck = 0; await ptw(WAIT_SECONDS, (q) => { pressHatch(q); if (struck < 2 && q > 0.35 + struck * 0.2) { struck++; sfx('clunk'); } const m = m0 + Math.round(q * WAIT_MINUTES); setTod(`${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`); }); pressHatch(1);
  S.hour = (S.hour || 5.67) + WAIT_MINUTES / 60; B.setTime(S.hour); S.waits++; S.noPress = false; S.phase = 'decide'; decideNow([WD.hatch.waited]); }

// ---- No-Go, and the next morning (step 11) --------------------------------------------------------------------------------------------------------------
async function noGo() { S.phase = 'held'; setStep('no-go'); if (S.hatch) { drawLookRings(); bubbleOff(); } bubble('imani', WD.noGoRoom); call(imani, 'nod'); TURN_TO.gus = 1; TURN_TO.priya = 1; await pwait(1.2);
  call(gus, 'lean', -0.3); call(priya, 'lean', -0.3); call(zara, 'wave'); CREW.grin = 1; await pwait(1.0); call(gus, 'lean', 0); call(priya, 'lean', 0);
  bubble('imani', WD.noGoImani); await H(S.hatch ? WD.hatch.nogo : WD.noGo);
  bubbleOff(); S.noPress = true; updateNext(); fade.classList.add('on'); await pwait(1.5, true);
  S.nextDay = true; S.stopped = false; S.hour = 5.67; B.setTime(5.67); setTod('05:40'); setClock(WD.clock.tminus(50), '', false); clockEl.querySelector('.time').textContent = WD.clock.nextMorning; if (S.hatch) drawHatch(false);
  panel.classList.remove('warning'); bell(false); drawPanel(); TURN_TO.gus = 0; TURN_TO.priya = 0; for (const st of STATIONS) lamp(st, 'go'); tickSign.hidden = true;
  await pwait(1.5, true); fade.classList.remove('on'); await pwait(1.6, true); setClock(50, WD.clock.holding, false); S.noPress = false; setStep('next-morning');
  if (S.hatch) { S.phase = 'held'; updateNext(); await H(WD.nextMorning); return launch(); }   // both lamps are steady and there is no warning, so the count runs to the launch
  decideNow([WD.nextMorning]); }

// ---- Go while the high wind is above 50: the fail-safe stops the count (step 11) -----------------------------------------------------------------------
async function failsafe(dec) { S.phase = 'counting'; setStep('failsafe'); S.running = true; clockEl.classList.remove('stop'); setClock(S.n, ''); sfx('beep'); updateNext();
  await countTo(10, 10); S.running = false; sfx('clunk'); setClock(10, WD.clock.fail, true); dec.stopped = true; S.stopped = true;
  bubble('imani', WD.failImani); TURN_TO.imani = 1; decideNow([WD.fail]); setStep('failsafe'); }

// ---- the launch (steps 12 to 15) ---------------------------------------------------------------------------------------------------------------------------
async function launch() { S.phase = 'launch'; setStep('go'); S.noPress = true; updateNext(); bubble('imani', WD.sayGo); closeFwd(); drawLookRings(); for (const r of Object.values(LOOKR)) r.hidden = true;
  tickSign.hidden = true; panel.classList.remove('warning'); bell(false); clockEl.classList.remove('stop');
  const order = ['gus', 'priya', 'crew', 'wen', 'imani']; for (const st of order) { await pwait(0.55, true); sfx('note'); goMark(st); lamp(st, 'go'); }
  await pwait(0.3, true); S.hour = Math.max(S.hour || 5.67, 6.3); B.setTime(S.hour + 0.1); bubbleOff(); S.noPress = false;
  // the last count: to 10 at speed, then the last ten figures each one real second, very large on the wall
  breath({ sec: 0.4 }); S.running = true; setStep('last-count'); setClock(S.n, ''); updateNext();
  if (S.n > 10) await countTo(10, 4, true);
  clockEl.classList.add('big'); amb('murmur', 0.0001, 0.6); says([WD.tenSeconds]); wenOut(true); glow(0.1); music({ mood: 'alone', sec: 0.3 }); music({ layer: 'pulse', on: true, sec: 1 }); music({ layer: 'shaker', on: false });
  for (let n = 10; n >= 1; n--) { setClock(n); clockEl.querySelector('.time').textContent = String(n); sfx('beep'); if (n === 5) keyOn(); if (n === 6) { sfx('hiss'); padSteam(30, 1); } if (n === 3) { sfx('rumble'); amb('engine', 0.08, 1); } await ptw(1, (q) => { if (n <= 5) keyCount(n - q); if (n <= 6) padSteam(2, 0.6 + (6 - n) * 0.1); if (n <= 3) setFlame(0.3 + (3 - n + q) * 0.22); }, true); }
  keyOff(); setClock(WD.clock.lift); clockEl.classList.add('lift'); S.running = false; for (const g of goMarks.splice(0)) g.remove();
  await liftOff(); }
// ?at=liftoff-room, liftoff-lawn and liftoff-beach play the lift-off up to two seconds into that view and stop there, for checking the three pictures
const STEAM = (new URLSearchParams(location.search).get('liftsteam') || '2,0.8').split(',').map(Number); // (proud test, round 2, item 1b) less steam in the room view, so the flame is seen
const QS3 = new URLSearchParams(location.search), LAWN_RISE = (QS3.get('lawnrise') || '4,34').split(',').map(Number), LAWN_STEAM = (QS3.get('lawnsteam') || '3,1.4').split(',').map(Number), ROOM_RISE = +(QS3.get('roomrise') || 60), ROOM_FLAME = +(QS3.get('roomflame') || 1.7), LAWN_FLAME = +(QS3.get('lawnflame') || 1.3), LAWN_COL = (QS3.get('lawncol') || '0,1').split(',').map(Number), LAWN_TRAIL = +(QS3.get('lawntrail') || 0), FREEZE_Q = +(QS3.get('freezeq') || 0.5), BEACH_T = (QS3.get('beacht') || '0.2,1').split(',').map(Number), BEACH_FLAME = +(QS3.get('beachflame') || 1.3), BEACH_CLIMB = QS3.has('beacht') ? null : (QS3.get('beachclimb') || '34,78,3,0,0').split(',').map(Number);   // beachclimb: height at the start, at the end, how far east it leans by the end, puffs each frame, their size; ?beacht brings back the old flight along the trail (round 3: these values are now the default, the switches stay for checking)
const LIFT_AT = { 'liftoff-room': 0, 'liftoff-lawn': 1, 'liftoff-beach': 2 }, FREEZE = LIFT_AT[AT];
function viewTw(v, sec, f) { if (FREEZE === undefined) return ptw(sec, f, true); if (v < FREEZE) { f(1); return Promise.resolve(); }
  return ptw(sec * FREEZE_Q, (q) => f(q * FREEZE_Q), true).then(() => new Promise(() => { tickers.push(() => f(FREEZE_Q)); })); }
let PX0 = 0;
async function liftOff() { PX0 = K.root.position.x; S.noPress = true; setStep('liftoff'); updateNext(); S.launched = { day: S.nextDay ? 4 : 3, time: S.nextDay ? '05:44' : (S.waits >= 2 ? '06:24' : timeOfDay()) };
  amb('engine', 0.22, 1); amb('hum', 0.05, 1); FLAME.size = ROOM_FLAME; setFlame(1);
  // first, from the room: the plume fills the lower window, its light floods every face, Kestrel rises past the window frame and the room stands
  says([WD.lift[0]]); TURN_TO.gus = 0; TURN_TO.priya = 0; VIEW.shake = 1;
  // (proud test, round 1, item L1a) the crew screen and the wind panel step aside for these four seconds, the whole window shows, and Imani looks up at it
  layer.classList.add('lifting'); liftRoom(true); { const kp = new THREE.Vector3(); K.root.getWorldPosition(kp); imani.look([kp.x, kp.y + 10, kp.z]); }
  let stood = false;
  await viewTw(0, 4, (q) => { rise(ROOM_RISE * q * q); padSteam(STEAM[0], STEAM[1]); if (q > 0.3 && !stood) { stood = true; call(gus, 'cheer'); call(priya, 'cheer'); call(wen, 'cheer'); sfx('ring'); } }, true);
  // second, from the open grass south of the base, among the crowd (round 3)
  layer.classList.remove('lifting'); setView('lawn'); wenOut(false); FLAME.size = LAWN_FLAME;
  // (engagement round, item RB-3) the light comes first: for one second the flame and its light on the crowd grow in silence and the shadows lengthen. Then the roar reaches them
  B.setWind(0); gust(0); VIEW.shake = 0; amb('engine', 0.0001, 0.12); amb('hum', 0.0001, 0.12); music({ layer: 'pulse', on: false, sec: 0.2 });
  { const light = (q) => { setFlame(0.12 + 0.88 * q); lawnDawn(q); rise(LAWN_RISE[0]); plume(true); trail(0); }; if (FREEZE === undefined) await ptw(1, light, true); else light(1); }
  amb('engine', 0.22, 0.15); amb('hum', 0.05, 0.3); sfx('rumble'); sfx('whoosh'); says([WD.lift[1]]); B.setWind(1); gust(1); if (B.gulls) call(B.gulls, 'lift', 6); jolt(cam, { strength: 3 }); VIEW.shake = 0.6;
  await viewTw(1, 4, (q) => { const h = LAWN_RISE[0] + q * (LAWN_RISE[1] - LAWN_RISE[0]); rise(h); padSteam(LAWN_STEAM[0], LAWN_STEAM[1]); if (LAWN_COL[0]) column(LAWN_COL[0], LAWN_COL[1]); plume(true); trail(LAWN_TRAIL ? Math.max(0, h - 2) / 260 : 0); }, true);
  // third, from the same place on the grass, looking up: Kestrel climbs straight on and out of the top of the picture (round 3)
  setView('beach'); FLAME.size = BEACH_FLAME; setFlame(1); says([WD.lift[2]]); VIEW.shake = 0;
  music({ mood: null, sec: 2 }); music({ layer: 'pulse', on: null, sec: 1 }); music({ layer: 'shaker', on: null }); music({ stage: 3 });   // Kestrel has cleared the tower, and the music comes back at its fullest
  await viewTw(2, 4, (q) => { if (BEACH_CLIMB) { const [h0, h1, lean, n, k] = BEACH_CLIMB; rise(h0 + (h1 - h0) * q); K.root.position.x = PX0 + lean * q * q; K.root.rotation.z = -Math.atan2(2 * lean * q, h1 - h0); trail(0); if (n) column(n, k || 2); plume(true); padSteam(1, 1.2); return; } const t = Math.min(1, BEACH_T[0] + q * (BEACH_T[1] - BEACH_T[0])); trail(t); const p = trailPoint(t), p2 = trailPoint(Math.min(1, t + 0.01)); K.root.position.copy(p); K.root.lookAt(p2); K.root.rotateX(Math.PI / 2); if (B.dishHead) B.dishHead.rotation.x = -q * 0.6; }, true);
  // back in the room: the pad is empty, blackened and steaming
  FLAME.size = 1; setFlame(0); plume(false); gust(0); sunBack(); K.root.visible = false; if (BEACH_CLIMB) { K.root.position.x = PX0; K.root.rotation.z = 0; } scorch(true); setView('room'); amb('engine', 0.0001, 1.5); amb('hum', 0.0001, 1.5); sfx('ring');
  TURN_TO.gus = 1; TURN_TO.priya = 0.6; call(gus, 'cheer'); call(imani, 'nod'); CREW.lean = 1; CREW.grin = 1; padSteam(12, 1); S.noPress = false;
  S.phase = 'held'; setStep('in-space'); updateNext(); bubble('crew', WD.inSpace);
  await H(WD.zaraCalls); bubbleOff(); await result(); }

// ---- the result, evidence first (step 16) -------------------------------------------------------------------------------------------------------------
function resultSentence(run) { if (S.hatch) { const l = run[run.length - 1]; return l.choice === 'go' && l.covered ? WD.hatch.resultGo : WD.hatch.resultOther(WD.choice[l.choice]); }
  const ng = run.findIndex((d) => d.choice === 'nogo'), st = run.find((d) => d.stopped), last = run[run.length - 1];
  if (ng >= 0) return st ? WD.resultStoppedNoGo(st.highWind) : WD.resultNoGo;
  if (st) return WD.resultStopped(st.highWind, last.highWind);
  return WD.resultWait; }
function drawRows() { rowsEl.innerHTML = ''; const show = S.runs.length <= 2 ? S.runs : [S.runs[0], S.runs[S.runs.length - 1]];
  show.forEach((run, i) => { const row = el('div', 'tm-row'); row.style.top = `${244 + i * 40}px`;
    for (const d of run.slice(0, 5)) { const b = el('button', `tm-dec${d.covered ? '' : ' another'}`); b.type = 'button'; b.dataset.tm = 'row-card'; b.dataset.pressOwn = ''; b.dataset.press = 'quiet';
      b.innerHTML = `<small>${d.time}</small>${WD.choice[d.choice]}`; b.addEventListener('click', (e) => { e.stopPropagation(); if (S.fwd === `row-${d.time}`) { closeFwd(); return; } sfx('swish'); showFwd(`row-${d.time}`, `<h3>${PIC[d.pinned](26)}${WD.choice[d.choice]}</h3><p>${WD.row(d)}</p>`); }); row.append(b); }
    rowsEl.append(row); }); }
async function result() { S.phase = 'result'; setStep('result'); S.runs.push(S.run.map((d) => ({ ...d }))); sfx('pock');
  call(imani, 'pose', 'clip'); await pwait(0.6); drawRows(); sfx('thud'); call(imani, 'pose', 'stand'); S.pinned = null; drawTray();
  says([resultSentence(S.run)]); writeRecord();
  return new Promise((resolve) => {
    const fin = btn(WD.finish, 'sun', () => { setTray([]); mainB.hidden = true; mainWait = null; resolve(); end(); }); fin.type = 'button'; fin.dataset.tm = 'finish'; setTray([fin]);
    mainB.textContent = WD.again; mainB.dataset.tm = 'again'; mainB.hidden = false; mainWait = () => { setTray([]); mainB.hidden = true; resolve(); again(); }; updateNext(); }); }

// ---- trying again (step 17) ---------------------------------------------------------------------------------------------------------------------------
function resetMorning() { S.run = []; S.ri = 0; S.nextDay = false; S.stopped = false; S.waits = 0; S.decision = null; S.pinned = null; S.knowShown = false; S.looked = new Set(S.looked); S.hour = 5.67;
  B.setTime(5.67); setTod('05:40'); K.root.visible = true; rise(0); setFlame(0); trail(0); scorch(false); B.setWind(0); CREW.lean = 0; CREW.grin = 0; clockEl.classList.remove('big', 'lift');
  setClock(60, WD.clock.holding, false); drawPanel(); panel.classList.remove('warning'); tickList.innerHTML = tickListHTML(false, 12); for (const st of STATIONS) lamp(st, 'go'); drawTray(); drawDesk(); }
function again() { music({ mood: 'alone' }); S.fast = 2; S.ran++; hatchSet(isHatchRun(S.ran, S.had)); resetMorning(); S.phase = 'poll'; setStep('poll'); for (const st of STATIONS) { S.asked.add(st); S.go[st] = true; } allGo(); }

// ---- the end (step 18) ------------------------------------------------------------------------------------------------------------------------------------
function end() { S.phase = 'end'; setStep('end'); setTray([]); mainB.hidden = true; bubbleOff(); closeFwd(); drawDesk(); B.setFlags(5, B.colour); writeRecord();
  try { parent.postMessage({ rocketBase: 'end', part: 'count' }, '*'); } catch (e) { /* alone */ }
  sfx('tune'); says([WD.end]);
  const b = btn(NEXT_WORDS || WD.playAgain, 'sun', () => { if (NEXT_WORDS) { try { parent.postMessage({ rocketBase: 'next', part: 'count' }, '*'); } catch (e) { /* alone */ } } else location.href = location.pathname + (QS.get('speed') ? `?speed=${QS.get('speed')}` : ''); });
  b.type = 'button'; b.dataset.tm = 'end'; setTray([b]); }

// ---- the two opening pages and the start of play (step 1) ----------------------------------------------------------------------------------------------
const PAGES = [
  { say: [WD.told1], show() { setStep('told-1'); const say = () => { if (S.phase !== 'pages' || base.step !== 'told-1') return; if (document.querySelector('.press-title:not(.gone)')) { setTimeout(say, 200); return; } bubble('imani', WD.told1Imani); };
      say(); point(clockEl, { pad: 8 }); }, hide() { bubbleOff(); } },
  { say: WD.told2, show() { setStep('told-2'); point(wall, { pad: 8 }); } },
];
async function told(from = 0) { S.phase = 'pages'; TURN_TO.imani = 0.6;
  const run = pages(PAGES, { say: says, tray: setTray, button: btn, seen: 'rocketbase.count.told' });
  for (let i = 0; i < from; i++) { const b = document.querySelector('[data-instruct="next"]'); if (b) b.click(); }
  await run; point(null); bubbleOff(); C.nexts = Math.max(0, C.nexts - from); }
function playBegins() { S.phase = 'poll'; setStep('poll'); for (const st of STATIONS) RING[st].hidden = false; says([WD.poll]); updateNext(); }

// ---- where a press goes, for the play script (it presses with the mouse; here it only finds things) ---------------------------------------------
function targets() { const r = (e) => { if (!e || !e.isConnected || e.hidden || e.closest('[hidden]')) return null; const b = e.getBoundingClientRect(); return b.width ? [Math.round(b.left + b.width / 2), Math.round(b.top + b.height / 2)] : null; };
  const out = {}; for (const e of document.querySelectorAll('[data-tm], [data-instruct]')) { const k = e.dataset.tm || `instruct-${e.dataset.instruct}`; const p = r(e); if (p && !out[k]) out[k] = p; } return out; }

// ---- ready-made states for ?at= (the brief's names); nothing is written to the device from them -----------------------------------------------------------
const ORDER = ['told-1', 'told-2', 'poll', 'not-ready', 'count', 'warning', 'held', 'look', 'know', 'decide', 'pin-try', 'pin', 'keep', 'balloon', 'failsafe', 'no-go', 'next-morning', 'liftoff', 'liftoff-room', 'liftoff-lawn', 'liftoff-beach', 'in-space', 'result', 'end', 'hatch', 'hatch-cam', 'hatch-pin', 'hatch-wait', 'hatch-result'];
function allAsked() { for (const st of STATIONS) { S.asked.add(st); S.go[st] = true; lamp(st, 'go'); RING[st].hidden = true; } }
function warned() { allAsked(); if (AT.startsWith('hatch')) { hatchSet(true); drawHatch(true); } setClock(50, WD.clock.holding, true); panel.classList.toggle('warning', !S.hatch); bell(true); showTickSign(); tickList.innerHTML = tickListHTML(false, 12); }
function lookedAt(...ks) { for (const k of ks) S.looked.add(k); S.knowShown = true; }
async function main() {
  go(); glass(DISCOVERIES, { slip: 'top' }); setClock(60, WD.clock.holding, false); setTod('05:40'); drawPanel(); drawCards(); tickList.innerHTML = tickListHTML(false, 12); drawDesk();
  for (const st of STATIONS) lamp(st, null); call(wen, 'pose', 'mug');
  // the record already holds a launch morning: the first run of this visit has the hatch warning, and the record is not written again
  S.had = !AT && QS.get('record') !== 'none' && !!REC.record().count; if (S.had) { S.firstWritten = true; hatchSet(isHatchRun(0, true)); }
  const at = ORDER.includes(AT) ? AT : '', i = at ? ORDER.indexOf(at) : 0;
  if (!at || i <= 1) { showTitle(view, 'Rocket Base', 'T-Minus 60', 3000); await pwait(0.4); await told(i); playBegins(); return; }
  if (at === 'poll') { playBegins(); return; }
  if (at.startsWith('hatch')) { warned(); startLook(); if (at === 'hatch') return; S.seen = new Set(['hpanel', 'cam']); S.knowShown = true; tickSign.hidden = true;
    if (at === 'hatch-cam') { S.seen.delete('cam'); setTimeout(() => lookAt('cam'), 800); return; }
    decideNow(); S.pinPageDone = true; if (at === 'hatch-pin') { await choose('go'); return; }
    if (at === 'hatch-wait') { await choose('wait'); pinIt('hpanel'); keep(); return; }
    S.run = [{ time: '05:40', highWind: 30, hatch: true, choice: 'go', pinned: 'cam', covered: true, stopped: false }]; bell(false); bubbleOff(); K.root.visible = false; scorch(true); setClock(WD.clock.lift); clockEl.classList.add('big', 'lift'); S.phase = 'held'; drawDesk(); drawLookRings(); await result(); return; }
  if (at === 'not-ready') { RV.shake.last = { held: 7, loose: ['boltRing'] }; drawCards(); playBegins(); setTimeout(() => ask('priya'), 500); return; }
  if (at === 'count' || at === 'warning') { allAsked(); allGo(); if (at === 'warning') { S.n = 53; setTimeout(() => startClock(53), 300); } else setTimeout(() => startClock(60), 300); return; }
  if (at === 'held') { warned(); bubble('imani', WD.holdImani); S.phase = 'held'; setStep('held'); await H(WD.held); startLook(); return; }
  if (at === 'look') { warned(); startLook(); setTimeout(() => lookAt('balloon'), 400); return; }
  if (at === 'know') { warned(); startLook(); S.knowShown = false; S.looked.add('balloon'); setTimeout(() => lookAt('tick'), 300); return; }
  warned(); lookedAt('balloon', 'tick', 'shake'); bubble('imani', WD.waitImani); decideNow();
  if (at === 'decide') return;
  if (at === 'pin-try') { S.pinPageDone = false; choose('wait'); return; }
  if (at === 'pin') { S.pinPageDone = true; await choose('wait'); setTimeout(() => { pinClick('balloon'); }, 300); return; }
  if (at === 'keep') { S.pinPageDone = true; await choose('wait'); pinIt('balloon'); return; }
  if (at === 'balloon') { S.pinPageDone = true; await choose('wait'); pinIt('balloon'); keep(); setTimeout(() => balloonB.onclick && balloonB.click(), 600); return; }
  if (at === 'failsafe') { S.pinPageDone = true; S.fast = 4; await choose('go'); pinIt('tick'); keep(); const w = () => { if (S.stopped) S.fast = 1; else setTimeout(w, 100); }; w(); return; }
  if (at === 'no-go') { S.pinPageDone = true; await choose('nogo'); pinIt('balloon'); keep(); return; }
  if (at === 'next-morning') { S.run = [{ time: '05:42', highWind: 95, choice: 'nogo', pinned: 'balloon', covered: true, stopped: false }]; S.nextDay = true; setTod('05:40'); setClock(50, WD.clock.holding, false); panel.classList.remove('warning'); bell(false); tickSign.hidden = true; drawPanel(); decideNow([WD.nextMorning]); return; }
  const ready = REC.ready('count'); const pre = (ready.decisions || []).slice(0, 2).map((d) => ({ ...d, stopped: false }));
  if (at === 'liftoff' || at in LIFT_AT) { S.run = pre; S.ri = 2; S.waits = 2; S.hour = 6.33; setTod('06:22'); drawPanel(); panel.classList.remove('warning'); bell(false); tickSign.hidden = true; S.pinPageDone = true; decideNow(); await choose('go'); pinIt('balloon'); keep(); return; }
  if (at === 'in-space' || at === 'result') { S.run = [...pre, { ...(ready.decisions || [])[2], stopped: false }]; S.waits = 2; S.ri = 2; S.hour = 6.4; B.setTime(6.4); setTod('06:24'); drawPanel(); panel.classList.remove('warning'); bell(false); tickSign.hidden = true;
    S.phase = 'held'; drawDesk(); bubbleOff(); K.root.visible = false; scorch(true); trail(1); setClock(WD.clock.lift); clockEl.classList.add('big', 'lift'); S.launched = { day: 3, time: '06:24' }; CREW.lean = 1; CREW.grin = 1;
    if (at === 'in-space') { setStep('in-space'); bubble('crew', WD.inSpace); await H(WD.zaraCalls); bubbleOff(); }
    await result(); return; }
  if (at === 'end') { S.run = [...pre, { ...(ready.decisions || [])[2], stopped: false }]; S.runs.push(S.run); drawRows(); K.root.visible = false; scorch(true); trail(1); S.launched = { day: 3, time: '06:24' }; end(); }
}
main();
