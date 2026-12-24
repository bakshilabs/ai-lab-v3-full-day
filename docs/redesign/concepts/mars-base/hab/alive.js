// Mars Base: everything the child sees answers the mouse (DIRECTION.md, section 11). Things that are only alive behave like toys: they never get a yellow fill, an outline, a pill or a pointer hand, because yellow and the turning outline mean "press this".
//   import { alive } from '../../hab/alive.js';   const A = alive(H, { camera, canvas, busy: () => false });   H is the base from buildHab(). Call A.tick(dt) in the level's tick, and A.stop() when the level ends
//   A.add(object3D, poke, root)   adds a level's own thing: poke() is called on a click and may give back a sound name of hab-sound.js
// On mouse over a thing gives one small lift; on a click it answers with its own movement and sound. Scoot's lamp and Keeper's eyes follow the pointer all the time.
// busy() true (a test running, a film playing) turns pokes off, so that a toy never covers the evidence.
import { THREE } from './mats.js';
import { sfx } from './hab-sound.js';
// Things that stand in a wall, hang from it or are being held answer without the lift. Every other kind moves up a little and back
const FIXED = new Set(['sensor', 'vent', 'alarm', 'heater', 'card', 'mast', 'powerSensor', 'person', 'tank', 'battery', 'air', 'peg', 'bucket', 'handFan', 'airBottle', 'funnel', 'pipe']);
const ANSWER = { person: (t) => t.poke(), blanket: (t) => t.poke() };
// the small toys of the rooms that have no maker of their own: the bunks' blankets, the kettle, the suits, the moons and the pebbles
function small(H) { const L = [], R = H.rooms, jig = (obj, f, name, sec = 0.7) => { const it = { obj, k: 0, poke: () => { it.k = 1; return name; }, tick(dt) { if (it.k > 0) { it.k = Math.max(0, it.k - dt / sec); f(it.k, 1 - it.k); } } }; L.push(it); }; for (const b of R.bunk.parts.beds) { const y = b.scale.y; jig(b, (k, q) => { b.scale.y = y * (1 + Math.sin(q * 9) * 0.28 * k); b.rotation.z = Math.sin(q * 12) * 0.03 * k; }, 'blanket'); }
  { const k0 = R.common.parts.kettle; jig(k0.children[0], (k, q) => { k0.rotation.z = Math.sin(q * 40) * 0.09 * k; k0.position.y = 0.95 + Math.abs(Math.sin(q * 26)) * 0.03 * k; }, 'kettle'); } for (const s of R.airlock.parts.suits) for (const c of s.children) if (c.isMesh) jig(c, (k, q) => { s.rotation.z = Math.sin(q * 11) * 0.16 * k; }, 'suit', 1.2);
  for (const m of H.sky.moons) { const base = () => m.userData.k0 ??= m.scale.x; jig(m, (k, q) => { m.scale.setScalar(base() * (1 + Math.sin(q * Math.PI) * 0.25)); }, 'moon', 0.6); } return L; }
export function alive(B, { camera, canvas, busy = () => false } = {}) {
  const toys = small(B); const ray = new THREE.Raycaster(), m = new THREE.Vector2(), extra = []; let over = null, lift = new Map(), last = 0;
  const list = () => [...B.things.map((t) => ({ obj: t.hit, over: t.over, poke: () => (ANSWER[t.kind] ? ANSWER[t.kind](t) : t.poke ? t.poke() : null), root: FIXED.has(t.kind) ? null : t.root })), ...toys, ...extra];
  const pick = (e) => { const r = canvas.getBoundingClientRect(); m.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(m, camera);
    const L = list().filter((t) => t.obj && visibleUp(t.obj)); const hits = ray.intersectObjects(L.map((t) => t.obj), false); if (!hits.length) return null; return L.find((t) => t.obj === hits[0].object) || null; };
  const visibleUp = (o) => { for (let q = o; q; q = q.parent) if (q.visible === false && q !== o) return false; return true; };   // the hit boxes are themselves invisible
  const follow = (e) => { const r = canvas.getBoundingClientRect(), x = ((e.clientX - r.left) / r.width) * 2 - 1, y = -((e.clientY - r.top) / r.height) * 2 + 1; if (B.rooms.control.parts.keeper) B.rooms.control.parts.keeper.watch(x, y); if (B.scoot) { const p = new THREE.Vector3(); B.scoot.root.getWorldPosition(p); p.project(camera); B.scoot.watch(Math.max(-1.1, Math.min(1.1, (x - p.x) * 1.4))); } };
  const onMove = (e) => { follow(e); if (busy()) return; const t = pick(e); if (t === over) return; over = t; if (t && t.over) t.over(); if (t && t.root && !lift.has(t.root)) { lift.set(t.root, { y: t.root.position.y, k: 0 }); if (performance.now() - last > 250) { sfx('beep'); last = performance.now(); } } };
  const onClick = (e) => { if (busy()) return; const t = pick(e); if (!t) return; const s = t.poke && t.poke(); if (typeof s === 'string') sfx(s); };
  canvas.addEventListener('pointermove', onMove); canvas.addEventListener('click', onClick);
  return {
    add(obj, poke, root = null) { extra.push({ obj, poke, root }); return this; },
    // call from the level's tick: plays the little lift of the thing under the mouse (0.06 units up and back, once)
    tick(dt) { for (const q of toys) q.tick(dt); for (const [r, s] of lift) { s.k += dt * 4; r.position.y = s.y + Math.sin(Math.min(Math.PI, s.k * Math.PI)) * 0.06; if (s.k >= 1) { r.position.y = s.y; lift.delete(r); } } },
    stop() { canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('click', onClick); for (const [r, s] of lift) r.position.y = s.y; lift.clear(); },
  };
}
