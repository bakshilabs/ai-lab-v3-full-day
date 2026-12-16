// The light of the hour (DIRECTION.md section 4, "Light and weather through the hour"): one summer day from mid afternoon to night,
// fine weather with a light breeze. look(hour) gives every colour and strength for an hour from 14 to 22; buildSky(scene) makes the sky dome,
// the sun's glow, slow block clouds and the stars, and gives back setLook(L) and tick(t).
import { THREE, hash } from './mats.js';

// the keyframes of the day. top, mid and hor are the sky from the top down to the horizon; sun is where the sun is (x west is -1, z south is +1);
// sunC and sunP its colour and power; sky and gnd the two colours of the light from the sky; skyP its power; haze is the colour and thickness of the air;
// lamp is how lit the lanterns and stage lights are (0 to 1); night is 0 by day and 1 at night; bloom is how strongly bright things glow
const KEYS = [
  { h: 14.5, top: '#2f7fd6', mid: '#7cbcef', hor: '#dcecf2', sun: [-0.42, 0.78, 0.46], sunC: '#fff1d6', sunP: 3.2, sky: '#dcebff', gnd: '#c9b98a', skyP: 1.35, haze: '#d6e6ef', hazeK: 0.0042, lamp: 0, night: 0, bloom: 0.42, stars: 0 },
  { h: 15, top: '#2f7cd2', mid: '#7fbcec', hor: '#e2ebee', sun: [-0.5, 0.72, 0.42], sunC: '#ffecd0', sunP: 3.2, sky: '#dfe9fb', gnd: '#cbb98a', skyP: 1.32, haze: '#dbe6ec', hazeK: 0.0044, lamp: 0, night: 0, bloom: 0.42, stars: 0 },
  { h: 16.5, top: '#3a7fcf', mid: '#8fbde6', hor: '#f0e6d6', sun: [-0.66, 0.55, 0.36], sunC: '#ffe2b8', sunP: 3.1, sky: '#e6e4f2', gnd: '#d2b88a', skyP: 1.25, haze: '#e8dfd2', hazeK: 0.0048, lamp: 0, night: 0, bloom: 0.45, stars: 0 },
  { h: 18, top: '#4a74c2', mid: '#a7b8d8', hor: '#ffd2a2', sun: [-0.86, 0.3, 0.22], sunC: '#ffc888', sunP: 3.0, sky: '#e0d4e6', gnd: '#d8a874', skyP: 1.1, haze: '#f0c9a6', hazeK: 0.0058, lamp: 0.1, night: 0.08, bloom: 0.5, stars: 0 },
  { h: 19.5, top: '#4b4f9a', mid: '#c27a9e', hor: '#ff9a62', sun: [-0.95, 0.075, 0.12], sunC: '#ff9a5a', sunP: 2.2, sky: '#b4a4d2', gnd: '#c48a6a', skyP: 1.05, haze: '#e8977a', hazeK: 0.0068, lamp: 0.75, night: 0.32, bloom: 0.62, stars: 0.05 },
  { h: 21, top: '#0f1a48', mid: '#243a7e', hor: '#4a5aa0', sun: [0.25, 0.8, -0.35], sunC: '#9fb2ff', sunP: 0.62, sky: '#7a8cd6', gnd: '#46407a', skyP: 1.05, haze: '#2f3d78', hazeK: 0.0075, lamp: 1, night: 1, bloom: 0.78, stars: 1 },
  { h: 21.5, top: '#0c1642', mid: '#213576', hor: '#43519a', sun: [0.25, 0.8, -0.35], sunC: '#9fb2ff', sunP: 0.6, sky: '#7486d2', gnd: '#423c76', skyP: 1.05, haze: '#2b3874', hazeK: 0.0075, lamp: 1, night: 1, bloom: 0.8, stars: 1 },
];
const C = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
export function look(hour) { const h = Math.max(KEYS[0].h, Math.min(KEYS[KEYS.length - 1].h, hour)); let i = 0; while (i < KEYS.length - 2 && KEYS[i + 1].h <= h) i++;
  const a = KEYS[i], b = KEYS[i + 1], k = Math.max(0, Math.min(1, (h - a.h) / (b.h - a.h))), L = { hour };
  for (const key of Object.keys(a)) { if (key === 'h') continue; const p = a[key], q = b[key]; L[key] = typeof p === 'string' ? C(p, q, k) : Array.isArray(p) ? p.map((v, j) => v + (q[j] - v) * k) : p + (q - p) * k; }
  L.sunDir = new THREE.Vector3(...L.sun).normalize(); return L; }

const SKY_V = 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w; }';
const SKY_F = `varying vec3 vDir; uniform vec3 top, mid, hor, sunC, sunDir; uniform float sunK, night, stars; uniform float time;
float h(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
void main() { vec3 d = normalize(vDir); float y = d.y;
  vec3 c = y > 0.18 ? mix(mid, top, smoothstep(0.18, 0.75, y)) : mix(hor, mid, smoothstep(-0.02, 0.18, y));
  float s = max(0.0, dot(d, normalize(sunDir)));
  c += sunC * (pow(s, 600.0) * 3.5 + pow(s, 28.0) * 0.35 + pow(s, 5.0) * 0.12) * sunK;
  if (stars > 0.0 && y > 0.05) { vec3 g = floor(d * 260.0); float r = h(g); float tw = 0.6 + 0.4 * sin(time * (1.0 + r * 3.0) + r * 40.0); c += vec3(1.0, 0.97, 0.9) * step(0.9965, r) * tw * stars * smoothstep(0.05, 0.3, y) * 1.4; }
  gl_FragColor = vec4(c, 1.0); }`;

export function buildSky(scene) {
  const U = { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunC: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0, 1, 0) }, sunK: { value: 1 }, night: { value: 0 }, stars: { value: 0 }, time: { value: 0 } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(390, 48, 24), new THREE.ShaderMaterial({ uniforms: U, vertexShader: SKY_V, fragmentShader: SKY_F, side: THREE.BackSide, depthWrite: false, fog: false }));
  dome.renderOrder = -10; dome.frustumCulled = false; scene.add(dome);
  // block clouds: a few flat-bottomed puffs of white boxes that drift with the breeze and are tinted by the hour
  const cloudMat = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.35 }), clouds = new THREE.Group(); scene.add(clouds);
  for (let k = 0; k < 9; k++) { const c = new THREE.Group(), n = 4 + Math.floor(hash(k, 1) * 4); for (let i = 0; i < n; i++) { const w = 7 + hash(k, i) * 9, m = new THREE.Mesh(new THREE.BoxGeometry(w, 2.4 + hash(i, k) * 3, 5 + hash(k + 2, i) * 5), cloudMat); m.position.set(i * 5 - n * 2.5, hash(i + 4, k) * 2, (hash(i, k + 7) - 0.5) * 6); m.castShadow = false; c.add(m); }
    const ang = -2.4 + k * 0.62, r = 150 + hash(k, 9) * 80; c.position.set(Math.cos(ang) * r, 62 + hash(k, 4) * 30, Math.sin(ang) * r - 40); c.userData.r = r; c.userData.a = ang; clouds.add(c); }
  function setLook(L) { U.top.value.set(L.top); U.mid.value.set(L.mid); U.hor.value.set(L.hor); U.sunC.value.set(L.sunC); U.sunDir.value.copy(L.sunDir); U.sunK.value = L.sunDir.y > -0.05 && L.night < 0.9 ? 1 : 0; U.night.value = L.night; U.stars.value = L.stars;
    cloudMat.color.set(L.hor).lerp(new THREE.Color('#ffffff'), 0.65 * (1 - L.night)); cloudMat.emissive.set(L.night > 0.5 ? '#2a3260' : L.hor); cloudMat.emissiveIntensity = 0.25 + 0.2 * (1 - L.night); clouds.visible = L.night < 0.95; }
  function tick(t) { U.time.value = t; for (const c of clouds.children) { c.userData.a += 0.00004; c.position.x = Math.cos(c.userData.a) * c.userData.r; c.position.z = Math.sin(c.userData.a) * c.userData.r - 40; } }
  return { dome, clouds, setLook, tick, U };
}
