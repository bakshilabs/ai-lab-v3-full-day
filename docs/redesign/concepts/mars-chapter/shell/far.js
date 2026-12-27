// The far models of the Mars chapter (../AGREEMENT.md, section 5.6): the things that one game may show of another, far away and small.
// Built once by the map builder (docs/redesign/concepts/world/mars/) and used by the map of Mars and by the six games. No game builds its own version.
//
//   import { petrel, base } from '../../mars-chapter/shell/far.js';
//   const p = petrel({ colour: '#8a5fc2' }); p.position.set(x, y, z); p.scale.setScalar(k); scene.add(p);
//
// Every function gives back a THREE.Group that nobody has put anywhere yet. One unit is one metre. The middle of the ground under the thing is at 0, 0, 0 and
// its front faces +z (the two craft in space, lantern() and albatross(), have their own middle at 0, 0, 0). Every function takes one optional object:
//   colour    the child's mark, teal when it is not given. What it paints is written beside each function
//   k         the size, 1 when it is not given;   turn   the turn about the upright line, in radians
// Parts that a page may move are in userData, as written beside each function. userData.size is [width, height, depth] in metres before k.
// Nothing here is yellow, because yellow is kept for things that can be pressed. The models are plain boxes in the kit's materials and cast hard shadows.
import { THREE, B, group } from '../../level-kit/blocks.js';

export const TEAL = '#1f9e98';
const WHITE = '#f4f2ec', PALE = '#d9d7d2', GREY = '#9aa1ab', DARK = '#3b4356', GLASS = '#a9d8ea', PANEL = '#27406e', COPPER = '#b9693c', RUST = '#a5583f', RED = '#d6452f';
const NOS = { shadow: false };
const make = (size, o, build) => { const g = new THREE.Group(); build(g, o.colour || TEAL); g.scale.setScalar(o.k || 1); g.rotation.y = o.turn || 0; g.userData.size = size; return g; };

// ---- small shapes ------------------------------------------------------------------------------------------------------------------------------------
// a drum lying along x: two crossed boxes, which read as round from far away
const drumX = (g, x, y, z, len, r, c, o) => { B(g, x, z, len, r * 2, y - r * 0.55, r * 1.1, c, o); B(g, x, z, len, r * 1.1, y - r, r * 2, c, o); };
const drumZ = (g, x, y, z, len, r, c, o) => { B(g, x, z, r * 2, len, y - r * 0.55, r * 1.1, c, o); B(g, x, z, r * 1.1, len, y - r, r * 2, c, o); };
const drumY = (g, x, z, y, h, r, c, o) => { B(g, x, z, r * 2, r * 1.1, y, h, c, o); B(g, x, z, r * 1.1, r * 2, y, h, c, o); };
// a glass dome in steps: each step is a round of panes between white ribs, and each is smaller than the one below, like the stepped roofs of the start page island
export function glassDome(g, x, z, r, h, { y = 0, n = 4, glass = '#bfe9dc', op = 0.24, rib = WHITE } = {}) {
  let at = y; const hs = Array.from({ length: n }, (_, i) => Math.cos((i / n) * 0.9)), sum = hs.reduce((a, b) => a + b, 0);
  B(g, x, z, r * 2.08, r * 1.2, y, 0.35, rib); B(g, x, z, r * 1.2, r * 2.08, y, 0.35, rib);
  for (let i = 0; i < n; i++) { const dh = (h * hs[i]) / sum, a = r * Math.sqrt(1 - (i / n) ** 2 * 0.94), b = a * 0.56, t = Math.max(0.16, r * 0.035);
    B(g, x, z, a * 2, b * 2, at, dh, glass, { op }); B(g, x, z, b * 2, a * 2, at, dh, glass, { op });
    for (const s of [-1, 1]) { B(g, x, z + s * a, b * 2, t, at + dh - t, t, rib, NOS); B(g, x + s * a, z, t, b * 2, at + dh - t, t, rib, NOS);
      for (const q of [-1, 1]) { B(g, x + q * b, z + s * a, t, t, at, dh, rib, NOS); B(g, x + s * a, z + q * b, t, t, at, dh, rib, NOS); } }
    at += dh; }
  B(g, x, z, r * 0.62, r * 0.62, at, 0.3, rib); return at; }
// a dish that looks along +z: a stepped bowl, a horn on three thin legs
function dish(r, face = WHITE, back = PALE) { const g = new THREE.Group(), t = r * 0.13;
  drumZ(g, 0, 0, -t * 2, t, r * 0.42, back); drumZ(g, 0, 0, -t, t, r * 0.72, back); drumZ(g, 0, 0, -t * 0.42, t * 0.3, r * 0.7, face, NOS);
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + Math.PI / 8, p = group(g, Math.cos(a) * r * 0.86, Math.sin(a) * r * 0.86, t * 0.4); p.rotation.z = a; B(p, 0, 0, r * 0.28, t * 1.7, -r * 0.37, r * 0.74, i % 2 ? face : '#e7e5df'); }
  B(g, 0, r * 0.4, r * 0.07, r * 0.8, -r * 0.035, r * 0.07, GREY, NOS); B(g, 0, r * 0.82, r * 0.22, r * 0.22, -r * 0.11, r * 0.22, DARK, NOS); return g; }
const flag = (g, x, y, z, h, c, w = 1.6) => { B(g, x, z, 0.12, 0.12, y, h, PALE); B(g, x + w / 2, z, w, 0.12, y + h - w * 0.62, w * 0.62, c); };
const wing = (g, x, y, z, w, d) => { B(g, x, z, w, d, y, 0.18, COPPER); for (const s of [-1, 1]) B(g, x, z + s * d * 0.24, w * 0.95, d * 0.42, y + 0.1, 0.16, PANEL); };

// ---- the ten models ------------------------------------------------------------------------------------------------------------------------------------
// The station in orbit: the Hub, the modules, the Dome underneath, and the truss with its four solar wings. colour paints the Garden's band; garden: false leaves the Garden out.
export const lantern = (o = {}) => make([60, 20, 24], o, (g, c) => {
  drumX(g, 0, 0, 0, 8, 4, WHITE); for (const s of [-1, 1]) { B(g, s * 4.4, 0, 0.9, 4, -2, 4, TEAL); }
  drumX(g, 11, 0, 0, 12, 3, PALE); drumX(g, -11, 0, 0, 12, 3, WHITE); drumZ(g, 0, 0, 7, 7, 2.6, WHITE); drumZ(g, 0, 0, -7, 7, 2.6, PALE); drumY(g, 0, 0, -7, 3.2, 2.4, WHITE); drumY(g, 0, 0, -7.7, 0.8, 1.9, GLASS);
  if (o.garden !== false) { drumX(g, -23, 0, 0, 11, 3, WHITE); drumX(g, -23, 0, 0, 2.6, 3.25, c); for (const s of [-1, 1]) B(g, -23 + s * 3.4, 0, 2, 6.2, -1, 2, '#9fe3a4', { unlit: true, shadow: false }); }
  B(g, 0, 0, 1.4, 1.4, 4, 4, GREY); B(g, 0, 0, 60, 1.6, 8, 1.6, PALE);
  for (const x of [-25, -14, 14, 25]) { wing(g, x, 9, 6.6, 6.4, 11); wing(g, x, 9, -6.6, 6.4, 11); } for (let i = 0; i < 6; i++) B(g, -5 + i * 2, 0, 1.7, 4.6, 6.4, 0.3, WHITE, NOS); });

// The ship to Mars: a long white ship, its bow at -x, with the round chart room window, two blue wings and one room on its side, the Garden.
// garden: { colour, emblem } is mars.marks.v1's station part; colour paints the band of the Garden, and userData.emblemAt is the place of the emblem on it (a group that looks along +z, 3 metres across), where a page may put the emblem it draws.
export const albatross = (o = {}) => make([56, 14, 40], o, (g, c0) => { const c = (o.garden && o.garden.colour) || c0;
  drumX(g, 0, 0, 0, 40, 3.6, WHITE); for (const x of [-12, 4]) drumX(g, x, 0, 0, 0.8, 3.75, TEAL); drumX(g, -21.4, 0, 0, 3, 3, PALE); drumX(g, -23.6, 0, 0, 1.6, 2, PALE);
  drumZ(g, -15.5, 0.4, 0, 7.9, 2.3, DARK); drumZ(g, -15.5, 0.4, 0, 8.2, 1.9, GLASS, { unlit: true });
  for (const s of [-1, 1]) wing(g, 7, 0, s * 12, 9, 16);
  drumX(g, 21.5, 0, 0, 3, 3, GREY); for (const [a, b] of [[-1.7, -1.7], [1.7, -1.7], [-1.7, 1.7], [1.7, 1.7]]) drumX(g, 24.4, a, b, 3.2, 1.3, DARK);
  drumX(g, -4, -0.4, 6.4, 11, 2.9, WHITE); drumX(g, -4, -0.4, 6.4, 3.4, 3.1, c); for (const s of [-1, 1]) B(g, -4 + s * 3.7, 9.4, 2, 0.3, -1.3, 2, '#9fe3a4', { unlit: true, shadow: false });
  B(g, -4, 9.62, 2.8, 0.2, -1.8, 2.8, '#ffffff', NOS); g.userData.emblemAt = group(g, -4, -0.4, 9.76); });

// The lander: squat and white with a teal band, four wide legs, a bubble window and a ring of small climb engines on top. colour paints the pennant and the band of the hatch.
export const petrel = (o = {}) => make([13, 11, 13], o, (g, c) => {
  drumY(g, 0, 0, 2.6, 4.6, 3.6, WHITE); drumY(g, 0, 0, 3.9, 1.2, 3.75, TEAL); drumY(g, 0, 0, 7.2, 1.5, 2.7, PALE); drumY(g, 0, 0, 8.7, 0.7, 1.5, GREY); drumY(g, 0, 0, 1, 1.6, 1.5, DARK);
  for (const [x, z] of [[2, 2], [-2, 2], [2, -2], [-2, -2]]) drumY(g, x, z, 8.2, 1, 0.5, DARK);
  B(g, 0, 3.6, 3.2, 1.5, 5.3, 1.7, GLASS); B(g, 0, 3.7, 3.7, 0.9, 5, 0.35, WHITE, NOS); B(g, 0, 4.1, 2, 0.35, 2.7, 1.1, c, NOS);
  for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { const l = group(g, a * 3.9, 2.4, b * 3.9); l.rotation.set(-b * 0.55, 0, a * 0.55); B(l, 0, 0, 0.7, 0.7, -2.4, 4.4, PALE); drumY(g, a * 5.2, b * 5.2, 0, 0.5, 1.2, GREY); }
  flag(g, -2.3, 8.5, -0.4, 3.4, c, 1.9); B(g, 0, -3.6, 4.6, 0.7, 4, 2.6, RED, NOS); B(g, 0, -3.7, 1.4, 0.7, 4, 2.6, '#fbfbf6', NOS); });

// The first base: two white floors with a clear front, the control dome on the roof and a small solar field in front (solar: false leaves the field out).
// colour paints the one broad stripe and the flag. The Airlock is at the west end (-x), and the east end (+x) goes into the cliff.
export const base = (o = {}) => make([26, 15, 20], o, (g, c) => {
  B(g, 0, 0, 25, 9, 0, 0.7, GREY); B(g, 0, -0.4, 24, 8, 0.7, 4, WHITE); B(g, 0, -0.4, 21, 7.4, 4.7, 3.9, WHITE); B(g, 0, -0.4, 24.4, 8.4, 4.4, 0.6, PALE); B(g, 0, -0.4, 21.6, 7.9, 8.4, 0.5, PALE);
  B(g, 0, -0.35, 24.3, 8.35, 2.3, 1.3, c); B(g, -5.6, 3.7, 5.6, 0.2, 5.3, 2.3, GLASS, NOS); B(g, 5.6, 3.7, 7, 0.2, 5.3, 2.3, '#ffd9b0', { unlit: true, shadow: false });
  for (const x of [-3.6, 3.2]) B(g, x, 3.75, 4.6, 0.2, 1, 1.2, GLASS, NOS); B(g, -10.2, 3.85, 2.6, 0.4, 0.7, 3, DARK, NOS); B(g, -12.8, -0.4, 2, 5, 0.7, 3.2, PALE);
  glassDome(g, 0, -0.4, 3.4, 3.6, { y: 8.9, n: 3, glass: GLASS, op: 0.6 }); flag(g, 0, 12.6, -0.4, 3, c, 2);
  if (o.solar !== false) for (let i = 0; i < 4; i++) for (const z of [9, 12.4]) { const p = group(g, -7 + i * 4.6, 0.9, z); p.rotation.x = 0.45; B(p, 0, 0, 4, 2.6, 0, 0.2, PANEL); B(g, -7 + i * 4.6, z, 0.3, 0.3, 0, 0.9, GREY, NOS); } });

// The Garden Dome of Mars Farm: white ribs and stepped panes with a green glow, three grow racks inside, and the airlock with a pennant in colour.
// studio: true adds the smaller Studio dome on its east, canteen: true the low white canteen with its window on its north-west.
export const gardenDome = (o = {}) => make([20, 12, 20], o, (g, c) => {
  B(g, 0, 0, 13, 13, 0, 0.3, PALE); for (const x of [-4, 0, 4]) { B(g, x, -Math.abs(x) * -0.3 - 1, 2.6, 1.2, 0.3, 1.3, WHITE); B(g, x, Math.abs(x) * 0.3 - 1, 3, 1.8, 1.6, 1.6, '#4fae4a'); B(g, x, Math.abs(x) * 0.3 - 1, 2.6, 0.5, 4.2, 0.3, '#f7b9d8', { unlit: true, shadow: false }); }
  B(g, -3, 3.6, 3, 2, 0.3, 1.2, '#69bd52'); B(g, 2.6, 4, 2.4, 1.6, 0.3, 1.6, '#3d9445'); B(g, 0.6, 3.2, 0.8, 0.8, 0.3, 1.1, RED);
  glassDome(g, 0, 0, 9, 10, { n: 5, glass: '#b4ecc4' }); B(g, 0, 9.8, 4, 3.4, 0, 3.4, WHITE); B(g, 0, 11.55, 2.2, 0.2, 0.2, 2.5, DARK, NOS); B(g, 0, 9.8, 4.2, 3.6, 2.4, 0.5, TEAL, NOS); flag(g, 1.6, 3.4, 9.8, 4.2, c, 2.2);
  if (o.studio) { glassDome(g, 15.5, 0, 5, 6, { n: 4, glass: '#b4ecc4' }); B(g, 10, 0, 3, 2.4, 0, 2.4, WHITE); B(g, 15.5, 0, 4, 2, 0.3, 0.9, '#8a5a3c', NOS); }
  if (o.canteen) { B(g, -10, -9, 10, 7, 0, 4, WHITE); B(g, -10, -9, 9, 6, 4, 0.9, PALE); B(g, -10, -5.4, 8, 0.2, 1.2, 1.9, '#ffd9b0', { unlit: true, shadow: false }); B(g, -4.9, -6, 3, 2.4, 0, 2.6, WHITE); } });

// A radio mast: a white lattice tower with a striped top, a lamp and one dish (userData.dish, which may turn). colour paints the dish's rim.
export const mast = (o = {}) => make([6, 21, 6], o, (g, c) => { B(g, 0, 0, 5, 5, 0, 0.6, GREY);
  const n = 5, dh = 2.9; for (let i = 0; i < n; i++) { const w = 1.7 - i * 0.26, w2 = w - 0.13; for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) B(g, a * w2, b * w2, 0.32, 0.32, 0.6 + i * dh, dh, WHITE); B(g, 0, 0, w * 2.1, w * 2.1, 0.6 + (i + 1) * dh - 0.28, 0.28, PALE); }
  const top = 0.6 + n * dh; ['#d6452f', '#fbfbf6', '#d6452f'].forEach((s, i) => B(g, 0, 0, 1.1, 1.1, top + i * 1.1, 1.1, s)); B(g, 0, 0, 0.6, 0.6, top + 3.3, 0.7, '#ff9d86', { unlit: true, shadow: false });
  const d = group(g, 0, top - 1.6, 0), f = dish(1.9); f.position.z = 1.5; d.add(f); drumZ(f, 0, 0, 0.32, 0.2, 0.55, c, NOS); d.rotation.x = -0.15; g.userData.dish = d; });

// The Signal House with the Big Dish beside it on its east. userData.dish is the turning part. colour paints the flag. house: false or dish: false leaves one of them out.
export const signalHouse = (o = {}) => make([33, 24, 18], o, (g, c) => { const both = o.house !== false && o.dish !== false, hx = both ? -9 : 0, dx = both ? 7 : 0;
  if (o.house !== false) { B(g, hx, 0, 14, 10, 0, 5, WHITE); B(g, hx, 0, 12.4, 11, 0, 4.6, WHITE); B(g, hx, 0, 14.5, 10.6, 4.7, 0.7, TEAL); B(g, hx, 0, 12, 8.6, 5.4, 4.4, WHITE); B(g, hx, 0.3, 12.8, 9.6, 9.6, 0.7, TEAL); B(g, hx, 0, 9, 6, 10.3, 0.6, PALE);
    B(g, hx, 4.4, 10.4, 0.3, 6.3, 2.5, GLASS, NOS); B(g, hx, -4.4, 10.4, 0.3, 6.3, 2.5, GLASS, NOS); B(g, hx + 2.8, 5.55, 4.6, 0.2, 1.4, 1.9, GLASS, NOS); B(g, hx - 3.6, 5.6, 2.2, 0.3, 0, 3.1, DARK, NOS); flag(g, hx - 4.6, 10.3, 0, 5.4, c, 3); }
  if (o.dish !== false) { B(g, dx, 0, 9, 9, 0, 0.8, GREY); for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) { const l = group(g, dx + a * 2.7, 0.8, b * 2.7); l.rotation.set(-b * 0.2, 0, a * 0.2); B(l, 0, 0, 0.7, 0.7, 0, 8.4, WHITE); } for (const y of [3.4, 6.2]) B(g, dx, 0, 5.4 - y * 0.42, 5.4 - y * 0.42, y, 0.5, PALE);
    const d = group(g, dx, 9.6, 0); B(d, 0, 0, 3, 3, -0.8, 2, TEAL); const f = dish(8.4); f.position.set(0, 4.4, 2.2); f.rotation.x = -0.75; d.add(f); g.userData.dish = d; } });

// The Field Greenhouse: a long clear tunnel with a pink glow. It lies along x with its door at +x. colour paints the sign over the door.
export const fieldGreenhouse = (o = {}) => make([26, 6, 9], o, (g, c) => { B(g, 0, 0, 25, 9, 0, 0.5, PALE);
  for (const z of [-2.3, 2.3]) { B(g, 0, z, 22, 2, 0.5, 1.1, '#4fae4a'); for (const x of [-7.5, 0, 7.5]) B(g, x, z, 5.5, 0.6, 3.1, 0.25, '#ff9fce', { unlit: true, shadow: false }); }
  B(g, 0, 0, 24, 8, 0.5, 2.8, '#f3cfe2', { op: 0.42 }); B(g, 0, 0, 24, 6.2, 3.3, 1.3, '#f3cfe2', { op: 0.42 }); B(g, 0, 0, 24, 3.6, 4.6, 0.7, '#f3cfe2', { op: 0.5 });
  for (let i = 0; i < 6; i++) { const x = -12 + i * 4.8; for (const s of [-1, 1]) { B(g, x, s * 4, 0.4, 0.4, 0.5, 2.9, WHITE); B(g, x, s * 3.1, 0.4, 2, 3.2, 0.3, WHITE, NOS); B(g, x, s * 3.05, 0.4, 0.35, 3.3, 1.4, WHITE); B(g, x, s * 1.8, 0.4, 0.35, 4.6, 0.8, WHITE, NOS); } B(g, x, 0, 0.4, 6.4, 4.5, 0.3, WHITE, NOS); B(g, x, 0, 0.4, 3.8, 5.2, 0.35, WHITE); }
  B(g, 13, 0, 1.8, 3.6, 0, 3.6, WHITE); B(g, 13, 0, 2, 3.8, 3, 0.7, c); B(g, 13.95, 0, 0.15, 2, 0.2, 2.6, DARK, NOS); });

// The open buggy that seats five, its front at -x. colour paints its side band. userData.wheels are the six wheels, which turn about z.
export const buggy = (o = {}) => make([6, 3.4, 3.6], o, (g, c) => { B(g, 0, 0, 5.4, 2.2, 0.9, 0.45, WHITE); B(g, 0, 0, 5.5, 2.3, 1, 0.2, c); B(g, -2.5, 0, 0.7, 2.1, 1.35, 0.5, WHITE); B(g, -2.9, 0, 0.12, 1.5, 1.3, 0.3, '#fff3dc', { unlit: true, shadow: false });
  for (const [x, z] of [[-1.2, 0.55], [-1.2, -0.55], [0.3, 0.7], [0.3, 0], [0.3, -0.7]]) { B(g, x, z, 0.6, 0.6, 1.35, 0.25, TEAL, NOS); B(g, x + 0.32, z, 0.14, 0.6, 1.35, 0.95, TEAL, NOS); }
  B(g, 1.9, 0, 1.6, 2, 1.35, 0.2, GREY); for (const z of [-1, 1]) { B(g, 0.8, z, 0.12, 0.12, 1.3, 1.9, PALE, NOS); B(g, -1.9, z, 0.12, 0.12, 1.3, 1.9, PALE, NOS); } B(g, -0.55, 0, 2.9, 2.2, 3.2, 0.12, WHITE);
  g.userData.wheels = []; for (const x of [-2, 0, 2]) for (const s of [-1, 1]) { const w = group(g, x, 0.62, s * 1.45); drumZ(w, 0, 0, 0, 0.5, 0.62, DARK); drumZ(w, 0, 0, s * 0.27, 0.06, 0.28, PALE, NOS); g.userData.wheels.push(w); } });

// The city's white tram, long along x, with a band in the city's flag colour. rail: true puts it on a short piece of its raised rail.
export const tram = (o = {}) => make([14, 4, 3], o, (g, c) => { const y = o.rail ? 3.6 : 0; if (o.rail) { B(g, 0, 0, 22, 0.9, 3, 0.6, PALE); for (const x of [-8, 0, 8]) B(g, x, 0, 0.8, 0.8, 0, 3, GREY); }
  B(g, 0, 0, 11.6, 2.8, y + 0.3, 3, WHITE); B(g, 0, 0, 13.4, 2.5, y + 0.4, 2.2, WHITE); B(g, 0, 0, 11.8, 2.95, y + 0.9, 0.6, c); B(g, 0, 0, 10.6, 2.4, y + 3.3, 0.35, PALE);
  for (let i = 0; i < 4; i++) B(g, -4 + i * 2.66, 0, 2, 2.92, y + 1.75, 1.05, GLASS, NOS); for (const s of [-1, 1]) B(g, s * 6.3, 0, 0.9, 2.1, y + 1.4, 1, GLASS, NOS); });

export const FAR = { lantern, albatross, petrel, base, gardenDome, mast, signalHouse, fieldGreenhouse, buggy, tram };
