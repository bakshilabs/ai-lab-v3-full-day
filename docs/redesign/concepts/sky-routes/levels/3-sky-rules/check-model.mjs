// Checks the numbers of BRIEF.md "What to expect" with the pads on sites 1, 3 and 6, and prints every test of the sample path.
//   node check-model.mjs
import { runTest, SPEED } from './model.js';
const AREAS5 = [[4, 7], [10, 3], [11, 3], [10, 7], [11, 7]];
const say = (name, r) => console.log(`${name}: flown ${JSON.stringify(r.flown)}, close calls ${r.closeCalls.length}, on time ${r.onTime} of 8, no way ${r.noWay}, late [${r.late}], meetings ${r.meetings.map((m) => `${m.a}-${m.b}${m.headOn ? ' head-on' : ''} at ${m.t.toFixed(1)}s`).join(', ')}; waves ${r.waves.map((w) => w.length.toFixed(1)).join(', ')} s; ratios ${r.flights.map((f) => `${f.n}:${f.ratio ? f.ratio.toFixed(2) : '-'}`).join(' ')}`);
let ok = true; const check = (what, yes) => { console.log(`${yes ? 'yes' : 'NO '}  ${what}`); if (!yes) ok = false; };
console.log(`flying speed ${SPEED} units a second`);
const none1 = runTest({ painted: [], gap: 1, heights: 1 }); say('nothing painted, gap 1, one height', none1);
check('with nothing painted, flights 2 and 3 fly over the school, 4 over the lake, 5 over the aeroplanes', none1.byN[2].areas.school && none1.byN[3].areas.school && none1.byN[4].areas.lake && none1.byN[5].areas.planes);
check('gap 1 gives at least 2 close calls', none1.closeCalls.length >= 2);
check('one height: meetings 1-2, 2-3 head-on, 5-8', ['1-2', '2-3', '5-8'].every((k) => none1.meetings.some((m) => `${m.a}-${m.b}` === k)) && none1.meetings.find((m) => m.a === 2 && m.b === 3).headOn);
const all = runTest({ painted: AREAS5, gap: 1, heights: 1 }); check('with the five area cells painted, nobody flies over an area', !all.flown.school && !all.flown.lake && !all.flown.planes && !all.flights.some((f) => f.areas && (f.areas.school || f.areas.lake || f.areas.planes)));
const two = runTest({ painted: [], gap: 1, heights: 2 }); check('two heights: the head-on meeting is gone', !two.meetings.some((m) => m.headOn));
const good = runTest({ painted: AREAS5, gap: 5, heights: 2 }); say('good rules', good); check('good rules: all 8 on time, no close call, no area', good.onTime === 8 && good.closeCalls.length === 0 && !Object.values(good.flown).some(Boolean));
const g5 = runTest({ painted: [], gap: 5, heights: 1 }); say('gap 5, one height', g5); check('gap 5 with one height gives 6 of 8 on time', g5.onTime === 6);
for (const h of [1, 2]) { const g20 = runTest({ painted: [], gap: 20, heights: h }); say(`gap 20, ${h} height(s)`, g20); check(`gap 20 (${h} height${h > 1 ? 's' : ''}) gives 5 or fewer on time`, g20.onTime <= 5); }
console.log('--- the sample path ---');
const s1 = runTest({ painted: [[4, 7]], gap: 1, heights: 1 }); say('first test', s1);
const s2 = runTest({ painted: [[4, 7], [10, 3], [11, 3], [10, 7], [11, 7], [7, 6], [7, 7], [8, 6], [8, 7]], gap: 20, heights: 2 }); say('second test', s2);
const s3 = runTest({ painted: AREAS5, gap: 5, heights: 2 }); say('third test', s3);
let longest = 0; for (const r of [none1, all, two, good, g5, s1, s2, s3]) longest = Math.max(longest, r.longestWave);
check(`no wave longer than 12 seconds (longest ${longest.toFixed(2)} s)`, longest <= 12);
console.log(ok ? 'every check: yes' : 'SOME CHECKS FAILED');
