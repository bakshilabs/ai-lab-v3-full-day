// How Grebe flies, and what flying does to the water (levels/1-rov-pilot-school/BRIEF.md; numbers tuned here are listed in ../QUESTIONS.md). No page and no pictures: model-check.mjs runs it in Node.
// The place, in metres: x to the right, z backwards, so forward from the start is -z. The gully runs straight from (0, 0) to hoop 3 at (0, -30). The ridge goes round to the right and is 45 metres.
export const NUM = { turn: 40, speeds: [0.5, 1, 2], heights: [1, 3, 6], follow: 0.38, turnFollow: 0.18, climb: 0.55, lean: 8, back: 0.4,
  hang: 20, carry: 6, clear: 100, blind: 15, half: 3, bumpPuff: 0.16, reach: [4, 9], corridor: 3, bumpBack: 0.5, bumpRest: 0.9, tetherTurn: 1.06, battery: 0.045 };
export const HOOP = { x: 0, z: -30, y: 1.9, r: 1.7, turn: -27.5 * Math.PI / 180 }, CAGE = { x: 0.9, y: 6.2, z: 5.5 };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// ---- the two ways ----
const A55 = 55 * Math.PI / 180, STEP = 0.5, RID = []; { const S = Math.sin(A55), C = Math.cos(A55), r = 15 / (2 * A55); for (let i = 0; i <= 90; i++) { const s = i * STEP; let x, z, h; if (s <= 15) { x = S * s; z = -C * s; h = A55; } else if (s <= 30) { h = A55 - (s - 15) / r; x = S * 15 - r * C + r * Math.cos(h); z = -C * 15 - r * S + r * Math.sin(h); } else { const q = s - 30; h = -A55; x = S * 15 - S * q; z = -C * 15 - 2 * r * S - C * q; } RID.push({ s, x, z, h }); } }
export const RIDGE = RID, LENGTH = { gully: 30, ridge: 45 };
export function onRidge(x, z) { let b = RID[0], d = 1e9; for (const p of RID) { const q = (p.x - x) ** 2 + (p.z - z) ** 2; if (q < d) { d = q; b = p; } } const i = Math.round(b.s / STEP); let best = { s: b.s, d: Math.sqrt(d), h: b.h, x: b.x, z: b.z }; for (const j of [i - 1, i]) { const p = RID[j], q = RID[j + 1]; if (!p || !q) continue; const vx = q.x - p.x, vz = q.z - p.z, k = clamp(((x - p.x) * vx + (z - p.z) * vz) / (vx * vx + vz * vz), 0, 1), X = p.x + vx * k, Z = p.z + vz * k, e = Math.hypot(x - X, z - Z); if (e < best.d) best = { s: p.s + k * STEP, d: e, h: p.h, x: X, z: Z }; } return best; }
export const onGully = (x, z) => ({ s: clamp(-z, 0, 30), d: Math.hypot(x, z > 0 ? z : z < -30 ? z + 30 : 0), h: 0, x: 0, z: clamp(z, -30, 0) });
// the bed: flat silt in the gully, and a bare back of rock that rises to four metres under the ridge way
export function bed(x, z, R = onRidge(x, z)) { const top = 4 * smooth((R.s - 6) / 10) * smooth((39 - R.s) / 10), side = 1 - smooth((R.d - 3.4) / 3), off = smooth((Math.abs(x) - 2.6) / 2.6); return top * side * off; }
export const isSilt = (x, z, R = onRidge(x, z)) => bed(x, z, R) < 0.12 && !(R.s > 5 && R.s < 40 && R.d < 3 && Math.abs(x) > 3.2);
// rocks that stand on the ridge way: Grebe hits them when it flies low. Bridges of rock across the gully: it hits them unless it flies low
export const ROCKS = [{ s: 16, off: 0.5, r: 0.75, h: 1.7 }, { s: 23, off: -0.6, r: 0.8, h: 1.9 }, { s: 31, off: 0.3, r: 0.75, h: 1.6 }].map((k) => { const p = RID[Math.round(k.s / STEP)]; return { ...k, x: p.x + Math.cos(p.h) * k.off, z: p.z + Math.sin(p.h) * k.off }; });
export const BRIDGES = [{ z: -4.6, under: 2.05, deep: 0.8 }, { z: -14, under: 2.0, deep: 0.9 }, { z: -24, under: 2.05, deep: 0.8 }];

export function start() { return { t: 0, x: 0, z: 0, y: 3, h: 27 * Math.PI / 180, vx: 0, vz: 0, vy: 0, vh: 0, speed: 0, roll: 0, pitch: 0, K: 0, still: 0, battery: 100, out: 1, bumps: 0, rest: 0, stirring: 0, way: 'gully', share: 0, floor: 0, events: [], done: false, log: [], used: { height: [0, 0, 0], thrust: [0, 0, 0] }, moved: false }; }
export const clarity = (s, full = true) => { let c = NUM.clear - (NUM.clear - NUM.blind) * s.K; if (full && c < 60) c -= 20 * smooth((60 - c) / 25) * 0.35; return Math.round(clamp(c, 8, 100)); };
// one small step of time. stick: x is right, y is forward, each from -1 to 1. levers: { height: 0 to 2, thrust: 0 to 2 }. s.events gets { kind, x, y, z } for bumps, silt and the hoop
export function step(s, dt, stick, levers) { if (s.done) return s; s.t += dt; s.events.length = 0; const top = NUM.speeds[levers.thrust], push = stick.y >= 0 ? stick.y : stick.y * NUM.back;
  // turning, and speed that comes and goes as it does in water
  const turnTo = stick.x * NUM.turn * Math.PI / 180; s.vh += (turnTo - s.vh) * (1 - Math.exp(-dt / NUM.turnFollow)); s.h = wrap(s.h + s.vh * dt); const want = push * top, k = 1 - Math.exp(-dt / NUM.follow); s.rest = Math.max(0, s.rest - dt); if (s.rest < NUM.bumpRest * 0.45) { s.vx += (Math.sin(s.h) * want - s.vx) * k; s.vz += (-Math.cos(s.h) * want - s.vz) * k; } else { s.vx *= Math.exp(-dt / 0.3); s.vz *= Math.exp(-dt / 0.3); }
  s.x += s.vx * dt; s.z += s.vz * dt; s.speed = Math.hypot(s.vx, s.vz); if (Math.abs(stick.x) + Math.abs(stick.y) > 0.05) { s.moved = true; s.used.height[levers.height] += dt; s.used.thrust[levers.thrust] += dt; }
  // which way it is on, and the low stakes that turn it gently back
  const G = onGully(s.x, s.z), R = onRidge(s.x, s.z), near = G.d <= R.d ? G : R; if (Math.abs(G.d - R.d) > 1.2) s.way = G.d < R.d ? 'gully' : 'ridge'; const on = s.way === 'gully' ? G : R; s.share = on.s / LENGTH[s.way]; s.s = on.s;
  const over = near.d - (NUM.corridor - 0.7); if (over > 0) { const f = Math.min(1, over / 0.7), nx = (near.x - s.x) / (near.d || 1), nz = (near.z - s.z) / (near.d || 1), out = -(s.vx * nx + s.vz * nz); s.x += nx * over * Math.min(1, dt * 5); s.z += nz * over * Math.min(1, dt * 5); if (out > 0) { s.vx += nx * out * f * Math.min(1, dt * 14); s.vz += nz * out * f * Math.min(1, dt * 14); } if (s.speed > 0.15) { const goal = wrap(near.h + (Math.cos(wrap(s.h - near.h)) < 0 ? Math.PI : 0) - s.h); s.h = wrap(s.h + goal * f * Math.min(1, dt * 0.9)); } s.edge = f; } else s.edge = 0;
  // height above the bed, smoothed so that steps in the rock are flown over softly
  const b = bed(s.x, s.z, R); s.floor += (b - s.floor) * (1 - Math.exp(-dt / 0.45)); const yTo = s.floor + NUM.heights[levers.height]; s.vy = (yTo - s.y) / NUM.climb; s.vy = clamp(s.vy, -2.6, 2.6); s.y += s.vy * dt; const above = s.y - b;
  // bumps
  const hit = (nx, nz, kind) => { const l = Math.hypot(nx, nz) || 1; s.x += nx / l * NUM.bumpBack * 0.5; s.z += nz / l * NUM.bumpBack * 0.5; s.vx = nx / l * 0.9; s.vz = nz / l * 0.9; if (s.rest <= 0) { s.bumps++; s.rest = NUM.bumpRest; s.events.push({ kind: 'bump', what: kind, x: s.x, y: s.y, z: s.z }); if (above < 1.9) { s.K = Math.min(1, s.K + NUM.bumpPuff); s.events.push({ kind: 'puff', x: s.x, y: b, z: s.z }); } } };
  for (const q of ROCKS) { const dx = s.x - q.x, dz = s.z - q.z, d = Math.hypot(dx, dz); if (d < q.r + 0.42 && above < q.h + 0.25) hit(dx, dz, 'rock'); }
  if (Math.abs(s.x) < 3.3) for (const q of BRIDGES) if (Math.abs(s.z - q.z) < q.deep / 2 + 0.5 && s.y > q.under - 0.4 && G.d < R.d) hit(0, s.z > q.z ? 1 : -1, 'bridge');
  // silt: only low over soft mud, and only when the thrusters work harder than gentle
  const mud = isSilt(s.x, s.z, R), low = above < 1.7, w = mud && low && s.speed > 0.62 ? (s.speed > 1.45 ? 1 : 0.55) : 0; s.stirring = w; if (w) s.K += (Math.max(w, s.K) - s.K) * (1 - Math.exp(-dt / NUM.half)); else s.K = Math.max(0, s.K - dt / NUM.hang - (s.speed > 0.3 ? s.speed * dt / NUM.carry * 0.55 : 0)); if (w && Math.random !== null) { s.trail = (s.trail || 0) + s.speed * dt; if (s.trail > 0.35) { s.trail = 0; s.events.push({ kind: 'silt', x: s.x, y: b, z: s.z, k: w }); } }
  // what the instruments read
  s.out = NUM.tetherTurn * Math.hypot(s.x - CAGE.x, s.y - CAGE.y, s.z - CAGE.z) - 5.5; s.out = clamp(s.out, 1, 60); s.battery = Math.max(0, s.battery - dt * NUM.battery * (0.6 + Math.hypot(stick.x * 0.5, stick.y) * [0.7, 1.2, 2.6][levers.thrust]));
  s.above = above; s.roll += (stick.x * NUM.lean * Math.PI / 180 - s.roll) * (1 - Math.exp(-dt / 0.3)); s.pitch += (push * (0.5 + 0.25 * levers.thrust) * NUM.lean * Math.PI / 180 - s.pitch) * (1 - Math.exp(-dt / 0.35));
  const l = s.log[s.log.length - 1]; if (s.moved && (!l || s.t - l.t > 0.25)) s.log.push({ t: s.t, c: clarity(s), y: above, s: on.s });
  // through hoop 3: across its plane, near enough to its middle
  const ax = Math.sin(HOOP.turn), az = -Math.cos(HOOP.turn), dx = s.x - HOOP.x, dz = s.z - HOOP.z, a = dx * ax + dz * az, side = dx * Math.cos(HOOP.turn) + dz * Math.sin(HOOP.turn); if (Math.hypot(dx, dz) < 3.2 && a > -0.25 && Math.abs(side) < 2.6) { if (s.y < 3.9) { s.done = true; s.events.push({ kind: 'hoop', x: s.x, y: s.y, z: s.z }); } else { s.tooHigh = true; s.x -= ax * (a + 0.25); s.z -= az * (a + 0.25); s.vx *= 0.8; s.vz *= 0.8; } } else s.tooHigh = false;
  return s; }

// a pilot for the scripts and the model check: it looks three metres ahead along one of the two ways. It gives the stick
export function autopilot(s, way) { const P = way === 'ridge' ? onRidge(s.x, s.z) : onGully(s.x, s.z), to = P.s + 3; let x, z; if (way === 'ridge') { const p = RID[Math.min(RID.length - 1, Math.round(to / STEP))]; x = p.x; z = p.z; if (to > 45) { x -= Math.sin(A55) * (to - 45); z -= Math.cos(A55) * (to - 45); } } else { x = 0; z = -to; } const e = wrap(Math.atan2(x - s.x, -(z - s.z)) - s.h); return { x: clamp(e * 2.4, -1, 1), y: Math.abs(e) > 0.9 ? 0.25 : 1 }; }
// the lever that differs between two flights, for the sentence that is said after the second
export const mostUsed = (s) => ({ height: s.used.height.indexOf(Math.max(...s.used.height)), thrust: s.used.thrust.indexOf(Math.max(...s.used.thrust)) });
