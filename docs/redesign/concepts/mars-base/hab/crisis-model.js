// Mars Base: the storm of level 5 (levels/5-life-support-crisis/BRIEF.md). Plain code, no drawing: every gauge's figure at any second is worked out from a list of the child's actions.
//   storm({ set, response, actions, easy })   actions, `at` in seconds of the running clock:
//       { at, open: [system, stage] }  the child opened a stage;   { at, flag: [system, stage] }  the child set the repair flag;   { at, line: [system, value] }  the child dragged the line;   { at, keeper: 'on' | 'off' }
//     gives back at(second) = { gauges, faults, busy, keeper, jogged }, lost, lostBy, survived, seconds, lowest, repairs, wrong, blind, evidence, marks
//   film(response)      the six-second film on the little base: how it ends;   look(run, second, system, stage)   the two panes of a stage
export const SETS = {
  A: { air: { stage: 'sensor', kind: 'dust', truth: 4, sensor: 9 }, heat: { stage: 'data', kind: 'turned', truth: 11, sensor: 11 }, water: { stage: 'brain', kind: 'line', truth: 6, sensor: 6, line: 9, good: [3, 5] } },
  B: { air: { stage: 'data', kind: 'turned', truth: 4, sensor: 4, to: 'heat' }, heat: { stage: 'brain', kind: 'line', truth: 11, sensor: 11, line: 8, good: [18, 20] }, water: { stage: 'sensor', kind: 'stuck', truth: 3, sensor: 6 } },
  C: { air: { stage: 'brain', kind: 'line', truth: 4, sensor: 4, line: 2, good: [6, 8] }, heat: { stage: 'sensor', kind: 'stuck', truth: 11, sensor: 21 }, water: { stage: 'data', kind: 'coil', truth: 8, sensor: 8 } },
};
export const RESPONSES = { trace: { start: 10, fall: 30, repair: 15, walk: 0, keeper: true }, common: { start: 9, fall: 45, repair: 25, walk: 30, keeper: true }, hand: { start: 10, fall: 30, repair: 15, walk: 0, keeper: false } };
export const NEXT_LINE = { air: 'heat', heat: 'water', water: 'air' }, KNOCK = 2, RISE = 10, EASY = 45, WARN = 2, HOLD_AFTER = 10, CLOCK = 900, PER_MINUTE = 6;
const SYS = ['air', 'heat', 'water'];
export function storm({ set = 'A', response = 'trace', actions = [], easy = false, last = 1500 } = {}) { const S = SETS[set], R = RESPONSES[response], fall = easy ? Math.max(EASY, R.fall) : R.fall;
  const g = {}, faults = {}, jogged = {}, busy = {}, mendedAt = {}, lowest = {}, opened = new Set(), repairs = [], steps = [], knocks = []; let keeper = R.keeper, holdFrom = keeper ? Infinity : 0, lost = null, lostBy = null, seconds = null, wrong = 0, blind = 0;
  for (const k of SYS) { g[k] = lowest[k] = R.start; faults[k] = new Set([S[k].stage]); jogged[k] = false; busy[k] = null; mendedAt[k] = null; }
  const mend = (k, stage, t) => { faults[k].delete(stage); if (!faults[k].size) mendedAt[k] = t; };
  const snap = () => steps.push({ gauges: { ...g }, faults: Object.fromEntries(SYS.map((k) => [k, [...faults[k]]])), busy: Object.fromEntries(SYS.map((k) => [k, busy[k] ? { ...busy[k] } : null])), keeper, jogged: { ...jogged } });
  const act = (a, t) => { if (a.open) opened.add(a.open.join('.'));
    if (a.keeper === 'on' && !keeper) { keeper = true; holdFrom = Infinity; } if (a.keeper === 'off' && keeper && SYS.every((k) => !busy[k])) { keeper = false; holdFrom = t + HOLD_AFTER; }
    if (a.flag && keeper && !busy[a.flag[0]]) { const [k, stage] = a.flag; busy[k] = { stage, at: a.at, done: t + R.repair, opened: opened.has(a.flag.join('.')) }; }   // one room has one repair at a time, and no hand is free while Keeper is off
    if (a.line) { const [k, v] = a.line, f = S[k]; if (lineFree[k]) { lines[k] = v; if (v >= f.good[0] && v <= f.good[1]) mend(k, 'brain', t); else if (!faults[k].has('brain')) { faults[k].add('brain'); mendedAt[k] = null; } } } };
  const lineFree = {}, lines = Object.fromEntries(SYS.filter((k) => S[k].kind === 'line').map((k) => [k, S[k].line]));
  for (const a of actions) if (a.at <= 0) act(a, 0); snap();
  for (let t = 1; t <= last && lost === null && seconds === null; t++) {
    for (const k of SYS) { const b = busy[k]; if (!b || b.done > t) continue; busy[k] = null; const right = faults[k].has(b.stage); repairs.push({ system: k, stage: b.stage, right, opened: b.opened, at: b.at });
      if (right) { if (!b.opened) blind++; if (b.stage === 'brain' && S[k].kind === 'line') lineFree[k] = true; else mend(k, b.stage, t); }
      else { wrong++; if (!b.opened) blind++; const n = NEXT_LINE[k]; g[n] = Math.max(0, g[n] - KNOCK); knocks.push({ from: k, to: n, at: t }); if (!jogged[n]) { jogged[n] = true; faults[n].add('action'); mendedAt[n] = null; } } }
    for (const a of actions) if (a.at > t - 1 && a.at <= t && a.at > 0) act(a, t);
    for (const k of SYS) { if (faults[k].size) { if (t % fall === 0 && t <= holdFrom) g[k]--; } else if ((t - mendedAt[k]) % RISE === 0 && t > mendedAt[k]) g[k] = Math.min(10, g[k] + 1);
      g[k] = Math.max(0, g[k]); lowest[k] = Math.min(lowest[k], g[k]); if (g[k] <= 0 && lost === null) { lost = t; lostBy = k; } }
    if (lost === null && SYS.every((k) => !faults[k].size && !busy[k])) seconds = t; snap(); }
  const survived = seconds !== null, both = SYS.filter((k) => g[k] <= 0), rightAll = repairs.every((r) => r.opened);
  return { set, response, survived, lost, lostBy, zero: both, seconds: seconds ?? lost, lowest, repairs, knocks, wrong, blind, lines, opened: [...opened], evidence: survived && !wrong && rightAll, warn: SYS.filter((k) => lowest[k] <= WARN),
    marks: { back: survived ? 'tick' : 'cross', healthy: wrong === 0 ? 'tick' : wrong === 1 ? 'dash' : 'cross', opened: rightAll ? 'tick' : 'dash' }, at(t) { return steps[Math.max(0, Math.min(steps.length - 1, Math.floor(t)))]; } }; }
export const stormClock = (t) => CLOCK + Math.floor(t / PER_MINUTE);       // minutes since midnight: 15:00 at the start, one minute for every 6 seconds
// how a room looks at a figure of its gauge: 0 well, 1 a hat, a yawn or a puddle, 2 a blanket, a second yawn or a bigger puddle
export const roomStep = (v) => (v <= 4 ? 2 : v <= 7 ? 1 : 0);
// the film on the little base supposes one flag every 70 seconds and none wasted, and the line is set at once
export function film(response) { const R = RESPONSES[response]; if (!R.keeper) return { gauges: { air: 10, heat: 10, water: 10 }, seconds: null, keeper: false };
  const plan = { A: ['sensor', 'data', 'brain'] }, actions = SYS.flatMap((k, i) => [{ at: 70 * (i + 1) - 1, open: [k, plan.A[i]] }, { at: 70 * (i + 1), flag: [k, plan.A[i]] }]); actions.push({ at: 210 + R.repair, line: ['water', 4] });
  const r = storm({ response, actions }); return { gauges: r.lowest, seconds: r.seconds + R.walk, keeper: true }; }

// ---- the look inside: { in, out } in the form of chain-model.js ----
const p = (what, value) => ({ what, value });
const right = (k, v, line) => (k === 'air' ? (v < line ? 'answer-stale' : 'answer-fresh') : k === 'heat' ? (v < line ? 'answer-cold' : 'answer-warm') : v < line ? 'answer-low' : 'answer-full');
const CARD = { 'answer-stale': 'card-air-up', 'answer-fresh': 'card-nothing', 'answer-cold': 'card-heater-on', 'answer-warm': 'card-nothing', 'answer-low': 'card-pump-on', 'answer-full': 'card-pump-stop', 'answer-none': 'card-nothing' };
const LINES = { air: 7, heat: 18, water: 4 }, MACHINE = { 'card-air-up': 'machine-air-fast', 'card-heater-on': 'machine-heat-on', 'card-pump-on': 'machine-water-on', 'card-pump-stop': 'machine-water-still', 'card-nothing': 'machine-still' };
export function look(run, t, k, stage) { const S = SETS[run.set][k], now = run.at(t), bad = (s) => now.faults[k].includes(s); const shown = bad('sensor') ? S.sensor : S.truth;
  const told = bad('data') ? (S.kind === 'coil' ? 5 : null) : shown, line = S.kind === 'line' ? (bad('brain') ? run.lines[k] >= S.good[0] && run.lines[k] <= S.good[1] ? S.line : run.lines[k] : run.lines[k]) : LINES[k], answer = told === null ? 'answer-none' : right(k, told, line), card = CARD[answer];
  if (!now.keeper && (stage === 'brain' || stage === 'decision')) return { in: [p('dark')], out: [p('dark')], dark: true };
  return { sensor: { in: [p(`room-${k}`, S.truth)], out: [p(`sensor-${k}`, shown)] }, data: { in: [p('pipe-end-sensor', shown)], out: [p('pipe-end-keeper', told)] }, brain: { in: [p('pipe-end-keeper', told)], out: [p(answer)], line }, decision: { in: [p(answer)], out: [p(card)] }, action: { in: [p(card)], out: [p(bad('action') ? 'machine-valve-shut' : MACHINE[card])], jogged: bad('action') } }[stage]; }
