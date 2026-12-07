// Trees and homes in the block style, for the shared town (LOOK-AND-FEEL-UPGRADE.md, A3). Nothing here is a level's business.
//
//   treeParts(p, x, z, o)   adds the blocks of one tree to p, for baking: o.kind is 'oak', 'poplar', 'fir', 'blossom' or 'bush'; o.k its size; o.y its foot;
//                           o.ry its turn; o.lean its lean; o.col its leaf colour; o.far the horizon share of far land (leaves it out for the town)
//   plotTree(p, x, z, o)    the same tree as a group of two meshes (its trunk and its leaves), for trees inside the plot, so that a level can find,
//                           sway or hide each one as before
//   LEAVES, pickKind(h)     the four leaf greens, and a kind for a number from 0 to 1 (one tree in twelve is a blossom tree)
import { THREE, M, group, hash } from '../../level-kit/blocks.js';
import { bake, vbox } from './bake.js';

export const LEAVES = ['#4fae4a', '#63bf55', '#3f9a4a', '#86cf62'], BLOSSOM = '#f6c1d0', BARK = '#8a5a34';
export const pickKind = (h) => (h < 1 / 12 ? 'blossom' : h < 0.42 ? 'oak' : h < 0.6 ? 'poplar' : h < 0.8 ? 'fir' : 'bush');
// the blocks of each kind at size 1: [w, d, y, h, share of the colour towards white] for the leaves, and [w, h] for the trunk
const SHAPES = {
  oak: { trunk: [0.5, 2.2], leaves: [[2.7, 2.7, 1.9, 2.1, 0], [1.8, 1.8, 4.0, 1.2, 0.1]] },
  blossom: { trunk: [0.5, 2.0], leaves: [[2.6, 2.6, 1.8, 2.0, 0], [1.7, 1.7, 3.8, 1.1, 0.25]] },
  poplar: { trunk: [0.35, 1.2], leaves: [[1.4, 1.4, 1.0, 5.8, 0], [1.0, 1.0, 6.8, 1.2, 0.1]] },
  fir: { trunk: [0.4, 1.0], leaves: [[3.0, 3.0, 0.9, 1.6, 0], [2.2, 2.2, 2.4, 1.5, 0.06], [1.3, 1.3, 3.8, 1.4, 0.12], [0.5, 0.5, 5.1, 0.6, 0.18]] },
  bush: { trunk: null, leaves: [[1.8, 1.6, 0, 1.0, 0], [1.1, 1.0, 0.9, 0.5, 0.12]] },
};
const ca = new THREE.Color(), cw = new THREE.Color('#ffffff');
const lighter = (hex, t) => '#' + ca.set(hex).lerp(cw, t).getHexString();
export function treeParts(p, x, z, o = {}) {
  const kind = o.kind || 'oak', k = o.k || 1, S = SHAPES[kind], y = o.y || 0, col = o.col || (kind === 'blossom' ? BLOSSOM : kind === 'fir' ? '#3f9a4a' : LEAVES[0]);
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(o.lean || 0, o.ry || 0, (o.lean2 || 0)); g.scale.setScalar(k); p.add(g);
  const leafKind = o.far != null ? 'farleaf' + o.far : 'leaf', trunkKind = o.far != null ? 'pale' + o.far : 'trunk', sh = o.shadow !== false;
  if (S.trunk) vbox(g, 0, 0, S.trunk[0], S.trunk[0], 0, S.trunk[1], BARK, { vc: trunkKind, shadow: sh });
  for (const [w, d, yy, h, t] of S.leaves) vbox(g, 0, 0, w, d, yy, h, lighter(col, t), { vc: leafKind, shadow: sh });
  return g;
}
// The leaves of each kind and colour are merged once, and every tree of that kind and colour uses the same shape.
const leafGeo = new Map(), trunkMat = () => M(BARK, { raw: true, tex: 'bark' });
function leavesOf(kind, col) {
  const key = kind + col; if (leafGeo.has(key)) return leafGeo.get(key);
  const tmp = new THREE.Group(); const S = SHAPES[kind]; for (const [w, d, yy, h, t] of S.leaves) vbox(tmp, 0, 0, w, d, yy, h, lighter(col, t), { vc: 'leaf' });
  const [m] = bake(tmp); leafGeo.set(key, m); return m;
}
export function plotTree(p, x, z, o = {}) {
  const kind = o.kind || 'oak', k = o.k || 1, S = SHAPES[kind], col = o.col || (kind === 'blossom' ? BLOSSOM : kind === 'fir' ? '#3f9a4a' : LEAVES[Math.floor(hash(x * 1.3, z * 0.7) * 4)]);
  const t = group(p, x, o.y || 0, z); t.rotation.set(o.lean || 0, o.ry || 0, o.lean2 || 0); t.scale.setScalar(k);
  if (S.trunk) { const tr = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), trunkMat()); tr.scale.set(S.trunk[0], S.trunk[1], S.trunk[0]); tr.position.y = S.trunk[1] / 2; tr.castShadow = tr.receiveShadow = true; t.add(tr); }
  else { const tr = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), trunkMat()); tr.scale.set(0.2, 0.3, 0.2); tr.position.y = 0.15; t.add(tr); }   // a bush keeps a stub, so that it is found as a tree
  const src = leavesOf(kind, col), lv = new THREE.Mesh(src.geometry, src.material); lv.castShadow = lv.receiveShadow = true; t.add(lv);
  t.userData.tree = kind; return t;
}
// a varied tree for a place inside the plot: its kind, size, turn and lean come from where it stands
export function anyTree(p, x, z, o = {}) {
  const h = hash(x * 0.71 + 3.1, z * 1.37 + 0.4), kind = o.kind || pickKind(h), k = (o.k || 1) * (0.8 + hash(z * 2.1, x * 0.9) * 0.6);
  return plotTree(p, x, z, { kind, k, y: o.y, ry: hash(x, z * 3) * 1.6, lean: (hash(z, x) - 0.5) * 0.06, lean2: (hash(x * 2, z) - 0.5) * 0.06, col: o.col });
}
