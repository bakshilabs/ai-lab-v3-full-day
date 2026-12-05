// The cells of the sky and the way-finding that levels 3, 4 and 5 share (SHARED-DISTRICT-BRIEF.md, section 4).
// A cell is two squares by two squares (12 units). Cell (i, j) holds columns 2i and 2i + 1 and rows 2j - 1 and 2j, with i from 0 to 13 and
// j from 1 to 10, and its middle is at x = 12i - 81, z = 12j - 69. Nothing here draws anything, so a plain Node script can use it too.
//
// A point is [x, y, z]. Lengths are measured on the ground, in x and z only, because the craft fly at fixed heights (see QUESTIONS.md).
import { inPlot, AREAS, CLOSED } from './layout.js';

export const CELL = 12, I_MAX = 13, J_MIN = 1, J_MAX = 10;
export const cellOf = (x, z) => [Math.floor((x + 87) / CELL), Math.floor((z + 75) / CELL)];
export const cellMiddle = (i, j) => [CELL * i - 81, CELL * j - 69];
const key = (i, j) => i + ',' + j;
// a cell is in the sky when at least one of its four squares is in the plot
export const inSky = (i, j) => i >= 0 && i <= I_MAX && j >= J_MIN && j <= J_MAX && (inPlot(2 * i, 2 * j - 1) || inPlot(2 * i + 1, 2 * j - 1) || inPlot(2 * i, 2 * j) || inPlot(2 * i + 1, 2 * j));
export const SKY_CELLS = []; for (let j = J_MIN; j <= J_MAX; j++) for (let i = 0; i <= I_MAX; i++) if (inSky(i, j)) SKY_CELLS.push([i, j]);

const flat = (a, b) => Math.hypot(b[0] - a[0], b[2] - a[2]);
// every cell that the straight line from a to b passes through, in order. The line is cut where it crosses the edge of a cell, and each
// piece of positive length counts the cell it lies in. A line that only touches a cell at its corner does not pass through it, which agrees
// with the corner steps that findWay allows.
export function lineCells(a, b) {
  const out = [], seen = new Set(), dx = b[0] - a[0], dz = b[2] - a[2], ts = [0, 1];
  const cuts = (p, d, off) => { if (Math.abs(d) < 1e-12) return; const u0 = (p + off) / CELL, u1 = (p + d + off) / CELL; for (let k = Math.ceil(Math.min(u0, u1)); k <= Math.floor(Math.max(u0, u1)); k++) { const t = (k * CELL - off - p) / d; if (t > 0 && t < 1) ts.push(t); } };
  cuts(a[0], dx, 87); cuts(a[2], dz, 75); ts.sort((p, q) => p - q);
  for (let k = 1; k < ts.length; k++) { if (ts[k] - ts[k - 1] < 1e-9) continue; const t = (ts[k] + ts[k - 1]) / 2, [i, j] = cellOf(a[0] + dx * t, a[2] + dz * t), kk = key(i, j); if (!seen.has(kk)) { seen.add(kk); out.push([i, j]); } }
  if (!out.length) out.push(cellOf(a[0], a[2]));
  return out;
}

// the order in which neighbours are tried: north, north-east, east, south-east, south, south-west, west, north-west (north is -z)
const STEPS = [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]];
const toSet = (closed) => { const s = new Set(); for (const c of closed || []) s.add(Array.isArray(c) ? key(c[0], c[1]) : String(c)); for (const c of CLOSED) s.add(key(c[0], c[1])); return s; };

// The way a craft flies from a to b when `closed` is a list (or a Set) of cells [i, j] it must not enter. CLOSED is always added.
// Gives { points, length, straight: true } for the straight line, { points, length, straight: false, ratio } for a way round, or null.
export function findWay(a, b, closed) {
  const shut = toSet(closed), ca = cellOf(a[0], a[2]), cb = cellOf(b[0], b[2]), ka = key(...ca), kb = key(...cb);
  const isShut = (i, j) => { const k = key(i, j); return k !== ka && k !== kb && shut.has(k); };   // the cells of a and of b are never closed
  const straightLen = flat(a, b);
  if (!lineCells(a, b).some(([i, j]) => isShut(i, j))) return { points: [a, b], length: straightLen, straight: true };
  // Dijkstra on the cells. A cell's cost is only replaced by a strictly lower one, and cells of equal cost leave the queue in the order they
  // were reached, so among ways of equal cost the one found first wins.
  const dist = new Map([[ka, 0]]), prev = new Map(), done = new Set(); let order = 0; const queue = [{ k: ka, c: ca, d: 0, o: order++ }];
  while (queue.length) {
    let bi = 0; for (let q = 1; q < queue.length; q++) { const A = queue[q], Bq = queue[bi]; if (A.d < Bq.d - 1e-9 || (Math.abs(A.d - Bq.d) <= 1e-9 && A.o < Bq.o)) bi = q; }
    const cur = queue.splice(bi, 1)[0]; if (done.has(cur.k)) continue; done.add(cur.k); if (cur.k === kb) break;
    for (const [di, dj] of STEPS) { const ni = cur.c[0] + di, nj = cur.c[1] + dj, nk = key(ni, nj);
      const inside = inSky(ni, nj) || nk === kb; if (!inside || isShut(ni, nj) || done.has(nk)) continue;
      const nd = cur.d + (di && dj ? 1.414 : 1); if (!dist.has(nk) || nd < dist.get(nk) - 1e-9) { dist.set(nk, nd); prev.set(nk, cur.k); queue.push({ k: nk, c: [ni, nj], d: nd, o: order++ }); } } }
  if (!done.has(kb)) return null;
  const chain = []; for (let k = kb; k !== undefined; k = prev.get(k)) chain.unshift(k);
  const mids = chain.slice(1, -1).map((k) => k.split(',').map(Number));
  const n = mids.length + 1, points = [a, ...mids.map(([i, j], m) => { const [x, z] = cellMiddle(i, j), t = (m + 1) / n; return [x, a[1] + (b[1] - a[1]) * t, z]; }), b];
  let length = 0; for (let k = 1; k < points.length; k++) length += flat(points[k - 1], points[k]);
  return { points, length, straight: false, ratio: straightLen ? length / straightLen : 1 };
}

// which of the three areas (school, lake, planes) a way passes through: an area is crossed when the way passes through one of its cells.
// `painted` is optional: a list of painted cells. When it is given, the answer also says, for each area, whether every one of its cells is painted.
export function areasCrossed(points, painted) {
  const cells = new Set(); for (let k = 1; k < points.length; k++) for (const [i, j] of lineCells(points[k - 1], points[k])) cells.add(key(i, j));
  const out = {}; for (const [name, list] of Object.entries(AREAS)) out[name] = list.some(([i, j]) => cells.has(key(i, j)));
  if (painted) { const p = new Set(); for (const [i, j] of painted) p.add(key(i, j)); out.painted = {}; for (const [name, list] of Object.entries(AREAS)) out.painted[name] = list.every(([i, j]) => p.has(key(i, j))); }
  return out;
}
