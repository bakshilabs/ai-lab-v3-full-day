// The chalkboard of Frankenstein Builder (BRIEF.md, "Trying it on the chalkboard"): a canvas laid exactly over the slate of the board, on which a chalk
// drawing of the child's invention, with a chalk sausage in it, tries to go up the chalk tower, and then the chalk lines write themselves one at a
// time, each with what was seen first and its mark last. The words of the lines are made by level.js from yard/judge.js; this file only draws.
//
//   chalk(canvas)              gives back { size(w, h), idle(), show(tr), play(tr, { speed }), thumb(tr, w, h) }
//   tr  { wayUp, seat, extras, lifts, fits, onStairs, lines: [{ head, text, mark: 'tick'|'cross'|null }], box }
import { sound } from '../../yard/yard-sound.js';

const INK = 'rgba(242,246,238,0.94)', DIM = 'rgba(242,246,238,0.55)', FAINT = 'rgba(242,246,238,0.22)';
const lerp = (a, b, k) => a + (b - a) * k, ease = (k) => k * k * (3 - 2 * k);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// the tower and its stairs, in the left column (x0..x1, from the ground gy up to the top ty); gives back the places the invention goes past
function tower(x, X0, X1, gy, ty, sc) {
  x.save(); x.strokeStyle = INK; x.lineWidth = 2.2 * sc; x.lineCap = 'round'; x.lineJoin = 'round';
  const w = X1 - X0, tx0 = X0 + w * 0.34, tx1 = X1 - w * 0.02;   // the tower's body; the clear strip of wall is its left half
  x.beginPath(); x.moveTo(X0, gy); x.lineTo(X1, gy); x.stroke();
  x.beginPath(); x.rect(tx0, ty + 14 * sc, tx1 - tx0, gy - ty - 14 * sc); x.stroke();
  // the tank on top, and the loft door with its balcony on the top landing
  x.beginPath(); x.rect(tx0 + 6 * sc, ty, tx1 - tx0 - 12 * sc, 14 * sc); x.stroke();
  const mid = (tx0 + tx1) / 2, doorTop = ty + 22 * sc; x.strokeStyle = DIM; x.beginPath(); x.rect(mid + 4 * sc, doorTop, (tx1 - mid) * 0.55, 26 * sc); x.stroke();
  // bricks, faintly
  x.strokeStyle = FAINT; x.lineWidth = 1.2 * sc; for (let y = gy - 10 * sc; y > ty + 50 * sc; y -= 14 * sc) { x.beginPath(); x.moveTo(tx0 + 3 * sc, y); x.lineTo(tx0 + 14 * sc, y); x.stroke(); }
  // the iron stairs zigzag up the right half of the face
  x.strokeStyle = INK; x.lineWidth = 1.8 * sc; const sx0 = mid, sx1 = tx1 - 3 * sc, land = [gy, lerp(gy, doorTop + 26 * sc, 1 / 3), lerp(gy, doorTop + 26 * sc, 2 / 3), doorTop + 26 * sc];
  const stairPts = [];
  for (let i = 0; i < 3; i++) { const a = land[i], b = land[i + 1], left = i % 2 === 1; const xa = left ? sx1 : sx0, xb = left ? sx0 : sx1; const n = 6;
    x.beginPath(); x.moveTo(xa, a); for (let k = 1; k <= n; k++) { const xx = lerp(xa, xb, k / n), yy = lerp(a, b, k / n); x.lineTo(xx, lerp(a, b, (k - 1) / n)); x.lineTo(xx, yy); } x.stroke();
    stairPts.push([xa, a], [xb, b]); x.beginPath(); x.moveTo(xb, b); x.lineTo(left ? sx1 : sx0, b); x.stroke(); }
  // the old loading beam with its pulley at the top of the clear strip
  x.strokeStyle = INK; x.lineWidth = 2 * sc; const beamY = ty + 18 * sc; x.beginPath(); x.moveTo(tx0, beamY); x.lineTo(X0 + w * 0.12, beamY); x.stroke(); x.beginPath(); x.arc(X0 + w * 0.15, beamY + 6 * sc, 4.5 * sc, 0, 7); x.stroke();
  x.restore();
  return { strip: X0 + w * 0.17, beamX: X0 + w * 0.15, beamY: beamY + 10 * sc, top: doorTop + 26 * sc, gy, stairs: stairPts, sx0, sx1, land };
}

// the chalk sausage: a long oval with an ear, an eye and a tail
function sausage(x, cx, cy, u, rot = 0) { x.save(); x.translate(cx, cy); x.rotate(rot); x.strokeStyle = INK; x.lineWidth = 2 * u / 30; x.lineCap = 'round';
  const L = u * 0.62, R = u * 0.16; x.beginPath(); x.moveTo(-L + R, -R); x.lineTo(L - R, -R); x.arc(L - R, 0, R, -Math.PI / 2, Math.PI / 2); x.lineTo(-L + R, R); x.arc(-L + R, 0, R, Math.PI / 2, Math.PI * 1.5); x.stroke();
  x.beginPath(); x.moveTo(L - R * 1.4, -R * 0.9); x.quadraticCurveTo(L - R * 0.6, -R * 2.0, L - R * 0.1, -R * 0.8); x.stroke();          // an ear
  x.fillStyle = INK; x.beginPath(); x.arc(L - R * 0.55, -R * 0.15, u * 0.025, 0, 7); x.fill();                                        // an eye
  x.beginPath(); x.moveTo(-L, -R * 0.2); x.lineTo(-L - R * 0.9, -R * 1.1); x.stroke();                                                  // a tail
  for (const lx of [-L * 0.55, L * 0.45]) { x.beginPath(); x.moveTo(lx, R); x.lineTo(lx, R * 1.6); x.stroke(); }                      // short legs
  x.restore(); }

// the seat in chalk, its bottom at (cx, by), u is the size; gives back where the sausage sits
function seat(x, id, cx, by, u) { x.save(); x.strokeStyle = INK; x.lineWidth = 2 * u / 30; x.lineJoin = 'round'; x.lineCap = 'round'; let sit = [cx, by - u * 0.22];
  if (id === 'basket') { const w0 = u * 0.62, w1 = u * 0.5, h = u * 0.34; x.beginPath(); x.moveTo(cx - w0, by - h); x.lineTo(cx - w1, by); x.lineTo(cx + w1, by); x.lineTo(cx + w0, by - h); x.stroke();
    x.strokeStyle = DIM; for (let k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(cx + k * u * 0.2 - u * 0.1, by - h); x.lineTo(cx + k * u * 0.2 + u * 0.1, by); x.stroke(); x.beginPath(); x.moveTo(cx + k * u * 0.2 + u * 0.1, by - h); x.lineTo(cx + k * u * 0.2 - u * 0.1, by); x.stroke(); } sit = [cx, by - h * 0.9]; }
  if (id === 'hammock') { x.beginPath(); x.moveTo(cx - u * 0.7, by - u * 0.4); x.quadraticCurveTo(cx, by + u * 0.2, cx + u * 0.7, by - u * 0.4); x.stroke(); x.strokeStyle = DIM; for (const k of [-1, 1]) { x.beginPath(); x.moveTo(cx + k * u * 0.7, by - u * 0.4); x.lineTo(cx + k * u * 0.7, by - u * 0.6); x.stroke(); } sit = [cx, by - u * 0.18]; }
  if (id === 'bucket') { const w0 = u * 0.26, w1 = u * 0.2, h = u * 0.36; x.beginPath(); x.moveTo(cx - w0, by - h); x.lineTo(cx - w1, by); x.lineTo(cx + w1, by); x.lineTo(cx + w0, by - h); x.stroke(); x.beginPath(); x.arc(cx, by - h, w0, Math.PI, 0); x.stroke(); sit = [cx, by - h * 0.95]; }
  if (id === 'pod') { const w = u * 0.62, h = u * 0.36; x.beginPath(); x.rect(cx - w, by - h, w * 2, h); x.stroke(); x.beginPath(); x.moveTo(cx - w - u * 0.05, by - h); x.lineTo(cx, by - h - u * 0.2); x.lineTo(cx + w + u * 0.05, by - h); x.stroke();
    x.beginPath(); x.arc(cx + w - u * 0.17, by - h / 2, u * 0.11, 0, 7); x.stroke(); sit = [cx - u * 0.08, by - h * 0.45]; }
  if (id === 'tub') { const w0 = u * 0.7, w1 = u * 0.6, h = u * 0.36; x.beginPath(); x.ellipse(cx, by - h, w0, u * 0.08, 0, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx - w0, by - h); x.lineTo(cx - w1, by); x.lineTo(cx + w1, by); x.lineTo(cx + w0, by - h); x.stroke();
    x.strokeStyle = DIM; for (let k = -2; k <= 2; k++) { x.beginPath(); x.moveTo(cx + k * u * 0.24, by - h * 0.85); x.lineTo(cx + k * u * 0.21, by - u * 0.04); x.stroke(); } sit = [cx, by - h * 0.85]; }
  x.restore(); return sit; }

// the way up in chalk under or over the seat at (cx, by); strain shakes it; the hoist's rope runs up to the beam
function way(x, id, cx, by, u, T, t) { x.save(); x.strokeStyle = INK; x.lineWidth = 2 * u / 30; x.lineCap = 'round'; x.lineJoin = 'round';
  if (id === 'balloons') { const top = by - u * 1.3; const spots = [[0, -0.15], [-0.32, 0], [0.32, 0.02], [-0.16, -0.38], [0.18, -0.36], [0, 0.12]];
    for (const [dx, dy] of spots) { const bx = cx + dx * u, byy = top + dy * u; x.beginPath(); x.ellipse(bx, byy, u * 0.17, u * 0.2, 0, 0, 7); x.stroke(); x.strokeStyle = DIM; x.beginPath(); x.moveTo(bx, byy + u * 0.2); x.lineTo(cx, by - u * 0.42); x.stroke(); x.strokeStyle = INK; } }
  if (id === 'rockets') { for (const k of [-1, 1]) { const rx = cx + k * u * 0.78, ry = by - u * 0.1; x.beginPath(); x.rect(rx - u * 0.1, ry - u * 0.62, u * 0.2, u * 0.62); x.stroke(); x.beginPath(); x.moveTo(rx - u * 0.1, ry - u * 0.62); x.lineTo(rx, ry - u * 0.86); x.lineTo(rx + u * 0.1, ry - u * 0.62); x.stroke();
      x.strokeStyle = DIM; x.beginPath(); x.moveTo(rx - u * 0.07, ry); x.lineTo(rx, ry + u * 0.22 + Math.sin(t * 30) * u * 0.05); x.lineTo(rx + u * 0.07, ry); x.stroke(); x.strokeStyle = INK; } }
  if (id === 'spring') { const n = 7, h = u * 0.6, y0 = by + h; x.beginPath(); x.moveTo(cx - u * 0.3, y0); for (let k = 0; k <= n; k++) x.lineTo(cx + (k % 2 ? u * 0.3 : -u * 0.3), y0 - h * k / n); x.stroke(); x.beginPath(); x.moveTo(cx - u * 0.5, y0); x.lineTo(cx + u * 0.5, y0); x.stroke(); }
  if (id === 'crawler') { const w = u * 0.7, y0 = by + u * 0.05; x.beginPath(); x.roundRect(cx - w, y0, w * 2, u * 0.26, u * 0.13); x.stroke(); for (let k = -2; k <= 2; k++) { x.beginPath(); x.arc(cx + k * w * 0.4, y0 + u * 0.13, u * 0.06, 0, 7); x.stroke(); } }
  if (id === 'carpet') { const w = u * 0.8, y0 = by + u * 0.06; x.beginPath(); x.moveTo(cx - w, y0 + u * 0.1); for (let k = 0; k <= 8; k++) x.lineTo(cx - w + k * w / 4, y0 + (k % 2 ? 0 : u * 0.1)); x.stroke(); }
  if (id === 'hoist' && T) { x.beginPath(); x.moveTo(cx, by - u * 0.55); x.lineTo(T.beamX, T.beamY); x.stroke(); x.strokeStyle = DIM; for (const k of [-1, 1]) { x.beginPath(); x.moveTo(cx + k * u * 0.5, by - u * 0.3); x.lineTo(cx, by - u * 0.55); x.stroke(); } }
  x.restore(); }

// one complete picture of a try at progress p: rise (0 to 1 of the way up), lines (how many are written, with a fraction for the one being written)
function draw(x, W, H, tr, p) {
  const sc = H / 276; x.clearRect(0, 0, W, H); x.font = `800 ${15 * sc}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  // PROUD-PLAN Part 3 item D: the writer's question headings make each line longer, so the chalk tower's column is narrower (0.36 -> 0.30 of the
  // board) and the words have more room; the box "Not tested yet" was cut by the board's foot otherwise
  const colW = W * 0.30, T = tower(x, 10 * sc, colW, H - 14 * sc, 12 * sc, sc);
  // the invention: it goes up beside the stairs in the clear strip, or up the stairs themselves; it rises to the top, or strains and stays down
  const u = 34 * sc, onStairs = tr.onStairs;
  const top = T.top, gy = T.gy - (tr.wayUp === 'spring' ? u * 0.62 : tr.wayUp === 'crawler' || tr.wayUp === 'carpet' ? u * 0.34 : 2 * sc);
  let k = p.rise; if (!tr.lifts) k = Math.min(0.06, k) * (1 + Math.sin(p.t * 40) * 0.5);
  let cx, by; if (onStairs) { const s0 = T.stairs[0], s1 = T.stairs[5] || T.stairs[T.stairs.length - 1]; cx = lerp(T.sx0 - u * 0.2, (T.sx0 + T.sx1) / 2, k); by = lerp(gy, top - 4 * sc, k); }
  else { cx = T.strip + 4 * sc; by = lerp(gy, top + 8 * sc, ease(k)); }
  const shake = !tr.lifts && p.rise > 0 && p.rise < 1 ? Math.sin(p.t * 50) * 1.5 * sc : 0;
  way(x, tr.wayUp, cx + shake, by, u, T, p.t);
  const sit = seat(x, tr.seat, cx + shake, by, u);
  // the sausage: in the seat, or hanging out of the bucket and tipping out, or rolling off when there is no seat
  if (tr.fits) sausage(x, sit[0] + shake, sit[1] - u * 0.06, u * 0.82);
  else { const fall = Math.min(1, p.rise * 3); const fx = lerp(sit[0], sit[0] + u * 0.9, fall), fy = lerp(sit[1] - u * 0.06, T.gy - u * 0.1, ease(fall)); sausage(x, fx, fy, u * 0.82, tr.seat === 'bucket' ? lerp(-1.2, 0.2, fall) : fall * 1.6); }
  // the lines, written one at a time in the right column; evidence first, the mark last
  const lx = colW + 16 * sc, lw = W - lx - 12 * sc; let y = 22 * sc; const lh = 18 * sc;
  const all = [...tr.lines.map((l) => ({ ...l })), { box: true, text: tr.box }];
  all.forEach((l, i) => { const shown = Math.max(0, Math.min(1, p.lines - i)); if (shown <= 0) return;
    if (l.box) { y += 4 * sc; const words = wrap(x, l.text, lw - 14 * sc); const h = words.length * lh + 10 * sc; x.save(); x.globalAlpha = shown; x.strokeStyle = DIM; x.lineWidth = 1.6 * sc; x.setLineDash([5 * sc, 4 * sc]); x.strokeRect(lx, y - 13 * sc, lw, h); x.restore();
      x.fillStyle = INK; type(x, words, lx + 7 * sc, y + 2 * sc, lh, shown); y += h + 4 * sc; return; }
    const words = wrap(x, (l.head ? `${l.head} ` : '') + l.text, lw - 30 * sc); x.fillStyle = INK; const done = type(x, words, lx, y, lh, shown);
    if (l.mark && shown >= 1) mark(x, l.mark, lx + lw - 13 * sc, y + (words.length - 1) * lh - 5 * sc, 9 * sc);
    y += words.length * lh + 6 * sc; });
}
function wrap(x, text, w) { const out = []; let line = ''; for (const wd of text.split(' ')) { const t = line ? `${line} ${wd}` : wd; if (x.measureText(t).width > w && line) { out.push(line); line = wd; } else line = t; } if (line) out.push(line); return out; }
function type(x, lines, lx, y, lh, k) { const total = lines.reduce((a, l) => a + l.length, 0); let left = Math.round(total * k); lines.forEach((l, i) => { if (left <= 0) return; x.fillText(l.slice(0, left), lx, y + i * lh); left -= l.length; }); return left >= 0; }
// a tick and a cross have different shapes
function mark(x, kind, cx, cy, r) { x.save(); x.strokeStyle = INK; x.lineWidth = r * 0.42; x.lineCap = 'round'; x.beginPath();
  if (kind === 'tick') { x.moveTo(cx - r, cy); x.lineTo(cx - r * 0.25, cy + r * 0.8); x.lineTo(cx + r, cy - r * 0.9); }
  else { x.moveTo(cx - r * 0.8, cy - r * 0.8); x.lineTo(cx + r * 0.8, cy + r * 0.8); x.moveTo(cx + r * 0.8, cy - r * 0.8); x.lineTo(cx - r * 0.8, cy + r * 0.8); }
  x.stroke(); x.restore(); }

export function chalk(canvas) {
  const x = canvas.getContext('2d'); let W = 10, H = 10, dpr = 1, cur = null, playing = 0;
  const size = (w, h) => { dpr = Math.min(2, window.devicePixelRatio || 1); if (Math.abs(w - W) < 0.5 && Math.abs(h - H) < 0.5 && canvas.width === Math.round(w * dpr)) return; W = w; H = h; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); canvas.style.width = `${w}px`; canvas.style.height = `${h}px`; redraw(); };
  let state = { rise: 0, lines: 0, t: 0 };
  function redraw() { x.setTransform(dpr, 0, 0, dpr, 0, 0); if (!cur) { x.clearRect(0, 0, W, H); tower(x, 10 * H / 276, W * 0.36, H - 14 * H / 276, 12 * H / 276, H / 276); return; } draw(x, W, H, cur, state); }
  // nothing tried yet: the tower alone
  const idle = () => { playing++; cur = null; redraw(); };
  const show = (tr) => { playing++; cur = tr; state = { rise: 1, lines: 99, t: 0 }; redraw(); };
  // the chalk invention tries the tower (about 2.4 seconds at speed 1), then the lines write themselves (about 2.6 seconds), with a squeak for each
  async function play(tr, o = {}) { const me = ++playing, sp = o.speed || 1; cur = tr; state = { rise: 0, lines: 0, t: 0 };
    const t0 = performance.now(); const riseMs = 2300 / sp;
    sound(tr.lifts ? 'hoist' : 'bonk', { gain: 0.3 });
    while (performance.now() - t0 < riseMs) { if (me !== playing) return; state.t = (performance.now() - t0) / 1000; state.rise = (performance.now() - t0) / riseMs; redraw(); await frame(); }
    state.rise = 1; redraw(); if (tr.lifts && tr.fits) sound('pop', { gain: 0.3 });
    const n = tr.lines.length + 1, each = 2500 / sp / n;
    for (let i = 0; i < n; i++) { sound('tick', { gain: 0.9 }); squeak(); const s0 = performance.now(); while (performance.now() - s0 < each) { if (me !== playing) return; state.lines = i + (performance.now() - s0) / each; state.t = (performance.now() - t0) / 1000; redraw(); await frame(); } state.lines = i + 1; redraw(); }
    state.lines = 99; redraw(); }
  // a small picture of a try, for its tab on the rail
  function thumb(tr, w, h) { const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2; const y = c.getContext('2d'); y.fillStyle = '#2d3a35'; y.fillRect(0, 0, c.width, c.height);
    y.save(); const big = document.createElement('canvas'); big.width = 336 * 2; big.height = 276 * 2; const bx = big.getContext('2d'); bx.scale(2, 2); draw(bx, 336, 276, tr, { rise: 1, lines: 0, t: 0 });
    y.drawImage(big, 0, 0, 336 * 2 * 0.36 + 20, 276 * 2, 0, 0, c.width * 0.62, c.height); y.restore();
    // the marks of the try, small, to its right
    const marks = tr.lines.filter((l) => l.mark).map((l) => l.mark); marks.forEach((m, i) => mark(y, m, c.width * 0.8, c.height * (0.22 + i * 0.26), c.height * 0.08));
    return c.toDataURL('image/png'); }
  return { size, idle, show, play, thumb, get busy() { return false; } };
}
const frame = () => new Promise((r) => requestAnimationFrame(r));
// the squeak of chalk for each line
function squeak() { sound('whirr', { gain: 0.25 }); }
export { draw as drawTry };
