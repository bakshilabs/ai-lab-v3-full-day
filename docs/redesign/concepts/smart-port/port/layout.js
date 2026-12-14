// The plot of Smart Port as plain data (DIRECTION.md section 4, "The scale and the grid" and "The landmarks"). A Node script can read it, and
// port.js builds from it. The plot is 18 squares from west to east and 10 from north to south; a square is 6 units. Squares are (column, row),
// counting columns from the west edge and rows from the north edge, both from 0. In the world, x grows to the east and z grows to the south,
// so north is -z, and the quay top is at y = 0.
//
//   SQ, COLS, ROWS               the size of a square and of the plot
//   sq(c, r)                     the middle of a square in world units, as [x, z]
//   rect(c0, r0, c1, r1)         the world rectangle covering squares c0..c1, r0..r1: { x0, x1, z0, z1 }
//   PLACES                       every landmark with its squares and its rectangle (name: { c, r, ..., x0, x1, z0, z1, x, z })
//   QUAY_EDGE                    the z of the quay's edge over the harbour (the south edge of row 7)
//   CRANE_PLACES                 the six places on the rail, W1 to E2, each { x, z }, and RAIL_Z, the line of the rail
//   BERTHS                       the three berths, West, Middle and East, with the x of their middles and the ship lying there
//   PADS, TURNTABLE              the three set-down pads and the turntable of Container Sort
//   ROWS_OF_YARD                 the five rows of the yard, as Tally's rule names them (cold, safe, ship, fast, long)
//   TUBE                         the message tube's route as a list of points at waist height, with its stations
//   TIDE: tideY(hour)            the height of the harbour's water at a time (high 06:00, low 14:00, high again by 21:00), and COURSE, the
//                                height of one course of the quay wall's stone, so that "one more course each hour" can be seen
//   BOX                          the size of a box: 5.4 long, 2.4 high, 2.2 wide
//   SHIPS                        the size of each ship
export const SQ = 6, COLS = 18, ROWS = 10, X0 = -54, Z0 = -30;
export const sq = (c, r) => [X0 + SQ * c + SQ / 2, Z0 + SQ * r + SQ / 2];
export const rect = (c0, r0, c1 = c0, r1 = r0) => ({ x0: X0 + SQ * c0, x1: X0 + SQ * (c1 + 1), z0: Z0 + SQ * r0, z1: Z0 + SQ * (r1 + 1) });
const place = (c0, r0, c1, r1, more = {}) => { const R = rect(c0, r0, c1, r1); return { c: [c0, c1], r: [r0, r1], ...R, x: (R.x0 + R.x1) / 2, z: (R.z0 + R.z1) / 2, ...more }; };

export const PLACES = {
  portRoad: place(8, 0, 8, 0, { note: 'Port Road comes down from the clock tower of City Streets and enters from the north' }),
  westRoad: place(0, 2, 8, 2, { note: 'West Road runs west along row 2 to the river bridge and Rescue Crew' }),
  gate: place(8, 1, 8, 1, { note: "Rumble's gatehouse, two barriers, the gate sign and the gate's tube station" }),
  lorryPark: place(9, 1, 10, 1, { bays: 6 }),
  fastLane: place(8, 2, 9, 2),
  longStay: place(7, 3, 10, 5),
  tallyHut: place(8, 4, 8, 4),
  coldRow: place(4, 5, 6, 5, { plugs: 3 }),
  shipRow: place(11, 5, 13, 5),
  safeBay: place(14, 3, 15, 3),
  apron: place(3, 6, 14, 6),
  quay: place(3, 7, 14, 7),
  tower: place(2, 7, 2, 7),
  rollCall: place(3, 6, 4, 6),
  mast: place(2, 8, 2, 8),
  breakwaterNS: place(16, 7, 16, 9),
  breakwaterEW: place(10, 9, 16, 9),
  riverSteps: place(1, 5, 1, 5),
  river: place(0, 0, 1, 9),
  harbour: place(3, 8, 15, 9),
  quayShed: place(11, 6, 12, 6, { note: 'not named among the landmarks; Crane Scheduler\'s camera stands on its roof (QUESTIONS.md)' }),
};
// the five rows of the yard, by Tally's rule
export const ROWS_OF_YARD = { cold: PLACES.coldRow, safe: PLACES.safeBay, ship: PLACES.shipRow, fast: PLACES.fastLane, long: PLACES.longStay };
export const QUAY_EDGE = PLACES.quay.z1;                 // 18
export const RAIL_Z = PLACES.quay.z0 + 3;                // the crane rail runs along the middle of row 7
// six places on the rail, two in front of each berth (Crane Scheduler: W1, W2, M1, M2, E1, E2 from west to east)
export const BERTHS = { West: { c: [3, 6], x: -30 + 6 }, Middle: { c: [7, 10], x: 0 }, East: { c: [11, 14], x: 24 } };
BERTHS.West.x = (rect(3, 7).x0 + rect(6, 7).x1) / 2; BERTHS.Middle.x = (rect(7, 7).x0 + rect(10, 7).x1) / 2; BERTHS.East.x = (rect(11, 7).x0 + rect(14, 7).x1) / 2;
export const CRANE_PLACES = {}; for (const [n, b] of [['W', BERTHS.West], ['M', BERTHS.Middle], ['E', BERTHS.East]]) { CRANE_PLACES[n + '1'] = { x: b.x - 6, z: RAIL_Z }; CRANE_PLACES[n + '2'] = { x: b.x + 6, z: RAIL_Z }; }
export const PADS = { 1: { x: sq(7, 6)[0], z: sq(7, 6)[1] }, 2: { x: sq(8, 6)[0], z: sq(8, 6)[1], plug: true }, 3: { x: sq(9, 6)[0], z: sq(9, 6)[1] } };
export const TURNTABLE = { x: sq(6, 6)[0], z: sq(6, 6)[1] };
// the message tube, at waist height (y = 0.95) on iron posts: Beacon's mast, along the quay to Lofty's station at (8, 7), north through the yard
// to Tally's hut at (8, 4), north again to Rumble's gate at (8, 1), with a branch west to the tower
export const TUBE_Y = 0.95;
export const TUBE = {
  main: [[sq(2, 8)[0] + 1.5, 13.0], [-30, 13.0], [sq(8, 7)[0] - 2.4, 13.0], [sq(8, 7)[0] - 2.4, 6.2], [sq(8, 4)[0] - 2.4, sq(8, 4)[1] + 2.0], [sq(8, 4)[0] - 2.4, -22.0], [sq(8, 1)[0] - 2.4, sq(8, 1)[1] + 1.0]],
  branch: [[-30, 13.0], [-34, 13.0], [-34, 8.6], [PLACES.tower.x1 + 0.4, 8.6]],
  stations: { beacon: [sq(2, 8)[0] + 1.5, 13.0], lofty: [sq(8, 7)[0] - 2.4, 13.0], tally: [sq(8, 4)[0] - 2.4, sq(8, 4)[1] + 0.6], rumble: [sq(8, 1)[0] - 2.4, sq(8, 1)[1] + 1.0], tower: [PLACES.tower.x1 + 0.4, 8.6] },
};
// the tide: high water stands 1.0 below the quay top; from 10:00 it falls one course of stone each hour to low water at 14:00, and it rises
// again through the evening to high water by 21:00
export const COURSE = 0.45, HIGH = -1.0, LOW = HIGH - 4 * COURSE;
export function tideY(hour) { if (hour <= 10) return HIGH; if (hour <= 14) return HIGH - (hour - 10) * COURSE; if (hour >= 21) return HIGH; const k = (hour - 14) / 7; return LOW + (HIGH - LOW) * (0.5 - 0.5 * Math.cos(k * Math.PI)); }
export const BOX = { l: 5.4, h: 2.4, w: 2.2 };
export const SHIPS = { northernStar: { l: 24, w: 6.4 }, seaOtter: { l: 20, w: 6 }, puffin: { l: 16, w: 5 }, kittiwake: { l: 19, w: 5.8 }, hospitalBoat: { l: 6, w: 2.2 }, waterBus: { l: 8, w: 3 } };
// far things, for the skyline (world units, well outside the plot)
export const FAR = { clockTower: [10, -260], woods: [-150, -120], rocket: [60, -520], hospital: [-66, -2] };
