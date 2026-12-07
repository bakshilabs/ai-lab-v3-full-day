// The sums of Battery Boss (BRIEF.md, "The numbers"), as plain data and one rule, with no three.js in it, so that a plain Node script can check
// them (check-sums.mjs). Everything on the page that shows a level, a spark or a puff reads it from runDay() here and nowhere else.
// The day has eight parts of three hours. In each part the jars change by what sun and wind fill, less what the city empties, less the job hung
// under that part. Above 10 the jars stay at 10 and the rest is wasted; below 0 they stay at 0 and the Old Engine makes what is missing.
export const PARTS = 8, CAP = 10, START = 2;
export const FILL = [4, 4, 3, 7, 8, 5, 2, 3];          // the Forecaster's guess: sun and wind fill
export const EMPTY = [1, 1, 6, 2, 2, 4, 8, 2];         // the Forecaster's guess: the city empties, without the three big jobs
export const REAL_EMPTY = [1, 1, 6, 2, 2, 4, 10, 2];   // the real day: the evening is colder, and the city empties 10, not 8
export const NOT_SURE = 6;                            // the evening, 18:00 to 21:00, is the part the Forecaster is not sure about
export const BAND = { close: [8, 10], loose: [7, 10] }; // the soft band on the evening card, by demand.fit
export const JOBS = ['trams', 'glasshouses', 'water'];
export const SIZE = { trams: 4, glasshouses: 4, water: 2 };
export const START_HOOKS = { trams: 6, glasshouses: 7, water: 2 };   // where the city has always done these jobs
export const HOURS = (i) => `${i * 3}:00 to ${i * 3 + 3}:00`;
export const AT = (i) => `${i * 3}:00`;

// hooks: { trams, glasshouses, water } -> the part each job is hung under. empty: the city's use without the jobs (EMPTY or REAL_EMPTY)
export function runDay(hooks, empty = EMPTY) {
  const level = [], wasted = [], engine = []; let j = START;
  for (let i = 0; i < PARTS; i++) {
    let job = 0; for (const k of JOBS) if (hooks[k] === i) job += SIZE[k];
    let v = j + FILL[i] - empty[i] - job, w = 0, e = 0;
    if (v > CAP) { w = v - CAP; v = CAP; }
    if (v < 0) { e = -v; v = 0; }
    level.push(v); wasted.push(w); engine.push(e); j = v;
  }
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  return { level, wasted, engine, totalWasted: sum(wasted), totalEngine: sum(engine), end: j };
}
export const guessDay = (hooks) => runDay(hooks, EMPTY);
export const realDay = (hooks) => runDay(hooks, REAL_EMPTY);
