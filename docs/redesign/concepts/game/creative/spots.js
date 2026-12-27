// spots.js: the 50 places for things in the creative play (PART-2-PLAN.md, section 7.3). The figures are the plan's; MOVED lists the places that were moved after the test picture, and NOTES.md says why
const row = (r, n, f, w = 2.1) => Array.from({ length: n }, (_, k) => { const [x, y, z] = f(k); return { name: `${r}${k + 1}`, row: r, x, y, z, w }; }), step = (k) => -13.75 + k * 2.5;
const L = -17.5, R = 17.5, MOVED = { A1: { x: L, z: -1.5 }, A2: { x: L, z: 8.2, w: 1.4 }, A11: { x: 16, z: 3, w: 1.4 }, A12: { x: 16, z: 5.4, w: 1.4 }, C4: { z: 12 },
  F1: { x: L, z: -8.9 }, F2: { x: L, z: -11.4 }, F3: { x: L }, F5: { x: -20.2, z: -8.9 }, F6: { x: -20.2, z: -11.4 }, F7: { x: 20.2, z: -11.4 }, F8: { x: 20.2, z: -8.9 }, F10: { x: R }, F11: { x: R, z: -11.4 }, F12: { x: R, z: -8.9 } };
export const SPOTS2 = [
  ...row('A', 12, (k) => [step(k), 0, 0.2]), ...row('B', 4, (k) => [k < 2 ? -5.5 : 5.5, 0, k % 2 ? 6.6 : 3.4]), ...row('C', 12, (k) => [step(k), 0, 11.9], 1.4), ...row('D', 3, (k) => [-17.5, 0, 1 + k * 2.5]),
  ...row('E', 4, (k) => [k < 2 ? -5.5 : 5.5, 3.2, k % 2 ? -8.9 : -11.2]), ...row('F', 12, (k) => [step(k), 3.2, -13.9]), ...row('G', 6, (k) => [-10 + k * 5, 0.08, 13.85]),
].map((p) => ({ ...p, ...(MOVED[p.name] || {}) })).filter((p) => !['A3', 'A5', 'A8'].includes(p.name));   // these three hid behind trees (PROUD-PLAN.md, change 3)
export const SPOT = Object.fromEntries(SPOTS2.map((p) => [p.name, p]));
// the neighbours of a place in its own row: the one before and the one after, when they stand beside it and not across a building
SPOTS2.forEach((p, i) => { p.beside = [SPOTS2[i - 1], SPOTS2[i + 1]].filter((q) => q && q.row === p.row && Math.hypot(q.x - p.x, q.z - p.z) < 3.5).map((q) => q.name); });
export const suits = (kind, p) => kind === 'all' || (kind === 'lily') === (p.row === 'G');                         // 'all' is for the test picture only
export const SAMPLE = [['C1', 'tree'], ['C2', 'blossom'], ['C3', 'tree'], ['C7', 'flowers'], ['C8', 'bench'], ['C9', 'lantern'], ['C11', 'pine'], ['A2', 'flowers'], ['A6', 'lights'], ['A7', 'lights'], ['A11', 'blossom'], ['B1', 'tree'], ['B3', 'lantern'], ['D2', 'pine'], ['F3', 'pine'], ['F4', 'pine'], ['F9', 'tree'], ['F10', 'blossom'], ['E2', 'flowers'], ['G2', 'lily'], ['G3', 'lily'], ['G5', 'lily']];
