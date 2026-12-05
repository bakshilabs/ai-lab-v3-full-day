// Heron Lake made into water (LOOK-AND-FEEL-UPGRADE.md, A2): a dark bed, a see-through surface that is turquoise at the shore and deep blue in
// the middle, two layers of sliding light bands, glints, a streak of the low sun or the moon, a faint upside-down picture of what stands by it,
// a sandy shore with clumps of reeds, lily pads and stones, two rowing boats, a sailing boat, three ducks and the rings of rising fish.
//
//   waterMat(o)          the material of moving water; o.lake gives the shore of the lake, o.width a river's width (the strip's uv runs across it)
//   buildLake(g, o)      builds the lake into g; o.reflect is a list of objects to show upside down in it. Gives back { tick(t), reeds }
//   mirror(objs, into)   adds darker, upside-down copies of objs under the water's surface
import { THREE, M, hash } from '../../level-kit/blocks.js';
import { U, bake, vbox } from './bake.js';
import { PLACES } from './layout.js';

const SURF = -0.25;
export function waterMat({ lake = null, width = 5 } = {}) {
  const m = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.78, depthWrite: false });
  const L = lake ? new THREE.Vector4(lake.x1, lake.z1, lake.x2, lake.z2) : new THREE.Vector4(0, 0, 0, 0);
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, { uTime: U.uTime, uSunDir: U.uSunDir, uGlowCol: U.uGlowCol, uNight: U.uNight, uLake: { value: L }, uWide: { value: width } });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW; varying vec2 vU;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.0)).xyz; vU = uv;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
uniform float uTime, uNight, uWide; uniform vec3 uSunDir, uGlowCol; uniform vec4 uLake; varying vec3 vW; varying vec2 vU;
float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`).replace('#include <color_fragment>', `#include <color_fragment>
{ float d;
#ifdef LAKE
  d = min(min(vW.x - uLake.x, uLake.z - vW.x), min(vW.z - uLake.y, uLake.w - vW.z)); d = min(d, length(vW.xz - vec2(51.0, -33.0)) - 2.5);
#else
  d = min(vU.x, 1.0 - vU.x) * uWide;
#endif
  vec3 shore = vec3(0.212, 0.651, 0.807), mid = vec3(0.042, 0.314, 0.660), bed = vec3(0.027, 0.212, 0.48);   // #7fd3e8, #3a98d4 and the dark bed, in linear light
  vec3 c = mix(shore, mid, smoothstep(0.2, 1.6, d)); c = mix(c, bed, smoothstep(2.0, 6.0, d) * 0.45);
  // two layers of soft light bands sliding in different directions, at 0.3 and 0.5 units a second
  float b1 = sin((vW.x + vW.z * 0.4) * 0.9 - uTime * 0.3 * 0.9) * 0.5 + 0.5, b2 = sin((vW.z * 1.3 - vW.x * 0.5) * 1.1 + uTime * 0.5 * 1.1) * 0.5 + 0.5;
  float bands = smoothstep(0.75, 1.0, b1) * 0.5 + smoothstep(0.8, 1.0, b2) * 0.45;
  c += vec3(0.55, 0.75, 0.85) * bands * 0.32 * (1.0 - uNight * 0.7);
  // about forty small glints that fade in and out
  vec2 cell = floor(vW.xz * 0.55), f = fract(vW.xz * 0.55) - 0.5; float hh = h21(cell), on = step(0.86, hh) * max(0.0, sin(uTime * (1.2 + hh * 2.0) + hh * 40.0));
  c += vec3(1.6) * on * smoothstep(0.12, 0.0, length(f * vec2(1.0, 2.6))) * (1.0 - uNight * 0.8);
  // the streak of the low sun at dusk, or of the moon at night, lying across the water towards it
  vec3 v = normalize(vW - cameraPosition); vec3 r = vec3(v.x, -v.y, v.z); float s = max(dot(r, normalize(uSunDir)), 0.0), wob = 0.7 + 0.3 * sin(vW.x * 3.1 + uTime * 1.7) * sin(vW.z * 2.3 - uTime * 1.3);
  float dusk = smoothstep(0.15, 0.55, uNight) * (1.0 - smoothstep(0.75, 0.95, uNight)), moon = smoothstep(0.8, 1.0, uNight);
  c += uGlowCol * pow(s, 18.0) * wob * (dusk * 2.2 + (1.0 - dusk - moon) * 0.25) + vec3(0.6, 0.7, 1.0) * pow(s, 40.0) * wob * moon * 1.4;
  c *= 1.0 - uNight * 0.55;
  diffuseColor.rgb = c; }`);
  };
  m.defines = lake ? { LAKE: '' } : {}; m.customProgramCacheKey = () => 'water' + (lake ? 'L' : 'R'); m.userData.patched = true; return m;
}

// darker, upside-down copies under the surface: unlit, merged into a few meshes
const darkMats = new Map();
const darkOf = (mat) => { const c = mat.color ? mat.color.clone().multiplyScalar(0.55) : new THREE.Color('#334455'); const k = c.getHexString(); if (!darkMats.has(k)) darkMats.set(k, new THREE.MeshBasicMaterial({ color: c })); return darkMats.get(k); };
export function mirror(objs, into) {
  const g = new THREE.Group(); g.name = 'reflection'; g.scale.y = -1; g.position.y = 2 * SURF; into.add(g);
  for (const o of objs) { o.updateMatrixWorld(true); const c = o.clone(true); o.parent.updateMatrixWorld(true); c.applyMatrix4(o.parent.matrixWorld); c.matrixAutoUpdate = true; g.add(c);
    c.traverse((m) => { if (!m.isMesh) return; const src = Array.isArray(m.material) ? m.material[2] || m.material[0] : m.material; m.material = darkOf(src); m.castShadow = m.receiveShadow = false; m.userData = {}; }); }
  const inst = []; g.traverse((m) => { if (m.isInstancedMesh) inst.push(m); }); bake(g, { name: 'reflection' }); for (const m of inst) m.castShadow = false;
  return g;
}

export function buildLake(g, { reflect = [] } = {}) {
  const L = PLACES.lake, isl = PLACES.reedIsland, j = PLACES.jetty, lake = new THREE.Group(); lake.name = 'lake'; g.add(lake);
  // the dark bed, which writes no depth, so that the upside-down picture under the surface can be seen through it
  const bed = new THREE.Mesh(new THREE.PlaneGeometry(L.w, L.d), new THREE.MeshBasicMaterial({ color: '#2f7fb8', depthWrite: false })); bed.material.color.multiplyScalar(0.62);
  bed.rotation.x = -Math.PI / 2; bed.position.set(L.x, -1.0, L.z); bed.renderOrder = -2; lake.add(bed);
  const surf = new THREE.Mesh(new THREE.PlaneGeometry(L.w, L.d, 1, 1), waterMat({ lake: L })); surf.rotation.x = -Math.PI / 2; surf.position.set(L.x, SURF, L.z); surf.renderOrder = 3; lake.add(surf);
  // the walls of the basin under the sand, and the stones
  const st = new THREE.Group(); lake.add(st);
  for (const [x, z, w, d] of [[L.x, L.z1 + 0.1, L.w, 0.2], [L.x, L.z2 - 0.1, L.w, 0.2], [L.x1 + 0.1, L.z, 0.2, L.d], [L.x2 - 0.1, L.z, 0.2, L.d]]) vbox(st, x, z, w, d, -1.0, 1.0, '#d9c48f', { shadow: false });
  const r = (() => { let a = 4242; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  for (let k = 0; k < 22; k++) { const t = r(), side = Math.floor(r() * 4), x = side < 2 ? L.x1 + t * L.w : side === 2 ? L.x1 - 0.3 : L.x2 + 0.3, z = side < 2 ? (side ? L.z1 - 0.3 : L.z2 + 0.3) : L.z1 + t * L.d;
    if (Math.abs(z - j.z) < 2 && x < L.x1 + 1) continue; vbox(st, x, z, 0.4 + r() * 0.4, 0.3 + r() * 0.3, -0.05, 0.22 + r() * 0.15, r() < 0.5 ? '#b8ad98' : '#9aa3b0', { shadow: false, ry: r() * 3 }); }
  // fourteen clumps of reeds in two greens, kept clear of the jetty's walkway, and the ring of reeds round the island
  const spots = []; const clump = (cx, cz, n) => { for (let i = 0; i < n; i++) spots.push([cx + (r() - 0.5) * 1.6, cz + (r() - 0.5) * 1.2, i % 2]); };
  const CL = [[L.x1 + 2.5, L.z1 + 0.6], [L.x1 + 7, L.z1 + 0.7], [L.x1 + 13, L.z1 + 0.6], [L.x1 + 19.5, L.z1 + 0.8], [L.x2 - 0.7, L.z1 + 3], [L.x2 - 0.6, L.z1 + 8.5], [L.x2 - 3, L.z2 - 0.6],
    [L.x1 + 16, L.z2 - 0.7], [L.x1 + 10.5, L.z2 - 0.6], [L.x1 + 4.5, L.z2 - 0.7], [L.x1 + 0.7, L.z2 - 2.2], [L.x1 + 0.6, L.z1 + 2.6], [L.x2 - 8, L.z1 + 0.6], [L.x2 - 0.7, L.z2 - 3.5]];
  for (const [x, z] of CL) clump(x, z, 9 + Math.floor(r() * 5));
  for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2; spots.push([isl.x + Math.cos(a) * 2.3, isl.z + Math.sin(a) * 2.3, k % 2]); }
  const reeds = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 1, 0.16), M('#ffffff', { raw: true }), spots.length), mm = new THREE.Matrix4(), cc = new THREE.Color(), RG = ['#6fa84f', '#4f8f3f'];
  spots.forEach(([x, z, k], i) => { const h = 0.8 + hash(x * 3, z * 5) * 1.0; mm.makeRotationZ((hash(z, x) - 0.5) * 0.25).setPosition(x, SURF + h / 2, z); mm.scale(new THREE.Vector3(1, h, 1)); reeds.setMatrixAt(i, mm); reeds.setColorAt(i, cc.set(RG[k])); });
  reeds.castShadow = true; reeds.receiveShadow = true; lake.add(reeds);
  // the reed island and the jetty with its walkway
  const island = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.8, 0.6, 28), M('#7cbf5a', { raw: true, tex: 'grass' })); island.position.set(isl.x, -0.15, isl.z); island.receiveShadow = true; lake.add(island);
  const jt = new THREE.Group(); lake.add(jt); const deck = '#c98a5a';
  vbox(jt, j.x, j.z, j.w, j.d, 0.0, 0.25, deck); vbox(jt, (L.x1 + j.x1) / 2, j.z, j.x1 - L.x1 + 0.4, 1.6, 0.0, 0.25, deck);
  for (let x = j.x1 + 0.5; x < j.x2; x += 1) vbox(jt, x, j.z, 0.06, j.d, 0.25, 0.01, '#a86e44', { shadow: false });
  for (const [x, z] of [[j.x1 + 0.3, j.z1 + 0.3], [j.x2 - 0.3, j.z1 + 0.3], [j.x1 + 0.3, j.z2 - 0.3], [j.x2 - 0.3, j.z2 - 0.3]]) vbox(jt, x, z, 0.35, 0.35, -0.9, 1.4, '#8a5a34');
  // six lily pads
  for (const [x, z] of [[L.x1 + 5, L.z2 - 2.2], [L.x1 + 5.9, L.z2 - 1.6], [L.x2 - 5, L.z1 + 2], [L.x2 - 4.2, L.z1 + 2.7], [isl.x - 3.6, isl.z + 2.2], [L.x1 + 14, L.z2 - 1.7]]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.04, 12, 1, false, 0.3, Math.PI * 1.8), M('#4f9a3f', { raw: true })); p.position.set(x, SURF + 0.03, z); p.rotation.y = hash(x, z) * 6; lake.add(p); }
  bake(st, { name: 'lake-stones' }); bake(jt, { name: 'jetty' });

  // ---- the boats, the ducks and the fish ------------------------------------------------------------------------------------------------------
  const boat = (col, sail = false) => { const p = new THREE.Group(); lake.add(p); const hull = (w, d, y, h, c) => vbox(p, 0, 0, w, d, y, h, c);
    hull(1.1, 2.6, -0.2, 0.42, col); hull(0.8, 2.2, 0.1, 0.14, '#c98a5a'); hull(0.7, 0.7, -0.15, 0.2, col).position.z = 1.3; vbox(p, 0, -0.2, 0.9, 0.22, 0.2, 0.1, '#a86e44');
    if (sail) { vbox(p, 0, 0.15, 0.1, 0.1, 0.2, 3.4, '#dfe3e8'); const s = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.5, 0.15), new THREE.Vector3(0, 3.5, 0.15), new THREE.Vector3(0, 0.6, -1.4)]), M('#ffffff', { raw: true })); s.material.side = THREE.DoubleSide; s.geometry.computeVertexNormals(); s.castShadow = true; p.add(s); }
    bake(p, { name: 'boat' }); return p; };
  const rowA = boat('#2f86d8'), rowB = boat('#e5484d'), sailer = boat('#fbfbf6', true);
  const duckGeo = new THREE.BoxGeometry(1, 1, 1), ducks = Array.from({ length: 3 }, (_, k) => { const p = new THREE.Group(); lake.add(p);
    vbox(p, 0, 0, 0.36, 0.55, -0.05, 0.26, k ? '#8a6a4a' : '#f4f1e6', { geo: duckGeo }); vbox(p, 0, 0.22, 0.2, 0.2, 0.15, 0.24, k ? '#2f6a3f' : '#f4f1e6', { geo: duckGeo }); vbox(p, 0, 0.38, 0.08, 0.14, 0.24, 0.06, '#ff8a2a', { geo: duckGeo, shadow: false });
    bake(p, { name: 'duck' }); return p; });
  const ringMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false }), ringGeo = new THREE.RingGeometry(0.85, 1, 32);
  const rings = Array.from({ length: 3 }, () => { const m = new THREE.Mesh(ringGeo, ringMat.clone()); m.rotation.x = -Math.PI / 2; m.renderOrder = 4; lake.add(m); return m; });
  const reflection = mirror([reeds, jt, island, ...reflect], lake);
  // the moving things have live upside-down copies that follow them
  const live = new THREE.Group(); live.scale.y = -1; live.position.y = 2 * SURF; lake.add(live);
  const twins = [rowA, rowB, sailer, ...ducks].map((o) => { const c = o.clone(true); c.traverse((m) => { if (m.isMesh) { m.material = darkOf({ color: new THREE.Color('#8a8f99') }); m.castShadow = m.receiveShadow = false; } }); live.add(c); return [o, c]; });

  function tick(t) {
    const bob = (p, x, z, ry, k) => { p.position.set(x, SURF + 0.02 + Math.sin(t * 1.6 + k) * 0.05, z); p.rotation.set(Math.sin(t * 1.3 + k) * 0.05, ry, Math.sin(t * 1.1 + k * 2) * 0.06); };
    bob(rowA, j.x - 1.1, j.z1 - 1.5, 0.1 + Math.sin(t * 0.4) * 0.05, 0); bob(rowB, j.x + 1.3, j.z1 - 1.7, -0.15 + Math.sin(t * 0.5 + 1) * 0.05, 2);
    // the sailing boat drifts slowly round the east half
    const a = t * 0.045; bob(sailer, 49.5 + Math.cos(a) * 5.2, L.z + Math.sin(a) * 3.6, -a + Math.PI, 4);
    ducks.forEach((d, k) => { const b = t * 0.12 + k * 0.5, cx = 42 + k * 1.1, cz = L.z + 2.5; d.position.set(cx + Math.cos(b) * 3.2 + k * 0.7, SURF + Math.sin(t * 2 + k) * 0.02, cz + Math.sin(b) * 1.6 - k * 0.6); d.rotation.y = -b; });
    rings.forEach((m, k) => { const n = Math.floor((t + k * 2.3) / 7), f = ((t + k * 2.3) % 7) / 2.5; const x = L.x1 + 3 + hash(n, k) * (L.w - 6), z = L.z1 + 2 + hash(k, n) * (L.d - 4);
      if (Math.hypot(x - isl.x, z - isl.z) < 4) { m.visible = false; return; } m.visible = f < 1; m.position.set(x, SURF + 0.02, z); m.scale.setScalar(0.2 + f * 1.6); m.material.opacity = 0.55 * (1 - f); });
    for (const [o, c] of twins) { c.position.copy(o.position); c.rotation.copy(o.rotation); }
  }
  return { group: lake, reeds, tick, reflection, boats: [rowA, rowB, sailer], ducks };
}
