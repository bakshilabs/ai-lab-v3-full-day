// The effects that are the sea's own (AGREEMENT.md, section 7: shafts, specks, soft shadows and the grade come from the shared shell):
//   reveal(robot, on, seconds)  the lamps come up, first as a point of light and then as a beam that reaches out, and colour comes back into what it touches (mats.js does the colour)
//   silt(scene, o)              a pool of soft brown-grey puffs. burst(at, o) rolls a whole cloud out over the bed; puff(at, o) is one small one
//   tether(scene, o)            the orange cable: set(points) lays it along a line of places, and hang(a, b, slack, sway) lets it hang between two
import { THREE, U, LAMPS, NOISE, wet, picture } from './mats.js';
import { rnd } from './geo.js';

const PUFF = { vertexShader: `attribute vec3 from, way; attribute vec4 k; attribute vec2 k2; uniform float uT; varying vec2 vQ; varying float vA, vSeed, vAge, vDist; varying vec3 vW; ${LAMPS}
varying float vLit;
void main(){ float age = max(uT - k.x, 0.0), life = k.y, a = age / life; vSeed = k.w; vAge = age; vQ = position.xy;
  float out0 = 1.0 - exp(-k2.y * age); vec3 c = from + way * out0; c += vec3(sin(age * 0.21 + k.w * 40.0), 0.35 * sin(age * 0.17 + k.w * 17.0), cos(age * 0.19 + k.w * 29.0)) * 0.05 * age / (1.0 + 0.12 * age);
  float size = k.z * (0.28 + 0.72 * out0 + 0.022 * age); vA = uT < k.x || a >= 1.0 ? 0.0 : smoothstep(0.0, 0.1, age) * (1.0 - smoothstep(0.25, 1.0, a)) * k2.x;
  float t = k.w * 6.283 + age * (k.w - 0.5) * 0.24, cs = cos(t), sn = sin(t); vec2 p = mat2(cs, -sn, sn, cs) * position.xy * vec2(1.0, 0.86) * size;
  vec4 v = viewMatrix * vec4(c, 1.0); vDist = -v.z; v.xy += p; vW = (inverse(viewMatrix) * v).xyz; vLit = lampAt(c + vec3(0.0, 0.12, 0.0)); if (vA <= 0.0) v.z = 10.0; gl_Position = projectionMatrix * v; }`,
  fragmentShader: `varying vec2 vQ; varying float vA, vSeed, vAge, vDist, vLit; varying vec3 vW; uniform vec3 col, dark, lamp; uniform float floorY; ${NOISE}
void main(){ float r = length(vQ) * 2.0; float n = n3(vec3(vQ * 3.1 + vSeed * 31.0, vAge * 0.13 + vSeed * 9.0)) * 0.62 + n3(vec3(vQ * 7.4 - vSeed * 17.0, vAge * 0.22)) * 0.38;
  float body = 1.0 - smoothstep(0.24 + 0.34 * n, 0.98, r + (0.5 - n) * 0.5), soft = smoothstep(floorY - 0.02, floorY + 0.20, vW.y) * smoothstep(0.25, 0.9, vDist), a = body * vA * mix(0.7, 1.0, n) * soft; if (a < 0.006) discard;
  float up = clamp(0.5 + vQ.y * 0.95 + (n - 0.5) * 0.85, 0.0, 1.0); vec3 c = mix(dark, col, up) + lamp * min(vLit, 1.6) * (0.25 + 0.75 * n);
  gl_FragColor = vec4(c, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` };
export function silt(scene, { max = 150, floor = 0, colour = '#a98f6d', dark = '#3f5157' } = {}) { const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1); g.index = q.index; g.setAttribute('position', q.attributes.position); g.instanceCount = max; const mk = (name, n) => { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * n), n); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(name, a); return a; }, from = mk('from', 3), way = mk('way', 3), k = mk('k', 4), k2 = mk('k2', 2); for (let i = 0; i < max; i++) k.setXYZW(i, -999, 1, 1, 0);
  const u = { uT: U.uT, uLp: U.uLp, uLd: U.uLd, uLk: U.uLk, col: { value: new THREE.Color(colour).multiplyScalar(0.62) }, dark: { value: new THREE.Color(dark).multiplyScalar(0.62) }, lamp: { value: new THREE.Color('#c79a62').multiplyScalar(0.85) }, floorY: { value: floor } }, m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...PUFF, uniforms: u, transparent: true, depthWrite: false })); m.frustumCulled = false; m.renderOrder = 4; scene.add(m); let next = 0; const R = rnd(77);
  const one = (f, w, t0, life, size, dense, quick) => { const i = next++ % max; from.setXYZ(i, ...f); way.setXYZ(i, ...w); k.setXYZW(i, t0, life, size, R()); k2.setXY(i, dense, quick); };
  return { mesh: m, floor(y) { u.floorY.value = y; }, clear() { for (let i = 0; i < max; i++) k.setX(i, -999); k.needsUpdate = true; },
    // a cloud that rolls out over the bed: a low fast ring first, then slower, fuller puffs that rise behind it, thinning over `life` seconds
    burst([x, y, z], { t = U.uT.value, reach = 1.7, life = 20, n = 84, height = 0.75, dense = 0.6 } = {}) { for (let i = 0; i < n; i++) { const a = i * 2.39996 + R() * 0.5, ring = i < n * 0.45, r = ring ? reach * (0.8 + R() * 0.4) : reach * R() ** 0.6 * 0.85, h = ring ? 0.08 + R() * 0.14 : 0.12 + R() * height * (1.1 - r / reach * 0.6); one([x + Math.cos(a) * 0.12, y + 0.08, z + Math.sin(a) * 0.12], [Math.cos(a) * r, h, Math.sin(a) * r], t + (ring ? R() * 0.1 : 0.1 + R() * 0.55), life * (0.55 + R() * 0.45), (ring ? 0.5 : 0.8) * (0.8 + R() * 0.55), dense * (ring ? 0.85 : 0.7), ring ? 1.7 : 1.0); } for (const b of [from, way, k, k2]) b.needsUpdate = true; },
    puff([x, y, z], { t = U.uT.value, reach = 0.6, life = 20, size = 1.2, dense = 0.5 } = {}) { const a = R() * 6.28; one([x, y + 0.1, z], [Math.cos(a) * reach, 0.2 + R() * 0.7, Math.sin(a) * reach], t, life * (0.6 + 0.4 * R()), size * (0.8 + 0.5 * R()), dense, 0.9); for (const b of [from, way, k, k2]) b.needsUpdate = true; } }; }

export function tether(scene, { r = 0.02, n = 40, colour = '#f07a1f' } = {}) { const M = 8, P = new Float32Array((n + 1) * (M + 1) * 3), N = new Float32Array(P.length), UV = new Float32Array((n + 1) * (M + 1) * 2), I = []; for (let i = 0; i < n; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + M + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(), pa = new THREE.BufferAttribute(P, 3), na = new THREE.BufferAttribute(N, 3), ua = new THREE.BufferAttribute(UV, 2); g.setAttribute('position', pa); g.setAttribute('normal', na); g.setAttribute('uv', ua); g.setIndex(I); const braid = picture('braid'); const mat = wet(colour, 'plain', { keep: 0.75, rough: 0.7, map: braid || undefined, side: THREE.DoubleSide }), mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.castShadow = true; scene.add(mesh);
  const p = Array.from({ length: n + 1 }, () => new THREE.Vector3()), T = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), Y = new THREE.Vector3(0, 0, 1), curve = new THREE.CatmullRomCurve3();
  const lay = () => { let l = 0; for (let i = 0; i <= n; i++) { T.copy(p[Math.min(n, i + 1)]).sub(p[Math.max(0, i - 1)]).normalize(); if (i) l += p[i].distanceTo(p[i - 1]); A.crossVectors(T, Y); if (A.lengthSq() < 0.001) A.set(1, 0, 0); A.normalize(); B.crossVectors(T, A); for (let j = 0; j <= M; j++) { const a = j / M * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), q = i * (M + 1) + j, x = A.x * c + B.x * s, y = A.y * c + B.y * s, z = A.z * c + B.z * s; N[q * 3] = x; N[q * 3 + 1] = y; N[q * 3 + 2] = z; P[q * 3] = p[i].x + x * r; P[q * 3 + 1] = p[i].y + y * r; P[q * 3 + 2] = p[i].z + z * r; UV[q * 2] = j / M * 2; UV[q * 2 + 1] = l / (r * 9); } } pa.needsUpdate = na.needsUpdate = ua.needsUpdate = true; };
  return { mesh, set(points) { curve.points = points.map((q) => (q.isVector3 ? q : new THREE.Vector3(...q))); for (let i = 0; i <= n; i++) curve.getPoint(i / n, p[i]); lay(); },
    hang(a, b, slack = 0.3, sway = 0.05, t = U.uT.value) { for (let i = 0; i <= n; i++) { const k = i / n, w = Math.sin(k * Math.PI); p[i].set(a[0] + (b[0] - a[0]) * k + w * sway * Math.sin(t * 0.7 + k * 5), a[1] + (b[1] - a[1]) * k - w * slack, a[2] + (b[2] - a[2]) * k + w * sway * Math.cos(t * 0.55 + k * 4)); } lay(); } }; }

// share is 0 to 1 of the lamps coming up, for reveal() and for the scripts: a hot point first, then the reach
export const lampCurve = (k) => (k <= 0 ? 0 : k < 0.14 ? 0.12 * (k / 0.14) : k < 0.24 ? 0.05 : 0.05 + 0.95 * (1 - Math.pow(1 - (k - 0.24) / 0.76, 2.4)));
export const reveal = (robot, on = true, sec = 1.4) => new Promise((done) => { const t0 = performance.now(); const step = () => { const k = Math.min(1, (performance.now() - t0) / 1000 / sec); robot.lamps(on ? lampCurve(k) : 1 - k); if (k < 1) requestAnimationFrame(step); else done(); }; step(); });
