// Aliveness: everything the child can see in the reserve answers the mouse, by one call in each level: alive(stage, reserve).
//   An animal turns its head to the child when the pointer rests on it and gives a small start; a click plays its own action and sound.
//   A person turns and smiles; a click makes them wave.  A machine or tool answers a click (a camera flashes, a buoy bobs, a boat rocks, a lantern flickers).
//   Water rings where it is clicked, with a soft plink. Reeds and long grass bend away from the pointer and rustle. A tree shivers when clicked.
//   Mist curls aside under the pointer.
// None of this changes the game, counts as a choice, moves the camera or uses yellow. While the kit's own pointer is over something to click
// (a yellow target or button), the reserve does not answer, so the child's click goes only to the game.
// alive(stage, reserve, { extra }) gives { add(object3d), remove(object3d), stop() }: add() makes a level's own animal, person or tool answer too
// (anything with look(), act() or userData.animal / person / machine).
import { THREE } from './common.js';
import { cam, canvas } from '../../level-kit/stage.js';
import * as stage from '../../level-kit/stage.js';
import { bendFrom, shiver } from './flora.js';
import { voice } from './reserve-sound.js';
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), hitP = new THREE.Vector3();
const BEND = new Set(['reed', 'grass', 'flowers', 'sedge', 'marram', 'fern']), TREE = new Set(['alder', 'willow', 'oak', 'hazel']);
// the object whose answer counts: climb from the mesh that was hit to the first group that has look() or act()
const owner = (o) => { let q = o; while (q) { if (q.look || q.act || q.userData?.animal || q.userData?.person) return q; q = q.parent; } return null; };
export function alive(s, R, o = {}) {
  const things = new Set(), flora = [], waterMesh = R?.water?.mesh || null; let hoverObj = null, lastMove = 0, lastRustle = 0, pending = null;
  const collect = (root) => root && root.traverse((q) => { if (q.isInstancedMesh && q.userData.kind && (BEND.has(q.userData.kind) || TREE.has(q.userData.kind))) flora.push(q); if (q.look || q.act) things.add(q); });
  if (R) { collect(R.group); } for (const e of o.extra || []) collect(e);
  const kitBusy = () => !!stage.hover;
  const cast = (e) => { const r = canvas.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ndc, cam); };
  const hitThing = () => { let best = null, bd = Infinity; for (const t of things) { if (!t.parent || !t.visible) continue; const h = ray.intersectObject(t, true)[0]; if (h && h.distance < bd) { bd = h.distance; best = owner(h.object) || t; } } return best ? { obj: best, d: bd } : null; };
  const hitFlora = (bend) => { let best = null; for (const m of flora) { if (bend !== BEND.has(m.userData.kind)) continue; const h = ray.intersectObject(m, false)[0]; if (h && (!best || h.distance < best.distance)) best = h; } return best; };
  const ground = () => { const h = waterMesh ? ray.intersectObject(waterMesh, false)[0] : null; if (h) return { p: h.point, water: true, d: h.distance }; return ray.ray.intersectPlane(plane, hitP) ? { p: hitP.clone(), water: false, d: ray.ray.origin.distanceTo(hitP) } : null; };
  const perk = (t) => { const b = t.body || t.torso; if (!b || t.busy) return; const y0 = b.position.y; let k = 0; const step = () => { k += 0.08; b.position.y = y0 + Math.sin(Math.min(1, k) * Math.PI) * 0.04; if (k < 1) requestAnimationFrame(step); else b.position.y = y0; }; step(); };
  const move = (e) => { pending = e; if (lastMove) return; lastMove = requestAnimationFrame(() => { lastMove = 0; const ev = pending; if (!ev || kitBusy()) { hoverObj = null; return; } cast(ev);
    const t = hitThing(); if (t && t.obj !== hoverObj) { hoverObj = t.obj; if (t.obj.look) t.obj.look(cam.position.x, cam.position.z); if (t.obj.userData.person && t.obj.face) t.obj.face('smile'); perk(t.obj); }
    if (!t) hoverObj = null;
    const g = ground(); if (g) { if (R?.mist?.part) R.mist.part(g.p.x, g.p.z, 4); const f = hitFlora(true); if (f) { bendFrom(f.point.x, f.point.z, 2.2, 1); G_hold(true); const now = performance.now(); if (now - lastRustle > 700) { lastRustle = now; voice('rustle'); } } else { bendFrom(g.p.x, g.p.z, 1.6, 0.6); G_hold(false); } } }); };
  const click = (e) => { if (kitBusy()) return; cast(e); const t = hitThing(), tree = hitFlora(false), g = ground(), reed = hitFlora(true);
    const dT = t ? t.d : Infinity, dTree = tree ? tree.distance : Infinity, dG = g ? g.d : Infinity, dR = reed ? reed.distance : Infinity, m = Math.min(dT, dTree, dG, dR);
    if (m === Infinity) return; if (m === dT) { t.obj.act && t.obj.act(); return; }
    if (m === dTree) { shiver(tree.object, tree.instanceId); voice('leaf'); return; }
    if (m === dR) { shiver(reed.object, reed.instanceId); bendFrom(reed.point.x, reed.point.z, 2.6, 1.3); voice('rustle'); return; }
    if (g.water && R) { R.ring(g.p.x, g.p.z, 0.9); voice('plink'); } };
  let held = false; const G_hold = (v) => { held = v; };
  canvas.addEventListener('pointermove', move); canvas.addEventListener('click', click);
  return { add(obj) { collect(obj); }, remove(obj) { things.delete(obj); }, stop() { canvas.removeEventListener('pointermove', move); canvas.removeEventListener('click', click); }, get held() { return held; } };
}
