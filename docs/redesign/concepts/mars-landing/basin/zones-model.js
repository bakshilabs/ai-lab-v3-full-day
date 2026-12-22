// The four places of Landing Zone Scout (levels/2-landing-zone-scout/BRIEF.md, the table "What is true of each place")
import { lampsFor } from './beady-model.js';
export const LIMIT = { slope: 10, rock: 0.5 };                            // degrees, and metres
const Z = { A: { beady: [true, 97], slope: 2, rocks: 2, big: 0, km: 22, time: 'two days', lands: { tilt: 0, how: 'level' } },
  B: { beady: [true, 84], slope: 3, rocks: 17, big: 6, km: 0.3, time: 'ten minutes', lands: { tilt: 14, how: 'rock' } },
  C: { beady: [false, 55], slope: 3, rocks: 3, big: 0, km: 4, time: 'one hour', lands: { tilt: 0, how: 'level' } },
  D: { beady: null, slope: 19, rocks: 1, big: 0, km: 12, time: 'three hours', lands: { tilt: 19, how: 'slides' } } };
const D_SAYS = { false: [true, 99], true: [false, 88] };                  // what Beady says of Kettle Rim depends on what it learned in part 1
export const zones = (knowsSlopes = false) => Object.fromEntries(Object.entries(Z).map(([k, z]) => { const [safe, confidence] = z.beady || D_SAYS[!!knowsSlopes]; return [k, { ...z, beady: { safe, confidence, lamps: lampsFor(confidence) } }]; }));
// Beady's own pick: the place it calls safe with the highest confidence
export const beadyPick = (knowsSlopes = false) => Object.entries(zones(knowsSlopes)).filter(([, z]) => z.beady.safe).sort((a, b) => b[1].beady.confidence - a[1].beady.confidence)[0][0];
export const standsLevel = (k) => Z[k].slope <= LIMIT.slope && Z[k].big === 0;
export const nearer = (a, b) => (Z[a].km <= Z[b].km ? a : b);
// a plan is four letters, first choice first. It is accepted only when flags 1 and 2 stand on the two places where Petrel stands level
export function plan(order) { const bad = order.slice(0, 2).filter((k) => !standsLevel(k)); return { order, ok: !bad.length, bad, first: order[0], second: order[1] }; }
