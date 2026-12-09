// The sky and the light of Power City for any hour from 0 to 24, and for the storm (DIRECTION.md section 4, "The light of each level").
//   cityLook(hour, { storm })   the colours, the sun or moon, the haze and how lit the city is at that hour
//   buildSky(scene)             the dome (gradient, the orange band, the sun drawn pale gold-white, the moon, stars, soft high cloud, the glow of the city),
//                               the rain and the lightning. It gives back { dome, rain, setLook(look), tick(t, dt, camPos), flash() }
import { THREE } from '../../level-kit/stage.js';
import { U } from './mats.js';

const C = (h) => new THREE.Color(h);
// [hour, top, middle, horizon, band, sun colour, sun power, sky light, ground light, light power, haze colour, haze, night, windows, lamps, bloom, stars, cloud]
const KEYS = [
  [0, '#071338', '#132a68', '#2a3f80', '#2a3f80', '#8fa8ff', 0.5, '#5a72c8', '#202a52', 0.95, '#1b2a5e', 0.0040, 1, 1, 1, 0.95, 1, 0.12],
  [4.5, '#0a1640', '#1a2e70', '#3a4a8a', '#5a5090', '#8fa8ff', 0.45, '#5a72c8', '#202a52', 0.95, '#22306a', 0.0040, 1, 1, 1, 0.95, 0.8, 0.12],
  [5.4, '#16245a', '#3a4a92', '#a07ab0', '#ff9a8a', '#ffb8a8', 0.4, '#8a86c8', '#3a3450', 0.95, '#6a5a90', 0.0038, 0.75, 0.9, 0.9, 0.9, 0.35, 0.15],
  [6, '#4064b0', '#a690c8', '#ffb6a6', '#ffc2a4', '#ffc6a8', 1.5, '#c8bce8', '#8a7068', 1.0, '#e2b6b8', 0.0032, 0.35, 0.6, 0.45, 0.7, 0, 0.2],
  [8, '#3f86d8', '#9cc8ee', '#ffe4c8', '#fff0d8', '#ffe2bc', 2.9, '#cfe2ff', '#b49a78', 1.05, '#dfe8f0', 0.0021, 0, 0.1, 0, 0.5, 0, 0.25],
  [10, '#2c7ad8', '#8cc2ef', '#eaf4ff', '#fff4e0', '#fff0d8', 3.2, '#d5e6ff', '#b8a07c', 1.0, '#dbe9f6', 0.0017, 0, 0, 0, 0.45, 0, 0.32],
  [13, '#2f7cd4', '#90c4ee', '#eef4ff', '#fff2e0', '#fff0d6', 3.2, '#d8e6ff', '#bca27c', 1.0, '#dde9f4', 0.0017, 0, 0, 0, 0.45, 0, 0.3],
  [15, '#3a7ed0', '#9cc6ea', '#ffe6c4', '#ffe0b0', '#ffdcae', 3.1, '#d8e2f8', '#c0a27a', 0.95, '#ebe2d4', 0.0019, 0, 0, 0, 0.5, 0, 0.25],
  [17, '#4a78c4', '#b8b4cc', '#ffcc94', '#ffb068', '#ffb070', 2.6, '#d0c4d8', '#b08868', 0.9, '#f0c8a0', 0.0026, 0.1, 0.3, 0.15, 0.6, 0, 0.22],
  [18.5, '#2a3d86', '#8a6aa6', '#ff9c5c', '#ff8840', '#ff9a5a', 1.1, '#9088c4', '#6a5060', 0.85, '#b48a92', 0.0032, 0.55, 0.8, 0.8, 0.8, 0.1, 0.2],
  [19.2, '#1b2a70', '#4a52a0', '#e8885c', '#ff8a4c', '#a9b8ff', 0.25, '#7484d4', '#2e2c54', 0.9, '#5c5c9c', 0.0034, 0.78, 1, 1, 0.9, 0.45, 0.18],
  [20.5, '#0f1c56', '#26387e', '#5a5298', '#8a6090', '#9fb2ff', 0.45, '#6078cc', '#222a52', 0.95, '#2a3874', 0.0038, 0.94, 1, 1, 0.95, 0.9, 0.14],
  [24, '#071338', '#132a68', '#2a3f80', '#2a3f80', '#8fa8ff', 0.5, '#5a72c8', '#202a52', 0.95, '#1b2a5e', 0.0040, 1, 1, 1, 0.95, 1, 0.12],
];
const STORM = { top: '#0c1430', mid: '#1a2448', hor: '#2c3658', band: '#3a4466', sky: '#5a6aa8', ground: '#1c2238', power: 0.9, haze: '#1c2646', hazeK: 0.0085, sunPower: 0.35, sunColour: '#8a9ccc', cloud: 1 };
const mixC = (a, b, f) => C(a).lerp(C(b), f);
// where the sun is at an hour: it rises in the east at 6, is in the south at 12 and sets in the west at 18, never higher than 32 degrees
export function sunAt(hour) { const th = (hour - 6) / 12 * Math.PI, alt = 32 * Math.sin(th) * Math.PI / 180, x = Math.cos(th), z = Math.sin(th) * 0.8 + 0.2;
  const hz = Math.hypot(x, z); return new THREE.Vector3(x / hz * Math.cos(alt), Math.sin(alt), z / hz * Math.cos(alt)).normalize(); }
export const MOON = new THREE.Vector3(0.45, 0.62, -0.55).normalize();

export function cityLook(hour = 19, { storm = 0 } = {}) {
  const h = ((hour % 24) + 24) % 24; let k = 0; while (k < KEYS.length - 2 && h > KEYS[k + 1][0]) k++;
  const A = KEYS[k], B = KEYS[k + 1], f = Math.min(1, Math.max(0, (h - A[0]) / (B[0] - A[0])));
  const n = (i) => A[i] + (B[i] - A[i]) * f, c = (i) => mixC(A[i], B[i], f);
  const sun = sunAt(h), up = sun.y > -0.02;
  const look = { hour: h, storm, top: c(1), mid: c(2), hor: c(3), band: c(4), sunColour: c(5), sunPower: n(6), skyLight: c(7), groundLight: c(8), lightPower: n(9),
    haze: c(10), hazeK: n(11), night: n(12), winK: n(13), lampK: n(14), bloom: n(15), stars: n(16), cloud: n(17),
    sun, sunUp: Math.max(0, Math.min(1, (sun.y + 0.02) / 0.08)), light: up && sun.y > 0.03 ? sun.clone() : MOON.clone(), byMoon: !(up && sun.y > 0.03) };
  if (look.byMoon) { look.sunColour = C('#9fb2ff'); look.sunPower = 0.45 + 0.1 * look.night; }
  if (storm > 0) { const s = storm; for (const [key, v] of [['top', STORM.top], ['mid', STORM.mid], ['hor', STORM.hor], ['band', STORM.band], ['skyLight', STORM.sky], ['groundLight', STORM.ground], ['haze', STORM.haze]]) look[key].lerp(C(v), s);
    look.hazeK += (STORM.hazeK - look.hazeK) * s; look.sunPower += (STORM.sunPower - look.sunPower) * s; look.sunColour.lerp(C(STORM.sunColour), s); look.cloud += (1 - look.cloud) * s; look.stars *= 1 - s; look.sunUp *= 1 - s; }
  return look;
}

const VERT = `varying vec3 vDir; void main() { vDir = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }`;
const FRAG = `
uniform vec3 uTop, uMid, uHor, uBand, uSun, uMoon, uCloudLit, uCloudDark, uCityGlow; uniform float uStars, uCloud, uTime, uFlash, uSunUp, uStorm; uniform vec2 uWind;
varying vec3 vDir;
float h31(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float h21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return s; }
void main() {
  vec3 d = normalize(vDir); float h = max(d.y, 0.0);
  vec3 c = mix(uHor, uMid, smoothstep(0.0, 0.28, h)); c = mix(c, uTop, smoothstep(0.22, 0.9, h));
  vec2 sa = normalize(uSun.xz + vec2(0.0001)); float az = dot(normalize(d.xz + vec2(0.0001)), sa) * 0.5 + 0.5;
  // (joined game, 7 Dec 2026) az is kept from 0 to 1 before pow(): straight opposite the sun it could fall a hair below 0, pow() then gave no number,
  // and a thin dotted line of white showed straight up the sky in the closing's east view
  az = clamp(az, 0.0, 1.0);
  float band = pow(az, 2.6) *(1.0 - smoothstep(0.0, 0.32, h)); c = mix(c, uBand, band * 0.9);
  if (d.y < 0.0) c = mix(uHor, uHor * 0.55, smoothstep(0.0, 0.2, -d.y));
  // the stars and the moon
  vec3 sp = d * 220.0, cell = floor(sp); float r = h31(cell); vec3 cc = cell + 0.5 + (vec3(h31(cell + 1.3), h31(cell + 2.1), h31(cell + 3.7)) - 0.5) * 0.6;
  float st = step(0.985, r) * (1.0 - smoothstep(0.0, 0.32, length(sp - cc))) * smoothstep(0.04, 0.3, h) * uStars * (0.65 + 0.35 * sin(uTime * (1.5 + r * 3.0) + r * 60.0));
  c += vec3(0.9, 0.94, 1.0) * st * (1.6 + 2.0 * step(0.997, r));
  float md = dot(d, uMoon); c += vec3(0.95, 0.97, 1.0) * (smoothstep(0.99935, 0.99965, md) * 3.2 + pow(max(md, 0.0), 300.0) * 0.5 + pow(max(md, 0.0), 30.0) * 0.08) * uStars;
  // the sun, drawn pale gold-white
  float sd = dot(d, uSun); c += vec3(1.0, 0.95, 0.86) * (smoothstep(0.99955, 0.99975, sd) * 5.0 + pow(max(sd, 0.0), 500.0) * 1.0 + pow(max(sd, 0.0), 14.0) * 0.2) * uSunUp;
  // soft high cloud: thin by day, a lid in the storm
  vec2 p = d.xz / max(d.y + 0.08, 0.08) * 0.55 + uWind * uTime; float n = fbm(p) * 0.75 + fbm(p * 3.1 + 4.0) * 0.25;
  float cov = smoothstep(1.0 - uCloud * 0.95, 1.18 - uCloud * 0.95, n) * smoothstep(-0.02, 0.1, d.y);
  vec3 ccol = mix(uCloudDark, uCloudLit, smoothstep(0.35, 0.95, n)); ccol = mix(ccol, uBand * 1.1, band * 0.55 * (1.0 - uStorm));
  c = mix(c, ccol, cov * (0.55 + 0.4 * uStorm));
  // the glow of the city's lights in the haze, low over the horizon
  c += uCityGlow * (1.0 - smoothstep(0.0, 0.2, abs(d.y)));
  // (proud plan round 2, item 1) a strike is a flash of cold blue, not daylight
  c = mix(c, vec3(0.42, 0.50, 0.78) * (0.7 + 0.5 * cov), uFlash * 0.6);
  gl_FragColor = vec4(c, 1.0);
}`;

export function buildSky(scene) {
  const u = { uTop: { value: C('#000') }, uMid: { value: C('#000') }, uHor: { value: C('#000') }, uBand: { value: C('#000') }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uMoon: { value: MOON.clone() },
    uCloudLit: { value: C('#ffffff') }, uCloudDark: { value: C('#cccccc') }, uCityGlow: { value: C('#000') }, uStars: { value: 0 }, uCloud: { value: 0.2 }, uTime: U.uTime, uFlash: U.uFlash, uSunUp: { value: 1 }, uStorm: { value: 0 }, uWind: { value: new THREE.Vector2(0.004, 0.002) } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(100, 48, 24), new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: FRAG, side: THREE.BackSide, depthWrite: false }));
  dome.frustumCulled = false; dome.renderOrder = -100; scene.add(dome);

  // rain: streaks that fall round the camera, leaning with the wind
  const N = 4200, pos = new Float32Array(N * 6), seeds = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { seeds[i * 3] = Math.random(); seeds[i * 3 + 1] = Math.random(); seeds[i * 3 + 2] = Math.random(); }
  const rg = new THREE.BufferGeometry(); rg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const rain = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: new THREE.Color('#b8c8ee').multiplyScalar(1.1), transparent: true, opacity: 0.45, depthWrite: false }));
  rain.frustumCulled = false; rain.visible = false; scene.add(rain);

  // lightning: one jagged bolt far off in the clouds, from the cloud down to the far land, with two or three short side forks (proud plan item 6).
  // Its points are kept in boltPaths, so that a level can draw it in screen pixels (a core 3 pixels wide and a soft glow 14 wide) by setting
  // screenBolt; otherwise it is drawn here as thin bright blocks. It shows for 0.18 seconds, goes out for 0.07 and shows again for 0.12.
  const bolt = new THREE.Group(); bolt.visible = false; scene.add(bolt); const boltMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#eef2ff').multiplyScalar(6), fog: false });
  const boltPaths = [];
  const segs = (pts) => { const seg = new THREE.BoxGeometry(0.7, 1, 0.7); for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = [pts[i], pts[i + 1]], len = a.distanceTo(b);
    const m = new THREE.Mesh(seg, boltMat); m.position.copy(a).add(b).multiplyScalar(0.5); m.scale.set(1, len, 1); m.lookAt(b); m.rotateX(Math.PI / 2); bolt.add(m); } };
  const makeBolt = (x, z) => { bolt.clear(); boltPaths.length = 0; let px = x, py = 90, pz = z; const main = [new THREE.Vector3(px, py, pz)];
    while (py > 8) { px += (Math.random() - 0.5) * 9; py -= 5 + Math.random() * 6; pz += (Math.random() - 0.5) * 9; main.push(new THREE.Vector3(px, Math.max(py, 6), pz)); }
    boltPaths.push(main);
    // two or three short side forks, each leaving the main bolt in its upper two thirds and running down and away for three or four steps
    const forks = 2 + Math.floor(Math.random() * 2);
    const upper = Math.max(2, Math.floor(main.length * 0.66));
    for (let f = 0; f < forks; f++) { const k = Math.min(main.length - 2, 1 + Math.floor((f + Math.random()) / forks * (upper - 1))), from = main[k].clone(), side = f % 2 ? 1 : -1, p = [from];
      for (let n = 0; n < 3 + (f % 2); n++) { const q = p[p.length - 1]; p.push(new THREE.Vector3(q.x + side * (3 + Math.random() * 4), q.y - 3 - Math.random() * 4, q.z + (Math.random() - 0.5) * 6)); } boltPaths.push(p); }
    for (const p of boltPaths) segs(p); };
  // while a bolt shows, a cold blue-white light from its direction lights every roof and wall that faces it
  const strikeLight = new THREE.DirectionalLight('#c8d8ff', 0); strikeLight.castShadow = false; scene.add(strikeLight); scene.add(strikeLight.target);
  const rainCol = new THREE.Color('#b8c8ee').multiplyScalar(1.1), white = new THREE.Color('#ffffff').multiplyScalar(1.6);
  // whether the bolt is showing s seconds after the strike: 0.18 on, 0.07 off, 0.12 on
  const boltOn = (s) => (s >= 0 && s < 0.18) || (s >= 0.25 && s < 0.37);
  let flashAt = -10, rainK = 0, last = 0; const fromLook = { look: null };
  const api = { dome, rain, bolt, uniforms: u, boltPaths, screenBolt: false, strikeLight,
    get striking() { return boltOn(U.uTime.value - flashAt); },
    setLook(look) { fromLook.look = look; u.uTop.value.copy(look.top); u.uMid.value.copy(look.mid); u.uHor.value.copy(look.hor); u.uBand.value.copy(look.band); u.uSun.value.copy(look.sun);
      u.uStars.value = look.stars; u.uCloud.value = look.cloud; u.uSunUp.value = look.sunUp; u.uStorm.value = look.storm;
      const day = 1 - look.night; u.uCloudLit.value.copy(look.hor).lerp(C('#ffffff'), 0.55 * day).lerp(C('#3a4468'), look.storm * 0.7); u.uCloudDark.value.copy(look.mid).lerp(C('#9aa6c0'), 0.4 * day).lerp(C('#141c34'), look.storm * 0.8);
      // (proud plan item 7) in a storm the city's glow near the horizon is also multiplied by (1 - 0.85 x the storm's strength), so that the storm sky
      // stays blue-grey and is not turned mauve by the city's lights; with no storm the factor is 1 and nothing changes
      u.uCityGlow.value.set('#ff9a50').multiplyScalar(0.16 * look.night * (1 - 0.4 * look.storm) * (1 - 0.85 * look.storm)); },
    setRain(k) { rainK = k; rain.visible = k > 0.01; rain.material.opacity = 0.42 * Math.min(1, k); },
    // a flash of lightning: the sky and the land go white for an instant, twice, and a bolt shows far off. at gives [x, z] for the bolt
    flash(at) { flashAt = U.uTime.value; const a = at || [(Math.random() - 0.5) * 300, -120 - Math.random() * 80]; makeBolt(a[0], a[1]);
      // the cold light comes from the bolt, towards the middle of the city
      strikeLight.position.set(a[0], 70, a[1]); strikeLight.target.position.set(0, 0, 0); strikeLight.target.updateMatrixWorld(); },
    tick(t, camPos) { const dt = Math.min(0.1, t - last); last = t;
      // (proud plan item 6) the flash follows the bolt: on for 0.18 seconds, out for 0.07, on again for 0.12, then it fades
      const s = t - flashAt, on = boltOn(s); const fl = s < 0 ? 0 : s < 0.18 ? 1 : s < 0.25 ? 0.25 : s < 0.37 ? 0.85 : Math.max(0, 0.85 - (s - 0.37) * 3.5); U.uFlash.value = fl;
      bolt.visible = on && !api.screenBolt; strikeLight.intensity = on ? 2.5 : 0;   /* (proud plan round 2, item 1: 4.5 became 2.5) */ rain.material.color.copy(on ? white : rainCol);
      if (rain.visible) { const p = rg.attributes.position.array, cx = camPos.x, cy = camPos.y, cz = camPos.z, W = 70, Hh = 46, sp = 46, lean = 0.22, len = 1.1;
        for (let i = 0; i < N; i++) { const a = seeds[i * 3], b = seeds[i * 3 + 1], c = seeds[i * 3 + 2], y = ((b * Hh - (t * sp * (0.85 + 0.3 * c))) % Hh + Hh) % Hh;
          const x = cx + (a - 0.5) * W + (y - Hh / 2) * lean, z = cz + (c - 0.5) * W, yy = cy - Hh / 2 + y; p[i * 6] = x; p[i * 6 + 1] = yy; p[i * 6 + 2] = z; p[i * 6 + 3] = x + lean * len; p[i * 6 + 4] = yy + len; p[i * 6 + 5] = z; }
        rg.attributes.position.needsUpdate = true; } },
  };
  return api;
}
