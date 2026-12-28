// Checks the ledger in base/discoveries.js against the shared module's rules. Run it by its full path:
//   node docs/redesign/concepts/rocket-base/base/discoveries-check.mjs
// It exits with 1 while anything is missing: the points add up to 100, and every discovery has what it is awarded for and its sentence.
import { DISCOVERIES as D } from './discoveries.js';
const problems = [], notes = [];
const sum = D.events.reduce((a, e) => a + e.points, 0); if (sum !== 100) problems.push(`the points add up to ${sum}, not 100`);
const ids = D.events.map((e) => e.id); if (new Set(ids).size !== ids.length) problems.push('an id is used twice');
if (D.events.length !== 15) problems.push(`there are ${D.events.length} events, not 15`);
for (let level = 1; level <= 5; level++) { const k = D.events.filter((e) => e.level === level).map((e) => `${e.kind}:${e.points}`).join(' '); if (k !== 'notice:5 test:5 improve:10') problems.push(`level ${level} is not 5, 5 and 10 (${k})`); }
if (D.events.some((e) => e.level === 0 || e.level === 6)) problems.push('the opening or the closing has an event');
for (const e of D.events) for (const f of ['for', 'why']) if (!e[f]) notes.push(`${e.id}: no ${f} yet`);
if (D.card) problems.push('the old fact card is still in the ledger'); if (D.events.some((e) => 'clue' in e)) problems.push('a discovery still has a clue');
console.log(problems.length ? problems.map((p) => 'FAIL - ' + p).join('\n') : 'pass - fifteen events, 5, 5 and 10 in each of levels 1 to 5, 100 in all, every id once');
console.log(notes.length ? `not finished - ${notes.length} things still to fill in, for example: ${notes.slice(0, 3).join('; ')}` : 'pass - every event has what it is for, and its sentence');
process.exit(problems.length || notes.length ? 1 : 0);
