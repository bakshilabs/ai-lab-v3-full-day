// Checks with plain node that the five results that must come out (BRIEF.md "The numbers") come out, that Florence's sentence agrees with the two
// counts every time, and that the last hour is made from the ready-made record as the brief says.
//   node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/5-fake-out/words-check.mjs
import { noticeResult, lastHour, endWords } from './words.js';
let bad = 0; const ok = (what, cond, got) => { console.log(cond ? 'pass' : 'FAIL', what, '|', JSON.stringify(got)); if (!cond) bad++; };
const agree = (r) => { const n = (r.say.match(/\d+/g) || []).map(Number); return n.every((x) => x === r.setOff || x === r.believed) && n.includes(r.believed); };
const cases = [
  ['pause at once, programme and radio', { checks: 0, cards: ['programme', 'radio'] }, 40, 10],
  ['no pause, five checks, three proof cards', { checks: 5, cards: ['began', 'programme', 'radio'] }, 140, 10],
  ['pause at once, only Watched', { checks: 0, cards: ['watched'] }, 40, 32],
  ['no pause, slow clip and one step of the thread, odd and friends', { checks: 2, cards: ['odd', 'friends'] }, 80, 64],
  ['pause at once, radio only', { checks: 0, cards: ['radio'] }, 40, 20],
  ['a notice that says true', { checks: 0, cards: ['radio'], says: 'true' }, 40, 40],
];
for (const [what, o, S, B] of cases) { const r = noticeResult(o); ok(what, r.setOff === S && r.believed === B && agree(r), { setOff: r.setOff, believed: r.believed, marks: r.marks, say: r.say }); }
const h = lastHour({ rule3: 'check' }); ok('last hour from the ready-made record', h.secondSetOff === 0 && h.marks[2] === 'g', h);
const h2 = lastHour({ rule3: 'boost' }); ok('last hour with Boost it straight away', h2.secondSetOff === 60 && h2.marks[2] === 'p', h2.lines);
ok('end words', endWords({ believed: 10, says: 'not true' }).length === 2, endWords({ believed: 10 }));
console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0);
