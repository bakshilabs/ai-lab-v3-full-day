// Everything a child sees answers the pointer (DIRECTION.md section 11). One call gives every kind of thing the valley draws a small movement and
// a soft sound under the pointer and on a click, so that no level has anything dead in it. Toys feel like toys and never look like buttons: no
// ring, plate, edge, glow or waiting effect, and the pointer stays an arrow over them (the kit shows a hand only over things that can be pressed).
//   const life = alive(s, V, { footprints })   s: the level's scene, V: the valley from buildValley. footprints: true on the valley map, where a
//                                               pointer crossing clean snow leaves prints that fade again
//   life.add(obj, kind, react)                  a level's own toy: react(event) is called with 'hover' or 'click'
//   life.pause(on)                              no toy answers a click while the child holds or drags something (the level says when)
//   nod(element)                                a label, counter or Florence's portrait gives a very small nod and a soft tick on hover
// The limits of the direction are kept here: a toy never moves, hides or delays a target; anything that can be pressed wins over a toy at
// the same place; nothing answers while a mouse button is held; toy sounds are quieter than task sounds; while instruction pages show
// (body data-instruct), toys still wobble under the pointer but do not answer a click.
import { THREE, cam, canvas } from '../../level-kit/stage.js';
import { SOUND } from './valley-sound.js';
import { respond } from '../../engage/toy.js';
import { makeBursts } from '../../engage/burst.js';
import { reduced, run } from '../../engage/base.js';
import './tune.js';   // it tells the shared pieces how fast the level is being played

const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
export function alive(s, V, o = {}) {
  const toys = [...V.toys]; let paused = false, hoverT = null, lastHover = 0, held = false;
  // the station's things, the valley's small things, and the snow-laden trees, fences and banks (drawn many at once)
  const add = (obj, kind, extra = {}) => { if (obj) toys.push({ obj, kind, ...extra }); }, S = V.station;
  add(S.telescope.head, 'turn'); S.phones.forEach((p) => add(p, 'rattle')); add(S.flagpole.root, 'flag'); add(S.snowTable && S.snowTable.root, 'thing'); add(S.rails.root, 'thing'); add(S.brazier.root, 'fire'); add(S.beacon, 'thing'); add(S.porchLamp, 'thing');
  add(V.snowman.root, 'snowman'); add(V.beaCar, 'car'); add(V.hen, 'house', { glow: 'hens' }); add(V.lounge, 'house', { glow: 'lounge' }); add(V.compost, 'puff'); add(V.drain, 'puff');
  for (const c of V.root.children) if (c.isInstancedMesh) add(c, 'tree');
  const at = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); };
  // a thing that can be pressed at the pointer wins: the kit's picks that may be tapped now
  const pressable = () => { for (const p of s.picks || []) if (p.can() && ray.intersectObject(p.mesh, false).length) return true; return false; };
  const toyAt = () => { let best = null, bd = Infinity; for (const t of toys) { if (!t.obj.visible) continue; let vis = true; t.obj.traverseAncestors((a) => { if (!a.visible) vis = false; }); if (!vis) continue; const h = ray.intersectObject(t.obj, true)[0]; if (h && h.distance < bd) { bd = h.distance; best = { t, point: h.point, i: h.instanceId, obj: h.object }; } } return best; };
  const instructOn = () => document.body.dataset.instruct === 'on' || document.body.dataset.instruct === 'try';
  // what each kind of thing does
  const REACT = {
    person: (t, ev, p) => { const P = t.who; if (ev === 'hover') { P.look([cam.position.x, cam.position.y, cam.position.z]); clearTimeout(t.lt); t.lt = setTimeout(() => P.look(null), 1800); } else { P.poke([cam.position.x, cam.position.y, cam.position.z]); SOUND.hm(); } },
    dog: (t, ev) => { if (ev === 'hover') t.who.wagNow(); else { t.who.poke(); SOUND.woof(); } },
    tally: (t, ev, p) => { t.who.dialTo([p.x, p.y, p.z]); if (ev === 'hover') SOUND.tick(); else { t.who.poke(); SOUND.tick(); setTimeout(() => SOUND.tick(), 140); } },
    scout: (t, ev) => { if (ev === 'hover') t.who.poke && t.who.poke(); else { t.who.poke(); SOUND.hum(); } },
    trundle: (t, ev) => { t.who.poke(); if (ev === 'click') SOUND.beep2(); },
    plough: (t, ev) => vehicle(t, ev), truck: (t, ev) => vehicle(t, ev), van: (t, ev) => vehicle(t, ev), bus: (t, ev) => vehicle(t, ev), vehicle: (t, ev) => vehicle(t, ev),
    post: (t, ev) => { t.who.poke(); if (ev === 'click') SOUND.clink(); },
    house: (t, ev) => { if (ev === 'hover') return; if (t.glow) { const was = V.lit(t.glow); V.light(t.glow, Math.min(1, was + 0.7), true); setTimeout(() => V.light(t.glow, was), 1400); } puffNear(t.obj); SOUND.puff(); },
    scarecrow: (t, ev) => { wobble(t.obj, ev === 'click' ? 0.12 : 0.05); if (ev === 'click') { SOUND.flap(); const hat = t.obj.children[t.obj.children.length - 3]; if (hat) tipHat(hat); } },
    snowman: (t, ev) => { wobble(t.obj, 0.04); if (ev === 'click') { SOUND.flump(); } },
    snow: (t, ev, p) => { if (ev === 'click') { SOUND.crunch(); dent(p); } },
    turn: (t, ev) => { const o2 = t.obj, a = o2.rotation.y; o2.rotation.y = a + (ev === 'click' ? 0.25 : 0.08); setTimeout(() => { o2.rotation.y = a; }, 900); if (ev === 'click') SOUND.creak(); },
    rattle: (t, ev) => { wobble(t.obj, ev === 'click' ? 0.14 : 0.05); if (ev === 'click') SOUND.clink(); },
    flag: (t, ev) => { wobble(t.obj, 0.02); if (ev === 'click') SOUND.flap(); },
    fire: (t, ev) => { if (ev === 'click') SOUND.rustle(); },
    car: (t, ev) => { wobble(t.obj, 0.03); if (ev === 'click') SOUND.purr(); },
    puff: (t, ev) => { puffNear(t.obj); if (ev === 'click') SOUND.puff(); },
    tree: (t, ev, p, hit) => { if (ev !== 'click') return; const tr = hit && V.trees ? V.trees.at(hit.obj, hit.i) : null; if (tr) shed(tr, p); else { SOUND.flump(); dent(p); } },
    thing: (t, ev) => { wobble(t.obj, ev === 'click' ? 0.04 : 0.015); if (ev === 'click') SOUND.creak(); },
  };
  const vehicle = (t, ev) => { t.who.poke && t.who.poke(); if (ev === 'click') SOUND.purr(); };
  // a tree: its load of snow drops and it stays green until the level is opened again; a green tree only sways. Every fifth tree in the order in which
  // the valley plants them also sends one bird up, the same trees every time
  const bursts = makeBursts(THREE, s.scene);
  const shed = async (tr, p) => { if (tr.out) return; const snowy = !tr.bare; if (snowy) dent({ x: tr.x, y: V.groundAt(tr.x, tr.z), z: tr.z }); const own = V.trees.asGroup(tr, V.root), g = own.g;
    const answer = respond(THREE, g, snowy ? 'snow' : 'plant', { bursts, at: p, camera: cam, view: canvas });
    if (snowy) { tr.bare = true; for (const m of [...g.children]) if (m.userData.snow) m.visible = false; if (tr.n % 5 === 0) bird(tr); }
    await answer; own.back(); };
  const birdM = new THREE.MeshLambertMaterial({ color: '#4a5266' }), birdB = new THREE.MeshLambertMaterial({ color: '#d8dce6' });
  async function bird(tr) { const b = new THREE.Group(), box = (w, h, d, x, y, z, m) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.raycast = () => {}; return q; }, wings = [-1, 1].map((k) => { const w = new THREE.Group(); w.position.set(k * 0.12, 0.05, 0); w.add(box(0.5, 0.05, 0.28, k * 0.25, 0, 0, birdM)); b.add(w); return w; });
    b.add(box(0.26, 0.24, 0.55, 0, 0, 0, birdM), box(0.2, 0.1, 0.36, 0, -0.1, 0.04, birdB), box(0.2, 0.2, 0.2, 0, 0.14, 0.3, birdM), box(0.08, 0.06, 0.1, 0, 0.13, 0.44, birdB)); V.root.add(b); birds++;
    let top = tr.y; for (const q of tr.parts) top = Math.max(top, q.m.elements[13]); const a = tr.n * 1.3, dx = Math.sin(a), dz = Math.cos(a); b.rotation.y = a; const few = reduced();   // with reduced motion it goes up once, gently, and does not beat its wings
    SOUND.flap(); await run(few ? 1 : 2.2, (k) => { b.position.set(tr.x + dx * k * k * 9, top + 0.3 + k * (few ? 3 : 7), tr.z + dz * k * k * 9); b.scale.setScalar(k < 0.85 ? 1 : (1 - k) / 0.15 + 0.001); if (!few) { const w = Math.sin(k * 70) * 0.9; wings[0].rotation.z = -w; wings[1].rotation.z = w; } }); V.root.remove(b); }
  let birds = 0;
  // small movements shared by many toys
  const wob = []; const wobble = (obj, k) => wob.push({ obj, t: 0, k, ry: obj.rotation.z });
  const tipHat = (hat) => wob.push({ obj: hat, t: 0, k: 0.3, ry: hat.rotation.z, hat: true });
  const puffNear = (obj) => { for (const c of V.chimneys) if (c.g === obj) { c.rate = 3; setTimeout(() => { c.rate = 1; }, 1200); } };
  // a dent in the snow that slowly fills, and footprints behind the pointer on the valley map
  const prints = []; const printM = new THREE.MeshBasicMaterial({ color: '#8a9cc8', transparent: true, opacity: 0, depthWrite: false });
  const dent = (p, small = false) => { if (!p) return; const m = new THREE.Mesh(new THREE.CircleGeometry(small ? 0.35 : 0.8, 12), printM.clone()); m.rotation.x = -Math.PI / 2; m.position.set(p.x, p.y + 0.04, p.z); s.g.add(m); prints.push({ m, t: 0, life: small ? 3 : 5 }); if (prints.length > 60) { const old = prints.shift(); s.g.remove(old.m); } };
  let lastPrint = null;
  // the pointer
  canvas.addEventListener('pointerdown', () => { held = true; }); addEventListener('pointerup', () => { held = false; });
  canvas.addEventListener('pointermove', (e) => { if (held || paused) return; at(e); if (pressable()) { hoverT = null; return; } const hit = toyAt();
    if (hit && (hit.t !== hoverT || performance.now() - lastHover > 1500)) { hoverT = hit.t; lastHover = performance.now(); (REACT[hit.t.kind] || REACT.vehicle)(hit.t, 'hover', hit.point); if (hit.t.react) hit.t.react('hover'); }
    if (!hit) hoverT = null;
    if (o.footprints && !hit) { const g = ray.intersectObject(V.root.children[0], false)[0]; if (g && (!lastPrint || g.point.distanceTo(lastPrint) > 2.2)) { lastPrint = g.point.clone(); dent(g.point, true); } } });
  canvas.addEventListener('click', (e) => { if (paused || instructOn()) return; at(e); if (pressable()) return; const hit = toyAt();
    if (hit) { (REACT[hit.t.kind] || REACT.vehicle)(hit.t, 'click', hit.point, hit); if (hit.t.react) hit.t.react('click'); return; }
    const g = ray.intersectObject(V.root.children[0], false)[0]; if (g) REACT.snow(null, 'click', g.point); });
  V.onTick((t, dt) => { bursts.tick(dt); for (const w of [...wob]) { w.t += dt; const k = Math.max(0, 1 - w.t / 0.8); w.obj.rotation.z = w.ry + Math.sin(w.t * 18) * w.k * k; if (w.t > 0.8) { w.obj.rotation.z = w.ry; wob.splice(wob.indexOf(w), 1); } }
    for (const p of [...prints]) { p.t += dt; p.m.material.opacity = Math.min(0.5, p.t * 4) * Math.max(0, 1 - p.t / p.life); if (p.t > p.life) { s.g.remove(p.m); prints.splice(prints.indexOf(p), 1); } } });
  return { add(obj, kind, react) { const t = { obj, kind, react }; toys.push(t); return t; }, pause(on) { paused = !!on; }, bursts, shed, get birds() { return birds; } };
}

// a label, counter or Florence's portrait: a very small nod and a soft tick on hover, keeping its plain look
export function nod(el) { el.addEventListener('pointerenter', () => { el.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-2px)' }, { transform: 'translateY(0)' }], { duration: 260, easing: 'ease-out' }); SOUND.tick('toy'); }); return el; }
