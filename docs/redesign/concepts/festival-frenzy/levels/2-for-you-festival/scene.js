// The place of For You Festival (levels/2-for-you-festival/BRIEF.md): the crew tent at 16:30 with Marlo's table and the model of the ground on it,
// Ines, Tariq and Wren along the far side, Bo on a crate, Marlo at the right end and Tip at the left end; and the walk view on the real ground.
// Everything here is built from the shared ground (../../ground/): the tent, the people, Tip, the model and the attractions. What this file adds is the
// level's own furniture: the patterned ribbons on the model, Bo's crate, the walking paths along the real paths, and the two cameras.
import { THREE } from '../../../level-kit/stage.js';
import { buildGround } from '../../ground/ground.js';
import { tipBot } from '../../ground/tipbot.js';
import { named } from '../../ground/folk.js';
import { buildModel } from '../../ground/model.js';
import { M, slab, woodMat, group } from '../../ground/mats.js';
import { A, ATTRACTIONS, PATH_CELLS, LANDMARKS, BENCHES, cellX, cellZ, CELL } from '../../ground/layout.js';

export const VIS = ['ines', 'tariq', 'wren'];
// the ribbons: a colour and a white pattern each, so that they are told apart by pattern as well as by colour
export const RIBBON = { ines: { colour: '#7b52c9', pattern: 'dots' }, tariq: { colour: '#4fae3e', pattern: 'zigzag' }, wren: { colour: '#2f5fb8', pattern: 'stripes' } };
export const NAME = { ines: 'Ines', tariq: 'Tariq', wren: 'Wren' };
export const HE = { ines: 'she', tariq: 'he', wren: 'she' }, HIS = { ines: 'her', tariq: 'his', wren: 'her' };

// ---- the crew tent: the table's top is at y 0.98, its middle at (10.5, 18.9); it runs from x 8.2 to 12.8 and from z 17.55 to 20.25 -----------------
export const TABLE = { x: 10.5, y: 0.98, z0: 17.55, z1: 20.25, x0: 8.2, x1: 12.8 };
export const MODEL_W = 3.0;                    // the model lies on a board of its own; its near edge stands out over the table's near edge (QUESTIONS.md)
export const MODEL_AT = [10.5, 19.9];          // the model's middle; its far edge is at z 18.7
export const TABLE_CAM = { eye: [10.5, 2.7, 24.5], at: [10.5, 1.2, 17.8], fov: 24 };
// the two children stand on a low wooden step behind the table, so that their faces are above the route cards (QUESTIONS.md)
export const STEP_H = 0.45;
export const PEOPLE_AT = { ines: [8.55, 17.42], tariq: [10.5, 17.42], wren: [12.45, 17.42], bo: [13.45, 17.1], marlo: [13.3, 18.0], tip: [7.6, 18.6] };

export function buildPlace(s, o = {}) {
  const ground = buildGround(s, { hour: 16.5, emblem: o.emblem || 'kite' }), R = ground.root;
  // a board under the model, a little wider than the table, so that the whole model lies flat on wood
  const Dm = MODEL_W * 16 / 20;
  slab(R, MODEL_AT[0], TABLE.y - 0.005, MODEL_AT[1], MODEL_W + 0.3, 0.03, Dm + 0.3, woodMat('#c8a272'));
  const model = buildModel(R, { width: MODEL_W, tex: ground.groundTex }); model.g.position.set(MODEL_AT[0], TABLE.y + 0.025, MODEL_AT[1]);
  const people = {};
  slab(R, 11.45, 0, 17.42, 3.3, STEP_H, 0.6, woodMat('#a88458'));
  for (const v of VIS) { const p = named(R, v); const [x, z] = PEOPLE_AT[v]; p.at(x, v === 'ines' ? 0 : STEP_H, z); p.face(Math.atan2(TABLE_CAM.eye[0] - x, TABLE_CAM.eye[2] - z) * 0.6); people[v] = p; }
  const crate = group(R, PEOPLE_AT.bo[0], 0, PEOPLE_AT.bo[1]); slab(crate, 0, 0, 0, 0.62, 0.52, 0.5, woodMat('#b08a5a')); slab(crate, 0, 0.52, 0, 0.66, 0.04, 0.54, woodMat('#9a7448'));
  const bo = named(R, 'bo'); bo.pose('sit'); bo.at(PEOPLE_AT.bo[0], 0.52, PEOPLE_AT.bo[1]); bo.face(-0.9); people.bo = bo;
  const marlo = named(R, 'marlo').pose('stand'); marlo.at(PEOPLE_AT.marlo[0], 0, PEOPLE_AT.marlo[1]); marlo.face(-Math.PI / 2 + 0.35); people.marlo = marlo;
  const tip = tipBot(R, { emblem: o.emblem || 'kite', jars: {} }); tip.at(PEOPLE_AT.tip[0], 0, PEOPLE_AT.tip[1]); tip.face(Math.atan2(TABLE_CAM.eye[0] - PEOPLE_AT.tip[0], TABLE_CAM.eye[2] - PEOPLE_AT.tip[1]));
  return { ground, R, model, people, tip, crate }; }

// ---- the paths on the real ground: the shortest way along path cells, from one cell to another -------------------------------------------------
const key = (c, r) => `${c},${r}`;
export function pathCells(from, to) { const start = key(...from), goal = key(...to); if (start === goal) return [from];
  const prev = new Map([[start, null]]), q = [from];
  while (q.length) { const [c, r] = q.shift(); for (const [dc, dr] of [[0, -1], [1, 0], [0, 1], [-1, 0]]) { const n = [c + dc, r + dr], k = key(...n); if (prev.has(k) || (!PATH_CELLS.has(k) && k !== goal)) continue; prev.set(k, key(c, r)); if (k === goal) { q.length = 0; break; } q.push(n); } }
  if (!prev.has(goal)) return [from, [to[0], from[1]], to];
  const out = []; for (let k = goal; k; k = prev.get(k)) out.unshift(k.split(',').map(Number)); return out; }
// only the corners of a list of cells
export function corners(cells) { const out = [cells[0]]; for (let i = 1; i < cells.length - 1; i++) { const a = cells[i - 1], b = cells[i], c = cells[i + 1]; if ((b[0] - a[0]) !== (c[0] - b[0]) || (b[1] - a[1]) !== (c[1] - b[1])) out.push(b); } if (cells.length > 1) out.push(cells[cells.length - 1]); return out; }
// the cells a route passes along, from the gate to each stop's front in turn
export function routeCells(route) { let at = LANDMARKS.gate.cell; const all = [at]; for (const id of route) { const p = pathCells(at, A[id].front); all.push(...p.slice(1)); at = A[id].front; } return all; }

// ---- the ribbons: a flat strip along cells on the model, with a white pattern that repeats along it ---------------------------------------------------
const PAT = new Map();
function patternTex(colour, pattern, pale = false) { const k = colour + pattern + pale; if (PAT.has(k)) return PAT.get(k);
  const c = document.createElement('canvas'); c.width = 64; c.height = 32; const x = c.getContext('2d');
  x.fillStyle = colour; x.fillRect(0, 0, 64, 32); x.fillStyle = '#ffffff'; x.strokeStyle = '#ffffff';
  if (pattern === 'dots') { for (const cx of [16, 48]) { x.beginPath(); x.arc(cx, 16, 6.5, 0, 7); x.fill(); } }
  else if (pattern === 'zigzag') { x.lineWidth = 5; x.lineJoin = 'miter'; x.beginPath(); x.moveTo(0, 24); for (let i = 1; i <= 4; i++) x.lineTo(i * 16, i % 2 ? 8 : 24); x.stroke(); }
  else if (pattern === 'stripes') { for (const sx of [10, 42]) x.fillRect(sx, 0, 10, 32); }
  else if (pattern === 'plain') { x.fillStyle = 'rgba(255,255,255,0.0)'; }
  if (pale) { x.fillStyle = 'rgba(255,255,255,0.5)'; x.fillRect(0, 0, 64, 32); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8; PAT.set(k, t); return t; }
// lays a ribbon along the cells on the model; lane moves it sideways so that ribbons that share a path lie side by side
export function ribbon(model, cells, { colour, pattern, lane = 0, width = 0.05, pale = false, lift = 0 }) {
  const pts = corners(cells).map(([c, r]) => model.at(c, r)), w = width, half = w / 2, off = lane * (w + 0.008), pos = [], uv = [], idx = []; let run = 0;
  // each corner point is moved sideways by the lane, on the right of the way the ribbon goes
  const side = (i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = new THREE.Vector3().subVectors(b, a).setY(0).normalize(); return new THREE.Vector3(-d.z, 0, d.x); };
  const P = pts.map((p, i) => p.clone().addScaledVector(side(i), off));
  for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], d = new THREE.Vector3().subVectors(b, a); const len = d.length(); if (len < 1e-5) continue; d.normalize(); const n = new THREE.Vector3(-d.z, 0, d.x).multiplyScalar(half);
    // each straight piece is its own quad, a little longer at both ends so that the corners close
    const a2 = a.clone().addScaledVector(d, -half), b2 = b.clone().addScaledVector(d, half), y = 0.0045 + lift + i * 0.00002, base = pos.length / 3;
    for (const p of [a2.clone().add(n), a2.clone().sub(n), b2.clone().add(n), b2.clone().sub(n)]) pos.push(p.x, y + model.g.position.y * 0, p.z);
    const u0 = run / (w * 2), u1 = (run + len + w) / (w * 2); uv.push(u0, 1, u0, 0, u1, 1, u1, 0); run += len;
    idx.push(base, base + 2, base + 1, base + 1, base + 2, base + 3); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
  const mat = new THREE.MeshLambertMaterial({ map: patternTex(colour, pattern, pale), transparent: pale, opacity: pale ? 0.85 : 1, polygonOffset: true, polygonOffsetFactor: -2 - lane });
  const mesh = new THREE.Mesh(geo, mat); mesh.position.y = 0.06 + 0.002 * (lane + 2); mesh.receiveShadow = true; model.g.add(mesh);
  // (engagement round, FF-5) line: the middle of the ribbon, in the model's own units. grow(k): only the first k of the ribbon's length is drawn, 0 to 1
  const whole = pos.slice(), uvs = uv.slice(), lens = []; for (let i = 0; i < pos.length; i += 12) lens.push(Math.hypot(pos[i + 6] - pos[i], pos[i + 8] - pos[i + 2])); const all = lens.reduce((a, b) => a + b, 0) || 1;
  mesh.userData.line = P.map((p) => [p.x, mesh.position.y + 0.012, p.z]);
  mesh.userData.grow = (k) => { const a = geo.attributes.position, u = geo.attributes.uv; let left = k * all, n = 0; for (let i = 0; i < lens.length; i++) { const f = Math.max(0, Math.min(1, left / (lens[i] || 1))); if (f > 0) n = i + 1; left -= lens[i]; const q = i * 12, w2 = i * 8;
      for (const e of [0, 1]) { for (let c = 0; c < 3; c++) a.array[q + 6 + e * 3 + c] = whole[q + e * 3 + c] + (whole[q + 6 + e * 3 + c] - whole[q + e * 3 + c]) * f; u.array[w2 + 4 + e * 2] = uvs[w2 + e * 2] + (uvs[w2 + 4 + e * 2] - uvs[w2 + e * 2]) * f; } }
    a.needsUpdate = u.needsUpdate = true; geo.setDrawRange(0, n * 6); };
  return mesh; }

// ---- the walk on the real ground ------------------------------------------------------------------------------------------------------------------
export const FACING = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] };
// where a visitor stands to watch an attraction: in front of it, on its path
export function standAt(id) { const a = A[id], f = FACING[a.face]; if (id === 'mainStage') return [cellX(9.5), cellZ(3.6)];
  const [fx, fz] = [cellX(a.front[0]), cellZ(a.front[1])]; const same = a.front[0] === a.cell[0] && a.front[1] === a.cell[1];
  return same ? [cellX(a.cell[0]) + f[0] * 1.9, cellZ(a.cell[1]) + f[1] * 1.9] : [fx + f[0] * 0.2, fz + f[1] * 0.2]; }
// the nearest bench to a place, in world units
export function benchNear(ground, x, z) { let best = null, bd = Infinity; ground.benches.forEach((b, i) => { const p = new THREE.Vector3(); b.getWorldPosition ? b.getWorldPosition(p) : p.copy(b.position); const d = Math.hypot(p.x - x, p.z - z); if (d < bd) { bd = d; best = { i, x: p.x, z: p.z, side: BENCHES[i] ? BENCHES[i][2] : 'n', g: b }; } }); return best; }
export { A, ATTRACTIONS, cellX, cellZ, CELL };
