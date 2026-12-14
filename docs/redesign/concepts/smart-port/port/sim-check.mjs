// Proves, under plain Node, every "result that must come out" in the seven briefs of Smart Port (BUILDER-RULES.md section 10.1).
// Run it with:  node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/port/sim-check.mjs
// It prints one line for each result and ends with the number that failed (0 is a pass). It changes nothing.
import { opening, OPENING, jobs, JOBS, sort, SORT, tallyRow, sortNow, rowAllowed, cranes, CRANES, planValid, handoff, rush, rushFigures, allEvenings, RUSH } from './sim.js';

let failed = 0, passed = 0;
const ok = (cond, what, got) => { if (cond) { passed++; console.log('  yes  ' + what); } else { failed++; console.log('  NO   ' + what + (got !== undefined ? '   (got ' + JSON.stringify(got) + ')' : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---- level 0 ---------------------------------------------------------------------------------------------------------------------------------
console.log('Level 0, the opening');
{ const none = opening([]); ok(none.moved === 0 && none.waiting === 12, 'No clicks moves 0 boxes, and 12 lorries wait', none);
  const best = opening([{ t: 0, place: 'mouth' }, { t: 3, place: 'crane' }, { t: 6, place: 'yard' }, { t: 9, place: 'gate' }, { t: 12, place: 'crane' }, { t: 15, place: 'yard' }, { t: 18, place: 'gate' }, { t: 21, place: 'crane' }, { t: 24, place: 'yard' }, { t: 27, place: 'gate' }, { t: 30, place: 'crane' }, { t: 33, place: 'yard' }, { t: 36, place: 'gate' }, { t: 39, place: 'crane' }]);
  ok(best.moved === 4, 'Perfect play moves 4 boxes', best.moved);
  const craneOnly = opening([{ t: 0, place: 'mouth' }, { t: 3, place: 'crane' }]);
  ok(craneOnly.moved === 0 && craneOnly.onQuay === 6, 'Pointing at the harbour mouth once and then only at the crane moves 0 boxes and leaves 6 on the quay', { moved: craneOnly.moved, onQuay: craneOnly.onQuay });
  // no order of clicks can move more than 4: every useful piece of work takes 3 unbroken seconds, so the 45 seconds hold at most 15 pieces;
  // a box needs a lift, a carry and a load, and the first box also needs a ship guided in, so 1 + 3n <= 15 gives n <= 4. The search below
  // tries every choice of place in each of the fifteen 3-second slots (with the states merged), and 20,000 random click lists at 0.05 s
  let states = new Map([['', []]]), most = 0;
  for (let slot = 0; slot < 15; slot++) { const next = new Map();
    for (const [, beam] of states) for (const pl of [null, ...OPENING.places]) { const b = [...beam, { t: slot * 3, place: pl }]; const r = opening(b, { at: (slot + 1) * 3 }); const key = [r.otterIn, r.puffinIn, r.onShip, r.onQuay, r.atGate, r.moved].join(','); if (!next.has(key)) next.set(key, b); most = Math.max(most, r.moved); }
    states = next; }
  ok(most === 4, 'A search of every choice in every 3-second slot moves at most 4 boxes', most);
  let rmax = 0, lorryRule = true; for (let i = 0; i < 20000; i++) { const b = []; let t = 0; while (t < 45) { b.push({ t: Math.round(t * 20) / 20, place: [null, ...OPENING.places][Math.floor(Math.random() * 5)] }); t += 0.2 + Math.random() * 5; } const r = opening(b); rmax = Math.max(rmax, r.moved); if (r.waiting !== 12 - r.moved) lorryRule = false; }
  ok(rmax <= 4, '20,000 random click lists move at most 4 boxes', rmax);
  ok(lorryRule, 'The lorries waiting at the end are always 12 less the boxes moved'); }

// ---- level 1 ---------------------------------------------------------------------------------------------------------------------------------
console.log('Level 1, Agent Jobs');
{ const all = (o) => Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8, 9].map((t) => [t, o])), fit = () => ({ ...JOBS.fits });
  let r = jobs(all('atlas')); ok(r.reached === 2 && r.box05 === 'notMoved' && !r.warm, 'All nine tags on Atlas: 2 reached, box 05 not yet moved, nothing warm', r);
  r = jobs(fit()); ok(r.reached === 6 && !r.warm && r.box05 === 'right', 'Every tag on the owner it fits: 6 reached, nothing warm, box 05 right', r);
  r = jobs({ ...fit(), 9: 'atlas' }); ok(r.reached === 5 && r.box05 === 'wrongRow', 'The same with tag 9 on Atlas: 5 reached and box 05 in Long Stay', r);
  r = jobs({ ...fit(), 6: 'nobody' }); ok(r.reached === 6 && r.warm, 'The same with tag 6 on the rack: 6 reached and the cold box warm', r);
  r = jobs({ ...fit(), 3: 'beacon' }); ok(r.reached === 0 && r.pileAt === 'ship' && r.flagsUp.includes('beacon'), 'Tag 3 on Beacon: 0 reached, the boxes still on the ship, Beacon\'s flag up', r);
  r = jobs({ ...fit(), 9: 'rumble' }); ok(r.reached === 5 && r.flagsUp.includes('rumble') && r.box05 === 'waiting', 'Tags 1 to 8 fitted and tag 9 on Rumble: 5 reached, Rumble\'s flag up, box 05 waiting on its pad', r);
  // the sample path of the brief: tags 1-2 Beacon, 3-4 Lofty, 5 Tally, 6-8 Rumble, 9 Atlas
  r = jobs({ 1: 'beacon', 2: 'beacon', 3: 'lofty', 4: 'lofty', 5: 'tally', 6: 'rumble', 7: 'rumble', 8: 'rumble', 9: 'atlas' });
  ok(r.reached === 5 && r.warm && r.box05 === 'wrongRow' && r.flagsUp.includes('rumble'), 'The sample path\'s second team: 5 reached, the cold box warm, box 05 in Long Stay', r);
  let bad = 0; const O = JOBS.owners; for (let i = 0; i < 200000; i++) { const o = {}; for (let t = 1; t <= 9; t++) o[t] = O[Math.floor(Math.random() * O.length)]; const q = jobs(o); if (q.reached < 0 || q.reached > 6 || (q.stoppedAt && q.reached) || (q.box05 === 'right' && o[9] !== 'marla')) bad++; }
  ok(bad === 0, '200,000 random teams: reached is 0 to 6, a stopped chain moves nothing, and only Marla gets box 05 right', bad); }

// ---- level 2 ---------------------------------------------------------------------------------------------------------------------------------
console.log('Level 2, Container Sort');
{ const B = SORT.boxes;
  const follow = (stamps = {}, coldFull = null, rows = {}) => { const boxes = {}; for (const id of SORT.order) { const s = { care: stamps[id]?.care ?? B[id].slip.care, time: stamps[id]?.time !== undefined ? stamps[id].time : B[id].slip.time }; let row = rows[id] || tallyRow(s, sortNow(id), B[id].by); if (!rowAllowed(id, row)) row = 'long'; boxes[id] = { ...s, row }; } return sort({ boxes, coldFull }); };
  let r = follow(); ok(r.good === 8 && r.states[16].state === 'spoiled' && r.states[16].reason === 'row' && r.states[17].state === 'late' && r.states[19].state === 'unsafe' && r.states[19].reason === 'row' && r.states[20].state === 'good' && !r.full,
    'Following Tally every time with no stamps: 8 of 11, box 16 spoiled by its row, 17 late, 19 unsafe by its row, 20 in the Cold Row with no question', { good: r.good, s16: r.states[16], s17: r.states[17], s19: r.states[19], s20: r.states[20], full: r.full });
  r = follow({}, null, { 16: 'cold' }); ok(r.states[16].state === 'spoiled' && r.states[16].reason === 'slip', 'Box 16 to the Cold Row without a stamp: spoiled by its slip', r.states[16]);
  r = follow({ 16: { care: 'cold' }, 17: { time: '10:30' }, 19: { care: 'apart' } }, 'send03'); ok(r.good === 11 && r.full, 'Stamping 16, 17 and 19, following Tally and sending box 03 to the Fast Lane: 11 of 11', { good: r.good, full: r.full, states: r.states });
  const p18 = tallyRow({ care: 'cold', time: '16:00' }, sortNow(18), 'lorry'); r = follow({ 18: { care: 'cold' } });
  ok(r.states[18].state === 'muddle' && p18 === 'cold' && !rowAllowed(18, 'cold'), 'Box 18 stamped "Keep cold": Tally proposes the Cold Row, the lever springs back, and the box is a muddle', { s18: r.states[18], p18 });
  r = follow({ 16: { care: 'cold' }, 17: { time: '10:30' }, 19: { care: 'apart' } }, 'long20'); ok(r.states[20].state === 'spoiled' && r.good === 10, 'The full Cold Row answered "Put box 20 in Long Stay": the yoghurt goes warm', r.states[20]);
  r = follow({ 16: { care: 'cold' }, 17: { time: '10:30' }, 19: { care: 'apart' } }, 'unplug12'); ok(r.states[12].state === 'spoiled' && r.good === 10, 'The full Cold Row answered "Unplug box 12": the ice lollies go warm', r.states[12]);
  r = follow({ 17: { time: '13:00' } }); ok(r.states[17].state === 'late', 'Box 17 with another time stamped is still late', r.states[17]); }

// ---- level 3 ---------------------------------------------------------------------------------------------------------------------------------
console.log('Level 3, Crane Scheduler');
{ const H = (A, B, C) => ({ A, B, C }), S = CRANES.start, stay = Array(6).fill(H(S.A, S.B, S.C));
  let r = cranes(stay); ok(r.done.otter === '12:00' && r.late.includes('star') && r.starLeftAt14 === 3 && r.late.includes('puffin'), 'The cranes left where they start: Sea Otter done at 12:00, Northern Star late with 3 loads at 14:00, Puffin late', { done: r.done, late: r.late, starLeftAt14: r.starLeftAt14 });
  ok(r.idle === 8, 'The cranes left where they start give 8 idle hours', r.idle);
  const good = [H('M1', 'E1', 'E2'), H('M1', 'E1', 'E2'), H('M1', 'E1', 'E2'), H('W1', 'M2', 'E2'), H('W1', 'M2', 'E2'), H('W1', 'M2', 'E2')];
  r = cranes(good); ok(r.done.star === '14:00' && r.done.otter === '14:00' && r.done.puffin === '15:00' && r.late.length === 0 && r.idle === 0, 'The plan of the brief: Northern Star and Sea Otter done at 14:00, Puffin at 15:00, no ship late, no idle hour', { done: r.done, late: r.late, idle: r.idle });
  r = cranes([H('M1', 'M2', 'E2'), H('M1', 'E1', 'E2'), H('M1', 'E1', 'E2'), H('M1', 'E1', 'E2'), H('W1', 'E1', 'E2'), H('W1', 'E1', 'E2')]); ok(r.done.star === '14:00', 'A and B on Sea Otter at 10:00 and B to E1 from 11:00: Northern Star done at 14:00 exactly', r.done);
  r = cranes([H('M1', 'M2', 'E2'), H('M1', 'M2', 'E2'), H('M1', 'E1', 'E2'), H('M1', 'E1', 'E2'), H('M1', 'E1', 'E2'), H('M1', 'E1', 'E2')]); ok(r.starLeftAt14 === 1 && r.late.includes('star'), 'B on E1 only from 12:00: Northern Star has 1 load at 14:00 and is late', { starLeftAt14: r.starLeftAt14, late: r.late });
  // no plan can finish Northern Star before 14:00: try every valid placing of the three cranes in the first three hours
  const P = CRANES.places, trios = []; for (let a = 0; a < 6; a++) for (let b = a + 1; b < 6; b++) for (let c = b + 1; c < 6; c++) trios.push(H(P[a], P[b], P[c]));
  const first = trios.filter((t) => t.C === 'E2'); let earliest = '99:00', n = 0;
  for (const h0 of first) for (const h1 of trios) for (const h2 of trios) { const q = cranes([h0, h1, h2, h2, h2, h2]); n++; if (q.done.star && q.done.star < earliest) earliest = q.done.star; }
  ok(earliest === '14:00', `No plan finishes Northern Star before 14:00 (${n} plans of the first three hours tried; the earliest is ${earliest})`);
  ok(!planValid([H('M2', 'M1', 'E2'), ...good.slice(1)]) && !planValid([H('M1', 'E1', 'E2'), H('E1', 'E1', 'E2'), ...good.slice(2)]), 'A plan in which a crane passes another, or two cranes share a place, is not valid'); }

// ---- level 4 ---------------------------------------------------------------------------------------------------------------------------------
console.log('Level 4, Hand-off Debugger');
{ const t = (lines, sw, want, what) => { const r = handoff({ lines, switches: sw }); ok(r.right === want[0] && r.stopped === want[1] && r.left === want[2] && (want[3] === undefined || r.slow === want[3]), what, r); };
  t([], {}, [2, 1, 0], 'No change: 2 right, 1 stopped, 0 left');
  t(['number'], {}, [3, 0, 0, true], 'The number alone: 3, 0, 0 and slow');
  t(['number', 'pad'], {}, [3, 0, 0, false], 'The number and the pad: 3, 0, 0 and not slow');
  t(['pad'], {}, [2, 1, 0], 'The pad alone: 2, 1, 0');
  t(['colour', 'time'], {}, [2, 1, 0], 'The colour and the time: 2, 1, 0');
  t([], { rumble: true }, [2, 0, 1], 'Rumble\'s switch alone: 2, 0, 1');
  t([], { tally: true }, [1, 2, 0], 'Tally\'s switch alone: 1, 2, 0');
  t([], { lofty: true }, [1, 1, 0], 'Lofty\'s switch alone: 1, 1, 0');
  t(['number'], { rumble: true }, [3, 0, 0], 'The number with Rumble\'s switch: 3, 0, 0');
  t([], { beacon: true }, [2, 1, 0], 'Beacon\'s switch alone changes nothing: 2, 1, 0'); }

// ---- level 5 ---------------------------------------------------------------------------------------------------------------------------------
console.log('Level 5, Port Rush');
{ const all = (v) => Object.fromEntries([1, 2, 3, 4, 5, 6].map((k) => [k, v]));
  let r = rush({ switches: all('agents') }); ok(r.moved === 25 && r.asks === 0 && same(r.wrong, ['dinners', 'wind']) && r.medicine === '20:10', 'Every switch on "Agents decide": 25 moved, no questions, the dinners and the box in the wind, medicine at 20:10', r);
  const four = { 1: 'agents', 2: 'agents', 3: 'ask', 4: 'ask', 5: 'ask', 6: 'ask' }, good = { e2: 'open', e4: 'one', e5: 'first', e7: 'stop' };
  r = rush({ switches: four, answers: good }); ok(r.moved === 24 && r.asks === 4 && r.wrong.length === 0 && r.medicine === '19:05', 'Switches 3 to 6 on "Ask me first" with the four good answers: 24 moved, 4 questions, nothing wrong, medicine at 19:05', r);
  r = rush({ switches: all('ask'), answers: { ...good, e1: 'yes', e3: 'yes', e6: 'yes', e8: 'yes' } }); ok(r.moved === 20 && r.asks === 8 && r.wrong.length === 0 && r.medicine === '19:05', 'Every switch on "Ask me first", the good answers and "yes" to the rest: 20 moved, 8 questions, nothing wrong, medicine at 19:05', r);
  r = rush({ switches: { ...all('agents'), 5: 'ask' }, answers: { e5: 'first' } }); ok(r.medicine === '19:50' && !r.onTime, 'Switch 5 on "Ask me first" with "medicine first" and switch 6 on "Agents decide": medicine at 19:50, late', r.medicine);
  // every evening that can happen: the result object agrees with itself, and the figures a sentence must carry are all there
  let n = 0, badN = 0; const seen = new Set();
  for (const ev of allEvenings()) { n++; const q = rush(ev), f = rushFigures(q); const cost = q.costs.reduce((a, b) => a + b.cost, 0);
    const okq = q.moved === 30 - cost && q.asks + q.alone === 8 && q.asks === RUSH.events.filter((e) => q.switches[e.kind] === 'ask').length && q.onTime === (q.medicine <= '19:15') && f.moved === q.moved && f.asks === q.asks && same(f.wrong, q.wrong) && q.moved <= 30;
    if (!okq) badN++; seen.add(`${q.moved}|${q.asks}|${q.medicine}|${q.wrong.join('+')}`); }
  ok(badN === 0, `Every one of the ${n} possible evenings gives a result whose figures agree (moved = 30 less the costs, questions and settled alone add up to 8, on time exactly when the medicine is at 19:15 or before); ${seen.size} different results`, badN);
  // the three sentences of the brief carry the figures of their results
  const says = [[rush({ switches: all('agents') }), 'The agents settled everything alone. They moved 25 of 30 boxes. But the medicine reached the hospital at 20:10, the school dinners went warm, and a box swung in the wind.'],
    [rush({ switches: four, answers: good }), 'The team asked you 4 things and settled 4 alone. The medicine reached the hospital at 19:05 and nothing went wrong. You moved 24 of 30 boxes, 1 fewer than the agents would have moved alone.'],
    [rush({ switches: all('ask'), answers: { ...good, e1: 'yes', e3: 'yes', e6: 'yes', e8: 'yes' } }), 'The port asked you 8 things. Nothing went wrong and the medicine was on time, but the port waited for you 8 times and moved 20 of 30 boxes.']];
  for (const [q, s] of says) { const f = rushFigures(q); ok(s.includes(`${f.moved} of 30`) && (f.asks === 0 || s.includes(`${f.asks} things`)) && (!s.includes('reached the hospital at') || s.includes(f.medicine)), `The brief's sentence for ${f.moved} moved carries the result's own figures`); } }

console.log(`\n${passed} results came out and ${failed} did not.`);
process.exit(failed ? 1 : 0);
