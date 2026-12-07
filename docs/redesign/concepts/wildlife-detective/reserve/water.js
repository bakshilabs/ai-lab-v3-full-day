// The water of Riverbend Reserve: one surface for the river, the brook, the pool, the creeks, the estuary and the sea, which moves, mirrors the
// sky, the trees and the people (a true reflection, drawn again for every picture), rings where a fish rises, rain falls or the pointer clicks,
// and has its own character in each place: fast and glittering at the riffle, clear and brown at the brook, flat and still at the pool, wide and
// silver at the estuary. The carpet of weed is a separate surface that can grow, shrink and be pulled out raft by raft.
//
//   makeWater(scene)          the surface (reserve.js makes it). It gives { mesh, ring(x, z, size), set(look), setLife(life), setWeed(cells) }
//   ring(x, z, size)          a ring spreading on the water from a point; size 1 is a fish rising, 0.4 a raindrop, 1.6 a stone
//   makeWeed(parent, size)    the carpet: { group, cells, rafts, setSize(size, seconds), pull(raft, seconds), raftAt(x, z) }
//   buildUnderwater(s, which, o)   the view of an underwater camera: which is 'C1' (the Upper Riffle) or 'C4' (Kingfisher Pool); o.weed is
//                             'today' (dark green under the carpet) or 'none' (clear). It builds into s.g and gives { eye, at, fov, fish, branch }
import { THREE, G, AIR, hash, Boxes, vcMat, jit } from './common.js';
import { waterAt, river, brook, SQ, U, V, groundAt, weedCells, weedWeek, TILE, PLACES, toWorld, noise } from './layout.js';

// ---- the character of the water at every place, as three small pictures over the country (one pixel for each unit) ----------------------------
const RECT = { x: -150, z: -130, w: 300, h: 280 };
function charMaps() {
  const mk = () => { const c = document.createElement('canvas'); c.width = RECT.w; c.height = RECT.h; return c; };
  const a = mk(), b = mk(), c = mk(), A = a.getContext('2d').createImageData(RECT.w, RECT.h), B = b.getContext('2d').createImageData(RECT.w, RECT.h), Cc = c.getContext('2d').createImageData(RECT.w, RECT.h);
  for (let j = 0; j < RECT.h; j++) for (let i = 0; i < RECT.w; i++) { const x = RECT.x + i + 0.5, z = RECT.z + j + 0.5, u = x / SQ + 16, v = z / SQ + 12, w = waterAt(x, z), k = (j * RECT.w + i) * 4;
    // flow: down the river (towards +z), east along the brook; fast at the riffle, slow at the pool and the estuary
    let fx = 0, fz = 0, sp = 0.35; const r0 = river(v - 0.15), r1 = river(v + 0.15); fx = (r1.u - r0.u) * SQ / (0.3 * SQ); fz = 1;
    const bk = brook(u); const inBrook = bk && Math.abs(v - bk.v) < 0.7 && u < 13.4; if (inBrook) { fx = 1; fz = 0; sp = 0.3; }
    if (v > 2.4 && v < 6.3 && !inBrook) sp = 1;                      // the Upper Riffle
    else if (v < 2.4 || (v > 6.3 && v < 8)) sp = 0.55;
    else if (v > 12.6 && v < 17) sp = 0.08;                            // the pool, almost still
    else if (v > 17 && v < 20) sp = 0.4; else if (v > 20) sp = 0.18;
    const l = Math.hypot(fx, fz) || 1; fx /= l; fz /= l;
    A.data[k] = 128 + fx * sp * 127; A.data[k + 1] = 128 + fz * sp * 127; A.data[k + 2] = Math.max(0, Math.min(1, 1 - w / 3.5)) * 255; A.data[k + 3] = 255;
    // tints: brown of the brook, orange below the Old Pipe, silver of the estuary and the sea
    const brown = inBrook ? 1 : 0, orange = Math.max(0, 1 - Math.hypot(u - 17.7, (v - 8.6) * 1.4) / 0.9) * 0.6, silver = Math.max(0, Math.min(1, (v - 20.5) / 2.5));
    B.data[k] = brown * 255; B.data[k + 1] = orange * 255; B.data[k + 2] = silver * 255; B.data[k + 3] = 255;
    // clearness (how much of the bed shows), the dark green of the pool, and where fish rise in the quiet life
    const clear = v > 2.4 && v < 6.3 ? 0.85 : inBrook ? 0.7 : v > 12.6 && v < 17.2 ? 0.08 : v > 20 ? 0.35 : 0.5;
    const pool = v > 12.4 && v < 17.4 ? 1 : v > 17.4 && v < 19.5 ? 0.45 : 0;
    const rise = v > 1 && v < 7.6 && !inBrook ? 1 : 0;
    Cc.data[k] = clear * 255; Cc.data[k + 1] = pool * 255; Cc.data[k + 2] = rise * 255; Cc.data[k + 3] = 255; }
  a.getContext('2d').putImageData(A, 0, 0); b.getContext('2d').putImageData(B, 0, 0); c.getContext('2d').putImageData(Cc, 0, 0);
  const t = (cv) => { const tx = new THREE.CanvasTexture(cv); tx.minFilter = tx.magFilter = THREE.LinearFilter; tx.generateMipmaps = false; tx.colorSpace = THREE.NoColorSpace; return tx; };
  return { flow: t(a), tint: t(b), life: t(c), lifeCanvas: c, lifeData: Cc };
}

const VERT = /* glsl */`
uniform mat4 uTexM; varying vec4 vRefl; varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vRefl = uTexM * vec4(position, 1.0); gl_Position = projectionMatrix * viewMatrix * w; }`;
const FRAG = /* glsl */`
uniform sampler2D tRefl; uniform sampler2D tFlow; uniform sampler2D tTint; uniform sampler2D tLife; uniform vec4 uRect; uniform vec4 uRings[16]; uniform float uRain; uniform float uLifeAll;
uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uPoolCol; uniform vec3 uBrown; uniform vec3 uSilver; uniform vec3 uSky; uniform float uGlint; uniform float uNightW; uniform float uReflK;
varying vec4 vRefl; varying vec3 vW;
${AIR}
float wh(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float wn(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f); return mix(mix(wh(i), wh(i + vec2(1, 0)), u.x), mix(wh(i + vec2(0, 1)), wh(i + vec2(1, 1)), u.x), u.y); }
float waves(vec2 p) { return wn(p) * 0.55 + wn(p * 2.3 + 4.1) * 0.3 + wn(p * 5.1 + 1.7) * 0.15; }
vec2 grad(vec2 p) { float e = 0.07, c = waves(p); return vec2(waves(p + vec2(e, 0.0)) - c, waves(p + vec2(0.0, e)) - c) / e; }
// rings: r is the radius now, the wave is a few crests behind it, fading as it grows
vec3 ringAt(vec2 p, vec2 c, float age, float size) { if (age < 0.0 || age > 3.2 * size + 0.6) return vec3(0.0);
  float r = age * (1.6 + size * 0.9), d = distance(p, c), x = d - r, w = exp(-x * x * 9.0 / (size * size + 0.05)) * (1.0 - age / (3.2 * size + 0.6));
  vec2 dir = (p - c) / max(d, 0.001); return vec3(dir * cos(x * 9.0 / max(size, 0.25)) * w, w); }
void main() {
  vec2 uv = (vW.xz - uRect.xy) / uRect.zw; vec4 fl = texture2D(tFlow, uv), ti = texture2D(tTint, uv), li = texture2D(tLife, uv);
  vec2 flow = (fl.rg - 0.5) * 2.0; float speed = length(flow), shore = fl.b;
  // two layers of waves carried down the flow, blended so that they never stretch
  float T = uTime * 0.35, p0 = fract(T), p1 = fract(T + 0.5), wb = abs(1.0 - 2.0 * p0);
  vec2 q = vW.xz * 0.55, adv = flow * 2.2;
  vec2 g = mix(grad(q - adv * p0 + vec2(0.0, uTime * 0.02)), grad(q - adv * p1 + 7.3), 1.0 - wb);
  vec2 g2 = grad(vW.xz * 1.9 + vec2(uTime * 0.21, -uTime * 0.17)) * 0.5 + grad(vW.xz * 0.12 + vec2(uTime * 0.03, uTime * 0.02)) * 2.0 * ti.b;
  float amp = 0.035 + speed * 0.38 + ti.b * 0.06;
  vec3 n = normalize(vec3(-(g.x + g2.x * 0.6) * amp, 1.0, -(g.y + g2.y * 0.6) * amp));
  // rings from fish, rain and clicks
  vec3 rs = vec3(0.0);
  for (int i = 0; i < 16; i++) { vec4 R = uRings[i]; if (R.w > 0.0) rs += ringAt(vW.xz, R.xy, uTime - R.z, R.w); }
  if (uRain > 0.0) { vec2 cell = floor(vW.xz / 1.1); for (int i = 0; i < 4; i++) { vec2 cc = cell + vec2(float(i - (i / 2) * 2), float(i / 2)); float h = wh(cc), per = 0.9 + h * 0.7, age = mod(uTime + h * 9.0, per);
      rs += ringAt(vW.xz, (cc + vec2(wh(cc + 3.1), wh(cc + 7.7))) * 1.1, age, 0.32) * step(h, uRain); } }
  float life = max(li.b, uLifeAll * li.g);
  if (life > 0.01) { vec2 cell = floor(vW.xz / 7.0); float h = wh(cell + 11.0), per = 5.0 + h * 7.0, age = mod(uTime + h * 30.0, per);
    rs += ringAt(vW.xz, (cell + 0.2 + 0.6 * vec2(wh(cell + 1.3), wh(cell + 5.9))) * 7.0, age, 0.9) * step(0.45, h) * life; }
  n = normalize(n + vec3(-rs.x * 0.55, 0.0, -rs.y * 0.55));
  vec3 vd = normalize(cameraPosition - vW); float ndv = max(dot(n, vd), 0.0);
  float fres = 0.12 + 0.88 * pow(1.0 - ndv, 4.0);
  // the reflection, wobbled by the waves
  vec4 rp = vRefl; rp.xy += n.xz * (0.9 + speed * 2.0) * rp.w * 0.06;
  vec3 refl = texture2DProj(tRefl, rp).rgb;
  // the water's own colour: the sky's colour in it, deepened, with the dark green of the pool, the brown of the brook and the silver of the estuary
  float pool = li.g, clear = li.r;
  vec3 body = mix(uDeep, uShallow, shore * 0.6 + clear * 0.3);
  body = mix(body, uPoolCol, pool * 0.85);
  body = mix(body, uBrown, ti.r * 0.65); body = mix(body, vec3(0.62, 0.3, 0.1) * (1.0 - uNightW * 0.8), ti.g * 0.55); body = mix(body, uSilver, ti.b * 0.5);
  vec3 c = mix(body, refl, clamp(fres * uReflK + pool * 0.08, 0.0, 1.0));
  // glints of the sun, glitter on fast water, and white water at the riffle
  vec3 h = normalize(uSunDir + vd); float sp = pow(max(dot(n, h), 0.0), 260.0) * (1.5 + speed * 6.0);
  float sparkle = step(0.93 - speed * 0.12, wn(vW.xz * 7.0 + uTime * vec2(1.3, -2.1))) * speed;
  c += uSunCol * (sp * 2.5 + sparkle * 1.6) * uGlint;
  float foam = smoothstep(0.62, 0.86, waves(vW.xz * vec2(1.2, 0.5) - flow * uTime * 1.6)) * smoothstep(0.55, 0.95, speed) * (0.55 + 0.45 * shore);
  foam += smoothstep(0.75, 1.0, shore) * 0.25 * (0.5 + 0.5 * sin(uTime * 1.3 + vW.x * 0.7 + vW.z * 0.4)) * (1.0 - pool);
  c = mix(c, vec3(0.92, 0.95, 0.97) * (1.0 - uNightW * 0.75), clamp(foam, 0.0, 0.8));
  c += vec3(0.9, 0.95, 1.0) * rs.z * 0.35 * (1.0 - uNightW * 0.6);
  float alpha = mix(1.0 - clear * 0.72 * (0.5 + 0.5 * shore + 0.4), 1.0, fres);
  gl_FragColor = vec4(airMix(c, vW), clamp(alpha, 0.0, 1.0));
}`;
// the mirror: the scene drawn again from below the water, into a picture that the surface reads (the same method as three.js's own reflector)
function mirror(mesh, scale = 0.6) {
  const rt = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType }), cam = new THREE.PerspectiveCamera(), tm = new THREE.Matrix4();
  const P = new THREE.Plane(), N = new THREE.Vector3(), Wp = new THREE.Vector3(), Cp = new THREE.Vector3(), R = new THREE.Matrix4(), look = new THREE.Vector3(), view = new THREE.Vector3(), tgt = new THREE.Vector3(), q = new THREE.Vector4(), clip = new THREE.Vector4(), sz = new THREE.Vector2();
  mesh.onBeforeRender = (renderer, scene, camera) => {
    if (mesh.userData.inMirror) return;
    renderer.getDrawingBufferSize(sz); const w = Math.max(64, Math.round(sz.x * scale)), h = Math.max(64, Math.round(sz.y * scale)); if (rt.width !== w || rt.height !== h) rt.setSize(w, h);
    Wp.setFromMatrixPosition(mesh.matrixWorld); Cp.setFromMatrixPosition(camera.matrixWorld); R.extractRotation(mesh.matrixWorld); N.set(0, 0, 1).applyMatrix4(R);
    view.subVectors(Wp, Cp); if (view.dot(N) > 0) return; view.reflect(N).negate(); view.add(Wp);
    R.extractRotation(camera.matrixWorld); look.set(0, 0, -1).applyMatrix4(R).add(Cp); tgt.subVectors(Wp, look).reflect(N).negate().add(Wp);
    cam.position.copy(view); cam.up.set(0, 1, 0).applyMatrix4(R).reflect(N); cam.lookAt(tgt); cam.far = camera.far; cam.near = camera.near; cam.updateMatrixWorld(); cam.projectionMatrix.copy(camera.projectionMatrix);
    tm.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1); tm.multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse).multiply(mesh.matrixWorld); mesh.material.uniforms.uTexM.value.copy(tm);
    P.setFromNormalAndCoplanarPoint(N, Wp).applyMatrix4(cam.matrixWorldInverse); clip.set(P.normal.x, P.normal.y, P.normal.z, P.constant);
    const pm = cam.projectionMatrix.elements; q.x = (Math.sign(clip.x) + pm[8]) / pm[0]; q.y = (Math.sign(clip.y) + pm[9]) / pm[5]; q.z = -1; q.w = (1 + pm[10]) / pm[14];
    clip.multiplyScalar(2 / clip.dot(q)); pm[2] = clip.x; pm[6] = clip.y; pm[10] = clip.z + 1 - 0.003; pm[14] = clip.w;
    mesh.visible = false; mesh.userData.inMirror = true; const was = renderer.getRenderTarget(), au = renderer.shadowMap.autoUpdate, tmode = renderer.toneMapping; renderer.shadowMap.autoUpdate = false; renderer.toneMapping = THREE.NoToneMapping;
    for (const o of mesh.userData.hideInMirror || []) o.visible = false;
    renderer.setRenderTarget(rt); renderer.state.buffers.depth.setMask(true); renderer.clear(); renderer.render(scene, cam);
    for (const o of mesh.userData.hideInMirror || []) o.visible = true;
    renderer.shadowMap.autoUpdate = au; renderer.toneMapping = tmode; renderer.setRenderTarget(was); mesh.visible = true; mesh.userData.inMirror = false;
    if (camera.viewport) renderer.state.viewport(camera.viewport); };
  return rt;
}
export function makeWater(scene) {
  const maps = charMaps(), rings = Array.from({ length: 16 }, () => new THREE.Vector4(0, 0, -99, 0));
  const u = { ...G, tRefl: { value: null }, uTexM: { value: new THREE.Matrix4() }, tFlow: { value: maps.flow }, tTint: { value: maps.tint }, tLife: { value: maps.life }, uRect: { value: new THREE.Vector4(RECT.x, RECT.z, RECT.w, RECT.h) },
    uRings: { value: rings }, uRain: { value: 0 }, uLifeAll: { value: 0 }, uDeep: { value: new THREE.Color('#1f4a5a') }, uShallow: { value: new THREE.Color('#3f7a78') }, uPoolCol: { value: new THREE.Color('#1d3b2a') },
    uBrown: { value: new THREE.Color('#6b4a2a') }, uSilver: { value: new THREE.Color('#c9d4dc') }, uSky: { value: new THREE.Color('#9fc4e0') }, uGlint: { value: 1 }, uNightW: { value: 0 }, uReflK: { value: 1 } };
  const mat = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: true });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(700, 700, 1, 1), mat); mesh.rotation.x = -Math.PI / 2; mesh.position.set(0, 0, 60); mesh.renderOrder = 1; mesh.receiveShadow = false; mesh.userData.noAlive = false; mesh.name = 'water';
  u.tRefl.value = mirror(mesh).texture; scene.add(mesh);
  let ri = 0;
  return { mesh, uniforms: u,
    ring(x, z, size = 1) { rings[ri].set(x, z, G.uTime.value, size); ri = (ri + 1) % 16; },
    set(L) { u.uDeep.value.set(L.water[0]); u.uShallow.value.set(L.water[1]); u.uPoolCol.value.set(L.water[2] || '#1d3b2a'); u.uBrown.value.set(L.water[3] || '#6b4a2a'); u.uSilver.value.set(L.water[4] || L.sky[2]);
      u.uRain.value = L.rain || 0; u.uGlint.value = L.glint ?? 1; u.uNightW.value = L.night || 0; u.uReflK.value = L.reflK ?? 1; },
    setLife(life) { u.uLifeAll.value = life === 'full' ? 1 : 0; } };
}

// ---- the carpet of weed --------------------------------------------------------------------------------------------------------------------
// Every 1.5-unit cell that the carpet can ever cover is one copy of a flat tile of small floating rosettes. A cell shows when the carpet has
// reached it; rafts are groups of about nine cells that the crew pulls out together.
function weedTile() { const b = new Boxes(), base = ['#7dcc4a', '#86d152', '#78c446', '#8fd65c'];
  b.box(0, -0.02, 0, TILE * 1.02, 0.06, TILE * 1.02, '#74c043', { skip: ['ny'] });
  for (let i = 0; i < 9; i++) { const x = (i % 3 - 1) * 0.5 + (hash(i, 1) - 0.5) * 0.2, z = (Math.floor(i / 3) - 1) * 0.5 + (hash(i, 2) - 0.5) * 0.2, s = 0.26 + hash(i, 3) * 0.14;
    b.box(x, 0.03, z, s, 0.05, s, base[i % 4], { ry: hash(i, 4) * 1.5, skip: ['ny'] }); if (hash(i, 5) > 0.55) b.box(x + 0.08, 0.07, z - 0.05, s * 0.5, 0.03, s * 0.5, '#a3df72', { ry: 0.4, skip: ['ny'] }); }
  return b.geometry(); }
export function makeWeed(parent, size = 5) {
  const grown = weedCells('grown'), patch = weedCells('patch'), keyOf = (x, z) => `${Math.round(x * 2)},${Math.round(z * 2)}`, seen = new Set(), cells = [];
  for (const [x, z] of [...grown, ...patch]) { const k = keyOf(x, z); if (seen.has(k)) continue; seen.add(k); const v = z / SQ + 12, u = x / SQ + 16, inPool = v > 12.75 && v < 17.0;
    const tongue = v >= 17.0 && v < 17.9 && Math.abs(u - 16.6 + (v - 17) * 0.3) < 0.9 - (v - 17) * 0.6; const wk = weedWeek(x, z), isPatch = patch.some(([px, pz]) => keyOf(px, pz) === k);
    cells.push({ x, z, week: inPool || tongue ? wk : Math.max(5.6, wk), inPool: inPool || tongue, patch: isPatch, show: 0, want: 0 }); }
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), geo = weedTile(), mesh = new THREE.InstancedMesh(geo, mat, cells.length); mesh.receiveShadow = true; mesh.castShadow = false; mesh.name = 'weed';
  const o = new THREE.Object3D(), cc = new THREE.Color();
  cells.forEach((c, i) => { c.ry = Math.floor(hash(c.x, c.z) * 4) * Math.PI / 2; mesh.setColorAt(i, cc.setHSL(0.27 + (hash(c.z, c.x) - 0.5) * 0.02, 0.55, 0.92 + (hash(c.x * 3, c.z) - 0.5) * 0.12, THREE.SRGBColorSpace)); });
  // rafts: cells grouped by squares of 4.5 units
  const rafts = new Map(); cells.forEach((c, i) => { const k = `${Math.floor(c.x / 4.5)},${Math.floor(c.z / 4.5)}`; if (!rafts.has(k)) rafts.set(k, { cells: [], x: 0, z: 0, out: 0 }); rafts.get(k).cells.push(i); });
  const raftList = [...rafts.values()]; for (const r of raftList) { r.x = r.cells.reduce((s, i) => s + cells[i].x, 0) / r.cells.length; r.z = r.cells.reduce((s, i) => s + cells[i].z, 0) / r.cells.length; for (const i of r.cells) cells[i].raft = r; }
  const place = () => { cells.forEach((c, i) => { const k = c.show, out = c.raft.out; o.position.set(c.x + (c.raft.dx || 0) * out, 0.015 + out * 0.35, c.z + (c.raft.dz || 0) * out); o.rotation.set(0, c.ry, 0); const s = k * (1 - out * 0.5); o.scale.set(s, 1, s); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); }); mesh.instanceMatrix.needsUpdate = true; mesh.instanceColor.needsUpdate = true; };
  const wantOf = (sz, c) => sz === 'none' || sz === 0 ? 0 : sz === 'grown' ? (c.patch && !c.inPool ? 1 : 1) : sz === 'patch' ? (c.patch ? 1 : 0) : (c.inPool && c.week <= (sz === 'today' ? 5 : +sz) ? 1 : 0);
  const api = { group: mesh, mesh, cells, rafts: raftList, size,
    // sets the size at once (seconds 0) or grows and shrinks to it over the seconds given, the nearest cells first
    setSize(sz, sec = 0) { api.size = sz; cells.forEach((c) => { c.want = wantOf(sz, c); c.raft.out = c.want ? 0 : c.raft.out; }); if (!sec) { cells.forEach((c) => { c.show = c.want; }); place(); return Promise.resolve(); }
      const from = cells.map((c) => c.show), t0 = performance.now(); return new Promise((res) => { const step = () => { const k = Math.min(1, (performance.now() - t0) / (sec * 1000));
        cells.forEach((c, i) => { const order = Math.min(1, c.week / 9), kk = Math.max(0, Math.min(1, (k - order * 0.6) / 0.4)); c.show = from[i] + (c.want - from[i]) * kk; }); place(); if (k < 1) requestAnimationFrame(step); else res(); }; step(); }); },
    // a raft is pulled towards (tx, tz), lifting a little and shrinking, over the seconds given
    pull(r, sec = 1.2, tx, tz) { const raft = typeof r === 'number' ? raftList[r] : r; if (!raft) return Promise.resolve(); raft.dx = (tx ?? raft.x - 6) - raft.x; raft.dz = (tz ?? raft.z) - raft.z; const t0 = performance.now();
      return new Promise((res) => { const step = () => { const k = Math.min(1, (performance.now() - t0) / (sec * 1000)); raft.out = k * k * (3 - 2 * k); place(); if (k < 1) requestAnimationFrame(step); else { for (const i of raft.cells) { cells[i].show = 0; cells[i].want = 0; } raft.out = 0; place(); res(); } }; step(); }); },
    raftAt(x, z) { let best = null, bd = 1e9; for (const r of raftList) { if (!r.cells.some((i) => cells[i].show > 0.5)) continue; const d = Math.hypot(r.x - x, r.z - z); if (d < bd) { bd = d; best = r; } } return bd < 5 ? best : null; },
    shown() { return raftList.filter((r) => r.cells.some((i) => cells[i].show > 0.5)); } };
  api.setSize(size === 'today' ? 5 : size); parent.add(mesh); return api;
}

// ---- the underwater cameras ----------------------------------------------------------------------------------------------------------------
// A small scene of its own, built into s.g, for the view through an underwater camera: C1 at the Upper Riffle (clear, bright, pale stones,
// trout over them) or C4 under the angler's jetty in Kingfisher Pool (dark green under the carpet, the sunken branch; clear when o.weed is 'none').
export function buildUnderwater(s, which = 'C1', o = {}) {
  const clear = which === 'C1' || o.weed === 'none', g = new THREE.Group(); s.g.add(g);
  const water = clear ? (which === 'C1' ? '#5fa8a6' : '#4f9688') : '#1d3a26', deep = clear ? (which === 'C1' ? '#2f6f78' : '#2d6660') : '#0c1d12';
  s.scene.background = new THREE.Color(deep); s.scene.fog = new THREE.FogExp2(water, clear ? 0.07 : 0.16);
  const b = new Boxes(); for (let i = -14; i <= 14; i++) for (let j = -2; j <= 26; j++) { const x = i * 0.9, z = -j * 0.9, h = hash(i, j), y = -2.6 + h * 0.3 + Math.max(0, Math.abs(x) - 6) * 0.25;
    b.box(x, y - 1, z, 0.9, 1, 0.9, clear ? jit(which === 'C1' ? '#c9bfa9' : '#8a8466', i, j, 0.12) : jit('#3a3a26', i, j, 0.1), { skip: ['ny'] });
    if (which === 'C1' && h > 0.55) b.box(x + (h - 0.7) * 0.5, y, z, 0.35 + h * 0.4, 0.18 + h * 0.22, 0.3 + h * 0.35, jit(['#d8d0c0', '#bdb3a0', '#a8a294', '#e2dccd'][Math.floor(h * 40) % 4], i, j, 0.08), { ry: h * 3 }); }
  g.add(b.mesh(vcMat()));
  // light from above: clear water has rippling bright patches; under the carpet only a dim green glow
  s.hemi.color.set(clear ? '#cfeee8' : '#4a6a3a'); s.hemi.groundColor.set(clear ? '#6a8a7a' : '#1a2414'); s.hemi.intensity = clear ? 1.6 : 0.6; s.sun.color.set(clear ? '#ffe2c8' : '#6f8a4a'); s.sun.intensity = clear ? 2.4 : 0.3; s.sun.position.set(2, 20, 4);
  const surf = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShaderMaterial({ uniforms: { uTime: G.uTime, uClear: { value: clear ? 1 : 0 } }, side: THREE.DoubleSide, depthWrite: false, transparent: true,
    vertexShader: 'varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uTime; uniform float uClear; varying vec2 vP; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ float c = n(vP*1.3+uTime*0.4)*n(vP*2.1-uTime*0.3); vec3 lit = mix(vec3(0.05,0.12,0.04), vec3(0.75,0.95,0.92)*1.6, uClear); gl_FragColor = vec4(lit*(0.4+c*1.2), 0.9); }` }));
  surf.rotation.x = Math.PI / 2; surf.position.set(0, 0.6, -10); g.add(surf);
  if (!clear) { const wb = new Boxes(); for (let i = 0; i < 90; i++) { const x = (hash(i, 1) - 0.5) * 26, z = -hash(i, 2) * 22; wb.box(x, 0.2 - hash(i, 3) * 0.5, z, 0.08, 0.5 + hash(i, 4) * 0.8, 0.08, '#2a4a1a'); } g.add(wb.mesh(vcMat())); }
  // god rays in clear water
  if (clear) for (let i = 0; i < 7; i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(1.2 + hash(i, 1) * 1.6, 9), new THREE.MeshBasicMaterial({ color: '#d8fff6', transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    r.position.set((hash(i, 2) - 0.5) * 10, -1, -3 - hash(i, 3) * 12); r.rotation.z = 0.25; g.add(r); }
  return { group: g, eye: [0, -1.2, 2.5], at: [0, -1.6, -8], fov: 52, clear };
}
