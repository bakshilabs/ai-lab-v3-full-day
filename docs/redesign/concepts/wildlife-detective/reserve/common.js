// Helpers that the reserve's own files share. A level does not need this file, except mistify() for things it adds itself.
//
//   G             the values that every material of the reserve shares: the time, the sun, the haze, the mist, the wind, the wetness of rain,
//                 the night, and the places where the pointer has parted the mist or bent the reeds
//   mistify(root) teaches every material inside root the reserve's air: haze that is brighter towards the sun, and mist that lies low on the
//                 water and drifts. The reserve calls it on itself; a level may call it on what it adds (it does no harm twice)
//   Boxes         builds many blocks into one shape with colours at the corners, so that the reserve draws in few calls
//   col(hex)      a colour; jit(hex, a, b, k) a colour moved a little in lightness by the numbers a and b, for the quilted look of the blocks
import { THREE, hash } from '../../level-kit/blocks.js';
export { THREE, hash };
const C = (h) => new THREE.Color(h);
export const col = C;
export const G = {
  uTime: { value: 0 }, uSunDir: { value: new THREE.Vector3(0.6, 0.4, -0.3).normalize() }, uSunCol: { value: C('#ffd2b0') },
  uFogCol: { value: C('#c9d8e4') }, uFogSun: { value: C('#ffd9c0') }, uFogD: { value: 0.006 },
  uMistA: { value: 0 }, uMistB: { value: 0.6 }, uMistCol: { value: C('#f4f1f2') }, uMistTex: { value: null }, uMistRect: { value: new THREE.Vector4(-150, -130, 300, 260) },
  uStory: { value: 0 }, uHoles: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 1, 0)) },
  uWind: { value: 0.6 }, uWet: { value: 0 }, uNight: { value: 0 }, uBend: { value: new THREE.Vector4(0, 0, 0, 0) },
};
// ---- the air: haze towards the sun, and the mist -------------------------------------------------------------------------------------
// The mist is worked out along the line from the eye to each point, thick at the water and thinning upwards (exp(-B * height)), shaped by a
// picture of where it may lie (uMistTex: red is the weather's mist, green is the story's mist of not knowing) and moved by slow noise.
export const AIR = /* glsl */`
uniform float uTime; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uFogCol; uniform vec3 uFogSun; uniform float uFogD;
uniform float uMistA; uniform float uMistB; uniform vec3 uMistCol; uniform sampler2D uMistTex; uniform vec4 uMistRect; uniform float uStory; uniform vec4 uHoles[8];
float airH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float airN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(airH(i), airH(i + vec2(1.0, 0.0)), f.x), mix(airH(i + vec2(0.0, 1.0)), airH(i + vec2(1.0, 1.0)), f.x), f.y); }
vec2 mistAt(vec2 xz) { vec2 uv = (xz - uMistRect.xy) / uMistRect.zw; vec4 m = texture2D(uMistTex, clamp(uv, 0.0, 1.0));
  float hole = 1.0; for (int i = 0; i < 8; i++) { vec4 h = uHoles[i]; hole *= 1.0 - h.w * smoothstep(h.z, h.z * 0.35, distance(xz, h.xy)); }
  return vec2(m.r, m.g) * hole; }
vec3 airMix(vec3 c, vec3 w) {
  vec3 d = w - cameraPosition; float L = length(d); vec3 vd = d / max(L, 0.0001);
  float sunK = pow(max(dot(vd, uSunDir), 0.0), 5.0);
  // the mist
  vec2 mm = (mistAt(w.xz) + mistAt(mix(w.xz, cameraPosition.xz, 0.5)) * 0.6 + mistAt(cameraPosition.xz) * 0.25) / 1.85;
  float drift = 0.45 + 0.85 * airN(w.xz * 0.045 + vec2(uTime * 0.06, uTime * 0.025)) * airN(w.xz * 0.11 - vec2(uTime * 0.035, -uTime * 0.05) + 3.0);
  float cy = max(cameraPosition.y, -0.5), py = max(w.y, -0.5), dy = py - cy;
  float B = uMistB, mx = abs(dy) > 0.05 ? (exp(-B * cy) - exp(-B * py)) / (B * dy) : exp(-B * cy);
  float weather = 1.0 - exp(-uMistA * mm.x * drift * L * mx);
  float Bs = 0.75, ms = abs(dy) > 0.05 ? (exp(-Bs * cy) - exp(-Bs * py)) / (Bs * dy) : exp(-Bs * cy);
  float story = 1.0 - exp(-uStory * mm.y * (0.55 + 0.6 * drift) * L * ms * 0.9);
  float mist = max(weather, story);
  vec3 mc = mix(uMistCol, uMistCol * 0.6 + uSunCol * 0.45, sunK * 0.45);
  c = mix(c, mc, clamp(mist, 0.0, 1.0));
  // the haze of distance
  float f = 1.0 - exp(-uFogD * uFogD * L * L);
  return mix(c, mix(uFogCol, uFogSun, sunK), f);
}`;
const done = new WeakSet();
function patchOne(m) {
  if (done.has(m) || m.isShaderMaterial || m.isSpriteMaterial || m.isLineBasicMaterial || m.userData.noAir) return; done.add(m);
  const prev = m.onBeforeCompile, prevKey = m.customProgramCacheKey;
  m.onBeforeCompile = function (sh, r) { prev.call(this, sh, r);
    if (!sh.vertexShader.includes('#include <project_vertex>') || !sh.fragmentShader.includes('#include <fog_fragment>')) return;
    for (const k of Object.keys(G)) sh.uniforms[k] = G[k];
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAirW;').replace('#include <project_vertex>', `#include <project_vertex>
{ vec4 aw = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  aw = instanceMatrix * aw;
#endif
  vAirW = (modelMatrix * aw).xyz; }`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vAirW;\n${AIR}`).replace('#include <fog_fragment>', 'gl_FragColor.rgb = airMix(gl_FragColor.rgb, vAirW);');
  };
  m.customProgramCacheKey = function () { return prevKey.call(this) + '|air'; };
  m.fog = true; m.needsUpdate = true;
}
export function mistify(root) { root.traverse((o) => { if (!o.material) return; for (const m of [].concat(o.material)) patchOne(m); }); return root; }

// ---- many blocks in one shape ------------------------------------------------------------------------------------------------------------
const CORN = [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1], [-1, 1, -1], [-1, 1, 1], [-1, -1, -1], [-1, -1, 1]];
// the six faces of a cube as four corners each, with their normals: +x, -x, +y, -y, +z, -z
const FACES = [[[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1], [1, 0, 0]], [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1], [-1, 0, 0]],
  [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1], [0, 1, 0]], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1], [0, -1, 0]],
  [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1], [0, 0, 1]], [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1], [0, 0, -1]]];
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _n = new THREE.Vector3(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _nm = new THREE.Matrix3(), _c = new THREE.Color(), _c2 = new THREE.Color();
export class Boxes {
  constructor() { this.p = []; this.n = []; this.c = []; this.i = []; this.a = []; }
  // a block whose middle is x, z and whose bottom is y, w wide (x), h high and d deep (z). o: rx, ry, rz (turns about its middle), top (another colour
  // for the top face), side (another colour for the sides), skip (a list of faces to leave out: 'px','nx','py','ny','pz','nz'), a (a number kept with each corner)
  box(x, y, z, w, h, d, colour, o = {}) {
    _e.set(o.rx || 0, o.ry || 0, o.rz || 0); _q.setFromEuler(_e); _p.set(x, y + h / 2, z); if (o.pivot) _p.set(x, y, z);
    _s.set(w / 2, h / 2, d / 2); _m.compose(_p, _q, _s); if (o.pivot) _m.multiply(new THREE.Matrix4().makeTranslation(0, 1, 0)); _nm.getNormalMatrix(_m);
    const base = _c.set(colour), top = o.top ? new THREE.Color(o.top) : null, side = o.side ? new THREE.Color(o.side) : null, skip = o.skip || [];
    FACES.forEach((f, fi) => { if (skip.includes(['px', 'nx', 'py', 'ny', 'pz', 'nz'][fi])) return; const cc = fi === 2 && top ? top : fi !== 2 && fi !== 3 && side ? side : base, v0 = this.p.length / 3;
      _n.set(...f[4]).applyMatrix3(_nm).normalize();
      for (let k = 0; k < 4; k++) { _v.set(...f[k]).applyMatrix4(_m); this.p.push(_v.x, _v.y, _v.z); this.n.push(_n.x, _n.y, _n.z); this.c.push(cc.r, cc.g, cc.b); this.a.push(o.a || 0); }
      this.i.push(v0, v0 + 1, v0 + 2, v0, v0 + 2, v0 + 3); });
    return this; }
  // a flat four-cornered face given by its corners (each [x, y, z]) and one colour, or four colours
  quad(a, b, c, d, colour, o = {}) { const v0 = this.p.length / 3, cs = Array.isArray(colour) ? colour.map((h) => new THREE.Color(h)) : [0, 1, 2, 3].map(() => _c2.set(colour).clone());
    _v.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); _n.set(d[0] - a[0], d[1] - a[1], d[2] - a[2]); const nn = new THREE.Vector3().crossVectors(_v, _n).normalize(); if (o.flip) nn.negate();
    [a, b, c, d].forEach((q, k) => { this.p.push(...q); this.n.push(nn.x, nn.y, nn.z); this.c.push(cs[k].r, cs[k].g, cs[k].b); this.a.push(o.a || 0); });
    if (o.flip) this.i.push(v0, v0 + 2, v0 + 1, v0, v0 + 3, v0 + 2); else this.i.push(v0, v0 + 1, v0 + 2, v0, v0 + 2, v0 + 3); return this; }
  get count() { return this.p.length / 3; }
  geometry() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(this.a, 1)); g.setIndex(this.i); g.computeBoundingSphere(); return g; }
  mesh(mat, o = {}) { const m = new THREE.Mesh(this.geometry(), mat); m.castShadow = o.shadow !== false; m.receiveShadow = true; return m; }
}
// a colour moved a little in lightness and warmth, the same for the same a and b
export function jit(hex, a, b, k = 0.06) { const c = new THREE.Color(hex), h = hash(a, b) - 0.5; c.offsetHSL(h * 0.012, h * 0.04, h * k); return c; }
export const VC = { plain: new THREE.MeshLambertMaterial({ vertexColors: true }) };
// a lit material whose colours come from the corners; wet: true makes it shine when it rains (the shine follows G.uWet)
const vcm = {};
export function vcMat(kind = 'plain') { if (vcm[kind]) return vcm[kind];
  let m; if (kind === 'wet') { m = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 60, specular: 0x000000 }); m.userData.wet = true; }
  else if (kind === 'glow') m = new THREE.MeshBasicMaterial({ vertexColors: true });
  else m = new THREE.MeshLambertMaterial({ vertexColors: true });
  return (vcm[kind] = m); }
// the shining materials, which applyLook makes shine in the rain
export const WET = []; export function wetMat(m) { WET.push(m); return m; }
