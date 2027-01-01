// The hall of Glowbug Works as the Blender place has it (careers-chapter/BLENDER-BUILD.md, section 5.4).
// The stations, the people and the first cameras come from ../layout.js, which the levels read already; nothing is typed twice.
// This file adds only what the new building needs (AGREEMENT.md, section 1.3) and the cameras that the level briefs give in words.
// blender/layout.json is made from this file by careers-chapter/place/layout-export.mjs.
import { HALL as OLD, CAMERAS as FIRST } from '../layout.js';

export { PAD, PLACES, FOLK, DOOR } from '../layout.js';

/** The building: 34 long, 14 deep, one roof that slopes a single way and is cut by three long bands of glass. */
export const HALL = { x0: OLD.x0, x1: OLD.x1, z0: OLD.z0, z1: OLD.z1, rib: OLD.rib, high: 8.2, slope: OLD.slope, bands: OLD.bands, half: OLD.half };

/** The mezzanine on the back wall, with its stairs, Marit's office and the order board that hangs on its rail. */
export const MEZZANINE = { x0: 6.8, x1: 27.2, z: -4.7, y: 3.3, rail: 1.05, office: [18.6, 25], board: { x: 14.6, y: 3.95, w: 3.6, h: 1.5 }, stairs: [2.6, 6.8] };

/** The archway to Hall 2, in the back wall. */
export const ARCH = { x: 29.6, half: 1.45, high: 3.1 };

/** Where the cameras stand: the eye, what it looks at, and the angle from the bottom to the top of the picture. */
const from = (c) => ({ eye: c.eye, look: c.look, fov: c.fov });
export const CAMERAS = {
  main: { eye: [30.4, 1.55, 2.3], look: [20, 1.75, -0.9], fov: 44 },            // the cover of the hall: down the whole line among the people
  team: from(FIRST.team),
  tryout: from(FIRST.tryout),
  flurry: from(FIRST.flurry),
  bay: from(FIRST.bay),
  bed: from(FIRST.bed),
  clip: from(FIRST.clip),
  cell: { eye: [17.5, 2.6, 6.1], look: [17.5, 0.2, 0], fov: 46 },               // level 1, at the near edge of the pad
  print: { eye: [7.44, 1.5, 2], look: [7.44, 1.42, -1], fov: 40 },              // level 2, desk height, three units from Stacker
  iris: { eye: [23.5, 1.5, -1.6], look: [23.9, 1.2, -4.1], fov: 46 },           // level 3, at the belt under Iris
  table: { eye: [22.75, 1.75, 4], look: [22.75, 0.95, 2.35], fov: 40 },         // level 3, at Hana's look table
  line: { eye: [14.2, 1.7, 5.4], look: [22.4, 1.1, -2.2], fov: 46 },            // level 4, along the line
  rail: { eye: [12.2, 4.95, -4.2], look: [20.2, 0.6, 0.6], fov: 50 },           // level 5, at the mezzanine rail
  map: { eye: [7.4, 4.95, -4.3], look: [21, 0.7, 0.4], fov: 50 },               // the map of the Works
  shelf: { eye: [30.2, 1.6, 3.6], look: [30, 1.25, 6.6], fov: 44 },             // the closing, at the Learning Shelf
  door: { eye: [27.4, 1.5, 0.6], look: [34, 1.9, 0], fov: 46 },                 // the teal roller door from inside
};
