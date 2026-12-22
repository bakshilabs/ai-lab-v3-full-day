// Community Planners: the light of every hour and season (DIRECTION.md section 4, "Time and light through the hour"). Sunlight is pale cream and never the yellow of the buttons.
//   LOOKS                 winterMorning (the opening) | tableLight (level 1, indoors) | springSaturday (level 2, midday) | spring summer autumn winter (level 3) | door14 door08 door07 (level 4) |
//                         saturday (level 5) | golden dusk (level 6) | evening goodbye (the closing) | springDay (the built neighbourhood in spring)
//   lightScene(name, o)   a scene of the kit in that light;  setLook(s, name, k, from)  changes the light of a scene, by a share k from another look, so that the sun and the seasons can move
//   LOOKS[name].season    the season the plants are drawn in;  .lit how strongly windows glow (0 to 1);  .night true when lamps are on
import { THREE, flat, glow, group, b, hash } from './mats.js';
import { newScene, drawSky, cam } from '../../level-kit/stage.js';
export const LOOKS = {
  winterMorning: { sky: ['#8fa9c2', '#c3cfd8', '#ece4da'], sun: [-26, 13, 14], col: '#ffe6cf', pow: 2.1, hemi: ['#d3dfec', '#a9a59c', 1.35], haze: 0.0092, season: 'found', lit: 0 },
  tableLight: { sky: ['#8fa9c2', '#c3cfd8', '#ece4da'], sun: [-5, 12, 5], col: '#ffeedb', pow: 1.9, hemi: ['#fff0e0', '#b08a62', 1.35], haze: 0, season: 'found', lit: 0 },
  springDay: { sky: ['#3f97e6', '#9fd3f5', '#fdf1dc'], sun: [-17, 25, 18], col: '#fff0d8', pow: 3.15, hemi: ['#e4f1ff', '#cfd8a0', 1.5], haze: 0.0052, season: 'spring', lit: 0 },
  springSaturday: { sky: ['#3f97e6', '#a5d6f5', '#fbf3e2'], sun: [3, 30, 15], col: '#fff3de', pow: 3.2, hemi: ['#e4f1ff', '#d2d6a4', 1.5], haze: 0.006, season: 'spring', lit: 0 },
  spring: { sky: ['#5aa8e8', '#b4dcf2', '#f7f2dd'], sun: [-10, 22, 18], col: '#fff2dc', pow: 2.9, hemi: ['#e6f3ff', '#cfdca8', 1.5], haze: 0.007, season: 'spring', lit: 0 },
  summer: { sky: ['#2b86dd', '#86c6f2', '#e9f1e0'], sun: [-6, 30, 14], col: '#fff4de', pow: 3.4, hemi: ['#dfeeff', '#bccf8c', 1.5], haze: 0.005, season: 'summer', lit: 0 },
  autumn: { sky: ['#6a93c0', '#c2c7c8', '#f8d9b4'], sun: [-22, 16, 13], col: '#ffd7a8', pow: 3.0, hemi: ['#e6e6ee', '#d2a878', 1.4], haze: 0.009, season: 'autumn', lit: 0.2 },
  winter: { sky: ['#6fa3d8', '#bfdbee', '#f6efe8'], sun: [-20, 13, 15], col: '#ffeedd', pow: 2.7, hemi: ['#e8f2ff', '#dfe4ea', 1.5], haze: 0.008, season: 'winter', lit: 0.45 },
  door14: { sky: ['#3f97e6', '#9fd3f5', '#fbf0dc'], sun: [-12, 24, 16], col: '#fff1da', pow: 3.1, hemi: ['#e4f1ff', '#d4cfa8', 1.5], haze: 0.007, season: 'spring', lit: 0 },
  door08: { sky: ['#6cb0e6', '#bfe0f0', '#fdeeda'], sun: [24, 12, 12], col: '#ffeacb', pow: 2.8, hemi: ['#e2f0fc', '#c4d0a0', 1.4], haze: 0.009, season: 'spring', lit: 0 },
  door07: { sky: ['#8a9bae', '#bcc5cc', '#e2ddd6'], sun: [22, 14, 10], col: '#f3ece4', pow: 1.4, hemi: ['#d5dde6', '#a8a69c', 1.55], haze: 0.013, season: 'spring', lit: 0.75 },
  saturday: { sky: ['#2f8de0', '#8fccf4', '#fdf2da'], sun: [-14, 25, 17], col: '#fff0d4', pow: 3.3, hemi: ['#e4f1ff', '#cfd49a', 1.5], haze: 0.005, season: 'summer', lit: 0 },
  golden: { sky: ['#5c96d2', '#c3d0d8', '#ffdcae'], sun: [-26, 15, 14], col: '#ffd8a4', pow: 3.2, hemi: ['#e8eaf2', '#d8b080', 1.4], haze: 0.0065, season: 'summer', lit: 0.2 },
  dusk: { sky: ['#26346e', '#6b72b0', '#e0a8a0'], sun: [-28, 9, 6], col: '#ffb490', pow: 0.8, hemi: ['#8f9cd4', '#5a5470', 1.25], haze: 0.009, season: 'summer', lit: 1, night: true },
  evening: { sky: ['#6b93c6', '#d2c5c0', '#ffd09c'], sun: [-30, 11, 9], col: '#ffc78c', pow: 3.3, hemi: ['#e4e2ee', '#d6a878', 1.3], haze: 0.0065, season: 'summer', lit: 0.45 },
  goodbye: { sky: ['#1f2c62', '#5c64a4', '#d8979a'], sun: [-28, 8, 6], col: '#ffa88a', pow: 0.6, hemi: ['#8590cc', '#4e4a68', 1.2], haze: 0.009, season: 'summer', lit: 1, night: true },
};
const lerp = (a, c, k) => a + (c - a) * k, hx = (a, c, k) => new THREE.Color(a).lerp(new THREE.Color(c), k);
export function setLook(s, name, k = 1, from = name) { const A = LOOKS[from], B = LOOKS[name], sk = A.sky.map((c, i) => '#' + hx(c, B.sky[i], k).getHexString()), air = drawSky(0, 0, [sk, sk, sk]); if (s.scene.fog) { s.scene.fog.color.copy(air); s.scene.fog.density = lerp(A.haze, B.haze, k); } s.sun.color.copy(hx(A.col, B.col, k)); s.sun.intensity = lerp(A.pow, B.pow, k); const f = s.focus || [0, 0, 0]; s.sun.target.position.set(...f); s.sun.position.set(...A.sun.map((v, i) => f[i] + lerp(v, B.sun[i], k) * 2)); s.hemi.color.copy(hx(A.hemi[0], B.hemi[0], k)); s.hemi.groundColor.copy(hx(A.hemi[1], B.hemi[1], k)); s.hemi.intensity = lerp(A.hemi[2], B.hemi[2], k); s.lookName = name; return s; }
export function lightScene(name, o = {}) { cam.far = 700; cam.near = 0.3; const L = LOOKS[name], half = o.half || 40, s = newScene(half, { haze: L.haze || 0.0001 }); Object.assign(s.sun.shadow.camera, { near: 1, far: 200 }); s.sun.shadow.normalBias = half > 20 ? 0.05 : 0.02; s.sun.shadow.bias = -0.0004; s.focus = o.focus || [0, 0, 0]; s.bloom = o.bloom ?? 0.35; s.ao = o.ao ?? 0.75; s.look = L; if (!L.haze) s.scene.fog = null; return setLook(s, name); }
export function clouds(s, at, o = {}) { const g = group(s.g || s.scene), col = o.hex || '#ffffff', m = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: o.op ?? 0.82, fog: false }), list = []; at.forEach(([x, y, z, k = 1], i) => { const c = group(g, x, y, z, s.eye ? Math.atan2(s.eye[0] - x, s.eye[2] - z) : 0); for (const [dx, dy, w, h] of [[0, 0, 26, 4], [-4, 3.2, 14, 4], [6, 2.6, 11, 3.4], [2, 6.2, 7, 2.6]]) b(c, dx * k, dy * k, 0, w * k, h * k, 5 * k, col, { m, sh: false }).receiveShadow = false; list.push({ c, x, v: 0.25 + hash(i) * 0.3 }); }); return { tick(t) { for (const q of list) q.c.position.x = q.x + ((t * q.v) % 60); } }; }
