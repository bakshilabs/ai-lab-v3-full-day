// Willow Quay as data: one grid, drawn twice (the Twin on its table, and the real town). DIRECTION.md, section 4.
// 24 squares from west to east (x 0 to 23) and 16 from north to south (y 0 to 15). A square is 25 metres across. Heights are in steps of half a metre.
// The plan gives the river rows 8 and 9 and also puts Low Street and the Quay on row 8. Both cannot be true, so the river is two squares wide (rows 8 and 9)
// from the west edge to Mill Brook and one square wide (row 9) past Low Street and the Quay. It is written in QUESTIONS.md.
export const W = 24, H = 16, N = W * H, STEP = 0.5;
export const at = (x, y) => y * W + x, inside = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
// heights. A dot is water (the river and the harbour); its bed is not needed, because its level is the river's own
const GROUND = [
  '888876788888888887766554',
  '887765678888888777766544',
  '776655667777666666665443',
  '665444456666767667755432',
  '564443454455556545655322',
  '443443444443354453433221',
  '455432234323233343332111',
  '333332122223212221111...',
  '........21111222211111..',
  '........................',
  '21233433441111111231....',
  '4223333323421211111011..',
  '325324313533221111000112',
  '322114342433211111000122',
  '563333454235331322111233',
  '444444444444443333333334',
];
// what covers each square: R roof, p paved, r road, g grass, t trees, m marsh, b brook, w water
const COVER = [
  'tttttbtttttttttttttttttt',
  'tttttbtttttttttttttttttt',
  'tttttbttttttRgRRgRRgRttg',
  'ttgggbgtttgtrrrrrrrrrggg',
  'ggRgRbRgRggtRgRtRRgRgtgg',
  'grrrrbrrrgggrgtgggggrggg',
  'gRgRgbrRRgRRrRgRrpRprggg',
  'grRrRrbrRRpRrRRRRpppprww'.slice(0, 24),
  'wwwwwwwwprrrrrrrrrppRpww',
  'wwwwwwwwwwwwwwwwwwwwwwww',
  'ggggggggggggrgggggggwwww',
  'grrrrrrrrrrrrrRrRgmmmmww',
  'gRpRgggpRpRprRrrrRmmmmgg',
  'gRpRgggRpRprrRgRgRmmmggg',
  'gggggggrgggrggggggmmgggg',
  'ggtgggtggggrggtggggttggg',
];
export const ground = Float32Array.from(GROUND.join(''), (c) => (c === '.' ? -1 : +c) * STEP);
export const origin = Float32Array.from(ground);
export const cover = COVER.join('').split('').map((c, i) => (GROUND.join('')[i] === '.' ? 'w' : c === 'w' ? 'g' : c));
export const isWater = cover.map((c) => c === 'w');
// harbour squares are at the level of the tide; the other water squares are the river, which runs east
export const isHarbour = cover.map((c, i) => c === 'w' && i % W >= 20);
// the old stone wall along the north bank, the bank of New Meadow and the kerbs round the dip in Mill Lane. Each entry is an edge between two squares, and holds water back for one step
const E = (x, y, side) => `${x},${y},${side}`;   // side: 'e' is the edge to the east, 's' the edge to the south
export const walls = new Set(); for (let x = 8; x <= 16; x++) walls.add(E(x, 8, 's')); for (let x = 0; x <= 11; x++) walls.add(E(x, 9, 's'));
for (let x = 17; x <= 20; x++) walls.add(E(x, 8, 's')); walls.add(E(20, 8, 'e')); walls.add(E(5, 6, 'e')); walls.add(E(6, 6, 's'));
// low garden walls and kerbs that turn water aside, found when the figures were tuned to the plan's table (tune.mjs)
for (const w of ["13,10,e", "14,6,s", "1,14,e", "17,5,s", "6,5,s", "18,7,e", "7,14,s", "19,5,s", "0,14,e", "17,4,e", "1,7,s", "16,13,s", "10,11,s"]) walls.add(w);
// the drains, on the map of 2009. The new storm drain under Mill Lane is only in the true town
export const drains = [[6, 6], [11, 8], [12, 8], [14, 8], [19, 7], [8, 11], [9, 6], [12, 5], [16, 11], [12, 7], [11, 6], [8, 12], [4, 14], [4, 12], [17, 6], [7, 7], [7, 10], [7, 4], [16, 8], [1, 11], [16, 3], [2, 7], [13, 14]];
export const newDrain = [6, 6];
// the five places of Rainfall Simulator, and the five key places of the nights
export const PLACES = { bakery: { at: [11, 8], doorstep: 15 }, quay: { at: [19, 8] }, heron: { at: [16, 11], doorstep: 10 }, school: { at: [8, 11], doorstep: 15 }, mill: { at: [6, 6] } };
export const KEY = { bakery: { at: [11, 8], doorstep: 15 }, health: { at: [14, 7], doorstep: 15 }, school: { at: [8, 11], doorstep: 15 }, heron: { at: [16, 11], doorstep: 10 }, pump: { at: [19, 8], doorstep: 20 } };
export const OFFICE = [18, 6], BRIDGE = 12;
// where the five key buildings themselves stand. The depth is measured on the street or the gate in front of three of them (KEY above), so a click on the bakery, the school or the pump house measures its own corner
export const HOUSE = { bakery: [11, 7], health: [14, 7], school: [8, 12], heron: [16, 11], pump: [20, 8] };
