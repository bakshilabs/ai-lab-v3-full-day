// Hall 2 of Glowbug Works: the empty hall of the Factory Studio (levels/7-factory-studio/BRIEF.md).
// x runs from left to right, z towards the camera, and the middle of the floor of squares is at 0, 0.
// blender/layout.json is made from this file by careers-chapter/place/layout-export.mjs, and the level reads this file itself.

/** The building: the same timber, roof and glass as the main hall. */
export const HALL = { x0: -11.9, x1: 11.9, z0: -6.6, z1: 10.4, rib: 3.4, high: 7.9, slope: 0.06, bands: [-3.6, 1.6, 6.8], half: 0.75 };

/** The child's floor: ten squares by six, each of 1.5 units. */
export const FLOOR = { cols: 10, rows: 6, square: 1.5 };
/** The middle of a square. */
export const middle = (c, r) => [(c - (FLOOR.cols - 1) / 2) * FLOOR.square, 0, (r - (FLOOR.rows - 1) / 2) * FLOOR.square];

/** The low gallery at the near edge, with the landing where Teo sits. */
export const GALLERY = { y: 2.9, z: 8.3, landing: { x0: -6.6, x1: -4.3, z: 6.55 } };

/** The shelf along the far wall on which the pieces stand, and the middle of each of its eight places. */
export const RACK = { y: 1.5, z: -5.75, x0: -11.3, x1: 11.3, depth: 1.4, places: Array.from({ length: 8 }, (_, i) => +(-10.15 + i * 2.9).toFixed(2)) };

export const FOLK = { teo: { at: [-4.75, 2.9, 7.0], turn: 2.3, seat: 0.5 } };

// The middle of the picture lies a little to the left of the middle of the floor, so that Teo has the left edge and covers no square's middle.
export const CAMERAS = {
  main: { eye: [-1.2, 5.5, 9.8], look: [-1.2, 1.2, 0], fov: 54 },
  wide: { eye: [-8.6, 1.65, 5.6], look: [2.4, 2.15, -3.4], fov: 52 },       // the hall before anything is placed, at walking height
  ride: { eye: [-5.6, 1.5, 1.4], look: [1.5, 0.95, -1.2], fov: 46 },        // beside a line, at the height of a belt
  rideBack: { eye: [5.6, 1.5, -1.6], look: [-1.5, 0.95, 1.2], fov: 46 },
  left: { eye: [-10.4, 5.5, 0], look: [-0.5, 1.2, 0], fov: 54 },            // the other three sides of the floor
  right: { eye: [10.4, 5.5, 0], look: [0.5, 1.2, 0], fov: 54 },
  far: { eye: [0, 5.5, -5.9], look: [0, 1.0, 1.8], fov: 54 },
};
