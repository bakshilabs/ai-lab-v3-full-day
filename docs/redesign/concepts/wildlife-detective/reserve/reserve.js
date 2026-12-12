// Riverbend Reserve, built once for every level of Wildlife Detective and for the reserve map (../DIRECTION.md section 3).
// It builds the place and gives positions. It makes no camera, no activity and no interface: each level adds those itself.
//
//   reserveLook(name, { k })        one of the nine looks: 'dawn-mist', 'night', 'dawn-clear', 'dusk' (k from 0 to 1), 'rain', 'after-rain',
//                                   'evening-indoors', 'sunset', 'dawn-bright'
//   applyLook(s, look, { centre, half, haze })   puts a look on a kit scene (haze 0.5 halves the haze of distance, for a high camera): the sky, the sun or moon and its shadows, the haze, the mist, the water,
//                                   the rain, the stars, the glow-worms, the dew and the lit windows. Call it again to change the light
//   buildReserve(s, options)        builds the reserve into the kit scene s (from newScene). options:
//       weed     'today' (default: five weeks), 'grown', 'patch', 'none', or a number of weeks
//       cleared  which places are clear of the story's mist of not knowing: 'all' (default: every place, so no story mist), 'none' (nothing
//                cleared yet), or a list of cleared places (place names such as 'brookLanding', or machine ids such as 'C3')
//       life     'quiet' (default: the story's present, with life only on the upper river) or 'full' (the closing)
//       people   which people stand where: { ranger: 'landing', angler: 'jettyAngler', scientist: 'deckScientist', family: 'walkFamily',
//                volunteers: 'sunsetVolunteers' } with the name of a spot (people.js, spots()) or [x, y, z, turn, sit];
//                leave out a person to leave them out. Default: nobody
//       animals  true (default) puts the reserve's animals in their places for the life chosen; false leaves them all out
//       large    true draws people and animals two and a half times their size, for the map and high cameras
//       far      false leaves out the country beyond the reserve (default true)
//   It gives back { group, places, cameras, buoys, samples, layout, water, weed, mist, rain, sky, shafts, sparks, people, animals, machines,
//   buildings, trees, oak, ring(x, z, size), groundAt(x, z), clearFlora(x, z, r, kinds), tick(t, dt), setNight(k) }.
import { THREE, G, Boxes, vcMat, jit, hash, mistify, WET } from './common.js';
import * as layout from './layout.js';
import { waterAt, groundAt, kindAt, toSquare, SQ, U, V, TILE, PLACES, CAMERAS, BUOYS, SAMPLES, noise, soilAt, river, onPath } from './layout.js';
import { makeSky, makeMist, makeRain, makeShafts, makeSparks } from './weather.js';
import { makeWater, makeWeed } from './water.js';
import { plant, tickFlora, lookoutOak } from './flora.js';
import { buildPlaces } from './places.js';
import { populate, tickLife } from './animals.js';
import { placePeople } from './people.js';
import { placeMachines } from './machines.js';
import { reserveLook, mixLook, LOOKS, LOOK_NAMES } from './looks.js';
export { reserveLook, mixLook, LOOKS, LOOK_NAMES, layout };

const step = (h, s) => Math.round(h / s) * s;
// ---- the land of the reserve: blocks of 1.5 units, stepped, with dark peat banks at the water ------------------------------------------------
const GRASS = { meadow: '#5c9e46', wood: '#3f7735', wetwood: '#4b7a42', reeds: '#6a8c4c', marsh: '#7c9866', dune: '#e3d8c2', sand: '#dacdb2', path: '#b39d7e', boardwalk: '#6a8c4c', water: '#5c9e46', pool: '#5c9e46' };
function tileHeight(x, z) { const w = waterAt(x, z), h = groundAt(x, z); return w > 0 ? step(h, 0.2) : Math.max(0.15, step(h, 0.3)); }
function landColour(x, z, h, i, j) { const w = waterAt(x, z), [c, r] = toSquare(x, z), k = kindAt(c, r);
  if (w > 0) { const v = z / SQ + 12; if (v > 2.6 && v < 6.2) return jit(['#c4b9a2', '#b3a890', '#d2c8b2', '#a99f8a'][Math.floor(hash(i, j) * 4)], i, j, 0.1);
    if (v > 23) return jit('#c8bc9e', i, j, 0.05); if (v > 12.6 && v < 17.2) return jit('#2f3526', i, j, 0.08); if (layout.brook(x / SQ + 16) && Math.abs(v - layout.brook(x / SQ + 16).v) < 0.7) return jit('#7a5a3c', i, j, 0.1); return jit('#5a5141', i, j, 0.08); }
  const soil = soilAt(x, z); if (soil === 'cliff') return jit('#d6b48a', i, j, 0.06);
  let base = GRASS[k] || '#5c9e46'; if (onPath(x, z) < 1.0) base = '#b39d7e'; if (k === 'wetwood' && h < 0.2) base = '#3a3a2c';
  if (w > -2.2 && w <= 0 && !['dune', 'sand'].includes(k)) base = '#4e7a3e';                        // the lush strip at the water's edge
  return jit(base, i * 1.7, j * 2.3, k === 'dune' || k === 'sand' ? 0.04 : 0.09); }
function sideColour(x, z, top) { const w = waterAt(x, z), [c, r] = toSquare(x, z), k = kindAt(c, r); if (soilAt(x, z) === 'cliff') return '#c9a57a'; if (k === 'dune' || k === 'sand') return '#d2c4a6'; return w > -6 ? (top > 0.6 ? '#5d4a3a' : '#4f4033') : '#76604a'; }
function buildLand(parent) {
  const b = new Boxes(), X0 = U(0), Z0 = V(0), NX = Math.round(32 * SQ / TILE), NZ = Math.round(24 * SQ / TILE), H = [];
  for (let i = -1; i <= NX; i++) { H[i] = []; for (let j = -1; j <= NZ; j++) H[i][j] = tileHeight(X0 + (i + 0.5) * TILE, Z0 + (j + 0.5) * TILE); }
  const bottom = -3;
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { const x = X0 + (i + 0.5) * TILE, z = Z0 + (j + 0.5) * TILE, h = H[i][j], col = landColour(x, z, h, i, j), y0 = x0(i), z0 = Z0 + j * TILE;
    b.quad([y0, h, z0 + TILE], [y0 + TILE, h, z0 + TILE], [y0 + TILE, h, z0], [y0, h, z0], col);
    const sc = sideColour(x, z, h);
    for (const [di, dj, a, c2] of [[1, 0, [y0 + TILE, z0 + TILE], [y0 + TILE, z0]], [-1, 0, [y0, z0], [y0, z0 + TILE]], [0, 1, [y0, z0 + TILE], [y0 + TILE, z0 + TILE]], [0, -1, [y0 + TILE, z0], [y0, z0]]]) {
      const nh = (i + di < 0 || i + di >= NX || j + dj < 0 || j + dj >= NZ) ? bottom : H[i + di][j + dj]; if (nh >= h) continue;
      // the top band of a bank is grass, the rest is peat or earth
      const band = Math.min(0.18, h - nh); b.quad([a[0], h, a[1]], [c2[0], h, c2[1]], [c2[0], h - band, c2[1]], [a[0], h - band, a[1]], h > 0.05 ? col.clone().multiplyScalar(0.82) : sc, { flip: true });
      if (h - band > nh) b.quad([a[0], h - band, a[1]], [c2[0], h - band, c2[1]], [c2[0], nh, c2[1]], [a[0], nh, a[1]], h > 0 ? sc : '#3a3328', { flip: true }); } }
  function x0(i) { return X0 + i * TILE; }
  const m = b.mesh(vcMat('wet')); m.castShadow = false; m.name = 'land'; WET.push(m.material); parent.add(m); return { mesh: m, heights: H };
}
// ---- the country beyond: Eco Town to the north, Robot Farm's fields beyond the western fence, hills to the east, the sea to the south --------
function farHeight(x, z) { let h = 0.8 + noise(x * 0.012, z * 0.012) * 2.5; if (x > 100) h += Math.pow((x - 100) / 70, 1.3) * 14 + noise(x * 0.03, z * 0.03) * 6; if (z < -90 && x < 120) h += Math.min(3, (-90 - z) * 0.02);
  const w = waterAt(x, z); if (w > 0) return z > 76 ? -3 : -0.6; if (z > 70) h = Math.min(h, 0.4 + Math.max(0, 82 - z) * 0.25) + noise(x * 0.08, z * 0.08) * 2.4 * Math.max(0, 1 - Math.abs(z - 76) / 8); return h; }
function buildFar(parent) {
  const b = new Boxes(), S = 6, R = 300;
  for (let x = -R; x < R; x += S) for (let z = -R; z < 150; z += S) { const cx = x + S / 2, cz = z + S / 2; if (cx > -96 && cx < 96 && cz > -72 && cz < 72) continue; if (cz > 84 && waterAt(cx, cz) > 0) continue;
    let h = step(farHeight(cx, cz), cx > 100 ? 1.5 : 0.5), colour;
    const w = waterAt(cx, cz);
    if (w > 0) { if (cz > 76) continue; colour = '#4a5040'; h = -0.6; }
    else if (cz > 70) colour = jit('#e2d6be', cx, cz, 0.05);
    else if (cx < -100) { const strip = Math.floor((cz + 400) / 18) % 5, cols = ['#7fae52', '#5f9a45', '#93b864', '#8a7458', '#6aa04c']; colour = jit(cols[(strip + Math.floor((cx + 400) / 42)) % 5], Math.floor(cz / 18), Math.floor(cx / 42), 0.04); }
    else if (cx > 100) colour = jit(noise(cx * 0.05, cz * 0.05) > 0.5 ? '#3d7436' : '#4f8a42', cx, cz, 0.06);
    else colour = jit(noise(cx * 0.04, cz * 0.04) > 0.62 ? '#477f3c' : '#62a04a', cx, cz, 0.06);
    b.box(cx, -4, cz, S, h + 4, S, colour, { skip: ['ny'], side: jit(colour, cx, cz, 0.04).multiplyScalar(0.78) }); }
  const m = b.mesh(vcMat()); m.castShadow = false; m.name = 'far'; parent.add(m);
}
// ---- where the plants grow ------------------------------------------------------------------------------------------------------------------
function plantAll(parent, far) {
  const L = { alder: [], willow: [], oak: [], hazel: [], reed: [], grass: [], flowers: [], fern: [], marram: [], sedge: [], lily: [] };
  const FLOWER = ['#ffffff', '#f6f3ee', '#f2b8c8', '#a37fc0', '#6f8fd8', '#ffffff', '#f1c7d4'];
  const keep = []; // no plant on the places that people and buildings need
  for (const p of Object.values(PLACES)) keep.push([p.x, p.z, p.name.includes('Pool') || p.name.includes('Meadow') || p.name.includes('Wet Wood') || p.name.includes('Reedbeds') || p.name.includes('Marsh') || p.name.includes('Estuary') ? 0 : p.name.includes('Station') ? 13 : p.name.includes('Oak') ? 9 : 6.5]);
  const clear = (x, z) => keep.every(([kx, kz, r]) => Math.hypot(x - kx, z - kz) > r);
  const gy = (x, z) => Math.max(0.15, step(groundAt(x, z), 0.3));
  for (let i = 0; i < 26000; i++) { const x = (hash(i, 1.7) - 0.5) * 192, z = (hash(2.3, i) - 0.5) * 144, w = waterAt(x, z), [c, r] = toSquare(x, z), k = kindAt(c, r), n = hash(i, 9.9), y = gy(x, z), pth = onPath(x, z);
    if (pth < 2.2 && w < 0) { if (n > 0.85 && pth > 1.3) L.grass.push([x, y, z, 0.8, n * 6]); continue; }
    if (w > 0) { if (z / SQ + 12 > 12.6 && z / SQ + 12 < 17.2 && w < 7 && x < U(15) && n > 0.78) L.lily.push([x, 0, z, 0.55 + n * 0.3, n * 6]); if (layout.brook(x / SQ + 16) && w < 1.2 && n > 0.95 && x < U(13)) L.lily.push([x, 0, z, 0.5, n * 6]); if (w < 1.0 && n > 0.55 && z > V(16.5)) L.reed.push([x, y, z, 0.9 + n * 0.4, n * 6]); continue; }
    if (!clear(x, z)) continue;
    const edge = -w; // distance from the water
    if (k === 'reeds' || (edge < 2.5 && (k === 'marsh' || (z > V(16) && z < V(20))))) { if (n > 0.08) L.reed.push([x, y, z, 0.9 + n * 0.5, n * 6]); continue; }
    if (k === 'marsh') { if (n > 0.55) L.sedge.push([x, y, z, 0.9 + n * 0.4, n * 6]); else if (n > 0.47) L.grass.push([x, y, z, 0.8, n * 6]); continue; }
    if (k === 'dune' || k === 'sand') { if (n > 0.62 && k === 'dune') L.marram.push([x, y, z, 1 + n * 0.5, n * 6]); continue; }
    if (edge < 1.6) { if (n > 0.35) L.sedge.push([x, y, z, 1, n * 6]); if (n > 0.9 && z < V(12)) L.reed.push([x, y, z, 0.8, n]); continue; }
    if (k === 'wood' || k === 'wetwood') { const t = hash(i, 4.4);
      if (t < 0.11) (k === 'wetwood' ? (t < 0.06 ? L.alder : L.willow) : (t < 0.05 ? L.oak : t < 0.08 ? L.alder : L.hazel)).push([x, y, z, 0.8 + n * 0.55, n * 6]);
      else if (t < 0.42) L.fern.push([x, y, z, 0.9 + n * 0.6, n * 6]); else if (t < 0.5) L.grass.push([x, y, z, 0.9, n * 6]); continue; }
    if (k === 'meadow') { const inM = x > U(4) && x < U(10) && z > V(4) && z < V(10), t = hash(i, 5.5);
      if (edge < 9 && t < 0.035) (t < 0.02 ? L.alder : L.willow).push([x, y, z, 0.75 + n * 0.5, n * 6]);
      else if (t < 0.004) L.oak.push([x, y, z, 0.9 + n * 0.4, n * 6]); else if (t < 0.012) L.hazel.push([x, y, z, 0.8 + n * 0.4, n * 6]);
      else if (inM ? t < 0.75 : t < 0.32) L.flowers.push([x, y, z, 0.9 + n * 0.5, n * 6, FLOWER[Math.floor(hash(i, 6.6) * (inM ? 7 : 3))]]);
      else if (t < (inM ? 0.95 : 0.55)) L.grass.push([x, y, z, 0.9 + n * 0.4, n * 6]); } }
  // trees that lean over the river, to break the line of the banks
  for (let v = 0.3; v < 20; v += 0.55) { const r = river(v); for (const s of [-1, 1]) { const u = r.u + s * (r.w / 2 + 0.35 + hash(v, s) * 0.5), x = U(u), z = V(v); if (waterAt(x, z) > 0 || !clear(x, z) || hash(v * 3, s) < 0.38) continue;
    if (v > 12.4 && v < 17.4 && x > U(12.6) && x < U(13.4)) continue;
    (hash(v, s * 2) < 0.55 ? L.alder : L.willow).push([x, gy(x, z), z, 0.8 + hash(s, v) * 0.45, hash(v, 7) * 6]); } }
  const meshes = {}; for (const [kind, list] of Object.entries(L)) meshes[kind] = plant(parent, kind, list);
  // woods beyond the reserve
  if (far) { const F = { oak: [], alder: [], hazel: [] }; for (let i = 0; i < 3800; i++) { const x = (hash(i, 31) - 0.5) * 560, z = -280 + hash(32, i) * 360; if (x > -98 && x < 98 && z > -74 && z < 74) continue; if (z > 66 || waterAt(x, z) > -2) continue;
      if (x < -100 && noise(x * 0.02, z * 0.02) < 0.62) continue; if (x >= -100 && x <= 100 && z < -110 && noise(x * 0.03, z * 0.03) < 0.55) continue; if (x > 100 && noise(x * 0.025, z * 0.025) < 0.38) continue; if (x >= -100 && x <= 100 && z >= -110 && noise(x * 0.03, z * 0.03) < 0.45) continue;
      const t = hash(i, 33); (t < 0.45 ? F.oak : t < 0.8 ? F.alder : F.hazel).push([x, farHeight(x, z) - 0.2, z, 1.1 + hash(i, 34) * 0.7, t * 6]); }
    for (const [kind, list] of Object.entries(F)) { const m = plant(parent, kind, list, { shadow: false }); if (m) m.name = 'far:' + kind; } }
  return meshes;
}

// ---- applyLook --------------------------------------------------------------------------------------------------------------------------------
let current = null;   // the reserve built most recently, which applyLook lights
export function applyLook(s, L, o = {}) {
  s.lastLook = [L, o];   // kept, so that the finding pictures (finding-pics.js) can put the look back
  const r = current; const sd = new THREE.Vector3(...L.sunDir).normalize(); G.uSunDir.value.copy(sd); G.uSunCol.value.set(L.sunCol);
  const centre = o.centre || [0, 0], half = o.half || 70;
  s.sun.color.set(L.sunCol); s.sun.intensity = L.sunPow; s.sun.position.set(centre[0] + sd.x * 120, Math.max(8, sd.y * 120), centre[1] + sd.z * 120); s.sun.target.position.set(centre[0], 0, centre[1]); s.sun.target.updateMatrixWorld();
  Object.assign(s.sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far: 320 }); s.sun.shadow.camera.updateProjectionMatrix(); s.sun.shadow.bias = -0.0004; s.sun.shadow.normalBias = 0.06;
  s.hemi.color.set(L.hemi[0]); s.hemi.groundColor.set(L.hemi[1]); s.hemi.intensity = L.hemi[2];
  G.uFogCol.value.set(L.fog[0]); G.uFogSun.value.set(L.fog[1]); G.uFogD.value = L.fog[2] * (o.haze ?? 1); G.uMistA.value = L.mist[0]; G.uMistB.value = L.mist[1]; G.uMistCol.value.set(L.mist[2]);
  G.uWind.value = L.wind ?? 0.4; G.uWet.value = L.wet || 0; G.uNight.value = L.night || 0;
  for (const m of WET) if (m.specular) { m.specular.setScalar(0.22 * (L.wet || 0)); m.shininess = 30 + 50 * (L.wet || 0); }
  s.bloom = L.bloom ?? 0.5; s.ao = o.ao ?? 0.75; s.scene.fog = null;
  if (r) { r.sky.set(L); r.water.set(L); r.rain.set((L.rain || 0) * ((o.half || 60) > 100 ? 0.4 : 1)); r.shafts.set(L.shafts, sd); r.sparks.set(L); r.setNight(L.night || 0); r.look = L; }
  return L;
}

// ---- buildReserve -------------------------------------------------------------------------------------------------------------------------
export function buildReserve(s, o = {}) {
  const opt = { weed: 'today', cleared: o.cleared ?? o.mist ?? 'all', life: 'quiet', people: {}, animals: true, large: false, far: true, ...o };
  const root = new THREE.Group(); root.name = 'reserve'; s.g.add(root);
  const sky = makeSky(s.scene), water = makeWater(s.scene), mist = makeMist(), rain = makeRain(s.scene), shafts = makeShafts(s.scene), sparks = makeSparks(root);
  buildLand(root); if (opt.far) buildFar(root);
  const trees = plantAll(root, opt.far);
  const oakPlace = PLACES.lookoutOak, oak = lookoutOak(root, oakPlace.x, step(groundAt(oakPlace.x, oakPlace.z), 0.3), oakPlace.z);
  const buildings = buildPlaces(root, { far: opt.far });
  const weed = makeWeed(root, opt.weed);
  const machines = placeMachines(root, buildings, { oak, large: opt.large });
  const animals = opt.animals ? populate(root, { life: opt.life, large: opt.large, weed, ring: (x, z, k) => water.ring(x, z, k) }) : {};
  const people = placePeople(root, opt.people, { large: opt.large, buildings, oak });
  water.setLife(opt.life); mist.set(opt.cleared);
  rain.drips(buildings.drips || []);
  let nightK = -1;
  const api = { group: root, scene: s.scene, layout, places: PLACES, cameras: CAMERAS, buoys: BUOYS, samples: SAMPLES, water, weed, mist, rain, sky, shafts, sparks, people, animals, machines, buildings, trees, oak, options: opt,
    groundAt: (x, z) => Math.max(waterAt(x, z) > 0 ? 0 : 0.15, step(groundAt(x, z), 0.3)),
    ring: (x, z, size) => water.ring(x, z, size),
    // clearFlora(x, z, r): takes every plant and tree within r of a point away, to make room for a level's own activity or a close-up
    // kinds (optional) limits it to some kinds, for example ['alder', 'willow', 'oak', 'hazel'] for the trees only
    clearFlora(x, z, r, kinds) { const m4 = new THREE.Matrix4(), p = new THREE.Vector3(), zero = new THREE.Matrix4().makeScale(0, 0, 0); root.traverse((o) => { if (!o.isInstancedMesh || !o.userData.list || (kinds && !kinds.includes(o.userData.kind))) return; let any = false;
      for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m4); p.setFromMatrixPosition(m4); if (Math.hypot(p.x - x, p.z - z) < r) { o.setMatrixAt(i, zero); any = true; } } if (any) { o.instanceMatrix.needsUpdate = true; o.computeBoundingSphere(); } }); },
    setNight(k) { if (Math.abs(k - nightK) < 0.01) return; nightK = k; if (buildings.setNight) buildings.setNight(k); if (machines.setNight) machines.setNight(k); },
    tick(t, dt) { G.uTime.value = t; tickFlora(dt); tickLife(t, dt); mist.tick(dt); rain.tick(t); if (buildings.tick) buildings.tick(t, dt); if (machines.tick) machines.tick(t, dt); if (people.tick) people.tick(t, dt);
      if ((api.frame = (api.frame || 0) + 1) % 90 === 0) mistify(s.scene); } };
  // the view from the Lookout Oak's platform to Kingfisher Pool is kept open: no tree stands in the way
  for (let k = 0; k <= 10; k++) api.clearFlora(-44 + k * 2.3, 26 - k * 0.75, 4.2, ['alder', 'willow', 'oak', 'hazel']);
  // the bank where the child stands to sample S1 is kept open
  api.clearFlora(-2.6, -46, 4.5, ['reed', 'sedge', 'grass', 'fern', 'flowers']);
  mistify(s.scene); current = api;
  return api;
}
