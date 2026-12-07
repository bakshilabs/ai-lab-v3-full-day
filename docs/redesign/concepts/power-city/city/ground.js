// The ground of Power City, the Mirror Canal's water, and the land beyond the plot with the neighbours small in the distance (DIRECTION.md section 4).
//   buildGround(parent)        the plot's ground: grass in three greens, pale paving, the streets in setts, the tram rails, the quays and the canal cut out
//   buildWater(parent)         the canal's dark still water, which shows the mirror's picture with soft ripples; ripple(x, z) rings it where it was clicked
//   buildLand(parent, b)       the pale fields running to the horizon, the far hills, the roads out, and the five towns of the chapter
import { THREE } from '../../level-kit/stage.js';
import { U, MAT, Blocks } from './mats.js';
import { PLACES, LINES, inPlot, rect, NEIGHBOURS, SQ } from './layout.js';

const X0 = -100, Z0 = -80, GW = 200, GD = 160, PX = 10;
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
export function buildGround(parent) {
  const cv = document.createElement('canvas'); cv.width = GW * PX; cv.height = GD * PX; const x = cv.getContext('2d');
  const px = (wx) => (wx - X0) * PX, pz = (wz) => (wz - Z0) * PX, fill = (col, x1, z1, x2, z2) => { x.fillStyle = col; x.fillRect(px(x1), pz(z1), (x2 - x1) * PX, (z2 - z1) * PX); };
  const R = (q, col, m = 0) => fill(col, q.x1 + m, q.z1 + m, q.x2 - m, q.z2 - m);
  // the fields beyond the plot, then the plot's grass in three greens, square by square, with small patches
  x.fillStyle = '#b8c98a'; x.fillRect(0, 0, cv.width, cv.height);
  const greens = ['#78b552', '#6aa848', '#86bf5c', '#5f9c44'];
  for (let i = 0; i < GW / 2; i++) for (let j = 0; j < GD / 2; j++) { const wx = X0 + i * 2, wz = Z0 + j * 2, c = Math.round(wx / SQ + 14), r = Math.round(wz / SQ + 11), inside = ((wx / 6 + 0.5) / 14) ** 2 + ((wz / 6 + 0.5) / 10.5) ** 2 < 1.02;
    x.fillStyle = inside ? greens[Math.floor(hash(i >> 1, j >> 1) * 3.2 + hash(i, j) * 0.8)] : ['#b8c98a', '#c4cf92', '#aec283', '#c9c88e'][Math.floor(hash(i >> 3, j >> 3) * 4)]; x.fillRect(px(wx), pz(wz), 2 * PX + 1, 2 * PX + 1); }
  // pale paving: the streets, the square, the quays and the yards
  const PAVE = '#e4d8c2', SETTS = '#b9a98f', KERB = '#d2c2a4';
  const street = (q, along) => { R(q, PAVE); fill(SETTS, along ? q.x1 : q.x1 + 1.4, along ? q.z1 + 1.4 : q.z1, along ? q.x2 : q.x2 - 1.4, along ? q.z2 - 1.4 : q.z2); };
  street(rect(7, 14, 27, 14), true); street(rect(14, 3, 14, 20), false); street(rect(15, 3, 27, 3), true);
  street({ x1: -48, x2: -42, z1: 3, z2: 51 }, false);   // a lane down the west of the Lantern Quarter
  street({ x1: -87, x2: -45, z1: 15, z2: 21 }, true);  // Lantern Street runs on west to the ridge as a path
  R(rect(15, 12, 17, 13), '#e8dcc6'); R(rect(9, 12, 13, 12), '#e0d4bc'); R(rect(4, 12, 8, 12), '#d8ccb4');
  // the square's pattern: rings round the fountain and a border
  { const cx = px(12), cz = pz(9); for (let k = 7; k > 0; k--) { x.fillStyle = k % 2 ? '#efe4ce' : '#d9c9ab'; x.beginPath(); x.arc(cx, cz, k * 0.9 * PX, 0, Math.PI * 2); x.fill(); }
    x.strokeStyle = '#c9b796'; x.lineWidth = 6; x.strokeRect(px(3.5), pz(3.5), 17 * PX, 11 * PX); }
  // the quays on both banks, and the yards in front of the halls
  fill('#d6c6a6', -64, -4, 58, -2); fill('#d6c6a6', -64, 2, 58, 4); fill(PAVE, 15, -16, 22, -4); fill('#dccfb6', 21, -18, 40, -15.5);
  // yards and paving under the buildings of the plot
  for (const k of ['gridHall', 'jarHall', 'hospital', 'tramDepot', 'school', 'tallHouse', 'bakery', 'cornerHouse', 'neonRowWest', 'neonRowEast', 'waterTower', 'engineHouse']) R(PLACES[k], '#d4c6ab');
  R(PLACES.stadium, '#cbbd9f'); fill('#cfc2a4', -33, 3.2, -21, 8.6); /* the school's playground, behind it */ R(PLACES.lanternQuarter, '#d8cbb2');
  fill('#a07a50', -36, 4.5, -30, 8);   // a sandpit in the playground
  R(PLACES.glasshouses, '#cdbf9e'); R(PLACES.sunTerraces, '#9a8a6a');
  // tram rails along the whole street, with their sleepers
  for (let wx = -45; wx < 100; wx += 0.8) fill('#8a7a66', wx, 17.1, wx + 0.35, 18.9);
  for (const z of [17.35, 18.65]) fill('#5d5d66', -45, z - 0.09, 100, z + 0.09);
  // paths through the parks on the edge
  x.strokeStyle = '#d9cba9'; x.lineWidth = 1.6 * PX; x.beginPath(); x.moveTo(px(-40), pz(-30)); x.quadraticCurveTo(px(-30), pz(-12), px(-44), pz(-4)); x.stroke();
  x.beginPath(); x.moveTo(px(60), pz(-12)); x.quadraticCurveTo(px(70), pz(4), px(62), pz(14)); x.stroke();
  // the canal is cut out, so that the water below shows through
  x.clearRect(px(-63), pz(-2), 120 * PX, 4 * PX);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mat = MAT.ground; mat.map = tex; mat.alphaTest = 0.5;
  const g = new THREE.Mesh(new THREE.PlaneGeometry(GW, GD), mat); g.rotation.x = -Math.PI / 2; g.position.set(X0 + GW / 2, 0, Z0 + GD / 2); g.receiveShadow = true; parent.add(g);
  return g;
}

// ---- the canal's water ---------------------------------------------------------------------------------------------------------------------
const WV = `varying vec3 vW;
#include <fog_pars_vertex>
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 mvPosition = viewMatrix * w; gl_Position = projectionMatrix * mvPosition;
#include <fog_vertex>
}`;
const WF = `uniform sampler2D uMirror; uniform mat4 uMirrorMat; uniform float uTime; uniform vec3 uDeep; uniform vec4 uRipple; uniform float uRain; varying vec3 vW;
#include <fog_pars_fragment>
void main() { vec2 w = vW.xz; float n1 = sin(w.x * 1.3 + uTime * 0.7) * sin(w.y * 2.3 - uTime * 0.5), n2 = sin(w.x * 3.9 - uTime * 1.3 + w.y * 1.7) * 0.5, n3 = sin(w.x * 9.0 + w.y * 7.0 + uTime * 3.0) * uRain;
  vec2 dist = vec2(n1 + n2 + n3, n1 - n2 + n3) * (0.0045 + 0.004 * uRain);
  float d = length(w - uRipple.xy), s = uTime - uRipple.z, ring = 0.0; if (s > 0.0 && s < 4.0) ring = sin(d * 5.0 - s * 7.0) * exp(-s * 1.1) * (1.0 - smoothstep(s * 2.2, s * 2.2 + 1.2, d));
  dist += normalize(w - uRipple.xy + vec2(0.0001)) * ring * 0.022;
  vec4 c = uMirrorMat * vec4(vW, 1.0); vec2 uv = clamp(c.xy / c.w + dist, 0.002, 0.998); vec3 refl = texture2D(uMirror, uv).rgb;
  vec3 view = normalize(cameraPosition - vW); float fres = 0.55 + 0.45 * pow(1.0 - max(view.y, 0.0), 2.5);
  vec3 col = mix(uDeep, refl, fres) + vec3(0.6, 0.7, 0.8) * max(ring, 0.0) * 0.12;
  gl_FragColor = vec4(col, 1.0);
#include <fog_fragment>
}`;
export function buildWater(parent) {
  const c = PLACES.canal, u = Object.assign(THREE.UniformsUtils.clone(THREE.UniformsLib.fog), { uMirror: U.uMirror, uMirrorMat: U.uMirrorMat, uTime: U.uTime, uDeep: { value: new THREE.Color('#0d2a36') }, uRipple: { value: new THREE.Vector4(0, 0, -10, 0) }, uRain: { value: 0 } });
  const mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: WV, fragmentShader: WF, fog: true });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(c.w, 4.2, 1, 1), mat); m.rotation.x = -Math.PI / 2; m.position.set(c.x, c.water, 0); m.receiveShadow = false; parent.add(m);
  // the stone walls of the canal and its bed
  const b = new Blocks(); for (const s of [-1, 1]) b.box('plain', c.x, s * 2.05, c.w, 0.1, -1.6, 1.6, '#a89474'); b.box('plain', c.x, 0, c.w, 4.2, -1.7, 0.1, '#1a2a30'); for (const s of [-1, 1]) b.box('plain', s < 0 ? c.x1 : c.x2, 0, 0.1, 4.2, -1.6, 1.6, '#a89474'); b.flush(parent);
  return { mesh: m, uniforms: u, ripple(x, z) { u.uRipple.value.set(x, z, U.uTime.value, 0); }, setRain(k) { u.uRain.value = k; }, setDeep(hex) { u.uDeep.value.set(hex); } };
}

// ---- the land beyond the plot ---------------------------------------------------------------------------------------------------------------
export function buildLand(parent) {
  const g = new THREE.Group(); parent.add(g);
  // the quilt of pale fields with hedges, on a great disc
  const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const x = cv.getContext('2d'); x.fillStyle = '#b7c78a'; x.fillRect(0, 0, 1024, 1024);
  const F = ['#bfcf90', '#c9d197', '#aebf80', '#d2cf96', '#b4c986', '#c2c88a', '#a9bc7c'];
  for (let i = 0; i < 26; i++) for (let j = 0; j < 26; j++) { const w = 40, a = i * w + (hash(i, j) - 0.5) * 8, b2 = j * w + (hash(j, i) - 0.5) * 8; x.fillStyle = F[Math.floor(hash(i * 3, j * 7) * F.length)]; x.fillRect(a, b2, w - 2, w - 2);
    if (hash(i, j * 5) > 0.55) { x.fillStyle = 'rgba(80,100,50,0.18)'; for (let k = 0; k < 6; k++) x.fillRect(a, b2 + k * 6 + 2, w - 2, 1.5); } }
  x.strokeStyle = '#6f8a4a'; x.lineWidth = 2.2; for (let i = 0; i <= 26; i++) { x.beginPath(); x.moveTo(i * 40 - 1, 0); x.lineTo(i * 40 - 1, 1024); x.stroke(); x.beginPath(); x.moveTo(0, i * 40 - 1); x.lineTo(1024, i * 40 - 1); x.stroke(); }
  // the roads out: east to Eco Town, north-east to Sky Routes, south to Robot Farm
  const S = 1024 / 800, P = (wx, wz) => [(wx + 400) * S, (wz + 400) * S]; x.strokeStyle = '#cdbf9e'; x.lineWidth = 6 * S;
  for (const pts of [[[80, 18], [170, 22], [260, 14], [400, 10]], [[80, -48], [160, -100], [240, -170]], [[0, 62], [12, 140], [60, 260], [90, 400]]]) { x.beginPath(); x.moveTo(...P(...pts[0])); for (const p of pts.slice(1)) x.lineTo(...P(...p)); x.stroke(); }
  x.fillStyle = '#5a9ec8'; x.beginPath(); x.moveTo(...P(140, -400)); x.bezierCurveTo(...P(150, -80), ...P(200, 60), ...P(150, 400)); x.lineTo(...P(160, 400)); x.bezierCurveTo(...P(212, 60), ...P(162, -80), ...P(152, -400)); x.fill();
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  // the disc has a hole where the plot's own ground lies, so that it never covers the canal's water
  const shape = new THREE.Shape(); shape.absarc(0, 0, 400, 0, Math.PI * 2, false); const hole = new THREE.Path(); hole.moveTo(X0 + 0.5, -(Z0 + 0.5)); hole.lineTo(X0 + GW - 0.5, -(Z0 + 0.5)); hole.lineTo(X0 + GW - 0.5, -(Z0 + GD - 0.5)); hole.lineTo(X0 + 0.5, -(Z0 + GD - 0.5)); hole.lineTo(X0 + 0.5, -(Z0 + 0.5)); shape.holes.push(hole);
  const dg = new THREE.ShapeGeometry(shape, 64), uvA = dg.attributes.uv, pA = dg.attributes.position; for (let i = 0; i < pA.count; i++) uvA.setXY(i, (pA.getX(i) + 400) / 800, (pA.getY(i) + 400) / 800);
  tex.flipY = true; const disc = new THREE.Mesh(dg, new THREE.MeshLambertMaterial({ map: tex })); disc.rotation.x = -Math.PI / 2; disc.position.y = -0.02; disc.receiveShadow = true; g.add(disc);
  // a ring of soft far hills, bluer and paler with distance
  const b = new Blocks();
  for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2, r = 300 + hash(i, 3) * 60, h = 10 + hash(i, 9) * 22, w = 50 + hash(i, 5) * 40;
    const bearing = a; if (Math.cos(a) > 0.6 && Math.abs(Math.sin(a)) < 0.5) continue; // leave the east open for the towns
    b.box('plain', Math.cos(a) * r, Math.sin(a) * r, w, w * 0.7, -2, h, ['#8fae78', '#9ab884', '#86a874'][i % 3], { rot: -bearing });
    b.box('plain', Math.cos(a) * r, Math.sin(a) * r, w * 0.6, w * 0.45, h - 2, h * 0.4, ['#9ab884', '#a6c08e'][i % 2], { rot: -bearing }); }
  // small woods and farms out on the fields
  for (let i = 0; i < 70; i++) { const a = hash(i, 1) * Math.PI * 2, r = 110 + hash(i, 2) * 180, wx = Math.cos(a) * r, wz = Math.sin(a) * r; if (Math.abs(wz) < 30 && wx > 60) continue;
    const n = 2 + Math.floor(hash(i, 4) * 4); for (let k = 0; k < n; k++) { const tx = wx + (hash(i, k + 10) - 0.5) * 12, tz = wz + (hash(i, k + 20) - 0.5) * 12, th = 3 + hash(i, k) * 3; b.box('plain', tx, tz, 0.6, 0.6, 0, th * 0.4, '#6a4a30'); b.box('plain', tx, tz, th * 0.9, th * 0.9, th * 0.35, th * 0.8, ['#4f8a3a', '#5a9a44', '#3f7a34'][k % 3]); } }
  b.flush(g);
  return g;
}

// ---- the five towns of the chapter, drawn a little larger than life (DIRECTION.md section 14) -------------------------------------------------
// Each is placed at its bearing and distance from the Grid Hall. Their windows light at dusk. names: skyTower, clockTower, ecoTown, rangerStation, redBarn
export function buildNeighbours(parent) {
  const out = {}, hub = [PLACES.gridHall.x, PLACES.gridHall.z];
  const at = (n) => { const a = n.bearing * Math.PI / 180; return [hub[0] + Math.cos(a) * n.dist, hub[1] + Math.sin(a) * n.dist]; };
  const town = (name, build) => { const g = new THREE.Group(); const [x, z] = at(NEIGHBOURS[name]); g.position.set(x, 0, z); g.rotation.y = Math.atan2(x - hub[0], z - hub[1]) + Math.PI; parent.add(g); const b = new Blocks(); build(b, g); b.flush(g); out[name] = g; return g; };
  const W = (b, x, z, w, d, y, h) => b.box('glow', x, z, w, d, y, h, '#ffb469', { lamp: 1, k: 2.4 });
  // Eco Town in its valley: small white homes with red and blue roofs, the family's home among them, and solar roofs
  town('ecoTown', (b) => { for (const s of [-1, 1]) b.box('plain', s * 34, 0, 26, 60, 0, 12, '#8fb070'), b.box('plain', s * 34, 0, 16, 44, 12, 6, '#9ab87a');
    for (let i = 0; i < 16; i++) { const x = (hash(i, 1) - 0.5) * 36, z = (hash(i, 2) - 0.5) * 40, w = 4.5, h = 4 + hash(i, 3) * 2.5; b.box('plain', x, z, w, w, 0, h, ['#fbf4e4', '#f4ead2', '#fff8ea'][i % 3]); b.box('plain', x, z, w + 0.6, w + 0.6, h, 1.4, ['#d2553a', '#3f78b5', '#c8643f', '#2e9b5a'][i % 4]); W(b, x, z, w + 0.1, 1, h * 0.4, 1.1); } });
  // the Sky Tower of Sky Routes: a slim tower with a glass room at the top and a beam
  town('skyTower', (b) => { b.box('plain', 0, 0, 6, 6, 0, 62, '#3b4a66'); b.box('plain', 0, 0, 13, 13, 62, 2, '#1f2a44'); b.box('glass', 0, 0, 12, 12, 64, 6, '#9fd8ee'); b.box('glow', 0, 0, 11, 11, 64.5, 5, '#bfe8ff', { lamp: 1, k: 1.6 }); b.box('plain', 0, 0, 13, 13, 70, 1.2, '#1f2a44');
    for (let y = 8; y < 60; y += 6) W(b, 0, 0, 6.2, 6.2, y, 0.7); for (const [x, z, h] of [[-12, 6, 22], [10, -8, 28], [14, 10, 16]]) { b.box('plain', x, z, 8, 8, 0, h, '#dfe3e8'); W(b, x, z, 8.2, 8.2, h * 0.5, 1); } });
  // City Streets' clock tower, with a digital clock that glows
  town('clockTower', (b) => { b.box('plain', 0, 0, 8, 8, 0, 30, '#b5553a'); b.box('plain', 0, 0, 9.4, 9.4, 30, 1.2, '#e8dcc4'); b.box('plain', 0, 0, 6, 6, 31.2, 5, '#b5553a'); b.box('plain', 0, 0, 1, 1, 36, 3, '#2a2a33');
    b.box('plain', 0, 0, 8.4, 8.4, 22, 5, '#1f2a44'); b.box('glow', 0, 0, 8.6, 6.4, 23, 3, '#9ef0ff', { lamp: 1, k: 1.8 }); for (const [x, z, h] of [[-14, 4, 14], [13, -4, 18], [-10, -12, 11], [12, 12, 12]]) { b.box('plain', x, z, 9, 9, 0, h, ['#e9a66b', '#dfe3e8', '#c9573f'][Math.abs(x) % 3]); W(b, x, z, 9.2, 9.2, h * 0.5, 1); } });
  // the Ranger Station of the river reserve, on stilts among trees
  town('rangerStation', (b) => { for (const [x, z] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) b.box('plain', x, z, 0.8, 0.8, 0, 5, '#6a4a30'); b.box('plain', 0, 0, 9, 9, 5, 5, '#a8784a'); b.box('plain', 0, 0, 10.5, 10.5, 10, 1.4, '#3f7a4a'); b.box('plain', 0, 0, 7, 7, 11.4, 1.4, '#3f7a4a'); W(b, 0, 0, 9.2, 9.2, 6.6, 1.6);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, r = 12 + hash(i, 1) * 8, x = Math.cos(a) * r, z = Math.sin(a) * r, h = 6 + hash(i, 2) * 6; b.box('plain', x, z, 1, 1, 0, h * 0.4, '#5a3a24'); b.box('plain', x, z, h * 0.8, h * 0.8, h * 0.35, h * 0.9, ['#3f7a34', '#4f8a3a', '#2f6a3a'][i % 3]); } });
  // the red barn of Robot Farm, with a silo
  town('redBarn', (b) => { b.box('plain', 0, 0, 16, 11, 0, 9, '#b8322a'); b.box('plain', 0, 0, 16.6, 6, 9, 3, '#8a2a24'); b.box('plain', 0, 0, 16.6, 2, 12, 2, '#8a2a24'); b.box('plain', 0, 5.6, 5, 0.3, 0, 6, '#f2ece0'); b.box('plain', 0, 5.7, 4.2, 0.3, 0.2, 5.4, '#8a2a24');
    b.box('plain', 12, 0, 6, 6, 0, 15, '#cfd4dc'); b.box('plain', 12, 0, 6.6, 6.6, 15, 1.4, '#9aa2ae'); W(b, 0, 5.75, 3, 0.2, 3, 2); W(b, -5, 5.75, 1.6, 0.2, 5, 1.6); W(b, 5, 5.75, 1.6, 0.2, 5, 1.6); } );
  return out;
}
