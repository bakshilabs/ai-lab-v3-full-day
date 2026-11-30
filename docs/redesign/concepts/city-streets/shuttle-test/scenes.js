// Posed still pictures for the six wireframe screens of the shuttle test (City Streets). scenes.html?s=N shows the scene for screen N.
// There is no game logic here. The place is built with the shared kit's blocks, stage and lighting, which are not changed.
// The place is the test hall of the EcoShuttle depot: one painted test lane, a stop line with soft flags, numbered stripes before and
// after the line, a padded safety bar, and only a dummy or a wooden cut-out beyond the bar. The few words in the scene are placeholders.
import { THREE, B, blk, hash, group, fig, place, frame, texBox, tileMat, FAMILY, familyGroup, soft } from '../../level-kit/blocks.js';
import { newScene, setScene, start, hot, glowMarks } from '../../level-kit/stage.js';

const N = Math.max(1, Math.min(6, +new URLSearchParams(location.search).get('s') || 1));
const INK = '#1f2a44', PAPER = '#fffaf0', GREEN = '#2e9b5a', CREAM = '#fdf3dc', ORANGE = '#f47b20';

// ---- small painted pictures ------------------------------------------------------------------------------------------------------------
// pic() gives an unlit material painted by draw(ctx, w, h); panel() hangs it on a flat board. turn is the way the board faces (0 faces +z)
const pic = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.lineCap = x.lineJoin = 'round'; draw(x, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return new THREE.MeshBasicMaterial({ map: t }); };
const panel = (g, x, y, z, w, h, mat, turn = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.rotation.y = turn; g.add(m); return m; };
// simple pictures of the situations, each drawn inside a square of side u whose top left corner is at (a, b)
const P = {
  sun(x, a, b, u) { x.beginPath(); x.arc(a + u / 2, b + u / 2, u * 0.2, 0, 7); x.stroke(); for (let i = 0; i < 8; i++) { const q = i * Math.PI / 4; x.beginPath(); x.moveTo(a + u / 2 + Math.cos(q) * u * 0.29, b + u / 2 + Math.sin(q) * u * 0.29); x.lineTo(a + u / 2 + Math.cos(q) * u * 0.4, b + u / 2 + Math.sin(q) * u * 0.4); x.stroke(); } },
  rain(x, a, b, u) { x.beginPath(); x.arc(a + u * 0.36, b + u * 0.36, u * 0.15, Math.PI * 0.5, Math.PI * 1.5); x.arc(a + u * 0.52, b + u * 0.3, u * 0.17, Math.PI, 0); x.arc(a + u * 0.68, b + u * 0.38, u * 0.13, Math.PI * 1.5, Math.PI * 0.5); x.closePath(); x.stroke(); for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(a + u * (0.36 + i * 0.16), b + u * 0.62); x.lineTo(a + u * (0.3 + i * 0.16), b + u * 0.84); x.stroke(); } },
  cone(x, a, b, u) { x.beginPath(); x.moveTo(a + u * 0.5, b + u * 0.14); x.lineTo(a + u * 0.72, b + u * 0.78); x.lineTo(a + u * 0.28, b + u * 0.78); x.closePath(); x.stroke(); x.beginPath(); x.moveTo(a + u * 0.16, b + u * 0.82); x.lineTo(a + u * 0.84, b + u * 0.82); x.moveTo(a + u * 0.4, b + u * 0.46); x.lineTo(a + u * 0.6, b + u * 0.46); x.stroke(); },
  bike(x, a, b, u) { for (const k of [0.26, 0.74]) { x.beginPath(); x.arc(a + u * k, b + u * 0.68, u * 0.16, 0, 7); x.stroke(); } x.beginPath(); x.moveTo(a + u * 0.26, b + u * 0.68); x.lineTo(a + u * 0.44, b + u * 0.44); x.lineTo(a + u * 0.66, b + u * 0.44); x.lineTo(a + u * 0.74, b + u * 0.68); x.moveTo(a + u * 0.44, b + u * 0.44); x.lineTo(a + u * 0.52, b + u * 0.68); x.stroke(); x.beginPath(); x.arc(a + u * 0.5, b + u * 0.2, u * 0.09, 0, 7); x.stroke(); x.beginPath(); x.moveTo(a + u * 0.48, b + u * 0.3); x.lineTo(a + u * 0.44, b + u * 0.44); x.stroke(); },
  dog(x, a, b, u) { x.beginPath(); x.roundRect(a + u * 0.2, b + u * 0.42, u * 0.5, u * 0.22, u * 0.08); x.stroke(); x.beginPath(); x.roundRect(a + u * 0.62, b + u * 0.24, u * 0.24, u * 0.22, u * 0.06); x.stroke(); x.beginPath(); for (const k of [0.27, 0.62]) { x.moveTo(a + u * k, b + u * 0.64); x.lineTo(a + u * k, b + u * 0.84); } x.moveTo(a + u * 0.2, b + u * 0.46); x.lineTo(a + u * 0.1, b + u * 0.3); x.stroke(); },
  cross(x, a, b, u) { for (const [k, r, t] of [[0.34, 0.11, 0.36], [0.68, 0.08, 0.5]]) { x.beginPath(); x.arc(a + u * k, b + u * (t - r - 0.03), u * r, 0, 7); x.stroke(); x.beginPath(); x.roundRect(a + u * (k - r), b + u * t, u * r * 2, u * (0.84 - t), u * 0.05); x.stroke(); } },
  moon(x, a, b, u) { x.beginPath(); x.arc(a + u * 0.5, b + u * 0.5, u * 0.3, Math.PI * 0.35, Math.PI * 1.65); x.arc(a + u * 0.68, b + u * 0.5, u * 0.27, Math.PI * 1.42, Math.PI * 0.58, true); x.closePath(); x.stroke(); },
  walker(x, a, b, u) { x.beginPath(); x.arc(a + u * 0.5, b + u * 0.24, u * 0.12, 0, 7); x.stroke(); x.beginPath(); x.roundRect(a + u * 0.37, b + u * 0.4, u * 0.26, u * 0.46, u * 0.07); x.stroke(); },
  road(x, a, b, u) { x.beginPath(); x.moveTo(a + u * 0.12, b + u * 0.3); x.lineTo(a + u * 0.88, b + u * 0.3); x.moveTo(a + u * 0.12, b + u * 0.74); x.lineTo(a + u * 0.88, b + u * 0.74); x.stroke(); x.setLineDash([u * 0.12, u * 0.1]); x.beginPath(); x.moveTo(a + u * 0.16, b + u * 0.52); x.lineTo(a + u * 0.88, b + u * 0.52); x.stroke(); x.setLineDash([]); },
  fog(x, a, b, u) { for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(a + u * (0.18 + (i % 2) * 0.08), b + u * (0.26 + i * 0.17)); x.lineTo(a + u * (0.74 + (i % 2) * 0.08), b + u * (0.26 + i * 0.17)); x.stroke(); } },
  snow(x, a, b, u) { for (let i = 0; i < 3; i++) { const q = i * Math.PI / 3; x.beginPath(); x.moveTo(a + u / 2 - Math.cos(q) * u * 0.34, b + u / 2 - Math.sin(q) * u * 0.34); x.lineTo(a + u / 2 + Math.cos(q) * u * 0.34, b + u / 2 + Math.sin(q) * u * 0.34); x.stroke(); } },
  ice(x, a, b, u) { x.beginPath(); x.moveTo(a + u * 0.5, b + u * 0.12); x.lineTo(a + u * 0.84, b + u * 0.5); x.lineTo(a + u * 0.5, b + u * 0.88); x.lineTo(a + u * 0.16, b + u * 0.5); x.closePath(); x.moveTo(a + u * 0.5, b + u * 0.12); x.lineTo(a + u * 0.5, b + u * 0.88); x.stroke(); },
};
const tick = (x, cx, cy, r, col = '#fff') => { x.strokeStyle = col; x.lineWidth = r * 0.42; x.beginPath(); x.moveTo(cx - r, cy); x.lineTo(cx - r * 0.3, cy + r * 0.7); x.lineTo(cx + r, cy - r * 0.7); x.stroke(); };
const cross = (x, cx, cy, r, col = '#fff') => { x.strokeStyle = col; x.lineWidth = r * 0.42; x.beginPath(); x.moveTo(cx - r * 0.8, cy - r * 0.8); x.lineTo(cx + r * 0.8, cy + r * 0.8); x.moveTo(cx + r * 0.8, cy - r * 0.8); x.lineTo(cx - r * 0.8, cy + r * 0.8); x.stroke(); };
// one tile of the test board. what is one picture or two (a mixed test); mark is 't' (passed, a tick), 'x' (not passed, a cross) or '?' (still covered)
const tileMatOf = (what, mark) => pic(192, 256, (x, w, h) => { const two = Array.isArray(what);
  if (mark === '?') { x.fillStyle = '#8f99ab'; x.fillRect(0, 0, w, h); x.fillStyle = '#7b8598'; for (let i = -4; i < 8; i++) { x.beginPath(); x.moveTo(i * 40, 0); x.lineTo(i * 40 + 18, 0); x.lineTo(i * 40 + 18 + h * 0.6, h); x.lineTo(i * 40 + h * 0.6, h); x.fill(); } x.fillStyle = '#fff'; x.font = '900 150px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', w / 2, h / 2 + 8); }
  else { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.strokeStyle = INK; x.lineWidth = two ? 9 : 11; if (two) { P[what[0]](x, 2, 34, 100); P[what[1]](x, 92, 34, 100); } else P[what](x, 20, 6, 152); x.fillStyle = mark === 't' ? GREEN : '#c8352b'; x.fillRect(0, 164, w, 92); (mark === 't' ? tick : cross)(x, w / 2, 210, 30); }
  x.strokeStyle = INK; x.lineWidth = 12; x.strokeRect(0, 0, w, h); });
// the screen on the shuttle's front: outlines of what it noticed, a question mark, or nothing at all
const screenMat = (seen) => pic(384, 216, (x, w, h) => { x.fillStyle = '#0d1a33'; x.fillRect(0, 0, w, h); x.strokeStyle = '#27406e'; x.lineWidth = 2; for (let i = 1; i < 8; i++) { x.beginPath(); x.moveTo(i * 48, 0); x.lineTo(i * 48, h); x.stroke(); } for (let j = 1; j < 5; j++) { x.beginPath(); x.moveTo(0, j * 43); x.lineTo(w, j * 43); x.stroke(); }
  x.strokeStyle = '#8dfcff'; x.fillStyle = '#8dfcff'; x.lineWidth = 13;
  if (seen === 'none') { x.setLineDash([26, 22]); x.strokeStyle = '#5d79ad'; x.lineWidth = 9; x.strokeRect(92, 34, 200, 148); x.setLineDash([]); }
  else if (seen === '?') { x.font = '900 190px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', w / 2, h / 2 + 10); }
  else { if (seen === 'faint') { x.setLineDash([16, 16]); x.strokeStyle = '#5fb4c9'; } const list = seen === 'faint' ? ['walker'] : seen, u = 190, a0 = (w - list.length * u * 0.62) / 2 - u * 0.19; list.forEach((k, i) => P[k](x, a0 + i * u * 0.62, 12, u)); x.setLineDash([]); }
  x.strokeStyle = '#8dfcff'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6); });
const textMat = (t, w, h, o = {}) => pic(w, h, (x) => { x.fillStyle = o.bg || PAPER; x.fillRect(0, 0, w, h); x.fillStyle = o.ink || INK; x.font = `900 ${o.size || h * 0.6}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2 + (o.dy || 4)); if (o.edge !== false) { x.strokeStyle = o.ink || INK; x.lineWidth = o.edge || 10; x.strokeRect(0, 0, w, h); } });

// ---- the things in the hall ---------------------------------------------------------------------------------------------------------------
// The EcoShuttle. Its nose is at x = +2.3 before it is moved. seen is what its front screen shows; riders puts the family inside
function shuttle(g, noseX, seen, o = {}) { const s = group(g, noseX - 2.3, 0, 0);
  for (const a of [-1.45, 1.45]) for (const c of [-1, 1]) { B(s, a, c * 0.98, 0.86, 0.3, 0, 0.86, '#232c3f'); B(s, a, c * 1.1, 0.4, 0.1, 0.23, 0.4, '#dfe6ee', { shadow: false }); }
  B(s, 0, 0, 4.6, 2.2, 0.3, 1.05, GREEN); B(s, 0, 0, 4.66, 2.26, 0.3, 0.16, '#1e7a45'); B(s, 0, 0, 4.64, 2.24, 1.2, 0.15, CREAM);
  for (const a of [-2.18, -0.75, 0.75]) for (const c of [-1, 1]) B(s, a, c * 1.0, 0.22, 0.2, 1.35, 1.2, CREAM);   // the posts between the windows
  B(s, -2.2, 0, 0.2, 2.2, 1.35, 1.2, CREAM);
  for (const c of [-1, 1]) B(s, -0.15, c * 1.04, 4.0, 0.06, 1.38, 1.1, '#9fdcf2', { op: 0.3, tex: 'pane' });
  B(s, 0, 0, 4.7, 2.3, 2.55, 0.16, GREEN); B(s, -0.3, 0, 3.2, 1.6, 2.71, 0.1, '#274a7a');   // the roof with its solar panel
  B(s, 1.7, 0, 0.5, 0.5, 2.71, 0.22, '#e8edf2'); B(s, 1.7, 0, 0.3, 0.3, 2.93, 0.12, INK); blk(s, 1.86, 0, 0.06, 0.22, 2.95, 0.07, '#8dfcff', { shadow: false, mat: new THREE.MeshBasicMaterial({ color: hot('#8dfcff', 2.4) }) });   // the sensor on the roof
  B(s, 1.75, 0, 1.1, 2.2, 1.35, 1.2, INK); panel(s, 2.31, 1.95, 0, 1.92, 1.08, screenMat(seen), Math.PI / 2);   // the screen on its front
  B(s, 2.32, 0, 0.14, 2.3, 0.34, 0.2, CREAM); for (const c of [-1, 1]) blk(s, 2.31, c * 0.72, 0.06, 0.42, 0.72, 0.3, '#fff3c4', { shadow: false, mat: new THREE.MeshBasicMaterial({ color: hot('#fff1b8', o.dark ? 2.1 : 1.5) }) });
  blk(s, 2.31, 0, 0.05, 0.5, 0.78, 0.12, INK, { shadow: false });
  if (o.dark) { const len = o.beam || 1, beam = new THREE.Mesh(new THREE.BoxGeometry(len, 0.8, 2.1), soft('#fff0b0', 0.1)); beam.position.set(2.4 + len / 2, 0.6, 0); s.add(beam); const lamp = new THREE.PointLight('#fff0c0', 5, 10, 1.4); lamp.position.set(3.6, 1.1, 0); s.add(lamp); }
  if (o.riders) { B(s, 0, 0, 3.6, 1.8, 1.0, 0.3, '#3c5a86'); [[0.2, FAMILY[0], 0.5], [-0.75, FAMILY[1], -0.5], [-1.35, FAMILY[2], 0.45]].forEach(([a, f, c]) => fig(s, a, 0.95, c, { ...f, k: f.k * 0.9, sit: true, turn: Math.PI / 2 - 0.5, arms: a > 0 ? ['up', 'down'] : ['down', 'down'] })); }
  if (o.plate) { B(s, 0, 1.14, 1.96, 0.06, 0.3, 1.1, '#ffdf3d'); panel(s, 0, 0.85, 1.18, 1.84, 1.02, plateMat(true)); }
  return s; }
// a soft flag on the stop line; flat lays it down, pushed over along the lane
function flag(g, z, flat) { const f = group(g, 0, 0.05, z); B(f, 0, 0, 0.34, 0.34, 0, 0.07, '#39445c'); const up = group(f, 0, 0.05, 0); B(up, 0, 0, 0.09, 0.09, 0, 1.3, '#f4f1e6'); B(up, 0, 0.3, 0.07, 0.6, 0.84, 0.46, ORANGE); B(up, 0, 0.3, 0.075, 0.2, 0.84, 0.46, '#ffffff'); if (flat) { up.rotation.z = -Math.PI / 2 + 0.05; up.position.x = 0.12; f.rotation.y = -0.55 * z / 1.95; } return f; }
// the padded safety bar, up or down in its slot in the floor
function bar(g, up) { B(g, 4.2, 0, 0.7, 5.0, 0, 0.05, '#2a3348'); if (!up) return; for (let i = 0; i < 8; i++) B(g, 4.2, -2.1 + i * 0.6, 0.46, 0.6, 0.05, 0.95, i % 2 ? '#1f2a44' : '#ffcf2e'); B(g, 4.2, 0, 0.56, 4.9, 1.0, 0.12, '#ffcf2e'); }
// the walker dummy: plain foam blocks with no face, on a stand
function dummy(g, x, glow) { const d = group(g, x, 0, 0); B(d, 0, 0, 1.0, 1.0, 0, 0.08, '#39445c'); B(d, -0.2, 0, 0.08, 0.08, 0.08, 1.2, '#9aa3b2');
  for (const c of [-1, 1]) B(d, 0, c * 0.16, 0.26, 0.22, 0.08, 0.7, '#f4f1e6'); B(d, 0, 0, 0.36, 0.62, 0.78, 0.66, ORANGE); B(d, 0, 0, 0.4, 0.4, 1.48, 0.4, '#f4f1e6');
  for (const c of [-1, 1]) B(d, 0, c * 0.4, 0.2, 0.16, 0.86, 0.56, '#f4f1e6');
  const band = new THREE.MeshBasicMaterial({ color: hot('#fff27a', glow ? 2.6 : 1.1) }); blk(d, 0, 0, 0.38, 0.64, 1.02, 0.1, '#fff27a', { shadow: false, mat: band }); blk(d, 0, 0, 0.42, 0.42, 1.6, 0.07, '#fff27a', { shadow: false, mat: band }); return d; }
// the wooden cut-out of a dog on its trolley: flat plywood, seen side-on from the lane
function dogCut(g, x) { const d = group(g, x, 0, 0); d.rotation.y = -0.5; const W = '#d9a35c', D = '#8a5a2e';
  B(d, 0, 0, 0.5, 1.7, 0.12, 0.1, '#39445c'); for (const c of [-0.6, 0.6]) B(d, 0, c, 0.6, 0.18, 0, 0.18, '#232c3f'); B(d, -0.2, 0, 0.08, 0.08, 0.2, 0.7, '#9aa3b2');
  for (const c of [-0.5, -0.32, 0.3, 0.48]) B(d, 0, c, 0.09, 0.16, 0.22, 0.5, W); B(d, 0, 0, 0.09, 1.3, 0.66, 0.52, W); B(d, 0, 0.72, 0.09, 0.5, 0.96, 0.46, W); B(d, 0, 0.6, 0.1, 0.16, 1.36, 0.2, D); B(d, 0, 1.0, 0.1, 0.12, 1.02, 0.12, D); B(d, 0, -0.72, 0.09, 0.14, 0.94, 0.4, W); B(d, 0.01, -0.2, 0.1, 0.4, 0.84, 0.26, D);
  blk(d, -0.06, 0.82, 0.03, 0.09, 1.2, 0.09, INK, { shadow: false, mat: new THREE.MeshBasicMaterial({ color: INK }) }); return d; }
function cone(g, x, z) { const c = group(g, x, 0.03, z); B(c, 0, 0, 0.56, 0.56, 0, 0.07, '#232c3f'); B(c, 0, 0, 0.4, 0.4, 0.07, 0.24, ORANGE); B(c, 0, 0, 0.3, 0.3, 0.31, 0.2, '#ffffff'); B(c, 0, 0, 0.2, 0.2, 0.51, 0.2, ORANGE); B(c, 0, 0, 0.1, 0.1, 0.71, 0.12, ORANGE); return c; }
function crateBox(g, x, y, z, w = 1) { B(g, x, z, w, w, y, w * 0.9, '#c79356', { tex: 'board' }); B(g, x, z, w + 0.06, w + 0.06, y, 0.1, '#8a5a2e'); B(g, x, z, w + 0.06, w + 0.06, y + w * 0.8, 0.1, '#8a5a2e'); }
// the plate that lists what was tested: nine situations with a tick, and three that were not tested, each with a question mark
function plateMat(small) { return pic(640, 356, (x, w, h) => { x.fillStyle = PAPER; x.fillRect(0, 0, w, h); x.strokeStyle = INK; x.lineWidth = 14; x.strokeRect(0, 0, w, h); x.fillStyle = INK; x.font = '900 40px sans-serif'; x.textBaseline = 'middle'; x.fillText('Passed 9 tests', 26, 40);
  const nine = ['sun', 'rain', 'cone', 'bike', 'dog', 'cross', 'moon', ['dog', 'moon'], ['bike', 'rain']];
  nine.forEach((k, i) => { const a = 22 + i * 67, b = 70; x.strokeStyle = INK; x.lineWidth = 5; x.strokeRect(a, b, 60, 96); x.lineWidth = Array.isArray(k) ? 3.5 : 4.5; if (Array.isArray(k)) { P[k[0]](x, a, b + 12, 34); P[k[1]](x, a + 27, b + 12, 34); } else P[k](x, a + 4, b + 2, 52); x.fillStyle = GREEN; x.fillRect(a + 2, b + 58, 56, 36); tick(x, a + 30, b + 76, 12); });
  x.fillStyle = INK; x.fillText('Not tested yet', 26, 208); ['fog', 'snow', 'ice'].forEach((k, i) => { const a = 22 + i * 67, b = 238; x.setLineDash([9, 7]); x.strokeStyle = INK; x.lineWidth = 5; x.strokeRect(a, b, 60, 96); x.setLineDash([]); x.lineWidth = 4.5; P[k](x, a + 4, b + 2, 52); x.fillStyle = '#8f99ab'; x.fillRect(a + 2, b + 58, 56, 36); x.fillStyle = '#fff'; x.font = '900 32px sans-serif'; x.textAlign = 'center'; x.fillText('?', a + 30, b + 78); x.textAlign = 'left'; x.font = '900 40px sans-serif'; }); }); }

// The hall. o: dark (the shutters are closed), tiles (the board, a list of [picture, mark]), mine (which tile is the child's own),
// flat (the flags are knocked flat), barUp, shutMark (a yellow frame on the shutters), noBoard, people ('family', 'engineer' or 'none')
function hall(o = {}) {
  const s = newScene(26, { sun: [-9, 30, 15], tx: -4, haze: 0.0075, sunColour: o.dark ? '#aebfff' : '#ffdfae', sunPower: o.dark ? 0.5 : 3.1, lightPower: o.dark ? 0.8 : 1.25, skyLight: o.dark ? '#b6c4ff' : '#e9efff', groundLight: o.dark ? '#5a6490' : '#e6c898',
    skies: o.dark ? [['#1b2550', '#27346b', '#33407a'], ['#1b2550', '#27346b', '#33407a'], ['#1b2550', '#27346b', '#33407a']] : [['#f3e2c0', '#f6e7c9', '#f8ecd2'], ['#f3e2c0', '#f6e7c9', '#f8ecd2'], ['#f3e2c0', '#f6e7c9', '#f8ecd2']] }), g = s.g;
  Object.assign(s, { still: true, minAspect: 1.6, bloom: o.dark ? 0.75 : 0.5, ao: 0.9 });
  texBox(g, -8, 2, 90, 44, -0.5, 0.5, tileMat('pave', '#dccfb6'), 3.2, 3.2);                                   // the floor of the hall
  B(g, -14, 0, 62, 4.6, 0, 0.03, '#4a5670'); for (const c of [-1, 1]) B(g, -14, c * 2.3, 62, 0.16, 0, 0.045, '#f6f1e2');   // the test lane
  for (let a = -44; a < -5; a += 3) B(g, a, 0, 1.4, 0.14, 0, 0.045, '#f6f1e2');
  if (!o.noLine) {
  B(g, 0, 0, 0.5, 4.6, 0, 0.055, '#ffffff');                                                                      // the stop line
  for (const a of [-4, -3, -2, -1]) B(g, a, 0, 0.13, 4.6, 0, 0.05, '#f6f1e2');
  for (const a of [1, 2, 3]) { B(g, a, 0, 0.13, 4.6, 0, 0.05, '#ffcf2e'); for (let k = 0; k < 6; k++) B(g, a, -2 + k * 0.8, 0.14, 0.3, 0, 0.052, INK); }
  // a number painted on the floor beside each stripe, so that "two stripes before" and "three stripes past" can be counted. Past the line the numbers are on dark squares with a dashed edge
  for (const a of [-4, -3, -2, -1, 1, 2, 3]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.5), pic(96, 160, (x) => { x.fillStyle = a < 0 ? PAPER : INK; x.fillRect(0, 0, 96, 160); x.strokeStyle = a < 0 ? INK : '#ffcf2e'; x.lineWidth = 9; if (a > 0) x.setLineDash([14, 9]); x.strokeRect(5, 5, 86, 150); x.fillStyle = a < 0 ? INK : '#ffcf2e'; x.font = '900 150px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.save(); x.translate(48, 84); x.scale(0.62, 1); x.fillText(String(Math.abs(a)), 0, 0); x.restore(); })); m.rotation.x = -Math.PI / 2; m.position.set(a, 0.06, 3.3); g.add(m); }
  for (const c of [-1.95, -1.17, -0.39, 0.39, 1.17, 1.95]) flag(g, c, o.flat);
  bar(g, o.barUp); }
  // the back wall, with boards along its foot, tall windows up the lane, and their shutters
  B(g, -12, -8, 80, 1, 0, 11, '#ecdcbc'); texBox(g, -12, -7.46, 80, 0.1, 0, 1.3, tileMat('board', '#c59a63'), 2.4, 1.3); B(g, -12, -7.42, 80, 0.16, 1.3, 0.14, '#9b7242');
  for (const a of [-40, -32, -24, -16, 8, 16]) B(g, a, -7.3, 0.6, 0.5, 0, 11, '#d9c49c');
  [-36, -28, -20, 12].forEach((a, i) => { B(g, a, -7.46, 5.0, 0.12, 2.5, 5.6, '#9b7242');
    if (o.dark) { texBox(g, a, -7.38, 4.6, 0.12, 2.7, 5.2, tileMat('board', '#7f8aa3'), 4.6, 0.52); if (o.shutMark && i === 2) glowMarks(frame(g, a, 2.5, -7.15, 5.3, 5.7, true, { fill: 0.32, t: 0.3 })); }
    else { blk(g, a, -7.4, 4.6, 0.08, 2.7, 5.2, '#fff4cf', { shadow: false, mat: new THREE.MeshBasicMaterial({ color: hot('#fff0c2', 1.9) }) }); for (const k of [-1, 0, 1]) B(g, a + k * 1.53, -7.34, 0.14, 0.08, 2.7, 5.2, '#9b7242'); B(g, a, -7.34, 4.6, 0.08, 5.2, 0.14, '#9b7242'); texBox(g, a, -7.3, 4.8, 0.2, 7.9, 0.5, tileMat('board', '#7f8aa3'), 4.6, 0.52); } });
  B(g, -46, 0, 1, 40, 0, 11, '#e2d1ae'); B(g, -45.4, 0, 0.2, 7, 0, 5.4, '#b9c4d2'); for (let k = 0; k < 6; k++) B(g, -45.28, 0, 0.1, 7, 0.4 + k * 0.9, 0.08, '#8f9aad');   // the far end of the hall, with its big door
  // the yellow gantry with the sprinklers
  for (const c of [-1, 1]) { B(g, -11, c * 3.5, 0.4, 0.4, 0, 5.6, '#f2b705'); B(g, -11, c * 3.5, 0.8, 0.8, 0, 0.2, '#39445c'); } B(g, -11, 0, 0.5, 7.4, 5.2, 0.4, '#f2b705'); B(g, -11, 0, 0.16, 6.4, 4.92, 0.16, '#8f9aad'); for (let k = -2; k <= 2; k++) B(g, -11, k * 1.2, 0.2, 0.2, 4.7, 0.22, '#5d6a80');
  // hanging lamps over the lane
  for (const a of [-22, -6, 6]) { B(g, a, 0, 0.06, 0.06, 7.2, 3.8, '#39445c', { shadow: false }); B(g, a, 0, 1.3, 1.3, 6.9, 0.3, '#39445c', { shadow: false }); blk(g, a, 0, 1.0, 1.0, 6.82, 0.08, '#fff3c4', { shadow: false, mat: new THREE.MeshBasicMaterial({ color: o.dark ? '#59607a' : hot('#fff1c0', 1.7) }) }); }
  // the test board on the wall
  if (!o.noBoard) { const t = o.tiles, n = t.length, tw = 1.5, x0 = -3.2 - (n * tw) / 2; B(g, -3.2, -7.4, n * tw + 0.5, 0.16, 3.25, 2.75, '#3a475f'); B(g, -3.2, -7.36, n * tw + 0.9, 0.3, 3.1, 0.18, '#9b7242');
    t.forEach(([what, mark], i) => { panel(g, x0 + (i + 0.5) * tw, 4.62, -7.3, 1.36, 1.82, tileMatOf(what, mark)); if (i === o.mine) glowMarks(frame(g, x0 + (i + 0.5) * tw, 3.56, -7.22, 1.56, 2.12, true, { fill: false, t: 0.16 })); });
    for (const k of [-1, 1]) blk(g, -3.2 + k * (n * tw / 2 - 0.6), -7.1, 0.5, 0.3, 6.1, 0.14, '#fff3c4', { shadow: false, mat: new THREE.MeshBasicMaterial({ color: hot('#fff1c0', 1.6) }) }); }
  // the rail on the far side of the lane, with the family and the engineer behind it
  if (o.people !== 'none') { for (let a = -9; a <= 7; a += 2) B(g, a, -3.7, 0.12, 0.12, 0, 1.05, '#39445c'); B(g, -1, -3.7, 16.2, 0.12, 0.98, 0.12, '#ffcf2e'); B(g, -1, -3.7, 16.2, 0.08, 0.5, 0.08, '#39445c');
    if (o.people !== 'engineer') familyGroup(group(g, o.famX ?? 0.4, 0, -4.9), 0.85);
    fig(g, o.people === 'engineer' ? (o.engX ?? -1.5) : (o.engX ?? 3.3), 0, -4.7, { k: 1.3, shirt: '#ff8a1f', legs: '#39445c', skin: '#8a5a3c', hair: '#1f2a44', hat: '#ffd257', turn: 0.9, arms: o.wave ? ['up', 'down'] : ['down', 'fwd'] }); }
  return s; }
const TILES = ['sun', 'rain', 'cone', 'bike', 'dog', 'cross', 'moon'];
const board = (marks) => TILES.map((k, i) => [k, marks[i]]);
const CAM = { eye: [10, 2.8, 7.4], at: [0.3, 1.65, -1.2], fov: 38 };

// ---- the six pictures -----------------------------------------------------------------------------------------------------------------
const SCENES = {
  // 1. The hall, the shuttle under its banner, and the board with one open tile
  1() { const s = hall({ tiles: board('t??????') }), g = s.g; shuttle(g, -2.6, ['walker']); dummy(g, 7);
    for (const c of [-1, 1]) { B(g, -3.4, c * 2.9, 0.14, 0.14, 0, 4.5, '#39445c'); B(g, -3.4, c * 2.9, 0.5, 0.5, 0, 0.14, '#39445c'); } B(g, -3.4, 0, 0.1, 5.9, 3.42, 1.0, GREEN); panel(g, -3.34, 3.92, 0, 5.7, 0.86, textMat('Passed its test', 760, 114, { size: 82 }), Math.PI / 2);
    return Object.assign(s, CAM); },
  // 2. Roadworks: the child has put the cones on the yellow places; the shuttle has steered between them and stopped two stripes before the line
  2() { const s = hall({ tiles: board('t?t????') }), g = s.g; shuttle(g, -2, ['cone', 'walker']); dummy(g, 7);
    [[-13.5, 1.45], [-11, 1.45], [-8.5, 1.45], [-12.2, -1.5], [-9.7, -1.5], [-7.2, -1.5]].forEach(([a, c]) => { glowMarks(place(g, a, c, 1.15, 1.15, 0.04)); cone(g, a, c).scale.setScalar(1.5); });
    return Object.assign(s, { eye: [7.6, 3.6, 9.6], at: [-3.6, 1.2, -1.2], fov: 40 }); },
  // 3. Darkness: the shutters are closed. The shuttle is three stripes past the line, the flags are flat and the safety bar is up
  3() { const s = hall({ dark: true, tiles: board('txttxxx'), flat: true, barUp: true, shutMark: true, famX: 1.9, engX: 4.3 }), g = s.g; shuttle(g, 3, 'none', { dark: true, beam: 0.8 }); dummy(g, 7, true);
    return Object.assign(s, CAM); },
  // 4. The practice bay: a shelf of five practice sets, each a crate packed with cards and marked "400 drives"; the night set is chosen and part-way
  //    through (a digital counter says 120 of 400), and a long row of practice cut-outs slides past the shuttle. One set is many drives, never one lesson
  4() { const s = hall({ noBoard: true, noLine: true, people: 'engineer', engX: 3.2 }), g = s.g; shuttle(g, -5.6, 'faint');
    B(g, -1, -6.6, 11.6, 1.5, 0, 0.16, '#9b7242'); B(g, -1, -6.6, 11.6, 1.5, 2.0, 0.16, '#9b7242'); for (const a of [-6.7, -1, 4.7]) B(g, a, -6.6, 0.2, 1.5, 0, 4.4, '#9b7242');
    ['rain', 'moon', 'dog', 'cross', 'road'].forEach((k, i) => { const a = -5.4 + i * 2.2; B(g, a, -6.5, 1.9, 1.3, 2.16, 1.8, '#c79356', { tex: 'board' }); B(g, a, -6.5, 1.96, 1.36, 2.16, 0.12, '#8a5a2e'); B(g, a, -6.5, 1.96, 1.36, 3.84, 0.12, '#8a5a2e');
      // the label of the practice set: its picture, and how many recorded drives are in it (the words are placeholders)
      panel(g, a, 3.06, -5.83, 1.6, 1.56, pic(256, 250, (x) => { x.fillStyle = PAPER; x.fillRect(0, 0, 256, 250); x.strokeStyle = INK; x.lineWidth = 11; P[k](x, 50, 2, 156); x.fillStyle = INK; x.fillRect(0, 168, 256, 82); x.fillStyle = '#fff'; x.font = '900 52px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('400 drives', 128, 212); x.lineWidth = 12; x.strokeRect(0, 0, 256, 250); }));
      // the crate is packed with a thick row of cards, one for each drive. The chosen set is part-way through, so some of its cards are already out
      for (let j = (i === 1 ? 5 : 0); j < 15; j++) B(g, a - 0.8 + j * 0.114, -6.5, 0.07, 1.05, 3.9, 0.34 + hash(i, j) * 0.14, ['#fdf3dc', '#9fc4e8', '#fdf3dc', '#f2c14e'][j % 4]);
      if (i === 1) glowMarks(frame(g, a, 2.08, -5.72, 2.1, 2.0, true, { fill: false, t: 0.2 })); });
    // a digital counter over the shelf shows how far the shuttle is through the chosen set
    B(g, -1, -6.9, 6.6, 0.3, 4.75, 1.3, '#232c3f'); panel(g, -1, 5.4, -6.74, 6.3, 1.06, pic(756, 128, (x) => { x.fillStyle = '#0d1a33'; x.fillRect(0, 0, 756, 128); P.moon(x, 14, 14, 100); x.strokeStyle = '#8dfcff'; x.lineWidth = 9; P.moon(x, 14, 14, 100); x.fillStyle = '#8dfcff'; x.font = '900 82px monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('120 of 400', 420, 68); x.lineWidth = 6; x.strokeRect(3, 3, 750, 122); }));
    for (const a of [-4.6, -2.4, 2, 4.2]) crateBox(g, a, 0.16, -6.5, 1.3);
    B(g, 2.5, 1.9, 15, 0.12, 0, 0.12, '#8f9aad'); [-2.4, -0.9, 0.6, 2.1, 3.6, 5.1, 6.6, 8.1].forEach((a) => { const c = group(g, a, 0, 1.9); c.rotation.y = -0.75; B(c, 0, 0, 0.5, 0.9, 0.12, 0.1, '#39445c'); B(c, 0.2, 0, 0.08, 0.08, 0.2, 0.9, '#9aa3b2'); for (const k of [-1, 1]) B(c, 0, k * 0.17, 0.08, 0.24, 0.22, 0.7, '#d9a35c'); B(c, 0, 0, 0.08, 0.66, 0.92, 0.68, '#3b4662'); B(c, 0, 0, 0.08, 0.42, 1.64, 0.42, '#d9a35c'); blk(c, -0.05, 0, 0.02, 0.7, 1.2, 0.1, '#fff27a', { shadow: false, mat: new THREE.MeshBasicMaterial({ color: '#fff27a' }) }); });
    return Object.assign(s, { eye: [5.6, 2.5, 9.6], at: [-2.6, 2.0, -3.4], fov: 40 }); },
  // 5. The child's own mixed test, the dog in the dark: one stripe past the line, flags flat, a question mark on the screen
  5() { const s = hall({ dark: true, tiles: [...board('ttttttt'), [['dog', 'moon'], 'x']], mine: 7, flat: true, barUp: true, famX: 1.9, engX: 4.3 }), g = s.g; shuttle(g, 1, '?', { dark: true, beam: 2.8 });
    glowMarks(place(g, 6.7, 0, 1.9, 2.1, 0.04)); dogCut(g, 6.7); crateBox(g, 7.4, 0, -3.2, 1.2); crateBox(g, 6.1, 0, -3.3, 1.2); crateBox(g, 6.8, 1.08, -3.25, 1.1);
    return Object.assign(s, CAM); },
  // 6. The plate on the shuttle's side, and the family's first slow ride along the lane
  6() { const s = hall({ tiles: [...board('ttttttt'), [['dog', 'moon'], 't'], [['bike', 'rain'], 't']], people: 'engineer', wave: true }), g = s.g; shuttle(g, -2.6, ['road'], { riders: true, plate: true });
    return Object.assign(s, { eye: [-1.4, 1.8, 8.8], at: [-3.9, 2.3, -1.5], fov: 42 }); },
};
window.shuttleScene = setScene(SCENES[N]()); start();
