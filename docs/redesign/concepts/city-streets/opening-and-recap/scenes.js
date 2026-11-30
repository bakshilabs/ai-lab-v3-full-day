// City Streets, the opening and the closing: posed still pictures for the wireframes. This is not a playable part: there is no game logic here.
// It builds the district once from the kit's blocks and poses it for one screen: ?s=1 to ?s=7 are the opening, ?s=r1 to ?s=r5 are the closing.
// The district is the map every part of City Streets draws. East is +x and south is +z. Cross Street runs along x from the bridge (x = 6) to the
// work district (x = 72 to 104). The side street crosses it at x = 44 to 54. Every word in a picture is a placeholder.
import { B, blk, group, fig, frame, texBox, tileMat, wallMat, FAMILY, SHIRTS, SKIN, HAIR, THREE } from '../../level-kit/blocks.js';
import { newScene, setScene, start, plate, glowMarks, hot, QS } from '../../level-kit/stage.js';
import { GL, soft, cottage, tree } from '../../kit-v2.js';

const S = QS.get('s') || '1', EVE = S[0] === 'r', N = +(EVE ? S.slice(1) : S), PI = Math.PI;
const INK = '#1f2a44', YEL = '#ffdf3d', PAPER = '#fff8ea';
// The opening is "car town" (owner, 30 Nov 2026): tall plain blocks, sand and grey, warm haze, almost no green. CT is true for it.
// The closing is the same place after the child's work: the same tall blocks in fresh colours, clear air, roof gardens and trees.
const CT = !EVE, sky = EVE ? ['#2f6fd0', '#ffc089', '#ffe6b8'] : ['#bdb19a', '#c4b8a0', '#c9bda6'];
const s = newScene(80, EVE ? { tx: 30, sun: [-38, 24, 7], skies: [sky, sky, sky], haze: 0.0026, sunColour: '#ffd29c', sunPower: 3.6, skyLight: '#dfe6ff', groundLight: '#f2c8a0', lightPower: 1.75 }
  : { tx: 42, sun: [-24, 42, 9], skies: [sky, sky, sky], haze: N < 3 ? 0.0105 : 0.0125, sunColour: '#ffe2b4', sunPower: 2.6, skyLight: '#e9e2d2', groundLight: '#d2c6ae', lightPower: 1.6 });
const g = s.g; Object.assign(s, { still: true, minAspect: 1.7, bloom: EVE ? 0.6 : 0.4 });

// ---- small helpers -----------------------------------------------------------------------------------------------------------------------
// a flat board with a picture drawn on it, which light and shade do not change. It faces +z before it is turned by ry
function board(parent, x, y, z, w, h, ry, draw, px = 110) { const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(h * px); const k = c.getContext('2d'); k.scale(c.width / 100, c.height / (100 * h / w)); draw(k, 100, 100 * h / w);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t })); m.position.set(x, y + h / 2, z); m.rotation.y = ry; parent.add(m); return m; }
const R = (k, x, y, w, h, c) => { k.fillStyle = c; k.fillRect(x, y, w, h); };
const O = (k, x, y, r, c) => { k.fillStyle = c; k.beginPath(); k.arc(x, y, r, 0, 7); k.fill(); };
const T = (k, t, x, y, px, c = INK, al = 'center') => { k.fillStyle = c; k.font = `800 ${px}px Nunito, "Trebuchet MS", system-ui, sans-serif`; k.textAlign = al; k.fillText(t, x, y); };
let floImg = null;
// the small pictures on the cards: W is always 100, and the picture sits in the top part of the card
const PIC = {
  cars: (k) => { R(k, 0, 46, 100, 4, '#8a8f9c'); for (const [x, c] of [[8, '#8d8f96'], [54, '#a59d8f']]) { R(k, x, 30, 38, 12, c); R(k, x + 8, 21, 20, 10, c); R(k, x + 11, 23, 14, 7, '#cfe6f2'); O(k, x + 9, 43, 4.5, INK); O(k, x + 29, 43, 4.5, INK); } for (const y of [26, 33]) { R(k, 46, y, 6, 2, INK); } },
  bus: (k) => { R(k, 0, 46, 100, 4, '#8a8f9c'); R(k, 10, 14, 56, 30, '#16a3a3'); R(k, 10, 26, 56, 4, PAPER); for (let i = 0; i < 4; i++) { R(k, 14 + i * 13, 17, 10, 7, '#cfe6f2'); R(k, 14 + i * 13, 32, 10, 7, '#cfe6f2'); } O(k, 22, 45, 5, INK); O(k, 54, 45, 5, INK); O(k, 83, 24, 13, INK); O(k, 83, 24, 10.5, '#fff'); R(k, 82, 15, 2, 10, INK); R(k, 82, 23, 8, 2, INK); },
  cross: (k) => { R(k, 0, 30, 100, 20, '#8a8f9c'); for (let i = 0; i < 6; i++) R(k, 8 + i * 15, 31, 9, 18, '#fff'); for (const [x, c] of [[40, '#e0503a'], [56, '#3f78b5']]) { O(k, x, 12, 5, '#f1c9a0'); R(k, x - 5, 17, 10, 14, c); R(k, x - 5, 31, 4, 9, INK); R(k, x + 1, 31, 4, 9, INK); } },
  goal: (k) => { k.strokeStyle = INK; k.lineWidth = 3; k.setLineDash([7, 5]); R(k, 24, 8, 52, 38, YEL); k.strokeRect(24, 8, 52, 38); k.setLineDash([]); },
  road: (k) => { R(k, 0, 8, 100, 40, '#8a8f9c'); for (const y of [17, 27, 37]) for (let i = 0; i < 6; i++) R(k, 4 + i * 17, y, 9, 2, '#fff'); R(k, 0, 8, 100, 2, INK); R(k, 0, 46, 100, 2, INK); },
  people: (k) => { for (const [x, c, h] of [[26, '#8a5fc2', 1.15], [50, '#e0503a', 0.9], [74, '#2e9b5a', 1.2]]) { const y = 48 - 36 * h; O(k, x, y + 5, 6, '#f1c9a0'); R(k, x - 7, y + 11, 14, 14 * h, c); R(k, x - 6, y + 11 + 14 * h, 5, 36 * h - 11 - 14 * h, INK); R(k, x + 1, y + 11 + 14 * h, 5, 36 * h - 11 - 14 * h, INK); } },
  florence: (k) => { if (floImg) k.drawImage(floImg, floImg.width / 6 * 0.24, floImg.height / 5 * 0.1, floImg.width / 6 * 0.52, floImg.height / 5 * 0.56, 30, 2, 40, 47); else { O(k, 50, 26, 18, '#16a3a3'); O(k, 43, 23, 3, '#fff'); O(k, 57, 23, 3, '#fff'); } },
  air: (k) => { O(k, 76, 16, 10, '#ffd257'); R(k, 28, 30, 6, 18, '#7a5230'); O(k, 31, 22, 15, '#58b24a'); O(k, 42, 28, 9, '#47a03f'); R(k, 54, 34, 30, 8, '#fff'); O(k, 60, 34, 7, '#fff'); O(k, 72, 31, 9, '#fff'); },
  quiet: (k) => { R(k, 0, 44, 100, 5, '#b9c98f'); R(k, 14, 24, 30, 20, '#f6e1bd'); k.fillStyle = '#d2553a'; k.beginPath(); k.moveTo(10, 24); k.lineTo(29, 8); k.lineTo(48, 24); k.fill(); R(k, 25, 32, 8, 12, '#3f78b5'); R(k, 66, 30, 5, 14, '#7a5230'); O(k, 68, 24, 11, '#e9a13a'); R(k, 80, 10, 10, 4, INK); R(k, 84, 6, 8, 3, INK); },
  hospital: (k) => { R(k, 0, 44, 100, 5, '#b9c98f'); R(k, 18, 14, 64, 30, '#fff'); k.strokeStyle = INK; k.lineWidth = 2; k.strokeRect(18, 14, 64, 30); R(k, 18, 30, 64, 4, '#3f78b5'); R(k, 40, 2, 20, 18, '#2f6fd0'); T(k, 'H', 50, 16.5, 16, '#fff'); R(k, 45, 36, 10, 8, '#3f78b5'); },
  homes: (k) => { R(k, 0, 40, 100, 9, '#b9c98f'); for (const [x, y, c] of [[10, 26, '#d2553a'], [40, 18, '#e9ad1c'], [70, 26, '#3f78b5']]) { R(k, x, y, 22, 16, '#f6e1bd'); k.fillStyle = c; k.beginPath(); k.moveTo(x - 3, y); k.lineTo(x + 11, y - 11); k.lineTo(x + 25, y); k.fill(); R(k, x + 8, y + 6, 6, 10, INK); } },
};
const LABEL = { cars: 'Cars go faster', bus: 'The bus arrives on time', cross: 'People cross safely', goal: 'A goal', road: 'A wider road', car1: 'A faster car', people: 'The people who live here', florence: 'Florence', car2: 'The fastest car',
  safe: 'Safe crossings', btime: 'Buses on time', air: 'Clean air', quiet: 'Quiet streets', hospital: 'Reaching the hospital', homes: 'Reaching the far homes' };
const KIND = { car1: 'cars', car2: 'cars', safe: 'cross', btime: 'bus' };
// a picture card: the picture above and its words (a placeholder) below
const cardDraw = (id, on = false) => (k, W, H) => { R(k, 0, 0, W, H, INK); R(k, 3, 3, W - 6, H - 6, on ? '#fff3b0' : PAPER); k.save(); const sc = Math.min(1, (H - 34) / 52); k.translate(50 - 50 * sc, 6); k.scale(sc, sc); PIC[KIND[id] || id](k); k.restore();
  const words = LABEL[id].split(' '), lines = []; let l = ''; for (const w of words) { if ((l + ' ' + w).trim().length > 13 && l) { lines.push(l); l = w; } else l = (l + ' ' + w).trim(); } lines.push(l); const px = lines.length > 2 ? 10.5 : 13.5; lines.forEach((t, i) => T(k, t, 50, H - 6 - (lines.length - 1 - i) * (px + 1.5), px)); };
const card = (parent, id, x, y, z, w, ry = 0, on = false) => board(parent, x, y, z, w, w * 0.92, ry, cardDraw(id, on));
const person = (parent, x, z, turn, i, o = {}) => fig(parent, x, o.y ?? 0.12, z, { shirt: SHIRTS[i % 6], skin: SKIN[(i * 3 + 1) % 4], hair: HAIR[(i * 2) % 5], legs: i % 2 ? '#4a556e' : '#2b3a55', turn, k: 0.98 + (i % 3) * 0.07, ...o });
const kid = (parent, x, z, turn, i, o = {}) => person(parent, x, z, turn, i + 1, { k: 0.74 + (i % 2) * 0.06, pack: ['#ffd257', '#e0503a', '#3f78b5', '#2e9b5a'][i % 4], ...o });

// ---- vehicles ----------------------------------------------------------------------------------------------------------------------------
// Cars are plain and dull on purpose, so that nothing that harms the district looks nicer than the bus. dir 0 drives east, and it is turned by dir
const CARS = CT ? ['#e0962a', '#2f66a8', '#6b7078', '#c9452f', '#8a8f96', '#d9b23a', '#4a5568', '#b8b2a4'] : ['#8d8f96', '#a59d8f', '#77808c', '#9a8a8a', '#6f7684', '#b0aba0'];
function car(x, z, dir = 0, i = 0, o = {}) { i = Math.abs(i | 0); const p = group(g, x, o.y || 0, z), c = o.c || CARS[(i * 3 + 1) % CARS.length]; p.rotation.y = dir; if (CT && !o.van && i % 5 === 4) o = { ...o, van: ['#e8e2d2', '#d9b23a', '#8a8f96'][i % 3] };
  B(p, 0, 0, 3.9, 1.75, 0.3, 0.8, c); B(p, -0.25, 0, 2.2, 1.55, 1.1, 0.7, c); B(p, -0.25, 0, 1.9, 1.6, 1.2, 0.48, '#b9d7e6'); B(p, 0.82, 0, 0.1, 1.3, 1.2, 0.48, '#b9d7e6'); B(p, -1.32, 0, 0.1, 1.3, 1.2, 0.48, '#b9d7e6');
  for (const a of [-1.2, 1.2]) for (const b of [-0.8, 0.8]) B(p, a, b, 0.75, 0.3, 0, 0.75, '#2a2f3c'); B(p, 1.96, 0.55, 0.06, 0.35, 0.65, 0.22, '#fff4c8', { unlit: true }); B(p, 1.96, -0.55, 0.06, 0.35, 0.65, 0.22, '#fff4c8', { unlit: true }); B(p, -1.96, 0.55, 0.06, 0.35, 0.65, 0.2, '#c23a3a'); B(p, -1.96, -0.55, 0.06, 0.35, 0.65, 0.2, '#c23a3a');
  if (o.van) { B(p, -0.5, 0, 2.9, 1.8, 1.1, 1.3, o.van); if (o.cross) { B(p, -0.5, 0, 2.94, 1.84, 1.55, 0.3, '#2f6fd0'); B(p, 0.3, 0, 0.4, 0.5, 2.4, 0.25, hot('#4f9bff', 1.6), { mat: GL(hot('#4f9bff', 1.6)) }); } }
  if (o.puff !== false && !EVE) for (let q = 0; q < 3; q++) blk(p, -2.4 - q * 0.55, 0.35 - q * 0.1, 0.4 + q * 0.2, 0.4 + q * 0.2, 0.35 + q * 0.28, 0.4 + q * 0.2, '#6b6660', { shadow: false, mat: soft('#5f5a55', 0.42 - q * 0.1) });   // pollution
  if (o.fast) for (const b of [-0.5, 0.5]) blk(p, -3.6, b, 1.6, 0.08, 0.9, 0.08, '#fff', { shadow: false, mat: soft('#ffffff', 0.7) });
  return p; }
// the open-top bus: teal and cream, the nicest vehicle in the picture. It is built along x with its front at +4.75; riders: people on the top deck
const TEAL = '#16a3a3';
function bus(x, z, dir = 0, o = {}) { const p = group(g, x, o.y || 0, z); p.rotation.y = dir;
  B(p, 0, 0, 9.5, 2.5, 0.35, 2.2, TEAL); B(p, 0, 0, 9.54, 2.54, 2.4, 0.3, PAPER); B(p, 0, 0, 9.54, 2.54, 0.35, 0.25, '#0f7f86');
  for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) B(p, -3.6 + i * 1.45, sd * 1.26, 1.1, 0.06, 1.3, 0.85, '#cfe9f4'); B(p, 4.76, 0, 0.06, 2.0, 1.2, 1.0, '#cfe9f4'); for (const sd of [-1, 1]) B(p, 4.77, sd * 0.85, 0.06, 0.4, 0.6, 0.3, '#fff4c8', { unlit: true });
  for (const a of [-3, 3]) for (const b of [-1.05, 1.05]) B(p, a, b, 1.0, 0.4, 0, 1.0, '#2a2f3c');
  B(p, 0, 0, 9.5, 2.5, 2.7, 0.1, '#d9c9a8'); for (const sd of [-1, 1]) B(p, 0, sd * 1.2, 9.5, 0.1, 2.7, 0.85, TEAL); B(p, 4.7, 0, 0.1, 2.5, 2.7, 0.85, TEAL); B(p, -4.7, 0, 0.1, 2.5, 2.7, 0.85, TEAL);
  for (const sd of [-1, 1]) B(p, 0, sd * 1.2, 9.5, 0.07, 3.75, 0.07, '#ffd257'); B(p, 4.7, 0, 0.07, 2.5, 3.75, 0.07, '#ffd257'); for (let i = 0; i < 5; i++) for (const sd of [-1, 1]) B(p, -4.6 + i * 2.3, sd * 1.2, 0.07, 0.07, 3.5, 0.3, '#ffd257');
  for (let r = 0; r < 7; r++) { const bx = 3.2 - r * 1.15; if (bx < -4.2) break; B(p, bx, 0, 0.5, 2.1, 2.8, 0.42, '#f0b23c'); B(p, bx - 0.3, 0, 0.12, 2.1, 2.8, 1.0, '#e09a2a'); }
  (o.riders || []).forEach(([r, zz, i]) => fig(p, 3.3 - r * 1.15, 2.83, zz, { shirt: SHIRTS[i % 6], skin: SKIN[i % 4], hair: HAIR[i % 5], sit: true, turn: PI / 2, k: 0.95, arms: i % 2 ? ['up', 'down'] : ['down', 'down'] }));
  if (o.sign) board(p, 4.8, 2.72, 0, 2.3, 0.6, PI / 2, (k, W, H) => { R(k, 0, 0, W, H, INK); T(k, o.sign, 50, H * 0.74, 15, '#ffd257'); });
  return p; }
// the family in the front seat of the top deck. heads: how far each turns the head; arms: for each of the three
let fam = [];
function family(b, { heads = [0, 0, 0], arms = [['down', 'down'], ['down', 'down'], ['down', 'down']] } = {}) { fam = [[1, -0.72], [0, 0], [2, 0.72]].map(([i, z], n) => fig(b, 3.35, 2.83, z, { ...FAMILY[i], k: FAMILY[i].k * (i ? 0.9 : 1), sit: true, turn: PI / 2, head: heads[n], arms: arms[n] })); return fam; }
// where the camera is when it sits behind the family: back is how far behind them, up is how far above the deck, side is to the right
const seat = (b, back = 2.5, up = 2.4, side = 0) => { const v = new THREE.Vector3(3.35 - back, 2.75 + up, side); b.updateMatrixWorld(true); b.localToWorld(v); return [v.x, v.y, v.z]; };

// ---- the district ------------------------------------------------------------------------------------------------------------------------
const ROAD = CT ? '#6a6a6e' : '#5d6372', LINE = '#f3f1ea', PAVE = tileMat('pave', CT ? '#d2ccbd' : '#e4dccb'), GRASS = tileMat('grass', CT ? '#a3a67c' : '#7fcb5c'), AUT = CT ? ['#a68a4a', '#8c9a5a', '#9a8f5e', '#93a060', '#b0935a'] : ['#e9a13a', '#5cc04a', '#6dbb4f', '#c8b53a', '#47a83f'];
// a tall plain block with rows of small windows, drawn from one small picture that repeats
const BM = {}; function blockMat(wall, win) { const k = wall + win; if (BM[k]) return BM[k]; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = wall; x.fillRect(0, 0, 64, 64); x.fillStyle = win; x.fillRect(19, 14, 26, 34); const tx = new THREE.CanvasTexture(c); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.colorSpace = THREE.SRGBColorSpace; return (BM[k] = new THREE.MeshLambertMaterial({ map: tx })); }
const DULL = ['#9a917f', '#aaa08b', '#8d8676', '#b3a994', '#a39a88'], FRESH = ['#f6e3c0', '#f3c9ae', '#cfe6d4', '#d6e2f4', '#f7efd9', '#f1d0d8'];
function tall(x, z, w, d, y, h, i, front) { const wall = CT ? DULL[i % 5] : FRESH[i % 6]; texBox(g, x, z, w, d, y, h, blockMat(wall, CT ? '#6f8fc0' : '#a9d8f2'), 2.6, 3); B(g, x, z, w + 0.3, d + 0.3, y + h, 0.5, CT ? '#8a8272' : '#fff6e2');
  if (!CT) { B(g, x, z, w - 1, d - 1, y + h + 0.5, 0.35, '#5cc04a', { tex: 'grass' }); tree(g, x - w * 0.22, y + h + 0.8, z, 1.5, '#47a83f'); tree(g, x + w * 0.2, y + h + 0.8, z + 0.6, 1.2, '#e9a13a'); if (front) B(g, x + w * 0.3, z + front * (d / 2 + 0.1), 1.1, 0.25, y + 1, h - 2, '#4fb244', { tex: 'leaf' }); } }
const atree = (x, z, k = 1, i = 0) => tree(g, x, 0, z, k, AUT[(i + Math.floor(Math.abs(x * 3 + z))) % 5]);
function ground() {
  B(g, 76, 0, 168, 220, -1, 1, CT ? '#c4bcab' : '#cfc7b4'); if (CT) texBox(g, 76, 0, 168, 220, -0.02, 0.04, tileMat('pave', '#c9c1b0'), 3, 3).castShadow = false; else texBox(g, 76, 0, 168, 220, -0.02, 0.04, tileMat('grass', '#8fcf68'), 4, 4).castShadow = false;   // the east bank
  B(g, -100, 0, 140, 220, -1, 1, '#8fc468'); B(g, -19, 0, 24, 220, -2.2, 1, CT ? '#6f8496' : '#3d87c4'); blk(g, -19, 0, 24, 220, -1.2, 0.5, '#4f9ad6', { shadow: false, mat: soft(CT ? '#8fa3b0' : '#69b4ea', 0.75) });
  // Cross Street, the side street, the road to the hospital and the long road to the far homes
  B(g, 59, 0, 106, 9, 0, 0.05, ROAD, NOSH); B(g, 49, 0, 10, 110, 0, 0.05, ROAD, NOSH); B(g, 108, -10, 6, 12, 0, 0.05, ROAD, NOSH); B(g, 109, 26, 6, 44, 0, 0.05, ROAD, NOSH);
  for (const sd of [-1, 1]) { texBox(g, 23.75, sd * 5.75, 35.5, 2.5, 0, 0.12, PAVE, 1.6, 1.6); texBox(g, 84, sd * 5.75, 54, 2.5, 0, 0.12, PAVE, 1.6, 1.6); texBox(g, 42.75, sd * 30, 2.5, 46, 0, 0.12, PAVE, 1.6, 1.6); texBox(g, 55.25, sd * 30, 2.5, 46, 0, 0.12, PAVE, 1.6, 1.6); texBox(g, 38.25, sd * 11, 6.5, 8, 0, 0.12, PAVE, 1.6, 1.6); texBox(g, 60.5, sd * 11, 8, 8, 0, 0.12, PAVE, 1.6, 1.6); texBox(g, 8, sd * 11, 5.2, 8, 0, 0.12, PAVE, 1.6, 1.6); texBox(g, 42.75, sd * 5.75, 2.5, 2.5, 0, 0.12, PAVE, 1.6, 1.6); texBox(g, 55.5, sd * 5.75, 3, 2.5, 0, 0.12, PAVE, 1.6, 1.6); }
  for (let x = 8; x < 110; x += 4) if (x < 40 || x > 58) B(g, x, 0, 1.8, 0.16, 0.05, 0.02, LINE, NOSH); for (let z = -52; z < 54; z += 4) if (Math.abs(z) > 7) B(g, 49, z, 0.16, 1.8, 0.05, 0.02, LINE, NOSH);
  // zebra crossings: two on Cross Street beside the crossroads, and one on the side street by the school
  for (let i = 0; i < 6; i++) { B(g, 42.6, -3.75 + i * 1.5, 2.2, 0.8, 0.05, 0.03, LINE, NOSH); B(g, 55.4, -3.75 + i * 1.5, 2.2, 0.8, 0.05, 0.03, LINE, NOSH); B(g, 45.25 + i * 1.5, -19.5, 0.8, 2.4, 0.05, 0.03, LINE, NOSH); }
}
const NOSH = { shadow: false };
// a low shop with a striped awning, a window and a stepped top. side -1 is the north side of Cross Street
function shop(x, side, w, i) { const wall = (CT ? ['#cdbf9f', '#c9b097', '#b9bca6', '#d1c6a8', '#b7bcc4', '#c8b3ae'] : ['#f3d9a4', '#f2b8a0', '#bfe0c8', '#f6e7c4', '#c9d8f0', '#f0c7d0'])[i % 6], aw = ['#e0503a', '#3f78b5', '#2e9b5a', '#e9ad1c', '#8a5fc2', '#16a3a3'][i % 6], h = 3.8 + (i % 3) * 0.5, z = side * 11, f = -side;
  B(g, x, z, w - 0.3, 8, 0.12, h, wall); B(g, x, z, w - 1.2, 7, h + 0.12, 0.5, wall); B(g, x, z, w - 2.4, 5.6, h + 0.62, 0.4, aw); tall(x, side * 12.2, w - 0.3, 5.6, h + 0.12, 17 + ((i * 7 + (side > 0 ? 2 : 0)) % 5) * 3, i + (side > 0 ? 2 : 0), f);
  texBox(g, x, z + f * 4.01, w - 1.5, 0.06, 0.6, 1.7, tileMat('pane', '#bfe3f2'), 1.6, 1.7); B(g, x, z + f * 4.7, w - 0.6, 1.4, 2.55, 0.22, aw, { tex: 'stripe' }); B(g, x, z + f * 4.02, w - 1.4, 0.08, 2.85, 0.6, PAPER);
  if (i % 2) { B(g, x - w / 2 + 1.3, z + f * 5.2, 1.2, 0.8, 0.12, 0.7, '#a9743f'); for (let q = 0; q < 3; q++) B(g, x - w / 2 + 0.95 + q * 0.35, z + f * 5.2, 0.28, 0.5, 0.82, 0.25, ['#e0503a', '#e9ad1c', '#58b24a'][q]); } }
function lamp(x, z) { if ((x === 9 && ['r2', 'r3', 'r4'].includes(S)) || (S === '3' && x === 36.5 && z < 0)) return; B(g, x, z, 0.2, 0.2, 0.12, 4.6, '#3a4258'); B(g, x, z - Math.sign(z) * 0.5, 0.2, 1.2, 4.6, 0.16, '#3a4258'); const c = EVE ? hot('#ffd9a0', 1.7) : '#e8e2d0'; blk(g, x, z - Math.sign(z) * 1.0, 0.5, 0.5, 4.3, 0.3, '#fff', { shadow: false, mat: GL(c) }); }
// traffic lights: lit says which lamp is on (0 is the top one, 2 is the bottom one). It faces west, towards the bus
function lights(x, z, lit, ry = 0) { const p = group(g, x, 0.12, z); p.rotation.y = ry; B(p, 0, 0, 0.22, 0.22, 0, 3.6, '#3a4258'); B(p, 0, 0, 0.7, 0.7, 3.6, 2.0, '#2a2f3c'); ['#ff5a4a', '#ffb53a', '#59e06a'].forEach((c, i) => { const on = i === lit; blk(p, -0.37, 0, 0.06, on ? 0.56 : 0.4, 5.02 - i * 0.62 - (on ? 0.08 : 0), on ? 0.56 : 0.4, c, { shadow: false, mat: GL(on ? hot(c, 2.4) : '#4a4f5c') }); }); }
function glass(x, z, w, h, c, i) { const m = CT ? blockMat(DULL[i % 5], '#6f8fc0') : tileMat('win', c); texBox(g, x, z, w, w, 0.12, h, m, 2, 2); texBox(g, x, z, w - 1.6, w - 1.6, h + 0.12, 2.4, m, 2, 2); texBox(g, x, z, w - 3.4, w - 3.4, h + 2.52, 2.2, m, 2, 2); B(g, x, z, w + 0.2, w + 0.2, 0.12, 0.8, '#e8ecef');
  if (i === 4 && !CT) { B(g, x, z, w - 3.2, w - 3.2, h + 4.72, 0.3, '#6dbb4f'); tree(g, x - 0.8, h + 5, z, 1.1, '#58b24a'); tree(g, x + 1, h + 5, z + 0.8, 0.9, '#e9a13a'); } else B(g, x, z, 0.3, 0.3, h + 4.72, 2.2, '#e8ecef'); }
// one home of a terrace: brick, a warm tiled roof in steps, a chimney and a coloured door. alongX: the terrace runs along x
function home(x, z, alongX, i) { const p = group(g, x, 0, z), d = ['#3f78b5', '#e0503a', '#2e9b5a', '#e9ad1c', '#8a5fc2'][i % 5]; if (alongX) p.rotation.y = PI / 2;
  texBox(p, 0, 0, 5, 4.2, 0, 3.4, wallMat('brick')); for (let q = 0; q < 4; q++) B(p, 0, 0, 5.4 * (1 - q * 0.22), 4.4, 3.4 + q * 0.45, 0.45, q % 2 ? '#c8643f' : '#e07a4c'); B(p, -1.2, 1, 0.6, 0.6, 3.4, 2.4, '#b5553a');
  for (const f of [-1, 1]) { B(p, f * 2.52, -0.9, 0.08, 0.9, 0, 1.9, d); B(p, f * 2.52, 0.9, 0.08, 1.1, 1.1, 1.1, '#cfe9f4'); } }
function district() {
  ground();
  // the shops, between the bridge and the crossroads, and one more on each side beyond the crossroads
  for (const sd of [-1, 1]) { for (let i = 0; i < 4; i++) shop(13.65 + i * 6.1, sd, 6.1, i + (sd > 0 ? 3 : 0)); shop(68, sd, 6.4, sd > 0 ? 1 : 4); for (const x of [9, 22, 36.5, 62, 70]) lamp(x, sd * 6.3); if (EVE) for (const x of [12.5, 18.6, 24.7, 30.8, 66]) { B(g, x, sd * 6.2, 1.1, 1.1, 0.12, 0.5, '#a9743f'); tree(g, x, 0.5, sd * 6.2, 1.5, AUT[(x | 0) % 5]); } }
  // plain buildings behind the shops, so that the landmarks stand out
  for (const sd of [-1, 1]) for (const z of [20.5, 29]) for (let i = 0; i < 6; i++) home(11.5 + i * 4.6, sd * z, true, i + (z > 25 ? 2 : 0) + (sd > 0 ? 1 : 0));
  // the clock tower, on the south-east corner of the crossroads
  { const x = 61.5, z = 12.5; B(g, x, z, 3.2, 3.2, 0.12, 1, '#c9b89a'); B(g, x, z, 2.4, 2.4, 1.12, 9, '#f1e3c4'); B(g, x, z, 3.4, 3.4, 10.12, 3.4, '#f6ecd4'); B(g, x, z, 3.8, 3.8, 13.52, 0.5, '#16a3a3'); B(g, x, z, 2.6, 2.6, 14.02, 0.8, '#1fb5b5'); B(g, x, z, 1.2, 1.2, 14.82, 1, '#ffd257');
    const face = (k, W, H) => { R(k, 0, 0, W, H, '#f6ecd4'); O(k, 50, 50, 46, INK); O(k, 50, 50, 40, '#fff'); for (let i = 0; i < 12; i++) { const a = i / 6 * PI; R(k, 50 + Math.sin(a) * 34 - 2, 50 - Math.cos(a) * 34 - 2, 4, 4, INK); } k.strokeStyle = INK; k.lineCap = 'round'; k.lineWidth = 5; const hr = (EVE ? 6 : 8) / 6 * PI; k.beginPath(); k.moveTo(50, 50); k.lineTo(50 + Math.sin(hr) * 20, 50 - Math.cos(hr) * 20); k.stroke(); k.lineWidth = 3.5; k.beginPath(); k.moveTo(50, 50); k.lineTo(50, 17); k.stroke(); };
    board(g, x - 1.72, 10.42, z, 2.8, 2.8, -PI / 2, face); board(g, x, 10.42, z - 1.72, 2.8, 2.8, PI, face); board(g, x + 1.72, 10.42, z, 2.8, 2.8, PI / 2, face); }
  // the school: red brick with a yellow bell tower and a playground, one block north of the crossroads
  { const br = wallMat('brick'); texBox(g, 68.5, -29, 19, 10, 0.12, 6, br); B(g, 68.5, -29, 19.6, 10.6, 6.12, 0.5, '#d2553a'); B(g, 68.5, -29, 17, 8, 6.62, 0.5, '#bd4a32'); B(g, 68.5, -29, 14, 5.4, 7.12, 0.5, '#d2553a');
    texBox(g, 59.6, -24.4, 3.6, 3.6, 0.12, 9.5, br); B(g, 59.6, -24.4, 4.2, 4.2, 9.62, 0.5, '#f2c230'); for (const a of [-1.5, 1.5]) for (const b of [-1.5, 1.5]) B(g, 59.6 + a, -24.4 + b, 0.5, 0.5, 10.12, 1.9, '#f2c230'); B(g, 59.6, -24.4, 1.1, 1.1, 10.5, 1.1, '#e9ad1c'); B(g, 59.6, -24.4, 4.4, 4.4, 12.02, 0.5, '#f2c230'); B(g, 59.6, -24.4, 3, 3, 12.52, 0.6, '#ffd257'); B(g, 59.6, -24.4, 1.4, 1.4, 13.12, 0.7, '#f2c230');
    for (let i = 0; i < 5; i++) for (const y of [1.4, 3.9]) texBox(g, 62.6 + i * 3.4, -23.96, 2, 0.08, y, 1.6, tileMat('win', '#cfe9f4'), 2, 1.6); B(g, 59.6, -22.56, 1.6, 0.1, 0.12, 2.4, '#3f78b5'); B(g, 59.6, -22.2, 2.6, 0.9, 0.12, 0.2, '#c9b89a');
    texBox(g, 67, -19.4, 21, 6.6, 0.02, 0.1, tileMat('pave', '#e7cfa6'), 1.6, 1.6); for (let i = 0; i < 11; i++) { B(g, 57.2 + i * 2, -16.3, 0.14, 0.14, 0.12, 1.1, '#3f78b5'); } B(g, 67.2, -16.3, 20.4, 0.1, 1.0, 0.12, '#3f78b5'); B(g, 67.2, -16.3, 20.4, 0.1, 0.55, 0.1, '#3f78b5');
    kid(g, 66, -19.5, 0.6, 0, { arms: ['up', 'up'] }); kid(g, 68, -18.4, -1, 1); kid(g, 71.5, -20, 2.2, 2, { arms: ['up', 'down'] }); person(g, 63, -21, 0.9, 4); atree(75.5, -18.5, 1.9, 1); }
  // the park: one block south of the crossroads, with a pond and a round bandstand
  { texBox(g, 70.5, 33, 27, 26, 0.02, 0.22, GRASS, 2, 2); B(g, 74, 38, 9, 7, 0.1, 0.18, '#3d87c4'); blk(g, 74, 38, 8.4, 6.4, 0.26, 0.05, '#69b4ea', { shadow: false, mat: soft('#8fd0ff', 0.8) });
    const bx = 63, bz = 27; B(g, bx, bz, 5.4, 5.4, 0.2, 0.7, '#f6ecd4'); B(g, bx, bz, 4.2, 6, 0.2, 0.7, '#f6ecd4'); B(g, bx, bz, 6, 4.2, 0.2, 0.7, '#f6ecd4'); for (const a of [-2.1, 2.1]) for (const b of [-2.1, 2.1]) B(g, bx + a, bz + b, 0.3, 0.3, 0.9, 2.8, '#fff'); B(g, bx, bz, 6.2, 6.2, 3.7, 0.4, '#e0503a'); B(g, bx, bz, 4.8, 4.8, 4.1, 0.5, '#fff'); B(g, bx, bz, 3.2, 3.2, 4.6, 0.5, '#e0503a'); B(g, bx, bz, 1.4, 1.4, 5.1, 0.6, '#ffd257');
    [[59, 22, 2.2], [68, 22.5, 2.5], [79, 23, 2.3], [82, 31, 2.6], [81.5, 43, 2.2], [70, 44.5, 2.6], [60, 42, 2.4], [59.5, 34, 2.1], [67, 34, 1.8]].forEach(([x, z, k], i) => atree(x, z, k, i)); B(g, 68, 28.5, 2.2, 0.6, 0.22, 0.5, '#a9743f'); }
  // the work district: tall blue-green glass with stepped tops, at the east end of Cross Street. One has a roof garden
  [[77, -11.5, 8, 22, '#58c2bd'], [87, -12, 8.6, 30, '#49b0c4'], [98, -11.5, 8, 24, '#6fd0c0'], [77, 11.5, 8, 26, '#49b0c4'], [87.5, 12, 8.6, 17, '#6fd0c0'], [98, 11.5, 8, 28, '#58c2bd']].forEach(([x, z, w, h, c], i) => glass(x, z, w, h, c, i));
  // the hospital: white with a large blue H, on a small rise in the north-east. Its only road leaves from Cross Street
  { const hg = group(g, 0, 1.5, 5); B(hg, 110, -32, 34, 26, -1.5, 1.5, '#a5cd7c'); B(hg, 110, -32, 30, 22, 0, 1.5, '#9bc873'); B(hg, 110, -32, 24, 16, 1.5, 1.5, '#8fc468'); B(hg, 110, -33, 16, 8, 3, 7, '#fbfbf6'); B(hg, 110, -33, 16.2, 8.2, 6.2, 0.9, '#2f6fd0'); B(hg, 103, -31, 6, 10, 3, 4.5, '#f1f3f2'); B(hg, 110, -33, 13, 6, 10, 0.5, '#e4e9ec');
    for (let i = 0; i < 6; i++) for (const y of [4, 7.6]) B(hg, 103.8 + i * 2.5, -28.96, 1.5, 0.08, y, 1.3, '#bfe3f2');
    const H = (k, W, H2) => { R(k, 0, 0, W, H2, '#2f6fd0'); R(k, 5, 5, W - 10, H2 - 10, '#fff'); R(k, 9, 9, W - 18, H2 - 18, '#2f6fd0'); T(k, 'H', 50, 80, 82, '#fff'); };
    B(hg, 110, -33, 5.4, 5.4, 10.5, 5.6, '#2f6fd0'); board(hg, 107.28, 10.6, -33, 5.2, 5.2, -PI / 2, H, 60); board(hg, 110, 10.6, -30.28, 5.2, 5.2, 0, H, 60); board(hg, 110, 10.6, -35.72, 5.2, 5.2, PI, H, 60); B(hg, 110, -27.6, 5, 2.6, 5.4, 0.3, '#2f6fd0'); for (const a of [-2.2, 2.2]) B(hg, 110 + a, -26.6, 0.3, 0.3, 3, 2.4, '#e4e9ec'); }
  // the far homes: alone at the south-east edge, on a low rise at the end of a long road with no bus stop
  { B(g, 109, 49, 30, 22, 0, 1.6, '#9bc873'); B(g, 109, 50, 23, 15, 1.6, 1.6, '#8fc468'); [[101, 46, 'red'], [106.5, 45, 'yellow'], [112, 46.5, 'blue'], [117, 48, 'red'], [103.5, 53, 'green'], [110, 54, 'red'], [116, 54.5, 'yellow']].forEach(([x, z, r], i) => cottage(g, x, 3.2, z, { s: 3.6, roof: { red: '#d2553a', yellow: '#e9ad1c', blue: '#3f78b5', green: '#2e9b5a' }[r], face: -1 })); atree(98, 52, 2, 2); atree(120, 52, 2.2, 1); }
  // the homes by the river, at the west end: terraces with warm tiled roofs and coloured doors
  for (const sd of [-1, 1]) for (const [x, n] of [[-2.5, 8], [4.2, 9]]) for (let i = 0; i < n; i++) { const z = sd * (13.5 + i * 4.2); if (x > 0 && Math.abs(z) < 34) continue; home(x, z, false, i + (sd > 0 ? 2 : 0)); }
  if (!CT) for (let i = 0; i < 9; i++) for (const sd of [-1, 1]) atree(1 + (i % 2) * 0.6, sd * (13 + i * 4.3), 1.5, i);
  // tall blocks further back, so that the district is the same close-built place in every picture
  for (const sd of [-1, 1]) for (let i = 0; i < 8; i++) { const x = 13 + i * 10.5; if (x > 88 || (sd > 0 && x > 52)) continue; tall(x, sd * (41.5 + (i % 2) * 2.5), 9, 9, 0, 20 + (i * 5 % 4) * 4, i + 1, -sd); }
  for (const [x, z, i] of [[36.5, -17.5, 0], [36.5, 17.5, 3], [84, 24, 2]]) if (CT || i < 2) tall(x, z, 6, 6, 0, 22 + i * 2, i + 2, 0);
  // more plain blocks far to the east, so that Cross Street does not end in nothing
  for (let i = 0; i < 6; i++) tall(116 + (i % 3) * 9, (i < 3 ? -1 : 1) * (12 + (i % 2) * 3), 7, 8, 0, 14 + (i * 5 % 7) * 2, i, 0);
  bridge(); ecoTown();
}
// The new bridge: a flat top 5 high from x = -32 to -6, a slope down to Cross Street, and three tall arches over the road. lit: how many arches are lit, nearest first
let ARCH = 0, BARRIER = null;
function bridge() { const top = 5;
  B(g, -19, 0, 26, 14, top - 0.8, 0.8, '#d9d2c2'); B(g, -19, 0, 26, 9, top, 0.05, ROAD, NOSH); for (const sd of [-1, 1]) { texBox(g, -19, sd * 5.75, 26, 2.5, top, 0.12, PAVE, 1.6, 1.6); B(g, -19, sd * 6.85, 26, 0.3, top, 1.1, '#f1e3c4'); } for (const x of [-27, -11]) B(g, x, 0, 3, 12, -2, top + 1.2, '#c9c0ac');
  for (const [cx, dirn] of [[0, 1], [-38, -1]]) { const len = Math.hypot(12, top), a = Math.atan2(top, 12) * dirn; for (const [w, h, c, dy] of [[14, 0.8, '#d9d2c2', -0.42], [9, 0.06, ROAD, 0.02]]) { const m = B(g, cx, 0, len, w, top / 2 + dy - h / 2, h, c, dy > 0 ? NOSH : {}); m.rotation.z = -a; } for (let i = 0; i < 6; i++) { const hgt = (i + 0.5) / 6 * top - 0.75; if (hgt > 0.1) B(g, cx + dirn * (5 - i * 2), 0, 2, 13.6, 0, hgt, '#cfc7b4'); } }
  for (let i = 0; i < 6; i++) B(g, -30 + i * 4.4, 0, 1.8, 0.16, top + 0.05, 0.02, LINE, NOSH);
  [-8, -19, -30].forEach((x, i) => { const on = i < ARCH, c = on ? hot('#ffe08a', 2.7) : '#59627a', lampM = GL(c);
    for (const sd of [-1, 1]) { B(g, x, sd * 7.4, 1.3, 1.3, 0, top + 8, '#f1e3c4'); B(g, x, sd * 6.1, 1.3, 1.5, top + 6.8, 1.2, '#f1e3c4'); B(g, x, sd * 4.9, 1.3, 1.2, top + 7.5, 0.5, '#f1e3c4'); for (let q = 0; q < 6; q++) blk(g, x + 0.67, sd * 7.4, 0.08, 0.5, top + 1.2 + q * 1.1, 0.6, '#fff', { shadow: false, mat: lampM }); }
    B(g, x, 0, 1.3, 16.1, top + 8, 1.2, '#f1e3c4'); B(g, x, 0, 1.5, 6, top + 9.2, 0.5, '#16a3a3'); for (let q = 0; q < 9; q++) blk(g, x + 0.67, -5.6 + q * 1.4, 0.08, 0.8, top + 8.3, 0.6, '#fff', { shadow: false, mat: lampM }); });
  if (BARRIER !== null) { const p = group(g, 7.5, 0, -5.6); B(p, 0, 0, 0.5, 0.5, 0.12, 1.4, '#3a4258'); const arm = group(p, 0, 1.4, 0); for (let q = 0; q < 9; q++) B(arm, 0, 0.7 + q * 1.15, 0.22, 1.15, -0.11, 0.22, q % 2 ? '#fff' : '#e0503a'); if (BARRIER) arm.rotation.x = -1.4; } }
// Eco Town, beyond the river: green and calm, with coloured roofs
function ecoTown() { B(g, -70, 0, 60, 9, 0, 0.05, '#8a8f9c', NOSH); B(g, -84, -30, 50, 40, 0, 3, '#84bd60'); B(g, -90, -32, 34, 26, 3, 3, '#79b356'); B(g, -80, 34, 44, 36, 0, 2.4, '#84bd60');
  [[-52, -14, 'red'], [-60, -16, 'blue'], [-68, -13, 'yellow'], [-54, 13, 'green'], [-63, 15, 'red'], [-72, 13, 'blue'], [-78, -32, 'red'], [-86, -28, 'yellow'], [-74, 30, 'yellow'], [-84, 36, 'red']].forEach(([x, z, r], i) => cottage(g, x, Math.abs(z) > 20 ? (z < 0 ? 3 : 2.4) : 0, z, { s: 4.4, roof: { red: '#d2553a', yellow: '#e9ad1c', blue: '#3f78b5', green: '#2e9b5a' }[r], face: z < 0 ? 1 : -1 }));
  for (let i = 0; i < 16; i++) tree(g, -46 - (i * 7.3 % 44), 0, (i % 2 ? 1 : -1) * (8 + (i * 5.1 % 30)), 2 + (i % 3) * 0.4, ['#58b24a', '#6dbb4f', '#e9a13a', '#47a03f'][i % 4]); }

// ---- things that the child clicks ---------------------------------------------------------------------------------------------------------
// a big yellow marker that floats over a place and faces the camera; big is the one the mouse is on
function marker(x, y, z, name, big = false) { const d = Math.hypot(x - s.eye[0], z - s.eye[2]), k = d * (big ? 0.05 : 0.036), p = group(g, x, y, z), q = group(p, 0, 0, 0); q.rotation.z = PI / 4;
  blk(q, 0, 0, 1.36, 0.1, -0.68, 1.36, INK, { shadow: false, mat: GL(INK) }); blk(q, 0, 0.06, 1, 0.12, -0.5, 1, YEL, { shadow: false, mat: GL(YEL) }); blk(p, 0, 0, 0.12, 0.12, -2.2, 1.2, INK, { shadow: false, mat: GL(INK) });
  p.scale.setScalar(k); p.lookAt(s.eye[0], y, s.eye[2]); glowMarks(p); p.traverse((m) => { if (m.material) { m.material = m.material.clone(); m.material.depthTest = false; m.renderOrder = 20 + (m.material.color.getHex() === 0x1f2a44 ? 0 : 1); } }); plate(s, name, [x, y + k * 1.25, z], big ? 'on' : ''); return p; }
// The signal box: a tall cabinet with the word "Goal" and one large yellow frame. It is turned to face the camera. inside: the id of the card in the frame
function signalBox(x, z, inside, rack) { const p = group(g, x, 0.12, z); p.scale.setScalar(1.25); p.rotation.y = Math.atan2(s.eye[0] - x, s.eye[2] - z);
  B(p, 0, 0, 6, 2.4, 0, 0.5, '#8d95a8'); B(p, 0, 0, 5.4, 1.7, 0.5, 5.9, '#2b3a55'); B(p, 0, 0, 5.8, 1.9, 6.4, 0.3, '#16a3a3'); B(p, 0, 0, 0.3, 0.3, 6.7, 1, '#3a4258'); blk(p, 0, 0, 0.5, 0.5, 7.7, 0.5, '#fff', { shadow: false, mat: GL(hot('#7fe9e0', 1.9)) });
  board(p, 0, 5.1, 0.87, 4.6, 1.1, 0, (k, W, H) => { R(k, 0, 0, W, H, '#2b3a55'); T(k, 'Goal', 50, H * 0.8, 21, '#fff'); });
  B(p, 0, 0.84, 4.5, 0.06, 1.1, 3.8, PAPER);
  if (inside) card(p, inside, 0, 1.3, 0.9, 3.7, 0, true); else glowMarks(frame(p, 0, 1.3, 0.9, 3.9, 3.4, true, { fill: 0.92, t: 0.16 }));
  if (rack) { B(p, 7.35, 0.2, 8.8, 0.5, 0, 0.5, '#8d95a8'); B(p, 7.35, 0, 8.6, 0.2, 0.5, 3.3, '#a9743f'); ['cars', 'bus', 'cross'].forEach((id, i) => card(p, id, 4.6 + i * 2.75, 0.85, 0.13, 2.6)); }
  return p; }

// ---- the twelve pictures ------------------------------------------------------------------------------------------------------------------
const lane = -2.2, QUEUE = (from, to, z, dir, skip = []) => { let i = 0; for (let x = from; x < to; x += 4.9, i++) if (!skip.includes(i)) car(x, z, dir, i + (z > 0 ? 3 : 0), i === 2 && z > 0 ? { van: '#f1f3f2' } : {}); };
const corner = (n, x, z, turn, o = {}) => { for (let i = 0; i < n; i++) { const a = x + (i % 3) * 0.95 - 0.9, b = z + Math.floor(i / 3) * 0.9 * Math.sign(z); (i % 4 === 1 ? kid : person)(g, a, b, turn + (i % 2 ? 0.25 : -0.2), i + (z > 0 ? 2 : 0), { sad: !o.happy, ...(i === 0 ? { head: 0.5 } : {}) }); } };
const look = (eye, at, fov) => Object.assign(s, { eye, at, fov });
const POSE = {
  // 1. The view from the bridge: the whole district ahead
  1() { const b = bus(-5.4, lane, 0, { y: 5 }); family(b, { arms: [['down', 'down'], ['up', 'down'], ['down', 'down']] }); look(seat(b, 4.6, 4.2), [62, -1, -1], 52);
    QUEUE(9, 41, lane, 0); QUEUE(10.5, 41, 2.2, PI); QUEUE(58, 104, lane, 0); QUEUE(59, 104, 2.2, PI); car(46.5, -3, -PI / 2, 2); car(51.5, 2.5, PI / 2, 4); for (let z = 9; z < 40; z += 6) { car(46.5, z, PI / 2, z); car(51.5, -z - 2, -PI / 2, z + 1); }
    corner(4, 55.4, -5.6, -0.9); corner(4, 55.4, 5.6, -2.2);
    for (const [t, x, y, z] of [['Shops', 24, 6.5, -11], ['School', 62, 15.5, -27], ['Park', 64, 7.4, 27], ['Work district', 87, 29, 0], ['Hospital', 110, 24, -28], ['Homes', 34, 6.2, -23], ['Homes', 34, 6.2, 23], ['Far homes', 111, 12.5, 50], ['Cross Street', 28, 1.2, 0], ['Clock tower', 61.5, 17.4, 12.5]]) plate(s, t, [x, y, z]); },
  // 2. The bus is stuck: six yellow markers, with the mouse on the school
  2() { const b = bus(14.25, lane, 0); family(b, { heads: [0.5, 0.35, -0.3] }); look(seat(b, 3.6, 3.1), [62, 5.2, -1.5], 58);
    QUEUE(22, 41, lane, 0); QUEUE(5.6, 41, 2.2, PI); car(31.8, lane, 0, 1, { van: '#fbfbf6', cross: true, puff: false }); QUEUE(58, 100, lane, 0); QUEUE(59, 100, 2.2, PI); car(46.5, -3, -PI / 2, 2); car(51.5, 2.5, PI / 2, 4); car(46.5, 9, PI / 2, 1); car(51.5, -10, -PI / 2, 3);
    corner(4, 55.4, -5.6, -0.9); corner(5, 55.4, 5.6, -2.2); [[18, -5.8, 1.2], [25, 5.8, -1.8], [30, -5.6, 2], [12, 5.7, 1]].forEach(([x, z, t], i) => person(g, x, z, t, i + 3));
    marker(24, 8, -9.5, 'Shops'); marker(59.6, 17.5, -24.4, 'School', true); marker(64, 9.5, 27, 'Park'); marker(87, 38, 0, 'Work district'); marker(110, 24, -28, 'Hospital'); marker(109, 21, 49, 'Homes'); },
  // 3. The child looks at the school: children wait at the zebra crossing while cars go past
  3() { const b = bus(36.25, lane, 0); family(b, { heads: [1.0, 1.0, 0.9], arms: [['down', 'down'], ['up', 'down'], ['down', 'down']] }); look([35.9, 6.7, 0.3], [54, 2.6, -21], 47);
    car(51.5, -19.3, -PI / 2, 0, { fast: true }); car(51.5, -30, -PI / 2, 3, { fast: true }); car(46.5, -12.6, PI / 2, 1); car(46.5, -27, PI / 2, 5, { fast: true }); car(51.5, -9.5, -PI / 2, 2); car(46, -2.4, 0, 4); car(54.5, 2.2, PI, 1); car(60, 2.2, PI, 2);
    [[42.9, -19.9, 0], [42.5, -18.8, 1], [43.1, -17.8, 2], [42.3, -21, 3], [42.2, -17.1, 0]].forEach(([x, z, i], n) => kid(g, x, z, PI / 2 + (n % 2 ? 0.5 : -0.2), i + n, { sad: true, head: n === 1 ? 0.7 : 0 })); person(g, 41.9, -19.6, PI / 2 - 0.3, 5, { sad: true });
    marker(99, 16, -35, 'Hospital'); plate(s, 'School', [68.5, 8.4, -29]); },
  // 4. Florence offers to help: the signal box has one large empty yellow frame, and everybody waits
  4() { jam(null, 0); },
  // 5. The first goal, cars go faster: cars pour through, the crowd at the crossing grows, and the bus still waits
  5() { jam('cars', 2); },
  // 6. A second goal, the bus arrives on time: the bus drives through, and the cars queue in the side street
  6() { const b = bus(38, lane, 0); family(b, { heads: [0, -0.2, -0.5], arms: [['up', 'up'], ['up', 'up'], ['down', 'up']] }); look(seat(b, 3.7, 3.1, 0.1), [62, 3.6, 2.6], 52);
    lights(57.2, -5.5, 2); signalBox(59.4, 10, 'bus');
    for (const z of [-7.6, -12.6, -17.6]) car(51.5, z, -PI / 2, -z | 0); for (const z of [8, 13, 18]) car(46.5, z, PI / 2, z | 0); for (const x of [59.5, 64.5, 69.5, 74.5]) car(x, 2.2, PI, x | 0); car(74, lane, 0, 2, { fast: true });
    corner(4, 55.4, -5.6, -0.9); corner(4, 55.4, 5.5, -2.2); [[62, -5.8, -1.2], [66, -5.7, -1.6]].forEach(([x, z, t], i) => person(g, x, z, t, i, { arms: ['up', 'down'] })); },
  // 7. Florence asks which goal is right for everyone: the frame is empty again, and the three cards stand beside it
  7() { jam(null, 0, true); },
  // r1. The ride home: the bus drives west along Cross Street towards the bridge without stopping
  r1() { ARCH = 0; BARRIER = 0; const b = bus(39, 2.2, PI); family(b, { heads: [0.4, 0, -0.4], arms: [['down', 'down'], ['up', 'down'], ['down', 'down']] }); look(seat(b, 4.2, 3.7), [-12, 4.6, 0.4], 50); evening(); },
  // r2. The first question: each of the family holds up a picture card, and the three arches of the bridge are dark
  r2() { ARCH = 0; BARRIER = 0; quiz(['goal', 'car1', 'road'], 0, 21); },
  // r3. The third question: the child picks the fastest car and gets a hint; two arches are lit
  r3() { ARCH = 2; BARRIER = 0; quiz(['people', 'florence', 'car2'], 2, 17.5); },
  // r4. The child chooses the district's own goal: three places in the Goal frame, six pictures below
  r4() { ARCH = 3; BARRIER = 0; look([15.2, 2.5, -1.4], [3.9, 4.0, -8.9], 46); bus(21, 2.2, PI, { riders: [[1, 0.6, 2], [3, -0.6, 4]] });
    const p = group(g, 3.2, 0.12, -9.6); p.rotation.y = Math.atan2(s.eye[0] - 3.2, s.eye[2] + 9.6); B(p, 0, 0, 8.6, 2.2, 0, 0.4, '#8d95a8'); B(p, 0, 0, 8, 1.5, 0.4, 7.3, '#2b3a55'); B(p, 0, 0, 8.4, 1.7, 7.7, 0.3, '#16a3a3');
    board(p, 0, 6.75, 0.77, 7.4, 0.85, 0, (k, W, H) => { R(k, 0, 0, W, H, '#2b3a55'); T(k, 'Goal', 50, H * 0.82, 10, '#fff'); });
    B(p, 0, 0.74, 7.5, 0.06, 4.35, 2.35, PAPER); card(p, 'safe', -2.45, 4.45, 0.8, 2.3, 0, true); card(p, 'air', 0, 4.45, 0.8, 2.3, 0, true); glowMarks(frame(p, 2.45, 4.45, 0.8, 2.3, 2.12, true, { fill: 0.92, t: 0.14 }));
    ['safe', 'btime', 'air', 'quiet', 'hospital', 'homes'].forEach((id, i) => { const x = -2.45 + (i % 3) * 2.45, y = i < 3 ? 2.4 : 0.6; if (id === 'safe' || id === 'air') board(p, x, y, 0.78, 2.0, 1.7, 0, (k, W, H) => { R(k, 0, 0, W, H, '#3d4c6a'); k.strokeStyle = '#8d95a8'; k.lineWidth = 2.5; k.setLineDash([7, 6]); k.strokeRect(5, 5, W - 10, H - 10); });
      else { if (id === 'hospital') glowMarks(frame(p, x, y - 0.12, 0.76, 2.24, 1.94, true, { fill: 0.95, t: 0.13 })); board(p, x, y, 0.82, 2.0, 1.7, 0, cardDraw(id)); } });
    const f = group(g, 5.4, 0.06, -3.4); f.rotation.y = -2.5; fig(f, 0, 0, 0, { ...FAMILY[0], pack: '#ffd257', arms: ['down', 'fwd'], turn: 0.25, step: 0.1 }); fig(f, 1.5, 0, -0.5, { ...FAMILY[1], turn: 0.5, head: 0.5 }); fig(f, -1.4, 0, -0.9, { ...FAMILY[2], turn: -0.2, arms: ['down', 'up'], head: -0.5 });
    },
  // r5. The goal goes on the bridge, the barrier lifts, and buses run both ways
  r5() { ARCH = 3; BARRIER = 1; const b = bus(15.5, 2.2, PI); family(b, { heads: [0.3, 0, -0.3], arms: [['up', 'down'], ['up', 'up'], ['down', 'up']] }); look(seat(b, 4.7, 3.6), [-10, 9.4, -0.4], 60); evening(true);
    bus(-17, lane, 0, { y: 5, sign: 'City Streets', riders: [[0, -0.6, 1], [0, 0.6, 3], [1, 0.6, 5], [2, -0.6, 2]] });
    B(g, -8, 0, 0.5, 15, 14.7, 5.2, INK); B(g, -8, 0, 0.4, 0.4, 14.2, 0.6, INK); const sg = group(g, -7.7, 14.9, 0); sg.rotation.y = PI / 2; sg.scale.setScalar(1.3); board(sg, 0, 0, 0, 11.2, 3.7, 0, (k, W, H) => { R(k, 0, 0, W, H, YEL); T(k, 'Our goal for the district', 50, 6.3, 5.2); });
    ['safe', 'air', 'hospital'].forEach((id, i) => card(sg, id, -3.2 + i * 3.2, 0.2, 0.03, 2.75)); },
};
// the crossroads seen from the stuck bus, for pictures 4, 5 and 7. inside: the card in the frame; lit: which lamp is on; rack: the three cards stand beside the box
function jam(inside, lit, rack) { const b = bus(29.75, lane, 0); family(b, { heads: [-0.35, -0.5, -0.7], arms: [['down', 'down'], inside ? ['down', 'down'] : ['down', 'up'], ['down', 'down']] }); look(seat(b, 3.7, 3.1, -0.15), [rack ? 60 : 57.5, 3.3, rack ? 8 : 5.5], rack ? 44 : 41);
  lights(57.2, -5.5, lit); signalBox(59.4, 10, inside, rack);
  if (inside === 'cars') { car(38, lane, 0, 1); for (const [x, i] of [[46.5, 0], [54, 3], [62.5, 2], [72, 5], [82, 4]]) car(x, lane, 0, i, { fast: true }); for (const [x, i] of [[40, 2], [50, 4], [59, 1], [68, 0], [78, 3]]) car(x, 2.2, PI, i, { fast: true }); corner(9, 55.4, 5.5, -2.2); corner(6, 55.4, -5.6, -0.9); for (const z of [9.5, 14.5]) car(46.5, z, PI / 2, z | 0); }
  else { car(38, lane, 0, 1); car(45.5, -3.2, -PI / 2, 2); car(52, 1.5, PI / 2 + 0.2, 4); car(46.4, 8.6, PI / 2, 0); for (const x of [41, 58.5, 63.5, 68.5]) car(x, 2.2, PI, x | 0); car(36, 2.2, PI, 3, { van: '#f1f3f2' }); car(58, lane, 0, 3); car(63, lane, 0, 5); corner(3, 55.4, 5.5, -2.2); corner(3, 55.4, -5.6, -0.9); }
  car(31, 2.2, PI, 2); car(26, 2.2, PI, 5); }
// the calmer street of the evening: people on foot, trees in planters, another bus, and very few cars
function evening(end) { if (!end) bus(9.5, lane, 0, { sign: 'City Streets', riders: [[0, -0.6, 1], [1, 0.6, 3]] }); car(end ? 24 : 38, lane, 0, 1, { c: '#bcd9c8' });
  [[20, -5.8, 1.6, 0], [21.2, -5.6, -1.5, 1], [12, -5.7, 1.4, 2], [16, 5.8, -1.6, 3], [11, 5.9, 1.7, 4], [6.5, 5.6, -1.5, 5], [14.5, -5.9, 0.2, 6]].forEach(([x, z, t, i]) => (i % 3 === 2 ? kid : person)(g, x, z, t, i, { arms: i % 2 ? ['up', 'down'] : ['down', 'down'], step: 0.12 })); }
// two of the three questions: the family hold up one picture card each, and pick is the card the mouse is on
function quiz(ids, pick, x) { const b = bus(x, 2.2, PI); family(b, { arms: [['up', 'up'], ['up', 'up'], ['up', 'up']] }); look(seat(b, 4.4, 3.5), [-14, 6.6, 0.4], 55); evening(true);
  ids.forEach((id, i) => { const z = [-1.02, 0, 1.02][i], on = i === pick, y = 2.83 + 2.08 + (on ? 0.12 : 0); if (on) glowMarks(frame(b, 3.3, y - 0.09, z, 1.14, 1.06, false, { fill: 0.95, t: 0.07, d: 0.05 })); const c = card(b, id, 3.24, y, z, 0.96, -PI / 2, on); c.position.x = 3.24; }); }

async function go() { try { const im = new Image(); im.src = '../../../animation/florence-sprite.webp'; await im.decode(); floImg = im; } catch (e) { floImg = null; }
  s.eye = [0, 5, 0]; const pose = POSE[S] || POSE[1];
  // the pose sets the lit arches and the barrier before the district is built, so it is asked for them first
  if (EVE) { ARCH = { r1: 0, r2: 0, r3: 2, r4: 3, r5: 3 }[S] ?? 0; BARRIER = S === 'r5' ? 1 : 0; }
  district(); pose(); setScene(s); start(); let n = 0; const tick = () => { if (++n > 8) window.ready = true; else requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
go();
