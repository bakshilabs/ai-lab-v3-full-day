// The layout of the City Streets district, as plain data. Every value is copied from the town map in ../map/index.html,
// which is the one layout for every part. Nothing here draws anything. If the map changes, change this file to match it, and nothing else.
//
// The district is a grid of 26 squares across (columns 0 to 25, west to east) by 22 squares deep (rows 0 to 21, north to south).
// A rectangle is written [column1, row1, column2, row2], and both corners are inside it. A single square is written [column, row].

export const COLS = 26, ROWS = 22;

// Every kind of square, with the name the map's key gives it.
export const KINDS = {
  grass: 'Open ground', grass2: 'Open ground', road: 'Street', pave: 'Pavement', river: 'River', bridge: 'Bridge',
  shop: 'Shops at street level', awn: 'Pavement under the shops\' awnings', block: 'Tall blocks', home: 'River homes', far: 'Far homes',
  tower: 'Clock tower', school: 'School', office: 'Offices', hosp: 'Hospital', rise: 'Rise', park: 'Park', pond: 'Pond', band: 'Bandstand',
  tree: 'Park tree', gate: 'Park gate', depot: 'Shuttle depot', stop: 'Place where a bus stop can go', cross: 'Crossing',
};

// The areas, in the order in which the map lays them down. A later area covers an earlier one where they overlap.
export const AREAS = [
  ['river', 2, 0, 3, 21],
  ['rise', 15, 2, 21, 4], ['hosp', 16, 2, 19, 4],
  ['home', 5, 5, 10, 7], ['home', 5, 15, 7, 18],
  ['pave', 4, 9, 4, 13], ['pave', 5, 10, 12, 10], ['pave', 5, 12, 12, 12], ['pave', 14, 10, 24, 10], ['pave', 14, 12, 24, 12],
  ['shop', 5, 9, 11, 9], ['awn', 5, 10, 11, 10], ['shop', 5, 13, 11, 13], ['awn', 5, 12, 11, 12],
  ['school', 14, 6, 17, 8], ['office', 21, 7, 23, 9], ['pave', 19, 13, 21, 13],
  ['park', 9, 15, 12, 19], ['pond', 10, 17, 10, 18], ['band', 12, 18, 12, 18],
  ['tree', 9, 15, 9, 15], ['tree', 9, 19, 9, 19], ['tree', 12, 19, 12, 19], ['tree', 12, 15, 12, 15], ['gate', 11, 15, 11, 15],
  ['depot', 14, 13, 18, 14],
  ['far', 16, 18, 20, 19],
];
// The tall blocks that stand close to the streets.
export const BLOCKS = [[5, 8, 11, 8], [8, 2, 12, 4], [14, 9, 19, 9], [21, 5, 23, 6], [14, 15, 18, 15], [19, 14, 21, 15], [23, 13, 24, 15], [5, 4, 7, 4], [14, 4, 14, 5], [8, 15, 8, 18]];
// The streets. Each is one square wide on the map.
export const ROADS = [[0, 11, 24, 11], [13, 1, 13, 21], [20, 5, 20, 10], [22, 12, 22, 17], [16, 17, 22, 17], [5, 14, 12, 14]];
export const BRIDGE = [2, 11, 3, 11];
export const TOWER = [12, 10];
export const CROSSINGS = [[12, 11], [13, 7], [11, 14]];
// The places where a bus stop can go. The child decides which ones become stops.
export const STOPS = [[8, 10], [16, 10], [23, 10], [19, 6], [10, 15], [12, 6], [21, 18], [14, 12]];

// The grid itself: GRID[row][column] is the kind of that square. It is built in the same order as on the map.
export const GRID = [];
for (let r = 0; r < ROWS; r++) { GRID.push([]); for (let c = 0; c < COLS; c++) GRID[r].push((r + c) % 2 ? 'grass' : 'grass2'); }
const fill = (c1, r1, c2, r2, kind) => { for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) GRID[r][c] = kind; };
for (const [kind, ...q] of AREAS) fill(...q, kind);
for (const q of BLOCKS) fill(...q, 'block');
for (const q of ROADS) fill(...q, 'road');
fill(...BRIDGE, 'bridge');
GRID[TOWER[1]][TOWER[0]] = 'tower';
for (const [c, r] of CROSSINGS) GRID[r][c] = 'cross';
for (const [c, r] of STOPS) GRID[r][c] = 'stop';
export const kindAt = (c, r) => (GRID[r] && GRID[r][c]) || null;

// The edge of the plot. On the six-town map the square (column, row) is the world square x = 12 + column, z = -17 + row, and the plot is
// a rounded shape with its centre at (25, -6), 13 squares wide each way and 11 deep each way. A square is also part of the plot
// when it touches a street or the bridge, so that the streets which leave the town are kept.
export const PLOT = { centre: [25, -6], radius: [13, 11], origin: [12, -17] };
export function inPlot(c, r) {
  if (r < 0 || r >= ROWS || c < 0 || c >= COLS) return false;
  const x = 12 + c + 0.5, z = -17 + r + 0.5;
  if (c < 2 && GRID[r][c] !== 'road') return false;
  if (((x - 25) / 13) ** 2 + ((z + 6) / 11) ** 2 + Math.sin(x * 0.63 + z * 0.31) * 0.05 + Math.sin(z * 0.87 - x * 0.41) * 0.05 < 1) return true;
  for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const k = GRID[r + b] && GRID[r + b][c + a]; if (k === 'road' || k === 'bridge') return true; }
  return false;
}

// The named places, with the squares each one covers. The names are the labels on the map.
export const PLACES = {
  river: { name: 'River', squares: [[2, 0, 3, 21]] },
  bridge: { name: 'Bridge', squares: [BRIDGE] },
  square: { name: 'Square', squares: [[4, 9, 4, 13]] },
  crossStreet: { name: 'Cross Street', squares: [[0, 11, 24, 11]] },
  crossroads: { name: 'Crossroads', squares: [[13, 11, 13, 11]] },
  northSouthStreet: { name: 'The street to Studio Bay', squares: [[13, 1, 13, 21]] },
  hospitalRoad: { name: 'The road to the hospital', squares: [[20, 5, 20, 10]] },
  longRoad: { name: 'The long road', squares: [[22, 12, 22, 17], [16, 17, 22, 17]] },
  parkRoad: { name: 'Park road', squares: [[5, 14, 12, 14]] },
  shopsNorth: { name: 'Shops', squares: [[5, 9, 11, 9]] },
  shopsSouth: { name: 'Shops', squares: [[5, 13, 11, 13]] },
  clockTower: { name: 'Clock tower', squares: [[12, 10, 12, 10]] },
  noticeboard: { name: 'Noticeboard', squares: [[12, 12, 12, 12]] },
  riverHomesNorth: { name: 'River homes', squares: [[5, 5, 10, 7]] },
  riverHomesSouth: { name: 'River homes', squares: [[5, 15, 7, 18]] },
  school: { name: 'School', squares: [[14, 6, 17, 8]] },
  offices: { name: 'Offices', squares: [[21, 7, 23, 9]] },
  rise: { name: 'The rise', squares: [[15, 2, 21, 4]] },
  hospital: { name: 'Hospital on its rise', squares: [[16, 2, 19, 4]] },
  park: { name: 'Park, pond and bandstand', squares: [[9, 15, 12, 19]] },
  pond: { name: 'Pond', squares: [[10, 17, 10, 18]] },
  bandstand: { name: 'Bandstand', squares: [[12, 18, 12, 18]] },
  parkGate: { name: 'Park gate', squares: [[11, 15, 11, 15]] },
  depot: { name: 'Shuttle depot', squares: [[14, 13, 18, 14]] },
  farHomes: { name: 'Far homes', squares: [[16, 18, 20, 19]] },
  tallBlocks: { name: 'Tall blocks', squares: BLOCKS },
};
