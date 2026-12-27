// Mars Landing: the place as plain data (DIRECTION.md sections 4 and 14). Nothing here draws anything and nothing here needs a browser,
// so a level, a picture and a Node script all read the same numbers.
//   The basin is 96 squares from west to east and 64 from north to south. A square is 250 metres. Squares are written [column, row]
//   from the north-west corner, and north is at the top, as on every map of the chapter (AGREEMENT.md, section 2.1).
export const COLS = 96, ROWS = 64, SQUARE_M = 250;
export const hash = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// ---- the child's four colours (DIRECTION.md section 5). None is yellow, and none is a colour of the ground ----
export const COLOURS = { teal: '#1fa6a0', violet: '#8a62c8', green: '#4caf4f', blue: '#4ea4e6' };

// ---- the landmarks ----
export const CRATES = [44, 34];
export const ZONES = {   // the four places of Landing Zone Scout; `at` is where the ring and the flag stand
  A: { id: 'pan', at: [88, 52], name: 'N9' }, B: { id: 'flats', at: [45, 33], name: 'N10' },
  C: { id: 'shelf', at: [60, 34], name: 'N11' }, D: { id: 'rim', at: [9, 6], name: 'N12' } };
export const CRATER = { at: [9, 10], lip: 6.5 };
export const RIDGE = { west: 70, gapRow: 14 };               // Longridge runs from north to south; its terraces rise to the east
export const SPUR = { cols: [56, 68], rows: [42, 43] };      // the low dark basalt spur (Signal Ridge of game 17): no name, no sign
export const TABLE_ROCK = { cols: [7, 12], rows: [51, 55] }, GLITTER = { cols: [14, 18], rows: [44, 45] };
export const HIGH_STEP = [73, 36], OLD_DUSTY = [48, 57], CAVE = [67, 37];
export const ribbonRow = (c) => 56 + 3 * Math.sin(c * 0.16) + 1.2 * Math.sin(c * 0.41);
// the canyon: the one way through Longridge, from the plain on the west to Pale Pan
export const CANYON = [[66, 14], [71, 13], [74, 17], [78, 19], [82, 17]];
// Dawdle's track from each place to the crates. The lengths are the distances of the briefs (0.3, 4, 12 and 22 km)
export const TRACKS = {
  A: [ZONES.A.at, [90, 44], [87, 34], [89, 25], [84, 18], [82, 17], [78, 19], [74, 17], [71, 13], [66, 14], [58, 21], [50, 28], CRATES],
  B: [ZONES.B.at, CRATES], C: [ZONES.C.at, [56, 33], [50, 35], CRATES],
  D: [ZONES.D.at, [16, 8], [20, 13], [27, 17], [31, 24], [38, 27], CRATES] };
export const lengthKm = (t) => t.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - t[i][0], p[1] - t[i][1]), 0) * SQUARE_M / 1000;

const distToLine = (c, r, L) => { let best = 1e9; for (let i = 1; i < L.length; i++) { const [ax, ay] = L[i - 1], [bx, by] = L[i], dx = bx - ax, dy = by - ay, t = clamp(((c - ax) * dx + (r - ay) * dy) / (dx * dx + dy * dy)); best = Math.min(best, Math.hypot(c - ax - dx * t, r - ay - dy * t)); } return best; };
const inBox = (c, r, b) => c >= b.cols[0] && c <= b.cols[1] && r >= b.rows[0] && r <= b.rows[1];
// what the ground is at a square: { k: kind, y: height in terraces (one terrace is 125 metres) }
export function ground(c, r) {
  const dc = Math.hypot(c - CRATER.at[0], r - CRATER.at[1]);
  if (dc < 8.6) { if (dc < 2.2) return { k: 'bowl', y: -1 }; if (dc < CRATER.lip) return { k: 'rim', y: -1 + 3 * Math.round((dc - 2.2) / (CRATER.lip - 2.2) * 4) / 4 }; return { k: 'lip', y: dc < 7.5 ? 2 : 1 }; }
  if (inBox(c, r, TABLE_ROCK)) return { k: 'mesa', y: 3 }; if (inBox(c, r, GLITTER)) return { k: 'crystal', y: 0.6 + 0.5 * hash(c, r) };
  const L = RIDGE.west + Math.round(1.2 * Math.sin(r * 0.33) + 0.8 * Math.sin(r * 0.9)), foot = r >= 32 && r <= 44 ? 3 : 0;
  if (c > 64 && c < 84 && distToLine(c, r, CANYON) < 1.1) return { k: 'canyon', y: 0 };
  if (inBox(c, r, SPUR)) return { k: 'basalt', y: 1 };
  if (c >= L - foot && c < L + 13) { const up = c < L ? 1 : Math.min(4, 1 + Math.floor((c - L) / 2)), down = Math.min(4, Math.ceil((L + 13 - c) / 1)); return { k: 'ridge', y: Math.min(up, down) }; }
  const rr = ribbonRow(c); if (Math.abs(r - rr) < 1.1 && c > 2 && c < 86) return { k: 'ribbon', y: -1 };
  if (c >= L + 13) return { k: 'pan', y: 0 };
  const sx = (c - 60) / 8.4, sz = (r - 33) / 8.2; if (sx * sx + sz * sz < 1 + 0.12 * Math.sin(Math.atan2(sz, sx) * 7)) return { k: stripeAt(c, r) ? 'stripe' : 'shelf', y: 0 };
  if (Math.hypot(c - CRATES[0], (r - CRATES[1]) * 1.05) < 6.6) return { k: 'flats', y: 0 };
  // the open plain: rust ground with low steps here and there, and terracotta drifts
  const n = Math.sin(c * 0.21 + 1.7) * Math.sin(r * 0.27 + 0.4) + 0.5 * Math.sin(c * 0.47 + r * 0.31);
  return { k: n > 0.95 ? 'step' : n < -0.55 ? 'drift' : 'plain', y: n > 0.95 ? 1 : n > 0.72 ? 0.5 : 0 }; }
// the ragged pale wind stripes of Striped Shelf, running from south-west to north-east
export const stripeAt = (c, r) => { const v = (c * 0.55 + r) / 3.1 + 0.28 * Math.sin(c * 0.9) + 0.14 * Math.sin(r * 1.7); return v - Math.floor(v) < 0.34; };

// ---- the landing places, close: 1 unit is one metre in `at`; x is east and z is south of spot 1 (levels/5-final-descent/BRIEF.md) ----
export const SPOTS = { 1: { at: [0, 0], size: 30 }, 2: { at: [0, -300], size: 30 }, 3: { at: [250, 0], size: 30 } };
export const LANDING = { squares: 48, square: 2 };          // the finest piece of ground, 48 by 48 squares of two metres

// where a Bouncer that went aside lies from its flag, as a direction in squares east and south (levels/3-sensor-fusion/BRIEF.md)
export const BOUNCER_WAY = { aside: [0.6, -0.8], long: [-0.8, 0.6] };
export const bouncerAt = (place, metres, way = 'aside') => { const [c, r] = ZONES[place].at, w = BOUNCER_WAY[way], k = metres / SQUARE_M; return [c + w[0] * k, r + w[1] * k]; };
// the storm comes from the west if the first choice is Striped Shelf and from the east if it is Pale Pan (levels/4-dust-storm/BRIEF.md)
export const STORM = { C: { from: 'west', neighbour: 'B', neighbourAt: ZONES.B.at, second: 'A', front: [51, 26] }, A: { from: 'east', neighbour: 'ridge', neighbourAt: [76, 40], second: 'C', front: [81, 40] } };

// ---- the levels, their times, their ports and where their signs stand on the Landing Chart (a share of the picture's width and height) ----
export const LEVELS = [
  { id: 'opening', n: 0, time: '06:10', port: 9421, sign: [0.42, 0.13], chart: 'ship' }, { id: 'trainer', n: 1, time: '07:00', port: 9422, sign: [0.55, 0.13], chart: 'ship' },
  { id: 'scout', n: 2, time: '08:30', port: 9423, sign: [0.68, 0.13], chart: 'ship' }, { id: 'fusion', n: 3, time: '10:15', port: 9424, sign: [0.43, 0.27], chart: 'fall' },
  { id: 'storm', n: 4, time: '12:40', port: 9425, sign: [0.24, 0.36], chart: 'sky' }, { id: 'descent', n: 5, time: '16:20', port: 9426, sign: null, chart: 'above' },
  { id: 'touchdown', n: 6, time: '16:50', port: 9427, sign: null, chart: 'ground' }, { id: 'studio', n: 7, time: null, port: 9428, sign: [0.24, 0.74], chart: 'table' },
  { id: 'closing', n: 8, time: '18:30', port: 9429, sign: [0.07, 0.56], chart: 'west' }];
export const PORTS = { basin: 9420, game: 9430 };

// ---- the cameras. A level gives one of these to the stage; `min` is the shape of the picture at which the shares of the briefs are exact ----
export const ASPECT = 1280 / 530;
export const CAMERAS = {
  opening: { eye: [0, 1.55, 4.2], at: [0, 1.72, -4], fov: 40 }, trainer: { eye: [0, 1.62, 3.3], at: [0, 1.12, -0.4], fov: 40 },
  scout: { eye: [0, 6.6, 5.1], at: [0, 0.35, 0.35], fov: 44 }, fusion: { eye: [0, 1.5, 3.4], at: [0, 1.32, 0], fov: 40 },
  storm: { eye: [0, 1.75, 3.6], at: [0, 1.38, 0], fov: 44 }, touchdown: { eye: [0, 0.55, 12.4], at: [0, 2.3, 0], fov: 44 },
  ground: { eye: [0.4, 1.75, 11.2], at: [0, 1.9, 0], fov: 40 }, closing: { eye: [0, 1.6, 8.2], at: [0, 1.75, 0], fov: 42 },
  chart: { eye: [0, 62, 56], at: [0, 0, 5.5], fov: 40 } };
// Final Descent. The land is drawn at UNIT units for one metre. Above 150 metres the drawn height is pressed together, because from the true height three
// places 300 metres apart would be one small dot; the figure on the screen is always the model's height (QUESTIONS.md, number 3).
// eye is in metres from spot 1 (east, up, south); yaw and pitch in radians; ring is the radius of a ground ring in metres
export const UNIT = 0.2;
export const DESCENT_CAMERAS = [
  { height: 1000, eye: [72, 424, 678], yaw: 0.035, pitch: 0.35, fov: 44, ring: 30 }, { height: 800, eye: [78, 362, 572], yaw: 0.032, pitch: 0.35, fov: 44, ring: 27 },
  { height: 400, eye: [89, 237, 372], yaw: 0.028, pitch: 0.346, fov: 44, ring: 20 }, { height: 150, eye: [96, 159, 294], yaw: 0.023, pitch: 0.29, fov: 44, ring: 17 },
  { height: 60, eye: [60, 66, 190], yaw: 0.02, pitch: 0.16, fov: 44, ring: 15 }, { height: 30, eye: [34, 36, 120], yaw: 0.02, pitch: 0.12, fov: 44, ring: 15 }];
export function descentCamera(h) { const L = DESCENT_CAMERAS; if (h >= L[0].height) return L[0]; if (h <= L[L.length - 1].height) return L[L.length - 1];
  const i = L.findIndex((q) => q.height <= h), a = L[i - 1], b = L[i], k = (a.height - h) / (a.height - b.height), m = (x, y) => x + (y - x) * k;
  return { height: h, eye: a.eye.map((v, j) => m(v, b.eye[j])), yaw: m(a.yaw, b.yaw), pitch: m(a.pitch, b.pitch), fov: 44, ring: m(a.ring, b.ring) }; }
// where a place on the ground (metres east and south of spot 1) falls on the picture, as shares of its width and height
export function onPicture(cam, [px, pz], aspect = ASPECT) { const dx = px - cam.eye[0], dy = -cam.eye[1], dz = pz - cam.eye[2], fx = Math.sin(cam.yaw), fz = -Math.cos(cam.yaw), f = dx * fx + dz * fz, r = dx * Math.cos(cam.yaw) + dz * Math.sin(cam.yaw), c = Math.cos(cam.pitch), s = Math.sin(cam.pitch), d = f * c - dy * s, y = dy * c + f * s, t = Math.tan(cam.fov * Math.PI / 360); return { x: 0.5 + r / d / t / aspect / 2, y: 0.5 - y / d / t / 2, d, perMetre: 1 / (d * t * 2) }; }
// the parts of the picture that no ground ring may touch: Petrel, the two screens, the corner (levels/5-final-descent/BRIEF.md)
export const DESCENT_KEEP = { petrel: [0.58, 0.10, 0.92, 0.60], beady: [0.02, 0.20, 0.24, 0.50], ping: [0.02, 0.54, 0.24, 0.90], corner: [0, 0, 0.07, 0.16] };

// ---- the expedition country: three kilometres south and west of the landing place (levels/7-expedition-studio/BRIEF.md) ----
// Places in metres from Dawdle's first place in the middle of the northern edge: x east, z south. drive is false where wheels cannot go
export const COUNTRY = { size: 1200, start: [120, 470], face: -Math.PI / 2, things: [
  { id: 'crystals', at: [-420, 170], r: 34, name: 'N14' }, { id: 'rock', at: [-470, 610], r: 60, name: 'N15' }, { id: 'step', at: [470, 330], r: 46, name: 'N16' }, { id: 'lip', at: [-120, -10], r: 40, name: 'N20' },
  { id: 'rover', at: [60, 860], r: 16, name: 'N17' }, { id: 'mast', at: [0, 420], r: 10, name: 'N18' }, { id: 'marbles', at: [380, 700], r: 40, name: 'N19' }, { id: 'devil', at: [180, 220], r: 14, name: null }, { id: 'bouncer', at: [-130, 1000], r: 8, name: null }] };
export const SUNSET = [-1, 0.053, -0.06];                  // where the sun stands at sunset, just above the skyline in the west
export const canDrive = (x, z) => Math.abs(x) < 600 && z > -90 && z < 1090 && !COUNTRY.things.some((t) => ['rock', 'step', 'lip'].includes(t.id) && Math.hypot(x - t.at[0], z - t.at[1]) < t.r * 0.8);

// ---- placing things at shares of the picture, for a camera { eye, at, fov } of CAMERAS. The width shares hold at both screen sizes because camera() below keeps the width ----
//   onWall(C, u, v, z)   the point at depth z seen at share u of the width and v of the height      onFloor(C, u, v, y)   the point at height y seen there
//   wide(C, z)           how many units the whole width of the picture holds at depth z              camera(C)            the camera function for a scene of the kit's stage
const basis = (C) => { const f = C.at.map((q, i) => q - C.eye[i]), n = Math.hypot(...f), F = f.map((q) => q / n), rl = Math.hypot(F[0], F[2]), R = [-F[2] / rl, 0, F[0] / rl], U = [R[1] * F[2] - R[2] * F[1], R[2] * F[0] - R[0] * F[2], R[0] * F[1] - R[1] * F[0]]; return { F, R, U, t: Math.tan(C.fov * Math.PI / 360) }; };
const ray = (C, u, v) => { const { F, R, U, t } = basis(C), a = (u - 0.5) * 2 * t * ASPECT, b = (0.5 - v) * 2 * t; return F.map((q, i) => q + R[i] * a + U[i] * b); };
export const onWall = (C, u, v, z) => { const d = ray(C, u, v), k = (z - C.eye[2]) / d[2]; return d.map((q, i) => C.eye[i] + q * k); };
export const onFloor = (C, u, v, y = 0) => { const d = ray(C, u, v), k = (y - C.eye[1]) / d[1]; return d.map((q, i) => C.eye[i] + q * k); };
export const shareOf = (C, p) => { const { F, R, U, t } = basis(C), d = p.map((q, i) => q - C.eye[i]), dot = (a) => a[0] * d[0] + a[1] * d[1] + a[2] * d[2], f = dot(F); return [0.5 + dot(R) / f / t / ASPECT / 2, 0.5 - dot(U) / f / t / 2]; };
// where Petrel stands on the ground of Touchdown, and in the closing, where its hold faces the three on the ramp
export const TOUCH_Z = -7.4, CLOSE_PETREL = { at: [9.5, 0, -3.4], turn: -2.697, ramp: 11 };
export const wide = (C, z) => Math.abs(onWall(C, 1, 0.5, z)[0] - onWall(C, 0, 0.5, z)[0]);
export const camera = (C) => (cam) => { cam.position.set(...C.eye); cam.up.set(0, 1, 0); cam.lookAt(...C.at); cam.near = C.near || 0.1; cam.far = C.far || 600; cam.fov = 2 * Math.atan(Math.tan(C.fov * Math.PI / 360) * ASPECT / cam.aspect) * 180 / Math.PI; };
