// The light, the sky and the air of the farm at each time of the hour (DIRECTION.md section 4, "Seasons, weather and light through the hour").
// The sun is never more than 35 degrees above the horizon outdoors, and its light is warm. farmLook(time) blends between the keys below.
//
//   farmLook(time)        the look at a time from 6.5 (half past six) to 20: the sun's direction, colour and strength, the sky's three colours,
//                         the haze, the light from the sky, night (0 by day to 1 at night), mist, stars and the moon
//   buildSky(scene, look) a dome with the sky, the sun's glow, stars and the moon, and block clouds; gives { dome, clouds, moon, setLook, tick }
//   lightScene(s, look, { centre, half })   puts the look on a kit scene: the sun and its shadows (centred on the part of the farm in view),
//                         the light of the sky, the haze, and the sky as the light that shiny things reflect
import { THREE } from './mats.js';
import { renderer } from '../../level-kit/stage.js';
const C = (h) => new THREE.Color(h);
// [time, sun azimuth (degrees from north, clockwise), sun height (degrees), sun colour, sun strength, sky top, sky middle, horizon, haze colour,
//  haze thickness, sky light, ground light, sky light strength, night, mist, sun glow]
const KEYS = [
  [6.5, 72, 7, '#ffb37e', 3.2, '#5d78b8', '#e4b1b6', '#ffd6a4', '#f0c8b6', 0.0075, '#b7c3ea', '#7e6a5c', 0.55, 0.15, 1, 1.0],
  [7.5, 84, 13, '#ffcf98', 3.1, '#4f8bd0', '#a9cdeb', '#ffe2bd', '#e6dccf', 0.0062, '#c4d6f0', '#8a7560', 0.6, 0, 0.35, 0.8],
  [10, 122, 32, '#fff1da', 3.4, '#2a76d0', '#7fbcf0', '#e2f1ff', '#d6e6f4', 0.0042, '#cfe0f7', '#86775f', 0.62, 0, 0, 0.45],
  [12.5, 172, 35, '#fff5e4', 3.3, '#3485db', '#94c9f1', '#eaf5ff', '#e0ecf4', 0.0048, '#d8e6f6', '#8f8066', 0.66, 0, 0, 0.4],
  [16.5, 250, 25, '#ffc46e', 3.6, '#3f7fc4', '#a9c6dc', '#ffdea4', '#efd6aa', 0.0068, '#c7cfdd', '#8a6a45', 0.5, 0, 0, 0.95],
  [17.5, 256, 8, '#ff9447', 3.2, '#4a69aa', '#d79a86', '#ffbf7a', '#e6a77e', 0.0085, '#a9b2d6', '#7a5a40', 0.48, 0.25, 0.25, 1.25],
  [18.3, 264, 1.5, '#ff7a4a', 1.4, '#232f62', '#7f5f92', '#e9907a', '#8c6a86', 0.0095, '#6d74aa', '#4a3a40', 0.42, 0.65, 0.35, 1.1],
  [20, 235, 22, '#9fb6ea', 0.55, '#060b22', '#121d48', '#29346a', '#1b2452', 0.011, '#4b5a96', '#1a1a2a', 0.32, 1, 0.2, 0],
];
const lerpC = (a, b, k) => '#' + C(a).lerp(C(b), k).getHexString();
export function farmLook(time) {
  let i = 0; while (i < KEYS.length - 2 && time > KEYS[i + 1][0]) i++; const a = KEYS[i], b = KEYS[i + 1], k = Math.max(0, Math.min(1, (time - a[0]) / (b[0] - a[0])));
  const n = (j) => a[j] + (b[j] - a[j]) * k, c = (j) => lerpC(a[j], b[j], k);
  const az = n(1) * Math.PI / 180, el = Math.min(35, n(2)) * Math.PI / 180;
  const sun = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
  return { time, sun, az: n(1), el: n(2), sunColour: c(3), sunPower: n(4), top: c(5), mid: c(6), horizon: c(7), haze: c(8), hazeK: n(9), skyLight: c(10), groundLight: c(11), skyPower: n(12), night: n(13), mist: n(14), glow: n(15),
    stars: time >= 18.6 ? Math.min(1, (time - 18.6) / 1.2) : 0, moon: time >= 18 ? Math.min(1, (time - 18) / 1.5) : 0, moonDir: new THREE.Vector3(-0.8, 0.21, -0.26).normalize() };
}

// ---- the dome ------------------------------------------------------------------------------------------------------------------------------
const DOME_V = 'varying vec3 vDir; void main() { vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99999; }';
const DOME_F = `uniform vec3 top, mid, hor, sunCol, sunDir, moonDir; uniform float glow, stars, moon, time; varying vec3 vDir;
float h21(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5); }
void main() { vec3 d = normalize(vDir); float y = d.y;
  vec3 c = mix(hor, mid, smoothstep(-0.02, 0.22, y)); c = mix(c, top, smoothstep(0.18, 0.75, y)); c = mix(c, hor * 0.82, smoothstep(0.0, -0.25, y));
  float s = max(dot(d, normalize(sunDir)), 0.0);
  c += sunCol * (pow(s, 6.0) * 0.38 + pow(s, 60.0) * 0.6) * glow; c += sunCol * smoothstep(0.9993, 0.9997, s) * 6.0 * step(-0.02, sunDir.y) * glow;
  // a band of warm light low along the horizon on the sun's side
  c += sunCol * 0.22 * glow * exp(-abs(y) * 9.0) * pow(max(dot(normalize(d.xz), normalize(sunDir.xz)), 0.0), 2.0);
  if (stars > 0.0) { vec2 g = vec2(atan(d.z, d.x) * 120.0, asin(clamp(y, -1.0, 1.0)) * 120.0); vec2 id = floor(g), f = fract(g) - 0.5; float r = h21(id);
    float st = step(0.986, r) * smoothstep(0.32, 0.0, length(f)) * (0.6 + 0.4 * sin(time * (1.0 + r * 3.0) + r * 40.0)); c += vec3(0.9, 0.92, 1.0) * st * stars * smoothstep(0.02, 0.3, y) * 1.6; }
  if (moon > 0.0) { float m = max(dot(d, normalize(moonDir)), 0.0); c += vec3(0.85, 0.86, 0.95) * pow(m, 30.0) * 0.18 * moon; }
  gl_FragColor = vec4(c, 1.0); }`;

export function buildSky(scene, look) {
  const U = { top: { value: C(look.top) }, mid: { value: C(look.mid) }, hor: { value: C(look.horizon) }, sunCol: { value: C(look.sunColour) }, sunDir: { value: look.sun.clone() }, moonDir: { value: look.moonDir.clone() }, glow: { value: look.glow }, stars: { value: look.stars }, moon: { value: look.moon }, time: { value: 0 } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1000, 48, 24), new THREE.ShaderMaterial({ uniforms: U, vertexShader: DOME_V, fragmentShader: DOME_F, side: THREE.BackSide, depthWrite: false, fog: false }));
  dome.renderOrder = -10; dome.frustumCulled = false; scene.add(dome);
  // the moon: a pale disc with a soft halo, never yellow
  const moonG = new THREE.Group(); scene.add(moonG);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(16, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color('#f4efe4').multiplyScalar(2.2), fog: false, transparent: true })); moonG.add(disc);
  const mt = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = 'rgba(0,0,0,0)'; for (const [mx, my, mr, a] of [[44, 50, 16, 0.16], [80, 70, 22, 0.12], [62, 92, 10, 0.14], [86, 40, 9, 0.1]]) { x.fillStyle = `rgba(90,90,120,${a})`; x.beginPath(); x.arc(mx, my, mr, 0, 7); x.fill(); } return new THREE.CanvasTexture(c); })();
  const seas = new THREE.Mesh(new THREE.CircleGeometry(15.9, 40), new THREE.MeshBasicMaterial({ map: mt, transparent: true, fog: false, depthWrite: false })); seas.position.z = 0.1; moonG.add(seas);
  const halo = new THREE.Mesh(new THREE.CircleGeometry(60, 40), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, uniforms: { k: { value: 1 } },
    vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform float k; varying vec2 vU; void main() { float r = length(vU - 0.5) * 2.0; gl_FragColor = vec4(vec3(0.55, 0.6, 0.85) * pow(max(1.0 - r, 0.0), 2.4) * 0.5 * k, 1.0); }' })); halo.position.z = -0.1; moonG.add(halo);
  // block clouds: piles of soft boxes, lit from the sun's side
  const clouds = new THREE.Group(); scene.add(clouds); const cMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#ffffff', emissiveIntensity: 0.25, fog: false }), rainMat = new THREE.MeshStandardMaterial({ color: '#4b5568', roughness: 1, emissive: '#262d3c', emissiveIntensity: 0.3, fog: false });
  const cloud = (x, y, z, s, m, seed) => { const g = new THREE.Group(); g.position.set(x, y, z); clouds.add(g); const n = 5 + Math.floor(hash(seed) * 5);
    for (let i = 0; i < n; i++) { const w = (16 + hash(seed, i) * 20) * s, h = (4 + hash(i, seed) * 5) * s, d = (12 + hash(seed + 3, i) * 12) * s; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set((i - n / 2) * 9 * s + hash(i, 2) * 6 * s, h / 2 + (i % 3 === 1 ? h * 0.45 : 0) + hash(i, 5) * 3 * s, hash(i, 7) * 10 * s - 5 * s); g.add(b); }
    g.userData.drift = 0.6 + hash(seed, 9) * 0.8; return g; };
  const hash = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
  const CLOUDS = [[-320, 120, -420, 1.4], [140, 140, -520, 1.7], [520, 110, -260, 1.3], [-560, 100, 80, 1.5], [380, 150, 300, 1.6], [-200, 135, 460, 1.4], [60, 160, -260, 1.0], [-80, 150, 300, 1.1], [600, 120, 40, 1.2], [-420, 130, -180, 1.1], [240, 170, -60, 0.9]];
  CLOUDS.forEach(([x, y, z, s], i) => cloud(x * 1.3, y * 1.6, z * 1.3, s * 2.8, cMat, i + 1));
  // tall dark rain clouds standing far away to the south-west (shown at the hot afternoon only)
  const rain = new THREE.Group(); scene.add(rain); for (let i = 0; i < 5; i++) { const g = cloud(-380 - i * 70, 50 + (i % 2) * 20, 330 + i * 60, 1.8, rainMat, 40 + i); rain.add(g); g.scale.y = 2.6; }
  function setLook(l) { U.top.value.set(l.top); U.mid.value.set(l.mid); U.hor.value.set(l.horizon); U.sunCol.value.set(l.sunColour); U.sunDir.value.copy(l.sun); U.glow.value = l.glow; U.stars.value = l.stars; U.moon.value = l.moon; U.moonDir.value.copy(l.moonDir);
    moonG.visible = l.moon > 0.02; moonG.position.copy(l.moonDir).multiplyScalar(700); moonG.lookAt(0, 0, 0); halo.material.uniforms.k.value = l.moon; disc.material.opacity = l.moon;
    const top = C(l.sunColour).lerp(C('#ffffff'), 0.55), belly = C('#ffffff').lerp(C(l.mid).lerp(C(l.horizon), 0.5), 0.2); cMat.color.copy(top); cMat.emissive.copy(belly); cMat.emissiveIntensity = 0.85 * (1 - l.night) + 0.04;
    clouds.visible = l.night < 0.95; rain.visible = Math.abs(l.time - 16.5) < 0.6; }
  setLook(look);
  return { dome, clouds, rain, moon: moonG, setLook, tick(t, camPos) { U.time.value = t; if (camPos) { dome.position.copy(camPos); } clouds.children.forEach((g, i) => { g.position.x += 0.004 * g.userData.drift; if (g.position.x > 800) g.position.x = -800; }); } };
}

// ---- putting the look on a scene -------------------------------------------------------------------------------------------------------
const pmremCache = new Map();
export function lightScene(s, look, { centre = [0, 0, 0], half = 30, far = 260 } = {}) {
  const { sun, hemi, scene } = s; const night = look.night;
  // by night the "sun" is the moon: cool, weak light from its direction
  const dir = night > 0.9 ? look.moonDir : look.sun;
  sun.color.set(look.sunColour); sun.intensity = look.sunPower; sun.target.position.set(...centre); sun.position.copy(sun.target.position).addScaledVector(dir, 120);
  Object.assign(sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far: far }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  hemi.color.set(look.skyLight); hemi.groundColor.set(look.groundLight); hemi.intensity = look.skyPower;
  scene.fog = new THREE.FogExp2(look.haze, look.hazeK); scene.background = null;
  if (!s.sky) s.sky = buildSky(scene, look); else s.sky.setLook(look);
  // the sky as the light that is reflected: drawn into a small cube of light from the dome alone
  const key = look.time.toFixed(2); let env = pmremCache.get(key);
  if (!env) { const pm = new THREE.PMREMGenerator(renderer), sc = new THREE.Scene(); const d = s.sky.dome.clone(); d.material = s.sky.dome.material; d.position.set(0, 0, 0); sc.add(d);
    const g = new THREE.Mesh(new THREE.CircleGeometry(900, 24), new THREE.MeshBasicMaterial({ color: C(look.groundLight).lerp(C(look.haze), 0.4) })); g.rotation.x = -Math.PI / 2; g.position.y = -2; sc.add(g);
    env = pm.fromScene(sc, 0, 0.5, 2000).texture; pm.dispose(); pmremCache.set(key, env); }
  scene.environment = env; scene.environmentIntensity = 0.55 + 0.25 * (1 - night);
  s.look = look; return s;
}
