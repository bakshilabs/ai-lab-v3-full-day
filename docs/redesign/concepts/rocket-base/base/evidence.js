// Rocket Base: the four cards of the Evidence Wall in Launch Control (T-Minus 60), chosen from the record of the four test levels.
// This file chooses only each card's CASE. The sentence for each case is the writer's (W119 to W139 in WORDS-NEEDED.md), which has not
// arrived, so `WORDS` is empty and a card shows its picture and figures only until the words are filled in. Nothing here is a sentence.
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
export function cards(rec = {}) { return ['engine', 'shake', 'nav', 'abort'].map((level) => { const f = rec[level] !== undefined ? rec[level] : ready(level); const c = pick(level, f) || { case: null, figures: {} }; return { level, ...c, words: WORDS[`${level}.${c.case}`] || '' }; }); }
