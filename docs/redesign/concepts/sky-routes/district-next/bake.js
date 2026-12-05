// Helpers for the upgraded look of the shared town (LOOK-AND-FEEL-UPGRADE.md, Part A). Nothing here is a level's business.
//
//   U                   the uniforms that every patched material shares: the night tint of grass and leaves, the cloud shadows, the time, the wind,
//                       the colour of the horizon, the sun's direction and colour, the windows and the colours of the clouds
//   patch(mat, o)       teaches a three.js material some of these. o: tint (grass and leaf colours turn blue-green at dusk and blue at night),
//                       allTint (the whole colour is tinted, not only the green parts), clouds (soft cloud shadows), sway (leaves move a little in the
//                       wind), glowLeaf (leaves keep a little light of their own by day), win (windows light one by one), horizon (the colour is mixed
//                       towards the horizon by o.horizon, for far hills), far (the mix grows from 300 to 900 units out, for the land), pools (warm
//                       light pools from a picture, for the ground of the plot)
//   bake(root, o)       merges every plain block inside root into a few meshes, so that the town draws in few calls
//   leafMat, vcMat      the shared materials for merged leaves and merged plain blocks
import { THREE, hash } from '../../level-kit/blocks.js';
import { patTex } from '../../level-kit/blocks.js';

const C = (hex) => new THREE.Color(hex);
export const U = {
  uTint: { value: C('#2f6f78') }, uTintK: { value: 0 }, uNight: { value: 0 }, uTime: { value: 0 }, uSway: { value: 0.05 },
  uClouds: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 1, 0)) },
  uHorizon: { value: C('#eaf6ff') }, uSunDir: { value: new THREE.Vector3(0.5, 0.6, 0.5).normalize() }, uSunCol: { value: C('#fff0cf') },
  uWinOn: { value: 0 }, uCTop: { value: C('#ffffff') }, uCSide: { value: C('#f2f6ff') }, uCBelly: { value: C('#dde7f4') },
  uStreak: { value: C('#ffffff') }, uStreakK: { value: 0.4 },
};

const HEAD = `uniform vec3 uTint; uniform float uTintK; uniform float uNight; uniform float uTime; uniform vec4 uClouds[6]; uniform vec3 uHorizon; uniform float uHorK; uniform float uWinOn;
varying vec3 vLW;
#ifdef WINKEY
varying vec3 vWinKey;
#endif
`;
function onCompile(sh) {
  const m = this;
  Object.assign(sh.uniforms, { uTint: U.uTint, uTintK: U.uTintK, uNight: U.uNight, uTime: U.uTime, uSway: U.uSway, uClouds: U.uClouds, uHorizon: U.uHorizon, uWinOn: U.uWinOn, uHorK: m.userData.horK || { value: 0 } });
  if (m.userData.pools) Object.assign(sh.uniforms, m.userData.pools);
  sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
uniform float uTime; uniform float uSway; varying vec3 vLW;
#ifdef WINKEY
attribute float aKey; varying vec3 vWinKey;
#endif
`).replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef SWAY
{ vec3 o = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; vec3 wp = o + transformed; float ph = wp.x * 0.37 + wp.z * 0.23;
  transformed.x += sin(uTime * 1.3 + ph) * uSway; transformed.z += cos(uTime * 1.07 + ph * 1.3) * uSway * 0.6; }
#endif
`).replace('#include <project_vertex>', `#include <project_vertex>
{ vec4 lw = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  lw = instanceMatrix * lw;
#endif
  lw = modelMatrix * lw; vLW = lw.xyz; }
#ifdef WINKEY
  vWinKey = vec3(aKey, 0.0, 0.0);
#elif defined(WIN)
  vWinKey = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
#endif
`);
  let f = sh.fragmentShader.replace('#include <common>', `#include <common>
${HEAD}
#if defined(WIN) && !defined(WINKEY)
varying vec3 vWinKey;
#endif
#ifdef POOLS
uniform sampler2D uPools; uniform vec3 uPoolCol; uniform float uLampOn;
#endif
`).replace(`${HEAD}`, HEAD.replace('#ifdef WINKEY\nvarying vec3 vWinKey;\n#endif\n', ''));
  f = f.replace('#include <color_fragment>', `#include <color_fragment>
#ifdef TINT
{ float g = diffuseColor.g, leafy = step(max(diffuseColor.r, diffuseColor.b) * 1.04, g);
#ifdef ALLTINT
  leafy = 1.0;
#endif
  diffuseColor.rgb = mix(diffuseColor.rgb, uTint, uTintK * leafy); }
#endif
#ifdef CLOUDS
{ float s = 0.0; for (int i = 0; i < 6; i++) { vec4 c = uClouds[i]; vec2 d = (vLW.xz - c.xy) / c.z; s = max(s, c.w * exp(-dot(d, d) * 2.2)); } diffuseColor.rgb *= 1.0 - s; }
#endif
`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
#ifdef GLOWLEAF
  totalEmissiveRadiance += diffuseColor.rgb * 0.24 * (1.0 - min(1.0, uNight * 1.4));
#endif
#ifdef WIN
{ vec3 k = vWinKey;
#if defined(USE_MAP) && !defined(WINKEY)
  k += vec3(floor(vMapUv * 0.999), 0.0) * vec3(3.1, 5.7, 0.0) + vec3(0.0, 0.0, floor(vLW.y / 2.6));
#endif
  float h = fract(sin(dot(k, vec3(12.9898, 78.233, 37.719))) * 43758.5453); totalEmissiveRadiance *= step(h, uWinOn); }
#endif
#ifdef POOLS
{ vec4 pl = texture2D(uPools, vMapUv); totalEmissiveRadiance += uPoolCol * pl.r * step(pl.g, uLampOn) * step(0.0001, uLampOn); }
#endif
`).replace('#include <tonemapping_fragment>', `
#ifdef HORIZON
{ float k = uHorK;
#ifdef FAR
  k *= smoothstep(300.0, 900.0, length(vLW.xz + vec2(3.0, 3.0)));
#endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uHorizon, k); }
#endif
#include <tonemapping_fragment>`);
  sh.fragmentShader = f;
}
export function patch(mat, o = {}) {
  const d = mat.defines || (mat.defines = {});
  for (const [k, def] of [['tint', 'TINT'], ['allTint', 'ALLTINT'], ['clouds', 'CLOUDS'], ['sway', 'SWAY'], ['glowLeaf', 'GLOWLEAF'], ['win', 'WIN'], ['winKey', 'WINKEY'], ['far', 'FAR'], ['pools', 'POOLS']]) if (o[k]) d[def] = '';
  if (o.allTint) d.TINT = '';
  if (o.horizon != null) { d.HORIZON = ''; mat.userData.horK = { value: o.horizon }; }
  if (o.pools) mat.userData.pools = o.pools;
  mat.onBeforeCompile = onCompile; mat.needsUpdate = true; return mat;
}

// ---- shared materials ------------------------------------------------------------------------------------------------------------------------
// vcMat(kind): plain blocks whose colour comes from their vertices. kind 'plain' (walls, roofs), 'leaf' (grass and leaves: tinted at night, cloud shadows,
// a little light of their own by day, and the wind), 'ground' (tinted and shaded by clouds, no wind), 'glow' (lights, unlit), 'win' (windows)
const VC = {};
export function vcMat(kind) {
  if (VC[kind]) return VC[kind];
  let m;
  if (kind === 'glow') m = new THREE.MeshBasicMaterial({ vertexColors: true });
  else if (kind === 'leaf') { m = new THREE.MeshLambertMaterial({ vertexColors: true, map: patTex('leaf') }); patch(m, { tint: true, clouds: true, sway: true, glowLeaf: true }); }
  else if (kind === 'trunk') { m = new THREE.MeshLambertMaterial({ vertexColors: true, map: patTex('bark') }); patch(m, { clouds: true }); }
  else if (kind === 'ground') { m = new THREE.MeshLambertMaterial({ vertexColors: true }); patch(m, { tint: true, clouds: true }); }
  else if (kind === 'win') { m = new THREE.MeshLambertMaterial({ vertexColors: true, map: patTex('pane'), emissive: C('#ffbf80'), emissiveIntensity: 0 }); patch(m, { win: true, winKey: true }); }
  else { m = new THREE.MeshLambertMaterial({ vertexColors: true }); patch(m, { clouds: true }); }
  return (VC[kind] = m);
}
export const leafMat = () => vcMat('leaf');

// ---- baking ------------------------------------------------------------------------------------------------------------------------------------
// Every mesh inside root whose material is plain (one colour, no picture, not see-through) is merged by kind into one mesh with vertex colours.
// A mesh can choose its kind with mesh.userData.vc ('leaf', 'ground', 'trunk', 'glow', 'win', 'plain'); a mesh with userData.keep is left alone.
// Meshes with a picture are merged with the others that share the same material. Meshes that cast a shadow and those that do not are kept apart.
const tmpM = new THREE.Matrix4(), tmpN = new THREE.Matrix3(), tmpV = new THREE.Vector3();
export function bake(root, { castShadow = null, receiveShadow = true, name = 'baked' } = {}) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), buckets = new Map(), gone = [];
  let n = 0;
  root.traverse((m) => {
    if (!m.isMesh || m.isInstancedMesh || m.userData.keep || Array.isArray(m.material) || !m.geometry.index) return;
    const mat = m.material, plainL = mat.isMeshLambertMaterial && !mat.map && !mat.transparent && !mat.vertexColors && mat.emissive.getHex() === 0 && !mat.onBeforeCompile.toString().includes('vLW'),
      plainB = mat.isMeshBasicMaterial && !mat.map && !mat.transparent && !mat.vertexColors;
    let kind = m.userData.vc || (plainB ? 'glow' : plainL ? 'plain' : null);
    const cs = castShadow == null ? m.castShadow : castShadow, key = (kind ? 'vc:' + kind : mat.uuid) + (cs ? ':s' : '');
    if (!buckets.has(key)) buckets.set(key, { kind, mat: kind ? vcMat(kind) : mat, cs, list: [] });
    buckets.get(key).list.push({ m, col: kind ? (m.userData.col || mat.color) : null, k: m.userData.key ?? hash(n * 1.7 + 0.3, n * 0.31 + 2) }); n++; gone.push(m);
  });
  const out = [];
  for (const { kind, mat, cs, list } of buckets.values()) {
    let nv = 0, ni = 0; for (const { m } of list) { nv += m.geometry.attributes.position.count; ni += m.geometry.index.count; }
    const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), col = kind ? new Float32Array(nv * 3) : null, key = new Float32Array(nv), idx = new Uint32Array(ni);
    let v0 = 0, i0 = 0;
    for (const { m, col: c, k } of list) {
      tmpM.multiplyMatrices(inv, m.matrixWorld); tmpN.getNormalMatrix(tmpM); const flip = tmpM.determinant() < 0;
      const g = m.geometry, P = g.attributes.position, N = g.attributes.normal, T = g.attributes.uv, I = g.index;
      for (let i = 0; i < P.count; i++) {
        tmpV.fromBufferAttribute(P, i).applyMatrix4(tmpM); pos.set([tmpV.x, tmpV.y, tmpV.z], (v0 + i) * 3);
        if (N) { tmpV.fromBufferAttribute(N, i).applyMatrix3(tmpN).normalize(); nor.set([tmpV.x, tmpV.y, tmpV.z], (v0 + i) * 3); }
        if (T) uv.set([T.getX(i), T.getY(i)], (v0 + i) * 2);
        if (col) col.set([c.r, c.g, c.b], (v0 + i) * 3); key[v0 + i] = k;
      }
      for (let i = 0; i < I.count; i += 3) { const a = I.getX(i), b = I.getX(i + 1), d = I.getX(i + 2); if (flip) idx.set([v0 + a, v0 + d, v0 + b], i0 + i); else idx.set([v0 + a, v0 + b, v0 + d], i0 + i); }
      v0 += P.count; i0 += I.count;
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    if (col) geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setAttribute('aKey', new THREE.BufferAttribute(key, 1)); geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, mat); mesh.name = name; mesh.castShadow = cs; mesh.receiveShadow = receiveShadow; out.push(mesh);
  }
  for (const m of gone) m.removeFromParent();
  // groups left empty are taken away too, so that the scene stays small
  const empty = []; root.traverse((o) => { if (o !== root && o.isGroup && !o.children.length && !o.userData.keep) empty.push(o); }); for (const o of empty) o.removeFromParent();
  for (const m of out) root.add(m);
  return out;
}
