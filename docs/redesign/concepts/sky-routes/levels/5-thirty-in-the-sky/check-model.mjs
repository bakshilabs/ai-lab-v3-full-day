// Checks the table of the day without a browser: the ready-made record must give 8, 30, 3, 3 with no surprise rules and 0, 30, 0, 0 with the four good ones.
//   node check-model.mjs
import { readRecord, startRules, partEvents, dayCounts, PART_CLOCK, runLine } from './model.js';
const rec = readRecord(null), pads = { 1: [-57, -33], 3: [-54, 27], 6: [42, -45] };
const day = (R, k = 0) => dayCounts(['morning', 'afternoon', 'evening'].map((part) => ({ part, clock: PART_CLOCK[part][1], events: partEvents(part, R, pads[rec.pads[k % 3]]) })));
const R0 = startRules(rec), R1 = { ...R0, rush: 'groups', wind: 'slow', pad: 'next', sensor: 'land' };
const a = day(R0), b = day(R1); let bad = 0;
const want = (got, exp, name) => { const ok = JSON.stringify(got) === JSON.stringify(exp); if (!ok) bad++; console.log(ok ? 'yes' : 'NO ', name, JSON.stringify(got)); };
want(a, { close: 8, finished: 30, late: 3, noisy: 3 }, 'ready-made record, no surprise rules');
want(b, { close: 0, finished: 30, late: 0, noisy: 0 }, 'ready-made record, the four good rules');
want(day({ ...R1, pad: 'depot' }).finished, 26, 'closed pad: back to the Depot takes four journeys away');
const bad2 = startRules(readRecord(JSON.stringify({ pads: [2, 3, 6] })));
want(bad2.zones.school, false, 'a pad on the school roof turns the school switch off');
want(partEvents('morning', { ...bad2, rush: 'groups' }, [0, 0]).map((e) => e.text), ['A drone flew over the school during a lesson.'], 'and the school line happens in the morning');
console.log(runLine({ part: 'afternoon', i: 1, rules: { wind: 'slow', pad: 'wait' }, events: partEvents('afternoon', { ...R0, wind: 'slow', pad: 'wait' }, [0, 0]) }));
process.exit(bad ? 1 : 0);
