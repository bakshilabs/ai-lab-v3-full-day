// The picture signs of the five kinds, the four emblems and the five flag shapes (DIRECTION.md section 3, "Kinds", and BUILDER-RULES.md section 10, duty 6).
// Each is one outline in a box of 100 by 100, kept as SVG path data, so that the same shape is drawn in the 3D picture (on a canvas) and on a page (as SVG).
// An emblem is told from the others by its outline alone at 48 pixels; a flag by its shape alone at 24 pixels.
//   SIGN[kind], EMBLEM[name]       SVG path data (filled, even-odd)
//   svg(path, colour, size)        an <svg> string for a page
//   drawPath(ctx, path, x, y, s, colour)   draws one onto a canvas at x, y with a size s
//   FLAG[shape]                    the outline of a flag as points [x, y] from the pole (0, 0) outwards (x along the cloth, y down), in a box 1 wide
import { KIND, EMBLEM_COLOUR } from './layout.js';

export const SIGN = {
  // a musical note: a round head and a stem with a flag
  note: 'M38 74a14 11 -20 1 1 0.1 0ZM48 70V16h6c4 8 16 10 22 22-6-6-12-7-16-6v38z',
  // a joystick: a round knob on a stick standing in a low base with one button
  joystick: 'M50 8a13 13 0 1 1-0.1 0ZM46 32h8v34h-8zM16 64h68a6 6 0 0 1 6 6v14a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V70a6 6 0 0 1 6-6ZM70 54a7 7 0 1 1-0.1 0Z',
  // a fork: three tines, a neck and a long handle
  fork: 'M30 8h7v30h6V8h7v30h6V8h7v32c0 10-8 16-14 17v37h-10V57c-6-1-13-7-13-17z',
  // a ball with patches: a circle with a pentagon cut into it
  ball: 'M50 8a42 42 0 1 1-0.1 0ZM50 34l15 11-6 18H41l-6-18zM50 14l8 8-8 6-8-6zM86 52l-10 4-4-10 8-8zM14 52l10 4 4-10-8-8zM34 84l4-10h24l4 10-14 6z',
  // a paintbrush: a long handle, a band and a pointed tuft of bristles
  brush: 'M74 6l12 12-30 34-12-12zM42 44l14 14-6 6-14-14zM34 54l14 14c-4 14-16 24-34 24 6-6 4-14 8-22 4-8 8-14 12-16z',
};
export const EMBLEM = {
  // a kite: a diamond with a cross-spar and a tail with two bows
  kite: 'M50 2L80 38 50 72 20 38ZM48 12h4v52h-4zM30 36h18v4H30zM52 36h18v4H52zM49 72h2v26h-2zM38 78l11 4-11 4zM62 78l-11 4 11 4zM38 90l11 4-11 4zM62 90l-11 4 11 4z',
  // a wave: a rolling crest that curls over, standing on a flat sea
  wave: 'M8 84c10-2 16-18 22-36 8-24 26-40 48-38 14 2 18 16 8 22-6-10-20-6-22 6-2 12 10 18 20 14-4 16-22 30-46 32h50v12H8z',
  // a leaf: a pointed almond with a stem and a vein
  leaf: 'M50 4c30 16 38 46 24 70-6 10-16 14-24 14s-18-4-24-14C12 50 20 20 50 4ZM48 30h4v66h-4z',
  // a drum: a short barrel seen from the side with a rim top and two crossed sticks above it
  drum: 'M14 48h72v34c0 8-16 14-36 14s-36-6-36-14ZM50 38c20 0 36 5 36 10s-16 10-36 10-36-5-36-10 16-10 36-10ZM18 6l6-4 30 34-6 4zM82 6l-6-4-30 34 6 4z',
};
export const svg = (path, colour, size = 24, o = {}) => `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"${o.cls ? ` class="${o.cls}"` : ''}><path d="${path}" fill="${colour}" fill-rule="evenodd"${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.sw || 4}" stroke-linejoin="round"` : ''}/></svg>`;
export const kindSvg = (kind, size = 24, colour) => svg(SIGN[KIND[kind].sign], colour || KIND[kind].colour, size);
export const emblemSvg = (name, size = 48, colour) => svg(EMBLEM[name], colour || EMBLEM_COLOUR[name], size);
const P2 = new Map();
export function drawPath(ctx, path, x, y, s, colour, o = {}) { if (!P2.has(path)) P2.set(path, new Path2D(path)); ctx.save(); ctx.translate(x, y); ctx.scale(s / 100, s / 100);
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.sw || 8; ctx.strokeStyle = o.stroke; ctx.stroke(P2.get(path)); }
  ctx.fillStyle = colour; ctx.fill(P2.get(path), 'evenodd'); ctx.restore(); }

// the five flag shapes, from the pole outwards: round, square, triangle, long pennant, swallow-tailed
const circle = (n = 20) => Array.from({ length: n }, (_, i) => [0.5 + 0.5 * Math.cos(i / n * Math.PI * 2 + Math.PI), 0.5 + 0.5 * Math.sin(i / n * Math.PI * 2 + Math.PI)]);
export const FLAG = {
  round: circle(),
  square: [[0, 0], [1, 0], [1, 1], [0, 1]],
  triangle: [[0, 0], [1, 0.5], [0, 1]],
  pennant: [[0, 0], [1.55, 0.2], [0, 0.42]],
  swallow: [[0, 0], [1.15, 0], [0.8, 0.4], [1.15, 0.8], [0, 0.8]],
};
export const flagOf = (kind) => FLAG[KIND[kind].flag];
export const flagSvg = (kind, size = 24) => { const pts = flagOf(kind), sx = 60, pad = 8; const d = 'M' + pts.map(([x, y]) => `${(pad + x * sx).toFixed(1)} ${(14 + y * 60).toFixed(1)}`).join('L') + 'Z';
  return `<svg viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><rect x="2" y="6" width="6" height="90" fill="#6b4a2a"/><path d="${d}" fill="${KIND[kind].colour}"/></svg>`; };
