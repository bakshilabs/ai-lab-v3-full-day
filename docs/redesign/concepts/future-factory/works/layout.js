// Future Factory: the hall as plain data that a Node script can read (DIRECTION.md section 16), and the places of the cameras. No drawing here.
// x runs along the line, 0 at the Design Desk's end and 34 at the door. z runs across, -7 at the back wall (the mezzanine) and 7 at the near wall. A person is 1.8 tall.
export const HALL = { x0: 0, x1: 34, z0: -7, z1: 7, roof: (z) => 8.2 - 0.12 * z, slope: 0.12, rib: 3.4, bands: [-4, 0.2, 4.2], half: 0.75 };
export const DOOR = { half: 1.8, high: 4 };
export const PAD = { x: 17.5, z: 0.2, w: 9, d: 6, square: 1.5 };
export const PLACES = { desk: { at: [5.23, 0, -0.6], r: 1, top: 0.95 }, stacker: { at: [7.44, 0, -1], turn: 0 }, spools: [[8.62, 2.3, -0.55], [8.62, 1.75, -0.55], [8.62, 1.2, -0.55]], shelf: { x0: 8.95, x1: 10.55, y: 1.3, z: -0.95 }, gobble: { at: [9.75, 0, -0.75] },
  twist: { at: [17.3, 0, -1.3], turn: 0.5 }, bench: { at: [22.1, 0, -1.75] }, belt: { x0: 21.9, x1: 26, z: -3.4 }, iris: { at: [23.9, 0, -4.1], turn: 0 }, look: { at: [22.75, 0, 2.35] }, tryout: { at: [27.75, 0, -2.75], w: 1.3, d: 2.5, top: 0.93 }, learning: { x0: 27.5, x1: 32, y: 1.15, z: 6.55 } };
// where everybody stands: a bay is where the opening leaves them
export const FOLK = { marit: { at: [25.65, 0, 0.42], turn: 1.62 }, teo: { at: [21.35, 0, -1.8], turn: 1.5 }, hana: { at: [21.95, 0, 2.3], turn: 1.75 } };
// eye, look, fov (up and down). focus and range are for the depth of field: how far away the sharp part is and how deep it is
export const CAMERAS = {
  outside: { eye: [47.2, 1.6, 9.2], look: [34.8, 3.35, 0.3], fov: 46, focus: 12, range: 8, blur: 0.35 },
  half: { eye: [42.2, 1.35, 1.9], look: [33.5, 1.95, -0.1], fov: 44, focus: 8.5, range: 5, blur: 0.4 },
  team: { eye: [30, 1.45, -0.3], look: [20, 1.36, -0.24], fov: 38, focus: 6.6, range: 2.6, blur: 0.8 },
  tryout: { eye: [28.82, 1.37, -2.45], look: [27.3, 1.27, -2.76], fov: 40, focus: 1.35, range: 0.35, blur: 0.9 },
  bay: { eye: [7.03, 1.5, 2.75], look: [7.03, 1.49, -1], fov: 50, focus: 3.3, range: 1.35, blur: 0.75 },
  bed: { eye: [7.44, 2.05, 1.03], look: [7.44, 1.44, -1], fov: 40, focus: 1.95, range: 0.4, blur: 0.9 },
  clip: { eye: [8.98, 1.52, 1.95], look: [9.42, 1.26, 0.2], fov: 35, focus: 1.62, range: 0.35, blur: 0.8 } };
// The briefs give places in a picture of 1280 by 524. spot() shares them out over the true picture: the middle stays the middle, and heights are scaled
export const BRIEF = { w: 1280, h: 524 };
export const spot = (x, y, W, H) => ({ x: W / 2 + (x - BRIEF.w / 2) * H / BRIEF.h, y: y * H / BRIEF.h, k: H / BRIEF.h });
// the light of each hour (DIRECTION.md section 4 with AGREEMENT.md section 1.4). shaft: colour, strength, thickness of the air. env: the colours of the room that everything reflects
export const HOURS = {
  morning: { sun: '#eef4ff', sunK: 5.6, shaft: ['#e4edff', 0.62, 0.17], haze: ['#8c9fb4', 0.018], sky: ['#6f93bf', '#dfe8f2'], hemi: ['#cfdcf0', '#7d746c', 0.42], env: { top: '#dfe9f7', side: '#8f9aa6', floor: '#5f5a57', roof: 1.5, lamp: 0.5, k: 0.62 }, lamps: 0.35, exposure: 1.06, cool: 0.35, bands: 1, snow: 0, frost: 1 },
  bay: { sun: '#eef4ff', sunK: 4.6, shaft: ['#dfeaff', 0.42, 0.15], haze: ['#5d6d80', 0.02], sky: ['#7d9fc8', '#e4ebf3'], hemi: ['#b9c9de', '#5e5a5a', 0.2], env: { top: '#c9d8ec', side: '#6b7682', floor: '#4a4748', roof: 0.9, lamp: 0.7, k: 0.36 }, lamps: 0.3, exposure: 1.04, cool: 0.3, bands: 1, snow: 0, frost: 0 },
  snow: { sun: '#cfdcf0', sunK: 2.1, shaft: ['#c3d3ea', 0.3, 0.2], haze: ['#7f91a8', 0.026], sky: ['#8797ab', '#b9c5d2'], hemi: ['#c3d1e6', '#5b5c62', 0.4], env: { top: '#c5d3e6', side: '#78828e', floor: '#53545a', roof: 0.8, lamp: 0.9, k: 0.52 }, lamps: 1, exposure: 1.06, cool: 0.85, bands: 1, snow: 1, frost: 1 },
  dusk: { sun: '#8fa6e8', sunK: 0.75, shaft: ['#5f7fd8', 0.2, 0.18], haze: ['#25345c', 0.026], sky: ['#1c2c5e', '#5a6fae'], hemi: ['#6f86c8', '#4a3f42', 0.24], env: { top: '#4d64a8', side: '#5b5458', floor: '#4a4040', roof: 0.4, lamp: 1.8, k: 0.42 }, lamps: 2.3, exposure: 1.1, cool: 0.6, bands: 1, snow: 0, frost: 0 } };
