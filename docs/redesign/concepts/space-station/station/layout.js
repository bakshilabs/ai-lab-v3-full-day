// Lantern as plain data, which a Node script can read (DIRECTION.md section 4, "The shape"). x runs from port (-) to starboard (+), y is up, away from the Earth,
// and z runs from fore (-) to aft (+). One unit is about a metre: a person is 1.8 units tall.
export const PERSON = 1.8, OUT = 6, IN = 4.6;
export const HUB = { x: 0, y: 0, z: 0, across: 8, long: 8, axis: 'y' }, DOME = { x: 0, y: -6.4, z: 0, across: 6.4, long: 4.4, panes: 7 };
export const LAB = { x: 10.4, y: 0, z: 0, long: 12, axis: 'x' }, BUNK = { x: -10.4, y: 0, z: 0, long: 12, axis: 'x' }, GARDEN = { x: -23.2, y: 0, z: 0, long: 11, axis: 'x' };
export const PORTS = { fore: [0, 0, -5.2], aft: [0, 0, 5.2], bunkhouse: [-17, 0, 0], lab: [16.8, 0, 0] };
export const TRUSS = { y: 8.6, z: 0, long: 60, thick: 1.7 }, RADIATORS = { n: 6, first: -7.5, step: 3, w: 2.6, h: 4, mended: 4 }, WINGS = [[-25, 1], [-25, -1], [25, 1], [25, -1]];
export const RACK = { x: 7.2, y: -6.2, z: 1.6, places: [4, 3] };
export const ACCENT = { hub: '#1f9a96', dome: '#1c3f8c', lab: '#3f9d63', bunk: '#e2572c' };
// the orbit clock: the Sun rises at 00:00 and sets at 60:00, and an orbit is 90 minutes
export const ORBIT = 90, NOON = 30, SUNSET = 60;
// each level's own moment of an orbit, in minutes
export const MOMENTS = { opening: 30, cargo: 24, walk: 3, dock: 72, sample: 36, crew: 70, day: 4, studio: 75, closing: 0.5, map: 22 };
// the dolls' house of levels 5 to 7: the station from the side with its near walls removed, in places of 120 by 110 pixels at 1280 by 524 (levels/7-station-studio/BRIEF.md)
export const HOUSE = { cell: [6.4, 5.87], cols: 7, rows: 3, hub: [3, 1], rooms: { hub: [3, 1], dome: [3, 2], lab: [4, 1], bunk: [2, 1], garden: [1, 1] }, mast: [3, 0] };
export const housePlace = (c, r) => [(c - HOUSE.hub[0]) * HOUSE.cell[0], (HOUSE.hub[1] - r) * HOUSE.cell[1]];
// the parts of the picture that every level keeps free (DIRECTION.md section 12), in pixels of 1280 by 524
export const FRAME = { w: 1280, h: 524, corner: [0, 0, 100, 100], slip: [100, 0, 540, 90], evidence: [950, 0, 1280, 524] };
// where a pixel of the 1280 by 524 picture is in the world, at a given distance in front of a camera { eye, at, fov }. It is plain arithmetic, so a brief's place on the picture is a place on the station
export function spot(cam, px, py, depth) { const n = (v) => { const d = Math.hypot(...v); return v.map((a) => a / d); }, x = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const f = n(cam.at.map((v, i) => v - cam.eye[i])), r = n(x(f, [0, 1, 0])), u = x(r, f), k = Math.tan(cam.fov * Math.PI / 360) * depth, a = (px / FRAME.w * 2 - 1) * k * FRAME.w / FRAME.h, b = (1 - py / FRAME.h * 2) * k; return [0, 1, 2].map((i) => cam.eye[i] + f[i] * depth + r[i] * a + u[i] * b); }
export const sizeAt = (cam, px, depth) => px / FRAME.h * 2 * Math.tan(cam.fov * Math.PI / 360) * depth;   // how many units `px` pixels are at that distance
// the camera of each level, as its brief describes it. A level may use it as it is; the station itself makes no camera
// Inside a room the level's camera always looks along -z, and the room is turned to suit it: in the Hub that is aft, in the Dome it is out through the window, in the Lab it is towards the round window.
// where the nine hatch plates of the station map stand, in pixels of 1280 by 524: at least 110 apart, and clear of the corner button and of the small buttons at the top right.
// A thin white line runs from a plate to its place on the station (outside().places) where the two are more than 40 pixels apart
export const PLATES = { opening: [716, 300], cargo: [470, 384], walk: [610, 62], dock: [524, 160], sample: [388, 268], crew: [652, 178], day: [826, 236], studio: [946, 170], closing: [606, 398] };
export const CAMERAS = {
  opening: { eye: [0, 0.1, 3.7], at: [0, -0.1, -4], fov: 46 }, cargo: { eye: [0, 0, 4], at: [0, 0, -10], fov: 42 }, walk: { eye: [0, 0, 6], at: [0, 0, 0], fov: 40 }, dock: { eye: [0, 0, 4], at: [0, 0, -4], fov: 38 },
  sample: { eye: [0, 0.2, 4], at: [0, 0, -2], fov: 40 }, crew: { eye: [0, 0, 4], at: [0, 0, -4], fov: 40 }, house: { eye: [8.53, 0.16, 100], at: [8.53, 0.16, 0], fov: 15.9 }, closing: { eye: [0, 0, 4], at: [0, 0.1, -4], fov: 40 }, map: { eye: [30, 17, -52], at: [-1.5, -0.2, 0], fov: 29 },
  postcard: { eye: [-34, 5, -46], at: [-6, 1.5, 0], fov: 36 } };
