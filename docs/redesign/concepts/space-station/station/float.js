// How loose things drift, turn and come to rest (DIRECTION.md section 4, "Weightlessness"), and the opening's small numbers (levels/0-opening/BRIEF.md).
// Plain JavaScript: positions are { x, y, z }, so that a Node script can run it too.
export const OPENING = {
  bolts: { child: 0.5, bobbin: { each: 0.5, off: [] }, tomas: { each: 2, off: [2, 6] }, count: 8 },          // off: which of the eight end a little off upright
  bag: { things: 8, speed: 0.4, back: 1, zara: { gathers: 5, seconds: 6 }, bobbin: { gathers: 1, seconds: 10 } },
  gauges: { rows: 5, columns: 8, moving: { row: 3, place: 6 }, step: 2, florence: 0, noor: 12, bobbin: 22 } };
// eight fixed directions for the things that leave the bag, and one turn for each
export const DIRECTIONS = [[1, 0.4, -0.2], [-0.8, 0.7, 0.1], [0.3, 1, -0.4], [-0.4, -0.6, -0.5], [0.7, -0.5, 0.3], [-1, 0.1, -0.3], [0.1, 0.8, 0.5], [0.5, 0.2, -0.9]].map(([x, y, z]) => { const d = Math.hypot(x, y, z); return { x: x / d, y: y / d, z: z / d }; });
// a set of floating things inside a soft-walled box { x0, x1, y0, y1, z0, z1 }
export function floater(box, speed = 0.4) { const F = { things: [] };
  F.add = (o, p, i = 0) => { const d = DIRECTIONS[i % 8]; const q = { o, x: p.x, y: p.y, z: p.z, vx: d.x * speed, vy: d.y * speed, vz: d.z * speed, sx: 0.3 + (i % 3) * 0.2, sy: 0.5 - (i % 4) * 0.22, home: null }; F.things.push(q); return q; };
  F.sendTo = (q, to, seconds = 1) => { q.home = { from: { x: q.x, y: q.y, z: q.z }, to, t: 0, s: seconds }; };
  F.tick = (dt) => { for (const q of F.things) { if (q.home) { const h = q.home; h.t = Math.min(h.s, h.t + dt); const k = h.t / h.s, e = k * k * (3 - 2 * k); for (const a of 'xyz') q[a] = h.from[a] + (h.to[a] - h.from[a]) * e; if (h.t >= h.s) q.back = true; }
      else for (const a of 'xyz') { q[a] += q['v' + a] * dt; if (q[a] < box[a + '0']) { q[a] = box[a + '0']; q['v' + a] = Math.abs(q['v' + a]) * 0.96; } if (q[a] > box[a + '1']) { q[a] = box[a + '1']; q['v' + a] = -Math.abs(q['v' + a]) * 0.96; } }
      if (q.o && q.o.position) { q.o.position.set(q.x, q.y, q.z); q.o.rotation.x += q.sx * dt; q.o.rotation.y += q.sy * dt; } } };
  return F; }
// a thing that stays about where it was let go: a slow bob, a slow turn, and it comes to rest again after a push
export function hang(o, { drift = 0.05, turn = 0.15, seed = 0 } = {}) { const p = o.position.clone(), r = o.rotation.clone(); let push = 0, spin = 0; return { poke() { spin = 1; push = 1; }, tick(t, dt) { spin = Math.max(0, spin - dt / 2.4); push = Math.max(0, push - dt / 3); const e = spin * spin * (3 - 2 * spin);
  o.position.set(p.x + Math.sin(t * 0.31 + seed) * drift, p.y + Math.sin(t * 0.47 + seed * 2) * drift + Math.sin(push * Math.PI) * 0.12, p.z + Math.cos(t * 0.27 + seed) * drift); o.rotation.set(r.x + (1 - e) * Math.PI * 2 * (spin > 0), r.y + Math.sin(t * turn + seed) * 0.35, r.z + Math.sin(t * turn * 0.7 + seed) * 0.12); } }; }
