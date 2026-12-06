// The delivery drones and the one sky taxi of the orange fleet that cross the sky ahead of the bus, some from west to east and some from east to west.
// Their places are worked out from one number, the time T in seconds since the press of "Set off for Sky Routes", so that the last picture of the
// journey and the first picture of the step "arrive" show them in exactly the same places. Positions are in the town's own coordinates.
// Independent review, 6 December 2026: at the end of the journey at least six drones and one sky taxi cross the sky between the towers, because
// Florence is saying "Look up! The sky here is busy." Each craft is placed by where it is at T = 11.5, a moment before the bus stops.
import { drone, taxi } from '../../../district/craft.js';

export const RIDE0 = 3.6;                                   // the press is at T = 0; the dive takes 3 seconds and boarding 0.6, so the ride starts at 3.6
const SPEED = 9, T_MID = 11.5;
// kind, height, line (z), direction (+1 east, -1 west), x at T_MID; heights 17 to 27 (DIRECTION.md: 18, 22 and 26 are the three heights of the town)
const KINDS = [['drone', 18, -28, 1, 17], ['drone', 23, -34, -1, 21], ['taxi', 26, -38, 1, 27], ['drone', 20, -24, -1, 30], ['drone', 25, -30, 1, 33],
  ['drone', 16, -36, -1, 24], ['drone', 28, -26, 1, 8], ['drone', 21, -42, -1, 38]];

export function makeCrossers(parent) {
  const list = KINDS.map(([kind, y, z, dir, x0], k) => { const c = kind === 'taxi' ? taxi(parent, { colour: 'orange', size: 1 }) : drone(parent, { colour: 'orange', size: 1 }); return { c, y, z, dir, x0, k }; });
  const xAt = (o, T) => o.x0 + o.dir * SPEED * (T - T_MID);
  function at(T, t = T) { for (const o of list) { const x = xAt(o, T), on = T > RIDE0 && x > -150 && x < 150;
      o.c.group.visible = on; o.c.set(x, o.y, o.z, o.dir > 0 ? Math.PI / 2 : -Math.PI / 2); o.c.setTilt(0.12, 0); if (on) o.c.tick(t); } }
  return { list, at, gone: (T) => list.every((o) => Math.abs(xAt(o, T)) >= 150) };
}
