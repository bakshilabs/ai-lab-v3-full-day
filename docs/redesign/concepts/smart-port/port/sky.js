// The light, the sky and the air of Smart Port at each time of the shift (DIRECTION.md section 4, "Time, tide and weather through the hour").
// The port faces south and east: the morning sun rises out of the sea, and the evening sun goes down over the land behind the tower. The
// dome, its clouds, moon and stars and the way the look is put on a scene are those of Robot Farm (robot-farm/farm/sky.js), copied here with
// the port's own keys, the sea fog of 16:00 and the blue night of 21:00, which is never black.
//
//   portLook(hour)        the look at a time from 6 (06:00) to 21 (21:00): the sun's direction, colour and strength, the sky's three colours,
//                         the haze, the light from the sky, night (0 by day to 1 at night), fog (0 to 1), stars and the moon
//   buildSky(scene, look) a dome with the sky, the sun's glow, stars and the moon, and block clouds; gives { dome, clouds, moon, setLook, tick }
//   lightScene(s, look, { centre, half })   puts the look on a kit scene: the sun and its shadows, the light of the sky, the haze or the fog,
//                         and the sky as the light that shiny things reflect
import { THREE } from './mats.js';
import { renderer } from '../../level-kit/stage.js';
const C = (h) => new THREE.Color(h);
// [hour, sun azimuth (degrees from north, clockwise), sun height (degrees), sun colour, sun strength, sky top, sky middle, horizon, haze colour,
//  haze thickness, sky light, ground light, sky light strength, night, fog, sun glow, clouds (0 none, 1 a few, 2 big clouds)]
const KEYS = [
  [6.0, 76, -1.5, '#ff9a6a', 0.9, '#1c3272', '#6b6fa8', '#ffb48a', '#9d93b4', 0.0052, '#8c98d2', '#3f3d52', 0.62, 0.6, 0, 1.15, 0.6],
  [6.75, 80, 5, '#ffb070', 2.8, '#3a5ea6', '#c59eac', '#ffcf98', '#e2bca8', 0.0048, '#b4bfe6', '#6e6258', 0.58, 0.08, 0, 1.2, 0.8],
  [7.5, 92, 12, '#ffcb8e', 3.3, '#3f80cc', '#a5c9ea', '#ffdcb4', '#e8d8c6', 0.0040, '#c4d4f0', '#8a7f70', 0.6, 0, 0, 0.9, 1],
  [9.67, 122, 28, '#fff0d8', 3.4, '#2673d0', '#7fbcf0', '#e2f1ff', '#d4e6f4', 0.0030, '#cfe0f7', '#8a8476', 0.62, 0, 0, 0.5, 1],
  [12.0, 168, 36, '#fff5e6', 3.3, '#2f84dc', '#92c8f2', '#eaf5ff', '#dceaf4', 0.0032, '#d8e6f6', '#8f8a7a', 0.66, 0, 0, 0.4, 2],
  [15.4, 228, 28, '#ffe8c8', 3.2, '#3a82cf', '#9cc6ea', '#f0f0ec', '#dfe4ea', 0.0036, '#d4dcea', '#8f8a7a', 0.62, 0, 0, 0.55, 2],
  [16.0, 236, 24, '#f2ece6', 0.6, '#bfc4cc', '#c6cad1', '#cdd0d6', '#c3c7ce', 0.042, '#d6dae2', '#8f8e8c', 0.9, 0.05, 1, 0.12, 0],
  [17.0, 270, 10, '#f6d8c0', 1.2, '#c4c4cc', '#d2c8c8', '#e0c8b8', '#d2c6c4', 0.030, '#e0dce2', '#a89c98', 1.0, 0.08, 0.8, 0.3, 0],
  [17.5, 284, 6, '#ff9047', 3.4, '#4a6aac', '#e09a7a', '#ffb070', '#e6a77e', 0.0068, '#b0b4d8', '#7a5a40', 0.5, 0.15, 0.1, 1.35, 1],
  [18.5, 292, 0.5, '#ff7a5a', 1.6, '#2b3572', '#8f6aa0', '#f0907a', '#8f6a8a', 0.0075, '#7f80b8', '#4a3a48', 0.5, 0.5, 0, 1.1, 1],
  [20.5, 300, -6, '#a9c0f0', 0.6, '#0f1c4a', '#22356e', '#3f528c', '#2a3a6c', 0.0060, '#5f70b0', '#2a3048', 0.55, 0.95, 0, 0, 0.3],
  [21.0, 300, -10, '#b4c8f4', 0.7, '#0c1844', '#1c2c64', '#36487e', '#243266', 0.0055, '#6a7cbc', '#2c3450', 0.6, 1, 0, 0, 0.2],
];
const lerpC = (a, b, k) => '#' + C(a).lerp(C(b), k).getHexString();
export function portLook(hour) {
  let i = 0; while (i < KEYS.length - 2 && hour > KEYS[i + 1][0]) i++; const a = KEYS[i], b = KEYS[i + 1], k = Math.max(0, Math.min(1, (hour - a[0]) / (b[0] - a[0])));
  const n = (j) => a[j] + (b[j] - a[j]) * k, c = (j) => lerpC(a[j], b[j], k);
  const az = n(1) * Math.PI / 180, el = Math.min(40, n(2)) * Math.PI / 180;
  const sun = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
  return { hour, time: hour, sun, az: n(1), el: n(2), sunColour: c(3), sunPower: n(4), top: c(5), mid: c(6), horizon: c(7), haze: c(8), hazeK: n(9), skyLight: c(10), groundLight: c(11), skyPower: n(12), night: n(13), fog: n(14), glow: n(15), clouds: n(16),
    stars: hour >= 19.6 ? Math.min(1, (hour - 19.6) / 1.2) : hour < 6.4 ? Math.max(0, (6.4 - hour) / 0.4) * 0.6 : 0, moon: hour >= 19.2 ? Math.min(1, (hour - 19.2) / 1.5) : 0,
    // the moon stands over the sea to the east, so that its light lies on the harbour as the closing looks east from the tower
    moonDir: new THREE.Vector3(0.78, 0.36, 0.5).normalize() };
}

// ---- the dome ------------------------------------------------------------------------------------------------------------------------------
const DOME_V = 'varying vec3 vDir; void main() { vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.99999; }';
const DOME_F = `uniform vec3 top, mid, hor, sunCol, sunDir, moonDir; uniform float glow, stars, moon, time, fog; varying vec3 vDir;
float h21(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5); }
void main() { vec3 d = normalize(vDir); float y = d.y;
  vec3 c = mix(hor, mid, smoothstep(-0.02, 0.22, y)); c = mix(c, top, smoothstep(0.18, 0.75, y)); c = mix(c, hor * 0.86, smoothstep(0.0, -0.25, y));
  float s = max(dot(d, normalize(sunDir)), 0.0);
  c += sunCol * (pow(s, 6.0) * 0.38 + pow(s, 60.0) * 0.6) * glow; c += sunCol * smoothstep(0.9993, 0.9997, s) * 6.0 * step(-0.02, sunDir.y) * glow * (1.0 - fog);
  c += sunCol * 0.22 * glow * exp(-abs(y) * 9.0) * pow(max(dot(normalize(d.xz), normalize(sunDir.xz)), 0.0), 2.0);
  if (stars > 0.0) { vec2 g = vec2(atan(d.z, d.x) * 120.0, asin(clamp(y, -1.0, 1.0)) * 120.0); vec2 id = floor(g), f = fract(g) - 0.5; float r = h21(id);
    float st = step(0.984, r) * smoothstep(0.32, 0.0, length(f)) * (0.6 + 0.4 * sin(time * (1.0 + r * 3.0) + r * 40.0)); c += vec3(0.9, 0.92, 1.0) * st * stars * smoothstep(0.02, 0.3, y) * 1.7; }
  if (moon > 0.0) { float m = max(dot(d, normalize(moonDir)), 0.0); c += vec3(0.75, 0.8, 0.98) * (pow(m, 30.0) * 0.22 + pow(m, 4.0) * 0.06) * moon; }
  gl_FragColor = vec4(c, 1.0); }`;

export function buildSky(scene, look) {
  const U = { top: { value: C(look.top) }, mid: { value: C(look.mid) }, hor: { value: C(look.horizon) }, sunCol: { value: C(look.sunColour) }, sunDir: { value: look.sun.clone() }, moonDir: { value: look.moonDir.clone() }, glow: { value: look.glow }, stars: { value: look.stars }, moon: { value: look.moon }, time: { value: 0 }, fog: { value: look.fog } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1000, 48, 24), new THREE.ShaderMaterial({ uniforms: U, vertexShader: DOME_V, fragmentShader: DOME_F, side: THREE.BackSide, depthWrite: false, fog: false }));
  dome.renderOrder = -10; dome.frustumCulled = false; scene.add(dome);
  // the moon: a pale disc with a soft halo, never yellow
  const moonG = new THREE.Group(); scene.add(moonG);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(16, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color('#f4efe4').multiplyScalar(2.2), fog: false, transparent: true })); moonG.add(disc);
  const mt = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); for (const [mx, my, mr, a] of [[44, 50, 16, 0.16], [80, 70, 22, 0.12], [62, 92, 10, 0.14], [86, 40, 9, 0.1]]) { x.fillStyle = `rgba(90,90,120,${a})`; x.beginPath(); x.arc(mx, my, mr, 0, 7); x.fill(); } return new THREE.CanvasTexture(c); })();
  const seas = new THREE.Mesh(new THREE.CircleGeometry(15.9, 40), new THREE.MeshBasicMaterial({ map: mt, transparent: true, fog: false, depthWrite: false })); seas.position.z = 0.1; moonG.add(seas);
  const halo = new THREE.Mesh(new THREE.CircleGeometry(60, 40), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, uniforms: { k: { value: 1 } },
    vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform float k; varying vec2 vU; void main() { float r = length(vU - 0.5) * 2.0; gl_FragColor = vec4(vec3(0.55, 0.6, 0.85) * pow(max(1.0 - r, 0.0), 2.4) * 0.5 * k, 1.0); }' })); halo.position.z = -0.1; moonG.add(halo);
  // block clouds: piles of soft boxes, lit from the sun's side; the big clouds of the middle of the day are a second, larger set
  const clouds = new THREE.Group(), big = new THREE.Group(); scene.add(clouds); scene.add(big);
  const cMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#ffffff', emissiveIntensity: 0.25, fog: false });
  const hash = (a, b = 0) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };
  const cloud = (into, x, y, z, s, m, seed) => { const g = new THREE.Group(); g.position.set(x, y, z); into.add(g); const n = 5 + Math.floor(hash(seed) * 5);
    for (let i = 0; i < n; i++) { const w = (16 + hash(seed, i) * 20) * s, h = (4 + hash(i, seed) * 5) * s, d = (12 + hash(seed + 3, i) * 12) * s; const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set((i - n / 2) * 9 * s + hash(i, 2) * 6 * s, h / 2 + (i % 3 === 1 ? h * 0.45 : 0) + hash(i, 5) * 3 * s, hash(i, 7) * 10 * s - 5 * s); g.add(b); }
    g.userData.drift = 0.6 + hash(seed, 9) * 0.8; return g; };
  const CLOUDS = [[-320, 120, -420, 1.4], [140, 140, -520, 1.7], [520, 110, -260, 1.3], [-560, 100, 80, 1.5], [380, 150, 300, 1.6], [-200, 135, 460, 1.4], [60, 160, -260, 1.0], [-80, 150, 300, 1.1], [600, 120, 40, 1.2], [-420, 130, -180, 1.1], [240, 170, -60, 0.9]];
  CLOUDS.forEach(([x, y, z, s], i) => cloud(clouds, x * 1.3, y * 1.6, z * 1.3, s * 2.8, cMat, i + 1));
  const BIG = [[-120, 150, 380, 1.6], [260, 170, 340, 1.8], [520, 150, 120, 1.5], [-380, 160, 200, 1.7], [120, 190, -300, 1.4], [-300, 170, -260, 1.3]];
  BIG.forEach(([x, y, z, s], i) => { const g = cloud(big, x, y, z, s * 3.2, cMat, 20 + i); g.scale.y = 1.9; });
  function setLook(l) { U.top.value.set(l.top); U.mid.value.set(l.mid); U.hor.value.set(l.horizon); U.sunCol.value.set(l.sunColour); U.sunDir.value.copy(l.sun); U.glow.value = l.glow; U.stars.value = l.stars; U.moon.value = l.moon; U.moonDir.value.copy(l.moonDir); U.fog.value = l.fog;
    moonG.visible = l.moon > 0.02; moonG.position.copy(l.moonDir).multiplyScalar(700); moonG.lookAt(0, 0, 0); halo.material.uniforms.k.value = l.moon; disc.material.opacity = l.moon;
    const top = C(l.sunColour).lerp(C('#ffffff'), 0.55), belly = C('#ffffff').lerp(C(l.mid).lerp(C(l.horizon), 0.5), 0.25); cMat.color.copy(top); cMat.emissive.copy(belly); cMat.emissiveIntensity = 0.85 * (1 - l.night) + 0.05;
    clouds.visible = l.fog < 0.5 && l.clouds > 0.1; big.visible = l.fog < 0.5 && l.clouds > 1.2; }
  setLook(look);
  return { dome, clouds, big, moon: moonG, setLook, tick(t, camPos) { U.time.value = t; if (camPos) { dome.position.copy(camPos); } for (const set of [clouds, big]) set.children.forEach((g) => { g.position.x += 0.004 * g.userData.drift; if (g.position.x > 800) g.position.x = -800; }); } };
}

// ---- putting the look on a scene -------------------------------------------------------------------------------------------------------
const pmremCache = new Map();
export function lightScene(s, look, { centre = [0, 0, 0], half = 30, far = 300 } = {}) {
  const { sun, hemi, scene } = s; const night = look.night;
  // by night the "sun" is the moon: cool, weak light from its direction; in the dawn before sunrise it is the light of the sky over the sea
  const dir = night > 0.9 ? look.moonDir : look.sun.y < 0.03 ? new THREE.Vector3(look.sun.x, 0.12, look.sun.z).normalize() : look.sun;
  sun.color.set(look.sunColour); sun.intensity = look.sunPower; sun.target.position.set(...centre); sun.position.copy(sun.target.position).addScaledVector(dir, 140);
  Object.assign(sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = look.fog > 0.5 ? 8 : 3;
  hemi.color.set(look.skyLight); hemi.groundColor.set(look.groundLight); hemi.intensity = look.skyPower;
  scene.fog = new THREE.FogExp2(look.haze, look.hazeK); scene.background = null;
  if (!s.sky) s.sky = buildSky(scene, look); else s.sky.setLook(look);
  const key = look.hour.toFixed(2); let env = pmremCache.get(key);
  if (!env) { const pm = new THREE.PMREMGenerator(renderer), sc = new THREE.Scene(); const d = s.sky.dome.clone(); d.material = s.sky.dome.material; d.position.set(0, 0, 0); sc.add(d);
    const g = new THREE.Mesh(new THREE.CircleGeometry(900, 24), new THREE.MeshBasicMaterial({ color: C(look.groundLight).lerp(C(look.haze), 0.4) })); g.rotation.x = -Math.PI / 2; g.position.y = -2; sc.add(g);
    env = pm.fromScene(sc, 0, 0.5, 2000).texture; pm.dispose(); pmremCache.set(key, env); }
  scene.environment = env; scene.environmentIntensity = 0.6 + 0.25 * (1 - night);
  s.look = look; return s;
}
