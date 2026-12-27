// Resident Revolt: the level's own clock for everything that moves. It runs from the machine's clock and never from the number of pictures drawn, it stops while "Pause" is pressed,
// and a change of scene does not stop it (the stage's own tw() stops with its scene). Both scenes call beat() in their tick.
import { SPEED, ease } from '../../../level-kit/stage.js';
export { ease, SPEED }; let last = performance.now(), held = false; const L = new Set();
export const tw = (sec, fn = () => {}) => new Promise((ok) => L.add({ t: 0, d: Math.max(0.001, sec), fn, ok })), sleep = (sec) => tw(sec);
export function beat() { const now = performance.now(), dt = Math.min(4, (now - last) / 1000) * SPEED; last = now; if (held) return 0; for (const a of [...L]) { a.t += dt; const k = Math.min(1, a.t / a.d); a.fn(k); if (k >= 1) { L.delete(a); a.ok(); } } return dt; }
export const hold = (v) => { held = v; last = performance.now(); }, isHeld = () => held;
