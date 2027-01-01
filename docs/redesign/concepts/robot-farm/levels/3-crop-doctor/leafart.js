// The leaf of Crop Doctor drawn finely enough to be looked at through a magnifying glass at three times its size (BRIEF.md, "Finished when"
// and "The three things most likely to go wrong", 1). The outline and the places of the spots are those of farm/produce.js leafTex, so the leaf
// is the same leaf; this file only adds the fine detail: the vein network, the rings of blight with their pale edge, flat mud splashes with
// grains of soil, faint pale dots, the dry curled edge and the pale old leaf. It belongs to this level; it could move into produce.js later.
//
//   const art = leafArt()                 one leaf picture, 2048 pixels square (art.hi), and a 1024 copy for the 3D leaf (art.tex, a CanvasTexture)
//   art.paint(state, under, { wiped })    state: 'blight' | 'healthy' | 'mud' | 'old' | 'dotted' | 'curled'; wiped (0 to 1) wipes the mud off from left to right
//   art.clean(u, v, du, dv)              wipes one round patch of the mud off
//   wearLeaf(leafGroup, front, back)      puts two leafArt pictures on a leaf made by produce.js leaf()
//   magnifier(view)                       the round glass, 150 pixels across: glass.show(x, y, art, u, v, pxPerU, angle, mirror) and glass.hide(); mirror for the underside
import { THREE, hash } from '../../farm/mats.js';

const OUT = (x) => { x.beginPath(); x.moveTo(0, -230); x.bezierCurveTo(150, -200, 230, -30, 0, 230); x.bezierCurveTo(-230, -30, -150, -200, 0, -230); x.closePath(); };
// a serrated edge just inside the outline, as tomato leaves have
function edge(x) { x.beginPath(); const pts = []; for (let i = 0; i <= 120; i++) { const t = i / 120; const b = (p0, p1, p2, p3, tt) => { const m = 1 - tt; return m * m * m * p0 + 3 * m * m * tt * p1 + 3 * m * tt * tt * p2 + tt * tt * tt * p3; };
    const side = t < 0.5 ? 1 : -1, tt = t < 0.5 ? t * 2 : (t - 0.5) * 2; const px = t < 0.5 ? b(0, 150, 230, 0, tt) : b(0, -230, -150, 0, tt), py = t < 0.5 ? b(-230, -200, -30, 230, tt) : b(230, -30, -200, -230, tt);
    const tooth = (i % 4 === 0 ? -7 : 0) * side; pts.push([px - tooth * 0.6, py]); }
  x.moveTo(...pts[0]); for (const p of pts) x.lineTo(...p); x.closePath(); }

export function leafArt() {
  const hi = document.createElement('canvas'); hi.width = hi.height = 2048; const X = hi.getContext('2d');
  const lo = document.createElement('canvas'); lo.width = lo.height = 1024; const L = lo.getContext('2d');
  let bare = null; const tex = new THREE.CanvasTexture(lo); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const art = { hi, lo, tex, state: null, under: false,
    paint(state = 'healthy', under = false, o = {}) { art.state = state; art.under = under; drawLeaf(X, state, under, o); L.clearRect(0, 0, 1024, 1024); L.drawImage(hi, 0, 0, 1024, 1024); tex.needsUpdate = true; return art; },
    // (the engagement round, RF-6) takes the mud away round one place only, for the child's own rubbing: u and v are the middle, du and dv half the size, in shares of the picture from its
    // top left corner. What shows there is the same leaf without mud. The edge of the cleaned patch is round, so that no splash is cut in a straight line
    clean(u, v, du, dv) { if (!bare) { bare = document.createElement('canvas'); bare.width = bare.height = 2048; drawLeaf(bare.getContext('2d'), 'healthy', false, {}); }
      for (const [c, n, from] of [[X, 2048, bare], [L, 1024, hi]]) { c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.beginPath(); c.ellipse(u * n, v * n, du * n * 1.5, dv * n * 1.5, 0, 0, 7); c.clip(); c.clearRect(0, 0, n, n); c.drawImage(from, 0, 0, n, n); c.restore(); } tex.needsUpdate = true; return art; } };
  return art; }

function drawLeaf(x, state, under, o = {}) {
  const S = 2048 / 512, rnd = (i, j = 0) => hash(i * 3.1 + (under ? 7 : 0), j + state.length);
  x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 2048, 2048); x.setTransform(S, 0, 0, S, 1024, 1024);
  x.save(); edge(x); x.clip();
  const base = under ? '#9cc27a' : state === 'old' ? '#c9cf86' : state === 'curled' ? '#6e9a3e' : '#4f9a3a';
  const c0 = new THREE.Color(base), g = x.createRadialGradient(-40, -60, 20, 0, 0, 280); g.addColorStop(0, c0.clone().offsetHSL(0, 0, 0.08).getStyle()); g.addColorStop(1, c0.clone().offsetHSL(0, 0.02, -0.09).getStyle()); x.fillStyle = g; x.fillRect(-256, -256, 512, 512);
  // the leaf's skin: a fine mottle of cells, and on the underside tiny hairs
  for (let i = 0; i < 2600; i++) { const px = (hash(i, 1.3) - 0.5) * 500, py = (hash(i, 2.7) - 0.5) * 500, l = hash(i, 4.1); x.fillStyle = l < 0.5 ? 'rgba(255,255,230,0.05)' : 'rgba(10,40,10,0.05)'; x.beginPath(); x.arc(px, py, 1.2 + hash(i, 5) * 2.2, 0, 7); x.fill(); }
  if (under) { x.strokeStyle = 'rgba(240,250,230,0.35)'; x.lineWidth = 0.35; for (let i = 0; i < 1400; i++) { const px = (hash(i, 8) - 0.5) * 480, py = (hash(i, 9) - 0.5) * 480, a = hash(i, 10) * 6; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * 3, py + Math.sin(a) * 3); x.stroke(); } }
  // veins: the midrib, the side veins, and a net of fine veins between them
  const vein = under ? 'rgba(232,246,214,0.9)' : state === 'old' ? 'rgba(236,236,190,0.55)' : 'rgba(205,238,165,0.62)', fine = under ? 'rgba(225,240,205,0.45)' : 'rgba(190,230,150,0.28)';
  x.lineCap = 'round'; x.strokeStyle = vein; x.lineWidth = under ? 7.5 : 5.5; x.beginPath(); x.moveTo(0, 232); x.lineTo(0, -226); x.stroke();
  const sides = []; for (let i = 0; i < 7; i++) { const y = 170 - i * 55; for (const s of [-1, 1]) { const ex = s * (150 - Math.abs(i - 3) * 22), ey = y - 75; sides.push([y, s, ex, ey]); x.lineWidth = under ? 3.6 : 2.6; x.beginPath(); x.moveTo(0, y); x.quadraticCurveTo(s * 70, y - 30, ex, ey); x.stroke(); } }
  x.strokeStyle = fine; x.lineWidth = 0.9; for (const [y, s, ex, ey] of sides) for (let k = 1; k < 5; k++) { const t = k / 5, mx = s * 70 * 2 * t * (1 - t) + ex * t * t, my = y * (1 - t) * (1 - t) + (y - 30) * 2 * t * (1 - t) + ey * t * t;
    for (const d of [-1, 1]) { x.beginPath(); x.moveTo(mx, my); x.quadraticCurveTo(mx + s * 8, my + d * 14, mx + s * (6 + hash(k, y) * 10), my + d * (26 + hash(y, k) * 8)); x.stroke(); } }
  // the shine of a healthy leaf
  if (!under && state !== 'old' && state !== 'curled') { const sh = x.createLinearGradient(-140, -200, 90, 120); sh.addColorStop(0, 'rgba(255,255,255,0.16)'); sh.addColorStop(0.45, 'rgba(255,255,255,0)'); x.fillStyle = sh; x.fillRect(-256, -256, 512, 512); }
  // blight: brown spots with rings and a pale edge (A on top, and both A and E underneath)
  if (state === 'blight' || (state === 'dotted' && under)) for (let i = 0; i < (under ? 9 : 7); i++) { const cx = (rnd(i, 1) - 0.5) * 260, cy = (rnd(i, 2) - 0.5) * 330, r = 16 + rnd(i, 3) * 22;
    const halo = x.createRadialGradient(cx, cy, r * 0.8, cx, cy, r + 16); halo.addColorStop(0, 'rgba(236,224,140,0.95)'); halo.addColorStop(0.55, 'rgba(226,222,140,0.75)'); halo.addColorStop(1, 'rgba(210,220,130,0)'); x.fillStyle = halo; x.beginPath(); x.arc(cx, cy, r + 16, 0, 7); x.fill();
    x.fillStyle = '#6a4424'; x.beginPath(); for (let k = 0; k <= 24; k++) { const a = k / 24 * Math.PI * 2, rr = r * (0.94 + hash(i, k) * 0.1); x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.fill();
    for (const [f, col, w] of [[0.86, '#3e2410', 2.4], [0.66, '#8a5a30', 1.6], [0.5, '#3a2210', 2.2], [0.32, '#7a4e28', 1.4], [0.18, '#2e1a0c', 2]]) { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); x.arc(cx + (1 - f) * 1.5, cy - (1 - f), r * f, 0, 7); x.stroke(); }
    x.fillStyle = '#2a1608'; x.beginPath(); x.arc(cx, cy, r * 0.1, 0, 7); x.fill(); }
  // mud: flat brown splashes of soil with drops round them, no rings, wiped away from the left when the child wipes the leaf
  if (state === 'mud' && !under) { const w = o.wiped || 0; for (let i = 0; i < 12; i++) { const cx = (rnd(i, 1) - 0.5) * 280, cy = (rnd(i, 2) - 0.5) * 340; const gone = w > 0 && (cx + 160) / 320 < w * 1.15; if (gone) continue;
      const col = `rgba(${96 + rnd(i, 4) * 20},${66 + rnd(i, 5) * 10},38,0.93)`; x.fillStyle = col; x.beginPath(); for (let k = 0; k <= 18; k++) { const a = k / 18 * Math.PI * 2, rr = (10 + rnd(i, 3) * 16) * (0.6 + rnd(i, k) * 0.7); x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.8); } x.fill();
      for (let k = 0; k < 7; k++) { x.beginPath(); x.arc(cx + (rnd(k, i) - 0.5) * 64, cy + (rnd(i, k + 9) - 0.5) * 52, 1.5 + rnd(k) * 4.5, 0, 7); x.fill(); }
      x.fillStyle = 'rgba(60,40,20,0.8)'; for (let k = 0; k < 14; k++) { x.fillRect(cx + (hash(i, k + 30) - 0.5) * 22, cy + (hash(k + 30, i) - 0.5) * 16, 1.3, 1.3); }
      x.fillStyle = 'rgba(255,240,220,0.22)'; x.beginPath(); x.ellipse(cx - 3, cy - 3, 5, 2.5, -0.5, 0, 7); x.fill(); }
    if (w > 0 && w < 1) { const sx = -160 + w * 320 * 1.15; const gl = x.createLinearGradient(sx - 40, 0, sx, 0); gl.addColorStop(0, 'rgba(255,255,255,0)'); gl.addColorStop(1, 'rgba(235,250,255,0.35)'); x.fillStyle = gl; x.fillRect(sx - 40, -256, 40, 512); } }
  // E on top: only faint pale dots, no rings
  if (state === 'dotted' && !under) for (let i = 0; i < 26; i++) { const cx = (rnd(i, 1) - 0.5) * 260, cy = (rnd(i, 2) - 0.5) * 330, r = 3.5 + rnd(i, 3) * 4;
    const d = x.createRadialGradient(cx, cy, 0, cx, cy, r); d.addColorStop(0, 'rgba(232,240,170,0.85)'); d.addColorStop(1, 'rgba(225,235,160,0.1)'); x.fillStyle = d; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); }
  // the thirsty leaf: a dry, brown, crisp edge with small cracks, and no spots on either side
  if (state === 'curled') { x.save(); OUT(x); x.lineWidth = 30; x.strokeStyle = 'rgba(150,118,58,0.95)'; x.stroke(); x.lineWidth = 12; x.strokeStyle = 'rgba(120,92,42,0.9)'; x.stroke(); x.restore();
    x.strokeStyle = 'rgba(90,66,30,0.8)'; x.lineWidth = 1.2; for (let i = 0; i < 40; i++) { const t = i / 40, a = t * Math.PI * 2; const px = Math.sin(a) * (t < 0.5 ? 118 : 118) * (Math.abs(Math.cos(a * 0.5)) * 0.4 + 0.6), py = -Math.cos(a) * 210; x.beginPath(); x.moveTo(px, py); x.lineTo(px * 0.9, py * 0.95); x.stroke(); } }
  // the old leaf: evenly pale all over
  if (state === 'old') { const g2 = x.createLinearGradient(0, -230, 0, 230); g2.addColorStop(0, 'rgba(245,236,170,0.22)'); g2.addColorStop(1, 'rgba(225,205,120,0.28)'); x.fillStyle = g2; x.fillRect(-256, -256, 512, 512); }
  x.restore();
  // a thin darker rim
  x.save(); edge(x); x.lineWidth = 2; x.strokeStyle = under ? 'rgba(70,110,50,0.6)' : 'rgba(30,70,25,0.5)'; x.stroke(); x.restore(); x.setTransform(1, 0, 0, 1, 0, 0);
}

// a leaf made by produce.js leaf() has a front mesh and a back mesh; this puts the fine pictures on them
export function wearLeaf(g, front, back) { const [fm, bm] = g.children; fm.material = fm.material.clone(); bm.material = bm.material.clone(); fm.material.map = front.tex; fm.material.bumpMap = front.tex; fm.material.needsUpdate = true;
  bm.material.map = back.tex; bm.material.needsUpdate = true; return { front: fm, back: bm }; }

// ---- the magnifying glass -------------------------------------------------------------------------------------------------------------------
export function magnifier(view) {
  const el = document.createElement('div'); el.className = 'glass'; const c = document.createElement('canvas'); const D = 150, R = Math.min(2, devicePixelRatio || 1); c.width = c.height = D * R; el.append(c); view.append(el); const x = c.getContext('2d');
  return { el, show(px, py, art, u, v, pxPerU, angle, mirror = false) { el.style.left = `${px}px`; el.style.top = `${py}px`; el.classList.add('on');
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, c.width, c.height); x.save(); x.beginPath(); x.arc(c.width / 2, c.height / 2, c.width / 2, 0, 7); x.clip(); x.fillStyle = '#e8f0e0'; x.fillRect(0, 0, c.width, c.height);
      // three times the size on the screen: one unit of u is pxPerU pixels on the screen, so it is 3 * pxPerU pixels in the glass
      const k = 3 * pxPerU * R / art.hi.width; x.translate(c.width / 2, c.height / 2); x.rotate(angle); x.scale(mirror ? -k : k, k); x.drawImage(art.hi, -u * art.hi.width, -(1 - v) * art.hi.height); x.restore();
      const sh = x.createRadialGradient(c.width * 0.35, c.height * 0.3, 0, c.width / 2, c.height / 2, c.width / 2); sh.addColorStop(0, 'rgba(255,255,255,0.22)'); sh.addColorStop(0.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(30,50,60,0.18)'); x.fillStyle = sh; x.beginPath(); x.arc(c.width / 2, c.height / 2, c.width / 2, 0, 7); x.fill(); },
    hide() { el.classList.remove('on'); }, on: () => el.classList.contains('on') }; }
