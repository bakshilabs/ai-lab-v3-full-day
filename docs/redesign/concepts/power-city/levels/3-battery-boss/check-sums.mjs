// Checks the sums of Battery Boss (BRIEF.md, "The three things most likely to go wrong", item 3): for every one of the 336 ways to hang the
// three plates on eight hooks, the tubes, the wasted jars and the Old Engine's jars of sums.js must equal a second, separate working of the rule
// in the brief, on the guessed day and on the real day; and the plans written in the brief must give the results written there.
// Run it from this folder:  node check-sums.mjs
import { runDay, EMPTY, REAL_EMPTY, START_HOOKS } from './sums.js';

// the brief's rule worked a second way: a running total that is clipped part by part, written without sharing any code with sums.js
const fill = [4, 4, 3, 7, 8, 5, 2, 3], guessUse = [1, 1, 6, 2, 2, 4, 8, 2], realUse = [1, 1, 6, 2, 2, 4, 10, 2];
function other(t, g, w, use) {
  const jobAt = Array(8).fill(0); jobAt[t] += 4; jobAt[g] += 4; jobAt[w] += 2;
  const tubes = [], waste = [], eng = []; let jars = 2;
  fill.forEach((f, i) => { const want = jars + f - use[i] - jobAt[i]; jars = Math.min(10, Math.max(0, want)); tubes.push(jars); waste.push(Math.max(0, want - 10)); eng.push(Math.max(0, -want)); });
  return { tubes, waste, eng };
}
let n = 0, bad = 0;
for (let t = 0; t < 8; t++) for (let g = 0; g < 8; g++) for (let w = 0; w < 8; w++) {
  if (t === g || t === w || g === w) continue; n++;
  for (const [use, empty, day] of [[guessUse, EMPTY, 'guessed'], [realUse, REAL_EMPTY, 'real']]) {
    const a = runDay({ trams: t, glasshouses: g, water: w }, empty), b = other(t, g, w, use);
    const same = JSON.stringify([a.level, a.wasted, a.engine]) === JSON.stringify([b.tubes, b.waste, b.eng]);
    if (!same) { bad++; if (bad < 6) console.log('DIFFERENT', day, { t, g, w }, a, b); }
  }
}
console.log(`${n} ways checked on both days; ${bad} differ.`);
const plan = (name, hooks, want) => { const g = runDay(hooks, EMPTY), r = runDay(hooks, REAL_EMPTY); const ok = Object.entries(want).every(([k, v]) => JSON.stringify(k.startsWith('g.') ? g[k.slice(2)] : r[k.slice(2)]) === JSON.stringify(v));
  console.log(`${ok ? 'as written' : 'NOT AS WRITTEN'}: ${name}. Guessed tubes ${g.level.join(', ')}; wasted ${g.wasted.join(', ')}; Old Engine ${g.engine.join(', ')}. Real tubes ${r.level.join(', ')}; wasted ${r.totalWasted}; Old Engine ${r.totalEngine}.`); if (!ok) bad++; };
plan('the plates where they started', START_HOOKS, { 'g.level': [5, 8, 3, 8, 10, 10, 0, 0], 'g.wasted': [0, 0, 0, 0, 4, 1, 0, 0], 'g.engine': [0, 0, 0, 0, 0, 0, 0, 3], 'r.totalWasted': 5, 'r.totalEngine': 5 });
plan('trams 9:00, glasshouses 12:00, water tower 15:00', { trams: 3, glasshouses: 4, water: 5 }, { 'g.level': [5, 8, 5, 6, 8, 7, 1, 2], 'g.totalWasted': 0, 'g.totalEngine': 0, 'r.engine': [0, 0, 0, 0, 0, 0, 1, 0], 'r.totalWasted': 0 });
plan('trams 9:00, glasshouses 12:00, water tower 21:00', { trams: 3, glasshouses: 4, water: 7 }, { 'g.level': [5, 8, 5, 6, 8, 9, 3, 2], 'r.level': [5, 8, 5, 6, 8, 9, 1, 0], 'r.totalWasted': 0, 'r.totalEngine': 0 });
// how many of the 336 ways are good on both checks on the real day, and how many only just work on the guessed day
let both = 0, onlyGuess = 0; for (let t = 0; t < 8; t++) for (let g = 0; g < 8; g++) for (let w = 0; w < 8; w++) { if (t === g || t === w || g === w) continue; const G = runDay({ trams: t, glasshouses: g, water: w }, EMPTY), R = runDay({ trams: t, glasshouses: g, water: w }, REAL_EMPTY);
  if (R.totalWasted === 0 && R.totalEngine === 0) both++; else if (G.totalWasted === 0 && G.totalEngine === 0) onlyGuess++; }
console.log(`${both} ways are good on both checks on the real day; ${onlyGuess} more are good on the guessed day only.`);
console.log(bad ? `${bad} problems.` : 'Every sum agrees with the brief.');
process.exit(bad ? 1 : 0);
