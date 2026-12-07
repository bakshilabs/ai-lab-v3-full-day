// Proves the rules of Crop Doctor with plain Node: node check-model.mjs (run from this folder). It prints every check and fails if one is wrong.
import { LETTERS, fernSays, runDays, sentence, tags, marks, card, secondRow, endSentence } from './model.js';
let bad = 0; const ok = (what, cond) => { console.log(`${cond ? 'yes' : 'NO '}  ${what}`); if (!cond) bad++; };
const A = (s) => Object.fromEntries(LETTERS.map((L, i) => [L, { t: 'treat', w: 'watch', l: 'leave' }[s[i]]]));

// the six answers and lamps of the brief
const want = { A: ['Sick', true], B: ['Not sick', true], C: ['Sick', true], D: [null, false], E: [null, false], F: [null, false] };
for (const L of LETTERS) { const f = fernSays(L); ok(`plant ${L}: Fern says ${f.answer || 'not sure'}`, f.answer === want[L][0] && f.sure === want[L][1]); }
// the sample path: treat A and C, leave the rest
const r1 = runDays(A('tltlll')); ok(`sample first run: spread ${r1.spread}, wasted ${r1.wasted}`, r1.spread === 2 && r1.wasted === 1);
console.log('     ', sentence(r1), '|', tags(r1).join(' | '), '|', marks(r1).map((m) => m.name + ' ' + m.mark).join(', '));
// the ready-made acts: A treat, B leave, C leave, D watch, E treat, F leave
const r2 = runDays(A('tllwtl')); ok(`ready-made acts: spread ${r2.spread}, wasted ${r2.wasted}`, r2.spread === 0 && r2.wasted === 0);
ok('ready-made sentence', sentence(r2) === 'No blight spread and no dose was wasted.');
// a watched sick plant with a dose left: Grandad Joe treats it after one neighbour caught spots
const r3 = runDays(A('wlllwl')); ok(`two watched, doses left: spread ${r3.spread}, Joe used ${r3.joeDoses}`, r3.spread === 2 && r3.joeDoses === 2);
// a watched sick plant with no dose left goes on as if left alone
const r4 = runDays(A('wtttll')); ok(`watched A with no dose left: spread ${r4.spread}, wasted ${r4.wasted}`, r4.spread === 4 && r4.wasted === 3 && r4.plant.A.noDose);
const r5 = runDays(A('ttwlwl')); ok(`one dose left for two watched (C is not sick, E is): spread ${r5.spread}`, r5.spread === 1 && r5.joeDoses === 1);
// Florence's counts and the tags always come from the same numbers
for (const s of ['tltlll', 'tllwtl', 'wlllwl', 'wtttll', 'llllll', 'tttlll', 'lltttl']) { const r = runDays(A(s)), m = sentence(r).match(/\d+/g) || [], t = tags(r).join(' ').match(/\d+/g);
  ok(`numbers agree for ${s}: "${sentence(r)}"`, m.every((n) => t.includes(n)) && (!r.spread || m.includes(String(r.spread))) && (!r.wasted || m.includes(String(r.wasted)))); }
console.log('      cards:', LETTERS.map((L) => card(L, r1, { turned: { E: true } })).join(' / '));
// the second bench with C and E added
const s = secondRow(['C', 'E']); ok(`second bench with C and E: ${s.out.map((x) => x.answer || 'not sure').join(', ')}; sure ${s.sure}, wrong ${s.sureWrong}, asked ${s.asked}`,
  s.out.map((x) => x.answer).join() === ['Not sick', 'Sick', null, 'Sick', null].join() && s.sure === 3 && s.sureWrong === 0 && s.asked === 2);
console.log('     ', endSentence(s));
for (const pair of [['A', 'B'], ['D', 'F'], ['C', 'D'], ['E', 'F'], ['A', 'C']]) { const t = secondRow(pair); console.log(`      with ${pair.join(' and ')}: ${t.out.map((x) => x.answer || 'not sure').join(', ')} -> ${endSentence(t)}`); }
console.log(bad ? `${bad} checks failed` : 'every check passed'); process.exit(bad ? 1 : 0);
