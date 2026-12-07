// The place of New Season Harvest (BRIEF.md, "Place, time and light" and "The cameras"): the orchard of the shared farm on the autumn
// evening, with everything this level adds to it. It decides nothing about the steps; level.js runs them.
//
//   const O = makeOrchard({ emblem, pumpkin })     builds the scene and gives back:
//     s, farm                 the kit scene and the shared farm
//     pip, trolley            Pip and its basket trolley; people { nell, joe, kit, mina, rosa }; clover, biscuit, truck, ladder
//     row                     the twelve apples of a harvest run, in the order Pip meets them: { thing, mesh, home, tree, shadow }
//     photos                  the fourteen apples that can be photographed: { thing, mesh, at }
//     heap                    where thrown apples land: heapSpot(i) gives a place on the heap; leftSpot(item) where an apple stays on its tree
//     cams                    the three cameras: row(z) for the harvest runs, orchard (the still view at the end of the row) and photo (the
//                             closer still view of one tree, for taking photographs; see QUESTIONS.md, choice 1)
//     setTime(h)              the light of the evening from 17.5 to 18.3; lanterns: the strings of lanterns in the row (light(i, k))
//     tick(t, dt)             everything that moves by itself
// Everything is built from the shared farm (farm/), and only the props of this level (the ladder, the trolley, the lanterns in the row, the
// twigs that hold the apples, the crates on the truck) are made here.
import { THREE, mat, box, cyl, ball, group, hash } from '../../farm/mats.js';
import { farmScene, farmCamera, buildFarm, truck as makeTruck, crate } from '../../farm/farm.js';
import { farmLook, lightScene } from '../../farm/sky.js';
import { robot } from '../../farm/robots.js';
import { person, dog, goat, geese, basket } from '../../farm/folk.js';
import { apple, pumpkin } from '../../farm/produce.js';
import { DATA } from '../../farm/brain.js';

// ---- where everything stands (world units; east is +x, south is +z) ---------------------------------------------------------------------
// The row is the lane between the orchard's two western columns of trees. Its west trees (T5, T4, T3) carry the twelve apples of each run;
// the first east tree (T12), by the truck, carries the fourteen apples that can be photographed.
export const P = {
  laneX: 43.0,                         // Pip's path along the row, from south to north
  runFrom: 6.2, runTo: -11.6,          // where a run starts and ends (z)
  rowEyeX: 45.55, rowEyeY: 1.12,       // the row view: a child's eye height, on the east side of the lane, looking west across Pip at the apples
  truck: [46.9, 10.6], truckTurn: Math.PI / 2 - 0.3,
  heap: [35.4, 10.6],
  orchard: { eye: [41.0, 2.25, 17.4], at: [42.3, 0.75, 3.0], fov: 50 },
  // where the three people stand to hold out their ideas in the orchard view (at least 240 pixels tall)
  ideas: { kit: [40.2, 14.1], mina: [41.85, 14.05], joe: [43.65, 13.5] },
  // Grandad Joe beside the photo tree while photographs are taken, Rosa at her tailgate, and where everyone waves the truck off
  joePhoto: [45.05, 3.85], rosaTruck: [44.35, 10.9],
  wave: { kit: [40.6, 13.4], mina: [41.7, 13.6], joe: [43.0, 13.2], nell: [39.4, 12.9] },
  photoTree: [46.54, 1.46],
};

const W = mat('#9a7048', { tex: 'planks', rough: 0.85, bump: 1 }), BARK = mat('#5f4632', { tex: 'bark', rough: 0.95, bump: 1.2 });
const near = (list, x, z) => list.reduce((a, b) => (Math.hypot(b.position.x - x, b.position.z - z) < Math.hypot(a.position.x - x, a.position.z - z) ? b : a));

// the apples of a run, in the order Pip meets them going north: funny first (good reds), then the russet thrown, then a red in shadow, and so on
const ROW_ORDER = ['r1', 'r2', 'r6', 'r4', 'r8', 'r3', 'r10', 'r7', 'r11', 'r5', 'r9', 'r12'];
// each apple's place on its tree's east face: tree (0 the southernmost), along (metres south of the tree's middle, so that Pip, coming from the
// south, meets them in the order of ROW_ORDER), height above ground, out (from the trunk)
const ROW_AT = [[0, 1.35, 1.65, 1.85], [0, 0.45, 1.85, 2.0], [0, -0.45, 1.6, 1.95], [0, -1.3, 1.5, 1.45],
  [1, 1.35, 1.7, 1.9], [1, 0.45, 1.88, 2.0], [1, -0.45, 1.6, 1.95], [1, -1.3, 1.78, 1.85],
  [2, 1.3, 1.5, 1.45], [2, 0.45, 1.82, 1.95], [2, -0.45, 1.62, 1.95], [2, -1.3, 1.52, 1.85]];
// the fourteen apples that can be photographed, on the south face of the photo tree: across (metres east of the trunk), height, out (south of
// the trunk). The west half (negative across) is in the low sun; the east half stands in the long blue shadow.
// Laid out so that none sits under Pip's book (top left of the picture) or Pip's eye (top right).
const PHOTO_AT = { russet1: [-0.8, 1.88, 1.9], red1: [-0.32, 1.92, 1.95], greening1: [0.12, 1.86, 1.95], 'red-shade2': [0.78, 1.88, 1.85], unripe1: [1.15, 1.8, 1.9],
  greening2: [-1.18, 1.42, 1.75], red2: [-0.78, 1.46, 1.95], russet2: [-0.38, 1.42, 2.0], red3: [0.0, 1.42, 2.0], russet3: [0.36, 1.48, 1.95],
  'russet-shade': [0.74, 1.42, 1.95], 'red-shade1': [1.1, 1.44, 1.85],
  windfall1: [-0.55, 0, 0.85], windfall2: [0.85, 0, 0.8] };
// the line between the low sun and the long blue shadow on the photo tree (metres east of its trunk)
export const SHADE_LINE = 0.55;
// how much bigger than life the level's apples are drawn, so that each is at least 48 pixels across in the photo view (BRIEF.md "The cameras")
export const APPLE_SCALE = { small: 3.1, medium: 2.3, big: 2.15 };

export function makeOrchard(o = {}) {
  const s = farmScene(17.5, { half: 22, centre: [44, 0, 6] });
  farmCamera(s, { eye: P.orchard.eye, at: P.orchard.at, fov: P.orchard.fov, near: 0.05 });
  const farm = buildFarm(s, { season: 'autumn', time: 17.5, emblem: o.emblem || 'apple', near: [44, 6] });
  const Y = farm.ground, at = (x, z, dy = 0) => [x, Y(x, z) + dy, z];
  const faceTo = (obj, x, z) => { obj.rotation.y = Math.atan2(x - obj.position.x, z - obj.position.z); return obj; };
  const things = [], movers = [];

  // the trees of the row and the photo tree; their own apples are put away, because this level hangs its own, larger, on them
  const rowTrees = [[40.33, 1.81], [39.74, -4.11], [39.8, -9.17]].map(([x, z]) => near(farm.trees, x, z));
  const photoTree = near(farm.trees, ...P.photoTree);
  for (const t of [...rowTrees, photoTree, near(farm.trees, 46.79, 7.16), near(farm.trees, 46.52, -4.36)]) for (const a of t.apples) a.visible = false;

  // ---- the apples ---------------------------------------------------------------------------------------------------------------------
  // an apple hangs from a short twig that runs up into the crown, so that the larger apples never float
  const SHADE = new THREE.Color('#7d6a86');
  const hang = (parent, thing, x, y, z, twig = true, big = 1) => { const g = group(parent, x, y, z); const m = apple(g, thing, { scale: (APPLE_SCALE[thing.size] || 2.2) * big, kind: thing.kind, autumn: true });
    // the twig stays on the tree when the apple is picked, so it belongs to the parent and not to the apple
    m.userData.kind = 'apple'; m.userData.thing = thing; if (twig) { const r = m.userData.r; g.twig = cyl(parent, x, y + r * 1.75, z, 0.011, 0.22, BARK, { cast: false }); }
    // an apple in the long evening shadow keeps its colour but takes the blue of the shade, so that a child sees a red apple in shadow, not a brown one
    if (thing.shadow) m.traverse((c) => { if (c.isMesh && c.material) { c.material = c.material.clone(); if (c.material.color) c.material.color.multiply(SHADE); if (c.material.emissive) { c.material.emissive.set('#20183a'); c.material.emissiveIntensity = 0.2; } } });
    g.userData.kind = 'apple'; g.userData.thing = thing; m.userData.dropped = false; return g; };
  const byId = Object.fromEntries(DATA.harvest.row.map((t) => [t.id, t]));
  const row = ROW_ORDER.map((id, i) => { const [ti, along, h, out] = ROW_AT[i], t = rowTrees[ti], x = t.position.x + out, z = t.position.z + along; const home = at(x, z, h);
    const mesh = hang(s.g, byId[id], ...home); return { thing: byId[id], mesh, home, tree: ti, shadow: !!byId[id].shadow }; });
  const pt = photoTree.position, photos = DATA.harvest.photos.map((th) => { const [ax, h, out] = PHOTO_AT[th.id], x = pt.x + ax, z = pt.z + out;
    const ground = h === 0, p = ground ? at(x, z, 0.02) : at(x, z, h); const mesh = hang(s.g, th, ...p, !ground, ground ? 1.45 : 1); if (ground) mesh.rotation.z = 0.5; return { thing: th, mesh, at: p }; });
  // the long blue shadow over the east half of the photo tree: an unseen wall between the low sun and those apples, which only casts a shadow
  { const sh = new THREE.Mesh(new THREE.BoxGeometry(0.05, 3.2, 3.4), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); sh.position.set(pt.x + SHADE_LINE - 0.1, Y(pt.x, pt.z) + 1.4, pt.z + 2.2); sh.castShadow = true; sh.renderOrder = -1; s.g.add(sh); }

  // ---- the compost heap: where thrown apples land ------------------------------------------------------------------------------------
  const hp = farm.compost.position; const heapSpot = (i) => { const a = -0.9 + (i % 4) * 0.6, b = Math.floor(i / 4); return [hp.x + a * 1.1 + 0.25, hp.y + 0.62 - Math.abs(a) * 0.22 + b * 0.12, hp.z + 0.05 + b * 0.35 - (i % 2) * 0.2]; };

  // ---- the market truck, Rosa's, with ten crates on it and Mina's pumpkin on the bonnet -----------------------------------------------------
  const truck = makeTruck(s.g, { at: at(...P.truck), turn: P.truckTurn, crates: 0 }); truck.tailgate.rotation.x = 1.45; things.push(truck);
  const crates = []; for (let i = 0; i < 10; i++) { const c = crate(truck, { at: [-0.6 + (i % 2) * 1.2, 0.96 + Math.floor(i / 6) * 0.42, -2.0 + (Math.floor(i / 2) % 3) * 0.75] }); c.userData.kind = 'crate'; crates.push(c); }
  // a crate filled with apples of the kinds Pip picked
  const FILL = { red: mat('#c8322a', { clear: true, rough: 0.35 }), russet: mat('#9a6634', { rough: 0.8 }), greening: mat('#8fbf48', { clear: true, rough: 0.35 }), rotten: mat('#5a3a22', { rough: 0.9 }) };
  truck.fill = (list) => { crates.forEach((c, i) => { if (c.userData.apples) { c.remove(c.userData.apples); c.userData.apples = null; } const kinds = list[i]; if (!kinds) return; const g = group(c, 0, 0, 0);
    for (let k = 0; k < 15; k++) ball(g, -0.32 + (k % 5) * 0.16, 0.3 + (k % 3) * 0.015, -0.16 + Math.floor(k / 5) * 0.16, 0.075, FILL[kinds[k % kinds.length]] || FILL.red, { seg: 10, seg2: 8 }); c.userData.apples = g; }); };
  const pk = pumpkin(truck, { at: [0, 1.66, 1.7], size: o.pumpkin === 'pulled' ? 0.14 : 0.21, rosette: o.pumpkin !== 'pulled' }); pk.userData.kind = 'pumpkin'; things.push(pk);

  // ---- Pip and its basket trolley ----------------------------------------------------------------------------------------------------
  const pip = robot(s.g, 'pip', { at: at(P.laneX, P.runFrom), lamp: 'sure', mood: 'happy', emblem: o.emblem || 'apple' }); pip.rotation.y = Math.PI; things.push(pip);
  const trolley = group(s.g, ...at(P.laneX, P.runFrom + 1.05)); { const TM = mat('#2f5f8a', { rough: 0.4, metal: 0.3 }); box(trolley, 0, 0.18, 0, 0.62, 0.06, 0.82, TM); for (const sx of [-1, 1]) for (const sz of [-1, 1]) cyl(trolley, sx * 0.3, 0.09, sz * 0.32, 0.09, 0.05, mat('#222', { rough: 0.7 }), { rz: Math.PI / 2 }).position.set(sx * 0.31, 0.09, sz * 0.32);
    box(trolley, 0, 0.22, -0.45, 0.04, 0.04, 0.5, TM).rotation.x = -0.5; const cr = crate(trolley, { at: [0, 0.22, 0], turn: Math.PI / 2 }); cr.scale.setScalar(0.92); trolley.crate = cr; trolley.userData.kind = 'crate'; } things.push(trolley);

  // ---- the people ----------------------------------------------------------------------------------------------------------------------
  const people = {};
  people.rosa = person(s.g, 'rosa', { at: at(41.6, 9.3), pose: 'hips', mood: 'smile' }); faceTo(people.rosa, 45, 6);
  people.joe = person(s.g, 'joe', { at: at(41.5, 4.3), pose: 'hold', mood: 'smile' }); faceTo(people.joe, 45, 3);
  { const camG = group(null); box(camG, 0, 0, 0, 0.18, 0.12, 0.1, mat('#2a2622', { rough: 0.4 })); cyl(camG, 0, 0.03, 0.07, 0.04, 0.07, mat('#555', { metal: 0.6, rough: 0.3 }), { rx: Math.PI / 2 }); box(camG, -0.05, 0.12, 0, 0.05, 0.03, 0.05, mat('#8a8a8a', { metal: 0.6, rough: 0.3 }));
    people.joe.hold(camG, 'R', [0.06, -0.1, 0.12]); people.joe.camera = camG; }
  people.kit = person(s.g, 'kit', { at: at(42.1, -1.2), pose: 'basket', mood: 'grin' }); faceTo(people.kit, 45, -1.4); people.kit.hold(basket(null), 'L', [0, -0.18, 0.1]);
  people.mina = person(s.g, 'mina', { at: at(42.1, -6.6), pose: 'basket', mood: 'smile' }); faceTo(people.mina, 45, -7); people.mina.hold(basket(null), 'L', [0, -0.16, 0.1]);
  // Nell on her ladder against the middle tree of the row
  const t4 = rowTrees[1].position; const ladder = group(s.g, ...at(t4.x + 1.55, t4.z + 0.2), 0); ladder.rotation.y = -Math.PI / 2;
  for (const sx of [-1, 1]) { const r = box(ladder, sx * 0.25, 0, 0, 0.06, 2.4, 0.06, W); r.rotation.x = -0.22; } for (let i = 0; i < 6; i++) box(ladder, 0, 0.3 + i * 0.34, -0.07 - i * 0.075, 0.5, 0.04, 0.05, W);
  ladder.userData.kind = 'crate'; things.push(ladder);
  people.nell = person(s.g, 'nell', { at: [t4.x + 1.28, Y(t4.x + 1.3, t4.z) + 1.05, t4.z + 0.2], pose: 'reach', mood: 'smile' }); faceTo(people.nell, t4.x, t4.z + 0.2);
  for (const p of Object.values(people)) things.push(p);

  // ---- the animals --------------------------------------------------------------------------------------------------------------------
  const clover = goat(s.g, { at: at(hp.x + 1.9, hp.z + 1.1) }); faceTo(clover, hp.x, hp.z); things.push(clover);
  const biscuit = dog(s.g, { at: at(40.9, 8.7) }); faceTo(biscuit, 44, 6); things.push(biscuit);
  const flock = geese(s.g, { at: [20, 34, -40] }); flock.rotation.y = 1.1; things.push(flock); movers.push((t) => { flock.position.x = 20 + ((t * 2.4) % 160) - 40; flock.tick(t); });

  // ---- the robots in the background, small but moving: Digby in Long Field, Fern's light in the greenhouse, Drip at the tower --------------
  const digbyR = robot(s.g, 'digby', { at: at(-24, 20), lamp: 'sure', mood: 'happy' }); things.push(digbyR); movers.push((t) => { digbyR.position.x = -24 + Math.sin(t * 0.08) * 6; });
  const fernL = new THREE.PointLight('#c8a8ff', 2.2, 6, 1.6); s.g.add(fernL); movers.push((t) => fernL.position.set(27 + Math.sin(t * 0.3) * 6, 1.6, Math.cos(t * 0.21) * 1.6));
  const dripR = robot(s.g, 'drip', { at: at(16.6, 9.6), lamp: 'sure', mood: 'happy' }); things.push(dripR);

  // ---- the strings of lanterns that Nell and the children hung along the row (warm cream and orange, never yellow) ----------------------------
  const LANT = () => new THREE.MeshStandardMaterial({ color: '#f6d9b8', emissive: '#ff9a4a', emissiveIntensity: 0, roughness: 0.5 });
  const lanterns = []; const WIRE = mat('#2a2622', { rough: 0.6 });
  for (const [x0, y0] of [[41.95, 2.75], [44.95, 2.85]]) { const z0 = 8.8, z1 = -12.4, n = 22; let prev = null;
    for (let i = 0; i <= n; i++) { const k = i / n, z = z0 + (z1 - z0) * k, y = Y(x0, z) + y0 - Math.abs(Math.sin(k * Math.PI * 4)) * 0.35; const p = new THREE.Vector3(x0, y, z);
      if (prev) { const L = p.distanceTo(prev); const w = cyl(s.g, 0, 0, 0, 0.007, L, WIRE, { seg: 4, cast: false }); w.position.copy(p).add(prev).multiplyScalar(0.5); w.lookAt(p); w.rotateX(Math.PI / 2); }
      prev = p; if (i === 0 || i === n) continue; const lg = group(s.g, x0, y - 0.13, z); lg.userData.kind = 'lantern'; const m = LANT(); const CAP = mat('#3a2a22', { rough: 0.5 });
      // a paper lantern: a ribbed drum with dark caps, so that it is never mistaken for an apple
      cyl(lg, 0, 0, 0, 0.075, 0.17, m, { seg: 8, cast: false }); for (const dy of [-0.045, 0.045]) cyl(lg, 0, dy, 0, 0.079, 0.012, CAP, { seg: 8, cast: false });
      cyl(lg, 0, 0.095, 0, 0.05, 0.025, CAP, { seg: 8, cast: false }); cyl(lg, 0, -0.095, 0, 0.05, 0.025, CAP, { seg: 8, cast: false });
      lg.m = m; lg.k = 0; lanterns.push(lg); things.push(lg); } }
  // a warm light for every third lantern, so that the people below them are lit warmly at dusk
  const lampLights = []; lanterns.forEach((l, i) => { if (i % 3 !== 1) return; const pl = new THREE.PointLight('#ffa860', 0, 9, 1.5); pl.position.copy(l.position); s.g.add(pl); lampLights.push({ pl, l }); });
  const lightLantern = (l, k) => { l.k = k; l.m.emissiveIntensity = 3.4 * k; };
  const lanternsTick = () => { for (const { pl, l } of lampLights) pl.intensity = 5.5 * l.k; };

  // ---- the light of the evening ---------------------------------------------------------------------------------------------------------
  let timeNow = 17.5; const setTime = (h) => { timeNow = h; const look = farmLook(h); lightScene(s, look, { centre: [44, 0, 4], half: 22 }); farm.setNight(look.night); farm.setClock(Math.floor(h), Math.round((h % 1) * 60) % 60); };

  // ---- the cameras ------------------------------------------------------------------------------------------------------------------------
  const cams = {
    // beside Pip on the east side of the lane and a step ahead, looking across Pip at the apples, so that Pip is seen from the side and front
    row: (z) => ({ eye: [45.2, Y(45.2, z - 0.9) + 1.1, z - 0.9], at: [40.2, Y(40.2, z) + 0.98, z + 0.75], fov: 48 }),
    orchard: { eye: [P.orchard.eye[0], Y(P.orchard.eye[0], P.orchard.eye[2]) + P.orchard.eye[1], P.orchard.eye[2]], at: P.orchard.at, fov: P.orchard.fov },
    photo: { eye: [pt.x - 0.02, Y(pt.x, pt.z + 4.1) + 1.68, pt.z + 4.1], at: [pt.x + 0.0, Y(pt.x, pt.z) + 1.2, pt.z + 1.2], fov: 50 },
  };

  const tick = (t, dt) => { farm.tick(t, dt); for (const x of things) x.tick && x.tick(t, dt); for (const m of movers) m(t, dt); lanternsTick(); };
  return { s, farm, Y, at, faceTo, pip, trolley, people, clover, biscuit, truck, crates, ladder, row, photos, rowTrees, photoTree, heapSpot, cams, lanterns, lightLantern, setTime, time: () => timeNow, things, tick };
}
