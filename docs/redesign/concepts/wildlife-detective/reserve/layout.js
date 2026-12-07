// Riverbend Reserve as plain data. It does not import three.js, so that a Node script (check.mjs) can read it.
// Everything follows ../DIRECTION.md section 3. The reserve is 32 squares from west to east (columns 0 to 31) and 24 squares from
// north to south (rows 0 to 23). A square is 6 units. North is towards -z and east is towards +x, so the river runs towards +z, to the sea.
//
//   toWorld(c, r)        the middle of square (c, r) in world units, as [x, z]. c and r may have fractions: toWorld(16, 3) is the middle of column 16, row 3
//   toSquare(x, z)       the square that holds a world point, as [c, r] (whole numbers)
//   U(u), V(v)           a position measured in squares from the north-west corner (u across, v down) turned into x or z
//   river(v)             the river at a row position v (in squares): { u, w }, its middle and its width, both in squares
//   brook(u)             Alder Brook at a column position u: { v, w }
//   waterAt(x, z)        how far a world point is inside the water, in units (positive is in the water, negative is on land)
//   kindAt(c, r)         the kind of a square: meadow, wood, wetwood, reeds, marsh, dune, sand, water, pool, path, boardwalk
//   groundAt(x, z)       the height of the land or the river bed at a world point (water lies at height 0)
//   PLACES               every named place: { name, sq: [c, r], x, z, stand: [x, z], look: [x, y, z], on }
//   CAMERAS, BUOYS, SAMPLES   the machines' fixed points, each with its square and world point
//   weedCells(size)      the 1.5-unit cells of the carpet of weed at a size: 1, 3 or 5 (weeks; 5 is today), 'grown', 'patch', 'none', or any number of weeks
//   weedOutline(size)    the edge of the carpet at that size, as a list of [x, z] going round it
//   WATERWAYS            the canoe's ways and the edge of the pool, as lists of [x, z] points on the water
export const SQ = 6, COLS = 32, ROWS = 24, TILE = 1.5;
export const U = (u) => (u - 16) * SQ, V = (v) => (v - 12) * SQ;
export const toWorld = (c, r) => [U(c + 0.5), V(r + 0.5)];
export const toSquare = (x, z) => [Math.floor(x / SQ + 16), Math.floor(z / SQ + 12)];
const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
// smooth value noise, for the roll of the land
const vn = (x, z) => { const i = Math.floor(x), j = Math.floor(z), fx = x - i, fz = z - j, sx = fx * fx * (3 - 2 * fx), sz = fz * fz * (3 - 2 * fz);
  return lerp(lerp(hash(i, j), hash(i + 1, j), sx), lerp(hash(i, j + 1), hash(i + 1, j + 1), sx), sz); };
export const noise = (x, z) => vn(x, z) * 0.5 + vn(x * 2.1 + 7, z * 2.1 + 3) * 0.3 + vn(x * 4.3 + 1, z * 4.3 + 9) * 0.2;

// ---- the river: its middle (u) and width (w) in squares, at the middle of each row. Between rows it is smoothed --------------------------
// It is two squares wide on the upper river, widens below the Footbridge, is seven squares wide at Kingfisher Pool, narrows through the
// Reedbeds and opens to ten squares at the estuary (direction section 3).
const RIV = [[16.6, 2], [16.6, 2], [16.7, 2], [17.0, 2], [17.0, 2.1], [17.0, 2], [16.6, 2], [16.2, 2], [16.0, 3.6], [16.2, 4.4], [16.3, 4.6], [16.4, 5],
  [16.5, 6.2], [16.5, 7], [16.5, 7], [16.5, 7], [16.4, 6.2], [16.3, 3], [16.0, 2.2], [15.8, 2.4], [15.9, 3], [16.2, 4.5], [16.4, 7], [16.5, 10]];
export function river(v) { const t = clamp(v - 0.5, 0, ROWS - 1), i = Math.min(ROWS - 2, Math.floor(t)), k = t - i, e = k * k * (3 - 2 * k);
  if (v > ROWS) return { u: 16.5, w: 10 + (v - ROWS) * 6 };
  return { u: lerp(RIV[i][0], RIV[i + 1][0], e), w: lerp(RIV[i][1], RIV[i + 1][1], e) }; }
// Alder Brook comes in from the west edge (and from Robot Farm beyond it) at row 12 and joins the river at column 13
const BRK = [[-14, 12.2], [-6, 12.6], [0, 12.3], [3, 12.7], [6, 12.25], [9.5, 12.72], [11.5, 12.4], [13.6, 12.5]];
export function brook(u) { if (u > 13.6) return null; let i = 0; while (i < BRK.length - 2 && u > BRK[i + 1][0]) i++; const [a, va] = BRK[i], [b, vb] = BRK[i + 1], k = clamp((u - a) / (b - a)), e = k * k * (3 - 2 * k);
  return { v: lerp(va, vb, e), w: 0.9 }; }
// small creeks of the salt marsh, as lines of points in squares
export const CREEKS = [[[16, 20.2], [13.5, 20.8], [11.2, 20.4], [9, 21.2], [7.5, 21]], [[17.5, 20.6], [19.8, 21.2], [21.5, 20.7], [23.8, 21.4]], [[14, 21.5], [12.4, 22.4], [10.5, 22.2]]];
const segDist = (px, pz, ax, az, bx, bz) => { const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz, t = l ? clamp(((px - ax) * dx + (pz - az) * dz) / l) : 0; return Math.hypot(px - ax - dx * t, pz - az - dz * t); };
// how far a world point is inside the water, in units: positive in the water, negative on land
export function waterAt(x, z) { const u = x / SQ + 16, v = z / SQ + 12;
  if (v >= ROWS + 0.7) return 40;   // the sea
  const r = river(v); let d = (r.w / 2 - Math.abs(u - r.u)) * SQ;
  // the pool is rounded at its corners, and has a little bay at the Old Boat Dock
  if (v > 12.5 && v < 17.3) { const eu = (u - 16.5) / 3.55, ev = (v - 14.9) / 2.35, rr = Math.pow(Math.pow(Math.abs(eu), 3.2) + Math.pow(Math.abs(ev), 3.2), 1 / 3.2), pd = (1 - rr) * 2.35 * SQ;
    if (v >= 13 && v <= 16.8) d = Math.max(pd, (Math.min(r.w, 3) / 2 - Math.abs(u - r.u)) * SQ); else d = Math.max(d, pd);
    const bay = (0.55 - Math.hypot(u - 19.7, (v - 13.5) * 1.3)) * SQ; d = Math.max(d, bay); }
  const b = brook(u); if (b) d = Math.max(d, (b.w / 2 - Math.abs(v - b.v)) * SQ);
  if (v > 19.6) for (const c of CREEKS) for (let i = 0; i < c.length - 1; i++) d = Math.max(d, 1.1 - segDist(x, z, U(c[i][0]), V(c[i][1]), U(c[i + 1][0]), V(c[i + 1][1])));
  if (v > 24.1) d = Math.max(d, (v - 24.1) * SQ * 3);   // the sea's edge, just beyond row 23
  return d; }

// ---- the named places (direction section 3), with a point to stand at and a point to look at ---------------------------------------------
// on: what the square must be for check.mjs: 'land', 'water', 'edge' (land beside the water) or 'near' (land within two squares of the water)
const P = (name, c, r, on, stand, look, at) => { const [x, z] = at ? [U(at[0]), V(at[1])] : toWorld(c, r); return { name, sq: [c, r], x, z, on, stand: stand || [x, z], look: look || [x, 1, z] }; };
export const PLACES = {
  northGate: P('The North Gate', 12, 0, 'land'),
  rangerStation: P('The Ranger Station', 12, 2, 'land', [U(13.6), V(3.4)], [U(12.5), 2.5, V(2.5)]),
  meadow: P('The Wildflower Meadow', 6, 6, 'land', [U(9.5), V(7)], [U(6.5), 0.8, V(6.5)]),
  wetWood: P('The Wet Wood', 25, 6, 'land', [U(22.6), V(6.5)], [U(25.5), 1.5, V(6.5)]),
  upperRiffle: P('The Upper Riffle', 16, 4, 'water', [U(15.4), V(4.5)], [U(17), 0, V(4.2)]),
  boathouseLab: P('The Boathouse Lab', 13, 8, 'edge', [U(13.5), V(8.5)], [U(16), 0, V(9.5)]),
  footbridge: P('The Footbridge', 16, 7, 'water', [U(14.4), V(7.5)], [U(16.2), 1.6, V(7.5)]),
  oldPipe: P('The Old Pipe', 18, 8, 'edge', [U(17.6), V(8.9)], [U(18.25), 0.6, V(8.4)]),
  otterHolt: P('The Otter Holt', 13, 10, 'edge', [U(15), V(10.4)], [U(13.75), 0.6, V(10.5)]),
  kingfisherBank: P('Kingfisher Bank', 19, 10, 'edge', [U(17.4), V(10.6)], [U(19.1), 1.6, V(10.5)]),
  brookLanding: P('Brook Landing', 9, 12, 'edge', [U(9.5), V(12.05)], [U(11), 0, V(12.6)], [9.5, 12.08]),
  fork: P('The Fork', 13, 12, 'water', [U(12.6), V(11.6)], [U(13.8), 0, V(12.6)]),
  kingfisherPool: P('Kingfisher Pool', 16, 14, 'water', [U(12.7), V(13.5)], [U(17), 0, V(15)]),
  anglersJetty: P("The angler's jetty", 12, 13, 'edge', [U(13.6), V(13.5)], [U(17.5), 0, V(15.5)]),
  hide: P('The Hide', 11, 15, 'near', [U(11.5), V(15.5)], [U(15), 0, V(15)]),
  oldBoatDock: P('The Old Boat Dock', 20, 13, 'edge', [U(20.4), V(13.4)], [U(19.3), 0, V(13.6)]),
  lookoutOak: P('The Lookout Oak', 7, 16, 'land', [U(7.5), V(16.5)], [U(7.5), 6, V(16.5)]),
  reedbeds: P('The Reedbeds', 16, 18, 'land', [U(14.6), V(18.5)], [U(16), 0.6, V(18.5)], [14.6, 18.6]),
  saltMarsh: P('The Salt Marsh', 10, 21, 'land', [U(10.5), V(21.3)], [U(12), 0, V(21.5)]),
  estuary: P('The Estuary', 16, 23, 'water', [U(13), V(23)], [U(16.5), 0, V(23.5)]),
};
// the reeds of the Reedbeds cover columns 14 to 18, rows 17 to 19; the boardwalk crosses them on row 18
export const AREAS = { meadow: [4, 4, 9, 9], wetWood: [22, 3, 28, 9], upperRiffle: [16, 3, 17, 5], pool: [13, 13, 19, 16], reedbeds: [14, 17, 18, 19] };

// ---- the machines' fixed points (direction section 3) ------------------------------------------------------------------------------------
const F = (id, name, c, r, at, on) => { const [x, z] = at ? [U(at[0]), V(at[1])] : toWorld(c, r); return { id, name, sq: [c, r], x, z, on }; };
export const CAMERAS = {
  C1: F('C1', 'Upper Riffle underwater camera', 16, 4, [16.55, 4.4], 'water'),
  C2: F('C2', 'Footbridge camera', 15, 7, [14.55, 7.8], 'edge'),
  C3: F('C3', 'Otter Holt camera', 13, 10, [13.35, 9.55], 'edge'),
  C4: F('C4', 'Kingfisher Pool underwater camera', 13, 13, [13.75, 13.45], 'water'),
  C5: F('C5', 'Kingfisher Bank camera', 19, 10, [19.6, 9.8], 'edge'),
  C6: F('C6', 'Reedbeds camera', 14, 18, [14.6, 18.25], 'land'),
};
export const BUOYS = {
  B1: F('B1', 'Buoy 1, Upper Riffle', 17, 4, [17.25, 3.6], 'water'),
  B2: F('B2', 'Buoy 2, the Fork', 14, 12, [14.6, 12.2], 'water'),
  B3: F('B3', 'Buoy 3, Kingfisher Pool', 17, 15, [17.4, 15.1], 'water'),
  B4: F('B4', 'Buoy 4, the Reedbeds', 16, 18, [16.1, 18.5], 'water'),
};
export const SAMPLES = {
  S1: F('S1', 'The Upper Riffle', 16, 5, [16.5, 5.4], 'water'),
  S2: F('S2', 'Below the Old Pipe', 17, 8, [17.3, 8.7], 'water'),
  S3: F('S3', 'The mouth of Alder Brook', 12, 12, [12.4, 12.45], 'water'),
  S4: F('S4', 'Kingfisher Pool', 14, 14, [14.6, 14.6], 'water'),
  S5: F('S5', 'The Reedbeds', 15, 19, [15.9, 19.3], 'water'),
  S6: F('S6', 'The Estuary', 16, 23, [16.2, 23.2], 'water'),
};

// ---- paths and the boardwalk, as lines of squares (u, v) ----------------------------------------------------------------------------------
export const PATHS = [
  [[12.5, -3], [12.5, 0.5], [12.6, 2.6], [13.3, 3.6], [13.6, 5], [14.2, 6.4], [14.6, 7.5]],          // the North Gate past the Station to the Footbridge
  [[14.2, 7.5], [13.6, 8.6], [13.1, 9.6], [12.6, 10.6], [11.6, 11.4], [10.3, 11.8], [9.6, 12.1]],    // down the west bank past the Holt to Brook Landing
  [[11.3, 11.5], [11.2, 12.5], [11.6, 13.3], [12.2, 13.5]],                                             // over the brook on planks to the angler's jetty
  [[11.4, 13.3], [11.2, 14.4], [11.5, 15.4]],                                                            // to the Hide
  [[11.2, 14.6], [9.8, 15.4], [8.4, 16.3]],                                                              // to the Lookout Oak
  [[11.5, 15.6], [12.2, 16.8], [13.2, 17.7], [14, 18.5]],                                                // south to the Reedbeds
  [[17.9, 7.5], [18.8, 8.3], [19.5, 9.4], [20.2, 10.6], [20.6, 11.8], [20.6, 12.9]],                  // the east bank from the Footbridge past Kingfisher Bank to the Old Boat Dock
  [[4.5, 9.5], [7, 9.2], [9.6, 8.2], [12.2, 6.4]],                                                       // the meadow path
];
export const BOARDWALK = [[14, 18.5], [15.4, 18.5], [17.6, 18.4], [18.9, 18.6]];
const pathDist = (u, v, lines) => { let d = 99; for (const l of lines) for (let i = 0; i < l.length - 1; i++) d = Math.min(d, segDist(u, v, l[i][0], l[i][1], l[i + 1][0], l[i + 1][1])); return d; };
export const onPath = (x, z) => pathDist(x / SQ + 16, z / SQ + 12, PATHS) * SQ;
export const onBoardwalk = (x, z) => pathDist(x / SQ + 16, z / SQ + 12, [BOARDWALK]) * SQ;

// ---- the kind of every square --------------------------------------------------------------------------------------------------------------
const inA = (a, c, r) => c >= a[0] && c <= a[2] && r >= a[1] && r <= a[3];
export function kindAt(c, r) { const [x, z] = toWorld(c, r), w = waterAt(x, z);
  if (w > 0) return inA(AREAS.pool, c, r) ? 'pool' : 'water';
  if (onBoardwalk(x, z) < 1.2 && inA(AREAS.reedbeds, c - 1, r) ) return 'boardwalk';
  if (onPath(x, z) < 1.4) return 'path';
  if (inA(AREAS.reedbeds, c, r)) return 'reeds';
  if (inA(AREAS.meadow, c, r)) return 'meadow';
  if (inA(AREAS.wetWood, c, r)) return 'wetwood';
  if (r >= 20) { if (r >= 22 && Math.abs(c + 0.5 - river(r + 0.5).u) > 6.5) return 'dune'; if (r === 23) return 'sand'; return 'marsh'; }
  if (r >= 16 && w > -SQ * 1.2 && c >= 12 && c <= 20) return 'reeds';
  if (c <= 2 || c >= 29) return 'wood';
  if (c >= 21 && r >= 10) return (c <= 22 && r <= 14) ? 'meadow' : 'wood';
  if (c <= 10 && r >= 17) return Math.hypot(c - 7, r - 16) < 2.2 ? 'meadow' : 'wood';
  if (c >= 19 && r <= 2) return 'wood';
  return 'meadow'; }

// ---- the height of the land and of the river bed --------------------------------------------------------------------------------------------
// Water lies at 0. Banks stand 0.6 to 1.6 above it, the meadow rolls, the Lookout Oak stands on a knoll, Kingfisher Bank is a small sandy cliff,
// the wet wood stands in shallow water, and the dunes rise by the sea. The heights are stepped by the caller, for the block look.
export function groundAt(x, z) { const u = x / SQ + 16, v = z / SQ + 12, w = waterAt(x, z);
  if (w > 0) { // the bed
    if (v > ROWS + 0.7) return -2.5;
    const riffle = v > 2.6 && v < 6 ? 1 : 0, pool = v > 12.8 && v < 17 ? 1 : 0, brk = brook(u) && Math.abs(v - brook(u).v) < 0.6 && u < 13.4 ? 1 : 0;
    const deep = riffle ? 0.38 + 0.12 * noise(x * 0.6, z * 0.6) : brk ? 0.55 : pool ? 0.6 + Math.min(1.6, w * 0.12) : 0.45 + Math.min(1.2, w * 0.14);
    return -Math.min(deep, 0.12 + w * 0.22); }
  const d = -w;   // how far from the water, in units
  let h = 0.34 + Math.min(1.2, d * 0.1) + noise(x * 0.045, z * 0.045) * 1.1 * Math.min(1, d / 10);
  const k = kindAt(Math.floor(u), Math.floor(v));
  if (k === 'wetwood') h = 0.12 + noise(x * 0.25, z * 0.25) * 0.5 - 0.22;   // shallow water stands between the trees
  if (k === 'marsh' || k === 'reeds') h = Math.min(h, 0.22 + noise(x * 0.2, z * 0.2) * 0.35);
  if (k === 'dune') h = 0.8 + noise(x * 0.12, z * 0.12) * 3.2;
  if (k === 'sand') h = 0.15 + Math.min(1, d * 0.1) * 0.6;
  const kn = Math.hypot(u - 7.5, v - 16.5); if (kn < 2.6) h += (1 - kn / 2.6) ** 1.4 * 3.4;           // the knoll of the Lookout Oak
  const kb = Math.hypot((u - 19.6) * 1.2, v - 10.4); if (kb < 1.6) h = Math.max(h, 2.9 - kb * 0.5);   // Kingfisher Bank, a small sandy cliff
  const st = Math.hypot(u - 12.5, (v - 2.5) * 1.5); if (st < 2.4) h = lerp(1.6, h, clamp(st / 2.4) ** 2);   // the Ranger Station stands on a flat rise
  return h; }
// what the land is made of at a point, for its colour: 'cliff' for Kingfisher Bank's sand, 'peat' for the dark banks near the water
export function soilAt(x, z) { const u = x / SQ + 16, v = z / SQ + 12; if (Math.hypot((u - 19.6) * 1.2, v - 10.4) < 1.5) return 'cliff'; return waterAt(x, z) > -3 ? 'peat' : 'earth'; }

// ---- the carpet of weed --------------------------------------------------------------------------------------------------------------------
// It started by the Old Boat Dock in the pool's north-east corner about five weeks ago. Each 1.5-unit cell of water has the week in which the
// carpet reached it: it grows faster downstream (south and west) than up, and slowest towards the angler's jetty, where open water is left.
export const DOCK = [U(19.9), V(13.35)];
export function weedWeek(x, z) { const dx = x - DOCK[0], dz = z - DOCK[1], a = Math.atan2(dz, dx), d = Math.hypot(dx, dz);
  const speed = 6.2 + 2.2 * Math.max(0, Math.sin(a)) - 1.2 * Math.max(0, -Math.cos(a)) * (1 - Math.max(0, Math.sin(a))) + (noise(x * 0.3, z * 0.3) - 0.5) * 2.4;
  return d / Math.max(2.5, speed); }
export function weedCells(size = 5) { if (size === 'none' || size === 0) return []; const out = [];
  for (let x = U(12.5); x < U(21); x += TILE) for (let z = V(12.5); z < V(20.5); z += TILE) { const cx = x + TILE / 2, cz = z + TILE / 2, w = waterAt(cx, cz), v = cz / SQ + 12, u = cx / SQ + 16;
    if (w < 0.4) continue;
    let on;
    if (size === 'grown') on = v > 12.9 || (v > 12.6 && u > 15);
    else if (size === 'patch') on = Math.hypot((u - 16.4) * 1.2, v - 18.7) < 0.75 + noise(cx, cz) * 0.35;
    else { const inPool = v > 12.75 && v < 17.0; const tongue = v >= 17.0 && v < 17.9 && Math.abs(u - 16.6 + (v - 17) * 0.3) < 0.9 - (v - 17) * 0.6; on = (inPool || tongue) && weedWeek(cx, cz) <= size; }
    if (on) out.push([cx, cz]); }
  return out; }
// the edge of the carpet, traced round the cells: a list of [x, z]
export function weedOutline(size = 5) { const cells = weedCells(size), key = new Set(cells.map(([x, z]) => `${Math.round(x / TILE * 2)},${Math.round(z / TILE * 2)}`)), has = (x, z) => key.has(`${Math.round(x / TILE * 2)},${Math.round(z / TILE * 2)}`);
  const edges = new Map(); const add = (a, b) => edges.set(a.join(','), b);
  for (const [x, z] of cells) { const h = TILE / 2, x0 = x - h, x1 = x + h, z0 = z - h, z1 = z + h;
    if (!has(x, z - TILE)) add([x0, z0], [x1, z0]); if (!has(x + TILE, z)) add([x1, z0], [x1, z1]); if (!has(x, z + TILE)) add([x1, z1], [x0, z1]); if (!has(x - TILE, z)) add([x0, z1], [x0, z0]); }
  if (!edges.size) return []; const loops = []; const left = new Map(edges);
  while (left.size) { const [k0] = left.keys(); let k = k0; const loop = []; for (let n = 0; n < 4000 && left.has(k); n++) { const b = left.get(k); left.delete(k); loop.push(k.split(',').map(Number)); k = b.join(','); } loops.push(loop); }
  loops.sort((a, b) => b.length - a.length); return loops[0]; }

// ---- the canoe's ways and the edge of the pool, as points on the water -----------------------------------------------------------------------
const W = (pts) => pts.map(([u, v]) => [U(u), V(v)]);
export const WATERWAYS = {
  holtToFork: W([[14.6, 10.4], [14.8, 11.2], [14.7, 12.0], [14.4, 12.6]]),
  holtToPool: W([[14.6, 10.4], [15.4, 11.4], [15.6, 12.6], [15.4, 13.6], [15.0, 14.4]]),
  holtToFootbridge: W([[14.6, 10.4], [15.4, 9.6], [16.0, 8.6], [16.2, 7.6], [16.3, 6.8]]),
  footbridgeToRiffle: W([[16.3, 6.8], [16.6, 6.0], [16.9, 5.2], [17.0, 4.4], [17.0, 3.6]]),
  poolEdge: W([[13.4, 13.3], [15, 12.95], [17, 12.95], [19, 13.2], [19.8, 14], [19.8, 15.8], [19, 16.7], [17, 17.0], [15, 16.9], [13.6, 16.5], [13.1, 15.4], [13.1, 14]]),
  brook: W([[-6, 12.6], [0, 12.3], [3, 12.7], [6, 12.25], [8.8, 12.62]]),
};
