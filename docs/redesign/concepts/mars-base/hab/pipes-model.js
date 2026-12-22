// Mars Base: the glass pipes under the floor (levels/2-data-pipes/BRIEF.md). Plain code, no drawing.
//   run(set, round)   set: { J1 to J6: 'A' | 'B' | 'C' }. Gives back paths (the points each signal passes, in the brief's pixels at 1280 by 720), arrive (where each signal ends),
//                     alarm (seconds until Keeper's lamp turns, in round 2) and seen (what the porthole shows), right (every signal at its own inlet and no other)
export const FOUND1 = { J1: 'B', J2: 'A', J3: 'A', J4: 'A' }, RIGHT1 = { J1: 'A', J2: 'A', J3: 'B', J4: 'A' };
export const FOUND2 = { J1: 'A', J2: 'B', J3: 'B', J4: 'A', J5: 'B', J6: 'B' };
export const FIGURE = { heat: 14, water: 6, air: 8 }, TANK = 10;
export const SOURCES = { heat: [140, 80], water: [380, 80], air: [620, 80], alarm: [260, 80] };
export const INLETS = { air: [880, 170], heat: [880, 300], water: [880, 430], alarm: [880, 500] };
export const JUNCTIONS = { J1: [140, 220], J2: [380, 330], J3: [500, 220], J4: [620, 170], J5: [260, 500], J6: [740, 220] };
export const BRIDGES = [[380, 220], [620, 220], [260, 220]], OPEN_END = [140, 400], DISPLAY = [740, 80], RISER = [860, 220], SORTER = [800, 500];
// the exits of every junction: the points from the junction to the next thing, and what that thing is
const NET = {
  J1: { A: [[[500, 220]], 'J3'], B: [[OPEN_END], 'open'] },
  J2: { A: [[[380, 430], [880, 430]], 'in:water'], B: [[[320, 330], [320, 500], [800, 500], [800, 430], [880, 430]], 'in:water'] },
  J3: { A: [[[500, 430], [880, 430]], 'in:water'], B: [[[740, 220]], 'J6'] },
  J4: { A: [[[880, 170]], 'in:air'], B: [[[620, 300], [880, 300]], 'in:heat'] },
  J5: { A: [[[800, 500], [880, 500]], 'in:alarm'], B: [[[180, 500], [180, 440], [260, 440], [260, 500], [800, 500], [880, 500]], 'in:alarm'] },   // B goes round the coil first
};
const FIRST = { heat: 'J1', water: 'J2', air: 'J4', alarm: 'J5' }, COPY = { A: [[[740, 80]], 'wall:bunk'], B: [[[740, 170], [880, 170]], 'in:air'], C: [[[860, 220], [860, 80]], 'wall:control'] };
export function run(set, round = 1) { const paths = {}, arrive = {}, signals = round === 2 ? ['heat', 'water', 'air', 'alarm'] : ['heat', 'water', 'air'];
  for (const s of signals) { let at = FIRST[s]; const pts = [SOURCES[s], JUNCTIONS[at]];
    for (;;) { if (at === 'J6') { pts.push([740, 300], [880, 300]); at = 'in:heat'; break; } const [p, to] = NET[at][set[at] || 'A']; pts.push(...p); at = to; if (!/^J/.test(at)) break; }
    paths[s] = pts; arrive[s] = at; }
  if (round === 2 && arrive.heat === 'in:heat' && set.J3 === 'B') { const [p, to] = COPY[set.J6 || 'A']; paths.copy = [JUNCTIONS.J6, ...p]; arrive.copy = to; }
  const alarm = round === 2 ? 2 + (set.J2 === 'B' ? 3 : 0) + (set.J5 === 'B' ? 6 : 0) : null;
  const own = signals.every((s) => arrive[s] === `in:${s}`) && !(arrive.copy || '').startsWith('in:');
  const seen = arrive.heat === 'open' ? 'heat-nowhere' : arrive.heat === 'in:water' ? 'heat-in-water' : arrive.air === 'in:heat' ? 'air-in-heat' : arrive.copy === 'in:air' ? 'copy-in-air' : 'right';
  return { paths, arrive, alarm, alarmMark: alarm == null ? null : alarm <= 2 ? 'tick' : alarm <= 5 ? 'dash' : 'cross', seen, own, right: own && (round === 1 || alarm === 2), heatOnWall: arrive.copy === 'wall:bunk' ? 'bunk' : arrive.copy === 'wall:control' ? 'control' : null }; }
// the drain: the water brain is told 14 on a tank that holds 10, so Scoot opens the drain; Emeka's hand closes it with 4 left
export const tubeAfter = (r) => (r.arrive.heat === 'in:water' && FIGURE.heat > TANK ? 4 : 6);
