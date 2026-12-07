// The sky of the shared town (LOOK-AND-FEEL-UPGRADE.md, A4): a dome with a smooth gradient, the sun's glow and disc, stars and a moon with a halo
// at night, clouds in three layers that take the light of their time, six soft cloud shadows on the ground, and a flock of birds. Nothing here is a
// level's business; levels reach the middle clouds through town.clouds.list, as before.
//
//   buildSky(g)  builds it into g and gives back { clouds, tick(t), setLook(look) }
import { THREE, hash } from '../../level-kit/blocks.js';
import { cam } from '../../level-kit/stage.js';
import { U, bake } from './bake.js';

const DOME_R = 1800;
const DOME_V = `varying vec3 vDir; void main() { vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99999; }`;
const DOME_F = `uniform vec3 uSkyTop, uSkyMid, uHorizon, uSunDir, uSunCol, uGlowCol; uniform float uNight; varying vec3 vDir;
void main() { vec3 d = normalize(vDir); float e = d.y;
  vec3 c = mix(uHorizon, uSkyMid, smoothstep(0.0, 0.28, e)); c = mix(c, uSkyTop, smoothstep(0.22, 0.85, e)); c = mix(c, uHorizon * 0.96, smoothstep(0.0, -0.15, e));
  float s = max(dot(d, normalize(uSunDir)), 0.0), day = 1.0 - smoothstep(0.75, 0.95, uNight);
  // the broad glow round the sun, warmer and wider at dusk, and a band of the glow's colour along the horizon under it
  c += uGlowCol * (pow(s, 6.0) * 0.32 + pow(s, 40.0) * 0.4) * day;
  c = mix(c, uGlowCol, pow(s, 3.0) * pow(1.0 - clamp(e, 0.0, 1.0), 6.0) * 0.6 * day);
  // the sun's disc by day, the moon's with a pale halo at night
  c += uSunCol * smoothstep(0.99955, 0.99975, s) * 5.0 * day;
  float n = smoothstep(0.8, 0.98, uNight); c += vec3(0.75, 0.82, 1.0) * (smoothstep(0.99975, 0.99985, s) * 3.0 + pow(s, 400.0) * 0.35 + pow(s, 60.0) * 0.08) * n;
  gl_FragColor = vec4(c, 1.0); }`;
const STAR_V = `attribute float aPh; uniform float uTime; uniform float uNight; varying float vA; void main() { vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99998;
  vA = smoothstep(0.62, 0.95, uNight) * (0.55 + 0.45 * sin(uTime * (1.3 + fract(aPh * 7.1) * 2.0) + aPh * 6.28)) * smoothstep(0.02, 0.12, normalize(position).y); gl_PointSize = 1.4 + fract(aPh * 3.7) * 1.8; }`;
const STAR_F = `varying float vA; void main() { vec2 q = gl_PointCoord - 0.5; float r = 1.0 - smoothstep(0.2, 0.5, length(q)); gl_FragColor = vec4(vec3(1.6, 1.6, 1.8) * vA * r, 1.0); }`;

// cloud blocks: lit by colour from their own faces, so that their tops, sides and bellies take the time's light (A4.2)
function cloudMat(op = 1) {
  const m = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: op < 1, opacity: op, depthWrite: op >= 1 });
  m.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, { uCTop: U.uCTop, uCSide: U.uCSide, uCBelly: U.uCBelly });
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vNy; varying float vH;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvNy = normalize(mat3(modelMatrix) * normal).y; vH = (modelMatrix * vec4(position, 1.0)).y;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uCTop, uCSide, uCBelly; varying float vNy; varying float vH;')
      .replace('#include <color_fragment>', '#include <color_fragment>\n{ vec3 side = mix(uCBelly, uCSide, 0.55 + 0.45 * sin(vH * 0.35)); diffuseColor.rgb *= vNy > 0.5 ? uCTop : vNy < -0.5 ? uCBelly : side; }'); };
  m.userData.patched = true; m.customProgramCacheKey = () => 'cloud' + op; return m;
}

export function buildSky(g) {
  const r = (() => { let a = 77; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  cam.far = 4000; cam.updateProjectionMatrix();
  const sky = new THREE.Group(); sky.name = 'sky'; g.add(sky);
  // ---- the dome, which follows the camera -------------------------------------------------------------------------------------------------
  const domeU = { uSkyTop: U.uSkyTop, uSkyMid: U.uSkyMid, uHorizon: U.uHorizon, uSunDir: U.uSunDir, uSunCol: U.uSunCol, uGlowCol: U.uGlowCol, uNight: U.uNight, uTime: U.uTime };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(DOME_R, 48, 24), new THREE.ShaderMaterial({ vertexShader: DOME_V, fragmentShader: DOME_F, uniforms: domeU, side: THREE.BackSide, depthWrite: false, fog: false }));
  dome.frustumCulled = false; dome.renderOrder = -10; sky.add(dome);
  const sp = new Float32Array(300 * 3), ph = new Float32Array(300);
  for (let i = 0; i < 300; i++) { const a = r() * Math.PI * 2, y = 0.05 + Math.pow(r(), 0.8) * 0.95, h = Math.sqrt(1 - y * y); sp.set([Math.cos(a) * h * DOME_R * 0.95, y * DOME_R * 0.95, Math.sin(a) * h * DOME_R * 0.95], i * 3); ph[i] = r(); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('aPh', new THREE.BufferAttribute(ph, 1));
  const stars = new THREE.Points(sg, new THREE.ShaderMaterial({ vertexShader: STAR_V, fragmentShader: STAR_F, uniforms: { uTime: U.uTime, uNight: U.uNight }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
  stars.frustumCulled = false; stars.renderOrder = -9; dome.add(stars);
  const follow = (o) => { o.onBeforeRender = (rr, sc, camera) => { o.position.setFromMatrixPosition(camera.matrixWorld); if (o.parent) o.parent.worldToLocal(o.position); o.updateMatrixWorld(true); }; };
  follow(dome);
  // haze lies thickest near the ground, so a camera looking steeply down sees through less of it: from straight above it is a quarter as thick
  // (applyLook leaves the haze it set in scene.userData.hazeBase; a level that sets its own haze without applyLook is left alone)
  const _f = new THREE.Vector3(), domeFollow = dome.onBeforeRender;
  dome.onBeforeRender = (rr, sc, camera) => { domeFollow(rr, sc, camera); const b = sc.userData.hazeBase; if (sc.fog && b != null) { camera.getWorldDirection(_f); const k = Math.min(1, Math.max(0, (Math.abs(_f.y) - 0.8) / 0.17)); sc.fog.density = b * (1 - 0.75 * k * k * (3 - 2 * k)); } };

  // ---- three layers of clouds ----------------------------------------------------------------------------------------------------------------
  const MAT = cloudMat(), WISP = cloudMat(0.55);
  const heap = (p, n, k) => { let x = 0; for (let i = 0; i < n; i++) { const w = (8 + r() * 12) * k, d = w * (0.55 + r() * 0.35), h = (3 + r() * 5) * k * (i === Math.floor(n / 2) ? 1.5 : 1);
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), MAT); m.position.set(x - n * 3.4 * k + r() * 2, h / 2 + (i % 3 === 0 ? 0 : r() * 1.2), (r() - 0.5) * 9 * k); m.castShadow = false; p.add(m); x += 6.8 * k; } };
  // the middle layer: ten heaped clouds of five to nine blocks, flat underneath, at 70 to 110, drifting east at 0.4 units a second, in lanes
  // outside the plot as before (see QUESTIONS.md); the southern lanes sit behind the high cameras (z about 120), so no cloud fills their foreground
  const LANES = [-96, 196, -128, 214, -160, 186, -110, 226, -148, 205];
  const list = LANES.map((z, k) => { const p = new THREE.Group(); p.position.set(0, 70 + hash(k, 1) * 40, z + (hash(k, 2) - 0.5) * 20); sky.add(p); heap(p, 5 + Math.floor(hash(k, 4) * 5), 1 + hash(k, 6) * 0.4); bake(p, { name: 'cloud' });
    return { p, x0: -260 + k * 52 + hash(k, 8) * 30 }; });
  // the far layer: fourteen long flat clouds near the horizon, 500 to 700 out, hardly moving
  const far = new THREE.Group(); far.name = 'far-clouds'; sky.add(far);
  for (let k = 0; k < 14; k++) { const a = (k + r() * 0.6) / 14 * Math.PI * 2, d = 500 + r() * 200, q = new THREE.Group(); q.position.set(-3 + Math.cos(a) * d, 45 + r() * 50, -3 + Math.sin(a) * d); q.rotation.y = -a + Math.PI / 2; far.add(q);
    for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(50 + r() * 70, 5 + r() * 5, 14 + r() * 10), MAT); m.position.set((i - 1.5) * 28 + r() * 10, i % 2 ? 3 : 0, (r() - 0.5) * 8); q.add(m); } }
  bake(far, { name: 'far-clouds' });
  // the high layer: six thin wisps at 160, drifting at 0.8
  const wisps = Array.from({ length: 6 }, (_, k) => { const p = new THREE.Group(); p.position.set(0, 160 + r() * 10, -200 + k * 80 + r() * 20); sky.add(p);
    for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(60 + r() * 40, 1.2, 6 + r() * 4), WISP); m.position.set(i * 22 - 22, i * 0.6, (r() - 0.5) * 10); m.rotation.y = 0.15; p.add(m); } bake(p, { name: 'wisp' });
    // a camera above the wisps (the straight-above views) would see them as pale bars across the town, so they fade out between 190 and 250 high
    p.traverse((o) => { if (o.isMesh) o.onBeforeRender = (rr, sc, camera) => { const y = camera.matrixWorld.elements[13]; WISP.opacity = 0.55 * Math.min(1, Math.max(0, (250 - y) / 60)); }; });
    return { p, x0: -300 + k * 110 }; });
  // the six cloud shadows: soft dark patches 40 to 70 across that drift with the middle clouds, laid across the land (see QUESTIONS.md)
  const SH = [[0, -40, 24], [2, 34, 30], [4, 96, 22], [6, -112, 34], [8, 150, 28], [9, 8, 20]];
  const clouds = { list, far, wisps,
    tick(t) { for (const c of list) c.p.position.x = ((c.x0 + 0.4 * t + 260) % 520 + 520) % 520 - 260;
      for (const w of wisps) w.p.position.x = ((w.x0 + 0.8 * t + 320) % 640 + 640) % 640 - 320;
      SH.forEach(([i, z, rad], k) => { const c = list[i], v = U.uClouds.value[k]; v.set(c.p.position.x * 1.3 - 20 + k * 17, z, rad, c.p.visible ? 0.12 * (1 - U.uNight.value) : 0); }); } };
  clouds.tick(0);

  // ---- a flock of seven birds that crosses high up about once every 20 seconds, on a different line each time ---------------------------------
  const wingGeo = new THREE.BoxGeometry(0.9, 0.08, 0.32); wingGeo.translate(0.45, 0, 0);
  const birds = new THREE.InstancedMesh(wingGeo, new THREE.MeshLambertMaterial({ color: '#3b4a66' }), 14); birds.frustumCulled = false; birds.castShadow = false; sky.add(birds);
  // each bird has a small body between its wings, so that seen from below it reads as a bird and not as two loose sticks
  const bodies = new THREE.InstancedMesh(new THREE.BoxGeometry(0.34, 0.3, 0.9), birds.material, 7); bodies.frustumCulled = false; bodies.castShadow = false; sky.add(bodies);
  const mm = new THREE.Matrix4(), qq = new THREE.Quaternion(), ee = new THREE.Euler(), vv = new THREE.Vector3(), ss = new THREE.Vector3(1, 1, 1);
  const flock = (t) => { const n = Math.floor(t / 20), f = (t % 20) / 20, a = hash(n, 3.3) * Math.PI * 2, y = 42 + hash(n, 5.1) * 20, off = (hash(n, 7.7) - 0.5) * 80;
    const dx = Math.cos(a), dz = Math.sin(a), cx = -3 + dx * (f * 320 - 160) - dz * off, cz = -3 + dz * (f * 320 - 160) + dx * off, head = Math.atan2(dx, dz);
    for (let i = 0; i < 7; i++) { const row = Math.ceil(i / 2), side = i % 2 ? 1 : -1, bx = cx - dx * row * 2.2 + dz * side * row * 1.8, bz = cz - dz * row * 2.2 - dx * side * row * 1.8, by = y + Math.sin(t * 1.3 + i) * 0.4, flap = Math.sin(t * 11 + i * 1.7) * 0.6;
      for (const s of [-1, 1]) { ee.set(0, head + (s < 0 ? Math.PI : 0), s * flap); qq.setFromEuler(ee); vv.set(bx, by, bz); mm.compose(vv, qq, ss.setScalar(1.6)); birds.setMatrixAt(i * 2 + (s > 0 ? 1 : 0), mm); }
      ee.set(0, head, 0); qq.setFromEuler(ee); vv.set(bx, by, bz); mm.compose(vv, qq, ss.setScalar(1.6)); bodies.setMatrixAt(i, mm); }
    birds.instanceMatrix.needsUpdate = true; bodies.instanceMatrix.needsUpdate = true; };
  flock(0);
  return { group: sky, clouds, tick(t) { clouds.tick(t); flock(t); } };
}
