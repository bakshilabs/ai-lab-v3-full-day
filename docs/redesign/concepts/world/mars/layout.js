// The map of Mars as plain data (../../mars-chapter/AGREEMENT.md, sections 2.1, 4.4 and 4.6): one board of 36 squares from west to east and 24 from north to south.
// It imports nothing, so a Node script can read it. A place is written (column, row) from the north-west corner; its middle in the world is wx(col), wz(row).
export const SQ = 6, COLS = 36, ROWS = 24;
export const wx = (c) => (c + 0.5 - COLS / 2) * SQ, wz = (r) => (r + 0.5 - ROWS / 2) * SQ;
export const C = { ground: '#b5553a', ochre: '#c98a4b', shelf: '#6b4636', stripe: '#d9b79a', pan: '#e3b9a6', band1: '#7a3f2e', band2: '#5e3226', basalt: '#3d3440', ribbon: '#cf8f70', ice: '#6fc4c0', rock: '#5b2f27', haze: '#e8b98a', mid: '#d2a196', top: '#b98aa0' };
// the camera: in the south, looking north, 50 degrees down, field of view 40 degrees. Its height and distance are worked out so that the board's north edge lies one
// sixth of the way down the picture and its south edge lies along the picture's foot
const D = Math.PI / 180, PITCH = 50, FOV = 40, down = (share) => PITCH * D + Math.atan((share * 2 - 1) * Math.tan((FOV / 2) * D));   // the angle down of a line at this share of the picture's height
const half = (ROWS / 2) * SQ, a = 1 / Math.tan(down(1 / 6)), b = 1 / Math.tan(down(1)), H = (2 * half) / (a - b), Z = H * a - half;
export const VIEW = { eye: [0, H, Z], at: [0, 0, Z - H / Math.tan(PITCH * D)], fov: FOV };
const rnd = (x, z) => { const v = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return v - Math.floor(v); }; export const hash = rnd;
const blob = (c, r) => Math.sin(c * 0.55 + r * 0.32) + Math.sin(r * 0.71 - c * 0.38) + Math.sin(c * 0.21 + 2.1) * 0.7;
export const inShelf = (c, r) => c >= 12 && c <= 28 && r >= 6 && r <= 18;
export const terrace = (c, r) => { if (r < 0 || r > 18) return 0; if (c >= 29 && c <= 32) return c - 28; if (r >= 13 && r <= 17 && c >= 27 && c < 29) return 1; return 0; };   // 1 to 4: how many blocks high Longridge is here
export const inGap = (c, r) => c >= 29 && c <= 32 && (r === 7 || r === 8);
export const inRibbon = (c, r) => r === 22 + (Math.sin(c * 0.72) > 0 ? 1 : 0) || (r >= 22 && r <= 23 && Math.sin(c * 0.72) > 0 !== Math.sin((c - 1) * 0.72) > 0);
const ring = (c, r) => { const d = Math.hypot(c - 3, r - 3); return d > 1.5 && d < 2.9; };
// what one square is: { h: its height in blocks, c: its colour, kind }
export function cell(c, r) {
  if (inGap(c, r)) return { h: 0, c: C.pan, kind: 'gap' };
  const t = terrace(c, r); if (t) return { h: t, c: C.band1, kind: 'ridge' };
  if (r >= 19 && r <= 20 && c >= 8 && c <= 29) return { h: 1, c: C.basalt, kind: 'signal' };
  if (inRibbon(c, r)) return { h: -1, c: C.ribbon, kind: 'ribbon' };
  if (ring(c, r)) return { h: 1.2, c: C.band1, kind: 'crater' }; if (Math.hypot(c - 3, r - 3) <= 1.5) return { h: -0.35, c: C.band2, kind: 'crater' };
  if (Math.abs(c - 3) <= 1 && Math.abs(r - 20) <= 1) return { h: 1.5, c: C.band1, kind: 'table' };
  if (inShelf(c, r)) return { h: 0, c: C.shelf, kind: 'shelf' };
  if (c >= 33 && c <= 36 && r >= 0 && r <= 18) return { h: 0, c: C.pan, kind: 'pan' };
  return { h: 0, c: blob(c, r) > 1.25 ? C.ochre : C.ground, kind: 'ground' }; }
// where each place stands and where the middle of its sign stands, as shares of the picture above Florence's band. at: the landmark's square. sign: the agreement's figures, and for Mars Farm those of ANSWERS.md.
// moved: how far the builder moved the sign along its leader line, in pixels, by the agreement's rule for a sign that fails (NOTES.md says why)
export const PLACES = {
  station: { sky: true, sign: [0.12, 0.12] }, mland: { at: [14, 15], sign: [0.30, 0.60] }, mbase: { at: [26, 15], sign: [0.78, 0.50] },
  mfarm: { at: [22, 15], sign: [0.625, 0.78] }, signal: { at: [17, 19], sign: [0.42, 0.84], moved: [-54, 26] }, mayor: { at: [19, 10], sign: [0.52, 0.30], moved: [-16, -58], movedOpening: [-21, -77] } };   // movedOpening: in the game's own opening the city and its tall flag stand below the board, so it goes on to the rule's limit of 80
export const CRATES = [[7, 10.4], [8.6, 11.8], [9.4, 9.8]], PANFLAG = [34, 10], MASTS = [[16, 10], [21, 12], [26, 10], [21, 7]], BEAMS = [[0, 1], [1, 2], [0, 3], [3, 2]], FARRIDGE = [30, 5];
// the ways of the rover tracks, in squares, from each place to the next in the order of the games; the first comes down out of the sky (mars.js draws it)
export const WAYS = { mbase: [[14.6, 16.1], [16, 16.8], [24.4, 16.9], [25.6, 16.4]], mfarm: [[25.4, 16.4], [24.6, 16.9], [22.2, 16.7]], signal: [[21.8, 16.7], [19.6, 17.2], [18, 17.9], [17.6, 18.45]], mayor: [[17.2, 18.45], [16.2, 17.2], [16.4, 14.4], [18.2, 13.1]] };
