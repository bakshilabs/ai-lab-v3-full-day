// Where everything stands, as plain numbers. One unit is one metre, and a person is 1.8 units tall. +x is east, +z is south, +y is up.
// The hall runs from west (the tall doors, behind the child in the morning) to east (the Gallery). The Sample Room stands in a bay on the south side.
export const HALL = { x0: -19, x1: 19, z0: -8, z1: 8, wall: 7, ridge: 9.6, tooth: 7.6 };
export const BAY = { x0: -6, x1: 19, z1: 27, open0: -4.6, open1: 17.6 };          // the opening in the hall's south wall
export const STAGE = { x: 1, z: 0, w: 12, d: 8 };                                  // the marked floor of 12 squares by 8
export const spot = (i, j) => [STAGE.x - STAGE.w / 2 + i + 0.5, 0, STAGE.z - STAGE.d / 2 + j + 0.5];   // the middle of a square: i from 0 (west) to 11, j from 0 (north) to 7
export const GATE = { x: STAGE.x - STAGE.w / 2, z: 0 }, WAYOUT = { x: STAGE.x + STAGE.w / 2, z: 0 };
export const RAILS = [-0.72, 0.72];                                               // the two tram rails, by their z
export const WALLRAIL = { x0: -8, x1: 9, y: 1.62, z: HALL.z0 };                    // the peg rail of the Feedback Wall
export const LAB = { x0: 11.6, x1: 16.6, z0: -7.9, z1: -3.9, up: 0.54, high: 2.7 }; // the glass booth, raised three steps
export const GALLERY = { x0: 16.9, x1: 19, y: 3.3 };                               // the iron walkway on the east wall
export const STAIR = { x: 15.7, z: 5.1, r: 0.95 };
// the five skylights: tooth k begins at HALL.x0 + k * HALL.tooth, rises for 5.6 and falls steeply in glass for 2.0
export const tooth = (k) => { const a = HALL.x0 + k * HALL.tooth; return { a, top: a + 5.6, b: a + 7.6 }; };
export const GLASS = { z0: 1.6, z1: 6.0 };                                         // how far across the hall each skylight is glazed
export const BAYGLASS = { k: 3, z0: 17.6, z1: 22.2 };                              // the one over the Sample Room
export const MORNING = [-0.42, -0.72, -0.55], MIDDAY = [-0.32, -0.78, -0.53];      // the way the sun's light travels

// ---- the opening's camera and the two people (levels/0-opening/BRIEF.md) ----------------------------------------------------------------
export const OPENING = { eye: [-13, 1.3, 0], fov: 50.6, down: 0.06, noemi: [-9.55, 0, -1.42], tunde: [-9.45, 0, 0.98], crate: [-10.1, 0, -0.16], whale: { x: 5.0, a: 7.0, z: 0.0, b: 5.3, near: 4.35, far: 4.95 } };

// ---- the Sample Room. Its own numbers are measured from the middle of its floor: x to the right, z towards its open front ----------------------
export const ROOM = { at: [7, 0, 15.5], w: 6, d: 5, high: 2.6, knee: 0.5, x0: -3, x1: 3, z0: -2.5, z1: 2.5 };
export const RUG = { x0: -1.5, x1: 1.5, z0: -1.1, z1: 1.1, cell: [0.5, 0.55] };
const box = (x0, x1, y0, y1, z0, z1) => ({ x0, x1, y0, y1, z0, z1 });
export const DOOR = { x0: -2.7, x1: -1.7, high: 2.1 };
export const THINGS = {
  table: box(1.2, 2.5, 0, 0.76, -2.3, -1.5), lamp: box(1.6, 2.1, 2.02, 2.4, -2.15, -1.65), sofa: box(-2.86, -1.96, 0, 0.86, 0.3, 2.2),
  poster: box(-1.0, 0.1, 1.05, 2.25, -2.5, -2.42), window: box(2.9, 3.0, 0.8, 2.3, 0.1, 1.7), mirror: box(2.9, 3.0, 0.95, 2.2, -1.4, -0.5), curtain: box(2.72, 2.9, 0.22, 2.44, 1.62, 2.3),
};
export const WALLTOPS = [box(-3.12, -3, 0, 2.6, -2.62, 2.5), box(3, 3.12, 0, 2.6, -2.62, 2.5), box(-3, 3, 0, 2.6, -2.62, -2.5)];   // a thing that crosses a wall cuts its top edge
// the way from the doorway to the sofa: a lane one unit wide along these points
export const LANE = { w: 1, pts: [[-2.2, -2.5], [-1.45, -0.75], [-1.5, 1.1]] };
export const SIGN = { surface: 'white', at: [-3, 1.52, -1.4], w: 1.0 }, FERN = { surface: 'rug', at: [0.25, 0, 0.275] }, TACK = { at: [2.36, 0, 2.86], eye: 1.18 };
// the walk-round: 120 degrees to each side of the front
export const WALK = { r: 8, up: 2.2, most: 120, step: 30, fov: 38.8, down: 0.2, side: 0.0862, lens: 752 };
export const roomToHall = ([x, y, z]) => [ROOM.at[0] + x, y, ROOM.at[2] + z];
export const eyeAt = (deg, r = WALK.r) => { const a = deg * Math.PI / 180; return [ROOM.at[0] + Math.sin(a) * r, WALK.up, ROOM.at[2] + Math.cos(a) * r]; };
