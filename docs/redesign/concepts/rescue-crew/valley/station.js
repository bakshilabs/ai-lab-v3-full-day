// Beacon Station, outside and inside (DIRECTION.md section 4, "The landmarks"): a long building with coral-red boarded walls, white trim and a
// snow-capped roof; the watch tower in the middle with its ring of seven tall windows, its brass telescope, the beacon lamp on top and a digital
// clock on each face; the Call Room with its glass front on the ground floor at the west end; the Map Room with the Snow Table upstairs above it;
// the small Override Room in the middle upstairs; the vehicle bays with three wide doors at the east end; the drone deck on the bays' flat roof;
// and the yard in front. The front wall is one group, `front`, so that Crisis Command can open the station like a doll's house.
//
//   buildStation(parent, { heightAt, colour })  builds it in its own frame (x east, z south, y up from the ground floor; STATION in layout.js)
//   It gives back { root, front, rooms, clocks, setTime(h, m), lights(k), setColour(hex), open(on), door(k), bayDoors(k), beacon(on, colour),
//   phones, snowTable, rails, telescope, flagpole, brazier, tick(t, dt) }
import { THREE } from '../../level-kit/stage.js';
import { mat } from './folk.js';
import { STATION, CORAL, PLACES, ROADS, heightAt as H, WATER } from './layout.js';

const box = (g, x, y, z, w, h, d, hex, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m || mat(hex)); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; g.add(b); return b; };
// a box given by its corners: x0..x1, y0..y1, z0..z1
const bx = (g, x0, x1, y0, y1, z0, z1, hex, m) => box(g, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0), hex, m);
const cyl = (g, x, y, z, r0, r1, h, seg, hex, m) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, seg), m || mat(hex)); c.position.set(x, y, z); c.castShadow = true; c.receiveShadow = true; g.add(c); return c; };

// boards: a small repeating picture of horizontal boards, tinted by the material's colour
const TEX = {}; function boardTex(kind = 'board') { if (TEX[kind]) return TEX[kind]; const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d');
  if (kind === 'board') { for (let j = 0; j < 4; j++) { x.fillStyle = ['#ffffff', '#f1f1f1', '#f8f8f8', '#ebebeb'][j]; x.fillRect(0, j * 16, 64, 16); x.fillStyle = '#c4c4c4'; x.fillRect(0, j * 16 + 14, 64, 2); } }
  else if (kind === 'floor') { for (let j = 0; j < 4; j++) { x.fillStyle = ['#ffffff', '#ececec', '#f6f6f6', '#e4e4e4'][j]; x.fillRect(0, j * 16, 64, 16); x.fillStyle = '#b8b8b8'; x.fillRect(0, j * 16 + 15, 64, 1); x.fillRect((j * 23) % 60, j * 16, 1, 15); } }
  else if (kind === 'slate') { x.fillStyle = '#d8d8d8'; x.fillRect(0, 0, 64, 64); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { x.fillStyle = ['#ffffff', '#eeeeee', '#e2e2e2'][(i + j * 2) % 3]; x.fillRect(i * 16 + (j % 2) * 8 + 1, j * 16 + 1, 14, 14); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return (TEX[kind] = t); }
const MT = new Map(); const tmat = (hex, kind = 'board', rep = [1, 1]) => { const k = hex + kind + rep; if (!MT.has(k)) { const t = boardTex(kind).clone(); t.needsUpdate = true; t.repeat.set(...rep); MT.set(k, new THREE.MeshLambertMaterial({ color: hex, map: t })); } return MT.get(k); };

// a wall in the plane x = at (along z) or z = at (along x), from a0 to a1 and y0 to y1, with rectangular holes [a0, a1, y0, y1]. Each hole may have glass.
// outer and inner are two skins: the outer faces +n, the inner faces the room
function wall(g, along, at, a0, a1, y0, y1, holes, outerM, innerM, n = 1, t = 0.22) { const pieces = [], hs = [...holes].sort((p, q) => p[0] - q[0]); let a = a0;
  for (const h of hs) { if (h[0] > a) pieces.push([a, h[0], y0, y1]); if (h[2] > y0) pieces.push([h[0], h[1], y0, h[2]]); if (h[3] < y1) pieces.push([h[0], h[1], h[3], y1]); a = h[1]; } if (a < a1) pieces.push([a, a1, y0, y1]);
  for (const [p0, p1, q0, q1] of pieces) for (const [m, off, th] of [[outerM, n * t * 0.25, t * 0.5], [innerM, -n * t * 0.25, t * 0.5]]) {
    if (along === 'x') bx(g, p0, p1, q0, q1, at + off - th / 2, at + off + th / 2, null, m); else bx(g, at + off - th / 2, at + off + th / 2, q0, q1, p0, p1, null, m); } }
const GLASS = () => new THREE.MeshLambertMaterial({ color: '#d8ecf8', transparent: true, opacity: 0.16, depthWrite: false });
function glassPane(g, along, at, a0, a1, y0, y1, gm, frame = '#f4f2ec') { const p = along === 'x' ? bx(g, a0, a1, y0, y1, at - 0.02, at + 0.02, null, gm) : bx(g, at - 0.02, at + 0.02, y0, y1, a0, a1, null, gm); p.castShadow = false; p.receiveShadow = false; p.renderOrder = 2;
  // a white frame round the pane
  const fr = 0.09, fd = 0.28; const F = (p0, p1, q0, q1) => (along === 'x' ? bx(g, p0, p1, q0, q1, at - fd / 2, at + fd / 2, frame) : bx(g, at - fd / 2, at + fd / 2, q0, q1, p0, p1, frame));
  F(a0, a1, y0 - fr, y0); F(a0, a1, y1, y1 + fr); F(a0 - fr, a0, y0 - fr, y1 + fr); F(a1, a1 + fr, y0 - fr, y1 + fr); return p; }

// a digital clock face: figures on a dark ground, drawn on a canvas that set(h, m) draws again. The figures glow a soft warm white
export function digitalClock(w = 1.2, h = 0.45) { const c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d'); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color('#ffffff').multiplyScalar(1.25) }); const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); let last = '';
  // warn: the time is nearly up (Crisis Command's running clock); the figures and the frame are then amber
  const set = (hh, mm, warn = false) => { const s = `${String(Math.floor(hh)).padStart(2, '0')}:${String(Math.floor(mm)).padStart(2, '0')}`; if (s + !!warn === last) return; last = s + !!warn; x.fillStyle = '#141a26'; x.fillRect(0, 0, 256, 96); x.strokeStyle = warn ? '#ffb347' : '#3a4252'; x.lineWidth = warn ? 10 : 6; x.strokeRect(3, 3, 250, 90);
    x.font = 'bold 74px ui-monospace, Menlo, monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = warn ? '#ffb347' : '#ffe6c8'; x.fillText(s, 128, 52); t.needsUpdate = true; };
  set(6, 30); return { mesh, set }; }

// painted words on wood (the rails' names and numbers in the Call Room): plain dark letters, part of the thing, never a label with a box
function paintTex(text, w = 256, h = 64, size = 40, bg = '#c89a64', fg = '#3a2a1a') { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.font = `bold ${size}px system-ui, sans-serif`; x.textAlign = 'left'; x.textBaseline = 'middle'; x.fillText(text, 10, h / 2 + 2); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }

export function buildStation(parent, o = {}) {
  const root = new THREE.Group(); parent.add(root); const front = new THREE.Group(); root.add(front);
  const S = STATION, F = S.floor, R2 = F * 2, zf = S.front, zb = S.back;
  const coral = tmat(CORAL, 'board', [2, 3]), coralIn = tmat('#e8dcc6', 'board', [2, 3]), white = mat('#f4f2ec'), slate = mat('#4a5266');
  const callIn = tmat('#e9d6b4', 'board', [2, 3]), mapIn = tmat('#d8c8a8', 'board', [2, 3]), ovIn = tmat('#2f5a4a', 'board', [1.5, 3]), towerIn = tmat('#f2e8d2', 'board', [1, 3]), bayIn = tmat('#c8ccd4', 'board', [2, 3]);
  const glassM = GLASS(); const rooms = {}; const lights = [];
  // the plinth and the ground floor, standing on the hill
  bx(root, S.west - 0.3, S.east + 0.3, -2.5, 0.0, zb - 0.3, zf + 0.3, '#8a8478');
  bx(root, S.west, -1.8, -0.02, 0.06, zb, zf, null, tmat('#b08458', 'floor', [3, 4]));
  bx(root, -1.8, 1.8, -0.02, 0.06, zb, zf, null, tmat('#9a7450', 'floor', [2, 4]));
  bx(root, 1.8, S.east, -0.02, 0.04, zb, zf, '#9a9ea8');
  // the first floor and the drone deck
  bx(root, S.west, 1.8, F - 0.2, F + 0.06, zb, zf, null, tmat('#a87c52', 'floor', [4, 4])); bx(root, 1.8, S.east, F - 0.24, F + 0.04, zb, zf, '#8a909c');
  // ---- the walls that stay: back, ends and the two partitions ----
  wall(root, 'x', zb, S.west, -1.8, 0, F, [[-5.6, -3.6, 1.0, 2.6]], coral, callIn, -1);
  wall(root, 'x', zb, -1.8, 1.8, 0, F, [], coral, mat('#d8c8a8'), -1);
  wall(root, 'x', zb, 1.8, S.east, 0, F, [], coral, bayIn, -1);
  wall(root, 'x', zb, S.west, -1.8, F, R2, [[-6.2, -5.0, F + 1.0, F + 2.6], [-4.1, -2.9, F + 1.0, F + 2.6]], coral, mapIn, -1);
  wall(root, 'x', zb, -1.8, 1.8, F, R2, [[-0.85, 0.85, F + 0.95, F + 2.75]], coral, ovIn, -1);
  wall(root, 'z', S.west, zb, zf, 0, R2, [[-1.6, 0.6, 1.0, 2.6], [-1.6, 0.6, F + 1.0, F + 2.6]], coral, callIn, -1);
  wall(root, 'z', S.east, zb, zf, 0, F, [], coral, bayIn, 1);
  wall(root, 'z', -1.8, zb, zf, 0, F, [[-2.2, -1.1, 0, 2.3]], callIn, mat('#d8c8a8'), -1, 0.16);
  wall(root, 'z', 1.8, zb, zf, 0, F, [[-2.6, -1.4, 0, 2.3]], bayIn, mat('#d8c8a8'), 1, 0.16);
  wall(root, 'z', -1.8, zb, zf, F, R2, [[-2.6, -1.6, F, F + 2.3]], mapIn, ovIn, -1, 0.16);
  wall(root, 'z', 1.8, zb, zf, F, R2, [[-2.4, -1.4, F, F + 2.3]], coral, ovIn, 1, 0.16);
  for (const [w0, w1] of [[-1.6, 0.6]]) { glassPane(root, 'z', S.west, w0, w1, 1.0, 2.6, glassM); glassPane(root, 'z', S.west, w0, w1, F + 1.0, F + 2.6, glassM); }
  glassPane(root, 'x', zb, -5.6, -3.6, 1.0, 2.6, glassM); glassPane(root, 'x', zb, -6.2, -5.0, F + 1.0, F + 2.6, glassM); glassPane(root, 'x', zb, -4.1, -2.9, F + 1.0, F + 2.6, glassM); glassPane(root, 'x', zb, -0.85, 0.85, F + 0.95, F + 2.75, glassM, '#e8dcc0');
  // the drone deck's parapet on the back and the east end, and its pad
  bx(root, 1.8, S.east, F, F + 1.0, zb, zb + 0.24, null, coral); bx(root, S.east - 0.24, S.east, F, F + 1.0, zb, zf, null, coral); bx(root, 1.8, S.east + 0.05, F + 1.0, F + 1.14, zb - 0.05, zb + 0.3, '#f4f2ec'); bx(root, S.east - 0.3, S.east + 0.05, F + 1.0, F + 1.14, zb, zf, '#f4f2ec');
  const pad = cyl(root, 6.6, F + 0.07, -0.4, 1.5, 1.5, 0.06, 32, '#4a505c'); pad.castShadow = false; const padRing = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.07, 6, 40), new THREE.MeshLambertMaterial({ color: o.colour || '#1fa39a' })); padRing.rotation.x = Math.PI / 2; padRing.position.set(6.6, F + 0.11, -0.4); root.add(padRing);
  // the roofs: flat roofs with deep caps of snow over the west block and the core; a raised glass skylight over the Map Room
  const snowM = mat('#f6f8fc'), snowSide = mat('#e8eef8');
  bx(root, S.west - 0.35, 1.8 + 0.35, R2, R2 + 0.32, zb - 0.35, zf + 0.35, null, slate); bx(root, S.west - 0.4, 1.8 + 0.4, R2 + 0.3, R2 + 0.34, zb - 0.4, zf + 0.4, '#f4f2ec');
  for (const [x0, x1] of [[S.west - 0.3, -5.8], [-3.3, 1.8 + 0.3]]) bx(root, x0, x1, R2 + 0.34, R2 + 0.86, zb - 0.32, zf + 0.32, null, snowM);
  bx(root, -5.8, -3.3, R2 + 0.34, R2 + 0.86, zb - 0.32, -1.6, null, snowM); bx(root, -5.8, -3.3, R2 + 0.34, R2 + 0.86, 1.5, zf + 0.32, null, snowM);
  // the skylight: a hole in the Map Room's ceiling with a raised box of glass above it
  bx(root, -5.8, -3.3, R2 - 0.02, R2 + 0.3, -1.6, -1.45, '#f4f2ec'); bx(root, -5.8, -3.3, R2 - 0.02, R2 + 0.3, 1.35, 1.5, '#f4f2ec');
  const sky = bx(root, -5.75, -3.35, R2 + 0.9, R2 + 0.96, -1.55, 1.45, null, glassM); sky.castShadow = false; for (const z of [-1.55, -0.55, 0.45, 1.45]) bx(root, -5.8, -3.3, R2 + 0.3, R2 + 0.98, z - 0.05, z + 0.05, '#f4f2ec');
  bx(root, -5.85, -5.75, R2 + 0.3, R2 + 0.98, -1.55, 1.45, '#f4f2ec'); bx(root, -3.35, -3.25, R2 + 0.3, R2 + 0.98, -1.55, 1.45, '#f4f2ec'); bx(root, -5.8, -3.3, R2 + 0.96, R2 + 1.14, -1.5, 1.4, null, mat('#f6f8fc', { op: 0.92 }));
  // the ceilings, seen from inside
  bx(root, S.west, -5.8, R2 - 0.18, R2, zb, zf, null, tmat('#efe4cc', 'board', [2, 3])); bx(root, -3.3, 1.8, R2 - 0.18, R2, zb, zf, null, tmat('#efe4cc', 'board', [2, 3]));
  bx(root, S.west, 1.8, F - 0.42, F - 0.2, zb, zf, null, tmat('#efe4cc', 'board', [2, 3]));
  bx(root, 1.8, S.east, F - 0.44, F - 0.24, zb, zf, '#c8ccd4');
  // corner trims
  for (const x of [S.west, S.east]) for (const z of [zb, zf]) bx(root, x - 0.14, x + 0.14, -0.1, x === S.east ? F + 1.14 : R2 + 0.3, z - 0.14, z + 0.14, '#f4f2ec');

  // ---- the front wall (south): the Call Room's glass front, the door, the three bay doors, the upper windows and the deck's parapet ----
  bx(front, S.west, -1.8, 0, 0.45, zf - 0.11, zf + 0.11, null, coral); bx(front, S.west, -1.8, 2.95, F, zf - 0.11, zf + 0.11, null, coral);
  for (let i = 0; i < 3; i++) glassPane(front, 'x', zf, S.west + 0.25 + i * 1.75, S.west + 1.85 + i * 1.75, 0.55, 2.85, glassM);
  for (const x of [S.west + 0.12, -1.92]) bx(front, x - 0.12, x + 0.12, 0, F, zf - 0.12, zf + 0.12, '#f4f2ec');
  // the station door: two white doors under a small porch roof, with a warm lamp above
  wall(front, 'x', zf, -1.8, 1.8, 0, F, [[-0.8, 0.8, 0, 2.45]], coral, mat('#d8c8a8'), 1);
  const doorL = new THREE.Group(), doorR = new THREE.Group(); doorL.position.set(-0.8, 0, zf); doorR.position.set(0.8, 0, zf); front.add(doorL, doorR);
  bx(doorL, 0, 0.8, 0, 2.45, -0.05, 0.05, '#f4f2ec'); bx(doorR, -0.8, 0, 0, 2.45, -0.05, 0.05, '#f4f2ec'); bx(doorL, 0.1, 0.7, 1.4, 2.2, 0.04, 0.07, null, glassM); bx(doorR, -0.7, -0.1, 1.4, 2.2, 0.04, 0.07, null, glassM);
  bx(front, -1.2, 1.2, 2.6, 2.78, zf, zf + 1.1, '#4a5266'); bx(front, -1.25, 1.25, 2.78, 2.98, zf - 0.05, zf + 1.15, null, snowM);
  const porchLamp = box(front, 0, 2.48, zf + 0.25, 0.22, 0.26, 0.22, null, new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb24a').multiplyScalar(2.4) }));
  // the three wide bay doors: each rolls up into a box above it
  const bayDoors = []; wall(front, 'x', zf, 1.8, S.east, 0, F, [[2.15, 4.75, 0, 2.85], [4.95, 7.55, 0, 2.85], [7.75, 10.0, 0, 2.85]], coral, bayIn, 1);
  for (const [a0, a1] of [[2.15, 4.75], [4.95, 7.55], [7.75, 10.0]]) { const d = new THREE.Group(); d.position.set((a0 + a1) / 2, 2.85, zf); front.add(d); const p = bx(d, -(a1 - a0) / 2, (a1 - a0) / 2, -2.85, 0, -0.06, 0.06, null, tmat('#e8e4dc', 'board', [1, 4])); for (let i = 1; i < 6; i++) bx(d, -(a1 - a0) / 2, (a1 - a0) / 2, -i * 0.48, -i * 0.48 + 0.04, 0.04, 0.08, '#c8c4bc'); bayDoors.push({ d, p, h: 2.85 }); bx(front, a0 - 0.1, a1 + 0.1, 2.85, 3.15, zf, zf + 0.35, '#f4f2ec'); }
  // the upper floor: two windows of the Map Room, one small window of the Override Room, and the deck's low parapet
  wall(front, 'x', zf, S.west, -1.8, F, R2, [[-6.6, -5.0, F + 0.9, F + 2.7], [-4.2, -2.6, F + 0.9, F + 2.7]], coral, mapIn, 1);
  glassPane(front, 'x', zf, -6.6, -5.0, F + 0.9, F + 2.7, glassM); glassPane(front, 'x', zf, -4.2, -2.6, F + 0.9, F + 2.7, glassM);
  wall(front, 'x', zf, -1.8, 1.8, F, R2, [[-0.5, 0.5, F + 1.2, F + 2.4]], coral, ovIn, 1); glassPane(front, 'x', zf, -0.5, 0.5, F + 1.2, F + 2.4, glassM);
  bx(front, 1.8, S.east, F, F + 1.0, zf - 0.24, zf, null, coral); bx(front, 1.8, S.east + 0.05, F + 1.0, F + 1.14, zf - 0.3, zf + 0.05, '#f4f2ec');
  // a sign board over the door with the crew's emblem place (the level paints the emblem); and window boxes of snow on the sills
  for (const [x0, x1] of [[-6.7, -4.9], [-4.3, -2.5]]) bx(front, x0, x1, F + 0.82, F + 0.95, zf, zf + 0.3, null, snowM);

  // ---- the watch tower ----
  const T = S.tower, tg = new THREE.Group(); root.add(tg);
  bx(tg, -1.8, 1.8, R2 + 0.3, T.floor, -1.8, 1.8, null, tmat(CORAL, 'board', [1, 3])); for (const x of [-1.8, 1.8]) for (const z of [-1.8, 1.8]) bx(tg, x - 0.12, x + 0.12, R2 + 0.3, T.floor, z - 0.12, z + 0.12, '#f4f2ec');
  // a digital clock on each face of the tower, under the lantern room
  const clocks = []; for (let i = 0; i < 4; i++) { const c = digitalClock(2.2, 0.82); const a = i * Math.PI / 2; c.mesh.position.set(Math.sin(a) * 1.84, T.floor - 1.25, Math.cos(a) * 1.84); c.mesh.rotation.y = a; tg.add(c.mesh); clocks.push(c);
    const fr = box(tg, Math.sin(a) * 1.79, T.floor - 1.25, Math.cos(a) * 1.79, 2.4, 1.0, 0.06, '#f4f2ec'); fr.rotation.y = a; }
  // the lantern room: an octagon of radius r with seven tall windows and one solid face (west) for the stair and the coat hooks
  const r = T.r, apo = r * Math.cos(Math.PI / 8), side = 2 * r * Math.sin(Math.PI / 8), y0 = T.floor, y1 = T.floor + T.height;
  const flo = cyl(tg, 0, y0 - 0.15, 0, r + 0.35, r + 0.35, 0.3, 8, null, tmat('#b08458', 'floor', [4, 4])); flo.rotation.y = Math.PI / 8; const under = cyl(tg, 0, y0 - 0.5, 0, r + 0.3, 1.9, 0.5, 8, null, coral); under.rotation.y = Math.PI / 8;
  const windowFaces = []; const sideG = (i) => { const a = i * Math.PI / 4, g = new THREE.Group(); g.position.set(Math.sin(a) * apo, 0, Math.cos(a) * apo); g.rotation.y = a; tg.add(g); return g; };
  for (let i = 0; i < 8; i++) { const g = sideG(i), a = i * Math.PI / 4, solid = i === 6; // i = 6 faces west (-x)
    if (solid) { bx(g, -side / 2, side / 2, y0, y1, -0.08, 0.08, null, towerIn); bx(g, -side / 2, side / 2, y0, y1, 0.08, 0.2, null, coral); }
    else { bx(g, -side / 2, side / 2, y0, y0 + 0.3, -0.12, 0.12, null, towerIn); bx(g, -side / 2 - 0.02, side / 2 + 0.02, y0 + 0.3, y0 + 0.4, -0.2, 0.22, '#f4f2ec'); bx(g, -side / 2, side / 2, y1 - 0.45, y1, -0.12, 0.12, null, towerIn);
      const p = bx(g, -side / 2 + 0.08, side / 2 - 0.08, y0 + 0.4, y1 - 0.45, -0.02, 0.02, null, glassM); p.castShadow = false; p.renderOrder = 2; bx(g, -0.03, 0.03, y0 + 0.4, y1 - 0.45, -0.05, 0.05, '#f4f2ec'); bx(g, -side / 2, side / 2, y0 + 1.05, y0 + 1.1, -0.04, 0.04, '#f4f2ec'); windowFaces.push({ i, a, g }); }
    bx(g, side / 2 - 0.08, side / 2 + 0.08, y0, y1, -0.14, 0.14, '#f4f2ec'); }
  // the tower's roof in three steps, each capped with snow, and the beacon lamp on top
  for (const [rr, yy, hh] of [[r + 0.55, y1, 0.36], [r - 0.9, y1 + 0.36, 0.36], [r - 2.1, y1 + 0.72, 0.34]]) { const c = cyl(tg, 0, yy + hh / 2, 0, rr, rr, hh, 8, null, slate); c.rotation.y = Math.PI / 8; const sn = cyl(tg, 0, yy + hh + 0.07, 0, rr - 0.05, rr - 0.12, 0.16, 8, null, snowM); sn.rotation.y = Math.PI / 8; sn.castShadow = false; }
  const ceil = cyl(tg, 0, y1 - 0.06, 0, r, r, 0.12, 8, null, tmat('#efe4cc', 'board', [3, 3])); ceil.rotation.y = Math.PI / 8;
  const beaconG = new THREE.Group(); beaconG.position.set(0, y1 + 1.06, 0); tg.add(beaconG); cyl(beaconG, 0, 0.1, 0, 0.75, 0.85, 0.2, 16, '#3a3e48'); const bglass = cyl(beaconG, 0, 0.62, 0, 0.6, 0.6, 0.85, 16, null, new THREE.MeshLambertMaterial({ color: '#e8f0f8', transparent: true, opacity: 0.3, depthWrite: false })); bglass.castShadow = false;
  cyl(beaconG, 0, 1.12, 0, 0.1, 0.72, 0.36, 16, '#3a3e48'); cyl(beaconG, 0, 1.36, 0, 0.06, 0.06, 0.3, 8, '#c89a4a');
  const beaconM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffcf8a').multiplyScalar(2.8) }); const lampCore = cyl(beaconG, 0, 0.6, 0, 0.26, 0.26, 0.5, 12, null, beaconM); lampCore.castShadow = false;
  const beamM = new THREE.MeshBasicMaterial({ color: '#ffe8c0', transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, vertexColors: true });
  // the beam is white at the lamp end (the cone's point, +y) and black at the far end, so with additive blending it fades to nothing (round 2 item 1)
  const beamGeo = new THREE.ConeGeometry(2.2, 22, 18, 1, true); { const pos = beamGeo.attributes.position, col = new Float32Array(pos.count * 3); for (let i = 0; i < pos.count; i++) { const t = (pos.getY(i) + 11) / 22; col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = t; } beamGeo.setAttribute('color', new THREE.BufferAttribute(col, 3)); }
  const beam = new THREE.Mesh(beamGeo, beamM); beam.rotation.z = Math.PI / 2; beam.position.set(11, 0.6, 0); const beamPivot = new THREE.Group(); beamPivot.position.y = 0; beamPivot.add(beam); beaconG.add(beamPivot);
  // inside the lantern room: the brass telescope on its stand, a small iron stove, a row of coat hooks with coats on the west face, a rug
  const telescope = new THREE.Group(); telescope.position.set(0.6, y0, -0.4); tg.add(telescope); const brass = mat('#86552b'), brassD = mat('#5c3c20');   // a dark brown brass: yellow is for what can be pressed
  for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3, l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.25, 0.06), brassD); l.position.set(Math.sin(a) * 0.32, 0.58, Math.cos(a) * 0.32); l.rotation.set(Math.cos(a) * 0.28, 0, -Math.sin(a) * 0.28); l.castShadow = true; telescope.add(l); }
  const tHead = new THREE.Group(); tHead.position.y = 1.2; telescope.add(tHead); cyl(tHead, 0, 0, 0, 0.1, 0.1, 0.14, 12, null, brassD);
  const tube = new THREE.Group(); tube.position.y = 0.1; tube.rotation.x = -0.1; tHead.add(tube); const tb = cyl(tube, 0, 0, 0.3, 0.12, 0.16, 1.7, 16, null, brass); tb.rotation.x = Math.PI / 2; const ey = cyl(tube, 0, 0, -0.65, 0.06, 0.06, 0.3, 12, null, brassD); ey.rotation.x = Math.PI / 2; for (const z of [-0.3, 0.5, 1.12]) { const rg = cyl(tube, 0, 0, z, 0.17, 0.17, 0.06, 16, null, brassD); rg.rotation.x = Math.PI / 2; }
  const stove = new THREE.Group(); stove.position.set(1.6, y0, 2.95); tg.add(stove); box(stove, 0, 0.42, 0, 0.7, 0.7, 0.6, '#2a2c32'); box(stove, 0, 0.82, 0, 0.78, 0.1, 0.68, '#3a3c44'); cyl(stove, 0, 1.9, 0, 0.09, 0.09, 2.1, 10, '#2a2c32'); const fireM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff8a3a').multiplyScalar(2.2) }); box(stove, 0, 0.38, 0.31, 0.36, 0.22, 0.02, null, fireM).castShadow = false;
  const hooks = new THREE.Group(); hooks.position.set(-apo + 0.25, y0, 0); hooks.rotation.y = Math.PI / 2; tg.add(hooks); bx(hooks, -1.4, 1.4, 1.95, 2.08, -0.03, 0.04, '#8a6a4a'); for (let i = 0; i < 6; i++) { const x = -1.2 + i * 0.48; box(hooks, x, 2.0, 0.08, 0.05, 0.05, 0.14, '#c8963c'); if (i % 2 === 0) { box(hooks, x, 1.45, 0.14, 0.42, 0.95, 0.16, ['#d65a48', '#3d5fa8', '#5a6a3a'][i / 2]); } }
  const rug = cyl(tg, 0, y0 + 0.02, 0.2, 2.0, 2.0, 0.03, 8, '#9a4a3a'); rug.castShadow = false; const rug2 = cyl(tg, 0, y0 + 0.035, 0.2, 1.6, 1.6, 0.02, 8, '#c8a070'); rug2.castShadow = false;
  rooms.tower = { y: y0, windowFaces };
  // ---- the Call Room: a long wooden desk running towards the glass front, the kettle, the notice board, the wall clock above the glass ----
  const cr = S.rooms.call, desk = new THREE.Group(); desk.position.set(-4.3, 0, 0.2); root.add(desk); const oak = mat('#a8703e'), oakD = mat('#7a4e2a');
  bx(desk, -0.75, 0.75, 0.72, 0.8, -2.4, 2.4, null, oak); for (const x of [-0.65, 0.65]) for (const z of [-2.25, 2.25]) bx(desk, x - 0.05, x + 0.05, 0, 0.72, z - 0.05, z + 0.05, null, oakD); bx(desk, 0.55, 0.7, 0.2, 0.72, -2.3, 2.3, null, oakD);
  const kettle = new THREE.Group(); kettle.position.set(-6.7, 0, -2.6); root.add(kettle); bx(kettle, -0.5, 0.5, 0, 0.9, -0.6, 0.4, '#8a6a4a'); box(kettle, 0, 1.06, -0.1, 0.32, 0.3, 0.26, '#c8ccd4'); box(kettle, 0.22, 1.1, -0.1, 0.12, 0.05, 0.05, '#c8ccd4'); box(kettle, -0.3, 1.0, 0.1, 0.14, 0.18, 0.14, '#f2ece0');
  const board = bx(root, cr.x0 + 0.12, cr.x0 + 0.16, 1.1, 2.4, -2.9, -1.5, '#b89a6a'); for (let i = 0; i < 6; i++) { const n = box(root, cr.x0 + 0.18, 1.35 + (i % 2) * 0.55, -2.7 + Math.floor(i / 2) * 0.42, 0.02, 0.32, 0.3, ['#f6f2e4', '#d4e8f6', '#f6f2e4'][i % 3]); n.castShadow = false; }
  const callClock = digitalClock(1.3, 0.48); callClock.mesh.position.set(-4.55, 3.12, zf - 0.16); callClock.mesh.rotation.y = Math.PI; root.add(callClock.mesh); clocks.push(callClock);
  // a chair for the child's seat at the north end of the desk, and a warm lamp
  const chairC = new THREE.Group(); chairC.position.set(-4.3, 0, -2.95); root.add(chairC); bx(chairC, -0.3, 0.3, 0.45, 0.52, -0.3, 0.3, null, oakD); bx(chairC, -0.3, 0.3, 0.52, 1.1, -0.34, -0.28, null, oakD);
  // the six things that can ring (Triage Desk places and moves them): four telephones, one of them a radio handset, and two sensor lamps on boxes
  const phones = []; for (let i = 0; i < 6; i++) { const p = new THREE.Group(); desk.add(p); p.position.set(-0.35 + (i % 2) * 0.0, 0.8, -1.55 + i * 0.55); phones.push(p);
    if (i === 2) { box(p, 0, 0.12, 0, 0.26, 0.24, 0.18, '#3a4a3a'); box(p, 0.06, 0.32, 0, 0.03, 0.2, 0.03, '#2a2a2a'); box(p, -0.06, 0.08, 0.1, 0.1, 0.08, 0.02, '#7ac08a'); }
    else if (i === 3 || i === 4) { box(p, 0, 0.08, 0, 0.26, 0.16, 0.22, '#4a505c'); const lm = new THREE.MeshBasicMaterial({ color: '#c86a3a' }); const l = cyl(p, 0, 0.22, 0, 0.08, 0.1, 0.14, 14, null, lm); l.castShadow = false; p.userData.lamp = lm; }
    else { box(p, 0, 0.07, 0, 0.3, 0.14, 0.24, ['#2a2a30', '#c84a3a', '#2a2a30', '', '', '#3a5a8a'][i]); box(p, 0, 0.17, 0, 0.32, 0.07, 0.09, ['#2a2a30', '#c84a3a', '#2a2a30', '', '', '#3a5a8a'][i]); } }
  // the rails: a wooden frame with three rails one above another, each with its painted name, two hooks each, and the numbers 1 to 6 under the hooks
  const rails = new THREE.Group(); rails.position.set(-6.3, 0, 0.9); rails.rotation.y = 2.38; root.add(rails); const pine = mat('#c89a64'), pineD = mat('#9a6a3a');
  for (const x of [-1.05, 1.05]) bx(rails, x - 0.06, x + 0.06, 0, 2.6, -0.06, 0.06, null, pineD); bx(rails, -1.1, 1.1, 0, 0.12, -0.25, 0.25, null, pineD);
  const names = ['Now', 'Soon', 'Can wait'], hooks6 = []; names.forEach((nm, i) => { const y = 2.25 - i * 0.72; bx(rails, -1.0, 1.0, y, y + 0.08, -0.05, 0.05, null, pine); const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.16), new THREE.MeshLambertMaterial({ map: paintTex(nm, 256, 64, 44) })); plate.position.set(-0.66, y + 0.2, 0.06); rails.add(plate);
    for (const hx of [0.05, 0.65]) { const k = i * 2 + (hx > 0.3 ? 1 : 0); box(rails, hx, y - 0.04, 0.08, 0.05, 0.12, 0.1, '#8a8a90'); const num = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.16), new THREE.MeshLambertMaterial({ map: paintTex(String(k + 1), 64, 64, 46, '#c89a64') })); num.position.set(hx + 0.03, y - 0.42, 0.06); rails.add(num); hooks6.push({ x: hx, y: y - 0.1 }); } });
  rooms.call = { desk, kettle, chair: chairC };
  // ---- the Map Room: the Snow Table under three warm lamps, a stove, and the skylight above ----
  const table = new THREE.Group(); table.position.set(-4.55, F, -0.6); root.add(table); bx(table, -1.7, 1.7, 0.86, 0.96, -1.38, 1.38, null, oak); for (const x of [-1.55, 1.55]) for (const z of [-1.2, 1.2]) bx(table, x - 0.07, x + 0.07, 0, 0.86, z - 0.07, z + 0.07, null, oakD);
  const snowTable = buildSnowTable(table, 3.1, 2.5, 0.96);
  const lampsM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd49a').multiplyScalar(2.2) }); for (const x of [-1.1, 0, 1.1]) { const l = new THREE.Group(); l.position.set(x, 2.35, 0); table.add(l); bx(l, -0.01, 0.01, 0.35, 1.05, -0.01, 0.01, '#2a2a30'); cyl(l, 0, 0.28, 0, 0.08, 0.34, 0.2, 16, '#2f5a4a'); const b = cyl(l, 0, 0.17, 0, 0.12, 0.12, 0.04, 12, null, lampsM); b.castShadow = false; }
  const mapStove = new THREE.Group(); mapStove.position.set(-6.8, F, 2.6); root.add(mapStove); box(mapStove, 0, 0.42, 0, 0.6, 0.72, 0.55, '#2a2c32'); cyl(mapStove, 0, 2.0, 0, 0.08, 0.08, 2.4, 10, '#2a2c32'); box(mapStove, 0, 0.4, 0.28, 0.3, 0.2, 0.02, null, fireM).castShadow = false;
  const mapClock = digitalClock(1.2, 0.44); mapClock.mesh.position.set(-4.55, F + 2.95, zb + 0.14); root.add(mapClock.mesh); clocks.push(mapClock);
  rooms.map = { table, snowTable };
  // ---- the Override Room: dark green boards, one window of sky, a round table under one green-shaded lamp, and a wall clock ----
  const ovT = new THREE.Group(); ovT.position.set(0, F, -0.55); root.add(ovT); cyl(ovT, 0, 0.78, 0, 0.95, 0.95, 0.07, 32, null, oak); cyl(ovT, 0, 0.4, 0, 0.1, 0.16, 0.76, 12, null, oakD); cyl(ovT, 0, 0.03, 0, 0.45, 0.5, 0.06, 16, null, oakD);
  const ovLamp = new THREE.Group(); ovLamp.position.set(0, F + 2.4, -0.55); root.add(ovLamp); bx(ovLamp, -0.01, 0.01, 0.2, 1.0, -0.01, 0.01, '#2a2a30'); cyl(ovLamp, 0, 0.12, 0, 0.12, 0.42, 0.26, 18, '#2a6a3a'); const ob = cyl(ovLamp, 0, -0.01, 0, 0.16, 0.16, 0.04, 12, null, lampsM); ob.castShadow = false;
  const ovClock = digitalClock(1.0, 0.38); ovClock.mesh.position.set(-1.62, F + 2.55, -1.6); ovClock.mesh.rotation.y = Math.PI / 2; root.add(ovClock.mesh); clocks.push(ovClock);
  const ovChair = new THREE.Group(); ovChair.position.set(1.0, F, -0.75); ovChair.rotation.y = -0.6; root.add(ovChair); bx(ovChair, -0.3, 0.3, 0.44, 0.52, -0.3, 0.3, null, oakD); bx(ovChair, -0.3, 0.3, 0.52, 1.25, -0.36, -0.28, null, oakD); for (const x of [-0.25, 0.25]) for (const z of [-0.25, 0.25]) bx(ovChair, x - 0.03, x + 0.03, 0, 0.44, z - 0.03, z + 0.03, null, oakD);
  rooms.override = { table: ovT, lamp: ovLamp, chair: ovChair };
  // ---- the vehicle bays: a bay board on the back wall, a work bench and Trundle's charging stand ----
  const bayBoard = bx(root, 3.0, 5.0, 1.3, 2.4, zb + 0.13, zb + 0.18, '#2a3a4a'); const bench = new THREE.Group(); bench.position.set(9.4, 0, -2.6); root.add(bench); bx(bench, -0.6, 0.6, 0.85, 0.95, -0.5, 0.5, null, oak); for (const x of [-0.5, 0.5]) bx(bench, x - 0.05, x + 0.05, 0, 0.85, -0.4, 0.4, null, oakD);
  const charger = new THREE.Group(); charger.position.set(9.6, 0, 1.6); root.add(charger); bx(charger, -0.25, 0.25, 0, 1.3, -0.15, 0.15, '#3a4a5a'); const chM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#7ae0a0').multiplyScalar(1.4) }); box(charger, 0, 1.1, 0.16, 0.16, 0.16, 0.02, null, chM).castShadow = false;
  rooms.bays = { board: bayBoard, bench, charger }; rooms.deck = { pad: [6.6, F, -0.4] };
  // ---- the yard: the flagpole and a brazier (lit in the closing) ----
  const flagpole = new THREE.Group(); flagpole.position.set(-3.2, 0, 7.6); root.add(flagpole); cyl(flagpole, 0, 3.3, 0, 0.06, 0.08, 6.6, 10, '#d8dce4'); cyl(flagpole, 0, 6.65, 0, 0.12, 0.12, 0.12, 10, '#c8963c');
  const flagCloth = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.95, 8, 1), new THREE.MeshLambertMaterial({ color: o.colour || '#1fa39a', side: THREE.DoubleSide })); flagCloth.position.set(0.8, 6.0, 0); flagCloth.castShadow = true; flagpole.add(flagCloth); const flagBase = flagCloth.geometry.attributes.position.array.slice();
  const brazier = new THREE.Group(); brazier.position.set(0.8, 0, 9.4); root.add(brazier); for (let i = 0; i < 3; i++) { const a = i * 2.1; const l = box(brazier, Math.sin(a) * 0.32, 0.35, Math.cos(a) * 0.32, 0.06, 0.75, 0.06, '#2a2a30'); l.rotation.set(Math.cos(a) * 0.3, 0, -Math.sin(a) * 0.3); }
  cyl(brazier, 0, 0.8, 0, 0.55, 0.36, 0.4, 14, '#3a3a40'); const coalsM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff6a2a').multiplyScalar(2.6) }); const coals = cyl(brazier, 0, 1.0, 0, 0.46, 0.46, 0.06, 14, null, coalsM); coals.castShadow = false;
  const flames = []; for (let i = 0; i < 5; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.6, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(i % 2 ? '#ffb24a' : '#ff7a2a').multiplyScalar(2.4), transparent: true, opacity: 0.9 })); f.position.set(Math.sin(i * 1.3) * 0.2, 1.3, Math.cos(i * 1.3) * 0.2); brazier.add(f); flames.push(f); }
  const fireLight = new THREE.PointLight('#ff9a4a', 0, 9, 1.6); fireLight.position.set(0, 1.6, 0); brazier.add(fireLight); brazier.visible = false;
  // ---- the lights inside the rooms ----
  const L = (x, y, z, c, power, dist) => { const l = new THREE.PointLight(c, power, dist, 1.4); l.position.set(x, y, z); root.add(l); lights.push({ l, power }); return l; };
  L(-4.3, 2.7, -0.6, '#ffd8a8', 9, 9); L(-4.55, F + 2.2, -0.6, '#ffd49a', 10, 8); L(0, F + 2.1, -0.55, '#ffe2b0', 5, 5.5); L(0, T.floor + 2.6, 0, '#ffe8c8', 6, 8); L(6.0, 2.8, 0, '#eef2ff', 8, 10); L(6.6, F + 2.5, -0.4, '#cfd8ff', 2.5, 7);
  const porchL = L(0, 2.3, zf + 1.0, '#ffc27a', 3, 6);
  // ---- what changes ----
  let open = false, beaconOn = true, beaconCol = new THREE.Color('#ffcf8a'), doorK = 0, glassNight = 0;
  const api = { root, front, rooms, clocks, telescope: { root: telescope, head: tHead, tube }, phones, rails: { root: rails, hooks: hooks6 }, snowTable, flagpole: { root: flagpole, cloth: flagCloth }, brazier: { root: brazier, light: fireLight }, porchLamp, tower: tg, beacon: beaconG,
    setTime(h, m, warn) { if (m === undefined) { m = Math.round((h % 1) * 60); h = Math.floor(h); if (m === 60) { h += 1; m = 0; } } for (const c of clocks) c.set(h, m, warn); },
    lights(k) { for (const { l, power } of lights) l.intensity = power * k; },
    setColour(hex) { flagCloth.material.color.set(hex); padRing.material.color.set(hex); },
    open(on = true) { open = on; front.visible = !on; },
    door(k) { doorK = k; doorL.rotation.y = -k * 1.4; doorR.rotation.y = k * 1.4; },
    bayDoors(k, which = [0, 1, 2]) { for (const i of which) { const b = bayDoors[i]; b.d.scale.y = Math.max(0.06, 1 - k); } },
    beacon(on, colour) { beaconOn = on; if (colour) beaconCol.set(colour); beaconM.color.copy(beaconCol).multiplyScalar(on ? 2.8 : 0.4); beamM.color.copy(beaconCol); beam.visible = on; },
    brazierOn(on) { brazier.visible = on; },
    night(k) { glassNight = k; glassM.color.set('#d8ecf8').lerp(new THREE.Color('#ffd49a'), k * 0.6); glassM.opacity = 0.16 + k * 0.14; porchL.intensity = 3 * (0.3 + k); beamM.opacity = 0.05 + 0.16 * k; },
    tick(t, dt) { beamPivot.rotation.y = t * 0.6; const p = flagCloth.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x0 = flagBase[i * 3]; p.setZ(i, Math.sin(t * 3.2 - x0 * 3) * 0.12 * (x0 + 0.75)); } p.needsUpdate = true;
      if (brazier.visible) { flames.forEach((f, i) => { f.scale.y = 0.8 + Math.sin(t * 9 + i * 2) * 0.25 + Math.sin(t * 13 + i) * 0.1; f.rotation.y = t * 2 + i; }); fireLight.intensity = 7 + Math.sin(t * 11) * 1.2 + Math.sin(t * 17) * 0.8; } } };
  api.beacon(true); api.night(0);
  return api;
}

// The Snow Table: a model of the whole valley about the size of a dining table, with white hills, little roofs, the river in blue glass and the
// roads as pale grooves (Resource Board). w and d are its size; it stands on the table top at y. It gives back { root, toModel([x, z]) }
export function buildSnowTable(parent, w, d, y) { const root = new THREE.Group(); root.position.y = y; parent.add(root);
  const sx = w / 132, sz = d / 108, k = Math.min(sx, sz) * 1.6; const nx = 66, nz = 54; const geo = new THREE.PlaneGeometry(w, d, nx, nz); geo.rotateX(-Math.PI / 2); const pos = geo.attributes.position, col = [];
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) / sx, z = pos.getZ(i) / sz, h = Math.max(WATER, H(x, z)); pos.setY(i, 0.02 + (h - WATER) * k); const wet = h <= WATER + 0.05; col.push(...(wet ? [0.42, 0.62, 0.84] : [0.95, 0.96, 0.99])); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals(); const land = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true })); land.receiveShadow = true; land.castShadow = true; root.add(land);
  const toModel = ([x, z]) => [x * sx, z * sz]; const yAt = (x, z) => 0.02 + (Math.max(WATER, H(x, z)) - WATER) * k;
  // the river in blue glass, the roads as pale grooves
  const glassBlue = new THREE.MeshLambertMaterial({ color: '#5a9ad8', transparent: true, opacity: 0.85 }); const rv = new THREE.Mesh(new THREE.BoxGeometry((PLACES.river.x1 - PLACES.river.x0) * sx * 0.7, 0.02, d), glassBlue); rv.position.set((PLACES.river.x0 + PLACES.river.x1) / 2 * sx, 0.03, 0); root.add(rv);
  const groove = mat('#d4dae6'); for (const r of Object.values(ROADS)) for (let i = 0; i < r.pts.length - 1; i++) { const [ax, az] = r.pts[i], [bx2, bz] = r.pts[i + 1], L = Math.hypot(bx2 - ax, bz - az); const m = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.012, L * sz + 0.02), groove); m.position.set((ax + bx2) / 2 * sx, Math.max(yAt(ax, az), yAt(bx2, bz)) + 0.004, (az + bz) / 2 * sz); m.rotation.y = Math.atan2(bx2 - ax, bz - az); root.add(m); }
  // little roofs: each landmark as a tiny house with a white roof
  const roof = mat('#c86a5a'), wallC = mat('#efe6d4'); const tiny = (x, z, ww, dd, hh = 0.05, c = wallC) => { const yy = yAt(x, z); const b = new THREE.Mesh(new THREE.BoxGeometry(ww * sx, hh, dd * sz), c); b.position.set(x * sx, yy + hh / 2, z * sz); b.castShadow = true; root.add(b); const r2 = new THREE.Mesh(new THREE.BoxGeometry(ww * sx * 1.1, hh * 0.4, dd * sz * 1.1), mat('#f8f8fc')); r2.position.set(x * sx, yy + hh * 1.2, z * sz); root.add(r2); };
  tiny(6, -1, 17, 7, 0.07, mat('#d65a48')); tiny(5.8, -1, 4, 4, 0.16, mat('#d65a48'));
  for (let i = 0; i < 6; i++) tiny(PLACES.pineRow.x - 7 + i * 2.8, PLACES.pineRow.z, 2.2, 2.4);
  tiny(PLACES.brookHouse.x, PLACES.brookHouse.z, 11, 4.5); tiny(PLACES.schoolHall.x, PLACES.schoolHall.z, 8, 5, 0.06); tiny(PLACES.healthHut.x, PLACES.healthHut.z, 3, 3); tiny(PLACES.mill.x, PLACES.mill.z, 4, 4); tiny(PLACES.pavilion.x, PLACES.pavilion.z, 3.5, 2.2, 0.04, mat('#2e8a5a'));
  tiny(PLACES.farm.x, PLACES.farm.z - 2, 9, 3.5); tiny(PLACES.farm.x - 4, PLACES.farm.z + 3, 3, 3); tiny(PLACES.keeperHut.x, PLACES.keeperHut.z, 2, 2); tiny(PLACES.heronHut.x, PLACES.heronHut.z, 2.5, 2.5, 0.04, mat('#8a5a3a'));
  for (let i = 0; i < 9; i++) tiny(-20 + i * 8, -46 + (i % 2) * 3, 4, 3.5, 0.05, mat(['#c86a5a', '#5a8ac8', '#5aa06a'][i % 3]));
  // tiny dark firs for Larch Wood
  const fir = mat('#2f5a48'); for (let i = 0; i < 70; i++) { const x = -60 + ((i * 37) % 40), z = 18 + ((i * 53) % 34); const t = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.1, 5), fir); t.position.set(x * sx, yAt(x, z) + 0.05, z * sz); t.castShadow = true; root.add(t); }
  return { root, toModel, yAt, scale: [sx, sz] };
}
