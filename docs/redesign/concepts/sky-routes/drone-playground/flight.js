// The flying of the Drone Playground: the flight of Pilot Licence (../levels/1-pilot-licence/level.js), copied with its numbers unchanged
// (../game/PART-2-PLAN.md, section 8.3). Everything that counts, warns, records or adds other craft is left out. What is new here is marked "new".
//
//   const FL = makeFlight({ town, tell, onNear, onHoop })
//     FL.F            the drone's own state: x, y, z, h (heading), phase, held, down, vy, near
//     FL.flyStep(dt), FL.downStep(dt)   one step of the flight, and one step of coming down (gives back the speed at the touch, or null)
//     FL.followView(dt), FL.turnCamera(dt)   the view behind the drone
//     FL.targets      the places to land on: { place, at: [x, y, z], pad } (pad: 0.3 where a pad lies, 0 on the launch point)
import { groundAt, kindAt, toWorld, PLACES, POINTS, HILL_HOMES } from '../district/layout.js';
import { makeWeight } from './weight.js';

const ST = PLACES.skyTower, LAUNCH = POINTS.launch;
export const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
export const TURN = 70 * Math.PI / 180, TILT = 12 * Math.PI / 180;
const NEAR = 6;   // new: within 6 units of a pad across the ground, its ring glows

export function makeFlight({ town, tell, onNear, onStep }) {
  // the towers that cannot be flown through, and the three wind turbines of North Fields
  const TOWERS = [{ id: 'sky', sky: true, x: ST.x, z: ST.z, top: 36 },
    ...[[-12.6, -17.3, 4.6, 4.4, 22], [-5, -25.4, 4, 3.2, 28], [-6.5, -17, 4.4, 3.8, 25]].map(([x, z, w, d, h], i) => ({ id: `glass${i}`, x1: x - w / 2 - 0.2, x2: x + w / 2 + 0.2, z1: z - d / 2 - 0.2, z2: z + d / 2 + 0.2, top: h + 1.7 }))];
  const TURBINES = PLACES.northFields.turbines.map(([c, r], i) => { const w = toWorld(c, r); return { id: `turbine${i}`, turb: true, x: w.x, z: w.z, top: 22.3 }; });
  const towerBox = (T, y) => { if (T.turb) return y > 9.8 ? { x1: T.x - 6.2, x2: T.x + 6.2, z1: T.z - 0.8, z2: T.z + 2.2 } : { x1: T.x - 0.8, x2: T.x + 0.8, z1: T.z - 0.8, z2: T.z + 0.8 }; if (!T.sky) return T; const h = y > 28.5 ? 4.9 : 2.25; return { x1: T.x - h, x2: T.x + h, z1: T.z - h, z2: T.z + h }; };
  const HILL = new Set(HILL_HOMES.map(([c, r]) => `${c},${r}`)), ROOF = new Map();
  for (const h of town.homes) ROOF.set(`${h.c},${h.r}`, h.y + (HILL.has(`${h.c},${h.r}`) ? 4 : 5));
  const sq = (x, z) => [Math.floor(x / 6 + 14.5), Math.floor(z / 6 + 11.5)];
  function roofAt(x, z) { const [c, r] = sq(x, z), k = kindAt(c, r); if (k === 'hospital') return 15.3; if (k === 'depot') return 5; if (k === 'market') return 6.3; if (k === 'fireStation') return 6.5; if (k === 'school' && r === 13) return 7; return ROOF.get(`${c},${r}`) ?? 0; }
  const floorAt = (x, z) => Math.max(groundAt(x, z) + 3, roofAt(x, z) + 2);

  const F = { phase: 'ground', x: LAUNCH[0], y: LAUNCH[1] + 0.17, z: LAUNCH[2], h: -Math.PI / 2, vy: 0, held: false, down: false, landTo: null, auto: null, autoDone: null, touchRes: null,
    target: null, returning: false, restOff: 0.17, rate: 0, sp: 7, pitch: 0, roll: 0, go: 1, out: 0, near: null, left: true }, W = makeWeight();   // W: how the drone leans and its parcel swings (the engagement round, SR-1)
  let camH = F.h; const targets = [];

  // ---- the view behind the drone ----
  const inTowerM = (x, y, z, m) => TOWERS.some((T) => { if (y > (T.sky ? 34.5 : T.top) + m) return false; const b = towerBox(T, y); return x > b.x1 - m && x < b.x2 + m && z > b.z1 - m && z < b.z2 + m; });
  const eyeFor = (a, u, d = 7) => { const h = camH + a; return [F.x - Math.sin(h) * d, F.y + 3 + u, F.z - Math.cos(h) * d]; };
  function clearTo(e) { for (let i = 1; i <= 24; i++) { const t = i / 24; if (inTowerM(F.x + (e[0] - F.x) * t, F.y + (e[1] - F.y) * t, F.z + (e[2] - F.z) * t, 1.6)) return false; } return true; }
  function nearTower(e) { let m = 0; for (const d of [10, 9, 8, 7, 6, 5]) { if (inTowerM(e[0], e[1], e[2], d)) m = (10 - d) * 0.24; else break; }
    const at = [F.x + Math.sin(camH) * 10, F.y, F.z + Math.cos(camH) * 10], h0 = Math.atan2(at[0] - e[0], at[2] - e[2]), p0 = Math.atan2(at[1] - e[1], Math.hypot(at[0] - e[0], at[2] - e[2]));
    for (const da of [-0.5, -0.25, 0, 0.25, 0.5]) for (const dp of [-0.25, 0, 0.25]) for (const r of [3, 5, 7, 9, 11]) {
      const h = h0 + da, pp = p0 + dp, q = [e[0] + Math.sin(h) * Math.cos(pp) * r, e[1] + Math.sin(pp) * r, e[2] + Math.cos(h) * Math.cos(pp) * r];
      if (inTowerM(q[0], q[1], q[2], 0)) { m += (12 - r) * 0.04; break; } }
    return m; }
  const CANDS = [[0, 0], [0.45, 0], [-0.45, 0], [0, 5], [0.8, 3], [-0.8, 3], [0, 10], [1.2, 6], [-1.2, 6], [1.6, 9], [-1.6, 9], [0, 16], [0.8, 12], [-0.8, 12], [0, 22]], CO = { a: 0, u: 0 };
  function followView(dt = 0) {
    let best = null, bc = 1e9; for (const [a, u] of CANDS) { const e = eyeFor(a, u), cost = Math.abs(a) + u * 0.08 + 0.5 * Math.abs(a - CO.a) + 0.03 * Math.abs(u - CO.u) + nearTower(e); if (cost < bc && clearTo(e) && !inTowerM(e[0], e[1], e[2], 5)) { best = [a, u]; bc = cost; } }
    if (!best) best = [CO.a, 16]; const kk = 1 - Math.exp(-dt / 0.28); CO.a += (best[0] - CO.a) * kk; CO.u += (best[1] - CO.u) * kk;
    let e = eyeFor(CO.a, CO.u); if (!clearTo(e)) { for (let i = 20; i >= 3; i--) { const d = 7 * i / 20, q = eyeFor(CO.a, CO.u * i / 20, d); if (clearTo(q)) { e = q; break; } } }
    return { eye: e, at: [F.x + Math.sin(camH) * 10, F.y, F.z + Math.cos(camH) * 10], fov: 60 }; }
  const turnCamera = (dt) => { camH += wrap(F.h - camH) * (1 - Math.exp(-dt / 0.33)); };

  // ---- the pointer over the picture ----
  const PTR = { x: 0, y: 0, inside: false };
  const dz = (v, z) => (Math.abs(v) <= z ? 0 : Math.sign(v) * (Math.abs(v) - z) / (1 - z));
  function autoPointer() { const A = F.auto; let p = A.pts[A.i]; while (A.i < A.pts.length - 1 && Math.hypot(p[0] - F.x, p[2] - F.z) < 8) p = A.pts[++A.i];
    const err = wrap(Math.atan2(p[0] - F.x, p[2] - F.z) - F.h), rate = clamp(err * 2.5, -TURN, TURN), t = -rate / TURN, px = Math.abs(t) < 0.01 ? 0 : Math.sign(t) * (0.1 + 0.9 * Math.abs(t));
    const cr = clamp((p[1] - F.y) * 1.5, -5, 5) / 5, py = Math.abs(cr) < 0.01 ? 0 : Math.sign(cr) * (0.12 + 0.88 * Math.abs(cr)); return [px, py]; }

  function flyStep(dt) {
    let px = 0, py = 0; if (F.auto) [px, py] = autoPointer(); else if (PTR.inside) { px = PTR.x; py = PTR.y; }
    // new: with the pointer out of the picture for half a second the drone slows to a stop in 0.6 seconds and hovers; it flies on when the pointer is back
    F.out = F.auto || PTR.inside ? 0 : F.out + dt; F.go = clamp(F.go + (F.out >= 0.5 ? -dt : dt) / 0.6, 0, 1);
    const held = F.auto ? !!F.auto.slow : F.held, tIn = dz(clamp(px, -1, 1), 0.1), cIn = dz(clamp(py, -1, 1), 0.12);
    // more than 12 units outside the plot: it turns back by itself towards the Sky Tower
    const out = ((F.x + 3) / 96) ** 2 + ((F.z + 3) / 75) ** 2 > 1, inPlot = ((F.x + 3) / 84) ** 2 + ((F.z + 3) / 63) ** 2 < 1;
    if (out && !F.returning) { F.returning = true; tell(); } if (F.returning && inPlot) F.returning = false;
    let rate = -tIn * TURN; if (F.returning) rate = clamp(wrap(Math.atan2(ST.x - F.x, ST.z - F.z) - F.h) * 1.5, -TURN * 0.6, TURN * 0.6); rate *= F.go;
    F.h = wrap(F.h + rate * dt); F.rate = rate;
    const sp = W.speed(held ? 2.5 : 7, dt) * F.go; F.sp = sp; const x0 = F.x, y0 = F.y, z0 = F.z; F.x += Math.sin(F.h) * sp * dt; F.z += Math.cos(F.h) * sp * dt;
    F.y += cIn * 5 * dt * F.go;
    // never lower than 3 above the ground or 2 above a roof: it rises by itself, looking a little ahead so that it is never inside a wall
    const fl = Math.max(floorAt(F.x, F.z), ...[4, 8, 12].map((d) => floorAt(F.x + Math.sin(F.h) * d, F.z + Math.cos(F.h) * d)));
    if (F.y < fl) F.y = Math.min(fl, F.y + 12 * dt); F.y = Math.min(34, Math.max(F.y, floorAt(F.x, F.z)));
    towersPush(dt); W.tick(dt, { rate }); F.pitch = W.pitch * F.go; F.roll = W.roll; F.cIn = cIn * F.go; F.slow = held;
    // new: the nearest pad or launch point within 6 units. The place the drone has just left counts only once it has flown away from it
    let best = null, bd = NEAR; for (const t of targets) { const d = Math.hypot(t.at[0] - F.x, t.at[2] - F.z); if (d < bd) { best = t; bd = d; } }
    if (!F.left) { if (!best || best.place !== F.from) F.left = true; else best = null; }
    if (best !== F.near) { F.near = best; onNear(best); }
    onStep(x0, y0, z0, dt);
  }
  // within 3 units of a tower wall and lower than 2 above its top: pushed gently round it, and turned along the wall. Never a crash, never a stop
  function towersPush(dt) {
    let nx = 0, nz = 0, any = false;
    for (const T of [...TOWERS, ...TURBINES]) { if (F.y >= T.top + 2) continue; const b = towerBox(T, F.y);
      let qx = clamp(F.x, b.x1, b.x2), qz = clamp(F.z, b.z1, b.z2), ux = F.x - qx, uz = F.z - qz, d = Math.hypot(ux, uz);
      if (d >= 3) continue;
      if (d < 1e-4) { const o = [[F.x - b.x1, -1, 0], [b.x2 - F.x, 1, 0], [F.z - b.z1, 0, -1], [b.z2 - F.z, 0, 1]].sort((p, q) => p[0] - q[0])[0]; ux = o[1]; uz = o[2];
        if (ux) { F.x = (ux < 0 ? b.x1 : b.x2) + ux * 1.2; } else { F.z = (uz < 0 ? b.z1 : b.z2) + uz * 1.2; } d = 1.2; }
      else { ux /= d; uz /= d; const k = (3 - d) * Math.min(1, dt * 6); F.x += ux * k; F.z += uz * k;
        qx = clamp(F.x, b.x1, b.x2); qz = clamp(F.z, b.z1, b.z2); const d2 = Math.hypot(F.x - qx, F.z - qz); if (d2 < 1.2) { F.x = qx + ux * 1.2; F.z = qz + uz * 1.2; } }
      nx += ux * (3 - d); nz += uz * (3 - d); any = true; }
    if (!any) return; const n = Math.hypot(nx, nz) || 1; nx /= n; nz /= n; const fx = Math.sin(F.h), fz = Math.cos(F.h);
    if (fx * nx + fz * nz < 0.2) { let tx = -nz, tz = nx; if (tx * fx + tz * fz < 0) { tx = -tx; tz = -tz; } F.h = wrap(F.h + wrap(Math.atan2(tx, tz) - F.h) * Math.min(1, dt * 4)); }
  }

  // ---- landing ----
  const landView = () => { const [tx, ty, tz] = F.target.at, D = 18, ey = ty + 7.5, at = [tx, ty + 4.2, tz];
    for (const deg of [0, 30, -30, 60, -60, 90, -90, 120, -120, 150, -150, 180]) { const a = deg * Math.PI / 180, e = [tx + Math.sin(a) * D, ey, tz + Math.cos(a) * D];
      let ok = !inTowerM(e[0], e[1], e[2], 2); for (let i = 0; i <= 20 && ok; i++) { const t = i / 20, x = e[0] + (tx - e[0]) * t, y = e[1] + (ty + 0.5 - e[1]) * t, z = e[2] + (tz - e[2]) * t; if (groundAt(x, z) > y - (i === 0 ? 2.5 : 0.4)) ok = false; }
      if (ok) return { eye: e, at, fov: 48 }; }
    return { eye: [tx, ty + 9, tz + 16], at, fov: 48 }; };
  function downStep(dt) {
    if (F.landTo != null) F.vy = Math.min(F.landTo, F.vy + 2.5 * dt); else if (F.down) F.vy = Math.min(6, F.vy + 2.5 * dt); else F.vy = Math.max(0, F.vy - 6 * dt);
    F.y -= F.vy * dt; const rest = restOn(F.target); if (F.y <= rest) { F.y = rest; F.landTo = null; return F.vy; } return null; }
  const restOn = (t) => t.at[1] + t.pad + F.restOff;
  return { F, PTR, targets, weight: W, flyStep, downStep, followView, turnCamera, landView, restOn, roofAt, inTowerM, faceCamera: () => { camH = F.h; CO.a = CO.u = 0; } };
}
