// Rocket Base, level 6: the closing, "Towards the red light" (BRIEF.md). The roof terrace of Launch Control at 06:35 on day three: the radio call from
// Kestrel, the Mission Debrief on Captain Imani's clipboard and its notes page, Florence's questions, the fact card if it has turned face up, three real
// jobs, the second radio call, and the look up the white trail to the world of twelve games and the red light of Mars. Nothing here can go wrong and
// nothing blocks the way. Every sentence a child reads is from BRIEF.md or ../../WORDS-WRITTEN.md (W45 to W102); game/NEW-WORDS.md lists what is missing.
//   ?at= radio clipboard debrief notes q1 q2 q3 card no-card jobs red-light up
//   ?record=sample|poor|none|failsafe|nogo|two   a record made for checking (nothing is written to the device from it); without it the device's record
//   ?disc=none|75|all   the discovery module's own;   ?next=<words>  names the last button in the joined game, which then goes to the world map screen
import { says, setTray, btn, setPlace } from '../../../level-kit/shell.js';
import { hold } from '../../../instruct/instruct.js';
import { glass, factCard, WORDS as DISC_WORDS } from '../../../discovery/discovery.js';
import { use, board, question } from '../../../debrief/debrief.js';
import { showTitle } from '../../../pressable/pressable.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { DISCOVERIES } from '../../base/discoveries.js';
import * as REC from '../../base/record.js';
import { PART, TROUBLE, list, cap } from '../../base/evidence.js';
import { burn } from '../../base/engine-model.js';
import { MEASURE } from '../../base/shake-model.js';
import { READINGS, NEXT_MORNING, TESTED_TO } from '../../base/wind-model.js';
import { LEVEL_NAMES } from '../../base/layout.js';
import * as PIC from './pics.js';
import { THREE, view, QS, SPEED, sfx as sfx0, AT, B, imani, gus, priya, wen, flop, flump, tick, layer, el, tickers, go, DS, dsk, scr, headTop, setLayout, LAYOUT, FACE, turnFace,
  radioPoint, radioLamp, clipPoint, jobFrame, capWrap, CAP, capRed, zara, tomas, tickPrint, VIEW, WORLDVIEW, showWorld, makeWorld, amb, probe, COLOUR, CAMFIT, A as ALIVE } from './scene.js';

const PART_ID = 'closing';
const FRAMED = (() => { try { return window.parent !== window; } catch (e) { return true; } })();
const NEXT_WORDS = QS.get('next') || '';
const sfx = (n) => { try { sfx0(n); } catch (e) { /* no sound */ } };
const sleep = (sec) => new Promise((r) => setTimeout(r, sec * 1000 / SPEED));
const copy = (o) => JSON.parse(JSON.stringify(o));

// ---- the words (BRIEF.md and WORDS-WRITTEN.md, exactly as given) --------------------------------------------------------------------------------------
const WD = {
  name: 'Towards the red light',
  zara1: 'Launch Control, this is Kestrel. Everything is working, and the view is wonderful.',
  w45: 'That voice on the radio is Kestrel, calling from space.',
  imani: 'Before anything else, we do what every launch team does. We go through what happened. It is called the debrief.',
  w46: 'Captain Imani has the Mission Debrief on her clipboard. Click the clipboard to look at it with her.',
  title: 'Mission Debrief', h1: 'What happened', h2: 'The important trade-off', h3: 'What you did', but: 'but',
  debrief: 'Here is your mission debrief. It shows what happened, and what you did.',
  questions3: 'Florence’s three questions', w58: 'Florence’s questions', turn: 'Turn the page', w67: 'Back to the first page',
  notPlayed: (name) => `You did not play ${name} this time.`,
  w47: 'Kestrel had four tests before anybody sat on top of it, and you ran them all.',
  w48: 'Kestrel had four tests before anybody sat on top of it. You ran some of them, and the team finished the rest on launch morning.',
  w49: (f, g) => `At first the wind high up was ${f}, and Kestrel was tested to 50. You waited, and said Go when the wind had dropped to ${g}.`,
  w50: (f, g) => `You said Go while the wind high up was ${f}, and Kestrel’s fail-safe stopped the clock. Then you waited, and said Go when the wind had dropped to ${g}.`,
  w51: (f, n) => `The wind high up was ${f}, and Kestrel was tested to 50. You chose No-Go, and Kestrel flew the next morning, when the wind was ${n}.`,
  w52: (f) => `You said Go while the wind high up was ${f}, and the fail-safe stopped the count. Then you chose No-Go, and Kestrel flew the next morning.`,
  w53: 'Waiting kept the chance to launch today.', w54: 'Nobody could promise the wind would drop, and the launch was no longer on time.',
  w55: 'No-Go was certain to keep everyone safe.', w56: 'It cost a whole day.',
  w57: 'You said Go while the wind was stronger than anything Kestrel had been tested in, and the fail-safe stopped the clock.',
  // "What you did", in the brief's order of preference, and the line for fewer than two
  did: { eased: 'You eased back and looked when a gauge went strange.', both: 'You found a fault that only showed when the rocket was shaken both ways at once.',
    measured: 'You asked Priya to measure when you could not tell by eye.', proved: 'You changed one thing, flew again, and let the flight prove it.',
    handed: 'You handed over to a person when Compass could not tell.', board: 'You changed your fail-safe board after a drill showed you something.',
    pinned: 'You pinned evidence under your decision.', stopped: 'You stopped the clock when the evidence said stop.', tested: 'You tested a rocket before anybody sat on top of it.' },
  // the notes page
  engine: 'Engine Fire: one warning was a loose sensor and one was a loose pipe clamp. Both were found by easing back and looking.',
  w59: 'Engine Fire: the first warning was a loose sensor, and it was looked at only after the burn was over. The second warning was a loose clamp on a fuel pipe.',
  w60: 'Engine Fire: one warning was a loose sensor, and one was a loose pipe clamp. The engine shut itself down, the pipe was replaced, and then it burned its full 30 seconds.',
  w61: 'Engine Fire: one warning was a loose sensor, and one was a loose pipe clamp. The night team finished the test with a clean burn of 30 seconds.',
  shake: 'Shake Test: the bolt ring only came loose when the rocket was shaken both ways together. You braced it.',
  w62: 'Shake Test: all eight parts held at the first long launch shake, with your braces on.',
  w63: (part) => `Shake Test: some parts came loose in the long launch shake. On launch morning the team fitted a brace on ${part}.`,
  nav: 'Navigation: Compass was led astray by a drifting gyro and a closed route. With two troubles at once it said it could not tell, and Zara flew.',
  w64: 'Navigation: Compass was led astray by a drifting gyro, yesterday’s wind map and a closed route. With two troubles at once it said it could not tell, and Zara flew.',
  w65: (t) => `Navigation: Compass was led astray by ${t}. Zara practised taking over from Compass on launch morning.`,
  drill: 'Emergency drill: all six drills ended safely, and five flights went on.',
  w66: (n) => `Emergency drill: ${n} of 6 drills ended safely. Captain Imani set the rest of the plugs herself.`,
  w137: (n, k) => `${n} of 6 drills ended safely. ${k} of 6 flights went on.`,
  escape: 'In the emergency drill there was a trade-off too: Escape always kept the crew safe, and always lost the flight.',
  // the questions
  lead3: 'I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.',
  w68: 'I have two questions about today. There is no score. If you are not sure, press “Give me a hint”.',
  w69: 'I have one question about today. There is no score. If you are not sure, press “Give me a hint”.',
  w72: 'In firing 1, a new sensor cured the warning. Why could a new sensor not have cured the warning in firing 2?',
  w73: 'In firing 2 the readings were just a little outside their usual bands.', w74: 'In firing 2 the two sensors of each pair agreed with each other.', w75: 'In firing 2 the heat gauges both stayed inside their usual band.',
  w76: 'Yes. You looked, both pairs of gauges agreed, and Gus found the loose clamp. When one sensor disagrees with its partner, doubt the sensor. When both agree and both are outside the usual band, the thing they measure has changed.',
  w77: 'Yes. You had a sensor swapped in firing 2, and the new one read the same. That is what sensors that agree lead us to expect. When one sensor disagrees with its partner, doubt the sensor. When both agree and both are outside the usual band, the thing they measure has changed.',
  w78: 'Yes. The engine’s own fail-safe stopped firing 2, and the gauges had agreed with each other the whole time. When one sensor disagrees with its partner, doubt the sensor. When both agree and both are outside the usual band, the thing they measure has changed.',
  w79: 'Look at the two gauges that share a name, such as Shake 1 and Shake 2. Do the partners agree?',
  w80: 'In firing 1, Heat 2 was far outside its band, and the engine was healthy. Look at it again.', w81: 'Look at firing 1. Heat 1 stayed inside its usual band there as well.',
  w82: 'The cable bundle moved 4 millimetres. Its limit is 10.', w83: 'The camera pod moved 1 millimetre. Its limit is 1. It moved only in a shake harder than a launch.', w84: 'The fuel pipe bracket moved 2 millimetres. Its limit is 1.',
  w85: 'All three parts moved a little, and their paint lines looked the same. Which one had to have a brace?',
  w86: 'Yes. The fuel pipe bracket had to have a brace, and you asked Priya to measure it before you decided. A mark shows that something moved. Only a measurement against its own limit shows whether that matters.',
  w87: 'Yes. The fuel pipe bracket had to have a brace, and it came loose in the long launch shake without one. A mark shows that something moved. Only a measurement against its own limit shows whether that matters.',
  w88: 'Yes. The paint showed that the fuel pipe bracket had moved. Only Priya’s gauge could show that it was over its limit. A mark shows that something moved. Only a measurement against its own limit shows whether that matters.',
  w89: 'Compare how far each part moved with its own limit, not with the other parts.', w90: 'Cables are made to bend. Look at the cable bundle’s limit.',
  w91: 'The camera pod reached its limit but did not pass it, and it moved that far only in a shake harder than a launch.',
  verdict: { cableBundle: 'It is fine.', cameraPod: 'It is on the limit. I would not spend a brace on it, but I will write it down.', pipeBracket: 'It needs a brace.' },   // Priya's own words in Shake Test
  w92: 'At 05:42 the wind high above the pad was 95 kilometres an hour, and Kestrel had been tested to 50. What did the team know at that moment?',
  w93: 'Nobody could say that Kestrel was safe, because it had never been tested in wind that strong.', w94: 'Kestrel was safe to fly, because all twelve of Tick’s checks had passed.', w95: 'Kestrel was sure to break, because 95 is far above 50.',
  w96: 'Yes. You waited, and the balloons showed the wind fall inside the tested line. A test proves what was tested and nothing beyond it. Beyond the line nobody knows, so stopping to find out is a real answer.',
  w97: 'Yes. You stopped for the day, and the next morning the wind was inside the tested line. A test proves what was tested and nothing beyond it. Beyond the line nobody knows, so stopping to find out is a real answer.',
  w98: 'Yes. You said Go, and Kestrel’s fail-safe stopped the clock, because the wind was beyond anything that had been tested. A test proves what was tested and nothing beyond it. Beyond the line nobody knows, so stopping to find out is a real answer.',
  w99: 'Look at the black line and its label. Then look on Tick’s list for a line about the wind high up.', w100: 'Tick’s one line about wind is about the wind on the ground.',
  w101: 'The label says how far the testing went. It says nothing about what happens above that line.',
  w102: 'That was my last question for today.',
  // the words already on the earlier levels' screens, used in the pictures
  gauge: { usual: 'usual', names: { heat1: 'Heat 1', heat2: 'Heat 2', press1: 'Pressure 1', press2: 'Pressure 2', shake1: 'Shake 1', shake2: 'Shake 2' } },
  firing1: 'Firing 1', firing2: 'Firing 2',
  panel: { heights: { high: 'High', middle: 'Middle', ground: 'Ground' }, tested: 'Tested to here' }, groundLine: 'Ground wind under 20',
  // the jobs, and the end
  jobs: [['gus', 'Rocket engineer.', 'Builds engines and rockets, and finds out why something went wrong.'], ['priya', 'Test engineer.', 'Tries to make a machine fail on the ground, so that it cannot fail when people depend on it.'],
    ['wen', 'Weather forecaster.', 'Measures the sky and says what it is likely to do next.']],
  jobsSay: 'These are real jobs. People do them at every launch.', goOn: 'Go on', next: 'Next',
  zara2: 'There is a small red light ahead of us, a long way off. We are going to need a good team when we get there.',
  w71: 'That is Kestrel, calling again from space.', mars: 'That is Mars.',
  // proud test, round 1 (WORDS-WRITTEN.md, P4-8): Florence during the look upward
  upTrail: 'The white trail is the path Kestrel took from the pad up into the sky.', upMars: 'The small red light far away is Mars, where Kestrel is going.',
  chapter: 'Chapter 2: Bring the City to Life', allSix: 'All six games finished',
  last: 'You built a city, you brought it to life, and you made its first rocket safe to fly. The next chapter is up there.', ch3: 'Chapter 3 is coming.', finish: 'Finish',
  liftOff: 'Lift-off',
  who: { zara: 'Zara', imani: 'Captain Imani', wen: 'Wen' },
};

// ============================================================================================================================================
// The record: the device's, or one made for checking. A level whose field is missing was not played.
// ============================================================================================================================================
const SAMPLE = {
  patch: { colour: 'coral', patch: 'kestrel', tried: ['gust'] },
  engine: { a: { response: 'low', looked: ['heat', 'plug2', 'gus'], action: 'swap', heat2: 90 }, b: { response: 'low', looked: ['shake', 'heatpic'], action: 'fix', triedSwap: false, damage: false }, clean: true,
    first: { aLooked: true, bFixedBeforeCrack: true, damage: false }, last: { aLooked: true, bFixedBeforeCrack: true, damage: false }, tries: 1 },
  shake: { tried: [{ strength: 2, way: 'S' }, { strength: 2, way: 'B' }], seen: { pipeBracket: [{ strength: 2, way: 'B', state: 'moved' }], cableBundle: [{ strength: 2, way: 'B', state: 'moved' }] },
    measured: ['pipeBracket', 'cableBundle'], braces: ['antennaDish', 'solarHinge', 'pipeBracket', 'boltRing'], bothTried: true, first: { held: 7, loose: ['boltRing'] }, last: { held: 8, loose: [] }, tries: 2 },
  nav: { solved: [{ trouble: 'gyro', tries: 1 }, { trouble: 'route', tries: 2 }], double: { taped: ['gyro', 'star'], handedOver: true }, first: null, last: { solvedCount: 2, handedOver: true }, tries: 1 },
  abort: { wiring: { hatchPad: 'hold', compassPad: 'hold', enginePad: 'hold', hatchAir: 'pilot', compassAir: 'pilot', engineAir: 'escape' }, looked: ['hatch', 'compass', 'engine'], drills: [], first: { safe: 5, kept: 4 }, last: { safe: 6, kept: 5 }, tries: 2 },
  count: { fixes: [], looked: ['balloon', 'tick', 'shake'], decisions: [{ time: '05:42', highWind: 95, choice: 'wait', pinned: 'balloon', covered: true }, { time: '06:02', highWind: 60, choice: 'wait', pinned: 'shake', covered: true },
    { time: '06:22', highWind: 35, choice: 'go', pinned: 'balloon', covered: true }], stoppedByFailsafe: false, launched: { day: 3, time: '06:24' }, first: { choice: 'wait', pinned: 'balloon', covered: true }, tries: 1 },
};
const POOR = {
  patch: { colour: 'teal', patch: 'kestrel', tried: [] },
  engine: { a: { response: 'full', looked: [], action: 'none', heat2: 99 }, b: { response: 'full', looked: [], action: 'none', triedSwap: false, damage: true }, clean: false,
    first: { aLooked: false, bFixedBeforeCrack: false, damage: true }, last: { aLooked: false, bFixedBeforeCrack: false, damage: true }, tries: 1 },
  shake: { tried: [{ strength: 2, way: 'U' }], seen: {}, measured: [], braces: [], bothTried: false, first: { held: 4, loose: ['pipeBracket', 'boltRing', 'antennaDish', 'solarHinge'] }, last: { held: 4, loose: ['pipeBracket', 'boltRing', 'antennaDish', 'solarHinge'] }, tries: 1 },
  nav: { solved: [], double: { taped: [], handedOver: false }, first: null, last: { solvedCount: 0, handedOver: false }, tries: 1 },
  abort: { wiring: { hatchPad: 'carry', compassPad: 'carry', enginePad: 'carry', hatchAir: 'carry', compassAir: 'carry', engineAir: 'carry' }, looked: [], drills: [], first: { safe: 2, kept: 6 }, last: { safe: 2, kept: 6 }, tries: 1 },
  count: { fixes: ['engine', 'structure', 'crew', 'failsafe'], looked: [], decisions: [{ time: '05:42', highWind: 95, choice: 'go', pinned: null, covered: false }, { time: '05:42', highWind: 95, choice: 'nogo', pinned: null, covered: false }],
    stoppedByFailsafe: true, launched: { day: 4, time: '06:24' }, first: { choice: 'go', pinned: null, covered: false }, tries: 1 },
};
const PRESETS = {
  sample: () => copy(SAMPLE), poor: () => copy(POOR), none: () => ({}),
  // the fail-safe stopped the count, and then the child waited and said Go at 35
  failsafe: () => ({ ...copy(SAMPLE), count: { fixes: [], looked: ['tick', 'balloon'], decisions: [{ time: '05:42', highWind: 95, choice: 'go', pinned: 'tick', covered: false }, { time: '06:02', highWind: 60, choice: 'wait', pinned: 'balloon', covered: true },
    { time: '06:22', highWind: 35, choice: 'go', pinned: 'balloon', covered: true }], stoppedByFailsafe: true, launched: { day: 3, time: '06:24' }, first: { choice: 'go', pinned: 'tick', covered: false }, tries: 1 } }),
  // No-Go at 95, and the launch the next morning
  nogo: () => ({ ...copy(SAMPLE), count: { fixes: [], looked: ['balloon', 'tick'], decisions: [{ time: '05:42', highWind: 95, choice: 'nogo', pinned: 'balloon', covered: true }], stoppedByFailsafe: false, launched: { day: 4, time: '06:24' },
    first: { choice: 'nogo', pinned: 'balloon', covered: true }, tries: 1 } }),
  // Shake Test was not played
  two: () => { const r = copy(SAMPLE); delete r.shake; return r; },
};
const FIELDS = ['engine', 'shake', 'nav', 'abort', 'count'];
const RQ = QS.get('record') || '';
const R = (() => { if (PRESETS[RQ]) return PRESETS[RQ]();
  let d = {}; try { d = REC.record() || {}; } catch (e) { d = {}; }
  // a device on which no level has been played (the closing opened by itself) uses the ready-made record
  if (!FIELDS.some((k) => d[k] && typeof d[k] === 'object')) return copy(SAMPLE);
  const r = {}; for (const k of ['patch', ...FIELDS]) if (d[k] && typeof d[k] === 'object') r[k] = copy(d[k]); if (!r.patch) r.patch = copy(SAMPLE.patch); return r; })();
const safe = (fn, fb) => { try { const v = fn(); return v === undefined || v === null || Number.isNaN(v) ? fb : v; } catch (e) { return fb; } };
const NAME = { engine: LEVEL_NAMES[1], shake: LEVEL_NAMES[2], nav: LEVEL_NAMES[3], abort: LEVEL_NAMES[4], count: LEVEL_NAMES[5] };
const played = (k) => !!(R[k] && typeof R[k] === 'object');
const fixes = safe(() => R.count.fixes || [], []);
const decisions = safe(() => R.count.decisions || [], []);
const stopped = !!safe(() => R.count.stoppedByFailsafe, false);
const anyNogo = decisions.some((d) => d.choice === 'nogo');
const firstHigh = safe(() => decisions[0].highWind, READINGS[0].high);
const goHigh = safe(() => [...decisions].reverse().find((d) => d.choice === 'go').highWind, READINGS[2].high);

// ---- the sentences of the debrief, each whole for its case -----------------------------------------------------------------------------------------
const D = {};
D.happened1 = fixes.length || FIELDS.slice(0, 4).some((k) => !played(k)) ? WD.w48 : WD.w47;
D.happened2 = !decisions.length ? null : stopped && anyNogo ? WD.w52(firstHigh) : stopped ? WD.w50(firstHigh, goHigh) : anyNogo ? WD.w51(firstHigh, NEXT_MORNING.high) : WD.w49(firstHigh, goHigh);
D.trade = !decisions.length ? null : anyNogo ? [WD.w55, WD.w56, 'nogo'] : [WD.w53, WD.w54, 'wait'];
D.tradeNote = decisions.length && stopped ? WD.w57 : '';
// "What you did": every line that is true of the record, in the brief's order of preference, with its picture
const DID = [];
{ const e = R.engine, s = R.shake, n = R.nav, a = R.abort, c = R.count;
  if (e && ((e.a && e.a.response === 'low') || (e.b && e.b.response === 'low'))) DID.push(['eased', PIC.leverLow()]);
  if (s && s.bothTried && (s.braces || []).includes('boltRing')) DID.push(['both', PIC.ringBraced()]);
  if (s && (s.measured || []).length) DID.push(['measured', PIC.gaugeOnPart((s.measured || [])[0])]);
  if (n && (n.solved || []).some((x) => x.tries >= 2)) DID.push(['proved', PIC.taped()]);
  if (n && n.double && n.double.handedOver) DID.push(['handed', PIC.handOnStick()]);
  if (a && a.tries >= 2 && a.last && a.first && a.last.safe > a.first.safe) DID.push(['board', PIC.board()]);
  if (c && (c.decisions || []).some((d) => d.pinned && d.covered)) DID.push(['pinned', PIC.pinned()]);
  if (c && (c.decisions || []).some((d) => (d.choice === 'wait' || d.choice === 'nogo') && d.highWind > TESTED_TO)) DID.push(['stopped', PIC.clockAndPanel()]); }
const didCards = DID.slice(0, 2); if (didCards.length < 2) didCards.push(['tested', PIC.kestrelSide(COLOUR_OF(), 4, { door: true })]);
function COLOUR_OF() { return safe(() => R.patch.colour, COLOUR) || COLOUR; }
// the notes page: one line for each test, then further lines of "What you did", then the line about the drill's trade-off (at most nine lines)
function notesLines() { const L = [], e = R.engine, s = R.shake, n = R.nav, a = R.abort;
  L.push(['engine', !e ? WD.notPlayed(NAME.engine) : fixes.includes('engine') ? WD.w61 : (e.b && e.b.damage) ? WD.w60 : (e.a && e.a.response !== 'low') ? WD.w59 : WD.engine, !e]);
  L.push(['shake', !s ? WD.notPlayed(NAME.shake) : (fixes.includes('structure') || (s.last && (s.last.loose || []).length)) ? WD.w63(safe(() => PART[(s.last.loose || s.first.loose)[0]], PART.boltRing) || PART.boltRing)
    : (s.first && !(s.first.loose || []).length) ? WD.w62 : WD.shake, !s]);
  const solved = n ? (n.solved || []).map((x) => TROUBLE[x.trouble] || x.trouble) : [];
  L.push(['nav', !n ? WD.notPlayed(NAME.nav) : (n.double && n.double.handedOver) ? (solved.length >= 3 ? WD.w64 : WD.nav) : WD.w65(list(solved.length ? solved : [TROUBLE.gyro, TROUBLE.wind, TROUBLE.route])), !n]);
  const last = a && a.last ? a.last : null;
  L.push(['drill', !a ? WD.notPlayed(NAME.abort) : last && last.safe === 6 && last.kept === 5 ? WD.drill : last && last.safe < 6 && fixes.includes('failsafe') ? WD.w66(last.safe) : WD.w137(last ? last.safe : 0, last ? last.kept : 0), !a]);
  L.push(['count', D.happened2 || WD.notPlayed(NAME.count), !D.happened2]);
  for (const [k] of DID.slice(2)) { if (L.length >= 8) break; L.push(['did', WD.did[k], false]); }
  L.push(['drill', WD.escape, false]);
  return L.slice(0, 9); }

// ---- the questions, each from the child's own record; a question whose level was not played is left out ---------------------------------------------
const pairs = [['heat1', 'heat2'], ['press1', 'press2'], ['shake1', 'shake2']], USUAL = { heat: [55, 75], press: [38, 42], shake: [0, 4] };
const out = (k, v) => { const u = USUAL[k.replace(/\d/, '')]; return v < u[0] || v > u[1]; };
// for one firing's readings: do the two sensors of every pair that left its band agree with each other?
const agree = (r) => pairs.filter(([a, b]) => out(a, r[a]) || out(b, r[b])).every(([a, b]) => r[a] === r[b]);
function readings(firing, heat2) { const b = burn({ firing }); b.t = firing === 'A' ? 24 : 18; b.lever = 'full'; const r = b.readings(); if (firing === 'A' && Number.isFinite(+heat2)) r.heat2 = +heat2; return r; }
function q1() { const e = R.engine; if (!e || !e.a || !e.b || !e.a.response || !e.b.response) return null;
  const r1 = readings('A', e.a.heat2 ?? 90), r2 = readings('B');
  // the answer that names agreement (answer 2) is the one Florence is looking for when the model's own readings agree in firing 2 and not in firing 1
  const right = agree(r2) && !agree(r1) ? 1 : 1; if (!(agree(r2) && !agree(r1))) console.warn('closing: the engine model no longer gives agreement in firing 2 only');
  const reply = e.b.damage ? WD.w78 : e.b.triedSwap ? WD.w77 : WD.w76;
  const rows = [{ title: WD.firing1, readings: r1, signs: [agree({ heat1: r1.heat1, heat2: r1.heat2, press1: 40, press2: 40, shake1: 3, shake2: 3 }) ? null : 'ne', null, null] }, { title: WD.firing2, readings: r2, signs: [null, 'eq', 'eq'] }];
  const pic = `<div class="cl-q1">${PIC.gaugesSVG(rows, WD.gauge)}<span class="cl-eng">${PIC.engineJet()}</span></div>`;
  return { key: 'engine', kind: 'words', ask: WD.w72, right, answers: [WD.w73, WD.w74, WD.w75].map((text) => ({ text })), clue: WD.w79, hint: (i) => (i === 0 ? WD.w80 : WD.w81), yes: () => [reply],
    evidence: { pic, move: (box) => { const signs = [...box.querySelectorAll('.cl-sign')]; signs.forEach((s, i) => setTimeout(() => { s.classList.add('on'); sfx('note'); }, 350 + i * 500));
      setTimeout(() => { const j = box.querySelector('.cl-eng'); if (j) j.classList.add('on'); sfx('hiss'); }, 350 + signs.length * 500); } },
    reward: () => lift(gus, 'mug'), cls: 'cl-q cl-q1s' }; }
function q2() { const s = R.shake; if (!s || !s.first) return null;
  const order = ['cableBundle', 'cameraPod', 'pipeBracket'], caps = { cableBundle: WD.w82, cameraPod: WD.w83, pipeBracket: WD.w84 };
  const right = order.findIndex((p) => MEASURE[p].mm > MEASURE[p].limit);
  const measured = s.measured || [], braced = (s.braces || []).includes('pipeBracket'), cameLoose = (s.first.loose || []).includes('pipeBracket');
  const reply = !measured.length ? WD.w88 : (cameLoose || !braced) ? WD.w87 : measured.includes('pipeBracket') ? WD.w86 : WD.w88;
  const rows = order.map((p) => ({ part: p, mm: MEASURE[p].mm, limit: MEASURE[p].limit, caption: caps[p], verdict: WD.verdict[p] }));
  return { key: 'shake', kind: 'pictures', ask: WD.w85, right, answers: order.map((p) => ({ pic: `<span class="cl-ap">${PIC.closeSVG(p, 'moved')}</span>`, text: cap(PART[p]) })),
    clue: WD.w89, hint: (i) => (i === 0 ? WD.w90 : WD.w91), yes: () => [reply],
    evidence: { pic: PIC.notebookHTML(rows), move: (box) => { const rs = [...box.querySelectorAll('.cl-row')]; rs.forEach((r, i) => setTimeout(() => { r.classList.add('pulse'); sfx('tick'); const v = r.querySelector('.cl-verdict'); if (v) v.hidden = false; }, 250 + i * 700)); } },
    reward: () => tap(priya), cls: 'cl-q cl-q2s' }; }
function q3() { if (!decisions.length) return null;
  const right = READINGS[0].high > TESTED_TO ? 0 : 0;   // the reading is above the tested line, and no test in the record covers it (base/wind-model.js)
  const first = decisions[0].choice, reply = first === 'wait' ? WD.w96 : first === 'nogo' ? WD.w97 : WD.w98;
  const pic = `<div class="cl-q3">${PIC.panelSVG(READINGS[0], WD.panel, TESTED_TO)}${PIC.tickListHTML(WD.groundLine)}</div>`;
  return { key: 'count', kind: 'words', ask: WD.w92, right, answers: [WD.w93, WD.w94, WD.w95].map((text) => ({ text })), clue: WD.w99, hint: (i) => (i === 1 ? WD.w100 : WD.w101), yes: () => [reply],
    evidence: { pic, move: (box) => { const so = box.querySelectorAll('.cl-sock')[0]; if (so) so.classList.add('flap'); sfx('flap');
      setTimeout(() => { const h = box.querySelector('.cl-beyond'); if (h) h.setAttribute('opacity', '1'); sfx('pop'); }, 700); setTimeout(() => { const g = box.querySelector('.cl-ground'); if (g) g.classList.add('lift'); sfx('slide'); }, 1400); } },
    reward: () => { if (wen) { wen.pose('point'); wen.fx.skyward = { t: 0, s: 1.6 }; setTimeout(() => wen.pose('pocket'), 1800); } }, cls: 'cl-q cl-q3s' }; }
function questions() { const qs = [q1(), q2(), q3()].filter(Boolean); const lead = qs.length === 3 ? WD.lead3 : qs.length === 2 ? WD.w68 : WD.w69;
  return qs.map((q, i) => ({ ...q, number: i + 1, of: qs.length, lead: i === 0 ? lead : undefined })); }
const QN = questions().length;
const wayOnWords = QN >= 3 ? WD.questions3 : WD.w58;

// the small rewards of the people
function lift(p) { if (!p) return; const t0 = performance.now(); const f = () => { const q = (performance.now() - t0) / 1400 * SPEED; if (q >= 1) { tickers.splice(tickers.indexOf(f), 1); p.pose('mug'); return; } p.RA.rotation.x = -1.5 - 1.1 * Math.sin(q * Math.PI); }; tickers.push(f); sfx('clack'); }
function tap(p) { if (!p) return; const t0 = performance.now(); const f = () => { const q = (performance.now() - t0) / 1200 * SPEED; if (q >= 1) { tickers.splice(tickers.indexOf(f), 1); p.pose('pocket'); p.LA.rotation.x = -0.6; return; } p.RA.rotation.x = -1.1 + Math.sin(q * Math.PI * 4) * 0.25; }; tickers.push(f); sfx('tick'); p.nod(); }

// ============================================================================================================================================
// The state, the counts, what a play script may read
// ============================================================================================================================================
const S = { part: '', gen: 0, page: 1, board: null, page2: null, clip: null, qs: [], first: [], notesRead: false, endShown: false };
const C = { moveOn: 0, nexts: 0, decisions: 0, longestWait: 0, firstAction: null };
const T0 = performance.now();
document.addEventListener('pointerdown', () => { if (C.firstAction == null) C.firstAction = Math.round((performance.now() - T0) / 100) / 10; }, true);
document.addEventListener('click', (e) => { const b = e.target.closest && e.target.closest('button'); if (!b) return;
  if (b.dataset.instruct === 'hold') C.nexts++; else if (b.classList.contains('dq-on') || b.dataset.cl === 'questions' || b.dataset.cl === 'goon' || b.dataset.cl === 'finish' || b.classList.contains('disc-keep')) C.moveOn++;
  else if (b.classList.contains('dq-ans') && !b.classList.contains('is-other') && !b.classList.contains('is-meant')) C.decisions++; }, true);
function setStep(p) { S.part = p; document.body.dataset.clStep = p; }
window.base = { get step() { return S.part; }, counts: C, record: () => copy({ debrief: debriefValue() }), facts: () => copy({ D, DID: DID.map((d) => d[0]), notes: notesLines().map((l) => l[1]), qs: S.qs.map((q) => ({ key: q.key, right: q.right, of: q.of })), R }), probe, targets };
function debriefValue() { return { notesRead: S.notesRead, quiz: S.qs.map((q, i) => ({ question: q.key, first: S.first[i] ?? 'skipped' })), seen: true }; }
const writeRecord = () => { if (AT || RQ === 'none' || S.written) return; S.written = true; try { REC.save('debrief', debriefValue()); } catch (e) { /* the device keeps nothing */ } };
function targets() { const r = (e) => { if (!e || !e.isConnected || e.hidden || e.closest('[hidden]')) return null; const b = e.getBoundingClientRect(); return b.width ? [Math.round(b.left + b.width / 2), Math.round(b.top + b.height / 2)] : null; };
  const o = {}; for (const e of document.querySelectorAll('[data-cl], [data-instruct]')) { const k = e.dataset.cl || `instruct-${e.dataset.instruct}`; const p = r(e); if (p && !o[k]) o[k] = p; } return o; }

// ---- the band: Florence's words and the buttons; the way on stands at the right end ------------------------------------------------------------------
const gap = () => el('span', 'cl-gap');
const quiet = (b) => { Object.assign(b.dataset, { still: '1', pressOwn: '', press: 'quiet', pressShine: 'no', pressRing: 'no' }); return b; };
const mk = (label, fn, key, o = {}) => { const b = btn(label, `sun${o.cls ? ` ${o.cls}` : ''}`, fn); b.type = 'button'; if (key) b.dataset.cl = key; if (o.still) quiet(b); return b; };
use({ into: view, say: says, tray: (els) => setTray(els), button: (label, kind, fn) => btn(label, kind === 'sun' ? 'sun' : 'quiet', fn), note: () => beep(560, 0.09), ding: chime });
const held = (words) => hold([].concat(words), { say: says, tray: (els) => setTray([gap(), ...els]), button: (l, c, fn) => { const b = btn(l, c, fn); b.type = 'button'; b.dataset.cl = 'hold'; return b; }, next: WD.next });

// ---- the bubbles beside the people, and the capsule's round picture --------------------------------------------------------------------------------------
let bubbleEl = null, bubbleWho = '';
function bubble(who, text) { bubbleOff(); const e = el('div', `cl-bubble ${who}`); e.dataset.cl = `bubble-${who}`; const n = el('span', 'who'); n.textContent = WD.who[who] || ''; e.append(n, document.createTextNode(text)); layer.append(e); bubbleEl = e; bubbleWho = who; placeAll(); return e; }
function bubbleOff() { if (bubbleEl) bubbleEl.remove(); bubbleEl = null; bubbleWho = ''; }
function openCapsule(on) { capWrap.hidden = !on; if (on) { sfx('dial'); setTimeout(() => sfx('bzzt'), 200); radioLamp(true); } else radioLamp(false); placeAll(); }
// Tick's curl of paper
const curl = el('div', 'cl-curl'); curl.innerHTML = `<svg viewBox="0 0 150 230" width="150" height="230" aria-hidden="true"><path class="paper" d="M20 6 C34 40 6 70 30 104 C54 138 20 168 46 200 C58 214 90 222 132 214" fill="none" stroke="#fbf8f0" stroke-width="30" stroke-linecap="round"/>
  <path d="M20 6 C34 40 6 70 30 104 C54 138 20 168 46 200 C58 214 90 222 132 214" fill="none" stroke="#c9c0a8" stroke-width="31" stroke-linecap="round" opacity=".35" transform="translate(2 3)"/>
  <path d="M20 6 C34 40 6 70 30 104 C54 138 20 168 46 200 C58 214 90 222 132 214" fill="none" stroke="#fbf8f0" stroke-width="28" stroke-linecap="round"/>
  <text font-family="ui-monospace, Menlo, monospace" font-size="15" font-weight="800" fill="#1f2a44" dy="5"><textPath href="#cl-curlpath">${`${WD.liftOff}  `.repeat(6)}</textPath></text>
  <path id="cl-curlpath" d="M20 6 C34 40 6 70 30 104 C54 138 20 168 46 200 C58 214 90 222 132 214" fill="none"/></svg>`;
curl.dataset.toy = ''; layer.append(curl);
curl.addEventListener('click', () => { sfx('rattle'); curl.classList.remove('wiggle'); void curl.offsetWidth; curl.classList.add('wiggle'); });
// the ring over Imani's clipboard: the next press in step 2
const clipRing = el('button', 'cl-cring'); clipRing.type = 'button'; clipRing.dataset.cl = 'clipboard'; clipRing.hidden = true; clipRing.setAttribute('aria-label', WD.title); layer.append(clipRing);
clipRing.addEventListener('click', (e) => { e.stopPropagation(); if (S.part === 'clipboard') debrief(); });
// the three job cards, which stay up once they are shown
const jobCards = WD.jobs.map(([who, title, text]) => { const c = el('div', `cl-job ${who}`); c.dataset.toy = ''; c.innerHTML = `<b>${title}</b> ${text}`; c.hidden = true; layer.append(c); c.addEventListener('click', () => { sfx('swish'); c.classList.remove('wiggle'); void c.offsetWidth; c.classList.add('wiggle'); }); return c; });
const JOB_AT = { gus: [196, 8], priya: [770, 6], wen: [1010, 4] };
// the words of step 8 on the picture, white with a thin dark edge and no band
const chapterEl = el('div', 'cl-chapter cl-tell'); chapterEl.innerHTML = `<b>${WD.chapter}</b><span>${WD.allSix}</span>`; chapterEl.hidden = true; layer.append(chapterEl);
const space = el('div', 'cl-space'); space.innerHTML = `<div class="stars"></div><div class="mars"></div><p class="cl-tell cl-ch3" hidden>${WD.ch3}</p>`; layer.append(space);
{ const st = space.querySelector('.stars'); let h = ''; for (let i = 0; i < 120; i++) { const x = (i * 97.3) % 100, y = (i * 61.7 + (i % 7) * 13) % 100, r = 1 + (i % 3) * 0.6; h += `<i style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;width:${r}px;height:${r}px;animation-delay:${(i % 9) * 0.37}s"></i>`; } st.innerHTML = h; }
const fade = el('div', 'cl-fade'); layer.append(fade);

// everything over the picture keeps its place as the picture changes size, each frame
const k = () => dsk();
function at(e, x, y) { const [px, py] = DS(x, y); e.style.left = `${px}px`; e.style.top = `${py}px`; e.style.transform = `scale(${k()})`; }
function placeAll() {
  const V = view.getBoundingClientRect(), K = k();
  // the capsule's round picture, above the radio
  if (!capWrap.hidden) { const p = scr(radioPoint()); if (p) { const size = 176 * K; capWrap.style.width = capWrap.style.height = `${size}px`; capWrap.style.left = `${Math.max(8, p[0] - size / 2)}px`; capWrap.style.top = `${Math.max(6, p[1] - size - 40 * K)}px`; } }
  // the bubble beside the person who speaks
  if (bubbleEl) { const e = bubbleEl; e.style.transform = `scale(${K})`; let x, y;
    if (bubbleWho === 'zara') { const r = capWrap.getBoundingClientRect(); x = r.left - V.left - (e.offsetWidth + 14) * K; y = 8 * K; }
    else { const p = bubbleWho === 'imani' ? imani : bubbleWho === 'wen' ? wen : null; const h = p ? scr(headTop(p)()) : null; if (h) { x = h[0] + 60 * K; y = h[1] - 40 * K; if (bubbleWho === 'wen') x = h[0] - (e.offsetWidth + 50) * K; } }
    if (x != null) { const w = e.offsetWidth * K, hh = e.offsetHeight * K; x = Math.max(8, Math.min(V.width - w - 8, x)); y = Math.max(6, Math.min(V.height - hh - 8, y)); e.style.left = `${x}px`; e.style.top = `${y}px`; } }
  // Tick's paper, from its printer slot down to the floor
  { const p = tick && tick.root.visible ? scr(tickPrint()) : null; curl.hidden = !p || VIEW.up > 0.02 || VIEW.mode !== 'terrace'; if (p) { curl.style.left = `${p[0] - 10 * K}px`; curl.style.top = `${p[1] - 4 * K}px`; curl.style.transform = `scale(${K})`; } }
  // the ring over the clipboard
  if (!clipRing.hidden) { const p = scr(clipPoint()); if (p) { const s0 = 120 * K; clipRing.style.width = `${s0}px`; clipRing.style.height = `${s0 * 1.15}px`; clipRing.style.left = `${p[0] - s0 / 2}px`; clipRing.style.top = `${p[1] - s0 * 0.6}px`; } }
  for (const c of jobCards) if (!c.hidden) { const who = [...c.classList].find((x) => JOB_AT[x]); at(c, ...JOB_AT[who]); }
  if (!chapterEl.hidden) { chapterEl.style.transform = `translate(-50%, 0) scale(${Math.max(0.8, K)})`; }
}
tickers.push(() => { placeAll(); pickNext(); });

// ---- which press is the next one: only that one has the turning outline; every other yellow button waits still ------------------------------------
function pickNext() {
  let next = null;
  if (S.part === 'radio' || S.part === 'red-light') next = document.querySelector('[data-cl="hold"]');
  else if (S.part === 'clipboard') next = clipRing.hidden ? null : clipRing;
  else if (S.part === 'debrief' || S.part === 'notes') next = document.querySelector('[data-cl="questions"]');
  else if (S.part === 'jobs') next = document.querySelector('[data-cl="goon"]');
  else if (S.part === 'no-card') next = document.querySelector('[data-cl="cardnext"]');
  else if (S.part === 'end') next = document.querySelector('[data-cl="finish"]');
  for (const b of document.querySelectorAll('.next')) if (b !== next && !b.closest('.dq-q') && !b.classList.contains('dq-on') && !b.classList.contains('disc-keep')) b.classList.remove('next');
  if (next && !next.classList.contains('next')) next.classList.add('next');
  for (const b of document.querySelectorAll('#tray .btn.sun')) { if (b.dataset.still || b.closest('.dq-q') || b.classList.contains('dq-on') || b.classList.contains('dq-skip') || b.classList.contains('dq-hint')) continue;
    if (b === next) { if (b.hasAttribute('data-press-own')) delete b.dataset.pressOwn; } else if (!b.hasAttribute('data-press-own')) Object.assign(b.dataset, { pressOwn: '', press: 'wait' }); }
}

// ============================================================================================================================================
// Step 1: the radio, held
// ============================================================================================================================================
async function radioCall() {
  const my = ++S.gen; setStep('radio'); setLayout('main'); FACE.imani = 1; turnFace(); clipRing.hidden = true;
  openCapsule(true); CAP.point = 0; capRed.visible = false; tomas.pose('sit');
  bubble('zara', WD.zara1);
  await held([WD.w45]); if (my !== S.gen) return;
  openCapsule(false); bubbleOff(); clipboardStep();
}

// ============================================================================================================================================
// Step 2: the clipboard
// ============================================================================================================================================
function clipboardStep() { ++S.gen; setStep('clipboard'); setLayout('main'); FACE.imani = 1; turnFace(); if (imani) { imani.pose('clip'); imani.nod(); }
  bubble('imani', WD.imani); says([WD.w46]); setTray([]); clipRing.hidden = false; }

// ============================================================================================================================================
// Steps 3 and 4: the Mission Debrief on Imani's clipboard, and its notes page
// ============================================================================================================================================
const wrapPic = (svg, cls = '') => `<span class="cl-pic ${cls}">${svg}</span>`;
function columns() {
  const col1 = [{ pic: wrapPic(PIC.kestrelSide(COLOUR_OF(), 4)), text: D.happened1, id: 'kestrel' },
    D.happened2 ? { pic: wrapPic(PIC.decisionRow(decisions)), text: D.happened2, id: 'decisions' } : { empty: true, text: WD.notPlayed(NAME.count) }];
  const col2 = D.trade ? (D.trade[2] === 'nogo' ? [{ pic: wrapPic(PIC.madeSafe(COLOUR_OF())), text: D.trade[0], id: 'trade-a' }, { pic: wrapPic(PIC.skyAt('calm')), text: D.trade[1], id: 'trade-b' }]
    : [{ pic: wrapPic(PIC.clockAndPanel()), text: D.trade[0], id: 'trade-a' }, { pic: wrapPic(PIC.skyAt('fast')), text: D.trade[1], id: 'trade-b' }]) : [];
  const col3 = didCards.map(([k2, pic], i) => ({ pic: wrapPic(pic), text: WD.did[k2], id: `did-${i}` }));
  return [{ heading: WD.h1, key: 'happened', cards: col1 }, { heading: WD.h2, key: 'trade', join: WD.but, note: D.tradeNote || undefined, cards: col2 }, { heading: WD.h3, key: 'did', cards: col3 }];
}
function clipFrame(sheet) { const c = el('div', 'cl-clip'); const clamp = el('span', 'cl-clamp'); clamp.dataset.toy = ''; clamp.addEventListener('click', () => sfx('clunk'));
  const stamp = el('span', 'cl-stamp'); stamp.dataset.toy = ''; stamp.innerHTML = `<svg viewBox="0 0 60 60" width="60" height="60" aria-hidden="true"><circle cx="30" cy="30" r="27" fill="none" stroke="${patchHex()}" stroke-width="4" stroke-dasharray="2 3"/><circle cx="30" cy="30" r="21" fill="${patchHex()}" opacity=".85"/><path d="M30 12 C25 18 24 26 25 36 H35 C36 26 35 18 30 12 Z" fill="#fff"/><path d="M25 36 L21 44 H26 Z M35 36 L39 44 H34 Z" fill="#fff"/></svg>`;
  stamp.addEventListener('click', () => { sfx('thunk'); stamp.classList.remove('wiggle'); void stamp.offsetWidth; stamp.classList.add('wiggle'); });
  c.append(clamp, stamp, sheet); return c; }
function patchHex() { const BAND = { teal: '#1f9a96', coral: '#ef6f5e', navy: '#24365e', orange: '#e2572c', purple: '#8a62c8', red: '#d23a2e', blue: '#3b6fd6', green: '#3f9a4a' }; return BAND[COLOUR_OF()] || '#1f9a96'; }
function debrief(o = {}) {
  ++S.gen; setStep('debrief'); S.page = 1; bubbleOff(); clipRing.hidden = true; openCapsule(false); setLayout('side'); sfx('swish');
  if (imani) imani.pose('stand');
  if (S.board) S.board.close();
  S.board = board({ title: WD.title, cls: 'cl-board', frame: (sheet) => { S.clip = clipFrame(sheet); return S.clip; }, columns: columns() });
  // the notes page: the same clipboard with its first sheet folded over
  const p2 = el('div', 'dq-sheet cl-page2'); p2.hidden = true;
  const L = notesLines();
  p2.innerHTML = `<h2 class="dq-title" data-toy>${WD.title}</h2><div class="cl-notes">${L.map(([b, t, empty]) => `<div class="cl-note${empty ? ' is-empty' : ''}" data-toy><span class="cl-nb">${PIC.BADGE[b === 'did' ? 'did' : b](30)}</span><p>${t}</p></div>`).join('')}</div>
    <svg class="cl-sign-name" viewBox="0 0 220 60" width="220" height="60" aria-hidden="true"><path d="M8 44 C20 10 34 10 30 40 C28 54 46 20 58 22 C70 24 56 50 72 46 C88 42 92 16 104 20 C116 24 102 52 120 46 C138 40 150 24 162 30 C170 34 166 44 176 42 C190 40 200 34 214 30" fill="none" stroke="#24365e" stroke-width="3.4" stroke-linecap="round"/></svg>`;
  S.clip.append(p2); S.page2 = p2;
  // "Turn the page": a small still yellow button on the board's lower edge
  const turn = mk(WD.turn, () => turnPage(S.page === 1 ? 2 : 1), 'turn', { still: true, cls: 'small cl-turn' }); S.clip.append(turn); S.turn = turn;
  says([WD.debrief]); bandDebrief();
  if (o.card) setTimeout(() => S.board.el.querySelector('.dq-card:not(.is-empty)')?.click(), 80);
  if (o.notes) turnPage(2, true);
}
function bandDebrief() { const q = mk(wayOnWords, () => { quiz(); }, 'questions'); setTray([gap(), q]); }
function turnPage(n, instant = false) { if (!S.board) return; sfx('swish'); S.page = n; S.board.sheet.hidden = n !== 1; S.page2.hidden = n !== 2; setStep(n === 2 ? 'notes' : 'debrief');
  for (const b of view.querySelectorAll('.dq-big')) b.remove();
  S.turn.textContent = n === 1 ? WD.turn : WD.w67; S.turn.dataset.cl = n === 1 ? 'turn' : 'back';
  S.clip.classList.remove('cl-flip'); void S.clip.offsetWidth; S.clip.classList.add('cl-flip');
  if (n === 2) { S.notesRead = true; const sig = S.page2.querySelector('.cl-sign-name'); sig.classList.remove('draw'); void sig.offsetWidth; sig.classList.add('draw'); setTimeout(() => sfx('squeak'), instant ? 0 : 500); } }

// ============================================================================================================================================
// Step 5: Florence's questions
// ============================================================================================================================================
async function quiz(o = {}) {
  const my = ++S.gen; setStep('q1'); bubbleOff(); if (S.board) { S.board.close(); S.board = null; } S.page2 = null; setLayout('side'); if (imani) imani.pose('clip');
  glass(DISCOVERIES, { slip: 'top', show: false });
  const qs = S.qs = questions(); S.first = [];
  if (!qs.length) { glass(DISCOVERIES, { slip: 'top', show: true }); writeRecord(); return fact(); }
  for (let i = 0; i < (o.from || 0); i++) S.first.push('skipped');
  for (let i = o.from || 0; i < qs.length; i++) { setStep(`q${i + 1}`); S.qNow = qs[i];
    const a = await question(qs[i]); if (my !== S.gen) return;
    if (a === 'skipped') { while (S.first.length < qs.length) S.first.push('skipped'); break; }
    S.first.push(a); }
  writeRecord();
  glass(DISCOVERIES, { slip: 'top', show: true });
  if (S.first.some((x) => x !== 'skipped')) { says([WD.w102]); await sleep(1.6); if (my !== S.gen) return; }
  fact();
}

// ============================================================================================================================================
// Step 6: the fact card, through the shared discovery module only
// ============================================================================================================================================
async function fact() {
  const my = ++S.gen; setStep('card'); bubbleOff(); setTray([]); setLayout('main');
  let res = 'none'; try { res = await factCard(DISCOVERIES, { finished: true, button: (label, onClick) => { const b = btn(label, 'sun', () => onClick()); b.type = 'button'; b.dataset.cl = 'keep'; return b; } }); } catch (e) { /* the card is a small extra */ }
  if (my !== S.gen) return;
  jobs({ closed: res === 'closed' });
}

// ============================================================================================================================================
// Step 7: three jobs
// ============================================================================================================================================
async function jobs(o = {}) {
  const my = ++S.gen; setStep(o.closed ? 'no-card' : 'jobs'); setLayout('main'); setTray([]);
  if (o.closed) { const words = (DISCOVERIES.words && DISCOVERIES.words.closedCard) || DISC_WORDS.closedCard;
    await new Promise((done) => { says([words]); const n = mk(WD.next, () => { C.moveOn++; done(); }, 'cardnext'); setTray([gap(), n]); }); if (my !== S.gen) return; setTray([]); setStep('jobs'); }
  says([WD.jobsSay]); const t0 = performance.now();
  for (let i = 0; i < WD.jobs.length; i++) { const who = WD.jobs[i][0], p = { gus, priya, wen }[who];
    stepForward(who, true); jobCards[i].hidden = false; jobCards[i].classList.add('rise'); sfx('swish'); if (p) p.nod();
    await sleep(2); if (my !== S.gen) return; stepForward(who, false); }
  C.longestWait = Math.max(C.longestWait, Math.round((performance.now() - t0) / 100) / 10 * SPEED);
  const b = mk(WD.goOn, () => { redLight(); }, 'goon'); setTray([gap(), b]);
}
// a person steps forward: their place in the picture comes a little nearer, and goes back
function stepForward(who, on) { if (on) jobFrame(who); setLayout(on ? `job-${who}` : 'main', 0.5); }

// ============================================================================================================================================
// Step 8: the radio once more, held, and then looking up
// ============================================================================================================================================
async function redLight() {
  const my = ++S.gen; setStep('red-light'); setLayout('main'); for (const c of jobCards) c.hidden = true;
  openCapsule(true); CAP.point = 1; capRed.visible = true; bubble('zara', WD.zara2);
  if (imani) { FACE.imani = 1; turnFace(); imani.nod(0.6); imani.fx.wince = { t: 0, s: 0.9 }; }
  await held([WD.w71]); if (my !== S.gen) return;
  up();
}
async function up() {
  const my = ++S.gen; setStep('up'); setTray([]); openCapsule(false); bubbleOff(); amb('breeze', 0, 3);
  // Wen, without looking down
  bubble('wen', WD.mars); if (wen) wen.fx.skyward = { t: 0, s: 2.4 }; sfx('note');
  await sleep(1.6); if (my !== S.gen) return; bubbleOff(); says([WD.upTrail]);
  // the camera lifts slowly from the faces, up the white trail, for 4 seconds
  document.body.dataset.clUp = '1';
  // (proud test, round 2, item 4e) the picture half-way up the lift was an empty pale sky also at twice the wait, so the next view starts half a second earlier
  await new Promise((res) => { const t0 = performance.now(); let done = false; const f = () => { const q = Math.min(1, (performance.now() - t0) / (4000 / SPEED)); VIEW.up = q; CAMFIT.w = 0; if (!done && q >= 0.875) { done = true; res(); } if (q >= 1) tickers.splice(tickers.indexOf(f), 1); }; tickers.push(f); });
  if (my !== S.gen) return;
  // the world of twelve games, far below, every place lit
  // (round 4: small faults) the sentence about the white trail belongs to the look upward: the band is cleared when it ends, and stays clear over the world
  // of twelve games, because the level has no sentence for that view; the sentence about Mars comes with the night sky, as before
  fade.classList.add('on'); sfx('whoosh'); says([]); await sleep(0.7); if (my !== S.gen) return;
  showWorld(); VIEW.mode = 'world'; chapterEl.hidden = false; await sleep(0.2); fade.classList.remove('on'); chime();
  await new Promise((res) => { const t0 = performance.now(); const f = () => { const q = Math.min(1, (performance.now() - t0) / (3600 / SPEED)); WORLDVIEW.k = q; if (q >= 1) { tickers.splice(tickers.indexOf(f), 1); res(); } }; tickers.push(f); });
  if (my !== S.gen) return;
  // on up into a sky that deepens from blue to dark blue, with stars, and settles on one small reddish disc
  chapterEl.hidden = true; space.classList.add('on'); sfx('rise'); await sleep(2.4); if (my !== S.gen) return;
  space.classList.add('mars-on'); says([WD.upMars]); S.marsSaid = true; await sleep(0.8); if (my !== S.gen) return;
  endStep();
}
function endStep() { setStep('end'); space.classList.add('on', 'mars-on'); says(S.marsSaid ? [WD.upMars, WD.last] : [WD.last]); space.querySelector('.cl-ch3').hidden = false; jingle();
  try { if (FRAMED) parent.postMessage({ rocketBase: 'end', part: PART_ID }, '*'); } catch (e) { /* alone */ }
  const f = mk(NEXT_WORDS || WD.finish, () => {
    if (FRAMED) { try { parent.postMessage({ rocketBase: 'next', part: PART_ID, to: '../../world/index.html?from=rock' }, '*'); } catch (e) { /* alone */ } return; }
    if (NEXT_WORDS) { location.href = new URL('../../../world/index.html?from=rock', location.href).href; return; }
    const u = new URL(location.href); u.searchParams.delete('at'); location.href = u.href; }, 'finish');
  setTray([gap(), f]); }

// ============================================================================================================================================
// The start, and ?at=
// ============================================================================================================================================
setPlace({ number: 6, town: 'Rocket Base', level: WD.name, label: '' });
glass(DISCOVERIES, { slip: 'top' });
go(); amb('breeze', 0.22, 2); amb('sea', 0.16, 2);
const ready = new Promise((res) => { const f = () => { if (window.ready) { tickers.splice(tickers.indexOf(f), 1); res(); } }; tickers.push(f); });
const answerOf = (q, kind) => { const right = [].concat(q.right)[0]; return kind === 'yes' ? right : [0, 1, 2].find((i) => i !== right); };
async function jump(at0) {
  await ready; await sleep(0.3);
  if (at0 === 'radio') return radioCall();
  if (at0 === 'clipboard') return clipboardStep();
  if (at0 === 'debrief') return debrief();
  if (at0 === 'notes') return debrief({ notes: true });
  const m = at0.match(/^q(\d)$/); if (m) { const k0 = +m[1] - 1; if (k0 >= QN) { return quiz({ from: Math.max(0, QN - 1) }); } return quiz({ from: k0 }); }
  if (at0 === 'card') return fact();
  if (at0 === 'no-card') return jobs({ closed: true });
  if (at0 === 'jobs') return jobs();
  if (at0 === 'red-light') { for (const c of jobCards) c.hidden = false; return redLight(); }
  if (at0 === 'up') { ++S.gen; VIEW.up = 1; CAMFIT.w = 0; showWorld(); chapterEl.hidden = true; WORLDVIEW.k = 1; return endStep(); }
  return radioCall();
}
if (AT) jump(AT);
else { showTitle(view, 'Rocket Base', WD.name, 3000); ready.then(() => sleep(3.2)).then(() => radioCall()); }   // the call comes in when the title has gone, so that Zara's words never sit under it
void answerOf; void flop; void flump; void ALIVE; void THREE;
