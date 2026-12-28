// The reward pictures of Eco Town (PART-2-PLAN.md, section 8.2). shoot.html?shot=... opens one, and window.shotReady is true when it has been drawn. Nothing here is loaded by the game.
import '../../level-kit/shell.js';
import { newScene, setScene, start, QS, THREE, canvas } from '../../level-kit/stage.js';
import { B, blk, group, fig, FAMILY } from '../../level-kit/blocks.js';
import { cottage, tree, pine, GL } from '../../kit-v2.js';
import { LOOKS } from '../creative/look.js';
import { townPicture } from '../creative/photo.js';
import { sample } from '../creative/create.js';

const shot = QS.get('shot') || 'postcard', CAM = (QS.get('cam') || '').split(',').map(Number);
const camOf = (o) => (CAM.length >= 6 && CAM.every(Number.isFinite) ? { eye: CAM.slice(0, 3), at: CAM.slice(3, 6), fov: CAM[6] || o.fov } : o);
const show = (c) => { c.id = 'shot'; document.body.append(c); requestAnimationFrame(() => requestAnimationFrame(() => { window.shotReady = true; })); };
const timber = (g, x, y, z, o = {}) => cottage(g, x, y, z, { ...o, s: 3.8, d: 3, tall: 3.5, roof: '#2e9b5a', wall: '#e3bd86', timber: true, solar: true, steps: 4, door: '#b5553a' });   // the home as place 3 builds it

// the fact: a tower made of wood, eighteen floors high, beside the family's timber home
function fact() { const s = newScene(34, { sun: [-16, 30, 18], skies: [['#3f93e0', '#9fd0f2', '#ffe9c6'], ['#33407f', '#d98a78', '#ffd49a'], ['#0c1232', '#222e66', '#4f5a96']], haze: 0.0075, sunColour: '#ffe7c2', sunPower: 3.2, lightPower: 1.4, skyLight: '#e2ecff' }), g = s.g;
  Object.assign(s, { ...camOf({ eye: [-9, 2.6, 33], at: [0.2, 10.2, 0], fov: 46 }), drop: 0, minAspect: 0.1, still: true, bloom: 0.5 });
  B(g, 0, 0, 200, 120, -1, 1, '#74c45a'); [[-34, -40, 30, 5], [2, -46, 34, 6.5], [38, -40, 30, 5.5]].forEach(([x, z, w, h], k) => { B(g, x, z, w, 14, 0, h * 0.6, ['#63ad52', '#5aa64f'][k % 2]); B(g, x + 2, z - 1, w * 0.62, 10, h * 0.6, h * 0.4, '#6cb65a'); });
  const T = group(g, 1.6, 0, 0), H = 1.15, W = 4.4; for (let f = 0; f < 18; f++) { B(T, 0, 0, W, W, f * H, H, ['#e3bd86', '#d9b684'][f % 2]); if (f) B(T, 0, 0, W + 0.12, W + 0.12, f * H - 0.05, 0.1, '#c39b67', { shadow: false });
    for (let k = 0; k < 4; k++) { const a = -1.5 + k; blk(T, a, W / 2 + 0.03, 0.62, 0.06, f * H + 0.36, 0.5, '#9fd0f5', { shadow: false, mat: GL('#9fd0f5') }); blk(T, -W / 2 - 0.03, a, 0.06, 0.62, f * H + 0.36, 0.5, '#8cc3ec', { shadow: false, mat: GL('#8cc3ec') }); } }
  for (let k = 0; k < 4; k++) B(T, 0, 0, W + 0.5 - k * 1.2, W + 0.5, 18 * H + k * 0.34, 0.34, k % 2 ? '#278a4f' : '#2e9b5a');
  timber(g, -5.4, 0, 0); B(g, -5.4, 3.4, 1.6, 4, 0, 0.05, '#efe2c2', { shadow: false });
  for (const [x, z, k] of [[8.6, -5, 2.6], [11.4, -7, 3.1], [14, -4, 2.5]]) pine(g, x, 0, z, k); tree(g, -10.5, 0, -4, 2);
  FAMILY.forEach((f, k) => fig(g, [-3.2, -4.6, -1.9][k], 0, [8.2, 7.6, 7.6][k], { ...f, k: f.k * 1.15, pack: k ? null : '#ffd257', arms: k === 0 ? ['up', 'down'] : ['down', k === 2 ? 'up' : 'down'], turn: [0.35, 0.3, -0.1][k] }));
  s.tick = () => {}; canvas.classList.add('show'); setScene(s); start(); let n = 0; const f = () => { if (++n > 8) window.shotReady = true; else requestAnimationFrame(f); }; requestAnimationFrame(f); }

// the badge: the timber home and one round tree on a round patch of grass, on plain pale paper
function badge() { const c = document.createElement('canvas'); c.id = 'shot'; document.body.append(c); const r = new THREE.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(devicePixelRatio); r.setSize(innerWidth, innerHeight, false); r.outputColorSpace = THREE.SRGBColorSpace; r.shadowMap.enabled = true;
  const s = new THREE.Scene(); s.background = new THREE.Color('#fffdf6'); s.add(new THREE.HemisphereLight('#ffffff', '#d9c5a8', 2.1)); const sun = new THREE.DirectionalLight('#fff3dd', 2.4); sun.position.set(-5, 11, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.03; Object.assign(sun.shadow.camera, { left: -6, right: 6, top: 8, bottom: -6 }); s.add(sun);
  const g = new THREE.Group(); s.add(g); const disc = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 0.3, 48), new THREE.MeshLambertMaterial({ color: '#7fcf63' })); disc.position.y = -0.15; disc.receiveShadow = true; g.add(disc);
  timber(g, -0.45, 0, -0.4, { garden: false }); tree(g, 2.1, 0, 0.9, 1.1); const T = group(g, 0.25, 4.62, 0.85); T.rotation.x = 0.86; blk(T, 0, 0, 1.7, 1.15, 0, 0.1, '#2f5fa8', { shadow: false }); blk(T, 0, 0, 0.06, 1.17, 0.02, 0.1, '#bcd8f5', { shadow: false }); blk(T, 0, 0, 1.72, 0.06, 0.02, 0.1, '#bcd8f5', { shadow: false });   // the solar tile lies on the front of the roof: the kit's own tile is hidden inside a roof of four steps
 
  const v = camOf({ eye: [-4.6, 10, 13.5], at: [0.1, 2.2, 0], fov: 33 }), k = new THREE.PerspectiveCamera(v.fov, innerWidth / innerHeight, 0.1, 200); k.position.set(...v.eye); k.lookAt(...v.at); r.render(s, k); setTimeout(() => { r.render(s, k); window.shotReady = true; }, 1500); }

const picture = (o) => setTimeout(() => show(townPicture({ w: innerWidth * 2, h: innerHeight * 2, ...o })), 200);
({ fact, badge, postcard: () => picture({ look: LOOKS.a, light: 1 }), cover: () => picture({ look: LOOKS.a, view: 'above' }), invite: () => picture({ ...sample(LOOKS.a), view: 'above' }) })[shot]();
