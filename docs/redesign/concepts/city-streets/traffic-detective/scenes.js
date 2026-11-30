// Posed still pictures for the six wireframe screens of Traffic Detective (City Streets). Open scenes.html?s=1 to ?s=6.
// This is not a playable part: there is no game logic and no band. It uses the kit's blocks, stage and lighting unchanged.
// The place follows the district in ../opening-and-recap/outline.md: Cross Street runs west to east (x), a narrower street
// crosses it, the clock tower stands on the corner, the shops line Cross Street west of the crossroads, the school is one
// block north (north is -z), the work district is the east end and the hospital is on a rise in the north-east.
// Every word in a picture is a placeholder.
import { THREE, B, blk, group, fig, place, M, texBox, tileMat, wallMat, FAMILY, SHIRTS, SKIN, HAIR, soft } from '../../level-kit/blocks.js';
import { newScene, setScene, start, plate, glowMarks, renderer, QS } from '../../level-kit/stage.js';
import { setPlace } from '../../level-kit/shell.js';

const S = +(QS.get('s') || 1), INK = '#1f2a44', YEL = '#ffdf3d';
setPlace({ label: 'The words in this picture are placeholders.' });

// ---- small helpers ------------------------------------------------------------------------------------------------------------------------
// a flat sign drawn with the 2D canvas: x, y, z is its middle, and it faces +z before turning by ry
function sign(parent, x, y, z, w, h, draw, { ry = 0, px = 160, unlit = false } = {}) { const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(h * px); draw(c.getContext('2d'), c.width, c.height);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), unlit ? new THREE.MeshBasicMaterial({ map: t }) : new THREE.MeshLambertMaterial({ map: t })); m.position.set(x, y, z); m.rotation.y = ry; m.receiveShadow = true; parent.add(m); return m; }
const FONT = (px, w = 800) => `${w} ${px}px "Baloo 2", "Nunito", "Trebuchet MS", system-ui, sans-serif`;
const text = (k, s, x, y, px, col = INK, align = 'left', w = 800) => { k.font = FONT(px, w); k.fillStyle = col; k.textAlign = align; k.textBaseline = 'alphabetic'; k.fillText(s, x, y); };
const rr = (k, x, y, w, h, r, fill, stroke, lw = 4) => { k.beginPath(); k.roundRect(x, y, w, h, r); if (fill) { k.fillStyle = fill; k.fill(); } if (stroke) { k.strokeStyle = stroke; k.lineWidth = lw; k.stroke(); } };
function clockFace(hour, min) { return (k, W, H) => { k.fillStyle = '#fbf5e6'; k.fillRect(0, 0, W, H); const cx = W / 2, cy = H / 2, r = W * 0.44; k.beginPath(); k.arc(cx, cy, r, 0, 7); k.fillStyle = '#ffffff'; k.fill(); k.lineWidth = W * 0.05; k.strokeStyle = INK; k.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; k.beginPath(); k.moveTo(cx + Math.sin(a) * r * 0.8, cy - Math.cos(a) * r * 0.8); k.lineTo(cx + Math.sin(a) * r * 0.93, cy - Math.cos(a) * r * 0.93); k.lineWidth = W * (i % 3 ? 0.025 : 0.05); k.stroke(); }
  const hand = (a, len, lw) => { k.beginPath(); k.moveTo(cx, cy); k.lineTo(cx + Math.sin(a) * r * len, cy - Math.cos(a) * r * len); k.lineWidth = W * lw; k.lineCap = 'round'; k.stroke(); };
  hand((hour + min / 60) * Math.PI / 6, 0.5, 0.075); hand(min * Math.PI / 30, 0.78, 0.05); k.beginPath(); k.arc(cx, cy, W * 0.05, 0, 7); k.fillStyle = INK; k.fill(); }; }
const tree = (g, x, z, k = 1, gold = false) => { B(g, x, z, 0.5 * k, 0.5 * k, 0, 2.4 * k, '#7a5230'); B(g, x, z, 2.8 * k, 2.8 * k, 2.2 * k, 2.2 * k, gold ? '#e2a534' : '#4fae48', { tex: 'leaf' }); B(g, x + 0.2 * k, z - 0.1 * k, 1.8 * k, 1.8 * k, 4.2 * k, 1.3 * k, gold ? '#eebb4a' : '#62bd52', { tex: 'leaf' }); };
// a car that faces +x (dir 1) or -x (dir -1). Traffic is kept dull on purpose: the bus and the people are the bright things
const DULL = ['#8d95a3', '#a39a8c', '#7d8794', '#9aa0a8', '#b0a595', '#858c97'];
function car(g, x, z, i = 0, dir = 1) { const c = group(g, x, 0, z); if (dir < 0) c.rotation.y = Math.PI; const col = DULL[i % DULL.length];
  B(c, 0, 0, 4.2, 1.9, 0.32, 0.66, col); B(c, -0.3, 0, 2.4, 1.7, 0.98, 0.58, '#2b3a55'); B(c, -0.3, 0, 2.5, 1.76, 1.56, 0.1, col);
  for (const sx of [-1.35, 1.35]) for (const sz of [-0.86, 0.86]) B(c, sx, sz, 0.72, 0.3, 0, 0.72, INK);
  for (const sz of [-0.6, 0.6]) { B(c, 2.11, sz, 0.06, 0.4, 0.62, 0.2, '#fff3c4', { unlit: true, shadow: false }); B(c, -2.11, sz, 0.06, 0.4, 0.62, 0.2, '#c23a4a', { shadow: false }); }
  return c; }
// the grey-brown haze of pollution that hangs over a queue: a few see-through boxes
function haze(g, x0, x1, z) { const m = soft('#7d6f5f', 0.085); for (let k = 0; k < 4; k++) blk(g, (x0 + x1) / 2 + k * 0.7, z + (k % 2 ? 0.5 : -0.4), (x1 - x0) * (1 - k * 0.12), 4.6 - k * 0.7, 1.5 + k * 0.55, 0.5, '#7d6f5f', { shadow: false, mat: m }); }
function shop(g, x, z, w, d, h, col, aw, face) { B(g, x, z, w, d, 0, h, col); B(g, x, z, w - 0.7, d - 0.7, h, 0.45, col); const fz = z + face * d / 2;
  B(g, x - w * 0.14, fz + face * 0.06, w * 0.52, 0.12, 0.7, 1.7, '#bfe6f5', { tex: 'pane' }); B(g, x + w * 0.33, fz + face * 0.06, 1.15, 0.12, 0, 2.2, '#3a4a6a'); B(g, x, fz + face * 0.08, w * 0.84, 0.14, 3.25, 0.62, '#fbf5e6');
  const n = Math.max(4, Math.round(w / 0.62)); for (let i = 0; i < n; i++) B(g, x - w / 2 + (i + 0.5) * w / n, fz + face * 0.75, w / n, 1.5, 2.66 - 0.0, 0.14, i % 2 ? '#fbf5e6' : aw); }
function glassTower(g, x, z, w, d, h, hex) { const m = tileMat('win', hex); texBox(g, x, z, w, d, 0, h, m, 1.6, 1.6); texBox(g, x, z, w * 0.72, d * 0.72, h, 2.4, m, 1.6, 1.6); texBox(g, x, z, w * 0.44, d * 0.44, h + 2.4, 2, m, 1.6, 1.6); B(g, x, z, w + 0.3, d + 0.3, h - 0.05, 0.25, '#e8f4f2'); }

// ---- the people -------------------------------------------------------------------------------------------------------------------------------
const NURSE = { k: 1.2, shirt: '#7fd0c8', legs: '#5fb5ad', skin: SKIN[1], hair: HAIR[3], hat: '#ffffff', bag: '#e0503a' };
const DRIVER = { k: 1.24, shirt: '#6a7892', legs: '#2b3a55', skin: SKIN[3], hair: HAIR[1] };
const BUSDR = { k: 1.26, shirt: '#16a3a3', legs: '#1f2a44', skin: SKIN[2], hair: HAIR[0], cap: '#1f2a44' };
const VANDR = { k: 1.22, shirt: '#e0a23a', legs: '#6b4a2c', skin: SKIN[0], hair: HAIR[4], cap: '#b5553a' };
const person = (i) => ({ k: 1.12 + (i % 4) * 0.05, shirt: SHIRTS[i % 6], legs: ['#2b3a55', '#4a556e', '#6b4a2c'][i % 3], skin: SKIN[i % 4], hair: HAIR[(i * 3 + 1) % 5], long: i % 3 === 1, hat: i % 5 === 4 ? '#e9ad1c' : undefined });

// ---- the noticeboard's plan ---------------------------------------------------------------------------------------------------------------------
// The plan is 1584 by 836. cars: Florence's car count. people: the same morning counted by people (the figures themselves are small blocks pinned on the board)
const BW = 7.2, BH = 3.8, BY = 2.95, PW = 1584, PH = 836;
function plan(mode) { return (k) => { k.fillStyle = '#f2ead6'; k.fillRect(0, 0, PW, PH);
  // the blocks of the district, pale, so that the streets read as streets
  const blockC = '#e2d6b8'; for (const [x, y, w, h] of [[40, 96, 720, 280], [826, 96, 718, 280], [40, 460, 720, 330], [826, 460, 718, 330]]) rr(k, x, y, w, h, 14, blockC);
  k.fillStyle = '#8f96a3'; k.fillRect(30, 395, PW - 60, 46); k.fillRect(775, 60, 34, PH - 110);
  rr(k, 842, 452, 210, 120, 12, '#cfe8b8'); rr(k, 1100, 112, 230, 88, 12, '#ffffff', '#3f78b5', 5); rr(k, 1160, 610, 340, 130, 12, '#f0cdb2');
  if (mode !== 'people') { text(k, 'Shops', 80, 200, 58, '#4a5266'); text(k, 'School', 520, 200, 58, '#4a5266'); text(k, 'Hospital', 1122, 174, 46, '#2c5f96'); text(k, 'Work', 1330, 340, 58, '#4a5266'); text(k, 'Park', 882, 534, 58, '#3d7a2c'); text(k, 'Far homes', 1186, 692, 58, '#7a4a2c'); text(k, 'River homes', 80, 690, 58, '#4a5266'); }
  else { text(k, 'Shops', 70, 150, 40, '#9aa0aa'); text(k, 'School', 420, 150, 40, '#9aa0aa'); text(k, 'Hospital', 1136, 168, 38, '#3f78b5'); text(k, 'Park', 900, 528, 40, '#4d8f3a'); }
  // the clock tower at the crossroads
  rr(k, 818, 330, 56, 56, 8, '#ffffff', INK, 5); k.beginPath(); k.moveTo(846, 358); k.lineTo(846, 340); k.moveTo(846, 358); k.lineTo(860, 358); k.strokeStyle = INK; k.lineWidth = 5; k.stroke();
  // Florence's count: fourteen cars in the queue on Cross Street, and a ring where the cable lies
  const faint = mode === 'people'; for (let i = 0; i < 14; i++) { const x = 44 + i * 52; rr(k, x, 402, 44, 32, 9, faint ? '#d5d8dd' : '#5c6675', faint ? '#aab0b9' : INK, 3); if (!faint) rr(k, x + 12, 407, 20, 22, 4, '#cfe3f2'); }
  k.beginPath(); k.arc(792, 418, 58, 0, 7); k.lineWidth = 9; k.setLineDash(faint ? [14, 12] : []); k.strokeStyle = faint ? '#9aa0aa' : '#c23a4a'; k.stroke(); k.setLineDash([]);
  if (mode !== 'people') { text(k, "Florence's car count", 80, 78, 62); rr(k, 150, 462, 600, 112, 16, '#ffffff', '#c23a4a', 7); text(k, '14 cars queue here', 176, 540, 64, '#b02a3a'); }
  else { text(k, 'The same morning, counted by people', 80, 76, 52); text(k, '14 cars', 1050, 520, 40, '#9aa0aa');
    text(k, 'Bus: 20 people', 1140, 280, 56, '#c2571a'); text(k, 'Crossing: 2 waiting', 300, 292, 42); text(k, 'Stop: 4 left behind', 150, 508, 42); text(k, 'Van: round the block', 186, 664, 42); text(k, 'Far homes:', 1262, 656, 42); text(k, 'the nurse', 1262, 708, 42); } }; }
const bx = (px) => (px / PW - 0.5) * BW, by = (py) => BY + (1 - py / PH) * BH;   // from a place on the plan to a place on the board
// a small block figure pinned on the board
function peg(b, px, py, i = 0) { const x = bx(px), y = by(py), col = SHIRTS[i % 6]; B(b, x, 0.07, 0.2, 0.1, y - 0.17, 0.2, col, { shadow: true }); B(b, x, 0.07, 0.15, 0.1, y + 0.04, 0.14, SKIN[i % 4]); }
// the four pins, told apart by shape: a queue, a crossing, a home far from a stop, a full bus. k is the size
const PINRED = '#d9482f';
function pin(b, x, y, z, kind, k = 1) { const p = group(b, x, y, z); p.scale.setScalar(k); B(p, 0, 0, 0.44, 0.06, -0.22, 0.44, '#ffffff'); B(p, 0, -0.01, 0.5, 0.05, -0.25, 0.5, INK); const R = (x, y, w, h, c = PINRED) => B(p, x, 0.05, w, 0.06, y, h, c, { shadow: false });
  if (kind === 'queue') for (const dx of [-0.13, 0, 0.13]) { R(dx, -0.07, 0.1, 0.1); R(dx, 0.03, 0.07, 0.05, INK); }
  else if (kind === 'crossing') for (const dx of [-0.15, -0.05, 0.05, 0.15]) R(dx, -0.14, 0.06, 0.28, dx * 20 % 2 ? INK : INK);
  else if (kind === 'far') { R(0, -0.14, 0.22, 0.16); R(0, 0.02, 0.28, 0.05, INK); R(0, 0.07, 0.16, 0.05, INK); }
  else { R(0, -0.08, 0.34, 0.18); R(-0.09, -0.14, 0.08, 0.07, INK); R(0.09, -0.14, 0.08, 0.07, INK); R(0, 0.02, 0.26, 0.05, '#ffffff'); }
  return p; }
function board(g, mode, pins = []) { const b = group(g, -9.5, 0, 10.5); for (const sx of [-3.95, 3.95]) B(b, sx, -0.12, 0.34, 0.34, 0, 7.1, '#7a5230', { tex: 'bark' }); B(b, 0, -0.12, BW + 0.6, 0.18, BY - 0.2, BH + 0.4, '#8a5f38'); B(b, 0, -0.1, BW + 1.9, 0.7, BY + BH + 0.2, 0.22, '#2e9b5a'); B(b, 0, -0.1, BW + 1.2, 0.5, BY + BH + 0.42, 0.2, '#2e9b5a');
  sign(b, 0, BY + BH / 2, 0, BW, BH, plan(mode), { px: 220, unlit: true }).material.color.set('#d9d4c8');
  if (mode === 'people') { for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) peg(b, 856 + c * 56, 112 + r * 78, r * 5 + c); for (const [i, x] of [690, 742].entries()) peg(b, x, 352, i ? 1 : 0); for (const [i, x] of [200, 252, 304, 356].entries()) peg(b, x, 352, i + 2); peg(b, 136, 650, 3); peg(b, 1210, 668, 2); }
  const AT = { queue: [716, 500], crossing: [626, 344], full: [432, 344], van: [70, 650], far: [1130, 668] }, KIND = { queue: 'queue', crossing: 'crossing', full: 'full', van: 'queue', far: 'far' };
  for (const n of pins) pin(b, bx(AT[n][0]), by(AT[n][1]), 0.05, KIND[n], 0.8); return b; }

// ---- the district ----------------------------------------------------------------------------------------------------------------------------
// time is [hour, minute] on the tower clock. o says which traffic to put on Cross Street
function district(time, o = {}) { const s = newScene(46, { sun: [44, 24, 20], sunColour: '#ffd9a0', sunPower: 3.5, skyLight: '#dfeaff', groundLight: '#e8c79a', lightPower: 1.35, haze: 0.0075, skies: [['#3c86d6', '#a9d0f0', '#ffe0ad'], ['#2a3a78', '#6f80bd', '#c7b0c6'], ['#0c1232', '#222e66', '#4f5a96']] }), g = s.g; s.still = true; s.bloom = 0.42;
  const pave = tileMat('pave', '#e4dccb'), road = '#5b626e';
  B(g, 0, 0, 260, 200, -1, 1, '#8fc46a', NO);
  // Cross Street and the street that crosses it, with their pavements
  B(g, 0, 0, 180, 10, -0.5, 0.52, road, NO); B(g, 0, -10, 7, 150, -0.5, 0.52, road, NO);
  for (const [x0, x1] of [[-90, -3.5], [3.5, 90]]) for (const sz of [-1, 1]) texBox(g, (x0 + x1) / 2, sz * 7, x1 - x0, 4, -0.5, 0.66, pave, 2, 2);
  for (const sx of [-1, 1]) { texBox(g, sx * 5, -47, 3, 76, -0.5, 0.66, pave, 2, 2); texBox(g, sx * 5, 20, 3, 22, -0.5, 0.66, pave, 2, 2); }
  texBox(g, -24, 16, 39, 14, -0.5, 0.66, pave, 2, 2);                                                         // the small square on the south-west corner, where the noticeboard stands
  for (let x = -88; x < 88; x += 4) if (Math.abs(x) > 8) B(g, x, 0, 1.8, 0.16, 0, 0.03, '#f4f0e4', NO);     // the middle line
  for (let z = -4.4; z <= 4.5; z += 1.1) if (Math.abs(z) > 0.9) B(g, 5, z, 2.6, 0.6, 0, 0.035, '#f7f3e8', NO);   // the crossing on the east side of the crossroads
  B(g, -4.4, -2.5, 0.4, 4.6, 0, 0.035, '#f7f3e8', NO);                                                         // the stop line
  texBox(g, 5, 0, 3.6, 1.3, 0, 0.2, pave, 2, 2); for (const sx of [-1.5, 1.5]) { B(g, 5 + sx, 0, 0.3, 0.3, 0.2, 1, '#f7f3e8'); B(g, 5 + sx, 0, 0.34, 0.34, 0.8, 0.22, '#e9ad1c'); }   // the island
  for (let x = -3; x <= 3; x += 1.2) B(g, x, -27, 0.7, 2.6, 0, 0.035, '#f7f3e8', NO);                          // the zebra crossing that leads to the school
  // the counting cable and its box
  B(g, -17, 0, 0.26, 10.4, 0, 0.09, '#11151f', NO); B(g, -17, -5.6, 0.7, 0.6, 0.16, 0.9, '#3a4a6a'); B(g, -17, -5.6, 0.5, 0.64, 0.66, 0.26, '#fff3c4', { unlit: true, shadow: false });
  // the shops on both sides of Cross Street
  const COL = ['#f3d9b4', '#f0c9a8', '#e9d8c3', '#f6e2bd', '#e7cdb0'], AW = ['#e0503a', '#2e9b5a', '#3f78b5', '#e9ad1c', '#16a3a3'];
  for (let i = 0; i < 9; i++) { const x = -10.4 - i * 7.2; shop(g, x, -12.6, 7, 7.2, 4.6 + (i % 3) * 0.9, COL[i % 5], AW[i % 5], 1); if (x < -44) shop(g, x, 12.6, 7, 7.2, 4.6 + ((i + 1) % 3) * 0.9, COL[(i + 2) % 5], AW[(i + 3) % 5], -1); }
  for (let i = 0; i < 4; i++) shop(g, -22 - i * 7.2, 26.6, 7, 7.2, 5 + (i % 2), COL[(i + 1) % 5], AW[(i + 2) % 5], -1);   // the far side of the small square
  for (let i = 0; i < 4; i++) shop(g, 12 + i * 7.2, 12.6, 7, 7.2, 4.8 + (i % 2) * 0.8, COL[(i + 3) % 5], AW[(i + 1) % 5], -1);
  // the clock tower on the corner
  const tw = group(g, 9.5, 0.16, -11.5); texBox(tw, 0, 0, 3.2, 3.2, 0, 10, wallMat('brick')); B(tw, 0, 0, 3.8, 3.8, 0, 0.5, '#e8dcc6'); B(tw, 0, 0, 4, 4, 9.8, 3.4, '#f1e6d0'); B(tw, 0, 0, 4.4, 4.4, 13.2, 0.3, '#2e9b5a'); B(tw, 0, 0, 3.4, 3.4, 13.5, 0.8, '#2e9b5a'); B(tw, 0, 0, 2.2, 2.2, 14.3, 0.8, '#2e9b5a'); B(tw, 0, 0, 1, 1, 15.1, 0.9, '#e9ad1c');
  for (const [dx, dz, ry] of [[0, 2.01, 0], [0, -2.01, Math.PI], [2.01, 0, Math.PI / 2], [-2.01, 0, -Math.PI / 2]]) sign(tw, dx, 11.5, dz, 2.9, 2.9, clockFace(time[0], time[1]), { ry, px: 90 });
  // the school, one block north, in red brick with a yellow bell tower
  texBox(g, -17.5, -36, 17, 11, 0.16, 6.4, wallMat('brick')); B(g, -17.5, -36, 17.6, 11.6, 6.56, 0.4, '#b5553a'); B(g, -17.5, -36, 15, 9, 6.96, 0.4, '#b5553a');
  for (let i = 0; i < 4; i++) for (const y of [1.4, 4]) B(g, -8.94, -39.6 + i * 2.4, 0.12, 1.5, y, 1.5, '#cfeaf7', { tex: 'win' });
  for (let i = 0; i < 5; i++) for (const y of [1.4, 4]) B(g, -24 + i * 3.2, -30.44, 1.6, 0.12, y, 1.5, '#cfeaf7', { tex: 'win' });
  B(g, -10, -29, 2.6, 2.6, 0.16, 10.4, '#f2c230'); B(g, -10, -29, 3, 3, 10.5, 0.3, '#b5553a'); B(g, -10, -29, 2, 2, 10.8, 0.7, '#b5553a'); B(g, -10, -27.66, 1.1, 0.1, 8.2, 1.4, '#3a2a1c'); B(g, -10, -27.6, 0.6, 0.12, 8.4, 0.7, '#e9ad1c');
  for (let x = -26; x <= -8; x += 1.5) B(g, x, -24.4, 0.14, 0.14, 0.16, 1.1, '#3a4a6a'); B(g, -17, -24.4, 18, 0.12, 1.1, 0.12, '#3a4a6a');
  // the work district at the east end, and the hospital on its rise
  glassTower(g, 30, -17, 9, 9, 15, '#69c2bb'); glassTower(g, 42, -18, 9, 10, 21, '#5fb1c9'); glassTower(g, 44, 17, 10, 9, 18, '#6cc7b4'); glassTower(g, 56, -16, 9, 9, 25, '#62b6c2'); glassTower(g, 57, 17, 9, 9, 22, '#5fb1c9'); glassTower(g, 70, -17, 10, 10, 17, '#69c2bb');
  B(g, 30, -54, 34, 24, 0, 2.2, '#86bd62'); B(g, 30, -55, 26, 18, 2.2, 2, '#7db55b'); B(g, 30, -56, 18, 10, 4.2, 8, '#ffffff'); B(g, 30, -56, 18.6, 10.6, 12.2, 0.4, '#dfe7ee'); for (let i = 0; i < 5; i++) for (const y of [5.4, 8.6]) B(g, 23 + i * 3.4, -50.94, 1.7, 0.12, y, 1.7, '#cfeaf7', { tex: 'win' });
  sign(g, 30, 14.4, -50.9, 3.4, 3.4, (k, W) => { rr(k, 0, 0, W, W, W * 0.12, '#3f78b5'); text(k, 'H', W / 2, W * 0.8, W * 0.86, '#ffffff', 'center'); }, { px: 60 }); B(g, 30, -51, 3.8, 0.3, 12.6, 3.8, '#3f78b5');
  // trees in early autumn along the pavements
  for (const [x, z, gold] of [[-14, 7.9, 0], [-40, -7.6, 1], [-26, -7.8, 0], [14, -7.7, 1], [22, 7.6, 0], [-52, -7.7, 0], [-34, 7.8, 1], [7.6, -22, 0], [7.6, -34, 1], [20, -9.6, 0], [-30, 21, 1], [-3, 21.5, 0]]) tree(g, x, z, 0.9 + (Math.abs(x) % 3) * 0.06, !!gold);
  // the far homes, a set of their own behind a hedge south of the small square, used for the three photographs of the nurse's journey
  for (let x = -50; x <= 2; x += 2.6) B(g, x, 31.2, 2.6, 1.2, 0, 3.2 + (Math.abs(x * 7) % 3) * 0.5, '#4a9a45', { tex: 'leaf' });
  B(g, -24, 37, 56, 3.6, 0, 0.03, road, NO); texBox(g, -24, 40.4, 56, 3.2, 0, 0.16, pave, 2, 2); texBox(g, -24, 33.8, 56, 3, 0, 0.16, pave, 2, 2);
  for (let i = 0; i < 13; i++) { const x = -48 + i * 3.6, c = ['#f0c9a8', '#f3e2c0', '#e9d8c3'][i % 3]; texBox(g, x, 45, 3.5, 6, 0.16, 4.2, i % 2 ? wallMat('brick') : M(c)); B(g, x, 45, 3.7, 6.4, 4.36, 0.4, '#c9603f', { tex: 'tile' }); B(g, x, 45, 3.7, 4.4, 4.76, 0.5, '#c9603f', { tex: 'tile' }); B(g, x, 45, 3.7, 2.2, 5.26, 0.5, '#c9603f', { tex: 'tile' });
    B(g, x - 0.8, 41.94, 1, 0.12, 0.16, 2.1, ['#e0503a', '#3f78b5', '#2e9b5a', '#e9ad1c'][i % 4]); B(g, x + 0.8, 41.94, 1.1, 0.12, 1.2, 1.2, '#cfeaf7', { tex: 'win' }); }
  B(g, -2.4, 34.4, 0.16, 0.16, 0.16, 2.9, '#3a4a6a'); sign(g, -2.4, 2.75, 34.52, 1.1, 0.8, (k, W, H) => { rr(k, 0, 0, W, H, 10, '#16a3a3'); text(k, 'Bus stop', W / 2, H * 0.62, H * 0.36, '#ffffff', 'center'); }, { px: 120 }); B(g, -2.4, 34.44, 1.2, 0.08, 2.3, 0.9, '#16a3a3');
  sign(g, -2.4, 1.55, 34.5, 1.1, 1.1, (k, W, H) => { rr(k, 0, 0, W, H, 8, '#ffffff', INK, 6); text(k, 'Next bus', W / 2, H * 0.3, H * 0.2, INK, 'center'); text(k, '30', W / 2, H * 0.7, H * 0.4, '#c23a4a', 'center'); text(k, 'minutes', W / 2, H * 0.9, H * 0.17, INK, 'center'); }, { px: 120 }); B(g, -2.4, 34.44, 1.2, 0.08, 0.96, 1.2, '#3a4a6a');
  s.nurses = [fig(g, -45.6, 0.16, 41, { ...NURSE, turn: 1.9, step: 0.12 }), fig(g, -22, 0.16, 40.3, { ...NURSE, turn: Math.PI / 2, step: 0.2 }), fig(g, -3.7, 0.16, 34.6, { ...NURSE, turn: 0.7, arms: ['down', 'fwd'], sad: true })];
  return s; }
const NO = { shadow: false };
// the sun's soft shadows are drawn over the part of the district that the picture shows: x, z is its middle
function shade(s, x, z, half = 30) { s.sun.position.set(x + 44, 24, z + 20); s.sun.target.position.set(x, 0, z); Object.assign(s.sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half }); s.sun.shadow.camera.updateProjectionMatrix(); }
const label = (s, words, pos, cls = '') => plate(s, words, pos, cls);
// the bus: bright, with its near side able to lift open, and twenty passengers with faces
function bus(g, x, z, open) { const b = group(g, x, 0, z), teal = '#16a3a3'; B(b, 0, 0, 11, 2.7, 0.42, 0.5, teal); B(b, 0, 0, 11.04, 2.74, 0.92, 0.16, '#ffd257'); B(b, 0, 0, 11, 2.7, 3.2, 0.24, '#fbf5e6');
  for (const sx of [-3.4, 3.4]) for (const sz of [-1.26, 1.26]) B(b, sx, sz, 1.05, 0.3, 0, 1.05, INK);
  B(b, -5.42, 0, 0.16, 2.7, 0.92, 2.3, teal); B(b, 5.42, 0, 0.16, 2.7, 0.92, 1, teal); B(b, 5.44, 0, 0.1, 2.5, 1.92, 1.28, '#bfe6f5', { tex: 'pane' });
  B(b, 0, -1.3, 11, 0.1, 0.92, 0.9, teal); for (let i = 0; i < 6; i++) { B(b, -4.5 + i * 1.8, -1.3, 1.5, 0.08, 1.82, 1.3, '#cfeaf7', { tex: 'pane' }); B(b, -5.4 + i * 1.8 + 0.9 - 0.9, -1.3, 0.24, 0.12, 1.82, 1.38, teal); }
  for (const sz of [-0.6, 0.6]) B(b, 5.51, sz, 0.06, 0.5, 0.6, 0.24, '#fff3c4', { unlit: true, shadow: false });
  if (!open) { B(b, 0, 1.3, 11, 0.1, 0.92, 0.9, teal); for (let i = 0; i < 6; i++) B(b, -4.5 + i * 1.8, 1.3, 1.5, 0.08, 1.82, 1.3, '#2b3a55'); for (let i = 0; i < 7; i++) B(b, -5.4 + i * 1.8, 1.3, 0.24, 0.12, 1.82, 1.38, teal); return b; }
  // the near side is lifted like a lid, and the opening has a yellow edge: this is what the child clicked
  const lid = group(b, 0, 3.2, 1.35); lid.rotation.x = -1.02; B(lid, 0, 0, 11, 0.1, -2.3, 0.95, teal); for (let i = 0; i < 6; i++) B(lid, -4.5 + i * 1.8, 0, 1.5, 0.06, -1.36, 1.3, '#cfeaf7', { tex: 'pane', op: 0.55 }); for (let i = 0; i < 7; i++) B(lid, -5.4 + i * 1.8, 0, 0.24, 0.12, -1.38, 1.38, teal);
  const edge = group(b); const Y = M(YEL, { unlit: true, raw: true }); for (const [ex, ey, ew, eh] of [[0, 0.92, 10.9, 0.14], [-5.38, 0.92, 0.14, 2.28], [5.38, 0.92, 0.14, 2.28]]) blk(edge, ex, 1.37, ew, 0.1, ey, eh, YEL, { shadow: false, mat: Y }); glowMarks(edge);
  B(b, 0, 0.45, 9.6, 0.5, 0.92, 0.36, '#3f78b5'); B(b, 0, -0.55, 10.4, 0.06, 2.9, 0.06, '#ffd257');   // a bench along the near side, and the rail that the standing passengers hold
  for (let i = 0; i < 10; i++) { fig(b, -4.5 + i * 1.0, 0.92, -0.6, { ...person(i + 3), k: 1.08 + (i % 3) * 0.04, arms: i % 2 ? ['up', 'down'] : ['down', 'up'] }); fig(b, -4.5 + i * 1.0, 0.94, 0.42, { ...person(i * 2 + 1), k: 0.98, sit: true }); }
  return b; }

// ---- the six pictures ---------------------------------------------------------------------------------------------------------------------------
let s;
if (S === 1) {   // The noticeboard shows only cars: five people wait in front of it, and the driver is the one to click
  s = district([8, 0]); const g = s.g; Object.assign(s, { eye: [-9.3, 1.62, 20.2], at: [-9.0, 4.05, 10.5], fov: 50 }); shade(s, -9, 4);
  board(g, 'cars'); for (let i = 0; i < 9; i++) car(g, -8.2 - i * 5.4, -2.6, i); haze(g, -52, -6, -2.6); car(g, 16, 2.6, 2, -1);
  glowMarks(place(g, -12.6, 12.3, 1.5, 1.3, 0.17)); fig(g, -12.6, 0.2, 12.3, { ...DRIVER, arms: ['down', 'up'] });
  fig(g, -11.0, 0.16, 12.5, { ...FAMILY[0], pack: '#ffd257' }); fig(g, -10.2, 0.16, 12.0, { ...FAMILY[1], k: 1.22, head: -0.3 });
  fig(g, -8.5, 0.16, 12.3, { ...NURSE }); fig(g, -6.9, 0.16, 12.3, { ...BUSDR }); const v = fig(g, -5.3, 0.16, 12.3, { ...VANDR, arms: ['fwd', 'fwd'] }); B(g, -5.3, 12.95, 0.7, 0.5, 1.02, 0.5, '#c98a5a');
  label(s, 'The driver', [-12.6, 2.6, 12.3], 'on'); label(s, 'The walk to school', [-10.55, 2.6, 12.3]); label(s, 'The nurse', [-8.5, 2.6, 12.3]); label(s, 'The bus', [-6.9, 2.6, 12.3]); label(s, 'The van', [-5.3, 2.6, 12.3]);
} else if (S === 2) {   // The driver: at the windscreen in the queue. The yellow place ahead moves the car on; the cable and its box are just beyond it
  s = district([8, 6]); const g = s.g; Object.assign(s, { eye: [-26.3, 1.62, -2.25], at: [-4, 2.6, -3.9], fov: 54 }); shade(s, -10, -4, 28);
  // the driver's own car, seen from inside: the bonnet, the dashboard, the wheel, two hands and the frame of the windscreen
  B(g, -24.3, -2.6, 1.8, 1.9, 0.2, 0.5, '#7d8794'); B(g, -25.25, -2.6, 0.5, 1.9, 0.2, 0.84, '#2b3a55'); B(g, -25.56, -2.25, 0.08, 0.56, 0.96, 0.46, INK); B(g, -25.57, -2.25, 0.1, 0.2, 1.1, 0.18, '#6a7892');
  for (const dz of [-0.27, 0.27]) { B(g, -25.9, -2.25 + dz, 0.7, 0.15, 1.06, 0.15, '#6a7892'); B(g, -25.55, -2.25 + dz, 0.16, 0.17, 1.14, 0.17, SKIN[3]); }
  glowMarks(place(g, -19.5, -2.6, 2.8, 2.4, 0.02)); car(g, -13.6, -2.6, 1); car(g, -8.2, -2.6, 3); haze(g, -16, -5, -2.6); car(g, -6, 2.6, 4, -1); car(g, 14, 2.6, 0, -1);
  fig(g, -20, 0.16, -7.6, { ...person(1), turn: 0.5 }); fig(g, -12.5, 0.16, -7.4, { ...person(4), turn: -0.6, bag: '#e9ad1c' }); fig(g, -15, 0.16, 7.3, { ...person(2), turn: 2.6 });
  label(s, 'Counting cable', [-17, 1.5, -5.6]);
} else if (S === 3) {   // The walk to school: at a child's height on the kerb. The button is the thing to click; the figure across the road is red and standing
  s = district([8, 9]); const g = s.g; Object.assign(s, { eye: [9.8, 1.2, 10.6], at: [3.2, 4.6, -10], fov: 54 }); shade(s, 2, -8, 30);
  const child = fig(g, 5.2, 0.16, 5.9, { ...FAMILY[0], pack: '#ffd257', turn: 1.15, arms: ['down', 'fwd'] }), parent = fig(g, 4.2, 0.16, 6.5, { ...FAMILY[1], turn: 0.75, head: 0.5 });
  B(g, 6.35, 5.75, 0.2, 0.2, 0.16, 1.5, '#3a4a6a'); B(g, 6.35, 5.75, 0.46, 0.34, 0.92, 0.6, '#f2c230'); const hl = group(g, 6.35, 0, 5.75); const Y = M(YEL, { unlit: true, raw: true }); blk(hl, 0, 0.19, 0.2, 0.06, 1.12, 0.2, YEL, { shadow: false, mat: Y }); blk(hl, -0.26, 0, 0.06, 0.4, 1.12, 0.2, YEL, { shadow: false, mat: Y }); glowMarks(hl); glowMarks(place(g, 6.35, 5.75, 1.3, 1.1, 0.17));
  // the signal across the road: a red figure that stands (a walking figure would be the other shape)
  B(g, 6.7, -5.7, 0.22, 0.22, 0.16, 3.2, '#3a4a6a'); B(g, 6.7, -5.66, 0.8, 0.34, 2.5, 1.5, INK); sign(g, 6.7, 3.25, -5.48, 0.66, 1.3, (k, W, H) => { k.fillStyle = '#10141e'; k.fillRect(0, 0, W, H); k.fillStyle = '#ff4a3a'; k.beginPath(); k.arc(W / 2, H * 0.2, W * 0.17, 0, 7); k.fill(); k.fillRect(W * 0.32, H * 0.3, W * 0.36, H * 0.3); k.fillRect(W * 0.32, H * 0.6, W * 0.14, H * 0.3); k.fillRect(W * 0.54, H * 0.6, W * 0.14, H * 0.3); }, { px: 120, unlit: true });
  car(g, -1.6, -2.6, 0); car(g, 13.5, -2.6, 2); car(g, -9, -2.6, 4); car(g, -4.6, 2.6, 1, -1); car(g, 17.5, 2.6, 3, -1); haze(g, -30, -2, -2.6); for (let i = 0; i < 4; i++) car(g, -14.6 - i * 5.4, -2.6, i + 1);
  fig(g, -9.5, 0.16, -26, { ...person(2), k: 0.95, turn: 0.4 }); fig(g, -7.5, 0.16, -25.4, { ...person(5), turn: 0.2 });
  label(s, 'Button', [6.35, 2.05, 5.75], 'on');
} else if (S === 4) {   // The bus: its near side lifted open, twenty passengers to count, and four people left at the stop ahead
  s = district([8, 7]); const g = s.g; Object.assign(s, { eye: [-18.6, 2.15, 10.2], at: [-17.4, 1.95, -2.6], fov: 50 }); shade(s, -18, -2, 24);
  bus(g, -21.5, -2.6, true); fig(g, -16.75, 0.92, -2.1, { ...BUSDR, k: 1, sit: true, turn: Math.PI / 2 });
  for (let i = 0; i < 4; i++) car(g, -30 - i * 5.4, -2.6, i); car(g, -7.4, -2.6, 2); haze(g, -46, -27, -2.6);
  // the stop ahead of the bus, with its shelter and the four people the full bus cannot take
  B(g, -11.6, -8.3, 5.2, 0.14, 0.16, 2.5, '#bfe6f5', { tex: 'pane', op: 0.5 }); for (const dx of [-2.6, 2.6]) B(g, -11.6 + dx, -8.3, 0.16, 0.16, 0.16, 2.7, '#3a4a6a'); B(g, -11.6, -7.6, 5.6, 1.9, 2.8, 0.16, '#2e9b5a');
  B(g, -14.6, -6, 0.16, 0.16, 0.16, 3, '#3a4a6a'); sign(g, -14.6, 3.0, -5.9, 1.3, 0.9, (k, W, H) => { rr(k, 0, 0, W, H, 12, '#16a3a3'); text(k, 'Bus stop', W / 2, H * 0.64, H * 0.38, '#ffffff', 'center'); }, { px: 120 }); B(g, -14.6, -5.96, 1.4, 0.08, 2.5, 1, '#16a3a3');
  for (let i = 0; i < 4; i++) fig(g, -13.2 + i * 1.15, 0.16, -6.6, { ...person(i + 7), turn: 0.25 - i * 0.1, sad: true, arms: i === 1 ? ['up', 'down'] : ['down', 'down'], bag: i === 3 ? '#8a5fc2' : undefined });
  label(s, '20 people on the bus', [-21.5, 3.9, -1.2], 'on'); label(s, '4 people left behind', [-11.4, 2.75, -6.6]); label(s, 'Counting cable', [-17, 0.75, 1.4]);
} else if (S === 5) {   // Pinning: three photographs of the nurse's journey with their clocks, and the four pins. The second photograph and the pin for a home far from a stop are chosen
  s = district([8, 15]); const g = s.g; Object.assign(s, { eye: [-23.2, 2.1, 19.3], at: [-23.2, 2.72, 10.6], fov: 44 }); shade(s, -22, 6, 26);
  board(g, 'cars', ['queue', 'crossing']); for (let i = 0; i < 9; i++) car(g, -8.2 - i * 5.4, -2.6, i + 2); haze(g, -52, -6, -2.6);
  // the three photographs are real views of the far homes, drawn once into small pictures
  const shots = [[[-42.6, 1.5, 38.3], [-45.7, 1.25, 41.3], 40], [[-12.5, 1.5, 39.9], [-30, 1.6, 40.6], 34], [[-6.3, 1.5, 37.8], [-3.2, 1.6, 34.4], 46]], cap = ['Leaving home', 'Three long streets', 'Waiting at the stop'], lost = [1, 6, 4];
  const pc = new THREE.PerspectiveCamera(40, 1.5, 0.3, 200), st = group(g, -23.2, 0, 10.9);
  B(st, 0, 0, 10.8, 1.5, 0, 0.95, '#8a5f38', { tex: 'board' }); B(st, 0, 0.1, 11.2, 1.9, 0.95, 0.12, '#a87748'); B(st, 0, -0.5, 10.6, 0.2, 1.07, 3.95, '#8a5f38'); for (const sx of [-5.2, 5.2]) B(st, sx, -0.5, 0.3, 0.3, 0, 5.2, '#7a5230', { tex: 'bark' });
  shots.forEach(([eye, at, fov], i) => { s.nurses.forEach((n, j) => { n.visible = i === j; }); pc.fov = fov; pc.position.set(...eye); pc.lookAt(...at); pc.updateProjectionMatrix(); const rt = new THREE.WebGLRenderTarget(768, 512, { samples: 4 }); rt.texture.colorSpace = THREE.SRGBColorSpace; const tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping; renderer.setRenderTarget(rt); renderer.render(s.scene, pc); renderer.setRenderTarget(null); renderer.toneMapping = tm;
    const x = (i - 1) * 3.45, card = group(st, x, 0, -0.38);
    if (i === 1) { const e = group(card), Y = M(YEL, { unlit: true, raw: true }); blk(e, 0, -0.02, 3.42, 0.06, 1.3, 3.72, YEL, { shadow: false, mat: Y }); glowMarks(e); }
    sign(card, 0, 3.16, 0.02, 3.1, 3.4, (k, W, H) => { rr(k, 0, 0, W, H, 10, '#ffffff'); text(k, cap[i], W / 2, H * 0.72, H * 0.085, INK, 'center'); const n = lost[i], r = H * 0.052, gap = r * 2.5, x0 = W / 2 - (n - 1) * gap / 2;
      for (let j = 0; j < n; j++) { const cx = x0 + j * gap, cy = H * 0.84; k.beginPath(); k.arc(cx, cy, r, 0, 7); k.fillStyle = '#fff3c4'; k.fill(); k.lineWidth = r * 0.24; k.strokeStyle = INK; k.stroke(); k.beginPath(); k.moveTo(cx, cy - r * 0.62); k.lineTo(cx, cy); k.lineTo(cx + r * 0.45, cy); k.stroke(); }
      text(k, n === 1 ? '1 minute lost' : `${n} minutes lost`, W / 2, H * 0.965, H * 0.058, '#5d6578', 'center', 700); }, { px: 150 });
    const ph = new THREE.Mesh(new THREE.PlaneGeometry(2.86, 1.9), new THREE.MeshBasicMaterial({ map: rt.texture })); ph.position.set(0, 3.76, 0.04); card.add(ph); });
  s.nurses.forEach((n) => { n.visible = true; });
  // the four pins stand on the table, each with its name; the yellow place marks the one the child has chosen
  const KINDS = ['queue', 'crossing', 'far', 'full'], NAME = ['A queue', 'A crossing', 'Far from a stop', 'A full bus'];
  KINDS.forEach((kd, i) => { const x = -3.9 + i * 2.6; if (i === 2) glowMarks(place(st, x, 0.5, 1.5, 0.75, 1.08, { h: 0.05 })); const p = pin(st, x, 1.62, 0.5, kd, 1.75); p.rotation.x = -0.18;
    sign(st, x, 0.5, 0.77, 2.3, 0.6, (k, W, H) => { rr(k, 3, 3, W - 6, H - 6, 14, i === 2 ? '#ffd257' : '#fbf5e6', INK, 6); text(k, NAME[i], W / 2, H * 0.68, H * 0.5, INK, 'center'); }, { px: 130 }); });
  fig(g, -29.6, 0.16, 12.2, { ...NURSE, turn: 0.5, arms: ['down', 'up'] });
} else {   // The board counted by people: twenty on the bus, two at the crossing, four at the stop, the van and the nurse, with the five pins in
  s = district([8, 15]); const g = s.g; Object.assign(s, { eye: [-9.5, 2.5, 18.9], at: [-9.5, 4.72, 10.5], fov: 46 }); shade(s, -9, 4, 24);
  board(g, 'people', ['queue', 'crossing', 'full', 'van', 'far']); for (let i = 0; i < 9; i++) car(g, -8.2 - i * 5.4, -2.6, i + 1); haze(g, -52, -6, -2.6);
  fig(g, -14.2, 0.16, 12.6, { ...FAMILY[0], pack: '#ffd257', turn: 0.5, arms: ['up', 'down'] }); fig(g, -4.6, 0.16, 12.4, { ...NURSE, turn: -0.5 });
}
let n = 0; s.tick = () => { if (++n === 4) window.shotReady = true; };
setScene(s); start(); window.trial = { cur: s };
