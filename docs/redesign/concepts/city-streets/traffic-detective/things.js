// The things that Traffic Detective puts into the shared district: signs, vehicles, the people of the five journeys,
// the five pins and the plan on the noticeboard. Nothing here decides how the part is played; part.js does that.
// Every word drawn here is a placeholder.
import { THREE, B, blk, group, fig, soft, FAMILY, SHIRTS, SKIN, HAIR } from '../../level-kit/blocks.js';
import { GRID, COLS, ROWS } from '../district/layout.js';
import { tag } from '../alive/alive.js';   // everything a child sees responds (../ALIVE-PLAN.md)

export const INK = '#1f2a44', NO = { shadow: false };
const FONT = (px, w = 800) => `${w} ${px}px "Bricolage", "Inter", "Trebuchet MS", system-ui, sans-serif`;
export const text = (k, s, x, y, px, col = INK, align = 'left', w = 800) => { k.font = FONT(px, w); k.fillStyle = col; k.textAlign = align; k.textBaseline = 'alphabetic'; k.fillText(s, x, y); };
export const rr = (k, x, y, w, h, r, fill, stroke, lw = 4) => { k.beginPath(); k.roundRect(x, y, w, h, r); if (fill) { k.fillStyle = fill; k.fill(); } if (stroke) { k.strokeStyle = stroke; k.lineWidth = lw; k.stroke(); } };

// A flat sign drawn with the 2D canvas. x, y, z is its middle and it faces +z before turning by ry. paint(fn) draws it again.
export function sign(parent, x, y, z, w, h, draw, { ry = 0, px = 160, tint = '#dcd7cb' } = {}) {
  const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(h * px); const k = c.getContext('2d'); draw(k, c.width, c.height);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, color: tint })); m.position.set(x, y, z); m.rotation.y = ry; parent.add(m);
  m.paint = (fn) => { k.clearRect(0, 0, c.width, c.height); fn(k, c.width, c.height); t.needsUpdate = true; }; return m;
}

// ---- vehicles: every one is built facing +x ---------------------------------------------------------------------------------------------
const hotRed = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff3020').multiplyScalar(2.4) }), dimRed = new THREE.MeshBasicMaterial({ color: '#7c2a26' }), lampM = new THREE.MeshBasicMaterial({ color: '#fff1c0' });
function lamps(c, front, back, half) { const br = []; for (const sz of [-half, half]) { blk(c, front, sz, 0.06, 0.42, 0.6, 0.22, '#fff', { shadow: false, mat: lampM }); br.push(blk(c, back, sz, 0.07, 0.46, 0.58, 0.26, '#f00', { shadow: false, mat: dimRed })); } br.push(blk(c, back, 0, 0.06, half * 2 - 0.5, 0.64, 0.14, '#f00', { shadow: false, mat: dimRed }));
  c.brake = (on) => { for (const m of br) m.material = on ? hotRed : dimRed; }; }
const wheels = (c, xs, zs, r = 0.72) => { for (const sx of xs) for (const sz of zs) B(c, sx, sz, r, 0.3, 0, r, INK); };
// Traffic is kept dull on purpose: the bus and the people are the bright things.
const DULL = ['#c9952f', '#5c6570', '#3d6fa8', '#8a8f98', '#a9503c', '#d6d0c2', '#6a7480', '#4d6b58', '#74685a'];
export function car(parent, i = 0) { const c = group(parent, 0, 0.1, 0), col = DULL[i % DULL.length];
  B(c, 0, 0, 4.2, 1.9, 0.32, 0.66, col, { raw: true }); B(c, -0.3, 0, 2.4, 1.7, 0.98, 0.58, '#27344e'); B(c, -0.3, 0, 2.5, 1.76, 1.56, 0.1, col, { raw: true });
  wheels(c, [-1.35, 1.35], [-0.86, 0.86]); lamps(c, 2.11, -2.11, 0.6); return tag(c, 'car'); }
export function plainVan(parent, i = 0) { const c = group(parent, 0, 0.1, 0), v = ['#d6d0c2', '#c9bfa9', '#9aa3ad'][i % 3];
  B(c, -0.5, 0, 3.3, 2, 0.34, 2.0, v, { raw: true }); B(c, 1.6, 0, 0.9, 2, 0.34, 1.3, v, { raw: true }); B(c, 1.72, 0, 0.7, 1.8, 1.0, 0.6, '#27344e'); wheels(c, [-1.35, 1.35], [-0.9, 0.9]); lamps(c, 2.06, -2.16, 0.65); return tag(c, 'car', { voice: 'van' }); }

// The driver's own car has an open top, so that the driver can be seen from every side. who(parent) puts the driver in.
export function openCar(parent, colour = '#d8452e') { const c = group(parent, 0, 0.1, 0);
  B(c, 0, 0, 4.2, 1.9, 0.32, 0.66, colour, { raw: true }); B(c, -1.55, 0, 1.1, 1.9, 0.98, 0.34, colour, { raw: true }); for (const sz of [-0.9, 0.9]) B(c, -0.2, sz, 1.7, 0.12, 0.98, 0.4, colour, { raw: true });
  B(c, 1.45, 0, 1.3, 1.9, 0.98, 0.1, colour, { raw: true }); for (const sz of [-0.88, 0.88]) B(c, 0.82, sz, 0.1, 0.1, 0.98, 0.78, INK); B(c, 0.82, 0, 0.1, 1.86, 1.72, 0.1, INK);
  blk(c, 0.82, 0, 0.04, 1.66, 1.02, 0.7, '#cfe8f5', { shadow: false, mat: soft('#cfe8f5', 0.28) }); B(c, 0.52, 0.42, 0.12, 0.5, 1.12, 0.36, INK); B(c, -0.75, 0, 0.3, 1.5, 0.5, 0.7, '#3a3f52');
  wheels(c, [-1.35, 1.35], [-0.86, 0.86]); lamps(c, 2.11, -2.11, 0.6); c.seat = group(c, -0.42, 0.44, 0.42); c.seat.rotation.y = Math.PI / 2; return tag(c, 'car'); }

// The delivery van of the fifth journey: a white box with an orange band, and a cab with open sides so that its driver can be seen.
export function heroVan(parent) { const c = group(parent, 0, 0.1, 0), white = '#f1ece0', band = '#f08a1c';
  B(c, -0.75, 0, 3.4, 2.1, 0.36, 2.2, white, { raw: true }); B(c, -0.75, 0, 3.44, 2.14, 1.1, 0.4, band, { raw: true }); B(c, 1.6, 0, 1.3, 2.1, 0.36, 0.72, white, { raw: true }); B(c, 2.0, 0, 0.5, 2.1, 1.08, 0.2, white, { raw: true });
  for (const sz of [-1, 1]) { B(c, 2.18, sz, 0.1, 0.1, 1.08, 1.2, INK); B(c, 0.98, sz, 0.1, 0.1, 1.08, 1.2, INK); } B(c, 1.6, 0, 1.36, 2.14, 2.28, 0.14, white, { raw: true });
  blk(c, 2.2, 0, 0.04, 1.9, 1.3, 0.96, '#cfe8f5', { shadow: false, mat: soft('#cfe8f5', 0.25) }); B(c, 1.95, 0.45, 0.1, 0.46, 1.34, 0.34, INK);
  wheels(c, [-1.6, 1.5], [-0.95, 0.95], 0.78); lamps(c, 2.27, -2.47, 0.7); c.seat = group(c, 1.42, 0.62, 0.45); c.seat.rotation.y = Math.PI / 2; return tag(c, 'car', { voice: 'van' }); }

// The bus: bright, with a side that lifts away, and twenty passengers in two rows of ten. The driver sits in a closed cab at the front and is not one of the twenty.
export function bus(parent, riders) { const b = group(parent, 0, 0.1, 0), teal = '#16a3a3', cream = '#fbf5e6', FL = 0.92, H = 2.85, STEP = 0.88;
  B(b, 0, 0, 11, 2.7, 0.42, 0.5, teal, { raw: true }); B(b, 0, 0, 11.04, 2.74, FL - 0.06, 0.12, '#ffd257', { raw: true }); wheels(b, [-3.4, 3.4], [-1.26, 1.26], 1.05);
  B(b, -5.42, 0, 0.16, 2.7, FL, H, teal, { raw: true });                                                               // the back
  B(b, 0, -1.3, 11, 0.1, FL, 0.9, teal, { raw: true }); for (let i = 0; i < 7; i++) B(b, -5.4 + i * 1.8, -1.3, 0.2, 0.12, FL + 0.9, H - 0.9, teal, { raw: true }); blk(b, 0, -1.3, 10.8, 0.05, FL + 0.9, H - 1, '#cfe8f5', { shadow: false, mat: soft('#bfe2f2', 0.35) });   // the far side
  B(b, 4.82, 0, 1.36, 2.7, FL, 0.95, teal, { raw: true }); B(b, 4.2, 0, 0.12, 2.6, FL, H, cream, { raw: true }); blk(b, 5.46, 0, 0.05, 2.4, FL + 1.0, H - 1.05, '#cfe8f5', { shadow: false, mat: soft('#cfe8f5', 0.3) }); for (const sz of [-1.3, 1.3]) B(b, 5.4, sz, 0.14, 0.14, FL + 0.95, H - 0.95, teal, { raw: true });   // the cab
  fig(group(b, 4.75, FL - 0.25, 0.3), 0, 0, 0, { k: 1.05, shirt: '#1f2a44', legs: '#1f2a44', skin: SKIN[2], hair: HAIR[0], cap: '#1f2a44', sit: true, turn: Math.PI / 2 });
  const roof = B(b, 0, 0, 11, 2.7, FL + H, 0.24, cream, { raw: true }); B(b, 0, 0, 11.04, 0.1, FL + H, 0.1, teal, NO);
  B(b, -0.6, -0.72, 9.4, 0.6, FL, STEP, '#3f6f8f', { raw: true });                                                    // the high step that the back row stands on, so that every head and shirt can be seen above the front row
  B(b, -0.6, 0.5, 9.4, 0.5, FL, 0.42, '#3f6f8f', { raw: true });                                                      // the bench of the front row
  const side = group(b, 0, 0, 0); B(side, 0, 1.3, 11, 0.1, FL, 0.9, teal, { raw: true }); for (let i = 0; i < 7; i++) B(side, -5.4 + i * 1.8, 1.3, 0.2, 0.12, FL + 0.9, H - 0.9, teal, { raw: true });
  b.glass = blk(side, -0.6, 1.3, 9.4, 0.05, FL + 0.9, H - 1, '#cfe8f5', { shadow: false, mat: soft('#bfe2f2', 0.2) }); B(side, 4.6, 1.31, 1.2, 0.1, FL, H - 0.1, '#ffd257', { raw: true });
  const edge = group(b, 0, 0, 0); for (const [x, y, w, h] of [[-0.6, FL + 0.02, 9.9, 0.14], [-0.6, FL + H - 0.12, 9.9, 0.14], [-5.5, FL + 0.02, 0.14, H], [4.3, FL + 0.02, 0.14, H]]) blk(edge, x, 1.36, w, 0.1, y, h, '#ffdf3d', { shadow: false, mat: new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffdf3d').multiplyScalar(1.35) }) });
  const people = []; for (let i = 0; i < 20; i++) { const back = i < 10, x = -4.75 + (i % 10) * 0.92, h = group(b, x, back ? FL + STEP : FL, back ? -0.72 : 0.5), sp = riders(i); fig(h, 0, 0, 0, { ...sp, k: back ? Math.min(sp.k, 1.04) : sp.k, sit: !back }); h.userData.y = h.position.y; people.push(tag(h, 'person', { size: 'grown' })); }
  lamps(b, 5.53, -5.53, 0.8); b.side = side; b.edge = edge; b.people = people; b.roof = roof; b.headY = [0.1 + FL + STEP + 1.95, 0.1 + FL + 1.75];
  b.open = (k) => { side.position.y = k * (H + 0.4); roof.castShadow = k < 0.2; side.traverse((m) => { if (m.isMesh) m.castShadow = k < 0.2; }); }; return tag(b, 'bus'); }

// ---- the people of the five journeys. They are told apart by colour, by what they wear and by what they carry, never by a name ---------
export const WHO = {
  driver: { ...FAMILY[2] },                                                                                             // a grown-up of the family, in green
  child: { ...FAMILY[0], pack: '#ffd257' }, parent: { ...FAMILY[1] },                                                  // the family's child with the yellow rucksack, and the other grown-up
  nurse: { k: 1.24, shirt: '#7fd0c8', legs: '#5fb5ad', skin: SKIN[1], hair: HAIR[3], hat: '#ffffff', bag: '#e0503a' }, // pale green uniform, white hat, red bag
  rider: { k: 1.12, shirt: '#c2408a', legs: '#5a3a6a', skin: SKIN[3], hair: '#e9e6df', long: true, bag: '#ffd257' },   // white hair, pink coat, shopping bag
  van: { k: 1.26, shirt: '#f08a1c', legs: '#3a3f52', skin: SKIN[0], hair: HAIR[4], cap: '#1f2a44' },                   // orange jacket and a dark cap
};
export const anyone = (i) => ({ k: 1.02 + (i % 4) * 0.05, shirt: SHIRTS[(i * 5 + 1) % 6], legs: ['#2b3a55', '#4a556e', '#6b4a2c'][i % 3], skin: SKIN[i % 4], hair: HAIR[(i * 3 + 1) % 5], long: i % 3 === 1, hat: i % 6 === 4 ? '#e9ad1c' : undefined });
// A person who can be given a new pose or mood: set({ sad: true, arms: [...] }) builds the figure again in the same place.
export function person(parent, spec, x, y, z, o = {}) { const g = tag(group(parent, x, y, z), 'person', { size: spec.k < 1 ? 'child' : 'grown' }), p = { g, spec, o: {}, set(n = {}) { p.o = { ...p.o, ...n }; g.clear(); const { turn, ...rest } = p.o; fig(g, 0, 0, 0, { ...spec, ...rest }); if (turn !== undefined) g.rotation.y = turn; if (p.o.parcel) { B(g, 0, 0.55 * spec.k, 0.7, 0.6, 0.62 * spec.k, 0.5, '#b98a55'); } return p; } }; return p.set(o); }

// ---- the five pins: each has its own outline and its own picture, so that no pin is told from another by colour alone ---------------------
export const PINS = [['queue', 'A queue'], ['crossing', 'A crossing'], ['far', 'Far from a stop'], ['full', 'A full bus'], ['bay', 'No place to stop']];
export function drawPin(k, kind, S) { const u = S / 100, red = '#d9482f'; k.save(); k.lineJoin = 'round'; k.lineWidth = 6 * u; k.strokeStyle = INK; k.fillStyle = '#ffffff'; k.beginPath();
  if (kind === 'queue') k.roundRect(4 * u, 22 * u, 92 * u, 56 * u, 10 * u);                               // a wide plate
  else if (kind === 'crossing') k.rect(12 * u, 12 * u, 76 * u, 76 * u);                                    // a square
  else if (kind === 'far') { k.moveTo(50 * u, 5 * u); k.lineTo(94 * u, 40 * u); k.lineTo(94 * u, 94 * u); k.lineTo(6 * u, 94 * u); k.lineTo(6 * u, 40 * u); k.closePath(); }   // a house
  else if (kind === 'full') k.arc(50 * u, 50 * u, 45 * u, 0, 7);                                           // a circle
  else { k.moveTo(50 * u, 4 * u); k.lineTo(96 * u, 50 * u); k.lineTo(50 * u, 96 * u); k.lineTo(4 * u, 50 * u); k.closePath(); }   // a diamond
  k.fill(); k.stroke(); const R = (x, y, w, h, c = red, r = 0) => { k.fillStyle = c; k.beginPath(); k.roundRect(x * u, y * u, w * u, h * u, r * u); k.fill(); };
  if (kind === 'queue') for (const x of [12, 39, 66]) { R(x, 44, 22, 14, red, 4); R(x + 5, 37, 12, 9, INK, 3); }
  else if (kind === 'crossing') for (const x of [22, 37, 52, 67]) R(x, 24, 9, 52, INK);
  else if (kind === 'far') { R(34, 54, 32, 28, red); k.fillStyle = INK; k.beginPath(); k.moveTo(28 * u, 56 * u); k.lineTo(50 * u, 36 * u); k.lineTo(72 * u, 56 * u); k.fill(); }
  else if (kind === 'full') { R(22, 36, 56, 28, red, 6); for (const x of [28, 40, 52, 64]) R(x, 41, 8, 9, '#ffffff', 2); R(30, 62, 9, 9, INK, 4.5); R(61, 62, 9, 9, INK, 4.5); }
  else { k.strokeStyle = INK; k.lineWidth = 6 * u; k.setLineDash([8 * u, 6 * u]); k.strokeRect(30 * u, 36 * u, 40 * u, 28 * u); k.setLineDash([]); k.strokeStyle = red; k.lineWidth = 8 * u; k.beginPath(); k.moveTo(36 * u, 40 * u); k.lineTo(64 * u, 60 * u); k.moveTo(64 * u, 40 * u); k.lineTo(36 * u, 60 * u); k.stroke(); }
  k.restore(); }
export const pinCanvas = (kind, S = 100) => { const c = document.createElement('canvas'); c.width = c.height = S; drawPin(c.getContext('2d'), kind, S); return c; };

// ---- the plan on the noticeboard ------------------------------------------------------------------------------------------------------------
// It is drawn from the district's own layout, so every place is where the town has it. It shows columns 2.5 to 25.5 and rows 5.5 to 19.5.
export const PW = 1600, PH = 974, C0 = 2.5, R0 = 5.5, PXS = PW / 23;
export const toPlan = (x, z) => [((x / 6 + 13) - C0 + 0.5) * PXS, ((z / 6 + 11) - R0 + 0.5) * PXS];   // from a place in the town to a place on the plan
const KIND = { road: '#8d93a0', bridge: '#8d93a0', cross: '#8d93a0', river: '#9fc6dd', park: '#bcdc9c', tree: '#bcdc9c', pond: '#9fc6dd', band: '#bcdc9c', gate: '#bcdc9c', shop: '#e6c9a6', awn: '#f3ead6', block: '#d9cfba', home: '#eec3ad', far: '#eec3ad',
  tower: '#c9775a', school: '#f0cf6a', office: '#bfd3d6', depot: '#cbbfd6', hosp: '#ffffff', rise: '#d5dfbf', pave: '#f3ead6', stop: '#f3ead6' };
const man = (k, x, y, h, col = INK) => { k.fillStyle = col; k.beginPath(); k.arc(x, y + h * 0.2, h * 0.2, 0, 7); k.fill(); k.beginPath(); k.roundRect(x - h * 0.22, y + h * 0.44, h * 0.44, h * 0.56, h * 0.12); k.fill(); };
const MEN = ['#2e6fb5', '#c2408a', '#2e9b5a', '#d9482f', '#7a55b8', '#b9781c'];
// rows of figures, ten to a row, so that they can be counted: gives back the width and height used
function men(k, x, y, n, h, i0 = 0) { const step = h * 0.62; for (let i = 0; i < n; i++) man(k, x + (i % 10) * step + step / 2, y + Math.floor(i / 10) * (h + 8), h, MEN[(i + i0) % 6]); return [Math.min(n, 10) * step, Math.ceil(n / 10) * (h + 8)]; }
function bubble(k, x, y, w, h, tx, ty) { k.strokeStyle = INK; k.lineWidth = 5; k.beginPath(); k.moveTo(Math.max(x + 20, Math.min(x + w - 20, tx)), ty < y ? y : y + h); k.lineTo(tx, ty); k.stroke(); rr(k, x, y, w, h, 16, '#ffffff', INK, 5); }
const carIcon = (k, x, y, faint, w = 46) => { rr(k, x - w / 2, y - 12, w, 24, 8, faint ? '#dfe1e5' : '#5c6675', faint ? '#b4bac3' : INK, 3); if (!faint) rr(k, x - 8, y - 8, 18, 16, 4, '#cfe3f2'); };
// mode: 'cars' (what Florence was first asked to count), 'vehicles' or 'people'
export function drawPlan(mode, n = 99) { return (k) => { k.fillStyle = '#efe6d0'; k.fillRect(0, 0, PW, PH);
  for (let r = 5; r <= 20 && r < ROWS; r++) for (let c = 2; c < COLS; c++) { const kind = GRID[r][c], col = KIND[kind]; if (!col) continue; k.fillStyle = col; k.fillRect((c - C0) * PXS - 0.5, (r - R0) * PXS - 0.5, PXS + 1, PXS + 1); }
  const P = (x, z) => toPlan(x, z), lab = (s, x, z, px = 40, col = '#5a6072') => { const [a, b] = P(x, z); text(k, s, a, b, px, col, 'center', 700); };
  // repair 1 Dec 2026: the place names are drawn larger so they can be read on the board; Homes sits further right so the bus bubble no longer covers it, River sits inside the left edge, and Far homes sits above the frame
  // repair 2 Dec 2026: the two Shops names sit to the right of the counting bubbles (the upper one just above its row of shops), Homes moves a little further right of the bus bubble, and the 14 cars box sits further left, so no bubble covers a place name
  lab('Shops', -18, -18, 58); lab('Shops', -16, 13.8, 58); lab('School', 15, -22, 58); lab('Park', -15, 38, 60, '#3d7a2c'); lab('Far homes', 30, 44.5, 56); lab('Homes', -19.5, -24, 58); lab('River', -59, 30, 44, '#3f78a8'); lab('Offices', 54, -14, 52); lab('Garage', 18, 16.5, 54);
  { const [a, b] = P(-6, -6); rr(k, a - 24, b - 24, 48, 48, 6, '#ffffff', INK, 4); text(k, '8:00', a, b + 8, 19, INK, 'center'); text(k, 'Clock tower', a, b - 34, 36, '#5a6072', 'center', 700); }
  rr(k, 0, 0, PW, 84, 0, '#1f2a44'); text(k, mode === 'cars' ? 'Florence counted the cars' : mode === 'vehicles' ? 'Florence counted the vehicles' : 'Florence counted the people', 36, 60, 54, '#ffffff'); text(k, 'Monday, 8 o\'clock to quarter past', PW - 36, 58, 34, '#ffe14a', 'right', 700);
  const faint = mode === 'people', [qx, qy] = P(-12.5, 0), step = PXS * 5 / 6;
  for (let i = 0; i < 7; i++) for (const dz of [-15, 15]) carIcon(k, qx - i * step, qy + dz, faint);
  if (mode !== 'people') { k.beginPath(); k.arc(...P(-10.8, 0), 44, 0, 7); k.lineWidth = 9; k.strokeStyle = '#c23a4a'; k.stroke(); const [a, b] = P(-42, 9); rr(k, a - 150, b, 300, 84, 16, '#ffffff', '#c23a4a', 7); text(k, '14 cars', a, b + 62, 60, '#b02a3a', 'center'); }
  if (mode === 'vehicles' && n >= 1) { const [a, b] = P(-51, -4.5); rr(k, a - 62, b - 15, 124, 30, 9, '#16a3a3', INK, 4); text(k, '1 bus', a, b - 28, 44, INK, 'center'); } if (mode === 'vehicles' && n >= 2) { const [c, d] = P(-19.5, 18); rr(k, c - 30, d - 15, 60, 30, 7, '#f1ece0', INK, 4); text(k, '1 van', c + 44, d + 14, 44, INK, 'left'); const [e, f] = P(18, 30); rr(k, e - 250, f - 60, 500, 96, 16, '#ffffff', INK, 5); text(k, '16 vehicles in all', e, f + 6, 54, INK, 'center'); }
  if (mode === 'people') { const H = 58;
    if (n >= 2) { const [tx, ty] = P(-36, -4.5); bubble(k, 40, 100, 400, 196, tx, ty - 10); text(k, 'On the bus: 20', 60, 150, 44); men(k, 62, 164, 20, H); }
    if (n >= 3) { const [tx, ty] = P(-27, -7.5); text(k, 'Left at the stop: 4', tx + 96, ty - 64, 40); men(k, tx - 6, ty - 62, 4, 50, 2); }
    if (n >= 4) { const [tx, ty] = P(-6, 3.4); men(k, tx - 30, ty - 4, 2, 50, 3); text(k, 'Waiting to cross: 2', tx + 44, ty + 40, 40); }
    if (n >= 1) { const [tx, ty] = P(-30, 2); bubble(k, 40, ty + 28, 430, 196, tx, ty + 14); text(k, 'In the 14 cars: 17', 60, ty + 78, 44); men(k, 62, ty + 92, 17, H, 1); }
    if (n >= 6) { const [tx, ty] = P(-19.5, 18); rr(k, tx - 30, ty - 15, 60, 30, 7, '#f1ece0', INK, 4); man(k, tx + 52, ty - 28, 50, MEN[5]); text(k, 'In the van: 1', tx + 84, ty + 16, 40); }
    if (n >= 5) { const [tx, ty] = P(38, 39.6); man(k, tx, ty - 58, 50, MEN[2]); text(k, 'Walking from the far homes: 1', tx - 20, ty - 70, 40, INK, 'center'); } }
  k.strokeStyle = '#8a5f38'; k.lineWidth = 10; k.strokeRect(5, 5, PW - 10, PH - 10); }; }
