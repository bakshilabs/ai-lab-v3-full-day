// Mars Base: the Chain, its five stages, the two chases of level 4 and the night of level 6. Plain code, no drawing.
// A stage's look inside is { in, out }: each is a list of { what, value, shows }, where `what` names the thing whose picture is drawn (chain.js knows them all). `fault` is the truth and is never shown by itself.
export const STAGES = ['sensor', 'data', 'brain', 'decision', 'action'], SYSTEMS = ['heat', 'water', 'air'];
const p = (what, value) => ({ what, value });

// ---- the first case: the lights at supper ----
export const CASE1 = {
  sensor: { in: [p('room-people', 4)], out: [p('sensor-footprint', true)], fault: false },
  data: { in: [p('pipe-end-sensor', true)], out: [p('pipe-end-keeper', false)], fault: true },      // two pipes are crossed under the floor, the Common Room's and the Storeroom's
  brain: { in: [p('pipe-end-keeper', false)], out: [p('answer-empty')], fault: false },
  decision: { in: [p('answer-empty')], out: [p('card-lights-off')], fault: false },
  action: { in: [p('card-lights-off')], out: [p('scoot-switch', false)], fault: false },
};
// what changing a part does: common and store are the lights (on, off or 'by turns'), and undo says that "Put it back" is offered
export function change1(stage) { const now = { common: false, store: true, chordStops: 0, undo: false, repaired: false, minutes: 10 };
  return { ...now, ...({ sensor: { sees: 'movement' }, data: { common: true, store: false, repaired: true }, brain: { common: 'by turns', store: 'by turns', undo: true, worse: true }, decision: { chordStops: 5 }, action: { common: true, heldBy: 'emeka', undo: true } }[stage]) }; }

// ---- the second case: Gerald's watering. state: { probe: 'rim' | 'soil', line } ----
export const CASE2_START = { probe: 'rim', line: 9 };
const soil = (s) => (s.probe === 'soil' ? 8 : 1), thirsty = (s) => soil(s) < s.line;
export function case2(s = CASE2_START) { const v = soil(s), t = thirsty(s) ? 'answer-thirsty' : 'answer-not-thirsty', c = thirsty(s) ? 'card-water-gerald' : 'card-nothing';
  return { sensor: { in: [p('pot-soaking', s.probe)], out: [p('sensor-leaf', v)], fault: s.probe === 'rim' }, data: { in: [p('pipe-end-sensor', v)], out: [p('pipe-end-keeper', v)], fault: false },
    brain: { in: [p('pipe-end-keeper', v)], out: [p(t)], line: s.line, fault: s.line > 4 || s.line < 2, looksHealthy: v === 1 }, decision: { in: [p(t)], out: [p(c)], fault: false }, action: { in: [p(c)], out: [p(thirsty(s) ? 'scoot-pouring' : 'scoot-still')], fault: false } }; }
// what is seen after a repair: the pot dries by one each day and Scoot waters it to 8 whenever it is under the line
export function watering(s) { if (s.probe === 'rim') return { result: 'still', why: 'the sensor still shows 1' }; let v = 8, days = 0, low = 8; while (v >= s.line && v > 0) { v--; days++; low = Math.min(low, v); }
  return { days, low, result: s.line > 8 ? 'still' : low <= 0 ? 'dry' : days < 5 ? 'often' : 'right' }; }

// ---- the night of level 6: one sensor outside tells three brains that there is no power ----
export const NIGHT = { start: 8, fall: 30, easy: 45, repair: 20, battery: 7, clock: 130, perMinute: 6 };
const READ = { heat: 14, water: 6, air: 8 };
export function nightLook(system, stage) { if (system === 'power') return stage === 'sensor' ? { in: [p('dusty-glass')], out: [p('sensor-star', 0)], fault: true } : { in: [p('pipe-end-sensor', 0)], out: [p('pipe-end-keeper', 0)], fault: false };
  const v = READ[system], save = p('card-save-power'); return { sensor: { in: [p(`room-${system}`, v)], out: [p(`sensor-${system}`, v)] }, data: { in: [p('pipe-end-sensor', v)], out: [p('pipe-end-keeper', v)] }, brain: { in: [p('pipe-end-keeper', v), p('power', 0)], out: [p('answer-save-power')] }, decision: { in: [p('answer-save-power')], out: [save] }, action: { in: [save], out: [p(`machine-slow-${system}`)] } }[stage]; }
// night(actions, { easy }): actions are { at, do: 'brain', system } | { at, do: 'keeper' } | { at, do: 'part' } | { at, do: 'battery' } | { at, do: 'clean' }, `at` in seconds of the running clock.
// at(second) gives { heat, water, air } at that second; lost is the second at which a gauge reached 0 (or null), and won is the second at which the glass was clean
export function night(actions = [], o = {}) { const fall = o.easy ? NIGHT.easy : NIGHT.fall, steps = []; const g = { heat: NIGHT.start, water: NIGHT.start, air: NIGHT.start }; let lost = null, lostBy = null, won = null; const lowest = { ...g }, last = 1200; steps.push({ ...g });
  for (let t = 1; t <= last && lost === null && won === null; t++) { if (t % fall === 0) for (const k in g) g[k]--;
    for (const a of actions) if (Math.ceil(a.at) === t || (t === 1 && a.at <= 0)) { if (a.do === 'brain') g[a.system] -= 2; if (a.do === 'keeper') for (const k in g) g[k]--; if (a.do === 'clean') won = a.at; }
    for (const k in g) { g[k] = Math.max(0, g[k]); lowest[k] = Math.min(lowest[k], g[k]); if (g[k] <= 0 && lost === null) { lost = t; lostBy = k; } } if (lost !== null) won = null; steps.push({ ...g }); }
  const back = (v, s) => Math.min(10, v + Math.floor(s / 1.5));   // after the repair the gauges climb back one figure at a time while the base recovers
  return { lost, lostBy, won, lowest, seconds: won ?? lost, wasted: actions.filter((a) => a.do !== 'clean' && a.do !== 'battery').length, at(t) { const i = Math.max(0, Math.floor(t)); if (i < steps.length) return { ...steps[i] }; const e = steps[steps.length - 1]; return won === null ? { ...e } : Object.fromEntries(Object.entries(e).map(([k, v]) => [k, back(v, t - won)])); } }; }
// how long each repair takes, and what it does. Reading the battery's glass tube costs nothing but the seconds it takes
export const nightCost = (place) => ({ brain: { seconds: 20, own: 2, undo: true }, decision: { seconds: 5, all: 1 }, battery: { seconds: 0, reads: 7 }, 'power.sensor': { seconds: 0, repair: true } }[place] || { seconds: 20 });
// the power sensor's figure climbs in whole steps as the glass clears: share is from 0 to 1. Six clicks clear it too
export const glassFigure = (share) => Math.min(NIGHT.battery, Math.floor(share * NIGHT.battery + 1e-6));
export const nightClock = (t) => NIGHT.clock + Math.floor(t / NIGHT.perMinute);   // minutes since midnight, for clock()
