// The materials of Power City and the helper that merges its many blocks into a few meshes. Nothing here is a level's business.
//
//   U                  the values every material of the city shares: the time, the night, the sky's colours, the child's colour, how lit each
//                      district is, the pointer over a window, a window that was clicked, the cloud shadows, how wet the ground is, and the mirror
//   Blocks             gathers boxes by material and merges them: new Blocks(); b.box(kind, x, z, w, d, y, h, colour, o); b.flush(parent)
//   M(hex), G(hex, k)  a lit material in one colour, and a glowing one (k above 1 makes it glow)
//   paleMat, brightMat the pale, see-through look of the Forecaster's guess, and the solid look of the real thing in the child's colour
import { THREE } from '../../level-kit/stage.js';
import { DISTRICTS, D } from './layout.js';

const C = (hex) => new THREE.Color(hex);
export const AMBER = '#ffb469';
// every material of the city reads these; the look, the city and the levels write them
export const U = {
  uTime: { value: 0 }, uNight: { value: 0 }, uWinK: { value: 0 }, uLampK: { value: 0 },
  uSkyTop: { value: C('#2f6fc0') }, uSkyMid: { value: C('#8fc0e8') }, uHorizon: { value: C('#ffd9b0') }, uSunDir: { value: new THREE.Vector3(0.5, 0.5, 0.5).normalize() },
  uChild: { value: C('#5fe3b0') }, uLit: { value: new Array(DISTRICTS.length).fill(1) },
  uHover: { value: new THREE.Vector4(0, -999, 0, 1.3) }, uBlink: { value: new THREE.Vector4(0, -999, 0, -10) },
  uShade: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 1, 0)) },
  uPanelGlow: { value: 0 }, uWet: { value: 0 }, uMirror: { value: null }, uMirrorMat: { value: new THREE.Matrix4() }, uFlash: { value: 0 },
};

const HEAD_V = `
attribute vec4 aA; attribute vec4 aB;
varying vec3 vLW; varying vec3 vNw; varying vec4 vA; varying vec4 vB; varying float vU;
`;
const HEAD_F = `
uniform float uTime; uniform float uNight; uniform float uWinK; uniform float uLampK; uniform vec3 uSkyTop; uniform vec3 uSkyMid; uniform vec3 uHorizon; uniform vec3 uSunDir;
uniform vec3 uChild; uniform float uLit[${DISTRICTS.length}]; uniform vec4 uHover; uniform vec4 uBlink; uniform vec4 uShade[8]; uniform float uPanelGlow; uniform float uWet; uniform sampler2D uMirror; uniform mat4 uMirrorMat; uniform float uFlash;
varying vec3 vLW; varying vec3 vNw; varying vec4 vA; varying vec4 vB; varying float vU;
float h21(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float litOf(float d) { float k = 1.0; for (int i = 0; i < ${DISTRICTS.length}; i++) { if (abs(float(i) - d) < 0.5) k = uLit[i]; } return k; }
float shadeAt(vec3 p) { float s = 0.0; for (int i = 0; i < 8; i++) { vec4 c = uShade[i]; if (c.w > 0.0) { vec2 q = (p.xz - c.xy) / c.z; s = max(s, c.w * (1.0 - smoothstep(0.55, 1.0, length(q)))); } } return s; }
`;
const WINDOW_AMBER = C(AMBER), WINDOW_WHITE = C('#e9f1ff');
// FACADE draws sandstone in courses and, where aA.y is above 0, rows of windows that light by district; COPPER draws seams; GROUND takes the cloud
// shadows and, when wet, a picture of the lit city from the mirror; PANEL is a solar panel that glints; all of them darken under a cloud's shadow
function patch(mat, kind) {
  mat.onBeforeCompile = (sh) => {
    for (const k of Object.keys(U)) sh.uniforms[k] = U[k];
    sh.defines = { ...(sh.defines || {}), [kind]: '' };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${HEAD_V}`).replace('#include <project_vertex>', `#include <project_vertex>
      { vec4 lw = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        lw = instanceMatrix * lw;
      #endif
        vLW = (modelMatrix * lw).xyz; vNw = normalize(mat3(modelMatrix) * objectNormal); vA = aA; vB = aB; vU = uv.x; }`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\n${HEAD_F}`).replace('#include <color_fragment>', `#include <color_fragment>
      vec3 em = vec3(0.0); float shd = shadeAt(vLW);
      #ifdef FACADE
      { vec3 n = normalize(vNw); float wall = 1.0 - step(0.6, abs(n.y)); vec2 f = vec2(vU, vLW.y);
        float row = floor(f.y / 0.55), off = mod(row, 2.0) * 0.6, bx = floor((f.x + off) / 1.25);
        float hn = h21(vec2(bx, row) + vA.w * 7.0);
        diffuseColor.rgb *= mix(1.0, 0.9 + 0.17 * hn, wall);
        float jy = smoothstep(0.0, 0.05, fract(f.y / 0.55)), jx = smoothstep(0.0, 0.035, fract((f.x + off) / 1.25));
        diffuseColor.rgb *= mix(1.0, mix(0.8, 1.0, jy * jx), wall * 0.85);
        float dist = vA.x, lit = litOf(dist);
        if (vA.y > 0.5 && wall > 0.5) {
          float bay = vA.y > 2.5 ? 3.2 : (vA.y > 1.5 ? 2.6 : 2.0), fl = vA.y > 2.5 ? 4.0 : 3.0, fw = vA.z;
          float nb = max(1.0, floor(fw / bay)), o0 = (fw - nb * bay) * 0.5, u = f.x - o0;
          vec2 cell = vec2(u / bay, (f.y - vB.x) / fl), id = floor(cell), q = fract(cell);
          float okRow = step(0.0, id.y) * step((id.y + 1.0) * fl + vB.x, vB.y + 0.02) * step(0.0, u) * step(u, nb * bay);
          float wx = vA.y > 2.5 ? 0.2 : 0.25, wy0 = vA.y > 2.5 ? 0.12 : 0.24;
          float inW = step(wx, q.x) * step(q.x, 1.0 - wx) * step(wy0, q.y) * step(q.y, 0.84) * okRow;
          float fr = step(wx - 0.06, q.x) * step(q.x, 1.06 - wx) * step(wy0 - 0.07, q.y) * step(q.y, 0.9) * okRow;
          float sill = step(wx - 0.08, q.x) * step(q.x, 1.08 - wx) * step(wy0 - 0.12, q.y) * step(q.y, wy0 - 0.06) * okRow;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.18, sill);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.12, 0.1), fr * (1.0 - inW));
          if (inW > 0.5) {
            float face = floor(n.x * 2.0 + n.z * 5.0 + 9.0), r = h21(id + vec2(face * 3.1, vA.w * 13.0)), r2 = h21(id.yx + vec2(face, 5.0 + vA.w));
            float on = step(r, lit * (0.55 + 0.45 * uWinK) + 0.0001) * step(0.001, lit);
            vec3 glass = mix(vec3(0.07, 0.2, 0.24), uSkyMid * 0.75, 0.3 + 0.35 * q.y) + vec3(0.5) * smoothstep(0.06, 0.0, abs(q.x - q.y * 0.8 - 0.05)) * (1.0 - uNight);
            float hov = 1.0 - smoothstep(0.6, 1.4, length(vLW - uHover.xyz));
            float since = uTime - uBlink.w, blink = (1.0 - step(1.1, length(vLW - uBlink.xyz))) * step(0.0, since) * step(since, 0.4);
            on = on * (1.0 - blink); on = max(on, (1.0 - step(1.1, length(vLW - uBlink.xyz))) * step(0.4, since) * step(since, 1.4));
            vec3 wc = abs(dist - ${D.hospital}.0) < 0.5 ? vec3(${WINDOW_WHITE.r.toFixed(3)}, ${WINDOW_WHITE.g.toFixed(3)}, ${WINDOW_WHITE.b.toFixed(3)}) : vec3(${WINDOW_AMBER.r.toFixed(3)}, ${WINDOW_AMBER.g.toFixed(3)}, ${WINDOW_AMBER.b.toFixed(3)});
            wc = mix(wc, wc * vec3(1.05, 0.86, 0.7), step(0.7, r2)); wc = mix(wc, vec3(1.0, 0.93, 0.82), step(0.9, r2) * (1.0 - step(0.5, abs(dist - ${D.hospital}.0))));
            float curtain = mix(1.0, 0.55 + 0.45 * smoothstep(0.35, 0.6, q.y), step(0.55, r2));
            diffuseColor.rgb = mix(glass, glass * 0.4, on * uWinK);
            em += wc * on * (0.1 + 2.5 * uWinK) * (0.75 + 0.5 * r) * curtain;
            em += vec3(0.9, 0.95, 1.0) * hov * 0.55 * (0.4 + uWinK);
          }
        }
        // warm light washing up the walls of a lit landmark at night
        em += vec3(${WINDOW_AMBER.r.toFixed(3)}, ${WINDOW_AMBER.g.toFixed(3)}, ${WINDOW_AMBER.b.toFixed(3)}) * vB.z * uLampK * lit * 0.5 * exp(-max(0.0, vLW.y - vB.x) / 5.0) * wall;
      }
      #endif
      #ifdef COPPER
      { float s = step(0.16, fract((vLW.x + vLW.z * 0.0001) * 1.4)); diffuseColor.rgb *= 0.84 + 0.16 * s; diffuseColor.rgb *= 0.92 + 0.14 * h21(floor(vLW.xz * 0.5) + vec2(floor(vLW.y), 2.0)); }
      #endif
      #ifdef PANEL
      { vec2 g = fract(vec2(vU * 1.6, vLW.y * 2.2 + vLW.z * 0.9)); float line = step(0.93, g.x) + step(0.92, g.y); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.75, 0.8, 0.86), clamp(line, 0.0, 1.0) * 0.6);
        vec3 v = normalize(cameraPosition - vLW), r = reflect(-v, normalize(vNw)); float gl = pow(max(dot(r, normalize(uSunDir)), 0.0), 24.0) * (1.0 - shd) * (1.0 - uNight);
        em += vec3(1.0, 0.95, 0.85) * gl * 2.2 + uChild * uPanelGlow * (0.25 + 1.4 * clamp(line, 0.0, 1.0)); }
      #endif
      #ifdef GROUND
      { if (uWet > 0.0) { vec4 c = uMirrorMat * vec4(vLW, 1.0); vec2 m = c.xy / c.w; m += vec2(sin(vLW.z * 3.1 + uTime * 0.6), cos(vLW.x * 2.7)) * 0.004;
          vec3 refl = texture2D(uMirror, clamp(m, 0.001, 0.999)).rgb; float puddle = smoothstep(0.35, 0.75, h21(floor(vLW.xz * 0.7)) * 0.6 + 0.4 * sin(vLW.x * 0.3) * sin(vLW.z * 0.4));
          diffuseColor.rgb *= 1.0 - 0.45 * uWet; em += refl * uWet * (0.28 + 0.5 * puddle); } }
      #endif
      diffuseColor.rgb *= 1.0 - 0.42 * shd;
      `).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += em;');
  };
  mat.customProgramCacheKey = () => 'pc-' + kind;
  return mat;
}
export const MAT = {
  stone: patch(new THREE.MeshLambertMaterial({ vertexColors: true }), 'FACADE'),
  copper: patch(new THREE.MeshLambertMaterial({ vertexColors: true }), 'COPPER'),
  plain: patch(new THREE.MeshLambertMaterial({ vertexColors: true }), 'PLAIN'),
  panel: patch(new THREE.MeshLambertMaterial({ vertexColors: true }), 'PANEL'),
  ground: patch(new THREE.MeshLambertMaterial({ color: '#ffffff' }), 'GROUND'),
};
// a material that glows: its colour by district, lamps only after dark (aA.y = 1), and the child's colour where aA.z = 1
const GLOW_HEAD = `attribute vec4 aA; varying vec4 vA; varying vec3 vLW;`;
export const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true });
glowMat.onBeforeCompile = (sh) => { for (const k of Object.keys(U)) sh.uniforms[k] = U[k];
  sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${GLOW_HEAD}`).replace('#include <project_vertex>', '#include <project_vertex>\n vA = aA; vLW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\n${HEAD_F.replace('varying vec3 vLW; varying vec3 vNw; varying vec4 vA; varying vec4 vB; varying float vU;', 'varying vec4 vA; varying vec3 vLW;')}`).replace('#include <color_fragment>', `#include <color_fragment>
    { float lit = litOf(vA.x); vec3 c = mix(diffuseColor.rgb, uChild * 3.2, vA.z); float lamp = mix(1.0, uLampK, vA.y);
      diffuseColor.rgb = mix(c * 0.07, c, lit * lamp) + c * 0.6 * (1.0 - step(1.6, length(vLW - uHover.xyz))) * lit; }`); };
glowMat.customProgramCacheKey = () => 'pc-glow';
export const glassMat = new THREE.MeshLambertMaterial({ color: '#2b6f78', transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide });
patch(glassMat, 'GLASS');

// ---- merging blocks ----------------------------------------------------------------------------------------------------------------------
// A box is written face by face so that each face knows its own width (for the windows), the district it belongs to, its window kind and its colour.
// o: dist (a district name), win (0 none, 1 homes, 2 wide, 3 hall), flood (0 to 1: warm light washing up the wall at night), lamp (1: glows only
// after dark), child (1: glows in the child's colour), top (false leaves out the top), bottom (true keeps the bottom), rot (turn about y)
const FACES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
const tmpC = new THREE.Color();
export class Blocks {
  constructor() { this.buckets = {}; this.seed = 0; }
  bucket(kind) { return (this.buckets[kind] ||= { p: [], n: [], uv: [], c: [], a: [], b: [] }); }
  box(kind, x, z, w, d, y, h, hex, o = {}) {
    const B = this.bucket(kind), dist = o.dist != null ? D[o.dist] ?? 0 : 0, seed = (this.seed = (this.seed + 0.6180339) % 1);
    tmpC.set(hex); if (o.k) tmpC.multiplyScalar(o.k); const rot = o.rot || 0, cs = Math.cos(rot), sn = Math.sin(rot);
    const hw = w / 2, hd = d / 2;
    for (let f = 0; f < 6; f++) { const [nx, ny, nz] = FACES[f]; if (ny > 0 && o.top === false) continue; if (ny < 0 && !o.bottom) continue;
      // the four corners of the face in local space, counter-clockwise seen from outside, and the width of the face
      let q, fw;
      if (nx) { const s = nx; q = [[s * hw, 0, s * hd], [s * hw, 0, -s * hd], [s * hw, h, -s * hd], [s * hw, h, s * hd]]; fw = d; }
      else if (nz) { const s = nz; q = [[-s * hw, 0, s * hd], [s * hw, 0, s * hd], [s * hw, h, s * hd], [-s * hw, h, s * hd]]; fw = w; }
      else if (ny > 0) { q = [[-hw, h, hd], [hw, h, hd], [hw, h, -hd], [-hw, h, -hd]]; fw = w; }
      else { q = [[-hw, 0, -hd], [hw, 0, -hd], [hw, 0, hd], [-hw, 0, hd]]; fw = w; }
      const us = [0, fw, fw, 0], tri = [0, 1, 2, 0, 2, 3], wnx = nx * cs + nz * sn, wnz = -nx * sn + nz * cs;
      for (const i of tri) { const [lx, ly, lz] = q[i]; B.p.push(x + lx * cs + lz * sn, y + ly, z - lx * sn + lz * cs); B.n.push(wnx, ny, wnz); B.uv.push(us[i], 0); B.c.push(tmpC.r, tmpC.g, tmpC.b);
        B.a.push(dist, ny ? 0 : (o.win || 0), fw, seed); B.b.push(y, y + h, o.flood || 0, 0);
        if (kind === 'glow') { B.a[B.a.length - 3] = o.lamp || 0; B.a[B.a.length - 2] = o.child || 0; } } }
    return this;
  }
  // a slab sloping up from front to back, for a roof face or a solar panel: w wide across x, d deep along z before turning, tilted by tilt
  tilted(kind, x, z, w, d, y, t, tilt, hex, o = {}) { const g = new THREE.BoxGeometry(w, t, d); g.rotateX(tilt); if (o.rot) g.rotateY(o.rot); g.translate(x, y, z); return this.geo(kind, g, hex, o); }
  // any geometry, already placed in the parent's space
  geo(kind, g, hex, o = {}) { const B = this.bucket(kind), dist = o.dist != null ? D[o.dist] ?? 0 : 0, gi = g.index ? g.toNonIndexed() : g, P = gi.attributes.position, N = gi.attributes.normal, UV = gi.attributes.uv;
    tmpC.set(hex); if (o.k) tmpC.multiplyScalar(o.k); const seed = (this.seed = (this.seed + 0.6180339) % 1);
    for (let i = 0; i < P.count; i++) { B.p.push(P.getX(i), P.getY(i), P.getZ(i)); B.n.push(N.getX(i), N.getY(i), N.getZ(i)); B.uv.push(UV ? UV.getX(i) * (o.uvScale || 1) : 0, 0); B.c.push(tmpC.r, tmpC.g, tmpC.b);
      B.a.push(dist, kind === 'glow' ? (o.lamp || 0) : (o.win || 0), kind === 'glow' ? (o.child || 0) : 1, seed); B.b.push(0, 0, o.flood || 0, 0); }
    return this; }
  flush(parent, { shadow = true } = {}) { const out = {};
    for (const [kind, B] of Object.entries(this.buckets)) { if (!B.p.length) continue; const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(B.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(B.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(B.uv, 2));
      g.setAttribute('color', new THREE.Float32BufferAttribute(B.c, 3)); g.setAttribute('aA', new THREE.Float32BufferAttribute(B.a, 4)); g.setAttribute('aB', new THREE.Float32BufferAttribute(B.b, 4)); g.computeBoundingSphere();
      const mat = kind === 'glow' ? glowMat : kind === 'glass' ? glassMat : MAT[kind]; const m = new THREE.Mesh(g, mat);
      m.castShadow = shadow && kind !== 'glow' && kind !== 'glass'; m.receiveShadow = kind !== 'glow'; parent.add(m); out[kind] = m; }
    this.buckets = {}; return out; }
}

// ---- single materials for the things that move ------------------------------------------------------------------------------------------
const cache = new Map();
export const M = (hex, o = {}) => { const k = 'm' + hex + (o.op || '') + (o.side || ''); if (!cache.has(k)) { const m = new THREE.MeshLambertMaterial({ color: hex }); if (o.op) { m.transparent = true; m.opacity = o.op; m.depthWrite = false; } if (o.side) m.side = THREE.DoubleSide; cache.set(k, m); } return cache.get(k); };
// a glowing colour: k above about 1.2 glows
export const G = (hex, k = 1, o = {}) => { const key = 'g' + hex + k + (o.op || '') + (o.add ? 'a' : ''); if (!cache.has(key)) { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), fog: o.fog ?? true }); if (o.op) { m.transparent = true; m.opacity = o.op; m.depthWrite = false; } if (o.add) { m.blending = THREE.AdditiveBlending; m.transparent = true; m.depthWrite = false; } cache.set(key, m); } return cache.get(key); };
// a material that glows in the child's colour and follows it when it changes
const childMats = []; export const childGlow = (k = 3, o = {}) => { const m = new THREE.MeshBasicMaterial({ color: U.uChild.value.clone().multiplyScalar(k), transparent: !!o.op || !!o.add, opacity: o.op ?? 1, depthWrite: !(o.op || o.add), blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending }); m.userData.k = k; childMats.push(m); return m; };
export const setChildColour = (hex) => { U.uChild.value.set(hex); for (const m of childMats) m.color.copy(U.uChild.value).multiplyScalar(m.userData.k); };

// ---- the guess and the real thing --------------------------------------------------------------------------------------------------------
// The Forecaster's guess is pale: paper-white and a little see-through. The real thing is bright and solid in the child's colour (DIRECTION.md section 2)
export const PALE = '#f4f1e8';
export const paleMat = () => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(PALE).multiplyScalar(1.05), transparent: true, opacity: 0.42, depthWrite: false }); m.userData.pale = true; return m; };
export const brightMat = (k = 2.4) => childGlow(k);
// a soft band round a guess that is not sure: a wide glow that fades to nothing at its edges
let bandTex = null; export function bandTexture() { if (bandTex) return bandTex; const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 4, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,0.75)'); g.addColorStop(0.55, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); bandTex = new THREE.CanvasTexture(c); return bandTex; }
// a round soft light, for pools of lamplight on the ground, glows and sparks
let dotTex = null; export function dotTexture() { if (dotTex) return dotTex; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.55)'); g.addColorStop(0.6, 'rgba(255,255,255,0.14)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); dotTex = new THREE.CanvasTexture(c); dotTex.colorSpace = THREE.SRGBColorSpace; return dotTex; }
