// The layout of Sky Routes, as plain data. Every value is copied from SHARED-DISTRICT-BRIEF.md (section 1) and from DIRECTION.md (section 4).
// Nothing here draws anything, and nothing here imports three.js, so a plain Node script can read it too.
//
// The grid is 28 columns (0 to 27, west to east) by 22 rows (0 to 21, north to south) of squares of 6 units. East is +x and south is +z.
// The middle of square (c, r) is at x = (c - 14) * 6, z = (r - 11) * 6. A rectangle is written [c1, r1, c2, r2], and both corners are inside it.

export const SQ = 6, COLS = 28, ROWS = 22;
export const toWorld = (c, r) => ({ x: (c - 14) * SQ, z: (r - 11) * SQ });
export const toSquare = (x, z) => ({ c: Math.round(x / SQ + 14), r: Math.round(z / SQ + 11) });

// The plot is the oval from the world map. Nothing is built on a square outside it.
export const inPlot = (c, r) => c >= 0 && c < COLS && r >= 0 && r < ROWS && ((c + 0.5 - 14) / 14) ** 2 + ((r + 0.5 - 11) / 10.5) ** 2 < 1;

// ---- the kinds of square, laid down in the order of the brief; a later line wins where two overlap ---------------------------------------
export const KINDS = ['grass', 'fields', 'hill', 'wood', 'homes', 'hospital', 'glassTowers', 'square', 'skyTower', 'depot', 'market', 'water', 'meadow', 'airfield', 'fireStation', 'school', 'park', 'road'];
// one letter for each kind, for the printed grid in the README
export const LETTER = { grass: '.', fields: 'f', hill: 'H', wood: 'w', homes: 'h', hospital: '+', glassTowers: 'g', square: 's', skyTower: 'T', depot: 'D', market: 'm', water: '~', meadow: ':', airfield: 'A', fireStation: 'F', school: 'S', park: 'p', road: '#' };

// the eight homes of Hill Homes, each on its own step of the hill
export const HILL_HOMES = [[2, 5], [2, 6], [3, 4], [3, 6], [6, 4], [6, 6], [7, 4], [7, 5]];
// the three steps of Lookout Hill: [c1, r1, c2, r2, height of its top]
export const HILL_STEPS = [[2, 4, 7, 6, 3], [3, 4, 6, 6, 6], [4, 5, 5, 6, 9]];
// the roads, each [c1, r1, c2, r2] and its name in the code
export const ROADS = {
  towerRoad: [17, 1, 17, 20], longStreet: [0, 11, 27, 11], westRoad: [3, 11, 3, 16], lakeStreet: [17, 7, 24, 7],
  shoreLane: [24, 4, 24, 7], hillRoad: [8, 4, 8, 10], schoolLane: [10, 12, 10, 14], festivalRoad: [17, 17, 21, 17],
};

const LAYERS = [
  ['fields', [8, 1, 16, 5]],
  ['hill', [2, 4, 7, 6]],
  ['wood', [2, 7, 7, 8]],
  ...HILL_HOMES.map(([c, r]) => ['homes', [c, r, c, r]]),
  ['hospital', [4, 9, 5, 10]],
  ['glassTowers', [12, 7, 13, 8]],
  ['square', [14, 7, 16, 9]],
  ['skyTower', [16, 8, 16, 8]],
  ['depot', [20, 9, 21, 10]], ['depot', [19, 9, 19, 10]], ['depot', [22, 9, 22, 10]],   // the hangar, and its yard of paving on columns 19 and 22 (see QUESTIONS.md)
  ['market', [18, 12, 21, 12]],
  ['water', [20, 5, 23, 6]],
  ['homes', [18, 3, 19, 4]], ['homes', [22, 3, 23, 4]], ['homes', [20, 3, 21, 4]],        // Lakeside Homes and their green
  ['meadow', [18, 13, 23, 14]],
  ['airfield', [24, 13, 27, 13]], ['airfield', [24, 14, 25, 14]],
  ['homes', [22, 15, 24, 16]], ['homes', [20, 15, 21, 16]],                               // Old Town and its green
  ['fireStation', [18, 15, 19, 16]],
  ['school', [8, 13, 9, 14]],
  ['park', [11, 13, 15, 15]],
  ['homes', [2, 15, 2, 16]], ['homes', [6, 15, 7, 16]], ['homes', [4, 15, 5, 16]],       // West Homes and their green
  ...Object.values(ROADS).map((q) => ['road', q]),
];
export const GRID = [];
for (let r = 0; r < ROWS; r++) { GRID.push([]); for (let c = 0; c < COLS; c++) GRID[r].push(inPlot(c, r) ? 'grass' : null); }
for (const [kind, [c1, r1, c2, r2]] of LAYERS) for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) if (GRID[r][c]) GRID[r][c] = kind;
// the kind of a square, or null for a square outside the plot
export const kindAt = (c, r) => (GRID[r] && GRID[r][c]) || null;

// The ground height at any place: 3, 6 or 9 on the steps of the hill and 0 elsewhere.
export function groundAt(x, z) {
  const c = Math.floor(x / SQ + 14.5), r = Math.floor(z / SQ + 11.5); let h = 0;
  if (!inPlot(c, r)) return 0;
  for (const [c1, r1, c2, r2, top] of HILL_STEPS) if (c >= c1 && c <= c2 && r >= r1 && r <= r2) h = top;
  return h;
}

// ---- the named places -----------------------------------------------------------------------------------------------------------------
// Each place has its squares, its middle (x, z), its size (w, d), its edges (x1, x2, z1, z2) and, where it has one, its height (y).
const rect = (q) => { const [c1, r1, c2, r2] = q; return { x1: (c1 - 14.5) * SQ, x2: (c2 - 13.5) * SQ, z1: (r1 - 11.5) * SQ, z2: (r2 - 10.5) * SQ }; };
function placeOf(name, squares, more = {}) {
  const all = squares.map(rect), x1 = Math.min(...all.map((q) => q.x1)), x2 = Math.max(...all.map((q) => q.x2)), z1 = Math.min(...all.map((q) => q.z1)), z2 = Math.max(...all.map((q) => q.z2));
  return { name, squares, x: (x1 + x2) / 2, z: (z1 + z2) / 2, w: x2 - x1, d: z2 - z1, x1, x2, z1, z2, ...more };
}
// a place that is smaller than its square: given by its middle and size
const spot = (name, squares, x, z, w, d, more = {}) => ({ name, squares, x, z, w, d, x1: x - w / 2, x2: x + w / 2, z1: z - d / 2, z2: z + d / 2, ...more });
export const PLACES = {
  skyTower: spot('Sky Tower', [[16, 8, 16, 8]], 12, -18, 4, 4, { y: 36, clockY: 26, roomY: 30, roomTop: 34 }),
  towerSquare: placeOf('Tower Square', [[14, 7, 16, 9]], { y: 0 }),
  busStop: spot('Bus stop', [[17, 9, 17, 9]], 16.5, -12, 3, 6, { y: 0 }),
  noticeboard: spot('Noticeboard', [[14, 9, 14, 9]], 3, -12, 3, 0.6, { y: 0 }),
  glassTowers: placeOf('Glass Towers', [[12, 7, 13, 8]], { y: 28, heights: [22, 28, 25] }),
  depot: placeOf('Drone Depot', [[20, 9, 21, 10]], { y: 5 }),
  marketRow: placeOf('Market Row', [[18, 12, 21, 12]], { y: 5, hallY: 6 }),
  marketHall: placeOf('Market Hall', [[20, 12, 21, 12]], { y: 6 }),
  bakery: placeOf('Bakery', [[18, 12, 18, 12]], { y: 5 }),
  hospital: placeOf('Hospital', [[4, 9, 5, 10]], { y: 15 }),
  hill: placeOf('Lookout Hill', [[2, 4, 7, 6]], { y: 9, steps: [3, 6, 9] }),
  hillTop: placeOf('Hill Top green', [[4, 5, 5, 6]], { y: 9 }),
  hillHomes: placeOf('Hill Homes', [[2, 4, 7, 6]], { y: 9, homes: HILL_HOMES.map(([c, r]) => [c, r]) }),
  wood: placeOf('Wood', [[2, 7, 7, 8]], { y: 0 }),
  school: placeOf('School', [[8, 13, 9, 14]], { y: 7, bellY: 11 }),
  playground: placeOf('Playground', [[8, 14, 9, 14]], { y: 0 }),
  park: placeOf('Kite Park', [[11, 13, 15, 15]], { y: 0 }),
  westHomes: placeOf('West Homes', [[2, 15, 7, 16]], { y: 5 }),
  westGreen: placeOf('West Homes green', [[4, 15, 5, 16]], { y: 0 }),
  lake: placeOf('Heron Lake', [[20, 5, 23, 6]], { y: 0 }),
  reedIsland: spot('Reed island', [[22, 5, 22, 6]], 51, -33, 5, 5, { y: 0 }),
  jetty: spot('Lake jetty', [[20, 5, 20, 6]], 39, -33, 5, 5, { y: 0.5 }),
  lakesideHomes: placeOf('Lakeside Homes', [[18, 3, 23, 4]], { y: 5 }),
  lakesideGreen: placeOf('Lakeside green', [[20, 3, 21, 4]], { y: 0 }),
  meadow: placeOf('The meadow', [[18, 13, 23, 14]], { y: 0 }),
  airfield: placeOf('Airfield', [[24, 13, 27, 14]], { y: 6 }),
  runway: placeOf('Runway', [[24, 13, 27, 13]], { y: 0 }),
  oldTown: placeOf('Old Town', [[20, 15, 24, 16]], { y: 5 }),
  oldTownGreen: placeOf('Old Town green', [[20, 15, 21, 16]], { y: 0 }),
  fireStation: placeOf('Fire station', [[18, 15, 19, 16]], { y: 6 }),
  northFields: placeOf('North Fields', [[8, 1, 16, 5]], { y: 22, turbines: [[10, 2], [12, 2], [14, 2]] }),
  crossroads: spot('Crossroads', [[17, 11, 17, 11]], 18, 0, 6, 6, { y: 0 }),
  towerRoad: placeOf('Tower Road', [ROADS.towerRoad], { y: 0 }),
  longStreet: placeOf('Long Street', [ROADS.longStreet], { y: 0 }),
};

// ---- the fixed points and tables of DIRECTION.md section 4 -------------------------------------------------------------------------------
export const POINTS = {
  launch: [39, 5, -9],
  hospitalPad: [-57, 15, -9],
  stops: { west: [-60, 0, 27], lakeside: [36, 0, -45], oldTown: [36, 0, 27] },
};
export const SITES = [
  { n: 1, name: 'Hill Top green', at: [-57, 9, -33], cell: [2, 3] },
  { n: 2, name: 'School roof', at: [-33, 7, 12], cell: [4, 7] },
  { n: 3, name: 'West Homes green', at: [-54, 0, 27], cell: [2, 8] },
  { n: 4, name: 'The meadow', at: [39, 0, 15], cell: [10, 7] },
  { n: 5, name: 'Lake jetty', at: [39, 0.5, -33], cell: [10, 3] },
  { n: 6, name: 'Lakeside green', at: [42, 0, -45], cell: [10, 2] },
  { n: 7, name: 'Market Hall roof', at: [39, 6, 6], cell: [10, 6] },
  { n: 8, name: 'Old Town lane', at: [54, 0, 27], cell: [11, 8] },
];
export const AREAS = { school: [[4, 7]], lake: [[10, 3], [11, 3]], planes: [[10, 7], [11, 7]] };
export const CLOSED = [[8, 4], [6, 4], [12, 7], [13, 7]];
export const HEIGHTS = { low: 18, middle: 22, high: 26 };
