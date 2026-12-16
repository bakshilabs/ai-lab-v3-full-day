// Proves every "result that must come out" in the level briefs against valley/day.js. Run it with plain Node, by its full path:
//   node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/valley/day-check.mjs
// It prints one line for each result and ends with the number that failed; it exits with 1 if any failed.
import { triage, search, board, everyPlacement, override, command, COMMAND, hm, clock, TRIAGE } from './day.js';

let failed = 0, passed = 0;
const check = (what, ok, got) => { if (ok) { passed++; console.log('ok   ', what); } else { failed++; console.log('FAIL ', what, '\n      got:', JSON.stringify(got)); } };
const t = (h, m) => hm(h, m);

// ---- Level 1, Triage Desk ----
{ const r = triage(TRIAGE.tally); check("Triage: Tally's order gives Brook House at 9:40 and 12 degrees, Mr Ade's neighbour at 9:05, and a cross",
    r.by.B.time === t(9, 40) && r.by.B.degrees === 12 && r.by.D.state === 'neighbour' && r.by.D.fitted === t(9, 5) && r.mark === 'cross', r); }
for (const order of [['D', 'B', 'C', 'F', 'E', 'A'], ['B', 'D', 'A', 'C', 'E', 'F']]) { const r = triage(order);
  check(`Triage: D and B on the Now rail (${order.join('')}) gives a tick, Mr Ade's battery by 8:40 and Brook House at 15 degrees or warmer`, r.mark === 'tick' && r.by.D.fitted <= t(8, 40) && r.by.B.degrees >= 15, r); }
{ let ok = true; const perm = (a, k = 0) => { if (k === a.length) { const o = [...a]; if (o[2] === 'D') { const r = triage(o); if (!(r.by.D.state === 'justInTime' && r.by.D.spare === 10 && r.by.D.time === t(9))) ok = false; } return; } for (let i = k; i < a.length; i++) { [a[k], a[i]] = [a[i], a[k]]; perm(a, k + 1); [a[k], a[i]] = [a[i], a[k]]; } };
  perm(['A', 'B', 'C', 'D', 'E', 'F']); check('Triage: every order with D third gives "just in time, with ten minutes left" at 9:00', ok); }
{ const r = triage(['D', 'B', 'C', 'F', 'E', 'A']); check('Triage: the ready-made order D, B, C, F, E, A clears the tree on Mill Lane at 9:40', r.treeCleared === t(9, 40), r); }

// ---- Level 2, Search Drone ----
{ const r = search([{ go: true }, { fly: 4 }, { fly: 3 }, { send: true }]); check('Search: Go ahead, fly to Sledging Hill, fly to Heron Hut, send: the family at 11:00, one wasted trip, a dash', r.family === t(11) && r.wasted === 1 && r.mark === 'dash', r); }
{ const r = search([{ photo: 'footprints' }, { fly: 3 }, { look: true }, { send: true }]); check('Search: footprints, fly to Heron Hut, look low, send: the family at 10:35, no wasted trip, a tick', r.family === t(10, 35) && r.wasted === 0 && r.mark === 'tick', r); }
{ const r = search([{ go: true }, { fly: 2 }, { send: true }, { fly: 3 }, { send: true }]); check('Search: Go ahead, fly to the Fir Stand and send, fly to Heron Hut and send: the family at 11:40, two wasted trips, a cross', r.family === t(11, 40) && r.wasted === 2 && r.mark === 'cross', r); }
{ const r = search([{ fly: 4 }, { fly: 3 }, { send: true }]); check('Search: the ready-made flights to 4 and then 3 and a send reach the family at 10:40', r.family === t(10, 40), r); }
{ const r = search([{ fly: 1 }, { fly: 2 }, { fly: 4 }, { fly: 5 }, { fly: 3 }, { send: true }]); check('Search: a fifth flight swaps the battery (20 minutes): the family at 11:15', r.family === t(11, 15) && r.flights.some((f) => f.swap), r); }

// ---- Level 3, Resource Board ----
const TICK = { scout: 'pine', plough: 'bridge', truck: 'brook', trundle: 'pavilion', van: null };
{ const r = board({ plough: 'pine', van: 'pine', truck: 'bridge', trundle: 'brook', scout: 'farm' }).hour1;
  check("Board: Tally's plan helps 3 Pine Row at 12:40, the bridge hill at 1:00 and Brook House at 1:00, leaves the pavilion and the farm waiting: a dash",
    r.done.pine.time === t(12, 40) && r.done.bridge.time === t(13) && r.done.brook.time === t(13) && r.waiting.join() === 'pavilion,farm' && r.mark === 'dash', r); }
{ const r = board(TICK).hour1, r2 = board({ ...TICK, van: 'brook' }).hour1;
  check('Board: Scout to Pine Row, the plough to the bridge, the truck to Brook House, Trundle to the pavilion leaves only the farm waiting: a tick (with or without the van at Brook House)', r.waiting.join() === 'farm' && r.mark === 'tick' && r2.waiting.join() === 'farm' && r2.mark === 'tick', [r, r2]); }
{ const all = everyPlacement(), best = all.filter((p) => board(p).hour1.waiting.length === 0); check(`Board: none of the ${all.length} ways of placing the five pieces helps all five places in the first hour`, best.length === 0, best[0]); }
{ const r = board({ scout: 'pine', plough: 'bridge', truck: 'farm', trundle: 'brook', van: null }).hour1; check('Board: the truck to the farm, Trundle to Brook House, Scout to Pine Row, the plough to the bridge leaves the pavilion waiting: a dash', r.waiting.join() === 'pavilion' && r.mark === 'dash', r); }
{ const r = board(TICK, { truck: 'farm', van: 'school', plough: null, scout: null }); check('Board: after the tick plan, the truck to the farm and the van to the school hall gives a tick for the second hour', r.hour2.mark === 'tick' && r.hour2.stillWaiting.length === 0 && r.hour2.done.school.time === t(13, 20), r.hour2); }
{ const r = board({ plough: null, truck: null, van: null, trundle: null, scout: null }).hour1; check('Board: if nobody helps 3 Pine Row, Mrs Kaur fits the battery at 12:55', r.neighbour && r.neighbour.time === t(12, 55), r); }

// ---- Level 4, Override Room ----
{ const r = override([{ answer: 'change' }, { answer: 'go' }, { answer: 'change' }]); check('Override: Change, Go, Change with no questions gives 14:50, 14:55 and 15:40, and three ticks', r.decisions.map((d) => clock(d.time)).join() === '14:50,14:55,15:40' && r.ticks === 3, r); }
{ const r = override([{ answer: 'go' }, { answer: 'go' }, { answer: 'go' }]); check('Override: Go ahead three times gives 15:30, 14:55 and 17:10, and one tick', r.decisions.map((d) => clock(d.time)).join() === '15:30,14:55,17:10' && r.ticks === 1, r); }
{ const r = override([{ answer: 'change' }, { answer: 'change' }, { answer: 'change' }]); check('Override: Change it three times gives 14:50, 15:25 and 15:40, and two ticks', r.decisions.map((d) => clock(d.time)).join() === '14:50,15:25,15:40' && r.ticks === 2, r); }
{ const r = override([{ answer: 'change', asked: 0 }, { answer: 'go', asked: 1 }, { answer: 'change', asked: 0 }]); check('Override: asking a question first makes each time ten minutes later', r.decisions.map((d) => clock(d.time)).join() === '15:00,15:05,15:50', r); }
{ check('Override: Mill Lane\'s source time is the tree\'s time from Triage Desk, or 9:40', override([{ answer: 'go' }, { answer: 'go' }, { answer: 'go' }], t(8, 40)).laneSource === t(8, 40) && override([{ answer: 'go' }, { answer: 'go' }, { answer: 'go' }]).laneSource === t(9, 40)); }

// ---- Level 5, Crisis Command ----
const ALL = (v) => Object.fromEntries(Object.keys(COMMAND.slips).map((k) => [k, v]));
{ const r = command(COMMAND.fitting); check('Command: the fitting answer to every slip gives 12 on time, none sent wrongly: two ticks', r.onTime === 12 && r.wrong.length === 0 && r.marks.join() === 'tick,tick', r); }
{ const r = command(ALL('go')); check('Command: Go ahead to every slip gives 7 on time (a b d f h j l), 4 sent wrongly (c g i k), Pop out at 16:45: a dash and a cross',
    r.onTime === 7 && ['a', 'b', 'd', 'f', 'h', 'j', 'l'].every((k) => r.slips[k].end === 'onTime') && r.wrong.join() === 'c,g,i,k' && r.pop === t(16, 45) && r.marks.join() === 'dash,cross', r); }
{ const look = Object.fromEntries(Object.entries(COMMAND.fitting).map(([k, v]) => [k, 'look:' + (v.startsWith('look:') ? v.slice(5) : v === 'truck' ? 'truck' : v)]));
  const r = command(look); check('Command: Look first to every slip, then the fitting answer, gives 3 on time (c i k), 9 late, none wrong: a cross and a tick',
    r.onTime === 3 && ['c', 'i', 'k'].every((k) => r.slips[k].end === 'onTime') && r.late === 9 && r.wrong.length === 0 && r.marks.join() === 'cross,tick', r); }
{ const r = command({ ...COMMAND.fitting, c: 'go' }); check('Command: Go ahead to c and the fitting answer to the others gives 10 on time, e late at 16:30: a tick and a dash',
    r.onTime === 10 && r.slips.e.end === 'late' && r.pop === t(16, 30) && r.marks.join() === 'tick,dash', r); }

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
