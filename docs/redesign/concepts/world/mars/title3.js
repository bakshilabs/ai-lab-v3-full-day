// The cover of a game on Mars (../../mars-chapter/chapter-play/REPAIR-PLAN.md, point 1): behind the title stands the game's own place, complete, seen from low on the ground looking east
// at Longridge under the evening sky. arrive3.js draws the veil of dust between the cover and the map.
//   const restore = titleView({ s, mars, state });   call it after buildMars() and the signs, and give restore to arrive3 as `title`
// TITLE3: eye and at are added to the x and z of mars.places[id].foot; their middle figures are heights above the ground of the map.
import { ORDER3 } from './state3.js';
import { VIEW } from './layout.js';
export const COVERFOV = 34, TITLE3 = {
  mland: { eye: [-50, 8, 6], at: [0, 10, -4] },
  mbase: { eye: [-80, 9, -4], at: [0, 14, -8] },
  mfarm: { eye: [-60, 9, -4], at: [6, 13, -8] },
  signal: { eye: [-60, 12, 10], at: [0, 18, -2] },
  mayor: { eye: [-120, 14, 10], at: [0, 21, -6] } };
export function titleView({ s, mars, state }) { const V = TITLE3[state.here], f = mars.places[state.here].foot, on = ([x, y, z]) => [f.x + x, y, f.z + z];
  mars.title(true); for (const id of ORDER3) if (id !== 'station' && (id === state.here || state.done.includes(id))) { mars.stand(id, 1); if (id !== 'mland' && mars.way[id]) mars.way[id].grow(1); }
  mars.day(0); Object.assign(s, { eye: on(V.eye), at: on(V.at), fov: COVERFOV }); document.body.dataset.marsTitle = '';
  return () => { mars.title(false); Object.assign(s, { eye: [...VIEW.eye], at: [...VIEW.at], fov: VIEW.fov }); delete document.body.dataset.marsTitle; }; }
