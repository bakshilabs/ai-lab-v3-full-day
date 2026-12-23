// Station Expansion Day without pictures (levels/6-station-expansion-day/BRIEF.md, "The numbers"). It runs on its own clock, in minutes of the orbit clock.
export const ORBIT = 90, SUNSET = 60, SECONDS_A_MINUTE = 1.5, WAIT_NAMED = 5, GRIP_LOST = 2;
export const JOBS = { unload: 1, path: 2, jars: 3, carry: 4, latch: 5, bolt: 6, hose: 7, spill: 8 };
export const LANES = ['astronauts', 'robots', 'florence'];
export const TIMES = {
  unload: { astronauts: 70, robots: 20, florence: 'hands' }, path: { astronauts: 60, robots: 'stop', florence: 5 }, jars: { astronauts: 50, robots: 10, florence: 'hands' },
  carry: { astronauts: 'stop', robots: 25, florence: 'hands' }, latch: { astronauts: 25, robots: 'stop', florence: 'hands' }, bolt: { astronauts: 45, robots: 15, florence: 'hands' },
  hose: { astronauts: 15, robots: 'stop', florence: 'hands' }, spill: { astronauts: 10, robots: 'stop', florence: 'hands' } };
export const HOSE_DARK = TIMES.hose.astronauts, SPILL_AFTER = 12;   // the seventh crate comes out after 12 minutes of the robots' unloading
export const BEST = { unload: 'robots', path: 'florence', jars: 'robots', carry: 'robots', latch: 'astronauts', bolt: 'robots', hose: 'astronauts', spill: 'astronauts' };
export const night = (t) => (t % ORBIT) >= SUNSET;
export const secondsFor = (t) => (t >= ORBIT ? SECONDS_A_MINUTE / 2 : SECONDS_A_MINUTE);
export function day() { const D = { t: 0, jobs: {}, stops: 0, given: [], boltedAt: null, spillAt: null, done: false, log: [] };
  const J = (id, at) => { if (!D.jobs[id]) { D.jobs[id] = { id, arose: at, who: null, work: 0, need: null, state: 'waiting', waitFrom: at, order: 0 }; D.log.push([at, id, 'arises']); } }; let order = 0;
  for (const id of ['unload', 'path', 'jars']) J(id, 0);
  const isDone = (id) => D.jobs[id] && D.jobs[id].state === 'done', arise = () => { if (D.t >= 15 - 1e-9) { J('carry', D.t); J('latch', D.t); } if (isDone('carry') && isDone('latch')) J('bolt', D.t); if (isDone('bolt')) J('hose', D.t); };
  // give a job to a teammate. A job that needs hands is not accepted by Florence; a job that a teammate cannot do stops when that teammate comes to it
  D.give = (id, who) => { const j = D.jobs[id]; if (!j || j.state === 'done') return { accepted: false }; if (TIMES[id][who] === 'hands') return { accepted: false, hands: true }; if (j.who === who && j.state !== 'stopped') return { accepted: true };
    const kept = j.who === who ? j.work : (id === 'unload' && j.work ? j.work / TIMES.unload[j.who] * TIMES.unload[who] : 0); j.who = who; j.work = kept; j.state = 'waiting'; j.order = ++order; D.given.push([id, who]); return { accepted: true }; };
  // the grip on the Garden: the carrying needs one from the child at its start. A missed grip adds two minutes
  D.missGrip = () => { const j = D.jobs.carry; if (j) j.extra = (j.extra || 0) + GRIP_LOST; };
  const need = (j) => { if (j.id === 'hose') return j.dark == null ? ((j.dark = night(D.t)), j.dark ? HOSE_DARK : TIMES.hose.astronauts) : j.dark ? HOSE_DARK : TIMES.hose.astronauts; return TIMES[j.id][j.who] + (j.extra || 0); };
  const ready = (j) => !(j.id === 'carry' && !isDone('path')) && !(j.id === 'unload' && j.who === 'robots' && D.jobs.spill && !isDone('spill'));
  D.blocked = (id) => D.jobs[id] && !ready(D.jobs[id]);
  const STEP = 0.25; const tick = () => { arise(); const busy = {};
    for (const lane of LANES) { const q = Object.values(D.jobs).filter((j) => j.who === lane && (j.state === 'waiting' || j.state === 'working')).sort((a, b) => (b.state === 'working') - (a.state === 'working') || (b.id === 'unload' && b.work > 0) - (a.id === 'unload' && a.work > 0) || a.order - b.order);
      for (const j of q) { if (!ready(j)) { j.state = 'waiting'; if (j.id === 'unload') { busy[lane] = 1; } continue; }   // the robots wait at Swift's hatch while the spill is there
        if (lane !== 'florence' && busy[lane]) { continue; } if (TIMES[j.id][lane] === 'stop') { j.state = 'stopped'; j.waitFrom = D.t; D.stops++; D.log.push([D.t, j.id, 'stopped']); continue; }
        busy[lane] = 1; j.state = 'working'; j.need = need(j); j.work += STEP; } }
    D.t += STEP;
    for (const j of Object.values(D.jobs)) if (j.state === 'working') { if (j.work >= j.need - 1e-9) { j.state = 'done'; j.end = D.t; D.log.push([D.t, j.id, 'done']); if (j.id === 'bolt') D.boltedAt = D.t; }
      else if (j.id === 'unload' && j.who === 'robots' && !D.jobs.spill && !D.noSpill && j.work >= SPILL_AFTER - 1e-9) { D.stops++; D.spillAt = D.t; J('spill', D.t); }
      else if (j.id === 'unload' && j.who === 'astronauts' && j.work >= SPILL_AFTER / 20 * 70) D.noSpill = true; }
    arise(); D.done = isDone('hose') && Object.values(D.jobs).every((j) => j.state === 'done'); };
  let rest = 0; D.step = (minutes) => { rest += minutes; while (rest >= STEP - 1e-9 && !D.done) { rest -= STEP; tick(); } };
  D.waiting = () => Object.values(D.jobs).filter((j) => (j.state === 'waiting' && !j.who) || j.state === 'stopped');
  D.progress = (id) => { const j = D.jobs[id]; return !j ? 0 : j.state === 'done' ? 1 : j.who && typeof TIMES[id][j.who] === 'number' ? Math.min(1, j.work / (j.need || TIMES[id][j.who])) : 0; };
  D.orbitOf = (t) => 1 + Math.floor(t / ORBIT); return D; }
// a whole day by a rule: choose(id, day) names the teammate, or null to leave the job waiting for now
export function play(choose, { missed = 0, limit = 2000 } = {}) { const D = day(); let left = missed; while (!D.done && D.t < limit) { for (const j of D.waiting()) { const w = choose(j.id, D, j); if (w) D.give(j.id, w); } if (D.jobs.carry && left) { while (left--) D.missGrip(); left = 0; } D.step(0.25); } return D; }
