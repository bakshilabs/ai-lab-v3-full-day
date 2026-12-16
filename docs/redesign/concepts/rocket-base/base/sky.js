// Rocket Base: the sky, the sea's colour and the light of every hour (DIRECTION.md section 4, "Days, weather and light through the hour").
//   baseLook(hour)   every colour and light of an hour of the day, mixed from the keys below
//   makeSky(scene)   the sky dome with its sun glow, the stars, Mars (a small steady reddish point low in the east) and a few thin high clouds
//                    that move fast; it gives back { set(look), tick(t, dt), clouds, mars }
// Wide sky and a sea horizon in every outdoor picture; far things are paler and bluer than near things (the haze takes the horizon's colour).
import { THREE } from '../../level-kit/stage.js';
import { canvasTex } from './mats.js';

// The keys, by hour. sky: [top, middle, horizon]; el: the sun's height in degrees; sun: its colour and power; hemi: the sky's light, the ground's light
// and their power; fog: how thick the haze is; sea: the sea's colour; stars, lamps (0 to 1: how lit the lamps of the base are) and mars
const KEYS = [
  { h: 5.67, sky: ['#0b1640', '#1f3274', '#6d6fae'], el: -9, sun: ['#ff9a86', 0.0], hemi: ['#5e72b8', '#1c2238', 1.05], fog: 0.0062, sea: '#1d2d5c', stars: 0.95, lamps: 1, mars: 1, glow: ['#c48aa8', 0.35] },
  { h: 6.33, sky: ['#223f8c', '#6f7ec4', '#f2a6a0'], el: -1.5, sun: ['#ffae94', 0.6], hemi: ['#8494d0', '#3a3048', 1.15], fog: 0.0058, sea: '#3a4f8a', stars: 0.25, lamps: 0.8, mars: 0.55, glow: ['#ffb4a0', 0.65] },
  { h: 6.58, sky: ['#4f86d4', '#a8c2ea', '#ffd0b0'], el: 4, sun: ['#ffc596', 2.1], hemi: ['#c4d4f4', '#b89a8a', 1.35], fog: 0.0040, sea: '#6c8fc4', stars: 0, lamps: 0.15, mars: 0, glow: ['#ffd8b0', 0.6] },
  { h: 9, sky: ['#3c8ce0', '#9cc9f0', '#e6eff5'], el: 30, sun: ['#fff1dc', 3.0], hemi: ['#d8e6fa', '#c8b89c', 1.4], fog: 0.0034, sea: '#4e86b8', stars: 0, lamps: 0, mars: 0, glow: ['#fff2dc', 0.3] },
  { h: 12.5, sky: ['#3784dc', '#96c4f0', '#e2edf6'], el: 48, sun: ['#fff4e2', 3.2], hemi: ['#dbe8fa', '#c8bc9e', 1.45], fog: 0.0032, sea: '#4a82b8', stars: 0, lamps: 0, mars: 0, glow: ['#fff4e2', 0.25] },
  { h: 16, sky: ['#3a88de', '#9cc8f0', '#eaf0f0'], el: 30, sun: ['#fff0d4', 3.2], hemi: ['#dae6f8', '#ccb894', 1.4], fog: 0.0034, sea: '#4c84b6', stars: 0, lamps: 0, mars: 0, glow: ['#fff0d4', 0.3] },
  { h: 17, sky: ['#4a7ed0', '#b0bfe0', '#ffd0a6'], el: 11, sun: ['#ffbc88', 2.7], hemi: ['#c8cfee', '#c8a48a', 1.3], fog: 0.0050, sea: '#5f84b8', stars: 0, lamps: 0.1, mars: 0, glow: ['#ffc898', 0.6] },
  { h: 19.67, sky: ['#121e4c', '#2b3e88', '#d88a9c'], el: -4, sun: ['#ff8c80', 0.0], hemi: ['#5868aa', '#24283c', 1.1], fog: 0.0056, sea: '#243466', stars: 0.6, lamps: 1, mars: 0, glow: ['#e08aa0', 0.5] },
  { h: 22, sky: ['#0a1236', '#1c2a62', '#4a5490'], el: -20, sun: ['#ff8c80', 0.0], hemi: ['#44549a', '#181c2c', 0.95], fog: 0.0060, sea: '#18244c', stars: 1, lamps: 1, mars: 0, glow: ['#6a74b0', 0.2] },
];
const mixHex = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
const lerp = (a, b, k) => a + (b - a) * k;
export function baseLook(hour) {
  const h = ((hour % 24) + 24) % 24; let i = KEYS.findIndex((q) => q.h > h); if (i <= 0) i = i === 0 ? 1 : KEYS.length - 1; const A = KEYS[i - 1], B = KEYS[i], k = Math.min(1, Math.max(0, (h - A.h) / (B.h - A.h)));
  const m = (f) => (Array.isArray(A[f]) ? A[f].map((v, j) => (typeof v === 'number' ? lerp(v, B[f][j], k) : mixHex(v, B[f][j], k))) : typeof A[f] === 'number' ? lerp(A[f], B[f], k) : mixHex(A[f], B[f], k));
  const L = { hour: h, sky: m('sky'), el: m('el'), sun: m('sun'), hemi: m('hemi'), fog: m('fog'), sea: m('sea'), stars: m('stars'), lamps: m('lamps'), mars: m('mars'), glow: m('glow') };
  // where the sun is: east at 6, south at noon, west at 18 (x is east, z is south)
  const az = (h - 12) * 15 * Math.PI / 180, el = L.el * Math.PI / 180; L.dir = [-Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el) * 0.75 + 0.25 * Math.cos(el)];
  const n = Math.hypot(...L.dir); L.dir = L.dir.map((v) => v / n); return L; }

const SKY_V = `varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.9999; }`;
const SKY_F = `uniform vec3 top; uniform vec3 mid; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 glowCol; uniform float glowK; uniform vec3 below; varying vec3 vDir;
void main(){ vec3 d = normalize(vDir); float y = d.y; vec3 c;
  if (y > 0.0) { float a = pow(clamp(y / 0.42, 0.0, 1.0), 0.65); c = mix(hor, mid, smoothstep(0.0, 0.45, a)); c = mix(c, top, smoothstep(0.35, 1.0, a)); }
  else { c = mix(hor, below, smoothstep(0.0, 0.08, -y)); }
  float s = max(dot(d, normalize(sunDir)), 0.0); vec3 sd = normalize(vec3(sunDir.x, 0.0, sunDir.z)); float hs = max(dot(normalize(vec3(d.x, 0.0, d.z)), sd), 0.0);
  c += glowCol * glowK * (pow(hs, 6.0) * exp(-abs(y) * 9.0) * 0.8 + pow(s, 64.0) * 0.6);
  c += glowCol * smoothstep(0.9993, 0.9997, s) * (sunDir.y > -0.02 ? 1.6 : 0.0);
  gl_FragColor = vec4(c, 1.0); }`;

export function makeSky(scene) {
  const u = { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, below: { value: new THREE.Color() }, sunDir: { value: new THREE.Vector3(0, 1, 0) }, glowCol: { value: new THREE.Color() }, glowK: { value: 0 } };
  const dome = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), new THREE.ShaderMaterial({ uniforms: u, vertexShader: SKY_V, fragmentShader: SKY_F, side: THREE.BackSide, depthWrite: false, fog: false }));
  dome.renderOrder = -10; dome.frustumCulled = false; scene.add(dome);
  // stars: small points scattered over the upper sky
  const sg = new THREE.BufferGeometry(), pts = []; let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 900; i++) { const a = r() * Math.PI * 2, y = 0.06 + Math.pow(r(), 0.7) * 0.94, q = Math.sqrt(1 - y * y); pts.push(Math.cos(a) * q * 370, y * 370, Math.sin(a) * q * 370); }
  sg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); const sm = new THREE.PointsMaterial({ color: '#ffffff', size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false });
  const stars = new THREE.Points(sg, sm); stars.frustumCulled = false; scene.add(stars);
  // Mars: one small steady reddish point, low in the east, to the right of the pad as seen from Launch Control
  const marsT = canvasTex(64, 64, (x) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,190,160,1)'); g.addColorStop(0.18, 'rgba(255,120,90,1)'); g.addColorStop(0.42, 'rgba(255,90,70,0.32)'); g.addColorStop(1, 'rgba(255,80,60,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); });
  const mars = new THREE.Sprite(new THREE.SpriteMaterial({ map: marsT, transparent: true, depthWrite: false, fog: false, opacity: 0 })); mars.position.set(345, 44, 92); mars.scale.setScalar(9); scene.add(mars);
  // a few thin, high streaks of cloud that move quickly from left to right (from the north-west towards the south-east)
  const cT = canvasTex(256, 64, (x, w, h) => { for (let i = 0; i < 16; i++) { const y = 18 + Math.random() * 28, xx = Math.random() * w * 0.6, len = 60 + Math.random() * 120; const g = x.createLinearGradient(xx, 0, xx + len, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.4, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(xx, y, len, 2 + Math.random() * 3); } });
  const clouds = []; for (let i = 0; i < 9; i++) { const m = new THREE.MeshBasicMaterial({ map: cT, transparent: true, depthWrite: false, opacity: 0.8, fog: false, side: THREE.DoubleSide }); const c = new THREE.Mesh(new THREE.PlaneGeometry(120, 22), m);
    const a = -0.4 + i * 0.55, rr = 230 + (i % 3) * 40; c.position.set(Math.cos(a) * rr, 110 + (i % 4) * 22, -Math.abs(Math.sin(a)) * rr - 60); c.lookAt(0, -200, 0); c.userData.v = 6 + (i % 3) * 3; scene.add(c); clouds.push(c); }
  let speed = 1;
  return { dome, stars, mars, clouds,
    set(L) { u.top.value.set(L.sky[0]); u.mid.value.set(L.sky[1]); u.hor.value.set(L.sky[2]); u.below.value.set(L.sea).lerp(new THREE.Color(L.sky[2]), 0.4); u.sunDir.value.set(...L.dir); u.glowCol.value.set(L.glow[0]); u.glowK.value = L.glow[1];
      sm.opacity = L.stars * 0.9; mars.material.opacity = L.mars; const day = Math.max(0, Math.min(1, (L.el + 4) / 20)); for (const c of clouds) { c.material.color.set(L.sky[2]).lerp(new THREE.Color('#ffffff'), day * 0.7); c.material.opacity = 0.35 + 0.45 * day; } },
    // fast high clouds: k is how fast (1 by default); the T-Minus 60 window wants them racing
    speed(k) { speed = k; },
    tick(t, dt) { for (const c of clouds) { c.position.x += c.userData.v * speed * dt; c.position.z += c.userData.v * 0.35 * speed * dt; if (c.position.x > 330) c.position.x -= 660; } } };
}
