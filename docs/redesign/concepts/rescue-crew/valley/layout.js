// The valley of Rescue Crew as plain data (DIRECTION.md section 4). No three.js here, so a Node script can read it.
//
// The board is 22 squares from west to east and 18 from north to south. Each square is 6 units. A square is written (column, row), counting
// columns from the west edge and rows from the north edge, both from 0. The world's x runs east and its z runs south; y is up.
//   sq(c, r)          the middle of square (c, r) as [x, z]
//   span(c0, c1, r0, r1)  the rectangle of the squares from (c0, r0) to (c1, r1), as { x, z, w, d } (middle, width along x, depth along z)
// PLACES holds every landmark of section 4; ROADS every road as a line of [x, z] points; CAMERAS the camera of each level's postcard.
export const SQ = 6, COLS = 22, ROWS = 18;
export const sq = (c, r) => [(c - 11) * SQ + SQ / 2, (r - 9) * SQ + SQ / 2];
export const span = (c0, c1, r0, r1) => { const [x0, z0] = sq(c0, r0), [x1, z1] = sq(c1, r1); return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: (c1 - c0 + 1) * SQ, d: (r1 - r0 + 1) * SQ }; };
// the plot of Rescue Crew on the world map: columns 6 to 15, rows 5 to 12 (the rest of the board is the edge of its neighbours, drawn as scenery)
export const PLOT = span(6, 15, 5, 12);

// the crew's five colours (level 0): none is yellow, coral or orange
export const COLOURS = { teal: '#1fa39a', purple: '#8a5cc8', blue: '#3d78d8', green: '#3c9a4c', pink: '#e2649a' };
export const CORAL = '#d65a48';   // the station and the vehicles

// The station: its group is placed so that the building stands on Beacon Hill at squares (11 to 12, 8 to 9) and faces south over the yard at (11 to 12, 10).
// The building is 17.6 units long, so it reaches a little past the two squares at each end (QUESTIONS.md, 1).
// Inside the station's own group, x runs east, z south, and the front wall (the doll's-house wall of Crisis Command) is at z = +3.5.
export const STATION = { at: [4.5, -1], front: 3.5, back: -3.5, west: -7.3, east: 10.3, floor: 3.4,
  rooms: { call: { x0: -7.3, x1: -1.8, y: 0 }, map: { x0: -7.3, x1: -1.8, y: 3.4 }, core: { x0: -1.8, x1: 1.8, y: 0 }, override: { x0: -1.8, x1: 1.8, y: 3.4 }, bays: { x0: 1.8, x1: 10.3, y: 0 }, deck: { x0: 1.8, x1: 10.3, y: 3.4 } },
  tower: { r: 4, floor: 10.2, height: 3.3 } };
export const HILL_TOP = 5;   // the height of Beacon Hill's top, where the station and the yard stand

// every landmark: where it is (squares and world), and how tall its main block is. kind says what builds it.
export const PLACES = {
  station: { ...span(11, 12, 8, 9), sq: [[11, 8], [12, 9]] },
  yard: { ...span(11, 12, 10, 10) },
  beaconCross: { x: sq(14, 9)[0], z: sq(14, 9)[1] },
  bridgeHill: { x: sq(16, 9)[0], z: sq(16, 9)[1] },
  keeperHut: { x: sq(17, 9)[0], z: sq(17, 9)[1] - 3.6 },
  bridge: { x: (sq(18, 9)[0] + sq(19, 9)[0]) / 2, z: sq(18, 9)[1], w: 14 },
  port: { x: sq(21, 9)[0] + 8, z: sq(21, 9)[1] },
  brookHouse: { ...span(13, 14, 11, 11), z: sq(13, 11)[1] + 1.4, d: 5 },
  mill: { x: sq(7, 12)[0], z: sq(7, 12)[1] + 1 },
  millPond: { x: sq(8, 13)[0] - 2, z: sq(8, 12)[1] + 5, r: 6.5 },
  millDrain: { x: sq(8, 14)[0], z: sq(8, 14)[1] },
  carPark: { x: sq(6, 11)[0], z: sq(6, 11)[1] + 1 },
  pineRow: { ...span(7, 9, 6, 6) },
  henHouse: { x: sq(9, 6)[0] + 1.5, z: sq(9, 6)[1] - 4.8 },
  schoolHall: { x: sq(15, 7)[0] + 1, z: sq(15, 7)[1] },
  healthHut: { x: sq(13, 6)[0], z: sq(13, 6)[1] },
  sledgingHill: { ...span(5, 6, 8, 9), top: 7.5 },
  pavilion: { x: sq(6, 10)[0], z: sq(6, 10)[1] },
  allotments: { ...span(9, 10, 13, 13) },
  farm: { ...span(15, 16, 13, 14) },
  ford: { x: sq(12, 14)[0], z: sq(12, 14)[1] },
  larchWood: { ...span(0, 6, 11, 17) },
  firStand: { x: sq(4, 13)[0], z: sq(4, 13)[1] },
  heronHut: { x: sq(2, 15)[0], z: sq(2, 15)[1] },
  bakery: { x: sq(15, 3)[0] - 1, z: sq(15, 3)[1] + 1 },
  ecoTown: { ...span(7, 18, 0, 2) },
  river: { x0: sq(18, 0)[0] - 3, x1: sq(19, 0)[0] + 3 },
};

// The roads, as lines of [x, z]. Each is a pale groove of packed snow, 3 units wide (town roads 3.4). The ploughed tracks of a level are drawn over them.
const P = (c, r, dx = 0, dz = 0) => { const [x, z] = sq(c, r); return [x + dx, z + dz]; };
export const ROADS = {
  town: { w: 3.4, pts: [P(14, 0, 0, -6), P(14, 3), P(14, 6), P(14, 9)] },
  bridge: { w: 3.4, pts: [P(14, 9), P(15, 9), P(16, 9), P(17, 9), P(18, 9, -3), P(19, 9, 3), P(21, 9, 6)] },
  mill: { w: 3, pts: [P(14, 9), P(14, 10, -1, 2), P(13, 11, 0, -2), P(11, 11, 0, -2.2), P(9, 11, 0, -2.4), P(7, 11, 0, -2.2), P(6, 11, 0, -1)] },
  hillside: { w: 3, pts: [P(11, 8, -2, 3.5), P(10, 7, 0, 1), P(9, 7, 0, 0), P(8, 7, 0, -1), P(7, 7, -2, -1)] },
  drive: { w: 3, pts: [P(14, 9), P(13, 9, 0, 3), P(12, 10, 0, -1.5)] },
  farm: { w: 3, pts: [P(12, 11, 1, -2.2), P(12, 12), P(12, 13), P(12, 14), P(13, 14, 0, -1.5), P(15, 13, -2, 2)] },
  pavilion: { w: 2.6, pts: [P(7, 11, 0, -2.2), P(6, 10, 2, 1), P(6, 10, 0, 0)] },
};
// the brook: from the hills in the north-west, past the car park's west side, under the mill drain, through the Ford and down to the sea
export const BROOK = [P(4, 6), P(5, 9, -1), P(5, 11, 1), P(6, 13, -1), P(7, 14, 1, 1.5), P(9, 14, 0, 2), P(12, 14, 0, 1), P(14, 15), P(16, 16), P(18, 17, -2)];

// The snow posts (DIRECTION.md section 3). Post 4 stands on the bridge hill and is stuck at 2 centimetres all day; Post 3 is on Town Road
export const POSTS = { 1: P(9, 7, 0, 2.6), 2: P(8, 12, 3, 4), 3: P(14, 5, 2.4, 0), 4: P(16, 9, 0, -2.6), 5: P(12, 13, 2.4, 0) };

// The camera of each level's postcard, at that level's time (DIRECTION.md section 16 and each brief's "Place, camera, time and light").
// eye and at are world positions; a camera inside the station is given in the station's own frame with room: true and turned into the world by valley.js.
export const CAMERAS = {
  // level 0: the watch tower at 6:30, looking east-north-east out of the three middle windows (QUESTIONS.md, 2: Mill Pond lies behind the tower)
  tower: { room: true, eye: [-0.6, 11.65, 1.6], at: [8.2, 8.6, -3.1], fov: 52, hour: 6.5 },
  // level 1: the Call Room at 7:30, seated at the desk, looking along it towards the glass front (south) and down to the yard
  call: { room: true, eye: [-4.4, 1.3, -3.1], at: [-4.6, 0.9, 3.5], fov: 54, hour: 7.5 },
  // level 2: the walkers' car park at 10:00, low, looking west into Larch Wood where the footprints lead
  carpark: { eye: [sq(6, 11)[0] + 4.6, 1.6, sq(6, 11)[1] + 2.6], at: [sq(6, 11)[0] - 4, 1.2, sq(6, 11)[1] + 0.6], fov: 50, hour: 10 },
  // level 2: the flying camera, 6 behind Scout and 3 above, looking forward and down over the wood towards Heron Hut
  flying: { eye: [sq(6, 11)[0] + 5, 14, sq(6, 11)[1] - 2], at: [sq(3, 14)[0], 2, sq(3, 14)[1]], fov: 50, hour: 10 },
  // level 3: the Map Room at 12:00, at the near edge of the Snow Table at a child's height, looking across and a little down
  map: { room: true, eye: [-4.55, 3.4 + 1.75, 2.2], at: [-4.55, 3.4 + 1.0, -1.2], fov: 50, hour: 12 },
  // level 4: the Override Room at 14:30, close, at the height of someone seated at the round table
  override: { room: true, eye: [0, 3.4 + 1.25, 1.9], at: [0, 3.4 + 1.0, -1.5], fov: 54, hour: 14.5 },
  // level 5: the whole station from outside, in front of it and a little above the yard, with the front wall open, at 15:30
  command: { room: true, eye: [1.4, 5.0, 15.3], at: [1.4, 4.9, 0], fov: 48, hour: 15.6 },
  // level 6: the yard at 18:00, at a child's height close to the brazier, looking across it at the station's open door
  yard: { room: true, eye: [0.9, 1.2, 12.6], at: [0.6, 1.9, 3.5], fov: 54, hour: 18 },
  // the valley map, the home of the joined game: from a high corner above the sea, looking north-west
  valley: { eye: [78, 62, 84], at: [-2, 0, -4], fov: 40, hour: 9 },
};
// where people and things stand in each postcard (each brief's "Place, camera, time and light"); in the station's frame when the camera is
export const STANDS = {
  tower: { ife: [1.64, 10.2, -1.18, -0.68], tally: [2.93, 10.2, 1.64, -1.58], maple: [2.2, 10.2, 2.45, -2.3], telescope: [1.16, 10.2, 0.66] },
  call: { sam: [-3.05, 0, -0.9, -2.3], tally: [-2.45, 0, 0.1, -2.6], maple: [-4.3, 0, 2.95, 3.14], bo: [-4.0, 0, 9.8, 3.0], plough: [-5.8, 0, 9.0, 0.4], truck: [-2.4, 0, 10.2, -0.3] },
  map: { ife: [-4.55, 3.4, -2.3, 0], bo: [-6.0, 3.4, -2.2, 0.2], lin: [-5.3, 3.4, -2.55, 0.1], kofi: [-3.8, 3.4, -2.55, -0.1], juno: [-3.05, 3.4, -2.2, -0.2], tally: [-2.3, 3.4, -2.3, -0.7] },
  override: { tally: [-1.0, 3.4, -0.9, 0.35], ife: [1.0, 3.4, -0.75, -0.6] },
  yard: { ife: [-1.6, -0.2], sam: [-1.3, -1.0], kofi: [-0.4, -1.5], bo: [0.6, -1.5], juno: [1.4, -1.0], lin: [1.7, -0.2] },
};

// ---- the shape of the land --------------------------------------------------------------------------------------------------------------
// heightAt(x, z) is the height of the snow at a point: Beacon Hill with its flat top, Sledging Hill, the bridge hill, the rise towards Eco Town,
// the river's channel, the brook's groove, Mill Pond and the sea along the south-east edge. WATER is the height of the river, the pond and the sea
export const WATER = -0.75;
const smooth = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const segDist = (px, pz, [ax, az], [bx, bz]) => { const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1, t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l2)); return Math.hypot(px - ax - dx * t, pz - az - dz * t); };
export const lineDist = (x, z, pts) => { let d = Infinity; for (let i = 0; i < pts.length - 1; i++) d = Math.min(d, segDist(x, z, pts[i], pts[i + 1])); return d; };
export const coastZ = (x) => 47 - 0.36 * (x - 8);
export const seaK = (x, z) => smooth(coastZ(x) - 1.5, coastZ(x) + 5, z) * smooth(4, 14, x);
export const riverK = (x) => smooth(PLACES.river.x0 - 1.5, PLACES.river.x0 + 2.5, x) * (1 - smooth(PLACES.river.x1 - 2.5, PLACES.river.x1 + 1.5, x));
export function heightAt(x, z) {
  // Beacon Hill: a flat top round the station and the yard, sloping away over about 13 units
  const hx = Math.max(0, Math.abs(x - 6.5) - 11), hz = Math.max(0, Math.abs(z - 2.5) - 10.5), hd = Math.hypot(hx, hz);
  let h = HILL_TOP * (1 - smooth(0, 14, hd));
  // Sledging Hill, the bridge hill and the low hills behind Pine Row
  const sl = Math.hypot((x - PLACES.sledgingHill.x) / 1.1, z - PLACES.sledgingHill.z); h = Math.max(h, PLACES.sledgingHill.top * (1 - smooth(0, 15, sl)));
  h += 2.4 * (1 - smooth(0, 8, Math.hypot(x - PLACES.bridgeHill.x, z - PLACES.bridgeHill.z)));
  h += 2.2 * smooth(-12, -30, z) * (1 - smooth(10, 30, Math.abs(x + 18)));
  // the land rises gently towards Eco Town in the north and the hills in the west, and rolls a little everywhere
  h += 1.4 * smooth(-30, -54, z) + 3.5 * smooth(-50, -80, x) + 0.35 * Math.sin(x * 0.11 + 1.3) * Math.sin(z * 0.13 + 0.4) + 0.2 * Math.sin(x * 0.31) * Math.cos(z * 0.27);
  // the far fields beyond the board rise into low white hills
  h += 6 * smooth(70, 130, -z) + 4 * smooth(90, 150, -x) + 3 * smooth(75, 140, x) * smooth(-10, -60, z);
  // the river's channel and the sea
  const rk = riverK(x); h = h * (1 - rk) + (WATER - 0.7) * rk;
  const sk = seaK(x, z); h = h * (1 - sk) + (WATER - 0.9) * sk;
  // the brook: a shallow groove with water at the bottom
  const bd = lineDist(x, z, BROOK); h -= 1.25 * (1 - smooth(0.6, 2.4, bd));
  // Mill Pond: a level bowl
  const pd = Math.hypot(x - PLACES.millPond.x, z - PLACES.millPond.z); const pk = 1 - smooth(PLACES.millPond.r - 1, PLACES.millPond.r + 3, pd); h = h * (1 - pk) + (WATER - 0.4) * pk;
  return h;
}
