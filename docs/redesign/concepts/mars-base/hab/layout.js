// Mars Base: where everything is (DIRECTION.md, sections 4 and 7). x is east, z is south, y is up; one unit is a metre. The open front of the base is at z = 0 and its rooms go back to z = -5.2.
// The plan gives the base view in pixels at 1280 by 570: one unit at the front is 55 pixels, so the base is 20 units long and 7.65 high above a Crawl Space of 0.75.
export const HALF = 10, DEPTH = 5.2, CRAWL = 0.75, LOW = 0.75, MID = 4.15, HIGH = 4.5, TOP = 7.7, WALL = 0.16;
export const ROOMS = {
  bunk: { x0: -10, x1: -3.34, y: HIGH, h: TOP - HIGH, soft: '#1f9e98' }, control: { x0: -3.34, x1: 3.34, y: HIGH, h: TOP - HIGH, soft: '#8d97a8' }, common: { x0: 3.34, x1: 10, y: HIGH, h: TOP - HIGH, soft: '#e2572c' },
  airlock: { x0: -10, x1: -5, y: LOW, h: MID - LOW, soft: '#8d97a8' }, water: { x0: -5, x1: 0, y: LOW, h: MID - LOW, soft: '#3a7fc0' }, air: { x0: 0, x1: 5, y: LOW, h: MID - LOW, soft: '#4c9b62' }, store: { x0: 5, x1: 10, y: LOW, h: MID - LOW, soft: '#b06b42' },
};
export const mid = (r) => (ROOMS[r].x0 + ROOMS[r].x1) / 2;
export const ROVER_AT = [-20.6, -34, 1.35], PETREL_AT = [-108, -330], SENSOR_AT = [9.35, 4.4], MAST_AT = [12.6, 13.6, -10];
export const SOLAR = [[6.3, [-7.2, -3.8, -0.4, 3.0, 6.4]], [9.2, [-7.6, -4.2, -0.8, 2.6, 6.0]], [12.2, [-7.2, -3.8, -0.4, 3.0, 6.4]]];
// the plain in front of the base falls away a little to the south, so that the Crawl Space's strip is seen above the panels
export const groundY = (x, z) => (z > 1.5 ? -Math.min(1.7, (z - 1.5) * 0.135) : 0) + (z < -30 ? Math.sin(x * 0.03) * 0.3 : 0);
// the cameras: base is the game's own map; the others look into one room from its open front at a child's eye height
const F = HIGH, L = LOW;
export const CAMERAS = {
  base: { eye: [0, 2.2, 37], at: [0, 3.93, 0], fov: 15.95 },
  postcard: { eye: [-9.5, 2.0, 33], at: [2.6, 5.7, -2], fov: 22 },
  bunk: { eye: [-6.67, F + 1.5, 3.3], at: [-6.67, F + 1.52, -5], fov: 30, room: 'bunk' },
  control: { eye: [-1.42, F + 1.32, 1.95], at: [-0.95, F + 1.72, -5], fov: 36, room: 'control' },
  chase: { eye: [0, F + 1.5, 2.2], at: [0, F + 1.45, -5], fov: 34, room: 'control' },
  common: { eye: [6.67, F + 1.5, 3.0], at: [6.67, F + 1.42, -5], fov: 32, room: 'common' },
  airlock: { eye: [-7.5, L + 1.5, 3.2], at: [-7.5, L + 1.5, -5], fov: 30, room: 'airlock' }, water: { eye: [-2.5, L + 1.5, 3.2], at: [-2.5, L + 1.5, -5], fov: 30, room: 'water' }, air: { eye: [2.5, L + 1.5, 3.2], at: [2.5, L + 1.5, -5], fov: 30, room: 'air' }, store: { eye: [7.5, L + 1.5, 3.2], at: [7.5, L + 1.5, -5], fov: 30, room: 'store' },
  mast: { eye: [7.0, 3.0, 9.6], at: [9.0, 0.7, 4.0], fov: 30 }, sensor: { eye: [12.6, 0.95, 8.6], at: [8.3, 1.35, 3.7], fov: 34 }, rover: { eye: [18.2, 2.5, 18.0], at: [11.2, 1.75, 4.6], fov: 31 },
};
