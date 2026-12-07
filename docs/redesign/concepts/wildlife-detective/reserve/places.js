// The built places of Riverbend Reserve (direction section 3): the North Gate, the Ranger Station (with its room inside for the case board),
// the Boathouse Lab (deck, awning, bench, rack of bottles and the screen of the buoys), the Footbridge, the Old Pipe and its orange stain, the
// Otter Holt, Kingfisher Bank, Brook Landing and the plank bridge over the brook, the angler's jetty, the Hide (with its room inside and its
// long shutter), the Old Boat Dock with the sunken rowing boat, the boardwalk of the Reedbeds, the sandbank, and the country beyond: Eco Town's
// roofs and turbines, Robot Farm's fence, barn and tunnels, and a lighthouse on the far shore.
//   buildPlaces(parent, { far })  gives { station, hide, lab, jetty, landing, bridge, pipe, holt, bank, dock, boardwalk, gate, sandbank, turbines,
//                                 lamps, drips, setNight(k), tick(t, dt) }. Each place gives the points a level needs (for example hide.seat,
//                                 hide.window, station.room, lab.deck, lab.bench, lab.screen, jetty.end, landing.stage, bank.hole, bank.perch).
//   hide.shutter.set(k)            the Hide's shutter from 0 (shut) to 1 (wide open); "open by a hand's width" is about 0.12
import { THREE, G, Boxes, vcMat, jit, hash, WET } from './common.js';
import { groundAt, waterAt, U, V, SQ, PLACES } from './layout.js';
const step = (h, s) => Math.round(h / s) * s;
const gy = (x, z) => Math.max(0.15, step(groundAt(x, z), 0.3));
const WOOD = '#8f7354', WOOD2 = '#7d6348', WOODL = '#a4876a', SILVER = '#9a9184', ROOF = ['#2f6b48', '#3a7b54', '#478a60'], STONE = ['#b9b3a7', '#a9a397', '#c6c0b4', '#9e988c'];
const glowMats = []; function glow(hex, base = 1) { const m = new THREE.MeshBasicMaterial({ color: hex }); m.userData.glow = { c: new THREE.Color(hex), base }; glowMats.push(m); return m; }

// a timber wall of log courses between (x0, z0) and (x1, z1), from y to y + h, t thick. holes: [from, to, bottom, top] along its length, left open
function logWall(b, x0, z0, x1, z1, y, h, t, holes = [], cols = [WOOD, WOOD2, WOODL]) {
  const len = Math.hypot(x1 - x0, z1 - z0), ang = Math.atan2(z1 - z0, x1 - x0), ux = (x1 - x0) / len, uz = (z1 - z0) / len, n = Math.round(h / 0.42);
  for (let k = 0; k < n; k++) { const yb = y + k * h / n, yt = yb + h / n; let segs = [[0, len]];
    for (const [a, c, lo, hi] of holes) if (yt > lo + 0.01 && yb < hi - 0.01) segs = segs.flatMap(([s0, s1]) => [[s0, Math.min(s1, a)], [Math.max(s0, c), s1]]).filter(([s0, s1]) => s1 - s0 > 0.05);
    for (const [s0, s1] of segs) { const m = (s0 + s1) / 2; b.box(x0 + ux * m, yb, z0 + uz * m, s1 - s0, h / n * 0.96, t, jit(cols[k % cols.length], k, x0 + m, 0.05), { ry: -ang }); } }
}
// ---- the Ranger Station: a long timber cabin with a green stepped roof, a porch, a stove pipe and warm windows. Hollow, with a room inside ------
function station(g, o) { const p = PLACES.rangerStation, cx = p.x, cz = p.z - 1.5, y = 1.6, L = 15, D = 9, Hh = 3.4, x0 = cx - L / 2, x1 = cx + L / 2, z0 = cz - D / 2, z1 = cz + D / 2, t = 0.32;
  const b = new Boxes(), gl = new Boxes();
  b.box(cx, y - 1.2, cz + 1.2, L + 1.2, 1.25, D + 3.6, '#7a6a58', { top: '#8a7558' });                    // the footing
  for (let i = 0; i < 18; i++) b.box(x0 + 0.4 + i * (L - 0.8) / 17, y, cz, (L - 0.8) / 17 * 0.96, 0.08, D - 0.6, jit('#9c7c5a', i, 3, 0.06));   // the floor boards inside
  const winS = [[2.0, 3.6, y + 1.0, y + 2.4], [6.0, 9.0, y + 1.0, y + 2.4], [11.4, 13.0, y + 1.0, y + 2.4]], door = [4.3, 5.5, y, y + 2.6];
  logWall(b, x0, z1, x1, z1, y, Hh, t, [...winS, door]);                         // the south wall, to the river
  logWall(b, x0, z0, x1, z0, y, Hh, t, [[1.2, 2.8, y + 1.0, y + 2.4], [12.2, 13.8, y + 1.0, y + 2.4]]);   // the north wall, inside it the long wall of the case board
  logWall(b, x0, z0, x0, z1, y, Hh, t, [[3.6, 5.4, y + 1.0, y + 2.4]]); logWall(b, x1, z0, x1, z1, y, Hh, t, [[3.6, 5.4, y + 1.0, y + 2.4]]);
  for (const [xx, zz] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) b.box(xx, y, zz, 0.5, Hh + 0.1, 0.5, WOOD2);
  // the ceiling and the stepped green roof
  b.box(cx, y + Hh, cz, L, 0.2, D, '#8a6c4e'); [[L + 1.6, D + 2.0], [L + 0.6, D - 1.2], [L - 0.6, D - 4.2], [L - 1.8, D - 7.0]].forEach(([w, d], k) => b.box(cx, y + Hh + 0.2 + k * 0.62, cz + (k === 0 ? 0.4 : 0), w, 0.64, d, ROOF[Math.min(2, k)], { top: jit(ROOF[Math.min(2, k)], k, 1, 0.08) }));
  b.box(cx + 4.6, y + Hh + 1.4, cz - 1, 0.55, 2.6, 0.55, '#4b4f52', { top: '#2c2f31' });     // the stove pipe
  // the porch along the south wall
  const pz = z1 + 1.6; b.box(cx, y - 0.1, pz, L - 1, 0.22, 3.0, '#9a7a58', { top: '#a8865f' }); for (const xx of [x0 + 0.8, cx - 3, cx + 3, x1 - 0.8]) b.box(xx, y, pz + 1.3, 0.28, 2.9, 0.28, WOOD2);
  b.box(cx, y + 2.9, pz + 0.3, L, 0.24, 3.6, ROOF[0], { rx: -0.12 }); for (let k = 0; k < 3; k++) b.box(cx + 4.5 - k * 0.5, y - 0.45 - k * 0.42, pz + 1.9 + k * 0.5, 2.2, 0.3, 0.5, '#8f7354');
  b.box(cx - 3.8, y, pz + 1.0, 2.4, 0.5, 0.5, WOODL); b.box(cx - 3.8, y + 0.5, pz + 1.2, 2.4, 0.5, 0.1, WOOD2);   // a bench on the porch
  // inside: the stove, shelves of boots and jars, a table, hanging lamps
  const sx = x0 + 1.6, sz = cz + 1.5; b.box(sx, y, sz, 1.3, 1.3, 1.1, '#3a3d40', { top: '#2a2c2e' }); b.box(sx, y + 1.3, sz, 0.4, Hh - 1.3, 0.4, '#3a3d40'); gl.box(sx + 0.66, y + 0.35, sz, 0.02, 0.5, 0.6, '#ff8a3a');
  for (const k of [0, 1, 2]) { const sy = y + 0.6 + k * 0.85; b.box(x1 - 0.55, sy, cz - 1.5, 0.7, 0.08, 4.2, WOODL);
    for (let i = 0; i < 6; i++) { const jz = cz - 3.2 + i * 0.68; if (k === 0) { b.box(x1 - 0.55, sy + 0.08, jz, 0.42, 0.45, 0.24, ['#3a4a3a', '#5a3a2a', '#2f3a4a'][i % 3]); b.box(x1 - 0.42, sy + 0.08, jz, 0.18, 0.14, 0.24, '#2a2a2a'); }
      else b.box(x1 - 0.55, sy + 0.08, jz, 0.3, 0.36 + hash(i, k) * 0.2, 0.3, ['#c8d8d0', '#d8c8b0', '#b8d0c8', '#e0d8c8'][(i + k) % 4]); } }
  b.box(cx + 2.5, y, cz + 2.2, 3.0, 0.9, 1.6, WOOD2, { top: WOODL }); for (const [lx, lz] of [[-1.2, -0.6], [1.2, -0.6], [-1.2, 0.6], [1.2, 0.6]]) b.box(cx + 2.5 + lx, y, cz + 2.2 + lz, 0.14, 0.86, 0.14, WOOD2);
  const lamps = []; for (const lx of [-4.5, 0, 4.5]) { b.box(cx + lx, y + Hh - 0.6, cz + 0.6, 0.05, 0.6, 0.05, '#2c2c2c'); b.box(cx + lx, y + Hh - 0.95, cz + 0.6, 0.6, 0.35, 0.6, '#4a3a2a'); gl.box(cx + lx, y + Hh - 1.12, cz + 0.6, 0.38, 0.2, 0.38, '#ffb066'); lamps.push([cx + lx, y + Hh - 1.2, cz + 0.6]); }
  // window glass: dark by day, amber at night
  const wg = new Boxes(); for (const [a, c] of winS.map((w) => [w[0], w[1]])) wg.box(x0 + (a + c) / 2, y + 1.0, z1, c - a, 1.4, 0.06, '#ffb066'); for (const [a, c] of [[1.2, 2.8], [12.2, 13.8]]) wg.box(x0 + (a + c) / 2, y + 1.0, z0, c - a, 1.4, 0.06, '#ffb066');
  wg.box(x0, y + 1.0, z0 + 4.5, 0.06, 1.4, 1.8, '#ffb066'); wg.box(x1, y + 1.0, z0 + 4.5, 0.06, 1.4, 1.8, '#ffb066');
  for (const [a, c] of winS) { b.box(x0 + (a + c) / 2, y + 0.92, z1 + 0.18, c - a + 0.3, 0.12, 0.3, WOODL); b.box(x0 + (a + c) / 2 - (c - a) / 2 - 0.2, y + 0.9, z1 + 0.2, 0.3, 1.6, 0.1, '#3f6a4a'); }
  const m = b.mesh(vcMat('wet')); g.add(m); const gm = new THREE.Mesh(gl.geometry(), glow('#ffb066', 0.15)); g.add(gm);
  // the window glass: warm from outside at night; inside(true) shows it as the blue dusk seen from inside the room (level 5)
  const wmat = glow('#ffb066', 0.15), dusk = new THREE.MeshBasicMaterial({ color: new THREE.Color('#5d74b4').multiplyScalar(0.75) }), wm = new THREE.Mesh(wg.geometry(), wmat); g.add(wm);
  const lights = lamps.map(([lx, ly, lz]) => { const l = new THREE.PointLight('#ffb070', 0, 12, 1.6); l.position.set(lx, ly, lz); g.add(l); return l; });
  const sign = new Boxes(); sign.box(cx - 1, y + 2.75, z1 + 0.3, 3.4, 0.7, 0.12, '#3f6a4a'); sign.box(cx - 1, y + 2.85, z1 + 0.38, 2.9, 0.5, 0.04, '#e9e2d2'); g.add(sign.mesh(vcMat()));
  return { mesh: m, x: cx, z: cz, y, room: { x0: x0 + t, x1: x1 - t, z0: z0 + t, z1: z1 - t, floor: y + 0.08, ceiling: y + Hh, longWall: { x0: x0 + 3, x1: x1 - 3, z: z0 + t / 2 + 0.05 }, windows: [[x0 + 2, y + 1.7, z0], [x0 + 13, y + 1.7, z0], [x0, y + 1.7, z0 + 4.5], [x1, y + 1.7, z0 + 4.5]] },
    inside: (on = true) => { wm.material = on ? dusk : wmat; }, door: [x0 + 4.9, y, z1 + 0.3], porch: [cx, y + 0.12, pz], stove: [sx, y, sz], lamps, lights, pennant: [x1 - 0.6, y + Hh + 2.6, z1 - 0.4],
    drips: [...Array.from({ length: 14 }, (_, i) => [x0 + 0.5 + i * L / 14, y + 2.75, pz + 2.1, y - 0.4]), ...Array.from({ length: 10 }, (_, i) => [x0 - 0.8 + i * (L + 1.6) / 9, y + Hh + 0.2, cz + 0.4 - (D + 2) / 2, gy(x0 + i * 1.6, z0 - 1.6)])] }; }

// ---- the Hide: a timber bird hide on stilts on the pool's west shore, long north to south, with a long shuttered window to the east -----------
function hide(g) { const p = PLACES.hide, cx = p.x + 0.6, cz = p.z, L = 10, D = 4.6, gyy = gy(cx, cz), fy = gyy + 1.4, Hh = 2.7, x0 = cx - D / 2, x1 = cx + D / 2, z0 = cz - L / 2, z1 = cz + L / 2, t = 0.25;
  const b = new Boxes(); for (const xx of [x0 + 0.3, x1 - 0.3]) for (const zz of [z0 + 0.4, cz, z1 - 0.4]) b.box(xx, gy(xx, zz) - 0.3, zz, 0.32, fy - gy(xx, zz) + 0.3, 0.32, '#6a5844');
  b.box(cx, fy - 0.22, cz, D + 0.3, 0.22, L + 0.3, '#7a6248', { top: '#9a7c5c' });
  const win = [0.6, L - 0.6, fy + 0.95, fy + 1.75], door = [0.9, 2.0, fy, fy + 2.2];
  logWall(b, x1, z0, x1, z1, fy, Hh, t, [win], [SILVER, '#8a8174', '#a8a092']);        // the east wall with the long window, over the pool
  logWall(b, x0, z0, x0, z1, fy, Hh + 0.5, t, [], [SILVER, '#8a8174', '#a8a092']);     // the back wall
  logWall(b, x0, z1, x1, z1, fy, Hh, t, [[D - door[1], D - door[0], door[2], door[3]]], [SILVER, '#8a8174', '#a8a092']); logWall(b, x0, z0, x1, z0, fy, Hh, t, [], [SILVER, '#8a8174', '#a8a092']);
  // a sloping roof of stepped shingles, high at the back
  for (let k = 0; k < 6; k++) b.box(x0 - 0.3 + k * (D + 0.9) / 6 + (D + 0.9) / 12, fy + Hh + 0.55 - k * 0.11, cz, (D + 0.9) / 6 + 0.05, 0.22, L + 0.9, jit('#4f5a40', k, 2, 0.05));
  b.box(cx, fy + Hh - 0.05, cz, D, 0.1, L, '#7a6650');   // the ceiling
  // inside: a long bench under the window, a shelf for the window, a bench along the back wall
  b.box(x1 - 0.55, fy + 0.85, cz, 0.6, 0.08, L - 1.4, '#8f7354'); b.box(x1 - 1.3, fy, cz, 0.8, 0.5, L - 1.6, '#7d6348', { top: '#94775a' });
  b.box(x0 + 0.6, fy, cz, 0.9, 0.5, L - 2.6, '#7d6348', { top: '#94775a' });
  for (let k = 0; k < 6; k++) b.box(x0 - 1.0 - k * 0.55, gy(x0 - 1, z1 - 1.5) + (fy - gy(x0 - 1, z1 - 1.5)) * (1 - k / 6) - 0.15, z1 - 1.4, 0.55, 0.15, 1.2, '#8a6e50');   // steps up from the path
  const m = b.mesh(vcMat('wet')); g.add(m);
  // the shutter: a long board hinged at the top of the window, swinging up and out
  const pivot = new THREE.Group(); pivot.position.set(x1 + t / 2 + 0.02, win[3], cz); g.add(pivot); const sb = new Boxes(); sb.box(0.05, -(win[3] - win[2]), 0, 0.1, win[3] - win[2], L - 1.0, '#8a8174', { side: '#7a7266' }); for (let k = 0; k < 4; k++) sb.box(0.12, -(win[3] - win[2]) + 0.1 + k * 0.2, 0, 0.04, 0.05, L - 1.2, '#6f685c');
  sb.box(0.16, -(win[3] - win[2]) + 0.05, 0, 0.1, 0.12, 0.6, '#4a4a4a'); const sm = sb.mesh(vcMat('wet')); pivot.add(sm);
  const shutter = { pivot, mesh: sm, k: 0, set(k) { shutter.k = k; pivot.rotation.z = -k * 1.35; }, handle: [x1 + 0.3, win[2] + 0.05, cz] }; shutter.set(0);
  return { mesh: m, x: cx, z: cz, floor: fy, shutter, window: { x: x1, y0: win[2], y1: win[3], z0: z0 + win[0], z1: z0 + win[1] }, seat: [x1 - 1.3, fy + 0.5, cz], backWall: { x: x0 + t / 2, z0, z1 }, endWall: { z: z0 + t / 2, x0, x1 }, inside: { x0: x0 + t, x1: x1 - t, z0: z0 + t, z1: z1 - t, floor: fy, ceiling: fy + Hh - 0.05 },
    drips: Array.from({ length: 12 }, (_, i) => [x1 + 0.45, fy + Hh + 0.0, z0 + 0.3 + i * L / 11.5, gy(x1 + 0.5, z0 + i)]) }; }

// ---- the Boathouse Lab: a floating timber lab at the west end of the Footbridge ----------------------------------------------------------------
function lab(g) { const p = PLACES.boathouseLab, py = 0.32, x0 = -10.0, x1 = -2.8, z0 = -24.0, z1 = -15.0, cabX0 = -6.6, b = new Boxes(), gl = new Boxes();
  b.box((x0 + x1) / 2, py - 0.45, (z0 + z1) / 2, x1 - x0, 0.45, z1 - z0, '#5a5a56', { top: '#6a6a64' });              // the floats
  for (let i = 0; i < 12; i++) b.box((x0 + cabX0) / 2, py, z0 + 0.4 + i * (z1 - z0 - 0.8) / 11, cabX0 - x0, 0.14, (z1 - z0 - 0.8) / 11 * 0.92, jit('#9a7a58', i, 5, 0.06), { top: jit('#a8865f', i, 6, 0.05) });   // the deck boards
  b.box((cabX0 + x1) / 2, py, (z0 + z1) / 2, x1 - cabX0, 0.14, z1 - z0, '#8a6c4e');
  const Hh = 2.7; logWall(b, cabX0, z1 - 0.2, cabX0, z0 + 0.2, py + 0.14, Hh, 0.25, [[1.4, 3.2, py + 1.2, py + 2.2], [5.6, 6.6, py + 0.14, py + 2.3]]);   // the wall to the deck, with a window and a door
  logWall(b, x1, z0 + 0.2, x1, z1 - 0.2, py + 0.14, Hh, 0.25, [[2.4, 5.6, py + 1.2, py + 2.2]]); logWall(b, cabX0, z0 + 0.2, x1, z0 + 0.2, py + 0.14, Hh, 0.25, [[1.4, 2.6, py + 1.2, py + 2.2]]); logWall(b, cabX0, z1 - 0.2, x1, z1 - 0.2, py + 0.14, Hh, 0.25);
  [[x1 - cabX0 + 1.0, z1 - z0 + 0.8], [x1 - cabX0 - 0.6, z1 - z0 - 1.4], [x1 - cabX0 - 2.2, z1 - z0 - 3.6]].forEach(([w, d], k) => b.box((cabX0 + x1) / 2, py + Hh + 0.14 + k * 0.5, (z0 + z1) / 2, w, 0.5, d, ROOF[k]));
  // the awning over the deck: cream canvas with green stripes, on two posts at the deck's west edge
  const aw = new Boxes(); for (let i = 0; i < 9; i++) aw.box((x0 + cabX0) / 2 - 0.2, py + Hh + 0.35, z0 + 1.0 + i * (z1 - z0 - 2) / 9 + (z1 - z0 - 2) / 18, cabX0 - x0 + 0.6, 0.1, (z1 - z0 - 2) / 9, i % 2 ? '#ece6d8' : '#7ea08a', { rz: 0.14 });
  for (let i = 0; i < 9; i++) aw.box(x0 - 0.05, py + Hh - 0.32, z0 + 1.0 + i * (z1 - z0 - 2) / 9 + (z1 - z0 - 2) / 18, 0.06, 0.4, (z1 - z0 - 2) / 9, i % 2 ? '#ece6d8' : '#7ea08a');
  for (const zz of [z0 + 1.1, z1 - 1.1]) b.box(x0 + 0.2, py + 0.14, zz, 0.18, Hh - 0.2, 0.18, WOOD2);
  // the test bench along the cabin wall, a rack of bottles, the screen of the buoys on the wall
  const bx = cabX0 - 0.55, bz = (z0 + z1) / 2 - 1.6; b.box(bx, py + 0.14, bz, 0.95, 0.95, 3.4, '#8a6c4e', { top: '#b09070' }); b.box(bx, py + 0.14, bz, 0.8, 0.3, 3.2, '#6f563e');
  // on the bench: a rack of test tubes, three small sample bottles, an open notebook and a pencil, a magnifying glass, a colour chart, a small
  // microscope and two dishes
  { const y0 = py + 1.09, LQ = ['#9ec4a8', '#b49a78', '#8fb7b0', '#a9b98e', '#c9d2cc', '#94ad86'];
    b.box(bx + 0.12, y0, bz - 1.2, 0.2, 0.05, 0.74, '#7a5a3e'); b.box(bx + 0.12, y0 + 0.17, bz - 1.2, 0.2, 0.04, 0.74, '#7a5a3e'); for (const e of [-1, 1]) b.box(bx + 0.12, y0, bz - 1.2 + e * 0.35, 0.2, 0.2, 0.04, '#7a5a3e');
    for (let i = 0; i < 6; i++) { const z = bz - 1.48 + i * 0.11; b.box(bx + 0.12, y0 + 0.03, z, 0.05, 0.26, 0.05, '#e6eef0'); b.box(bx + 0.12, y0 + 0.03, z, 0.056, 0.11, 0.056, LQ[i]); }
    for (let i = 0; i < 3; i++) { const z = bz - 0.62 + i * 0.17; b.box(bx + 0.2, y0, z, 0.12, 0.2, 0.12, '#eef3f2'); b.box(bx + 0.2, y0 + 0.2, z, 0.08, 0.04, 0.08, '#3f6a4a'); b.box(bx + 0.2, y0 + 0.01, z, 0.124, 0.1, 0.124, LQ[i + 2]); }
    b.box(bx - 0.12, y0, bz + 0.05, 0.36, 0.025, 0.52, '#f4efe2'); b.box(bx - 0.12, y0 + 0.025, bz + 0.05, 0.36, 0.004, 0.02, '#8a6c4e'); for (let k = 0; k < 4; k++) b.box(bx - 0.12, y0 + 0.026, bz - 0.12 + k * 0.06 + (k > 1 ? 0.12 : 0), 0.26, 0.003, 0.012, '#9aa3ac');
    b.box(bx - 0.02, y0 + 0.02, bz + 0.42, 0.025, 0.025, 0.24, '#4f6a8a', { ry: 0.5 });
    for (const [dx, dz, w, d] of [[0, 0.075, 0.16, 0.02], [0, -0.075, 0.16, 0.02], [0.075, 0, 0.02, 0.13], [-0.075, 0, 0.02, 0.13]]) b.box(bx + 0.2 + dx, y0, bz + 0.5 + dz, w, 0.025, d, '#2f3438'); b.box(bx + 0.2, y0, bz + 0.68, 0.035, 0.025, 0.2, '#6b4a32');
    b.box(bx - 0.25, y0, bz + 0.7, 0.2, 0.01, 0.3, '#ffffff'); ['#5f8a4a', '#8aa86a', '#b49a78', '#6e5a44'].forEach((c, k) => b.box(bx - 0.25, y0 + 0.01, bz + 0.6 + k * 0.065, 0.14, 0.004, 0.05, c));
    b.box(bx + 0.15, y0, bz + 1.0, 0.2, 0.04, 0.24, '#3a3f44'); b.box(bx + 0.22, y0 + 0.04, bz + 0.94, 0.05, 0.32, 0.06, '#3a3f44'); b.box(bx + 0.14, y0 + 0.2, bz + 1.02, 0.07, 0.18, 0.07, '#596068', { rz: 0.3 }); b.box(bx + 0.15, y0 + 0.12, bz + 1.0, 0.16, 0.02, 0.16, '#2a2e32');
    for (const dz of [1.3, 1.48]) { b.box(bx - 0.12, y0, bz + dz, 0.15, 0.025, 0.15, '#dfe9ea'); b.box(bx - 0.12, y0 + 0.005, bz + dz, 0.12, 0.012, 0.12, '#9ec4a8'); } }
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.3), new THREE.MeshBasicMaterial({ color: '#1c2a2e' })); scr.position.set(cabX0 - 0.15, py + 1.95, bz + 2.7); scr.rotation.y = -Math.PI / 2; g.add(scr); b.box(cabX0 - 0.12, py + 1.25, bz + 2.7, 0.1, 1.45, 2.4, '#3a3a36');
  // the gangway to the bank, and a little rope rail
  for (let i = 0; i < 6; i++) b.box(x0 - 0.3 - i * 0.62, py + 0.08 + i * 0.22, (z0 + z1) / 2 + 1.0, 0.64, 0.12, 1.6, '#9a7a58');
  for (let i = 0; i < 10; i++) b.box(x0 + 0.05, py + 0.14, z0 + 0.5 + i * (z1 - z0 - 1) / 9, 0.12, 1.0, 0.12, WOOD2); b.box(x0 + 0.05, py + 1.05, (z0 + z1) / 2, 0.08, 0.08, z1 - z0 - 1, '#c9b89a');
  for (const [a, c] of [[1.4, 3.2]]) gl.box(cabX0 - 0.02, py + 1.2, z1 - 0.2 - (a + c) / 2, 0.05, 1.0, c - a, '#ffb066'); gl.box(x1 + 0.02, py + 1.2, z0 + 0.2 + 4, 0.05, 1.0, 3.2, '#ffb066');
  const m = b.mesh(vcMat('wet')); g.add(m); const am = aw.mesh(vcMat('wet')); g.add(am); const gm = new THREE.Mesh(gl.geometry(), glow('#ffb066', 0.12)); g.add(gm);
  const lamp = new THREE.PointLight('#ffb070', 0, 10, 1.6); lamp.position.set(bx - 1.2, py + Hh - 0.4, bz); g.add(lamp);
  return { mesh: m, x: (x0 + x1) / 2, z: (z0 + z1) / 2, deck: [x0 + 1.4, py + 0.14, z0 + 2.4], deckY: py + 0.14, bench: [bx, py + 1.09, bz], screen: scr, screenAt: [cabX0 - 0.16, py + 1.95, bz + 2.7], bottles: [bx + 0.18, py + 1.09, bz - 1.2], lights: [lamp],
    drips: Array.from({ length: 12 }, (_, i) => [x0 - 0.2, py + Hh - 0.32, z0 + 1 + i * (z1 - z0 - 2) / 11, 0]) }; }

// ---- the Footbridge: an old stone arch with a wooden rail ---------------------------------------------------------------------------------------
function footbridge(g) { const z = -27.3, xa = -8.6, xb = 10.4, b = new Boxes(), top = 2.6, w = 2.8;
  const span = xb - xa, n = 26; for (let i = 0; i < n; i++) { const x = xa + (i + 0.5) * span / n, k = (x - (xa + xb) / 2) / (span / 2), deck = top + 0.5 * (1 - k * k), under = Math.max(-1.2, 2.1 * (1 - Math.pow(Math.abs(k) * 1.08, 2.2)) - 0.3);
    b.box(x, under, z, span / n * 1.01, deck - under, w, STONE[i % 4], { top: '#a59a88' }); b.box(x, deck, z - w / 2 + 0.2, span / n * 1.01, 0.35, 0.4, STONE[(i + 1) % 4]); b.box(x, deck, z + w / 2 - 0.2, span / n * 1.01, 0.35, 0.4, STONE[(i + 2) % 4]); }
  for (let i = 0; i <= 8; i++) { const x = xa + 1 + i * (span - 2) / 8, k = (x - (xa + xb) / 2) / (span / 2), deck = top + 0.5 * (1 - k * k); for (const s of [-1, 1]) b.box(x, deck + 0.3, z + s * (w / 2 - 0.2), 0.16, 1.05, 0.16, WOOD2); }
  for (const s of [-1, 1]) for (let i = 0; i < 8; i++) { const xm = xa + 1 + (i + 0.5) * (span - 2) / 8, k = (xm - (xa + xb) / 2) / (span / 2), deck = top + 0.5 * (1 - k * k), k2 = (xa + 1 + (i + 1) * (span - 2) / 8 - (xa + xb) / 2) / (span / 2), k1 = (xa + 1 + i * (span - 2) / 8 - (xa + xb) / 2) / (span / 2); b.box(xm, deck + 1.28, z + s * (w / 2 - 0.2), (span - 2) / 8 + 0.1, 0.14, 0.18, WOODL, { rz: Math.atan2(0.5 * (k1 * k1 - k2 * k2), (span - 2) / 8) }); }
  for (const xx of [xa - 1.2, xb + 1.2]) b.box(xx, 0, z, 2.6, top + 0.2, w + 0.8, STONE[1]);
  const m = b.mesh(vcMat('wet')); g.add(m); return { mesh: m, z, x0: xa, x1: xb, deckY: top + 0.5, middle: [(xa + xb) / 2, top + 0.5, z] }; }

// ---- the Old Pipe with its bright orange stain ----------------------------------------------------------------------------------------------------
function oldPipe(g) { const b = new Boxes(), x = 13.2, z = -21.2, y = 0.95; b.box(x + 1.4, y - 0.2, z, 3.2, 0.62, 0.62, '#7a4a32', { side: '#8a5236' }); b.box(x - 0.2, y - 0.28, z, 0.3, 0.78, 0.78, '#6a3f2c');
  for (let i = 0; i < 7; i++) b.box(x - 0.4 - i * 0.28, Math.max(-0.05, y - 0.35 - i * 0.2), z + (hash(i, 1) - 0.5) * 0.5, 0.4, 0.18, 0.9 + i * 0.25, ['#e07a2a', '#d0682a', '#e88a3a'][i % 3], { top: ['#e07a2a', '#d96f2a', '#ef9248'][i % 3] });
  for (let i = 0; i < 10; i++) b.box(x - 2.2 - hash(i, 2) * 1.5, -0.06, z + (hash(i, 3) - 0.5) * 2.4, 0.5 + hash(i, 4) * 0.6, 0.08, 0.5, '#c86a2a');
  for (let i = 0; i < 5; i++) b.box(x + 0.5 + hash(i, 5), y + 0.4, z + (hash(i, 6) - 0.5), 0.2, 0.2, 0.2, '#6a3a26');
  const m = b.mesh(vcMat('wet')); g.add(m); return { mesh: m, mouth: [x - 0.3, y, z], stain: [x - 1, 0.2, z] }; }

// ---- the Otter Holt: the roots of a great old willow with a dark doorway at the water ----------------------------------------------------------
function holt(g) { const x = -13.6, z = -9.2, y = gy(-15.5, -9.2), b = new Boxes(), bark = ['#5e5346', '#53493d', '#665a4b'];
  b.box(x - 2.0, y - 0.6, z, 2.4, 4.6, 2.6, bark[0]); b.box(x - 1.8, y + 3.6, z, 3.2, 1.2, 3.2, bark[1]);
  for (let i = 0; i < 11; i++) { const a = -1.4 + i * 0.28, len = 2 + hash(i, 1) * 1.8; b.box(x - 1.6 + Math.cos(a) * len * 0.5, y - 0.9 + hash(i, 2) * 0.3, z + Math.sin(a) * len * 0.5, len, 0.5 + hash(i, 3) * 0.3, 0.45, bark[i % 3], { ry: -a, rz: -0.35 }); }
  b.box(x - 0.6, -0.4, z, 0.9, 1.1, 1.3, '#0e0c0a', { top: '#1a1612' });   // the dark doorway at the water
  b.box(x - 0.2, 0.7, z, 0.8, 0.4, 2.0, bark[1]);
  const L = ['#7fa66b', '#89ae74', '#759d62']; b.box(x - 1.8, y + 4.6, z, 7, 1.6, 6.6, L[0]); b.box(x - 1.5, y + 6.0, z - 0.3, 5, 1.3, 5, L[1]); for (let i = 0; i < 22; i++) { const a = i / 22 * 6.28, r = 3.2; b.box(x - 1.8 + Math.cos(a) * r, y + 2.6, z + Math.sin(a) * r, 0.36, 2.2 + hash(i, 5) * 0.9, 0.36, L[i % 3]); }
  const m = b.mesh(vcMat('wet')); g.add(m); return { mesh: m, door: [x - 0.2, 0.1, z], x, z }; }

// ---- Kingfisher Bank: a small sandy cliff with a round nest hole and a bare perching branch over the water ----------------------------------
function kfBank(g) { const x = 16.6, z = -9.8, b = new Boxes(); for (let i = 0; i < 9; i++) b.box(x + 1.2 + hash(i, 1) * 0.3, -0.3, z - 3.6 + i * 0.85, 1.6, 2.9 + hash(i, 2) * 0.6, 0.9, jit('#d4b086', i, 1, 0.07), { top: '#5e9a48' });
  b.box(x + 0.35, 1.4, z + 0.3, 0.12, 0.5, 0.5, '#2a1e16');      // the nest hole, dark and round-cornered
  b.box(x + 0.38, 1.47, z + 0.3, 0.1, 0.36, 0.64, '#2a1e16'); b.box(x + 0.38, 1.35, z + 0.3, 0.1, 0.64, 0.36, '#2a1e16');
  // the bare branch: grey, out over the water
  b.box(x + 1.0, 2.3, z - 1.6, 0.18, 0.18, 3.6, '#7a7066', { ry: 1.2, rz: 0.18 }); b.box(x - 0.3, 2.42, z - 1.2, 0.1, 0.1, 1.0, '#7a7066', { ry: 0.5 });
  const m = b.mesh(vcMat('wet')); g.add(m); return { mesh: m, hole: [x + 0.3, 1.65, z + 0.3], perch: [x - 0.35, 2.55, z - 1.0], x, z }; }

// ---- Brook Landing and the plank bridge over the brook --------------------------------------------------------------------------------------
function landing(g) { const x = -39, z = 1.6, b = new Boxes(), y = 0.55; for (let i = 0; i < 8; i++) b.box(x - 2.6 + i * 0.74, y, z, 0.7, 0.14, 3.6, jit('#9a7a58', i, 2, 0.07), { top: jit('#a8865f', i, 3, 0.06) });
  for (const [px, pz] of [[-2.6, -1.6], [2.6, -1.6], [-2.6, 1.6], [2.6, 1.6]]) b.box(x + px, -1, z + pz, 0.3, y + 1.0, 0.3, WOOD2); b.box(x + 2.3, y, z + 1.5, 0.34, 1.2, 0.34, WOOD2); b.box(x + 2.3, y + 1.05, z + 1.5, 0.44, 0.1, 0.44, '#c9b89a');
  b.box(x - 2.2, y, z - 1.2, 0.14, 2.2, 0.14, '#4a4a46'); b.box(x - 2.2, y + 2.1, z - 1.0, 0.1, 0.1, 0.5, '#4a4a46');
  const pb = new Boxes(); for (let i = 0; i < 7; i++) pb.box(-28.6 + i * 0.5, 0.6, 2.6, 0.46, 0.14, 7, jit('#9a7a58', i, 9, 0.07)); for (const zz of [-0.4, 5.6]) for (const xx of [-28.8, -25.6]) pb.box(xx, -0.6, zz, 0.26, 1.3, 0.26, WOOD2);
  for (const xx of [-28.8, -25.6]) pb.box(xx, 1.5, 2.6, 0.12, 0.12, 7, WOODL);
  const m = b.mesh(vcMat('wet')); g.add(m); g.add(pb.mesh(vcMat('wet'))); return { mesh: m, stage: [x, y + 0.14, z], mooring: [x + 2.3, y + 1.1, z + 1.5], lampPost: [x - 2.2, y + 2.1, z - 1.0], boatAt: [x + 0.5, 0, z + 3.2] }; }

// ---- the angler's jetty ------------------------------------------------------------------------------------------------------------------
function jetty(g) { const z = 9.2, xa = -22.5, xb = -11.8, y = 0.62, b = new Boxes(); const n = Math.round((xb - xa) / 0.5);
  for (let i = 0; i < n; i++) b.box(xa + (i + 0.5) * (xb - xa) / n, y, z, (xb - xa) / n * 0.9, 0.14, 2.4, jit('#9a7a58', i, 4, 0.08), { top: jit('#a8865f', i, 5, 0.07) });
  for (let i = 0; i <= 4; i++) for (const s of [-1, 1]) b.box(xa + 1 + i * (xb - xa - 1.5) / 4, -1.4, z + s * 1.15, 0.28, y + 1.4 + (i === 4 ? 0.9 : 0), 0.28, WOOD2);
  b.box(xb - 0.3, y + 0.14, z - 1.0, 0.4, 0.4, 0.4, '#6a5444');
  const m = b.mesh(vcMat('wet')); g.add(m); return { mesh: m, end: [xb - 1.4, y + 0.14, z], base: [xa + 1.5, y + 0.14, z], y: y + 0.14, z, x0: xa, x1: xb, signPost: [xb - 0.3, y + 0.14, z + 1.15] }; }

// ---- the Old Boat Dock: a rotten jetty and a sunken rowing boat -------------------------------------------------------------------------------
function boatDock(g) { const z = 8.4, xa = 28.5, xb = 21.4, y = 0.5, b = new Boxes();
  for (let i = 0; i < 13; i++) { if ([3, 7, 8, 11].includes(i)) continue; const x = xa - (i + 0.5) * (xa - xb) / 13; b.box(x, y - i * 0.015, z, (xa - xb) / 13 * 0.85, 0.12, 2.0 - (i % 3) * 0.2, jit('#7a6a58', i, 7, 0.1), { rz: (hash(i, 8) - 0.5) * 0.12, ry: (hash(i, 9) - 0.5) * 0.15 }); }
  for (let i = 0; i < 4; i++) for (const s of [-1, 1]) b.box(xa - 0.8 - i * 2, -1.2, z + s * 0.95, 0.24, y + 1.3, 0.24, '#5a4c3e', { rz: (hash(i, s) - 0.5) * 0.3 });
  // the sunken rowing boat: tilted, half under the water, its paint faded
  const bx = 22.4, bz = 11.4; b.box(bx, -0.55, bz, 1.3, 0.6, 3.6, '#6f8a8a', { rx: 0.12, rz: 0.3, top: '#5a4a3a' }); b.box(bx + 0.55, -0.25, bz, 0.12, 0.5, 3.4, '#7f9a98', { rz: 0.3 }); b.box(bx - 0.5, -0.45, bz, 0.12, 0.4, 3.4, '#7f9a98', { rz: 0.3 }); b.box(bx, -0.2, bz - 0.2, 1.1, 0.08, 0.3, '#8a6c4e', { rz: 0.3 });
  const m = b.mesh(vcMat('wet')); g.add(m); return { mesh: m, end: [xb + 0.4, y, z], boat: [bx, 0, bz] }; }

// ---- the boardwalk through the Reedbeds -----------------------------------------------------------------------------------------------------
function boardwalk(g) { const b = new Boxes(), pts = [[-12, 39], [-3.6, 39], [9.6, 38.4], [17.4, 39.6]], y = 0.55; const all = [];
  for (let s = 0; s < pts.length - 1; s++) { const [ax, az] = pts[s], [bx, bz] = pts[s + 1], len = Math.hypot(bx - ax, bz - az), n = Math.round(len / 0.45), ang = Math.atan2(bz - az, bx - ax);
    for (let i = 0; i < n; i++) { const k = (i + 0.5) / n, x = ax + (bx - ax) * k, z = az + (bz - az) * k; b.box(x, y, z, len / n * 0.88, 0.1, 1.8, jit('#9c8466', i + s * 40, 3, 0.07), { ry: -ang }); if (i % 8 === 0) { for (const sd of [-1, 1]) b.box(x - Math.sin(ang) * sd * 0.9, -0.8, z + Math.cos(ang) * sd * 0.9, 0.2, y + 0.8 + (i % 16 === 0 ? 0.95 : 0), 0.2, WOOD2); } all.push([x, y + 0.1, z]); } }
  const m = b.mesh(vcMat('wet')); g.add(m); return { mesh: m, points: all, y: y + 0.1 }; }

// ---- the North Gate -----------------------------------------------------------------------------------------------------------------------
function gate(g) { const x = -21, z = -70, y = gy(x, z), b = new Boxes(); for (const s of [-1, 1]) { b.box(x + s * 2.4, y, z, 0.5, 3.6, 0.5, WOOD2); b.box(x + s * 2.4, y + 3.6, z, 0.7, 0.2, 0.7, ROOF[0]); }
  b.box(x, y + 3.0, z, 5.4, 0.4, 0.4, WOOD); b.box(x, y + 2.0, z, 3.2, 0.9, 0.14, '#3f6a4a'); b.box(x, y + 2.1, z + 0.08, 2.8, 0.7, 0.04, '#e9e2d2');
  for (const s of [-1, 1]) for (let i = 1; i < 6; i++) { b.box(x + s * (2.4 + i * 2.2), y, z, 0.2, 1.3, 0.2, WOOD2); b.box(x + s * (2.4 + i * 2.2 - 1.1), y + 0.9, z, 2.2, 0.12, 0.1, WOODL); }
  const m = b.mesh(vcMat('wet')); g.add(m); return { mesh: m, x, z, y, lamp: [x + 2.4, y + 3.9, z] }; }

// ---- the sandbank in the estuary ---------------------------------------------------------------------------------------------------------
function sandbank(g) { const b = new Boxes(); for (let i = 0; i < 40; i++) { const a = hash(i, 1) * 6.28, r = Math.sqrt(hash(i, 2)) * 4; b.box(10.5 + Math.cos(a) * r * 1.6, -0.5, 68.5 + Math.sin(a) * r * 0.7, 1.6, 0.5 + (1 - r / 4) * 0.45, 1.2, jit('#dccfb4', i, 3, 0.05), { skip: ['ny'] }); }
  const m = b.mesh(vcMat()); m.castShadow = false; g.add(m); return { mesh: m, top: [10.5, 0.4, 68.5] }; }

// ---- the country beyond ---------------------------------------------------------------------------------------------------------------------
function beyond(g) { const b = new Boxes(), gl = new Boxes(), RC = ['#d2553a', '#3f78b5', '#2e9b5a', '#c8643f', '#4f86b8'], WALL = ['#f2ece0', '#e8dccb', '#f6f0e6', '#e2d6c4'];
  // Eco Town on the northern horizon: rows of homes with stepped roofs
  for (let i = 0; i < 70; i++) { const x = -110 + hash(i, 1) * 200, z = -150 - hash(i, 2) * 90; if (Math.abs(x - 3) < 14) continue; const w = 5 + hash(i, 3) * 4, d = 5 + hash(i, 4) * 3, h = 3 + Math.floor(hash(i, 5) * 3) * 2.4, y = 1.5 + Math.min(3, (-90 - z) * 0.02);
    b.box(x, y, z, w, h, d, WALL[i % 4]); const rc = RC[i % 5]; b.box(x, y + h, z, w + 0.6, 0.8, d + 0.6, rc); b.box(x, y + h + 0.8, z, w - 1, 0.8, d - 1.4, jit(rc, i, 2, 0.06)); if (d > 3) b.box(x, y + h + 1.6, z, w - 2.4, 0.6, d - 3, rc);
    for (let k = 0; k < 2; k++) gl.box(x - w / 4 + k * w / 2, y + 1.2, z + d / 2 + 0.02, 0.9, 0.9, 0.05, '#ffb066'); }
  // Robot Farm beyond the western fence: a barn, a silo, white growing tunnels
  for (let z = -72; z <= 72; z += 3) { b.box(-97.5, 0.5, z, 0.22, 1.5, 0.22, '#8a7458'); b.box(-97.5, 1.5, z + 1.5, 0.12, 0.12, 3, '#a48a6c'); b.box(-97.5, 0.9, z + 1.5, 0.12, 0.12, 3, '#a48a6c'); }
  b.box(-150, 1, -30, 16, 7, 10, '#a4553e'); b.box(-150, 8, -30, 17, 1.2, 11, '#6a4a3a'); b.box(-150, 9.2, -30, 12, 1.2, 7, '#5a3e30'); b.box(-136, 1, -38, 4, 13, 4, '#e8e4da'); b.box(-136, 14, -38, 4.4, 1, 4.4, '#9a9a9a');
  for (let i = 0; i < 4; i++) for (let k = 0; k < 5; k++) b.box(-130 - i * 9, 1 + Math.sin(k / 4 * Math.PI) * 2.2, 20 + k * 1.1 - 2.2, 6, 0.4, 1.1, '#f2f2f0', { rz: 0 });
  // the lighthouse on the far eastern shore
  b.box(150, 2, 92, 4, 14, 4, '#f4f2ee'); b.box(150, 6, 92, 4.1, 2, 4.1, '#c0443a'); b.box(150, 12, 92, 4.1, 2, 4.1, '#c0443a'); b.box(150, 16, 92, 3, 2.2, 3, '#3a3a3a'); gl.box(150, 16.4, 92, 2.6, 1.4, 2.6, '#ffb066');
  const m = b.mesh(vcMat()); m.castShadow = false; m.receiveShadow = true; g.add(m); const gm = new THREE.Mesh(gl.geometry(), glow('#ffb066', 0.0)); g.add(gm);
  // the turbines of Eco Town, turning
  const turbines = []; for (let i = 0; i < 7; i++) { const t = new THREE.Group(), tx = 30 + i * 17, tz = -132 - (i % 3) * 14, ty = 2.5; t.position.set(tx, ty, tz); g.add(t); const tb = new Boxes(); tb.box(0, 0, 0, 0.9, 24, 0.9, '#f2f2f0'); tb.box(0, 24, 0.5, 1.4, 1.2, 2.2, '#e8e8e4'); t.add(tb.mesh(new THREE.MeshLambertMaterial({ vertexColors: true }), { shadow: false }));
    const rotor = new THREE.Group(); rotor.position.set(0, 24.6, 1.8); t.add(rotor); const rb = new Boxes(); for (let k = 0; k < 3; k++) rb.box(0, 0, 0, 0.6, 10, 0.18, '#f6f6f4', { rz: k * 2.094, pivot: true }); rotor.add(rb.mesh(new THREE.MeshLambertMaterial({ vertexColors: true }), { shadow: false })); rotor.userData.speed = 0.6 + hash(i, 7) * 0.4; turbines.push(rotor); }
  return { turbines };
}

export function buildPlaces(parent, o = {}) { const g = new THREE.Group(); g.name = 'places'; parent.add(g);
  const P = { station: station(g), hide: hide(g), lab: lab(g), bridge: footbridge(g), pipe: oldPipe(g), holt: holt(g), bank: kfBank(g), landing: landing(g), jetty: jetty(g), dock: boatDock(g), boardwalk: boardwalk(g), gate: gate(g), sandbank: sandbank(g) };
  const far = o.far !== false ? beyond(g) : { turbines: [] }; P.turbines = far.turbines;
  P.drips = [...P.station.drips, ...P.hide.drips, ...P.lab.drips];
  P.group = g;
  P.setNight = (k) => { for (const m of glowMats) { const gg = m.userData.glow; const on = Math.max(gg.base, k); m.color.copy(gg.c).multiplyScalar(on < 0.3 ? 0.12 + on * 0.6 : 0.3 + on * 2.6); }
    for (const l of [...P.station.lights, ...P.lab.lights]) l.intensity = k > 0.3 ? 2 + k * 10 : 0; };
  P.tick = (t, dt) => { for (const r of P.turbines) r.rotation.z += dt * r.userData.speed; };
  return P; }
