// City Streets, the opening and the closing: posed still pictures for the wireframes. This is not a playable part: there is no game logic here.
// The town is the shared district (../district/). This file adds only the camera, the bus, the family, the traffic, the people and the things the child clicks.
// ?s=1 to ?s=7 are the opening, in car town (better: 0). ?s=r1 to ?s=r5 are the closing, in the improved district (better: 1), in evening light.
// East is +x and south is +z. The crossroads is at (0, 0), the clock tower at (-6, -6), the bridge at x = -67 to -53, and the wide stretch of Cross Street
// runs from x = -57 to -9 with four lanes at z = -4.5, -1.5 (eastbound) and 1.5, 4.5 (westbound). Every word in a picture is a placeholder.
import { B, blk, group, fig, frame, FAMILY, SHIRTS, SKIN, HAIR, THREE } from '../../level-kit/blocks.js';
import { newScene, setScene, start, plate, glowMarks, hot, QS } from '../../level-kit/stage.js';
import { GL, soft, tree } from '../../kit-v2.js';
import { buildDistrict, districtLook } from '../district/district.js';

const S = QS.get('s') || '1', EVE = S[0] === 'r', PI = Math.PI;
const INK = '#1f2a44', YEL = '#ffdf3d', PAPER = '#fff8ea', TEAL = '#16a3a3', NOSH = { shadow: false };
// The look comes from the district. The closing keeps its clear air and adds a low warm evening sun and a warm horizon.
const base = districtLook({ better: EVE ? 1 : 0, view: 'street' }), EVSKY = ['#3a86dc', '#a9d5f3', '#ffe4b6'];
const L = EVE ? { ...base, skies: [EVSKY, EVSKY, EVSKY], sun: [-58, 36, 28], sunColour: '#ffdcae', sunPower: 3.5, lightPower: 1.7, groundLight: '#f0cfa0' } : base;
const s = newScene(62, L), g = s.g; Object.assign(s, { still: true, minAspect: 1.7, bloom: L.bloom });
const town = buildDistrict(g, { better: EVE ? 1 : 0, hour: EVE ? 18 : 8, minute: 0, stops: false });
// the camera, with the sun placed around the middle of what it sees
const look = (eye, at, fov, c) => { Object.assign(s, { eye, at, fov }); const [cx, cz] = c || [(eye[0] + at[0]) / 2, (eye[2] + at[2]) / 2]; s.sun.position.set(cx + L.sun[0], L.sun[1], cz + L.sun[2]); s.sun.target.position.set(cx, 0, cz); };

// ---- small helpers -----------------------------------------------------------------------------------------------------------------------
// a flat board with a picture drawn on it, which light and shade do not change. It faces +z before it is turned by ry
function board(parent, x, y, z, w, h, ry, draw, px = 110) { const c = document.createElement('canvas'); c.width = Math.round(w * px); c.height = Math.round(h * px); const k = c.getContext('2d'); k.scale(c.width / 100, c.height / (100 * h / w)); draw(k, 100, 100 * h / w);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t })); m.position.set(x, y + h / 2, z); m.rotation.y = ry; parent.add(m); return m; }
const R = (k, x, y, w, h, c) => { k.fillStyle = c; k.fillRect(x, y, w, h); };
const O = (k, x, y, r, c) => { k.fillStyle = c; k.beginPath(); k.arc(x, y, r, 0, 7); k.fill(); };
const T = (k, t, x, y, px, c = INK, al = 'center') => { k.fillStyle = c; k.font = `800 ${px}px Nunito, "Trebuchet MS", system-ui, sans-serif`; k.textAlign = al; k.fillText(t, x, y); };
const TRI = (k, a, b, c, col) => { k.fillStyle = col; k.beginPath(); k.moveTo(...a); k.lineTo(...b); k.lineTo(...c); k.fill(); };
let floImg = null;
// the small pictures on the cards and the markers: each is drawn in a space 100 wide and 50 high
const PIC = {
  cars: (k) => { R(k, 0, 46, 100, 4, '#8a8f9c'); for (const [x, c] of [[8, '#8d8f96'], [54, '#a59d8f']]) { R(k, x, 30, 38, 12, c); R(k, x + 8, 21, 20, 10, c); R(k, x + 11, 23, 14, 7, '#cfe6f2'); O(k, x + 9, 43, 4.5, INK); O(k, x + 29, 43, 4.5, INK); } for (const y of [26, 33]) { R(k, 46, y, 6, 2, INK); } },
  bus: (k) => { R(k, 0, 46, 100, 4, '#8a8f9c'); R(k, 10, 14, 56, 30, TEAL); R(k, 10, 26, 56, 4, PAPER); for (let i = 0; i < 4; i++) { R(k, 14 + i * 13, 17, 10, 7, '#cfe6f2'); R(k, 14 + i * 13, 32, 10, 7, '#cfe6f2'); } O(k, 22, 45, 5, INK); O(k, 54, 45, 5, INK); O(k, 83, 24, 13, INK); O(k, 83, 24, 10.5, '#fff'); R(k, 82, 15, 2, 10, INK); R(k, 82, 23, 8, 2, INK); },
  cross: (k) => { R(k, 0, 30, 100, 20, '#8a8f9c'); for (let i = 0; i < 6; i++) R(k, 8 + i * 15, 31, 9, 18, '#fff'); for (const [x, c] of [[40, '#e0503a'], [56, '#3f78b5']]) { O(k, x, 12, 5, '#f1c9a0'); R(k, x - 5, 17, 10, 14, c); R(k, x - 5, 31, 4, 9, INK); R(k, x + 1, 31, 4, 9, INK); } },
  goal: (k) => { k.strokeStyle = INK; k.lineWidth = 3; k.setLineDash([7, 5]); R(k, 24, 8, 52, 38, YEL); k.strokeRect(24, 8, 52, 38); k.setLineDash([]); },
  road: (k) => { R(k, 0, 8, 100, 40, '#8a8f9c'); for (const y of [17, 27, 37]) for (let i = 0; i < 6; i++) R(k, 4 + i * 17, y, 9, 2, '#fff'); R(k, 0, 8, 100, 2, INK); R(k, 0, 46, 100, 2, INK); },
  people: (k) => { for (const [x, c, h] of [[26, '#8a5fc2', 1.15], [50, '#e0503a', 0.9], [74, '#2e9b5a', 1.2]]) { const y = 48 - 36 * h; O(k, x, y + 5, 6, '#f1c9a0'); R(k, x - 7, y + 11, 14, 14 * h, c); R(k, x - 6, y + 11 + 14 * h, 5, 36 * h - 11 - 14 * h, INK); R(k, x + 1, y + 11 + 14 * h, 5, 36 * h - 11 - 14 * h, INK); } },
  florence: (k) => { if (floImg) k.drawImage(floImg, floImg.width / 6 * 0.24, floImg.height / 5 * 0.1, floImg.width / 6 * 0.52, floImg.height / 5 * 0.56, 30, 2, 40, 47); else { O(k, 50, 26, 18, TEAL); O(k, 43, 23, 3, '#fff'); O(k, 57, 23, 3, '#fff'); } },
  air: (k) => { O(k, 76, 16, 10, '#ffd257'); R(k, 28, 30, 6, 18, '#7a5230'); O(k, 31, 22, 15, '#58b24a'); O(k, 42, 28, 9, '#47a03f'); R(k, 54, 34, 30, 8, '#fff'); O(k, 60, 34, 7, '#fff'); O(k, 72, 31, 9, '#fff'); },
  quiet: (k) => { R(k, 0, 44, 100, 5, '#b9c98f'); R(k, 14, 24, 30, 20, '#f6e1bd'); TRI(k, [10, 24], [29, 8], [48, 24], '#d2553a'); R(k, 25, 32, 8, 12, '#3f78b5'); R(k, 66, 30, 5, 14, '#7a5230'); O(k, 68, 24, 11, '#e9a13a'); R(k, 80, 10, 10, 4, INK); R(k, 84, 6, 8, 3, INK); },
  hospital: (k) => { R(k, 0, 44, 100, 5, '#b9c98f'); R(k, 18, 14, 64, 30, '#fff'); k.strokeStyle = INK; k.lineWidth = 2; k.strokeRect(18, 14, 64, 30); R(k, 18, 30, 64, 4, '#3f78b5'); R(k, 40, 2, 20, 18, '#2f6fd0'); T(k, 'H', 50, 16.5, 16, '#fff'); R(k, 45, 36, 10, 8, '#3f78b5'); },
  homes: (k) => { R(k, 0, 40, 100, 9, '#b9c98f'); for (const [x, y, c] of [[10, 26, '#d2553a'], [40, 18, '#e9ad1c'], [70, 26, '#3f78b5']]) { R(k, x, y, 22, 16, '#f6e1bd'); TRI(k, [x - 3, y], [x + 11, y - 11], [x + 25, y], c); R(k, x + 8, y + 6, 6, 10, INK); } },
  shops: (k) => { R(k, 0, 45, 100, 4, '#b9b3a4'); R(k, 16, 16, 68, 30, '#f6e1bd'); for (let i = 0; i < 6; i++) R(k, 12 + i * 12.7, 10, 12.7, 11, i % 2 ? '#fff' : '#e0503a'); R(k, 22, 26, 30, 14, '#cfe6f2'); R(k, 60, 26, 14, 20, '#3f78b5'); },
  school: (k) => { R(k, 0, 45, 100, 4, '#b9c98f'); R(k, 16, 24, 68, 22, '#f2c14e'); TRI(k, [10, 24], [50, 9], [90, 24], '#d26a45'); R(k, 43, 0, 14, 13, '#f3e3c6'); O(k, 50, 7, 3.6, '#e0962a'); R(k, 44, 32, 12, 14, '#e0503a'); for (const x of [22, 32, 62, 72]) R(k, x, 29, 7, 8, '#cfe6f2'); },
  work: (k) => { R(k, 0, 45, 100, 4, '#b9b3a4'); for (const [x, y, w, c] of [[18, 16, 18, '#58c8bd'], [40, 3, 20, '#3fae9f'], [64, 20, 18, '#58c8bd']]) { R(k, x, y, w, 46 - y, c); for (let a = x + 3; a < x + w - 3; a += 5) for (let b = y + 4; b < 42; b += 7) R(k, a, b, 3, 4, '#e8fbf7'); } },
  park: (k) => { R(k, 0, 38, 100, 11, '#7fd65c'); R(k, 24, 24, 6, 18, '#7a5230'); O(k, 27, 17, 15, '#58b24a'); O(k, 40, 24, 9, '#47a03f'); k.fillStyle = '#66bfe8'; k.beginPath(); k.ellipse(72, 41, 18, 6, 0, 0, 7); k.fill(); },
};
const LABEL = { cars: 'Cars go faster', bus: 'The bus arrives on time', cross: 'People cross safely', goal: 'A goal', road: 'A wider road', car1: 'A faster car', people: 'The people who live here', florence: 'Florence', car2: 'The fastest car',
  safe: 'Safe crossings', btime: 'Buses on time', air: 'Clean air', quiet: 'Quiet streets', hospital: 'Reaching the hospital', homes: 'Reaching the far homes' };
const KIND = { car1: 'cars', car2: 'cars', safe: 'cross', btime: 'bus' };
// a picture card: the picture above and its words (a placeholder) below
const cardDraw = (id, on = false) => (k, W, H) => { R(k, 0, 0, W, H, INK); R(k, 3, 3, W - 6, H - 6, on ? '#fff3b0' : PAPER); k.save(); const sc = Math.min(1, (H - 34) / 52); k.translate(50 - 50 * sc, 6); k.scale(sc, sc); PIC[KIND[id] || id](k); k.restore();
  const words = LABEL[id].split(' '), lines = []; let l = ''; for (const w of words) { if ((l + ' ' + w).trim().length > 13 && l) { lines.push(l); l = w; } else l = (l + ' ' + w).trim(); } lines.push(l); const px = lines.length > 2 ? 10.5 : 13.5; lines.forEach((t, i) => T(k, t, 50, H - 6 - (lines.length - 1 - i) * (px + 1.5), px)); };
const card = (parent, id, x, y, z, w, ry = 0, on = false) => board(parent, x, y, z, w, w * 0.92, ry, cardDraw(id, on));
// a yellow marker for one of the six places: a square of the kit's yellow with a picture of the place and its name (a placeholder). on: the mouse is on it
const PLACE = { shops: 'Shops', school: 'School', hospital: 'Hospital', work: 'Work district', park: 'Park', homes: 'Homes' };
const markDraw = (id, on = false) => (k) => { if (on) { R(k, 0, 0, 100, 100, '#fff'); } R(k, on ? 5 : 0, on ? 5 : 0, on ? 90 : 100, on ? 90 : 100, INK); R(k, on ? 9 : 5, on ? 9 : 5, on ? 82 : 90, on ? 82 : 90, YEL); k.save(); k.translate(16, 12); k.scale(0.68, 0.68); R(k, -4, -4, 108, 58, '#fffdf0'); PIC[id](k); k.restore(); T(k, PLACE[id], 50, 77 + (PLACE[id].length > 9 ? 0 : 3), PLACE[id].length > 9 ? 12.5 : 17); };
const arrow = (k, x, y, sc) => { k.save(); k.translate(x, y); k.scale(sc, sc); k.fillStyle = '#fff'; k.strokeStyle = INK; k.lineWidth = 1.6; k.lineJoin = 'round'; k.beginPath(); k.moveTo(0, 0); k.lineTo(0, 13); k.lineTo(3.5, 10); k.lineTo(6.5, 16); k.lineTo(9, 14.8); k.lineTo(6, 8.8); k.lineTo(10.500, 8.8); k.closePath(); k.fill(); k.stroke(); k.restore(); };
// people: i picks the clothes, skin and hair
const person = (parent, x, z, turn, i, o = {}) => fig(parent, x, o.y ?? 0.25, z, { shirt: SHIRTS[i % 6], skin: SKIN[(i * 3 + 1) % 4], hair: HAIR[(i * 2) % 5], legs: i % 2 ? '#4a556e' : '#2b3a55', turn, ...o, k: (o.k || 1.1 + (i % 3) * 0.07) });
const kid = (parent, x, z, turn, i, o = {}) => person(parent, x, z, turn, i + 1, { k: 0.82 + (i % 2) * 0.07, pack: ['#ffd257', '#e0503a', '#3f78b5', '#2e9b5a'][i % 4], ...o });
// a group of people who wait on a corner: n people in rows of four
const crowd = (n, x, z, turn, o = {}) => { for (let i = 0; i < n; i++) { const a = x + (i % 4) * 1.05 + (Math.floor(i / 4) % 2) * 0.4, b = z + Math.floor(i / 4) * 1.0; (i % 4 === 1 ? kid : person)(g, a, b, turn + ((i * 7) % 5 - 2) * 0.12, i + (o.seed || 0), { sad: !o.happy, head: ((i * 5) % 7 - 3) * 0.28, arms: o.happy && i % 3 === 0 ? ['up', 'down'] : ['down', 'down'] }); } };

// ---- vehicles ----------------------------------------------------------------------------------------------------------------------------
// Cars are boxy and in a few strong colours, as in car town, with a puff of pollution behind each. In the evening the few cars are pale and have no puff.
// dir 0 drives east, PI drives west, PI / 2 drives north and -PI / 2 drives south. fast: white streaks behind the car
const CARS = EVE ? ['#aab6c0', '#bcc9b6', '#cdbba8'] : ['#e0962a', '#2f66a8', '#6b7078', '#c9452f', '#8a8f96', '#d9b23a', '#4a5568', '#b8b2a4'];
function car(x, z, dir = 0, i = 0, o = {}) { i = Math.abs(i | 0); const p = group(g, x, 0.1, z), c = o.c || CARS[(i * 3 + 1) % CARS.length]; p.rotation.y = dir; if (!EVE && !o.van && i % 5 === 4) o = { ...o, van: ['#e8e2d2', '#d9b23a', '#8a8f96'][i % 3] };
  B(p, 0, 0, 3.9, 1.75, 0.3, 0.8, c); B(p, -0.25, 0, 2.2, 1.55, 1.1, 0.7, c); B(p, -0.25, 0, 1.9, 1.6, 1.2, 0.48, '#b9d7e6'); B(p, 0.82, 0, 0.1, 1.3, 1.2, 0.48, '#b9d7e6'); B(p, -1.32, 0, 0.1, 1.3, 1.2, 0.48, '#b9d7e6');
  for (const a of [-1.2, 1.2]) for (const b of [-0.8, 0.8]) B(p, a, b, 0.75, 0.3, 0, 0.75, '#2a2f3c'); for (const sd of [-0.55, 0.55]) { B(p, 1.96, sd, 0.06, 0.35, 0.65, 0.22, '#fff4c8', { unlit: true }); B(p, -1.96, sd, 0.06, 0.35, 0.65, 0.2, '#c23a3a'); }
  if (o.van) B(p, -0.5, 0, 2.9, 1.8, 1.1, 1.3, o.van);
  if (!EVE && o.puff !== false) for (let q = 0; q < 3; q++) blk(p, -2.4 - q * 0.55, 0.35 - q * 0.1, 0.4 + q * 0.2, 0.4 + q * 0.2, 0.35 + q * 0.28, 0.4 + q * 0.2, '#6b6660', { shadow: false, mat: soft('#5f5a55', 0.42 - q * 0.1) });   // pollution
  if (o.fast) for (const b of [-0.5, 0.5]) blk(p, -3.9, b, 2.2, 0.09, 0.9, 0.09, '#fff', { shadow: false, mat: soft('#ffffff', 0.75) });
  return p; }
// a line of cars along Cross Street (row) or along the street that crosses it (col). gap: a stretch that is left empty, for the bus
const row = (z, dir, x1, x2, o = {}) => { let i = o.seed || 0; for (let x = x1; x <= x2; x += o.step || 5.3, i++) { if (o.gap && x > o.gap[0] && x < o.gap[1]) continue; car(x + ((i * 37) % 7) * 0.1, z, dir, i, { fast: o.fast }); } };
const col = (x, dir, z1, z2, o = {}) => { let i = o.seed || 0; for (let z = z1; z <= z2; z += o.step || 5.6, i++) car(x, z + ((i * 37) % 7) * 0.1, dir, i + 2, { fast: o.fast }); };
// The open-top bus is the nicest vehicle in the picture. It is built along x with its front at +4.75. colour: the family's bus is teal and the bus from Eco Town is green.
// facing: the front bench faces backwards, for the quiz. riders: other people on the top deck
function bus(x, z, dir = 0, o = {}) { const p = group(g, x, 0.1, z), c = o.colour || TEAL, dk = o.colour ? '#1f7a44' : '#0f7f86'; p.rotation.y = dir;
  B(p, 0, 0, 9.5, 2.5, 0.35, 2.2, c); B(p, 0, 0, 9.54, 2.54, 2.4, 0.3, PAPER); B(p, 0, 0, 9.54, 2.54, 0.35, 0.25, dk);
  for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) B(p, -3.6 + i * 1.45, sd * 1.26, 1.1, 0.06, 1.3, 0.85, '#cfe9f4'); B(p, 4.76, 0, 0.06, 2.0, 1.2, 1.0, '#cfe9f4'); for (const sd of [-1, 1]) B(p, 4.77, sd * 0.85, 0.06, 0.4, 0.6, 0.3, '#fff4c8', { unlit: true });
  for (const a of [-3, 3]) for (const b of [-1.05, 1.05]) B(p, a, b, 1.0, 0.4, 0, 1.0, '#2a2f3c');
  B(p, 0, 0, 9.5, 2.5, 2.7, 0.1, '#d9c9a8'); for (const sd of [-1, 1]) B(p, 0, sd * 1.2, 9.5, 0.1, 2.7, 0.85, c); B(p, 4.7, 0, 0.1, 2.5, 2.7, 0.85, c); B(p, -4.7, 0, 0.1, 2.5, 2.7, 0.85, c);
  for (const sd of [-1, 1]) B(p, 0, sd * 1.2, 9.5, 0.07, 3.75, 0.07, '#ffd257'); B(p, 4.7, 0, 0.07, 2.5, 3.75, 0.07, '#ffd257'); for (let i = 0; i < 5; i++) for (const sd of [-1, 1]) B(p, -4.6 + i * 2.3, sd * 1.2, 0.07, 0.07, 3.5, 0.3, '#ffd257');
  // the benches: the front one has a low back, so that the family can be seen from behind
  for (let r = o.facing ? 2 : 0; r < 7; r++) { const bx = 3.2 - r * 1.15; if (bx < -4.2) break; B(p, bx, 0, 0.5, 2.1, 2.8, 0.42, '#f0b23c'); B(p, bx - 0.3, 0, 0.12, 2.1, 2.8, r ? 1.0 : 0.56, '#e09a2a'); }
  if (o.facing) { B(p, 4.2, 0, 0.5, 2.1, 2.8, 0.42, '#f0b23c'); B(p, 4.5, 0, 0.12, 2.1, 2.8, 0.9, '#e09a2a'); }
  (o.riders || []).forEach(([r, zz, i]) => fig(p, 3.3 - r * 1.15, 2.83, zz, { shirt: SHIRTS[i % 6], skin: SKIN[i % 4], hair: HAIR[i % 5], sit: true, turn: PI / 2, k: 1.05, arms: i % 2 ? ['up', 'down'] : ['down', 'down'] }));
  if (o.sign) board(p, 4.8, 2.5, 0, 2.3, 0.62, PI / 2, (k, W, H) => { R(k, 0, 0, W, H, INK); T(k, o.sign, 50, H * 0.74, 15, '#ffd257'); });
  return p; }
// The family on the front bench of the top deck: a grown-up, the child, and a grown-up. heads: how far each turns the head; arms: for each of the three.
// back: they sit on the bench that faces backwards (the bus must be made with facing: true)
function family(b, { heads = [0, 0, 0], arms = [['down', 'down'], ['down', 'down'], ['down', 'down']], sad = false, back = false } = {}) {
  return [[1, -0.74], [0, 0], [2, 0.74]].map(([i, z], n) => fig(b, back ? 4.2 : 3.35, 2.83, z, { ...FAMILY[i], k: FAMILY[i].k * (i ? 0.9 : 1.05), sit: true, turn: back ? -PI / 2 : PI / 2, head: heads[n], arms: arms[n], sad })); }
// where the camera is on the top deck: back is how far behind the family, up is how far above the deck floor, side is to the right of the bus
const seat = (b, back = 5.5, up = 2.85, side = 0) => { const v = new THREE.Vector3(3.35 - back, 2.75 + up, side); b.updateMatrixWorld(true); b.localToWorld(v); return [v.x, v.y, v.z]; };
const lights = (c) => town.signals.forEach((q) => q.set(c));

// ---- things that the child clicks ---------------------------------------------------------------------------------------------------------
// A yellow marker on a tall thin post, which stands over a place and faces the camera. It is drawn like every other block, so a building in front of it hides it.
function marker(x, y, z, id, size, on = false) { const p = group(g, x, y, z); p.lookAt(s.eye[0], y, s.eye[2]); blk(p, 0, 0, size * 0.05, size * 0.05, -y, y, INK, { shadow: false, mat: GL(INK) }); board(p, 0, 0, 0.05, size, size, 0, markDraw(id, on), 60); return p; }
// The direction board over Cross Street: a simple map of the district with a yellow marker on each of the six places. The board hangs from a post on the south pavement.
// It faces west, towards the bus. hover: the marker the mouse is on
function mapBoard(x, zc, w, h, y, hover) { B(g, x + 0.5, 8.4, 0.8, 0.8, 0.25, y + h + 0.6, '#2f3a55'); B(g, x + 0.5, 8.4, 1.6, 1.6, 0.25, 0.8, '#8d95a8'); B(g, x + 0.5, zc + 0.6, 0.4, w - 1, y + h + 0.1, 0.5, '#2f3a55'); B(g, x + 0.2, zc, 0.3, w + 0.5, y - 0.25, h + 0.5, INK);
  board(g, x - 0.02, y, zc, w, h, -PI / 2, (k, W, H) => { const road = '#9aa0ad'; R(k, 0, 0, W, H, PAPER); R(k, 4, 0, 6, H, '#8cc6ee'); R(k, 3, 40.5, 8, 8, '#d8cbb4');
    R(k, 0, 41.5, W, 6, road); R(k, 49.5, 0, 5.5, H, road); R(k, 76, 19, 4, 23, road); R(k, 84, 47, 4, 12, road); R(k, 78, 55, 10, 4, road); R(k, 20, 50.5, 30, 3.5, road);
    for (let a = 12; a < 96; a += 7) if (a < 47 || a > 57) R(k, a, 44.1, 3.5, 0.8, '#fff');
    R(k, 43, 30, 6, 11.5, '#b9553a'); O(k, 46, 30, 4.4, INK); O(k, 46, 30, 3.4, '#fff'); R(k, 45.6, 27.4, 0.9, 2.9, INK); R(k, 45.6, 29.5, 2.6, 0.9, INK);
    O(k, 23, 44.5, 7.2, '#fff'); O(k, 23, 44.5, 6.2, TEAL); R(k, 18.5, 42, 9, 5, PAPER); R(k, 19.3, 42.8, 2, 1.8, TEAL); R(k, 22, 42.8, 2, 1.8, TEAL); R(k, 24.7, 42.8, 2, 1.8, TEAL);
    const spot = { shops: [30, 21], school: [65, 29], hospital: [72, 9.8], work: [90, 30], park: [39, 64], homes: [69.5, 64] };
    for (const [id, [cx, cy]] of Object.entries(spot)) { const on = id === hover, sz = on ? 21 : 17; k.save(); k.translate(cx - sz / 2, cy - sz / 2); k.scale(sz / 100, sz / 100); markDraw(id, on)(k); k.restore(); }
    if (hover) arrow(k, spot[hover][0] + 3, spot[hover][1] + 3, 0.85); }, 96); }
// The signal box: a tall cabinet with the word "Goal", one large yellow frame, and a big traffic lamp on top that shows what Florence does with the lights.
// It is turned to face the camera. inside: the id of the card in the frame; lamp: 'red', 'green' or 'off'; ask: a question mark stands in the empty frame
function signalBox(x, z, inside, o = {}) { const p = group(g, x, 0.25, z); p.scale.setScalar(o.k || 1.4); p.rotation.y = Math.atan2(s.eye[0] - x, s.eye[2] - z);
  B(p, 0, 0, 6, 2.4, 0, 0.5, '#8d95a8'); B(p, 0, 0, 5.4, 1.7, 0.5, 5.9, '#2b3a55'); B(p, 0, 0, 5.8, 1.9, 6.4, 0.3, TEAL);
  board(p, 0, 5.1, 0.87, 4.6, 1.1, 0, (k, W, H) => { R(k, 0, 0, W, H, '#2b3a55'); T(k, 'Goal', 50, H * 0.8, 21, '#fff'); });
  B(p, 0, 0.84, 4.5, 0.06, 1.1, 3.8, PAPER);
  if (inside) card(p, inside, 0, 1.3, 0.9, 3.7, 0, true); else glowMarks(frame(p, 0, 1.3, 0.9, 3.9, 3.4, true, { fill: 0.92, t: 0.16 }));
  if (o.ask) for (const [a, y, w, h] of [[0, 3.6, 1.3, 0.34], [0.48, 3.0, 0.34, 0.6], [0.16, 2.7, 0.98, 0.34], [-0.16, 2.2, 0.34, 0.5], [-0.16, 1.62, 0.34, 0.34]]) blk(p, a, 0.98, w, 0.06, y, h, INK, { shadow: false, mat: GL(INK) });
  B(p, 0, 0, 0.36, 0.36, 6.7, 0.5, '#3a4258'); B(p, 0, 0, 1.5, 1.0, 7.2, 3.5, INK); ['red', 'amber', 'green'].forEach((n, i) => { const on = n === o.lamp, c = ['#ff3b30', '#ffb020', '#3ddc5a'][i]; blk(p, 0, 0.52, on ? 1.0 : 0.8, 0.06, 9.6 - i * 1.08 - (on ? 0.1 : 0), on ? 1.0 : 0.8, c, { shadow: false, mat: GL(on ? hot(c, 2.4) : '#4a4f5c') }); });
  return p; }
// The new gateway on the bridge: three hoops over the road, one behind another. lit: how many are lit, the one nearest the town first. sign: the child's goal stands
// on the hoop nearest Eco Town and faces west. barrier: null for none, false for down, true for lifted
function gateway(lit, sign, barrier) { const top = 11.5;
  [-54, -60, -66].forEach((x, i) => { const on = i < lit, lampM = GL(on ? hot('#ffe08a', 2.7) : '#69728a');
    for (const sd of [-1, 1]) { B(g, x, sd * 5.7, 1.1, 1.1, -1.5, top + 1.5, '#f3e3c6'); B(g, x, sd * 4.6, 1.1, 1.3, top - 1.2, 1.2, '#f3e3c6'); B(g, x, sd * 3.6, 1.1, 0.9, top - 0.5, 0.5, '#f3e3c6'); for (let q = 0; q < 7; q++) for (const f of [-1, 1]) blk(g, x + f * 0.57, sd * 5.7, 0.08, 0.55, 1.6 + q * 1.3, 0.7, '#fff', { shadow: false, mat: lampM }); }
    B(g, x, 0, 1.1, 12.5, top, 1.1, '#f3e3c6'); B(g, x, 0, 1.3, 5, top + 1.1, 0.45, TEAL); for (let q = 0; q < 9; q++) for (const f of [-1, 1]) blk(g, x + f * 0.57, -4.8 + q * 1.2, 0.08, 0.7, top + 0.25, 0.6, '#fff', { shadow: false, mat: lampM }); });
  if (sign) { B(g, -66, 0, 0.5, 12.2, top + 1.5, 4.6, INK); board(g, -66.3, top + 1.75, 0, 11.6, 4.1, -PI / 2, (k, W, H) => { R(k, 0, 0, W, H, YEL); T(k, 'Our goal for the district', 50, 6.6, 5.4); }); sign.forEach((id, i) => card(g, -66.34, top + 1.95, -3.4 + i * 3.4, 3.0, -PI / 2)); }
  if (barrier !== null && barrier !== undefined) { const p = group(g, -67.4, 0.1, -4.4); B(p, 0, 0, 0.6, 0.6, 0, 1.5, '#3a4258'); const arm = group(p, 0, 1.4, 0); for (let q = 0; q < 8; q++) B(arm, 0, 0.7 + q * 1.1, 0.24, 1.1, -0.12, 0.24, q % 2 ? '#fff' : '#e0503a'); if (barrier) arm.rotation.x = -1.35; } }

// ---- the street in the morning and in the evening --------------------------------------------------------------------------------------------
// The morning street is car town: all four lanes of Cross Street are packed. gap: the stretch of the bus's lane that the bus stands in
function packed(gap) { row(-4.5, 0, -48, -14, { seed: 1 }); row(-1.5, 0, -48, -12, { seed: 4, gap }); row(1.5, PI, -47, -12, { seed: 2 }); row(4.5, PI, -48, -14, { seed: 6 });
  row(-1.5, 0, 7, 62, { step: 5.8, seed: 3 }); row(1.5, PI, 6, 62, { step: 5.8, seed: 5 }); col(-1.5, PI / 2, 7, 34); col(1.5, -PI / 2, -36, -7, { seed: 1 }); car(-4.5, -1.5, 0, 6); car(-1.2, 1.4, PI / 2 + 0.3, 3); }
// The evening street is the same street after the child's work: a bus lane on each side, trees in planters, lamps coming on, people on foot, and very few cars.
function evening(o = {}) { for (const sd of [-1, 1]) { blk(g, -33, sd * 4.5, 46, 2.8, 0.105, 0.03, '#c0664e', { shadow: false }); for (const x of [-45, -33, -21]) { B(g, x, sd * 6.8, 1.5, 1.2, 0.25, 0.7, '#c98a5a'); tree(g, x, 0.95, sd * 6.8, 1.6, ['#58b24a', '#e9a23a', '#6fbf4f'][Math.abs(x + sd) % 3]); } }
  for (const q of town.lamps) blk(g, q.x, q.z - Math.sign(q.z) * 1.2, 0.74, 0.74, 4.43, 0.4, '#fff', { shadow: false, mat: GL(hot('#ffd98a', 2.3)) });
  [[-46, -7.6, 1.6, 0], [-41.5, -7.9, -1.5, 1], [-37.5, -7.5, 1.4, 2], [-30, -7.8, 1.7, 3], [-25.5, -7.5, -1.6, 4], [-18, -7.8, 1.5, 5], [-14, -7.5, -1.4, 6], [-44, 7.7, -1.6, 7], [-38.5, 7.5, 1.6, 8], [-27, 7.8, -1.5, 9], [-23.5, 7.5, 1.5, 10], [-15.5, 7.7, 1.6, 11], [-7, 4.4, 3.1, 12], [-5.2, 4.6, 3.0, 13]]
    .forEach(([x, z, t, i]) => { if (o.clear && Math.hypot(x - o.clear[0], z - o.clear[1]) < o.clear[2]) return; (i % 3 === 2 ? kid : person)(g, x, z, t, i, { arms: i % 2 ? ['up', 'down'] : ['down', 'down'], step: 0.12 }); });
  if (o.cars !== false) { car(-20, -1.5, 0, 1); car(14, 1.5, PI, 2); } lights('green'); }

// ---- the twelve pictures ------------------------------------------------------------------------------------------------------------------
const POSE = {
  // 1. The view from the bridge: the bus comes off the bridge, and Cross Street is packed with cars as far as the clock tower
  1() { const b = bus(-58.5, -1.5, 0); family(b, { heads: [0.55, 0.2, -0.5], arms: [['down', 'down'], ['down', 'up'], ['down', 'down']] }); const e = seat(b, 5.5, 2.85, 1.3); look(e, [-6, e[1] + 1.9, -0.9], 50);
    packed(); lights('red'); crowd(3, -8.2, 4.2, PI); [[-44, -7.6, 1.2, 0], [-38, 7.6, -1.6, 1], [-31, -7.7, 1.9, 2], [-26, 7.5, 1.5, 3], [-49, 7.7, 1.2, 4]].forEach(([x, z, t, i]) => person(g, x, z, t, i + 2, { sad: true }));
    plate(s, 'Clock tower', [-6, 33.2, -6]); plate(s, 'Shops', [-33, 5.6, -8.6]); },
  // 2. The bus is stuck: a direction board shows the six places as six yellow markers, and the mouse is on the school
  2() { const b = bus(-38, -1.5, 0); family(b, { heads: [0.7, -0.35, -0.9], arms: [['down', 'down'], ['down', 'up'], ['down', 'down']] }); const e = seat(b, 5.5, 2.85, -1.0); look(e, [-21, e[1] + 1.35, 0.55], 54);
    packed([-45, -31]); lights('red'); mapBoard(-21, 3.85, 11.3, 8.6, 6.0, 'school');
    [[-30, -7.6, 1.2, 0], [-27, -7.8, -1.2, 1], [-24.5, -7.5, 2.2, 2], [-33, 7.6, -1.6, 3], [-29, 7.7, 1.7, 4]].forEach(([x, z, t, i]) => person(g, x, z, t, i + 1, { sad: true })); },
  // 3. The child looks at the school: children and a grown-up wait at the zebra crossing while the cars go past. The next marker stands over the hospital
  3() { const b = bus(-7.9, -12.6, 0.632); family(b, { heads: [0.5, 0.6, 0.2], arms: [['down', 'down'], ['up', 'down'], ['down', 'down']] }); const e = seat(b, 5.0, 2.9, 1.3); look(e, [9.5, 3.3, -25.5], 50, [8, -24]);
    car(-1.5, -17.5, PI / 2, 1, { fast: true }); car(-1.5, -4.5, PI / 2, 3); car(1.5, -28.5, -PI / 2, 2, { fast: true }); car(1.5, -38, -PI / 2, 5, { fast: true }); car(-1.5, -33, PI / 2, 6, { fast: true }); lights('green');
    [[-4.0, -21.6, 0], [-4.6, -22.7, 1], [-3.9, -23.8, 2], [-4.7, -24.9, 3], [-4.0, -26.0, 0]].forEach(([x, z, i], n) => kid(g, x, z, PI / 2, i + n, { y: 0.12, sad: true, head: n % 2 ? -0.9 : -0.6 })); person(g, -5.3, -23.6, PI / 2, 5, { y: 0.12, sad: true, head: -0.7, arms: ['down', 'up'] });
    [[5.2, -22.6, -1.4, 2], [6.6, -27.4, -1.7, 4]].forEach(([x, z, t, i]) => person(g, x, z, t, i, { sad: true }));
    marker(34.5, 23.6, -45, 'hospital', 5.2, true); plate(s, 'School', [16, 14.6, -25]); },
  // 4. Florence offers to help: the signal box has one large empty yellow frame, the lamp is red, and everybody waits
  4() { const b = bus(-29, -1.5, 0); family(b, { heads: [-0.5, -0.3, -0.8], arms: [['down', 'down'], ['down', 'up'], ['down', 'down']] }); const e = seat(b, 5.5, 2.85, -0.9); look(e, [-6.2, e[1] + 3.3, 1.1], 60);
    packed([-36, -22]); lights('red'); signalBox(-11.5, 7.6, null, { lamp: 'red' }); crowd(4, -8.4, 3.9, PI); },
  // 5. The first goal, cars go faster: seen from the crossing. The lamp is green, cars pour through, the crowd at the crossing has grown, and the bus still waits
  5() { const b = bus(-22.5, -1.5, 0); family(b, { heads: [0.3, 0, -0.4], arms: [['down', 'down'], ['ears', 'ears'], ['down', 'down']], sad: true }); look([5.2, 4.7, 5.0], [-16, 3.5, -0.4], 44, [-10, 0]);
    lights('green'); signalBox(-11.8, 8.2, 'cars', { lamp: 'green' }); crowd(10, -8.7, 3.8, PI, { seed: 2 });
    row(-1.5, 0, -11, 30, { step: 8.2, fast: true, seed: 2 }); row(-4.5, 0, -47, -14, { step: 8.4, fast: true, seed: 1 }); row(1.5, PI, -46, -3, { step: 8.6, fast: true, seed: 4 }); row(4.5, PI, -44, -14, { step: 9, fast: true, seed: 6 }); row(1.5, PI, 14, 40, { step: 8, fast: true, seed: 3 });
    car(-14.2, -1.5, 0, 9, { van: '#e8e2d2' }); row(-1.5, 0, -48, -30, { seed: 5 }); col(-1.5, PI / 2, 8, 24); col(1.5, -PI / 2, -24, -8); },
  // 6. A second goal, the bus arrives on time: seen from beyond the crossroads. The bus drives through towards us, the family cheers, and the cars wait
  6() { const b = bus(1.6, -1.5, 0); family(b, { heads: [0.2, 0, -0.2], arms: [['up', 'up'], ['up', 'up'], ['up', 'up']] }); look([17.5, 3.5, 3.4], [2.2, 4.7, -1.9], 46, [0, 0]);
    lights('red'); signalBox(-11.5, 7.6, 'bus', { lamp: 'green' }); for (const q of [-0.6, 0.6]) blk(g, -6.4, -1.5 + q, 5, 0.12, 2.2, 0.12, '#fff', { shadow: false, mat: soft('#ffffff', 0.7) });
    col(-1.5, PI / 2, 6.4, 24, { seed: 1 }); col(1.5, -PI / 2, -24, -6.6); car(8.4, 1.5, PI, 3, { puff: false }); row(-1.5, 0, -40, -12, { seed: 2 }); row(-4.5, 0, -40, -14, { seed: 5 }); row(1.5, PI, -40, -12, { seed: 1 }); row(4.5, PI, -40, -14, { seed: 3 });
    crowd(4, -8.4, 3.9, PI); [[6.4, -5.2, 0.6, 1], [7.6, -5.6, 0.3, 4]].forEach(([x, z, t, i]) => person(g, x, z, t, i, { arms: ['up', 'down'] })); },
  // 7. Florence asks which goal is right for everyone: the frame is empty again with a question mark, and the family holds up the three goal cards
  7() { const b = bus(-29, -1.5, 0); family(b, { heads: [0.6, 0, -0.6], arms: [['up', 'up'], ['up', 'up'], ['up', 'up']] }); const e = seat(b, 4.3, 2.75, 0.9); look(e, [-9, e[1] + 2.2, 3.0], 58);
    packed([-36, -22]); lights('red'); signalBox(-11.5, 7.6, null, { lamp: 'red', ask: true }); crowd(4, -8.4, 3.9, PI);
    ['cars', 'bus', 'cross'].forEach((id, i) => card(b, id, 3.3, i === 1 ? 4.55 : 4.95, -0.98 + i * 0.98, 0.92, -PI / 2)); },
  // r1. The ride home: seen from in front of the bus. The family waves, and behind them is the same street with trees, people on foot and the clock tower at six o'clock
  r1() { const b = bus(-29, 4.5, PI, { sign: 'Eco Town' }); family(b, { heads: [0.3, 0, -0.3], arms: [['up', 'down'], ['up', 'up'], ['down', 'up']] }); look([-41, 4.9, 5.4], [-28, 6.5, 1.9], 46, [-24, 0]);
    evening({ clear: [-38, 7.5, 3] }); bus(-8, -4.5, 0, { riders: [[0, -0.6, 1], [1, 0.6, 3], [2, -0.6, 4]] }); },
  // r2. The first question: the family has turned round on the front benches and each holds up a picture card. The three hoops of the bridge ahead are dark
  r2() { quiz(-33, ['goal', 'car1', 'road'], 0, 0, 0.25); },
  // r3. The third question: the child picks the fastest car and gets a hint. Two hoops are lit, and the bridge is nearer
  r3() { quiz(-40.5, ['people', 'florence', 'car2'], 2, 2, -0.3); },
  // r4. The child chooses the district's own goal: the Goal board at the foot of the bridge has three places, and the family stands beside it and shows the six pictures
  r4() { look([-61.8, 2.7, 10.4], [-51.9, 4.1, 11.1], 50, [-50, 8]); evening({ clear: [-52, 9, 7] }); gateway(3, null, null); bus(-41, 4.5, PI, { sign: 'Eco Town' });
    const p = group(g, -51.95, 0.25, 11.5); p.rotation.y = -PI / 2; p.scale.setScalar(0.75); B(p, 0, 0, 8.6, 1.4, 0, 0.4, '#8d95a8'); B(p, 0, 0, 8, 1.0, 0.4, 8.6, '#2b3a55'); B(p, 0, 0, 8.4, 1.2, 9.0, 0.3, TEAL);
    board(p, 0, 8.05, 0.52, 7.4, 0.85, 0, (k, W, H) => { R(k, 0, 0, W, H, '#2b3a55'); T(k, 'Goal', 50, H * 0.82, 10, '#fff'); });
    B(p, 0, 0.5, 7.5, 0.06, 5.65, 2.35, PAPER); card(p, 'safe', -2.45, 5.75, 0.56, 2.3, 0, true); card(p, 'air', 0, 5.75, 0.56, 2.3, 0, true); glowMarks(frame(p, 2.45, 5.75, 0.56, 2.3, 2.12, true, { fill: 0.92, t: 0.14 }));
    ['safe', 'btime', 'air', 'quiet', 'hospital', 'homes'].forEach((id, i) => { const x = -2.45 + (i % 3) * 2.45, y = i < 3 ? 3.7 : 1.9; if (id === 'safe' || id === 'air') board(p, x, y, 0.53, 2.0, 1.7, 0, (k, W, H) => { R(k, 0, 0, W, H, '#3d4c6a'); k.strokeStyle = '#8d95a8'; k.lineWidth = 2.5; k.setLineDash([7, 6]); k.strokeRect(5, 5, W - 10, H - 10); });
      else { if (id === 'hospital') glowMarks(frame(p, x, y - 0.12, 0.51, 2.24, 1.94, true, { fill: 0.95, t: 0.13 })); board(p, x, y, 0.57, 2.0, 1.7, 0, cardDraw(id)); } });
    fig(g, -53.0, 0.25, 7.6, { ...FAMILY[0], k: 1.15, pack: '#ffd257', turn: -1.0, head: -0.4, arms: ['up', 'down'] }); fig(g, -54.1, 0.25, 6.6, { ...FAMILY[1], k: FAMILY[1].k * 0.95, turn: -1.3, head: 0.4, arms: ['down', 'down'] });
    fig(g, -53.0, 0.25, 15.3, { ...FAMILY[2], k: FAMILY[2].k * 0.95, turn: -2.0, head: 0.3, arms: ['up', 'down'] }); },
  // r5. The goal goes on the bridge and the district opens: seen from the Eco Town side. The hoops are lit, the barrier has lifted, the family's bus comes through
  // towards us and a green bus from Eco Town drives in. Through the hoops are Cross Street and the clock tower
  r5() { const b = bus(-75, 1.5, PI, { sign: 'Eco Town' }); family(b, { heads: [0.2, 0, -0.5], arms: [['up', 'up'], ['up', 'up'], ['up', 'up']] }); look([-86.5, 4.2, -4.8], [-66, 8.7, 0.3], 54, [-62, 0]);
    evening({ cars: false }); gateway(3, ['safe', 'air', 'hospital'], true); bus(-57.5, -1.5, 0, { colour: '#2e9b5a', sign: 'City Streets', riders: [[0, -0.6, 1], [0, 0.6, 3], [1, 0.6, 5], [2, -0.6, 2], [3, 0.6, 4]] });
    [[-72, -5.6, -2.2, 3], [-70.5, -6.2, -2.0, 6], [-73.6, -6.0, -2.4, 8]].forEach(([x, z, t, i]) => (i % 3 === 2 ? kid : person)(g, x, z, t, i, { y: 0.05, arms: ['up', 'up'] })); },
};
// two of the three questions: the family sits facing backwards and each holds one picture card. pick is the card the mouse is on, lit is how many hoops are lit
function quiz(x, ids, pick, lit, side) { const b = bus(x, 1.5, PI, { facing: true, sign: 'Eco Town' });
  family(b, { back: true, heads: pick === 0 ? [0, 0.5, 0.6] : [-0.6, -0.5, 0], arms: [['fwd', 'fwd'], ['up', 'up'], ['fwd', 'fwd']] }); const v = new THREE.Vector3(-0.75, 4.78, side); b.updateMatrixWorld(true); b.localToWorld(v); look([v.x, v.y, v.z], [v.x - 10, v.y + 0.42, v.z - side * 0.4], 40, [x - 12, 0]);
  evening({ cars: false }); gateway(lit, null, false);
  ids.forEach((id, i) => { const z = -0.8 + i * 0.8, on = i === pick, mid = i === 1, y = (mid ? 4.5 : 3.42) + (on ? 0.1 : 0), w = 0.74, c = card(b, id, mid ? 4.0 : 3.6, y, z, w, -PI / 2, on); if (on) { glowMarks(frame(b, 3.64, y - 0.07, z, w + 0.16, w * 0.92 + 0.14, false, { fill: 0.95, t: 0.06, d: 0.05 })); c.rotation.z = lit ? 0.09 : 0; } }); }

async function go() { try { const im = new Image(); im.src = '../../../animation/florence-sprite.webp'; await im.decode(); floImg = im; } catch (e) { floImg = null; }
  try { await document.fonts.load('800 20px Nunito'); } catch (e) { /* the pictures still draw with the next font in the list */ }
  s.eye = [0, 5, 0]; (POSE[S] || POSE[1])(); setScene(s); start(); let n = 0; const tick = () => { if (++n > 8) window.ready = true; else requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
go();
