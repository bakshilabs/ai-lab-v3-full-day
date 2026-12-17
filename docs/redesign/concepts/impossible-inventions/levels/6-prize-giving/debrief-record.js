// The Prize-Giving's ready-made records (BRIEF.md, "What holds for all three"): `sample` (the sample path), `poor` (only Tin Pickle could ride, the rain
// test was never run, no round of the Showdown fits), `none` (nothing played) and one record for each case of each reply of Florence's questions.
// ?record=<name> opens the level with one of them; nothing is written over the child's own record when it is used.
//   which()      the record the level reads: the one named by ?record=, else the child's own when the device holds one, else `sample`
//   played(R, f) whether the level of field f was played in that record (a field that is there at all)
import * as record from '../../yard/record.js';

const clone = (v) => JSON.parse(JSON.stringify(v));
const RULES3 = ['quiet', 'gentle', 'stairs'];
const FINAL_BUILD = { wayUp: 'hoist', seat: 'pod', extras: ['strap', 'umbrella', 'step'] };
const SAMPLE = {
  mark: { paint: 'teal', stamp: 'cog' },
  brief: { who: 'pickle', need: 'loft', rules: [...RULES3], pulls: 4, samples: [{ rules: ['quiet', 'gentle'], sample: 'magicCarpet' }, { rules: [...RULES3], sample: 'skySausage' }] },
  storm: { flaps: ['rocketKennel', 'skySausage', 'boing', 'muncher', 'magicCarpet', 'bucketHoist'], stamps: { rocketKennel: ['quiet'], muncher: ['quiet'] },
    rail: ['hoist', 'bucket', 'pod', 'strap', 'balloons', 'basket', 'bell'], out: ['rocketKennel', 'muncher', 'magicCarpet'] },
  build: { ...clone(FINAL_BUILD), name: ['Sausage', 'Lift'], tries: 3 },
  crash: { runs: 6, changes: [{ off: null, on: 'umbrella' }], labels: [], rulesAdded: [], tested: true, umbrella: true, done: true,
    first: { weigh: true, egg: 'whole', ears: 'down', stairs: true, wriggle: true, rain: false }, firstRain: { wayUp: 'hoist', seat: 'pod', extras: ['strap'] },
    last: { weigh: true, egg: 'whole', ears: 'down', stairs: true, wriggle: true, rain: true }, build: { wayUp: 'hoist', seat: 'pod', extras: ['strap', 'umbrella'] } },
  showdown: { rides: 4, done: true, rosette: 'made',
    tries: [{ who: 'juno', change: { wayUp: 'rockets' }, kept: false }, { who: 'nan', change: { add: 'step' }, kept: true }],
    ties: [{ who: 'juno', evidence: 'photo:p2', held: true }, { who: 'fizz', evidence: 'rule:quiet', held: true }], unanswered: [],
    rounds: [{ rules: [...RULES3], build: { wayUp: 'hoist', seat: 'pod', extras: ['strap', 'umbrella'] }, requests: [{ who: 'juno', change: { wayUp: 'rockets' } }, { who: 'nan', change: { add: 'step' } }, { who: 'fizz', change: { add: 'horn' } }] }],
    final: { rider: 'pickle', rosette: 'made', facts: { lifts: true, holds: true, gentle: true, quiet: true, stairsFree: true, dry: true, lowStep: true } } },
};
// only Tin Pickle could ride: the stair crawler with the tin tub and the horn; the rain test was never run; in no round did all three ask for a change that
// the check could tell apart, so question 3 is left out; question 1 is asked (the moving carpet, whose rule was added later)
const POOR = {
  mark: { paint: 'coral', stamp: 'bolt' },
  brief: { who: 'pickle', need: 'loft', rules: ['gentle', 'stairs'], pulls: 2, samples: [{ rules: ['gentle'], sample: 'magicCarpet' }] },
  storm: { flaps: ['muncher', 'magicCarpet'], stamps: {}, rail: ['crawler', 'tub', 'horn'], out: [] },
  build: { wayUp: 'crawler', seat: 'tub', extras: ['horn'], name: ['Sausage', 'Lift'], tries: 1 },
  crash: { runs: 2, changes: [], labels: [], rulesAdded: [], tested: true, first: { weigh: true, egg: 'cracked', ears: 'up', stairs: false, wriggle: true, rain: null }, build: { wayUp: 'crawler', seat: 'tub', extras: ['horn'] } },
  showdown: { rides: 1, done: true, rosette: 'workshop', tries: [], ties: [], unanswered: ['juno', 'nan', 'fizz'],
    rounds: [{ rules: ['gentle', 'stairs'], build: { wayUp: 'crawler', seat: 'tub', extras: ['horn'] }, requests: [{ who: 'juno', change: { wayUp: 'rockets' } }, { who: 'nan', change: null }, { who: 'fizz', change: { add: 'glitter' } }] }],
    final: { rider: 'tin', rosette: 'workshop', facts: { lifts: true, holds: true, gentle: false, quiet: false, stairsFree: false, dry: false, lowStep: false } } },
};
const variant = (fn) => { const r = clone(SAMPLE); fn(r); return r; };
export const RECORDS = {
  sample: SAMPLE,
  poor: POOR,
  none: {},
  // question 1: the rule was not on the brief at that pull and is on it now (item 23)
  'q1-later': variant((r) => { r.brief.samples = [{ rules: ['gentle'], sample: 'magicCarpet' }]; }),
  // question 1: the rule was never on the brief (item 24): the Boing-o-matic from a brief with only "quiet"
  'q1-never': variant((r) => { r.brief.rules = ['quiet', 'stairs']; r.brief.samples = [{ rules: ['quiet', 'stairs'], sample: 'boing' }]; r.showdown.rounds[0].rules = ['quiet', 'stairs']; }),
  // question 1: the idea breaks two rules (item 25): Rocket Kennel 3000 from a brief with only "stairs"
  'q1-two': variant((r) => { r.brief.samples = [{ rules: ['stairs'], sample: 'rocketKennel' }]; }),
  // question 2: the invention ended without the umbrella (item 34)
  'q2-without': variant((r) => { r.build.extras = ['strap', 'step']; r.crash.changes = []; r.crash.umbrella = false; r.crash.build.extras = ['strap']; r.showdown.final.facts.dry = false; r.showdown.rosette = 'brief'; r.showdown.final.rosette = 'brief'; }),
  // question 3: the child tried the low step and took it off again (item 38), and did not try it at all (item 39)
  'q3-tried': variant((r) => { r.build.extras = ['strap', 'umbrella']; r.showdown.tries = [{ who: 'nan', change: { add: 'step' }, kept: false }]; r.showdown.rosette = 'brief'; r.showdown.final.rosette = 'brief'; r.showdown.final.facts.lowStep = false; }),
  'q3-not': variant((r) => { r.build.extras = ['strap', 'umbrella']; r.showdown.tries = []; r.showdown.ties = []; r.showdown.rosette = 'brief'; r.showdown.final.rosette = 'brief'; r.showdown.final.facts.lowStep = false; }),
};
const LEVEL_FIELDS = ['brief', 'storm', 'build', 'crash', 'showdown'];
const own = () => { try { const r = JSON.parse(localStorage.getItem(record.KEY) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } };
// the raw record the level reads, and where it came from
export function which(name) { if (name && RECORDS[name]) return { raw: clone(RECORDS[name]), from: name };
  const r = own(); if (LEVEL_FIELDS.some((f) => r[f] && typeof r[f] === 'object')) return { raw: r, from: 'device' };
  return { raw: clone(SAMPLE), from: 'sample' }; }
export const played = (raw, f) => !!(raw && raw[f] && typeof raw[f] === 'object');
// one field: the record's own, else that level's ready-made value
export const field = (raw, f) => (played(raw, f) ? raw[f] : clone(record.READY[f] ?? {}));
