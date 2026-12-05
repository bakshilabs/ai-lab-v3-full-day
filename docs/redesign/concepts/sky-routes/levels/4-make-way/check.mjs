// Runs the flights of the brief's table "What to expect" with the same model the page uses, and prints each result.
// Run it with Node from this folder: node check.mjs      (add --slow 2.2 to try another slow speed for the emergency drone)
import { simulate, makeFleet, READY, LEN, minutesOf } from './model.js';
import * as M from './model.js';
import { groundAt } from '../../district/layout.js';

const rules = READY.rules, fleet = makeFleet(rules);
console.log(`The emergency line is ${LEN.toFixed(1)} units long; with nothing in the way the flight takes ${(LEN / 6).toFixed(1)} seconds, ${minutesOf(LEN / 6)} minutes.`);
for (const n of fleet.notes) console.log('note:', n);
console.log('closest any of the seventeen comes to the line:', Math.min(...fleet.list.filter((c) => c.role === 'other').map((c) => c.minToLine)).toFixed(1), 'units');
const rows = [
  ['none', [], '13 to 16', '0'], ['narrow', [{ id: 'taxi7', afterWarn: 1.5 }], '9 to 11', '5'], ['wide', [{ id: 'taxi7', afterWarn: 1.5 }], '6 or 7', '7'],
  ['wide', [], '7 to 9', '6'], ['whole', [{ id: 'taxi7', afterWarn: 1.5 }], '6 or 7', '24'],
  ['narrow', [], '(not in the table)', ''], ['whole', [], '(not in the table)', ''], ['none', [{ id: 'crosser4', at: 8 }], '(the sample path)', ''],
];
let inside = 0; const ranges = { '13 to 16': [13, 16], '9 to 11': [9, 11], '6 or 7': [6, 7], '7 to 9': [7, 9] };
for (const [path, clicks, wantMin, wantWait] of rows) { const r = simulate(path, rules, clicks, 1 / 60, groundAt);
  const rg = ranges[wantMin]; if (rg && r.minutes >= rg[0] && r.minutes <= rg[1] && String(r.delayed) === wantWait) inside++;
  console.log(`${path.padEnd(7)} clicks ${(clicks.map((c) => c.id).join(',') || 'none').padEnd(9)} ${String(r.seconds).padStart(6)} s = ${String(r.minutes).padStart(2)} minutes (want ${wantMin}), waited ${String(r.delayed).padStart(2)} (want ${wantWait || '-'}), closest to the emergency drone ${r.minGap} units, warned at ${r.run.warnedAt === null ? '-' : r.run.warnedAt.toFixed(1) + ' s'}`); }
console.log(`${inside} of the 5 rows of the table are inside their ranges, with the right number made to wait.`);
void M;
