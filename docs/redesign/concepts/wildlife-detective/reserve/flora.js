// The plants of Riverbend Reserve in the block style: alder, willow, oak (and the one great Lookout Oak with its platform), hazel bushes,
// reeds, long grass with white, pink, purple and blue flowers, ferns, marram grass on the dunes, and water lilies with white flowers.
// Each kind is one shape drawn many times (an instanced mesh), so that thousands of plants draw in a few calls. Leaves move in the wind,
// reeds and grass bend away from a point (bendFrom), and a single tree can shiver (shiver).
//
//   SPECIES                   the shapes, by name: alder, willow, oak, hazel, reed, grass, flowers, fern, marram, lily, sedge
//   plant(parent, kind, list) draws one kind at every place in list ([x, y, z, size, turn]); it gives the instanced mesh
//   bendFrom(x, z, r, k)      reeds, grass and flowers bend away from a point; k from 0 (still) to 1, r its reach in units
//   shiver(mesh, i)           tree i of that mesh shivers for a moment (alive.js does it on a click)
//   lookoutOak(parent, x, y, z)   the great oak of the Lookout with its timber platform, ladder and the drone's perch; gives { group, platform, perch }
import { THREE, G, Boxes, hash, jit } from './common.js';
const C = (h) => new THREE.Color(h);

// ---- the shapes ------------------------------------------------------------------------------------------------------------------------------
// a in each corner is how far the corner moves in the wind: 0 for trunks, more for the tops of leaves and blades
function alder() { const b = new Boxes(), tr = '#4a3f36';
  b.box(0, 0, 0, 0.42, 4.2, 0.42, tr, { a: 0 }); b.box(0.5, 2.6, 0.1, 0.18, 1.4, 0.18, tr, { rz: -0.6, a: 0.1 });
  const L = ['#2f6a3c', '#376f40', '#2a613a', '#3d7a46'];
  [[0, 2.6, 0, 3.4, 2.2, 3.2], [0.2, 4.4, -0.1, 2.9, 2.0, 2.8], [-0.1, 6.0, 0.1, 2.2, 1.7, 2.1], [0.05, 7.4, 0, 1.3, 1.2, 1.3], [1.2, 3.4, 0.6, 1.4, 1.3, 1.5], [-1.1, 3.9, -0.5, 1.3, 1.2, 1.3]].forEach(([x, y, z, w, h, d], i) => b.box(x, y, z, w, h, d, L[i % 4], { a: 0.25 + y / 9, top: jit(L[i % 4], i, 2, 0.12) }));
  return b; }
function willow() { const b = new Boxes(), tr = '#5d5346', L = ['#7fa66b', '#89ae74', '#759d62', '#93b77d'];
  b.box(0, 0, 0, 0.9, 2.2, 0.8, tr, { a: 0 }); b.box(0.5, 1.8, 0, 0.45, 1.6, 0.45, tr, { rz: -0.5, a: 0.05 }); b.box(-0.5, 1.8, 0.2, 0.45, 1.5, 0.45, tr, { rz: 0.55, a: 0.05 });
  b.box(0, 3.0, 0, 5.2, 1.4, 4.8, L[0], { a: 0.35, top: '#9cc283' }); b.box(0.3, 4.2, -0.2, 3.8, 1.2, 3.6, L[1], { a: 0.45 }); b.box(-0.2, 5.2, 0.1, 2.2, 0.9, 2.2, L[3], { a: 0.55 });
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2 + hash(i, 9) * 0.3, r = 2.0 + hash(i, 1) * 0.6, len = 1.0 + hash(i, 2) * 1.3; b.box(Math.cos(a) * r, 3.15 - len, Math.sin(a) * r, 0.5, len, 0.5, L[i % 4], { a: 0.7, ry: a }); }
  b.box(1.6, 3.6, 1.2, 1.8, 1.0, 1.6, L[2], { a: 0.4 }); b.box(-1.7, 3.5, -0.9, 1.6, 1.0, 1.8, L[1], { a: 0.4 });
  return b; }
function oak() { const b = new Boxes(), tr = '#5a4a3c', L = ['#357a44', '#3e854a', '#2e6e3c', '#468f52'];
  b.box(0, 0, 0, 0.8, 3.6, 0.8, tr, { a: 0 }); b.box(0.9, 2.8, 0, 0.4, 1.8, 0.4, tr, { rz: -0.9, a: 0.05 }); b.box(-0.8, 3.0, 0.3, 0.38, 1.6, 0.38, tr, { rz: 0.8, a: 0.05 });
  [[0, 3.4, 0, 4.6, 2.2, 4.4], [1.9, 4.0, 0.4, 2.6, 1.9, 2.8], [-1.8, 4.2, -0.4, 2.6, 1.9, 2.6], [0.3, 5.3, 1.3, 2.8, 1.7, 2.2], [-0.4, 5.6, -1.1, 2.6, 1.6, 2.4], [0.2, 6.6, 0, 2.4, 1.3, 2.4]].forEach(([x, y, z, w, h, d], i) => b.box(x, y, z, w, h, d, L[i % 4], { a: 0.2 + y / 12, top: jit(L[i % 4], i, 5, 0.14) }));
  return b; }
function hazel() { const b = new Boxes(), L = ['#4f8a44', '#5a9650', '#467f3e'];
  for (let i = 0; i < 5; i++) b.box((hash(i, 1) - 0.5) * 0.8, 0, (hash(i, 2) - 0.5) * 0.8, 0.14, 1.2 + hash(i, 3), 0.14, '#6b5a48', { rz: (hash(i, 4) - 0.5) * 0.5, a: 0.1 });
  b.box(0, 0.9, 0, 2.2, 1.3, 2.0, L[0], { a: 0.4 }); b.box(0.3, 1.8, -0.2, 1.5, 0.9, 1.5, L[1], { a: 0.55 }); b.box(-0.5, 1.4, 0.5, 1.1, 0.9, 1.1, L[2], { a: 0.5 }); return b; }
function reed() { const b = new Boxes();
  for (let i = 0; i < 13; i++) { const x = (hash(i, 1) - 0.5) * 0.9, z = (hash(i, 2) - 0.5) * 0.9, h = 1.5 + hash(i, 3) * 1.1, straw = hash(i, 4) > 0.62;
    b.box(x, 0, z, 0.06, h, 0.06, straw ? '#b39a6c' : '#6e9a4c', { rx: (hash(i, 5) - 0.5) * 0.18, rz: (hash(i, 6) - 0.5) * 0.18, a: 0.9, side: straw ? '#a68d60' : '#628c43' });
    if (straw) b.box(x, h - 0.05, z, 0.12, 0.32, 0.12, '#8a6a48', { a: 1 }); else if (hash(i, 7) > 0.5) b.box(x + 0.12, h * 0.55, z, 0.32, 0.03, 0.08, '#78a456', { rz: -0.4, a: 0.6 }); }
  return b; }
function grass() { const b = new Boxes();
  for (let i = 0; i < 9; i++) { const x = (hash(i, 1) - 0.5) * 0.8, z = (hash(i, 2) - 0.5) * 0.8, h = 0.45 + hash(i, 3) * 0.45; b.box(x, 0, z, 0.07, h, 0.07, ['#5b9e47', '#67a851', '#4f9140'][i % 3], { rz: (hash(i, 4) - 0.5) * 0.5, a: 0.8 }); }
  return b; }
// a tuft of long grass with flower heads: the flower colour is given per copy, on the heads only (corners with a = 2)
function flowers() { const b = new Boxes();
  for (let i = 0; i < 7; i++) { const x = (hash(i, 1) - 0.5) * 0.7, z = (hash(i, 2) - 0.5) * 0.7, h = 0.5 + hash(i, 3) * 0.4; b.box(x, 0, z, 0.06, h, 0.06, '#5f9f4a', { rz: (hash(i, 4) - 0.5) * 0.4, a: 0.8 }); }
  for (let i = 0; i < 3; i++) { const x = (hash(i, 8) - 0.5) * 0.6, z = (hash(i, 9) - 0.5) * 0.6, h = 0.75 + hash(i, 10) * 0.35; b.box(x, 0, z, 0.04, h, 0.04, '#4f8f40', { a: 0.8 }); b.box(x, h, z, 0.2, 0.12, 0.2, '#ffffff', { a: 2 }); }
  return b; }
function fern() { const b = new Boxes(); for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; b.box(Math.cos(a) * 0.45, 0.15, Math.sin(a) * 0.45, 0.95, 0.06, 0.3, i % 2 ? '#4f9a4a' : '#5aa653', { ry: -a, rz: 0.45 * (i % 2 ? 1 : 0.8), a: 0.6 }); } b.box(0, 0, 0, 0.3, 0.3, 0.3, '#3f7f3c', { a: 0.2 }); return b; }
function marram() { const b = new Boxes(); for (let i = 0; i < 10; i++) { const x = (hash(i, 1) - 0.5) * 0.7, z = (hash(i, 2) - 0.5) * 0.7, h = 0.5 + hash(i, 3) * 0.5; b.box(x, 0, z, 0.06, h, 0.06, ['#9fb08a', '#8ea47a', '#b2bc9c'][i % 3], { rz: (hash(i, 4) - 0.5) * 0.7, rx: (hash(i, 5) - 0.5) * 0.5, a: 0.8 }); } return b; }
function sedge() { const b = new Boxes(); for (let i = 0; i < 8; i++) { const x = (hash(i, 1) - 0.5) * 0.6, z = (hash(i, 2) - 0.5) * 0.6, h = 0.6 + hash(i, 3) * 0.5; b.box(x, 0, z, 0.07, h, 0.07, ['#3f7a3a', '#4c8744', '#356c33'][i % 3], { rz: (hash(i, 4) - 0.5) * 0.6, a: 0.8 }); } return b; }
function lily() { const b = new Boxes(); b.box(0, 0.01, 0, 0.9, 0.04, 0.9, '#3f8a48', { ry: 0.3, a: 0.05, top: '#4a9752' }); b.box(0.55, 0.01, 0.4, 0.7, 0.04, 0.7, '#367d40', { ry: 0.9, a: 0.05, top: '#418a4a' }); b.box(-0.45, 0.01, 0.55, 0.6, 0.04, 0.6, '#3f8a48', { ry: 1.4, a: 0.05 });
  // the white flower: petals in two rings and a pale rose-white middle
  b.box(0.1, 0.05, -0.05, 0.36, 0.1, 0.36, '#ffffff', { ry: 0.4, a: 0.05 }); b.box(0.1, 0.05, -0.05, 0.36, 0.1, 0.36, '#f4f4f6', { ry: 1.2, a: 0.05 }); b.box(0.1, 0.12, -0.05, 0.2, 0.1, 0.2, '#ffffff', { ry: 0.8, a: 0.05 }); b.box(0.1, 0.2, -0.05, 0.08, 0.05, 0.08, '#f5d9d0', { a: 0.05 });
  return b; }
function waterweed() { const b = new Boxes(); for (let i = 0; i < 7; i++) { const x = (hash(i, 1) - 0.5) * 0.6, z = (hash(i, 2) - 0.5) * 0.6, h = 0.9 + hash(i, 3) * 1.2, n = 4; for (let k = 0; k < n; k++) b.box(x + Math.sin(k * 0.9 + i) * 0.05, h * k / n, z, 0.12, h / n + 0.02, 0.025, ['#3f7a3a', '#4c8a40', '#5a9a48', '#3a6e34'][(i + k) % 4], { ry: hash(i, 4) * 3, a: 0.2 + (k / n) * 0.9 }); } return b; }
export const SPECIES = { alder, willow, oak, hazel, reed, grass, flowers, fern, marram, sedge, lily, waterweed };

// ---- the material: leaves in the wind, bending from a point, shivering --------------------------------------------------------------------
const mats = {};
function floraMat(kind) { if (mats[kind]) return mats[kind];
  const m = new THREE.MeshLambertMaterial({ vertexColors: true }), bendy = ['reed', 'grass', 'flowers', 'fern', 'marram', 'sedge', 'waterweed'].includes(kind), lilyK = kind === 'lily';
  m.onBeforeCompile = (sh) => { sh.uniforms.uTime = G.uTime; sh.uniforms.uWind = G.uWind; sh.uniforms.uBend = G.uBend;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
attribute float aK; attribute float aShiv; uniform float uTime; uniform float uWind; uniform vec4 uBend;`).replace('#include <begin_vertex>', `#include <begin_vertex>
{ vec3 o = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]); float ph = o.x * 0.37 + o.z * 0.23, a = min(aK, 1.0);
  float sw = ${lilyK ? '0.0' : bendy ? '0.11' : '0.06'} * uWind * a;
  transformed.x += sin(uTime * 1.4 + ph) * sw * (1.0 + transformed.y * 0.08) + sin(uTime * 3.7 + ph * 2.0) * sw * 0.3;
  transformed.z += cos(uTime * 1.1 + ph * 1.3) * sw * 0.7;
  transformed.x += sin(uTime * 38.0) * aShiv * 0.12 * a; transformed.z += cos(uTime * 31.0) * aShiv * 0.1 * a;
  ${lilyK ? 'transformed.y += sin(uTime * 0.9 + ph) * 0.02;' : ''}
  ${bendy ? `{ vec2 d = o.xz - uBend.xy; float l = length(d), k = uBend.w * smoothstep(uBend.z, uBend.z * 0.2, l) * a; vec2 dir = d / max(l, 0.001);
    mat3 im = mat3(instanceMatrix); vec3 push = inverse(im) * vec3(dir.x, 0.0, dir.y); transformed.xz += push.xz * k * 0.55 * transformed.y; transformed.y -= k * 0.25 * transformed.y; }` : ''}
}`);
    // three.js multiplies every corner by the copy's colour. For flowers the copy's colour is meant for the flower heads only (aK = 2), so it is
    // divided out of the stems again
    if (kind === 'flowers') sh.vertexShader = sh.vertexShader.replace('#include <color_vertex>', `#include <color_vertex>
#ifdef USE_INSTANCING_COLOR
  if (aK < 1.5) vColor.xyz /= max(instanceColor.xyz, vec3(0.0001));
#endif`);
  };
  m.customProgramCacheKey = () => 'flora:' + kind; return (mats[kind] = m); }

const geos = {};
export function plant(parent, kind, list, o = {}) {
  if (!list.length) return null; if (!geos[kind]) geos[kind] = SPECIES[kind]().geometry();
  const geo = geos[kind].clone(), n = list.length; geo.setAttribute('aShiv', new THREE.InstancedBufferAttribute(new Float32Array(n), 1));
  const mesh = new THREE.InstancedMesh(geo, floraMat(kind), n), d = new THREE.Object3D(), cc = new THREE.Color();
  list.forEach(([x, y, z, s = 1, r = 0, tint], i) => { d.position.set(x, y, z); d.rotation.set(0, r, 0); d.scale.set(s, s * (0.9 + hash(x, z) * 0.25), s); d.updateMatrix(); mesh.setMatrixAt(i, d.matrix);
    if (tint) cc.set(tint); else cc.setHSL(0, 0, 0.9 + hash(z, x) * 0.16); mesh.setColorAt(i, cc); });
  mesh.castShadow = o.shadow ?? !['grass', 'flowers', 'lily', 'sedge', 'marram'].includes(kind); mesh.receiveShadow = true; mesh.name = 'flora:' + kind; mesh.userData.kind = kind; mesh.userData.list = list; parent.add(mesh); return mesh; }

export function bendFrom(x, z, r = 3, k = 1) { G.uBend.value.set(x, z, r, k); }
const shivering = new Set();
export function shiver(mesh, i) { const a = mesh.geometry.attributes.aShiv; a.array[i] = 1; a.needsUpdate = true; shivering.add(mesh); }
export function tickFlora(dt) { for (const m of shivering) { const a = m.geometry.attributes.aShiv; let any = false; for (let i = 0; i < a.count; i++) if (a.array[i] > 0) { a.array[i] = Math.max(0, a.array[i] - dt * 1.6); any = true; } a.needsUpdate = true; if (!any) shivering.delete(m); }
  const b = G.uBend.value; if (b.w > 0 && !G.bendHeld) b.w = Math.max(0, b.w - dt * 1.5); }

// ---- the Lookout Oak --------------------------------------------------------------------------------------------------------------------------
export function lookoutOak(parent, x, y, z) {
  const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); const b = new Boxes(), tr = '#5b4a3c', trD = '#4d3f33', L = ['#33754a', '#3c8050', '#2d6c42', '#458a56', '#2a6640'];
  b.box(0, 0, 0, 2.2, 7.5, 2.0, tr, { a: 0 }); b.box(0, -0.2, 0, 3.2, 1.2, 3.0, trD); for (const [rx, rz] of [[1.6, 0.4], [-1.5, -0.6], [0.3, 1.6], [-0.4, -1.6]]) b.box(rx, -0.1, rz, 1.0, 0.7, 1.0, trD, { ry: rx });
  // great limbs
  for (const [ax, ay, az, len, rz, ry] of [[1.6, 5.4, 0, 6, -1.0, 0], [-1.6, 5.8, 0.2, 5.5, 1.0, 0.2], [0, 6.2, 1.4, 5, -0.9, -1.6], [0.1, 6.0, -1.5, 5, 0.95, 1.5]]) b.box(ax, ay, az, 0.9, len, 0.9, tr, { rz, ry, a: 0.05 });
  const blobs = [[0, 9.5, 0, 9, 3.4, 8.5], [4.6, 8.2, 0.6, 5.2, 3, 5.4], [-4.5, 8.6, -0.4, 5.2, 3, 5.0], [0.5, 8.4, 4.4, 5.4, 2.8, 4.6], [-0.4, 8.8, -4.3, 5.2, 2.8, 4.6], [2.4, 11.8, 1.4, 5.4, 2.6, 4.8], [-2.2, 12.2, -1.2, 5, 2.4, 4.6], [0, 13.8, 0, 4, 1.8, 4], [5.2, 10.4, -2.4, 3.2, 2, 3], [-4.8, 10.6, 2.8, 3.4, 2, 3.2]];
  blobs.forEach(([bx, by, bz, w, h, d], i) => b.box(bx, by, bz, w, h, d, L[i % 5], { a: 0.2 + by / 30, top: jit(L[i % 5], i, 7, 0.14) }));
  const m = new THREE.Mesh(b.geometry(), floraMatPlain()); m.castShadow = m.receiveShadow = true; m.name = 'lookoutOak'; g.add(m);
  // the timber platform in its branches, facing east over the pool, with a rail, a ladder and the perch of the survey drone
  const p = new Boxes(), wd = '#9a7a58', wdD = '#7c5f43', py = 6.4;
  p.box(2.6, py, 0, 5.4, 0.25, 5.2, wd, { top: '#a8865f' }); for (const [sx, sz] of [[5.2, 2.5], [5.2, -2.5], [0.1, 2.5], [0.1, -2.5]]) p.box(sx, py + 0.25, sz, 0.18, 1.1, 0.18, wdD);
  p.box(5.2, py + 1.25, 0, 0.16, 0.14, 5.2, wd); p.box(2.65, py + 1.25, 2.5, 5.2, 0.14, 0.16, wd); p.box(2.65, py + 1.25, -2.5, 5.2, 0.14, 0.16, wd); p.box(5.2, py + 0.7, 0, 0.1, 0.1, 5.2, wd);
  for (const sx of [1.2, 4.0]) p.box(sx, 0.5, 2.3, 0.2, py - 0.5, 0.2, wdD);   // posts under the platform
  for (let k = 0; k < 9; k++) p.box(2.4, 0.4 + k * 0.7, 2.75, 0.9, 0.08, 0.12, wd); p.box(1.95, 0.2, 2.75, 0.12, py + 0.4, 0.12, wdD); p.box(2.85, 0.2, 2.75, 0.12, py + 0.4, 0.12, wdD);
  p.box(4.4, py + 0.25, -1.6, 0.9, 0.5, 0.9, '#6a6e72', { top: '#80868a' });   // the perch
  const pm = new THREE.Mesh(p.geometry(), new THREE.MeshLambertMaterial({ vertexColors: true })); pm.castShadow = pm.receiveShadow = true; pm.name = 'lookoutPlatform'; g.add(pm);
  return { group: g, tree: m, platform: { x: x + 2.6, y: y + py + 0.25, z }, perch: { x: x + 4.4, y: y + py + 0.75, z: z - 1.6 } }; }
let pmat = null; function floraMatPlain() { if (pmat) return pmat; pmat = new THREE.MeshLambertMaterial({ vertexColors: true });
  pmat.onBeforeCompile = (sh) => { sh.uniforms.uTime = G.uTime; sh.uniforms.uWind = G.uWind; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aK; uniform float uTime; uniform float uWind;').replace('#include <begin_vertex>', `#include <begin_vertex>
transformed.x += sin(uTime * 1.2 + position.y * 0.3) * 0.035 * uWind * aK * position.y * 0.15; transformed.z += cos(uTime * 0.9 + position.x * 0.2) * 0.03 * uWind * aK * position.y * 0.15;`); };
  pmat.customProgramCacheKey = () => 'flora:plainsway'; return pmat; }
export { floraMatPlain };
