// The ride of the water bus (BRIEF.md step 3; DIRECTION.md section 6). It imports nothing, so that play.mjs can prove it under Node with
// world/path.js checkPath() and compareCamera().
//
// Everything is in the port's own units (port/layout.js: x to the east, z to the south, the quay top at y = 0). The world map of
// ../../../city-streets/journey/world.js is put round the port in a group moved by MAP_POS, so that the map's plot of Smart Port lies on the
// port: a point (x, z) of the world map is (x - 9, z - 117) here. A map square (sx, sz) is SQ(sx, sz).
export const MAP_POS = [-9, -117];
export const SQ = (sx, sz) => [(sx - 25.5) * 6 + MAP_POS[0], (sz + 5.5) * 6 + MAP_POS[1]];
export const toScene3 = (p) => [p[0] + MAP_POS[0], p[1], p[2] + MAP_POS[1]];
const riverX = (z) => -3.2 + Math.sin(z * 0.33) * 2.2;        // the centre of Eco Town's river, in map squares (world.js)

// where the water bus stops: in the harbour at the west end of the quay, heading north to the quay wall, beside Roll-call Square
export const STOP = [-19, 20.2];
// The way, in map squares: from the jetty on the river below Florence's house, down the river through the nature reserve (its bends a little
// gentler than the river's own, and always inside its banks), out on to the sea past the river mouth, east along the coast, and north through
// the harbour mouth to the quay. The points are joined by one smooth curve (Catmull-Rom), and the curve is measured in small steps.
const river = []; for (let z = 13; z <= 23.01; z += 1.25) river.push([-3.2 + (riverX(z) + 3.2) * 0.78, z]);
export const WAY = [
  ...river.map(([x, z]) => SQ(x, z)),
  SQ(-0.6, 25.2), SQ(2.6, 26.9), SQ(7, 27.3), SQ(12, 27.1), SQ(16.2, 26.3),
  [-40, 67], [-27, 56], [-20, 41], [STOP[0], STOP[1] + 10], STOP,
];

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const TAU = Math.PI * 2, near = (h, ref) => h - TAU * Math.round((h - ref) / TAU);
// heading h = atan2(-dz, dx), as in the other journeys (0: east, a quarter turn: north); every heading goes through near() so that it never jumps
function makeCurve(pts) { const P = [pts[0], ...pts, pts[pts.length - 1]], N = 40, out = [];
  const cr = (a, b, c, d, t) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
  for (let i = 1; i < P.length - 2; i++) for (let j = 0; j < N; j++) { const t = j / N; out.push([cr(P[i - 1][0], P[i][0], P[i + 1][0], P[i + 2][0], t), cr(P[i - 1][1], P[i][1], P[i + 1][1], P[i + 2][1], t)]); }
  out.push(pts[pts.length - 1]);
  const D = [0]; for (let i = 1; i < out.length; i++) D.push(D[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
  const H = []; let last = null; for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)]; let h = Math.atan2(-(b[1] - a[1]), b[0] - a[0]); if (last !== null) h = near(h, last); H.push(h); last = h; }
  const length = D[D.length - 1];
  const find = (d) => { d = clamp(d, 0, length); let lo = 0, hi = D.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (D[m] <= d) lo = m; else hi = m; } const k = D[hi] > D[lo] ? (d - D[lo]) / (D[hi] - D[lo]) : 0; return [lo, hi, k]; };
  return { length, at(d) { const [lo, hi, k] = find(d); return { x: lerp(out[lo][0], out[hi][0], k), z: lerp(out[lo][1], out[hi][1], k), h: lerp(H[lo], H[hi], k) }; } }; }
export const path = makeCurve(WAY);

// The times after the press on the sign, in seconds: the dive down to the water bus, and the ride (the brief: about 3 and 12)
export const TIMES = { dive: 3.0, ride: 12.0 };
// the water bus pulls away gently, runs at one speed and slows gently to its stop (a: the share of the time for pulling away, d: for slowing)
export const drive = (u, a = 0.1, d = 0.16) => { const v = 1 / (1 - a / 2 - d / 2); return u < a ? 0.5 * v * u * u / a : u < 1 - d ? v * (u - a / 2) : 1 - 0.5 * v * (1 - u) * (1 - u) / d; };

// The camera of the ride stays behind the boat. Its heading is the boat's heading averaged over the stretch of water around it (WIN units each
// way), so that it follows the river's bends calmly and never swings round the boat. BACK and UP are its distance and height behind the boat.
export const CAM = { WIN: 26, BACK: 14, UP: 14, LOOK: 12, FOV: 50 };   // high enough to stay over the trees on the river banks (run2 showed a tree filling the picture at 6.5)
export function camHeading(d) { const L = path.length, w = CAM.WIN, n = 24, h0 = path.at(clamp(d, 0, L)).h; let s = 0;
  for (let i = 0; i <= n; i++) { const q = clamp(d - w + 2 * w * i / n, 0, L); s += near(path.at(q).h, h0); } return s / (n + 1); }
// the camera at distance d along the way: eye, the point looked at (just ahead of the boat), and the field of view
export function rideCam(d) { const p = path.at(d), h = camHeading(d), fx = Math.cos(h), fz = -Math.sin(h);
  return { eye: [p.x - fx * CAM.BACK, CAM.UP, p.z - fz * CAM.BACK], at: [p.x + fx * CAM.LOOK, 0.8, p.z + fz * CAM.LOOK], fov: CAM.FOV, p, h }; }

// The child's camera at the quay (scene.js TOY_CAM is the same; copied so that Node can read this file), and where the camera settles after the stop
export const QUAY_CAM = { eye: [-33, 3.4, 7], at: [-4, -0.5, 5], fov: 50 };
// the turn of the camera in degrees in each second of the ride, for the check of 40 degrees a second
// (it gives the highest turn over any whole second, and where along the way it was)
export function turnRates(step = 0.05) { const hs = []; for (let t = 0; t <= TIMES.ride + 1e-9; t += step) hs.push(camHeading(drive(t / TIMES.ride) * path.length));
  for (let i = 1; i < hs.length; i++) hs[i] = near(hs[i], hs[i - 1]);
  const k = Math.round(1 / step); let max = 0, at = 0; for (let i = k; i < hs.length; i++) { const v = Math.abs(hs[i] - hs[i - k]) * 180 / Math.PI; if (v > max) { max = v; at = i * step; } }
  return { max, at }; }
