// Mars Landing: everything the child sees answers the mouse (DIRECTION.md section 11). These things are toys: they never get a yellow fill, an outline or a pointer hand.
//   const A = alive([{ obj, root, poke }], { camera, canvas, busy })     obj is what the mouse meets, poke() plays the answer and gives back a sound name of basin-sound.js
//   A.add(obj, poke, root)     A.tick(dt) from the level's tick     A.stop() when the part ends
//   toys below are ready-made answers: tip(root), spin(cups), ruffle(chute), shadow(mesh)
import { THREE } from './mats.js';
import { sfx } from './basin-sound.js';
export function alive(things = [], { camera, canvas, busy = () => false } = {}) { const ray = new THREE.Raycaster(), m = new THREE.Vector2(), list = [...things], lift = new Map(), run = []; let over = null, last = 0;
  const shown = (o) => { for (let q = o; q; q = q.parent) if (q.visible === false) return false; return true; }, owner = (o) => { for (let q = o; q; q = q.parent) { const t = list.find((e) => e.obj === q); if (t) return t; } return null; };
  const pick = (e) => { const r = canvas.getBoundingClientRect(); m.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(m, camera); const h = ray.intersectObjects(list.map((t) => t.obj).filter(shown), true).find((q) => !q.object.isSprite); return h ? owner(h.object) : null; };
  const move = (e) => { if (busy()) return; const t = pick(e); if (t === over) return; over = t; const r = t && (t.root || t.obj); if (r && !lift.has(r)) { lift.set(r, { y: r.position.y, k: 0 }); if (performance.now() - last > 250) { sfx('tick'); last = performance.now(); } } };
  const click = (e) => { if (busy()) return; const t = pick(e); if (!t) return; const s = t.poke && t.poke(); if (typeof s === 'function') run.push({ f: s, t: 0 }); else if (typeof s === 'string') sfx(s); };
  canvas.addEventListener('pointermove', move); canvas.addEventListener('click', click);
  return { add(obj, poke, root = null) { list.push({ obj, poke, root }); return this; }, tick(dt) { for (const [r, s] of lift) { s.k += dt * 4; r.position.y = s.y + Math.sin(Math.min(1, s.k) * Math.PI) * 0.05; if (s.k >= 1) { r.position.y = s.y; lift.delete(r); } } for (let i = run.length - 1; i >= 0; i--) { run[i].t += dt; if (run[i].f(run[i].t) === false) run.splice(i, 1); } }, stop() { canvas.removeEventListener('pointermove', move); canvas.removeEventListener('click', click); for (const [r, s] of lift) r.position.y = s.y; } }; }
const over = (d, f) => (t) => { f(Math.min(1, t / d), t); return t < d; };
export const tip = (root) => () => { sfx('tap'); return over(0.9, (k, t) => { root.rotation.z = Math.sin(t * 14) * 0.18 * (1 - k); }); };
export const spin = (cups) => () => { sfx('whirr'); let a = cups.rotation.y; return over(1.6, (k) => { a += 0.5 * (1 - k); cups.rotation.y = a; }); };
export const ruffle = (chute) => () => { sfx('flap'); return over(1.1, (k, t) => { chute.children.forEach((c, i) => { c.rotation.x = Math.sin(t * 9 + i * 0.8) * 0.3 * (1 - k); }); }); };
export const shadow = (mesh) => () => { sfx('soft'); const z = mesh.scale.x; return over(1.6, (k) => { mesh.scale.x = z * (1 + 0.4 * Math.sin(k * Math.PI)); }); };
