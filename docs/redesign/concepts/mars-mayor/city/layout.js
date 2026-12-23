// Mars Mayor: the plot of the city as plain data, with no drawing in it, so that a Node script can read it. One unit is a metre; x runs east and z runs south; the middle of the Great Dome is 0, 0.
// The plot is 40 by 28 squares of 4 metres. Every camera of the briefs is in CAMERAS, and every place that a level puts something on is in PLACES, STOPS and MARKS.
export const SQUARE = 4, PLOT = { w: 40, d: 28 }, ASPECT = 2.17;
// the child's flag. None of the five is the button yellow (W33); the white one has a wide stripe
export const FLAGS = { leaf: { hex: '#4c9b52' }, teal: { hex: '#1f9e98' }, blue: { hex: '#2f4a9a' }, coral: { hex: '#d9524a' }, white: { hex: '#f4f1ea', stripe: '#c8452f' } };
export const EMBLEMS = ['dome', 'star', 'sprout', 'wheel', 'mountain'];   // W34
// the four neighbourhoods (W13 to W16), each with a colour, an emblem that tells it without colour, and its homes
export const HOODS = { dome: { word: 'W13', colour: '#4c9b52', emblem: 'leaf', homes: 24, at: [-44, 0, -16] }, green: { word: 'W14', colour: '#1f9e98', emblem: 'sprout', homes: 10, at: [59, 0, -3] }, night: { word: 'W15', colour: '#2f4a8f', emblem: 'moon', homes: 10, at: [-40, 0, 62] }, far: { word: 'W16', colour: '#f2ece2', trim: '#b9503c', emblem: 'mountain', homes: 6, at: [76, 8.5, -52] } };
export const GREAT = { x: 0, z: 0, r: 24, h: 19 }, GARDENS = { x: -44, z: -16, r: 15, h: 12 }, EAST = { x: 34, z: 30, r: 9, h: 7.5 };   // EAST is the empty dome of card 8 and of the false order
export const HALL = { x: 0, front: -8, back: -17, floors: [{ w: 18, y: 0, h: 3.8 }, { w: 14, y: 3.8, h: 3.3 }, { w: 10.4, y: 7.1, h: 3.2 }], roof: 10.3, sill: 0.8 }, STEP = { h: 0.2, d: 0.5, n: 4, w: 9 };
export const FOUNTAIN = { x: 0, z: 2.6, r: 2.1 }, STREET = { x0: 23, x1: 43, z: -6, w: 12, h: 7 };
export const RIDGE = { terrace: 8.5, deck: 17.65 };   // Far Ridge stands on the lowest terrace of Longridge; the lookout's floor
export const LANDING = { x: -58, z: -58 }, SOLAR = { x: 14, z: 62, nx: 5, nz: 4 }, STORE = { x: -3, z: 42 }, TANK = { x: -46, z: 46 }, ICE = { x: -62, z: 58 }, SIGNAL = { x: -122, z: 88, y: 5 }, GREENHOUSES = { x: 59, z: 18, n: 6 };
// the one raised rail, as points that a smooth curve runs through: Signal Ridge, Night Works, round the back of the Town Hall, the Square, Greenhouse Row and up to Far Ridge
export const RAIL = [[-128, 6.6, 80], [-112, 6.4, 79], [-88, 3.4, 78], [-58, 2.4, 78], [-34, 2.2, 74], [-21, 2.0, 58], [-20.5, 1.6, 36], [-19.5, 0.9, 20], [-19.4, 0.55, 6], [-18, 0.5, -6], [-12.6, 0.5, -14.6], [-6, 0.5, -19.2], [4, 0.5, -19.6], [12.6, 0.5, -14.6], [17.6, 0.5, -7], [18.2, 0.5, 1], [19.6, 0.7, 7], [27, 1.6, 10.6], [40, 2.2, 7.4], [52, 2.2, 4.6], [66, 2.6, 4.2], [80, 4, -3], [89, 6.8, -17], [91, 9.1, -31], [87, 9.3, -43]];
// stops, as a share of the rail that tram.js works out from the nearest point
export const STOPS = { signal: [-124, 80], night: [-34, 74], square: [18.2, 1], green: [54, 4.6], far: [89.6, -37] };
// the twelve places of City Crisis: where each plate's stalk stands (x, y, z). Places 11 and 12 are the two turn posts. The shortage's own places are in WATER
export const PLACES = [null, [32.46, 8.17, -5.33], [-40.07, 12.39, 46.37], [79.4, 11.9, -42.72], [-28.2, 12.2, 84.96], [-41.97, 1.64, -17.7], [60.33, 8, -6.67], [-37.66, 12.33, 67.89], [71.97, 12.98, -50.09], [52.94, 11.03, 15.39], [6.33, 5.72, -4.54], [-45.69, -0.54, 3.46], [63.77, 0.8, -0.29]];
export const WATER = [null, PLACES[1], [37.75, 8.18, 1.31], PLACES[5], PLACES[6], PLACES[7], PLACES[8], PLACES[9], [-12.61, -5.45, -3.06], PLACES[10], [-56, 9, 60], PLACES[11], PLACES[12]];
// the old water tower of level 5's fourth look ahead, in the south-west of the Great Dome: the tank stands on four legs `leg` from the middle
export const TOWER = { x: -9, z: 15, h: 7, leg: 2.35 };
// where the marks of the child's choices stand (DIRECTION.md, section 5) and where the signboards of the city map stand (section 7)
// sort: the eight pairs of plates of Mayor for a Day, in two rows round the fountain, card 1 first: [x, z, size, height of the lower plate]
export const MARKS = { sort: [[4.5, -3.2, 1, 0.94], [1.5, -3.2, 1, 0.94], [-1.5, -3.2, 1, 0.94], [-4.5, -3.2, 1, 0.94], [5.85, 1.8, 1.25, 0.7], [1.95, 1.8, 1.25, 0.7], [-1.95, 1.8, 1.25, 0.7], [-5.85, 1.8, 1.25, 0.7]], squares: [-3, 0, 42], bunting: [8, 0, 4], plates: [0, 0, 5.5], bell: [2.2, 1, -7.8], plaque: [-1.9, 1.9, -7.9] };
export const SIGNS = { opening: [4.5, 0, -3.6], sort: [-3.5, 0, -7], storm: [-3, 0, 45], tram: [14.5, 0, 9], rule: [-3.4, 0, 6.4], charter: [-7.5, 0, -7], day: [3.6, 10.3, -9], creative: [-78, 0, -58], closing: [-3.6, 10.3, -9] };
// the cameras: eye, at, fov, the look of the hour (sky.js), the place the shadows are drawn round and half its width
const cam = (eye, at, fov, look, focus, half, o = {}) => ({ eye, at, fov, look, focus, half, y: 0, minAspect: ASPECT, still: true, ...o });
export const CAMERAS = {
  opening: cam([0, 1.6, -0.5], [0, 1.56, -6.6], 34.5, 'opening', [0, -8], 16),
  office: cam([0, 5.45, -14.6], [0, 4.42, -8.6], 40, 'office', [0, -8], 18, { room: 'office', y: 4 }),
  lookout: cam([96, 20, -60], [96 - 78.8, 20 - 26.2, -60 + 61.6], 40, 'dust', [40, -10], 95, { y: 4 }),
  revolt: cam([4.2, 1.65, 1.2], [14.6, 0.35, 1.2], 38, 'washed', [10, 1], 17),
  absurd: cam([0.4, 1.7, 15.6], [0.4, 2.0, -8], 33, 'early', [0, 0], 19),
  rule: cam([-8.3, 1.95, -11.5], [-1.5, 1.72, -11.6], 41, 'rule', [-5, -12], 9, { room: 'rule' }),
  gallery: cam([-4.3, 8.72, -15.6], [3.2, 8.55, -13.3], 43, 'gold', [6, -10], 24, { room: 'gallery', y: 5 }),
  clinic: cam([24.6, 1.6, -4.4], [34, 2.0, -7.2], 42, 'noonDust', [33, -6], 15),
  // My Mars City: the three steps of nearer and further. The level opens on the middle one
  plot: cam([-6.5, 16, 39], [-6.5, 3.4, 0], 40, 'noon', [0, 0], 44, { plot: true }), plotFar: cam([-7, 28, 56], [-7, 8.5, -4], 44, 'noon', [0, 0], 50, { plot: true }), plotNear: cam([-6.5, 9, 24], [-6.5, 2.5, -4], 40, 'noon', [0, 0], 34, { plot: true }),
  terrace: cam([2.6, 11.95, -16.2], [-4.6, 11.45, -7.4], 42, 'sunset', [-2, -10], 14, { y: 8, room: 'terrace' }),
  tower: cam([0.5, 1.9, 19.5], [-9, 3.7, 14.4], 46, 'gold', [-7, 14], 16),   // only for the proof of the old water tower: level 5 sets its own
  map: cam([-92, 74, 142], [12, -6, -4], 36, 'map', [0, 10], 110),
  wide: cam([-40, 30, 90], [6, 2, 0], 40, 'noon', [0, 10], 90) };
// ---- the geometry of a picture: shares of its width (u) and height (v), in the frame of a camera ----
const sub = (a, b) => a.map((q, i) => q - b[i]), dot = (a, b) => a.reduce((s, q, i) => s + q * b[i], 0), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a); return a.map((q) => q / l); };
export function frame(C, aspect = ASPECT) { const f = unit(sub(C.at, C.eye)), r = unit(cross(f, [0, 1, 0])), up = cross(r, f), t = Math.tan(C.fov * Math.PI / 360); return { f, r, up, t, tx: t * Math.max(aspect, C.minAspect || 0) }; }
export const ray = (C, u, v) => { const F = frame(C), a = (u - 0.5) * 2 * F.tx, b = (0.5 - v) * 2 * F.t; return F.f.map((q, i) => q + F.r[i] * a + F.up[i] * b); };
export const at = (C, u, v, d) => ray(C, u, v).map((q, i) => C.eye[i] + q * d);                     // the point at a share of the picture, d metres into it
export const onFloor = (C, u, v, y = 0) => { const q = ray(C, u, v), k = (y - C.eye[1]) / q[1]; return C.eye.map((e, i) => e + q[i] * k); };   // where that share meets the floor
export const share = (C, p) => { const F = frame(C), q = sub(p, C.eye), d = dot(q, F.f); return { u: 0.5 + dot(q, F.r) / d / F.tx / 2, v: 0.5 - dot(q, F.up) / d / F.t / 2, d }; };
export const facing = (C, p) => Math.atan2(C.eye[0] - p[0], C.eye[2] - p[2]);                          // the turn that makes a thing at p look at the camera
