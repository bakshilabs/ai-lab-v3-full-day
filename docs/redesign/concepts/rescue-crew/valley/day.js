// The one truth of the day (DIRECTION.md section 3, "The one truth of the day"). Plain data and small functions that every level asks what
// happens when a plan is carried out. No level works out its own results. Times are minutes after midnight; hm(9, 5) is 9:05 and clock(545) is
// "9:05". Nothing here draws anything or holds any sentence a child reads: the levels make their words from these results with the writer's words.
// Each function's "results that must come out" are proved by day-check.mjs (run it with plain Node: node /full/path/valley/day-check.mjs).

export const hm = (h, m = 0) => h * 60 + m;
export const clock = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
// a mark is 'tick', 'dash' or 'cross'
const mark3 = (good, mid) => (good ? 'tick' : mid ? 'dash' : 'cross');

// ---- Level 1, Triage Desk: six reports at 7:30, and the crew's round from 8:00 -------------------------------------------------------------
export const TRIAGE = {
  // what each report says and when; known windows ('?' is unknown) before and after a ring-back
  incidents: {
    A: { place: 'finch', at: hm(7, 31), kind: 'phone', people: 1, worse: 'no', wait: '?', after: { wait: 'yes' } },
    B: { place: 'brookHouse', at: hm(7, 33), kind: 'phone', people: '?', worse: '?', wait: '?', after: { people: 12, worse: 'yes', wait: 'not for long' } },
    C: { place: 'ford', at: hm(7, 36), kind: 'radio', people: 9, worse: '?', wait: '?', after: { worse: 'no', wait: 'yes' } },
    D: { place: 'pineRow', at: hm(7, 35), kind: 'sensor', people: '?', worse: '?', wait: '?', after: { people: 1, worse: 'yes', wait: 'not for long' } },
    E: { place: 'millLane', at: hm(7, 40), kind: 'sensor', people: 0, worse: 'no', wait: 'yes', after: {} },
    F: { place: 'farm', at: hm(7, 44), kind: 'phone', people: 0, sheep: 20, worse: 'yes', wait: '?', after: { wait: 'yes' } },
  },
  tally: ['A', 'E', 'C', 'F', 'B', 'D'],          // Tally's order: the loudest words first, then the order they came in
  rails: ['now', 'now', 'soon', 'soon', 'canWait', 'canWait'],   // the rail of each hook, 1 to 6
  leave: hm(8), step: 20, adeBattery: hm(9, 10), neighbour: hm(9, 5), brookAt8: 17,
};
// order: the six letters in the order of the hooks 1 to 6. Gives each place's arrival and state, and the mark
export function triage(order) {
  if (!Array.isArray(order) || order.length !== 6 || new Set(order).size !== 6 || !order.every((k) => TRIAGE.incidents[k])) throw new Error('triage: the order must hold A to F once each');
  const reached = order.map((id, i) => { const time = TRIAGE.leave + TRIAGE.step * (i + 1), r = { id, hook: i + 1, rail: TRIAGE.rails[i], time };
    if (id === 'D') { if (i <= 1) Object.assign(r, { state: 'fresh', helpedBy: 'crew', fitted: time }); else if (i === 2) Object.assign(r, { state: 'justInTime', helpedBy: 'crew', fitted: time, spare: TRIAGE.adeBattery - time }); else Object.assign(r, { state: 'neighbour', helpedBy: 'kaur', fitted: TRIAGE.neighbour }); }
    if (id === 'B') { const deg = TRIAGE.brookAt8 - (i + 1); Object.assign(r, { degrees: deg, state: i <= 1 ? 'warm' : i <= 3 ? 'coats' : 'blankets' }); }
    if (id === 'C') r.state = i >= 4 ? 'sungEverySong' : 'well';
    if (id === 'A' || id === 'E' || id === 'F') r.state = 'well';
    return r; });
  const rail = (id) => TRIAGE.rails[order.indexOf(id)];
  const m = rail('D') === 'now' && rail('B') === 'now' ? 'tick' : rail('D') === 'canWait' || rail('B') === 'canWait' ? 'cross' : 'dash';
  return { reached, mark: m, by: Object.fromEntries(reached.map((r) => [r.id, r])), treeCleared: reached.find((r) => r.id === 'E').time };
}

// ---- Level 2, Search Drone: five marks in the wood, from 10:00 -------------------------------------------------------------------------------
export const SEARCH = {
  start: hm(10), flight: 5, cells: 4, swap: 20,
  // Scout's five marks: what Scout said, and what is really there
  marks: {
    1: { place: 'allotments', said: { people: 3, lamps: 3 }, truly: 'scarecrows', trip: 20 },
    2: { place: 'firStand', said: { people: 3, lamps: 2 }, truly: 'deer', trip: 40 },
    3: { place: 'heronHut', said: { warm: true, lamps: 1 }, truly: 'family', trip: 30 },
    4: { place: 'sledgingHill', said: { people: 2, lamps: 3 }, truly: 'sledgers', trip: 20 },
    5: { place: 'millDrain', said: { warm: true, lamps: 1 }, truly: 'drain', trip: 20 },
  },
  scoutOrder: [1, 4, 2, 3, 5],   // most sure first: the pale blue line of "Compare the two ways"
  firstSlip: 1,                  // "Go ahead" on Scout's first slip sends the sled team to mark 1
};
// steps: a list of { go: true } (Go ahead on the first slip), { change: n } (Change it on the first slip: the team to mark n), { fly: n }, { send: true } (the sled team to where Scout is), and
// { look: true } or { photo: 'footprints' | n } (these take no time). The family is reached the first time the team is sent to mark 3.
export function search(steps) {
  let t = SEARCH.start, cells = SEARCH.cells, at = 0; const trips = [], flights = [], photos = []; let family = null;
  const send = (n) => { const mk = SEARCH.marks[n]; t += mk.trip; trips.push({ mark: n, place: mk.place, back: t, wasted: n !== 3 }); if (n === 3 && family === null) family = t; };
  for (const s of steps) { if (family !== null) break;
    if (s.go) send(SEARCH.firstSlip);
    else if (s.change) { if (!SEARCH.marks[s.change]) throw new Error('search: no mark ' + s.change); send(s.change); }   // "Change it" on the first slip: the team goes to a mark Scout has not looked at (Search Drone, step 2)
    else if (s.fly) { if (!SEARCH.marks[s.fly]) throw new Error('search: no mark ' + s.fly); if (cells === 0) { t += SEARCH.swap; cells = SEARCH.cells; flights.push({ swap: true, at: t }); } cells--; t += SEARCH.flight; at = s.fly; flights.push({ mark: at, at: t }); }
    else if (s.send) { if (!at) throw new Error('search: Scout is not over a mark'); send(at); }
    else if (s.photo) photos.push(s.photo); }
  const wasted = trips.filter((x) => x.wasted).length;
  const state = family === null ? null : family <= hm(11) ? 'cards' : family <= hm(12) ? 'biscuits' : 'asleep';
  return { family, familyState: state, trips, wasted, flights, photos, cellsLeft: cells, clock: t, mark: mark3(wasted === 0, wasted === 1) };
}

// ---- Level 3, Resource Board: five pieces, five places, two hours from 12:00 -----------------------------------------------------------------
export const BOARD = {
  places: { brook: { people: 12 }, bridge: { people: 5 }, pine: { people: 1 }, pavilion: { people: 3 }, farm: { people: 0, sheep: 20 } },
  // what each piece does at each place in the first hour: the time it is done, or 'comfort' or 'watch' (helps nobody), or 'lane' (only with the van)
  can: {
    plough: { bridge: hm(12, 30), pine: 'lane', pavilion: hm(13) },
    truck: { brook: hm(12, 30), bridge: hm(13), farm: hm(12, 50) },
    van: { brook: 'comfort', pine: hm(12, 50) },
    trundle: { pavilion: hm(12, 40), brook: hm(13), pine: hm(12, 30) },
    scout: { pine: hm(12, 10), pavilion: 'comfort', brook: 'watch', bridge: 'watch', farm: 'watch' },
  },
  vanWithPlough: hm(12, 40), vanComfortAt: hm(12, 20), scoutComfortAt: hm(12, 10), kaur: hm(12, 55),
  tally: { plough: 'pine', van: 'pine', truck: 'bridge', trundle: 'brook', scout: 'farm' },
  // the second hour: Trundle charges; the school hall is new; the other pieces can do what they could before, an hour later
  school: { truck: hm(13, 30), van: hm(13, 20) },
};
export const canHelp = (piece, place) => BOARD.can[piece] && BOARD.can[piece][place] !== undefined || (place === 'school' && BOARD.school[piece] !== undefined);
function hourOf(plan, shift, places) {
  const done = {}, notes = {}; const at = (p, t, by) => { if (typeof t === 'number' && (done[p] === undefined || t + shift < done[p].time)) done[p] = { time: t + shift, by }; };
  for (const [piece, place] of Object.entries(plan)) { if (!place) continue; if (place === 'school') { if (BOARD.school[piece] !== undefined) done.school = done.school && done.school.time <= BOARD.school[piece] ? done.school : { time: BOARD.school[piece], by: piece }; continue; }
    const v = BOARD.can[piece] && BOARD.can[piece][place]; if (v === undefined) throw new Error(`board: ${piece} cannot help at ${place}`);
    if (v === 'comfort') notes[place] = { comfort: piece, at: (piece === 'van' ? BOARD.vanComfortAt : BOARD.scoutComfortAt) + shift };
    else if (v === 'watch') notes[place] = { watch: piece };
    else if (v === 'lane') { /* the plough only opens Hillside Lane */ }
    else at(place, v, piece); }
  if (plan.van === 'pine' && plan.plough === 'pine') at('pine', BOARD.vanWithPlough, 'van');
  const waiting = places.filter((p) => !done[p]);
  return { done, notes, waiting };
}
// hour1: { plough, truck, van, trundle, scout } each a place or null. hour2 (optional): the same without Trundle, and 'school' is allowed
export function board(hour1, hour2) {
  const all = Object.keys(BOARD.places); const h1 = hourOf(hour1, 0, all);
  const neighbour = !h1.done.pine ? { time: BOARD.kaur, by: 'kaur' } : null;   // Mrs Kaur fits the battery; 3 Pine Row still counts as waiting
  const people1 = h1.waiting.reduce((n, p) => n + BOARD.places[p].people, 0);
  const r = { hour1: { ...h1, neighbour, peopleWaiting: people1, mark: mark3(people1 === 0, people1 <= 5) } };
  if (hour2) { if (hour2.trundle) throw new Error('board: Trundle is charging in the second hour');
    const left = [...h1.waiting, 'school']; const h2 = hourOf(Object.fromEntries(Object.entries(hour2).filter(([, p]) => !p || left.includes(p))), 60, left);
    const stillWaiting = left.filter((p) => !h2.done[p]);
    // what two hours of waiting did, for the places still waiting at 2:00
    const after = {}; for (const p of stillWaiting) after[p] = { farm: 'cornerDown', pavilion: 'skiNeighbour', bridge: 'pellsHut', brook: 'coats13', pine: 'kaur', school: 'shut' }[p];
    const bent = h1.waiting.includes('farm') ? (stillWaiting.includes('farm') ? 'cornerDown' : 'sagging') : null;
    r.hour2 = { ...h2, stillWaiting, after, farmRoof: bent, mark: mark3(stillWaiting.length === 0, stillWaiting.length === 1) }; }
  return r;
}
// every way of putting the five pieces (each on a place it can help, or in the tray): used to prove that none helps all five places
export function everyPlacement() { const pieces = Object.keys(BOARD.can), out = []; const rec = (i, plan) => { if (i === pieces.length) { out.push({ ...plan }); return; } const p = pieces[i]; for (const place of [null, ...Object.keys(BOARD.can[p])]) { plan[p] = place; rec(i + 1, plan); } }; rec(0, {}); return out; }

// ---- Level 4, Override Room: three decisions from 14:30 -----------------------------------------------------------------------------------
export const OVERRIDE = {
  decisions: [
    { id: 'bridge', at: hm(14, 30), go: hm(15, 30), change: hm(14, 50), fits: 'change', broken: [2], due: hm(14, 50) },
    { id: 'lane', at: hm(14, 45), go: hm(14, 55), change: hm(15, 25), fits: 'go', broken: [], due: hm(15, 30) },
    { id: 'brook', at: hm(15), go: hm(17, 10), change: hm(15, 40), fits: 'change', broken: [1, 2], due: hm(15, 40) },
  ],
  askCost: 10, defaultTree: hm(9, 40),
};
// answers: three of { answer: 'go' | 'change', asked: 0 | 1 | 2 | null }. treeCleared: the time the crew reached the tree in Triage Desk
export function override(answers, treeCleared) {
  const res = OVERRIDE.decisions.map((d, i) => { const a = answers[i] || {}; if (a.answer !== 'go' && a.answer !== 'change') throw new Error('override: each answer is go or change');
    const time = d[a.answer] + (a.asked !== null && a.asked !== undefined ? OVERRIDE.askCost : 0); return { id: d.id, answer: a.answer, asked: a.asked ?? null, time, mark: a.answer === d.fits ? 'tick' : 'cross' }; });
  return { decisions: res, ticks: res.filter((r) => r.mark === 'tick').length, laneSource: treeCleared ?? OVERRIDE.defaultTree };
}

// ---- Level 5, Crisis Command: twelve slips in six quarters from 15:30 -----------------------------------------------------------------------
export const COMMAND = {
  quarters: [hm(15, 30), hm(15, 45), hm(16), hm(16, 15), hm(16, 30), hm(16, 45)],
  slips: {
    a: { q: 0, room: 'call', sound: true }, b: { q: 0, room: 'bays', sound: true },
    c: { q: 1, room: 'deck', fits: 'look then stand' }, d: { q: 1, room: 'map', sound: true },
    e: { q: 2, room: 'call', fits: 'change truck' }, f: { q: 2, room: 'bays', sound: true },
    g: { q: 3, room: 'map', fits: 'change mill' }, h: { q: 3, room: 'deck', sound: true },
    i: { q: 4, room: 'call', fits: 'change tomorrow' }, j: { q: 4, room: 'bays', sound: true },
    k: { q: 5, room: 'map', fits: 'look then nosearch' }, l: { q: 5, room: 'deck', sound: true },
  },
  // the answer that fits each slip, written as the child would give it
  fitting: { a: 'go', b: 'go', c: 'look:stand', d: 'go', e: 'truck', f: 'go', g: 'mill', h: 'go', i: 'tomorrow', j: 'go', k: 'look:nosearch', l: 'go' },
};
// answers: for each slip a string. 'go' (Go ahead), 'look:X' (Look first, then X when the look comes back), or a choice of "Change it":
// sound slips 'hold' | 'goafter'; c 'stand' | 'send'; e 'truck' | 'scout'; g 'mill' | 'keep'; i 'tomorrow' | 'plough'; k 'nosearch' | 'search'.
// An empty answer is a slip left on its clip. Each slip ends 'onTime', 'late' or 'wrong' (a crew sent where it was not needed).
export function command(answers) {
  const out = {}; const A = (k) => answers[k] || '';
  // the truck crew: away for two quarters from the quarter in which they go to the snowman
  const c = A('c'), cLook = c.startsWith('look:'), cFinal = cLook ? c.slice(5) : c; const cSent = cFinal === 'go' || cFinal === 'send';
  const truckAway = cSent ? [1 + (cLook ? 1 : 0), 2 + (cLook ? 1 : 0)] : [];
  for (const [k, sl] of Object.entries(COMMAND.slips)) { const a = A(k), look = a.startsWith('look:'), fin = look ? a.slice(5) : a;
    if (sl.sound) { out[k] = { end: !look && (fin === 'go' || fin === 'goafter') ? 'onTime' : 'late', look }; continue; }
    if (k === 'c') { out.c = { end: cSent ? 'wrong' : (fin === 'stand' || fin === 'nosend') ? 'onTime' : 'late', look, truckAway }; continue; }
    if (k === 'e') { let end, pop; if (!look && fin === 'truck') { const away = truckAway.includes(2); end = away ? 'late' : 'onTime'; pop = away ? hm(16, 30) : hm(16, 15); }
      else if (look || fin === 'scout') { end = 'late'; pop = hm(16, 30); } else { end = 'late'; pop = hm(16, 45); }
      out.e = { end, look, pop }; continue; }
    if (k === 'g') { let end, home = null; if (fin === 'go') { end = 'wrong'; home = hm(17); } else if (fin === 'mill') { end = look ? 'late' : 'onTime'; home = look ? hm(16, 55) : hm(16, 40); } else end = 'late'; out.g = { end, look, home }; continue; }
    if (k === 'i') { out.i = { end: fin === 'go' || fin === 'plough' ? 'wrong' : fin === 'tomorrow' ? 'onTime' : 'late', look }; continue; }
    if (k === 'k') { out.k = { end: fin === 'go' || fin === 'search' ? 'wrong' : fin === 'nosearch' ? 'onTime' : 'late', look }; continue; } }
  const onTime = Object.values(out).filter((x) => x.end === 'onTime').length, wrong = Object.keys(out).filter((k) => out[k].end === 'wrong');
  const lampsLit = out.l.end === 'onTime';   // Scout lands and the road lamps come on at 16:45; otherwise Captain Ife lights them in the tower scene
  return { slips: out, onTime, late: 12 - onTime - wrong.length, wrong, pop: out.e.pop, lampsLit, marks: [mark3(onTime >= 10, onTime >= 7), mark3(wrong.length === 0, wrong.length === 1)] };
}
