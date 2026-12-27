// The way of the supply buggy from the door of the Field Greenhouse, past North Mast and up to the yard on Signal Ridge, as plain data (rules T1 to T9 of ../../../../BACKLOG-4-6-SHARED-PLAN.md): one path, one speed, never backwards.
//   route-check.mjs runs checkPath() and compareCamera() of ../../../world/path.js on it. A heading h drives towards (cos h, sin h) in x and z; the camera's heading follows the buggy's
export const SECONDS = 12, LENGTH = 108, N = 216, UP = 80, TOP = 4.2;
const bend = (d) => -Math.PI / 2 + 0.30 * Math.sin(d / LENGTH * Math.PI * 2) - 0.10 * Math.sin(d / LENGTH * Math.PI), smooth = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const P = [[0, 0]]; for (let i = 1; i <= N; i++) { const s = LENGTH / N, h = bend((i - 0.5) * s); P.push([P[i - 1][0] + Math.cos(h) * s, P[i - 1][1] + Math.sin(h) * s]); }
export const ground = (d) => TOP * smooth((d - UP) / (LENGTH - 6 - UP)), path = { length: LENGTH, at(d) { const u = Math.max(0, Math.min(LENGTH, d)) / LENGTH * N, i = Math.min(N - 1, Math.floor(u)), k = u - i; return { x: P[i][0] + (P[i + 1][0] - P[i][0]) * k, z: P[i][1] + (P[i + 1][1] - P[i][1]) * k, y: ground(d), h: bend(Math.max(0, Math.min(LENGTH, d))) }; } };
export const EYE = [-8.2, 3.05, 3.1], LOOK = [12, 2.5, -1.2];   // behind the buggy and a little to its right, measured along it, up, and to its right
export const camAt = (d) => path.at(d).h + Math.atan2(LOOK[2] - EYE[2], LOOK[0] - EYE[0]);
