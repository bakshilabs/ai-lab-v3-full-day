// Proves the balloon's route under Node (BRIEF.md, "The title screen, the world map and the flight", item 5): the headings of the path never jump
// (checkPath) and the camera's heading never differs from the balloon's by more than 30 degrees (compareCamera), both from ../../../world/path.js.
// Run it by full path: node <this folder>/route-check.mjs
import { checkPath, compareCamera } from '../../../world/path.js';
import { path, flightCam, drive, PATH } from './route.js';

// the share of the flight at which the balloon has come a distance d along the path
const uAt = (d) => { let a = 0, b = 1; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (drive(m) * path.length < d) a = m; else b = m; } return (a + b) / 2; };
const camHeading = (d) => { const F = flightCam(uAt(d)); return Math.atan2(-(F.at[2] - F.eye[2]), F.at[0] - F.eye[0]); };
const jumps = checkPath(path), apart = compareCamera(path, camHeading);
// the balloon must also only move forwards: its distance along the path grows with every step of the flight
let back = 0; for (let i = 1; i <= 400; i++) if (drive(i / 400) < drive((i - 1) / 400)) back++;
console.log('points', PATH.length, '| length of the path', Math.round(path.length), 'units');
console.log('checkPath:', jumps.length ? JSON.stringify(jumps.slice(0, 5)) : 'no jump of more than 30 degrees in one step');
console.log('compareCamera:', apart.length ? `${apart.length} places, first ${JSON.stringify(apart.slice(0, 3))}` : 'the camera stays within 30 degrees of the balloon\'s heading all the way');
console.log('forwards only:', back ? `${back} steps go back` : 'yes');
process.exit(jumps.length || apart.length || back ? 1 : 0);
