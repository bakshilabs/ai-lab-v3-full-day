// Mars Signal Crisis: the plot, the places and the beams of Signal Ridge and the plain, as plain data (DIRECTION.md, section 4). It runs in plain Node.
// The plot is 18 squares from west to east and 12 from north to south; a square is 6 units; north is -z. [column, row] is counted from the north-west corner.
//   PLACES[id]   { at: [col, row], name, people }       name is the writer's word (N1)
//   BEAMS        [a, b, minutes, bars]                  the built beams, with the numbers of Signal Chase
//   ground(col, row)  the x and z of a square's place in units, with the middle of the plot at 0, 0
//   VIEWS[name]  the camera of each level, and at: the pixels, at 1280 by 720, where a brief puts each place. ridge.js stands every place on the ground under its pixel, so that a level finds
//                its targets where its brief says; the picture is as wide at both laptop sizes and only gains height at the larger one
export const SQUARE = 6, COLS = 18, ROWS = 12, PIC = { w: 1280, h: 530 };
export const PLACES = {
  house: { at: [8, 10], name: 'Signal House', people: true }, dish: { at: [10, 10], name: 'Big Dish' }, yard: { at: [6, 10], name: '' },
  north: { at: [6, 5], name: 'North Mast', mast: true }, crater: { at: [11, 7], name: 'Crater Mast', mast: true }, canyon: { at: [15, 5], name: 'Canyon Mast', mast: true, bowl: true }, far: { at: [11, 2], name: 'Far Mast', mast: true, bowl: true },
  green: { at: [3, 4], name: 'Greenhouse', people: true }, well: { at: [7, 2], name: 'Ice Well', people: true }, base: { at: [13, 9], name: 'the Base', people: true }, garage: { at: [9, 8], name: 'Rover Garage', people: true }, cliff: { at: [17, 3], name: 'Cliff Station', people: true }, field: { at: [14, 1], name: 'Landing Field', people: true } };
export const NET = ['green', 'north', 'well', 'far', 'field', 'cliff', 'canyon', 'crater', 'garage', 'base', 'house'];   // the eleven places of the network
export const PEOPLE = ['green', 'well', 'base', 'garage', 'cliff', 'field'];   // the six that send and receive for themselves
export const BEAMS = [['house', 'north', 2, 4], ['house', 'crater', 1, 4], ['north', 'crater', 1, 4], ['north', 'green', 1, 3], ['north', 'well', 1, 3], ['crater', 'base', 1, 3], ['crater', 'garage', 1, 2], ['crater', 'canyon', 3, 1], ['canyon', 'cliff', 1, 2], ['canyon', 'far', 1, 2], ['far', 'field', 1, 3], ['far', 'well', 1, 3]];
export const SKY = { kite: ['dish', 'canyon', 'far'], echo: ['canyon', 'far'] }, SKY_BARS = 2;
export const SEES = [['house', 'crater'], ['north', 'crater'], ['canyon', 'crater'], ['house', 'base'], ['house', 'garage'], ['base', 'garage'], ['far', 'cliff'], ['field', 'cliff']];   // the pairs a field dish can join
export const FORKS = { ridge: [13, 6], north: [8, 4] };
export const COLOURS = { sky: '#4aa8ec', rose: '#f07ba6', leaf: '#55b04e', violet: '#9a6be0' };   // the child's four
export const SHAPE_NAMES = ['circle', 'triangle', 'square', 'star', 'moon', 'drop'];
export const PORTS = { ridge: 9480, level: (n) => 9481 + n, game: 9490 };
export const ground = (c, r) => [(c + 0.5 - COLS / 2) * SQUARE, (r + 0.5 - ROWS / 2) * SQUARE];
export const same = (p, a, b) => (p[0] === a && p[1] === b) || (p[0] === b && p[1] === a);
// eye: above the plain at y 0. fov is the upright angle for a picture of 1280 by 530. horizon: the y of the horizon in that picture; the camera is then level with its picture moved up or down, so that upright things stay upright
// The table's Rover Garage stands 4 pixels right of and 7 above the brief's place, because the brief's own two places for it and the Signal House are 76 pixels apart and it asks for 84.
export const VIEWS = {
  table: { look: 'afternoon', eye: [0, 2.1, 0], top: 0.9, fov: 38, horizon: 40,
    at: { green: [373, 270], north: [501, 307], well: [543, 197], far: [714, 197], field: [842, 160], cliff: [970, 233], canyon: [885, 307], crater: [714, 380], garage: [633, 410], base: [799, 453], house: [586, 480] } },
  relay: { look: 'sunset', eye: [0, 13, 0], fov: 36, horizon: 92, sunAt: [168, 66], plot: { sq: 13, west: -92, north: -165, mid: [0, -80] },
    at: { green: [215, 315], north: [400, 300], well: [470, 200], far: [760, 190], field: [960, 175], cliff: [1200, 215], canyon: [1090, 270], crater: [860, 340], garage: [700, 410], base: [930, 440], house: [640, 490] } },
  night: { look: 'night', eye: [0, 8, 0], fov: 36, horizon: 150, plot: { sq: 12, west: -100, north: -170, mid: [0, -75] }, columns: [250, 440, 630, 820, 1010], notches: [368, 432, 496],
    at: { green: [150, 268], well: [330, 205], north: [420, 250], garage: [610, 292], far: [560, 200], crater: [760, 268], base: [905, 300], canyon: [830, 208], field: [985, 200] } },
  orders: { look: 'evening', eye: [0, 15, 0], fov: 40, horizon: 150, at: {} },
  rover: { look: 'low', eye: [0, 2.6, 0], fov: 40, horizon: 128, at: {} },
  yard: { look: 'day', eye: [0, 1.5, 0], fov: 38, horizon: 230, at: {} },
  dawn: { look: 'dawn', eye: [0, 1.15, 0], fov: 46, horizon: 365, rings: { line: [1010, 150], kite: [700, 130], earth: [380, 250], first: [520, 330], empty: [1150, 320] }, at: {} },
  studio: { look: 'morning', eye: [0, 17, 0], fov: 38, horizon: 95, plot: { sq: 13, west: -95, north: -165, mid: [0, -85] },
    at: { green: [250, 290], well: [470, 205], base: [860, 330], field: [980, 185], cliff: [1130, 235], garage: [560, 360] } },
  proof: { look: 'night', eye: [0, 2, 0], fov: 40, horizon: 380, at: {} },
  map: { look: 'day', eye: [0, 0, 0], fov: 30, horizon: 100, plot: { sq: 6, west: -54, north: -36, mid: [0, 0] }, at: {} } };
