// The flight of the foam rocket without three.js (../../game/PART-2-PLAN.md, section 9.4), so that flight-check.mjs can prove it. Distances are in units, times in seconds.
//   const F = makeFlight({ floor })      floor(x) gives { y, kind } of what lies under x: 'stand', 'grass', 'sand', 'pad', 'raft' or 'sea'
//   F.ready()                            the rocket is on its stand
//   F.launch()                           the plunger sends it up
//   F.step(dt, sx, sy, fins)             one moment; it gives back null, or { type: 'off' | 'stand' | 'flop' | 'splash', kind }
// The height of 13 units above the grass is the height of the nose, so that the whole rocket stays in the picture, whose top is at 14. F.x and F.y are the place of the tail.
// F.phase is 'ready' (on its stand before a launch), 'fly', 'stand', 'flop' or 'float'.
export const STAND_X = 11, TALL = 4, TOP = 13 - TALL, EDGE = [6, 46], LAUNCH = 12, GENTLE = { down: 4.2, side: 3 };
export const FINS = [{ side: 9, drag: 0.9 }, { side: 6, drag: 1.4 }, { side: 6, drag: 2.0 }];
export const STANDS = 0.47;                     // below this the puffing cannot lift the rocket's own weight (7 / 15)
const fade = (d, w = 2) => Math.max(0, 1 - Math.max(0, d) / w);
// The plan's numbers alone let a fast rocket drift past x 48 and out of the top. So the push of the stick outwards fades over the two units beyond an edge, as the lift does at the
// top, and beyond an edge or above the top the outward speed also loses THICK * distance * speed each second, as if the air were thicker there
const THICK = 7, CEIL = 9;
export function makeFlight({ floor }) { const F = { x: STAND_X, y: 0, vx: 0, vy: 0, phase: 'ready', air: 0, breeze: 0, kind: 'stand',
  ready() { Object.assign(F, { x: STAND_X, y: floor(STAND_X).y, vx: 0, vy: 0, phase: 'ready', kind: 'stand', breeze: 0 }); },
  launch() { F.phase = 'fly'; F.air = 0; F.vy = LAUNCH; F.vx = 0; },
  step(dt, sx, sy, fins) { const K = FINS[fins] || FINS[1]; F.breeze = 0;
    if (F.phase === 'stand') { if (sy <= STANDS) return null; F.phase = 'fly'; F.air = 9; F.vy = 0.2; F.vx = 0; return { type: 'off', kind: F.kind }; }
    if (F.phase !== 'fly') return null; F.air += dt;
    const high = F.y - TOP, out = F.x < EDGE[0] ? F.x - EDGE[0] : F.x > EDGE[1] ? F.x - EDGE[1] : 0, lift = fade(high), push = sx * out > 0 ? fade(Math.abs(out)) : 1;
    F.vy += (15 * sy * lift - 7) * dt; F.vx += (K.side * sx * push - 3 * out) * dt; F.breeze = -Math.sign(out);
    F.vx -= K.drag * F.vx * dt; F.vy -= K.drag * F.vy * dt;
    if (F.vx * out > 0) F.vx -= F.vx * Math.min(1, THICK * Math.abs(out) * dt); if (high > 0 && F.vy > 0) F.vy -= F.vy * Math.min(1, CEIL * high * dt);
    F.x += F.vx * dt; F.y += F.vy * dt; const f = floor(F.x); if (F.y > f.y) return null;
    if (F.vy > 0) { F.y = f.y; return null; }     // it brushes along the rising sand while it climbs
    const soft = -F.vy <= GENTLE.down && Math.abs(F.vx) <= GENTLE.side, was = { vx: F.vx, vy: F.vy }; F.y = f.y; F.vx = F.vy = 0; F.kind = f.kind;
    F.phase = f.kind === 'sea' ? 'float' : soft ? 'stand' : 'flop'; return { type: f.kind === 'sea' ? 'splash' : F.phase, kind: f.kind, was }; } };
  F.ready(); return F; }
