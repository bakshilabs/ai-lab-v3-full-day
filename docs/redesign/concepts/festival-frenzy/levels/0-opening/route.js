// The balloon's flight from the roof of the Grid Hall in Power City to the gate of Festival Frenzy (DIRECTION.md section 6; BRIEF.md step 3).
// It imports nothing, so that a plain Node script can check it with world/path.js (checkPath and compareCamera).
//
// Units are those of the world map (../../../city-streets/journey/world.js, 6 units to a square), moved by OFF so that the middle of the map's plot of
// Festival Frenzy (squares 14, -13.5) lies at the origin, where the festival ground stands once the balloon has landed. A point (x, z) of the world map
// is (x + OFF[0], z + OFF[1]) here.
//
// The way: up from the Grid Hall's roof and south over the eastern fields of Robot Farm, east over Florence's house and its garden, north-east over the
// roofs of Eco Town, and down over the gate arch at the south edge of the festival. The first half of the flight ends near Florence's house, so that
// Florence's first sentence ("There is Robot Farm, and my house. I am waving!") is shown while both are in the picture.
export const OFF = [69, 48];
const wx = (x) => (x - 25.5) * 6 + OFF[0], wz = (z) => (z + 5.5) * 6 + OFF[1];

// the Grid Hall: the tall block of Power City's landmark (world.js, power(): the block at 22, 16 from the plot's middle), whose roof is 12 units up
export const HALL = [wx(-25) + 22, 12, wz(-8) + 16];
// Florence's garden, on the lawn west of her house, on the balloon's side (the plot of Operation Surprise, squares -12.5, 13)
export const GARDEN = [wx(-12.5) - 22, 0.6, wz(13)];
// each point is [x, z, r]: r is the radius of the bend at that point
export const PATH = [
  [HALL[0], HALL[2]],               // the roof of the Grid Hall
  [wx(-29.5), wz(5), 40],           // south over the eastern fields of Robot Farm
  [wx(-17), wz(16.5), 40],          // east, past the south side of Florence's house
  [wx(0), wz(1), 40],               // north-east over the roofs of Eco Town
  [-20, 60, 40],                    // towards the gate of the festival, from the south-west
  [1.2, 30]];                       // down over the gate arch

// the times after the press on the festival's sign, in seconds: the dive to the balloon, the flight, and the fade to the ground
export const TIMES = { dive: 3.0, flight: 20.0, fade: 0.5, settle: 2.2 };

// the balloon's height above the map along the flight (share u of the flight): it lifts off the roof, floats, and comes down over the gate
export const height = (u) => { const up = Math.min(1, u / 0.14), down = Math.max(0, (u - 0.78) / 0.22), e = (k) => k * k * (3 - 2 * k);
  return HALL[1] + (40 - HALL[1]) * e(up) - (40 - 14) * e(down); };

// the camera of the flight, measured from the balloon: ang 180 is straight behind it and 270 on its left; rad is the distance, up the height above the
// balloon's basket, and at the point looked at as [ahead, up, side]. The camera stays behind the balloon and to its left the whole way (rule T4), and
// its angle and distance move one way only
export const RIG = [
  { u: 0, ang: 196, rad: 34, up: 14, at: [10, 4, 0], fov: 46 },
  { u: 0.3, ang: 204, rad: 40, up: 16, at: [16, 2, 0], fov: 48 },
  { u: 0.7, ang: 210, rad: 40, up: 14, at: [16, 2, 0], fov: 48 },
  { u: 1, ang: 214, rad: 30, up: 8, at: [12, 2, 0], fov: 50 },
];

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
// a path of straight pieces joined by arcs; heading h = atan2(-dz, dx) (a model built facing +x turns by rotation.y = h). One running heading: each
// piece's heading is moved by whole turns to within half a turn of the heading before it, so the headings never jump (rule T5)
export function makePath(pts, r0 = 30) { const unit = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }, dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), head = (d) => Math.atan2(-d[1], d[0]);
  const near = (h, ref) => h + Math.round((ref - h) / (2 * Math.PI)) * 2 * Math.PI;
  const parts = []; let from = pts[0], last = head(unit(pts[0], pts[1]));
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1], d0 = unit(a, b), h0 = near(head(d0), last); let to = b; const r = b[2] || r0;
    if (c) { const d1 = unit(b, c), th = Math.acos(clamp(d0[0] * d1[0] + d0[1] * d1[1], -1, 1)), t = r * Math.tan(th / 2), side = Math.sign(d0[0] * d1[1] - d0[1] * d1[0]) || 1; to = [b[0] - d0[0] * t, b[1] - d0[1] * t];
      parts.push({ line: [from, to], len: dist(from, to), h: h0 }); const cen = [to[0] - d0[1] * side * r, to[1] + d0[0] * side * r]; parts.push({ cen, r, a0: Math.atan2(to[1] - cen[1], to[0] - cen[0]), th: th * side, len: r * th, h0, h1: h0 - th * side }); from = [b[0] + d1[0] * t, b[1] + d1[1] * t]; last = h0 - th * side; }
    else parts.push({ line: [from, to], len: dist(from, to), h: h0 }); last = parts[parts.length - 1].h1 ?? parts[parts.length - 1].h; }
  const length = parts.reduce((n, p) => n + p.len, 0);
  return { length, at(d) { d = clamp(d, 0, length); for (const p of parts) { if (d > p.len && p !== parts[parts.length - 1]) { d -= p.len; continue; } const k = p.len ? clamp(d / p.len) : 0;
      if (p.line) return { x: lerp(p.line[0][0], p.line[1][0], k), z: lerp(p.line[0][1], p.line[1][1], k), h: p.h }; const a = p.a0 + p.th * k; return { x: p.cen[0] + Math.cos(a) * p.r, z: p.cen[1] + Math.sin(a) * p.r, h: lerp(p.h0, p.h1, k) }; } } }; }

// the balloon pulls away gently, floats at one speed and slows gently over the gate
export const drive = (u, a = 0.12, d = 0.18) => { const v = 1 / (1 - a / 2 - d / 2); return u < a ? 0.5 * v * u * u / a : u < 1 - d ? v * (u - a / 2) : 1 - 0.5 * v * (1 - u) * (1 - u) / d; };
const cr = (a, b, c, d, t) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
export function rigAt(u) { let i = 0; while (i < RIG.length - 2 && u > RIG[i + 1].u) i++; const k = [RIG[Math.max(0, i - 1)], RIG[i], RIG[i + 1], RIG[Math.min(RIG.length - 1, i + 2)]], t = clamp((u - k[1].u) / (k[2].u - k[1].u)), f = (g) => cr(g(k[0]), g(k[1]), g(k[2]), g(k[3]), t);
  return { ang: f((q) => q.ang), rad: f((q) => q.rad), up: f((q) => q.up), fov: f((q) => q.fov), at: [0, 1, 2].map((n) => f((q) => q.at[n])) }; }
// a point measured from the balloon: ahead along its heading, up, and to its right (side > 0)
export const local = (ahead, up, side, p, h, y0 = 0) => [p.x + Math.cos(h) * ahead + Math.sin(h) * side, y0 + up, p.z - Math.sin(h) * ahead + Math.cos(h) * side];
export const path = makePath(PATH, 30);
// the camera of the flight at share u; the heading it follows is the average of two headings a little apart, so it turns smoothly into the bends
export function flightCam(u) { const d = drive(u) * path.length, p = path.at(d), h = (path.at(d - 8).h + path.at(d + 6).h) / 2, r = rigAt(u), a = r.ang * Math.PI / 180, y = height(u);
  return { eye: local(Math.cos(a) * r.rad, r.up, Math.sin(a) * r.rad, p, h, y), at: local(r.at[0], r.at[1], r.at[2], p, h, y), fov: r.fov, p, h: p.h, camH: h, y }; }
