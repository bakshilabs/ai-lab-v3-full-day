// Rocket Base: the wind on launch morning and the decision of T-Minus 60 (levels/5-t-minus-60/BRIEF.md, "The numbers"). No three.js here.
// Wind is in kilometres an hour, as the balloons report it, at three heights.
//   READINGS                 the balloon readings: the first at 05:42, then one after each wait, and the next morning after a No-Go
//   morning()                one launch morning: .decide('go' | 'wait' | 'nogo') gives { outcome, reading, time } where outcome is
//                            'stopped' (the fail-safe stopped the clock at T-minus 10), 'waiting', 'nextMorning' or 'launch'; .path lists every decision
//   tickChecklist(reading)   Tick's twelve lines: true when all pass. Only one line is about wind, and it is about the ground wind
//   covers(decision, high, evidence)   whether a piece of evidence covers a decision at a given high wind
export const TESTED_TO = 50, GROUND_LIMIT = 20;
export const READINGS = [{ time: '05:42', ground: 5, middle: 40, high: 95 }, { time: '06:02', ground: 5, middle: 30, high: 60 }, { time: '06:22', ground: 5, middle: 20, high: 35 }];
export const NEXT_MORNING = { time: '05:42', ground: 5, middle: 15, high: 30, nextMorning: true };
export const tickChecklist = (r) => r.ground < GROUND_LIMIT;
const addMin = (t, m) => { const [h, mm] = t.split(':').map(Number), x = h * 60 + mm + m; return `${String(Math.floor(x / 60)).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`; };
export function morning() { let i = 0, nextDay = false; const M = { path: [], reading: () => (nextDay ? NEXT_MORNING : READINGS[i]),
    decide(d) { const r = M.reading(); let outcome;
      if (d === 'go') outcome = r.high > TESTED_TO ? 'stopped' : 'launch';     // after Abort Drill the balloon reading is wired into the fail-safe
      else if (d === 'wait') { if (!nextDay) i = Math.min(READINGS.length - 1, i + 1); outcome = 'waiting'; }
      else { nextDay = true; outcome = 'nextMorning'; }
      const step = { decision: d, high: r.high, outcome, reading: M.reading(), time: outcome === 'launch' ? addMin(r.time, 2) : M.reading().time, nextMorning: nextDay }; M.path.push(step); return step; } };
  return M; }
// the evidence that can be pinned: 'balloon', 'shake' (the Shake Test card), 'engine', 'nav', 'drill', 'tick' (the checklist), 'forecast'
export const EVIDENCE = ['balloon', 'shake', 'engine', 'nav', 'drill', 'tick', 'forecast'];
export function covers(decision, high, evidence) { if (!['balloon', 'shake'].includes(evidence)) return false;
  if (decision === 'go') return high <= TESTED_TO; return high > TESTED_TO; }
