// The child's own shift, read from the record powercity.v1 (DIRECTION.md section 8), with the values the brief gives where a part is missing.
// Pure rules with no three.js and no page, so that a plain Node script (check-shift.mjs) can try it with a filled record and an empty one.
// The closing reads colour (the opening), battery (level 3: the kept plan, for the cold evening) and night (level 5: the kept night, for the
// stadium, the gauge and the Old Engine). It writes nothing but done (level.js).
export const COLOURS = { mint: '#5fe3b0', sky: '#6cc8ff', violet: '#b79bff' };

// Level 3's numbers, copied from levels/3-battery-boss/sums.js so that this level can be played alone (do not change them here without changing them there)
const START = 2, CAP = 10, FILL = [4, 4, 3, 7, 8, 5, 2, 3], EMPTY = [1, 1, 6, 2, 2, 4, 8, 2], REAL_EMPTY = [1, 1, 6, 2, 2, 4, 10, 2], SIZE = { trams: 4, glasshouses: 4, water: 2 }, JOBS = ['trams', 'glasshouses', 'water'];
export function runDay(hooks, empty) { const level = []; let j = START;
  for (let i = 0; i < 8; i++) { let job = 0; for (const k of JOBS) if (hooks[k] === i) job += SIZE[k]; let v = j + FILL[i] - empty[i] - job; v = Math.max(0, Math.min(CAP, v)); level.push(v); j = v; }
  return level; }
// (QUIZ-RETHINK.md, programmer's list item 3) the same day with what the Old Engine made in each part: below 0 the jars stay at 0 and the Old Engine
// makes what is missing. The rule of levels/3-battery-boss/sums.js, runDay, and it gives the same levels as runDay above
export function runDayEngine(hooks, empty) { const level = [], engine = []; let j = START;
  for (let i = 0; i < 8; i++) { let job = 0; for (const k of JOBS) if (hooks[k] === i) job += SIZE[k]; let v = j + FILL[i] - empty[i] - job, e = 0;
    if (v > CAP) v = CAP; if (v < 0) { e = -v; v = 0; } level.push(v); engine.push(e); j = v; }
  return { level, engine }; }
export const REAL_EMPTY_DAY = REAL_EMPTY;
// the plan that level 3's brief keeps on its sample path (trams at 9:00, glasshouses at 12:00, water at 21:00), used when level 3 has not been played
export const DEFAULT_JOBS = { trams: 3, glasshouses: 4, water: 7 };
// level 5's good night from its brief: everything that can wait waits at 23:00 and 1:00 (the stadium too), the trams charge at 3:00, no Old Engine.
// The jars at the end of each part are 7, 5, 3, 0 and 0.
export const GOOD_NIGHT = { waits: [{ trams: true, glasshouses: true, wheel: true, stadium: true }, { trams: true, glasshouses: true, wheel: true }, { glasshouses: true, wheel: true }], engine: [false, false, false], jars: [7, 5, 3, 0, 0] };

const isObj = (o) => o && typeof o === 'object' && !Array.isArray(o);
const whole = (v, d) => (Number.isFinite(+v) && v !== null && v !== '' ? Math.max(0, Math.min(10, Math.round(+v))) : d);
const okJobs = (j) => isObj(j) && JOBS.every((k) => Number.isInteger(j[k]) && j[k] >= 0 && j[k] < 8);
const sameJobs = (a, b) => JOBS.every((k) => a[k] === b[k]);
const okLevels = (a) => Array.isArray(a) && a.length === 8 && a.every((v) => Number.isFinite(+v));

export function readShift(rec) {
  const r = isObj(rec) ? rec : {}, from = {};
  const name = typeof r.colour === 'string' ? r.colour : 'mint', colour = COLOURS[name] || (/^#[0-9a-f]{6}$/i.test(name) ? name : COLOURS.mint); from.colour = typeof r.colour === 'string' ? 'record' : 'default';
  // level 3: the evening of the kept plan, colder than the best guess
  const b = isObj(r.battery) ? r.battery : null; let jobs = DEFAULT_JOBS; from.battery = 'default';
  if (b && okJobs(b.jobs)) { jobs = b.jobs; from.battery = 'record'; }
  const kept = b && Array.isArray(b.tries) ? b.tries.filter((t) => isObj(t) && okJobs(t.jobs) && sameJobs(t.jobs, jobs)).pop() : null;
  const real = kept && okLevels(kept.real) ? kept.real.map((v) => whole(v, 0)) : runDay(jobs, REAL_EMPTY);
  const guess = kept && okLevels(kept.guess) ? kept.guess.map((v) => whole(v, 0)) : runDay(jobs, EMPTY);
  const evening = { from: real[5], to: real[6], guess: guess[6], jobs: { ...jobs } };
  // level 5: the kept night. The keeping writes waits, engine and engineUsed at the top and the jars in the kept try
  const n = isObj(r.night) ? r.night : null; from.night = n ? 'record' : 'default';
  const tries = n && Array.isArray(n.tries) ? n.tries.filter(isObj) : [], keptN = n && Number.isInteger(n.kept) && tries[n.kept] ? tries[n.kept] : tries[tries.length - 1] || null;
  const waits = n && Array.isArray(n.waits) ? n.waits : keptN && Array.isArray(keptN.waits) ? keptN.waits : n ? [] : GOOD_NIGHT.waits;
  const jars = n && Array.isArray(n.jars) ? n.jars : keptN && Array.isArray(keptN.jars) ? keptN.jars : n ? null : GOOD_NIGHT.jars;
  const engineList = n && Array.isArray(n.engine) ? n.engine : keptN && Array.isArray(keptN.engine) ? keptN.engine : [];
  const engineUsed = n ? (typeof n.engineUsed === 'boolean' ? n.engineUsed : engineList.some(Boolean) || (keptN && keptN.engineParts > 0) || false) : false;
  // the jars that were really there at 1:00, when the gauge stuck at 10: the jars at the end of the 23:00 part
  const gaugeTrue = whole(jars && jars[1], GOOD_NIGHT.jars[1]);
  const stadiumWaited = !!(isObj(waits[0]) && waits[0].stadium);
  // (QUIZ-RETHINK.md, question 3) what waited in the 23:00 part: the first of the kept night's three parts (23:00, 1:00 and 3:00)
  const waitedAt23 = isObj(waits[0]) ? Object.keys(waits[0]).filter((k) => waits[0][k]) : [];
  return { colour, colourName: COLOURS[name] ? name : 'mint', evening, gaugeTrue, stadiumWaited, engineUsed, waitedAt23, from };
}
