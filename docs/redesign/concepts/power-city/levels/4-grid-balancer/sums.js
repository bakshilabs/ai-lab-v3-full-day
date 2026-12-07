// The numbers of Grid Balancer (BRIEF.md, "The evening, in numbers"), with no three.js and no page, so that a plain Node script can check them.
// Everything is counted in jars of light. An hour of the evening lasts 12 seconds; changes come at the start of each hour and take 2 seconds to arrive.
export const HOUR_S = 12, RAMP_S = 2, HOURS = 6, FIRST_HOUR = 17, LEVEL_S = 8, JARS_START = 2, JARS_MAX = 10;
export const THINGS = { wheel: 1, signs: 1, lamps: 2 };          // what each of the three things uses while it is on
export const TAP = { rest: [0, 0], fill: [0, 2], pour: [2, 0] };  // [added to Made, added to Used]; fill puts 2 jars an hour in, pour takes 2 out
export const PLANTS_NEED = 3;
// the two evenings: what the sun and wind make, what cannot wait uses, the Forecaster's guess of what is made, and its "not sure" hour
export const EVENINGS = {
  first: { made: [8, 6, 4, 4, 5, 6], used: [4, 5, 6, 6, 5, 3], guess: [8, 6, 4, 6, 5, 6], notSure: 3 },
  parade: { made: [7, 6, 5, 7, 5, 6], used: [4, 5, 6, 8, 7, 3], guess: [7, 6, 5, 7, 5, 6], notSure: 3 },
};
export const hourName = (i) => `${FIRST_HOUR + i}:00`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// what the sun and wind make, and what cannot wait uses, t seconds into the run (before the clock starts, t is 0)
export function base(ev, t) { const E = EVENINGS[ev], i = clamp(Math.floor(t / HOUR_S), 0, HOURS - 1), into = t - i * HOUR_S;
  const k = i === 0 ? 1 : clamp(into / RAMP_S, 0, 1), mix = (a) => (i === 0 ? a[0] : a[i - 1] + (a[i] - a[i - 1]) * k);
  return { hour: i, made: mix(E.made), used: mix(E.used) }; }
// Made and Used with the child's things and tap
export function sides(ev, t, things, tap) { const b = base(ev, t); let used = b.used, made = b.made;
  for (const [n, on] of Object.entries(things)) if (on) used += THINGS[n]; made += TAP[tap][0]; used += TAP[tap][1]; return { hour: b.hour, made, used, diff: made - used }; }
export const isLevel = (diff) => Math.abs(diff) <= 1 + 1e-6;
// the pale balance on a ribbon card: how it would tilt at that hour if nothing were changed (things off, tap at rest)
export const cardTilt = (ev, i) => EVENINGS[ev].guess[i] - EVENINGS[ev].used[i];
// A whole evening played by a list of timed actions [[t, 'lamps' | 'wheel' | 'signs' | 'rest' | 'fill' | 'pour'], ...], in steps of dt.
// It gives the hours level, the hours of glasshouse lamps, the jars at the end and the line of 72 points (Made minus Used at each second).
// The level itself uses the same step (step() below), so the two cannot disagree.
export function newRun(ev) { return { ev, t: 0, things: { wheel: false, signs: false, lamps: false }, tap: 'rest', jars: JARS_START, levelS: new Array(HOURS).fill(0), lampS: new Array(HOURS).fill(0), wasted: 0, line: [], acc: 0, accN: 0, clunk: null, diff: 0 }; }
export function step(R, dt) { if (R.t >= HOURS * HOUR_S) return R; const s0 = sides(R.ev, R.t, R.things, R.tap), i = s0.hour; R.diff = s0.diff;
  if (isLevel(s0.diff)) R.levelS[i] += dt; if (R.things.lamps) R.lampS[i] += dt; if (s0.diff >= 2) R.wasted += s0.diff * dt / HOUR_S;
  if (R.tap === 'fill') { R.jars += 2 * dt / HOUR_S; if (R.jars >= JARS_MAX) { R.jars = JARS_MAX; R.tap = 'rest'; R.clunk = 'full'; } }
  if (R.tap === 'pour') { R.jars -= 2 * dt / HOUR_S; if (R.jars <= 0) { R.jars = 0; R.tap = 'rest'; R.clunk = 'empty'; } }
  const sec = Math.floor(R.t); R.acc += s0.diff * dt; R.accN += dt; R.t += dt; if (Math.floor(R.t) > sec || R.t >= HOURS * HOUR_S) { if (R.line.length < HOURS * HOUR_S) R.line.push(+(R.acc / Math.max(1e-6, R.accN)).toFixed(2)); R.acc = 0; R.accN = 0; }
  return R; }
export const levelHours = (R) => R.levelS.filter((s) => s >= LEVEL_S - 1e-6).length;
export const lampHours = (R) => R.lampS.filter((s) => s >= LEVEL_S - 1e-6).length;
export function play(ev, actions, dt = 1 / 60) { const R = newRun(ev); const todo = actions.slice().sort((a, b) => a[0] - b[0]);
  while (R.t < HOURS * HOUR_S - 1e-9) { while (todo.length && todo[0][0] <= R.t + 1e-9) { const [, a] = todo.shift(); if (a in THINGS) R.things[a] = !R.things[a]; else R.tap = a; } step(R, dt); }
  return { level: levelHours(R), lamps: lampHours(R), jars: +R.jars.toFixed(2), wasted: Math.floor(R.wasted + 1e-6), line: R.line }; }
