// The place of Crop Doctor: the farm's greenhouse at 12:30 on the summer day (BRIEF.md, "Place, time and light" and "The two cameras").
// It uses the shared farm as it is; everything built here (the trolley with the leaf's stand, the pots on the bench, the bottle, Fern's book)
// is this level's own furniture, which the direction lets each level build. It makes no words and no buttons: level.js does those.
//
// The camera looks north across the greenhouse, so the low midday sun from the south lights the faces, and the vines on the south bench
// throw dappled shadows over the aisle. Screen right is +x.
import { THREE, mat, box, cyl, ball, group, hash } from '../../farm/mats.js';
import { farmScene, farmCamera, buildFarm } from '../../farm/farm.js';
import { robot } from '../../farm/robots.js';
import { person, bees, cat, hen } from '../../farm/folk.js';
import { plant, leaf, tomato } from '../../farm/produce.js';
import { leafArt, wearLeaf } from './leafart.js';
import { POTS, LETTERS, SECOND, potOf, PLANTS } from './model.js';

// ---- the cameras (BRIEF.md): the leaf view, the bench view, and the second row --------------------------------------------------------
// minAspect 2.44 is the shape of the picture at 1280 by 720: a wider picture keeps the height and shows more at the sides, a narrower one keeps the width
const QS_BENCH_AT = (() => { try { const v = new URLSearchParams(location.search).get('benchat'); return v ? +v : 1.05; } catch (e) { return 1.05; } })();
export const VIEWS = {
  leaf: { eye: [26.5, 1.42, 1.68], at: [26.5, 1.12, -0.6], fov: 32 },
  // (proud plan D2, round 2 item 5) nearer and a little higher, so that the six plants fill the picture and the bench top lies at about 62 per cent
  // the aim's height tuned within the plan's rule (only the three camera values) from 1.2 to 1.05: at 1.2 the bench top lay at 69 per cent of the
  // picture's height and at 0.98 at 59 per cent, so 1.05 brings it to about 62 per cent
  bench: { eye: [26.5, 1.35, 1.6], at: [26.5, QS_BENCH_AT, -2.0], fov: 33 },
  row2: { eye: [22.5, 1.45, 1.0], at: [22.5, 0.95, -2.05], fov: 40 },
};
export const BENCH = { y: 0.78, z: -2.05, x0: 24.7, dx: 0.3 };
export const potX = (i) => BENCH.x0 + i * BENCH.dx;
export const ROW2 = { x0: 20.75, dx: 0.6 };
export const LEAF_AT = [26.5, 1.335, 0.42];
// Repair after the independent review (7 Dec 2026): the leaf on the stand was about 150 pixels wide, so it is drawn LEAF_K times larger and
// tilted further towards lying across the picture (LEAF_TILT), which makes it about 400 pixels across at 1280 by 720 without reaching the faces.
export const LEAF_K = 1.55, LEAF_TILT = -1.42, STEM_X = -0.33, STEM_Y = -0.08;
// (proud plan D2, round 2 item 5) at the bench Fern stands at the left end of the row and Grandad Joe at the right end, so that both faces are
// inside the nearer bench view (they were at 24.3 and 28.9, which the new view cuts off)
const SPOT = { fernLeaf: [25.7, -0.62], joeLeaf: [27.62, -0.8], fernBench: [24.45, -1.55], joeBench: [28.5, -1.55], fernRow2: [20.2, -1.45], joeRow2: [24.55, -1.6] };

const TERRA = mat('#b4683e', { rough: 0.85 }), TERRA2 = mat('#a35a34', { rough: 0.85 }), SOIL = mat('#3a2a1e', { rough: 1, tex: 'soil', bump: 1 }), WOOD = mat('#9a7048', { tex: 'planks', rough: 0.85, bump: 1 }), DARKW = mat('#6f4f33', { tex: 'planks', rough: 0.9 });
const YEL = mat('#ffdf3d', { rough: 0.5 }); YEL.emissive = new THREE.Color('#ffcf2a'); YEL.emissiveIntensity = 0.04;
const RIBBON = mat('#c2364a', { rough: 0.55 }), DROP = mat('#3f9fe6', { rough: 0.2, clear: true }), RED_RING = new THREE.MeshBasicMaterial({ color: '#e0283c' });

// a terracotta pot with soil; r is the radius at the rim
function pot(p, r = 0.1, h = 0.17) { const g = group(p); cyl(g, 0, 0, 0, r * 0.72, h * 0.86, TERRA, { r2: r * 0.94, seg: 20 }); cyl(g, 0, h * 0.82, 0, r, h * 0.18, TERRA2, { seg: 20 }); cyl(g, 0, h * 0.86, 0, r * 0.88, 0.012, SOIL, { seg: 18, cast: false }); return g; }
// the tie of a ribbon on a stem: two loops and two tails in deep red (never yellow), and a drop of remedy on the pot's side
function ribbon(p, y, k = 1) { const g = group(p, 0, y, 0.03 * k); for (const s of [-1, 1]) { const l = box(g, s * 0.03 * k, -0.012 * k, 0, 0.05 * k, 0.024 * k, 0.006, RIBBON, { cast: false }); l.rotation.z = s * 0.5; const t = box(g, s * 0.012 * k, -0.07 * k, 0, 0.014 * k, 0.06 * k, 0.006, RIBBON, { cast: false }); t.rotation.z = s * 0.25; } ball(g, 0, 0, 0.004, 0.012 * k, RIBBON, { cast: false }); return g; }
function drop(p, y, z, k = 1) { const g = group(p, 0, y, z); ball(g, 0, 0, 0, 0.022 * k, DROP, { sy: 1.1, cast: false }); const c = new THREE.Mesh(new THREE.ConeGeometry(0.016 * k, 0.03 * k, 12), DROP); c.position.y = 0.026 * k; g.add(c); return g; }

// one plant on the bench. kind 'tomato' or 'bean'; a plant of the six has three big leaves that show its state, a neighbour has two
function benchPlant(p, i, o = {}) { const L = POTS[i], patient = L.length === 1, g = group(p, potX(i), BENCH.y, BENCH.z); g.userData.kind = 'plant'; g.userData.plant = 'tomato'; pot(g, patient ? 0.1 : 0.085, patient ? 0.17 : 0.15);
  const body = plant(g, 'bean', { at: [0, patient ? 0.16 : 0.135, -0.02], scale: patient ? 0.6 : 0.48, seed: i * 3 + 1, turn: hash(i) * 6 }); body.userData.kind = 'leafy';
  if (patient && (i % 4 === 1)) for (let k = 0; k < 3; k++) tomato(g, { colour: k ? 'red' : 'green', size: 'small', skin: 'smooth' }, { at: [(k - 1) * 0.05, 0.36 + (k % 2) * 0.06, 0.06], scale: 1 });
  const leaves = []; const spots = patient ? [[0, 0.44, 0.09, 0.21, 0], [-0.1, 0.3, 0.06, 0.17, 0.55], [0.1, 0.56, 0.05, 0.17, -0.5]] : [[-0.06, 0.37, 0.07, 0.16, 0.35], [0.06, 0.25, 0.06, 0.15, -0.4]];
  for (const [x, y, z, size, rz] of spots) leaves.push({ at: [x, y, z], size, rz, state: 'healthy', obj: null, ring: null });
  const P = { i, L, patient, g, leaves, marks: { drop: null, ribbon: null }, plate: null };
  P.setLeaf = (k, state) => { const l = leaves[k]; if (!l) return; if (l.obj && l.state === state) return; if (l.obj) g.remove(l.obj); l.state = state; const o2 = leaf(g, { at: l.at, size: l.size, state }); o2.rotation.set(-0.15, 0, l.rz); l.obj = o2; return o2; };
  P.ring = (k, on) => { const l = leaves[k]; if (!l) return; if (on && !l.ring) { const r = new THREE.Mesh(new THREE.TorusGeometry(l.size * 0.62, 0.006, 6, 40), RED_RING); r.position.set(l.at[0], l.at[1], l.at[2] + 0.012); r.rotation.z = l.rz; r.scale.set(0.75, 1, 1); g.add(r); l.ring = r; } if (!on && l.ring) { g.remove(l.ring); l.ring = null; } };
  P.mark = (act) => { if (P.marks.drop) { g.remove(P.marks.drop); P.marks.drop = null; } if (P.marks.ribbon) { g.remove(P.marks.ribbon); P.marks.ribbon = null; }
    if (act === 'treat') P.marks.drop = drop(g, 0.09, 0.1); if (act === 'watch') P.marks.ribbon = ribbon(g, 0.2); };
  leaves.forEach((_, k) => P.setLeaf(k, 'healthy'));
  // a newly opened leaf at the top, hidden until a treated plant grows it
  P.fresh = leaf(g, { at: [0.02, 0.62, 0.02], size: 0.1, state: 'healthy' }); P.fresh.scale.setScalar(0.001);
  return P; }

// how each of the six looks on the first day
export function dayOneLooks(P) { const L = P.L; if (!P.patient) { P.leaves.forEach((_, k) => { P.setLeaf(k, 'healthy'); P.ring(k, false); }); P.fresh.scale.setScalar(0.001); return; }
  const st = { A: ['blight', 'blight', 'healthy'], B: ['healthy', 'healthy', 'healthy'], C: ['mud', 'mud', 'healthy'], D: ['old', 'healthy', 'healthy'], E: ['dotted', 'healthy', 'dotted'], F: ['curled', 'curled', 'curled'] }[L];
  st.forEach((s, k) => { P.setLeaf(k, s); P.ring(k, false); }); P.fresh.scale.setScalar(0.001); if (P.oldLeaf) { P.g.remove(P.oldLeaf); P.oldLeaf = null; } }

// ---- the whole place --------------------------------------------------------------------------------------------------------------------
export function buildPlace() {
  const s = farmScene(12.5, { half: 9, centre: [25.5, 0, -0.6] }); s.minAspect = 2.44;
  farmCamera(s, { ...VIEWS.leaf, near: 0.03 });
  const farm = buildFarm(s, { season: 'summer', time: 12.5, near: [26, -1] });
  // the farm's own beans on the north bench stand where this level's pots stand, so they are taken out of this level's picture (not out of the farm)
  const gone = []; s.scene.updateMatrixWorld(true);
  s.g.traverse((o) => { if (o.userData && o.userData.plant === 'bean' && o.userData.kind === 'plant') { const w = o.getWorldPosition(new THREE.Vector3()); if (w.z < -1.5 && w.z > -2.3 && w.x > 19.5 && w.x < 30) gone.push(o); } }); gone.forEach((o) => o.parent.remove(o));
  // the haze of damp air inside the greenhouse: a little thicker than outside
  if (s.scene.fog) s.scene.fog.density *= 1.6; s.bloom = 0.55;
  const P = { s, farm, things: [] };

  // ---- the people and the robots --------------------------------------------------------------------------------------------------------
  const fern = robot(s.g, 'fern', { at: [SPOT.fernLeaf[0], 0, SPOT.fernLeaf[1]], lamp: 'sure', mood: 'happy' }); fern.parts.telescope(0);
  const joe = person(s.g, 'joe', { at: [SPOT.joeLeaf[0], 0, SPOT.joeLeaf[1]], pose: 'reach', mood: 'smile' });
  const drip = robot(s.g, 'drip', { at: [21.6, 0, -1.0], lamp: 'sure', mood: 'happy' }); drip.visible = false;
  P.fern = fern; P.joe = joe; P.drip = drip; P.things.push(fern, joe, drip);
  const face = (o, x, z) => { o.rotation.y = Math.atan2(x - o.position.x, z - o.position.z); };
  P.face = face; P.SPOT = SPOT;
  // Mog asleep in the warm on the north bench, between the vines; a hen that should not be in here; bees at the tomato flowers
  const mog = cat(s.g, { at: [27.95, BENCH.y + 0.01, -2.62] }); mog.rotation.y = 0.4; P.things.push(mog);
  const pepper = hen(s.g, { at: [23.2, 0, 0.1], name: 'Pepper', speckled: true }); pepper.rotation.y = 2.2; P.things.push(pepper); P.pepper = pepper;
  for (const at of [[27.4, 1.75, -2.4], [24.6, 1.6, -2.5], [21.3, 1.55, -2.3]]) { const b = bees(s.g, { at, r: 0.45, n: 5 }); P.things.push(b); }

  // ---- the potting trolley with the leaf's stand, and the shelf of the six plants --------------------------------------------------------
  const trolley = group(s.g, 26.5, 0, 0.5); P.trolley = trolley;
  box(trolley, 0, 0.93, 0, 1.06, 0.05, 0.36, WOOD, { tile: 1 }); box(trolley, 0, 0.98, -0.16, 1.06, 0.07, 0.04, DARKW); for (const sx of [-1, 1]) for (const sz of [-1, 1]) { box(trolley, sx * 0.49, 0.06, sz * 0.15, 0.04, 0.88, 0.04, DARKW); cyl(trolley, sx * 0.49, 0, sz * 0.15, 0.04, 0.04, mat('#2a2b30', { rough: 0.7 }), { rz: Math.PI / 2 }); }
  box(trolley, 0, 0.35, 0, 1.0, 0.03, 0.32, DARKW);
  // the small wooden stand that holds the leaf: a post from the front of the trolley and a clip
  // (since the repair after the review the post stands under the leaf's stalk, at the left, and the clip holds the stalk)
  const stand = group(s.g, LEAF_AT[0], 0, LEAF_AT[2]); P.stand = stand; box(stand, STEM_X, 0.98, -0.02, 0.18, 0.03, 0.12, WOOD); cyl(stand, STEM_X, 1.0, 0, 0.012, LEAF_AT[1] - 1.0 + STEM_Y + 0.01, mat('#8a6a46', { rough: 0.7 })); box(stand, STEM_X, LEAF_AT[1] + STEM_Y, -0.006, 0.05, 0.03, 0.02, mat('#c9ced2', { metal: 0.8, rough: 0.3 }));
  // the leaf: produce.js draws it; this level paints its finer picture on both sides
  const holder = group(s.g, ...LEAF_AT); holder.rotation.z = LEAF_TILT; holder.scale.setScalar(LEAF_K); const front = leafArt(), back = leafArt();
  P.holder = holder; P.art = { front, back }; P.leafObj = null;
  P.showLeaf = (L, o = {}) => { if (P.leafObj) holder.remove(P.leafObj); const lf = leaf(holder, { at: [0, 0, 0], size: 0.34, state: PLANTS[L].thirsty ? 'curled' : 'healthy' }); lf.position.y = 0.025; P.leafObj = lf;
    const st = leafState(L, o); front.paint(st.front, false, { wiped: o.wiped ? 1 : 0 }); back.paint(st.back, true); wearLeaf(lf, front, back); lf.userData.kind = 'theLeaf'; return lf; };
  // the shelf along the bottom of the leaf view: the six plants as small pots on yellow plates, standing on the trolley
  const shelf = []; P.shelf = shelf;
  LETTERS.forEach((L, k) => { const x = (k - 2.5) * 0.138, g = group(trolley, x, 0.98, 0.06); const pl = cyl(g, 0, 0, 0, 0.056, 0.014, YEL, { seg: 28, cast: false }); const pg = group(g, 0, 0.014, 0); pot(pg, 0.042, 0.07);
    const lf = leaf(g, { at: [0, 0.088, 0.012], size: 0.075, state: { A: 'blight', B: 'healthy', C: 'mud', D: 'old', E: 'dotted', F: 'curled' }[L] }); lf.rotation.x = -0.25;
    for (const s2 of [-1, 1]) { const l2 = leaf(g, { at: [s2 * 0.03, 0.075, -0.012], size: 0.05, state: L === 'F' ? 'curled' : 'healthy' }); l2.rotation.set(-0.2, 0, s2 * -0.7); }
    const item = { L, g, plate: pl, lift: 0, mark: null, x }; item.setMark = (act) => { if (item.mark) { g.remove(item.mark); item.mark = null; } if (act === 'treat') item.mark = drop(g, 0.05, 0.05, 0.55); if (act === 'watch') item.mark = ribbon(g, 0.08, 0.5); }; shelf.push(item); });

  // ---- the bench: the six plants with a neighbour on either side ------------------------------------------------------------------------
  const pots = POTS.map((_, i) => benchPlant(s.g, i)); P.pots = pots; pots.forEach(dayOneLooks);
  pots.forEach((p) => { if (!p.patient) return; const pl = cyl(p.g, 0, -0.004, 0, 0.17, 0.008, YEL, { seg: 32, cast: false }); pl.visible = false; p.plate = pl; });
  // the bottle of plant remedy on the bench at the right end: three white bands, one for each dose
  const bottle = group(s.g, 28.62, BENCH.y, -1.92); P.bottle = bottle; const GLASS = mat('#5a3214', { rough: 0.12, clear: true, env: 1.4 });
  cyl(bottle, 0, 0, 0, 0.06, 0.2, GLASS, { seg: 24 }); cyl(bottle, 0, 0.2, 0, 0.06, 0.05, GLASS, { r2: 0.025, seg: 24 }); cyl(bottle, 0, 0.25, 0, 0.022, 0.04, GLASS, { seg: 16 }); cyl(bottle, 0, 0.29, 0, 0.026, 0.03, mat('#b8946a', { rough: 0.9 }), { seg: 16 });
  const bands = [0, 1, 2].map((k) => { const m = mat('#f6f2ea', { rough: 0.5 }); cyl(bottle, 0, 0.035 + k * 0.05, 0, 0.0615, 0.026, m, { seg: 24, cast: false }); return m; });
  P.setDoses = (left) => bands.forEach((m, k) => m.color.set(k < left ? '#f6f2ea' : '#3c3a38'));
  // Fern's book, which opens on a small easel on the bench at the left, above Fern's head, for the two new pages: one pocket on each page
  const book = group(s.g, 24.95, BENCH.y + 0.78, -2.15); book.visible = false; P.book = book; book.scale.setScalar(2.0);
  const cover = mat('#5b3f8a', { rough: 0.6 }), paper = mat('#f3ede0', { rough: 0.9 }), pocketM = mat('#e4dccb', { rough: 0.9 });
  box(book, 0, -0.62, -0.06, 0.03, 0.62, 0.03, DARKW); box(book, -0.12, -0.62, -0.02, 0.24, 0.03, 0.1, DARKW);   // the easel
  const leftP = group(book, 0, 0, 0), rightP = group(book, 0, 0, 0);
  box(leftP, -0.135, 0, -0.012, 0.27, 0.34, 0.012, cover); box(leftP, -0.13, 0.01, 0.0, 0.25, 0.31, 0.006, paper);
  box(rightP, 0.135, 0, -0.012, 0.27, 0.34, 0.012, cover); box(rightP, 0.13, 0.01, 0.0, 0.25, 0.31, 0.006, paper);
  const pockets = [box(leftP, -0.13, 0.03, 0.006, 0.17, 0.12, 0.006, pocketM, { cast: false }), box(rightP, 0.13, 0.03, 0.006, 0.17, 0.12, 0.006, pocketM, { cast: false })];
  book.rotation.x = -0.18; P.bookPages = { leftP, rightP, pockets };
  P.openBook = (k) => { leftP.rotation.y = (1 - k) * Math.PI * 0.97; };
  P.openBook(0);
  // the second bench, along the same bench nearer the door: five plants (mud splashes, blight underneath, thirsty, clear blight, an old leaf)
  const row2 = SECOND.map((L, k) => { const g = group(s.g, ROW2.x0 + k * ROW2.dx, BENCH.y, BENCH.z); pot(g, 0.1, 0.17); plant(g, 'bean', { at: [0, 0.16, -0.02], scale: 0.6, seed: 40 + k });
    const st = { A: 'blight', C: 'mud', D: 'old', E: 'dotted', F: 'curled' }[L]; const lf = leaf(g, { at: [0, 0.42, 0.08], size: 0.16, state: st }); lf.rotation.x = -0.15; const l2 = leaf(g, { at: [-0.1, 0.3, 0.05], size: 0.13, state: L === 'F' ? 'curled' : 'healthy' }); l2.rotation.set(-0.15, 0, 0.55);
    const pl = cyl(g, 0, -0.004, 0, 0.17, 0.008, YEL, { seg: 32, cast: false }); pl.visible = false; const item = { L, g, plate: pl, x: ROW2.x0 + k * ROW2.dx, mark: null };
    item.setMark = (act) => { if (item.mark) { g.remove(item.mark); item.mark = null; } if (act === 'treat') item.mark = drop(g, 0.09, 0.1); if (act === 'watch') item.mark = ribbon(g, 0.2); }; return item; });
  P.row2 = row2;
  P.things.push(...pots.map((p) => p.g), ...row2.map((r) => r.g), bottle);
  bottle.userData.poke = () => { wobble(bottle, 1); };
  return P;
}
export const wobble = (o, k = 1) => { o.userData.wob = Math.max(o.userData.wob || 0, k); };

// the two pictures of the leaf in the leaf view, for a plant and what the child has done to it
export function leafState(L, o = {}) { const p = PLANTS[L];
  if (p.mud) return { front: o.wiped ? 'healthy' : 'mud', back: 'healthy' };
  if (p.old) return { front: 'old', back: 'healthy' };
  if (p.under) return { front: 'dotted', back: 'dotted' };
  if (p.thirsty) return { front: 'curled', back: 'healthy' };
  if (p.truth === 'Sick') return { front: 'blight', back: 'blight' };
  return { front: 'healthy', back: 'healthy' }; }
