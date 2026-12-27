// Mars Farm: the plot as plain data (DIRECTION.md section 4). No three.js here, so a Node script can read it. 30 squares wide (west to east) and 22 deep (north to south).
// One square is U units and a grown-up is about 2 units tall. x grows to the east and z to the south; the middle of the Garden Dome's floor is at 0, 0, 0.
export const U = 1.5, COLS = 30, ROWS = 22;
export const DOME = { r: 7 * U, h: 9 * U, sides: 20, tiers: 5 }, STUDIO = { x: 14.6 * U, z: 0.6 * U, r: 4 * U, h: 5 * U, sides: 16, tiers: 4 };
// three racks in an arc that faces south; each holds four plants SPACE apart in a white channel at waist height
export const SPACE = 0.86, CHANNEL = 1.05, RACKS = [{ id: 1, x: -4.6 * U, z: -1.2 * U, turn: 0.62 }, { id: 2, x: 0, z: -3.3 * U, turn: 0 }, { id: 3, x: 4.6 * U, z: -1.2 * U, turn: -0.62 }];
export const RAIL = { r: 4.6 * U, y: 4.6 }, POST = { x: 2.1 * U, z: -3.6 * U }, FRAME = { x: 0, y: 3.4, z: 0.4 * U }, TANK = { x: 5.7 * U, z: 0.8 * U, r: 0.62, h: 4 }, BENCH = { x: 0.4 * U, z: 5.0 * U }, BIN = { x: 2.8 * U, z: 5.1 * U }, BEES = { x: -6.0 * U, y: 2.6, z: -2.4 * U };
export const TUNNEL = { from: -7 * U, to: -12 * U, z: 0.6 * U, r: 1.35 }, CANTEEN = { x: -16 * U, z: 0.6 * U, w: 8 * U, d: 6 * U, h: 3.2 }, LINK = { y: 3.0, valve: -9.5 * U };
export const OUTSIDE = { melter: [-4 * U, -10.5 * U], solar: [9 * U, -9 * U], airlock: [0, 7.6 * U], base: [38 * U, -6 * U], mast: [6 * U, -46 * U], cliff: [60 * U, -14 * U] };
export const COLOURS = { teal: '#1f9e98', coral: '#e2705c', violet: '#8a5fc2', leaf: '#5aa04a' };
// the nine parts in order, with the names of WORDS-WRITTEN.md, and the place on the plot that each signboard of the dome map points at
export const LEVELS = [{ id: 'opening', n: 0, folder: '0-opening', at: [0, 7.6 * U] }, { id: 'tuner', n: 1, folder: '1-greenhouse-tuner', at: [RACKS[0].x, RACKS[0].z] }, { id: 'tomato', n: 2, folder: '2-biggest-tomato-challenge', at: [POST.x, POST.z] }, { id: 'spotter', n: 3, folder: '3-shortcut-spotter', at: [BIN.x, BIN.z] }, { id: 'remix', n: 4, folder: '4-reward-remix', at: [BENCH.x, BENCH.z] },
  { id: 'trial', n: 5, folder: '5-harvest-trial', at: [FRAME.x, FRAME.z] }, { id: 'storm', n: 6, folder: '6-storm-season', at: [CANTEEN.x + 3.4 * U, CANTEEN.z + 1.2 * U] }, { id: 'studio', n: 7, folder: '7-greenhouse-studio', at: [STUDIO.x, STUDIO.z + 3.6 * U] }, { id: 'closing', n: 8, folder: '8-closing', at: [CANTEEN.x - 1 * U, CANTEEN.z + 3 * U] }];
export const PORTS = { dome: 9460, levels: 9461, game: 9470 };
// ---- pictures. A camera is { eye, at, fov }: fov is the upright angle in a picture of 1280 by 530, and wider or narrower windows keep the width ----
export const PICTURE = [1280, 530], ASPECT = PICTURE[0] / PICTURE[1];
const sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const axes = (C) => { const f = unit(sub(C.at, C.eye)), r = unit(cross(f, [0, 1, 0])); return { f, r, u: cross(r, f), F: PICTURE[1] / 2 / Math.tan((C.fov * Math.PI) / 360) }; };
//   far(C, x, y, d)      the point seen at x, y (pixels of the 1280 by 530 picture) that lies d units in front of the camera
//   onFloor(C, x, y, h)  the point at height h seen there       onWall(C, x, y, z)   the point at depth z seen there
//   px(C, d)             how many pixels one unit takes at distance d     seen(C, [x, y, z])   where a point is in the picture, and how far off: [x, y, d]
export const ray = (C, x, y) => { const { f, r, u, F } = axes(C), a = (x - PICTURE[0] / 2) / F, b = (PICTURE[1] / 2 - y) / F; return f.map((v, i) => v + r[i] * a + u[i] * b); };
export const far = (C, x, y, d) => ray(C, x, y).map((v, i) => C.eye[i] + v * d);
export const onFloor = (C, x, y, h = 0) => { const q = ray(C, x, y), k = (h - C.eye[1]) / q[1]; return q.map((v, i) => C.eye[i] + v * k); };
export const onWall = (C, x, y, z) => { const q = ray(C, x, y), k = (z - C.eye[2]) / q[2]; return q.map((v, i) => C.eye[i] + v * k); };
export const px = (C, d) => axes(C).F / d;
export const seen = (C, p) => { const { f, r, u, F } = axes(C), q = sub(p, C.eye), d = dot(q, f); return [PICTURE[0] / 2 + (dot(q, r) / d) * F, PICTURE[1] / 2 - (dot(q, u) / d) * F, d]; };
export const camera = (C) => (cam) => { cam.position.set(...C.eye); cam.up.set(0, 1, 0); cam.lookAt(...C.at); cam.near = C.near || 0.08; cam.far = C.far || 700; cam.fov = (2 * Math.atan((Math.tan((C.fov * Math.PI) / 360) * ASPECT) / cam.aspect) * 180) / Math.PI; };
// ---- a camera by what it shows: yaw is the way it looks (0 is north, more is towards the west), hor the row of the picture in which the horizon lies ----
export function shot({ eye, yaw = 0, hor = 265, fov = 38, look = null }) { if (look) { const d = sub(look, eye); return { eye, at: look, fov, yaw: Math.atan2(-d[0], -d[2]), pitch: Math.atan2(d[1], Math.hypot(d[0], d[2])) }; } const F = PICTURE[1] / 2 / Math.tan((fov * Math.PI) / 360), p = Math.atan((hor - PICTURE[1] / 2) / F), c = Math.cos(p); return { eye, fov, yaw, pitch: p, at: [eye[0] - Math.sin(yaw) * c * 10, eye[1] + Math.sin(p) * 10, eye[2] - Math.cos(yaw) * c * 10] }; }
//   rig(C) works in the camera's own floor plan: x to the right, y up from the floor, -z ahead, with the eye over 0, 0.   at(x, y, d) the point seen at pixel x, y that lies d units ahead    floor(x, d) the same on the floor    onHeight(x, y, h)
export function rig(C) { const F = PICTURE[1] / 2 / Math.tan((C.fov * Math.PI) / 360), c = Math.cos(C.pitch), s = Math.sin(C.pitch), dir = (x, y) => { const a = (x - PICTURE[0] / 2) / F, b = (PICTURE[1] / 2 - y) / F; return [a, s + b * c, -(c - b * s)]; }; return { F, pitch: C.pitch, at: (x, y, d) => { const q = dir(x, y); return [q[0] * d, C.eye[1] + q[1] * d, q[2] * d]; }, floor: (x, d) => [((x - PICTURE[0] / 2) / F) * d, 0, -d / c], onHeight: (x, y, h) => { const q = dir(x, y), k = (h - C.eye[1]) / q[1]; return [q[0] * k, h, q[2] * k]; } }; }
