// The sandy shelf of My Underwater Research Station: where everything stands, for the game's code and for Blender.
// layout-export.mjs writes this file as blender/layout.json, and blender/build.py reads that, so a place is written down once.
// x is to the east (right), y is up and z is to the south (towards the first camera), in metres.

// ---- the ground ------------------------------------------------------------------------------------------------------------------
// The height of the sand is the sum of some long waves and some ramps, so that the browser and Blender work out the same number.
// a wave: [how high, along x, along z, where it begins]
export const WAVES = [[0.045, 0.9, -0.6, 0], [0.035, -0.5, -1.7, 1], [0.02, 1.9, 1.3, 2.2]];
// a ramp: [the direction's x, its z, where it begins, where it ends, how much it rises]
export const RAMPS = [
  [1, 0, 4.4, 8.5, 0.75],      // the coral garden in the east stands on a low bank
  [0, -1, 7.2, 11, 0.45],      // so does its northern end
  [-1, 0, 6.8, 15, -7],        // the edge of the shelf in the west, where the open water begins
];
export function height(x, z) {
  let h = 0;
  for (const [a, kx, kz, p] of WAVES) {
    h += a * Math.sin(kx * x + kz * z + p);
  }
  for (const [dx, dz, from, to, rise] of RAMPS) {
    const k = Math.min(1, Math.max(0, (dx * x + dz * z - from) / (to - from)));
    h += rise * k * k * (3 - 2 * k);
  }
  return h;
}
// the sheet of sand whose light is one sharp picture; the sand beyond it keeps its light at its corners
export const SAND = { low: [-8, -11], high: [8, 5], step: 0.16, far: 42 };
// the surface of the sea over the sand
export const SURFACE = 6.2;

// ---- the building ground ------------------------------------------------------------------------------------------------------------
export const SQUARE = 1;
export const GRID = { low: [-4.5, -6.5], wide: 8, deep: 6 };
export const middle = (col, row) => [GRID.low[0] + (col + 0.5) * SQUARE, GRID.low[1] + (row + 0.5) * SQUARE];

// what stands there before the child does anything: one room, and one dock that holds Grebe
export const HUB = [-2.5, -5];
export const DOCK = [-3.2, -2.4];
// where the robot rests: over the dock, looking out to the south
export const REST = { at: [-3.2, 0.62, -2.4], turn: 3.14159 };

// the foot of each thing that can be put down, as the radius of a round, and how tall it is
export const PARTS = { dome: { r: 1.35, tall: 1.95 }, mast: { r: 0.42, tall: 2.35 }, hub: { r: 1.1, tall: 1.5 }, dock: { r: 0.85, tall: 0.7 } };
// the lamp's head on the mast: how high it turns, and how far its lens stands out from there
export const HEAD = { up: 2.02, out: 0.3 };

// ---- the robot's loop: out to the south past the station, over the coral garden, round the north and home from the west ----------------
export const LOOP = [[-3.2, 0.62, -2.4], [-3.1, 1.35, -0.4], [-0.9, 1.2, 0.75], [1.6, 1.2, 0.8], [3.7, 1.5, -0.3], [5.2, 2.15, -2.5], [5.5, 2.35, -5.2],
  [3.8, 2.15, -7.6], [0.7, 1.75, -8.0], [-2.6, 1.65, -7.5], [-5.3, 1.6, -5.6], [-5.5, 1.3, -3.6], [-4.4, 1.1, -2.6]];
export const LOOP_SECONDS = 23;

// ---- where the cameras stand ---------------------------------------------------------------------------------------------------------
// main is low over the sand at a child's eye. east, north and west are the quarter turns of the level's two arrows
export const CAMERAS = [
  { name: 'main', eye: [0.55, 2.2, 7.2], at: [0.55, 1.02, -3], fov: 37 },
  { name: 'main-left', eye: [0.55, 2.2, 7.2], at: [-3.4, 1.02, -1.5], fov: 37 },
  { name: 'main-right', eye: [0.55, 2.2, 7.2], at: [4.6, 1.02, -1.5], fov: 37 },
  { name: 'east', eye: [10.2, 3.9, -3.5], at: [-0.5, 0.7, -3.5], fov: 42 },
  { name: 'north', eye: [-0.5, 2.9, -13], at: [-0.5, 0.9, -3], fov: 40 },
  { name: 'west', eye: [-10.6, 2.5, -3.5], at: [0, 0.9, -3.5], fov: 40 },
];
// the robot's own camera looks along the loop. Blender is given one camera at each of these places, so that nothing the child rides past is left out
export const RIDE = { fov: 52, down: 0.12 };

// ---- the sun ---------------------------------------------------------------------------------------------------------------------------
export const SUN = { from: [0.46, 0.87, 0.3], colour: '#fff4da', power: 7.5, angle: 0.009 };
// how many metres the net of sunlight on the sand repeats after
export const NET = 2.7;
// the colour of the water: below, level, above, and round the sun. It begins to hide things only beyond the building ground
export const WATER = { deep: [0.004, 0.085, 0.19], level: [0.012, 0.27, 0.42], top: [0.06, 0.52, 0.66], glow: [0.55, 0.95, 1], from: 11.5, range: 12 };

// ---- rocks: [which, x, z, size, turn, how far it is sunk in the sand, flatter or taller] -------------------------------------------------
export const ROCKS = [
  // the bank of the coral garden, from the south-east round to the north
  ['boulder_05', 4.35, 2.35, 1.0, 0.3, 0.1, 0.8], ['boulder_02', 5.9, 1.1, 1.15, 1.4, 0.12, 0.8], ['boulder_01', 5.3, -0.9, 1.0, 0.6, 0.15, 0.75],
  ['boulder_02', 6.6, -2.5, 1.35, -0.4, 0.15, 0.85], ['boulder_05', 5.35, -3.7, 1.2, 2.2, 0.12, 0.7], ['boulder_03', 6.5, -5.6, 1.1, 0.8, 0.12, 0.8],
  ['boulder_02', 4.9, -7.9, 1.25, 2.5, 0.15, 0.8], ['boulder_05', 3.2, -9.3, 1.5, 0.4, 0.15, 0.75], ['boulder_01', 1.2, -9.9, 1.25, 1.9, 0.15, 0.8],
  ['boulder_02', -0.9, -10.4, 1.1, 3.0, 0.15, 0.75], ['cliff', 9.6, -9.5, 0.62, 0.5, 0.3, 0.75], ['cliff', 11.5, 0.2, 0.6, 2.2, 0.3, 0.7],
  // one small ledge in the south-west, close to the first camera
  ['boulder_05', -3.35, 2.2, 0.95, 1.2, 0.12, 0.7], ['boulder_03', -4.6, 1.5, 0.75, 0.3, 0.1, 0.75],
  // low rocks on the sandy plain in the north
  ['boulder_03', -4.3, -9.4, 0.8, 1.1, 0.12, 0.6], ['boulder_05', -6.3, -8.1, 0.9, 2.0, 0.12, 0.55], ['boulder_01', -2.9, -12.2, 0.9, 0.2, 0.12, 0.6],
];
// ---- corals: [kind, colour, x, z, how wide, turn, sunk by this part of its width, leaning to the camera] -------------------------------------
export const CORALS = [
  // the south-east, close to the first camera
  ['cytherea', 'amber', 4.25, 2.3, 1.2, 3.6, 0.06, 0.16], ['diploria', 'purple', 3.55, 2.75, 0.5, 0.5, 0.14, 0], ['formosa', 'blue', 5.1, 1.75, 0.95, 0.3, 0.05, 0],
  ['violacea', 'plum', 5.75, 0.85, 1.25, -0.25, 0.06, 0], ['surculosa', 'red', 4.45, 1.15, 0.62, 2.2, 0.06, 0], ['grandis', 'rose', 3.75, 1.75, 0.4, 1.1, 0.1, 0],
  // the east, beside the building ground: what the child's lamp reaches first
  ['hyacinthus', 'rose', 4.75, -0.75, 1.15, 0.4, 0.05, 0.12], ['diploria', 'gold', 4.15, -1.75, 0.62, 2.0, 0.16, 0], ['formosa', 'purple', 5.45, -1.75, 1.05, 1.4, 0.05, 0],
  ['palmata', 'amber', 6.45, -2.4, 1.35, 0.5, 0.05, 0.08], ['meandrina', 'teal', 4.55, -2.75, 0.6, 0.9, 0.1, 0], ['surculosa', 'cream', 5.25, -3.55, 1.0, 1.2, 0.04, 0.08],
  ['fan_violet', '', 4.95, -4.45, 0.95, 0.5, 0.02, 0], ['brassica', 'green', 5.85, -4.55, 1.05, 1.4, 0.06, 0], ['cervicornis', 'blue', 4.5, -5.35, 0.95, 0.5, 0.07, 0],
  ['cytherea', 'gold', 6.45, -5.6, 1.7, 1.9, 0.02, 0.1], ['violacea', 'plum', 7.3, -3.9, 1.5, 0.3, 0.06, 0], ['hyacinthus', 'amber', 7.6, -0.9, 1.5, 2.2, 0.04, 0.1],
  // the north-east and north, behind the building ground
  ['surculosa', 'red', 4.3, -7.0, 0.85, 0.2, 0.06, 0], ['cytherea', 'rose', 4.85, -7.9, 1.6, 1.2, 0.02, 0.12], ['fan_violet', '', 3.55, -7.95, 1.05, 0.2, 0.02, 0],
  ['formosa', 'teal', 3.1, -9.1, 1.25, 2.4, 0.05, 0], ['hyacinthus', 'gold', 1.75, -9.5, 1.5, 1.0, 0.04, 0.12], ['diploria', 'purple', 0.95, -8.9, 0.8, 0.8, 0.16, 0],
  ['palmata', 'amber', 0.1, -10.2, 1.3, 2.6, 0.05, 0.08], ['violacea', 'plum', -0.95, -10.1, 1.25, 0.2, 0.06, 0], ['brassica', 'green', -1.6, -9.5, 0.85, 0.4, 0.06, 0],
  ['fan_orange', '', 2.45, -8.5, 0.75, 0.5, 0.02, 0],
  // the small ledge in the south-west
  ['cytherea', 'gold', -3.35, 2.2, 1.15, 1.9, 0.04, 0.14], ['surculosa', 'cream', -2.65, 2.55, 0.5, 1.2, 0.05, 0], ['formosa', 'blue', -4.15, 1.75, 0.8, 1.1, 0.05, 0],
  ['diploria', 'green', -2.75, 1.75, 0.42, 0.4, 0.14, 0], ['fan_orange', '', -3.85, 2.55, 0.6, 0.9, 0.02, 0], ['meandrina', 'red', -4.7, 1.2, 0.55, 2.0, 0.1, 0],
  // alone on the plain
  ['formosa', 'rose', -4.3, -9.3, 0.95, 0.9, 0.05, 0], ['diploria', 'gold', -6.2, -7.9, 0.8, 1.9, 0.16, 0], ['palmata', 'amber', -2.9, -12.1, 1.2, 0.7, 0.05, 0],
];
// small corals that grow on the rocks: how many, and of which kinds and colours
export const SMALL = { count: 70, seed: 4, kinds: [['damicornis', 'rose'], ['damicornis', 'gold'], ['meandrina', 'teal'], ['meandrina', 'red'], ['grandis', 'rose'], ['diploria', 'green'], ['diploria', 'purple'], ['surculosa', 'cream']] };
export const STONES = { count: 150, seed: 9 };
