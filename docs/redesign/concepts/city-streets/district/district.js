// The one shared district of City Streets, built from the level kit's blocks at one fixed scale. Every part of the game uses this town,
// and no part builds its own. The layout comes from layout.js, which is a copy of the town map in ../map/index.html.
//
//   buildDistrict(parent, options) builds the town inside `parent` (a THREE.Scene or a group) and gives back what a part needs.
//   districtLook(options) gives the sky, haze and light for the same options, in the form that the kit's newScene(half, look) takes.
//
// This module is thin on purpose. It makes no people, no traffic, no activity and no camera, and it does not make the scene or its lights.
// East is +x and south is +z. One square of the map is SQUARE world units, and the middle of the crossroads is at (0, 0).
// README.md in this folder says how a part uses it.
import { B, M, group, blk, place, texBox, tileMat, wallMat, hash, THREE } from '../../level-kit/blocks.js';
import { COLS, ROWS, GRID, BLOCKS, ROADS, STOPS, CROSSINGS, TOWER, PLACES, PLOT, inPlot, kindAt } from './layout.js';

export const SQUARE = 6;           // world units for one square of the map. A person from the kit is about 2 units tall, a floor is 3 units, and a traffic lane is 3 units wide
export const FLOOR = 3;
const S = SQUARE, X = (c) => (c - 13) * S, Z = (r) => (r - 11) * S;
// the middle of a square as a world position, and back again. Parts of a square are allowed, for example toWorld(12.5, 11)
export const toWorld = (c, r, y = 0) => ({ x: X(c), y, z: Z(r) });
export const toSquare = (x, z) => ({ c: Math.round(x / S + 13), r: Math.round(z / S + 11) });
const box = ([c1, r1, c2, r2]) => ({ x: X((c1 + c2) / 2), z: Z((r1 + r2) / 2), w: (c2 - c1 + 1) * S, d: (r2 - r1 + 1) * S, x1: X(c1) - S / 2, x2: X(c2) + S / 2, z1: Z(r1) - S / 2, z2: Z(r2) + S / 2 });
const clamp = (v) => Math.max(0, Math.min(1, v)), ca = new THREE.Color(), cb = new THREE.Color();
const mix = (a, b, t) => '#' + ca.set(a).lerp(cb.set(b), clamp(t)).getHexString();

// ---- the look: sky, haze and light ------------------------------------------------------------------------------------------------------
// better: 0 is car town (sand sky, warm haze) and 1 is the improved district (clear air). night: 0 is day and 1 is night.
// view: 'high' for a camera far above the town and 'street' for a camera among the people; the haze is much thinner from far above, so that the town can still be read.
// The answer can be handed straight to the kit: newScene(half, districtLook({ better, view })). `sun` is measured from the place the camera looks at.
const SAND = ['#b9b09c', '#c6bba4', '#d3c7ae'], CLEAR = ['#3f93e0', '#9fd0f2', '#ffe9c6'], DARK = ['#0c1232', '#1c2658', '#3c4682'];
export function districtLook({ better = 0, night = 0, view = 'street' } = {}) {
  const b = clamp(better), n = clamp(night), sky = SAND.map((c, i) => mix(mix(c, CLEAR[i], b), DARK[i], n)), lerp = (a, z) => a + (z - a) * b, dim = (v, to) => v + (to - v) * n;
  return {
    skies: [sky, sky, sky], sky,
    haze: dim(view === 'high' ? lerp(0.0029, 0.0011) : lerp(0.0098, 0.0048), view === 'high' ? 0.0016 : 0.006),
    sun: [-40, 70, 52], sunColour: mix(mix('#ffe2b4', '#ffe9c8', b), '#8fa4e8', n), sunPower: dim(lerp(2.8, 3.3), 0.55),
    skyLight: mix('#e2ecff', '#6a7cc8', n), groundLight: mix('#e0c090', '#2c3260', n), lightPower: dim(lerp(1.3, 1.45), 0.5),
    bloom: dim(0.45, 0.85), better: b, night: n,
  };
}

// ---- the town -----------------------------------------------------------------------------------------------------------------------------
// options: better (0 to 1), night (0 to 1), hour and minute (the time on the clock tower), stops (false leaves out the markers of the possible bus stops),
// crossStreet (false leaves the wide stretch of Cross Street between the bridge and the clock tower as bare ground, for a part that lays its own street there),
// lampLights (how many street lamps cast real light at night; the others only glow)
export function buildDistrict(parent, options = {}) {
  const better = clamp(options.better ?? 0), night = clamp(options.night ?? 0), lit = night > 0.5, g = new THREE.Group(); g.name = 'district'; parent.add(g);
  const b = (p, x, z, w, d, y, h, hex, o = {}) => B(p, x, z, w, d, y, h, hex, { raw: true, ...o });
  const flat = (hex) => new THREE.MeshBasicMaterial({ color: hex }), glow = (hex, k = 2) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) });
  const mark = (p, x, z, w, d, y = 0.1, hex = '#f1efe8') => blk(p, x, z, w, d, y, 0.03, hex, { shadow: false, mat: M(hex, { raw: true }) });   // paint on a road
  const up = (t) => mix(...t, better);
  // the colours, each as [car town, improved district]
  const C = {
    lot: up(['#c3bba9', '#d9d0bc']), pave: up(['#d2ccbd', '#f0e2c6']), pave2: up(['#dad3c1', '#f6ead2']), road: up(['#585b66', '#5f6676']), kerb: up(['#bdb5a4', '#d8cfbd']),
    open: up(['#b7b095', '#86cc62']), bank: up(['#9db57c', '#7fcf62']), park: up(['#8fbf6a', '#7fd65c']), rise: up(['#a3b47e', '#9ad36e']), outer: up(['#aeb08c', '#a9d683']), eco: up(['#9cc27a', '#95d474']),
    water: up(['#6aa3c2', '#4aa8dc']), water2: up(['#86b9d0', '#66bfe8']), roof: up(['#b9604a', '#d26a45']), roof2: up(['#a4523f', '#b9553a']), cream: up(['#ddd3bf', '#f3e3c6']), stone: up(['#bdb09a', '#d8cbb4']),
    glass: up(['#8fa9ab', '#58c8bd']), glass2: up(['#7c979c', '#3fae9f']), pane: lit ? '#ffd98a' : up(['#a9c3d6', '#bfe6ff']), dark: '#2f3a55', hill: up(['#9fae8a', '#7fbf78']), hedge: up(['#6f9a55', '#58b24a']),
  };
  const PAVE = tileMat('pave', C.pave), PAVE2 = tileMat('pave', C.pave2), ROOF = tileMat('tile', C.roof), ROOF2 = tileMat('tile', C.roof2), GLASS = tileMat('win', C.glass), GLASS2 = tileMat('win', C.glass2);
  const grassMat = (hex) => tileMat('grass', hex), PANE = lit ? glow('#ffd98a', 1.7) : M(C.pane, { raw: true });
  const paving = (p, x, z, w, d, y = 0, h = 0.25, mat = PAVE) => texBox(p, x, z, w, d, y, h, mat, 2.4, 2.4);
  const lawn = (p, x, z, w, d, hex, y = 0, h = 0.14) => texBox(p, x, z, w, d, y, h, grassMat(hex), 5, 5);
  // for the toys of ../alive (ALIVE-PLAN.md): T tags a thing built as one group, and `things` records a thing built as loose blocks. Neither changes a block or a colour
  const T = (o, kind, x = {}) => { o.userData.alive = { kind, ...x }; return o; }, things = [], thing = (kind, x, z, w, d, y0, y1, more = {}) => things.push({ kind, x, z, w, d, y0, y1, ...more });
  const LEAF = ['#58b24a', '#47a03f', '#7cc65c', '#6fbf4f', '#e9a23a'];
  const tree = (p, x, z, k = 1, y = 0, i = 0) => { const t = group(p, x, y, z), c = LEAF[Math.floor(hash(x + i, z) * 5)]; b(t, 0, 0, 0.5 * k, 0.5 * k, 0, 2.2 * k, '#7a5230', { tex: 'bark' }); b(t, 0, 0, 2.7 * k, 2.7 * k, 1.9 * k, 2.1 * k, c, { tex: 'leaf' }); b(t, 0.2 * k, -0.1 * k, 1.8 * k, 1.8 * k, 4 * k, 1.2 * k, c, { tex: 'leaf' }); return T(t, 'tree'); };
  // a tree that the improved district gains: each one has its own moment between car town and the improved district, so the town turns green little by little
  const newTree = (x, z, k = 1, y = 0) => { const at = 0.12 + hash(x, z * 1.7) * 0.6; if (better <= at) return null; return tree(g, x, z, k * (0.7 + 0.3 * clamp((better - at) / 0.25)), y); };

  // ---- the ground: the land outside the plot, the river, and each square of the plot -----------------------------------------------
  const river = box(PLACES.river.squares[0]);
  texBox(g, river.x1 - 260, 0, 520, 560, -1, 1, grassMat(C.eco), 6, 6);                    // the land west of the river, where Eco Town is
  texBox(g, river.x2 + 260, 0, 520, 560, -1, 1, grassMat(C.outer), 6, 6);                  // the land around the district
  b(g, river.x, 0, river.w, 560, -1.5, 0.9, C.water, { shadow: false }); b(g, river.x, 0, river.w - 2, 560, -0.6, 0.06, C.water2, { shadow: false });
  for (let z = -240; z < 240; z += 13) blk(g, river.x + (hash(z, 2) - 0.5) * 7, z, 3.2, 0.5, -0.54, 0.03, '#fff', { shadow: false, mat: flat(mix(C.water2, '#ffffff', 0.5)) });
  thing('water', river.x, 0, river.w, 560, -1.5, -0.5);
  const wide = options.crossStreet !== false;                                                // the wide stretch of Cross Street runs from the bridge (column 4) to the square before the clock tower (column 11)
  const inWide = (c, r) => c >= 4 && c <= 11 && (r === 10 || r === 12);
  const ground = (c, r) => { const k = GRID[r][c]; if (!inPlot(c, r) || k === 'river' || k === 'bridge' || k === 'rise' || k === 'hosp') return null;
    if (k === 'pave' || k === 'awn' || k === 'stop' || k === 'tower' || k === 'gate') return inWide(c, r) ? 'lot' : 'pave';
    if (k === 'grass' || k === 'grass2') return c <= 4 ? 'bank' : 'open'; if (k === 'park' || k === 'tree' || k === 'band' || k === 'pond') return 'park'; return 'lot'; };
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const k = ground(c, r); if (!k) continue; let e = c; while (e + 1 < COLS && ground(e + 1, r) === k) e++;   // squares of one kind in a row are laid as one piece
    const q = box([c, r, e, r]); b(g, q.x, q.z, q.w, q.d, 0, 0.06, C.lot);
    if (k === 'pave') paving(g, q.x, q.z, q.w, q.d); else if (k === 'park') lawn(g, q.x, q.z, q.w, q.d, C.park, 0, 0.16); else if (k === 'open') lawn(g, q.x, q.z, q.w, q.d, C.open, 0, 0.1); else if (k === 'bank') lawn(g, q.x, q.z, q.w, q.d, C.bank, 0, 0.12);
    c = e; }
  // a few trees on the river bank, which is green even in car town, and more on the open ground as the district improves
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const k = ground(c, r), q = toWorld(c, r); if (k === 'bank' && hash(c * 3, r) < 0.4) tree(g, q.x - 0.6, q.z + (hash(c, r) - 0.5) * 2, 0.8 + hash(r, c) * 0.3, 0.1);
    if (k === 'open' && hash(c * 5, r * 3) < 0.45) newTree(q.x + (hash(c, r) - 0.5) * 2.4, q.z + (hash(r, c) - 0.5) * 2.4, 0.9 + hash(r, c * 2) * 0.4, 0.08); }
  // far hills, and a little of Eco Town across the river
  for (let k = 0; k < 16; k++) { const a = -0.5 + k / 15 * 4.2, x = Math.sin(a) * 250 + 20, z = -Math.cos(a) * 230, h = 12 + hash(k, 5) * 16; b(g, x, z, 80, 60, 0, h, C.hill, { shadow: false }); b(g, x + 8, z - 4, 46, 36, h, 6, mix(C.hill, '#ffffff', 0.12), { shadow: false }); thing('structure', x, z, 80, 60, 0, h + 6); }
  for (let k = 0; k < 7; k++) { const x = river.x1 - 12 - (k % 2) * 10, z = -46 + k * 15 + (k > 2 ? 10 : 0), p = T(group(g, x, 0, z), 'building'); b(p, 0, 0, 5, 5, 0, 3.4, '#f3e3c6'); texBox(p, 0, 0, 5.6, 5.6, 3.4, 0.7, tileMat('tile', '#d26a45'), 1.6, 1.6); texBox(p, 0, 0, 3.6, 3.6, 4.1, 0.7, tileMat('tile', '#b9553a'), 1.6, 1.6); tree(g, x + 5, z + 4, 1.1); tree(g, x - 6, z - 5, 1.3, 0, 3); }

  // ---- the streets ------------------------------------------------------------------------------------------------------------------------
  const cs = box(ROADS[0]), wideX1 = X(4) - S / 2, wideX2 = X(11) + S / 2, WIDE = 12, LANE = 3;
  for (const q of ROADS.slice(1).map(box)) b(g, q.x, q.z, q.w, q.d, 0, 0.1, C.road);
  b(g, (cs.x1 - 60 + river.x1) / 2, 0, river.x1 - cs.x1 + 60, S, 0, 0.1, C.road);          // the road from Eco Town
  b(g, (wideX2 + cs.x2) / 2, 0, cs.x2 - wideX2, S, 0, 0.1, C.road);                         // Cross Street from the clock tower to its east end: two lanes
  if (wide) { b(g, (wideX1 + wideX2) / 2, 0, wideX2 - wideX1, WIDE, 0, 0.1, C.road);       // Cross Street between the bridge and the clock tower: four lanes, with a narrow pavement on each side
    for (const s of [-1, 1]) { paving(g, (wideX1 + wideX2) / 2, s * 7.5, wideX2 - wideX1, 3); b(g, (wideX1 + wideX2) / 2, s * 6.08, wideX2 - wideX1, 0.16, 0.1, 0.17, C.kerb, { shadow: false }); }
    for (let x = wideX1 + 3; x < wideX2 - 2; x += 6) for (const z of [-3, 3]) mark(g, x, z, 2.6, 0.2);
    for (const z of [-0.2, 0.2]) mark(g, (wideX1 + wideX2) / 2, z, wideX2 - wideX1 - 2, 0.14); mark(g, wideX2 - 0.8, -3, 0.5, 5.6); mark(g, wideX1 + 0.8, 3, 0.5, 5.6); }
  for (let x = wideX2 + 9; x < cs.x2 - 2; x += 6) if (Math.abs(x) > 5) mark(g, x, 0, 2.6, 0.2);
  for (const [i, q] of ROADS.slice(1).map(box).entries()) { const along = q.w > q.d; for (let t = (along ? q.x1 : q.z1) + 3; t < (along ? q.x2 : q.z2) - 1; t += 6) { const x = along ? t : q.x, z = along ? q.z : t; if (Math.abs(z) < 8 && i === 0) continue; mark(g, x, z, along ? 2.4 : 0.18, along ? 0.18 : 2.4); } }
  // the three crossings: white bars across the street
  const crossings = CROSSINGS.map(([c, r]) => { const q = toWorld(c, r), northSouth = c === 13; for (let k = 0; k < 6; k++) mark(g, q.x + (northSouth ? -2.5 + k : 0), q.z + (northSouth ? 0 : -2.5 + k), northSouth ? 0.5 : 3.6, northSouth ? 3.6 : 0.5, 0.105, '#fffdf4'); return { c, r, x: q.x, z: q.z, northSouth }; });
  // the bridge that carries Cross Street over the river
  { const q = box(PLACES.bridge.squares[0]), p = T(group(g, q.x, 0, 0), 'structure'), L = q.w + 3; b(p, 0, 0, L, 9.6, -0.5, 0.6, mix('#b98a55', C.stone, 0.45)); b(p, 0, 0, L, S, 0.1, 0.02, C.road, { shadow: false }); for (const s of [-1, 1]) { paving(p, 0, s * 3.9, L, 1.8, 0.1, 0.18); b(p, 0, s * 4.75, L, 0.4, 0.95, 0.3, C.cream); for (let k = -3; k <= 3; k++) b(p, k * (L - 1) / 6, s * 4.75, 0.7, 0.7, 0.1, 1.5, mix('#b98a55', C.stone, 0.3)); }
    for (const x of [-3.2, 3.2]) b(p, x, 0, 1.4, 8.6, -1.5, 1.1, C.stone); }

  // ---- buildings ---------------------------------------------------------------------------------------------------------------------------
  // A tall plain block with rows of small windows, as in the car town picture. At night some of its windows are lit. As the district improves the walls turn fresher and some roofs turn green.
  const WALL = [['#b3a892', '#e2cfa8'], ['#a39a86', '#d9bd9c'], ['#c0b59e', '#e8d8b6'], ['#978e7c', '#cdd5bd'], ['#aca595', '#e0c8ae']].map(up), WINDOW = up(['#6681b4', '#7fa8d8']);
  const winMats = WALL.map((wall, i) => { const draw = (night_) => { const c = document.createElement('canvas'); c.width = 128; c.height = 192; const x = c.getContext('2d'); x.fillStyle = night_ ? '#000' : wall; x.fillRect(0, 0, 128, 192);
      for (let a = 0; a < 4; a++) for (let f = 0; f < 4; f++) { const on = hash(a * 3 + i, f * 7 + i) < 0.42; if (night_) { if (on) { x.fillStyle = '#ffcf7a'; x.fillRect(a * 32 + 9, f * 48 + 11, 14, 24); } continue; }
        x.fillStyle = lit ? (on ? '#ffd98a' : '#3d4a70') : mix(WINDOW, '#ffffff', hash(a + i, f) * 0.14); x.fillRect(a * 32 + 9, f * 48 + 11, 14, 24); if (!lit) { x.fillStyle = 'rgba(255,255,255,0.28)'; x.fillRect(a * 32 + 9, f * 48 + 11, 14, 4); } }
      const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; };
    const m = new THREE.MeshLambertMaterial({ map: draw(false) }); if (lit) { m.emissiveMap = draw(true); m.emissive.set('#ffffff'); m.emissiveIntensity = 1.1 * night; } return m; });
  let bn = 0; const blocks = [];
  function tall(x, z, w, d, y, h, y0 = y) { thing('building', x, z, w + 0.4, d + 0.4, y0, y + h + 2, { amp: 1 / 3 }); const i = bn++, wall = WALL[i % 5], green = hash(i, 31) < better * 0.8; texBox(g, x, z, w, d, y, h, winMats[i % 5], 8, 12);
    if (green) { lawn(g, x, z, w + 0.3, d + 0.3, C.park, y + h, 0.5); b(g, x - w * 0.2, z + d * 0.12, w * 0.3, d * 0.3, y + h + 0.5, 1.1, '#58b24a', { tex: 'leaf' }); } else b(g, x, z, w + 0.3, d + 0.3, y + h, 0.5, mix(wall, '#000000', 0.06));
    b(g, x + w * 0.2, z - d * 0.15, Math.min(3.4, w * 0.4), Math.min(3.4, d * 0.4), y + h + 0.5, 1.4, mix(wall, '#000000', 0.22)); blocks.push({ x, z, w, d, top: y + h + 0.5 }); }
  const LOWER = [2, 4];   // the blocks that stand just south of the school and of the shuttle depot have four or five floors, not six to ten, so that a camera high in the south can still find those two places
  const pieces = (n) => { const a = []; while (n > 2) { a.push(2); n -= 2; } a.push(n); return a; };
  for (const [bi, q] of BLOCKS.entries()) { if (bi === 0) continue;                      // the first block stands over the northern shops and is built with them, below
    const [c1, r1, c2, r2] = q; let c = c1; for (const nc of pieces(c2 - c1 + 1)) { let r = r1; for (const nr of pieces(r2 - r1 + 1)) { const k = box([c, r, c + nc - 1, r + nr - 1]), floors = LOWER.includes(bi) ? 4 + Math.floor(hash(c * 7 + bi, r * 3) * 2) : 6 + Math.floor(hash(c * 7 + bi, r * 3) * 5); tall(k.x, k.z, k.w - 0.9, k.d - 0.9, 0, floors * FLOOR); r += nr; } c += nc; } }

  // The shops on both sides of Cross Street, with their awnings over the pavement. Tall blocks rise above them (the owner's first adjustment to the car town look).
  // The blocks over the southern shops are kept lower, so that a camera high in the south can still see the street.
  const SHOPWALL = ['#f6d9a8', '#f3c2b0', '#cfe3c2', '#f7e7b4', '#c9dcf0', '#f2d0a0', '#e9c7d6'].map((c) => mix(mix(c, '#c4bba6', 0.5), c, better)), AWNING = ['#e0503a', '#3f78b5', '#2e9b5a', '#e9ad1c', '#8a5fc2', '#d2553a', '#16a3a3'].map((c) => mix(mix(c, '#a89a8a', 0.3), c, better)), STRIPE = up(['#e6dfcf', '#fffdf4']);
  const shops = [];
  for (const side of [-1, 1]) { const row = side < 0 ? 9 : 13, zc = Z(row), front = zc - side * (S / 2);                                    // side -1 is the northern row, whose fronts face south
    for (let k = 0; k < 7; k++) { const x = X(5 + k), p = T(group(g, x, 0, zc), 'shop'), f = -side * (S / 2 + 0.02), col = (k * 3 + (side > 0 ? 2 : 0)) % 7;
      b(p, 0, 0, 5.9, S, 0, 4.2, SHOPWALL[col]); blk(p, -0.9, f, 3.3, 0.12, 0.7, 2.0, '#fff', { shadow: false, mat: PANE }); b(p, 2.0, f, 1.2, 0.12, 0.25, 2.5, AWNING[col]); b(p, 0, f, 5.9, 0.16, 3.35, 0.85, mix(AWNING[col], '#ffffff', 0.25));
      for (let j = 0; j < 6; j++) b(p, -2.45 + j * 0.98, -side * (S / 2 + 0.9), 0.98, 1.8, 2.95, 0.22, j % 2 ? STRIPE : AWNING[col]); b(p, 0, -side * (S / 2 + 1.8), 5.88, 0.1, 2.6, 0.45, AWNING[col]);
      shops.push({ side: side < 0 ? 'north' : 'south', x, z: front, c: 5 + k, r: row }); }
    for (const [k, [c1, c2]] of [[5, 6], [7, 8], [9, 10], [11, 11]].entries()) { const q = box([c1, row, c2, row]);
      if (side < 0) { const h = [18, 24, 15, 21][k]; tall(q.x, zc - S / 2 - 0.2, q.w - 0.5, S * 2 - 0.9, 4.2, h, 0); b(g, q.x, Z(8), q.w - 0.5, S - 0.5, 0, 4.2, WALL[(k + 1) % 5]); }
      else tall(q.x, zc + 0.2, q.w - 0.5, S - 0.9, 4.2, [6, 9, 6, 9][k]); } }

  // The clock tower on the north-west corner of the crossroads. It has a clock on each of its four sides, and setClock changes the time on all of them.
  // the clock is digital: one small drawing of the time, shown on all four sides and lit so that it reads by day and by night
  const digitCanvas = document.createElement('canvas'); digitCanvas.width = 256; digitCanvas.height = 176; const digitTex = new THREE.CanvasTexture(digitCanvas); digitTex.colorSpace = THREE.SRGBColorSpace; const digitMat = new THREE.MeshBasicMaterial({ map: digitTex, toneMapped: false });
  const tw = toWorld(...TOWER), TOWER_TOP = 31.4, CLOCK_Y = 21.6;
  { const t = T(group(g, tw.x, 0, tw.z), 'clock', { amp: 1 / 2 }), brick = wallMat('brick'); paving(g, tw.x, tw.z, S, S, 0, 0.3, PAVE2); b(t, 0, 0, 5.2, 5.2, 0.3, 0.9, C.stone); texBox(t, 0, 0, 4.4, 4.4, 1.2, 16.3, brick, 2.2, 0.9); b(t, 0, 2.22, 1.5, 0.2, 1.2, 2.7, '#3f78b5');
    for (const y of [6.5, 11.5]) b(t, 0, 0, 4.7, 4.7, y, 0.3, C.cream); b(t, 0, 0, 7.4, 7.4, 17.5, 0.5, C.cream); texBox(t, 0, 0, 6.2, 6.2, 18, 7.4, brick, 2.2, 0.9); b(t, 0, 0, 6.9, 6.9, 25.4, 0.4, C.cream);
    for (let k = 0; k < 4; k++) { const f = group(t, Math.sin(k * Math.PI / 2) * 3.12, CLOCK_Y, Math.cos(k * Math.PI / 2) * 3.12), r = 2.5; f.rotation.y = k * Math.PI / 2;
      blk(f, 0, 0, r * 2.3, 0.2, -r * 0.85, r * 1.7, '#1f2a44', { mat: M('#1f2a44', { raw: true }) });   // the dark case of the digital clock (owner, 30 Nov 2026: the clock is digital)
      const face = new THREE.Mesh(new THREE.PlaneGeometry(r * 2.06, r * 1.42), digitMat); face.position.set(0, 0, 0.12); f.add(face); }
    texBox(t, 0, 0, 7.2, 7.2, 25.8, 1.1, ROOF, 1.8, 1.8); texBox(t, 0, 0, 5, 5, 26.9, 1.1, ROOF2, 1.8, 1.8); texBox(t, 0, 0, 2.8, 2.8, 28, 1.1, ROOF, 1.8, 1.8); b(t, 0, 0, 0.3, 0.3, 29.1, 2.3, '#ffd257'); }
  const clock = { hour: 9, minute: 0 };
  function setClock(hour, minute = 0) { clock.hour = hour; clock.minute = minute; const x = digitCanvas.getContext('2d'), h12 = ((Math.floor(hour) + 11) % 12) + 1, text = h12 + ':' + String(Math.floor(minute)).padStart(2, '0');
    x.fillStyle = '#0d1424'; x.fillRect(0, 0, 256, 176); x.fillStyle = '#ffe14a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 ' + (text.length > 4 ? 96 : 116) + 'px ui-monospace, "DejaVu Sans Mono", Menlo, Consolas, monospace'; x.fillText(text, 128, 94); digitTex.needsUpdate = true; }
  setClock(options.hour ?? 9, options.minute ?? 0);
  // the noticeboard on the open corner south-west of the crossroads. Its face is left empty for the part that uses it.
  const nb = toWorld(12, 12); { const p = T(group(g, nb.x, 0.25, nb.z + 0.6), 'sign'); for (const sx of [-1.5, 1.5]) b(p, sx, 0, 0.25, 0.25, 0, 3.1, C.dark); b(p, 0, 0, 3.6, 0.3, 1.1, 2.1, C.dark); blk(p, 0, -0.17, 3.2, 0.06, 1.3, 1.7, '#fff', { shadow: false, mat: M('#f6f0dc', { raw: true }) }); b(p, 0, 0, 4, 0.7, 3.2, 0.25, C.roof); }

  // The river homes and the far homes: low terraces with stepped tiled roofs. face is 1 for a front door that faces south and -1 for one that faces north.
  const DOOR = ['#e0503a', '#3f78b5', '#ffd257', '#2e9b5a', '#8a5fc2', '#16a3a3'], homeWall = up(['#d8ccb4', '#f6e6c8']);
  function home(x, z, i, face, low) { const p = T(group(g, x, 0, z), 'building'), wh = low ? 2.9 : 3.6; if (face < 0) p.rotation.y = Math.PI; if (i % 2 && !low) texBox(p, 0, 0, 5.6, 4.6, 0, wh, wallMat('brick'), 2, 0.8); else b(p, 0, 0, 5.6, 4.6, 0, wh, low ? mix(homeWall, '#b9a888', 0.3) : homeWall);
    texBox(p, 0, 0, 6, 5.2, wh, 0.7, low ? ROOF2 : ROOF, 1.6, 1.6); texBox(p, 0, 0, 6, 3.4, wh + 0.7, 0.7, low ? ROOF : ROOF2, 1.6, 1.6); if (!low) { texBox(p, 0, 0, 6, 1.7, wh + 1.4, 0.7, ROOF, 1.6, 1.6); b(p, 1.8, -1, 0.8, 0.8, wh + 1, 1.7, C.stone); }
    b(p, -1.3, 2.32, 1.2, 0.12, 0, 2.2, DOOR[i % 6]); blk(p, 1.1, 2.32, 1.6, 0.1, 1.1, 1.3, '#fff', { shadow: false, mat: PANE }); b(p, -1.3, 2.9, 1.8, 1, 0, 0.2, C.kerb); return p; }
  const hn = box(PLACES.riverHomesNorth.squares[0]), hs = box(PLACES.riverHomesSouth.squares[0]), hf = box(PLACES.farHomes.squares[0]), garden = up(['#bcb49c', '#86cc62']);
  for (let k = 0; k < 6; k++) { home(X(5 + k), Z(5) - 0.3, k, 1); home(X(5 + k), Z(7) + 0.3, k + 3, -1); } paving(g, hn.x, Z(6), hn.w, 2.4, 0.06, 0.16); for (const s of [-1, 1]) lawn(g, hn.x, Z(6) + s * 2.1, hn.w, 1.8, garden, 0.06, 0.12);
  for (let k = 0; k < 3; k++) { home(X(5 + k), Z(15) + 0.4, k + 1, -1); home(X(5 + k), Z(17.5) + 0.4, k + 4, -1); } for (const r of [16.25, 18.5]) lawn(g, hs.x, Z(r), hs.w, S * (r > 18 ? 0.8 : 1.1), garden, 0.06, 0.12);
  for (let k = 0; k < 5; k++) { home(X(16 + k), Z(18) + 0.2, k + 2, -1, true); if (inPlot(16 + k, 19)) home(X(16 + k), Z(19) + 0.3, k, 1, true); } paving(g, hf.x, hf.z1 + 0.5, hf.w, 1, 0.06, 0.16);

  // The school: a yellow building with a tiled roof and a bell, and a yard with a gate that faces the crossing on the street to the west.
  { const q = box(PLACES.school.squares[0]), p = T(group(g, q.x + 3, 0, q.z - 1), 'building'), wall = up(['#d9b566', '#f2c14e']); thing('bell', -5, 0, 2.9, 2.9, 9.6, 12.75, { in: p }); paving(g, q.x, q.z, q.w, q.d, 0.06, 0.2, PAVE2); b(p, 0, 0, 16, 11, 0.2, 7, wall); b(p, 0, 0, 16.5, 11.5, 0.2, 0.7, C.stone);
    for (const y of [2, 5]) { blk(p, 0, 5.52, 13, 0.1, y, 1.5, '#fff', { shadow: false, mat: PANE }); blk(p, -8.02, 0, 0.1, 8, y, 1.5, '#fff', { shadow: false, mat: PANE }); for (let k = -3; k <= 3; k++) b(p, k * 1.9, 5.56, 0.25, 0.1, y, 1.5, wall); }
    b(p, -8.1, 0, 0.3, 2.2, 0.2, 2.8, '#e0503a'); b(p, -9, 0, 2, 3.4, 3.1, 0.3, '#e0503a'); texBox(p, 0, 0, 17, 12, 7.2, 0.8, ROOF, 1.8, 1.8); texBox(p, 0, 0, 17, 8, 8, 0.8, ROOF2, 1.8, 1.8); texBox(p, 0, 0, 17, 4, 8.8, 0.8, ROOF, 1.8, 1.8);
    b(p, -5, 0, 2.2, 2.2, 9.6, 2.4, C.cream); b(p, -5, 0, 0.9, 0.9, 10.3, 1.1, '#ffd257'); texBox(p, -5, 0, 2.8, 2.8, 12, 0.7, ROOF2, 1.4, 1.4);
    for (let z = q.z1 + 0.6; z <= q.z2 - 0.5; z += 2.2) if (Math.abs(z - (q.z - 1)) > 2.4) b(g, q.x1 + 0.4, z, 0.3, 0.3, 0.2, 1.5, C.dark); for (const s of [-1, 1]) b(g, q.x1 + 0.4, q.z - 1 + s * 2.3, 0.7, 0.7, 0.2, 2.4, C.cream);
    b(g, q.x1 + 3, q.z2 - 2.5, 0.16, 0.16, 0.2, 6, C.dark); b(g, q.x1 + 3.8, q.z2 - 2.5, 1.5, 0.08, 5.1, 1, '#e0503a'); newTree(q.x1 + 3, q.z1 + 2.4, 1); newTree(q.x - 2, q.z2 - 1.8, 0.9); }
  // The offices: four glass towers with stepped tops.
  { const q = box(PLACES.offices.squares[0]); paving(g, q.x, q.z, q.w, q.d, 0.06, 0.2, PAVE2); for (let k = 0; k < 4; k++) { const x = q.x + (k % 2 ? 4.3 : -4.3), z = q.z + (k < 2 ? -4.3 : 4.3), h = [27, 33, 30, 24][k], m = k % 2 ? GLASS2 : GLASS;
      thing('building', x, z, 8, 8, 0.26, h + 6.6); texBox(g, x, z, 7.4, 7.4, 0.26, h, m, 1.85, 1.5); b(g, x, z, 7.8, 7.8, 0.26, 0.9, C.dark); b(g, x, z, 7.8, 7.8, h + 0.26, 0.4, C.cream); texBox(g, x, z, 5, 5, h + 0.66, 3, m, 1.67, 1.5); b(g, x, z, 5.4, 5.4, h + 3.66, 0.4, C.cream); texBox(g, x, z, 2.6, 2.6, h + 4.06, 2.4, m, 1.3, 1.2); } }
  // The hospital on its rise: the rise is a stepped green mound, with a drive up from the road to the south-east.
  const rise = box(PLACES.rise.squares[0]), RISE = 2;
  { lawn(g, rise.x, rise.z, rise.w, rise.d, C.rise, 0, RISE / 2); lawn(g, rise.x, rise.z, rise.w - 2.4, rise.d - 2.4, C.rise, RISE / 2, RISE / 2);
    const q = box(PLACES.hospital.squares[0]), p = T(group(g, q.x, RISE, q.z), 'building'), white = up(['#e4e4dc', '#f8f9fb']), band = lit ? PANE : M(up(['#8fb0c6', '#8cc6ee']), { raw: true });
    paving(p, 13.5, 2, 12, 12, 0, 0.14, PAVE2); paving(p, 0, 6.3, 22, 2.2, 0, 0.14, PAVE2); b(p, -2, -1, 17, 11, 0, 9.6, white); b(p, 7.5, -1.5, 6, 12, 0, 12.6, white); b(p, -2, -1, 17.4, 11.4, 9.6, 0.4, C.stone); b(p, 7.5, -1.5, 6.4, 12.4, 12.6, 0.4, C.stone);
    for (let f = 0; f < 3; f++) { blk(p, -2, 4.52, 15.4, 0.1, 1.3 + f * 3.1, 1.5, '#fff', { shadow: false, mat: band }); blk(p, -10.52, -1, 0.1, 9, 1.3 + f * 3.1, 1.5, '#fff', { shadow: false, mat: band }); } for (let f = 0; f < 4; f++) { blk(p, 7.5, 4.52, 4.6, 0.1, 1.3 + f * 3.1, 1.5, '#fff', { shadow: false, mat: band }); blk(p, 10.52, -1.5, 0.1, 10, 1.3 + f * 3.1, 1.5, '#fff', { shadow: false, mat: band }); }
    b(p, 2, 5.6, 5, 2.4, 2.9, 0.3, '#3f78b5'); for (const sx of [-0.2, 4.2]) b(p, sx, 6.6, 0.25, 0.25, 0, 2.9, C.dark);
    const sign = group(p, 7.5, 13, 3); b(sign, 0, 0, 4.4, 0.5, 0, 4, white); for (const sx of [-1, 1]) blk(sign, sx, 0.27, 0.7, 0.1, 0.6, 2.8, '#3f78b5', { shadow: false, mat: lit ? glow('#6fb0ff', 1.6) : M('#3f78b5', { raw: true }) }); blk(sign, 0, 0.27, 1.4, 0.1, 1.65, 0.7, '#3f78b5', { shadow: false, mat: lit ? glow('#6fb0ff', 1.6) : M('#3f78b5', { raw: true }) });
    const dr = toWorld(20, 4); for (let k = 0; k < 4; k++) b(g, dr.x, rise.z2 + 0.75 + k * 1.5, 5, 1.5, 0, 0.1 + (4 - k) * (RISE / 4), C.road); b(g, dr.x, rise.z2 - 3.5, 5, 7, 0, RISE + 0.12, C.road);
    for (const [x, z] of [[rise.x1 + 3, rise.z2 - 3], [rise.x1 + 3, rise.z1 + 4], [rise.x2 - 3, rise.z1 + 4]]) tree(g, x, z, 1, RISE); }
  // The park, south-west of the crossroads: lawn, hedge, pond, bandstand, a tree in each corner, and the gate on the park road.
  const park = box(PLACES.park.squares[0]), gate = toWorld(11, 15), parkStop = toWorld(10, 15);
  { const gap = (x) => Math.abs(x - gate.x) < 2.6 || Math.abs(x - parkStop.x) < 2.6; for (let x = park.x1 + 0.75; x < park.x2; x += 1.5) { if (!gap(x)) b(g, x, park.z1 + 0.4, 1.5, 0.8, 0.1, 1.1, C.hedge, { tex: 'leaf' }); b(g, x, park.z2 - 0.4, 1.5, 0.8, 0.1, 1.1, C.hedge, { tex: 'leaf' }); }
    for (const x of [park.x1 + 0.4, park.x2 - 0.4]) { b(g, x, park.z, 0.8, park.d - 1.6, 0.1, 1.1, C.hedge, { tex: 'leaf' }); thing('tree', x, park.z, 1, park.d - 1.4, 0.1, 1.3); }
    for (const z of [park.z1 + 0.4, park.z2 - 0.4]) thing('tree', park.x, z, park.w, 1, 0.1, 1.3);
    const p = T(group(g, gate.x, 0, park.z1 + 0.5), 'structure'); for (const sx of [-2.1, 2.1]) { b(p, sx, 0, 0.9, 0.9, 0, 4, '#fdfbf4'); b(p, sx, 0, 1.2, 1.2, 4, 0.35, C.cream); } b(p, 0, 0, 5.4, 0.7, 4.35, 0.8, '#fdfbf4'); b(p, 0, 0, 3, 0.7, 5.15, 0.6, '#fdfbf4'); b(p, 0, 0, 0.9, 0.5, 5.75, 0.5, '#ffd257');
    paving(g, gate.x, park.z1 + 5, 2.6, 10, 0.1, 0.12, PAVE2); paving(g, gate.x + 3, park.z1 + 16, 2.6, 14, 0.1, 0.12, PAVE2); paving(g, gate.x + 1.5, park.z1 + 10.2, 5.6, 2.6, 0.1, 0.12, PAVE2); paving(g, parkStop.x, parkStop.z - 0.4, 4.4, 4, 0.06, 0.2);
    const pd = box(PLACES.pond.squares[0]); thing('water', pd.x, pd.z, pd.w - 0.3, pd.d - 0.3, 0.1, 0.5); b(g, pd.x, pd.z, pd.w - 0.4, pd.d - 0.4, 0.1, 0.3, C.stone); b(g, pd.x, pd.z, pd.w - 1.3, pd.d - 1.3, 0.36, 0.06, mix(C.water2, '#8fd3f0', 0.6), { shadow: false }); b(g, pd.x + 0.6, pd.z - 2, 1.2, 0.9, 0.42, 0.05, '#58b24a', { shadow: false });
    const bs = toWorld(12, 18), s = T(group(g, bs.x, 0.14, bs.z), 'structure'); b(s, 0, 0, 4.8, 4.8, 0, 0.8, C.cream); const turned = group(s, 0, 0, 0); turned.rotation.y = Math.PI / 4; b(turned, 0, 0, 4.8, 4.8, 0, 0.8, C.cream);
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + Math.PI / 8; b(s, Math.sin(a) * 2.25, Math.cos(a) * 2.25, 0.28, 0.28, 0.8, 3, '#fdfbf4'); } texBox(s, 0, 0, 5.6, 5.6, 3.8, 0.6, tileMat('tile', '#d2553a'), 1.6, 1.6); texBox(s, 0, 0, 3.8, 3.8, 4.4, 0.6, tileMat('tile', '#e0503a'), 1.6, 1.6); texBox(s, 0, 0, 2, 2, 5, 0.6, tileMat('tile', '#d2553a'), 1.6, 1.6); b(s, 0, 0, 0.3, 0.3, 5.6, 1, '#ffd257');
    for (const [c, r] of [[9, 15], [9, 19], [12, 19], [12, 15]]) { const q = toWorld(c, r); tree(g, q.x, q.z, 1.25, 0.14, c); } for (const z of [pd.z - 3, pd.z + 3]) { b(g, pd.x - 4.6, z, 0.6, 1.8, 0.5, 0.16, '#c98a5a', { tex: 'board' }); for (const sz of [-0.7, 0.7]) b(g, pd.x - 4.6, z + sz, 0.5, 0.16, 0.14, 0.4, C.dark); } }
  // The shuttle depot: a long hall with three wide doors that face Cross Street, roof lights, and two charging posts on its apron.
  { const q = box(PLACES.depot.squares[0]), wall = up(['#93849a', '#9a78b0']), p = T(group(g, q.x + 2, 0, q.z + 1.2), 'building'); paving(g, q.x, q.z1 + 1.6, q.w, 3.2, 0.06, 0.14, PAVE2); b(p, 0, 0, 24, 8.6, 0, 6, wall); b(p, 0, 0, 24.4, 9, 6, 0.4, C.stone);
    for (let k = -1; k <= 1; k++) { b(p, k * 7.4, -4.32, 5.6, 0.12, 0, 4.2, up(['#d6d2c8', '#f4f1e6'])); for (let j = 1; j < 5; j++) b(p, k * 7.4, -4.4, 5.6, 0.06, j * 0.84, 0.08, C.kerb, { shadow: false }); b(p, k * 7.4, -4.36, 5.6, 0.14, 4.3, 0.6, '#16a3a3'); texBox(p, k * 7.4, 0, 5, 6, 6.4, 1.1, GLASS, 1.67, 1.1); }
    for (const sx of [-13.2, -15]) { thing('furniture', q.x + 2 + sx, q.z1 + 4.6, 0.7, 0.7, 0.06, 2.2); b(g, q.x + 2 + sx, q.z1 + 4.6, 0.5, 0.5, 0.06, 1.8, '#f4f1e6'); b(g, q.x + 2 + sx, q.z1 + 4.6, 0.6, 0.6, 1.86, 0.3, '#16a3a3'); } }

  // ---- street furniture: lamps, the traffic lights at the crossroads, street trees, and the markers of the possible bus stops ----------
  const lamps = []; let lights = options.lampLights ?? 6;
  function lamp(x, z, dz) { const p = T(group(g, x, 0.2, z), 'lamp'); b(p, 0, 0, 0.22, 0.22, 0, 4.7, C.dark); b(p, 0, dz * 0.6, 0.18, 1.4, 4.6, 0.16, C.dark); blk(p, 0, dz * 1.2, 0.7, 0.7, 4.25, 0.36, '#fff', { shadow: false, mat: lit ? glow('#ffd98a', 3) : M('#f4f1e6', { raw: true }) });
    if (lit && lights > 0 && lamps.length % 3 === 0) { lights--; const l = new THREE.PointLight('#ffc57a', 30, 20, 2); l.position.set(0, 4, dz * 1.2); p.add(l); } lamps.push({ x, z }); }
  for (let x = wideX1 + 9; x < cs.x2; x += 12) { if (Math.abs(x + 3) < 8) continue; const w = x < wideX2, kerb = w && wide ? 6.5 : 3.5; lamp(x, -kerb, 1); if (x + 6 < cs.x2 && Math.abs(x + 9) > 8) lamp(x + 6, kerb, -1); }
  const signals = [[-3.6, -3.5, -Math.PI / 2], [3.6, 3.5, Math.PI / 2], [-3.5, 3.6, 0], [3.5, -3.6, Math.PI]].map(([x, z, turn]) => { const p = T(group(g, x, 0.1, z), 'signal'); p.rotation.y = turn; b(p, 0, 0, 0.26, 0.26, 0, 3.4, '#1f2a44'); b(p, 0, 0, 0.75, 0.6, 3.4, 2.1, '#1f2a44');
    const bulbs = ['#ff3b30', '#ffb020', '#3ddc5a'].map((hex, k) => { const m = blk(p, 0, 0.31, 0.46, 0.06, 4.9 - k * 0.64, 0.46, hex, { shadow: false, mat: flat('#3a3f52') }); m.userData.hex = hex; return m; });
    const set = (colour) => bulbs.forEach((m, k) => { m.material = ['red', 'amber', 'green'][k] === colour ? glow(m.userData.hex, 1.9) : flat('#3a3f52'); }); set('red'); return { x, z, set }; });
  // street trees stand at the kerb beside the streets, wherever the square there is pavement or open ground. Car town has none
  const free = (x, z) => { const q = toSquare(x, z), k = kindAt(q.c, q.r); return inPlot(q.c, q.r) && (k === 'pave' || k === 'awn' || k === 'grass' || k === 'grass2'); };
  if (better > 0.1) { for (let x = wideX1 + 18; x < cs.x2; x += 12) for (const s of [-1, 1]) { const w = x < wideX2 && wide, z = s * (w ? 7.1 : 4.6); if (Math.abs(x) > 10 && (w || free(x, z))) newTree(x, z, w ? 0.72 : 0.9, 0.25); }
    for (const q of ROADS.slice(1).map(box)) { const along = q.w > q.d; for (let t = (along ? q.x1 : q.z1) + 4; t < (along ? q.x2 : q.z2); t += 9) for (const s of [-1, 1]) { const x = along ? t : q.x + s * 4.5, z = along ? q.z + s * 4.5 : t; if (Math.abs(z) > 11 && free(x, z)) newTree(x, z, 0.9, 0.1); } }
    const sq = box(PLACES.square.squares[0]); if (better > 0.5) for (const z of [sq.z1 + 2.5, sq.z2 - 2.5]) { thing('tree', sq.x - 0.8, z, 2.8, 2.8, 0.25, 1.5); b(g, sq.x - 0.8, z, 2.6, 2.6, 0.25, 0.7, C.stone); b(g, sq.x - 0.8, z, 2.2, 2.2, 0.95, 0.5, ['#e0503a', '#ffd257'][z > 0 ? 1 : 0], { tex: 'leaf' }); } }
  // The possible bus stops. Each is a flat yellow place with a low post, set on the side of its square that is nearest a street. A part shows, hides or replaces each marker as it likes.
  const stops = STOPS.map(([c, r], i) => { const q = toWorld(c, r), wideRow = wide && inWide(c, r), z = wideRow ? q.z + (r === 10 ? -1.5 : 1.5) : q.z, marker = T(new THREE.Group(), 'sign'); g.add(marker); marker.position.set(q.x, 0, z);
    if (options.stops !== false) { place(marker, 0, 0, 4.2, wideRow ? 2.2 : 3.6, 0.27); b(marker, 1.7, 0, 0.16, 0.16, 0.25, 2.8, C.dark); blk(marker, 1.7, 0, 0.9, 0.12, 2.3, 0.9, '#ffdf3d', { mat: M('#ffdf3d', { raw: true }) }); }
    return { index: i, c, r, x: q.x, z, marker }; });

  // ---- what a part needs ------------------------------------------------------------------------------------------------------------------
  // every named place of layout.js, with its middle, its size and its edges in world units
  const places = {}; for (const [id, pl] of Object.entries(PLACES)) { const all = pl.squares.map(box), x1 = Math.min(...all.map((q) => q.x1)), x2 = Math.max(...all.map((q) => q.x2)), z1 = Math.min(...all.map((q) => q.z1)), z2 = Math.max(...all.map((q) => q.z2));
    places[id] = { name: pl.name, squares: pl.squares, x: (x1 + x2) / 2, z: (z1 + z2) / 2, w: x2 - x1, d: z2 - z1, x1, x2, z1, z2, parts: all }; }
  Object.assign(places.clockTower, { top: TOWER_TOP, clockY: CLOCK_Y }); Object.assign(places.rise, { y: RISE }); Object.assign(places.hospital, { y: RISE }); places.bridgeFoot = { name: 'The foot of the bridge', x: wideX1, z: 0 };
  // Cross Street in more detail: its wide stretch between the bridge and the clock tower has four lanes, and the rest has two
  const crossStreet = { z: 0, wide: { x1: wideX1, x2: wideX2, width: WIDE, lanes: [-4.5, -1.5, 1.5, 4.5], pavements: [-7.5, 7.5], fronts: [-9, 9], drawn: wide }, east: { x1: wideX2, x2: cs.x2, width: S, lanes: [-1.5, 1.5], pavements: [-6, 6] }, lane: LANE };
  const edge = { x1: X(0) - S / 2, x2: X(COLS - 1) + S / 2, z1: Z(0) - S / 2, z2: Z(ROWS - 1) + S / 2, centre: toWorld(PLOT.centre[0] - PLOT.origin[0] - 0.5, PLOT.centre[1] - PLOT.origin[1] - 0.5), radius: [PLOT.radius[0] * S, PLOT.radius[1] * S] };
  return { group: g, better, night, square: S, floor: FLOOR, toWorld, toSquare, inPlot, kindAt, places, crossStreet, edge, stops, crossings, shops, blocks, lamps, signals, setClock, clock, things, clockFigures: digitMat,
    look: (view = 'street') => districtLook({ better, night, view }),
    dispose() { g.traverse((m) => { if (m.geometry) m.geometry.dispose(); }); g.removeFromParent(); } };
}
