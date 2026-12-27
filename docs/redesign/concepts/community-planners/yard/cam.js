// Community Planners: the cameras of the plan, and a way to put a thing exactly where a brief gives its place in pixels.
// Every place in the briefs is for the picture of 1280 by 570 above the band. pic(CAMERA) gives helpers for that picture:
//   ground(px, py, y)      the point of the ground (height y) that shows at a pixel;  deep(px, py, d)  the point d metres in front of the camera
//   tall(point, pixels)    how many metres are that many pixels at a point;  rig(parent)  a group that stays with the camera, with at(px, py, d) and size(pixels, d) for things held close to it
//   use(scene)             puts the camera on a scene of the kit, so that the picture shows the same width at both laptop sizes
import { THREE } from './mats.js';
export const PIC = [1280, 570];
export const CAMERAS = {
  map: { eye: [-9, 9, 36], at: [1.4, 2.6, 0], fov: 31.8 },                 // the deck: opening, the game's own map, levels 1 and 2 when built, level 6, the closing
  table: { eye: [0.45, 4.96, 8.05], at: [0.45, 4.96 - 0.76, 7.05], fov: 32.5 },   // level 1, across the table
  tower: { eye: [-29, 9.5, -13], at: [0, 4.4, -21], fov: 40 },         // level 2, from the crew's tower at the edge of the meadow, looking east
  path: { eye: [-15.5, 1.75, 13.2], at: [0, 1.95, 6.2], fov: 38 },          // level 3 and level 6 "in the street", from the river path, looking east along the front
  street: { eye: [-15.5, 2.4, 13.2], at: [0, 1.95, 6.2], fov: 38 },        // level 3 only: the path camera with its eye raised from 1.75 to 2.4, so that the parked cars can be counted (ANSWERS.md)
  across: { eye: [-15, 4.6, 21], at: [-1, 1.6, 8], fov: 38 },               // level 3 only: from the far pavement of the Port Road, looking north-east at the front of First Street (level 3's ANSWERS.md)
  door: { eye: [0, 1.6, 9], at: [0, 1.75, 0], fov: 34 },                   // level 4, at a doorstep (the sets of doors.js)
  square: { eye: [0, 3.4, 13], at: [0, 1.5, 0], fov: 32 },                // level 5, from the street south of the Square
  ride: { eye: [0.9, 0.75, 4.6], at: [0, 1.35, 0], fov: 38 },
};
export function pic(C) { const c = new THREE.PerspectiveCamera(C.fov, PIC[0] / PIC[1], 0.1, 500); c.position.set(...C.eye); c.lookAt(...C.at); c.updateMatrixWorld(); const f = PIC[1] / 2 / Math.tan(C.fov * Math.PI / 360), o = c.position, dir = new THREE.Vector3(), fw = new THREE.Vector3(); c.getWorldDirection(fw);
  const ray = (px, py) => dir.set((px - 640) / f, (285 - py) / f, -1).applyQuaternion(c.quaternion).clone();
  const R = { C, f, ray, ground(px, py, y = 0) { const r = ray(px, py), k = (y - o.y) / r.y; return [o.x + r.x * k, y, o.z + r.z * k]; }, deep(px, py, d) { const r = ray(px, py); return [o.x + r.x * d, o.y + r.y * d, o.z + r.z * d]; },
    dist(p) { return (p[0] - o.x) * fw.x + (p[1] - o.y) * fw.y + (p[2] - o.z) * fw.z; }, tall(p, n) { return n * R.dist(p) / f; }, turn(p) { return Math.atan2(o.x - p[0], o.z - p[2]); },
    px(p) { const v = new THREE.Vector3(...p).project(c); return [(v.x + 1) * 640, (1 - v.y) * 285]; },
    rig(parent) { const g = new THREE.Group(); g.position.copy(c.position); g.quaternion.copy(c.quaternion); parent.add(g); return Object.assign(g, { at: (px, py, d) => [(px - 640) / f * d, (285 - py) / f * d, -d], size: (n, d) => n * d / f }); },
    use(s) { return Object.assign(s, { eye: [...C.eye], at: [...C.at], fov: C.fov, still: true, minAspect: PIC[0] / PIC[1] }); } }; return R; }
