// The three delivery drones and the one sky taxi of the orange fleet that cross the sky ahead of the bus, from west to east, one every two seconds.
// Their places are worked out from one number, the time T in seconds since the press of "Set off for Sky Routes", so that the last picture of the
// journey and the first picture of the step "arrive" show them in exactly the same places. Positions are in the town's own coordinates.
import { drone, taxi } from '../../../district/craft.js';

export const RIDE0 = 3.6;                                   // the press is at T = 0; the dive takes 3 seconds and boarding 0.6, so the ride starts at 3.6
const LINE_Z = -30, X0 = -80, SPEED = 12, GAP = 2;          // the line they cross on (behind the Sky Tower, seen from the bus stop), where they start, how fast they go
const KINDS = [['drone', 18], ['drone', 22], ['taxi', 26], ['drone', 20]];   // heights 18 to 26 (DIRECTION.md: 18, 22 and 26 are the three heights of the town)

export function makeCrossers(parent) {
  const list = KINDS.map(([kind, y], k) => { const c = kind === 'taxi' ? taxi(parent, { colour: 'orange', size: 1 }) : drone(parent, { colour: 'orange', size: 1 }); return { c, y, k }; });
  function at(T, t = T) { for (const { c, y, k } of list) { const x = X0 + SPEED * (T - RIDE0 - GAP * k), on = x > -150 && x < 150;
      c.group.visible = on; c.set(x, y, LINE_Z, Math.PI / 2); c.setTilt(0.12, 0); if (on) c.tick(t); } }
  return { list, at, gone: (T) => X0 + SPEED * (T - RIDE0 - GAP * 3) > 150 };
}
