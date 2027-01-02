// Helpers for the upgraded look of the shared town (LOOK-AND-FEEL-UPGRADE.md, Part A). Nothing here is a level's business.
//
//   U              the values that every patched material shares: the night tint of grass and leaves, the cloud shadows, the time, the wind,
//                  the colours of the sky and the horizon, the sun's direction, how many windows are lit, and the colours of the clouds
//   patch(mat, o)  teaches a three.js material some of these. o: tint (green colours turn blue-green at dusk and blue at night; with tintAll every
//                  colour of the land does, so that stubble and far hills do not stay brown at dusk), clouds (soft cloud
//                  shadows), sway (moves a little in the wind), glowLeaf (leaves keep a little light of their own by day), win (windows and lamps light
//                  one by one), winKey (the moment of each comes from the aKey attribute, for merged meshes), horizon (the colour is mixed towards the
//                  horizon by this share), far (that mix grows from 300 to 900 units out), pools (warm pools of light from a picture), glassy (glass
//                  that shows the sky's colours and a slow bright band)
//   bake(root, o)  merges the plain blocks inside root into a few meshes, so that the town draws in few calls
//   vcMat(kind)    the shared materials of merged blocks; vbox and vmesh make blocks that are meant to be merged
import { THREE, hash, patTex } from '../../level-kit/blocks.js';

const C = (hex) => new THREE.Color(hex);
export const U = {
  uTint: { value: C('#2f6f78') }, uTintK: { value: 0 }, uNight: { value: 0 }, uTime: { value: 0 }, uSway: { value: 0.05 },
  uClouds: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 1, 0)) },
  uHorizon: { value: C('#eaf6ff') }, uSkyTop: { value: C('#2f86d8') }, uSkyMid: { value: C('#8fc8f0') }, uSunDir: { value: new THREE.Vector3(0.5, 0.6, 0.5).normalize() },
  uSunCol: { value: C('#fff0cf') }, uGlowCol: { value: C('#fff1d2') }, uWinOn: { value: 0 },
  uWave: { value: new THREE.Vector3(0, 0, 1e6) },   // windows and lamps are lit only within this distance (z) of the place x, y on the ground; the end of Thirty in the Sky lights them outwards from the Depot
  uCTop: { value: C('#ffffff') }, uCSide: { value: C('#f2f6ff') }, uCBelly: { value: C('#dde7f4') },
};

const VERT_HEAD = `uniform float uTime; uniform float uSway; varying vec3 vLW; varying vec3 vKey;
#ifdef WINKEY
attribute float aKey;
#endif
`;
const FRAG_HEAD = `uniform vec3 uTint; uniform float uTintK; uniform float uNight; uniform float uTime; uniform vec4 uClouds[6]; uniform vec3 uHorizon; uniform float uHorK; uniform float uWinOn; uniform vec3 uWave;
uniform vec3 uSkyTop; uniform vec3 uSkyMid; varying vec3 vLW; varying vec3 vKey;
#ifdef POOLS
uniform sampler2D uPools; uniform vec3 uPoolCol;
#endif
`;
function onCompile(sh) {
  const m = this;
  Object.assign(sh.uniforms, { uTint: U.uTint, uTintK: U.uTintK, uNight: U.uNight, uTime: U.uTime, uSway: U.uSway, uClouds: U.uClouds, uHorizon: U.uHorizon, uWinOn: U.uWinOn, uWave: U.uWave,
    uSkyTop: U.uSkyTop, uSkyMid: U.uSkyMid, uHorK: m.userData.horK || { value: 0 } });
  if (m.userData.pools) Object.assign(sh.uniforms, m.userData.pools);
  sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\n${VERT_HEAD}`).replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef SWAY
{ vec3 o = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz; vec3 wp = o + transformed; float ph = wp.x * 0.37 + wp.z * 0.23, lift = clamp(position.y + 0.5, 0.0, 1.0);
  transformed.x += sin(uTime * 1.3 + ph) * uSway * lift / max(0.05, length(modelMatrix[0].xyz)); transformed.z += cos(uTime * 1.07 + ph * 1.3) * uSway * 0.6 * lift / max(0.05, length(modelMatrix[2].xyz)); }
#endif
`).replace('#include <project_vertex>', `#include <project_vertex>
{ vec4 lw = vec4(transformed, 1.0); vec4 lo = vec4(0.0, 0.0, 0.0, 1.0);
#ifdef USE_INSTANCING
  lw = instanceMatrix * lw; lo = instanceMatrix * lo;
#endif
  vLW = (modelMatrix * lw).xyz; vKey = (modelMatrix * lo).xyz;
#ifdef WINKEY
  vKey = vec3(aKey, aKey * 0.37, 0.0);
#endif
}
`);
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\n${FRAG_HEAD}`).replace('#include <color_fragment>', `#include <color_fragment>
#ifdef GLASSY
{ float hy = clamp(vLW.y / 30.0, 0.0, 1.0); vec3 sky = mix(uHorizon, uSkyMid, smoothstep(0.0, 0.6, hy)); sky = mix(sky, uSkyTop, smoothstep(0.55, 1.0, hy));
  float band = smoothstep(0.08, 0.0, abs(fract((vLW.x + vLW.z) * 0.035 - vLW.y * 0.02 + uTime * 0.025) - 0.5) - 0.38);
  diffuseColor.rgb = mix(diffuseColor.rgb, sky, 0.55) + vec3(0.35) * band * (1.0 - uNight); }
#endif
#ifdef TINT
{ float g = diffuseColor.g, leafy = smoothstep(1.05, 1.18, g / max(0.001, max(diffuseColor.r, diffuseColor.b)));
#ifdef TINTALL
  leafy = 1.0;
#endif
  diffuseColor.rgb = mix(diffuseColor.rgb, uTint, uTintK * leafy); }
#endif
#ifdef CLOUDS
{ float s = 0.0; for (int i = 0; i < 6; i++) { vec4 c = uClouds[i]; vec2 d = (vLW.xz - c.xy) / c.z; s = max(s, c.w * exp(-dot(d, d) * 2.5)); } diffuseColor.rgb *= 1.0 - s; }
#endif
`).replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
#ifdef HOLE
  if (vLW.x > 33.0 && vLW.x < 57.0 && vLW.z > -39.0 && vLW.z < -27.0) discard;
#endif
`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
#ifdef GLOWLEAF
  totalEmissiveRadiance += diffuseColor.rgb * 0.22 * (1.0 - min(1.0, uNight * 1.6));
#endif
#ifdef WIN
{ vec3 k = vKey;
#ifdef USE_MAP
  k += vec3(floor(vMapUv * 0.999), floor(vLW.y / 2.7)) * vec3(3.1, 5.7, 1.3);
#endif
  k = floor(k * 512.0 + 0.5) / 512.0;
  float h = fract(sin(dot(k, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
#ifdef WINDIRECT
  h = vKey.x;
#endif
  totalEmissiveRadiance *= step(h, uWinOn) * step(distance(vLW.xz, uWave.xy), uWave.z); }
#endif
#ifdef POOLS
{ vec4 pl = texture2D(uPools, vMapUv); totalEmissiveRadiance += uPoolCol * pl.r * step(pl.g, uWinOn) * step(distance(vLW.xz, uWave.xy), uWave.z) * smoothstep(0.0, 0.45, uNight); }
#endif
`).replace('#include <tonemapping_fragment>', `
#ifdef HORIZON
{ float k = uHorK;
  // the mix towards the horizon belongs to what is seen edge-on; seen from high above (the straight-above views) it fades away
  k *= smoothstep(0.45, 0.8, 1.0 - abs(normalize(vLW - cameraPosition).y));
#ifdef FAR
  k *= smoothstep(300.0, 900.0, length(vLW.xz + vec2(3.0, 3.0)));
#endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uHorizon, k); }
#endif
#include <tonemapping_fragment>`);
}
export function patch(mat, o = {}) {
  const d = mat.defines || (mat.defines = {});
  for (const [k, def] of [['tint', 'TINT'], ['tintAll', 'TINTALL'], ['clouds', 'CLOUDS'], ['sway', 'SWAY'], ['glowLeaf', 'GLOWLEAF'], ['win', 'WIN'], ['winKey', 'WINKEY'], ['far', 'FAR'], ['pools', 'POOLS'], ['glassy', 'GLASSY'], ['direct', 'WINDIRECT'], ['hole', 'HOLE']]) if (o[k]) d[def] = '';
  if (o.horizon != null) { d.HORIZON = ''; mat.userData.horK = { value: o.horizon }; }
  if (o.pools) mat.userData.pools = o.pools;
  mat.userData.patched = true; mat.onBeforeCompile = onCompile; mat.customProgramCacheKey = () => 'sky:' + Object.keys(d).sort().join(','); mat.needsUpdate = true; return mat;
}

// ---- the shared materials of merged blocks: their colour comes from the vertices --------------------------------------------------------------
// 'plain' (walls and roofs: cloud shadows), 'leaf' (leaves: tinted at night, cloud shadows, a little light of their own, the wind), 'hedge' (as leaf,
// without the wind), 'ground' (tinted and shaded by clouds), 'trunk', 'glow' (unlit lights). Far land: 'land0.5' (tinted, and mixed towards the horizon
// by 0.5), 'farleaf0.5' (leaves, the same) and 'pale0.4' (not tinted, mixed towards the horizon).
const VC = {};
export function vcMat(kind) {
  if (VC[kind]) return VC[kind];
  let m;
  if (kind === 'glow') m = new THREE.MeshBasicMaterial({ vertexColors: true });
  else if (kind === 'leaf') { m = new THREE.MeshLambertMaterial({ vertexColors: true, map: patTex('leaf') }); patch(m, { tint: true, clouds: true, sway: true, glowLeaf: true }); }
  else if (kind === 'hedge') { m = new THREE.MeshLambertMaterial({ vertexColors: true, map: patTex('leaf') }); patch(m, { tint: true, clouds: true, glowLeaf: true }); }
  else if (kind === 'trunk') { m = new THREE.MeshLambertMaterial({ vertexColors: true, map: patTex('bark') }); patch(m, { clouds: true }); }
  else if (kind === 'ground') { m = new THREE.MeshLambertMaterial({ vertexColors: true }); patch(m, { tint: true, tintAll: true, clouds: true }); }
  else if (kind.startsWith('land')) { const k = +kind.slice(4); m = new THREE.MeshLambertMaterial({ vertexColors: true }); patch(m, { tint: true, tintAll: true, clouds: true, horizon: k }); }
  else if (kind.startsWith('farleaf')) { const k = +kind.slice(7); m = new THREE.MeshLambertMaterial({ vertexColors: true, map: patTex('leaf') }); patch(m, { tint: true, clouds: true, glowLeaf: true, horizon: k }); }
  else if (kind.startsWith('pale')) { const k = +kind.slice(4); m = new THREE.MeshLambertMaterial({ vertexColors: true }); patch(m, { clouds: true, horizon: k }); }
  else { m = new THREE.MeshLambertMaterial({ vertexColors: true }); patch(m, { clouds: true, tint: true }); }
  return (VC[kind] = m);
}

// ---- baking --------------------------------------------------------------------------------------------------------------------------------
// Every mesh inside root is merged with the others of its kind into one mesh. A mesh chooses its kind with mesh.userData.vc; without one, a plain
// one-colour material is 'plain' (lit) or 'glow' (unlit), and any other material (a picture, a window, a see-through glass) is merged with the meshes
// that share that material. A mesh with userData.keep is left alone. A group with userData.keep stays where it was, emptied, so that a level that
// holds it still finds it. Meshes that cast a shadow are kept apart from those that do not.
// a plain lit material of the kit (a picture, but not glowing, not see-through and not already taught) is cloned and taught the night tint and the
// cloud shadows, so that grass, leaves and roofs inside the town turn with the light like the land outside it
const owned = new Map();
export function ownMat(mat) { if (!mat.isMeshLambertMaterial || mat.userData.patched || mat.transparent || (mat.emissive && mat.emissive.getHex() !== 0) || mat.onBeforeCompile.toString().length > 30) return mat;
  if (!owned.has(mat.uuid)) owned.set(mat.uuid, patch(mat.clone(), { tint: true, clouds: true })); return owned.get(mat.uuid); }
const tmpM = new THREE.Matrix4(), tmpN = new THREE.Matrix3(), tmpV = new THREE.Vector3();
let keyN = 0;
export function bake(root, { name = 'baked' } = {}) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), buckets = new Map(), gone = [];
  root.traverse((m) => {
    if (!m.isMesh || m.isInstancedMesh || m.userData.keep || Array.isArray(m.material) || !m.geometry.index || !m.visible) return;
    const mat = m.material, own = m.userData.ownMat || mat.userData.patched || mat.map || mat.transparent || mat.vertexColors || (mat.emissive && mat.emissive.getHex() !== 0);
    const kind = m.userData.vc || (own ? null : mat.isMeshBasicMaterial ? 'glow' : 'plain');
    const key = (kind ? 'vc:' + kind : mat.uuid) + (m.castShadow ? ':s' : '');
    if (!buckets.has(key)) buckets.set(key, { kind, mat: kind ? vcMat(kind) : ownMat(mat), cs: m.castShadow, list: [] });
    buckets.get(key).list.push({ m, col: kind ? (m.userData.col ? new THREE.Color(m.userData.col) : mat.color) : null, k: m.userData.key ?? hash(keyN * 1.7 + 0.3, keyN * 0.31 + 2) * 100 }); keyN++; gone.push(m);
  });
  const out = [];
  for (const { kind, mat, cs, list } of buckets.values()) {
    let nv = 0, ni = 0; for (const { m } of list) { nv += m.geometry.attributes.position.count; ni += m.geometry.index.count; }
    const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), col = kind ? new Float32Array(nv * 3) : null, key = new Float32Array(nv), idx = new Uint32Array(ni);
    let v0 = 0, i0 = 0;
    for (const { m, col: c, k } of list) {
      tmpM.multiplyMatrices(inv, m.matrixWorld); tmpN.getNormalMatrix(tmpM); const flip = tmpM.determinant() < 0;
      const g = m.geometry, P = g.attributes.position, N = g.attributes.normal, T = g.attributes.uv, I = g.index, VC2 = g.attributes.color;
      for (let i = 0; i < P.count; i++) {
        const j = v0 + i; tmpV.fromBufferAttribute(P, i).applyMatrix4(tmpM); pos[j * 3] = tmpV.x; pos[j * 3 + 1] = tmpV.y; pos[j * 3 + 2] = tmpV.z;
        if (N) { tmpV.fromBufferAttribute(N, i).applyMatrix3(tmpN).normalize(); nor[j * 3] = tmpV.x; nor[j * 3 + 1] = tmpV.y; nor[j * 3 + 2] = tmpV.z; }
        if (T) { uv[j * 2] = T.getX(i); uv[j * 2 + 1] = T.getY(i); }
        if (col) { if (VC2) { col[j * 3] = VC2.getX(i) * c.r; col[j * 3 + 1] = VC2.getY(i) * c.g; col[j * 3 + 2] = VC2.getZ(i) * c.b; } else { col[j * 3] = c.r; col[j * 3 + 1] = c.g; col[j * 3 + 2] = c.b; } }
        key[j] = k;
      }
      for (let i = 0; i < I.count; i += 3) { const a = I.getX(i) + v0, b = I.getX(i + 1) + v0, d = I.getX(i + 2) + v0; idx[i0 + i] = a; idx[i0 + i + 1] = flip ? d : b; idx[i0 + i + 2] = flip ? b : d; }
      v0 += P.count; i0 += I.count;
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    if (col) geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.setAttribute('aKey', new THREE.BufferAttribute(key, 1)); geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, mat); mesh.name = name; mesh.castShadow = cs; mesh.receiveShadow = true; out.push(mesh);
  }
  for (const m of gone) m.removeFromParent();
  let again = true; while (again) { again = false; const empty = []; root.traverse((o) => { if (o !== root && o.type === 'Group' && o.children.length === 0 && !o.userData.keep) empty.push(o); }); for (const o of empty) { o.removeFromParent(); again = true; } }
  for (const m of out) root.add(m);
  return out;
}
// a plain box for baking, placed by its middle (x, z) and its bottom y. o: vc (kind), shadow (default true), ry, rx, rz (turns), key, geo (another shape)
const BOX = new THREE.BoxGeometry(1, 1, 1), DUMMY = new THREE.MeshLambertMaterial();
export function vbox(p, x, z, w, d, y, h, col, o = {}) {
  const m = new THREE.Mesh(o.geo || BOX, DUMMY); m.scale.set(w, h, d); m.position.set(x, y + h / 2, z); if (o.ry) m.rotation.y = o.ry; if (o.rx) m.rotation.x = o.rx; if (o.rz) m.rotation.z = o.rz;
  m.userData.vc = o.vc || 'plain'; m.userData.col = col; if (o.key != null) m.userData.key = o.key; m.castShadow = o.shadow !== false; m.receiveShadow = true; p.add(m); return m;
}
