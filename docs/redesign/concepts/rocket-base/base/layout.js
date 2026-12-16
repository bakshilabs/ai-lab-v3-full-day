// Rocket Base, the plot as plain data (DIRECTION.md section 4, "The scale and the grid" and "The landmarks").
// No three.js here, so that a Node script can read it. The plot is 16 squares from west to east and 12 from north to south; each square is 6 units.
// Squares are written (column, row), columns counted from the west edge and rows from the north edge, both from 0.
// World units: x grows to the east, z grows to the south, y is up. The middle of the plot is (0, 0); a grown-up is about 2 units tall.
export const SQ = 6, COLS = 16, ROWS = 12;
export const cx = (col) => col * SQ - (COLS * SQ) / 2 + SQ / 2;          // the middle of a column, in x
export const cz = (row) => row * SQ - (ROWS * SQ) / 2 + SQ / 2;          // the middle of a row, in z
export const at = (col, row) => [cx(col), cz(row)];
// a rectangle of squares, from (c0, r0) to (c1, r1) inclusive, as { x, z, w, d } (middle and size)
export const rect = (c0, r0, c1 = c0, r1 = r0) => ({ x: (cx(c0) + cx(c1)) / 2, z: (cz(r0) + cz(r1)) / 2, w: (c1 - c0 + 1) * SQ, d: (r1 - r0 + 1) * SQ });

// The coast. The sea lies to the north and to the east. The north coast is a low cliff; the east coast turns into a beach to the south-east.
export const SEA_Y = -4.5;
export const northCoast = (x) => -36.5 + 1.6 * Math.sin(x / 9 + 0.6) + 0.9 * Math.sin(x / 3.7);
export const eastCoast = (z) => { const k = Math.min(1, Math.max(0, (z + 8) / 30)), s = k * k * (3 - 2 * k); return 47 - 13 * s + 1.2 * Math.sin(z / 6.5); };
// how far a point is into the sea (positive) or into the land (negative), roughly in units; the north-east corner is rounded
export function seaDepth(x, z) { const a = northCoast(x) - z, b = x - eastCoast(z), r = 9; if (a > -r && b > -r) return Math.hypot(a + r, b + r) - r; return Math.max(a, b); }
// 1 on the beach of the south-east, 0 along the low cliff
export const beachness = (x, z) => { const k = Math.min(1, Math.max(0, (z - 2) / 18)); return k * k * (3 - 2 * k); };

// Every landmark, with its squares, its rectangle in units and its height (DIRECTION.md section 4)
export const PLACES = {
  gate: { sq: [1, 8], ...rect(1, 8), h: 4 },
  road: { sq: [0, 8, 1, 8], ...rect(0, 8, 1, 8) },                          // Base Road comes in from the west along row 8
  lawn: { sq: [2, 8, 4, 8], ...rect(2, 8, 4, 8) },
  hall: { sq: [2, 4, 4, 6], ...rect(2, 4, 4, 6), h: 60 },                   // ten squares high; the great door is in its east wall
  crawlerWay: { sq: [5, 5, 8, 5], ...rect(5, 5, 8, 5) },
  pad: { sq: [9, 4, 10, 5], ...rect(9, 4, 10, 5) },
  waterTower: { sq: [11, 3], ...rect(11, 3), h: 16 },
  control: { sq: [4, 9, 6, 10], ...rect(4, 9, 6, 10), h: 7 },               // Launch Control; its wide window faces north-east, towards the pad
  simDome: { sq: [8, 9], ...rect(8, 9), h: 7 },
  testStand: { sq: [1, 1, 2, 1], ...rect(1, 1, 2, 1) },
  bunker: { sq: [3, 2], ...rect(3, 2), h: 3 },
  fuelTanks: { sq: [12, 2, 13, 2], ...rect(12, 2, 13, 2), h: 9 },
  weather: { sq: [12, 8], ...rect(12, 8) },
  dish: { sq: [14, 5], ...rect(14, 5), h: 10 },
  crewHouse: { sq: [1, 10], ...rect(1, 10), h: 5 },
  beach: { sq: [11, 10, 13, 11], ...rect(11, 10, 13, 11) },
  jetty: { sq: [13, 9], ...rect(13, 9) },
  boat: { sq: [13, 9], ...rect(13, 9) },
};
// Kestrel (DIRECTION.md section 4, "Kestrel"): 54 units tall, which is nine squares, and one square wide
export const KESTREL = { height: 54, width: 6, stage1: 30, stage2: 14, capsule: 10, tower: 9 };
// where Kestrel stands in each of its three states
export const ROCKET_AT = { hall: [cx(3) + 4.5, cz(5)], pad: [cx(9) + 3, cz(4) + 3] };
// the five flagpoles on the launch lawn, west to east
export const FLAGS = [0, 1, 2, 3, 4].map((k) => [cx(2) - 4 + k * 4.4, cz(8) - 1.6]);
// the six signboards of the base map, and the seventh on the lawn for the opening (DIRECTION.md section 7)
export const SIGNS = {
  opening: [cx(3), cz(8) + 1.8], engine: [cx(4) + 4, cz(2) + 2], shake: [cx(4) + 6.5, cz(6) + 1], nav: [cx(8) - 3.4, cz(9) - 2.6],
  abort: [cx(9) - 3.5, cz(5) + 5], count: [cx(6) + 5, cz(10) + 3], closing: [cx(5) - 1, cz(9) + 3],   // closing stands on the roof terrace
};
// the names of the levels in the order of the game (DIRECTION.md section 13); a discovery's `level` is its index here
export const LEVELS = ['opening', 'engine', 'shake', 'nav', 'abort', 'count', 'closing'];
export const LEVEL_NAMES = ['The opening', 'Engine Fire', 'Shake Test', 'Navigation Malfunction', 'Abort Drill', 'T-Minus 60', 'The closing'];
// the ports (DIRECTION.md section 14)
export const PORTS = { base: 8960, opening: 8961, engine: 8962, shake: 8963, nav: 8964, abort: 8965, count: 8966, closing: 8967, game: 8968 };

// The light of each time of the hour (DIRECTION.md section 4, "Days, weather and light through the hour"), by hour of the day
export const TIMES = { opening: 16, engine: 19.67, shake: 9, nav: 12.5, abort: 17, count: 5.67, dawn: 6.33, closing: 6.58 };

// The cameras of the postcards: one from each level's camera at that level's time, and one of the base map.
// eye and at are [x, y, z]; fov is the vertical angle; shift moves the picture up (a fraction of its height) without tilting the camera,
// as an architect's camera does, so that tall walls and the rocket stay upright.
export const CAMERAS = {
  // the launch lawn, a child's eye height, looking north-west into the great door of the hall (see QUESTIONS.md, question 1)
  opening: { eye: [12, 1.25, 10], at: [-22.5, 1.25, -3], fov: 70, shift: 0.3, time: 'opening', room: null },
  // inside the bunker, looking out through the slot at the engine on its stand on the cliff
  engine: { eye: [-25.4, 1.3, -17.2], at: [-38.6, 3.2, -32.8], fov: 46, shift: 0.0, time: 'engine', room: 'bunker' },
  // the floor of the Rocket Hall, six steps from the shake table, looking slightly up
  shake: { eye: [-25.2, 1.3, 4.4], at: [-27.0, 9.0, -6.0], fov: 60, shift: 0.0, time: 'shake', room: 'hall' },
  // the right-hand seat of the simulator cockpit in the Sim Dome, looking forward
  nav: { eye: [cx(8) + 0.55, 1.25, cz(9) + 1.2], at: [cx(8) + 0.55, 1.35, cz(9) - 6], fov: 64, shift: 0.0, time: 'nav', room: 'cockpit' },
  // the top platform of the launch tower, looking east along the crew arm, the capsule close on the left
  abort: { eye: [cx(9) - 5.4, 50.3, cz(4) + 6.4], at: [cx(9) + 8, 49.4, cz(4) + 3.6], fov: 58, shift: 0.0, time: 'abort', room: 'tower' },
  // the back of Launch Control, looking north-east over the consoles to the great window and Kestrel under floodlights
  count: { eye: [cx(4) - 0.4, 1.35, cz(10) + 1.8], at: [cx(9) + 3, 4.2, cz(4) + 3], fov: 56, shift: 0.0, time: 'count', room: 'control' },
  // the roof terrace of Launch Control at sunrise, close to the people, looking north-east and a little up the white trail
  closing: { eye: [cx(4) + 0.6, 8.6, cz(10) + 1.0], at: [cx(9) + 4, 20, cz(4) - 8], fov: 58, shift: 0.0, time: 'closing', room: 'terrace' },
  // the base map: from a high corner in the south-west, looking north-east across the lawn and the hall to the pad and the sea
  map: { eye: [-12, 128, 84], at: [-2, 0, -6], fov: 40, shift: 0.0, time: 'opening', room: null },
};
