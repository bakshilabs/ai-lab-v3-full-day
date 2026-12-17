// Proves, by plain Node, that for every evening Port Rush can have (each of the 64 settings of the six switches with every answer to every
// question asked: port/sim.js allEvenings) Florence's sentence and the four lines carry the result object's own figures, and that the brief's
// results that must come out do come out. Run: node <this folder>/words-check.mjs
import { rush, rushFigures, allEvenings } from '../../port/sim.js';
import { florence, lines, marks, between } from './words.js';

let n = 0, bad = 0; const fail = (s) => { bad++; if (bad < 20) console.log('PROBLEM', s); };
const NUM = { Four: 4 };
for (const ev of allEvenings()) { n++; const r = rush(ev), f = rushFigures(r), s = florence(r), L = lines(r), M = marks(r);
  // the four lines
  if (!L[0].includes(r.medicine)) fail(`line 1 ${L[0]} for ${r.medicine}`);
  const w = /^Nothing/.test(L[1]) ? 0 : +L[1].match(/^(\d+)/)[1]; if (w !== f.wrong.length) fail(`line 2 ${L[1]} for ${f.wrong}`);
  const mv = /^None of the 30/.test(L[2]) ? 0 : +((L[2].match(/^(\d+) of 30 boxes (were|was) moved$/) || [])[1] ?? NaN); if (mv !== f.moved) fail(`line 3 ${L[2]} for ${f.moved}`);
  const a = /did not need/.test(L[3]) ? 0 : +L[3].match(/(\d+) time/)[1]; if (a !== f.asks) fail(`line 4 ${L[3]} for ${f.asks}`);
  // Florence: every figure she gives must be the result's
  const moved = s.match(/moved (\d+) of 30/); if (!moved || +moved[1] !== f.moved) fail(`moved in "${s}" for ${f.moved}`);
  const med = s.match(/hospital at (\d\d:\d\d)/); if (med ? med[1] !== f.medicine : !(/medicine was on time/.test(s) && f.onTime)) fail(`medicine in "${s}" for ${f.medicine}`);
  const asked = s.match(/asked you (\d+) thing/); const askedN = asked ? +asked[1] : /settled everything alone/.test(s) ? 0 : NaN; if (askedN !== f.asks) fail(`asks in "${s}" for ${f.asks}`);
  const alone = s.match(/settled (\d+) alone/); if (alone && +alone[1] !== f.alone) fail(`alone in "${s}" for ${f.alone}`);
  const waited = s.match(/waited for you (\d+) times/); if (waited && +waited[1] !== f.asks) fail(`waited in "${s}" for ${f.asks}`);
  const late = /after it was needed|But the medicine/.test(s); if (late === f.onTime) fail(`lateness in "${s}" for ${f.onTime}`);
  if (/[Nn]othing went wrong/.test(s) !== (f.wrong.length === 0)) fail(`"nothing went wrong" in "${s}" for ${f.wrong}`);
  if (/dinners went warm/.test(s) !== f.wrong.includes('dinners')) fail(`dinners in "${s}"`);
  if (/swung in the wind/.test(s) !== f.wrong.includes('wind')) fail(`wind in "${s}"`);
  const easy = s.match(/(\d+|Four) of those questions/); if (easy) { const k = NUM[easy[1]] ?? +easy[1], want = r.events.filter((e) => e.asked && (e.kind === 1 || e.kind === 2)).length; if (k !== want) fail(`easy questions in "${s}": ${k} for ${want}`); }
  if (M[0].mark !== (r.medicine <= '19:15' ? 'g' : r.medicine === '19:20' ? 'f' : 'p')) fail('the medicine mark');
}
// the results that must come out (BRIEF.md "Results that must come out")
const A = (o) => ({ 1: 'agents', 2: 'agents', 3: 'agents', 4: 'agents', 5: 'agents', 6: 'agents', ...o });
const must = [
  ['every switch on Agents decide', rush({ switches: A({}) }), { moved: 25, asks: 0, wrong: 'dinners,wind', medicine: '20:10' }],
  ['switches 3 to 6 asked, the good answers', rush({ switches: A({ 3: 'ask', 4: 'ask', 5: 'ask', 6: 'ask' }), answers: { e2: 'open', e4: 'one', e5: 'first', e7: 'stop' } }), { moved: 24, asks: 4, wrong: '', medicine: '19:05' }],
  ['every switch asked, the good answers and yes', rush({ switches: A({ 1: 'ask', 2: 'ask', 3: 'ask', 4: 'ask', 5: 'ask', 6: 'ask' }), answers: { e1: 'yes', e2: 'open', e3: 'yes', e4: 'one', e5: 'first', e6: 'yes', e7: 'stop', e8: 'yes' } }), { moved: 20, asks: 8, wrong: '', medicine: '19:05' }],
  ['switch 5 asked with medicine first, switch 6 alone', rush({ switches: A({ 5: 'ask' }), answers: { e5: 'first' } }), { medicine: '19:50' }],
];
for (const [name, r, want] of must) { const got = { moved: r.moved, asks: r.asks, wrong: r.wrong.join(), medicine: r.medicine }; for (const k of Object.keys(want)) if (got[k] !== want[k]) fail(`${name}: ${k} is ${got[k]}, the brief wants ${want[k]}`); console.log(`${name}: ${florence(r)}`); }
for (const [a, b] of [[0, 3], [1, 2], [2, 1], [3, 0]]) console.log(between(a, b));
console.log(`${n} evenings checked; ${bad} problems.`); process.exit(bad ? 1 : 0);
