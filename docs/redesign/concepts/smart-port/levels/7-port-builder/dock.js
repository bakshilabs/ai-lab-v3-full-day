// dock.js: the picture of Port Builder (../../game/PART-2-PLAN.md, sections 8.2 to 8.6): the real port to the west, the child's East Dock beside it, the pieces, and the
// cargo that build-sim.js moves. It has no buttons and no words, so that ../../game/rewards/shoot.js can use it for the invitation's picture.
//   const D = makeDock({ flag, world, holding })    D.w is the world: { v, colour, night, cells }
//   D.write(world), D.read()           the whole dock built at once from a world, with the ships at their berths and the bays empty
//   D.put(kind, c, r), D.lift(c, r), D.paint(n)    one change; D.night(on) builds the whole scene again at the other hour
//   D.glow(tool)                       the yellow plates: a piece's name, 'remove' or null;  D.pick(e) the square under the pointer that can be pressed;  D.over(sq)
//   D.look('build' | 'sea' | 'gate' | 'quay', seconds)  the camera: the build view and the three places of "Look around"
import { THREE, setScene, canvas, cam, tw, glide, SPEED } from '../../../level-kit/stage.js';
import { portScene, portCamera, buildPort } from '../../port/port.js';
import { container, ship, carrier, lorry } from '../../port/boxes.js';
import { box, group, merge, mat } from '../../port/mats.js';
import { BOX } from '../../port/layout.js';
import { alive } from '../../port/alive.js';
import { sound } from '../../port/port-sound.js';
import { START, COLS, ROWS, S, X0, Z0, GATE, SHIPS, T, key, at, mid, sideOf, alongOf, canPlace, tidy, dock, shipAt, onWay } from './build-sim.js';
import { MAKE, TOP, roads, ground } from './pieces.js';

export const VIEWS = { build: { eye: [112, 44, 44], at: [84.5, 1, 6], fov: 40 }, quay: { eye: [61.5, 2.4, 11.9], at: [104, 5, 9.5], fov: 52 },
  sea: { eye: [121, 6, 31], at: [84, 3, 3], fov: 46 }, gate: { eye: [58, 5, -24], at: [88, 3, 6], fov: 50 } }, HOURS = [10, 20.5];
const HOIST = 8.95, copy = (v) => JSON.parse(JSON.stringify(v)), ez = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, lerp = (a, b, k) => a + (b - a) * k, part = (t, a, b) => ez((t - a) / (b - a));
const LORRY = ['#1f7f86', '#2c5aa8', '#4f9a3f', '#7f5ac2'], quiet = (n, o) => { try { sound(n, o); } catch (e) { /* no sound */ } };

export function makeDock(o = {}) { const D = { w: tidy(copy(o.world || START)), view: 'build', at: 0 }, live = new THREE.Group(), shelf = {}, items = new Map(), lives = []; let scene = null, sim = null, road = null, glowing = null, overK = null;
  const holding = () => !!glowing || (o.holding ? o.holding() : false);
  // ---- the two scenes, by day and by night: the real port and the East Dock's ground. Each is built when it is first wanted -------------------------------
  function make(n) { const hour = HOURS[n], s = portScene(hour, { half: 90, centre: [60, 0, 0] }); portCamera(s, { ...copy(VIEWS[D.view]), near: 0.5, far: 3000 }); if (s.scene.fog) s.scene.fog.density = Math.min(s.scene.fog.density, 0.004); const port = buildPort(s, { hour, flag: o.flag || 'stripes', lorries: 0, yard: 'full' }); if (n) { port.setNight(1);
      // seen from above, the lighthouse's long beam is a hard tube of light and the old quay's floodlights outshine the child's dock, so the one is left out and the others are turned down
      port.lighthouse.traverse((m) => { if (m.geometry && m.geometry.type === 'ConeGeometry' && m.geometry.parameters.height > 60) m.visible = false; }); for (const c of Object.values(port.cranes)) c.lights(0.35); }
    const land = ground(s.g);
    const sc = { s, port, land, tide: port.tide(), n }; sc.life = alive(s, { port, holding: () => scene !== sc || holding() }); for (const g of [land.gate]) { g.userData.poke = (c) => { g.userData.wob = c ? 0.5 : 0.2; quiet('ring', { gain: c ? 0.4 : 0.2 }); }; sc.life.add(g); }
    if (n) { s.hemi.intensity *= 2.6; s.sun.intensity *= 1.8; sc.hemi0 = s.hemi.intensity; }                 // a brighter moon, so that the pieces can be told apart while the child builds
    s.tick = (t, dt) => { port.tick(t, dt); if (s.sky) s.sky.tick(t, cam.position); work(t, dt); sc.life.tick(t, dt); }; return sc; }
  // from the ground the night is lit a little more than from above, so that the child's colour can be told
  const lightUp = () => { if (shelf[1]) shelf[1].s.hemi.intensity = shelf[1].hemi0 * (D.view === 'build' ? 1 : 1.6); };
  function stand(n) { if (scene && scene.n === n) return; const old = scene; if (old) for (const x of lives) old.life.remove(x); scene = shelf[n] || (shelf[n] = make(n)); lightUp(); Object.assign(scene.s, copy(VIEWS[D.view])); scene.s.g.add(live); for (const x of lives) scene.life.add(x); D.s = scene.s; if (old) setScene(scene.s); }
  const livesOn = (x) => { lives.push(x); if (scene) scene.life.add(x); return x; }, livesOff = (x) => { const i = lives.indexOf(x); if (i >= 0) lives.splice(i, 1); for (const n in shelf) shelf[n].life.remove(x); };
  const toy = (g, hover, click, k = 1) => { g.userData.poke = (c) => { g.userData.wob = Math.max(g.userData.wob || 0, (c ? 1 : 0.35) * k); const n = c ? click : hover; if (n) quiet(n, { gain: c ? 0.5 : 0.28 }); }; return livesOn(g); };

  // ---- the pieces ----------------------------------------------------------------------------------------------------------------------------------------
  const TOYS = { berth: ['tick', 'ring', 0.5], crane: [null, 'crane', 0.35], bay: ['tick', 'tick', 0.1], mast: ['snap', 'snap', 0.8], tree: ['tick', 'creak', 1], hut: ['tick', 'ring', 0.4], lamp: ['chime', 'chime', 0.7], bench: ['tick', 'creak', 0.4] };
  const nth = (k) => { const kind = D.w.cells[k]; return Object.keys(D.w.cells).filter((q) => D.w.cells[q] === kind).indexOf(k); };
  function dropItem(k) { const q = items.get(k); if (!q) return; items.delete(k); livesOff(q.g); (q.g.life || []).forEach(livesOff); live.remove(q.g); }
  function addItem(k, kind, fall = false) { const [c, r] = at(k), [x, z] = mid(c, r), n = nth(k), g = MAKE[kind](live, { colour: D.w.colour, night: D.w.night, flag: o.flag || 'stripes', n, key: k }); g.position.x = x; g.position.z = z; if (kind === 'crane' || kind === 'berth') g.rotation.y = sideOf(k) === 'e' ? Math.PI / 2 : 0;
    g.userData.cell = k; const [h, cl, wob] = TOYS[kind]; toy(g, h, cl, wob); if (kind === 'lamp') { const p = g.userData.poke; g.userData.poke = (q) => { p(q); if (q) g.bright(); }; } (g.life || []).forEach(livesOn); items.set(k, { kind, g, n, key: k }); if (fall) land(g); return g; }
  const land = (g) => { g.position.y = 3; g.userData.fall = 0; };
  function layRoads(fallAt = null) { if (road) { livesOff(road); live.remove(road); } road = roads(live, (c, r) => key(c, r) === GATE || D.w.cells[key(c, r)] === 'road'); toy(road, null, 'tick', 0); void fallAt; }
  // the pieces are made to agree with the world: only what is new, gone, or has another number or colour is built again
  function settle(fallAt = null, all = false) { for (const [k, q] of [...items]) if (all || D.w.cells[k] !== q.kind || nth(k) !== q.n) { const pose = q.g.pose; dropItem(k); if (pose && D.w.cells[k] === 'crane') { addItem(k, 'crane'); Object.assign(items.get(k).g.pose, pose); } } for (const [k, kind] of Object.entries(D.w.cells)) if (kind !== 'road' && !items.has(k)) addItem(k, kind, k === fallAt); layRoads(); hideNear(); }
  // the camera of the quay view stands on the line between the two squares at the west end of the quay, so what stands on those two is not drawn while the child looks round
  const hideNear = () => { for (const k of ['0,3', '0,4']) { const q = items.get(k); if (q) q.g.visible = D.view !== 'quay'; } };

  // ---- the plates ------------------------------------------------------------------------------------------------------------------------------------------
  const plates = {}, YEL = new THREE.MeshBasicMaterial({ color: '#ffc04e', fog: false }), YEL2 = new THREE.MeshBasicMaterial({ color: '#ffdd90', fog: false }), INK = new THREE.MeshBasicMaterial({ color: '#1f2a44', fog: false }), flat = new THREE.PlaneGeometry(1, 1); flat.rotateX(-Math.PI / 2);
  for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) { const [x, z] = mid(c, r), g = group(live, x, 0.07, z), a = new THREE.Mesh(flat, INK), b = new THREE.Mesh(flat, YEL); b.position.y = 0.035; g.add(a, b); g.visible = false; g.userData.cell = key(c, r); plates[key(c, r)] = { g, size(k) { a.scale.set(k, 1, k); b.scale.set(k - 0.34, 1, k - 0.34); }, face: b }; }
  const can = (k) => { const [c, r] = at(k); return !glowing ? false : glowing === 'remove' ? k !== GATE && !!D.w.cells[k] : canPlace(D.w, glowing, c, r); };
  D.can = can; D.glow = (t) => { glowing = t; overK = null; for (const [k, p] of Object.entries(plates)) { p.g.visible = can(k); p.size(t === 'remove' && D.w.cells[k] === 'road' ? 4.4 : 5.6); p.face.material = YEL; p.g.position.y = 0.07; } };
  D.over = (k) => { if (k === overK) return; overK = k; for (const [q, p] of Object.entries(plates)) { p.face.material = q === k ? YEL2 : YEL; p.g.position.y = q === k ? 0.16 : 0.07; } };
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), hit = new THREE.Vector3(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.1);
  D.pick = (e) => { if (!glowing) return null; const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam);
    if (glowing === 'remove') { const h = ray.intersectObjects([...items.values()].map((q) => q.g), true)[0]; if (h) for (let x = h.object; x; x = x.parent) if (x.userData.cell) return x.userData.cell; }      // a tall piece is lifted out by a click anywhere on it
    if (!ray.ray.intersectPlane(plane, hit)) return null; const c = Math.floor((hit.x - X0) / S), q = Math.floor((hit.z - Z0) / S), k = key(c, q); return plates[k] && can(k) ? k : null; };

  // ---- the cargo ---------------------------------------------------------------------------------------------------------------------------------------------
  const proto = {}, boxes = new Map(), fleet = []; const boxOf = (b) => { let m = boxes.get(b.id); if (m) return m; if (!proto[b.colour]) { const p = container(new THREE.Group(), { colour: b.colour, lite: true }); merge(p); proto[b.colour] = p; } m = proto[b.colour].clone(); m.userData = { kind: 'box', colour: b.colour }; live.add(m); boxes.set(b.id, m); livesOn(m); return m; };
  const putBox = (b, x, y, z, yaw) => { const m = boxOf(b); m.position.set(x, y, z); m.rotation.y = yaw; m.userData.seen = D.at; return m; };
  function shipOf(q) { let f = fleet.find((x) => x.id === q.id); if (!f) { f = fleet.find((x) => !x.id && x.name === q.name && x.night === D.w.night); if (!f) { const g = ship(live, q.name, { water: scene.tide, lights: D.w.night ? 1 : 0, boxes: [], steam: true }); f = { g, name: q.name, night: D.w.night }; fleet.push(f); livesOn(g); } f.id = q.id; f.g.visible = true; } return f; }
  const car = carrier(live), truck = lorry(live, { colour: LORRY[0], lights: true }); livesOn(car); livesOn(truck); let hops = 0, cp = { x: 75, z: -9, yaw: 0 }, trucks = 0, wasT = 'here';
  const footAt = (k, tier) => { const [x, z] = mid(...at(k)), e = sideOf(k) === 'e'; return { x: x - (e ? 0.25 : 0), y: 0.03 + tier * BOX.h, z: z - (e ? 0 : 0.25), yaw: e ? Math.PI : Math.PI / 2 }; };
  const bayAt = (k, i) => { const [x, z] = mid(...at(k)); return { x, y: 0.06 + Math.floor(i / 2) * BOX.h, z: z + (i % 2 ? 1.18 : -1.18), yaw: 0 }; };
  const place = (k, i) => (D.w.cells[k] === 'crane' ? footAt(k, i) : D.w.cells[k] === 'bay' ? bayAt(k, i) : null);

  function work(t, dt) { D.at++; sim.step(dt * SPEED); for (const e of sim.events) if (D.heard) D.heard(e); sim.events.length = 0;
    // the ships, with the boxes on their decks
    const decks = new Map(); for (const q of sim.ships) { const f = shipOf(q), p = shipAt(q), G = f.g; G.position.x = p.x; G.position.z = p.z; G.rotation.y = p.turn; f.seen = D.at; const lift = G.children[0].position.y + G.deck + 0.06, sl = SHIPS[q.name].slots, c = Math.cos(p.turn), n = Math.sin(p.turn); decks.set(q.id, lift); q.boxes.forEach((b, i) => { if (b) putBox(b, p.x + sl[i][0] * c + sl[i][1] * n, lift + sl[i][2] * BOX.h, p.z - sl[i][0] * n + sl[i][1] * c, p.turn); }); G.tick(t, dt); }
    for (const f of fleet) if (f.id && f.seen !== D.at) { f.id = null; f.g.visible = false; f.g.position.z = 9999; }
    // the cranes
    for (const [k, c] of Object.entries(sim.cranes)) { const it = items.get(k); if (!it) continue; const g = it.g, P = g.pose, e = sideOf(k) === 'e', [cx, cz] = mid(...at(k)); c.foot.forEach((b, i) => { const f = footAt(k, i); putBox(b, f.x, f.y, f.z, f.yaw); });
      if (c.lift) { const l = c.lift, q = l.t; if (g.lift !== l) { g.lift = l; g.from = { ...P }; } const F = g.from, sl = SHIPS[l.pose.name].slots[l.slot], wx = l.pose.x + (l.pose.turn ? sl[1] : sl[0]) - cx, wz = l.pose.z + (l.pose.turn ? -sl[0] : sl[1]) - cz, tx = e ? -wz : wx, tz = e ? wx : wz, A = Math.atan2(tx, tz), R = Math.hypot(tx, tz), deck = (decks.get(l.ship) ?? g.deckY ?? 1.7) + (sl[2] + 1) * BOX.h; g.deckY = decks.get(l.ship) ?? g.deckY; const rest = footAt(k, c.foot.length).y + BOX.h;
        const go = part(q, 0, 0.17), back = part(q, 0.58, 0.79), inn = part(q, 0.76, 0.88); P.up = lerp(F.up, 0, go); P.a = lerp(lerp(F.a, A, go), 0, back); P.r = lerp(lerp(lerp(F.r, R, go), 6.6, back), -0.25, inn); P.yaw = lerp(lerp(F.yaw, 0, go), Math.PI / 2, back);
        P.y = q < 0.17 ? lerp(F.y, HOIST, part(q, 0, 0.08)) : q < 0.42 ? lerp(HOIST, deck, part(q, 0.17, 0.37)) : q < 0.6 ? lerp(g.deckTop || deck, HOIST, part(q, 0.42, 0.58)) : lerp(HOIST, rest, part(q, 0.88, 0.99)); if (q < 0.42) g.deckTop = deck; g.apply();
        if (l.box) { const a = P.a, lx = Math.sin(a) * P.r, lz = Math.cos(a) * P.r, ry = e ? Math.PI / 2 : 0; putBox(l.box, cx + (e ? lz : lx), P.y - BOX.h, cz + (e ? -lx : lz), ry + P.yaw); } }
      else { g.lift = null; const w = 1 - Math.exp(-dt * SPEED * 2.6), first = 1 - Math.exp(-dt * SPEED * 7); P.y = lerp(P.y, 9.1, first); P.a = lerp(P.a, 0, w); P.r = lerp(P.r, 3, w); P.yaw = lerp(P.yaw, Math.PI / 2, w); P.up = lerp(P.up, P.y > 8.4 ? 1 : 0, w); g.apply(); } }
    // the bays, the carrier and the lorry
    for (const [k, b] of Object.entries(sim.bays)) b.boxes.forEach((x, i) => { const p = bayAt(k, i); putBox(x, p.x, p.y, p.z, p.yaw); });
    const C = sim.car, p = onWay(C.way, C.d); if (hops !== C.hop) { hops = C.hop; cp.x = p.x; cp.z = p.z; car.userData.fall = 0; car.position.y = 3; } const q = 1 - Math.exp(-dt * SPEED * 14); cp.x = lerp(cp.x, p.x, q); cp.z = lerp(cp.z, p.z, q); if (p.ang !== null) { let d = p.ang - cp.yaw; d -= Math.PI * Math.round(d / Math.PI); cp.yaw += d * q; } car.position.x = cp.x; car.position.z = cp.z; car.rotation.y = cp.yaw; car.tick(t);
    const L = sim.lorry; if (L.phase !== wasT) { if (L.phase === 'back') { trucks++; truck.children.forEach(() => {}); recolour(trucks); } wasT = L.phase; } const lz = L.phase === 'here' ? -17.4 : L.phase === 'away' ? lerp(-17.4, -96, Math.pow(L.t / T.lorryAway, 1.9)) : L.phase === 'back' ? lerp(-96, -17.4, 1 - Math.pow(1 - L.t / T.lorryBack, 1.9)) : 9999; truck.position.x = 75; truck.position.z = lz; truck.rotation.y = Math.PI / 2; if (L.box) putBox(L.box, 75, 0.92, lz + 1.0, Math.PI / 2);
    const held = { x: cp.x, y: car.position.y + 3.15, z: cp.z, yaw: cp.yaw }; if (C.act) { const a = C.act, k = ez(a.t), other = a.up ? place(a.from, a.tier) : a.job.to === 'gate' ? { x: 75, y: 0.92, z: -16.4, yaw: Math.PI / 2 } : place(a.job.to, a.tier); const u = a.up ? other || held : held, v = a.up ? held : other || held; let d = v.yaw - u.yaw; d -= Math.PI * Math.round(d / Math.PI); putBox(a.box, lerp(u.x, v.x, k), lerp(u.y, v.y, k), lerp(u.z, v.z, k), u.yaw + d * k); } else if (C.box) putBox(C.box, held.x, held.y, held.z, held.yaw);
    for (const [id, m] of boxes) if (m.userData.seen !== D.at) { livesOff(m); live.remove(m); boxes.delete(id); }
    // a piece that has just been put down lands with a small bounce
    for (const g of [...[...items.values()].map((x) => x.g), car]) if (g.userData.fall !== undefined) { const f = g.userData.fall += dt * SPEED / 0.3; g.position.y = f < 1 ? 3 * (1 - f * f) : f < 2 ? 0.28 * Math.sin((f - 1) * Math.PI) : 0; if (f >= 2) { delete g.userData.fall; g.position.y = 0; } }
    for (const x of items.values()) { if (x.g.tick) x.g.tick(t, dt); for (const y of x.g.life || []) y.tick(t, dt); } if (D.after) D.after(t, dt); }
  function recolour(n) { const M = mat(LORRY[n % 4], { clear: true, rough: 0.3 }), was = LORRY.map((c) => mat(c, { clear: true, rough: 0.3 })); truck.traverse((m) => { if (m.isMesh && was.includes(m.material)) m.material = M; }); }

  // ---- the whole world, and one change ----------------------------------------------------------------------------------------------------------------------------
  D.read = () => copy(D.w);
  D.write = (d) => { D.w = tidy(copy(d)); sim = D.sim = dock(D.w); const g = glowing; stand(D.w.night ? 1 : 0); for (const f of fleet) { f.id = null; f.g.visible = false; f.g.position.z = 9999; } settle(null, true); for (const c of items.values()) if (c.g.pose) { c.g.lift = null; } hops = 0; cp = { x: 75, z: -9, yaw: Math.PI / 2 }; D.glow(g); };
  D.put = (kind, c, r) => { const k = key(c, r); if (!canPlace(D.w, kind, c, r)) return false; D.w.cells[k] = kind; sim.sync(D.w); settle(k); D.glow(glowing); quiet('stamp', { gain: 0.8 }); return true; };
  D.lift = (c, r) => { const k = key(c, r); if (k === GATE || !D.w.cells[k]) return false; delete D.w.cells[k]; sim.sync(D.w); settle(); D.glow(glowing); quiet('plop', { gain: 0.8 }); return true; };
  D.paint = (n) => { D.w.colour = n; settle(null, true); };
  D.night = (on) => { D.w.night = on; const s = sim; stand(on ? 1 : 0); void s; for (const f of fleet) { f.id = null; f.g.visible = false; f.g.position.z = 9999; } settle(null, true); D.glow(glowing); };
  D.look = async (v, sec = 1.4) => { D.view = v; lightUp(); if (v === 'quay') hideNear(); if (!sec) Object.assign(scene.s, copy(VIEWS[v])); else await glide(copy(VIEWS[v]), sec); hideNear(); };
  D.items = items; D.plates = plates; D.live = live; D.write(D.w); void tw; void box; void alongOf; return D; }
