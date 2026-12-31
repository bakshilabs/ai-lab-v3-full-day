// How well Tack can hold a thing on a surface, and how far the thing slips when it is seen from another side (levels/2-spatial-anchors/BRIEF.md). Plain numbers and no picture.
// It never uses chance: the same place seen from the same side always gives the same slip.
import { THINGS, WALLTOPS, LANE, RUG, ROOM } from './layout.js';
export const DOTS = { rug: 46, brick: 38, boards: 30, table: 22, curtain: 6, white: 3, window: 2, mirror: 0 };
export const EVENING = { ...DOTS, rug: 20, brick: 16, boards: 12 };                  // the lamps off; the table keeps its own lamp
export const NEED = 30, MOST = 80, STEADY = 5, WOBBLE = 25;
export const strength = (s, evening = false) => Math.min(1, (evening ? EVENING : DOTS)[s] / NEED);
// centimetres, when the view is `deg` degrees from the view at which the thing was pinned
export const slip = (s, deg, evening = false) => (1 - strength(s, evening)) * MOST * Math.sin(Math.min(180, Math.abs(deg)) / 2 * Math.PI / 180);
export const mark = (cm) => (cm <= STEADY ? 'steady' : cm <= WOBBLE ? 'wobble' : 'slipping');
// where the thing stands now beside where it was pinned, in the room's own units: which way it slides is a matter of the surface
export function shift(s, deg, { t = 0, evening = false, eye = null, at = [0, 0, 0] } = {}) { const u = slip(s, deg, evening) / 100;
  if (s === 'white') return [0, 0, u];                                              // sideways along the wall, away from the corner
  if (s === 'window') return [0, -u, 0];                                            // down the glass
  if (s === 'mirror') { if (!eye) return [-u, 0, 0]; const d = eye.map((v, i) => v - at[i]), l = Math.hypot(...d) || 1; return d.map((v) => v / l * u); }   // out into the room, towards the viewer
  if (s === 'curtain') return [0, 0, u + Math.sin(t * 1.3) * 0.15];                 // and it sways with the cloth
  if (s === 'table') return [u * 0.7, Math.abs(Math.sin(t * 2.2)) * 0.012, u * 0.7]; return [0, 0, 0].map((v, i) => (i === 0 ? v + u : v)); }

// ---- the three things, their sizes, whether they fit and whether the way is clear -----------------------------------------------------------------
export const SIZES = { board: [0.6, 1.0, 1.6], guide: [0.5, 0.8, 1.2], landmark: [1.0, 2.0, 3.2] };
export function boxOf(thing, size, [x, y, z], wall = 'back') { const s = SIZES[thing][size]; if (thing === 'board') { const h = s * 0.62; return wall === 'back' ? { x0: x - s / 2, x1: x + s / 2, y0: y - h / 2, y1: y + h / 2, z0: z, z1: z + 0.08 } : { x0: Math.min(x, x + (wall === 'left' ? 0.08 : -0.08)), x1: Math.max(x, x + (wall === 'left' ? 0.08 : -0.08)), y0: y - h / 2, y1: y + h / 2, z0: z - s / 2, z1: z + s / 2 }; } const w = thing === 'guide' ? s * 0.45 : s / 2; return { x0: x - w / 2, x1: x + w / 2, y0: y, y1: y + s, z0: z - w / 2, z1: z + w / 2 }; }
const cross = (a, b) => a.x0 < b.x1 - 1e-6 && b.x0 < a.x1 - 1e-6 && a.y0 < b.y1 - 1e-6 && b.y0 < a.y1 - 1e-6 && a.z0 < b.z1 - 1e-6 && b.z0 < a.z1 - 1e-6;
const SOLID = ['table', 'lamp', 'sofa', 'poster', 'window', 'mirror'];
export const cuts = (b) => [...SOLID.filter((k) => cross(b, THINGS[k])), ...(WALLTOPS.some((w) => cross(b, w)) ? ['wall'] : [])], fits = (b) => cuts(b).length === 0;
// a thing on the floor blocks the way when its box comes nearer than half the lane's width to the lane's middle line
export function inWay(b) { if (b.y0 > 1.9) return false; for (let k = 1; k < LANE.pts.length; k++) { const [a, c] = [LANE.pts[k - 1], LANE.pts[k]], n = 80; for (let i = 0; i <= n; i++) { const x = a[0] + (c[0] - a[0]) * i / n, z = a[1] + (c[1] - a[1]) * i / n, dx = Math.max(b.x0 - x, 0, x - b.x1), dz = Math.max(b.z0 - z, 0, z - b.z1); if (Math.hypot(dx, dz) < LANE.w / 2 - 1e-6) return true; } } return false; }
export const floorAt = (x, z) => (x > RUG.x0 && x < RUG.x1 && z > RUG.z0 && z < RUG.z1 ? 'rug' : 'boards');
export const inside = (b) => b.x0 >= ROOM.x0 && b.x1 <= ROOM.x1 && b.z0 >= ROOM.z0 && b.z1 <= ROOM.z1;

// ---- the walk-round strip ----------------------------------------------------------------------------------------------------------------------------------
// A row is written when the view has reached 90 degrees to each side. Its figure is the slip at 90 degrees, so the same row is written however the child turned the room
export const ROWAT = 90;
export function walkRound() { const w = { left: 0, right: 0, see(deg) { w.left = Math.min(w.left, deg); w.right = Math.max(w.right, deg); return w; }, get done() { return w.left <= -ROWAT + 0.5 && w.right >= ROWAT - 0.5; }, again() { w.left = w.right = 0; return w; } }; return w; }
export function row(thing, { surface, box = null, evening = false }) { const cm = Math.round(slip(surface, ROWAT, evening)); return { thing, surface, cm, mark: mark(cm), fits: box ? fits(box) : true, clear: box ? !inWay(box) : true }; }
