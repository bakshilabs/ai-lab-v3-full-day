// Your Rule Book: the record and every sentence that is made from it. This file draws nothing and imports no three.js, so a plain
// Node script (sentences.mjs) can print every sentence for every value. Every word a child reads is a placeholder, word for word from BRIEF.md.
import { SITES, AREAS } from '../../district/layout.js';

export const KEY = 'skyroutes.v1';
export const COLOURS = ['orange', 'teal', 'pink', 'purple'];
const PATHS = ['none', 'narrow', 'wide', 'whole'];

// ---- the ready-made values of DIRECTION.md section 7 --------------------------------------------------------------------------------------
export const READY = {
  colour: 'orange',
  licence: { flights: 1, closeCalls: 1, lowOverPeople: 0, landing: 'gentle', path: [] },
  pads: [1, 3, 6],
  rules: { painted: [[4, 7], [10, 3], [11, 3], [10, 7], [11, 7]], zones: { school: true, lake: true, planes: true }, extra: 0, gap: 5, heights: 2 },
  way: { path: 'wide', minutes: 6, delayed: 7, byHand: true },
  fleet: { rush: 'groups', wind: 'slow', pad: 'next', sensor: 'land', runs: 6, first: { close: 8, finished: 30, late: 3, noisy: 3 }, last: { close: 0, finished: 30, late: 0, noisy: 0 },
    rules: { zones: { school: true, lake: true, planes: true }, extra: 0, gap: 5, heights: 2 }, way: 'wide', pads: [1, 3, 6] },
};

// The two records used for checking (?record=sample and ?record=poor). The sample is the ready-made record, with one change: the ready-made
// licence has an empty path, so the sample gives it the line of the Pilot Licence brief's sample flight, from the Depot to the Hill Top pad,
// so that the line of the first flight can be seen and clicked (QUESTIONS.md, 1).
const line = (pts, n) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(...[0, 1, 2].map((k) => pts[i][k] - pts[i - 1][k])));
  return Array.from({ length: n }, (_, m) => { const d = L[L.length - 1] * m / (n - 1); let i = 1; while (i < pts.length - 1 && L[i] < d) i++; const t = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [0, 1, 2].map((k) => Math.round(pts[i - 1][k] + (pts[i][k] - pts[i - 1][k]) * t)); }); };
export const SAMPLE = { ...READY, licence: { ...READY.licence, path: line([[39, 5, -9], [39, 14, -9], [20, 20, -9], [16, 30, -30], [-9, 32, -32], [-40, 20, -33], [-57, 14, -33], [-57, 9, -33]], 48) } };
// The poor record of the brief: pads 2, 5 and 8, nothing painted, gap 1, one height, no path, and no rule on all four surprise cards. The brief
// does not give its colour, its licence or its two days, so these are chosen to differ from the sample (QUESTIONS.md, 2): purple, no line of a
// first flight, and the two days as the Thirty in the Sky table gives them for these rules (15 close calls, 30 journeys, 4 late, 5 noisy).
const POORDAY = { close: 15, finished: 30, late: 4, noisy: 5 };
export const POOR = {
  colour: 'purple',
  licence: { flights: 3, closeCalls: 4, lowOverPeople: 2, landing: 'bumpy', path: [] },
  pads: [2, 5, 8],
  rules: { painted: [], zones: { school: false, lake: false, planes: false }, extra: 0, gap: 1, heights: 1 },
  way: { path: 'none', minutes: 14, delayed: 0, byHand: false },
  fleet: { rush: 'none', wind: 'none', pad: 'none', sensor: 'none', runs: 3, first: POORDAY, last: POORDAY,
    rules: { zones: { school: false, lake: false, planes: false }, extra: 0, gap: 1, heights: 1 }, way: 'none', pads: [2, 5, 8] },
};

// ---- reading the record: every field is checked, and a missing or malformed one takes its ready-made value ----------------------------------
const isInt = (v, a = 0, b = 1e9) => Number.isInteger(v) && v >= a && v <= b;
const isCell = (c) => Array.isArray(c) && c.length === 2 && isInt(c[0], 0, 13) && isInt(c[1], 1, 10);
const isZones = (z) => z && typeof z === 'object' && ['school', 'lake', 'planes'].every((k) => typeof z[k] === 'boolean');
const isPads = (p) => Array.isArray(p) && p.length === 3 && p.every((n) => isInt(n, 1, 8)) && new Set(p).size === 3;
const isDay = (d) => d && typeof d === 'object' && ['close', 'finished', 'late', 'noisy'].every((k) => isInt(d[k], 0, 999));
const check = {
  colour: (v) => COLOURS.includes(v),
  licence: (v) => v && typeof v === 'object' && isInt(v.closeCalls, 0, 999) && Array.isArray(v.path) && v.path.every((p) => Array.isArray(p) && p.length === 3 && p.every((q) => Number.isFinite(q))),
  pads: isPads,
  rules: (v) => v && typeof v === 'object' && Array.isArray(v.painted) && v.painted.every(isCell) && isZones(v.zones) && [1, 5, 20].includes(v.gap) && [1, 2].includes(v.heights),
  way: (v) => v && typeof v === 'object' && PATHS.includes(v.path),
  fleet: (v) => v && typeof v === 'object' && ['none', 'all', 'one', 'groups'].includes(v.rush) && ['none', 'fly', 'land', 'slow'].includes(v.wind) && ['none', 'wait', 'next', 'depot'].includes(v.pad) && ['none', 'fly', 'land', 'hover'].includes(v.sensor) && isDay(v.first) && isDay(v.last),
};
export function stored() { try { const r = JSON.parse(localStorage.getItem(KEY) || '{}'); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } }
// which: 'sample', 'poor', 'none' (no record at all, for checking the Mission Debrief) or anything else (the stored record)
export const raw = (which) => (which === 'sample' ? SAMPLE : which === 'poor' ? POOR : which === 'none' ? {} : stored());
// whether a field of a record is there and well formed, so that the Mission Debrief can tell a level that was not played (DEBRIEF-AND-QUIZ.md, section 3)
export const valid = (k, v) => !!check[k] && !!check[k](v);
export function readRecord(which) {
  const src = raw(which), out = {};
  for (const k of Object.keys(check)) out[k] = check[k](src[k]) ? src[k] : (k === 'fleet' ? null : READY[k]);
  // Without a fleet in the record, the ready-made fleet fills the rule book, but its copies of the rules, the path and the pads are left out,
  // so that the child's own rules, path and pads are used.
  if (!out.fleet) { const { rules, way, pads, ...rest } = READY.fleet; out.fleet = rest; }
  out.licence = { ...READY.licence, ...out.licence };
  return out;
}

// ---- what the closing uses: the copies in fleet where they are there, otherwise the earlier fields -----------------------------------------
const AREA_CELLS = new Set(Object.values(AREAS).flat().map(([i, j]) => `${i},${j}`));
export function effective(rec) {
  const f = rec.fleet || {}, pads = isPads(f.pads) ? f.pads : rec.pads, path = PATHS.includes(f.way) ? f.way : rec.way.path;
  let rules = rec.rules;
  if (f.rules && isZones(f.rules.zones) && [1, 5, 20].includes(f.rules.gap) && [1, 2].includes(f.rules.heights)) {
    // fleet.rules has no list of painted cells: its zones are whole areas, and its extra squares are taken from the earlier painting (QUESTIONS.md, 3)
    const painted = []; for (const [name, list] of Object.entries(AREAS)) if (f.rules.zones[name]) painted.push(...list);
    const extra = rec.rules.painted.filter(([i, j]) => !AREA_CELLS.has(`${i},${j}`)).slice(0, isInt(f.rules.extra) ? f.rules.extra : 0); painted.push(...extra);
    rules = { painted, zones: f.rules.zones, extra: extra.length, gap: f.rules.gap, heights: f.rules.heights };
  }
  return { colour: rec.colour, licence: rec.licence, pads, rules, path, fleet: f };
}

// ---- the sentences ---------------------------------------------------------------------------------------------------------------------------
// a site's name inside a sentence: "The meadow" reads "the meadow" there (QUESTIONS.md, 4)
export const siteName = (n) => { const s = SITES[n - 1].name; return s.startsWith('The ') ? 'the ' + s.slice(4) : s; };
const list = (a) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
const CLEAR = { none: 'no path', narrow: 'a narrow path', wide: 'a wide path', whole: 'the whole sky' };
const COLOUR_WORD = { orange: 'orange', teal: 'teal', pink: 'pink', purple: 'purple' };

// the signs of the night town
export const signs = {
  pad: (n) => `You put a landing pad here, at ${siteName(n)}.`,
  zone: (n) => `You closed ${n} squares of the sky to drones.`,
  flight: (n) => `You flew this way yourself, with ${n === 0 ? 'no close calls' : n === 1 ? '1 close call' : `${n} close calls`}.`,
  depot: (c) => `Your fleet is ${COLOUR_WORD[c]}.`,
  hospital: (p) => `For an emergency, the others clear ${CLEAR[p]}.`,
  tower: () => 'Thirty craft flew all day by your rules.',
};

// the nine numbered lines of the rule book
export function bookLines(e) {
  const z = e.rules.zones, on = [z.school && 'the school', z.lake && 'Heron Lake', z.planes && "the aeroplanes' way in"].filter(Boolean), f = e.fleet;
  return [
    `Drones land at ${list(e.pads.map(siteName))}.`,
    on.length ? `Drones do not fly over ${list(on)}.` : 'Drones may fly anywhere.',
    (e.rules.gap === 1 ? 'Drones keep a gap of 1 drone\'s length.' : `Drones keep a gap of ${e.rules.gap} drones' length.`),
    e.rules.heights === 2 ? 'Drones going out fly low, and drones coming back fly high.' : 'Every drone flies at the same height.',
    e.path === 'none' ? 'For an emergency drone, nobody moves aside.' : `For an emergency drone, the others clear ${CLEAR[e.path]}.`,
    f.rush === 'none' ? 'When lots of parcels come at once: no rule yet.' : `When lots of parcels come at once, ${{ groups: 'drones go out in small groups', all: 'every drone goes out at once', one: 'drones go out one at a time' }[f.rush]}.`,
    f.wind === 'none' ? 'When the wind is strong: no rule yet.' : `When the wind is strong, ${{ slow: 'drones fly slowly and leave a bigger gap', fly: 'drones keep flying as usual', land: 'every drone lands until the wind drops' }[f.wind]}.`,
    f.pad === 'none' ? 'When a pad is closed: no rule yet.' : `When a pad is closed, ${{ next: 'drones go to the next nearest pad', wait: 'drones wait in the air above it', depot: 'drones take the parcel back to the Depot' }[f.pad]}.`,
    f.sensor === 'none' ? "When a drone's sensor breaks: no rule yet." : `When a drone's sensor breaks, ${{ land: 'it lands on the nearest pad and calls for help', fly: 'it keeps flying', hover: 'it stops and stays in the air' }[f.sensor]}.`,
  ];
}
export const dayLines = (d) => [`Close calls: ${d.close}`, `Journeys finished: ${d.finished} of 30`, `Late flights: ${d.late}`, `Noisy moments: ${d.noisy}`];

// the five cards of "Who decides?", the box Florence's sentence names for each, and her sentences
export const CARDS = [
  { text: 'Where drones must not fly', box: 'people', say: 'In Sky Routes, you decided that. You painted the no-fly zones.' },
  { text: 'How big the gap between drones must be', box: 'people', say: 'In Sky Routes, you decided that. You set the gap.' },
  { text: 'What drones do when a pad is closed', box: 'people', say: 'In Sky Routes, you decided that. You gave the autopilot a rule for a closed pad.' },
  { text: 'Which way to turn to go round a tower', box: 'autopilot', say: 'In Sky Routes, the autopilot decided that. It found its own way round the towers, inside your rules.' },
  { text: 'When to slow down to keep the gap', box: 'autopilot', say: 'In Sky Routes, the autopilot decided that. It slowed each drone at the right moment to keep your gap.' },
];

// writes only this level's two fields, and leaves every other field as it is
export function write(fields) { try { const r = stored(); Object.assign(r, fields); localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { /* no storage: the level still plays */ } }
