// Where things are, as plain data that a Node script can read too. Only the Signal Bench from camera place A exists so far.
// The camera stands at (0, 1.17, 0) and looks along -z into the room, towards the three arched windows on the street side.
// The briefs give places in a picture of 1280 by 524. spot(x, y, depth) gives the place in the room that is seen there, and seen(point, w, h) says where a place is in a picture of any size.
export const PICTURE = [1280, 524];
export const CAM_A = { eye: [0, 1.17, 0], at: [0, 1.17 - Math.tan(7.55 * Math.PI / 180), -1], across: 640 / 845 };   // across: half the width of the view at a distance of 1. It is the same at every size
const len = (a) => Math.hypot(...a), unit = (a) => a.map((v) => v / len(a)), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const axes = (c) => { const f = unit(c.at.map((v, i) => v - c.eye[i])), r = unit(cross(f, [0, 1, 0])); return { f, r, u: cross(r, f) }; };
export const fovOf = (aspect, c = CAM_A) => 2 * Math.atan(c.across / aspect) * 180 / Math.PI;
export function seen(p, w = PICTURE[0], h = PICTURE[1], c = CAM_A) { const { f, r, u } = axes(c), d = p.map((v, i) => v - c.eye[i]), z = dot(d, f), k = w / 2 / c.across; return [w / 2 + dot(d, r) / z * k, h / 2 - dot(d, u) / z * k, z]; }
// depth is the distance along -z from the camera, which is how the room is measured
export function spot(x, y, depth, w = PICTURE[0], h = PICTURE[1], c = CAM_A) { const { f, r, u } = axes(c), k = w / 2 / c.across, a = (x - w / 2) / k, b = (h / 2 - y) / k, d = f.map((v, i) => v + r[i] * a + u[i] * b), t = depth / -d[2]; return d.map((v, i) => c.eye[i] + v * t); }

export const BENCH = { top: 0.6, thick: 0.075, left: -2.6, right: 0.62, near: -0.86, far: -2.66 };
export const WALL = { left: -1.97, right: 0.915, bottom: 0.655, top: 1.385, z: -3.2 };                      // the Signal Wall
export const RIBBONS = { left: -1.09, right: 0.86, y: [1.232, 1.022, 0.812], high: 0.185 };                  // three ribbons, one above another
export const HAND_OF_LIGHT = { x: -1.55, y: 0.735, z: -3.06, scale: 0.57 };
export const ARM = { y: 0.768, z: -1.73, elbow: 0.545, wrist: -0.39, r: [0.112, 0.07] };                      // Edie's right forearm lies along x, its hand at the left
export const BAND = { from: 0.462, to: -0.346 };
export const placeX = (place) => -0.294 + 0.0982 * (place - 1);                                               // places 1 to 8 along the band
export const armR = (x) => ARM.r[1] + (ARM.r[0] - ARM.r[1]) * (x - ARM.wrist) / (ARM.elbow - ARM.wrist);
export const PAD_UP = 27 * Math.PI / 180;                                                                       // how far up from the camera's side of the arm the pads sit
export const padAt = (place, out = 0.02) => { const x = placeX(place), r = armR(x) + out; return [x, ARM.y + Math.sin(PAD_UP) * r, ARM.z + Math.cos(PAD_UP) * r]; };
export const tabAt = (place, lift = 0) => { const x = placeX(place); return [x, ARM.y + armR(x) + 0.045 + lift, ARM.z - 0.005]; };
export const EDIE = { x: 1.03, y: 0, z: -2.16, turn: -0.5, head: 1.245 };
export const ROOM = { back: -14, left: -16, right: 16, high: 7, windows: [-4.35, 2.45, 9.35], w: 2.1, sill: 0.95, spring: 2.5 };   // the street side, with its three arched windows
export const SUN = (() => { const d = [-0.56, -0.34, 0.9], l = len(d); return d.map((v) => v / l); })();               // the way the morning sun shines into the room
export const RIVET = { z: -5.8, from: -1.35, to: -3.75, speed: 0.075 };
// the way of cable i, from its pad at a place: down to the front of the arm rest, along it through the clips, past the hand, over the bench, and up to the foot of the Signal Wall
export function cablePath(i, place) { const p = padAt(place, 0.012), d = i * 0.0135, top = BENCH.top, y = top + 0.016 + d, z = ARM.z + 0.133, tail = p[0] - 0.05, pts = [[p[0], p[1] - 0.04, p[2] + 0.004], [p[0] - 0.006, p[1] - 0.085, p[2] + 0.024]]; if (tail > -0.5) pts.push([tail, y + 0.012, z]); for (let x = tail - 0.12; x > -0.6; x -= 0.2) pts.push([x, y, z]);
  pts.push([-0.74, top + 0.01 + d * 0.5, -1.64 - d], [-0.93 - d, top + 0.009, -1.95], [-1.0 - d * 2.4, top + 0.009, -2.4], [-1.02 - d * 2.8, top + 0.012, -2.62], [-1.04 - d * 3, WALL.bottom - 0.012, WALL.z + 0.03]); return pts; }
