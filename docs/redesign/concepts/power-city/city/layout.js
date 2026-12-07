// Power City as plain data (DIRECTION.md section 4). Nothing here imports three.js, so a plain Node script can read it.
// One square is 6 units. East is +x and south is +z. The grid is 28 columns (0 to 27) by 22 rows (0 to 21).
// The middle of the square in column c and row r is at x = (c - 14) * 6 and z = (r - 11) * 6.
export const SQ = 6, COLS = 28, ROWS = 22;
export const toWorld = (c, r) => [(c - 14) * SQ, (r - 11) * SQ];
export const toSquare = (x, z) => [Math.round(x / SQ + 14), Math.round(z / SQ + 11)];
// a square is in the plot when it lies inside the oval of the world map
export const inPlot = (c, r) => ((c + 0.5 - 14) / 14) ** 2 + ((r + 0.5 - 11) / 10.5) ** 2 < 1;
// the rectangle in world units of the squares from (c1, r1) to (c2, r2), both included
export const rect = (c1, r1, c2, r2) => ({ x1: (c1 - 14) * SQ - 3, x2: (c2 - 14) * SQ + 3, z1: (r1 - 11) * SQ - 3, z2: (r2 - 11) * SQ + 3 });
const P = (c1, r1, c2, r2, h, extra = {}) => { const q = rect(c1, r1, c2, r2); return { cols: [c1, c2], rows: [r1, r2], ...q, x: (q.x1 + q.x2) / 2, z: (q.z1 + q.z2) / 2, w: q.x2 - q.x1, d: q.z2 - q.z1, h, ...extra }; };

// Every landmark of section 4, with its squares, its rectangle in world units, its middle and its height.
export const PLACES = {
  gridHall: P(15, 9, 16, 10, 30, { balcony: 12, watchFloor: 25.4, roof: 30.4 }),
  canal: P(4, 11, 23, 11, 0, { water: -0.32 }),   // the water stands high, just under the quays, so that a child's eye on the square sees it
  copperBridge: P(14, 11, 14, 11, 1.2),
  canalSquare: P(15, 12, 17, 13, 0),
  jarHall: P(18, 9, 20, 10, 14),
  bigWheel: P(18, 12, 18, 13, 16),
  glasshouses: P(20, 12, 24, 13, 5),
  lanternStreet: P(7, 14, 13, 14, 0),
  ecoRoad: P(15, 14, 27, 14, 0),
  powerRoad: P(14, 3, 14, 20, 0),
  skyRoad: P(15, 3, 27, 3, 0),
  lanternQuarter: P(9, 15, 12, 18, 12),
  school: P(9, 13, 10, 13, 7),
  tallHouse: P(11, 13, 11, 13, 12),
  bakery: P(12, 13, 12, 13, 9),
  cornerHouse: P(8, 13, 8, 13, 9),
  tramStop: { x: -18, z: 17.4 },
  neonRowWest: P(13, 15, 13, 18, 6),
  neonRowEast: P(15, 15, 15, 18, 6),
  tramDepot: P(19, 15, 20, 16, 6),
  hospital: P(10, 8, 11, 9, 15),
  waterTower: P(22, 15, 22, 15, 18),
  stadium: P(19, 5, 22, 7, 8, { masts: 16 }),
  windyRidge: P(2, 5, 5, 15, 12, { steps: [4, 8, 12] }),
  weatherMast: { ...P(4, 12, 4, 12, 8), mast: 14 },
  sunTerraces: P(5, 15, 8, 18, 6, { steps: [2, 4, 6] }),
  engineHouse: P(23, 16, 24, 17, 7, { chimney: 16 }),
};
// The ground of each step of Windy Ridge: column 5 is 4 high, column 4 is 8 high, columns 2 and 3 are 12 high (QUESTIONS.md, choice 2)
export const ridgeStep = (c) => (c >= 5 ? 4 : c === 4 ? 8 : 12);
// The six wind turbines stand on the top step, along columns 2 and 3, 22 high from the top of the ridge
export const TURBINES = [[3, 5], [2, 7], [3, 9], [2, 11], [3, 13], [2, 15]].map(([c, r]) => { const [x, z] = toWorld(c, r); return { x: x + 1.5, z, base: 12, h: 22 }; });

// Districts: everything that lights as one, in the order of the uniform that lights windows. A level lights a district with city.light(name, k)
export const DISTRICTS = ['homes', 'school', 'bakery', 'shops', 'square', 'wheel', 'glasshouses', 'trams', 'water', 'stadium', 'hospital', 'gridHall', 'jarHall', 'workshops', 'ridge', 'terraces'];
export const D = Object.fromEntries(DISTRICTS.map((n, i) => [n, i]));

// The light lines (section 4, "The beads of light"): raised lines 5 units up on slim copper posts. Each runs from the first point to the last.
// The four lines in end at the Grid Hall's junction on the north quay; the lines out start there.
// Each point is [x, z] at 5 units up, or [x, z, y]. A fourth item 'w' means the stretch from that point to the next hangs from the walls, with no posts.
// Lines that share a stretch share one glass tube there, so that the corridors stay tidy; their beads run together in it.
const HUB = [18, -2.2];
export const LINE_Y = 5;
export const LINES = {
  // lines in
  ridge: [[-63, -8, 17], [-56, -7, 13], [-50, -6, 9], [-46, -2.2], [-30, -2.2], [-12, -2.2], [2, -2.2], HUB],
  terraces: [[-41, 23, 11], [-44, 14], [-44, 2.4], [-26, 2.4], [-4, 2.4], [-4, -2.2], [2, -2.2], HUB],
  jars: [[23.2, -6.2], [20.6, -4], HUB],
  // (the lines to the east of the square run down the lane at x 29, between the Big Wheel and the glasshouses, so that none crosses the square in front of the opening's camera)
  engine: [[52.5, 25.5, 9.2], [46, 17.2], [29, 17.2], [29, 2.4], [18.6, 2.4], HUB],
  // lines out, from the junction to each district
  homes: [HUB, [2, -2.2], [-4, -2.2], [-4, 2.4], [-7, 6], [-7, 15.3, 8.2, 'w'], [-36, 15.3, 8.2], [-38, 22], [-38, 33]],
  school: [HUB, [2, -2.2], [-4, -2.2], [-4, 2.4], [-26, 2.4], [-27, 7.4]],
  shops: [HUB, [2, -2.2], [1.6, 2.4], [2.4, 8], [2.4, 22], [2.4, 46]],
  square: [HUB, [18.6, 2.4], [20.4, 4.4]],
  wheel: [HUB, [18.6, 2.4], [21.6, 6.4]],
  glasshouses: [HUB, [18.6, 2.4], [29, 2.4], [32, 2.4], [35.5, 3.4]],
  trams: [HUB, [18.6, 2.4], [29, 2.4], [29, 17.2], [31.5, 17.2], [31.5, 20.4]],
  water: [HUB, [18.6, 2.4], [29, 2.4], [29, 17.2], [46, 17.2], [47.5, 20.6]],
  stadium: [HUB, [18, -9], [18, -17.5], [28, -18.6], [31, -20.6]],
  hospital: [HUB, [2, -2.2], [-12, -2.2], [-14, -6], [-16, -8.6]],
};
export const LINES_IN = ['ridge', 'terraces', 'jars', 'engine'];
export const HUB_AT = HUB;

// Where the cameras of the levels stand (the briefs), so that the demonstration page and the levels agree. Each is { eye, at, fov, hour }.
// Where the brief gives no point to look at, the point here is the plainest one that shows what the brief lists (QUESTIONS.md).
export const CAMERAS = {
  opening: { eye: [12, 2.2, 16], at: [14, 5.6, -12], fov: 55, hour: 18.6 },
  // Lantern Street: the brief's eye with a field of view of 38, so that the three fronts fill the picture (director, settled)
  lanternStreet: { eye: [-21, 3, 31], at: [-21, 3.4, 15], fov: 38, hour: 6 },
  ridge: { eye: [-30, 5, 52], at: [-50, 9, 12], fov: 50, hour: 10 },
  // the Jar Hall looks a little less upwards, at jars 5.6 high (director, settled)
  jarHall: { eye: [30, 1.6, -13.6], at: [30, 4.2, -3], fov: 55, hour: 15 },
  // the balcony camera stands right at the rail, so that the rail runs along the bottom edge and the balance can stand on it in the lower
  // middle, and it looks down over the square (QUESTIONS.md)
  balcony: { eye: [9.5, 13.5, -0.8], at: [2, 3.5, 30], fov: 55, hour: 18 },
  // the Watch Room cameras stand near the glass, 2 units in from each window, so that the hospital and the Jar Hall can be seen (director,
  // settled); Amara stands at the left edge of the west view and the Forecaster at the right edge of the east view. They use a shifted
  // lens (shift: true, see shiftLens in city.js), so that the window bars stand upright while the view looks down.
  watchWest: { eye: [6.0, 27.2, -9.6], at: [-30, 11, -11], fov: 60, hour: 23, shift: true },
  watchEast: { eye: [12.0, 27.2, -9.6], at: [44, 12.5, -4], fov: 60, hour: 23, shift: true },
  // both roof views stand at the same point beside the beacon (not behind it), so that the turn between them is a turn on the spot
  roofWest: { eye: [11, 32.45, -12.8], at: [-40, 24, -11], fov: 55, hour: 19 },
  roofEast: { eye: [11, 32.45, -12.8], at: [80, 20, -2], fov: 70, hour: 19 },
  map: { eye: [42, 30, 60], at: [2, 3, 0], fov: 42, hour: 19.6 },
};

// The towns beyond the plot (section 4 and section 14), as a bearing from the Grid Hall in degrees (0 is east, positive is to the south)
// and a distance in units. They are drawn a little larger than life.
export const NEIGHBOURS = {
  skyTower: { bearing: -38, dist: 250, h: 70 },
  clockTower: { bearing: -14, dist: 300, h: 34 },
  ecoTown: { bearing: 6, dist: 175, h: 10 },
  rangerStation: { bearing: 26, dist: 235, h: 14 },
  redBarn: { bearing: 52, dist: 215, h: 16 },
};
