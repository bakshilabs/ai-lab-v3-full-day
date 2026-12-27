// The way of the seedling trolley from the base's west end to the dome, as plain data (rules T1 to T9 of ../../../BACKLOG-4-6-SHARED-PLAN.md). One straight line, one speed, never backwards; the camera stays on one side.
//   route-check.mjs runs checkPath() and compareCamera() of ../../../world/path.js on it
export const SECONDS = 12, FROM = 44, TO = 14.4, SPEED = (FROM - TO) / SECONDS, HEAD = Math.PI;                 // units a second; the heading is due west
export const path = { length: FROM - TO, at: (d) => ({ x: FROM - d, z: 0.9, h: HEAD }) };
export const EYE = [3.3, 1.75, -0.42], LOOK = [-9, 1.15, 0.05], camAt = () => Math.atan2(-(LOOK[2] - EYE[2]), LOOK[0] - EYE[0]);   // the camera's place and the point it looks at, both measured from the trolley
