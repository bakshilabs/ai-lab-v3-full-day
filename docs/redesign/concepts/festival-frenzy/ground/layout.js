// The festival ground as plain data (DIRECTION.md section 4). Nothing here needs three.js, so a Node script can read it.
// Cells are half a square: 20 from west to east and 16 from north to south, each 3 units. A cell is written [column, row], counting columns
// from the west edge and rows from the north edge, both from 0. North is -z in the world. Walking distances are counted in cells, across and down added.
//   cellX(c), cellZ(r), toWorld([c, r]) -> [x, z]      the middle of a cell in world units
//   toCell(x, z) -> [c, r]                              the cell under a point
//   dist(a, b)                                          the walking distance in cells between two cells, across and down added
//   inPlot(c, r)                                        true for a cell inside the oval plot
//   KINDS, KIND (colour, picture sign, flag shape), ATTRACTIONS (Tip's fixed order), A (by id), LANDMARKS, PATHS, PATH_CELLS, BENCHES, POSTS, ROOMS
export const CELL = 3, COLS = 20, ROWS = 16;
export const cellX = (c) => (c + 0.5) * CELL - (COLS * CELL) / 2;
export const cellZ = (r) => (r + 0.5) * CELL - (ROWS * CELL) / 2;
export const toWorld = ([c, r]) => [cellX(c), cellZ(r)];
export const toCell = (x, z) => [Math.floor((x + (COLS * CELL) / 2) / CELL), Math.floor((z + (ROWS * CELL) / 2) / CELL)];
export const dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
// The plot is drawn as a rounded oval (a superellipse of power 4), so that the corner cells the direction uses (Mirror Pond, the Kite Workshop, the Maze
// of Mirrors) lie inside it. The direction says "a small oval"; QUESTIONS.md records this choice.
export const PLOT = { halfX: 10.45, halfZ: 8.45, power: 4 };
export const inPlot = (c, r) => Math.pow(Math.abs(c + 0.5 - COLS / 2) / PLOT.halfX, PLOT.power) + Math.pow(Math.abs(r + 0.5 - ROWS / 2) / PLOT.halfZ, PLOT.power) <= 1;

// ---- the five kinds: each has a colour, a picture sign and a flag shape, so that a kind is never told by colour alone (DIRECTION.md section 3) ----
export const KINDS = ['music', 'games', 'food', 'sport', 'making'];
export const KIND = {
  music: { colour: '#7b52c9', sign: 'note', flag: 'round', name: 'music' },
  games: { colour: '#14a3a0', sign: 'joystick', flag: 'square', name: 'games' },
  food: { colour: '#f0705a', sign: 'fork', flag: 'triangle', name: 'food' },
  sport: { colour: '#4fae3e', sign: 'ball', flag: 'pennant', name: 'sport' },
  making: { colour: '#2f5fb8', sign: 'brush', flag: 'swallow', name: 'making' },
};
// cream, and the canvas stripes of the festival (DIRECTION.md section 4, "The look"). The button yellow is never used on the ground.
export const CREAM = '#f6ecd6', CORAL = '#f0705a', TEAL = '#14a3a0', VIOLET = '#7b52c9', LEAF = '#4fae3e', DEEP = '#2f5fb8';
export const EMBLEMS = ['kite', 'wave', 'leaf', 'drum'];
export const EMBLEM_COLOUR = { kite: VIOLET, wave: TEAL, leaf: LEAF, drum: CORAL };

// ---- the twenty attractions, in Tip's fixed order within each kind (DIRECTION.md section 4) -------------------------------------------------------
// cell: where it stands (used for walking distances); front: the path cell a visitor stands on to watch it; face: which way its front looks
// ('n', 's', 'e', 'w'); who: the one or two people who run it; act: the small act it performs when it is looked at.
export const ATTRACTIONS = [
  { id: 'mainStage', name: 'the Main Stage', kind: 'music', cell: [9, 2], front: [9, 3], face: 's', who: 'the Brass Badgers', act: 'brass' },
  { id: 'drumCircle', name: 'the Drum Circle', kind: 'music', cell: [3, 3], front: [3, 4], face: 's', who: 'a drummer', act: 'drum' },
  { id: 'littleStage', name: 'the Little Stage', kind: 'music', cell: [5, 6], front: [5, 7], face: 's', who: 'Luna Loop', act: 'loop' },
  { id: 'ukuleleTree', name: 'the Ukulele Tree', kind: 'music', cell: [7, 11], front: [7, 10], face: 'n', who: 'a ukulele player', act: 'strum' },
  { id: 'pixelTent', name: 'the Pixel Tent', kind: 'games', cell: [15, 11], front: [15, 10], face: 'n', who: 'two players with one giant controller', act: 'controller' },
  { id: 'mazeOfMirrors', name: 'the Maze of Mirrors', kind: 'games', cell: [17, 13], front: [17, 12], face: 'n', who: 'a guide with a wobbling mirror', act: 'mirror' },
  { id: 'giantChess', name: 'Giant Chess', kind: 'games', cell: [12, 11], front: [12, 10], face: 'n', who: 'a player carrying a knight', act: 'knight' },
  { id: 'robotRace', name: 'the Robot Race', kind: 'games', cell: [16, 9], front: [16, 10], face: 's', who: 'a racer with a toy robot', act: 'robot' },
  { id: 'pizzaWheel', name: 'the Pizza Wheel', kind: 'food', cell: [11, 8], front: [11, 8], face: 's', who: 'a cook spinning dough', act: 'pizza' },
  { id: 'noodleCart', name: 'the Noodle Cart', kind: 'food', cell: [8, 8], front: [8, 8], face: 's', who: 'a noodle cook', act: 'noodles' },
  { id: 'iceLollyLab', name: 'the Ice Lolly Lab', kind: 'food', cell: [6, 8], front: [6, 8], face: 's', who: 'a maker with a tray of lollies', act: 'lolly' },
  { id: 'fruitKebabBar', name: 'the Fruit Kebab Bar', kind: 'food', cell: [13, 8], front: [13, 8], face: 's', who: 'a kebab maker', act: 'kebab' },
  { id: 'goalWall', name: 'the Goal Wall', kind: 'sport', cell: [16, 3], front: [16, 4], face: 's', who: 'a goalkeeper', act: 'dive' },
  { id: 'climbingWall', name: 'the Climbing Wall', kind: 'sport', cell: [17, 5], front: [16, 5], face: 'w', who: 'a climber', act: 'climb' },
  { id: 'skippingSquare', name: 'the Skipping Square', kind: 'sport', cell: [14, 5], front: [14, 4], face: 'n', who: 'two skippers', act: 'skip' },
  { id: 'hoopLane', name: 'Hoop Lane', kind: 'sport', cell: [15, 7], front: [15, 8], face: 's', who: 'a hoop spinner', act: 'hoop' },
  { id: 'potteryWheel', name: 'the Pottery Wheel', kind: 'making', cell: [3, 11], front: [3, 10], face: 'n', who: 'a potter', act: 'pot' },
  { id: 'badgeBench', name: 'the Badge Bench', kind: 'making', cell: [5, 12], front: [5, 11], face: 'n', who: 'a badge maker', act: 'badge' },
  { id: 'kiteWorkshop', name: 'the Kite Workshop', kind: 'making', cell: [2, 13], front: [2, 12], face: 'n', who: 'a kite painter', act: 'kite' },
  { id: 'paintWall', name: 'the Paint Wall', kind: 'making', cell: [4, 9], front: [4, 10], face: 's', who: 'a painter', act: 'paint' },
];
export const A = Object.fromEntries(ATTRACTIONS.map((a) => [a.id, a]));
export const ofKind = (k) => ATTRACTIONS.filter((a) => a.kind === k);

// ---- the landmarks (DIRECTION.md section 4, "The landmarks") -------------------------------------------------------------------------------------
export const LANDMARKS = {
  gate: { cell: [10, 15] },                         // the gate arch, in the middle of the south edge
  balloon: { cell: [12, 15], height: 12.5 },        // the tied balloon, four storeys above the gate (a storey is about 3.1 units)
  tipHome: { cell: [10, 13] },                      // Tip's home post, just inside the gate
  turntable: { cell: [7, 14], across: 5 },          // the Taster Turntable, 5 units across
  crewTent: { cell: [13, 14] },                     // the crew tent with Marlo's planning table
  mainStage: { cells: [[7, 0], [12, 2]] },          // fills columns 7 to 12 and rows 0 to 2
  plaza: { cells: [[7, 3], [12, 4]] },
  bigBoard: { cell: [13, 3] },
  buzzWall: { cell: [6, 3] },
  lookout: { cell: [14, 2], height: 15.5 },         // the platform is five storeys up
  bigWheel: { cells: [[1, 7], [2, 9]] },
  mirrorPond: { cells: [[17, 0], [18, 1]] },
  boathouse: { cell: [18, 1] },
  bubble: { cell: [15, 10] },                       // where Bo's bubble stands in The Bubble
};
export const LAND = LANDMARKS;

// ---- the paths. Each is a list of cells joined in straight lines across and down. width is in units ---------------------------------------------
// The Long Walk is two cells wide (columns 9 and 10); Ribbon Row runs along row 8. Every attraction is joined to one of the two by a smaller path.
export const PATHS = {
  longWalk: { width: 6, two: true, cells: [[9.5, 15], [9.5, 5]] },
  ribbonRow: { width: 2.6, two: true, cells: [[3, 8], [17, 8]] },
  plaza: { area: [[7, 3], [12, 4]] },
  westLane: { width: 2, cells: [[8, 10], [2, 10]] },
  gameLane: { width: 2, cells: [[11, 10], [17, 10]] },
  drumSpur: { width: 1.8, cells: [[6, 4], [3, 4]] },
  littleSpur: { width: 1.8, cells: [[5, 7.6], [5, 6.9]] },
  sportLane: { width: 2, cells: [[13, 4], [16, 4], [16, 8]] },
  pondPath: { width: 1.6, cells: [[16, 4], [17, 4], [17, 2], [18, 2]] },
  turntableSpur: { width: 1.8, cells: [[9, 14], [8, 14]] },
  tentSpur: { width: 1.8, cells: [[10, 14], [12, 14]] },
  badgeSpur: { width: 1.4, cells: [[5, 10], [5, 11]] },
  kiteSpur: { width: 1.4, cells: [[2, 10], [2, 12]] },
  mazeSpur: { width: 1.4, cells: [[17, 10], [17, 12]] },
  wheelSpur: { width: 1.8, cells: [[3, 8], [2.6, 8]] },
};
// every cell a path passes through, as "c,r" strings (the plaza included)
export const PATH_CELLS = (() => { const s = new Set();
  for (const p of Object.values(PATHS)) { if (p.area) { for (let c = p.area[0][0]; c <= p.area[1][0]; c++) for (let r = p.area[0][1]; r <= p.area[1][1]; r++) s.add(`${c},${r}`); continue; }
    for (let i = 0; i + 1 < p.cells.length; i++) { const [a, b] = [p.cells[i], p.cells[i + 1]], n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) * 2);
      for (let k = 0; k <= n; k++) { const c = a[0] + (b[0] - a[0]) * k / n, r = a[1] + (b[1] - a[1]) * k / n, half = (v) => Math.abs(v - Math.floor(v) - 0.5) < 0.01;
        for (const cc of half(c) ? [Math.floor(c), Math.ceil(c)] : [Math.round(c)]) for (const rr of half(r) ? [Math.floor(r), Math.ceil(r)] : [Math.round(r)]) s.add(`${cc},${rr}`); } } }
  return s; })();

// ---- benches, where a visitor at their limit sits down: [column, row, which side of the path ('n', 's', 'e', 'w')] ---------------------------------
export const BENCHES = [[8, 12, 'w'], [11, 11, 'e'], [8, 6, 'w'], [11, 6, 'e'], [4, 7, 'n'], [7, 9, 's'], [12, 9, 's'], [14, 9, 's'], [6, 11, 's'], [13, 5, 'w'], [17, 7, 'e'], [12, 13, 'n'], [3, 9, 'n'], [16, 11, 's']];
// ---- the eight Tip posts at the path junctions: [column, row] of the corner they stand on -------------------------------------------------------
export const POSTS = [[8.6, 8.6], [11.4, 7.4], [8.6, 10.6], [11.4, 10.6], [8.6, 13.4], [11.4, 5.4], [16.6, 8.6], [5.6, 7.4]];

// ---- how many each place holds in Go Viral! (levels/4-go-viral/BRIEF.md) ----------------------------------------------------------------------------
export const ROOMS = { mainStage: 200, littleStage: 60, pizzaWheel: 60, pixelTent: 60, climbingWall: 40 };

// ---- the places beyond the hedge (DIRECTION.md section 4, "Beyond the hedge"), as world positions far outside the plot ------------------------------
export const BEYOND = {
  clockTower: { at: [95, -10], label: 'City Streets' },     // east
  skyTower: { at: [-80, -95], label: 'Sky Routes' },        // north-west
  ecoRoofs: { at: [-75, 70], label: 'Eco Town' },           // south-west
  turbines: { at: [-190, 10], label: 'Power City' },        // far west
  oddLight: { at: [10, -130] },                              // to the north, where Impossible Inventions lies (used by the finale only)
};

// ---- the cameras of the eight postcards: one for each level at that level's time, and the home view (DIRECTION.md section 15) ------------------------
// eye and at are world positions [x, y, z]; fov is the vertical angle. Levels own their cameras; these are the ground builder's reading of each brief.
export const CAMERAS = {
  opening: { hour: 14.5, eye: [1.8, 1.3, 25.9], at: [-6.0, 1.55, 15.0], fov: 52 },
  lineup: { hour: 15, eye: [-1.0, 1.3, 19.5], at: [-12.0, 2.1, 19.5], fov: 36 },
  routes: { hour: 16.5, eye: [10.5, 2.4, 20.9], at: [10.5, 1.0, 18.0], fov: 50 },
  bubble: { hour: 18, eye: [18.1, 0.85, 9.0], at: [12.1, 1.2, 1.0], fov: 60 },
  viral: { hour: 19.5, eye: [15.6, 19.0, -18.6], at: [-12.0, 0, -4.0], fov: 64 },
  fake: { hour: 21, eye: [-5.4, 1.3, -12.8], at: [-11.3, 2.3, -14.2], fov: 52 },
  finale: { hour: 21.5, eye: [0, 1.3, -6.0], at: [0, 5.0, -22.0], fov: 56 },
  home: { hour: 14.5, eye: [7.5, 15.1, 25.8], at: [-1.5, 0, -5.0], fov: 56 },
};
