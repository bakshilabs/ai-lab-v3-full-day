// The farm as plain data (DIRECTION.md section 4). It does not import three.js, so a plain Node script can read it.
// The plot is an oval 28 squares from west to east and 22 from north to south, each square 6 units. Squares are (column, row),
// counted from the west and the north edge, both from 0. In world units east is +x, south is +z and up is +y; the middle of the
// plot is at x = 0, z = 0.
export const COLS = 28, ROWS = 22, SQ = 6;
export const toWorld = (c, r) => [(c - COLS / 2) * SQ + SQ / 2, (r - ROWS / 2) * SQ + SQ / 2];
export const toSquare = (x, z) => [Math.floor(x / SQ + COLS / 2), Math.floor(z / SQ + ROWS / 2)];
export const inPlot = (c, r) => { const x = (c + 0.5 - COLS / 2) / (COLS / 2), z = (r + 0.5 - ROWS / 2) / (ROWS / 2); return x * x + z * z <= 1.02; };
// an area of squares from (c0, r0) to (c1, r1), both included, in world units: its west, east, north and south edges and its middle
export function area(c0, r0, c1 = c0, r1 = r0) { const w = (c0 - COLS / 2) * SQ, e = (c1 + 1 - COLS / 2) * SQ, n = (r0 - ROWS / 2) * SQ, s = (r1 + 1 - ROWS / 2) * SQ; return { c0, r0, c1, r1, w, e, n, s, x: (w + e) / 2, z: (n + s) / 2, wide: e - w, deep: s - n }; }

// Every landmark of DIRECTION.md section 4, by its squares
export const PLACES = {
  farmRoad: area(0, 3, 27, 3),
  gate: area(20, 3), stall: area(20, 3),
  lane: area(19, 4, 20, 6),
  yard: area(13, 7, 16, 9),
  barn: area(10, 7, 12, 9),
  shed: area(13, 6, 14, 6),
  house: area(17, 7, 18, 8),
  coop: area(15, 5, 16, 5),
  greenhouse: area(17, 10, 19, 11),
  longField: area(4, 11, 11, 15),
  oak: area(5, 12), dip: area(8, 14, 9, 14), scarecrow: area(7, 13),
  terraces: area(14, 13, 19, 16), tower: area(16, 12),
  orchard: area(20, 6, 25, 12), hives: area(22, 5),
  pumpkins: area(21, 13, 24, 15),
  paddock: area(8, 6, 9, 6), pond: area(6, 8, 7, 8), meadow: area(2, 4, 8, 6),
  compost: area(19, 12),
};

// The ground. The farm falls gently to the south, towards the stream; the farmyard, the barn and the buildings stand level at 0.
// The terraces are six beds on two flat steps cut into a south-facing slope below the water tower.
export const TERRACE = { top: -0.7, upper: -1.6, lower: -2.8, foot: -3.6, zTop: 12.8, zUpper: [14.2, 21.4], zLower: [23.6, 30.8], x0: 1.5, x1: 34.5 };
const smooth = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
export function groundAt(x, z) {
  // the general fall to the south and the stream
  let y = -0.055 * Math.max(0, z - 4) - 0.0016 * Math.max(0, z - 4) ** 2;
  // the terraces: level steps with short steep banks between them
  const T = TERRACE, inX = smooth(T.x0 - 4, T.x0, x) * (1 - smooth(T.x1, T.x1 + 4, x));
  if (inX > 0) { let t = 0;
    t = z < T.zTop ? 0 * smooth(6, T.zTop, z) + T.top * smooth(8, T.zTop, z) : z < T.zUpper[1] + 1.2 ? T.top + (T.upper - T.top) * smooth(T.zTop, T.zUpper[0], z) : z < T.zLower[1] + 1 ? T.upper + (T.lower - T.upper) * smooth(T.zUpper[1], T.zLower[0], z) : T.lower + (T.foot - T.lower) * smooth(T.zLower[1], T.zLower[1] + 5, z);
    y = y * (1 - inX) + t * inX; }
  // the duck pond and the stream lie lower
  const pd = Math.hypot((x + 42) / 7.5, (z + 15) / 4.6); if (pd < 1.25) y -= 0.5 * (1 - smooth(0.7, 1.25, pd));
  return y;
}
// The stream runs along the south edge and away to the south-east (towards the nature reserve), as a list of points
export const STREAM = [[-110, 62], [-80, 58], [-50, 62], [-20, 66], [10, 64], [40, 60], [70, 66], [95, 80], [125, 104]];
// The far places on the horizon, in world units (section 4): the way to Eco Town is east along Farm Road, Power City is to the north, the Sky Tower far to the north-east
export const FAR = { ecoTown: [330, -60], florence: [170, -62], powerCity: [-40, -360], skyTower: [300, -330], woods: [150, 150], cityGlow: [420, -80] };

// The beds of Water Predictor, numbered 1 to 6 (beds 1 to 3 on the upper terrace from west to east, 4 to 6 on the lower)
export const BEDS = [1, 2, 3, 4, 5, 6].map((n) => { const up = n <= 3, i = (n - 1) % 3, x = TERRACE.x0 + 1.5 + i * 11 + 5, z = up ? 17.8 : 27.2; return { n, x, z, y: up ? TERRACE.upper : TERRACE.lower, w: 9.5, d: 4.4,
  frame: ['blue', 'red', 'blue', 'green', 'red', 'green'][n - 1], crop: ['beans', 'cabbages', 'leeks', 'strawberries', 'lettuces', 'seedlings'][n - 1] }; });

// Long Field: the four rows of nine plants that Weed Hunt uses lie across the muddy dip; rows run east to west. The three plants at the
// west end of each row stand in the oak's deep shade, the middle three in the mud, and the east three in the sun. Each plant has a cell
// 1.2 units wide and 1.03 deep (128 by 110 pixels in the scanner view), and one more cell at the east end is kept for Mina's pumpkin.
// rows[0] is the northernmost (the fourth, farthest row in the scanner view) and rows[3] the southernmost (the nearest).
export const WEED_PATCH = { x0: -36, dx: 1.2, dz: 1.03, rows: [17.9, 18.93, 19.96, 20.99], zones: ['shade', 'shade', 'shade', 'mud', 'mud', 'mud', 'sun', 'sun', 'sun'] };
WEED_PATCH.cellX = (col) => WEED_PATCH.x0 + (col + 0.5) * WEED_PATCH.dx;   // col 0 to 8 for the plants, 9 for the pumpkin's column
// The great oak stands just west of the patch, so that its deep shade lies over the west third of the rows (see QUESTIONS.md, choice 1)
export const OAK = [-41.6, 19.6];
