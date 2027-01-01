// Everything in the park answers the mouse as a toy does: it moves under the pointer and makes a small sound when it is clicked. It never gets the pointing hand, a yellow fill or an outline.
//   const A = makeAlive(scene, { busy });  A.add(object, move, sound)   move(seconds) is called while the toy moves and gives back false when it has finished
import { THREE, canvas, cam } from '../level-kit/stage.js';
// a thing with userData.press set is waiting to be pressed, and gives no toy answer meanwhile
export const sway = (o, ax = 'z', k = 0.05, n = 3, sec = 1.2) => (t) => { const u = Math.min(1, t / sec); o.rotation[ax] = (o.userData[`r${ax}`] ??= o.rotation[ax]) + Math.sin(u * Math.PI * 2 * n) * k * (1 - u); return t < sec; };
export const hop = (o, h = 0.2, sec = 0.45) => (t) => { const u = Math.min(1, t / sec); o.position.y = (o.userData.y0 ??= o.position.y) + Math.sin(u * Math.PI) * h; return t < sec; };
export function makeAlive(s, { busy = () => false } = {}) { const list = [], ray = new THREE.Raycaster(), v = new THREE.Vector2(), run = new Set(); let over = null;
  const shown = (o) => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const pick = (e) => { const r = canvas.getBoundingClientRect(); v.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(v, cam); let best = null, d = 1e9; for (const t of list) { if (!shown(t.o) || t.o.userData.press) continue; const h = ray.intersectObject(t.o, true)[0]; if (h && h.distance < d) { d = h.distance; best = t; } } return best; };
  const play = (t) => { if (![...run].some((r) => r.t0 === t)) run.add({ t0: t, fn: t.move(), t: 0 }); };
  canvas.addEventListener('pointermove', (e) => { if (busy()) return; const t = pick(e); if (t && t !== over) { play(t); A.moved++; } over = t; });
  canvas.addEventListener('click', (e) => { if (busy()) return; const t = pick(e); if (t) { play(t); t.sound?.(); A.clicked++; } });
  const A = { moved: 0, clicked: 0, add(o, move, sound) { list.push({ o, move, sound }); }, tick(dt) { for (const r of run) { r.t += dt; if (!r.fn || r.fn(r.t) === false) run.delete(r); } } };
  return A; }
