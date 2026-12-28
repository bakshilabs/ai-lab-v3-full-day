// The hot rock station (game/PART-2-PLAN.md sections 8.4 and 10): a sandstone building with a verdigris stepped roof and a copper door, a squat pale drum beside
// it and three small white puffs of steam above the drum. The middle of the whole is at the origin and its front looks along +z.
import { THREE } from '../../../level-kit/stage.js';
import { M, AMBER, G } from '../../city/mats.js';
const box = (g, x, y, z, w, h, d, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y + h / 2, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
export function hotRockStation(parent) {
  const root = new THREE.Group(); root.name = 'hotRockStation'; parent.add(root); const SAND = M('#dfc08f'), TRIM = M('#c79d68'), VERDI = M('#5fa893'), VERDI2 = M('#4c8f7c'), COPPER = M('#b8683a'), PALE = M('#e9e4d8'), X = -1.8;
  // the building, 6 by 5 and 4 high, with its roof in three steps
  box(root, X, 0, 0, 6, 4, 5, SAND); box(root, X, 0, 0, 6.2, 0.4, 5.2, TRIM); box(root, X, 3.7, 0, 6.24, 0.3, 5.24, TRIM);
  box(root, X, 4, 0, 6.4, 0.5, 5.4, VERDI); box(root, X, 4.5, 0, 4.8, 0.5, 3.8, VERDI2); box(root, X, 5, 0, 3, 0.5, 2.2, VERDI);
  // the copper door with its step, and a window at each side of it
  box(root, X, 0, 2.52, 1.7, 2.5, 0.16, TRIM); box(root, X, 0, 2.6, 1.3, 2.25, 0.14, COPPER); box(root, X + 0.42, 1.05, 2.68, 0.14, 0.14, 0.08, M('#f0d9a0')); box(root, X, 0, 2.95, 1.7, 0.14, 0.7, TRIM);
  for (const s of [-1, 1]) { box(root, X + s * 1.95, 1.3, 2.5, 0.9, 1.2, 0.1, TRIM); box(root, X + s * 1.95, 1.42, 2.54, 0.66, 0.96, 0.08, G(AMBER, 1.1)); }
  // the drum, 3 across and 3 high, joined to the building by a short copper pipe
  const dx = 3.0, drum = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 3, 32), PALE); drum.position.set(dx, 1.5, 0); drum.castShadow = drum.receiveShadow = true; root.add(drum);
  for (const y of [0.3, 2.7]) { const r = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.09, 8, 36), COPPER); r.rotation.x = Math.PI / 2; r.position.set(dx, y, 0); root.add(r); }
  const well = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.06, 32), M('#5d6a70')); well.position.set(dx, 3.01, 0); root.add(well);
  const join = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.7, 16), COPPER); join.rotation.z = Math.PI / 2; join.position.set(1.4, 1.4, 0); root.add(join);
  // the steam: water that has been made hot, so it is white and small
  const puffs = []; const WHITE = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.35 });
  for (const [x, y, r] of [[0, 3.75, 0.55], [0.35, 4.85, 0.75], [-0.1, 6.15, 0.95]]) { const p = new THREE.Group(); p.position.set(dx + x, y, 0); root.add(p); for (const [a, b, c, k] of [[0, 0, 0, 1], [-0.62, -0.12, 0.1, 0.68], [0.62, -0.1, 0.05, 0.72], [0.1, 0.36, -0.1, 0.7]]) { const m = new THREE.Mesh(new THREE.SphereGeometry(r * k, 18, 14), WHITE); m.position.set(a * r, b * r, c * r); p.add(m); } puffs.push(p); }
  return { root, drum, puffs, door: [X, 0, 3], tick(t) { puffs.forEach((p, i) => { p.position.y += (Math.sin(t * 0.9 + i) - Math.sin((t - 1 / 60) * 0.9 + i)) * 0.12; }); } };
}
