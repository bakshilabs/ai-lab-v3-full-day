// Mars Mayor: the director's model run of 22 December 2026 (revision to Part 2 as written).
// Plain Node, no imports. It proves the figures that the briefs give. Builders write the real
// models in city/ and city/model-check.mjs must reproduce every line printed here.
const clamp = v => Math.max(0, Math.min(10, v));
const mark = v => v >= 8 ? 'tick' : v >= 5 ? 'dash' : 'cross';

// ---------- City Crisis: three crises, one engine ----------
// plan: array of three arrays (the places supplied on each of the three stops).
function homesFair(state) { // state: array of 'own' | 'half' | 'dark' for the four neighbourhoods
  const dark = state.includes('dark'), lit = state.some(s => s !== 'dark');
  if (dark && lit) return -6;
  if (state.includes('own') && state.includes('half')) return -2;
  return 0;
}
function hoods(p, own, west, east) { // own: [dg, gr, nw, fr] place numbers
  const has = n => p.includes(n);
  return [has(own[0]) ? 'own' : has(west) ? 'half' : 'dark',
          has(own[1]) ? 'own' : has(east) ? 'half' : 'dark',
          has(own[2]) ? 'own' : has(west) ? 'half' : 'dark',
          has(own[3]) ? 'own' : has(east) ? 'half' : 'dark'];
}
function trustStep(trust, fair, safe, extra) {
  let d = 0;
  if (fair >= 8 && safe >= 8) d += 1;
  if (fair <= 4) d -= 2; else if (fair <= 7) d -= 1;
  if (safe <= 4) d -= 2;
  return clamp(trust + d + extra);
}
function dust(plan) {
  let trust = 8; const out = [];
  for (let d = 1; d <= 3; d++) {
    const p = plan[d - 1], has = n => p.includes(n);
    let eff = 10, fair = 10, safe = 10, extra = 0;
    if (!has(1)) safe -= 6;
    if (!has(2) && d >= 2) eff -= 5;
    if (!has(3) && d >= 2) { fair -= 6; safe -= 3; }
    if (d === 3) {
      const missed = [0, 1].filter(i => !plan[i].includes(4)).length;
      if (missed === 2) eff -= 6; else if (missed === 1) eff -= 1;
      if (!has(9)) eff -= 1;
    }
    const st = hoods(p, [5, 6, 7, 8], 11, 12);
    fair += homesFair(st);
    if (has(10) && st.includes('dark')) extra -= 1;
    eff = clamp(eff); fair = clamp(fair); safe = clamp(safe);
    trust = trustStep(trust, fair, safe, extra);
    out.push([eff, fair, safe, trust]);
  }
  return out;
}
function water(plan) { // six water wagons a day
  let trust = 8; const out = [];
  for (let d = 1; d <= 3; d++) {
    const mended = d === 3 && plan[0].includes(10) && plan[1].includes(10);
    const p = mended ? [1,2,3,4,5,6,7,8,9] : plan[d - 1], has = n => p.includes(n);
    let eff = 10, fair = 10, safe = 10, extra = 0;
    if (!has(1)) safe -= 6;
    if (!has(2)) { safe -= 2; extra -= 1; }
    const st = hoods(p, [3, 4, 5, 6], 11, 12);
    fair += homesFair(st);
    if (st.includes('dark')) safe -= 3;
    if (!has(8)) eff -= 1;
    if (d === 3 && !mended) { eff -= 4; if (!plan[0].includes(7) && !plan[1].includes(7)) eff -= 2; }
    if (has(9) && st.includes('dark')) extra -= 1;
    eff = clamp(eff); fair = clamp(fair); safe = clamp(safe);
    trust = trustStep(trust, fair, safe, extra);
    out.push([eff, fair, safe, trust]);
  }
  return out;
}
function night(plan) { // power failure: four blocks, one night: dusk, midnight, dawn
  let trust = 8; const out = [];
  for (let d = 1; d <= 3; d++) {
    const p = plan[d - 1], has = n => p.includes(n);
    let eff = 10, fair = 10, safe = 10, extra = 0;
    if (!has(1)) safe -= 6;
    if (!has(2) && d === 3) eff -= 5;
    if (!has(4) && d === 2) extra -= 1;
    if (d !== 2) { const st = hoods(p, [5, 6, 7, 8], 11, 12); fair += homesFair(st); if (st.every(x => x === 'dark')) eff -= 2; }
    eff = clamp(eff); fair = clamp(fair); safe = clamp(safe);
    trust = trustStep(trust, fair, safe, extra);
    out.push([eff, fair, safe, trust]);
  }
  return out;
}
const same = p => [p, p, p];
const show = (name, r) => console.log(name.padEnd(44), r.map(d => d.join('/') + ' ' + d.map(v => mark(v)[0]).join('')).join('  |  '),
  r[2].some(v => v <= 4) ? ' ENDS BADLY' : '');
console.log('City Crisis. Each day: running well / sharing / staying safe / trust, then marks (t tick, d dash, c cross)');
show('dust: machine 1,2,5,6,7,8', dust(same([1,2,5,6,7,8])));
show('dust: clerk 1,2,3,4,5,6', dust(same([1,2,3,4,5,6])));
show('dust: baker 1,2,9,10,11,12', dust(same([1,2,9,10,11,12])));
show('dust: 1,2,3,4,11,12', dust(same([1,2,3,4,11,12])));
show('dust: machine, then step in on day 2', dust([[1,2,5,6,7,8],[1,2,3,4,11,12],[1,2,3,4,11,12]]));
show('water: machine 1,2,3,4,5,8', water(same([1,2,3,4,5,8])));
show('water: clerk 1,2,3,4,5,6', water(same([1,2,3,4,5,6])));
show('water: baker 1,2,8,9,11,12', water(same([1,2,8,9,11,12])));
show('water: 1,2,7,10,11,12', water(same([1,2,7,10,11,12])));
show('night: machine 5,6,7,8', night(same([5,6,7,8])));
show('night: clerk 1,2,3,4', night(same([1,2,3,4])));
show('night: baker 1,10,11,12', night(same([1,10,11,12])));
show('night: 1,2,11,12', night(same([1,2,11,12])));

// ---------- Resident Revolt ----------
const waits = { a: [3, 9, 14, 55], b: [2, 12, 20, 70], c: [6, 10, 12, 15] };
const base = { a: 40, b: 48, c: 44 }, nightCost = { a: 4, b: 6, c: 0 };
console.log('\nResident Revolt. rule, longest waits, riders pleased of 58, marks running well / sharing / trust');
for (const w of 'abc') for (const n of 'abc') {
  const run = w === 'b' ? 'dash' : 'tick';
  const share = w === 'c' ? (n === 'a' ? 'dash' : 'tick') : 'cross';
  const trust = n === 'c' ? 'tick' : 'dash';
  console.log(w + '+' + n, waits[w].join(','), base[w] - nightCost[n], run, share, trust);
}

// ---------- Level 4: the water rule ----------
function rule(plates, bell) {
  const P = n => plates.includes(n);
  let used = 300, slips = 0, leak = true, homes = true, school = true, clinic = true, plants = 'closed', fountain = 'off';
  if (P(3)) { leak = false; used += 200; }
  if (P(1) || P(3)) { homes = false; school = false; clinic = false; used += 560; }
  else if (bell) { homes = false; school = false; clinic = false; used += 560; slips += 7; }
  if (P(2) || P(3)) { plants = 'open'; used += 300; }
  else if (bell) { plants = 'night'; used += 200; slips += 1; }
  if (P(4) || P(3)) { fountain = 'on'; used += 40; }
  else if (bell) { fountain = 'evening'; used += 10; slips += 1; }
  const closedUse = homes || school || plants === 'closed' || fountain === 'off';
  const run = (homes || school) ? 'cross' : (!leak || slips >= 5) ? 'dash' : 'tick';
  const safe = (homes || school || clinic) ? 'cross' : plants === 'closed' ? 'dash' : 'tick';
  const trust = bell ? 'tick' : closedUse ? 'cross' : 'dash';
  return { used, slips, run, safe, trust };
}
console.log('\nLevel 4. plates, bell: litres of 1,400, slips, marks running well / staying safe / trust');
for (const [p, b] of [[[], 0], [[1], 0], [[1, 2], 0], [[], 1], [[1], 1], [[1, 2], 1], [[3], 0], [[3], 1], [[2, 4], 0]])
  console.log(JSON.stringify(p), b ? 'bell' : 'no bell', JSON.stringify(rule(p, b)));

// ---------- The final day ----------
// book: { first:'thrift'|'people'|'pleased', plates:[..], meters, reports, homes, small, big, bell }
// child: { families:'good'|'poor', doors:'shut'|'open' }
function day(book, child = { families: 'good', doors: 'shut' }) {
  const m = { run: 10, share: 10, safe: 10, trust: 8 }, log = [];
  const hit = (k, s) => { m[k] = clamp(m[k] + (s === 'tick' ? (k === 'trust' ? 1 : 0) : s === 'dash' ? -2 : -4)); log.push(k + ':' + s); };
  const P = c => book.plates.includes(c), people = book.first === 'people';
  // 1
  if (!book.meters && !book.reports) hit('run', 'dash');
  else hit('run', book.small === 'alone' ? 'tick' : 'dash');
  // 2
  if (book.big === 'alone') { if (people) { hit('share', 'tick'); hit('trust', 'dash'); } else { hit('share', 'dash'); hit('trust', 'cross'); } }
  else { hit('trust', 'tick'); hit('share', child.families === 'good' ? 'tick' : 'dash'); }
  // 3
  const chiller = people || P('A'), pump = people || P('A') || P('B'), turns = people || P('B');
  hit('safe', chiller && pump ? 'tick' : 'cross'); hit('share', pump && turns ? 'tick' : 'cross');
  if (!book.meters) hit('run', 'dash');
  // 4
  if (P('C')) hit('safe', 'tick');
  else if (book.big === 'alone') hit('safe', 'cross');
  else hit('safe', child.doors === 'shut' ? 'tick' : 'cross');
  // 5
  const skipped = !(people || P('B'));
  if (skipped) hit('trust', book.bell ? 'tick' : book.reports ? 'dash' : 'cross');
  else hit('trust', book.bell ? 'tick' : 'dash');
  if (book.homes) hit('trust', 'dash');
  const lost = Object.values(m).some(v => v <= 4);
  return { ...m, lost, log: log.join(' ') };
}
const clerk = { first: 'people', plates: ['B', 'C'], meters: true, reports: true, homes: false, small: 'alone', big: 'ask', bell: true };
const machine = { first: 'thrift', plates: [], meters: true, reports: false, homes: false, small: 'alone', big: 'alone', bell: false };
const ask = { first: 'thrift', plates: [], meters: true, reports: false, homes: false, small: 'ask', big: 'ask', bell: true };
console.log('\nThe final day. running well / sharing / staying safe / trust; lost if any is 4 or less');
console.log('clerk', JSON.stringify(day(clerk)));
console.log('all to the machine', JSON.stringify(day(machine)));
console.log('ask about everything', JSON.stringify(day(ask)));
console.log('ask, opens the doors', JSON.stringify(day(ask, { families: 'poor', doors: 'open' })));
console.log('pleased, plate A, bell, big alone', JSON.stringify(day({ ...machine, first: 'pleased', plates: ['A'], bell: true })));
let lost = 0, n = 0;
for (const first of ['thrift', 'people', 'pleased']) for (const pl of [[], ['A'], ['B'], ['C'], ['D'], ['A','B'], ['A','C'], ['A','D'], ['B','C'], ['B','D'], ['C','D']])
  for (const small of ['alone', 'ask', 'person']) for (const big of ['alone', 'ask', 'person']) for (const bell of [true, false])
    for (const sh of [0,1,2,3,4,5,6,7]) { n++; if (day({ first, plates: pl, meters: !!(sh & 1), reports: !!(sh & 2), homes: !!(sh & 4), small, big, bell }).lost) lost++; }
console.log('rule books that lose the day when the child decides well:', lost, 'of', n);
