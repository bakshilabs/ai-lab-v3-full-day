// The capsule's ride from the Rescue Crew station to the gate of Rocket Base (BRIEF.md, step 3; DIRECTION.md section 6, items 4 to 6).
// It imports nothing, so that a plain Node script (route-check.mjs) can check it with ../../../world/path.js (checkPath and compareCamera).
//
// Units are those of the world map (../../../city-streets/journey/world.js, 6 units to a square): a place (x, z) in squares is (wx(x), wz(z)).
// The way, on the map's own roads (ROADS in world.js): out of the Rescue Crew station north along column 11.5, a gentle sideways step onto
// column 12.5, north round the east side of Eco Town, west along row -7.5, north along column 6.5 through Sky Routes, east along the top road
// (row -19.5), north along column 22.5 past Impossible Inventions, and east into the gate of Rocket Base at (26.5, -28.5).
const wx = (x) => (x - 25.5) * 6, wz = (z) => (z + 5.5) * 6;
export { wx, wz };
// each point is [x, z, r] in world units: r is the radius of the bend at that point
const R = 7;
export const PATH = [
  [wx(11.5), wz(11.3)],            // the Rescue Crew station, at the corner of its road
  [wx(11.5), wz(7.4), 16],         // north, then a gentle step east onto column 12.5
  [wx(12.5), wz(4.4), 16],
  [wx(12.5), wz(-7.5), R],         // north round the east side of Eco Town; west along row -7.5
  [wx(6.5), wz(-7.5), R],          // north along column 6.5, through Sky Routes
  [wx(6.5), wz(-19.5), R],         // east along the top road
  [wx(22.5), wz(-19.5), R],        // north past Impossible Inventions
  [wx(22.5), wz(-28.5), R],        // east into the gate
  [wx(25.9), wz(-28.5)]];
export const GATE = [wx(26.4), wz(-28.5)];
// the times after the press on the sign, in seconds: the dive to the convoy, the ride, and the fade to the lawn
export const TIMES = { dive: 3.0, ride: 8.4, fade: 0.5, settle: 2.0 };
// the escort drives this far ahead of the transporter, along the same path
export const LEAD = 11;

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k;
const TAU = Math.PI * 2, near = (h, ref) => h - TAU * Math.round((h - ref) / TAU);
// a path of straight pieces joined by arcs; heading h = atan2(-dz, dx) (a model built facing +x turns by rotation.y = h). One running heading: each
// piece's heading is moved by whole turns to within half a turn of the heading before it, so the headings never jump (rule T5)
export function makePath(pts) { const unit = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }, dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), head = (d) => Math.atan2(-d[1], d[0]);
  const parts = []; let from = pts[0], last = head(unit(pts[0], pts[1]));
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1], d0 = unit(a, b), h0 = near(head(d0), last); let to = b; const r = b[2] || R;
    if (c) { const d1 = unit(b, c), th = Math.acos(clamp(d0[0] * d1[0] + d0[1] * d1[1], -1, 1)), t = r * Math.tan(th / 2), side = Math.sign(d0[0] * d1[1] - d0[1] * d1[0]) || 1; to = [b[0] - d0[0] * t, b[1] - d0[1] * t];
      parts.push({ line: [from, to], len: dist(from, to), h: h0 }); const cen = [to[0] - d0[1] * side * r, to[1] + d0[0] * side * r]; parts.push({ cen, r, a0: Math.atan2(to[1] - cen[1], to[0] - cen[0]), th: th * side, len: r * th, h0, h1: h0 - th * side, bend: true }); from = [b[0] + d1[0] * t, b[1] + d1[1] * t]; last = h0 - th * side; }
    else parts.push({ line: [from, to], len: dist(from, to), h: h0 }); last = parts[parts.length - 1].h1 ?? parts[parts.length - 1].h; }
  const length = parts.reduce((n, p) => n + p.len, 0);
  // where the bends are, as distances along the path (for the speed)
  const bends = []; { let s = 0; for (const p of parts) { if (p.bend && Math.abs(p.th) > 0.6) bends.push([s, s + p.len]); s += p.len; } }
  return { length, bends, at(d) { const over = d - length; d = clamp(d, 0, length); for (const p of parts) { if (d > p.len && p !== parts[parts.length - 1]) { d -= p.len; continue; } const k = p.len ? clamp(d / p.len) : 0;
      if (p.line) { const L = p.line, ex = over > 0 ? over / (p.len || 1) : 0; return { x: lerp(L[0][0], L[1][0], k + ex), z: lerp(L[0][1], L[1][1], k + ex), h: p.h }; }
      const a = p.a0 + p.th * k; return { x: p.cen[0] + Math.cos(a) * p.r, z: p.cen[1] + Math.sin(a) * p.r, h: lerp(p.h0, p.h1, k) }; } } }; }
export const path = makePath(PATH);

// ---- the speed: the convoy pulls away gently, runs at one speed, takes each right-angled corner at about a third of that speed, as a long transporter must,
// and slows gently to its stop. The times are worked out once, in small steps, as the distance along the path at each moment of the ride.
const SLOW = 0.34, EASE_D = 26;      // the share of the full speed in a corner, and the distance over which the convoy slows before it and speeds up after it
const speedShape = (d) => { let k = 1; for (const [a, b] of path.bends) { const m = d < a ? a - d : d > b ? d - b : 0, s = clamp(m / EASE_D); k = Math.min(k, SLOW + (1 - SLOW) * s * s * (3 - 2 * s)); }
  const st = clamp(d / 18), en = clamp((path.length - d) / 30); return k * Math.max(0.08, Math.min(st * (2 - st) * 0.92 + 0.08, en * (2 - en) * 0.96 + 0.04)); };
const N = 2400; const DT = []; { let tot = 0; const step = path.length / N; for (let i = 0; i < N; i++) { const v = speedShape((i + 0.5) * step); tot += step / v; DT.push(tot); } for (let i = 0; i < N; i++) DT[i] /= tot; }
// the distance along the path at share u of the ride (0 to 1); it only grows
export function distAt(u) { u = clamp(u); let lo = 0, hi = N - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (DT[m] < u) lo = m + 1; else hi = m; } const t0 = lo ? DT[lo - 1] : 0, t1 = DT[lo], k = t1 > t0 ? (u - t0) / (t1 - t0) : 0; return (lo + k) * path.length / N; }

// ---- the camera of the ride: behind the transporter and a little to its left, high enough to see the escort, the road ahead and the people of each
// town. Its heading is the transporter's, smoothed over time so that it never turns by more than 40 degrees in a second (rule T4); it is always on the
// transporter's left-hand side and behind it.
const SMOOTH = 0.6;
export const RIG = { ang: 192, rad: 30, up: 15, at: [16, 1, -6.24], fov: 52 };
const M = 1200, RATE = 37; const CH = []; {
  // the transporter's heading at each moment, averaged over about SMOOTH seconds (three passes, close to a soft bell)
  const hs = []; for (let i = 0; i <= M; i++) { const d = distAt(i / M), p = path.at(d); hs.push(i ? near(p.h, hs[i - 1]) : p.h); }
  const w = Math.max(1, Math.round(SMOOTH / TIMES.ride * M)); let a = hs.slice();
  for (let pass = 0; pass < 3; pass++) { const b = []; for (let i = 0; i <= M; i++) { let s = 0, n = 0; for (let j = i - w; j <= i + w; j++) { s += a[Math.max(0, Math.min(M, j))]; n++; } b.push(s / n); } a = b; }
  // then held to at most RATE degrees a second (rule T4): followed forwards in time and backwards in time, and the two halves averaged, so that the
  // camera neither lags behind a corner nor turns before it
  const r = RATE * Math.PI / 180 * TIMES.ride / M, fw = [a[0]], bw = []; bw[M] = a[M];
  for (let i = 1; i <= M; i++) fw.push(fw[i - 1] + Math.max(-r, Math.min(r, a[i] - fw[i - 1])));
  for (let i = M - 1; i >= 0; i--) bw[i] = bw[i + 1] + Math.max(-r, Math.min(r, a[i] - bw[i + 1]));
  for (let i = 0; i <= M; i++) CH.push((fw[i] + bw[i]) / 2); }
export const camHeading = (u) => { const f = clamp(u) * M, i = Math.min(M - 1, Math.floor(f)), k = f - i; return CH[i] + (CH[i + 1] - CH[i]) * k; };
// a point measured from a place p along heading h: ahead, up, and to the right (side > 0)
export const local = (ahead, up, side, p, h, y0 = 0) => [p.x + Math.cos(h) * ahead + Math.sin(h) * side, y0 + up, p.z - Math.sin(h) * ahead + Math.cos(h) * side];
export function rideCam(u) { const d = distAt(u), p = path.at(d), h = camHeading(u), a = RIG.ang * Math.PI / 180;
  return { eye: local(Math.cos(a) * RIG.rad, RIG.up, Math.sin(a) * RIG.rad, p, h), at: local(RIG.at[0], RIG.at[1], RIG.at[2], p, h), fov: RIG.fov, p, d, h: p.h, camH: h }; }
