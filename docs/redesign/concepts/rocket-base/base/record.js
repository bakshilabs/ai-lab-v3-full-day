// Rocket Base: the game's record on the device (key 'rocketbase.v1'). No name is ever asked or kept (owner, 7 Dec 2026).
// Every read and write is wrapped in try/catch, and the game works when the device keeps nothing (a private window, blocked storage).
//   import { record, save, ready } from '../../base/record.js';
//   record()            the whole record, or {} ; record().nav is a level's field
//   save('nav', value)  writes one level's field
//   ready('nav')        the ready-made value a level uses when it is opened from the map before its earlier levels were played
//   played(level), markPlayed(level), clear()
// IMPORTANT for each level's builder: the field `nav` and its ready-made value are exact, from the brief of Navigation Malfunction.
// Every other field below was written from the builder's earlier reading of the briefs and is marked "to be checked against the brief":
// compare it with the section "The record" of your own BRIEF.md before using it (see HANDOVER.md in the game folder).
export const KEY = 'rocketbase.v1';
export const SHAPES = {
  patch: { checked: true, shape: "{ colour, patch, tried: ['gust' | 'load' | 'shake' ...] } ; tried is in the order tried (checked by the builder of the opening)" },
  engine: { checked: true, shape: "{ a: { response, looked: [...], action, heat2 }, b: { response, looked: [...], action, triedSwap, damage }, clean, first: { aLooked, bFixedBeforeCrack, damage }, last: { aLooked, bFixedBeforeCrack, damage }, tries }" },
  shake: { checked: true, shape: "{ tried: [{ strength, way }], seen: { part: [{ strength, way, state }] }, measured: [part], braces: [part], bothTried, first: { held, loose: [part] }, last: { held, loose: [part] }, tries }" },
  nav: { checked: true, shape: "{ solved: [{ trouble, tries }], double: { taped: [source], handedOver }, first, last: { solvedCount, handedOver }, tries }" },
  abort: { checked: true, shape: "{ wiring: { hatchPad, compassPad, enginePad, hatchAir, compassAir, engineAir }, looked: [trouble], drills: [{ trouble, moment, response, outcome }], first: { safe, kept }, last: { safe, kept }, tries, live: { answers: [{ trouble, when, by: 'hand' | 'board', looked, response, outcome }], tries } } ; live holds the first live drill's three answers, written once; each wire is 'carry' | 'hold' | 'pilot' | 'escape'" },
  count: { checked: true, shape: "{ fixes: [station], looked: [thing], decisions: [{ time, highWind, choice, pinned, covered }], stoppedByFailsafe, launched: { day, time }, first: { choice, pinned, covered }, tries } ; choice is 'go' | 'wait' | 'nogo'; a station is 'engine' | 'structure' | 'crew' | 'weather' | 'failsafe'" },
  debrief: { checked: false, shape: "the shared Mission Debrief's first answers to Florence's three questions (to be checked against the brief)" },
};
const READY = {
  // the brief's ready-made value (checked by the builder of the opening; it was { colour: 'teal', patch: 'kestrel' } before)
  patch: { colour: 'coral', patch: 'kestrel', tried: ['gust'] },
  // the brief's ready-made value: both responses low, A swap, B fix, heat2 90, triedSwap false, damage false, clean true (checked by the Engine Fire builder)
  engine: { a: { response: 'low', looked: ['heat', 'plug2', 'gus'], action: 'swap', heat2: 90 }, b: { response: 'low', looked: ['shake', 'heatpic'], action: 'fix', triedSwap: false, damage: false }, clean: true,
    first: { aLooked: true, bFixedBeforeCrack: true, damage: false }, last: { aLooked: true, bFixedBeforeCrack: true, damage: false }, tries: 1 },
  // the brief's ready-made value (checked by the Shake Test builder): `seen` is the builder's reading of what those two shakes showed of the measured parts
  shake: { tried: [{ strength: 2, way: 'S' }, { strength: 2, way: 'B' }], seen: { pipeBracket: [{ strength: 2, way: 'B', state: 'moved' }], cableBundle: [{ strength: 2, way: 'B', state: 'moved' }] },
    measured: ['pipeBracket', 'cableBundle'], braces: ['antennaDish', 'solarHinge', 'pipeBracket', 'boltRing'], bothTried: true, first: { held: 7, loose: ['boltRing'] }, last: { held: 8, loose: [] }, tries: 2 },
  // the brief gives `solved` and `double` exactly; `first`, `last` and `tries` here are the builder's reading of them (first: none recorded)
  nav: { solved: [{ trouble: 'gyro', tries: 1 }, { trouble: 'route', tries: 2 }], double: { taped: ['gyro', 'star'], handedOver: true }, first: null, last: { solvedCount: 2, handedOver: true }, tries: 1 },
  // the brief's ready-made value (checked by the Abort Drill builder): the best board, first { safe: 5, kept: 4 }, last { safe: 6, kept: 5 }
  abort: { wiring: { hatchPad: 'hold', compassPad: 'hold', enginePad: 'hold', hatchAir: 'pilot', compassAir: 'pilot', engineAir: 'escape' }, looked: ['hatch', 'compass', 'engine'], drills: [],
    first: { safe: 5, kept: 4 }, last: { safe: 6, kept: 5 }, tries: 2,
    live: { answers: [{ trouble: 'hatch', when: 'pad', by: 'hand', looked: true, response: 'hold', outcome: 'goesOn' }, { trouble: 'compass', when: 'pad', by: 'hand', looked: false, response: 'hold', outcome: 'goesOn' }, { trouble: 'engine', when: 'air', by: 'board', looked: false, response: 'escape', outcome: 'lost' }], tries: 1 } },
  // the brief's ready-made value (checked by the T-Minus 60 builder): no fixes; Wait with the balloon reading at 95, Wait with the Shake Test card at 60,
  // Go with the balloon reading at 35; not stopped by the fail-safe; launched on day three at 06:24
  count: { fixes: [], looked: ['balloon', 'tick', 'shake'], decisions: [{ time: '05:42', highWind: 95, choice: 'wait', pinned: 'balloon', covered: true }, { time: '06:02', highWind: 60, choice: 'wait', pinned: 'shake', covered: true },
    { time: '06:22', highWind: 35, choice: 'go', pinned: 'balloon', covered: true }], stoppedByFailsafe: false, launched: { day: 3, time: '06:24' }, first: { choice: 'wait', pinned: 'balloon', covered: true }, tries: 1 },
};
const read = () => { try { const s = localStorage.getItem(KEY); const r = s ? JSON.parse(s) : {}; return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } };
const write = (r) => { try { localStorage.setItem(KEY, JSON.stringify(r)); return true; } catch (e) { return false; } };
export const record = () => read();
export function save(field, value) { const r = read(); r[field] = value; return write(r); }
export function ready(field) { const r = read(); return r[field] !== undefined ? r[field] : (READY[field] !== undefined ? JSON.parse(JSON.stringify(READY[field])) : null); }
export function played(level) { const r = read(); return Array.isArray(r.played) && r.played.includes(level); }
export function markPlayed(level) { const r = read(); r.played = Array.isArray(r.played) ? r.played : []; if (!r.played.includes(level)) r.played.push(level); return write(r); }
export function clear() { try { localStorage.removeItem(KEY); } catch (e) { /* nothing kept */ } }
