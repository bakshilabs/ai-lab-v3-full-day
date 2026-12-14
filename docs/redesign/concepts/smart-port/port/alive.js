// Everything the child sees answers the mouse (DIRECTION.md section 11). A level calls alive() once for its scene, and every agent, person,
// animal, box, ship, crane and thing of the port answers a hover with a small movement and a quiet sound, and a click with a bigger one.
// Toys never look like buttons: the pointer stays an arrow over them, and they are never yellow. The structure follows Robot Farm's alive.js;
// the answers are the port's own.
//
//   const a = alive(s, { port, things: [...more objects], holding: () => bool, sound })
//     s        the kit scene (its picks are the clickable things; anything clickable wins over a toy at the same place)
//     port     what buildPort gave back (its toys and its yard boxes are added)
//     things   any other objects: agents from agents.js, people and animals from folk.js, boxes, ships, lorries and carriers from boxes.js,
//              canisters from tube.js, or a level's own; a level's own object answers if it has userData.kind set to one of the kinds below,
//              or userData.poke = (click, point) => {}
//     holding  a function that says whether the child is holding or dragging something now; while it is true nothing answers
//   a.add(obj), a.remove(obj), a.tick(t) (call it from the scene's tick), a.label(el) (a label, count or portrait on the page that nods and ticks)
//
// The limits (DIRECTION.md section 11): a toy never moves, hides or delays a target, and never changes anything that is evidence. So the plug
// posts, the Port Board, the canisters, the job tags and the berth signs answer with a sound only (or a very small wobble where they are never
// evidence); an agent's signal flag, a slip, the clock and the tide are never touched here.
import { THREE } from './mats.js';
import { canvas, cam } from '../../level-kit/stage.js';
import * as stage from '../../level-kit/stage.js';
import { sound as portSound } from './port-sound.js';

const SOFT = 0.5;   // toy sounds are quieter than the task's sounds
const wob = (o, k = 1) => { o.userData.wob = Math.max(o.userData.wob || 0, k); };
const AGENT_VOICE = { atlas: 'atlas', beacon: 'beacon', lofty: 'lofty', tally: 'tally', rumble: 'rumble' };
// what each kind does on a hover (h) and on a click (c), and the sound it makes (s). o is the object of that kind; p is the point in the world
// under the pointer; port is what buildPort gave back
const ANSWERS = {
  // an agent under the pointer looks at the child (the camera); on a click it waves and speaks its notes
  agent: { h: (o) => { o.lookAt3 && o.lookAt3(cam.position.x, cam.position.y, cam.position.z); }, c: (o) => { o.wave && o.wave(); }, s: (o, c) => (c ? AGENT_VOICE[o.userData.who] || 'hm' : null) },
  // a person looks at the child and lets go after two seconds; on a click waves or touches the cap
  person: { h: (o) => { if (!o.lookAt3) return; o.lookAt3(cam.position.x, cam.position.y, cam.position.z); clearTimeout(o.userData.lookOff); o.userData.lookOff = setTimeout(() => { o.look && o.look(false); }, 2000); },
    c: (o) => { (o.tip && Math.random() < 0.5 ? o.tip() : o.wave && o.wave()); }, s: () => 'hm' },
  cat: { h: (o) => o.wake && o.wake(1.2), c: (o) => o.wake && o.wake(2.5), s: () => 'purr' },                       // Anchor opens one eye and purrs
  seal: { h: (o) => wob(o, 0.4), c: (o) => o.dive && o.dive(), s: (_, c) => (c ? 'splash' : null) },              // Salty dives and comes up again
  gull: { h: (o) => o.flap && o.flap(0.6), c: (o) => o.flap && o.flap(), s: (_, c) => (c ? 'squawk' : null) },    // Chip flaps and squawks once
  crab: { h: (o) => wob(o, 0.5), c: (o) => o.scuttle && o.scuttle(), s: () => 'scuttle' },                         // a crab scuttles sideways
  fish: { h: () => {}, c: (o) => o.jump && o.jump(), s: (_, c) => (c ? 'plop' : null) },                           // a fish jumps
  cormorant: { h: (o) => wob(o, 0.4), c: (o) => { if (o.dry) { o.dry(true); setTimeout(() => o.dry(false), 1600); } }, s: (_, c) => (c ? 'squawk' : null) },
  // boxes give their hollow note (each colour its own pitch) and rock a little
  box: { h: (o) => { o.rock ? o.rock() : wob(o, 0.2); }, c: (o) => { o.rock ? o.rock() : wob(o, 0.5); }, s: (o) => ['bong', { pitch: o.userData.colour }] },
  // ships give one soft toot from the funnel and a puff of white steam
  ship: { h: () => {}, c: (o) => { o.horn && o.horn(); }, s: (_, c) => (c ? 'horn' : null) },
  boat: { h: (o) => wob(o, 0.15), c: (o) => { o.horn ? o.horn() : wob(o, 0.4); }, s: (_, c) => (c ? 'horn' : null) },
  // cranes nod their booms
  crane: { h: () => {}, c: (o) => { const cr = o.crane; cr && cr.nod ? cr.nod() : wob(o, 0.1); }, s: (_, c) => (c ? 'crane' : null) },
  lorry: { h: (o) => wob(o, 0.12), c: (o) => wob(o, 0.35), s: (_, c) => (c ? 'horn' : 'tick') },
  carrier: { h: (o) => wob(o, 0.1), c: (o) => wob(o, 0.3), s: (_, c) => (c ? 'crane' : 'tick') },
  wagon: { h: (o) => wob(o, 0.15), c: (o) => wob(o, 0.4), s: () => 'ring' },
  buoy: { h: (o) => wob(o, 0.5), c: (o) => wob(o, 1.2), s: () => 'bell' },                                         // buoys ring
  rope: { h: (o) => wob(o, 0.2), c: (o) => wob(o, 0.5), s: () => 'creak' },                                       // ropes creak
  bollard: { h: () => {}, c: () => {}, s: () => 'ring' },                                                          // a dull iron ring
  flag: { h: (o) => wob(o, 0.5), c: (o) => wob(o, 1.2), s: () => 'snap' },                                        // flags and pennants snap
  pennants: { h: (o) => wob(o, 0.3), c: (o) => wob(o, 0.8), s: () => 'snap' },
  sea: { h: () => {}, c: (o, p) => ripple(o, p), s: (_, c) => (c ? 'splash' : null) },                              // the sea and puddles ripple
  puddle: { h: () => {}, c: (o, p) => ripple(o, p), s: (_, c) => (c ? 'splash' : null) },
  lamp: { h: () => {}, c: (o) => { o.glow && o.glow(); }, s: () => 'chime' },                                      // lamps glow brighter for a moment
  lighthouse: { h: () => {}, c: (o) => { o.wink && o.wink(); }, s: () => 'chime' },                                 // the lighthouse winks
  lantern: { h: (o) => { o.userData.swing = 0.25; }, c: (o) => { o.userData.swing = 0.6; }, s: () => 'chime' },
  // things that are evidence or targets in some level: a sound only, nothing moves or changes
  plug: { h: () => {}, c: () => {}, s: (_, c) => (c ? 'lever' : 'tick') },
  board: { h: () => {}, c: () => {}, s: (_, c) => (c ? 'flaps' : 'tick') },
  canister: { h: () => {}, c: () => {}, s: () => 'tick' },
  tag: { h: () => {}, c: () => {}, s: () => 'tick' },
  sign: { h: () => {}, c: () => {}, s: () => 'tick' },
};
export const KINDS = Object.keys(ANSWERS);

const RING = new THREE.RingGeometry(0.9, 1, 40);
function ripple(o, p) { const m = new THREE.Mesh(RING, new THREE.MeshBasicMaterial({ color: '#e8f4ff', transparent: true, opacity: 0.8, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.copy(p); m.position.y += 0.03; const sc = o.parent || o; sc.add(m); sc.worldToLocal(m.position); let t = 0;
  const step = () => { t += 0.02; m.scale.setScalar(0.05 + t * 0.9); m.material.opacity = 0.8 * (1 - t); if (t < 1) requestAnimationFrame(step); else { sc.remove(m); m.material.dispose(); } }; step(); }
// a lantern swings on its handle for a moment
const swingTick = (x, t) => { const sw = x.userData.swing; if (sw > 0.001) { x.rotation.x = Math.sin(t * 7) * sw; x.userData.swing = sw * 0.96; if (x.userData.swing < 0.005) { x.userData.swing = 0; x.rotation.x = 0; } } };

export function alive(s, o = {}) { const port = o.port, list = new Set(), holding = o.holding || (() => false), sound = o.sound || portSound;
  const add = (x) => { if (x) list.add(x); }; (port ? port.toys : []).forEach(add); (port && port.yardBoxes ? port.yardBoxes : []).forEach(add); (o.things || []).forEach(add);
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let over = null, overT = 0, lastSound = 0, ptr = null;
  // the thing that answers is the nearest one up the tree that is in the list or has a kind with an answer (a box on a ship's deck answers by itself)
  const SMALL = ['box', 'gull', 'fish', 'crab', 'lantern', 'canister', 'tag'];
  const kindOf = (obj) => { for (let x = obj; x; x = x.parent) { if (list.has(x) || (x.userData && x.userData.poke)) return x; const k = x.userData && x.userData.kind; if (k && SMALL.includes(k)) return x; } return null; };
  const find = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); const hits = ray.intersectObjects([...list], true); for (const h of hits) { if (!h.object.visible) continue; const k = kindOf(h.object); if (k) return { obj: k, p: h.point }; } return null; };
  const answer = (obj, p, click) => { if (obj.userData.poke) { obj.userData.poke(click, p); return; } const A = ANSWERS[obj.userData.kind]; if (!A) return; (click ? A.c : A.h)(obj, p, port);
    const now = performance.now(); let nm = A.s && A.s(obj, click), opt = {}; if (Array.isArray(nm)) [nm, opt] = nm;
    if (nm && (click || now - lastSound > 450)) { sound(nm, { ...opt, gain: click ? SOFT : SOFT * 0.6 }); lastSound = now; } };
  const move = (e) => { ptr = e; if (holding() || stage.hover) { over = null; return; } const f = find(e); if (!f) { over = null; return; }
    if (f.obj !== over || performance.now() - overT > 1600) { over = f.obj; overT = performance.now(); answer(f.obj, f.p, false); } else if (['agent', 'person'].includes(f.obj.userData.kind)) ANSWERS[f.obj.userData.kind].h(f.obj, f.p); };
  const click = (e) => { if (holding() || stage.hover) return; const f = find(e); if (f) answer(f.obj, f.p, true); };
  canvas.addEventListener('pointermove', move); canvas.addEventListener('click', click);
  // agents follow the pointer with their eyes at all times when idle: the point is on the pointer's ray at the agent's own distance from the
  // camera, moved 0.6 towards the camera, so that it is never behind an agent that stands near the camera (Robot Farm's backlog 1.1)
  const tick = (t) => { for (const x of list) { const w = x.userData.wob; if (w > 0.001) { x.rotation.z = Math.sin(t * 18) * 0.035 * w; x.userData.wob = w * 0.93; if (x.userData.wob < 0.01) { x.userData.wob = 0; x.rotation.z = 0; } } if (x.userData.kind === 'lantern') swingTick(x, t); }
    if (ptr && !holding()) { const r = canvas.getBoundingClientRect(); v2.set((ptr.clientX - r.left) / r.width * 2 - 1, -((ptr.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); const p = new THREE.Vector3(), w = new THREE.Vector3(); for (const ag of list) if (ag.userData.kind === 'agent' && !ag.userData.busy && ag.lookAt3) { (ag.head || ag).getWorldPosition(w); ray.ray.at(Math.max(0.3, w.distanceTo(cam.position) - 0.6), p); ag.lookAt3(p.x, p.y, p.z); } } };
  // labels, counts and Florence's portrait on the page: a very small nod and a soft tick, and they keep their flat look
  const label = (el) => { el.addEventListener('pointerenter', () => { if (holding()) return; el.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-2px)' }, { transform: 'translateY(0)' }], { duration: 260 }); sound('tick', { gain: SOFT * 0.5 }); }); };
  return { add, remove: (x) => list.delete(x), tick, label, list }; }
