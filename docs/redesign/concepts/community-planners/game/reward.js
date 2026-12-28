// Community Planners: the reward, by the shared reveal (../../explorer/reveal.js), with this game's own postcard: a photograph of the child's own neighbourhood in low golden light.
//   ownRewards(record)    REWARDS with that photograph as the postcard's picture;  factPicture()  the scene from which rewards/fact.jpg was made (../levels/7-closing/index.html?at=fact-picture shows it)
import { THREE, b, group, mat, bake, COL } from '../yard/mats.js';
import { lightScene } from '../yard/light.js';
import { building, tree } from '../yard/pieces.js';
import { photograph, crop, offscreen } from './photo.js';
import { REWARDS } from './rewards-data.js';
export const ownPostcard = (record) => crop(photograph(record), 197, 0, 887, 570, 1120, 720);
export const ownRewards = (record) => (record ? { ...REWARDS, picture: ownPostcard(record) } : REWARDS);
// ---- the fact's picture: a cutaway of a street in rain ----
const drop = (g, x, y, z, k = 1) => { b(g, x, y, z, 0.05 * k, 0.34 * k, 0.05 * k, '#5aa9e0', { sh: false }); };
function rainScene() { const s = lightScene('door07', { half: 9, focus: [0, 0, 0], bloom: 0.1 }), g = group(s.g), soil = '#8a6242', dark = '#6e4c33', wet = '#4d9bd3'; s.scene.fog = null;
  // the ground is cut open along its front: grass and paving on top, soil below, a tank of water, and a pipe from the tank to a tree
  b(g, 0, -1.1, 0, 6, 1.02, 3, soil, { tex: 'grass' }); b(g, 0, -2.6, 0, 6, 1.5, 3, dark, { tex: 'grass' });
  for (let i = 0; i < 9; i++) b(g, -2.7 + (i * 0.67) % 5.4, -0.5 - (i % 4) * 0.5, 1.505, 0.16, 0.1, 0.02, '#b08a62', { sh: false });
  for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) b(g, -0.62 + i * 0.5, -0.08, -1.24 + j * 0.6, 0.42, 0.18, 0.5, (i + j) % 2 ? '#d9b996' : '#c9a37e'); b(g, 0.13, -0.08, 0, 2.1, 0.06, 3, '#7fb3cf', { sh: false });   // paving with water in its joints
  for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) drop(g, -0.38 + i * 0.5, -0.5 - k * 0.42, 1.52, 0.8);   // the water goes down through it
  b(g, 0.1, -2.35, 0.45, 2.5, 0.98, 2.14, '#b9c3c8'); b(g, 0.1, -2.25, 1.5, 2.3, 0.78, 0.06, '#e3ebee', { sh: false }); b(g, 0.1, -2.25, 1.53, 2.3, 0.56, 0.06, wet, { sh: false }); b(g, 0.1, -1.71, 1.535, 2.3, 0.05, 0.06, '#a9d8f0', { sh: false });   // the tank
  b(g, 1.62, -2.0, 1.5, 0.66, 0.14, 0.14, COL.teal); b(g, 1.9, -2.0, 1.5, 0.14, 1.62, 0.14, COL.teal); b(g, 1.9, -0.44, 1.5, 0.28, 0.1, 0.28, COL.tealDark);   // the pipe
  b(g, 2.1, -0.08, 0, 1.8, 0.12, 3, '#6cb04e', { tex: 'grass' }); const T = tree(g, 'round', { x: 2.05, z: 0.55, season: 'summer', s: 1.25 }); T.userData.live = false;
  b(g, -1.95, -0.42, 0, 2.1, 0.1, 3, '#5a9ccc', { sh: false }); b(g, -1.95, -0.33, 0.2, 1.7, 0.04, 2.4, '#7cc0e6', { sh: false }); b(g, -2.92, -0.1, 0, 0.18, 0.18, 3, '#d6cfc0'); b(g, -0.93, -0.1, 0, 0.16, 0.18, 3, '#d6cfc0');   // the rain garden
  for (let i = 0; i < 26; i++) { const x = -2.7 + ((i * 0.37) % 1.6), z = 1.35 - ((i * 0.53) % 2.6), h = 0.7 + (i % 5) * 0.16; b(g, x, -0.35, z, 0.055, h, 0.055, i % 3 ? '#4f9c40' : '#7cc35a', { sh: false }); if (i % 4 === 0) b(g, x, -0.35 + h, z, 0.1, 0.24, 0.1, '#8a5a34', { sh: false }); }
  building(g, 'plain0', { x: -0.9, z: -3.6, season: 'summer' }); building(g, 'plain2', { x: 3.6, z: -4.0, season: 'summer' }); b(g, 0, -0.1, -4, 14, 0.1, 5, COL.pave, { tex: 'pave' });
  for (let i = 0; i < 40; i++) { const m = b(g, -3 + (i * 0.731) % 6, 0.3 + (i * 1.37) % 4.6, 1.8 - (i * 0.41) % 2.6, 0.025, 0.42, 0.025, '#d5ecfa', { sh: false }); m.rotation.z = 0.12; } bake(g);
  const f = 2 * Math.atan(285 / 1500) * 180 / Math.PI; Object.assign(s, { eye: [0.7, 3.4, 17.5], at: [0, 0.72, 0], fov: f * 0.98, still: true, minAspect: 1280 / 570 }); return { s }; }
let rain = null; export const factPicture = () => { rain ??= offscreen(rainScene); return crop(rain, 640 - 262, 0, 524, 570, 460, 500); };
void THREE; void mat;
