// icons.js: the pictures on the island's tool buttons. Each thing is drawn once, by itself, by the island's own models before the stage starts, so the button shows
// exactly what the child will get. The lights are drawn after dark, because that is when they are used. The sky's buttons and "Take away" are small line drawings.
import { THREE, renderer } from '../../level-kit/stage.js';
import { U } from '../city/mats.js';
import { lone, setLanterns, KINDS } from './island.js';
const W = 176, H = 124, pics = {};
export function drawPics(hex) { const keep = [U.uNight.value, U.uLampK.value, U.uWinK.value]; renderer.setPixelRatio(1); renderer.setSize(W, H, false);
  for (const kind of KINDS) { const dark = kind === 'lamps' || kind === 'lanterns', sc = new THREE.Scene(); sc.background = new THREE.Color(dark ? '#33457a' : '#bfe3f2'); U.uNight.value = dark ? 1 : 0; U.uLampK.value = dark ? 1 : 0; U.uWinK.value = dark ? 1 : 0; setLanterns(hex, dark ? 2.6 : 0.9);
    const { g, high } = lone(kind); sc.add(g); const base = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.5, 7.4), new THREE.MeshLambertMaterial({ color: dark ? '#3f6a4c' : '#78b552' })); base.position.y = -0.27; base.receiveShadow = true; sc.add(base);
    sc.add(new THREE.HemisphereLight(dark ? '#8fa0e0' : '#e4eeff', '#b8a07c', dark ? 1.1 : 1.5)); const sun = new THREE.DirectionalLight(dark ? '#b8c4ff' : '#fff0d6', dark ? 0.9 : 2.8); sun.position.set(-9, 16, 14); sc.add(sun);
    const c = new THREE.PerspectiveCamera(26, W / H, 0.5, 200), tall = Math.max(4.4, high * 0.92), d = Math.max(18.5, tall * 2.85); c.position.set(d * 0.42, tall * 0.5 + d * 0.42, d * 0.84); c.lookAt(0, tall * 0.47, 0); renderer.setRenderTarget(null); renderer.render(sc, c);
    const p = document.createElement('canvas'); p.width = W; p.height = H; p.getContext('2d').drawImage(renderer.domElement, 0, 0, W, H); pics[kind] = p; }
  [U.uNight.value, U.uLampK.value, U.uWinK.value] = keep; }
export function picOf(kind) { if (kind === 'remove') { const d = document.createElement('div'); d.className = 'pic'; d.innerHTML = '<svg viewBox="0 0 88 62" aria-hidden="true"><rect width="88" height="62" fill="#f2e6cd"/><path d="M26 46h36v8H26z" fill="none" stroke="#1f2a44" stroke-width="3" stroke-dasharray="6 4"/><path d="M44 42V13M32 24l12-12 12 12" fill="none" stroke="#1f2a44" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>'; return d; }
  const c = document.createElement('canvas'); c.className = 'pic'; c.width = W; c.height = H; if (pics[kind]) c.getContext('2d').drawImage(pics[kind], 0, 0); return c; }
