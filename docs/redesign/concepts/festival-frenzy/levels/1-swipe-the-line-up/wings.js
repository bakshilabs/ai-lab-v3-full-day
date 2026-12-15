// The dressing of the Taster Turntable that Pick the Line-up needs and the shared ground does not draw (BRIEF.md, "Place, time and light"):
// the wings on the left with an opening, where the acts that are coming next wait in a line; the far door on the right, in shade, closed by a
// curtain in round 1; a low crate for Tip at the right front, so that its five jars stand clear of the shelf of actions; and a small round stand
// for the act on the turntable. The ground's own two side wings are hidden here (in this level only) and its back canvas is made narrower, so that
// the line and the far door can be seen beside it. Nothing in ground/ is changed; QUESTIONS.md records these choices.
//   const d = dressing(ground)    gives back { wingsOpening: [x, z], doorFront: [x, z], curtain(k), stand(), tick(t, dt) }
import { THREE, M, box, slab, cyl, group, woodMat, canvasMat } from '../../ground/mats.js';
import { TEAL, VIOLET, CORAL, CREAM, DEEP } from '../../ground/layout.js';

export const WING_Z = 23.5;              // the line of the wings, behind the line of acts
export const DOOR_X = -13.0;             // the far door's curtain line
export const DOOR_Z = [15.8, 18.4];     // the far door's opening, from north to south: between the act's back canvas and Tip, as the camera sees it
export const DOOR_STEP = 0.75;          // the doorway's floor is a low step, so that the figures and their plates show above the turntable's deck

export function dressing(ground) {
  const root = ground.root, tt = ground.turntable.g;
  // the ground's side wings (groups at -0.9, ±3.2 in the turntable's space) give way to the wings and the far door of this level
  for (const c of tt.children) if (c.isGroup && Math.abs(c.position.x + 0.9) < 1e-3 && Math.abs(Math.abs(c.position.z) - 3.2) < 1e-3) c.visible = false;
  // the back canvas stays behind the act, but narrower, so that the line on the left and the far door on the right are not hidden by it
  const back = tt.children.find((c) => c.isMesh && Math.abs(c.position.x + 3.3) < 1e-3); if (back) back.scale.z = 1.8 / 5.6;

  // ---- the wings: a long striped canvas screen behind the line, with an opening near its far end ----
  const wings = group(root), cm = canvasMat(TEAL, CREAM, 8), post = woodMat('#a07a4a');
  slab(wings, -9.0, 0, WING_Z, 4.6, 3.4, 0.16, cm);                   // from the turntable back to the opening
  slab(wings, -13.4, 0, WING_Z, 1.8, 3.4, 0.16, cm);                  // beyond the opening
  slab(wings, -12.0, 0, WING_Z + 0.9, 1.2, 3.4, 0.12, M('#3a2f4a'));   // the dark backstage seen through the opening
  for (const sx of [-6.7, -11.3, -12.5, -14.3]) cyl(wings, sx, 1.85, WING_Z, 0.08, 0.08, 3.7, post, 6);
  slab(wings, -10.5, 3.4, WING_Z, 7.9, 0.28, 0.3, M(CORAL));           // the coral beam along the top
  for (let i = 0; i < 9; i++) { const p = box(wings, -7.0 - i * 0.86, 3.48, WING_Z + 0.16, 0.42, 0.42, 0.05, M([TEAL, VIOLET, CORAL][i % 3])); p.rotation.z = Math.PI / 4; }
  const wingsOpening = [-11.9, WING_Z - 0.2];

  // ---- the far door: a deep doorway in shade under a canvas roof, with a curtain of two halves ----
  const door = group(root), [z0, z1] = DOOR_Z, zc = (z0 + z1) / 2, w = z1 - z0;
  slab(door, DOOR_X - 0.7, 0, zc, 0.14, 3.5, w + 0.4, M('#2c2840'));                     // the dark back of the doorway
  for (const z of [z0 - 0.12, z1 + 0.12]) slab(door, DOOR_X - 0.2, 0, z, 1.2, 3.5, 0.24, canvasMat(VIOLET, CREAM, 6));
  slab(door, DOOR_X + 0.1, 3.5, zc, 2.6, 0.12, w + 1.2, canvasMat(VIOLET, CREAM, 10));       // the roof that keeps the doorway in shade
  slab(door, DOOR_X + 0.6, 3.3, zc, 0.24, 0.3, w + 0.6, M(CORAL));
  // the side screens beside the doorway, so that it reads as a door in a wall
  slab(door, DOOR_X - 0.2, 0, z0 - 1.0, 0.16, 3.2, 1.6, canvasMat(VIOLET, CREAM, 6)); slab(door, DOOR_X - 0.2, 0, z1 + 0.9, 0.16, 3.2, 1.4, canvasMat(VIOLET, CREAM, 6));
  slab(door, DOOR_X + 0.5, 0, zc, 2.0, DOOR_STEP, w + 0.2, woodMat('#9a7650'));             // the step the figures stand on
  slab(door, DOOR_X + 1.48, DOOR_STEP - 0.04, zc, 0.06, 0.05, w + 0.2, M(CORAL));             // its coral nosing
  const curtainMat = M('#8a2a4a'), half = w / 2;
  const cl = slab(door, DOOR_X, 0.0, z0 + half / 2, 0.1, 3.3, half + 0.02, curtainMat), cr = slab(door, DOOR_X, 0.0, z1 - half / 2, 0.1, 3.3, half + 0.02, curtainMat);
  for (const c of [cl, cr]) { for (let i = 0; i < 4; i++) { const f = box(c, 0.06, 0, -half / 2 + (i + 0.5) * half / 4, 0.04, 3.28, 0.05, M('#6e1f3a')); f.castShadow = false; } }
  let curtainK = 0, curtainWant = 0;
  const curtain = (k) => { curtainWant = Math.max(0, Math.min(1, k)); };
  const doorFront = [DOOR_X + 0.75, zc];

  // ---- Tip's crate at the right front ----
  const crate = (x, z) => { const g = group(root, x, 0, z); slab(g, 0, 0, 0, 1.25, 0.5, 1.05, woodMat('#b08a5a')); for (const s of [-1, 1]) box(g, 0, 0.25, s * 0.53, 1.27, 0.08, 0.03, M('#8a6a4a')); return g; };

  // ---- the small round stand an act stands on while it is on the turntable ----
  const stand = () => { const g = group(null); cyl(g, 0, 0.05, 0, 0.62, 0.66, 0.1, woodMat('#c9a26a'), 28); cyl(g, 0, 0.105, 0, 0.6, 0.6, 0.012, M(CORAL), 28, { shadow: false }); return g; };

  // ---- the Climbing Wall's hand-hold frame, which its climber brings to the turntable (BRIEF.md, round 2: "the climber on a hand-hold frame") ----
  const holds = () => { const g = group(null), wd = woodMat('#e2c89a'); for (const s of [-0.62, 0.62]) slab(g, s, 0, 0, 0.1, 2.9, 0.1, woodMat('#a07a4a'));
    slab(g, 0, 0.2, -0.04, 1.2, 2.6, 0.08, wd); const hc = ['#4fae3e', '#f0705a', '#7b52c9', '#14a3a0', '#2f5fb8'];
    for (let i = 0; i < 12; i++) { const h = box(g, -0.42 + (i % 3) * 0.42 + (i % 2 ? 0.08 : -0.06), 0.45 + Math.floor(i / 3) * 0.6 + (i % 2) * 0.12, 0.04, 0.14, 0.1, 0.08, M(hc[i % 5])); h.rotation.z = i * 0.7; }
    return g; };

  const tick = (t, dt) => {
    curtainK += (curtainWant - curtainK) * Math.min(1, dt * 2.4);
    const k = curtainK, s = Math.max(0.12, 1 - k * 0.88);
    cl.scale.z = s; cr.scale.z = s; cl.position.z = z0 + (half * s) / 2; cr.position.z = z1 - (half * s) / 2;
  };
  return { wings, door, wingsOpening, doorFront, curtain, crate, stand, holds, tick, curtainOpen: () => curtainWant > 0.5 };
}
