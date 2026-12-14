// The light of each time of day (DIRECTION.md section 4, "The light through the day"). One October Saturday with the sun low all day:
// a crisp morning, bright late morning, early afternoon, the hall's shaft at three, golden hour, blue dusk and night. The dusk is blue and
// readable and never black; every room has a lamp that glows warmer as the day goes on. look(hour) sets everything for that hour.
import { THREE } from './mats.js';
import { drawSky } from '../../level-kit/stage.js';
import { ROOMS, SUN_ROOM, H, wx, wz } from './layout.js';

// [hour, sky top, sky middle, horizon, sun azimuth (0 north, 90 east, 180 south), sun height in degrees, sun colour, sun strength,
//  sky light, ground light, their strength, haze, lamps]
const KEYS = [
  [10.0, '#5b9de0', '#a8d2f1', '#fbe2bd', 98, 15, '#ffd29c', 3.3, '#d8e6ff', '#d8c49a', 1.6, 0.0105, 0.12],
  [10.5, '#4f96e2', '#9fd0f4', '#fdeccd', 112, 22, '#ffe0b0', 3.6, '#dde9ff', '#dcc8a0', 1.5, 0.0085, 0.1],
  [13.5, '#3f8fe4', '#98cdf4', '#f6efdc', 182, 33, '#fff0d6', 3.5, '#e2ecff', '#dcc9a4', 1.38, 0.0072, 0.08],
  [15.0, '#4890de', '#a2cdf0', '#f9e6c8', 218, 26, '#ffe4b8', 3.4, '#dfe8ff', '#dcc6a0', 1.34, 0.0078, 0.22],
  [16.5, '#4a72c0', '#e5b28e', '#ffc07a', 258, 8.5, '#ff9e54', 3.3, '#d9c6e6', '#cf9e6c', 1.18, 0.0095, 0.62],
  [17.5, '#1e2f70', '#4a5ca8', '#e39aa6', 286, 5, '#8ea0ff', 0.85, '#8096e6', '#4c4270', 1.62, 0.0078, 1.0],
  [18.2, '#0c1538', '#22306e', '#3a4890', 150, 38, '#a6b6ff', 0.75, '#6274c4', '#2c2a4c', 1.42, 0.0066, 1.15],
];
const col = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), k);
function at(hour) { const h = Math.max(KEYS[0][0], Math.min(KEYS[KEYS.length - 1][0], hour)); let i = 0; while (i < KEYS.length - 2 && h > KEYS[i + 1][0]) i++;
  const A = KEYS[i], B = KEYS[i + 1], k = (h - A[0]) / (B[0] - A[0] || 1), n = (j) => A[j] + (B[j] - A[j]) * k;
  return { top: col(A[1], B[1], k), mid: col(A[2], B[2], k), hor: col(A[3], B[3], k), az: n(4), el: n(5), sunC: col(A[6], B[6], k), sunP: n(7), skyL: col(A[8], B[8], k), gndL: col(A[9], B[9], k), lightP: n(10), haze: n(11), lamps: n(12) }; }

export function buildSky(s, api) {
  // one warm lamp in every room, which a level can also turn up or down (api.lamp(room, k)); the Sun Room has its own lanterns (rooms.js)
  const roomLights = {};
  for (const [id, r] of Object.entries(ROOMS)) { if (id === 'sun') continue; const [e0, e1, s0, s1] = r.r, y = r.floor ? H.roof - 0.7 : H.f0 + H.h0 - 0.7;
    const l = new THREE.PointLight('#ffc27e', 0, 12, 1.5); l.position.set(wx((e0 + e1) / 2), y, wz((s0 + s1) / 2)); (r.floor ? api.floor1 : api.floor0).add(l); roomLights[id] = { l, k: 1 }; }
  api.lamp = (id, k) => { if (roomLights[id]) roomLights[id].k = k; apply(); };
  // stars over the glass roof at night
  const starG = new THREE.BufferGeometry(), pts = []; for (let i = 0; i < 700; i++) { const a = Math.random() * Math.PI * 2, e = 0.12 + Math.random() * 1.3; pts.push(Math.cos(a) * Math.cos(e) * 300, Math.sin(e) * 300, Math.sin(a) * Math.cos(e) * 300); }
  starG.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); const stars = new THREE.Points(starG, new THREE.PointsMaterial({ color: '#fff6dc', size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false })); s.scene.add(stars);
  let cur = null;
  function apply() { if (!cur) return; for (const [id, v] of Object.entries(roomLights)) v.l.intensity = cur.lamps * 7.5 * v.k;
    if (api.setLamps) api.setLamps(cur.lamps); }
  function look(hour) { const L = at(hour); cur = L; const toHex = (c) => '#' + c.getHexString();
    const air = drawSky(0, 0, [[toHex(L.top), toHex(L.mid), toHex(L.hor)], [toHex(L.top), toHex(L.mid), toHex(L.hor)], [toHex(L.top), toHex(L.mid), toHex(L.hor)]]);
    if (s.scene.fog) { s.scene.fog.color.copy(air); s.scene.fog.density = L.haze; }
    const az = L.az * Math.PI / 180, el = Math.max(2, L.el) * Math.PI / 180; s.sun.position.set(Math.sin(az) * Math.cos(el) * 90, Math.sin(el) * 90, Math.cos(az) * Math.cos(el) * 90); s.sun.target.position.set(0, 0, 0);
    s.sun.color.copy(L.sunC); s.sun.intensity = L.sunP; s.hemi.color.copy(L.skyL); s.hemi.groundColor.copy(L.gndL); s.hemi.intensity = L.lightP;
    stars.material.opacity = Math.max(0, Math.min(1, (hour - 17.6) / 0.5));
    if (api.winGlass) { api.winGlass.emissive.set('#ffbf78'); api.winGlass.emissiveIntensity = 0.04 + L.lamps * 0.55; }
    if (api.mist) for (const m of api.mist) m.material.opacity = m.userData.op * Math.max(0, 1 - (hour - 10) / 1.2);
    if (api.shaft) api.shaft.material.opacity = 0.16 * Math.max(0, 1 - Math.abs(hour - 15) / 1.2);
    if (api.lanternHalo) api.lanternHalo.material.opacity = 0.07 + L.lamps * 0.12;
    api.night = L.lamps; apply(); return L; }
  return { look, tick: () => {}, at };
}
