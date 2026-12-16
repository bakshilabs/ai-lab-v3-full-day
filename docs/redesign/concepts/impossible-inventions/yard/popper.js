// Popper's ideas: the data of popper-data.js and the small models Popper sets down (DIRECTION.md sections 3 and 7; the briefs of the opening,
// Crazy Brief and Idea Storm). The machine itself is popper() in folk.js.
//
//   ideaModel(parent, id, o)    one of the six ideas of Idea Storm as a toy model about 1.3 units tall: the invention in its parts beside a
//                               tiny copy of the tower stairs. o.scale (1 by default), o.stairs (false leaves the stairs out). The Rocket Kennel
//                               stands on a gold plinth with its rosette ("grand"); the Bucket Hoist is small and plain. Gives { root, inv, tick }
//   oddModel(parent, id, o)     an idea for nobody, or any other sample of Crazy Brief, as a small block model. Gives { root, tick }
//   model(parent, id, o)        whichever of the two the id belongs to
import { THREE } from '../../level-kit/stage.js';
import { M, COL, box, cyl, ball, group, painted, FONT } from './mats.js';
import { invention, toyStairs } from './parts.js';
import { IDEA, NOBODY, SAMPLES } from './popper-data.js';
export * from './popper-data.js';

const GOLD = () => M('#e0b04a', { shine: 110, specK: 0.7 });
export function ideaModel(parent, id, o = {}) { const d = IDEA[id]; const root = group(parent); root.scale.setScalar(o.scale || 1);
  let y = 0; if (d.look === 'grand') { cyl(root, 0.15, 0, 0, 0.95, 1.05, 0.22, GOLD(), { seg: 28 }); y = 0.22; rosette(root, -0.82, 0.14, 0.68, '#ef6a55'); }
  if (o.stairs !== false) { const st = toyStairs(root); st.root.position.set(0.2, y, -0.25); st.root.scale.setScalar(0.75); }
  const s = d.look === 'plain' ? 0.32 : 0.42; const inv = invention(root, d.parts, { scale: s }); inv.root.position.set(-0.3, y, 0.05);
  return { root, inv, tick: (t, dt) => inv.tick(t, dt) }; }
// a rosette: two rings of folded ribbon and two tails, in one colour
function rosette(g, x, y, z, hex) { const r = group(g, x, y, z); r.rotation.x = -0.3; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; box(r, Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12, 0.07, 0.02, 0.1, M(hex, { shine: 40 }), { ry: -a }); }
  cyl(r, 0, 0.01, 0, 0.08, 0.08, 0.03, GOLD()); for (const s of [-1, 1]) box(r, s * 0.05, -0.01, 0.2, 0.05, 0.01, 0.2, M(hex), { ry: s * 0.25 }); return r; }

// the odd ideas, in the yard's block style: each is a handful of plain shapes in Popper's teal, coral and copper
const BUILD = {
  fishHat(g) { ball(g, 0, 0.18, 0, 0.18, M('#ef8a55'), { scale: [1.6, 0.8, 0.8] }); const t = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.2, 3), M('#ef8a55')); t.rotation.z = Math.PI / 2; t.position.set(-0.36, 0.18, 0); g.add(t); cyl(g, 0.05, 0.3, 0, 0.13, 0.13, 0.14, M(COL.navy)); cyl(g, 0.05, 0.3, 0, 0.22, 0.22, 0.02, M(COL.navy)); },
  snailSkates(g) { ball(g, 0, 0.28, 0, 0.2, M('#c0703f'), { scale: [1, 1, 0.6] }); box(g, 0.05, 0.08, 0, 0.6, 0.08, 0.22, M('#9aa86a')); for (const x of [-0.2, 0.25]) for (const z of [-0.13, 0.13]) cyl(g, x, 0.0, z, 0.06, 0.06, 0.04, M(COL.coral), { rx: Math.PI / 2 }).position.set(x, 0.06, z); },
  moonUmbrella(g) { cyl(g, 0, 0, 0, 0.02, 0.02, 0.8, M(COL.iron)); const c = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.22, 10, 1, true), M(COL.teal, { side: THREE.DoubleSide })); c.position.y = 0.85; g.add(c); ball(g, 0, 0.5, 0.05, 0.12, M('#f4f0d8', { em: 0.25 })); },
  cloudLeash(g) { for (const [x, y] of [[0, 0.7], [0.18, 0.75], [-0.18, 0.72], [0.08, 0.86]]) ball(g, x, y, 0, 0.16, M('#f4f6fa')); cyl(g, 0, 0.02, 0, 0.012, 0.012, 0.62, M(COL.coral)); box(g, 0, 0, 0, 0.14, 0.06, 0.08, M(COL.coral)); },
  soupSocks(g) { for (const s of [-1, 1]) { box(g, s * 0.13, 0.06, 0, 0.14, 0.42, 0.14, M(s < 0 ? COL.coral : COL.teal)); box(g, s * 0.13, 0.06, 0.1, 0.14, 0.12, 0.2, M(s < 0 ? COL.coral : COL.teal)); } cyl(g, 0, 0.5, 0, 0.14, 0.1, 0.12, M(COL.copper, { shine: 60 })); },
  everything(g) { box(g, 0, 0, 0, 0.5, 0.36, 0.36, M(COL.teal, { shine: 30 })); cyl(g, -0.1, 0.36, 0, 0.12, 0.12, 0.16, M(COL.navy)); for (let i = 0; i < 4; i++) box(g, 0.2, 0.36 + i * 0.1, 0, 0.18, 0.02, 0.02, M(COL.woodDark)); const tr = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.3, 12), M('#e0b04a', { shine: 100 })); tr.rotation.z = -Math.PI / 2; tr.position.set(0.4, 0.2, 0); g.add(tr); },
  rollerSausage(g) { box(g, 0, 0.12, 0, 0.6, 0.06, 0.18, M(COL.coral)); for (const x of [-0.22, 0.22]) for (const z of [-0.09, 0.09]) ball(g, x, 0.06, z, 0.06, M(COL.navy)); },
  hurryHat(g) { cyl(g, 0, 0, 0, 0.18, 0.2, 0.26, M(COL.plum)); cyl(g, 0, 0, 0, 0.3, 0.3, 0.03, M(COL.plum)); for (const s of [-1, 1]) box(g, s * 0.24, 0.16, 0, 0.12, 0.02, 0.24, M('#f4f6fa'), { rz: s * 0.4 }); },
  ballFlinger(g) { box(g, 0, 0, 0, 0.4, 0.14, 0.3, M(COL.teal)); const arm = box(g, 0, 0.14, 0, 0.06, 0.5, 0.06, M(COL.copper)); arm.rotation.z = -0.5; ball(g, 0.2, 0.6, 0, 0.09, M('#c8e05a')); },
  giggleGlove(g) { box(g, 0, 0, 0, 0.3, 0.28, 0.12, M(COL.coral)); for (let i = 0; i < 4; i++) box(g, -0.11 + i * 0.075, 0.28, 0, 0.06, 0.18, 0.1, M(COL.coral)); ball(g, 0.2, 0.24, 0, 0.05, M('#e0b04a')); },
  jetBoots(g) { for (const s of [-1, 1]) { box(g, s * 0.13, 0.1, 0, 0.16, 0.34, 0.16, M(COL.plum)); box(g, s * 0.13, 0.1, 0.09, 0.16, 0.1, 0.2, M(COL.plum)); cyl(g, s * 0.13, 0, -0.1, 0.05, 0.06, 0.14, M('#9aa4b0', { shine: 80 })); } },
  pogoLift(g) { cyl(g, 0, 0, 0, 0.03, 0.03, 0.9, M('#9aa4b0', { shine: 80 })); box(g, 0, 0.2, 0, 0.36, 0.04, 0.1, M(COL.coral)); box(g, 0, 0.82, 0, 0.3, 0.04, 0.04, M(COL.navy)); },
  pocketLift(g) { box(g, 0, 0, 0, 0.3, 0.38, 0.06, M(COL.teal)); box(g, 0, 0.3, 0.04, 0.24, 0.06, 0.02, M(COL.navy)); cyl(g, 0, 0.38, 0, 0.005, 0.005, 0.3, M(COL.cream)); box(g, 0, 0.62, 0, 0.06, 0.05, 0.04, M(COL.coral)); },
};
export function oddModel(parent, id, o = {}) { const root = group(parent); root.scale.setScalar(o.scale || 1); const g = group(root); (BUILD[id] || BUILD.everything)(g);
  return { root, tick: (t) => { g.rotation.y = Math.sin(t * 0.8) * 0.12; g.position.y = Math.abs(Math.sin(t * 1.6)) * 0.02; } }; }
export function model(parent, id, o = {}) { if (IDEA[id]) return ideaModel(parent, id, o); if (SAMPLES[id] && SAMPLES[id].parts) { const root = group(parent); root.scale.setScalar(o.scale || 1); const inv = invention(root, SAMPLES[id].parts, { scale: 0.42 }); return { root, inv, tick: inv.tick }; } return oddModel(parent, id, o); }
export const NOBODY_IDS = NOBODY.map((n) => n.id);
