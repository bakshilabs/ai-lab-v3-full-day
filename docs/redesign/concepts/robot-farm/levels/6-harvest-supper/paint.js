// The small painted pictures of the book: each example as the child knows it and as its robot sees it (both from farm/produce.js),
// Drip's three clues, and the four small pictures of the first result and the last. All are drawn on canvases from the record.
import { paintThing, paintMosaic, COLOURS } from '../../farm/produce.js';
import { DATA } from '../../farm/brain.js';

export function canvas(w, h, cls = '') { const c = document.createElement('canvas'), r = Math.min(2, devicePixelRatio || 1); c.width = w * r; c.height = h * r; c.style.width = `${w}px`; c.style.height = `${h}px`; if (cls) c.className = cls; const x = c.getContext('2d'); x.scale(r, r); return [c, x]; }

// ---- an example: the thing itself, or the robot's 8 by 8 mosaic of it -------------------------------------------------------------------
export function example(item, size, robotView = false) { const [c, x] = canvas(size, size);
  if (item.clue) { clue(x, item.clue, size); if (robotView) pixelate(c, x, size); return c; }
  if (robotView) paintMosaic(x, item.thing, item.cond || {}, 0, 0, size); else paintThing(x, item.thing, 0, 0, size, item.cond || {});
  return c; }
// a clue seen by Drip: the painting cut into 8 by 8 squares
function pixelate(c, x, size) { const s = document.createElement('canvas'); s.width = s.height = 8; const sx = s.getContext('2d'); sx.drawImage(c, 0, 0, 8, 8); x.save(); x.setTransform(1, 0, 0, 1, 0, 0); x.imageSmoothingEnabled = false; x.drawImage(s, 0, 0, c.width, c.height); x.restore(); }

// ---- Drip's three clues, as cards that hang on Drip ---------------------------------------------------------------------------------------
export function clue(x, id, S) { x.save(); x.fillStyle = '#f4ecdc'; x.fillRect(0, 0, S, S); const k = S / 100;
  if (id === 'weather') { const g = x.createLinearGradient(0, 0, 0, S); g.addColorStop(0, '#7fb6e6'); g.addColorStop(1, '#cfe6f4'); x.fillStyle = g; x.fillRect(0, 0, S, S);
    x.fillStyle = '#ff9a3c'; x.beginPath(); x.arc(38 * k, 40 * k, 17 * k, 0, 7); x.fill(); x.strokeStyle = '#ff9a3c'; x.lineWidth = 4 * k; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; x.beginPath(); x.moveTo(38 * k + Math.cos(a) * 23 * k, 40 * k + Math.sin(a) * 23 * k); x.lineTo(38 * k + Math.cos(a) * 31 * k, 40 * k + Math.sin(a) * 31 * k); x.stroke(); }
    x.fillStyle = '#ffffff'; for (const [cx, cy, r] of [[60, 66, 15], [74, 60, 18], [88, 68, 12], [70, 72, 14]]) { x.beginPath(); x.arc(cx * k, cy * k, r * k, 0, 7); x.fill(); } }
  if (id === 'probe') { x.fillStyle = '#6a4a2c'; x.fillRect(0, 62 * k, S, 38 * k); x.fillStyle = '#7d5a38'; for (let i = 0; i < 18; i++) x.fillRect(((i * 37) % 100) * k, (66 + (i * 13) % 30) * k, 5 * k, 3 * k);
    x.fillStyle = '#b8c2c8'; x.fillRect(47 * k, 30 * k, 6 * k, 58 * k); x.fillStyle = '#2f3a44'; x.beginPath(); x.arc(50 * k, 26 * k, 19 * k, 0, 7); x.fill(); x.fillStyle = '#f4f1ea'; x.beginPath(); x.arc(50 * k, 26 * k, 15 * k, 0, 7); x.fill();
    x.strokeStyle = '#3f9fe6'; x.lineWidth = 3.5 * k; x.beginPath(); x.moveTo(50 * k, 26 * k); x.lineTo(60 * k, 17 * k); x.stroke(); x.fillStyle = '#3f9fe6'; x.beginPath(); x.arc(30 * k, 40 * k, 4 * k, 0, 7); x.fill(); }
  if (id === 'colour') { x.fillStyle = '#6a4a2c'; x.fillRect(12 * k, 40 * k, 76 * k, 40 * k); x.fillStyle = '#5fae3c'; for (let i = 0; i < 5; i++) { x.beginPath(); x.ellipse((22 + i * 14) * k, 42 * k, 5 * k, 11 * k, 0, 0, 7); x.fill(); }
    const cols = { blue: '#3f6fc6', red: '#c2402e', green: '#3f8a4a' }; x.fillStyle = cols.blue; x.fillRect(8 * k, 74 * k, 84 * k, 12 * k); x.fillStyle = cols.red; x.fillRect(8 * k, 36 * k, 10 * k, 50 * k); x.fillStyle = cols.green; x.fillRect(82 * k, 36 * k, 10 * k, 50 * k); }
  x.restore(); }

// a thing painted without its paper square behind it, so that it can sit in a crate or on the soil (cached by thing and size)
const CUT = new Map();
function cut(t, size, cond = {}) { const key = `${t.id}|${t.kind || ''}|${t.leaf || ''}|${t.colour}|${t.marks}|${Math.round(size)}`; if (CUT.has(key)) return CUT.get(key);
  const S = Math.max(8, Math.round(size * 2)), c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); paintThing(x, t, 0, 0, S, cond);
  const d = x.getImageData(0, 0, S, S), a = d.data; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - 244) < 6 && Math.abs(a[i + 1] - 236) < 6 && Math.abs(a[i + 2] - 220) < 6) a[i + 3] = 0; x.putImageData(d, 0, 0); CUT.set(key, c); return c; }
const put = (x, t, px, py, sz, cond) => x.drawImage(cut(t, sz, cond), px, py, sz, sz);
export { cut };   // (10 Dec 2026) Florence's questions sit things in crates and on the heap with it

// ---- the small pictures of the first result and the last ------------------------------------------------------------------------------
// r is { kind, n, outOf, crops }. The picture shows n things that went right; every other one is drawn as it went wrong, with a rose ring.
// The canvas carries data-n, the number of things drawn as right, so that the play script can check it against the sentence.
const ring = (x, cx, cy, r) => { x.save(); x.strokeStyle = '#d2486a'; x.lineWidth = 2.5; x.setLineDash([4, 3]); x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); x.restore(); };
const spots = (k, outOf) => { const bad = outOf - k, out = new Array(outOf).fill(true); for (let i = 0; i < bad; i++) out[Math.floor((i + 0.5) * outOf / bad)] = false; return out; };
export function result(r, W, H) { const [c, x] = canvas(W, H, 'fl-pic'); c.dataset.n = r.n; c.dataset.kind = r.kind; const u = W / 200;
  x.fillStyle = '#efe4cc'; x.fillRect(0, 0, W, H);
  if (r.kind === 'table') { // the three crates Pip filled from the belt; a tomato Pip got wrong lies on the plank with a ring
    const ok = spots(r.n, 12), belt = DATA.table.belt; x.fillStyle = '#c9b08a'; x.fillRect(0, H * 0.18, W, H * 0.2); x.fillStyle = '#8a6440'; x.fillRect(0, H * 0.38, W, H * 0.04);
    const crates = { Ripe: [], 'Not ripe yet': [], Rotten: [] }, wrong = []; belt.forEach((t, i) => (ok[i] ? crates[t.truth] : wrong).push(t));
    Object.values(crates).forEach((list, ci) => { const cx = W * (0.18 + ci * 0.32), cw = W * 0.28, cy = H * 0.58, ch = H * 0.36; x.fillStyle = '#b08452'; x.fillRect(cx - cw / 2, cy, cw, ch); x.fillStyle = '#8f6a40'; x.fillRect(cx - cw / 2, cy + ch * 0.45, cw, 3 * u);
      list.forEach((t, k) => put(x, t, cx - cw / 2 + (k % 4) * cw / 4, cy - 10 * u + Math.floor(k / 4) * 14 * u, cw / 4, {})); });
    wrong.forEach((t, k) => { const sz = 22 * u, px = 8 * u + k * (sz + 4 * u), py = H * 0.2; put(x, t, px, py, sz, {}); ring(x, px + sz / 2, py + sz / 2, sz * 0.55); }); }
  if (r.kind === 'weeds') { // the strip of the field: three rows of six; a crop pulled by mistake lies on the soil, a weed missed still stands
    x.fillStyle = '#6a4a2c'; x.fillRect(0, H * 0.12, W, H * 0.82); const ok = spots(r.n, 18), rows = DATA.weeds.tagRows; let crops = r.crops || 0;
    for (let i = 0; i < 18; i++) { const row = Math.floor(i / 6), col = i % 6, kind = rows[row][col], crop = DATA.weeds.kinds[kind].crop, cx = (col + 0.5) * W / 6, cy = H * (0.28 + row * 0.27), sz = Math.min(W / 6, H * 0.27) * 0.95;
      if (ok[i]) { if (crop) put(x, { ...DATA.weeds.kinds[kind], id: kind }, cx - sz / 2, cy - sz / 2, sz, {}); else { x.fillStyle = '#4a3220'; x.beginPath(); x.ellipse(cx, cy + sz * 0.2, sz * 0.22, sz * 0.1, 0, 0, 7); x.fill(); } }
      else { const asCrop = crops > 0; if (asCrop) crops--; x.save(); x.translate(cx, cy); if (asCrop) x.rotate(1.3); x.translate(-cx, -cy); put(x, { ...DATA.weeds.kinds[asCrop ? 'lettuce' : 'thistle'], id: 'x' }, cx - sz / 2, cy - sz / 2, sz, {}); x.restore(); ring(x, cx, cy, sz * 0.5); } }
    x.fillStyle = '#efe4cc'; x.fillRect(0, 0, W, H * 0.12); }
  if (r.kind === 'doctor') { // the bench after three days: six plants; the two that were ill, and every plant the blight spread to (ringed)
    x.fillStyle = '#8a6440'; x.fillRect(0, H * 0.78, W, H * 0.1); const ill = ['A', 'E'], others = ['B', 'C', 'D', 'F'], spread = new Set(others.slice(0, r.n));
    ['A', 'B', 'C', 'D', 'E', 'F'].forEach((L, i) => { const p = DATA.doctor.plants[L], cx = (i + 0.5) * W / 6, sz = W / 6 * 0.95, sick = ill.includes(L) || spread.has(L);
      x.fillStyle = '#b4583a'; x.beginPath(); x.moveTo(cx - sz * 0.3, H * 0.56); x.lineTo(cx + sz * 0.3, H * 0.56); x.lineTo(cx + sz * 0.22, H * 0.78); x.lineTo(cx - sz * 0.22, H * 0.78); x.fill();
      put(x, sick ? { ...DATA.doctor.plants.A, id: 'b' } : { ...p, colour: p.colour === 'spotted' ? 'green' : p.colour, marks: 'none', id: 'h' }, cx - sz / 2, H * 0.56 - sz, sz, {});
      if (spread.has(L)) ring(x, cx, H * 0.56 - sz / 2, sz * 0.52); }); }
  if (r.kind === 'harvest') { // the row of twelve apples: the right ones in Pip's crate, each wrong one on the grass beside it with a ring
    x.fillStyle = '#7aa04a'; x.fillRect(0, H * 0.5, W, H * 0.5); const ok = spots(r.n, 12), row = DATA.harvest.row; const cx = W * 0.32, cw = W * 0.56, cy = H * 0.5, ch = H * 0.4;
    x.fillStyle = '#b08452'; x.fillRect(cx - cw / 2, cy, cw, ch); x.fillStyle = '#8f6a40'; x.fillRect(cx - cw / 2, cy + ch * 0.5, cw, 3 * u); let a = 0, b = 0;
    row.forEach((t, i) => { const sz = 20 * u; if (ok[i]) { put(x, t, cx - cw / 2 + (a % 6) * cw / 6, cy - sz * 0.7 + Math.floor(a / 6) * sz * 0.7, cw / 6, {}); a++; }
      else { const px = W * 0.66 + (b % 3) * sz * 1.1, py = H * 0.12 + Math.floor(b / 3) * sz * 1.15; put(x, t, px, py, sz, {}); ring(x, px + sz / 2, py + sz / 2, sz * 0.55); b++; } }); }
  return c; }
// the first card of the trade-off: the bench of six plants, with a drop of treatment over each healthy plant that was treated for nothing
// (k of them, ringed). The canvas carries data-n = k
export function wastedPic(k, W, H) { const c = result({ kind: 'doctor', n: 0, outOf: 6 }, W, H), x = c.getContext('2d'); c.dataset.n = k; c.dataset.kind = 'wasted';
  const healthy = [1, 2, 3, 5]; for (let j = 0; j < Math.min(k, healthy.length); j++) { const i = healthy[j], cx = (i + 0.5) * W / 6, sz = W / 6 * 0.95, cy = H * 0.56 - sz * 1.05, r = sz * 0.2;
    x.save(); x.fillStyle = '#4fb3e8'; x.strokeStyle = '#1f2a44'; x.lineWidth = Math.max(1.2, W / 160); x.beginPath(); x.moveTo(cx, cy - r * 1.7); x.bezierCurveTo(cx + r * 1.2, cy - r * 0.2, cx + r, cy + r, cx, cy + r); x.bezierCurveTo(cx - r, cy + r, cx - r * 1.2, cy - r * 0.2, cx, cy - r * 1.7); x.fill(); x.stroke(); x.restore();
    ring(x, cx, H * 0.56 - sz / 2, sz * 0.52); }
  return c; }
export { COLOURS };
