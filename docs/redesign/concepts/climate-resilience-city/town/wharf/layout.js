// layout.js: the Old Timber Wharf in figures. Blender reads the same figures from blender/layout.json, which layout-export.mjs writes from this file.
// The bank is 16 squares long and 5 deep. A square is 2 metres. x runs from west to east; z is 0 at the edge of the river and falls towards the town.
// The height is 0 at the river's usual level.
export const SQUARE = 2, COLS = 16, ROWS = 5;
export const WEST = -16, EAST = 16, BACK = -10;
// how high the bank is at each distance from the river: the lower two rows, the step, and the upper three rows
export const PROFILE = [[0, 0.42], [-3.98, 0.58], [-4.02, 1.04], [-10, 1.16], [-15.5, 1.2]];
// the river: its banks, and how high it stands in each weather. In a shower it comes over the edge and up the first row
export const RIVER = { near: 0, far: 30, bed: -1.5 };
export const LEVEL = { sun: 0, shower: 0.5 };
// Town Bridge, to the west of the bank
export const BRIDGE = { x: -27, wide: 6.5, arches: 3, deck: 3.1 };
// where the remains of the timber wharf stand in the river. Its boards stay above the river in a shower
export const JETTY = { x0: 6.5, x1: 13.5, out: 2.6, y: 0.6 };
// the stops of the walk along the bank
export const STOPS = 5;

/** The height of the bank at a distance from the river. */
export function height(z) {
  if (z >= PROFILE[0][0]) return PROFILE[0][1];
  for (let i = 1; i < PROFILE.length; i++) {
    const [z0, y0] = PROFILE[i - 1], [z1, y1] = PROFILE[i];
    if (z >= z1) return y0 + (y1 - y0) * (z - z0) / (z1 - z0);
  }
  return PROFILE.at(-1)[1];
}

/** The square at a point of the bank, as a number from 0 to 79, or -1. */
export function squareAt(x, z) {
  const i = Math.floor((x - WEST) / SQUARE), j = Math.floor(-z / SQUARE);
  return i >= 0 && j >= 0 && i < COLS && j < ROWS ? j * COLS + i : -1;
}
