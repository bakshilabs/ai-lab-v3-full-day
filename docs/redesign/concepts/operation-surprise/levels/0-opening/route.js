// The ride of the Honeycrumb Bakery's van (DIRECTION.md section 6; BRIEF.md "The title, the world map and the journey"). It imports nothing, so that
// play.mjs can check it under Node with world/path.js.
//
// Everything is in the house's own units: the shared house (../../house/) stands at the origin, built as a mirror image of the plan with north at +z.
// The world map of ../../../city-streets/journey/world.js is put round it in a group turned half a turn and moved (MAP_ROT, MAP_POS), so that the
// map's plot of Operation Surprise lies under the house and the map's Lantern Lane lies on the house's own lane (x = 0). The plot's lane is in the
// middle of the plot, so the half turn keeps it in place. The child's camera turns with the map, so the map looks exactly as on every other page.
// A point (x, z) of the world map is (-x - 228, -z + 111) here; a map square (sx, sz) is SQ(sx, sz).
export const MAP_ROT = Math.PI, MAP_POS = [-228, 111];
export const toScene = (x, z) => [-x + MAP_POS[0], -z + MAP_POS[1]];
export const SQ = (sx, sz) => toScene((sx - 25.5) * 6, (sz + 5.5) * 6);
export const toScene3 = (p) => { const [x, z] = toScene(p[0], p[2]); return [x, p[1], z]; };

// where the van stops on the drive, at the right edge of the porch picture, and the porch camera (the house's CAMERAS.opening, copied so that Node
// can read this file)
export const STOP = [4.4, 15.6];
export const OPEN = { eye: [-1.5, 1.42, 16.8], at: [0.2, 1.95, 12.0], fov: 42 };

// The way, as DIRECTION.md section 6 gives it: out of the workshop yard of Impossible Inventions along its short road east, south, west along the
// road past the Sky Tower, south into Eco Town, west along its north road, south down its west road past the Honeycrumb Bakery, west along Farm
// Road, and south down Lantern Lane onto the round drive. Each point is [x, z, r]: r is the radius of the bend there.
export const PATH = [
  SQ(18.5, -26.5),
  [...SQ(22.5, -26.5), 6],
  [...SQ(22.5, -19.5), 6],
  [...SQ(6.5, -19.5), 6],
  [...SQ(6.5, -7.5), 6],
  [...SQ(1.5, -7.5), 6],
  [...SQ(1.5, 7.5), 6],
  [...SQ(-12.5, 7.5), 5],
  [0, 19.6, 3.2],
  STOP];
// the Honeycrumb Bakery stands east of Eco Town's west road, facing it, a little south of the middle of the town (map squares)
export const BAKERY = SQ(2.75, -2.6);

// The times after the press on the sign, in seconds: the dive down to the van, and the ride. The brief gives 12 in all.
export const TIMES = { dive: 3.0, ride: 9.0 };

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
// a path of straight pieces joined by arcs; heading h = atan2(-dz, dx). One running heading: each piece's heading is moved by whole turns to within
// half a turn of the heading before it, so the headings never jump (world/path.js near()).
export function makePath(pts, r0 = 6) { const unit = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }, dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), head = (d) => Math.atan2(-d[1], d[0]);
  const near = (h, ref) => h + Math.round((ref - h) / (2 * Math.PI)) * 2 * Math.PI;
  const parts = []; let from = pts[0], last = head(unit(pts[0], pts[1]));
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1], d0 = unit(a, b), h0 = near(head(d0), last); let to = b; const r = b[2] || r0;
    if (c) { const d1 = unit(b, c), th = Math.acos(clamp(d0[0] * d1[0] + d0[1] * d1[1], -1, 1)), t = r * Math.tan(th / 2), side = Math.sign(d0[0] * d1[1] - d0[1] * d1[0]) || 1; to = [b[0] - d0[0] * t, b[1] - d0[1] * t];
      parts.push({ line: [from, to], len: dist(from, to), h: h0 }); const cen = [to[0] - d0[1] * side * r, to[1] + d0[0] * side * r]; parts.push({ cen, r, a0: Math.atan2(to[1] - cen[1], to[0] - cen[0]), th: th * side, len: r * th, h0, h1: h0 - th * side }); from = [b[0] + d1[0] * t, b[1] + d1[1] * t]; }
    else parts.push({ line: [from, to], len: dist(from, to), h: h0 });
    last = parts[parts.length - 1].h1 ?? parts[parts.length - 1].h; }
  const length = parts.reduce((n, p) => n + p.len, 0);
  return { length, at(d) { d = clamp(d, 0, length); for (const p of parts) { if (d > p.len && p !== parts[parts.length - 1]) { d -= p.len; continue; } const k = p.len ? clamp(d / p.len) : 0;
      if (p.line) return { x: lerp(p.line[0][0], p.line[1][0], k), z: lerp(p.line[0][1], p.line[1][1], k), h: p.h }; const a = p.a0 + p.th * k; return { x: p.cen[0] + Math.cos(a) * p.r, z: p.cen[1] + Math.sin(a) * p.r, h: lerp(p.h0, p.h1, k) }; } } }; }
export const path = makePath(PATH, 6);

// the van pulls away gently, runs at one speed and slows gently to its stop (a: the share of the time for pulling away, d: for slowing)
export const drive = (u, a = 0.08, d = 0.2) => { const v = 1 / (1 - a / 2 - d / 2); return u < a ? 0.5 * v * u * u / a : u < 1 - d ? v * (u - a / 2) : 1 - 0.5 * v * (1 - u) * (1 - u) / d; };

// The camera of the ride does not follow every bend of the road (the van turns six corners in nine seconds, which would turn the camera far faster
// than 40 degrees a second). It looks at the van from one side that turns slowly: from the south of the map with north at the top while the dive
// ends, round by the east of the map so that it is behind the van along Farm Road, to the porch camera on the brick path. psi is the side, in
// degrees (0: the camera is south of the van on the map, 90: east of it); rad is its distance and up its height.
const END_D = [OPEN.eye[0] - STOP[0], OPEN.eye[2] - STOP[1]];
export const PSI_END = Math.atan2(-END_D[0], -END_D[1]) * 180 / Math.PI, RAD_END = Math.hypot(...END_D);
export const RIG = [
  { u: 0, psi: 0, rad: 26, up: 30 },
  { u: 0.3, psi: 0, rad: 24, up: 24 },
  { u: 0.62, psi: 62, rad: 19, up: 13 },
  { u: 0.8, psi: 92, rad: 12, up: 5.5 },
  { u: 0.93, psi: 106, rad: 7.4, up: 2.4 },
  { u: 1, psi: PSI_END, rad: RAD_END, up: OPEN.eye[1] },
];
const cr = (a, b, c, d, t) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
export function rigAt(u) { let i = 0; while (i < RIG.length - 2 && u > RIG[i + 1].u) i++; const k = [RIG[Math.max(0, i - 1)], RIG[i], RIG[i + 1], RIG[Math.min(RIG.length - 1, i + 2)]], t = clamp((u - k[1].u) / (k[2].u - k[1].u)), f = (g) => cr(g(k[0]), g(k[1]), g(k[2]), g(k[3]), t);
  return { psi: f((q) => q.psi), rad: f((q) => q.rad), up: f((q) => q.up) }; }
// the camera of the ride at share u of the ride: eye, the point looked at, and the field of view
export function rideCam(u) { const p = path.at(drive(u) * path.length), r = rigAt(clamp(u)), a = r.psi * Math.PI / 180, dir = [-Math.sin(a), -Math.cos(a)];
  const eye = [p.x + dir[0] * r.rad, r.up, p.z + dir[1] * r.rad];
  // the point looked at is just above the van, and over the last quarter it moves slowly to the porch camera's own point
  const k = smooth((u - 0.74) / 0.26), at = [lerp(p.x, OPEN.at[0], k), lerp(1.2, OPEN.at[1], k), lerp(p.z, OPEN.at[2], k)];
  return { eye, at, fov: lerp(46, OPEN.fov, smooth((u - 0.7) / 0.3)), p, h: p.h, psi: r.psi }; }
// the heading of the camera (the direction it looks along, on the ground), for the check of 40 degrees a second
export const camHeading = (u) => { const c = rideCam(u); return Math.atan2(-(c.at[2] - c.eye[2]), c.at[0] - c.eye[0]); };
