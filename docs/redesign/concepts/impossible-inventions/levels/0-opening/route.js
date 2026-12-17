// The route of the Bubble Trike, from the gate of Festival Frenzy to the spanner arch of the Invention Yard (DIRECTION.md section 6; BRIEF.md
// step 3). It imports nothing, so that a plain Node script can check it with world/path.js.
//
// Everything is in the yard's own units: the yard stands at the origin, and the world map of ../../../city-streets/journey/world.js is moved by
// OFF so that the map's plot of Impossible Inventions (squares 11 to 19 by -32 to -25) lies exactly under the yard (9 by 8 squares of 6 units).
// A point (x, z) of the world map is (x + OFF[0], z + OFF[1]) here.
//
// The way: out of Festival Frenzy along its spur road west, north up the road through Sky Routes, east along the road towards Rocket Base, north
// again with the rocket ahead, west along the short road to the yard, and in under the spanner arch to a stop a little way up Fair Lane.
export const OFF = [60, 135];
const wx = (x) => (x - 25.5) * 6 + OFF[0], wz = (z) => (z + 5.5) * 6 + OFF[1];

// where the trike stops: just inside the arch, at the bottom right of the opening's picture (the camera is the yard's CAMERAS.opening)
export const STOP = [19.3, 0.9];
// each point is [x, z, r]: r is the radius of the bend at that point (the big bends on the map roads are wide, the two at the gate are tight)
export const PATH = [
  [wx(10.5), wz(-13.5)],          // the gate of Festival Frenzy, at the east end of its spur road
  [wx(6.5), wz(-13.5), 6],        // north up the road through Sky Routes
  [wx(6.5), wz(-19.5), 6],        // east towards Rocket Base
  [wx(22.5), wz(-19.5), 6],       // north, with the rocket ahead
  [wx(22.5), wz(-26.5), 4],       // west along the short road to the yard
  [33, wz(-26.5), 2.6],           // a step north to the line of Fair Lane
  [33, 3, 2.6],                   // in under the arch
  STOP];

// the times of the journey after the press, in seconds: down to the trike, a moment to set off, the ride, and the camera settling on the lane.
// The brief allows 12 seconds and asks the builder to aim for 11.
export const TIMES = { dive: 2.6, board: 0.4, ride: 7.0, settle: 1.0 };

// the camera of the ride, measured from the trike (ang 0 is ahead of it, 180 behind it, 270 on its left; rad the distance; up the height; at the
// point looked at, as [ahead, up, side]). The camera stays behind and to the trike's left the whole way (T4), and its angle and distance only
// ever move one way; the last moment is the opening's own camera, so the settle is short and never swings
export const RIG = [
  { u: 0, ang: 200, rad: 26, up: 15, at: [8, 1, 0], fov: 46 },
  { u: 0.3, ang: 206, rad: 22, up: 12, at: [12, 2, 0], fov: 48 },
  { u: 0.62, ang: 214, rad: 15, up: 7.5, at: [12, 2, 0], fov: 48 },
  { u: 0.84, ang: 228, rad: 8, up: 3.2, at: [12, 2.6, 1.5], fov: 47 },
  { u: 1, ang: 243, rad: 4.4, up: 1.3, at: [13.4, 3.6, 4.5], fov: 46 },
];

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
// a path of straight pieces joined by arcs; heading h = atan2(-dz, dx) (a model built facing +x turns by rotation.y = h). One running heading:
// each piece's heading is moved by whole turns to within half a turn of the heading before it, so the headings never jump (T5)
export function makePath(pts, r0 = 6) { const unit = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }, dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), head = (d) => Math.atan2(-d[1], d[0]);
  const near = (h, ref) => h + Math.round((ref - h) / (2 * Math.PI)) * 2 * Math.PI;
  const parts = []; let from = pts[0], last = head(unit(pts[0], pts[1]));
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1], d0 = unit(a, b), h0 = near(head(d0), last); let to = b; const r = b[2] || r0;
    if (c) { const d1 = unit(b, c), th = Math.acos(clamp(d0[0] * d1[0] + d0[1] * d1[1], -1, 1)), t = r * Math.tan(th / 2), side = Math.sign(d0[0] * d1[1] - d0[1] * d1[0]) || 1; to = [b[0] - d0[0] * t, b[1] - d0[1] * t];
      parts.push({ line: [from, to], len: dist(from, to), h: h0 }); const cen = [to[0] - d0[1] * side * r, to[1] + d0[0] * side * r]; parts.push({ cen, r, a0: Math.atan2(to[1] - cen[1], to[0] - cen[0]), th: th * side, len: r * th, h0, h1: h0 - th * side }); from = [b[0] + d1[0] * t, b[1] + d1[1] * t]; last = h0 - th * side; }
    else parts.push({ line: [from, to], len: dist(from, to), h: h0 }); last = parts[parts.length - 1].h1 ?? parts[parts.length - 1].h; }
  const length = parts.reduce((n, p) => n + p.len, 0);
  return { length, at(d) { d = clamp(d, 0, length); for (const p of parts) { if (d > p.len && p !== parts[parts.length - 1]) { d -= p.len; continue; } const k = p.len ? clamp(d / p.len) : 0;
      if (p.line) return { x: lerp(p.line[0][0], p.line[1][0], k), z: lerp(p.line[0][1], p.line[1][1], k), h: p.h }; const a = p.a0 + p.th * k; return { x: p.cen[0] + Math.cos(a) * p.r, z: p.cen[1] + Math.sin(a) * p.r, h: lerp(p.h0, p.h1, k) }; } } }; }

// the trike pulls away gently, rides at one speed and slows gently to its stop
export const drive = (u, a = 0.1, d = 0.16) => { const v = 1 / (1 - a / 2 - d / 2); return u < a ? 0.5 * v * u * u / a : u < 1 - d ? v * (u - a / 2) : 1 - 0.5 * v * (1 - u) * (1 - u) / d; };
const cr = (a, b, c, d, t) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
export function rigAt(u) { let i = 0; while (i < RIG.length - 2 && u > RIG[i + 1].u) i++; const k = [RIG[Math.max(0, i - 1)], RIG[i], RIG[i + 1], RIG[Math.min(RIG.length - 1, i + 2)]], t = clamp((u - k[1].u) / (k[2].u - k[1].u)), f = (g) => cr(g(k[0]), g(k[1]), g(k[2]), g(k[3]), t);
  return { ang: f((q) => q.ang), rad: f((q) => q.rad), up: f((q) => q.up), fov: f((q) => q.fov), at: [0, 1, 2].map((n) => f((q) => q.at[n])) }; }
// a point measured from the trike: ahead along its heading, up, and to its right (side > 0)
export const local = (ahead, up, side, p, h) => [p.x + Math.cos(h) * ahead + Math.sin(h) * side, up, p.z - Math.sin(h) * ahead + Math.cos(h) * side];
export const path = makePath(PATH, 6);
// the camera of the ride at share u; the heading it follows is the average of two headings a few units apart, so it turns smoothly into the bends
export function rideCam(u) { const d = drive(u) * path.length, p = path.at(d), h = (path.at(d - 3).h + path.at(d + 1.5).h) / 2, r = rigAt(u), a = r.ang * Math.PI / 180;
  return { eye: local(Math.cos(a) * r.rad, r.up, Math.sin(a) * r.rad, p, h), at: local(r.at[0], r.at[1], r.at[2], p, h), fov: r.fov, p, h: p.h }; }
