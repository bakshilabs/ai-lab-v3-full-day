// Aliveness (DIRECTION.md section 11): everything a child sees answers the mouse with a small movement and a sound, even when it is not a button,
// and feels like a toy, never like a button. The yard provides it once; a level calls alive() after building the yard.
//
//   const life = alive(yard, { busy })   busy: optional, a function that is true while the child holds or drags something (then nothing answers)
//   life.add(object3d, { hover, click, sound })   a level's own thing: hover() and click() are what it does; sound is a name from yard-sound.js
//   life.part(object3d)                  a part of an invention (from parts.js part() or invention().parts): a click does its one trick and sound
//   life.label(el)                       a label, counter, Florence's glass or portrait: a very small nod and a soft tick on hover, nothing more
//   life.stop()
// The limits: a toy never moves, hides or delays a target; anything that can be pressed wins over a toy at the same place (the kit's picks and
// every [data-press] element); toy sounds are quieter than task sounds; the pointer becomes a hand only over yellow things, so a toy never changes
// it; while instruction pages show, toys still move under the pointer but do not answer a click.
import { THREE, cam } from '../../level-kit/stage.js';
import { sound, partSound } from './yard-sound.js';
import { instructOff } from './click.js';

export function alive(yard, o = {}) {
  const view = document.getElementById('view'), canvas = document.getElementById('c') || (view && view.querySelector('canvas'));
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), items = [];
  const add = (obj, a) => { obj.traverse((m) => { if (m.isMesh) m.userData.aliveOf = items.length; }); items.push({ obj, ...a }); return obj; };
  // the people, the dogs, the cat and Popper
  const F = yard.folk || {};
  for (const [k, p] of Object.entries(F)) { if (!p || !p.root) continue; const kind = p.kind;
    if (kind === 'person') add(p.root, { hover: (pt) => p.look(pt), leave: () => p.look(null), click: () => p.poke(), sound: 'hm' });
    else if (kind === 'pickle') add(p.root, { hover: () => p.wag(0.8), click: () => p.poke(), sound: 'bark' });
    else if (kind === 'tin') add(p.root, { hover: () => p.earsUp(true), click: () => p.poke(), sound: 'whirr' });
    else if (kind === 'cat') add(p.root, { click: () => p.poke(), sound: 'meow' }); }
  if (yard.popper) add(yard.popper.root, { hover: () => yard.popper.rattle(0.4), hoverSound: 'rattle', click: () => yard.popper.ring(), sound: 'bell' });
  // the yard's things: each toy of yard.js knows how it moves when its timer is set
  const TOY_SOUND = { whirligig: 'tick', fountain: 'pop', cog: 'clank', frame: 'tick', lantern: 'tick', soup: 'pock', spoon: 'tick', rocket: 'rockets', flowers: 'tick', pigeon: 'tick' };
  for (const t of yard.toys || []) add(t.obj, { hover: () => { if (t.kind === 'whirligig') boostNear(t.obj); }, click: () => { t.t = 0.9; }, sound: TOY_SOUND[t.kind] || 'tick' });
  const boostNear = (obj) => { for (const sp of yard.spinners || []) sp.boost = 1.2; };
  const part = (obj) => add(obj, { click: () => { if (obj.userData.trick) obj.userData.trick(); }, sound: partSound(obj.userData.id) });
  const label = (el) => { el.addEventListener('pointerenter', () => { el.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(-2deg)' }, { transform: 'rotate(1deg)' }, { transform: 'rotate(0)' }], { duration: 260 }); sound('tick', { toy: true, gain: 0.6 }); }); return el; };
  // finding the thing under the pointer
  const meshes = () => { const out = []; for (const it of items) it.obj.traverse((m) => { if (m.isMesh && m.visible) out.push(m); }); return out; };
  const hitAt = (e) => { const r = canvas.getBoundingClientRect(); ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ptr, cam);
    const h = ray.intersectObjects(meshes(), false)[0]; if (!h) return null; let m = h.object; while (m && m.userData.aliveOf === undefined) m = m.parent; return m ? { it: items[m.userData.aliveOf], point: h.point } : null; };
  // anything that can be pressed wins: a DOM thing marked by the pressable files, or one of the kit's picks (the kit shows the hand on #view)
  const pressable = (e) => (e.target && e.target.closest && e.target.closest('[data-press], button, .plate.tap')) || (view && view.classList.contains('can'));
  const busy = () => (o.busy && o.busy()) || document.body.classList.contains('dragging');
  let over = null, lastHover = 0;
  const move = (e) => { if (busy() || pressable(e)) { if (over && over.leave) over.leave(); over = null; return; } const h = hitAt(e); const it = h && h.it;
    if (it !== over) { if (over && over.leave) over.leave(); over = it; if (it && performance.now() - lastHover > 250) { lastHover = performance.now(); if (it.hoverSound) sound(it.hoverSound, { toy: true, gain: 0.5 }); } }
    if (it && it.hover) it.hover([h.point.x, h.point.y, h.point.z]); };
  const click = (e) => { if (busy() || pressable(e)) return; if (instructOff(canvas)) return; const h = hitAt(e); if (!h) return; const it = h.it; if (it.click) it.click(); if (it.sound) sound(it.sound, { toy: true }); };
  if (canvas) { canvas.addEventListener('pointermove', move); canvas.addEventListener('click', click); }
  return { add, part, label, stop() { if (canvas) { canvas.removeEventListener('pointermove', move); canvas.removeEventListener('click', click); } } };
}
