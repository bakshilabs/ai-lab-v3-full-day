// layout.js: where everything stands in the Old Reading Room, the main place of HealthTech Lab. Only figures: no shapes and no drawing.
//
// The axes: x runs along the room, seen from the street from left to right; y is up; z runs from the back wall (-7) to the street wall (7). Metres.
// A person is 1.8 tall. The room's size and its three tall arched windows are those of AGREEMENT.md, 1.3; the order of the stations is that of
// DIRECTION.md, section 4. Blender reads the same figures from blender/layout.json, which layout-export.mjs writes from this file.
//
// Turns are in radians about the upright line. A turn of 0 faces the street (+z); a turn of Math.PI faces the back wall (-z).

const r2 = (v) => Math.round(v * 10000) / 10000;
const PI = r2(Math.PI);

// ---- the building ----
export const ROOM = { left: -16, right: 16, back: -7, front: 7, eaves: 4.8, ridge: 7, panel: 1.35 };
export const WINDOWS = { x: [-7, 0, 7], wide: 2.3, sill: 0.8, spring: 3.05 };      // the arch rises from `spring` by half the width
export const DOOR = { x: -13, wide: 2.2, high: 2.5 };                               // the sliding front door, in the street wall
export const SKYLIGHT = { from: -13, to: 13, half: 1.05 };                          // the glass lantern along the ridge
export const TRUSSES = [-14, -10.5, -3.5, 3.5, 10.5, 14];

// ---- the stations ----
export const SIGNAL = { at: [-7.4, 0, 4.55], turn: PI, top: 0.78, size: [3.6, 0.95], wall: { at: [-7.2, 1.62, 6.35], size: [6, 1.5] } };
export const BUILD = { at: [-9.6, 0, -4.95], turn: 0, top: 0.92, size: [3.9, 1.05], drawers: { at: [-9.6, 0, -6.72], size: [4.4, 2.5] } };
export const TABLE = { at: [0, 0, 0.6], turn: PI, top: 0.8, radius: 1.15 };          // the Showcase Table
export const PATTERN = { at: [1.6, 0, -4.1], turn: 0, top: 0.56, size: [2.0, 1.25] };
export const FITTING = {
  rug: { at: [9.2, -3.2], size: [5.4, 4.8] },
  chair: { at: [9.5, 0, -2.9], turn: PI }, sofa: { at: [8.5, 0, -0.95], turn: PI },
  mirror: { at: [11.35, 0, -2.0], turn: r2(-2.25) }, trolley: { at: [7.5, 0, -3.5], turn: 0.3 }, lamps: [[10.9, 0, -0.9], [6.6, 0, -1.2]],
};
export const HOME = {                                                              // the Everyday Corner, along the right end wall. Its parts face -x
  counter: { at: [15.55, 0, -4.6], size: [2.7, 0.62], top: 0.9 }, lightbox: { at: [15.9, 1.75, -4.6], size: [1.9, 1.1] },
  door: { at: [15.8, 0, -1.9], size: [1.0, 2.1] }, shelf: { at: [15.72, 1.0, -0.55], size: [1.1, 0.34] }, lightswitch: [15.9, 1.15, 0.45],
};
export const DESIGN_WALL = { at: [-0.9, 1.95, -6.9], size: [11.4, 2.1] };
export const SHELF = { at: [5.9, 0, -6.72] };                                       // the last of the old shelf uprights, with jars
export const PRINTER = { at: [-12.9, 0, -5.9], top: 0.8 };
export const PEGS = { at: [-15.9, 1.7, 2.6], n: 6 };
export const PLANTS = { at: [-15.4, 0, -1.6], size: [2.6, 1.9] };
export const PENDANTS = [[-10, 3.3, 3.2], [-4.6, 3.3, 3.2], [-9.6, 3.0, -4.3], [-1.15, 2.95, 0.6], [1.15, 2.95, 0.6], [1.6, 2.75, -3.9], [8.6, 3.3, -3.0], [13.4, 3.2, -3.4]];

// ---- the cameras: eye, the point looked at, and the angle from the bottom to the top of the picture ----
export const CAMERAS = {
  play: [[0.12, 1.5, -1.12], [0, 1.12, 0.62], 40],                                  // level 7 and the free play: the hand, the lamps and the blue windows
  lift: [[0.3, 1.34, -0.62], [-0.02, 1.13, 0.62], 40],                              // nearer, for the cup
  table: [[0.15, 1.42, 3.0], [-0.12, 1.08, 0.3], 38],                               // level 0, and place T of level 6
  signal: [[-7.05, 1.06, 2.95], [-7.3, 1.08, 4.9], 42],                             // level 1, working
  'signal-test': [[-5.9, 1.45, 1.75], [-7.35, 1.18, 5.0], 44],                      // level 1, testing
  build: [[-9.75, 1.5, -2.95], [-9.6, 0.98, -5.2], 40],                             // level 2, building
  'build-test': [[-9.95, 1.2, -3.15], [-9.45, 1.08, -5.0], 38],                     // level 2, testing
  pattern: [[1.3, 1.12, -2.15], [1.65, 0.78, -4.3], 40],                            // level 3
  'pattern-near': [[1.38, 1.03, -2.5], [1.65, 0.74, -4.3], 38],
  fitting: [[9.95, 1.3, -5.75], [9.3, 0.95, -2.6], 40],                             // level 4, fitting
  'fitting-try': [[10.2, 1.5, -6.6], [9.1, 1.0, -2.3], 42],
  'home-counter': [[12.9, 1.45, -3.35], [15.5, 0.98, -4.7], 42],                    // level 5: four places along one glide
  'home-door': [[12.7, 1.45, -1.0], [15.7, 1.02, -2.0], 44],
  'home-shelf': [[12.9, 1.45, 0.35], [15.6, 1.02, -0.7], 42],
  'home-switch': [[13.3, 1.45, 1.3], [15.8, 1.12, 0.2], 40],
  room: [[14.9, 3.1, 6.3], [1.0, 0.55, -1.6], 46],                                  // level 6, place W: the whole room
  door: [[-15.1, 1.25, 4.9], [2.0, 1.3, -2.2], 46],                                 // level 6, place E, and the walk out of level 8
  wall: [[-2.9, 1.7, -2.7], [-1.0, 1.72, -6.9], 42],                                // level 8: along the Design Wall
  'wall-far': [[3.4, 1.7, -2.4], [1.6, 1.72, -6.9], 42],
  // for the other levels' view from the street the place `street` is used; this one only looks out through the middle window
  out: [[0, 1.55, 2.3], [0, 1.9, 7], 46],
};
