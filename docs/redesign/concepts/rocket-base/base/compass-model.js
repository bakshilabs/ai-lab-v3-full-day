// Rocket Base: Compass and its three sources in the simulator (levels/3-navigation-malfunction/BRIEF.md, "Compass and the numbers").
// No three.js here. Position is in ring-widths from the centre of the path, positive to the right; the path is one ring-width wide on each side.
// Compass takes the middle point (the mean) of the sources it can use and steers so that this point sits on the centre line, so the rocket
// really flies at minus the mean of the errors. With fewer than two sources it says "I cannot tell." and stops steering.
//   fly({ trouble, taped, fromRing })   trouble: null | 'gyro' | 'wind' | 'route' | 'double'; taped: the things covered with tape, from
//     SOURCES and FIXES ('star', 'gyro', 'radar', 'windMap', 'routePlan'); fromRing: the ring from which the tape counts (the freeze ring
//     when the child tapes during a frozen flight; 1 when the tape was put on before the flight)
//   It gives back { rings: [{ ring, pos, believed, dots: { star, gyro, radar }, fuel, cannotTell }], freeze, stoppedAt, why, finished, extraRings }
//   FREEZE: where each trouble freezes the simulation so that the child can look.
export const SOURCES = ['star', 'gyro', 'radar'], FIXES = ['windMap', 'routePlan'], THINGS = [...SOURCES, ...FIXES];
export const RINGS = 12, FLIGHT_SECONDS = 10, FUEL_USUAL = [50, 100];
export const FREEZE = { gyro: 8, wind: 6, route: 6, double: 5 };
// how much fuel each ring takes; yesterday's wind map makes Compass correct late and fly crabwise from ring 3, which takes much more
// (these two figures are the smallest that make the brief's results come out: see QUESTIONS.md)
export const FUEL_PER_RING = 3, FUEL_CRABWISE = 9.5;
const errorOf = (trouble, src, ring) => { let e = 0;
  if ((trouble === 'gyro' || trouble === 'double') && src === 'gyro' && ring > 4) e += 0.5 * (ring - 4);
  if (trouble === 'double' && src === 'star' && ring >= 5 && ring <= 9) e += 2.5;
  return e; };
export function fly({ trouble = null, taped = [], fromRing = 1 } = {}) {
  const out = { rings: [], freeze: trouble ? FREEZE[trouble] : null, stoppedAt: null, why: null, finished: false, extraRings: 0 }; let fuel = 100;
  const tapedAt = (thing, ring) => taped.includes(thing) && ring >= fromRing;
  for (let ring = 1; ring <= RINGS; ring++) {
    const use = SOURCES.filter((s) => !tapedAt(s, ring)), cannotTell = use.length < 2;
    const errs = use.map((s) => errorOf(trouble, s, ring)), mean = errs.length ? errs.reduce((a, b) => a + b, 0) / errs.length : 0;
    const pos = cannotTell ? null : -mean, dots = {}; for (const s of SOURCES) dots[s] = (pos ?? 0) + errorOf(trouble, s, ring);
    fuel -= FUEL_PER_RING; if (trouble === 'wind' && !tapedAt('windMap', ring) && ring >= 3) fuel -= FUEL_CRABWISE;
    out.rings.push({ ring, pos, believed: cannotTell ? null : 0, dots, fuel, cannotTell });
    if (cannotTell) { out.stoppedAt = ring; out.why = 'cannot-tell'; return out; }
    // the simulation stops when the rocket leaves its path (only after the freeze, which the level plays as a pause), when the fuel runs out, or at a closed ring
    if (Math.abs(pos) > 1 && !(out.freeze && ring <= out.freeze)) { out.stoppedAt = ring; out.why = 'left-path'; return out; }
    if (fuel <= 0) { out.stoppedAt = ring; out.why = 'fuel'; return out; }
    if (trouble === 'route' && ring === 8 && !tapedAt('routePlan', 6)) { out.stoppedAt = 8; out.why = 'closed'; return out; }
  }
  if (trouble === 'route') out.extraRings = 4;   // with the notice, a side path of four extra rings curves round the storm and rejoins at ring 10
  out.finished = true; return out; }
// which of the five things puts a single trouble right
export const CULPRIT = { gyro: 'gyro', wind: 'windMap', route: 'routePlan' };
