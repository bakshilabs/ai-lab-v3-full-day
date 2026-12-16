// The Invention Yard as plain data (DIRECTION.md section 4). It imports nothing, so that a plain Node script can read it.
//
// The plot is 9 squares from west to east and 8 from north to south, and each square is 6 units, as in the other games.
// A square is written (column, row), counting columns from the west edge and rows from the north edge, both from 0.
// In the world, x grows to the east and z grows to the south; the middle of the plot is at x = 0, z = 0. A grown-up is 2 units tall.
//   toWorld(c, r)   the middle of a square (c and r may be fractions, so toWorld(6, 3.4) is a point inside square (6, 3))
//   rect(c1, r1, c2, r2)   the world rectangle that covers the squares from (c1, r1) to (c2, r2): { x1, x2, z1, z2, x, z, w, d }
export const SQ = 6, COLS = 9, ROWS = 8;
export const toWorld = (c, r) => [(c + 0.5) * SQ - COLS * SQ / 2, (r + 0.5) * SQ - ROWS * SQ / 2];
export const rect = (c1, r1, c2, r2) => { const x1 = c1 * SQ - COLS * SQ / 2, x2 = (c2 + 1) * SQ - COLS * SQ / 2, z1 = r1 * SQ - ROWS * SQ / 2, z2 = (r2 + 1) * SQ - ROWS * SQ / 2;
  return { x1, x2, z1, z2, x: (x1 + x2) / 2, z: (z1 + z2) / 2, w: x2 - x1, d: z2 - z1 }; };
export const PLOT = rect(0, 0, 8, 7);

// ---- the landmarks ---------------------------------------------------------------------------------------------------------------------
// The tower: a square brick tower of three storeys of 4 units, with the loft room on its roof and the iron tank above that.
// Its south face is at z = TOWER.face. The stairs zigzag up the right (east) half of the south face in three flights; the left half is a
// clear strip of brick, and above it the old loading beam sticks out with its pulley. The landings are at y = 4 (Mr Bao), 8 and 12 (the loft).
export const TOWER = (() => { const [x, z] = toWorld(6, 1); const w = 5.8, d = 5.4, face = z + d / 2 + 0.3;
  return { x, z: face - d / 2, w, d, face, x1: x - w / 2, x2: x + w / 2, storey: 4, storeys: 3, top: 12,
    loft: { y: 12, h: 3.1, x1: x - w / 2 + 0.3, x2: x + w / 2 - 1.2 }, tank: { y: 15.6, h: 3.0, r: 2.3 },
    // the clear strip on the left half of the south face, and the beam that sticks out above it (the rope hoist hangs from its pulley)
    strip: { x1: x - w / 2 + 0.25, x2: x - 0.15 }, beam: { x: x - w / 2 + 1.35, y: 14.4, out: 2.2 },
    // the stairs: each flight rises 4 units over `run` units, at `out` in front of the face; the landings run the width of the stairs
    stairs: { x1: x + 0.05, x2: x + w / 2 + 0.9, out: 1.25, width: 1.15, landing: 1.35 },
    doors: { bao: { x: x + 1.5, y: 4 }, loft: { x: x + 1.05, y: 12 } }, clock: { y: 17.1 } }; })();
export const COURT = rect(5, 2, 7, 3);                 // Tower Court, paved
export const BRIEF_BOARD = (() => { const [x, z] = toWorld(5, 3); return { x: x + 1.2, z: z - 2.6, ry: 0.44 }; })();   // in the left third of Crazy Brief's picture, its face turned to that camera
export const ROUND = rect(3, 3, 4, 4);                 // the open paved middle, with the bubble fountain
export const FOUNTAIN = { x: ROUND.x, z: ROUND.z };
export const STAGE = (() => { const [x, z] = toWorld(3, 2); return { x, z: z - 0.6, w: 5.2, d: 4.2, h: 1.1 }; })();   // the bandstand faces south onto the Round
export const LANE = { z: toWorld(0, 4)[1], x1: ROUND.x2 - 1, x2: PLOT.x2 + 6, w: 4.4 };   // Fair Lane, row 4, from the Round to the gate and on to the road
export const GATE = (() => { const [x, z] = toWorld(8, 4); return { x: PLOT.x2 - 0.6, z }; })();
export const TENT = (() => { const r = rect(2, 5, 3, 5); return { x: r.x, z: r.z + 0.2, r: 4.6, wall: 2.6, peak: 6.4, door: Math.atan2(-1, 1) }; })();   // the door faces north-east, to the tower
export const SHEDS = { juno: { c: 5, r: 5 }, child: { c: 6, r: 5 }, soup: { c: 7, r: 5 } };
for (const s of Object.values(SHEDS)) { const [x, z] = toWorld(s.c, s.r); Object.assign(s, { x, z: z - 0.3, w: 5.6, d: 4.2, h: 3.2 }); }   // shipping containers; the door is in the north wall, onto the lane
export const DOME = (() => { const r = rect(1, 1, 2, 2); return { x: r.x, z: r.z, r: 5.8, ring: 0.9, door: 0 }; })();   // the door faces east, to the Round
export const WALL_OF_FLOPS = (() => { const r = rect(3, 0, 5, 0); return { x1: r.x1 + 0.4, x2: r.x2 - 0.4, z: r.z - 1.2, h: 3.2 }; })();
export const PARTS_YARD = rect(7, 6, 8, 7);
// the far landmarks on the horizon, in world units (they are drawn small and pale by the haze)
export const HORIZON = { rocket: { x: 150, z: -95 }, skyTower: { x: -115, z: 120 }, festival: { x: 10, z: 135 } };

// ---- where the people stand in each level's picture (the briefs; a level places them itself) -------------------------------------------
// The cameras of the seven postcards and of the yard map. eye and at are [x, y, z]; fov is the vertical angle of view.
// Each is "about" where the brief puts it; QUESTIONS.md says where the builder moved one to make the brief's picture come out.
export const CAMERAS = {
  // 0, the opening: at a child's eye height on Fair Lane near the gate, looking west down the lane, Popper three steps away
  opening: { eye: [21.4, 1.3, 4.9], at: [6, 3.6, -3.6], fov: 46 },
  // 0, the shed view: across the lane from the child's shed, the grey door filling the middle third
  shed: { eye: [12.6, 1.35, -1.2], at: [12.2, 1.55, 6.6], fov: 44 },
  // 1, Crazy Brief: in Tower Court looking north at the south face, the foot of the stairs in the middle of the picture
  brief: { eye: [10.4, 1.35, 1.2], at: [11.0, 3.0, -12.2], fov: 48 },
  // 2, Idea Storm: inside the tent, looking down at about 40 degrees onto the turntable, towards the open flap and the tower
  storm: { eye: [-11.35, 2.75, 11.05], at: [-9.5, 0.75, 8.9], fov: 46 },
  // 3, Frankenstein Builder: into the child's shed through its long south side, as into a doll's house
  build: { eye: [12.0, 1.55, 17.6], at: [12.0, 1.5, 8.8], fov: 36 },
  // 4, Crash Test: low in the dome at the height of the control desk, looking a little up at the practice tower
  crash: { eye: [-17.9, 1.05, -6.9], at: [-13.6, 2.5, -14.2], fov: 50 },
  // 5, Inventor Showdown: in Tower Court looking north and up, the whole south face from the paving to the tank
  showdown: { eye: [9.8, 1.4, 3.4], at: [12.2, 6.6, -12.2], fov: 56 },
  // 6, The Prize-Giving: in the Round close to the front of the stage, looking north-east, the tower behind the stage at the right
  prize: { eye: [-9.6, 1.4, 1.6], at: [-0.6, 3.8, -11.8], fov: 50 },
  // the yard map: from a high corner in the south-west, looking north-east, the tower at the back right with the rocket beyond
  map: { eye: [-44, 44, 50], at: [1.5, 0, -3], fov: 34 },
};

// the hours of the fair day (DIRECTION.md section 4, "Time, weather and light through the hour")
export const HOURS = { opening: 9, brief: 9.5, storm: 11, build: 13.5, crash: 15.5, showdown: 18.5, prize: 20.5 };
