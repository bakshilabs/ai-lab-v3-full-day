// What "Redesign the Street" puts on Cross Street: the six strips, the two junctions at the ends of them, the crossing, the vehicles and the people,
// and the small simulation that moves them during a run. It decides nothing: model.js works out every result, and this file only shows it.
// The street runs east along +x. The six spaces are each 3 wide, from z = -9 (the northern shops) to z = 9, and the strips lie from x = -51 to x = -15.
// West of them, at the foot of the bridge, and east of them, by the clock tower, is a short junction where the vehicles spread into their lanes and come together again.
import { B, group, fig, texBox, tileMat, FAMILY, SHIRTS, SKIN, HAIR, hash, THREE } from '../../level-kit/blocks.js';
import { hot } from '../../level-kit/stage.js';
import { tag } from '../alive/alive.js'; import { looseThing } from '../alive/district-things.js';   // everything a child sees responds (../ALIVE-PLAN.md)

export const X0 = -51, X1 = -15, LEN = X1 - X0, XC = -48.7, laneZ = (i) => -7.5 + i * 3;
export const TOP = { cars: 0.15, parking: 0.15, bus: 0.17, bikes: 0.17, walking: 0.28, trees: 0.24 };
export const ROOFS = ['#3f78b5', '#ffb52e', '#e0503a'];
const GLOW = (hex, k = 1.6) => new THREE.MeshBasicMaterial({ color: hot(hex, k) }), INK = '#22304d', CREAM = '#f6f0dc', ROAD = '#555a67';
const G = (parent, x = 0, y = 0, z = 0) => group(parent, x, y, z);
const loose = () => new THREE.Group();

// ---- words painted on the ground, so that a strip is never told apart by its colour alone. The words are placeholders ----
const TEXT = {};
function textMat(text, colour) { const key = text + colour; if (TEXT[key]) return TEXT[key]; const c = document.createElement('canvas'); c.width = 256; c.height = 128; const q = c.getContext('2d');
  q.fillStyle = colour; q.font = `900 ${text.length > 5 ? 58 : text.length > 3 ? 76 : 100}px Arial, sans-serif`; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(text, 128, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return (TEXT[key] = new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); }
// a word lying on the ground, read from the west: it is `across` wide and `along` long, because the camera sees the ground at a low angle
export function flatWord(g, text, x, z, y, across = 2.5, along = 4.6, colour = '#ffffff') { const m = new THREE.Mesh(new THREE.PlaneGeometry(across, along), textMat(text, colour)); m.rotation.order = 'YXZ'; m.rotation.set(-Math.PI / 2, -Math.PI / 2, 0); m.position.set(x, y, z); g.add(m); return m; }
// a word standing upright; back is true for one that is read from behind the thing it is on
function sign(g, text, x, y, z, w, h, colour, back) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), textMat(text, colour)); m.position.set(x, y, z); if (!back) m.rotation.y = Math.PI; g.add(m); return m; }

// ---- vehicles and people. A vehicle is built with its front towards -z and is turned by whoever moves it ----
const CARS = ['#8b93a6', '#c9a23a', '#77808f', '#b86a5a', '#6f86a8', '#a9a39a', '#59607a', '#b3a79c'];
export function car(k = 0) { const p = tag(loose(), 'car'), c = CARS[k % CARS.length];
  B(p, 0, 0, 1.9, 3.9, 0.32, 0.75, c); B(p, 0, 0.25, 1.7, 2.1, 1.07, 0.66, c); B(p, 0, 0.25, 1.74, 1.7, 1.15, 0.46, '#2a3550', { raw: true }); B(p, 0, 0.25, 1.5, 2.14, 1.15, 0.46, '#2a3550', { raw: true });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(p, sx * 0.9, sz * 1.25, 0.3, 0.8, 0, 0.8, '#1c2130', { raw: true });
  for (const sx of [-1, 1]) { B(p, sx * 0.62, 1.96, 0.4, 0.06, 0.62, 0.24, '#c8402f', { raw: true }); B(p, sx * 0.62, -1.96, 0.4, 0.06, 0.62, 0.24, '#f4eedc', { raw: true }); } p.userData.len = 3.9; return p; }
export function van() { const p = tag(loose(), 'car', { voice: 'van' }); B(p, 0, 0.5, 2.1, 3.6, 0.35, 2.1, '#f1efe8'); B(p, 0, -1.9, 2.0, 1.3, 0.35, 1.35, '#f1efe8'); B(p, 0, -2.0, 1.8, 1.0, 1.0, 0.6, '#2a3550', { raw: true }); B(p, 0, 0.5, 2.14, 3.0, 1.2, 0.4, '#e07b39');
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(p, sx * 1.0, sz * 1.5, 0.3, 0.85, 0, 0.85, '#1c2130', { raw: true });
  p.userData.blink = [-1, 1].map((sx) => B(p, sx * 0.7, 2.34, 0.5, 0.08, 0.6, 0.34, '#ff9a2d', { mat: GLOW('#ff9a2d', 1.5), shadow: false })); p.userData.len = 5.2; return p; }
export function bus() { const p = tag(loose(), 'bus'), L = 8.4;
  B(p, 0, 0, 2.5, L, 0.4, 2.7, '#2fa866'); B(p, 0, 0, 2.54, L - 0.5, 1.5, 1.0, '#22304d', { raw: true }); B(p, 0, 0, 2.3, L + 0.04, 1.5, 1.0, '#22304d', { raw: true }); B(p, 0, 0, 2.56, L + 0.06, 2.6, 0.5, CREAM); B(p, 0, 0, 2.56, L + 0.06, 0.4, 0.3, '#1f7a4a');
  for (let k = 0; k < 5; k++) for (const sx of [-1, 1]) { B(p, sx * 1.27, -3 + k * 1.5, 0.08, 0.14, 1.5, 1.0, '#2fa866'); B(p, sx * 1.0, -3.4 + k * 1.5, 0.4, 0.44, 1.62, 0.46, SKIN[(k + (sx > 0 ? 1 : 0)) % 4], { raw: true }); B(p, sx * 1.0, -3.4 + k * 1.5, 0.44, 0.48, 2.0, 0.14, HAIR[(k * 2 + (sx > 0 ? 1 : 0)) % 5], { raw: true }); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B(p, sx * 1.15, sz * 2.7, 0.34, 1.0, 0, 1.0, '#1c2130', { raw: true });
  for (const [z, back] of [[-L / 2 - 0.04, false], [L / 2 + 0.04, true]]) { B(p, 0, z, 1.7, 0.06, 2.5, 0.62, '#1c2130', { raw: true }); sign(p, '7', 0, 2.82, z + (back ? 0.05 : -0.05), 1.2, 0.6, '#ffd257', back); }
  for (const sx of [-1, 1]) B(p, sx * 0.9, L / 2 + 0.03, 0.4, 0.06, 0.8, 0.26, '#c8402f', { raw: true }); p.userData.len = L; return p; }
export function rider(k = 0) { const p = tag(loose(), 'bicycle');
  for (const sz of [-0.62, 0.62]) { B(p, 0, sz, 0.1, 0.8, 0, 0.8, '#1c2130', { raw: true }); B(p, 0, sz, 0.14, 0.3, 0.25, 0.3, '#dfe4ea', { raw: true }); } B(p, 0, 0, 0.1, 1.3, 0.62, 0.12, '#e0503a'); B(p, 0, -0.6, 0.6, 0.1, 1.05, 0.1, '#1c2130', { raw: true }); B(p, 0, -0.6, 0.1, 0.1, 0.6, 0.5, '#e0503a');
  fig(p, 0, 0.5, 0.2, { k: 0.9, sit: true, turn: Math.PI, shirt: SHIRTS[k % 6], skin: SKIN[k % 4], hair: HAIR[(k + 2) % 5], hat: [CREAM, '#3f78b5', '#e0503a'][k % 3], arms: ['fwd', 'fwd'] }); p.userData.len = 1.7; return p; }
export const somebody = (g, x, y, z, k, o = {}) => tag(fig(g, x, y, z, { k: 1 + hash(k, 3) * 0.28, shirt: SHIRTS[Math.floor(hash(k, 5) * 6)], legs: ['#2b3a55', '#4a556e', '#6b4a3a'][k % 3], skin: SKIN[Math.floor(hash(k, 7) * 4)], hair: HAIR[Math.floor(hash(k, 9) * 5)], long: hash(k, 11) > 0.6, step: 0.14, ...o }), 'person', { size: 'grown' });
function tree(g, x, z, k, gold) { const p = tag(G(g, x, 0, z), 'tree'), c = gold ? ['#f2b53a', '#e9912e'][Math.round(hash(x, z))] : ['#58b24a', '#47a03f', '#7cc65c'][Math.floor(hash(x, z) * 3)]; B(p, 0, 0, 0.42 * k, 0.42 * k, 0, 2.3 * k, '#7a5230', { tex: 'bark' }); B(p, 0, 0, 2.5 * k, 2.4 * k, 2.1 * k, 1.6 * k, c, { tex: 'leaf' }); B(p, 0.1, -0.1, 1.7 * k, 1.6 * k, 3.7 * k, 1.0 * k, c, { tex: 'leaf' }); return p; }
// the family: the same three people as everywhere, in one of three moods
export function family(parent, mood = 'wait') { const g = loose(); parent.add(g); const sad = mood === 'worry', up = mood === 'cheer';
  fig(g, 0, 0, 0.5, { ...FAMILY[0], pack: '#ffd257', sad, arms: up ? ['up', 'up'] : sad ? ['down', 'down'] : ['up', 'down'] });
  fig(g, -1.05, 0, -0.35, { ...FAMILY[1], sad, turn: 0.25, arms: up ? ['up', 'up'] : ['down', 'down'], head: sad ? -0.5 : 0 });
  fig(g, 1.05, 0, -0.35, { ...FAMILY[2], sad, turn: -0.25, arms: up ? ['down', 'up'] : sad ? ['down', 'down'] : ['down', 'up'], head: sad ? 0.5 : 0 }); g.children.forEach((f, i) => tag(f, 'family', { order: i, size: i ? 'grown' : 'child', members: () => g.children })); g.scale.setScalar(1.18); return g; }
export const friend = (parent, x, y, z, turn = 0, wave = true) => tag(fig(parent, x, y, z, { k: 1.3, shirt: '#e0a23a', legs: '#4a556e', skin: SKIN[1], hair: HAIR[3], hat: '#d2553a', bag: '#3f78b5', arms: wave ? ['up', 'up'] : ['down', 'down'], turn }), 'person', { size: 'child' });

// ---- the junctions at the two ends, which are always there ----
export function junctions(g) { for (const x of [X0 - 3, X1 + 3]) { B(g, x, 0, 6, 18, 0, 0.13, ROAD, { raw: true }); for (const z of [-8.9, 8.9]) B(g, x, z, 6, 0.2, 0.13, 0.04, '#bdb5a4', { raw: true, shadow: false }); } }

// ---- one strip. It is built in a group whose corner is the west end of space i, so that it can unroll towards the clock tower ----
// o.roof is the colour of the bus shelter. Only things that belong to this strip are made: nothing appears that the child did not lay
export function buildStrip(parent, i, street, o = {}) { const kind = street[i], p = G(parent, X0, 0, laneZ(i)), W = 2.94, mid = LEN / 2, top = TOP[kind], inward = i < 3 ? 1 : -1, edge = i === 0 ? 0.35 : i === 5 ? -0.35 : 0;
  const paint = (x, z, w, d, hex = '#f4f1e6') => B(p, x, z, w, d, top, 0.02, hex, { shadow: false, raw: true }), words = (text) => [7, 15, 25.5].forEach((x) => flatWord(p, text, x, 0, top + 0.03));
  if (kind === 'cars') { B(p, mid, 0, LEN, W, 0, top, ROAD, { raw: true }); for (let x = 2; x < LEN; x += 4) for (const s of [-1, 1]) paint(x, s * 1.41, 2, 0.1); words('CARS'); }
  if (kind === 'parking') { B(p, mid, 0, LEN, W, 0, top, '#6a6f7c', { raw: true }); for (const x of [5, 11, 17, 22, 28]) paint(x, 0, 0.16, W); const bay = i < 3 ? 8 : 25; B(p, bay, 0, 2.2, 2.2, top, 0.02, '#3f78b5', { raw: true, shadow: false }); flatWord(p, 'P', bay, 0, top + 0.04, 1.8, 2);
    for (const [k, x] of (i < 3 ? [14, 25] : [8, 14]).entries()) { const c = car(k * 3 + i + 1); c.position.set(x, top - 0.12, 0); c.rotation.y = i < 3 ? -Math.PI / 2 : Math.PI / 2; p.add(c); } }   // the bay with the P is left free for the delivery van, which does not have to drive through a parked car to reach it
  if (kind === 'bus') { B(p, mid, 0, LEN, W, 0, top, '#c9533b', { raw: true }); for (const s of [-1, 1]) paint(mid, s * 1.36, LEN, 0.14, CREAM); words('BUS');
    const side = street[i - 1] === 'walking' ? -1 : street[i + 1] === 'walking' ? 1 : 0;                                      // the bus stop stands on the pavement beside the lane, if there is one
    if (side) { const s = tag(G(p, o.stopX === undefined ? 13 : o.stopX - X0, TOP.walking, side * 2.55), 'furniture'); B(s, 0, side * 0.75, 5, 0.14, 0, 2.6, '#bfe6f2', { op: 0.55 }); for (const dx of [-2.5, 2.5]) B(s, dx, side * 0.75, 0.2, 0.2, 0, 2.7, INK); B(s, 0, side * 0.1, 5.6, 2.1, 2.7, 0.26, o.roof || ROOFS[0]); B(s, 0, side * 0.45, 3.4, 0.6, 0.5, 0.14, '#c98a5a', { tex: 'board' });
      const post = tag(G(s, 3.4, 0, -side * 0.6), 'sign'); B(post, 0, 0, 0.14, 0.14, 0, 3.3, INK); B(post, 0, 0, 0.12, 1.0, 3.3, 1.0, INK, { raw: true }); const n = sign(post, '7', -0.08, 3.8, 0, 0.9, 0.9, '#ffd257', false); n.rotation.y = -Math.PI / 2; } }
  if (kind === 'bikes') { B(p, mid, 0, LEN, W, 0, top, '#1fa58f', { raw: true }); for (let x = 1.5; x < LEN; x += 3) paint(x, 0, 1.5, 0.1, CREAM); words('BIKES'); }
  if (kind === 'walking') { texBox(p, mid, 0, LEN, W, 0, top, tileMat('pave', '#f2e0ba'), 1.5, 1.5); B(p, mid, inward * 1.42, LEN, 0.12, 0, top + 0.02, '#cdbf9f', { raw: true, shadow: false });
    for (const x of [9, 21, 33]) { const l = tag(G(p, x, top, inward * 1.05), 'lamp'); B(l, 0, 0, 0.18, 0.18, 0, 3.5, INK); B(l, 0, -inward * 0.3, 0.3, 0.8, 3.5, 0.2, INK); B(l, 0, -inward * 0.5, 0.36, 0.5, 3.36, 0.14, '#fff3c8', { raw: true }); }
    const t = street[i - 1] === 'trees' ? -1 : street[i + 1] === 'trees' ? 1 : 0;                                              // benches face the trees when the trees are next to the pavement
    if (t) for (const x of [14, 26]) { const q = tag(G(p, x, top, t * 0.95), 'furniture'); B(q, 0, 0, 1.8, 0.5, 0.42, 0.14, '#c98a5a', { tex: 'board' }); B(q, 0, -t * 0.26, 1.8, 0.1, 0.56, 0.5, '#c98a5a', { tex: 'board' }); for (const s of [-1, 1]) B(q, s * 0.7, 0, 0.14, 0.4, 0, 0.42, INK); } }
  if (kind === 'trees') { texBox(p, mid, 0, LEN, W, 0, top, tileMat('grass', '#6cbf52'), 2.5, 2.5);
    [6.5, 11, 15.5, 23.5, 27.5, 34.5].forEach((x, k) => tree(p, x, edge, 1 + hash(k, i) * 0.2, k % 3 === 1).position.y = top);
    [8.75, 13.25, 25.5].forEach((x, k) => { looseThing(p, { kind: 'tree', x, z: edge, w: 2.3, d: 1.6, y0: top, y1: top + 0.7 }); B(p, x, edge, 2.2, 1.5, top, 0.3, '#7a5230', { raw: true }); B(p, x, edge, 2, 1.3, top + 0.3, 0.32, ['#e0503a', '#ffd257', '#f4f1e6'][k % 3], { tex: 'leaf' }); }); }
  return p; }
// a free space: a pale bed with its number, and a yellow place over it when a strip could go there
export function buildSlot(parent, i) { const p = G(parent, X0 + LEN / 2, 0, laneZ(i)); B(p, 0, 0, LEN, 2.8, 0, 0.1, '#d8d0c0', { raw: true, shadow: false });
  const y = loose(); p.add(y); const m = new THREE.Mesh(new THREE.BoxGeometry(LEN - 0.6, 0.06, 2.2), new THREE.MeshBasicMaterial({ color: hot('#ffdf3d', 1.3) })); m.position.y = 0.15; y.add(m); const ink = new THREE.MeshBasicMaterial({ color: INK });
  for (let k = 0; k < 18; k++) for (const s of [-1, 1]) B(y, -LEN / 2 + 1 + k * 2, s * 1.16, 1.2, 0.2, 0.12, 0.1, INK, { mat: ink, shadow: false }); for (const s of [-1, 1]) B(y, s * (LEN / 2 - 0.3), 0, 0.2, 2.5, 0.12, 0.1, INK, { mat: ink, shadow: false }); y.visible = false; p.userData.yellow = y; return p; }

// ---- the crossing: white bars over the traffic lanes, a path over grass, and a beacon at each end. colour is the colour of the beacons ----
export function buildCrossing(parent, street, xc, colour = '#ff9a2d') { const g = G(parent, xc, 0, 0);
  street.forEach((kind, i) => { if (!kind || kind === 'walking') return; const top = TOP[kind]; if (kind === 'trees') { B(g, 0, laneZ(i), 2.6, 3, top, 0.05, '#f2e0ba', { raw: true, shadow: false }); return; } for (const s of [-0.75, 0.75]) B(g, 0, laneZ(i) + s, 2.6, 0.85, top, 0.03, '#fffdf4', { raw: true, shadow: false }); });
  for (const s of [-1, 1]) { const b = tag(G(g, 1.9, 0.25, s * 8.75), 'signal'); for (let k = 0; k < 5; k++) B(b, 0, 0, 0.22, 0.22, k * 0.5, 0.5, k % 2 ? '#22304d' : '#fffdf4', { raw: true }); B(b, 0, 0, 0.6, 0.6, 2.5, 0.6, colour, { mat: GLOW(colour, 1.35), shadow: false }); } return g; }
// the post with five waiting lamps on the corner of the square. set(n) lights the first n lamps
export function buildLamps(parent, x, z) { const p = tag(G(parent, x, 0.25, z), 'signal'); B(p, 0, 0, 0.3, 0.3, 0, 1.2, INK); B(p, 0, 0, 0.5, 1.0, 1.2, 3.5, INK, { raw: true }); const off = new THREE.MeshBasicMaterial({ color: '#59607a' }), on = GLOW('#ff8a2d', 1.5);
  const lamps = [0, 1, 2, 3, 4].map((k) => B(p, -0.27, 0, 0.06, 0.62, 1.4 + k * 0.65, 0.48, '#59607a', { mat: off, shadow: false })); return { group: p, set(n) { lamps.forEach((m, k) => { m.material = k < n ? on : off; }); } }; }

// ---- the simulation of one run ----
// It moves vehicles along each traffic lane, each behind the one in front, and people along the pavements. What the lanes carry follows the model's answer r for this street:
// how fast the cars go, where the delivery van stops, whether the bus has a lane and a stop. walk is true while people cross, and then the vehicles wait at the crossing.
export function makeSim(parent, street, r, o = {}) { const g = loose(); parent.add(g); const xc = o.xc ?? XC, gap = o.gap ?? 4.2, sim = { g, t: 0, walk: false, red: false, friendAt: null, busStopped: 0 }, lanes = [], walkers = [];
  const smooth = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
  const path = (dir, zl, u) => (dir > 0 ? [-67 + u, u < 14 ? -1.5 + (zl + 1.5) * smooth((u - 10) / 4) : u > 52 ? zl + (-1.5 - zl) * smooth((u - 52) / 5.5) : zl] : [3 - u, u < 18 ? 1.5 + (zl - 1.5) * smooth((u - 12.5) / 5.5) : u > 54 ? zl + (1.5 - zl) * smooth((u - 54) / 6) : zl]);
  const put = (L, v) => { const [x, z] = path(L.dir, L.zl, v.u), [x2, z2] = path(L.dir, L.zl, v.u + 0.6); v.obj.position.set(x, L.y, z); v.obj.rotation.y = Math.atan2(-(x2 - x), -(z2 - z)); };
  const lane = (i, dir, o2 = {}) => { const L = { i, dir, zl: laneZ(i) + (o2.dz || 0), y: TOP[street[i]] - 0.12, list: [], timer: o2.first ?? 0.4, interval: o2.interval ?? 2, make: o2.make, specials: [], cross: dir > 0 ? xc - gap + 67 : 3 - (xc + gap), light: o2.light ? 50.5 : null, n: 0 }; lanes.push(L); return L; };
  const add = (L, obj, o2 = {}) => { const v = { obj, u: 0, v: 0, len: obj.userData.len, vmax: o2.vmax ?? 10, slowAfter: o2.slowAfter ?? null, stopAt: o2.stopAt ?? null, wait: o2.wait ?? 0, onStop: o2.onStop, arrived: false, gone: false }; g.add(obj); L.list.push(v); put(L, v); if (o2.held) sim.heldBus = obj; if (o2.blocks) v.onStop = () => { sim.stoppedVan = obj; }; return v; };
  const dirOf = (i) => (i < 3 ? 1 : -1), at = (dir, x) => (dir > 0 ? x + 67 : 3 - x);                               // traffic keeps to the left: the northern spaces drive towards the clock tower
  const carLanes = street.map((k, i) => (k === 'cars' ? i : -1)).filter((i) => i >= 0), vmax = 7 + 1.6 * r.speed; let nCar = 0;
  for (const [k, i] of carLanes.entries()) { const L = lane(i, dirOf(i), { interval: [0, 1.9, 1.6, 1.25, 1.05][r.cars], first: 0.3 + k * 0.45, light: true, make: () => [car(nCar++ * 5 + i), { vmax: vmax * (0.92 + hash(nCar, i) * 0.16) }] }); L.isCar = true; }
  const first = lanes.find((L) => L.isCar), last = [...lanes].reverse().find((L) => L.isCar);
  if (r.busStuck && first) first.specials.push({ t: 1.2, make: () => [bus(), { vmax: 9, slowAfter: 24, held: true }] });                   // with no lane of its own the number 7 creeps along among the cars
  let busLane = null;
  if (r.bus >= 0) { const dir = dirOf(r.bus); busLane = lane(r.bus, dir, { interval: 9, first: 0.8, make: () => [bus(), { vmax: 9.5, stopAt: r.busStop ? at(dir, (o.stopX ?? X0 + 13) - dir * 1.2) : null, wait: 2.4, onStop: () => { sim.busStopped++; if (o.onBus) o.onBus(sim.busStopped); } }] }); }
  const vanLane = r.van === 'cars' ? last : r.van === 'bus' ? busLane : null;
  if (vanLane) vanLane.specials.push({ t: 3.5, make: () => [van(), { vmax: 8, stopAt: at(vanLane.dir, X0 + 26), wait: o.vanWait ?? Infinity, blocks: true }] });
  if (r.van === 'parked') { const i = r.parking, dir = dirOf(i), L = lane(i, dir, { interval: 1e9, first: 1e9 }); L.specials.push({ t: 3.5, make: () => [van(), { vmax: 6, stopAt: at(dir, X0 + (dir > 0 ? 8 : 25)), wait: Infinity }] }); L.ghost = true; }
  if (r.bikes >= 0) for (const dir of [1, -1]) { let n = 0; lane(r.bikes, dir, { dz: -dir * 0.68, interval: 2.7, first: dir > 0 ? 0.5 : 1.8, make: () => [rider(n++ * 2 + (dir > 0 ? 0 : 1)), { vmax: 4.6 + hash(n, dir) * 1.2 }] }); }
  else if (r.people.bike && (last || busLane)) (last || busLane).specials.push({ t: 6.5, make: () => [rider(3), { vmax: 5.2 }] });
  // people on the pavements: they stroll up and down past the shops. The busier the model says walking is, the more of them there are
  street.forEach((kind, i) => { if (kind !== 'walking' || o.noWalkers) return; const n = Math.max(1, Math.round(r.people.foot / r.walking)) + 1;
    for (let k = 0; k < n; k++) { const dir = k % 2 ? 1 : -1, w = { obj: somebody(g, 0, TOP.walking, 0, i * 13 + k * 7), x: X0 + 3 + (LEN - 5) * ((k + 0.5 + hash(k, i) * 0.6) / n), z: laneZ(i) + (i < 3 ? -0.55 : 0.55) + (k % 2 ? 0.45 : -0.25), dir, v: 1.3 + hash(k, i + 4) * 0.6, k }; walkers.push(w); } });
  // people who wait at the bus stop, until the first bus has called there
  const waiting = []; if (r.busStop && !o.noWalkers) { const side = street[r.bus - 1] === 'walking' ? -1 : 1; for (let k = 0; k < 3; k++) waiting.push(somebody(g, (o.stopX ?? X0 + 13) - 1.4 + k * 1.3, TOP.walking, laneZ(r.bus) + side * 2.5, 40 + k, { turn: side > 0 ? Math.PI : 0, step: 0 })); } if (r.busStop) { const side = street[r.bus - 1] === 'walking' ? -1 : 1; sim.stop = { x: o.stopX ?? X0 + 13, z: laneZ(r.bus) + side * 2.5, side }; }
  sim.clearStop = () => { for (const w of waiting) w.removeFromParent(); waiting.length = 0; };
  sim.tick = (dt) => { sim.t += dt; sim.red = r.cars > 0 && (sim.t % 9) > (r.cars >= 3 ? 4.6 : 6); const blink = Math.floor(sim.t * 2.5) % 2 === 0;
    for (const L of lanes) { for (let k = 0; k < L.list.length; k++) { const v = L.list[k], lead = L.list[k - 1]; if (v.slowAfter && v.u > v.slowAfter) v.vmax = 0.7; v.v = Math.min(v.vmax, v.v + 16 * dt); let to = v.u + v.v * dt;
        if (lead && !L.ghost) to = Math.min(to, lead.u - lead.len / 2 - v.len / 2 - 0.9);
        if (sim.walk && v.u + v.len / 2 <= L.cross + 0.05) to = Math.min(to, L.cross - v.len / 2);
        if (sim.red && L.light && v.u + v.len / 2 <= L.light + 0.05) to = Math.min(to, L.light - v.len / 2);
        if (v.stopAt !== null && !v.gone) { if (v.u >= v.stopAt - 0.06) { if (!v.arrived) { v.arrived = true; if (v.onStop) v.onStop(); } v.wait -= dt; if (v.wait > 0) to = v.u; else v.gone = true; } else to = Math.min(to, v.stopAt); }
        if (to < v.u) to = v.u; v.v = dt > 0 ? (to - v.u) / dt : 0; v.u = to; put(L, v); if (v.obj.userData.blink) for (const m of v.obj.userData.blink) m.visible = !v.arrived || blink; }
      while (L.list.length && L.list[0].u > (L.dir > 0 ? 74 : 80)) L.list.shift().obj.removeFromParent();
      const tail = L.list[L.list.length - 1], clear = !tail || tail.u - tail.len / 2 > 7; L.timer -= dt;
      if (clear && L.specials.length && sim.t >= L.specials[0].t) { const [obj, o2] = L.specials.shift().make(); add(L, obj, o2); } else if (clear && L.timer <= 0 && L.make) { const [obj, o2] = L.make(); add(L, obj, o2); L.timer = L.interval * (0.8 + hash(L.n++, L.i) * 0.4); } }
    for (const w of walkers) { w.x += w.dir * w.v * dt; if (w.x > X1 - 1) { w.x = X1 - 1; w.dir = -1; } if (w.x < X0 + 4.5) { w.x = X0 + 4.5; w.dir = 1; } w.obj.position.set(w.x, TOP.walking + Math.abs(Math.sin(sim.t * 7 + w.k)) * 0.07, w.z); w.obj.rotation.y = w.dir > 0 ? Math.PI / 2 : -Math.PI / 2; } };
  sim.dispose = () => g.removeFromParent(); return sim; }
