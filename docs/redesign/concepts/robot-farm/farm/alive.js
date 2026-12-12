// Everything the child sees answers the mouse (DIRECTION.md section 10). A level calls alive() once for its scene and every robot, person,
// animal, plant, fruit and thing of the farm answers a hover with a small movement and a quiet sound, and a click with a bigger one.
// Toys never look like buttons: the pointer stays an arrow over them, and they are never yellow.
//
//   const a = alive(s, { farm, things: [...more objects], holding: () => bool, sound })
//     s        the kit scene (its picks are the clickable things; anything clickable wins over a toy at the same place)
//     farm     what buildFarm gave back (its toys are added)
//     things   any other objects: robots from robots.js, people and animals from folk.js, produce from produce.js, crates, or a level's own;
//              a level's own object answers if it has userData.kind set to one of the kinds below, or userData.poke = (click) => {}
//     holding  a function that says whether the child is holding or dragging something now; while it is true nothing answers
//   a.add(obj), a.remove(obj), a.tick(t) (call it from the scene's tick), a.label(el) (a label, counter or portrait on the page that nods and ticks)
// Every kind the farm draws has an answer here (BUILDER-RULES.md section 9.3). The kinds are listed in ANSWERS below.
import { THREE } from './mats.js';
import { canvas, cam } from '../../level-kit/stage.js';
import * as stage from '../../level-kit/stage.js';
import { sound as farmSound } from './farm-sound.js';

const SOFT = 0.5;   // toy sounds are quieter than the task's sounds
const wob = (o, k = 1) => { o.userData.wob = Math.max(o.userData.wob || 0, k); };
// what each kind does on a hover (h) and on a click (c). o is the object of that kind; p is the point in the world where the pointer is
const ANSWERS = {
  // backlog 1.1: a robot under the pointer looks at the child (the camera), never at the point on its own body
  robot: { h: (o) => { o.lookAt3 && o.lookAt3(cam.position.x, cam.position.y, cam.position.z); }, c: (o) => { o.wave && o.wave(); }, s: (o) => o.userData.robot },
  // a person looks at the child (the camera) and lets go after two seconds. Repair, 7 Dec: before this, a person looked at the point under the
  // pointer, which is on the person's own body, so the head twisted far round and stayed there. A level's own look in the meantime is kept.
  person: { h: (o) => { if (!o.lookAt3) return; if (!o.userData.lookWrapped) { const f = o.lookAt3; o.lookAt3 = (...a) => { o.userData.lookN = (o.userData.lookN || 0) + 1; return f(...a); }; o.userData.lookWrapped = true; }
    o.lookAt3(cam.position.x, cam.position.y, cam.position.z); const n = o.userData.lookN; clearTimeout(o.userData.lookOff); o.userData.lookOff = setTimeout(() => { if (o.userData.lookN === n && o.look) o.look(false); }, 2000); }, c: (o) => { (o.userData.who === 'joe' && o.tip ? o.tip() : o.wave && o.wave()); }, s: () => 'hm' },
  dog: { h: (o) => o.wag && o.wag(0.8), c: (o) => { o.wag && o.wag(1.6); }, s: (_, c) => (c ? 'bark' : null) },
  hen: { h: (o) => o.peck && o.peck(), c: (o) => (o.flap ? o.flap() : o.peck && o.peck()), s: () => 'cluck' },
  goat: { h: (o) => o.chew && o.chew(1), c: (o) => o.chew && o.chew(2.5), s: (_, c) => (c ? 'bleat' : null) },
  cat: { h: (o) => o.wake && o.wake(1.2), c: (o) => o.wake && o.wake(2.5), s: () => 'purr' },
  duck: { h: (o) => wob(o, 0.5), c: (o) => (o.dive ? o.dive() : wob(o, 1)), s: () => 'quack' },
  bees: { h: (o) => o.swirl && o.swirl(), c: (o) => o.swirl && o.swirl(), s: () => 'rustle' },
  swallow: { h: (o) => wob(o, 0.6), c: (o) => wob(o, 1), s: () => 'chime' },
  geese: { h: (o) => wob(o, 0.4), c: (o) => wob(o, 1), s: () => 'quack' },
  tree: { h: (o) => o.shake && o.shake(), c: (o) => { o.shake && o.shake(); if (o.apples) { const a = o.apples.find((x) => x.visible && !x.userData.dropped); if (a) drop(a); } }, s: () => 'rustle' },
  apple: { h: (o) => wob(o, 0.6), c: (o) => drop(o), s: (_, c) => (c ? 'pop' : 'rustle') },
  tomato: { h: (o) => wob(o, 0.6), c: (o) => wob(o, 1.4), s: () => 'pop' },
  plant: { h: (o) => wob(o, 0.6), c: (o) => wob(o, 1.4), s: () => 'rustle' },
  leaf: { h: (o) => wob(o, 0.5), c: (o) => wob(o, 1.2), s: () => 'rustle' },
  pumpkin: { h: (o) => wob(o, 0.3), c: (o) => wob(o, 1), s: () => 'knock' },
  ball: { h: (o) => wob(o, 0.5), c: (o) => hop(o), s: () => 'pop' },
  puddle: { h: () => {}, c: (o, p) => ripple(o, p), s: () => 'splash' },
  door: { h: (o) => wob(o, 0.3), c: (o) => wob(o, 1), s: () => 'creak' },
  vane: { h: (o) => { o.extra = (o.extra || 0) + 1.5; }, c: (o) => { o.extra = (o.extra || 0) + 8; }, s: () => 'creak' },
  pump: { h: (o, p, farm) => { if (farm && farm.pump) farm.pump.speed = Math.max(farm.pump.speed, 1.8); }, c: (o, p, farm) => { if (farm && farm.pump) farm.pump.speed = 4; }, s: () => 'creak' },
  scarecrow: { h: (o) => wob(o, 0.3), c: (o) => tipHat(o), s: () => 'rustle' },
  lantern: { h: (o) => { o.userData.swing = 0.25; }, c: (o) => { o.userData.swing = 0.6; }, s: () => 'chime' },
  flag: { h: (o) => wob(o, 0.4), c: (o) => wob(o, 1), s: () => 'rustle' },
  trough: { h: (o) => wob(o, 0.2), c: (o) => wob(o, 0.6), s: () => 'splash' },
  bench: { h: (o) => wob(o, 0.2), c: (o) => wob(o, 0.6), s: () => 'creak' },
  compost: { h: (o) => wob(o, 0.3), c: (o) => wob(o, 1), s: () => 'rustle' },
  crate: { h: (o) => wob(o, 0.3), c: (o) => wob(o, 1), s: () => 'knock' },
  truck: { h: (o) => wob(o, 0.15), c: (o) => { wob(o, 0.5); if (o.lights) { o.lights(1); setTimeout(() => o.lights(0), 500); } }, s: () => 'chime' },
  brazier: { h: (o) => wob(o, 0.1), c: (o) => wob(o, 0.3), s: () => 'rustle' },
  cloud: { h: (o) => wob(o, 0.3), c: (o) => wob(o, 1), s: () => 'rustle' },
  sign: { h: (o) => wob(o, 0.3), c: (o) => wob(o, 0.8), s: () => 'tick' },
};
export const KINDS = Object.keys(ANSWERS);

function drop(a) { if (a.userData.dropped) return; a.userData.dropped = true; const p0 = a.position.clone(), wp = a.getWorldPosition(new THREE.Vector3()); const floor = p0.y - wp.y + 0.08; let v = 0, y = p0.y, bounced = 0; const t0 = performance.now();
  const step = () => { v -= 9.8 * 0.016; y += v * 0.016; if (y < floor) { y = floor; v = -v * 0.35; bounced++; if (bounced === 1) farmSound('knock', { gain: SOFT }); } a.position.y = y;
    if (bounced < 3 && performance.now() - t0 < 4000) requestAnimationFrame(step); else { a.position.y = floor; setTimeout(() => { a.position.copy(p0); a.userData.dropped = false; }, 6000); } };   // the apple goes back on its branch after a while, so that nothing a level counts is lost
  step(); }
function hop(o) { const y0 = o.position.y; let t = 0; const step = () => { t += 0.03; o.position.y = y0 + Math.sin(Math.min(1, t) * Math.PI) * 0.25; if (t < 1) requestAnimationFrame(step); else o.position.y = y0; }; step(); }
function tipHat(o) { const h = o.hat; if (!h) return wob(o, 1); const y0 = h.position.y; let t = 0; const step = () => { t += 0.025; const on = Math.sin(Math.min(1, t) * Math.PI); h.position.y = y0 + on * 0.12; h.rotation.z = on * 0.4; if (t < 1) requestAnimationFrame(step); else { h.position.y = y0; h.rotation.z = 0; } }; step(); }
const RING = new THREE.RingGeometry(0.9, 1, 40);
function ripple(o, p) { const m = new THREE.Mesh(RING, new THREE.MeshBasicMaterial({ color: '#e8f4ff', transparent: true, opacity: 0.8, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.copy(p); m.position.y += 0.02; const sc = o.parent; sc.add(m); sc.worldToLocal(m.position); let t = 0;
  const step = () => { t += 0.02; m.scale.setScalar(0.05 + t * 0.8); m.material.opacity = 0.8 * (1 - t); if (t < 1) requestAnimationFrame(step); else { sc.remove(m); m.material.dispose(); } }; step(); }

export function alive(s, o = {}) { const farm = o.farm, list = new Set(), holding = o.holding || (() => false), sound = o.sound || farmSound;
  const add = (x) => { if (x) list.add(x); }; (farm ? farm.toys : []).forEach(add); (o.things || []).forEach(add);
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let over = null, overT = 0, lastSound = 0, ptr = null;
  // the thing that answers is the nearest one up the tree that is in the list; a small fruit or leaf inside a bigger toy answers by itself
  const kindOf = (obj) => { for (let x = obj; x; x = x.parent) { const k = x.userData && x.userData.kind; if (['apple', 'tomato', 'leaf', 'ball'].includes(k)) return x; if (list.has(x) || (x.userData && x.userData.poke)) return x; } return null; };
  const find = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); const hits = ray.intersectObjects([...list], true); for (const h of hits) { if (!h.object.visible) continue; const k = kindOf(h.object); if (k) return { obj: k, p: h.point }; } return null; };
  const answer = (obj, p, click) => { if (obj.userData.poke) { obj.userData.poke(click, p); return; } const A = ANSWERS[obj.userData.kind]; if (!A) return; (click ? A.c : A.h)(obj, p, farm);
    const now = performance.now(), nm = A.s && A.s(obj, click); if (nm && (click || now - lastSound > 450)) { sound(nm, { gain: click ? SOFT : SOFT * 0.6 }); lastSound = now; } };
  const move = (e) => { ptr = e; if (holding() || stage.hover) { over = null; return; } const f = find(e); if (!f) { over = null; return; }
    if (f.obj !== over || performance.now() - overT > 1600) { over = f.obj; overT = performance.now(); answer(f.obj, f.p, false); } else if (['robot', 'person'].includes(f.obj.userData.kind)) ANSWERS[f.obj.userData.kind].h(f.obj, f.p); };
  const click = (e) => { if (holding() || stage.hover) return; const f = find(e); if (f) answer(f.obj, f.p, true); };
  canvas.addEventListener('pointermove', move); canvas.addEventListener('click', click);
  // robots follow the pointer with their eyes at all times when idle. Backlog 1.1: the point is on the pointer's ray at the robot's own distance
  // from the camera, moved 0.6 m towards the camera, so it is never behind a robot that stands near the camera (that made Pip twitch)
  const tick = (t) => { for (const x of list) { const w = x.userData.wob; if (w > 0.001) { x.rotation.z = Math.sin(t * 18) * 0.035 * w; x.userData.wob = w * 0.93; if (x.userData.wob < 0.01) { x.userData.wob = 0; x.rotation.z = 0; } } }
    if (ptr && !holding()) { const r = canvas.getBoundingClientRect(); v2.set((ptr.clientX - r.left) / r.width * 2 - 1, -((ptr.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); const p = new THREE.Vector3(), w = new THREE.Vector3(); for (const rb of list) if (rb.userData.kind === 'robot' && !rb.userData.busy && rb.lookAt3) { (rb.head || rb).getWorldPosition(w); ray.ray.at(Math.max(0.3, w.distanceTo(cam.position) - 0.6), p); rb.lookAt3(p.x, p.y, p.z); } } };
  // labels, counters and Florence's portrait on the page: a very small nod and a soft tick, and they keep their flat look
  const label = (el) => { el.addEventListener('pointerenter', () => { if (holding()) return; el.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-2px)' }, { transform: 'translateY(0)' }], { duration: 260 }); sound('tick', { gain: SOFT * 0.5 }); }); };
  return { add, remove: (x) => list.delete(x), tick, label, list }; }
