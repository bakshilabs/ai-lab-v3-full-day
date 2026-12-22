// Crew Combo without pictures (levels/5-crew-combo/BRIEF.md, "The numbers"). Minutes are minutes on the orbit clock.
export const ORBIT = 90, SUNSET = 60, JOBS = ['A', 'B', 'C', 'D', 'E', 'F'], LANES = ['astronauts', 'robots', 'florence'];
export const TIMES = { astronauts: { A: 70, B: 50, C: 60, D: 90, E: 25, F: 30 }, robots: { A: 20, B: 10, C: 'stop', D: 90, E: 'stop', F: 1 }, florence: { A: 'hands', B: 'hands', C: 5, D: 90, E: 'hands', F: 'hands' } };
export const accepts = (lane, job) => TIMES[lane][job] !== 'hands';
export const BEST = { astronauts: ['E', 'F'], robots: ['A', 'B'], florence: ['C', 'D'] };
// plan = { astronauts: [jobs in order], robots: [...], florence: [...] }
export function run(plan) { const bars = [], stops = []; const free = {};
  for (const lane of LANES) { let t = 0, last = 0; for (const job of plan[lane] || []) { const m = TIMES[lane][job]; if (m === 'hands') { bars.push({ lane, job, refused: true, finished: false }); continue; }
      if (m === 'stop') { stops.push({ lane, job, at: lane === 'florence' ? 0 : t }); bars.push({ lane, job, from: t, to: t, stopped: true, finished: false }); continue; }
      const from = lane === 'florence' ? 0 : t, to = from + m, looked = !(lane === 'robots' && job === 'F'); bars.push({ lane, job, from, to, hatched: !looked, finished: looked && to <= ORBIT }); if (lane !== 'florence') t = to; last = Math.max(last, to); }
    free[lane] = last; }
  const finished = bars.filter((b) => b.finished).map((b) => b.job).sort(); return { bars, stops, finished, count: finished.length, stopped: stops.length, free, idle: Object.fromEntries(LANES.map((l) => [l, Math.max(0, ORBIT - free[l])])) }; }
// the record's form, { A: 'robots', ... }, in the order of the cards
export const fromRecord = (p) => { const plan = { astronauts: [], robots: [], florence: [] }; for (const j of JOBS) if (p && plan[p[j]]) plan[p[j]].push(j); return plan; };
