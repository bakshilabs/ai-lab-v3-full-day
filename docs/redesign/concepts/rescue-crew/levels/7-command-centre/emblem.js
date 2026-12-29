// emblem.js: the crew's emblem (../../game/PART-2-PLAN.md, section 8.3): six pictures in white on one of three grounds in the crew's colour, drawn in plain
// block shapes on a canvas of 256 by 256. The first three pictures are the shapes of ../6-lanterns-on-the-hill/pics.js.
//   drawEmblem(x, size, { picture, ground, colour })   draws it on a 2d context, with its top left corner at the context's origin
//   picIcon(picture), groundIcon(ground)               small canvases for the buttons
export const PICTURES = ['snowflake', 'lantern', 'paw', 'star', 'mountain', 'heart'], GROUNDS = ['round', 'shield', 'diamond'];
const DARK = '#1d2433';

// each picture lies in a square of 64 units with its middle at 0, 0
const PIC = {
  snowflake(x) { x.lineWidth = 4.4; x.lineCap = 'round'; for (let i = 0; i < 6; i++) { x.save(); x.rotate(i * Math.PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -26); x.moveTo(0, -14); x.lineTo(-7, -21); x.moveTo(0, -14); x.lineTo(7, -21); x.stroke(); x.restore(); } },
  paw(x) { const e = (a, b, r, s) => { x.beginPath(); x.ellipse(a, b, r, s, 0, 0, 7); x.fill(); }; e(0, 9, 13, 11); for (const [a, b, r] of [[-16, -6, 5], [-6, -16, 5.6], [6, -16, 5.6], [16, -6, 5]]) e(a, b, r, r * 1.2); },
  lantern(x, ink) { x.fillRect(-8, -26, 16, 4); x.beginPath(); x.moveTo(-13, -20); x.lineTo(13, -20); x.lineTo(16, 16); x.lineTo(-16, 16); x.fill(); x.fillRect(-19, 16, 38, 5); x.fillStyle = '#ffd27a'; x.beginPath(); x.ellipse(0, 0, 6.5, 10, 0, 0, 7); x.fill(); x.lineWidth = 3; x.beginPath(); x.arc(0, -26, 6, Math.PI, 0); x.stroke(); x.fillStyle = ink; },
  star(x) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, r = i % 2 ? 11 : 26; x.lineTo(Math.sin(a) * r, 2 - Math.cos(a) * r); } x.fill(); },
  mountain(x) { x.beginPath(); for (const p of [[-27, 20], [-8, -14], [0, 0], [9, -22], [27, 20]]) x.lineTo(...p); x.fill(); x.save(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); for (const p of [[2.4, -8], [9, -15], [15.4, -8], [11, -10.5], [9, -7], [6, -10.5]]) x.lineTo(...p); x.fill(); x.restore(); },
  heart(x) { x.beginPath(); for (const p of [[0, 24], [-25, 0], [-25, -12], [-17, -20], [-7, -20], [0, -12], [7, -20], [17, -20], [25, -12], [25, 0]]) x.lineTo(...p); x.fill(); },
};
const ground = (x, kind) => { x.beginPath(); if (kind === 'round') x.arc(128, 128, 118, 0, 7); else if (kind === 'diamond') for (const p of [[128, 7], [249, 128], [128, 249], [7, 128]]) x.lineTo(...p); else for (const p of [[16, 14], [240, 14], [240, 138], [206, 196], [128, 246], [50, 196], [16, 138]]) x.lineTo(...p); x.closePath(); };
const canvasOf = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d')); return c; };
const figure = (kind, ink, n) => canvasOf(n, (x) => { x.translate(n / 2, n / 2); x.scale(n / 64, n / 64); x.fillStyle = x.strokeStyle = ink; PIC[kind](x, ink); });

export function drawEmblem(x, size, { picture, ground: g, colour }) { x.save(); x.scale(size / 256, size / 256); x.fillStyle = colour; x.strokeStyle = DARK; x.lineWidth = 10; x.lineJoin = 'round'; ground(x, g); x.fill(); x.stroke();
  const n = g === 'diamond' ? 136 : 172, dy = g === 'shield' ? -8 : 0; x.drawImage(figure(picture, '#ffffff', 256), 128 - n / 2, 128 - n / 2 + dy, n, n); x.restore(); }
export const picIcon = (k) => figure(k, DARK, 96);
export const groundIcon = (k) => canvasOf(96, (x) => { x.scale(96 / 256, 96 / 256); x.fillStyle = '#c3ccd8'; x.strokeStyle = DARK; x.lineWidth = 18; x.lineJoin = 'round'; x.translate(12, 12); x.scale(0.906, 0.906); ground(x, k); x.fill(); x.stroke(); });
