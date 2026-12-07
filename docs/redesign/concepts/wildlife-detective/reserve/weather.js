// The sky and the weather of Riverbend Reserve: the sky dome for each look (with the sun's glow, soft clouds, stars and the moon), the mist
// that drifts and can be cleared round a place, rain with drips from roofs, shafts of light through cloud, glow-worm lights and dew that glints.
// reserve.js builds all of these for every scene and applyLook sets them; a level only calls the few helpers it needs:
//
//   sky.set(look)                  the dome's colours (applyLook does it)
//   mist.clear(where, seconds)     clears the story's mist round a place over two seconds: where is a place name ('kingfisherPool'), a
//                                  machine's id ('C3', 'B2', 'S4'), or { x, z, r }. It gives a promise
//   mist.set(cleared)              the story's mist at once: 'all' (every place cleared, no story mist), 'none' (nothing cleared yet) or a list
//   mist.part(x, z)                the mist curls aside round a point for a few seconds (alive.js does it under the pointer)
//   rain.drips(points)             drops that fall from the given edges in the rain, each point [x, y, z, groundY]
import { THREE, G, AIR, hash, mistify } from './common.js';
import { PLACES, CAMERAS, BUOYS, SAMPLES, waterAt, groundAt, kindAt, toSquare, SQ } from './layout.js';
const C = (h) => new THREE.Color(h);

// ---- the sky dome ------------------------------------------------------------------------------------------------------------------------
const SKY_FRAG = /* glsl */`
varying vec3 vDir; uniform float uTime; uniform vec3 uZen; uniform vec3 uMid; uniform vec3 uHor; uniform vec3 uGlow; uniform vec3 uSunDir; uniform vec3 uSunDisc; uniform float uSunSize;
uniform float uStars; uniform vec3 uMoonDir; uniform float uMoon; uniform float uCloud; uniform vec3 uCloudLit; uniform vec3 uCloudShade; uniform float uCloudSoft; uniform vec3 uBelt; uniform float uBeltK;
float h1(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h1(i), h1(i + vec2(1, 0)), f.x), mix(h1(i + vec2(0, 1)), h1(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * n2(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return s; }
void main() {
  vec3 d = normalize(vDir); float e = d.y;
  vec3 c = mix(uHor, uMid, smoothstep(-0.02, 0.22, e)); c = mix(c, uZen, smoothstep(0.18, 0.85, e));
  // the band of rose opposite the sun at dawn and sunset, and the glow along the horizon towards the sun
  vec2 hz = normalize(d.xz + 0.0001), sz = normalize(uSunDir.xz + 0.0001); float az = dot(hz, sz);
  c = mix(c, uBelt, uBeltK * smoothstep(0.0, -0.9, az) * smoothstep(0.32, 0.04, e) * smoothstep(-0.03, 0.05, e));
  float sd = max(dot(d, uSunDir), 0.0);
  c += uGlow * (pow(sd, 6.0) * 0.55 + pow(sd, 60.0) * 0.9) + uGlow * 0.5 * pow(max(az, 0.0), 3.0) * smoothstep(0.35, 0.0, e);
  c += uSunDisc * smoothstep(uSunSize * 0.9, uSunSize, sd) ;
  // stars and the moon
  if (uStars > 0.0) { vec2 sc = vec2(atan(d.z, d.x) * 190.0, asin(clamp(e, -1.0, 1.0)) * 190.0), cell = floor(sc), f = fract(sc) - 0.5; float r = h1(cell);
    float tw = 0.65 + 0.35 * sin(uTime * (1.5 + r * 3.0) + r * 40.0);
    c += vec3(0.85, 0.9, 1.0) * uStars * step(0.982, r) * smoothstep(0.32, 0.0, length(f)) * tw * smoothstep(0.02, 0.2, e) * (0.6 + 2.6 * fract(r * 97.0)); }
  if (uMoon > 0.0) { float md = dot(d, normalize(uMoonDir)); vec3 mc = vec3(0.95, 0.96, 1.0) * (0.85 + 0.15 * n2(d.xz * 300.0));
    c += mc * 2.2 * uMoon * smoothstep(0.99955, 0.9997, md) + vec3(0.35, 0.45, 0.75) * uMoon * pow(max(md, 0.0), 200.0) * 0.6; }
  // soft clouds on a high flat layer
  if (uCloud > 0.0 && e > 0.0) { vec2 p = d.xz / (e + 0.12) * 1.6 + vec2(uTime * 0.008, uTime * 0.003);
    float f = fbm(p), cov = smoothstep(1.0 - uCloud, 1.0 - uCloud + uCloudSoft, f) * smoothstep(0.0, 0.16, e);
    float lit = clamp(0.5 + (fbm(p + uSunDir.xz * 0.06) - f) * -6.0, 0.0, 1.0);
    vec3 cc = mix(uCloudShade, uCloudLit, lit) + uGlow * pow(sd, 4.0) * 0.6;
    c = mix(c, cc, cov); }
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
export function makeSky(scene) {
  const u = { uTime: G.uTime, uZen: { value: C('#3d7fd0') }, uMid: { value: C('#8fc3ea') }, uHor: { value: C('#e9eef2') }, uGlow: { value: C('#ffcfa8') }, uSunDir: G.uSunDir, uSunDisc: { value: C('#fff3ec') },
    uSunSize: { value: 0.9995 }, uStars: { value: 0 }, uMoonDir: { value: new THREE.Vector3(0.3, 0.5, 0.6) }, uMoon: { value: 0 }, uCloud: { value: 0.3 }, uCloudLit: { value: C('#ffffff') }, uCloudShade: { value: C('#c9d3e0') }, uCloudSoft: { value: 0.3 },
    uBelt: { value: C('#e9a9b3') }, uBeltK: { value: 0 } };
  const mat = new THREE.ShaderMaterial({ uniforms: u, side: THREE.BackSide, depthWrite: false, depthTest: false,
    vertexShader: 'varying vec3 vDir; void main() { vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }', fragmentShader: SKY_FRAG });
  mat.toneMapped = true; const dome = new THREE.Mesh(new THREE.SphereGeometry(300, 48, 24), mat); dome.frustumCulled = false; dome.renderOrder = -100;
  dome.onBeforeRender = (r, s, cam) => { dome.position.copy(cam.position); dome.updateMatrixWorld(); };
  scene.add(dome); scene.background = null;
  return { dome, u, set(L) { u.uZen.value.set(L.sky[0]); u.uMid.value.set(L.sky[1]); u.uHor.value.set(L.sky[2]); u.uGlow.value.set(L.glow).multiplyScalar(L.glowK ?? 1); u.uSunDisc.value.set(L.disc || '#fff3ec').multiplyScalar(L.discK ?? 0);
    u.uStars.value = L.stars || 0; u.uMoon.value = L.moon ? 1 : 0; if (L.moonDir) u.uMoonDir.value.set(...L.moonDir).normalize(); u.uCloud.value = L.cloud ?? 0.3; u.uCloudLit.value.set(L.cloudLit || '#ffffff'); u.uCloudShade.value.set(L.cloudShade || '#c9d3e0'); u.uCloudSoft.value = L.cloudSoft ?? 0.3;
    u.uBelt.value.set(L.belt || '#e9a9b3'); u.uBeltK.value = L.beltK || 0; } };
}

// ---- the mist ------------------------------------------------------------------------------------------------------------------------------
// One picture, one pixel for each unit, covers the reserve and the country round it. Red is where the weather's mist may lie (on the water and on
// low wet ground), green is the story's mist of not knowing (the reserve below the Footbridge, except the places that have been cleared).
export function makeMist() {
  const R = G.uMistRect.value, Wd = R.z, Ht = R.w, cv = document.createElement('canvas'); cv.width = Wd; cv.height = Ht; const x = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false; G.uMistTex.value = tex;
  const base = x.createImageData(Wd, Ht);
  for (let j = 0; j < Ht; j++) for (let i = 0; i < Wd; i++) { const wx = R.x + i + 0.5, wz = R.y + j + 0.5, w = waterAt(wx, wz), gh = w > 0 ? 0 : groundAt(wx, wz);
    let red = w > 0 ? 1 : Math.max(0, 1 - (-w) / 26) * Math.max(0, 1 - gh / 3.2); if (wz > 76) red *= 0.55;   // lies on the water and the low wet ground, thinner on the sea
    red = Math.max(red, 0.18 * Math.max(0, 1 - gh / 2.5));
    const inRes = wx > -100 && wx < 100 && wz > -76 && wz < 80, story = (inRes && wz > -30 ? Math.min(1, (wz + 30) / 6) : 0) * (w > 0 ? 1 : Math.max(0.42, 1 - (-w) / 18));
    const k = (j * Wd + i) * 4; base.data[k] = red * 255; base.data[k + 1] = story * 255; base.data[k + 2] = 0; base.data[k + 3] = 255; }
  // a cleared place is a circle: { x, z, r, k } where k grows from 0 to 1 while it clears
  let clear = [];
  // the holes are cut in the green channel only, by hand, so that the weather's mist (red) stays where it is
  const draw = () => { x.putImageData(base, 0, 0);
    if (clear.some((c) => c.k > 0)) { const img = x.getImageData(0, 0, Wd, Ht), d = img.data;
      for (const c of clear) { if (c.k <= 0) continue; const r = c.r * (0.3 + 0.7 * c.k), r0 = Math.max(0, Math.floor(c.z - R.y - r * 1.3)), r1 = Math.min(Ht - 1, Math.ceil(c.z - R.y + r * 1.3)), c0 = Math.max(0, Math.floor(c.x - R.x - r * 1.3)), c1 = Math.min(Wd - 1, Math.ceil(c.x - R.x + r * 1.3));
        for (let j = r0; j <= r1; j++) for (let i = c0; i <= c1; i++) { const dd = Math.hypot(i + 0.5 - (c.x - R.x), j + 0.5 - (c.z - R.y)) / r, keep = Math.min(1, Math.max(0, (dd - 0.6) / 0.65)), k = (j * Wd + i) * 4; d[k + 1] = Math.min(d[k + 1], d[k + 1] * (1 - c.k) + d[k + 1] * keep * c.k); } }
      x.putImageData(img, 0, 0); }
    tex.needsUpdate = true; };
  draw();
  const where = (w) => { if (typeof w === 'object') return { x: w.x, z: w.z, r: w.r || 14 }; const p = PLACES[w] || CAMERAS[w] || BUOYS[w] || SAMPLES[w]; if (!p) return null;
    const big = { kingfisherPool: 30, reedbeds: 18, estuary: 30, saltMarsh: 24, meadow: 22, wetWood: 22 }; return { x: p.x, z: p.z, r: big[w] || (CAMERAS[w] || BUOYS[w] || SAMPLES[w] ? 11 : 14) }; };
  let anim = null;
  const api = { tex,
    set(cleared) { clear = []; G.uStory.value = cleared === 'all' ? 0 : 0.5; if (Array.isArray(cleared)) for (const w of cleared) { const c = where(w); if (c) clear.push({ ...c, k: 1 }); } draw(); },
    clear(w, sec = 2) { const c = where(w); if (!c) return Promise.resolve(); const e = { ...c, k: 0 }; clear.push(e); return new Promise((res) => { const t0 = performance.now(); const step = () => { e.k = Math.min(1, (performance.now() - t0) / (sec * 1000)); e.k = e.k * e.k * (3 - 2 * e.k); draw(); if (e.k < 1) requestAnimationFrame(step); else res(); }; step(); }); },
    // the mist curls aside round a point for a few seconds; up to eight at once
    part(px, pz, r = 5) { const hs = G.uHoles.value; let best = 0; for (let i = 1; i < 8; i++) if (hs[i].w < hs[best].w) best = i; hs[best].set(px, pz, r, 1); hs[best].userData = performance.now(); },
    tick(dt) { for (const h of G.uHoles.value) if (h.w > 0) h.w = Math.max(0, h.w - dt * 0.28); } };
  api.set('all'); return api;
}

// ---- rain ----------------------------------------------------------------------------------------------------------------------------------
const RAIN_V = /* glsl */`
attribute vec4 aSeed; uniform float uTime; uniform float uRain; varying float vA;
void main() { vec3 box = vec3(60.0, 26.0, 60.0); vec3 base = aSeed.xyz * box - box * 0.5;
  float fall = mod(base.y - uTime * (13.0 + aSeed.w * 5.0) - cameraPosition.y, box.y) - box.y * 0.35;
  vec3 p = vec3(mod(base.x - cameraPosition.x, box.x) - box.x * 0.5, fall, mod(base.z - cameraPosition.z, box.z) - box.z * 0.5) + vec3(cameraPosition.x, cameraPosition.y, cameraPosition.z);
  p.y = max(p.y, -0.2);
  vec3 toCam = normalize(cameraPosition - p); vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), toCam));
  p += right * position.x * 0.028 + vec3(0.0, position.y * 0.75, 0.0) + vec3(position.y * 0.06, 0.0, 0.0);
  vA = step(fract(aSeed.w * 13.7), uRain) * (1.0 - smoothstep(18.0, 32.0, distance(p, cameraPosition))) * smoothstep(3.0, 9.0, distance(p, cameraPosition));
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`;
export function makeRain(scene) {
  const N = 9000, geo = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1); geo.index = q.index; geo.attributes.position = q.attributes.position;
  const seed = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) seed[i] = hash(i * 0.37 + 1.3, i * 0.11 + 7.1); geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seed, 4)); geo.instanceCount = N;
  const uRain = { value: 0 }, mat = new THREE.ShaderMaterial({ uniforms: { uTime: G.uTime, uRain }, transparent: true, depthWrite: false, vertexShader: RAIN_V,
    fragmentShader: 'varying float vA; void main() { gl_FragColor = vec4(0.86, 0.9, 0.96, 0.22 * vA); }' });
  const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.visible = false; scene.add(m);
  // drops falling from edges: each point [x, y, z, groundY]
  const dropMat = new THREE.MeshBasicMaterial({ color: '#dfe8f2', transparent: true, opacity: 0.75, depthWrite: false }), dropGeo = new THREE.BoxGeometry(0.035, 0.16, 0.035);
  let drops = null, dropPts = [];
  return { mesh: m, set(k) { uRain.value = k; m.visible = k > 0; if (drops) drops.visible = k > 0; },
    drips(points) { dropPts = points; if (drops) scene.remove(drops); drops = new THREE.InstancedMesh(dropGeo, dropMat, points.length); drops.frustumCulled = false; drops.visible = uRain.value > 0; scene.add(drops); },
    tick(t) { if (!drops || !drops.visible) return; const o = new THREE.Object3D(); dropPts.forEach(([x, y, z, gy], i) => { const ph = hash(i, 3.3), period = 0.8 + ph * 1.4, k = ((t + ph * 7) % period) / period, fall = (y - gy) * k * k; o.position.set(x, y - fall, z); o.scale.set(1, k < 0.08 ? 0.4 : 1, 1); o.updateMatrix(); drops.setMatrixAt(i, o.matrix); }); drops.instanceMatrix.needsUpdate = true; } };
}

// ---- shafts of light through broken cloud --------------------------------------------------------------------------------------------------
export function makeShafts(scene) {
  const cv = document.createElement('canvas'); cv.width = 64; cv.height = 256; const x = cv.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.25, 'rgba(255,255,255,0.8)'); g.addColorStop(1, 'rgba(255,255,255,0.0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 256); const h = x.createLinearGradient(0, 0, 64, 0); h.addColorStop(0, 'rgba(0,0,0,1)'); h.addColorStop(0.5, 'rgba(0,0,0,0)'); h.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = h; x.fillRect(0, 0, 64, 256);
  const tex = new THREE.CanvasTexture(cv), grp = new THREE.Group(); grp.visible = false; scene.add(grp);
  // a shaft fades away when it is seen from above, so that a high camera does not look through a sheet of light
  const mat = new THREE.ShaderMaterial({ uniforms: { map: { value: tex }, uCol: { value: new THREE.Color('#ffc4a0') }, uK: { value: 0.2 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: 'uniform sampler2D map; uniform vec3 uCol; uniform float uK; varying vec2 vUv; varying vec3 vW; void main() { vec3 vd = normalize(vW - cameraPosition); float side = pow(1.0 - abs(vd.y), 3.0); float a = texture2D(map, vUv).a * uK * side * smoothstep(4.0, 30.0, distance(vW, cameraPosition)) * (1.0 - smoothstep(14.0, 28.0, cameraPosition.y)); gl_FragColor = vec4(uCol * a, a); }' });
  const spots = [[-40, -30], [10, 15], [45, -10], [-15, 40], [60, 35], [-70, 10], [25, -55]];
  for (const [sx, sz] of spots) for (let k = 0; k < 2; k++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(10 + k * 6, 110), mat); m.position.set(sx + k * 4, 40, sz); m.userData.base = [sx + k * 4, sz]; m.rotation.y = k * 1.4; grp.add(m); }
  return { group: grp, set(on, sunDir) { grp.visible = !!on; if (!on) return; const d = sunDir.clone().normalize(); for (const m of grp.children) { m.position.set(m.userData.base[0] + d.x * 38, 38, m.userData.base[1] + d.z * 38); m.lookAt(m.position.x - d.x, m.position.y - d.y, m.position.z - d.z); m.rotateX(Math.PI / 2); } } };
}

// ---- glow-worm lights in the grass, and dew that glints ----------------------------------------------------------------------------------
export function makeSparks(scene) {
  const pick = (n, test, seed) => { const out = []; for (let i = 0; out.length < n && i < n * 40; i++) { const x = (hash(i, seed) - 0.5) * 200, z = (hash(seed, i) - 0.5) * 150, w = waterAt(x, z); if (test(x, z, w)) out.push([x, Math.max(0.05, groundAt(x, z)) + 0.12 + hash(i, 5) * 0.25, z]); } return out; };
  const worms = pick(700, (x, z, w) => w < -1.5 && w > -40 && ['meadow', 'path', 'reeds', 'marsh'].includes(kindAt(...toSquare(x, z))), 3.1);
  const dew = pick(5000, (x, z, w) => w < -0.8 && ['meadow', 'path', 'reeds'].includes(kindAt(...toSquare(x, z))), 7.7);
  const mk = (pts, colour, size) => { const g = new THREE.BufferGeometry(), ph = new Float32Array(pts.length); pts.forEach((p, i) => (ph[i] = hash(i, 9.1) * 6.28)); g.setAttribute('position', new THREE.Float32BufferAttribute(pts.flat(), 3)); g.setAttribute('aPh', new THREE.BufferAttribute(ph, 1));
    const u = { uTime: G.uTime, uK: { value: 0 }, uCol: { value: new THREE.Color(colour) }, uSize: { value: size }, uSunDir: G.uSunDir };
    const m = new THREE.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute float aPh; uniform float uTime; uniform float uSize; uniform float uK; varying float vB; void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        vB = uK * (0.5 + 0.5 * sin(uTime * (0.7 + fract(aPh) * 1.6) + aPh * 3.0)); vB = vB * vB; gl_PointSize = uSize * (300.0 / -mv.z) * (0.6 + 0.6 * vB); }`,
      fragmentShader: 'uniform vec3 uCol; varying float vB; void main() { float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(uCol * vB * smoothstep(0.5, 0.0, d) * 2.0, 1.0); }' });
    const p = new THREE.Points(g, m); p.frustumCulled = false; p.visible = false; scene.add(p); return { p, u }; };
  const w = mk(worms, '#a6ffc4', 0.16), d = mk(dew, '#ffffff', 0.07);
  return { set(L) { w.p.visible = !!L.worms; w.u.uK.value = L.worms ? 1.4 : 0; d.p.visible = !!L.dew; d.u.uK.value = L.dew ? 1.3 : 0; } };
}
export { mistify };
