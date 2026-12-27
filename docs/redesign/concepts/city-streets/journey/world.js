// The world of twelve games ("Future Earth") as blocks, for the journey that opens a game.
// The towns, the roads, the rivers and the sea are copied from the owner's map in docs/redesign/world-12/index.html, square for square, and nothing is moved.
// One square of the map is 6 units here, the same as in the shared district of City Streets, so a town that has its own model fits into the map as it is.
// East is +x and south is +z. The map square (x, z) has its middle at world ((x + 0.5 - 25.5) * 6, (z + 0.5 + 5.5) * 6), which puts the crossroads of City Streets at (0, 0).
//   buildWorld(parent, { done, modelled, clear })   builds the land, the water, the roads and one landmark for each town, and gives back what a journey needs.
//     done      the ids of the towns that are finished: they are drawn in full colour, and the others are pale, as if not yet reached
//     modelled  (ix, iz) => 'land' | 'river' | null   squares that another model draws (the destination town); the map only lays plain ground or water under them
//     clear     rectangles [x1, z1, x2, z2] in world units that the finished town's homes and trees keep out of, for the scenery beside the road
//     streets   true draws City Streets on the map as well: its plot (pale lilac, or soft green-grey once finished) and its landmark, the clock tower on a main
//               street with shops, a red bus and trees (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md, section 2.2). Without it nothing changes, so the bus ride into
//               City Streets, which draws the district itself, looks exactly as before. The landmark's bus is marks.roads.userData.bus, for ../../world/arrive.js
import { THREE, B, blk, group, hash, M, texBox, tileMat } from '../../level-kit/blocks.js';
import { tag } from '../alive/alive.js';   // everything a child sees responds (../ALIVE-PLAN.md)

export const SQ = 6;
export const wx = (x) => (x - 25.5) * SQ, wz = (z) => (z + 5.5) * SQ;      // a place on the map (in squares, parts allowed) as a place in the world
const c0 = new THREE.Color(), c1 = new THREE.Color();
export const mix = (a, b, t) => '#' + c0.set(a).lerp(c1.set(b), Math.max(0, Math.min(1, t))).getHexString();

// ---- the map, as on the owner's drawing ---------------------------------------------------------------------------------------------------
// c is the middle and r the two radii, in squares. t is the colour of the plot on the owner's map. lit is the ground of the town when it is finished.
export const TOWNS = [
  { id: 'eco', n: 1, name: 'Eco Town', c: [0, 0], r: [15, 11], t: '#f1c7b6', lit: '#8fd65c' },
  // Community Planners (24 Dec 2026) comes straight after Eco Town and has no number: the other towns keep 1 to 12. n is therefore a value that is written as nothing and is
  // never less or more than a number, so that a page that writes `${t.n}` writes nothing, and a page that asks for the towns with t.n <= 6 finds the same six as before
  { id: 'plan', n: { toString: () => '', valueOf: () => NaN }, name: 'Community Planners', c: [19.5, 7.5], r: [4, 2.8], t: '#d6d3cc', lit: '#8fd65c', small: 1 },
  { id: 'roads', n: 2, name: 'City Streets', c: [25, -6], r: [13, 11], t: '#d9cde0', lit: '#bcd9a6' },   // lit: the finished City Streets is the brighter, greener district (used only with streets: true)
  { id: 'sky', n: 3, name: 'Sky Routes', c: [3, -20], r: [14, 10.5], t: '#bcd3ea' },
  { id: 'robot', n: 4, name: 'Robot Farm', c: [-32, 15], r: [14, 10.5], t: '#cfe0b4' },
  { id: 'wild', n: 5, name: 'Wildlife Detective', c: [-2, 18], r: [12, 7], t: '#9fd67e' },
  { id: 'power', n: 6, name: 'Power City', c: [-25, -8], r: [13, 11], t: '#ecdcae' },
  { id: 'fest', n: 7, name: 'Festival Frenzy', c: [14, -13.5], r: [5, 4], t: '#f6a9cc', small: 1 },
  { id: 'inv', n: 8, name: 'Impossible Inventions', c: [15.5, -28], r: [4.5, 4], t: '#a9dcd6', small: 1 },
  { id: 'surp', n: 9, name: 'Operation Surprise', c: [-12.5, 13], r: [4.5, 3.5], t: '#d2bdf2', small: 1 },
  { id: 'port', n: 10, name: 'Smart Port', c: [27, 14], r: [9, 5], t: '#b9bcc4' },
  { id: 'resc', n: 11, name: 'Rescue Crew', c: [8.5, 11.5], r: [5, 4], t: '#f08f88', small: 1 },
  { id: 'rock', n: 12, name: 'Rocket Base', c: [29, -31], r: [8, 6], t: '#c9b3e6' }];
export const town = (id) => TOWNS.find((t) => t.id === id);
export const ROADS = [[1.5, -7.5, 12.5, -7.5], [12.5, -7.5, 12.5, 5.5], [12.5, 5.5, 1.5, 5.5], [1.5, 5.5, 1.5, -7.5],
  [6.5, -7.5, 6.5, -28.5], [-7.5, -19.5, 22.5, -19.5], [-7.5, -19.5, -7.5, -14.5],
  [-24.5, 7.5, -24.5, -14.5], [-24.5, -14.5, -7.5, -14.5], [1.5, -0.5, -24.5, -0.5], [1.5, 5.5, 1.5, 7.5], [1.5, 7.5, -36.5, 7.5],
  [12.5, -5.5, 14.5, -5.5], [11.5, 5.5, 11.5, 11.5], [11.5, 11.5, 25.5, 11.5], [25.5, 4.5, 25.5, 13.5],
  [6.5, -13.5, 10.5, -13.5], [22.5, -19.5, 22.5, -28.5], [22.5, -28.5, 26.5, -28.5], [19.5, -26.5, 22.5, -26.5],
  [-12.5, 7.5, -12.5, 10.5], [4.5, 5.5, 4.5, 15.5],
  [19.5, 11.5, 19.5, 9.5]];   // the lane from the Port Road north to Community Planners
export const EDGE = { x0: -48, z0: -39, x1: 41, z1: 31 };                 // the squares that the owner's drawing shows
const wob = (x, z) => Math.sin(x * 0.63 + z * 0.31) * 0.05 + Math.sin(z * 0.87 - x * 0.41) * 0.05;
const ell = (t, x, z) => ((x - t.c[0]) / t.r[0]) ** 2 + ((z - t.c[1]) / t.r[1]) ** 2 + wob(x, z);
const eco = TOWNS[0], small = TOWNS.filter((t) => t.small), big = TOWNS.filter((t) => !t.small && t.id !== 'eco' && t.id !== 'roads');
// the town that owns the middle (x, z) of a square, as the owner's map works it out. City Streets is not found here: its plot comes from its own layout
export const owner = (x, z) => { if (ell(eco, x, z) < 1) return eco; for (const t of small) if (ell(t, x, z) < 1) return t; let m = 1, o = null; for (const t of big) { const v = ell(t, x, z); if (v < m) { m = v; o = t; } } return o; };
const roadSet = new Set(), neck = new Set();
for (const [x1, z1, x2, z2] of ROADS) { const n = Math.round(Math.abs(x2 - x1) + Math.abs(z2 - z1)); for (let i = 0; i <= n; i++) { const x = Math.floor(x1 + (x2 - x1) * i / n), z = Math.floor(z1 + (z2 - z1) * i / n); roadSet.add(x + ',' + z); for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) neck.add((x + a) + ',' + (z + b)); } }
export const isRoad = (ix, iz) => roadSet.has(ix + ',' + iz);
const riverX = (z) => -3.2 + Math.sin(z * 0.33) * 2.2;
const seaLine = (x) => (x < -16 ? 99 : x < 16 ? 23.5 : Math.max(2, 23.5 - (x - 16) * 1.05));
const rnd = (x, z) => { const v = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return v - Math.floor(v); };
// what one square of the map is: { kind: 'land' | 'road' | 'bridge' | 'river' | 'sea' | 'bank' | null, town }
export function square(ix, iz) { const cx = ix + 0.5, cz = iz + 0.5, o = owner(cx, cz), road = isRoad(ix, iz), sea = cz > seaLine(cx);
  let kind = road ? 'road' : o ? 'land' : neck.has(ix + ',' + iz) ? 'bank' : sea ? 'sea' : null;
  const ecoRiver = cz > -4.5 && Math.abs(cx - riverX(cz)) < 1.1 && kind !== null && !(sea && !o), csRiver = (ix === 14 || ix === 15) && iz > 0 && iz < 24 && cz <= seaLine(cx) + 1;
  if (ecoRiver || csRiver) kind = road ? 'bridge' : 'river';
  return { kind, town: o, csRiver }; }

// ---- the colours ---------------------------------------------------------------------------------------------------------------------------
const PALE = '#d6e6ea', WATER = '#bfe3f2', SEA = ['#3f9fe0', '#4aa8e6'], ROAD = '#5b5d68', RIVER = '#58b4e6', BRIDGE = '#b98a55', NECK = '#b9dba0';

export function buildWorld(parent, o = {}) { const done = new Set(o.done || []), modelled = o.modelled || (() => null), clear = o.clear || [], g = group(parent, 0, 0, 0), streets = !!o.streets, cs = town('roads');
  const pale = (hex, k = 0.3) => mix(hex, PALE, k), isDone = (t) => t && done.has(t.id), inClear = (x, z, m = 0) => clear.some(([x1, z1, x2, z2]) => x > x1 - m && x < x2 + m && z > z1 - m && z < z2 + m);
  // ---- the squares: every square of land, road, river and sea is one box, and all of them are drawn in one go
  const tiles = [];
  for (let iz = EDGE.z0 - 6; iz < EDGE.z1 + 40; iz++) for (let ix = EDGE.x0 - 8; ix < EDGE.x1 + 60; ix++) { const x = wx(ix + 0.5), z = wz(iz + 0.5), mod = modelled(ix, iz), q = square(ix, iz), chk = (ix + iz) % 2 ? 1 : 0;
    if (mod === 'land') { tiles.push([x, -0.04, z, '#c3bba9']); continue; }
    if (mod === 'river') { tiles.push([x, -0.56, z, chk ? '#86b9d0' : '#7fb3cb']); continue; }
    const t = q.town, lit = isDone(t);
    // streets: true. A square that no town owns and that is not road, bridge, river or sea is City Streets' land when it lies inside City Streets' plot
    if (streets && !t && (q.kind === null || q.kind === 'bank') && ell(cs, ix + 0.5, iz + 0.5) < 1) { const on = isDone(cs), base = on ? cs.lit : pale(cs.t); tiles.push([x, 0, z, chk ? base : mix(base, on ? '#2f8a3c' : '#8fa3ad', 0.07)]); continue; }
    if (q.kind === 'road') tiles.push([x, 0.1, z, lit ? ROAD : pale(ROAD, 0.3)]);
    else if (q.kind === 'bridge') tiles.push([x, 0.1, z, lit ? BRIDGE : pale(BRIDGE, 0.2)]);
    else if (q.kind === 'river') tiles.push([x, -0.56, z, q.csRiver ? (chk ? '#86b9d0' : '#7fb3cb') : lit ? (chk ? RIVER : '#4fabdf') : pale(RIVER, 0.3)]);
    else if (q.kind === 'land') { const base = lit ? (t.lit || t.t) : pale(t.t); tiles.push([x, 0, z, chk ? base : mix(base, lit ? '#2f8a3c' : '#8fa3ad', 0.07)]); }
    else if (q.kind === 'bank') tiles.push([x, 0, z, pale(NECK, chk ? 0.3 : 0.36)]);
    else if (q.kind === 'sea') tiles.push([x, -0.9, z, SEA[chk]]);
    else if ((ix === 13 || ix === 16) && iz > 0 && iz < 22 && iz + 0.5 <= seaLine(ix + 0.5)) tiles.push([x, 0, z, pale(NECK, 0.34)]);   // a narrow bank, so that the river of City Streets reads as a river on its way to the sea
  }
  { const geo = new THREE.BoxGeometry(SQ, 1.8, SQ), mesh = new THREE.InstancedMesh(geo, new THREE.MeshLambertMaterial({ color: '#ffffff' }), tiles.length), m4 = new THREE.Matrix4(), col = new THREE.Color();
    tiles.forEach(([x, top, z, hex], i) => { m4.makeTranslation(x, top - 0.9, z); mesh.setMatrixAt(i, m4); mesh.setColorAt(i, col.set(hex)); }); mesh.receiveShadow = true; mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; mesh.frustumCulled = false; g.add(mesh); }
  // the pale water all round, with the faint lines of the map's squares
  { const c = document.createElement('canvas'); c.width = c.height = 64; const k = c.getContext('2d'); k.fillStyle = WATER; k.fillRect(0, 0, 64, 64); k.fillStyle = '#b3dbec'; k.fillRect(0, 0, 64, 2); k.fillRect(0, 0, 2, 64);
    const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(400, 400); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(2400, 2400), new THREE.MeshLambertMaterial({ map: t })); sea.rotation.x = -Math.PI / 2; sea.position.set(wx(0), -1.15, wz(0)); sea.receiveShadow = true; g.add(sea); }

  // ---- one landmark for each town, large enough to be read from the height of the map -----------------------------------------------------
  // A town that is not finished has a pale landmark. p(colour) gives the colour to use
  const marks = {};
  for (const t of TOWNS) { if ((t.id === 'roads' && !streets) || t.id === 'eco') continue; const lit = isDone(t), p = (hex) => (lit ? hex : mix(hex, '#eef2f2', 0.38)), q = group(g, wx(t.c[0]), 0, wz(t.c[1])); marks[t.id] = q; LANDMARK[t.id](q, p, t); tag(q, 'structure'); }

  // ---- the finished town of this map, Eco Town: homes with stepped roofs and solar tiles, trees, and wind turbines that turn ------------------
  const spin = [];
  if (done.has('eco')) { let n = 0;
    for (let iz = -12; iz < 12; iz++) for (let ix = -16; ix < 16; ix++) { const q = square(ix, iz); if (q.kind !== 'land' || q.town !== eco) continue; const x = wx(ix + 0.5), z = wz(iz + 0.5), h = hash(ix * 3.1 + 7, iz * 5.3 + 2);
      const nearRoad = isRoad(ix - 1, iz) || isRoad(ix + 1, iz) || isRoad(ix, iz - 1) || isRoad(ix, iz + 1);
      if (inClear(x, z, 3)) continue;
      if (h < (nearRoad ? 0.42 : 0.2)) ecoHome(g, x + (hash(ix, iz) - 0.5) * 0.8, z + (hash(iz, ix) - 0.5) * 0.8, n++);
      else if (h < 0.62) { ecoTree(g, x + (hash(ix, iz * 2) - 0.5) * 2.6, z + (hash(iz, ix * 2) - 0.5) * 2.6, 1 + hash(ix * 2, iz) * 0.7, n++); if (h < 0.5) ecoTree(g, x + 1.6, z - 1.7, 0.8 + hash(iz, ix) * 0.4, n++); }
      else if (h < 0.68) for (let k = 0; k < 3; k++) B(g, x, z - 1.6 + k * 1.6, 4.4, 1.0, 0, 0.35, ['#e0503a', '#ffd257', '#f3a0c0', '#8a5fc2'][(n + k) % 4], { tex: 'leaf' }); }
    for (const [mx, mz, k] of [[-9.5, -5.5, 1], [-11.5, -2.5, 0.85], [-8, 6.5, 0.9]]) spin.push(turbine(g, wx(mx), wz(mz), k)); }
  return { group: g, marks, spin, tick(t) { for (const s of spin) s.rotation.z = t * 1.3 + s.userData.ph; },
    labelAt: (t) => [wx(t.c[0]), 0, wz(t.c[1])] }; }

// ---- the pieces ------------------------------------------------------------------------------------------------------------------------------
const WALLS = ['#f6ecd6', '#f3e3c6', '#ecd7ae', '#f7e7c4'], TILES = ['#d26a45', '#c9573d', '#e08a4a', '#b9553a'];
// an Eco Town home: cream walls, a stepped tiled roof and solar tiles that catch the light
export function ecoHome(p, x, z, i = 0, o = {}) { const g = group(p, x, 0, z), w = o.w || 4.5, d = o.d || 4.5, h = o.h || (3.2 + (i % 3 === 1 ? 2.8 : 0)), wall = o.wall || WALLS[i % 4], roof = o.roof || (i % 5 === 3 ? '#5aa85c' : TILES[i % 4]); g.rotation.y = o.turn || 0;
  B(g, 0, 0, w, d, 0, h, wall); texBox(g, 0, 0, w + 0.7, d + 0.7, h, 0.7, tileMat('tile', roof), 1.6, 1.6); texBox(g, 0, 0, w - 1.1, d - 1.1, h + 0.7, 0.7, tileMat('tile', mix(roof, '#000000', 0.1)), 1.6, 1.6); texBox(g, 0, 0, w - 2.8, d - 2.8, h + 1.4, 0.6, tileMat('tile', roof), 1.6, 1.6);
  blk(g, (w - 0.2) / 2 - 0.5, 0, 0.7, d - 1.4, h + 0.7, 0.09, '#27407a', { shadow: false, mat: SOLAR }); blk(g, -(w - 0.2) / 2 + 0.5, 0, 0.7, d - 1.4, h + 0.7, 0.09, '#27407a', { shadow: false, mat: SOLAR });
  B(g, 0.9, d / 2 + 0.03, 0.9, 0.08, 0, 1.7, ['#3f78b5', '#2e9b5a', '#e0503a', '#8a5fc2'][i % 4]); tag(g, 'building'); for (let f = 0; f * 2.8 + 2.4 <= h + 0.1; f++) { B(g, -0.9, d / 2 + 0.03, 1.1, 0.08, f * 2.8 + 1.0, 1.1, '#bfe6ff'); B(g, w / 2 + 0.03, 0, 0.08, 1.4, f * 2.8 + 1.0, 1.1, '#bfe6ff'); B(g, -w / 2 - 0.03, 0, 0.08, 1.4, f * 2.8 + 1.0, 1.1, '#bfe6ff'); if (f) B(g, 0.9, d / 2 + 0.03, 1.1, 0.08, f * 2.8 + 1.0, 1.1, '#bfe6ff'); }
  return g; }
const SOLAR = new THREE.MeshLambertMaterial({ color: '#2c4c94', emissive: '#16306a', emissiveIntensity: 0.5 });
const LEAVES = ['#58b24a', '#47a03f', '#7cc65c', '#6fbf4f', '#8fd46a'];
export function ecoTree(p, x, z, k = 1, i = 0) { const t = group(p, x, 0, z), c = LEAVES[Math.floor(hash(x + i, z) * 5)]; B(t, 0, 0, 0.5 * k, 0.5 * k, 0, 2.2 * k, '#7a5230', { tex: 'bark', raw: true }); B(t, 0, 0, 2.7 * k, 2.7 * k, 1.9 * k, 2.1 * k, c, { tex: 'leaf', raw: true }); B(t, 0.2 * k, -0.1 * k, 1.8 * k, 1.8 * k, 4 * k, 1.2 * k, c, { tex: 'leaf', raw: true }); return tag(t, 'tree'); }
// a wind turbine. It gives back the part that turns
export function turbine(p, x, z, k = 1, hex = '#fbfbf6') { const t = group(p, x, 0, z); B(t, 0, 0, 1.3 * k, 1.3 * k, 0, 22 * k, hex); B(t, 0, 0, 2.2 * k, 2.2 * k, 0, 1.2 * k, mix(hex, '#8a8f98', 0.4)); B(t, 0, 0.4 * k, 1.6 * k, 2.6 * k, 21.6 * k, 1.5 * k, hex);
  const hub = group(t, 0, 22.3 * k, 1.9 * k); B(hub, 0, 0, 1.1 * k, 0.7 * k, -0.55 * k, 1.1 * k, mix(hex, '#8a8f98', 0.3)); for (let b = 0; b < 3; b++) { const a = group(hub, 0, 0, 0); a.rotation.z = b * Math.PI * 2 / 3; B(a, 0, 0.1 * k, 0.9 * k, 0.22 * k, 0.4 * k, 9.5 * k, hex); } hub.userData.ph = hash(x, z) * 6; tag(t, 'turbine', { turns: hub, axis: 'z' }); return hub; }

// One landmark for each of the other towns. Each is built round the middle of its plot from plain blocks. p(colour) makes the colour pale when the town is not finished
const steps = (q, x, z, w, d, y, n, dh, hexes, shrink = 0.72) => { for (let i = 0; i < n; i++) { const k = shrink ** i; B(q, x, z, w * k, d * k, y + i * dh, dh, hexes[i % hexes.length]); } };
const LANDMARK = {
  // City Streets (only with streets: true): the clock tower with a teal band (the clock is digital, so no face with hands is drawn), a stepped roof, a main street
  // running east to west past the tower's foot with a green strip along it, six shops in two rows with awnings on the street side, a red bus and eight trees.
  // The plan (BACKLOG-4-6-SHARED-PLAN.md, 2.2) gives every size; it does not give the shops' distance from the street, so the north row stands with its front
  // 0.5 units back from the street's north edge and the south row with its front just behind the green strip. Nothing is yellow
  roads(q, p) { B(q, 0, 0, 5, 5, 0, 20, p('#f3e3c6')); B(q, 0, 0, 5.6, 5.6, 14, 3, p('#16a3a3')); steps(q, 0, 0, 6.4, 6.4, 20, 3, 1.6, [p('#c9573d'), p('#b9553a')], 0.7);
    B(q, 0, 7, 44, 5, 0, 0.12, p('#5b5d68')); B(q, 0, 10.4, 44, 1.6, 0, 0.3, p('#58b24a'));
    const AWN = ['#e0503a', '#3f78b5', '#2e9b5a'];
    [[-16, -1], [-6, -1], [8, -1], [18, -1], [-12, 1], [14, 1]].forEach(([x, side], i) => { const z = side < 0 ? 1 : 15; B(q, x, z, 7, 6, 0, i % 2 ? 9 : 6, p(WALLS[i % 4])); B(q, x, z - side * 3.5, 7, 1, 3.2, 0.5, p(AWN[i % 3])); });
    const bus = group(q, -8, 0, 7); B(bus, 0, 0, 6, 2.4, 0.3, 2.6, p('#e0503a')); B(bus, 0, 0, 6.1, 2.5, 1.7, 0.6, p('#dff1f7')); q.userData.bus = bus;
    for (let i = 0; i < 8; i++) ecoTree(q, -21 + i * 6, 10.4, 1, i); },
  // Community Planners: the Old Bus in faded teal with a cream roof, the Planning Hut on its deck with a flag, and four tall poles with coloured cloth between them.
  // Nothing is taller than Eco Town's wind turbines, and nothing is yellow
  plan(q, p) { const X = -11, Z = 8.4; B(q, X, Z, 17, 5.6, 1.1, 5, p('#7fa9a5')); B(q, X, Z, 17.2, 5.8, 3.4, 1.7, p('#dff1f7')); for (let i = 0; i < 6; i++) B(q, X - 7.4 + i * 3, Z + 2.95, 0.6, 0.2, 3.4, 1.7, p('#7fa9a5'), { shadow: false }); B(q, X, Z, 17.6, 6.2, 6.1, 0.9, p('#f3e6cd')); for (const x of [X - 5.5, X + 5.5]) B(q, x, Z, 2.6, 6, 0, 2.2, p('#3a3f4c'));
    B(q, 11.5, -6, 14, 11, 0, 1.8, p('#c8945a'), { tex: 'board' }); B(q, 11.5, -7.5, 9, 6.5, 1.8, 5.4, p('#d8b184')); B(q, 11.5, -4.2, 2.2, 0.2, 1.8, 3.8, p('#1f9a96'), { shadow: false }); steps(q, 11.5, -7.5, 10.4, 7.8, 7.2, 3, 1.1, [p('#c9573d'), p('#b9553a')], 0.72); B(q, 17, -2, 0.5, 0.5, 1.8, 13, p('#96653a')); B(q, 19, -2, 4, 0.3, 12, 2.6, p('#1f9a96'));
    for (const [x, z] of [[-14, -11], [-5, -11], [-14, -2], [-5, -2]]) B(q, x, z, 0.8, 0.8, 0, 15, p('#96653a')); ['#d9694a', '#f0c9a0', '#8a5fc2'].forEach((c, i) => { const y = 1.4 + i * 4.6; for (const z of [-11, -2]) B(q, -9.5, z, 8.2, 0.3, y, 3.4, p(c)); for (const x of [-14, -5]) B(q, x, -6.5, 0.3, 8.2, y, 3.4, p(c)); }); },
  // Sky Routes: a control tower beside a landing pad, with two delivery drones in the air
  sky(q, p) { B(q, -8, 4, 5, 5, 0, 20, p('#e9eef5')); B(q, -8, 4, 8.5, 8.5, 20, 3.4, p('#6f8fc0')); B(q, -8, 4, 6, 6, 23.4, 1, p('#e9eef5')); B(q, 12, 2, 18, 18, 0, 0.6, p('#8fa3c0')); B(q, 12, 2, 13, 13, 0.6, 0.15, p('#ffd257'));
    for (const [x, z, y] of [[4, -10, 17], [18, 10, 12]]) { B(q, x, z, 3.2, 3.2, y, 1.3, p('#e0503a')); B(q, x, z, 7.5, 0.7, y + 1.3, 0.3, p('#2b3a55')); B(q, x, z, 0.7, 7.5, y + 1.3, 0.3, p('#2b3a55')); B(q, x, z, 2.2, 2.2, y - 1.8, 1.8, p('#c98a5a')); } },
  // Robot Farm: a barn, a silo and long rows of crops
  robot(q, p) { B(q, 0, -6, 16, 11, 0, 8, p('#c9573d')); steps(q, 0, -6, 17, 12, 8, 3, 1.6, [p('#f3e3c6'), p('#e9d2a6')], 0.7); B(q, 12, -6, 6, 6, 0, 15, p('#cfd6dc')); B(q, 12, -6, 4.4, 4.4, 15, 1.6, p('#aab3bd'));
    for (let i = 0; i < 6; i++) B(q, 2, 6 + i * 4.2, 40, 2.2, 0, 0.9, p(i % 2 ? '#7cc65c' : '#e9c44a'), { tex: 'leaf' }); B(q, -14, 10, 3, 3, 0.9, 3.4, p('#16a3a3')); B(q, -14, 10, 2, 2, 4.3, 1.6, p('#e9eef5')); },
  // Wildlife Detective: tall trees along the river and a wooden hide on legs
  wild(q, p, t) { for (let iz = -7; iz < 7; iz++) for (let ix = -12; ix < 12; ix++) { const mx = Math.floor(t.c[0]) + ix, mz = Math.floor(t.c[1]) + iz, s = square(mx, mz); if (s.kind !== 'land' || s.town !== t || rnd(mx, mz) <= 0.72) continue; const k = 1.5 + rnd(mz, mx) * 1.1, x = (mx + 0.5 - t.c[0]) * SQ, z = (mz + 0.5 - t.c[1]) * SQ;
      B(q, x, z, 0.9 * k, 0.9 * k, 0, 2 * k, p('#7a5230')); B(q, x, z, 3.6 * k, 3.6 * k, 1.8 * k, 2 * k, p('#2f8a3c'), { tex: 'leaf' }); B(q, x, z, 2.5 * k, 2.5 * k, 3.8 * k, 1.8 * k, p('#3a9a48'), { tex: 'leaf' }); B(q, x, z, 1.3 * k, 1.3 * k, 5.6 * k, 1.5 * k, p('#2f8a3c'), { tex: 'leaf' }); }
    for (const [a, b] of [[-2, -2], [2, -2], [-2, 2], [2, 2]]) B(q, 26 + a, -8 + b, 0.7, 0.7, 0, 8, p('#a9793f')); B(q, 26, -8, 7, 7, 8, 0.7, p('#c79a5a')); B(q, 26, -8, 6, 6, 8.7, 3, p('#a9793f')); B(q, 26, -8, 7.6, 7.6, 11.7, 0.9, p('#5aa85c')); },
  // Power City: wind turbines and a field of solar panels
  power(q, p) { for (const [x, z, k] of [[-14, -10, 1.2], [4, -18, 1.4], [18, -4, 1.1]]) turbine(q, x, z, k, p('#fbfbf6')); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { B(q, -12 + i * 8.5, 10 + j * 6.5, 7, 4.6, 0, 1.2, p('#8a93a6')); B(q, -12 + i * 8.5, 10 + j * 6.5, 6.4, 4, 1.2, 0.35, p('#2c4c94')); }
    B(q, 22, 16, 9, 9, 0, 7, p('#e9ad1c')); B(q, 22, 16, 5, 5, 7, 5, p('#f3e3c6')); },
  // Festival Frenzy: a striped big top with a flag
  fest(q, p) { steps(q, 0, 0, 17, 17, 0, 6, 2.5, [p('#e0304e'), p('#ffffff')], 0.8); B(q, 0, 0, 0.6, 0.6, 15, 6, p('#2b3a55')); B(q, 1.6, 0, 3.2, 0.3, 19, 1.9, p('#ffd257')); for (const s of [-1, 1]) B(q, s * 11, 9, 4, 4, 0, 3, p(s < 0 ? '#3f78b5' : '#ffd257')); },
  // Impossible Inventions: a workshop under a stepped dome, with a lamp on top
  inv(q, p) { B(q, 0, 0, 15, 13, 0, 6, p('#16a3a3')); steps(q, 0, 0, 13, 11, 6, 4, 2.2, [p('#e9eef5'), p('#a9dcd6')], 0.74); B(q, 0, 0, 2.6, 2.6, 14.8, 3, p('#ffd257')); B(q, -9, 6, 3, 3, 0, 9, p('#c98a5a')); B(q, -9, 6, 5, 5, 9, 1.2, p('#e0503a')); },
  // Operation Surprise: Florence's house, with a present as large as the house
  surp(q, p) { B(q, -4, 0, 10, 9, 0, 5.5, p('#f3e3c6')); steps(q, -4, 0, 11, 10, 5.5, 3, 1.5, [p('#8a5fc2'), p('#7a4fb0')], 0.7); B(q, 7, 3, 7, 7, 0, 6.5, p('#e0503a')); B(q, 7, 3, 7.3, 1.6, 0, 6.7, p('#ffd257')); B(q, 7, 3, 1.6, 7.3, 0, 6.7, p('#ffd257')); B(q, 7, 3, 3.6, 1.4, 6.7, 1.6, p('#ffd257')); },
  // Smart Port: two cranes over stacks of containers
  port(q, p) { const C = ['#f0b429', '#e0503a', '#3f78b5', '#2e9b5a', '#e9eef5']; for (let i = 0; i < 9; i++) for (let j = 0; j < 1 + (i * 7) % 3; j++) B(q, -22 + i * 5.6, 6 + ((i * 5) % 3) * 4.4, 4.8, 2.6, j * 2.5, 2.4, p(C[(i + j * 2) % 5]));
    for (const x of [-10, 14]) { for (const s of [-1, 1]) B(q, x + s * 4, -8, 1.3, 1.3, 0, 19, p('#f0b429')); B(q, x, -8, 10, 1.6, 19, 1.6, p('#f0b429')); B(q, x, -1, 1.6, 22, 20.6, 1.6, p('#e0962a')); B(q, x, 6, 0.4, 0.4, 13, 7.6, p('#2b3a55')); B(q, x, 6, 4.8, 2.6, 10.6, 2.4, p('#3f78b5')); } },
  // Rescue Crew: a red station with a look-out tower and a landing pad
  resc(q, p) { B(q, -3, 0, 15, 10, 0, 6.5, p('#e0503a')); B(q, -3, 0, 15.6, 10.6, 6.5, 0.8, p('#f3e3c6')); for (let i = 0; i < 3; i++) B(q, -8 + i * 4.6, 5.05, 3.4, 0.1, 0, 4.4, p('#f3e3c6')); B(q, 7.5, -2, 4.5, 4.5, 0, 15, p('#f3e3c6')); B(q, 7.5, -2, 6, 6, 15, 2.6, p('#e0503a')); B(q, 6, 9, 8, 8, 0, 0.5, p('#ffd257')); },
  // Rocket Base: a white rocket beside its tower
  rock(q, p) { B(q, 0, 0, 16, 16, 0, 1.4, p('#aab3bd')); B(q, 0, 0, 6.5, 6.5, 1.4, 24, p('#ffffff')); B(q, 0, 0, 6.7, 6.7, 14, 2.2, p('#e0503a')); steps(q, 0, 0, 6.5, 6.5, 25.4, 3, 2.6, [p('#e0503a'), p('#c9452f')], 0.66); for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) B(q, a * 4.4, b * 4.4, a ? 2.6 : 1.4, b ? 2.6 : 1.4, 1.4, 7, p('#e0503a'));
    B(q, 9, -3, 2.4, 2.4, 1.4, 27, p('#6f7a8c')); for (let i = 0; i < 3; i++) B(q, 6, -3, 4.4, 1.2, 8 + i * 8, 0.8, p('#6f7a8c')); },
};
