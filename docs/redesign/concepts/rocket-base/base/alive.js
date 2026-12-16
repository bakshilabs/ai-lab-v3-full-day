// Rocket Base: everything the child sees answers the mouse (owner, 7 Dec 2026: "everything you see should have some micro animation
// or interactivity, and sound, on mouse over or click, even if it is not a button"). Things that are only alive behave like toys:
// they never get a yellow fill, an outline, a pill or a pointer hand, because yellow and the turning outline mean "press this".
//   import { alive } from '../../base/alive.js';
//   const A = alive(B, { camera, canvas, busy: () => false });   B is the base from buildBase(); call A.stop() when the level ends
//   A.add(object3D, poke)   adds a level's own thing: poke() is called on a click and may give back a sound name from base-sound.js
// On mouse over a thing gives a small lean or lift (once, never a loop); on a click it answers with its own movement and sound.
// busy() true (a test running, a film playing) turns pokes off so that a toy never covers the evidence.
import { THREE } from '../../level-kit/stage.js';
import { sfx } from './base-sound.js';
const ANSWER = {   // what each kind of thing in B.things does when it is clicked; each answer gives back a sound name
  person: (p) => { if (p.poke) p.poke(); else if (p.wave) p.wave(); return 'hello'; },
  dummy: (p) => { if (p.poke) p.poke(); else if (p.flop) p.flop(1); return 'flop'; },
  tick: (p) => p.poke(),
  compass: (p) => p.poke(),
  cat: (p) => { const r = p.poke && p.poke(); return r === 'purr' ? 'purr' : 'meow'; },
  gull: (p) => { if (p.fly) p.fly(); else if (p.hop) p.hop(); return p.fly ? 'flap' : 'gull'; },
  seal: (p) => { if (p.up) p.up(); return 'seal'; },
  sign: () => 'sign',   // a closed signboard; an open one is pressed through its own button, not here
};
export function alive(B, { camera, canvas, busy = () => false } = {}) {
  const ray = new THREE.Raycaster(), m = new THREE.Vector2(), extra = []; let over = null, lift = new Map(), last = 0;
  const list = () => [...B.things.map((t) => ({ obj: t.obj, poke: () => (ANSWER[t.kind] || (() => null))(t.p), root: t.p && (t.p.root || t.p.group) })), ...extra];
  const pick = (e) => { const r = canvas.getBoundingClientRect(); m.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(m, camera);
    const L = list().filter((t) => t.obj && visibleUp(t.obj)); const hits = ray.intersectObjects(L.map((t) => t.obj), false); if (!hits.length) return null; return L.find((t) => t.obj === hits[0].object) || null; };
  const visibleUp = (o) => { for (let q = o; q; q = q.parent) if (q.visible === false && q !== o) return false; return true; };   // the hit boxes are themselves invisible
  const onMove = (e) => { if (busy()) return; const t = pick(e); if (t === over) return; over = t; if (t && t.root && !lift.has(t.root)) { lift.set(t.root, { y: t.root.position.y, k: 0 }); if (performance.now() - last > 250) { sfx('beep'); last = performance.now(); } } };
  const onClick = (e) => { if (busy()) return; const t = pick(e); if (!t) return; const s = t.poke && t.poke(); if (typeof s === 'string') sfx(s); };
  canvas.addEventListener('pointermove', onMove); canvas.addEventListener('click', onClick);
  return {
    add(obj, poke, root = null) { extra.push({ obj, poke, root }); return this; },
    // call from the level's tick: plays the little lift of the thing under the mouse (0.06 units up and back, once)
    tick(dt) { for (const [r, s] of lift) { s.k += dt * 4; r.position.y = s.y + Math.sin(Math.min(Math.PI, s.k * Math.PI)) * 0.06; if (s.k >= 1) { r.position.y = s.y; lift.delete(r); } } },
    stop() { canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('click', onClick); for (const [r, s] of lift) r.position.y = s.y; lift.clear(); },
  };
}
