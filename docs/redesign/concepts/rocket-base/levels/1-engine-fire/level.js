// Engine Fire: the steps of the level (BRIEF.md, "Step by step"). scene.js builds the picture; this file runs the four pages, the two firings, the looks
// closer, the actions, the held results, the clean burn, "Fire both tests again" and the end, and keeps the record, the counts and the discoveries.
// Every sentence a child reads is from BRIEF.md or ../../WORDS-WRITTEN.md (W4 to W13). Where a figure is part of a sentence (a reading, a second on the
// burn clock), the figure comes from the engine model, so that Florence's words, the gauges and the pinned strips always agree.
import { says, setTray, btn, MARK } from '../../../level-kit/shell.js';
import { wait } from '../../../level-kit/stage.js';
import { pages, hold, point, ghost } from '../../../instruct/instruct.js';
import { glass, found } from '../../../discovery/discovery.js';
import { showTitle } from '../../../pressable/pressable.js';
import { speakable } from '../../../explorer/speak.js';
import { DISCOVERIES } from '../../base/discoveries.js';
import * as REC from '../../base/record.js';
import { THREE, view, QS, SPEED, tw, ease, sfx as sfx0, PLUGS, USUAL, AT, R, ENG, newBurn, hum, readings, tickers, go, gaugeNames, layer, scr, track, untrack, el,
  AT_GAUGE, AT_HEAT, AT_JUNCTION, AT_GUS_HEAD, AT_GUS_BODY, AT_TICK, AT_IMANI, AT_ENGINE, AT_CLOCK, stepForward, gusOut, gusSwap, setDamage, cutPuff,
  makeLever, leverFoot, gus, tick, beaconL, warn, gullsLift, gullsShuffle, heatCanvas, rattleMugs } from './scene.js';
import { setSpeed, reduced } from '../../../engage/base.js';
import { hum as rising, sfx as made } from '../../../engage/sound.js';
import { breath, jolt, music, after } from '../../../engage/breath.js';
import { cam } from '../../../level-kit/stage.js';
setSpeed(SPEED);

// ---- the words (BRIEF.md and WORDS-WRITTEN.md) ------------------------------------------------------------------------------------------------
const WD = {
  W4: 'This is Gus, the engine engineer. The engine on the cliff is bolted to its stand, so we can fire it without it going anywhere.',
  W5: 'Tick’s ordinary test ran the engine for three seconds only. Today’s test needs 30 seconds at full power, counted on the burn clock.',
  W6: 'The six gauges show the engine’s heat, pressure and shake, and two sensors side by side measure each one. The hatched band on each gauge is its usual reading.',
  W7: 'Drag the lever to “Low”, or click the “Low” notch.',
  W8: 'Drag the lever to “Full” for full power. You can also click a notch, and “Stop” puts the engine out.',
  W9: 'The burn reached 30 of 30 seconds. The warning came from a loose heat sensor, and the engine was healthy.',
  W10: 'The burn reached 30 of 30 seconds, and the warning came from a loose heat sensor. The engine was healthy, but nobody knew that until the burn was over.',
  W11: 'Gus has fitted a new copper pipe. Now the engine must be fired again from the start, for a full 30 seconds.',
  W12: 'The loose clamp was found before the pipe was harmed. Then the engine burned its full 30 seconds.',
  W13: 'The engine’s own fail-safe stopped it, and the cracked pipe was replaced. Then the engine burned its full 30 seconds.',
  gus1: 'One engine, bolted down, going nowhere. We need 30 seconds at full power. You have the lever.',
  tick1: 'Ordinary test: engine lights. Engine stops. Passed this morning.',
  lowKeeps: 'Low keeps the engine burning gently while we look at something.',
  gusReady: 'Three seconds, Tick. A launch is a good deal longer.',
  ignited: 'The engine is at full power. All six readings are in their usual bands.',
  warnA: 'Heat 2 has left its usual band and is still rising. Heat 1 has not moved. You can keep going, ease back to Low and look closer, or stop.',
  low: 'Good. The engine is burning gently and nothing is getting worse. Now look closer. Click any gauge, the heat picture, a wire in the junction box, or Gus.',
  heatPair: (r) => `Heat 1 reads ${r.heat1}. Heat 2 reads ${r.heat2}. They measure the same place, so they should agree.`,
  agreePair: (v) => `Both read ${v}. They agree, and they are in the usual band.`,
  heatPicA: 'The engine glows evenly. There is no hot spot.',
  jump: 'When you tapped that wire, the needle of Heat 2 jumped. A steady engine cannot do that. The wire can.',
  sound: 'Nothing moved. That wire is sound.',
  gusA: 'Flame is clean and steady. She sounds right to me.',
  what: 'What should we do? You can also keep looking first.',
  // proud test, round 1 (WORDS-WRITTEN.md, P4-1): while Gus is out at the stand
  atStandPipe: 'Gus is outside at the stand fitting a new copper pipe, and the engine is switched off, so he is safe.',
  atStandClamp: 'Gus is outside at the stand tightening the clamp, and the engine is switched off, so he is safe.',
  actSwapA: 'Swap heat sensor 2, then back to Full', actCheck: 'Shut down and check the engine', actNothing: 'Back to Full, change nothing',
  swapped: 'The new sensor reads 66, the same as Heat 1. Push the lever back to Full to finish the burn.',
  gusCheck: 'Engine is fine. Cool, clean, nothing wrong. But look at this wire.',
  checked: (n) => `The engine was healthy and the sensor was loose. We stopped at ${n} of 30 seconds, so we need to fire again from the start.`,
  stopA: (n) => `The engine is safe. But we have ${n} of the 30 seconds we need, and we do not know yet why Heat 2 rose. Let us look at what the gauges recorded.`,
  gusKept: 'She ran her 30. But I do not sign a test with a warning nobody has explained.',
  kept: (v) => `The burn is done, and we still do not know why Heat 2 read ${v}. Let us look now.`,
  wasSensor: 'It was the sensor. This time the engine was healthy. We did not know that while it was burning.',
  stripA: 'Firing 1: 30 of 30 seconds at full power. One warning: heat sensor 2 was loose. The engine was healthy.',
  stripANot: 'The warning was not looked at during the burn.',
  gusTwice: 'One good burn is one good burn. We always fire twice.',
  pushB: 'Push the lever to Full for the second firing.',
  warnB: 'Both Shake gauges have risen and both Pressure gauges have fallen. You can keep going, ease back to Low and look closer, or stop.',
  pairOut: (a, b, r) => `${a} reads ${r[0]}. ${b} reads ${r[1]}. They agree with each other, and both are outside the usual band.`,
  heatPicB: 'There is a cold white jet beside the fuel pipe.',
  gusB: 'I can see it from here. A white jet at the fuel pipe.',
  actFix: 'Shut down and fix the fuel pipe', actSwapB: 'Swap a sensor, then back to Full',
  gusFix: 'Loose clamp on the fuel pipe. Found on the ground, where it belongs.',
  fixed: 'The pipe is fixed. Fire again from the start for a full 30 seconds.',
  swappedB: 'The new sensor reads 6 as well. Both sensors agreed before and they agree now, so the sensors were not the trouble.',
  gusCut: 'The cut-out caught it. That is what it is for. The pipe has cracked, though.',
  cut: 'The engine shut itself down at 20 of 30 seconds. Its own fail-safe stopped it. A fail-safe is what a machine does by itself to stay safe when something goes wrong.',
  stopB: (n) => `The engine is safe at ${n} of 30 seconds. Let us look at what the gauges recorded.`,
  tickPassed: '30 of 30. Passed.',
  gusTested: 'Now that is a tested engine.',
  stripBFix: (n) => `Firing 2: a fuel pipe clamp was loose. It was found at ${n} seconds and fixed. Then 30 of 30 seconds.`,
  stripBCut: 'Firing 2: the engine shut itself down at 20 seconds. A fuel pipe cracked and was replaced. Then 30 of 30 seconds.',
  twoWarnings: 'Two warnings. One was a loose sensor and one was a real fault. Both times, the way to find out was to look closer.',
  again: 'Fire both tests again', finish: 'Finish', twiceFast: 'This time the engine burns twice as fast.',
  imani: 'One card on the wall. Three to go.',
  end: 'The engine is tested. Next, the whole rocket has to be shaken.',
  playAgain: 'Play again', next: 'Next',
  // names printed in the picture: the gauges, the notches of the lever and the people (BRIEF.md)
  names: { heat1: 'Heat 1', heat2: 'Heat 2', press1: 'Pressure 1', press2: 'Pressure 2', shake1: 'Shake 1', shake2: 'Shake 2' },
  lever: { full: 'Full', low: 'Low', stop: 'Stop', lever: 'Full, Low, Stop' }, gus: 'Gus', tick: 'Tick', imaniName: 'Imani', pause: 'Pause',
};
const NEXT_WORDS = QS.get('next') || '';

// ---- small helpers ----------------------------------------------------------------------------------------------------------------------------
const sfx = (n) => { try { return sfx0(n); } catch (e) { return false; } };   // a sound is a nicety: a missing one never stops the level
const sleep = (sec) => wait(sec);
const until = (fn, every = 40) => new Promise((res) => { if (fn()) { res(); return; } const t = setInterval(() => { if (fn()) { clearInterval(t); res(); } }, every); });
const pagePt = (p) => { const q = Array.isArray(p) ? p : scr(p); if (!q) return null; const r = view.getBoundingClientRect(); return { x: r.left + q[0], y: r.top + q[1] }; };
const call = (o, f, ...a) => { try { if (o && typeof o[f] === 'function') return o[f](...a); } catch (e) { /* the base may not have this movement */ } return undefined; };
const lit = () => ENG.lever !== 'stop' && !ENG.hold && !ENG.model.cutOut;
const outsideOf = (k, v) => { const b = USUAL[k.replace(/\d/, '')]; return v < b[0] || v > b[1]; };
const rounded = (r) => Object.fromEntries(PLUGS.map((k) => [k, Math.round(r[k])]));
const H = (words, next = WD.next) => hold([].concat(words), { say: says, tray: setTray, button: btn, next });
const base = window.base = { step: '', counts: null, record: () => recordValue(), targets: () => targets(), t: () => ENG.model.t, paused: () => ENG.paused, lever: () => ENG.lever };
const setStep = (n) => { base.step = n; document.body.dataset.efStep = n; };

// ---- the counts (BRIEF.md, "The counts expected") ---------------------------------------------------------------------------------------------
const C = base.counts = { moveOn: 0, decisions: 0, nexts: 0, longestWait: 0, firstAction: null };
const T0 = performance.now(); let lastPress = T0, firstClick = true;
const pressed = () => { const now = performance.now(); C.longestWait = Math.max(C.longestWait, Math.round((now - lastPress) / 100) / 10); lastPress = now;
  if (C.firstAction === null) C.firstAction = Math.round((now - T0) / 100) / 10; if (firstClick) { firstClick = false; lastHum = ''; hum('sea', 0.12, 2); } };
document.addEventListener('pointerdown', (e) => { if (e.target.closest && e.target.closest('button')) pressed(); }, true);
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button'); if (!b) return; const k = b.dataset.instruct;
  if (k === 'next' || k === 'last' || k === 'hold') C.nexts++; if (b.dataset.ef === 'finish' || b.dataset.ef === 'end') C.moveOn++; }, true);

// ---- the state of the level --------------------------------------------------------------------------------------------------------------------
const F = { a: null, b: null, clean: false, first: null, tries: 1, again: false };
const aLooked = () => F.a && F.a.response !== 'kept' && F.a.action !== 'nothing';
function recordValue() { const res = { aLooked: !!(F.a && aLooked()), bFixedBeforeCrack: !!(F.b && F.b.action === 'fix' && !F.b.damage), damage: !!(F.b && F.b.damage) };
  const strip = (o) => o && Object.fromEntries(Object.entries(o).filter(([k]) => !k.startsWith('_')));
  return { a: strip(F.a), b: strip(F.b), clean: F.clean, first: F.first || res, last: res, tries: F.tries }; }
const READY_VALUE = { a: { response: 'low', looked: ['heat', 'plug2', 'gus'], action: 'swap', heat2: 90 }, b: { response: 'low', looked: ['shake', 'heatpic'], action: 'fix', triedSwap: false, damage: false, _n: 17 } };
const writeRecord = () => { if (AT || QS.get('record') === 'none') return; try { if (typeof REC.save === 'function') REC.save('engine', recordValue()); } catch (e) { /* the device keeps nothing */ } };

// ---- the picture's words: the gauge names, the lever, Pause ----------------------------------------------------------------------------------------
gaugeNames(WD.names);
const onMoves = new Set();
let igniteT = 0, gullsGone = false;
// (engagement round, item RB-5) full power is felt in the room, in the first burn only: a low tone rises with the lever, the mugs on the shelf move at each step,
// and one jolt of two pixels plays as the engine reaches full power. It is over in a quarter of a second, long before a gauge has to be read
const STEP_K = { stop: 0, low: 0.4, full: 1 }; let tone = null, joltDue = false, humming = false;
const firstBurn = () => F.a && !F.b && !F.again && F.a.response === null && !ENG.warnOn;
const toneOff = () => { if (tone) tone.stop(); tone = null; };
function felt(n, was) { if (!firstBurn()) { toneOff(); return; } if (!reduced()) rattleMugs(); made('clink', { gain: 0.35 });
  if (STEP_K[n] > STEP_K[was]) { if (!tone) tone = rising({ from: 90, to: 190 }); tone.set(STEP_K[n]); if (n === 'full') joltDue = true; after(1.1, () => { if (ENG.lever === n) toneOff(); }); } else toneOff(); }
// the engine is what is heard: any music falls to 20 per cent while it burns
const quietMusic = (on) => { if (on === humming) return; humming = on; music(on ? { mood: 'alone', much: 0.8, sec: 0.4 } : { mood: null, sec: 0.8 }); };
const lever = makeLever(WD.lever, (n) => {
  if (ENG.paused) setPaused(false);
  const was = ENG.lever;
  if (n !== 'stop' && was === 'stop' && !ENG.model.done) {
    // half a second of silence before each ignition, then the engine lights
    ENG.lever = n; ENG.hold = true; hum('sea', 0.0001, 0.12); clearTimeout(igniteT); breath({ sec: 0.5, sound: !firstBurn() });
    igniteT = setTimeout(() => { ENG.hold = false; sfx('rumble'); hum('sea', 0.12, 1.6); if (ENG.lever === 'full' && !gullsGone) { gullsGone = true; gullsLift(); } else if (!gullsGone) gullsShuffle(); }, 500 / SPEED);
  } else { if (n === 'stop') { clearTimeout(igniteT); ENG.hold = false; } ENG.lever = n; if (n === 'full' && !gullsGone && !ENG.hold) { gullsGone = true; gullsLift(); } }
  felt(n, was);
  for (const f of [...onMoves]) f(n);
});
track(lever.el, leverFoot);
lever.enable(false);
const handleNext = (on) => lever.handle.classList.toggle('next', !!on);
const setLever = (n) => { lever.set(n, true); ENG.lever = n; if (n === 'stop') { clearTimeout(igniteT); ENG.hold = false; } };   // the level moves the lever itself (the engine goes out after a burn)
const onceMoved = (f) => { const g = (n) => { onMoves.delete(g); f(n); }; onMoves.add(g); return () => onMoves.delete(g); };

// "Pause": a small still yellow button at the left end of the band whenever the engine burns. It stops the model, the flame, the needles, the clock and the sound
const PAUSE_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.6" height="12" rx="1" fill="currentColor"/><rect x="9.4" y="2" width="3.6" height="12" rx="1" fill="currentColor"/></svg>';
const PLAY_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2 L14 8 L4 14 Z" fill="currentColor"/></svg>';
let lastHum = '', holding = false;
const pauseB = btn('', 'ef-pause', () => setPaused(!ENG.paused)); pauseB.dataset.pressOwn = ''; pauseB.dataset.ef = 'pause'; pauseB.type = 'button';
function drawPause() { pauseB.innerHTML = `${ENG.paused ? PLAY_SVG : PAUSE_SVG}<span>${WD.pause}</span>`; pauseB.classList.toggle('paused', ENG.paused); }
function setPaused(v) { ENG.paused = !!v; drawPause(); lastHum = ''; }
drawPause();

// ---- what runs every frame: Pause in the band, the beacon and the triangles, the engine's sound, the last readings while lit -----------------------
tickers.push((t, d) => {
  const L = lit();
  if (L && !ENG.snap) ENG.lastLit = rounded(ENG.model.readings());
  const tray = document.getElementById('tray'), want = (L || ENG.paused) && !holding;
  if (want && !pauseB.isConnected) tray.prepend(pauseB); else if (!want && pauseB.isConnected) pauseB.remove();
  const r = readings(), out = (ENG.warnOn && (L || ENG.snap)) ? PLUGS.filter((k) => outsideOf(k, r[k])) : [];
  for (const k of PLUGS) { warn[k].show(out.includes(k)); warn[k].tick(t); }
  beaconL.on(out.length > 0 && !ENG.paused); call(beaconL, 'tick', t, d);
  const k = ENG.paused || !L ? 'off' : ENG.lever;
  if (joltDue && L && ENG.lever === 'full') { joltDue = false; if (firstBurn()) jolt(cam, { strength: 2 }); }
  if (k === 'off') toneOff(); quietMusic(k !== 'off');
  if (k !== lastHum) { lastHum = k; hum('engine', k === 'full' ? 0.5 : k === 'low' ? 0.1 : 0.0001, k === 'off' ? 0.35 : 1); hum('hum', k === 'full' ? 0.1 : 0.0001, 1); }
});

// ---- things over the picture: bubbles over people and Tick, evidence cards under things, kept inside the picture --------------------------------
const pins = new Set();
function pinEl(e, where, o = {}) { layer.append(e); const p = { e, where, dy: o.dy || 0, below: !!o.below, maxR: o.maxR || null, side: !!o.side }; pins.add(p); placePin(p); return e; }
function unpin(e) { if (!e) return; for (const p of pins) if (p.e === e) pins.delete(p); e.remove(); }
function placePin(p) { const w = typeof p.where === 'function' ? p.where() : p.where; const q = Array.isArray(w) ? w : scr(w); if (!q) { p.e.style.display = 'none'; return; } p.e.style.display = '';
  const bw = p.e.offsetWidth, bh = p.e.offsetHeight, W = view.clientWidth, Hh = view.clientHeight, maxR = p.maxR ? p.maxR() : W - 8;
  // (round 4: small faults) a bubble with o.side that has no room above the head would be pushed down over the face: it stands beside the head instead,
  // on its left, with its foot at the chin and its tail at its right end
  if (p.side && !p.below && q[1] + p.dy < bh + 8) { const k = W / 1280, x = Math.max(bw / 2 + 8, q[0] - 62 * k - bw / 2), y = Math.min(Hh - 8, Math.max(bh + 8, q[1] + 92 * k));
    p.e.style.left = `${x}px`; p.e.style.top = `${y}px`; p.e.style.setProperty('--tail', `${bw - 20}px`); return; }
  const x = Math.max(bw / 2 + 8, Math.min(maxR - bw / 2, q[0])), y = p.below ? Math.min(Hh - bh - 8, q[1] + p.dy) : Math.max(bh + 8, q[1] + p.dy);
  p.e.style.left = `${x}px`; p.e.style.top = `${y}px`; p.e.style.setProperty('--tail', `${Math.max(20, Math.min(bw - 20, bw / 2 + (q[0] - x)))}px`); }
tickers.push(() => { for (const p of pins) placePin(p); });
const leverLeft = () => view.clientWidth * 0.772 - 58;
let bubbleEl = null;
function bubble(who, text) { unpin(bubbleEl); const e = el('div', `ef-bubble ${who}`); e.dataset.ef = `bubble-${who}`; const n = el('span', 'who'); n.textContent = who === 'gus' ? WD.gus : who === 'tick' ? WD.tick : WD.imaniName; e.append(n, document.createTextNode(text));
  const where = who === 'gus' ? AT_GUS_HEAD : who === 'tick' ? AT_TICK : AT_IMANI; bubbleEl = pinEl(e, where, { dy: who === 'imani' ? 236 : -6, side: who === 'gus' }); speakable(e); return e; }   // Imani's bubble sits lower, beside her, so that it never lies over the pinned strips
const bubbleOff = () => { unpin(bubbleEl); bubbleEl = null; };
let cardEl = null;
function card(text, where, o = {}) { unpin(cardEl); const e = el('div', `ef-card${o.cls ? ` ${o.cls}` : ''}`); e.dataset.ef = o.id || 'card'; if (o.node) e.append(o.node); else e.textContent = text;
  cardEl = pinEl(e, where, { below: true, dy: o.dy ?? 16, maxR: leverLeft }); return e; }
const cardOff = () => { unpin(cardEl); cardEl = null; };
// (proud test, round 1, item E5) the panel of six plugs closes when the child clicks anything other than the panel or the junction box
document.addEventListener('pointerdown', (e) => { if (cardEl && cardEl.dataset && cardEl.dataset.ef === 'card-plugs' && e.target.closest && !e.target.closest('.ef-plugs, [data-ef="ring-junction"]')) cardOff(); }, true);
// places under things, for the cards
const under = (obj, y) => () => { const v = new THREE.Vector3(0, y, 0.03); obj.updateMatrixWorld(true); return obj.localToWorld(v); };
const mid = (f1, f2) => () => { const a = scr(f1()), b = scr(f2()); return a && b ? [(a[0] + b[0]) / 2, Math.max(a[1], b[1])] : null; };
const PAIRS = { heat: ['heat1', 'heat2'], press: ['press1', 'press2'], shake: ['shake1', 'shake2'] };
const pairOf = (k) => k.replace(/\d/, '');
const UNDER_PAIR = Object.fromEntries(Object.entries(PAIRS).map(([p, [a, b]]) => [p, mid(under(R.gauges[a].root, -0.66), under(R.gauges[b].root, -0.66))]));
const UNDER_HEAT = under(R.heat.screen, -0.3);
const UNDER_JUNCTION = () => { const q = scr(AT_JUNCTION()); return q ? [q[0], q[1] + 52] : null; };

// ---- the pinned strips: one column for each try on the wall; each can be clicked to be read again ----------------------------------------------------
const wall = el('div', 'ef-wall'); layer.append(wall);
const cols = [];
let bigEl = null;
function big(text, mark = null, read = false) { if (bigEl) bigEl.remove(); const e = el('div', `ef-big${read ? ' read' : ''}`); e.dataset.ef = read ? 'strip-read' : 'strip'; const s = el('span'); s.textContent = text; e.append(s);
  if (mark) markOn(e, mark); layer.append(e); bigEl = e; if (read) e.addEventListener('click', () => { e.remove(); if (bigEl === e) bigEl = null; }); return e; }
function markOn(e, m) { const i = el('i', `mark ${m}`); i.textContent = MARK[m]; e.append(i); }
const bigOff = () => { if (bigEl) bigEl.remove(); bigEl = null; };
function pinStrip(tryN, which, text, mark) { while (cols.length < tryN) { const c = el('div', 'ef-col'); wall.append(c); cols.push(c); }
  const b = el('button', 'ef-strip'); b.type = 'button'; b.dataset.ef = `strip-${tryN}-${which}`; const lab = el('span'); lab.textContent = text.split(':')[0]; b.append(lab); markOn(b, mark);
  b.addEventListener('click', (e) => { e.stopPropagation(); sfx('clunk'); big(text, mark, true); }); cols[tryN - 1].append(b); sfx('thunk'); return b; }

// ---- looking closer (steps 5, 7, 8 and 12) -----------------------------------------------------------------------------------------------------
// o.mode: 'low' or 'stop' (at a warning, with actions after two looks) or 'after' (step 8: until the tap on the wire of Heat 2).
// o.actions: [[id, words]]; o.frost: the second firing after a stop (Gus walks out and then only the fix is offered); o.swapB: called for "Swap a sensor"
function lookPhase(fir, o) {
  return new Promise((resolve) => {
    const isA = fir === F.a, rings = {}; let done = false, actionsEl = null, gusT = 0, frost = false;
    const has = (id) => fir.looked.includes(id), add = (id) => { if (!has(id)) fir.looked.push(id); refresh(); };
    const atWarning = o.mode !== 'after';
    const mk = (name, where, w, h, dy, fn) => { const b = el('button', 'ef-ring'); b.type = 'button'; b.dataset.ef = `ring-${name}`; b.style.width = `${w}px`; b.style.height = `${h}px`;
      b.addEventListener('click', (e) => { e.stopPropagation(); if (!done) fn(); }); track(b, where, 0, dy); rings[name] = b; };
    for (const k of PLUGS) mk(k, AT_GAUGE[k], 96, 126, 16, () => lookPair(pairOf(k)));
    mk('heatpic', AT_HEAT, 122, 94, 0, lookHeat);
    mk('junction', AT_JUNCTION, 150, 112, 4, openPlugs);
    mk('gus', AT_GUS_BODY, 130, 200, 26, askGus);
    const seen = (n) => (PLUGS.includes(n) ? has(pairOf(n)) : n === 'junction' ? fir.looked.some((x) => x.startsWith('plug')) : has(n));
    function refresh() {
      const order = [isA ? 'heat2' : 'shake1', 'heatpic', 'junction', 'gus'], nx = actionsEl ? null : order.find((n) => !seen(n));
      for (const n in rings) { rings[n].classList.toggle('seen', seen(n)); rings[n].classList.toggle('next', n === nx); }
      if (atWarning && !actionsEl && fir.looked.length >= 2) {
        if (o.frost) { actionsEl = true; frost = true; refresh(); (async () => { lever.enable(false); bubbleOff(); await gusOut('torch', 3); if (!done) showActions(o.actions); })(); }
        else showActions(o.actions);
      }
    }
    function showActions(list) { if (actionsEl && actionsEl !== true) actionsEl.remove(); actionsEl = el('div', 'ef-actions'); actionsEl.dataset.ef = 'actions';
      for (const [id, words] of list) { const b = btn(words, 'sun', () => act(id)); b.type = 'button'; b.dataset.ef = `act-${id}`; actionsEl.append(b); }
      layer.append(actionsEl); placeActions(actionsEl); setStep(isA ? 'action-a' : 'action-b'); says([WD.what]); lever.enable(!frost); refresh(); }
    async function act(id) {
      if (done) return; C.decisions++;
      if (id === 'swapB') { actionsEl.querySelectorAll('button').forEach((b) => { b.disabled = true; }); await o.swapB(); o.actions = o.actions.filter(([k]) => k !== 'swapB'); if (!done) showActions(o.actions); return; }
      finish(id);
    }
    function finish(id) { if (done) return; done = true; onMoves.delete(onLev); clearTimeout(gusT); for (const n in rings) untrack(rings[n]); if (actionsEl && actionsEl !== true) actionsEl.remove(); cardOff(); stepForward([]); resolve(id); }
    function lookPair(p) { const [a, b] = PAIRS[p]; stepForward([a, b]); sfx('clunk'); const r = rounded(readings());
      let text; if (isA) text = p === 'heat' ? WD.heatPair(r) : WD.agreePair(r[a]); else text = p === 'heat' ? WD.agreePair(r.heat1) : WD.pairOut(WD.names[a], WD.names[b], [r[a], r[b]]);
      card(text, UNDER_PAIR[p], { id: `card-${p}`, dy: 14 }); add(p); if (atWarning) found(DISCOVERIES, 'engine.inspect'); }
    // (proud test, round 1, item E4) the heat picture opens large, 300 pixels across, with its sentence under it
    function lookHeat() { stepForward([]); sfx('note'); const box = el('div', 'ef-heatbig'); const c = document.createElement('canvas'); c.width = 256; c.height = 192;
      try { c.getContext('2d').drawImage(heatCanvas(), 0, 0); } catch (e) { /* the picture is not copied */ } const p = el('p'); p.textContent = isA ? WD.heatPicA : WD.heatPicB; box.append(c, p);
      card('', UNDER_HEAT, { id: 'card-heatpic', node: box, cls: 'heatbig' }); speakable(cardEl); add('heatpic'); }
    function openPlugs() { stepForward([]); sfx('clunk'); const g = el('div', 'ef-plugs');
      PLUGS.forEach((k, i) => { const b = el('button', 'ef-plug'); b.type = 'button'; b.dataset.ef = `plug-${i + 1}`; const n = el('b'); n.textContent = String(i + 1); const s = el('small'); s.textContent = WD.names[k]; b.append(n, s); b.addEventListener('click', (e) => { e.stopPropagation(); tapPlug(i, b); }); g.append(b); });
      card('', UNDER_JUNCTION, { cls: 'plugs', id: 'card-plugs', node: g, dy: 12 }); }
    function tapPlug(i, b) { if (done) return; const p = R.plugs[i].root, r0 = p.rotation.z; tw(0.4, (q) => { p.rotation.z = r0 + Math.sin(q * Math.PI * 4) * 0.25 * (1 - q); });
      b.classList.remove('jump'); void b.offsetWidth; b.classList.add('jump');
      const jumped = ENG.model.tap(i + 1);
      if (jumped) { sfx('bzzt'); R.gauges.heat2.poke(); const v = readings().heat2; ENG.held.heat2 = Math.round(Math.min(99, v + 9)); setTimeout(() => { delete ENG.held.heat2; }, 650 / SPEED); says([WD.jump]); }
      else { sfx('clunk'); says([WD.sound]); }
      add(`plug${i + 1}`); if (atWarning) found(DISCOVERIES, 'engine.test');
      if (o.mode === 'after' && jumped) setTimeout(() => finish('plug2'), 1800 / SPEED); }
    function askGus() { cardOff(); stepForward([]); gus.pose('binoculars'); bubble('gus', isA ? WD.gusA : WD.gusB); add('gus'); if (atWarning) found(DISCOVERIES, 'engine.test');
      clearTimeout(gusT); gusT = setTimeout(() => { gus.pose('stand'); }, 3200 / SPEED); }
    // the lever still controls the engine while the child looks: back to Full is "change nothing", and Stop puts the engine out with the readings kept
    const onLev = (n) => { if (done || o.mode === 'after') return; if (n === 'full') { C.decisions++; finish('nothing'); } else if (n === 'stop' && !ENG.snap) ENG.snap = { ...ENG.lastLit, jet: !isA }; };
    onMoves.add(onLev);
    lever.enable(o.mode !== 'after'); handleNext(false);
    refresh();
  });
}
function placeActions(e) { const W = view.clientWidth, Hh = view.clientHeight; e.style.right = `${Math.round(W - W * 0.8125)}px`; e.style.bottom = `${Math.round(Math.max(Hh - 254, Hh * 0.52))}px`; }

// ---- one burn: push the lever to Full, and the engine lights ----------------------------------------------------------------------------------------
async function pushFull(words, o = {}) {
  says([].concat(words)); lever.enable(true); handleNext(true);
  const off = o.bubble ? onceMoved(() => bubbleOff()) : null;
  await until(() => lever.at === 'full' && ENG.lever === 'full'); handleNext(false); if (off) off(); if (o.bubble) bubbleOff();
  await until(() => !ENG.hold);
  gus.pose('stand');
  says([WD.ignited]);
}
function stopEngine() { setLever('stop'); }

// ---- part one: the first firing ------------------------------------------------------------------------------------------------------------------
async function firingA(start = 'ready') {
  const a = F.a = { response: null, looked: [], action: null, heat2: null };
  ENG.warnOn = false;
  if (start === 'ready') {
    setStep('ready'); newBurn('A'); ENG.rate = F.again ? 2 : 1; setLever('stop');
    bubble('gus', WD.gusReady);
    await pushFull(F.again ? [WD.twiceFast, WD.W8] : [WD.W8], { bubble: true });
    await until(() => ENG.model.outside().length > 0 || ENG.model.done);
  } else { newBurn('A', { start: 15.4 }); ENG.rate = 1; setLever('full'); gullsGone = true; gullsLift(); lever.enable(true); }
  // the first warning
  setStep('warning-a'); ENG.warnOn = true; sfx('chime'); says([WD.warnA]); gus.pose('point'); lever.enable(true); handleNext(false);
  if (start === 'look' || start === 'action') { await sleep(0.6); lever.set('low', false); }
  await until(() => lever.at !== 'full' || ENG.model.done);
  const resp = a.response = lever.at === 'full' ? 'kept' : lever.at; C.decisions++; gus.pose('stand');
  if (resp === 'kept') { a.heat2 = 99; a.action = 'nothing'; return stepEight(); }
  await until(() => !ENG.hold);
  if (resp === 'stop') ENG.snap = { ...ENG.lastLit, jet: false };
  a.heat2 = rounded(readings()).heat2; a._n = Math.floor(ENG.model.t + 1e-6);
  setStep('look-a'); says([resp === 'stop' ? WD.stopA(a._n) : WD.low]);
  if (start === 'action') a.looked.push('heat', 'plug2');
  const action = await lookPhase(a, { mode: resp, actions: [['swap', WD.actSwapA], ['check', WD.actCheck], ['nothing', WD.actNothing]] });
  a.action = action;
  if (action === 'swap') {
    setStep('swap-a'); lever.enable(false); bubbleOff(); gusSwap(); await sleep(2); ENG.model.swapSensor('heat2'); if (ENG.snap) ENG.snap = { ...ENG.snap, heat2: 66 }; sfx('clunk');
    if (resp === 'stop' || lever.at === 'stop') { newBurn('A', { sensorSwapped: true }); ENG.rate = 2; ENG.warnOn = false; setLever('stop'); }
    if (lever.at === 'full') says([WD.swapped]); else await pushFull(WD.swapped);
    await until(() => ENG.model.done);
  } else if (action === 'check') {
    setStep('check-a'); stopEngine(); lever.enable(false); ENG.snap = ENG.snap || { ...ENG.lastLit }; const n = a._n = Math.floor(ENG.model.t + 1e-6);
    await gusOut('torch', 3); bubble('gus', WD.gusCheck); R.gauges.heat2.poke(); sfx('bzzt'); await sleep(1.6); gusSwap(); await sleep(1.6); bubbleOff();
    newBurn('A', { sensorSwapped: true }); ENG.rate = 2; ENG.warnOn = false; setLever('stop');
    await pushFull(WD.checked(n));
    await until(() => ENG.model.done);
  } else {
    // "Back to Full, change nothing", or the lever pushed back to Full while looking
    if (resp === 'stop') { const L = lever.at; newBurn('A'); ENG.rate = 2; ENG.warnOn = true; if (L !== 'full') { setLever('stop'); lever.set('full', false); } }
    else if (lever.at !== 'full') lever.set('full', false);
    return stepEight();
  }
  await sleep(0.5); stopEngine(); ENG.warnOn = false;
}
// step 8: the burn reaches 30 with the warning unexplained; then the look, the tap on the wire, and Gus swaps the sensor
async function stepEight() {
  setStep('kept-a'); lever.enable(false); handleNext(false);
  await until(() => ENG.model.done); await sleep(0.5);
  ENG.snap = { ...ENG.lastLit }; stopEngine();
  setStep('step-8'); gus.pose('arms'); bubble('gus', WD.gusKept); says([WD.kept(ENG.snap.heat2)]);
  await lookPhase(F.a, { mode: 'after' });
  bubbleOff(); gus.pose('stand'); gusSwap(); await sleep(1.6); ENG.model.swapSensor('heat2'); ENG.snap = { ...ENG.snap, heat2: 66 };
  await H(WD.wasSensor);
  ENG.warnOn = false;
}
async function resultA() {
  setStep('result-a'); lever.enable(false); handleNext(false); bubbleOff(); cardOff(); stopEngine(); ENG.warnOn = false; ENG.snap = null;
  const looked = aLooked(), text = looked ? WD.stripA : `${WD.stripA} ${WD.stripANot}`, mark = looked ? 'g' : 'f';
  sfx('note'); const e = big(text); gus.pose('hold');
  await sleep(1.4);
  const a = F.a; if (a.response === 'low' && a.action === 'swap' && a.looked.length >= 2) found(DISCOVERIES, 'engine.safe');
  setTimeout(() => { if (e.isConnected) { markOn(e, mark); sfx(mark === 'g' ? 'ding' : 'note'); } }, 900 / SPEED);
  holding = true; await H(looked ? WD.W9 : WD.W10); holding = false;
  bigOff(); F.a._strip = pinStrip(F.tries, 'a', text, mark); gus.pose('stand');
}

// ---- part two: the second firing ------------------------------------------------------------------------------------------------------------------
async function firingB(start = 'ready') {
  const b = F.b = { response: null, looked: [], action: null, triedSwap: false, damage: false };
  ENG.warnOn = false;
  if (start === 'ready') {
    setStep('ready-b'); newBurn('B'); ENG.rate = F.again ? 2 : 1; setLever('stop');
    bubble('gus', WD.gusTwice);
    await pushFull(WD.pushB, { bubble: true });
    await until(() => ENG.model.outside().length > 0 || ENG.model.cutOut);
  } else if (start === 'cutout') { newBurn('B', { start: 19.6 }); ENG.rate = 1; setLever('full'); gullsGone = true; gullsLift(); }
  else { newBurn('B', { start: 16.05 }); ENG.rate = 1; setLever('full'); gullsGone = true; gullsLift(); lever.enable(true); }
  // the second warning
  setStep('warning-b'); ENG.warnOn = true; sfx('chime'); says([WD.warnB]); gus.pose('point'); lever.enable(start !== 'cutout'); handleNext(false);
  if (start === 'look' || start === 'action') { await sleep(0.3); lever.set('low', false); }
  await until(() => lever.at !== 'full' || ENG.model.cutOut);
  const resp = b.response = ENG.model.cutOut ? 'kept' : lever.at; C.decisions++; gus.pose('stand');
  if (resp === 'kept') { b.action = 'nothing'; return cutout(); }
  await until(() => !ENG.hold);
  if (resp === 'stop') ENG.snap = { ...ENG.lastLit, jet: true };
  b._n = Math.max(16, Math.min(19, Math.floor(ENG.model.t + 1e-6)));
  setStep('look-b'); says([resp === 'stop' ? WD.stopB(Math.floor(ENG.model.t + 1e-6)) : WD.low]);
  if (start === 'action') b.looked.push('shake', 'heatpic');
  const swapB = async () => { setStep('swap-b'); bubbleOff(); gusSwap(); await sleep(2); sfx('clunk'); R.gauges.shake1.poke(); b.triedSwap = true; says([WD.swappedB]); await sleep(0.4); };
  const actions = resp === 'stop' ? [['fix', WD.actFix]] : [['fix', WD.actFix], ['swapB', WD.actSwapB], ['nothing', WD.actNothing]];
  const action = await lookPhase(b, { mode: resp, actions, frost: resp === 'stop', swapB });
  b.action = action;
  if (action === 'fix') {
    setStep('fix-b'); stopEngine(); lever.enable(false); bubbleOff(); ENG.snap = ENG.snap || { ...ENG.lastLit, jet: true };
    says([WD.atStandClamp]); await gusOut('spanner', 4); gus.pose('stand'); bubble('gus', WD.gusFix); ENG.model.fixClamp(); ENG.snap = null; ENG.warnOn = false;
    return cleanBurn(WD.fixed, true);
  }
  // "Back to Full, change nothing", or the lever back to Full while looking: two real seconds later the cut-out
  if (lever.at !== 'full') lever.set('full', false);
  return cutout();
}
async function cutout() {
  setStep('cutout-wait'); lever.enable(false); handleNext(false);
  await until(() => ENG.model.cutOut);
  setStep('cutout'); setLever('stop'); ENG.snap = null; ENG.warnOn = false; cutPuff(); F.b.damage = true;
  await sleep(0.8); gus.pose('stand'); bubble('gus', WD.gusCut);
  holding = true; await H(WD.cut); holding = false;
  bubbleOff(); setStep('pipe'); says([WD.atStandPipe]); await gusOut('spanner', 4); setDamage(true); gus.pose('stand');
  ENG.model.fixClamp();
  return cleanBurn(WD.W11, false);
}
// step 13: the clean burn, at twice the speed, the spectacle of the level
async function cleanBurn(words, gusBubbleStays) {
  setStep('clean'); newBurn('B', { clampFixed: true }); ENG.rate = 2; ENG.warnOn = false; setLever('stop');
  await pushFull(words, { bubble: gusBubbleStays });
  bubbleOff();
  await until(() => ENG.model.done);
  await Promise.race([until(() => lever.at === 'stop'), sleep(0.5)]); stopEngine(); lever.enable(false);
  F.clean = true; await sleep(0.6); sfx('note'); call(tick, 'print', [WD.tickPassed]); bubble('tick', WD.tickPassed); await sleep(2.2); gus.pose('arms'); bubble('gus', WD.gusTested); await sleep(2.2);
}
async function resultB() {
  setStep('result'); lever.enable(false); handleNext(false); cardOff(); stopEngine(); bubbleOff(); gus.pose('hold');
  const b = F.b, fixed = b.action === 'fix' && !b.damage, best = fixed && aLooked(), text = fixed ? WD.stripBFix(b._n ?? 16) : WD.stripBCut, mark = fixed ? 'g' : 'f';
  sfx('note'); const e = big(text);
  await sleep(1.4);
  if (b.response === 'low' && b.action === 'fix' && b.looked.length >= 2) found(DISCOVERIES, 'engine.safe');
  setTimeout(() => { if (e.isConnected) { markOn(e, mark); sfx(mark === 'g' ? 'ding' : 'note'); if (best) { music({ mood: 'bright' }); after(6, () => music({ mood: null })); } } }, 900 / SPEED);
  holding = true; await H(fixed ? WD.W12 : WD.W13); holding = false;
  bigOff(); const sb = pinStrip(F.tries, 'b', text, mark); gus.pose('stand');
  // the teal dashed ring that means "this deserves another look", and nothing says what was wrong
  if (F.a && F.a._strip && !aLooked()) F.a._strip.classList.add('again');
  if (b.damage) sb.classList.add('again');
  if (!F.first) F.first = recordValue().last;
  writeRecord();
}
// step 15: two buttons in the band, "Fire both tests again" at its left and "Finish" at its right
function step15() {
  return new Promise((resolve) => {
    setStep('again'); says([WD.twoWarnings]);
    // (proud test, round 1, item E6: "Fire both tests again" stands small and still at the left of the band's buttons, not over the picture)
    const ag = btn(WD.again, 'sun ef-again-small', () => { setTray([]); resolve('again'); }); ag.type = 'button'; ag.dataset.ef = 'again';
    const fin = btn(WD.finish, 'sun next', () => { resolve('finish'); }); fin.type = 'button'; fin.dataset.ef = 'finish'; setTray([ag, fin]);
  });
}
// step 16: the flame badge for the Evidence Wall
const BADGE = '<svg viewBox="0 0 96 120" width="96" height="120" aria-hidden="true"><rect x="4" y="4" width="88" height="112" rx="8" fill="#fbf8f0" stroke="#1f2a44" stroke-width="4"/><path d="M48 18 C62 38 72 50 70 72 C68 92 56 102 48 102 C38 102 26 94 26 74 C26 60 34 52 40 44 C42 56 46 60 52 62 C54 48 52 34 48 18 Z" fill="#e2572c" stroke="#1f2a44" stroke-width="3"/><path d="M48 60 C56 70 60 78 58 88 C56 96 40 96 38 88 C36 80 42 74 48 60 Z" fill="#ffd27a"/></svg>';
async function end() {
  setStep('end'); lever.enable(false); setTray([]); bubbleOff(); cardOff(); says([]); gus.pose('hold');
  const badge = el('div', 'ef-badge'); badge.innerHTML = BADGE; layer.append(badge);
  const from = scr(AT_GUS_BODY()) || [view.clientWidth - 120, 300], to = scr(AT_IMANI()) || [120, 260];
  const tx = 84, ty = Math.max(240, to[1] - 30);   // beside Imani, under the pinned strips and clear of the gauges
  const at = (q) => { badge.style.left = `${from[0] - 60 + (tx - from[0] + 60) * q}px`; badge.style.top = `${from[1] + (ty - from[1]) * q - Math.sin(q * Math.PI) * 80}px`; };
  at(0); sfx('ratchet'); await sleep(1.2); await tw(1.4, (q) => at(ease(q))); sfx('ding'); gus.pose('stand'); call(gus, 'wave');
  bubble('imani', WD.imani); writeRecord();
  try { parent.postMessage({ rocketBase: 'end', part: 'engine' }, '*'); } catch (e) { /* alone */ }
  sfx('tune'); says([WD.end]);
  const b = btn(NEXT_WORDS || WD.playAgain, 'sun next', () => { if (NEXT_WORDS) { try { parent.postMessage({ rocketBase: 'next', part: 'engine' }, '*'); } catch (e) { /* alone */ } } else location.href = location.pathname + (QS.get('speed') ? `?speed=${QS.get('speed')}` : ''); });
  b.type = 'button'; b.dataset.ef = 'end'; setTray([b]);
}

// ---- the four instruction pages ------------------------------------------------------------------------------------------------------------------
let pairT = 0;
const PAGES = [
  { say: [WD.W4], show() { setStep('told-1'); bubble('gus', WD.gus1); call(gus, 'poke'); point(() => { const p = pagePt(AT_ENGINE()); return p && { x: p.x, y: Math.max(p.y + 20, 118), w: 150, h: 200 }; }); }, hide() { bubbleOff(); } },
  { say: [WD.W5], show() { setStep('told-2'); bubble('tick', WD.tick1); sfx('note'); call(tick, 'print', [WD.tick1]); point(() => { const p = pagePt(AT_CLOCK()); return p && { x: p.x, y: p.y, w: 200, h: 86 }; }); }, hide() { bubbleOff(); } },
  { say: [WD.W6], show() { setStep('told-3'); let i = 0; const keys = Object.keys(PAIRS); const one = () => { const [a, b] = PAIRS[keys[i % 3]]; stepForward([a, b]); point(() => { const p = pagePt(AT_GAUGE[a]()), q = pagePt(AT_GAUGE[b]()); return p && q && { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 + 16, w: Math.abs(q.x - p.x) + 118, h: 150 }; }); i++; };
    one(); clearInterval(pairT); pairT = setInterval(one, 1700 / SPEED); }, hide() { clearInterval(pairT); stepForward([]); } },
  { say: [WD.W7, WD.lowKeeps], show() { setStep('told-4'); lever.enable(true); handleNext(true); point(lever.el, { pad: 8 }); }, hide() { handleNext(false); },
    tryIt: { ready: () => lever.at === 'low', showMe: async () => { await ghost([{ at: () => lever.handlePt(), press: true, hold: 300 }, { at: () => lever.notchPt('low'), ms: 800, then: () => lever.glide('low') }]); } } },
];
async function told(from = 0) {
  const run = pages(PAGES, { say: says, tray: setTray, button: btn, seen: 'rocketbase.engine.told' });
  for (let i = 0; i < from; i++) { const b = document.querySelector('[data-instruct="next"]'); if (b) b.click(); }
  await run; point(null); lever.enable(false); setLever('stop'); C.nexts = Math.max(0, C.nexts - from);
}

// ---- where a press goes, for the play script (it presses with the mouse; here it only finds things) ---------------------------------------------
function targets() { const r = (e) => { if (!e || !e.isConnected) return null; const b = e.getBoundingClientRect(); return b.width ? [Math.round(b.left + b.width / 2), Math.round(b.top + b.height / 2)] : null; };
  const out = {}; for (const e of document.querySelectorAll('[data-ef], [data-instruct]')) { const k = e.dataset.ef || `instruct-${e.dataset.instruct}`; const p = r(e); if (p) out[k] = p; } return out; }

// ---- the order of the level, and the names for ?at= -------------------------------------------------------------------------------------------
const ORDER = ['told-1', 'told-2', 'told-3', 'told-4', 'ready', 'warning-a', 'look-a', 'action-a', 'result-a', 'warning-b', 'look-b', 'action-b', 'cutout', 'clean', 'result', 'end'];
async function main() {
  go(); glass(DISCOVERIES, { slip: 'top' });
  const at = ORDER.includes(AT) ? AT : '', i = at ? ORDER.indexOf(at) : 0;
  if (!at || i <= 3) { showTitle(view, 'Rocket Base', 'Engine Fire', 3000); await sleep(0.4); await told(i); }
  if (i <= 7) { await firingA(['ready', 'warning', 'look', 'action'][Math.max(0, i - 4)] || 'ready'); await resultA(); }
  else { F.a = { ...READY_VALUE.a, looked: [...READY_VALUE.a.looked] }; if (i > 8) F.a._strip = pinStrip(1, 'a', WD.stripA, 'g'); else await resultA(); }
  if (i <= 12) await firingB(['ready', 'warning', 'look', 'action', 'cutout'][Math.max(0, i - 8)] || 'ready');
  else if (at === 'clean') { F.b = { ...READY_VALUE.b, looked: [...READY_VALUE.b.looked] }; await cleanBurn(WD.fixed, false); }
  else { F.b = { ...READY_VALUE.b, looked: [...READY_VALUE.b.looked] }; F.clean = true; }
  if (at !== 'end') {
    await resultB();
    for (;;) { const c = await step15(); if (c === 'finish') break;
      F.tries++; F.again = true; C.decisions++;
      await firingA('ready'); await resultA(); await firingB('ready'); await resultB(); }
  } else pinStrip(1, 'b', WD.stripBFix(17), 'g');
  await end();
}
main();
