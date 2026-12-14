// Rocket Base: the shared materials and the small pictures drawn on them (DIRECTION.md section 4, "The look": pale concrete with the marks of its boards,
// white painted steel with panels and rivets, red-orange steel, teal doors and rails, glass with a blue tint, pale gravel, short grey-green grass).
// Every material is made once and shared. A level does not call this file except through base.js, rocket.js, folk.js and machines.js.
//   mat(hex, o)    a lit material. o: tex (a picture below), rep [u, v] (how often it repeats), rough, metal, op (see-through), side, em (a colour it gives off)
//   glow(hex, k)   a material that is brighter than white, so that it glows (lamps, flame, screens)
//   flat(hex, op)  an unlit material, for a sign's face or the sky's soft things
//   canvasTex(w, h, draw)  a picture drawn on a canvas, for words and figures on things of the base (gauges, signs, clocks)
import { THREE } from '../../level-kit/stage.js';

const cache = new Map(), texCache = new Map();
const rnd = (seed) => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const C = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const shade = (hex, k) => { const c = new THREE.Color(hex); c.multiplyScalar(k); return '#' + c.getHexString(); };

// the pictures, drawn once each. Every picture is pale grey on white, so that the material's own colour tints it
const PICS = {
  // pale concrete poured in boards: the joints of the boards, a few darker stains that run down, and fine grain
  concrete(x, w, h, r) { x.fillStyle = '#f3f3f1'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { const g = 225 + r() * 30; x.fillStyle = `rgb(${g},${g},${g - 2})`; x.fillRect(r() * w, r() * h, 2, 2); }
    for (let y = 0; y < h; y += 32) { x.fillStyle = 'rgba(120,120,118,0.22)'; x.fillRect(0, y, w, 2); x.fillStyle = 'rgba(255,255,255,0.35)'; x.fillRect(0, y + 2, w, 1); }
    for (let i = 0; i < 9; i++) { const sx = r() * w, sw = 6 + r() * 22, sh = 30 + r() * 120; const gr = x.createLinearGradient(0, 0, 0, sh); gr.addColorStop(0, 'rgba(90,86,80,0.16)'); gr.addColorStop(1, 'rgba(90,86,80,0)'); x.fillStyle = gr; x.save(); x.translate(sx, r() * h * 0.6); x.fillRect(0, 0, sw, sh); x.restore(); }
    for (let xx = 0; xx < w; xx += 128) { x.fillStyle = 'rgba(110,110,108,0.25)'; x.fillRect(xx, 0, 2, h); } },
  // white painted steel in panels, each with a row of rivets along its edges
  panel(x, w, h, r) { x.fillStyle = '#fbfbfa'; x.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const g = 236 + r() * 19; x.fillStyle = `rgb(${g},${g},${g})`; x.fillRect(r() * w, r() * h, 3, 2); }
    const pw = w / 2, ph = h / 2; x.strokeStyle = 'rgba(96,104,118,0.45)'; x.lineWidth = 2; for (let i = 0; i <= 2; i++) { x.beginPath(); x.moveTo(i * pw, 0); x.lineTo(i * pw, h); x.stroke(); x.beginPath(); x.moveTo(0, i * ph); x.lineTo(w, i * ph); x.stroke(); }
    x.fillStyle = 'rgba(80,88,100,0.5)'; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { for (let k = 1; k < 8; k++) { x.fillRect(i * pw + 6, j * ph + k * ph / 8, 3, 3); x.fillRect(i * pw + k * pw / 8, j * ph + 6, 3, 3); } } },
  // ribbed cladding: tall vertical ribs, for the hall and the sheds
  ribs(x, w, h, r) { x.fillStyle = '#f4f5f6'; x.fillRect(0, 0, w, h); for (let xx = 0; xx < w; xx += 16) { x.fillStyle = 'rgba(70,78,92,0.20)'; x.fillRect(xx, 0, 3, h); x.fillStyle = 'rgba(255,255,255,0.7)'; x.fillRect(xx + 3, 0, 2, h); }
    for (let y = 0; y < h; y += 128) { x.fillStyle = 'rgba(70,78,92,0.18)'; x.fillRect(0, y, w, 2); } for (let i = 0; i < 5; i++) { const sx = r() * w; const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(110,100,90,0.10)'); gr.addColorStop(1, 'rgba(110,100,90,0)'); x.fillStyle = gr; x.fillRect(sx, 0, 10 + r() * 20, h); } },
  // pale gravel
  gravel(x, w, h, r) { x.fillStyle = '#e6e1d8'; x.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const g = 170 + r() * 80; x.fillStyle = `rgb(${g},${g - 4},${g - 12})`; const s = 1 + r() * 3; x.fillRect(r() * w, r() * h, s, s); } },
  // grass seen close: short blades of grey-green, the material's colour tints it
  grass(x, w, h, r) { x.fillStyle = '#e8ece4'; x.fillRect(0, 0, w, h); for (let i = 0; i < 7000; i++) { const g = 190 + r() * 65; x.fillStyle = `rgb(${g - 10},${g},${g - 18})`; x.fillRect(r() * w, r() * h, 1.5, 3 + r() * 4); } },
  // asphalt of the road
  road(x, w, h, r) { x.fillStyle = '#d0d2d6'; x.fillRect(0, 0, w, h); for (let i = 0; i < 6000; i++) { const g = 150 + r() * 90; x.fillStyle = `rgb(${g},${g},${g + 4})`; x.fillRect(r() * w, r() * h, 2, 2); } },
  // plain grey steel plates with rivets, for decks, the crawler and consoles
  plate(x, w, h, r) { x.fillStyle = '#eeeeee'; x.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { const g = 215 + r() * 40; x.fillStyle = `rgb(${g},${g},${g})`; x.fillRect(r() * w, r() * h, 2, 2); }
    x.strokeStyle = 'rgba(60,66,80,0.5)'; x.lineWidth = 3; x.strokeRect(2, 2, w - 4, h - 4); x.fillStyle = 'rgba(60,66,80,0.55)'; for (const [a, b] of [[10, 10], [w - 14, 10], [10, h - 14], [w - 14, h - 14], [w / 2, 10], [w / 2, h - 14]]) x.fillRect(a, b, 5, 5); },
  // sand of the beach
  sand(x, w, h, r) { x.fillStyle = '#f3eadb'; x.fillRect(0, 0, w, h); for (let i = 0; i < 7000; i++) { const g = 215 + r() * 40; x.fillStyle = `rgb(${g},${g - 8},${g - 26})`; x.fillRect(r() * w, r() * h, 1.5, 1.5); } },
  // cork, for the Evidence Wall
  cork(x, w, h, r) { x.fillStyle = '#e2c69a'; x.fillRect(0, 0, w, h); for (let i = 0; i < 6000; i++) { const g = r(); x.fillStyle = g < 0.5 ? 'rgba(150,100,50,0.35)' : 'rgba(255,240,210,0.35)'; x.fillRect(r() * w, r() * h, 2 + r() * 2, 2 + r() * 2); } },
  // rock of the low cliff
  rock(x, w, h, r) { x.fillStyle = '#d9d4cc'; x.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { const g = 150 + r() * 90; x.fillStyle = `rgb(${g},${g - 4},${g - 10})`; x.fillRect(r() * w, r() * h, 12 + r() * 40, 6 + r() * 16); } for (let y = 0; y < h; y += 20 + r() * 20) { x.fillStyle = 'rgba(70,64,60,0.25)'; x.fillRect(0, y, w, 2); } },
  // padded quilted cloth, for the inside of the cockpit
  quilt(x, w, h, r) { x.fillStyle = '#f2f2f2'; x.fillRect(0, 0, w, h); x.strokeStyle = 'rgba(80,90,110,0.35)'; x.lineWidth = 3; for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * w / 4, 0); x.lineTo(i * w / 4, h); x.stroke(); x.beginPath(); x.moveTo(0, i * h / 4); x.lineTo(w, i * h / 4); x.stroke(); } },
};
export function tex(name, rep = [1, 1]) { const k = name + rep.join('x'); if (texCache.has(k)) return texCache.get(k); let base = texCache.get(name);
  if (!base) { const [c, x] = C(256, 256); PICS[name](x, 256, 256, rnd(name.length * 977 + 13)); base = new THREE.CanvasTexture(c); base.colorSpace = THREE.SRGBColorSpace; base.wrapS = base.wrapT = THREE.RepeatWrapping; base.anisotropy = 8; texCache.set(name, base); }
  const t = base.clone(); t.needsUpdate = true; t.repeat.set(rep[0], rep[1]); texCache.set(k, t); return t; }

// a lit material: Lambert for most things, Standard where metal, glass or water should catch the light
export function mat(hex, o = {}) { const k = JSON.stringify([hex, o]); if (cache.has(k)) return cache.get(k); let m;
  const std = o.rough !== undefined || o.metal !== undefined;
  m = std ? new THREE.MeshStandardMaterial({ color: hex, roughness: o.rough ?? 0.7, metalness: o.metal ?? 0 }) : new THREE.MeshLambertMaterial({ color: hex });
  if (o.tex) m.map = tex(o.tex, o.rep || [1, 1]);
  if (o.em) { m.emissive = new THREE.Color(o.em); m.emissiveIntensity = o.emk ?? 1; }
  if (o.op !== undefined) { m.transparent = true; m.opacity = o.op; m.depthWrite = !!o.depthWrite; }
  if (o.side) m.side = o.side === 'double' ? THREE.DoubleSide : THREE.BackSide;
  if (o.vc) m.vertexColors = true;
  cache.set(k, m); return m; }
// brighter than white: glows under the lighting effects
export function glow(hex, k = 1.6, op) { const key = `g${hex}${k}${op}`; if (cache.has(key)) return cache.get(key); const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), toneMapped: true, fog: true });
  if (op !== undefined) { m.transparent = true; m.opacity = op; m.depthWrite = false; } cache.set(key, m); return m; }
export function flat(hex, op) { const key = `f${hex}${op}`; if (cache.has(key)) return cache.get(key); const m = new THREE.MeshBasicMaterial({ color: hex }); if (op !== undefined) { m.transparent = true; m.opacity = op; m.depthWrite = false; } cache.set(key, m); return m; }
// a picture drawn on a canvas (for figures and words printed on a thing of the base); draw(x, w, h) draws it, and the texture can be drawn again with t.redraw()
export function canvasTex(w, h, draw) { const [c, x] = C(w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.redraw = (...a) => { x.clearRect(0, 0, w, h); draw(x, w, h, ...a); t.needsUpdate = true; }; t.redraw(); return t; }
export { shade };

// the colours of the base, by name (DIRECTION.md section 4, "Materials"). No colour here is the yellow of the buttons
export const COL = {
  concrete: '#d7d3cb', concreteDark: '#b7b2a8', white: '#f4f5f6', steel: '#b8bec8', darkSteel: '#4a5262', orange: '#e2572c', orangeDark: '#b8401f',
  teal: '#1f9a96', tealDark: '#14706d', glass: '#7fb2d6', gravel: '#dcd6ca', grass: '#93a77e', grassDark: '#7a9066', thrift: '#e889b8', heather: '#9a6cc0',
  sand: '#ead9b8', rock: '#a59c90', navy: '#24365e', ink: '#1d2433', black: '#23262e', copper: '#c87a3e', rose: '#e79aa3',
};
// Kestrel's colours for its bands (levels/0-opening/BRIEF.md, "The numbers"): coral, teal, violet, sky blue and leaf green. None is yellow
export const BANDS = { coral: '#ef6f5e', teal: '#1fa6a0', violet: '#8a62c8', sky: '#4ea4e6', leaf: '#4caf4f' };
