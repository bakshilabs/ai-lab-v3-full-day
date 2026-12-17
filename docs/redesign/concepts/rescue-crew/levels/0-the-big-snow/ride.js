// The Big Snow: the ride of Bo's snowplough (BRIEF.md step 2; DIRECTION.md section 6, item 3). It imports nothing, so that play.mjs can prove it
// under Node with world/path.js checkPath() and compareCamera().
//
// Everything is in the valley's own units (../../valley/layout.js: x to the east, z to the south). The plough starts on the quay of Smart Port at
// the valley's east edge, drives west along Bridge Road, crosses the stone bridge, climbs the bridge hill past Mrs Pell's hut, turns at Beacon
// Cross into the station's drive and slows to a stop in the yard. The points are joined by one smooth curve (Catmull-Rom) measured in small steps.
// A heading here is atan2(dx, dz), the same as a vehicle's rotation.y in the valley (0: south, a quarter turn: east).
export const WAY = [[74, 3.2], [68, 3], [62, 3], [56, 3], [50, 3], [44, 3], [39, 3], [33, 3], [27, 3], [22.5, 3.4], [18.4, 4.8], [14.2, 6.3], [10.6, 7.3], [7.4, 7.9]];

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
const TAU = Math.PI * 2, near = (h, ref) => h - TAU * Math.round((h - ref) / TAU);
function makeCurve(pts) { const P = [pts[0], ...pts, pts[pts.length - 1]], N = 40, out = [];
  const cr = (a, b, c, d, t) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
  for (let i = 1; i < P.length - 2; i++) for (let j = 0; j < N; j++) { const t = j / N; out.push([cr(P[i - 1][0], P[i][0], P[i + 1][0], P[i + 2][0], t), cr(P[i - 1][1], P[i][1], P[i + 1][1], P[i + 2][1], t)]); }
  out.push(pts[pts.length - 1]);
  const D = [0]; for (let i = 1; i < out.length; i++) D.push(D[i - 1] + Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]));
  const H = []; let last = null; for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)]; let h = Math.atan2(b[0] - a[0], b[1] - a[1]); if (last !== null) h = near(h, last); H.push(h); last = h; }
  const length = D[D.length - 1];
  const find = (d) => { d = clamp(d, 0, length); let lo = 0, hi = D.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (D[m] <= d) lo = m; else hi = m; } const k = D[hi] > D[lo] ? (d - D[lo]) / (D[hi] - D[lo]) : 0; return [lo, hi, k]; };
  return { length, at(d) { const [lo, hi, k] = find(d); return { x: lerp(out[lo][0], out[hi][0], k), z: lerp(out[lo][1], out[hi][1], k), h: lerp(H[lo], H[hi], k) }; } }; }
export const path = makeCurve(WAY);

// The times in seconds after the press on the sign: the dive from the map, the ride, and the night passing (the brief: 3, 12 and 4)
export const TIMES = { dive: 3.0, ride: 12.0, night: 4.0 };
// the plough pulls away gently, runs at one speed and slows gently to its stop (a: the share of the time for pulling away, d: for slowing)
export const drive = (u, a = 0.12, d = 0.18) => { const v = 1 / (1 - a / 2 - d / 2); u = clamp(u); return u < a ? 0.5 * v * u * u / a : u < 1 - d ? v * (u - a / 2) : 1 - 0.5 * v * (1 - u) * (1 - u) / d; };

// The camera of the ride stays on one side of the plough (its left, the north side of Bridge Road), a little behind it and above it. Its heading is
// the plough's heading averaged over the stretch of road around it (WIN units each way), so that it follows the bends calmly.
export const CAM = { WIN: 9, BACK: 7.5, SIDE: 6.2, UP: 4.2, LOOK: 5, FOV: 50 };
export function camHeading(d) { const L = path.length, w = CAM.WIN, n = 20, h0 = path.at(clamp(d, 0, L)).h; let s = 0;
  for (let i = 0; i <= n; i++) { const q = clamp(d - w + 2 * w * i / n, 0, L); s += near(path.at(q).h, h0); } return s / (n + 1); }
// the camera at distance d along the way: eye and the point looked at (heights are added by the scene above the ground), and the heading it looks along
export function rideCam(d) { const p = path.at(d), h = camHeading(d), fx = Math.sin(h), fz = Math.cos(h), lx = fz, lz = -fx;   // l: the plough's left
  const eye = [p.x - fx * CAM.BACK + lx * CAM.SIDE, CAM.UP, p.z - fz * CAM.BACK + lz * CAM.SIDE], at = [p.x + fx * CAM.LOOK, 0.9, p.z + fz * CAM.LOOK];
  return { eye, at, fov: CAM.FOV, p, h, look: Math.atan2(at[0] - eye[0], at[2] - eye[2]) }; }
// the turn of the camera in degrees in each second of the ride (the highest over any whole second, and when)
export function turnRates(step = 0.05) { const hs = []; for (let t = 0; t <= TIMES.ride + 1e-9; t += step) hs.push(rideCam(drive(t / TIMES.ride) * path.length).look);
  for (let i = 1; i < hs.length; i++) hs[i] = near(hs[i], hs[i - 1]);
  const k = Math.round(1 / step); let max = 0, at = 0; for (let i = k; i < hs.length; i++) { const v = Math.abs(hs[i] - hs[i - k]) * 180 / Math.PI; if (v > max) { max = v; at = i * step; } }
  return { max, at }; }
