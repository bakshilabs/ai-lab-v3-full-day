// Headings that never jump by a whole turn (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md, section 2.6, rule T5). It imports nothing, so it runs in a page and under Node.
//
//   near(h, ref)                        the heading h (radians) moved by whole turns until it is within half a turn of ref. Use it before averaging two headings,
//                                       easing one towards another, or starting a bend from the heading of the piece before it
//   turnTo(from, to, k)                 eases the heading `from` towards `to` by the share k, the short way round (for rotation.y += (target - rotation.y) * k)
//   checkPath(path, step, maxDeg)       walks a path in steps and gives back every place where the heading changes by more than maxDeg degrees in one step
//                                       path: anything with `length` and `at(d)` giving { h } (the journeys' makePath() does), or a function d => heading with
//                                       path.length set; step defaults to 0.5 units and maxDeg to 30. Gives back [{ d, from, to, jump }] in degrees; empty is a pass
//   compareCamera(path, camAt, step, maxDeg)   the same walk, but compares the heading of the camera camAt(d) (radians) with the vehicle's, and reports where
//                                       the two differ by more than maxDeg (default 30): the test of section 2.7
// A builder runs checkPath under Node for each ride, for example:
//   node -e "import('./path.js').then(({ checkPath }) => import('<the ride's path file>').then((m) => console.log(checkPath(m.path))))"
const TAU = Math.PI * 2, DEG = 180 / Math.PI;
export const near = (h, ref) => h - TAU * Math.round((h - ref) / TAU);
export const turnTo = (from, to, k) => from + (near(to, from) - from) * k;
const headAt = (path, d) => (typeof path === 'function' ? path(d) : path.at(d).h);
const lengthOf = (path) => path.length ?? path.total ?? 0;
export function checkPath(path, step = 0.5, maxDeg = 30) { const L = lengthOf(path), out = []; let last = headAt(path, 0);
  for (let d = step; d <= L + 1e-9; d += step) { const h = headAt(path, Math.min(d, L)), jump = Math.abs(h - last) * DEG; if (jump > maxDeg) out.push({ d: +d.toFixed(2), from: +(last * DEG).toFixed(1), to: +(h * DEG).toFixed(1), jump: +jump.toFixed(1) }); last = h; }
  return out; }
export function compareCamera(path, camAt, step = 0.5, maxDeg = 30) { const L = lengthOf(path), out = [];
  for (let d = 0; d <= L + 1e-9; d += step) { const h = headAt(path, d), c = camAt(d), diff = Math.abs(near(c, h) - h) * DEG; if (diff > maxDeg) out.push({ d: +d.toFixed(2), vehicle: +(h * DEG).toFixed(1), camera: +(c * DEG).toFixed(1), diff: +diff.toFixed(1) }); }
  return out; }
