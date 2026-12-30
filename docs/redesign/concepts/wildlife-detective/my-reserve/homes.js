// The eight homes and the ten places of My Nature Reserve (../game/PART-2-PLAN.md, sections 8.2 and 8.3), and which homes each animal needs.
//   PLOTS[id]                    the middle of each place, [x, z]. L is on land and W is on water. L2 and L3 stand 2.5 and 1.8 units off the plan's points, clear of the path
//   HOMES[kind].on               'L' or 'W': where that home can stand
//   buildHome(parent, R, kind, x, z)   builds it, in world units, and gives { g, posts } (g is one group; its base is at g.userData.y)
//   NEEDS[animal]                { homes: [first, second], day, night, on }: the first home is where it lives. on: which places it looks at when its homes are not there
import { THREE, Boxes, vcMat, mistify, hash } from '../reserve/common.js';
import { plant } from '../reserve/flora.js';
import { perchPost } from '../levels/7-the-river-at-dawn/props.js';
import { sunkenBranch } from '../reserve/machines.js';
export const PLOTS = { L1: [-33, 28], L2: [-33.5, 11.5], L3: [31, 9.5], L4: [36, 16], L5: [25.5, 31], L6: [21, -6], W1: [-9, 12], W2: [6, 10], W3: [15, 20], W4: [0, 26] };
export const IDS = Object.keys(PLOTS), isLand = (id) => id[0] === 'L';
export const HOMES = { reeds: { on: 'L' }, flowers: { on: 'L' }, trees: { on: 'L' }, logs: { on: 'L' }, bank: { on: 'L' }, lilies: { on: 'W' }, gravel: { on: 'W' }, post: { on: 'W' } };
export const HOME_ORDER = ['reeds', 'flowers', 'trees', 'logs', 'bank', 'lilies', 'gravel', 'post'];
export const NEEDS = {
  dragonfly: { homes: ['lilies'], day: true, on: 'W' }, frog: { homes: ['lilies', 'reeds'], day: true, night: true, on: 'W' }, vole: { homes: ['reeds'], day: true, on: 'L' }, trout: { homes: ['gravel'], day: true, night: true, on: 'W' },
  kingfisher: { homes: ['bank', 'gravel'], day: true, on: '' }, heron: { homes: ['reeds', 'gravel'], day: true, on: '' }, hare: { homes: ['flowers'], day: true, on: 'L' }, deer: { homes: ['trees', 'flowers'], day: true, on: 'L' },
  owl: { homes: ['trees'], night: true, on: 'L' }, fox: { homes: ['logs', 'flowers'], night: true, on: 'L' }, badger: { homes: ['logs', 'trees'], night: true, on: 'L' }, otter: { homes: ['logs', 'gravel'], night: true, on: '' },
};
export const ANIMALS = Object.keys(NEEDS);
// where an animal would live among these plots: [first plot, second plot or null], or null when a home it needs is not there. Of several, the two that stand nearest to each other
export function livesAt(plots, kind) { const [a, b] = NEEDS[kind].homes, A = IDS.filter((i) => plots[i] === a), B = b ? IDS.filter((i) => plots[i] === b) : [null]; let best = null, bd = 1e9;
  for (const i of A) for (const j of B) { const d = j ? Math.hypot(PLOTS[i][0] - PLOTS[j][0], PLOTS[i][1] - PLOTS[j][1]) : 0; if (d < bd) { bd = d; best = [i, j]; } } return best; }

// the low stump in front of the trees, on the side that the child looks from: the owl's perch (west and south of the middle of the place, and how high its top is)
export const STUMP = [-2.4, 0.3, 0.5];
const round = (n, r, seed, fn) => { const out = []; for (let i = 0; i < n; i++) { const a = i * 2.4 + hash(seed, i), q = Math.sqrt((i + 0.6) / n) * r; out.push(fn(Math.cos(a) * q, Math.sin(a) * q, hash(i, seed + 3), i)); } return out; };
export function buildHome(parent, R, kind, x, z) { const g = new THREE.Group(); g.name = `home:${kind}`; parent.add(g); const gy = (X, Z) => R.groundAt(X, Z), y0 = HOMES[kind].on === 'W' ? 0 : gy(x, z), s = Math.round(x * 3 + z); let posts = null; g.userData.y = y0;
  const at = (n, r, seed, size, tint) => round(n, r, s + seed, (dx, dz, h, i) => [x + dx, gy(x + dx, z + dz), z + dz, size[0] + h * (size[1] - size[0]), h * 6, tint ? tint[i % tint.length] : undefined]);
  const solid = (b, X = x, Y = y0, Z = z, ry = 0) => { const q = new THREE.Group(); q.position.set(X, Y, Z); q.rotation.y = ry; const m = b.mesh(vcMat('plain')); m.castShadow = true; m.receiveShadow = true; q.add(m); g.add(q); return q; };
  // a thing made of blocks answers the pointer with a small shake
  const shake = (q, more) => { let busy = false; const x0 = q.position.x; q.look = () => {}; q.act = () => { if (busy) return; busy = true; const t0 = performance.now(), f = () => { const k = Math.min(1, (performance.now() - t0) / 420); q.position.x = x0 + Math.sin(k * 24) * 0.09 * (1 - k); if (k < 1) requestAnimationFrame(f); else { q.position.x = x0; busy = false; } }; f(); if (more) more(); }; };
  if (kind === 'reeds') { plant(g, 'reed', at(40, 3.4, 1, [1, 1.45])); plant(g, 'sedge', at(10, 3.5, 2, [1, 1.4])); }
  else if (kind === 'flowers') { plant(g, 'grass', at(30, 3.5, 1, [0.9, 1.2])); plant(g, 'flowers', at(40, 3.5, 2, [1.1, 1.6], ['#ffffff', '#f2b8c8', '#a37fc0', '#6f8fd8', '#ffffff', '#f1a7c4', '#f6f3ee'])); }
  else if (kind === 'trees') { const T = (dx, dz, k) => [x + dx, gy(x + dx, z + dz), z + dz, k, (dx + dz) * 2]; plant(g, 'alder', [T(1.7, -1.5, 0.86), T(1.4, 2, 0.72)]); plant(g, 'hazel', [T(-1.3, -2.4, 0.8), T(-0.9, 2.9, 0.7)]); plant(g, 'fern', at(8, 3.8, 3, [1, 1.4]));
    const b = new Boxes(), X = x + STUMP[0], Z = z + STUMP[1]; b.box(0, 0, 0, 0.9, STUMP[2], 0.9, '#6e533c', { top: '#8d6d50' }); b.box(0, 0.12, 0.46, 0.3, 0.25, 0.06, '#4b8b44'); shake(solid(b, X, gy(X, Z), Z, 0.3)); }
  else if (kind === 'logs') { const b = new Boxes(); for (let i = 0; i < 3; i++) b.box(0, 0, (i - 1) * 0.62, 3, 0.5, 0.5, '#6e533c', { top: '#8d6d50' }); for (let i = 0; i < 2; i++) b.box((i - 0.5) * 1.1, 0.5, 0, 0.5, 0.5, 3, '#6e533c', { top: '#8d6d50' }); solid(b, x - 0.4, y0, z, 0.35);
    const m = new Boxes(); m.box(0, 0, 0, 2, 1.2, 1, '#3f7a3a', { top: '#4b8b44' }); m.box(0.3, 1.1, 0.1, 1.1, 0.4, 0.7, '#478741', { top: '#549850' }); for (let i = 0; i < 6; i++) m.box(-0.75 + i * 0.3, 0.35 + hash(i, 5) * 0.6, 0.52, 0.14, 0.14, 0.08, '#2a1838'); solid(m, x + 1.6, y0, z - 1.9, -Math.PI / 2 + 0.3);
    plant(g, 'fern', [[-2.6, 1.6], [2.2, 2.2], [-1.9, -2.6], [0.4, 3]].map(([dx, dz], i) => [x + dx, gy(x + dx, z + dz), z + dz, 1 + i * 0.1, i])); }
  else if (kind === 'bank') { const b = new Boxes(), t = Math.PI / 2 * -1; b.box(0, -0.5, 0, 6, 2.5, 2, '#d8b878'); b.box(0, 1.98, 0, 6.1, 0.24, 2.1, '#78a85c', { top: '#84b566' }); for (const [u, v] of [[-1.7, 1.25], [0.15, 0.85], [1.8, 1.35]]) b.box(u, v, 1.0, 0.35, 0.35, 0.06, '#3a2c1e'); for (let i = 0; i < 7; i++) b.box(-2.6 + i * 0.86, 0.3 + hash(i, 2) * 1.3, 1.0, 0.7, 0.08, 0.03, '#c6a566'); const q = solid(b, x + 0.6, y0, z, t); q.name = 'bank'; }
  else if (kind === 'lilies') plant(g, 'lily', round(14, 3.4, s, (dx, dz, h) => [x + dx, 0, z + dz, 1.1 + h * 0.5, h * 6]));
  else if (kind === 'gravel') { const b = new Boxes(), C = ['#cfc7b4', '#b9b09c', '#a79d88']; for (const [dx, dz, h, i] of round(30, 3.5, s, (dx, dz, h, i) => [dx, dz, h, i])) { const w = 0.5 + h * 0.4; b.box(dx, -0.05 + hash(i, 8) * 0.13 - 0.15, dz, w, 0.15, w * 0.8, C[i % 3], { ry: h * 3 }); } solid(b, x, 0, z); }
  else if (kind === 'post') { const a = perchPost(g, x - 0.6, z - 1.25, 1.5), b = perchPost(g, x + 0.6, z + 1.25, 1.2); posts = [a.top, b.top]; const br = sunkenBranch(g, [x, -0.42, z]); br.scale.setScalar(0.62); }
  // every home on land has a border of sixteen pale stones, so that the child's own places stand out from the reserve round them
  if (HOMES[kind].on === 'L') { const b = new Boxes(); for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, dx = Math.cos(a) * 4.3, dz = Math.sin(a) * 4.3; b.box(dx, gy(x + dx, z + dz) - y0, dz, 0.55, 0.3, 0.55, i % 2 ? '#d6cfba' : '#e8e2d0', { ry: hash(i, s + 9) * Math.PI }); } solid(b); }
  g.traverse((o) => { if (o.isMesh && !o.isInstancedMesh) o.receiveShadow = true; }); mistify(g);
  // the homes made of blocks answer the pointer as one thing; the plants answer by themselves (reserve/alive.js)
  if (kind === 'logs' || kind === 'bank' || kind === 'gravel' || kind === 'post') shake(g, () => { if (kind === 'gravel' || kind === 'post') R.ring(x, z, 1.4); });
  return { g, posts, kind, x, z }; }
// taken out: its shapes are given back, and its plants no longer catch the pointer
export function dropHome(h) { h.g.removeFromParent(); h.g.traverse((o) => { if (o.isInstancedMesh) o.count = 0; if (o.isMesh) o.geometry.dispose(); }); h.g.clear(); }   // cleared, so that the stump no longer answers the pointer
