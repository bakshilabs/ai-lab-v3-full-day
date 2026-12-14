// Everything responds (DIRECTION.md section 10). Everything the child sees answers the mouse with a small movement and a sound, and what is only
// alive feels like a toy and never looks like a button: no yellow, no outline, no hand pointer (the pointer becomes a hand only over yellow things).
//   const alive = makeAlive(scene)          one per scene, after the ground and the level's people are built
//   alive.ground(ground)                    gives an answer to every kind of thing the ground draws (attractions, landmarks, flags, posts, wheel...)
//   alive.add(thing, kind, { evidence })    one more toy: thing has a hit mesh (thing.hit) and usually poke(); kind is one of
//                                           'tip', 'person', 'visitor', 'performer', 'dog', 'cloth', 'wheel', 'board', 'screen', 'pond', 'rope', 'jar', 'act', 'thing'
//   alive.testing(on)                       while a test runs, things marked evidence give no toy reaction (faces, jars, the Big Board, the crowd's counts)
//   alive.pages(on)                         while instruction pages show, toys answer the pointer passing over them but not a click
//   alive.holding(on)                       nothing answers while the child holds or drags something
//   alive.tick(t, dt)                       call every picture (Tip's eyes follow the pointer when it is idle)
//   aliveLabel(element)                     a label, counter, the discovery glass or Florence's portrait: a very small nod and a soft tick on hover
// The limits: a toy never moves, hides or delays a target; anything clickable (the kit's picks) wins over a toy at the same place; toy sounds are quieter.
import { THREE, canvas, cam, hover } from '../../level-kit/stage.js';
import { snd } from './fest-sound.js';

const NOD = `@keyframes ffnod{0%{transform:translateY(0)}40%{transform:translateY(-2px)}100%{transform:translateY(0)}}.ff-nod{animation:ffnod .32s ease-out}`;
let nodCss = false;
export function aliveLabel(el) { if (!nodCss) { const st = document.createElement('style'); st.textContent = NOD; document.head.append(st); nodCss = true; }
  el.addEventListener('pointerenter', () => { el.classList.remove('ff-nod'); void el.offsetWidth; el.classList.add('ff-nod'); snd.tick(); }); return el; }

export function makeAlive(s) {
  const toys = [], ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let test = false, pages = false, hold = false, over = null, pointer = null, lastMove = 0;
  const add = (thing, kind = 'thing', o = {}) => { const hit = thing.hit || thing.userData?.hit || thing; if (!hit || !hit.isObject3D) return thing; toys.push({ thing, kind, hit, evidence: !!o.evidence, sound: o.sound }); return thing; };
  const pick = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam);
    let best = null, bd = Infinity; for (const t of toys) { if (test && t.evidence) continue; const h = ray.intersectObject(t.hit, true)[0]; if (h && h.distance < bd) { bd = h.distance; best = { t, p: h.point }; } } return best; };
  const onMove = (e) => { if (hold) return; lastMove = performance.now(); const r = canvas.getBoundingClientRect(); pointer = [(e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1];
    if (hover) { over = null; return; } const h = pick(e); const t = h && h.t; if (t && t !== over) { const th = t.thing;
      // hover: people look at the pointer, cloth flutters, a lantern swings; nothing that hides or moves a target
      if ((t.kind === 'person' || t.kind === 'visitor' || t.kind === 'performer') && th.look) th.look([h.p.x, h.p.y, h.p.z]);
      if (t.kind === 'cloth' && th.flap) th.flap(); }
    if (!t && over && over.thing.look && (over.kind === 'person' || over.kind === 'visitor')) over.thing.look([cam.position.x, cam.position.y, cam.position.z]);
    over = t || null; };
  const onClick = (e) => { if (hold || pages || hover) return; const h = pick(e); if (!h) return; const { t } = h, th = t.thing;
    switch (t.kind) {
      case 'tip': th.spin && th.spin(); snd.tip(); snd.creak(true); break;
      case 'person': th.wave && th.wave(1.2); snd.toy('person'); break;
      case 'visitor': th.wave && th.wave(1.2); snd.toy('person'); break;    // the wave lifts the left arm with the wristband
      case 'performer': th.perform ? th.perform() : th.poke && th.poke(); snd.kind(t.sound || 'music', true); break;
      case 'act': th.perform && th.perform(); snd.kind(t.sound || th.a?.kind || 'music', true); break;
      case 'dog': th.spin && th.spin(); snd.bark(); break;
      case 'cloth': th.flap ? th.flap() : th.poke && th.poke(); snd.toy('cloth'); break;
      case 'wheel': th.nudge && th.nudge(); snd.toy('wheel'); break;
      case 'board': th.poke && th.poke(); snd.toy('board'); break;
      case 'screen': th.poke && th.poke(); snd.toy('screen'); break;
      case 'pond': snd.toy('pond'); break;
      case 'rope': snd.toy('rope'); break;
      case 'jar': snd.toy('jar'); break;
      default: th.poke && th.poke(); snd.toy(t.sound || 'label'); } };
  canvas.addEventListener('pointermove', onMove); canvas.addEventListener('click', onClick);
  const me = { toys, add,
    testing(on) { test = !!on; return me; }, pages(on) { pages = !!on; return me; }, holding(on) { hold = !!on; return me; },
    // every kind of thing the ground draws has an answer
    ground(g) {
      for (const a of Object.values(g.acts)) { add(a, 'act', { sound: a.a?.kind }); for (const p of a.people || []) add(p, 'performer', { sound: a.a?.kind }); }
      add({ hit: g.board.g, poke: g.board.poke }, 'board', { evidence: true }); add({ hit: g.buzz.g, poke: g.buzz.poke }, 'screen');
      add({ hit: g.wheel.g, nudge: g.wheel.nudge }, 'wheel'); add({ hit: g.lookout.g }, 'thing', { sound: 'board' }); add({ hit: g.boathouse.g }, 'rope');
      for (const p of g.posts) add(p, 'thing', { sound: 'wheel' }); for (const b of Object.values(g.banners)) if (b.g.visible) add(b, 'cloth');
      for (const f of g.flags) add({ hit: f.p, flap: () => {} }, 'cloth'); add({ hit: g.balloon }, 'rope'); add({ hit: g.turntable.g }, 'thing', { sound: 'wheel' }); add({ hit: g.tent.g }, 'cloth');
      return me; },
    tick() { // Tip's eyes follow the pointer whenever it is not working
      if (!pointer || performance.now() - lastMove > 4000) return; for (const t of toys) if (t.kind === 'tip' && t.thing.eyes) t.thing.eyes(pointer[0], pointer[1]); },
    dispose() { canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('click', onClick); } };
  return me; }
