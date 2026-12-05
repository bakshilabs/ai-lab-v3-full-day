// Thirty in the Sky: everything that can be worked out without a picture. A plain Node script can import this file (check-model.mjs does).
// It reads the record, holds the table of the day from BRIEF.md word for word, and counts. Nothing else in the level decides what goes wrong.
// Every sentence here is a placeholder, copied exactly from the brief.

export const PART_NAMES = ['morning', 'afternoon', 'evening'];
// the clock of each part, in minutes after midnight
export const PART_CLOCK = { morning: [480, 720], afternoon: [720, 960], evening: [960, 1140] };
export const m = (h, min = 0) => h * 60 + min;

// ---- the record ---------------------------------------------------------------------------------------------------------------------------
export const READY = {
  colour: 'orange', pads: [1, 3, 6],
  rules: { painted: [[4, 7], [10, 3], [11, 3], [10, 7], [11, 7]], zones: { school: true, lake: true, planes: true }, extra: 0, gap: 5, heights: 2 },
  way: { path: 'wide', minutes: 6, delayed: 7, byHand: true },
};
export const AREA_CELLS = { school: [[4, 7]], lake: [[10, 3], [11, 3]], planes: [[10, 7], [11, 7]] };
// the site of a pad that stands in an area, and the sites a pad there is moved to, in order (BRIEF.md, the card "No-fly zones")
export const PAD_AREA = { 2: 'school', 5: 'lake', 4: 'planes' };
export const MOVE_TO = { school: [3, 6, 7, 1], lake: [6, 7, 1, 3], planes: [7, 1, 3, 6] };
const isCell = (c) => Array.isArray(c) && c.length === 2 && c.every((v) => Number.isInteger(v));
const inArea = (c) => Object.values(AREA_CELLS).some((l) => l.some(([i, j]) => i === c[0] && j === c[1]));

// Reads skyroutes.v1 from the text given (or from localStorage). Every field that is missing or malformed takes the ready-made value.
export function readRecord(text) {
  let r = {}; try { const raw = text !== undefined ? text : (typeof localStorage !== 'undefined' ? localStorage.getItem('skyroutes.v1') : null); const o = raw ? JSON.parse(raw) : null; if (o && typeof o === 'object') r = o; } catch (e) { r = {}; }
  const out = JSON.parse(JSON.stringify(READY));
  try { if (['orange', 'teal', 'pink', 'purple'].includes(r.colour)) out.colour = r.colour; } catch (e) { /* ready-made */ }
  try { const p = r.pads; if (Array.isArray(p) && p.length === 3 && p.every((n) => Number.isInteger(n) && n >= 1 && n <= 8) && new Set(p).size === 3) out.pads = [...p]; } catch (e) { /* ready-made */ }
  try { const q = r.rules; if (q && typeof q === 'object') {
    const painted = Array.isArray(q.painted) && q.painted.every(isCell) ? q.painted.map((c) => [...c]) : null;
    const z = q.zones && typeof q.zones === 'object' && ['school', 'lake', 'planes'].every((k) => typeof q.zones[k] === 'boolean') ? { ...q.zones } : null;
    if (painted && z && [1, 5, 20].includes(q.gap) && [1, 2].includes(q.heights)) out.rules = { painted, zones: z, extra: Number.isInteger(q.extra) && q.extra >= 0 ? q.extra : painted.filter((c) => !inArea(c)).length, gap: q.gap, heights: q.heights };
  } } catch (e) { /* ready-made */ }
  try { if (r.way && ['none', 'narrow', 'wide', 'whole'].includes(r.way.path)) out.way = { ...out.way, ...r.way }; } catch (e) { /* ready-made */ }
  return out;
}
// The rules this level starts with, made from the record: a switch for each area (off and locked when one of the child's pads stands in it),
// the extra painted cells outside the three areas, the gap, the heights and the path for an emergency.
export function startRules(rec) {
  const locked = lockedAreas(rec.pads), zones = {};
  for (const a of ['school', 'lake', 'planes']) zones[a] = locked[a] ? false : !!rec.rules.zones[a];
  const extraCells = rec.rules.painted.filter((c) => !inArea(c));
  return { zones, extraCells, extra: rec.rules.extra, gap: rec.rules.gap, heights: rec.rules.heights, way: rec.way.path, rush: 'none', wind: 'none', pad: 'none', sensor: 'none' };
}
export const lockedAreas = (pads) => { const o = { school: false, lake: false, planes: false }; for (const n of pads) if (PAD_AREA[n]) o[PAD_AREA[n]] = n; return o; };
// the site a pad in an area moves to: the first free one of the list
export const moveTarget = (area, pads) => MOVE_TO[area].find((n) => !pads.includes(n));
// the cells closed to drones by the child's rules (the cells that are always closed are added by findWay)
export function closedCells(R) { const out = []; for (const a of ['school', 'lake', 'planes']) if (R.zones[a]) out.push(...AREA_CELLS[a]); if (R.extra > 0) out.push(...R.extraCells); return out; }

// ---- the rule cards --------------------------------------------------------------------------------------------------------------------
export const CARDS = {
  gap: { title: 'Gap between drones', choices: [[1, '1 drone long'], [5, '5 drones long'], [20, '20 drones long']] },
  heights: { title: 'Heights', choices: [[1, 'Everyone at one height'], [2, 'Going out low, coming back high']] },
  way: { title: 'Make way for an emergency', choices: [['none', 'No path'], ['narrow', 'Narrow path'], ['wide', 'Wide path'], ['whole', 'The whole sky']] },
  rush: { title: 'When lots of parcels come at once', part: 'morning', short: 'Parcels', choices: [['none', 'No rule yet'], ['all', 'Send every drone at once'], ['one', 'Send one drone at a time'], ['groups', 'Send drones in small groups']] },
  wind: { title: 'When the wind is strong', part: 'afternoon', short: 'Wind', choices: [['none', 'No rule yet'], ['fly', 'Keep flying as usual'], ['land', 'Everyone lands until the wind drops'], ['slow', 'Fly slowly and leave a bigger gap']] },
  pad: { title: 'When a pad is closed', part: 'afternoon', short: 'Closed pad', choices: [['none', 'No rule yet'], ['wait', 'Wait in the air above it'], ['next', 'Go to the next nearest pad'], ['depot', 'Take the parcel back to the Depot']] },
  sensor: { title: "When a drone's sensor breaks", part: 'evening', short: 'Sensor', choices: [['none', 'No rule yet'], ['fly', 'Keep flying'], ['land', 'Land on the nearest pad and call for help'], ['hover', 'Stop and stay in the air']] },
};
export const SURPRISE = ['rush', 'wind', 'pad', 'sensor'];
export const PART_CARDS = { morning: ['rush'], afternoon: ['wind', 'pad'], evening: ['sensor'] };
export const ZONE_NAMES = { school: 'The school', lake: 'Heron Lake', planes: "The aeroplanes' way in" };
export const choiceWords = (card, v) => (CARDS[card].choices.find(([k]) => k === v) || [])[1];

// ---- the table of the day ------------------------------------------------------------------------------------------------------------------
// One event is { min, x, z, kind, text, card }: min is the clock in minutes after midnight; kind is 'close', 'late', 'noisy' or 'depot'
// ('depot' is a journey that was not finished; see QUESTIONS.md); card is the rule the line belongs to; fx names a special thing the town does.
const T = {
  school: 'A drone flew over the school during a lesson.', lake: 'A drone met the herons over Heron Lake.', planes: 'An aeroplane had to climb away from a drone.',
  gap1: 'Two drones came very close. The gap rule let them.', gap20: 'This drone waited a long time for a very big gap.',
  head1: 'Two drones met head-on at the same height.', headRound: 'Two drones met head-on and had to pass round each other.', extra: 'This drone had a long way round your no-fly zones.',
  rushClose: 'Thirty drones took off together and came very close.', rushNoisy: 'A crowd of drones was very loud over Market Row.', rushOne: 'This parcel waited a long time for its turn.',
  windFly: 'The wind pushed a small drone sideways towards another.', windLand: 'This drone sat on the ground until the wind dropped.',
  padNoisy: 'Drones waited in the air above the closed pad, and it was loud below.', padLate: 'This drone waited for the closed pad to open.', padDepot: 'This drone took its parcel back to the Depot. It was not delivered.',
  sensorFly: 'Drone 17 could not tell what was ahead of it, and came very close to another.', sensorHover: 'Drone 17 stopped in the middle of the sky, and others had to wait behind it.',
  wayNone: 'The emergency drone had to stop for others. It took 14 minutes.', wayNarrow: 'The emergency drone had to fly slowly. It took 10 minutes.', wayWhole: 'Everything stopped for the emergency drone, and this flight was late.',
};
export const SCHOOL_AT = [-33, 15], LAKE_AT = [45, -33], DEPOT_AT = [39, -9];
const ev = (h, min, x, z, kind, text, card, fx) => ({ min: m(h, min), x, z, kind, text, card, fx });

// The events of one part, for the rules R. closedPad is [x, z] of the pad closed for repair in the afternoon.
export function partEvents(part, R, closedPad) {
  const E = [], gap = R.gap, one = R.heights === 1;
  if (part === 'morning') {
    if (!R.zones.school) E.push(ev(8, 40, ...SCHOOL_AT, 'noisy', T.school, 'zones', 'school'));
    if (!R.zones.lake) E.push(ev(9, 20, ...LAKE_AT, 'close', T.lake, 'zones', 'herons'));
    if (!R.zones.planes) E.push(ev(11, 0, 39, 15, 'close', T.planes, 'zones', 'plane'));
    if (gap === 1) E.push(ev(8, 10, 39, -9, 'close', T.gap1, 'gap'), ev(10, 30, 18, 0, 'close', T.gap1, 'gap'));
    if (gap === 20) E.push(ev(8, 30, 39, -9, 'late', T.gap20, 'gap'), ev(9, 50, 0, 10, 'late', T.gap20, 'gap'), ev(11, 30, -30, -5, 'late', T.gap20, 'gap'));
    if (one && gap === 1) E.push(ev(9, 40, -10, 5, 'close', T.head1, 'heights'));
    if (one && gap !== 1) E.push(ev(9, 40, -10, 5, 'late', T.headRound, 'heights'));
    if (R.extra >= 6) E.push(ev(10, 10, 0, -40, 'late', T.extra, 'extra'));
    if (R.rush === 'none' || R.rush === 'all') E.push(ev(10, 5, 39, -9, 'close', T.rushClose, 'rush'), ev(10, 15, 39, -9, 'close', T.rushClose, 'rush'), ev(10, 20, 36, 6, 'noisy', T.rushNoisy, 'rush', 'market'));
    if (R.rush === 'one') for (const [h, mm] of [[10, 20], [10, 40], [11, 0], [11, 20], [11, 40]]) E.push(ev(h, mm, 39, -9, 'late', T.rushOne, 'rush'));
  }
  if (part === 'afternoon') {
    if (!R.zones.school) E.push(ev(15, 10, ...SCHOOL_AT, 'noisy', T.school, 'zones', 'school'));
    if (gap === 1) E.push(ev(14, 20, 6, -30, 'close', T.gap1, 'gap'));
    if (gap === 20) E.push(ev(13, 40, 40, 20, 'late', T.gap20, 'gap'), ev(15, 30, 20, -30, 'late', T.gap20, 'gap'));
    if (one && gap === 1) E.push(ev(15, 50, 20, -10, 'close', T.head1, 'heights'));
    if (one && gap !== 1) E.push(ev(12, 40, 20, -10, 'late', T.headRound, 'heights'));
    if (R.extra >= 6) E.push(ev(14, 50, -45, 5, 'late', T.extra, 'extra'));
    if (R.wind === 'none' || R.wind === 'fly') E.push(ev(12, 10, 0, -30, 'close', T.windFly, 'wind'), ev(12, 30, -40, 10, 'close', T.windFly, 'wind'), ev(12, 50, 45, 20, 'close', T.windFly, 'wind'));
    if (R.wind === 'land') for (const [h, mm, x, z] of [[12, 5, 39, -9], [12, 15, -57, -33], [12, 20, 36, -45], [12, 30, -60, 27], [12, 40, 36, 27], [12, 45, -57, -9], [12, 55, 6, -36]]) E.push(ev(h, mm, x, z, 'late', T.windLand, 'wind', 'ground'));
    const [px, pz] = closedPad;
    if (R.pad === 'none' || R.pad === 'wait') { E.push(ev(14, 10, px, pz, 'noisy', T.padNoisy, 'pad', 'ring'), ev(14, 40, px, pz, 'noisy', T.padNoisy, 'pad', 'ring'));
      for (const mm of [20, 30, 50]) E.push(ev(14, mm, px, pz, 'late', T.padLate, 'pad', 'ring')); }
    if (R.pad === 'depot') for (const mm of [15, 25, 35, 45]) E.push(ev(14, mm, 39, -9, 'depot', T.padDepot, 'pad'));
  }
  if (part === 'evening') {
    if (gap === 1) E.push(ev(16, 40, -20, 0, 'close', T.gap1, 'gap'));
    if (gap === 20) E.push(ev(16, 50, -40, 20, 'late', T.gap20, 'gap'));
    if (one && gap !== 1) E.push(ev(16, 20, -25, 10, 'late', T.headRound, 'heights'));
    if (R.sensor === 'none' || R.sensor === 'fly') for (const [mm, x, z] of [[10, -30, -20], [25, -5, -5], [45, 20, 10]]) E.push(ev(16, mm, x, z, 'close', T.sensorFly, 'sensor', 'd17'));
    if (R.sensor === 'hover') for (const mm of [15, 25, 35, 45]) E.push(ev(16, mm, 0, -5, 'late', T.sensorHover, 'sensor', 'behind17'));
    if (R.way === 'none') E.push(ev(17, 40, -10, 9, 'late', T.wayNone, 'way', 'emergency'));
    if (R.way === 'narrow') E.push(ev(17, 40, -10, 9, 'late', T.wayNarrow, 'way', 'emergency'));
    if (R.way === 'whole') for (const [mm, x, z] of [[35, 39, -9], [40, -60, 27], [45, 36, -45], [50, 6, -36], [55, 60, -18]]) E.push(ev(17, mm, x, z, 'late', T.wayWhole, 'way'));
  }
  return E.sort((a, b) => a.min - b.min);
}

// ---- counting ----------------------------------------------------------------------------------------------------------------------------
// Journeys finished count up evenly through the day to 30, by the clock, less one for each journey taken back to the Depot.
export const DAY_MIN = 660;
export function journeys(coveredMinutes, depotSoFar) { return Math.round(30 * Math.min(DAY_MIN, coveredMinutes) / DAY_MIN) - depotSoFar; }
export function countOf(events) { const c = { close: 0, late: 0, noisy: 0, depot: 0 }; for (const e of events) c[e.kind]++; return c; }
// the four counts of a day made of three runs (any may be missing): { close, finished, late, noisy }
export function dayCounts(runs) { let covered = 0, depot = 0; const c = { close: 0, late: 0, noisy: 0 };
  for (const r of runs) { if (!r) continue; const seen = r.events.filter((e) => e.min <= r.clock); for (const e of seen) { if (e.kind === 'depot') depot++; else c[e.kind]++; } covered += r.clock - PART_CLOCK[r.part][0]; }
  return { close: c.close, finished: journeys(covered, depot), late: c.late, noisy: c.noisy }; }
export const MARKS = {
  close: (n) => (n === 0 ? 'g' : n <= 2 ? 'f' : 'p'),
  finished: (n) => (n >= 30 ? 'g' : n >= 27 ? 'f' : 'p'),
  late: (n) => (n <= 1 ? 'g' : n <= 4 ? 'f' : 'p'),
  noisy: (n) => (n === 0 ? 'g' : n <= 2 ? 'f' : 'p'),
};
// the words of the counts in the band, and of the sentences on the day board (a count of 1 takes the singular; see QUESTIONS.md)
export const COUNT_LABEL = { close: (n) => `Close calls: ${n}`, finished: (n) => `Journeys finished: ${n} of 30`, late: (n) => `Late flights: ${n}`, noisy: (n) => `Noisy moments: ${n}` };
export const COUNT_SENTENCE = {
  close: (n) => (n === 0 ? 'There were no close calls.' : n === 1 ? 'There was 1 close call.' : `There were ${n} close calls.`),
  finished: (n) => `${n} of 30 journeys were finished.`,
  late: (n) => (n === 0 ? 'No flight was late.' : n === 1 ? '1 flight was late.' : `${n} flights were late.`),
  noisy: (n) => (n === 0 ? 'It was never too loud.' : n === 1 ? 'It was too loud 1 time.' : `It was too loud ${n} times.`),
};
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
// what a list of events brought, as one short phrase: "2 noisy moments, 3 late flights"
export function brought(events) { const c = countOf(events), parts = [];
  if (c.close) parts.push(plural(c.close, 'close call', 'close calls')); if (c.noisy) parts.push(plural(c.noisy, 'noisy moment', 'noisy moments')); if (c.late) parts.push(plural(c.late, 'late flight', 'late flights')); if (c.depot) parts.push(plural(c.depot, 'journey not finished', 'journeys not finished'));
  return parts.join(', '); }
export const lastTime = (events) => { const b = brought(events); return b ? `Last time: ${b}.` : 'Last time: nothing went wrong.'; };
export const ORD = ['First', 'Second', 'Third', 'Fourth', 'Fifth', 'Sixth', 'Seventh', 'Eighth', 'Ninth', 'Tenth', 'Eleventh', 'Twelfth', 'Thirteenth', 'Fourteenth', 'Fifteenth', 'Sixteenth', 'Seventeenth', 'Eighteenth', 'Nineteenth', 'Twentieth'];
export const ordinal = (i) => ORD[i] || `${i + 1}th`;
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);
// one line about a run: "Second afternoon. Wind: fly slowly and leave a bigger gap. Closed pad: wait in the air above it. 2 noisy moments, 3 late flights."
export function runLine(run) { const rules = PART_CARDS[run.part].map((c) => `${CARDS[c].short}: ${lower(choiceWords(c, run.rules[c]))}.`).join(' '), b = brought(run.events);
  return `${ordinal(run.i)} ${run.part}. ${rules} ${b ? `${b.charAt(0).toUpperCase()}${b.slice(1)}.` : 'Nothing went wrong.'}`; }
// what Florence says when a part ends
export function partEndWords(run) { const n = run.events.length, out = [n === 0 ? `A calm ${run.part}. Your rules were ready for everything.` : `The ${run.part} brought ${n} ${n === 1 ? 'thing' : 'things'} that went wrong. Click a pin to see what happened.`];
  if (PART_CARDS[run.part].some((c) => run.rules[c] === 'none')) out.push('The autopilot had no rule for that, so it did the simplest thing. You can give it a rule.');
  return out; }
// the fleet field of the record
export function fleetField(R, pads, runs, first, last) { return { rush: R.rush, wind: R.wind, pad: R.pad, sensor: R.sensor, runs, first, last,
  rules: { zones: { ...R.zones }, extra: R.extra, gap: R.gap, heights: R.heights }, way: R.way, pads: [...pads] }; }
