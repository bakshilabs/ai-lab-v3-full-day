// The crowd (DIRECTION.md section 4, "Crowds are believable"). Figures walk only on the paths, keep to the right on the two-way paths, never pass
// through a tent, a person or each other, and stand in ordered lines when they queue or watch. Small and many: one instanced mesh for each body part.
//   const plan = crowdPlan(300, { groups: [{ at: [x, z], face: [x, z], count: 120, rows: 8, gap: 0.62 }], seed: 1 })   pure, works under Node
//   crowdSim(plan)                       -> { step(dt), pos(i) }: the walk itself, with walkers waiting for whoever is just in front
//   const crowd = buildCrowd(parent, plan, { scale: 1, band: '#3fe0d0', clear: [x, z, r] })   clear: no small figure is drawn within r of [x, z] (near a close camera)    crowd.tick(t, dt), crowd.bandColour(i, hex), crowd.cheer(on), crowd.lean(side), crowd.clap(), crowd.jump()
//   hair: true gives the figures hair, for a crowd seen close and from behind
//   crowdCheck(plan)                     -> { onPaths, minGap, problems } for tip-check.mjs
// Walkers on one lane all move at the same speed and keep their spacing, so they cannot pass through each other; the two directions of a two-way
// path are separate lanes, each on the walker's right. Groups stand in rows facing what they watch, with their own spacing.
import { CELL, cellX, cellZ, PATHS, PATH_CELLS, toCell, ATTRACTIONS, LANDMARKS } from './layout.js';

const hsh = (a, b = 0) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
// the loops: each path that is not an area becomes one loop, out along its right-hand side and back along the other (which is the walker's right on
// the way back), so that a walker never turns into oncoming people. Walkers on one loop all move at the same speed, keeping their spacing.
// Where two paths meet, the smaller one's loop turns back just before the junction, and Ribbon Row is walked as two loops, west and east of the Long
// Walk, so that no two loops ever share ground and nobody can walk into anybody. The plaza and the junctions are where people stand.
const SPEC = [['longWalk', [[9.5, 15], [9.5, 5]], 6, 0, 0], ['ribbonWest', [[3, 8], [8, 8]], 2.6, 0.6, 0.4], ['ribbonEast', [[11, 8], [17, 8]], 2.6, 0.4, 0.6], ['westLane', [[8, 10], [2, 10]], 2, 0.4, 0.4],
  ['gameLane', [[11, 10], [17, 10]], 2, 0.4, 0.4], ['drumSpur', [[6, 4], [3, 4]], 1.8, 0.6, 0], ['sportLane', [[13, 4], [16, 4], [16, 8]], 2, 0.6, 1.6], ['pondPath', [[16, 4], [17, 4], [17, 2], [18, 2]], 1.6, 1.4, 0],
  ['turntableSpur', [[9, 14], [8, 14]], 1.8, 1.6, -1.2], ['tentSpur', [[10, 14], [12, 14]], 1.8, 1.6, 0], ['kiteSpur', [[2, 10], [2, 12]], 1.4, 1.5, 0], ['mazeSpur', [[17, 10], [17, 12]], 1.4, 1.5, 0], ['badgeSpur', [[5, 10], [5, 11]], 1.4, 1.5, -1.0]];
const trim = (pts, a, b) => { const out = pts.map((p) => p.slice()); const cut = (arr, d) => { if (d === 0) return; const [p, q] = [arr[0], arr[1]], l = Math.hypot(q[0] - p[0], q[1] - p[1]); const k = Math.min(0.9, d / l); arr[0] = [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k]; };
  cut(out, a); out.reverse(); cut(out, b); out.reverse(); return out; };
export const LOOPS = (() => { const out = [];
  for (const [name, cells, width, a, b] of SPEC) { const pts = trim(cells.map(([c, r]) => [cellX(c), cellZ(r)]), a, b), off = Math.min(0.85, width * 0.25), loop = [];
    for (const dir of [1, -1]) { const ps = dir > 0 ? pts : pts.slice().reverse();
      for (let i = 0; i < ps.length; i++) { const p0 = ps[Math.max(0, i - 1)], p1 = ps[Math.min(ps.length - 1, i + 1)], dx = p1[0] - p0[0], dz = p1[1] - p0[1], d = Math.hypot(dx, dz) || 1; loop.push([ps[i][0] - dz / d * off, ps[i][1] + dx / d * off]); } }
    loop.push(loop[0]); const seg = []; let len = 0; for (let i = 0; i + 1 < loop.length; i++) { const l = Math.hypot(loop[i + 1][0] - loop[i][0], loop[i + 1][1] - loop[i][1]); seg.push(l); len += l; }
    out.push({ name, pts: loop, seg, len }); }
  return out; })();
export const LANES = LOOPS;
const along = (L, s) => { s = ((s % L.len) + L.len) % L.len; for (let i = 0; i < L.seg.length; i++) { if (s <= L.seg[i] && L.seg[i] > 0) { const k = s / L.seg[i], a = L.pts[i], b = L.pts[i + 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[0] - a[0], b[1] - a[1])]; } s -= L.seg[i]; } const e = L.pts[0]; return [e[0], e[1], 0]; };

export function crowdPlan(n, o = {}) { const seed = o.seed ?? 1, figs = []; let left = n;
  // the groups who stand and watch, in rows facing what they watch
  for (const g of o.groups || []) { const c = Math.min(left, g.count), rows = g.rows || Math.ceil(Math.sqrt(c / 2)), per = Math.ceil(c / rows), gap = g.gap || 0.62, f = g.face || g.at, yaw = Math.atan2(f[0] - g.at[0], f[1] - g.at[1]), ux = Math.cos(yaw), uz = -Math.sin(yaw), fx = Math.sin(yaw), fz = Math.cos(yaw);
    for (let i = 0; i < c; i++) { const row = Math.floor(i / per), col = i % per - (per - 1) / 2, j = (hsh(i + seed, 3) - 0.5) * gap * 0.2; figs.push({ kind: 'stand', row, x: g.at[0] + ux * col * gap + j - fx * row * gap, z: g.at[1] + uz * col * gap - fz * row * gap + j, h: yaw, k: 0.75 + hsh(i, seed + 4) * 0.3, c: Math.floor(hsh(i, seed + 5) * 12), tip: !!g.tiptoe }); }
    left -= c; }
  // everyone else walks: shared out over the loops by length, evenly spaced along each loop, never closer than 0.9 units
  const total = LOOPS.reduce((a, L) => a + L.len, 0); let given = 0;
  const skip = new Set(o.skip || []); const total2 = LOOPS.reduce((a, L) => a + (skip.has(L.name) ? 0 : L.len), 0);
  LOOPS.forEach((L, li) => { if (skip.has(L.name)) return; const want = Math.round(left * L.len / total2) + (li === LOOPS.length - 1 ? n : 0), m = Math.max(0, Math.min(want, left - given, Math.floor(L.len / 0.9))), sp = L.len / Math.max(1, m); for (let i = 0; i < m; i++) figs.push({ kind: 'walk', loop: li, s0: i * sp + hsh(li, seed) * sp, k: 0.75 + hsh(li * 31 + i, seed + 4) * 0.3, c: Math.floor(hsh(li * 17 + i, seed + 5) * 12) }); given += m; });
  return { n: figs.length, figs }; }

// The walk: every walker moves along its loop at a strolling pace and waits when somebody is just in front of it, so that nobody passes through
// anybody where two paths cross. A walker gives way to anyone in front with a lower number, which means two walkers never wait for each other.
export function crowdSim(plan, o = {}) { const v = o.speed ?? 0.9, R = o.room ?? 0.55, F = plan.figs, s = F.map((f) => f.s0 || 0), P = F.map((f, i) => f.kind === 'walk' ? along(LOOPS[f.loop], s[i]) : [f.x, f.z, f.h]);
  const step = (dt) => { for (let i = 0; i < F.length; i++) { if (F[i].kind !== 'walk') continue; const L = LOOPS[F[i].loop], nx = along(L, s[i] + v * dt + 0.25); let blocked = false;
      for (let j = 0; j < F.length && !blocked; j++) { if (j === i) continue; const dx = P[j][0] - P[i][0], dz = P[j][1] - P[i][1], d = Math.hypot(dx, dz); if (d > R + 0.3) continue;
        const ahead = dx * (nx[0] - P[i][0]) + dz * (nx[1] - P[i][1]) > 0; if (!ahead) continue; if (F[j].kind === 'stand' || F[j].loop === F[i].loop || j < i) blocked = true; }
      if (!blocked) { s[i] += v * dt; P[i] = along(L, s[i]); } } };
  return { step, pos: (i) => P[i], positions: P }; }
export function where(plan, i, t) { const f = plan.figs[i]; if (f.kind === 'stand') return [f.x, f.z, f.h]; return along(LOOPS[f.loop], f.s0 + 0.9 * t); }

// the proof: every walker stays on a path cell, and the closest two figures ever come in 40 seconds of walking
export function crowdCheck(plan, seconds = 40, dt = 1 / 15) { const sim = crowdSim(plan), problems = []; let minGap = Infinity, off = 0;
  for (let k = 0; k * dt <= seconds; k++) { if (k) sim.step(dt); const P = sim.positions;
    P.forEach(([x, z], i) => { if (plan.figs[i].kind !== 'walk') return; const [c, r] = toCell(x, z); if (!PATH_CELLS.has(`${c},${r}`)) { off++; if (problems.length < 5) problems.push(`walker ${i} off the paths at (${c}, ${r})`); } });
    if (k % 3 === 0) for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const d = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]); if (d < minGap) minGap = d; } }
  return { onPaths: off === 0, offPath: off, minGap: +minGap.toFixed(2), problems }; }

// ---- drawing ---------------------------------------------------------------------------------------------------------------------------------
const SHIRTS = ['#3f78b5', '#c8743f', '#4fae3e', '#7b52c9', '#14a3a0', '#d8483a', '#5a6a8a', '#e8dcc8', '#a2553a', '#2f5fb8', '#f0705a', '#8fb0d8'];
const HAIR = ['#1a1a22', '#5a3720', '#2a1d14', '#c98a3e', '#9a3e26', '#3a2a20'];
const SKIN = ['#f2cba4', '#d9a679', '#b07a52', '#7d5238', '#f6dcc0', '#c98d5e'];
export function buildCrowd(parent, plan, o = {}) { const THREE = o.THREE; const n = plan.n, S = o.scale || 1;
  const parts = { legs: new THREE.BoxGeometry(0.26, 0.62, 0.16), body: new THREE.BoxGeometry(0.4, 0.56, 0.24), head: new THREE.SphereGeometry(0.15, 10, 8), band: new THREE.BoxGeometry(0.07, 0.07, 0.07) };
  const mk = (g, mat) => { const m = new THREE.InstancedMesh(g, mat, n); m.castShadow = true; m.receiveShadow = false; parent.add(m); return m; };
  const legs = mk(parts.legs, new THREE.MeshLambertMaterial({ color: '#ffffff' })), body = mk(parts.body, new THREE.MeshLambertMaterial({ color: '#ffffff' })), head = mk(parts.head, new THREE.MeshLambertMaterial({ color: '#ffffff' }));
  const band = mk(parts.band, new THREE.MeshBasicMaterial({ color: '#ffffff' })); band.castShadow = false;
  const col = new THREE.Color(), bandC = new THREE.Color(o.band || '#3fe0d0').multiplyScalar(1.8);
  for (let i = 0; i < n; i++) { const f = plan.figs[i]; body.setColorAt(i, col.set(SHIRTS[f.c])); legs.setColorAt(i, col.set(['#2b3a55', '#4a4a58', '#33384a', '#6a4a3a', '#3a5a4a'][f.c % 5])); head.setColorAt(i, col.set(SKIN[(f.c * 7) % 6])); band.setColorAt(i, bandC); }
  // hair, for a crowd seen close and from behind (o.hair)
  const hair = o.hair ? mk(new THREE.BoxGeometry(0.31, 0.27, 0.26), new THREE.MeshLambertMaterial({ color: '#ffffff' })) : null; if (hair) for (let i = 0; i < n; i++) hair.setColorAt(i, col.set(HAIR[(plan.figs[i].c * 5 + i) % 6]));
  // the arms and hands, two for each figure. They are made at the first clap or jump and are drawn only while somebody claps or jumps
  let arms = null, hands = null;
  const makeArms = () => { if (arms) return; const two = (g) => { const m = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ color: '#ffffff' }), n * 2); m.castShadow = true; m.frustumCulled = false; m.visible = false; parent.add(m); return m; };
    arms = two(new THREE.BoxGeometry(0.11, 0.5, 0.12)); hands = two(new THREE.BoxGeometry(0.12, 0.13, 0.13));
    for (let i = 0; i < n; i++) for (const j of [0, 1]) { const f = plan.figs[i]; arms.setColorAt(i * 2 + j, col.set(SHIRTS[f.c])); hands.setColorAt(i * 2 + j, col.set(SKIN[(f.c * 7) % 6])); } };
  // who is at the front: the figures who stand watching carry their row; the walkers have no rows, so each has a place of its own in the same 0.4 seconds
  const rows = Math.max(1, ...plan.figs.map((f) => f.row || 0)), LATE = plan.figs.map((f, i) => 0.4 * (f.row !== undefined ? (f.row + hsh(i, 9) * 0.5) / (rows + 0.5) : hsh(i, 9)));
  const O = new THREE.Object3D(), sim = crowdSim(plan, o); let cheer = false, leanTo = 0, leanNow = 0, clapT = -1, jumpT = -1; O.rotation.order = 'YXZ'; const CLAP = 0.6, HOP = 0.55, JUMP = 2 * HOP + 0.4, LEAN = 8 * Math.PI / 180;
  const me = { n, legs, body, head, band, hair,
    bandColour(i, hex) { band.setColorAt(i, col.set(hex).multiplyScalar(1.8)); band.instanceColor.needsUpdate = true; },
    cheer(on = true) { cheer = on; },
    // lean(side): everyone leans 8 degrees to their own right (1) or left (-1), or stands straight again (0). clap(): hands over the head, twice in 0.6 seconds. jump(): two hops with both arms up, from the front row to the back
    lean(side = 0) { leanTo = Math.max(-1, Math.min(1, side)); }, clap() { makeArms(); clapT = 0; }, jump() { makeArms(); jumpT = 0; }, get busy() { return clapT >= 0 || jumpT >= 0; },
    tick(t, dt = 1 / 60) { sim.step(Math.min(0.1, dt)); leanNow += (leanTo - leanNow) * Math.min(1, dt * 9); if (clapT >= 0) { clapT += dt; if (clapT > CLAP) clapT = -1; } if (jumpT >= 0) { jumpT += dt; if (jumpT > JUMP) jumpT = -1; }
      if (arms) arms.visible = hands.visible = clapT >= 0 || jumpT >= 0;
      for (let i = 0; i < n; i++) { const f = plan.figs[i], [x, z, h] = sim.pos(i), near = o.clear && Math.hypot(x - o.clear[0], z - o.clear[1]) < o.clear[2], k = near ? 0.0001 : f.k * S, walk = f.kind === 'walk'; let bob = walk ? Math.abs(Math.sin(t * 7 + i)) * 0.05 : (cheer || f.tip) ? Math.abs(Math.sin(t * 6 + i)) * 0.12 : 0;
      const jt = jumpT >= 0 ? jumpT - LATE[i] : -1, up = jt > 0 && jt < 2 * HOP ? Math.min(1, jt * 8, (2 * HOP - jt) * 6) : 0, clapUp = clapT >= 0 ? Math.min(1, clapT * 10, (CLAP - clapT) * 10) : 0; if (up) bob = Math.abs(Math.sin(jt / HOP * Math.PI)) * 0.3;
      const roll = leanNow * LEAN * (0.8 + hsh(i, 11) * 0.4), sr = Math.sin(roll), cr = Math.cos(roll), HIP = 0.6;   // the lean turns everything above the hips
      const put = (m, j, y, off = 0, turn = 0, sx = 1, sy = 1, deep = 0) => { const a = y > HIP ? y - HIP : 0, dx = off * cr - a * sr, yy = y > HIP ? HIP + a * cr + off * sr : y; O.position.set(x + (Math.cos(h) * dx + Math.sin(h) * deep) * k, (yy + bob) * k, z + (-Math.sin(h) * dx + Math.cos(h) * deep) * k); O.rotation.set(0, h, (y > HIP ? roll : 0) + turn); O.scale.set(k * sx, k * sy, k); O.updateMatrix(); m.setMatrixAt(j, O.matrix); };
      put(legs, i, 0.31); put(body, i, 0.9); put(head, i, 1.36); if (hair) put(hair, i, 1.43, 0, 0, 1, 1, -0.05); O.rotation.set(0, h, 0); O.position.set(x + Math.cos(h) * 0.24 * k, (0.78 + bob) * k, z - Math.sin(h) * 0.24 * k); O.scale.setScalar(k); O.updateMatrix(); band.setMatrixAt(i, O.matrix);
      if (arms && arms.visible) { const on = Math.max(up, clapUp), open = clapUp > up ? Math.abs(Math.cos(clapT / CLAP * Math.PI * 2)) : 0.75, a = 0.42 - 0.62 * (1 - open);   // the angle of an arm from straight up: wide open, or hands together over the head
        for (const q of [0, 1]) { const sd = q ? 1 : -1, sh = 0.25, len = 0.5 * on; put(arms, i * 2 + q, 1.12 + Math.cos(a) * len / 2, sd * (sh + Math.sin(a) * len / 2), -sd * a, 1, Math.max(0.001, on)); put(hands, i * 2 + q, 1.12 + Math.cos(a) * (len + 0.04), sd * (sh + Math.sin(a) * (len + 0.04)), -sd * a, on || 0.001, on || 0.001); } } }
      for (const m of [legs, body, head, band, hair, arms, hands]) if (m) m.instanceMatrix.needsUpdate = true; } };
  me.tick(0, 0); return me; }
