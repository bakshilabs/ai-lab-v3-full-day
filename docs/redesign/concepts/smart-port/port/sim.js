// How the port really runs (DIRECTION.md section 3, "How the port really runs"). Every level asks this file what happens to the boxes,
// the cranes and the agents, so that what the child chose truly changes what happens. It is plain JavaScript with no page and no picture,
// so that port/sim-check.mjs can prove every "result that must come out" of the briefs under Node.
//
//   opening(beam)              the lamp toy of level 0. beam: a list of { t, place } in seconds of the toy's clock (0 to 45), each the moment
//                              the child points the lamp at 'mouth', 'crane', 'yard', 'gate' or null. Gives { moved, onShip, onQuay, atGate, waiting,
//                              lorries, puffinIn, log } and, with { at: t }, the state at that moment (for drawing the toy as it runs)
//   jobs(owners)               the trial hour of Agent Jobs. owners: { 1..9: 'atlas' | 'beacon' | 'lofty' | 'tally' | 'rumble' | 'marla' | 'nobody' }
//                              gives { reached, through, stoppedAt, warm, box05, undone, atlasTags, flagsUp, done, boxes }
//   tallyRow(slip, now)        the row Tally's fixed rule gives for a slip at a time of day (minutes after midnight)
//   sort(choice)               the gate test of Container Sort. choice: { boxes: { 11..20: { care, time, row } }, coldFull }
//                              gives { good, states: { id: { state, reason } }, order, proposals }
//   cranes(plan)               the six hours of Crane Scheduler. plan: six hours of { A, B, C } places ('W1' to 'E2')
//                              gives { places, done: { star, otter, puffin }, late, idle, lifted, starLeftAt14, hours, valid }
//   handoff({ lines, switches })  the three boxes through the fog in Hand-off Debugger. gives { right, stopped, left, slow, change, wrongPicks }
//   rush({ switches, answers })   the evening of Port Rush. gives { moved, asks, alone, wrong, medicine, onTime, switches, answers, costs, events }
//   rushFigures(result)        the figures that any sentence about that evening must carry (for checking a level's sentences)
//
// Every function is pure: the same choice always gives the same result, whatever the speed, the pauses or how long the child took.

// ---- level 0, the opening: one lamp, every job ----------------------------------------------------------------------------------------
export const OPENING = { seconds: 45, work: 3, perShip: 6, puffinAt: 20, lorryEvery: 3, lorries: 12, places: ['mouth', 'crane', 'yard', 'gate'] };
export function opening(beam = [], o = {}) {
  const P = OPENING, dt = 0.05, end = o.at !== undefined ? Math.min(o.at, P.seconds) : P.seconds, ev = [...beam].sort((a, b) => a.t - b.t), log = [];
  // the ships: Sea Otter waits from the start, Puffin arrives outside at 06:20
  const ships = [{ name: 'otter', out: true, berthed: false, boxes: P.perShip, from: 0 }, { name: 'puffin', out: false, berthed: false, boxes: P.perShip, from: P.puffinAt }];
  let onQuay = 0, atGate = 0, moved = 0, place = null, prog = 0, ei = 0, lorriesCome = 0;
  const work = (pl, t) => {   // is there work at this place now?
    if (pl === 'mouth') return ships.some((s) => !s.berthed && t >= s.from);
    if (pl === 'crane') return ships.some((s) => s.berthed && s.boxes > 0);
    if (pl === 'yard') return onQuay > 0;
    if (pl === 'gate') return atGate > 0 && lorriesCome - moved > 0;
    return false; };
  const finish = (pl, t) => {
    if (pl === 'mouth') { const s = ships.find((x) => !x.berthed && t >= x.from); s.berthed = true; log.push({ t, did: 'guide', ship: s.name }); }
    if (pl === 'crane') { const s = ships.find((x) => x.berthed && x.boxes > 0); s.boxes--; onQuay++; log.push({ t, did: 'lift', ship: s.name }); }
    if (pl === 'yard') { onQuay--; atGate++; log.push({ t, did: 'carry' }); }
    if (pl === 'gate') { atGate--; moved++; log.push({ t, did: 'load' }); } };
  // the clock: the work needs the beam for 3 seconds without a break; if the beam leaves early that piece of work starts again
  const steps = Math.round(end / dt);
  for (let i = 0; i <= steps; i++) { const t = i * dt;
    while (lorriesCome < P.lorries && t + 1e-9 >= lorriesCome * P.lorryEvery) lorriesCome++;   // a lorry joins the line every 3 seconds: at 0, 3, 6 ... 33
    while (ei < ev.length && ev[ei].t <= t + 1e-9) { if (ev[ei].place !== place) { place = ev[ei].place; prog = 0; } ei++; }
    if (i === steps) break;
    if (place && work(place, t)) { prog += dt; if (prog >= P.work - 1e-9) { finish(place, t + dt); prog = 0; } } else prog = 0; }
  const onShip = ships.reduce((n, s) => n + s.boxes, 0), puffinIn = ships[1].berthed, puffinOut = !ships[1].berthed && end >= P.puffinAt;
  return { moved, onShip, onQuay, atGate, lorries: lorriesCome - moved, waiting: lorriesCome - moved, puffinIn, puffinOut, otterIn: ships[0].berthed, place, progress: prog, log, t: end }; }

// ---- level 1, Agent Jobs: who owns each job ---------------------------------------------------------------------------------------------
export const JOBS = { fits: { 1: 'beacon', 2: 'beacon', 3: 'lofty', 4: 'lofty', 5: 'tally', 6: 'tally', 7: 'rumble', 8: 'rumble', 9: 'marla' },
  owners: ['atlas', 'beacon', 'lofty', 'tally', 'rumble', 'marla', 'nobody'], chain: [[1, 'ship'], [2, 'ship'], [3, 'crane'], [5, 'pads'], [8, 'gate']] };
export const atlasLimit = (n) => (n <= 1 ? 6 : n === 2 ? 5 : n <= 4 ? 4 : n <= 6 ? 3 : 2);
export function jobs(owners = {}) {
  const own = (t) => owners[t] || 'nobody', done = {}, flagsUp = [];
  for (let t = 1; t <= 9; t++) { const o = own(t); done[t] = o === JOBS.fits[t] || o === 'atlas'; if (!done[t] && o !== 'nobody' && !flagsUp.includes(o)) flagsUp.push(o); }
  const atlasTags = Object.keys(JOBS.fits).filter((t) => own(t) === 'atlas').length, undone = Object.keys(JOBS.fits).map(Number).filter((t) => !done[t]);
  const stop = JOBS.chain.find(([t]) => !done[t]);
  let through = 0, stoppedAt = null;
  if (stop) stoppedAt = stop[1];
  else through = Math.min(6, done[4] ? 6 : 3, done[7] ? 6 : 4, atlasLimit(atlasTags));
  // box 05: its slip cannot be read; only a person can open it and look
  let box05 = 'notMoved';
  if (through >= 5) box05 = own(9) === 'marla' ? 'right' : own(9) === 'atlas' ? 'wrongRow' : 'waiting';
  const reached = through - (through >= 5 && box05 !== 'right' ? 1 : 0);
  const warm = !done[6] && through >= 3;
  // where each of the six boxes ended: 'lorry', 'longStay' (box 05 guessed), 'pad' (box 05 waiting), or the place the chain stopped ('ship' ...)
  const boxes = []; for (let b = 1; b <= 6; b++) { let at = b <= through ? 'lorry' : stoppedAt || 'notYet'; if (b === 5 && through >= 5) at = box05 === 'right' ? 'lorry' : box05 === 'wrongRow' ? 'longStay' : 'pad'; boxes.push({ box: `0${b}`, at, warm: b === 3 && warm }); }
  // where the boxes pile up: still on the ship when the chain stops at the ship or the crane, on the pads, or at the gate
  const pileAt = stoppedAt === 'ship' || stoppedAt === 'crane' ? 'ship' : stoppedAt;
  return { reached, through, stoppedAt, pileAt, warm, box05, undone, atlasTags, flagsUp, done, boxes }; }

// ---- level 2, Container Sort: a slip travels on with its box -------------------------------------------------------------------------------
// each box: the truth (what it really needs) and the printed slip. care: 'none' | 'cold' | 'apart'; by: 'lorry' | 'ship' | 'boat' (the hospital boat)
export const SORT = {
  start: 9 * 60 + 40, step: 2,   // 09:40, and two minutes on with each box
  boxes: {
    11: { colour: 'teal', inside: 'books', by: 'lorry', leaves: '16:00', care: 'none', slip: { care: 'none', time: '16:00' }, right: 'long' },
    12: { colour: 'white', fridge: true, inside: 'ice lollies', by: 'lorry', leaves: '12:00', care: 'cold', slip: { care: 'cold', time: '12:00' }, right: 'cold' },
    13: { colour: 'coral', diamond: true, inside: 'paint', by: 'lorry', leaves: '15:00', care: 'apart', slip: { care: 'apart', time: '15:00' }, right: 'safe' },
    14: { colour: 'blue', inside: 'rocket parts', by: 'ship', leaves: '15:30', care: 'none', slip: { care: 'none', time: '15:30' }, right: 'ship' },
    15: { colour: 'green', inside: 'flowers', by: 'lorry', leaves: '10:15', care: 'none', slip: { care: 'none', time: '10:15' }, right: 'fast' },
    16: { colour: 'white', fridge: true, frost: true, inside: 'fish fingers', by: 'lorry', leaves: '15:30', care: 'cold', slip: { care: 'none', time: '15:30' }, list: { care: 'none', time: '15:30' }, right: 'cold' },
    17: { colour: 'violet', cross: true, inside: 'medicine', by: 'boat', leaves: '10:30', care: 'none', slip: { care: 'none', time: null }, list: { care: 'none', time: '10:30' }, right: 'fast' },
    18: { colour: 'rust', sticker: true, inside: 'garden tools', by: 'lorry', leaves: '16:00', care: 'none', slip: { care: 'none', time: '16:00' }, list: { care: 'none', time: '16:00' }, right: 'long' },
    19: { colour: 'coral', diamond: true, inside: 'pool cleaner', by: 'lorry', leaves: '14:30', care: 'apart', slip: { care: 'none', time: '14:30' }, list: { care: 'apart', time: '14:30' }, right: 'safe' },
    20: { colour: 'white', fridge: true, inside: 'yoghurt', by: 'lorry', leaves: '16:30', care: 'cold', slip: { care: 'cold', time: '16:30' }, right: 'cold' },
    '03': { colour: 'white', fridge: true, inside: 'cheese', by: 'lorry', leaves: '10:00', care: 'cold', slip: { care: 'cold', time: '10:00' }, right: 'cold', night: true },
  },
  order: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20], coldPlugs: 3,
  ROWS: ['cold', 'safe', 'fast', 'ship', 'long'],
};
const mins = (hhmm) => { if (!hhmm) return null; const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
export const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
// Tally's fixed rule: keep cold to the Cold Row, keep apart to the Safe Bay, by ship to the Ship Row, leaving within the hour to the Fast Lane,
// everything else to Long Stay. A blank line is read as "none" or "no hurry".
export function tallyRow(slip, now, by = 'lorry') { const care = slip.care || 'none', t = mins(slip.time);
  if (care === 'cold') return 'cold'; if (care === 'apart') return 'safe'; if (by === 'ship') return 'ship'; if (t !== null && t - now <= 60 && t >= now) return 'fast'; return 'long'; }
export const sortNow = (id) => SORT.start + SORT.step * SORT.order.indexOf(Number(id));
// a row a box may be sent to: the Cold Row only for a box with a fridge unit (the lever springs back otherwise)
export const rowAllowed = (id, row) => row !== 'cold' || !!SORT.boxes[id].fridge;
export function sort(choice = {}) {
  const B = SORT.boxes, ch = choice.boxes || {}, coldFull = choice.coldFull || null, states = {}, proposals = {};
  const final = {};   // the slip and row each box ended with
  for (const id of SORT.order) { const c = ch[id] || {}, b = B[id]; const slip = { care: c.care ?? b.slip.care, time: c.time !== undefined ? c.time : b.slip.time };
    proposals[id] = tallyRow(slip, sortNow(id), b.by); final[id] = { slip, row: c.row ?? proposals[id], sent: sortNow(id) }; }
  final['03'] = { slip: { ...B['03'].slip }, row: 'cold', sent: null };
  // the Cold Row has three plugs; box 20 finds it full if 03, 12 and 16 all stand there
  const inCold = (id) => final[id].row === 'cold';
  const full = final[20].row === 'cold' && inCold('03') && inCold(12) && inCold(16);
  let plugged = { '03': inCold('03'), 12: inCold(12), 16: inCold(16), 20: inCold(20) };
  if (full) { if (coldFull === 'send03') { final['03'].row = 'fast'; final['03'].sent = sortNow(20); plugged['03'] = false; }
    else if (coldFull === 'unplug12') { plugged[12] = false; final[12].unplugged = true; }
    else { final[20].row = 'long'; plugged[20] = false; } }   // 'long20', or no answer yet: box 20 waits in Long Stay
  for (const id of [...SORT.order, '03']) { const b = B[id], f = final[id], slip = f.slip; let st = 'good', why = null;
    if (b.fridge) { const fastOk = f.row === 'fast' && f.sent !== null && mins(b.leaves) - f.sent <= 60;
      const placeOk = (f.row === 'cold' && plugged[id]) || fastOk;
      if (!placeOk) { st = 'spoiled'; why = 'row'; } else if (slip.care !== 'cold') { st = 'spoiled'; why = 'slip'; } }
    else if (b.care === 'apart') { if (f.row !== 'safe') { st = 'unsafe'; why = 'row'; } else if (slip.care !== 'apart') { st = 'unsafe'; why = 'slip'; } }
    else if (Number(id) === 15) { if (f.row !== 'fast') { st = 'late'; why = 'row'; } }
    else if (Number(id) === 17) { if (f.row !== 'fast') { st = 'late'; why = 'row'; } else if (slip.time !== '10:30') { st = 'late'; why = 'slip'; } }
    else if (Number(id) === 14) { if (f.row !== 'ship') { st = 'late'; why = 'row'; } }
    else { if (f.row !== 'long' || slip.care !== 'none') { st = 'muddle'; why = f.row !== 'long' ? 'row' : 'slip'; } }
    // any other box whose "Take care" line was stamped to something untrue is at best a muddle
    if (st === 'good' && slip.care !== b.care) { st = 'muddle'; why = 'slip'; }
    states[id] = { state: st, reason: why, row: f.row, care: slip.care, time: slip.time }; }
  const good = Object.values(states).filter((s) => s.state === 'good').length;
  return { good, of: 11, states, full, coldFull: full ? coldFull : null, proposals, order: [...SORT.order, '03'] }; }

// ---- level 3, Crane Scheduler: one rail, one tide, one plan ------------------------------------------------------------------------------
export const CRANES = { places: ['W1', 'W2', 'M1', 'M2', 'E1', 'E2'], berthOf: { W1: 'west', W2: 'west', M1: 'middle', M2: 'middle', E1: 'east', E2: 'east' },
  start: { A: 'M1', B: 'M2', C: 'E2' }, hours: [10, 11, 12, 13, 14, 15], ships: { star: { berth: 'east', loads: 6, from: 0, mustBy: 4 }, otter: { berth: 'middle', loads: 4, from: 0, mustBy: 6 }, puffin: { berth: 'west', loads: 2, from: 2, mustBy: 6 } } };
// a plan is valid when the cranes keep their order A, B, C from west to east, stand on different places, and crane C stays put in the 10:00 hour
export function planValid(plan) { const I = (p) => CRANES.places.indexOf(p); return plan.every((h, i) => I(h.A) >= 0 && I(h.A) < I(h.B) && I(h.B) < I(h.C) && (i > 0 || h.C === CRANES.start.C)); }
export function cranes(plan) {
  const S = CRANES.ships, left = { star: S.star.loads, otter: S.otter.loads, puffin: S.puffin.loads }, done = { star: null, otter: null, puffin: null }, lifted = [], hours = [];
  let idle = 0, starLeftAt14 = null;
  for (let h = 0; h < 6; h++) { const p = plan[h] || plan[plan.length - 1], at = {}, lifts = { A: null, B: null, C: null };
    for (const c of ['A', 'B', 'C']) { if (c === 'C' && h === 0) continue;   // crane C is being oiled until 11:00
      const berth = CRANES.berthOf[p[c]], ship = Object.keys(S).find((n) => S[n].berth === berth && h >= S[n].from && done[n] === null && left[n] > 0);
      if (ship && (at[ship] || 0) < left[ship]) { at[ship] = (at[ship] || 0) + 1; lifts[c] = ship; } }
    for (const n of Object.keys(at)) { left[n] -= at[n]; if (left[n] === 0) done[n] = `${CRANES.hours[h] + 1}:00`; }
    // an idle hour: a crane lifted nothing while some ship in port still has a load at the end of the hour (crane C's hour of oiling is not idle)
    const inPort = Object.keys(S).some((n) => h >= S[n].from && left[n] > 0);
    const idleNow = ['A', 'B', 'C'].filter((c) => !(c === 'C' && h === 0) && !lifts[c] && inPort);
    idle += idleNow.length;
    if (h === 3) starLeftAt14 = left.star;
    lifted.push(Object.values(at).reduce((a, b) => a + b, 0));
    hours.push({ hour: CRANES.hours[h], places: { A: p.A, B: p.B, C: p.C }, lifts, idle: idleNow, left: { ...left }, oiled: h === 0 }); }
  const late = [];
  if (starLeftAt14 > 0) late.push('star'); if (left.otter > 0) late.push('otter'); if (left.puffin > 0) late.push('puffin');
  return { places: plan.map((p) => ({ A: p.A, B: p.B, C: p.C })), done, late, idle, lifted, starLeftAt14, left, hours, onTime: 3 - late.length, valid: planValid(plan), mud: starLeftAt14 > 0 }; }

// ---- level 4, Hand-off Debugger: the message between two agents -------------------------------------------------------------------------
export function handoff({ lines = [], switches = {} } = {}) {
  const number = lines.includes('number'), pad = lines.includes('pad');
  const wrongPicks = number ? 0 : switches.tally ? 2 : 1;
  const left = switches.rumble ? wrongPicks : 0, stopped = switches.rumble ? 0 : wrongPicks;
  const right = Math.max(0, 3 - wrongPicks - (switches.lofty ? 1 : 0));
  const slow = number && !pad;
  const change = { lines: [...lines], switches: { beacon: !!switches.beacon, lofty: !!switches.lofty, tally: !!switches.tally, rumble: !!switches.rumble } };
  return { right, stopped, left, slow, change, wrongPicks, notYet: switches.lofty ? 1 : 0, mended: right === 3 && stopped === 0 && left === 0 }; }

// ---- level 5, Port Rush: who decides --------------------------------------------------------------------------------------------------------
// the eight events, always the same, at the same times; kind is the switch (1 to 6) that governs it
export const RUSH = {
  events: [
    { id: 'e1', at: '17:40', hour: 1, kind: 1, agent: 'rumble', answers: ['yes', 'no'] },
    { id: 'e2', at: '18:00', hour: 1, kind: 3, agent: 'tally', answers: ['open', 'long'] },
    { id: 'e3', at: '18:15', hour: 1, kind: 2, agent: 'tally', answers: ['yes', 'no'] },
    { id: 'e4', at: '18:30', hour: 2, kind: 6, agent: 'lofty', answers: ['one', 'both', 'wait'] },
    { id: 'e5', at: '18:40', hour: 2, kind: 5, agent: 'lofty', answers: ['first', 'order'] },
    { id: 'e6', at: '19:10', hour: 2, kind: 2, agent: 'tally', answers: ['yes', 'no'] },
    { id: 'e7', at: '19:45', hour: 3, kind: 4, agent: 'lofty', answers: ['stop', 'keep'] },
    { id: 'e8', at: '20:10', hour: 3, kind: 1, agent: 'rumble', answers: ['yes', 'no'] },
  ],
  alone: { 1: 'yes', 2: 'yes', 3: 'long', 4: 'keep', 5: 'order', 6: 'wait' },
  boxes: 30, needBy: '19:15',
  // the medicine's time at the hospital, from what happened to Kittiwake (kind 6) and to box 50 (kind 5)
  medicine: { 'one|first': '19:05', 'both|first': '19:00', 'one|order': '19:35', 'both|order': '19:20', 'wait|first': '19:50', 'wait|order': '20:10' },
};
export function rush({ switches = {}, answers = {} } = {}) {
  const sw = {}; for (let k = 1; k <= 6; k++) sw[k] = switches[k] === 'ask' ? 'ask' : 'agents';
  let cost = 0, asks = 0; const wrong = [], costs = [], events = [], used = {};
  for (const e of RUSH.events) { const asked = sw[e.kind] === 'ask'; const a = asked ? (e.answers.includes(answers[e.id]) ? answers[e.id] : RUSH.alone[e.kind]) : RUSH.alone[e.kind];
    let c = asked ? 1 : 0; if (asked) asks++;
    if ((e.kind === 1 || e.kind === 2) && a === 'no') c += 1;
    if (e.kind === 3 && a === 'long') wrong.push('dinners');
    if (e.kind === 6) c += a === 'one' ? 1 : 3;   // one crane: Puffin finishes later; both cranes: Puffin's lorries wait; waiting: three of Kittiwake's boxes stay aboard
    if (e.kind === 4) { if (a === 'keep') { c += 2; wrong.push('wind'); } else c += 1; }
    cost += c; used[e.id] = a; costs.push({ id: e.id, cost: c }); events.push({ ...e, asked, answer: a, cost: c }); }
  const medicine = RUSH.medicine[`${used.e4}|${used.e5}`], onTime = mins(medicine) <= mins(RUSH.needBy);
  return { moved: RUSH.boxes - cost, asks, alone: RUSH.events.length - asks, wrong, medicine, onTime, switches: sw, answers: used, costs, events, waited: asks }; }
// the figures a sentence about an evening must carry, so that a level's sentence can be checked against the result object
export const rushFigures = (r) => ({ asks: r.asks, alone: r.alone, moved: r.moved, of: RUSH.boxes, medicine: r.medicine, onTime: r.onTime, wrong: [...r.wrong] });
// every evening that can happen: each of the 64 settings of the six switches, with every answer to every question that is asked
export function* allEvenings() {
  for (let m = 0; m < 64; m++) { const switches = {}; for (let k = 1; k <= 6; k++) switches[k] = m & (1 << (k - 1)) ? 'ask' : 'agents';
    const asked = RUSH.events.filter((e) => switches[e.kind] === 'ask');
    const rec = function* (i, ans) { if (i === asked.length) { yield { switches, answers: { ...ans } }; return; } for (const a of asked[i].answers) yield* rec(i + 1, { ...ans, [asked[i].id]: a }); };
    yield* rec(0, {}); } }
