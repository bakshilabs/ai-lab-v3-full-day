// Rocket Base: the four cards of the Evidence Wall in Launch Control (T-Minus 60), chosen from the record of the four test levels.
// cards() chooses each card's CASE; lines() (below) gives each card's sentences, the writer's W119 to W139 (../WORDS-WRITTEN.md), made from the record.
//   import { cards } from '../../base/evidence.js';
//   cards(record())  ->  [{ level: 'engine', case: 'bothFixed', figures: {...} }, ...] in the order of the levels
import { ready } from './record.js';
export const WORDS = {};   // { '<level>.<case>': 'the writer's sentence' } ; to be filled from the writer's W119 to W139
export const CASES = {
  engine: ['bothFixed', 'sensorOnly', 'clampOnly', 'neither'],
  shake: ['allHeld', 'oneLoose', 'someLoose', 'overWeight'],
  nav: ['allSolvedHandedOver', 'allSolved', 'someSolved', 'handedOverOnly'],
  abort: ['bestBoard', 'allSafe', 'someUnsafe'],
};
const pick = (level, f) => {
  if (!f) return null;
  // the field's shape is the brief's (checked by the Engine Fire builder): a.aLooked and b.bFixedBeforeCrack come from `last`
  if (level === 'engine') { const L = f.last || {}, a = !!L.aLooked, b = !!L.bFixedBeforeCrack; return { case: a && b ? 'bothFixed' : a ? 'sensorOnly' : b ? 'clampOnly' : 'neither', figures: {} }; }
  if (level === 'shake') { const over = (f.braces || []).length > 4, L = f.last || f;   // the record's shape is in record.js (the latest long launch shake is `last`)
    return { case: over ? 'overWeight' : L.held === 8 ? 'allHeld' : L.held === 7 ? 'oneLoose' : 'someLoose', figures: { held: L.held, of: 8 } }; }
  if (level === 'nav') { const n = (f.solved || []).length, h = !!(f.double && f.double.handedOver); return { case: n >= 3 && h ? 'allSolvedHandedOver' : n >= 3 ? 'allSolved' : n > 0 ? 'someSolved' : h ? 'handedOverOnly' : 'someSolved', figures: { solved: n, of: 3 } }; }
  // the field's shape is the brief's (checked by the Abort Drill builder): the latest full drill is `last`, with `safe` and `kept` out of 6
  if (level === 'abort') { const L = f.last || { safe: f.safe, kept: f.goesOn }; return { case: L.safe === 6 && L.kept === 5 ? 'bestBoard' : L.safe === 6 ? 'allSafe' : 'someUnsafe', figures: { safe: L.safe, of: 6, goesOn: L.kept } }; }
  return null; };
// ---- the cards' sentences (the writer's W119 to W139, in ../WORDS-WRITTEN.md), filled in by the builder of T-Minus 60 on 16 December 2026 ----------
// lines(rec, fixes) gives each card's whole sentences, made from the record of the four tests: { engine: [...], shake: [...], nav: [...], abort: [...] }.
// fixes lists the stations whose team finished the test on launch morning ('engine', 'shake', 'nav', 'abort'), with the part that got the brace in
// fixes.part. Only a figure, a part's name or a short list goes into a place; every sentence is whole in each form.
export const PART = { antennaDish: 'the antenna dish', hatch: 'the hatch', cameraPod: 'the camera pod', cableBundle: 'the cable bundle', solarHinge: 'the solar panel hinge', pipeBracket: 'the fuel pipe bracket', boltRing: 'the bolt ring', fin: 'the fin' };
export const TROUBLE = { gyro: 'a drifting gyro', wind: 'yesterday’s wind map', route: 'a closed route' };
const WAY = { U: 'up and down', S: 'side to side', B: 'both together' }, NUMW = ['no', 'one', 'two', 'three', 'four', 'five'];
export const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
export const list = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);
const field = (rec, level) => (rec && rec[level] !== undefined && rec[level] !== null ? rec[level] : ready(level));
export function lines(rec = {}, fixes = []) { const fixed = (k) => fixes.includes(k), out = {};
  { const f = field(rec, 'engine') || {}, L = f.last || {}; const a = [];
    a.push('One engine was fired twice on the cliff, bolted to its stand.');                                                              // W119
    a.push(L.aLooked ? 'In firing 1 a warning came from a loose sensor, and it was found by easing back and looking.'                       // W120
      : 'In firing 1 a warning came from a loose sensor, and it was looked at only after the burn was over.');                             // W121
    a.push(L.damage ? 'In firing 2 the engine shut itself down, and the cracked pipe was replaced.' : 'In firing 2 a loose clamp on a fuel pipe was found and fixed in time.');   // W123, W122
    if (f.clean) a.push('A clean burn of 30 seconds was made.'); else if (fixed('engine')) a.push('The test was finished by the night team.');   // W124, W125
    out.engine = a; }
  { const f = field(rec, 'shake') || {}, L = f.last || f.first || { held: 8, loose: [] }; const a = [];
    const own = (f.tried || []).map((t) => `a strength ${t.strength} shake ${WAY[t.way] || WAY.B}`);
    if (own.length) a.push(`You tried ${list(own)}.`);                                                                                    // W126
    const loose = (L.loose || []).map((p) => PART[p] || p);
    if (L.held === 8 || !loose.length) a.push('In the long launch shake, all eight parts held.');                                         // W127
    else if (loose.length === 1) a.push(`In the long launch shake, ${L.held} of 8 parts held. ${cap(loose[0])} came loose.`);             // W128
    else a.push(`In the long launch shake, ${L.held} of 8 parts held. These came loose: ${list(loose)}.`);
    const br = (f.braces || []).slice(0, 4).map((p) => PART[p] || p);
    a.push(br.length === 1 ? `A brace is on ${br[0]}.` : br.length ? `Braces are on ${list(br)}.` : 'No brace was fitted.');           // W129, W130
    if (fixed('shake') && fixes.part) a.push(`On launch morning the team fitted a brace on ${PART[fixes.part] || fixes.part}.`);          // W131
    out.shake = a; }
  { const f = field(rec, 'nav') || {}, a = []; a.push('Trouble was thrown at Compass in the simulator.');                              // W132
    const sv = ['gyro', 'wind', 'route'].filter((t) => (f.solved || []).some((x) => x.trouble === t)).map((t) => TROUBLE[t]);
    if (sv.length >= 3) a.push('You solved all three troubles: a drifting gyro, yesterday’s wind map and a closed route.');               // W133
    else if (sv.length === 2) a.push(`You solved two troubles: ${sv[0]} and ${sv[1]}.`);
    if (f.double && f.double.handedOver) a.push('With two troubles at once, Compass said it could not tell, and Zara flew.');             // W134
    else if (fixed('nav')) a.push('Zara practised taking over from Compass on launch morning.');                                           // W135
    out.nav = a; }
  { const f = field(rec, 'abort') || {}, L = f.last || f.first || { safe: 6, kept: 5 }, a = [];
    a.push('Three kinds of trouble were tried at two moments, to see what Kestrel does by itself.');                                     // W136
    a.push(`${L.safe} of 6 drills ended safely. ${L.kept} of 6 flights went on.`);                                                         // W137
    if (L.safe === 6) a.push('Every socket had a safe plan.');                                                                             // W138
    else if (fixed('abort')) { const n = 6 - L.safe; a.push(n === 1 ? 'Captain Imani set one socket before the countdown.' : `Captain Imani set ${NUMW[n]} sockets before the countdown.`); }   // W139
    out.abort = a; }
  return out; }
export function cards(rec = {}) { return ['engine', 'shake', 'nav', 'abort'].map((level) => { const f = rec[level] !== undefined ? rec[level] : ready(level); const c = pick(level, f) || { case: null, figures: {} }; return { level, ...c, words: WORDS[`${level}.${c.case}`] || '' }; }); }
