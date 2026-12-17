// Rocket Base: the six inside places, each with its fixed fittings and its people where the level's brief puts them (levels/*/BRIEF.md, "Place, camera, time and light").
// buildRoom(name, B, s, o) is called by buildBase when o.room is given. It gives back
//   { name, inside, hemiK, fogK, cam: { eye, at, fov, shift }, group, setTime(look, hour), tick(t, dt), ...the room's own things }
// The rooms hold only what is part of the place. What the child presses (the lever, the dials, the switches, the fail-safe board, the decision desk,
// the cards) and every word belong to the level, which puts them where the brief says. Each room leaves those places empty and names them in `spots`.
//   bunker   the low concrete room behind the slot, looking at the engine on the cliff (Engine Fire)
//   hall     the floor of the Rocket Hall with the shake table, the top half of Kestrel and Priya's lift (Shake Test)
//   cockpit  the simulator cockpit in the Sim Dome, with the simulated flight in its window (Navigation Malfunction)
//   tower    the top platform of the launch tower, by the capsule (Abort Drill)
//   control  the room of Launch Control, before dawn (T-Minus 60)
//   terrace  the roof terrace of Launch Control, at sunrise (the closing)
// lift(parent) is the small blue lift with a basket (Priya's, and the painters' in the opening).
import { THREE } from '../../level-kit/stage.js';
import { mat, glow, flat, canvasTex, COL, BANDS } from './mats.js';
import { PLACES, ROCKET_AT, KESTREL, cx, cz } from './layout.js';
import { kestrel } from './rocket.js';
import { person, NAMED, LAUNCH_SUIT } from './folk.js';
import { display, gauge, sensor, compass as makeCompass } from './machines.js';

const box = (g, x, y, z, w, h, d, m, shadow = true) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y + h / 2, z); o.castShadow = shadow; o.receiveShadow = true; g.add(o); return o; };
const cyl = (g, x, y, z, r0, r1, h, m, seg = 24) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, seg), m); o.position.set(x, y + h / 2, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
const SANS = (px, w = 700) => `${w} ${px}px system-ui, -apple-system, "Segoe UI", sans-serif`;
// a point given in a group's own frame, in world units
const W = (g, x, y, z) => { g.updateMatrixWorld(true); return g.localToWorld(new THREE.Vector3(x, y, z)).toArray(); };
const lampLight = (g, x, y, z, hex, k, dist = 12) => { const l = new THREE.PointLight(hex, k * 12, dist, 1.6); l.position.set(x, y, z); g.add(l); return l; };

// ---- the small blue lift with a basket ----------------------------------------------------------------------------------------------------------------
export function lift(parent) { const g = new THREE.Group(); parent.add(g); const blue = mat('#2f6fd0', { rough: 0.45, metal: 0.2 }), dark = mat('#30343e');
  box(g, 0, 0, 0, 2.4, 0.5, 1.6, blue); for (const [x, z] of [[-1, -0.65], [1, -0.65], [-1, 0.65], [1, 0.65]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.14, 14), mat('#1d2028')); w.rotation.x = Math.PI / 2; w.position.set(x, 0.18, z + Math.sign(z) * 0.1); g.add(w); }
  const arms = new THREE.Group(); arms.position.y = 0.5; g.add(arms); const basket = new THREE.Group(); g.add(basket);
  box(basket, 0, 0, 0, 1.8, 0.12, 1.2, mat('#7a808c', { tex: 'plate', rep: [1, 1] })); const rail = mat('#2f6fd0', { rough: 0.45 }); for (const [x, z, w, d] of [[0, -0.6, 1.8, 0.06], [0, 0.6, 1.8, 0.06], [-0.9, 0, 0.06, 1.2], [0.9, 0, 0.06, 1.2]]) { box(basket, x, 1.0, z, w, 0.07, d, rail); box(basket, x, 0.5, z, w, 0.05, d, rail); }
  for (const [x, z] of [[-0.9, -0.6], [0.9, -0.6], [-0.9, 0.6], [0.9, 0.6]]) box(basket, x, 0, z, 0.06, 1.05, 0.06, rail);
  const L = { root: g, basket, h: 0, setHeight(h) { L.h = h; basket.position.y = 0.5 + h; arms.clear(); const n = Math.max(1, Math.round(h / 1.2)), seg = h / n; for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const a = box(arms, 0, i * seg, s * 0.5, 0.12, Math.hypot(seg, 1.6), 0.08, dark); a.position.y = i * seg + seg / 2; a.rotation.z = (i % 2 ? 1 : -1) * Math.atan2(1.6, seg); } return L; } };
  return L.setHeight(1); }

// the dim light of an inside place: how much of the sky's light comes in, and how thick the air is
const ROOM_LOOK = { bunker: { hemiK: 0.95, fogK: 0.4 }, hall: { hemiK: 0.6, fogK: 0.25 }, cockpit: { hemiK: 0.25, fogK: 0 }, tower: { hemiK: 1, fogK: 1 }, control: { hemiK: 0.9, fogK: 0.5 }, terrace: { hemiK: 1, fogK: 1 } };

export function buildRoom(name, B, s, o = {}) { const R = { name, inside: !['tower', 'terrace'].includes(name), ...ROOM_LOOK[name], spots: {}, people: {}, ticks: [] };
  const P = (n, look) => { const p = B.person(n, look); R.people[n] = p; return p; };
  ({ bunker, hall, cockpit, tower, control, terrace })[name](R, B, s, o, P);
  R.tick = (t, dt) => { for (const f of R.ticks) f(t, dt); };
  return R; }

// ---- the bunker ---------------------------------------------------------------------------------------------------------------------------------------------
// It is built in the bunker's own frame, in which -z points at the engine on its stand. The outside shell of the bunker is hidden while the camera is inside.
function bunker(R, B, s, o, P) { const g = new THREE.Group(); B.bunkerGroup.add(g); R.group = g; for (const m of B.bunkerShell || []) m.visible = false;
  const conc = mat('#a8a49c', { tex: 'concrete', rep: [2, 1] }), concD = mat('#8c8880', { tex: 'concrete', rep: [2, 1] }), steel = mat('#5a606c', { rough: 0.45, metal: 0.55 });
  // the room: 8 wide, 6 deep, 3.4 high, with the long slot in the front wall from 0.95 to 3.1 above the floor
  const x0 = -4, x1 = 4, zf = -3.4, zb = 2.4, H = 3.4, s0 = 0.95, s1 = 3.1, sw = 3.7;
  box(g, 0, -0.1, (zf + zb) / 2, 8.6, 0.1, zb - zf + 0.6, mat('#8a857c', { tex: 'concrete', rep: [3, 2] }));
  box(g, 0, H, (zf + zb) / 2, 8.6, 0.4, zb - zf + 0.6, concD); box(g, 0, 0, zb + 0.2, 8.6, H, 0.4, conc);
  for (const sx of [-1, 1]) box(g, sx * 4.2, 0, (zf + zb) / 2, 0.4, H, zb - zf + 0.6, conc);
  box(g, 0, 0, zf - 0.3, 8.6, s0, 0.6, conc); box(g, 0, s1, zf - 0.3, 8.6, H - s1, 0.6, conc); for (const sx of [-1, 1]) box(g, sx * (sw + 0.35), s0, zf - 0.3, 0.7, s1 - s0, 0.6, conc);
  box(g, 0, s0 - 0.06, zf + 0.15, sw * 2, 0.08, 0.5, mat('#bdb8ae', { tex: 'concrete', rep: [3, 1] }));   // the concrete sill
  // thick glass, with a dark steel frame
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(sw * 2, s1 - s0), new THREE.MeshStandardMaterial({ color: '#a8c8e0', roughness: 0.05, metalness: 0.4, transparent: true, opacity: 0.1, depthWrite: false })); glass.position.set(0, (s0 + s1) / 2, zf - 0.35); g.add(glass);
  for (const y of [s0, s1]) box(g, 0, y - 0.04, zf - 0.32, sw * 2, 0.08, 0.1, steel, false); for (let i = 0; i <= 3; i++) box(g, -sw + i * sw * 2 / 3, s0, zf - 0.32, 0.09, s1 - s0, 0.1, steel, false);
  // a strip lamp on the ceiling, warm and low, and a lamp over the desk
  const strip = box(g, 0, H - 0.08, 0.2, 3, 0.08, 0.2, glow('#ffe2b8', 1.6), false); R.lamps = [lampLight(g, 0, H - 0.4, 0.4, '#ffd9a8', 3.2, 10), lampLight(g, -3.2, 1.6, 0.3, '#ffcf98', 1.4, 5)];
  // ---- the console along the front, under the slot: its sloped face holds, from left to right, the junction box, six gauges, the heat picture and the burn clock ----
  const cons = new THREE.Group(); cons.position.set(0, 0, zf + 0.9); g.add(cons); box(cons, -0.5, 0, 0, 6.6, 0.82, 1.0, mat('#5c6472', { rough: 0.55 })); box(cons, -0.5, 0.82, -0.12, 6.7, 0.06, 1.12, mat('#2a2e36', { rough: 0.5 }));
  const face = new THREE.Group(); face.position.set(-0.5, 1.12, 0.32); face.rotation.x = -0.72; cons.add(face); box(face, 0, -0.36, -0.06, 6.6, 0.72, 0.06, mat('#6a7280', { rough: 0.6 }), false);
  const onFace = (x) => { const q = new THREE.Group(); q.position.set(x, 0, 0.01); face.add(q); return q; };
  // the junction box: six numbered sensor plugs in three pairs
  { const q = onFace(-2.85); box(q, 0, -0.3, -0.02, 0.78, 0.6, 0.1, mat('#8a909c', { rough: 0.5, metal: 0.3 })); R.plugs = []; for (let i = 0; i < 6; i++) { const sp = new THREE.Group(); sp.position.set(-0.17 + (i % 2) * 0.34, 0.17 - Math.floor(i / 2) * 0.19, 0.04); sp.scale.setScalar(0.6); sp.rotation.x = Math.PI / 2; q.add(sp); R.plugs.push(sensor(sp, i + 1)); } }
  // six gauges in three pairs
  R.gauges = {}; const GA = [['heat1', 'Heat 1', [55, 75], 64], ['heat2', 'Heat 2', [55, 75], 66], ['press1', 'Pressure 1', [38, 42], 40], ['press2', 'Pressure 2', [38, 42], 40], ['shake1', 'Shake 1', [0, 4], 3], ['shake2', 'Shake 2', [0, 4], 3]];
  GA.forEach(([key, nm, usual, v], i) => { const q = onFace(-2.05 + i * 0.6 + Math.floor(i / 2) * 0.1); q.position.y = 0.12; const ga = gauge(q, { name: nm, min: key.startsWith('press') ? 0 : 0, max: key.startsWith('press') ? 80 : key.startsWith('shake') ? 10 : 100, usual, value: v, r: 0.24, fig: 'big' }); R.gauges[key] = ga; R.ticks.push((t, dt) => ga.tick(t, dt)); });
  // the heat picture: a small screen that shows the engine as a mosaic of big squares, bright where it is hot
  { const q = onFace(1.85); let hot = null; const T = canvasTex(256, 192, (x, w, h) => { x.fillStyle = '#0b0f16'; x.fillRect(0, 0, w, h); const shape = [[0, 0, 1, 1, 1, 1, 0, 0], [0, 0, 1, 1, 1, 1, 0, 0], [0, 1, 1, 1, 1, 1, 1, 0], [0, 1, 1, 1, 1, 1, 1, 0], [1, 1, 1, 1, 1, 1, 1, 1], [1, 1, 1, 1, 1, 1, 1, 1]];
      shape.forEach((row, j) => row.forEach((on, i) => { if (!on) return; const k = hot ? hot(i, j) : 0.55 + 0.1 * Math.sin(i * 1.7 + j); const c = k > 0.8 ? '#fff2c8' : k > 0.6 ? '#ffb24a' : k > 0.4 ? '#e8622a' : '#7a2a3a'; x.fillStyle = c; x.fillRect(18 + i * 28, 12 + j * 28, 25, 25); })); });
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.54), new THREE.MeshBasicMaterial({ map: T, color: new THREE.Color('#ffffff').multiplyScalar(1.3) })); scr.position.z = 0.05; q.add(scr); box(q, 0, -0.31, -0.02, 0.82, 0.62, 0.1, mat('#30343e'), false); const hood = box(q, 0, 0.3, -0.14, 0.86, 0.22, 0.34, mat('#3a3f4a'));
    R.heat = { screen: scr, set(fn) { hot = fn; T.redraw(); } }; R.heatTop = q; }
  // the burn clock, in figures
  { const q = onFace(2.6); R.burnClock = display(q, { w: 0.5, h: 0.24, lines: ['00'] }); R.burnClock.root.position.set(0, 0.1, 0.04); }
  R.spots.lever = W(face, 2.95, 0.0, 0.05);   // the lever of Full, Low and Stop belongs to the level
  // ---- the people: Gus at the right of the slot, Imani from behind at a small desk at the far left, Tick in the corner behind Gus ----
  const gus = P('gus'); gus.root.parent.remove(gus.root); g.add(gus.root); gus.at(2.0, 0, -1.75).face(-2.5).pose('stand'); gus.LA.rotation.x = -0.3; gus.look(W(g, 0, 1.4, 1.0));
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.02, 6, 20), mat('#2a2e36')); strap.position.set(0, 0.56, 0.1); strap.rotation.x = 1.2; gus.torso.add(strap); const bino = box(gus.torso, 0, 0.3, 0.26, 0.3, 0.14, 0.14, mat('#1d2028'));
  const desk = new THREE.Group(); desk.position.set(-3.3, 0, -0.4); g.add(desk); box(desk, 0, 0.74, 0, 1.2, 0.06, 0.8, mat('#6a5a48', { rough: 0.7 })); for (const [x, z] of [[-0.55, -0.35], [0.55, -0.35], [-0.55, 0.35], [0.55, 0.35]]) box(desk, x, 0, z, 0.06, 0.74, 0.06, steel);
  const lampD = box(desk, 0.3, 0.8, -0.2, 0.18, 0.12, 0.18, glow('#ffe0b0', 1.8), false);
  const imani = P('imani'); imani.root.parent.remove(imani.root); g.add(imani.root); imani.at(-3.3, 0.02, 0.45).face(Math.PI).pose('sit'); const chair = box(g, -3.3, 0, 0.55, 0.6, 0.42, 0.55, mat('#3a3f4a'));
  const tk = B.tick_; tk.root.visible = true; tk.root.parent.remove(tk.root); g.add(tk.root); tk.root.position.set(3.3, 0, -2.0); tk.root.rotation.y = -0.6;
  // Booster asleep on the warm top of the heat picture
  if (B.cat) { B.cat.root.visible = true; B.cat.root.parent.remove(B.cat.root); g.add(B.cat.root); R.heatTop.add(B.cat.root); B.cat.root.position.set(0, 0.42, -0.14); B.cat.root.rotation.set(0.72, 0.4, 0); B.cat.root.scale.setScalar(0.85); }
  // the camera: inside, at a child's eye height, looking out through the slot (it never moves in this level)
  R.cam = { eye: W(g, 0.15, 1.25, 0.9), at: W(g, 0.15, 1.4, -12), fov: 56, shift: 0.02 };
  R.setTime = (L) => { const k = 0.6 + 0.4 * L.lamps; R.lamps[0].intensity = 3.2 * k; strip.material.color.set('#ffe2b8').multiplyScalar(1.6 * k); }; }

// ---- the Rocket Hall ------------------------------------------------------------------------------------------------------------------------------------------
function hall(R, B, s, o, P) { const H = PLACES.hall, g = new THREE.Group(); B.hallGroup.add(g); R.group = g; const x0 = H.x - H.w / 2, x1 = H.x + H.w / 2, z0 = H.z - H.d / 2, z1 = H.z + H.d / 2;
  B.rocket.root.visible = false;   // the whole Kestrel cannot be in the hall while its top half is on the table
  const steel = mat('#5a606c', { rough: 0.45, metal: 0.55 }), O = mat(COL.orange, { rough: 0.55 });
  // gantries crossing high above, and a crane rail
  for (const [y, z] of [[24, z0 + 4], [34, H.z + 1], [44, z1 - 4]]) { box(g, H.x, y, z, H.w - 1, 0.9, 1.4, steel); for (const sz of [-1, 1]) box(g, H.x, y + 0.9, z + sz * 0.7, H.w - 1, 1.0, 0.06, mat(COL.teal)); }
  for (const sx of [-1, 1]) box(g, H.x + sx * (H.w / 2 - 1), 50, H.z, 0.8, 1.2, H.d - 1, steel);
  // the shake table: a square steel platform on four fat springs, with red-orange and white edges
  const T = new THREE.Group(); T.position.set(H.x + 1.2, 0, H.z + 3.4); g.add(T); R.table = T; box(T, 0, 0, 0, 8.2, 0.5, 8.2, mat('#3a3f4a', { tex: 'plate', rep: [3, 3] }));
  const top = new THREE.Group(); top.position.y = 1.7; T.add(top); R.tableTop = top;
  const edge = canvasTex(256, 16, (x) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#f4f4f2' : COL.orange; x.fillRect(i * 16, 0, 16, 16); } }); edge.wrapS = THREE.RepeatWrapping; edge.repeat.set(2, 1);
  box(top, 0, 0, 0, 7.6, 0.5, 7.6, [new THREE.MeshLambertMaterial({ map: edge }), new THREE.MeshLambertMaterial({ map: edge }), mat('#8a909c', { tex: 'plate', rep: [3, 3], rough: 0.5, metal: 0.4 }), mat('#3a3f4a'), new THREE.MeshLambertMaterial({ map: edge }), new THREE.MeshLambertMaterial({ map: edge })]);
  R.springs = []; for (const [x, z] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) { const pts = []; for (let i = 0; i <= 80; i++) { const a = i / 80 * Math.PI * 2 * 6; pts.push(new THREE.Vector3(Math.cos(a) * 0.55, 0.5 + i / 80 * 1.15, Math.sin(a) * 0.55)); } const sp = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.11, 8), mat('#c8ccd4', { rough: 0.3, metal: 0.8 })); sp.position.set(x, 0, z); sp.castShadow = true; T.add(sp); R.springs.push(sp); }
  // the top half of Kestrel, upright on the table, with the child's colour and patch
  R.rocketTop = kestrel(top, { part: 'top', colour: o.colour ?? null, patch: o.patch ?? null, braces: o.braces || [] }); R.rocketTop.root.position.y = 0.5; R.rocketTop.root.rotation.y = -0.38; R.ticks.push((t, dt) => R.rocketTop.tick(t, dt));
  R.spots.weighingDial = W(T, 0, 0.9, 4.15); R.spots.desk = null; R.spots.braceTrolley = null;   // the level puts its desk, dial and trolley where the brief says
  // Priya in the basket of her small blue lift, on the rocket's right
  const lf = lift(g); lf.root.position.set(T.position.x - 4.6, 0, T.position.z - 0.5); lf.root.rotation.y = Math.PI / 2 - 0.38; lf.setHeight(o.liftHeight ?? 9); R.lift = lf;
  const priya = P('priya'); priya.root.parent.remove(priya.root); lf.basket.add(priya.root); priya.at(0, 0.06, 0).face(Math.PI / 2).pose('hold'); priya.look(W(top, 0, 12, 0)); const pen = box(priya.holds, 0, -0.05, 0.08, 0.04, 0.04, 0.24, mat('#ffffff'));
  // Tick on the floor at the left, Zara leaning on a rail at the far left with a mug, and two tiny figures far away at the back
  const tk = B.tick_; tk.root.visible = true; tk.root.position.set(H.x + 5.4, 0, H.z - 3.0); tk.root.rotation.y = -2.6;
  const rail = new THREE.Group(); rail.position.set(x1 - 2.2, 0, z0 + 5.5); rail.rotation.y = Math.PI / 2; g.add(rail); for (const x of [-1.6, 0, 1.6]) box(rail, x, 0, 0, 0.08, 1.05, 0.08, mat(COL.teal)); box(rail, 0, 1.0, 0, 3.4, 0.08, 0.08, mat(COL.teal)); box(rail, 0, 0.55, 0, 3.4, 0.05, 0.05, mat(COL.teal));
  const zara = P('zara'); zara.at(x1 - 2.6, 0, z0 + 5.8).face(-2.4).pose('mug').lean(0.4); zara.look(W(top, 0, 8, 0)); box(zara.holds, 0, 0.05, 0.05, 0.14, 0.18, 0.14, mat('#f4f4f0'));
  for (const [i, n] of [['painterA', [x0 + 3, z1 - 2.2, 1.9]], ['painterB', [x0 + 4.4, z1 - 2.6, 1.6]]]) { const p = P(i); p.at(n[0], 0, n[1]).face(n[2]); }
  // work lamps at the far end, glowing in the blue shadow
  R.workLamps = []; for (const [x, z] of [[x0 + 2.5, z1 - 1.5], [x0 + 6.5, z1 - 1.2]]) { cyl(g, x, 0, z, 0.08, 0.06, 2.6, steel, 8); const l = box(g, x, 2.6, z, 0.5, 0.36, 0.36, glow('#ffe2b4', 1.3), false); R.workLamps.push(lampLight(g, x + 0.6, 2.4, z - 0.6, '#ffd8a8', 1.2, 9)); }
  // the slab of light through the great door: a soft beam in the air, as well as the sun's light on the floor
  const beamM = new THREE.MeshBasicMaterial({ color: '#fff4e0', transparent: true, opacity: 0.07, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }); R.beamM = beamM;
  const beam = new THREE.Mesh(new THREE.BoxGeometry(12, 18, 11.5), beamM); beam.position.set(x1 - 5.5, 9, B.hallDoor.z); beam.rotation.z = -0.62; beam.visible = false; g.add(beam);
  // a sparrow in the gantries
  const sp = new THREE.Group(); sp.position.set(H.x - 2, 34.9, H.z + 1.2); g.add(sp); box(sp, 0, 0.1, 0, 0.12, 0.12, 0.22, mat('#8a6a4a')); box(sp, 0, 0.2, 0.1, 0.1, 0.1, 0.1, mat('#6a4a30')); R.sparrow = sp;
  if (B.cat) { B.cat.root.visible = true; B.cat.root.position.set(x1 - 4.2, 0.02, H.z + 3.2); B.cat.root.rotation.y = 1.2; }
  // the camera: on the floor at a child's eye height, looking up at the table across the hall (see QUESTIONS.md, question 2)
  R.cam = { eye: [x0 + 2.0, 1.3, z0 + 1.6], at: [T.position.x + 0.6, 1.3, T.position.z], fov: 78, shift: 0.4 };
  R.setTime = (L) => { beamM.opacity = 0.05 + 0.06 * Math.max(0, Math.min(1, L.el / 30)); }; }

// ---- the simulator cockpit in the Sim Dome --------------------------------------------------------------------------------------------------------------
// It is built in its own frame at the Sim Dome, in which -z is forward. A large closed shell round it holds the simulated flight: the Earth, the sky and the rings.
function cockpit(R, B, s, o, P) { const D = PLACES.simDome, g = new THREE.Group(); g.position.set(D.x, 0.6, D.z + 1.2); s.g.add(g); R.group = g; B.g.visible = false;   // the simulated flight hides the base
  const pad = mat('#3b4a66', { tex: 'quilt', rep: [3, 2], rough: 0.9 }), padD = mat('#2c3850', { tex: 'quilt', rep: [3, 2], rough: 0.9 }), steel = mat('#4a5262', { rough: 0.5, metal: 0.5 });
  // the simulated flight, round the cockpit: a closed shell of night sky with stars, the curve of the Earth low in front, and the twelve rings
  const skyT = canvasTex(64, 512, (x, w, h) => { const gr = x.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#02040c'); gr.addColorStop(0.45, '#0a1a3c'); gr.addColorStop(0.62, '#1c3f7a'); gr.addColorStop(1, '#040814'); x.fillStyle = gr; x.fillRect(0, 0, w, h); });
  const shell = new THREE.Mesh(new THREE.SphereGeometry(80, 48, 24), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false })); g.add(shell);
  const sp = []; for (let i = 0; i < 500; i++) { const a = Math.random() * Math.PI * 2, e = Math.random() * 1.2 + 0.08; sp.push(Math.cos(a) * Math.cos(e) * 76, Math.sin(e) * 76, Math.sin(a) * Math.cos(e) * 76); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); g.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#dfe8ff', size: 0.35, sizeAttenuation: true, fog: false })));
  const earthT = canvasTex(1024, 512, (x, w, h) => { x.fillStyle = '#2f6db8'; x.fillRect(0, 0, w, h); x.fillStyle = '#4f9a6a'; for (let i = 0; i < 40; i++) { x.beginPath(); x.ellipse(Math.random() * w, Math.random() * h, 20 + Math.random() * 80, 10 + Math.random() * 40, Math.random() * 3, 0, 7); x.fill(); } x.fillStyle = 'rgba(255,255,255,0.55)'; for (let i = 0; i < 90; i++) { x.beginPath(); x.ellipse(Math.random() * w, Math.random() * h, 20 + Math.random() * 70, 4 + Math.random() * 10, Math.random(), 0, 7); x.fill(); } });
  const earth = new THREE.Mesh(new THREE.SphereGeometry(60, 64, 32), new THREE.MeshBasicMaterial({ map: earthT, color: new THREE.Color('#ffffff').multiplyScalar(0.95), fog: false })); earth.position.set(0, -55.5, -36); g.add(earth);
  const halo = new THREE.Mesh(new THREE.SphereGeometry(61.5, 64, 32), new THREE.MeshBasicMaterial({ color: '#8fd0ff', transparent: true, opacity: 0.28, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); halo.position.copy(earth.position); g.add(halo);
  // the path: twelve large glowing rings, pale teal, each numbered in figures, leading away and upward
  const rings = new THREE.Group(); g.add(rings); R.rings = rings; R.ringList = [];
  const ringM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#8ff0e0').multiplyScalar(1.6), fog: false });
  for (let i = 0; i < 12; i++) { const q = new THREE.Group(); q.position.set(Math.sin(i * 0.35) * 1.2, 2.6 + i * 1.7, -10 - i * 6); rings.add(q); const r = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.08, 10, 48), ringM); q.add(r);
    const nT = canvasTex(128, 128, (x) => { x.fillStyle = '#bff8ee'; x.font = SANS(78, 800); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(i + 1), 64, 68); }); const n = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshBasicMaterial({ map: nT, transparent: true, depthWrite: false, fog: false })); n.position.set(0, 2.25, 0); q.add(n); R.ringList.push(q); }
  R.setOff = (k) => { rings.position.x = -k * 1.7; return R; };   // the rings slide to one side when the rocket is off its path; k in ring-widths
  // ---- the cockpit: small, padded and dim ----
  const room = new THREE.Group(); g.add(room);
  box(room, 0, -0.05, 0.3, 3.6, 0.05, 3.4, padD); box(room, 0, 2.9, 0.3, 3.6, 0.2, 3.4, pad); box(room, 0, 0, 2.0, 3.6, 2.9, 0.2, pad); box(room, -1.75, 0, 0.3, 0.2, 2.9, 3.4, pad);
  // the right wall, with the round hatch
  const hw = new THREE.Group(); hw.position.set(1.75, 0, 0.3); room.add(hw); const hs = new THREE.Shape(); hs.moveTo(-1.7, 0); hs.lineTo(1.7, 0); hs.lineTo(1.7, 2.9); hs.lineTo(-1.7, 2.9); hs.closePath(); const hole = new THREE.Path(); hole.absarc(-1.1, 1.35, 0.62, 0, Math.PI * 2, true); hs.holes.push(hole);
  const wallM = new THREE.Mesh(new THREE.ExtrudeGeometry(hs, { depth: 0.2, bevelEnabled: false }), pad); wallM.rotation.y = -Math.PI / 2; wallM.position.x = 0.1; hw.add(wallM); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.07, 10, 40), steel); rim.rotation.y = Math.PI / 2; rim.position.set(0, 1.35, -0.25); rim.position.z = -1.1; hw.add(rim);
  // the front wall, with the wide window in its upper half
  const fw = new THREE.Shape(); fw.moveTo(-1.8, 0); fw.lineTo(1.8, 0); fw.lineTo(1.8, 2.9); fw.lineTo(-1.8, 2.9); fw.closePath(); const win = new THREE.Path(); win.moveTo(-1.5, 1.32); win.lineTo(1.5, 1.32); win.quadraticCurveTo(1.62, 1.32, 1.62, 1.5); win.lineTo(1.55, 2.42); win.quadraticCurveTo(1.5, 2.56, 1.36, 2.56); win.lineTo(-1.36, 2.56); win.quadraticCurveTo(-1.5, 2.56, -1.55, 2.42); win.lineTo(-1.62, 1.5); win.quadraticCurveTo(-1.62, 1.32, -1.5, 1.32); fw.holes.push(win);
  const front = new THREE.Mesh(new THREE.ExtrudeGeometry(fw, { depth: 0.15, bevelEnabled: false }), pad); front.position.z = -1.45; room.add(front);
  // the panel above the window, where the level puts its three trouble switches
  box(room, 0.7, 2.56, -1.32, 2.1, 0.3, 0.12, steel); R.spots.switches = W(room, 0.7, 2.72, -1.24);
  // the instrument panel, in the lower third: three round instruments on the left, the screen "Where are we?" in the middle, the fuel gauge and the cards on the right
  const pn = new THREE.Group(); pn.position.set(0, 0.62, -1.1); pn.rotation.x = -0.55; room.add(pn); box(pn, 0, 0, -0.05, 3.4, 0.62, 0.1, mat('#1e2636', { rough: 0.6 })); box(room, 0, 0, -1.2, 3.4, 0.62, 0.5, mat('#232c40', { rough: 0.6 }));
  R.instruments = []; const INS = [['star', '#e8f0ff'], ['gyro', '#e8f0ff'], ['radar', '#e8f0ff']];
  INS.forEach(([k], i) => { const q = new THREE.Group(); q.position.set(-1.35 + i * 0.42, 0.06, 0.02); pn.add(q); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 8, 32), mat('#8a92a2', { metal: 0.6, rough: 0.3 })); q.add(ring); const face = new THREE.Mesh(new THREE.CircleGeometry(0.155, 32), new THREE.MeshBasicMaterial({ color: '#0c1626' })); face.position.z = 0.005; q.add(face);
    const mark = canvasTex(128, 128, (x) => { x.strokeStyle = '#bfe6ff'; x.fillStyle = '#bfe6ff'; x.lineWidth = 7; x.translate(64, 64);
      if (k === 'star') { x.beginPath(); for (let j = 0; j < 10; j++) { const a = j * Math.PI / 5 - Math.PI / 2, r = j % 2 ? 16 : 40; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); }
      if (k === 'gyro') { x.rotate(0.35); x.beginPath(); x.moveTo(0, 44); x.lineTo(-34, -6); x.lineTo(34, -6); x.closePath(); x.fill(); x.fillRect(-4, -40, 8, 34); }
      if (k === 'radar') { x.beginPath(); x.arc(0, 8, 38, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); x.beginPath(); x.moveTo(0, 8); x.lineTo(0, 44); x.stroke(); x.beginPath(); x.arc(0, -10, 6, 0, 7); x.fill(); } });
    const mk = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.26), new THREE.MeshBasicMaterial({ map: mark, transparent: true, color: new THREE.Color('#ffffff').multiplyScalar(1.2) })); mk.position.z = 0.01; q.add(mk); R.instruments.push(q); });
  const wh = new THREE.Group(); wh.position.set(0.15, 0.06, 0.02); pn.add(wh); R.whereScreen = { root: wh, canvas: canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#071220'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(143,240,224,0.16)'; x.fillRect(w * 0.3, 0, w * 0.4, h); x.strokeStyle = '#8ff0e0'; x.lineWidth = 3; for (const k of [0.3, 0.7]) { x.beginPath(); x.moveTo(w * k, 0); x.lineTo(w * k, h); x.stroke(); } x.setLineDash([14, 10]); x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.stroke(); }) };
  const wm = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.4), new THREE.MeshBasicMaterial({ map: R.whereScreen.canvas, color: new THREE.Color('#ffffff').multiplyScalar(1.3) })); wh.add(wm); box(wh, 0, -0.23, -0.03, 0.88, 0.48, 0.04, mat('#30343e'), false);
  const fuel = new THREE.Group(); fuel.position.set(0.95, 0.06, 0.02); pn.add(fuel); R.fuelGauge = gauge(fuel, { name: '', min: 0, max: 100, usual: [50, 100], value: 86, r: 0.15 }); R.ticks.push((t, dt) => R.fuelGauge.tick(t, dt));
  R.spots.cards = W(pn, 1.35, 0.06, 0.04);
  // a roll of grey tape on the panel beside the instruments
  const tape = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.045, 10, 24), mat('#9aa0a8', { rough: 0.8 })); tape.rotation.x = Math.PI / 2 - 0.4; tape.position.set(-1.45, 0.96, -1.12); room.add(tape); R.tape = tape;
  // Compass, on top of the panel, just under the window, in the middle of the picture
  const cm = B.compass; cm.root.visible = true; cm.root.parent.remove(cm.root); room.add(cm.root); cm.root.position.set(0.5, 1.13, -1.25); cm.root.scale.setScalar(0.62); cm.root.rotation.x = -0.15; R.spots.compassSign = W(room, 0.95, 1.12, -1.25);
  // the left-hand seat with Zara in it, in three-quarter view; Tomas leaning in through the round hatch with a tablet under his arm
  const seat = new THREE.Group(); seat.position.set(-1.1, 0, -0.95); seat.rotation.y = -1.05; room.add(seat); box(seat, 0, 0.36, 0, 0.8, 0.14, 0.8, padD); box(seat, 0, 0.42, 0.38, 0.8, 1.2, 0.16, padD); box(seat, 0, 0, 0, 0.5, 0.36, 0.5, steel);
  const zara = P('zara'); zara.root.parent.remove(zara.root); seat.add(zara.root); zara.at(0, 0.36, 0.1).face(Math.PI).pose('sit'); zara.look(W(room, 0.4, 1.3, 1.0)); zara.LA.rotation.x = -0.9; zara.RA.rotation.x = -0.9;
  for (const [sx] of [[-1], [1]]) { const st = box(zara.torso, sx * 0.18, 0.1, 0.2, 0.08, 0.7, 0.02, mat('#2a3a5a')); }
  const tomas = P('tomas'); tomas.root.parent.remove(tomas.root); hw.add(tomas.root); tomas.at(0.6, 0, -1.1).face(-Math.PI / 2).lean(0.9).pose('arms'); tomas.look(W(room, 0.5, 1.4, 0.5)); const tab = box(tomas.torso, 0.42, 0.2, 0.05, 0.06, 0.5, 0.36, mat('#30343e'));
  if (B.cat) { B.cat.root.visible = false; const tail = new THREE.Group(); tail.position.set(0.1, 1.95, -1.5); hw.add(tail); box(tail, 0, -0.25, 0, 0.08, 0.5, 0.08, mat('#e08a3c')); box(tail, 0, -0.52, 0, 0.09, 0.08, 0.09, mat('#b8652a')); R.ticks.push((t) => (tail.rotation.x = Math.sin(t * 0.9) * 0.25)); }
  // the light: blue, from the window and the instruments, so that faces are lit from in front
  lampLight(room, 0.3, 1.7, -0.8, '#8fbfff', 0.35, 5); lampLight(room, -0.6, 1.0, -0.5, '#7fd8ff', 0.18, 3); lampLight(room, 1.0, 2.0, 0.2, '#a8c0ff', 0.1, 3);
  R.cam = { eye: W(room, 0.5, 1.22, 1.05), at: W(room, 0.5, 1.38, -6), fov: 64, shift: 0 };
  B.dome = B.dome || null; R.setTime = () => {}; }

// ---- the top platform of the launch tower --------------------------------------------------------------------------------------------------------------
function tower(R, B, s, o, P) { const [px, pz] = ROCKET_AT.pad, tg = B.tower, y = B.towerTop; const g = new THREE.Group(); B.g.add(g); R.group = g;
  B.setRocket('pad'); const K = B.rocket; K.setTower(true); const tx = tg.position.x, cam0 = [tx - 1.2, y + 1.25, pz + 4.7];
  // turn Kestrel so that its hatch faces the camera, and open the hatch
  K.root.rotation.y = Math.atan2(cam0[0] - px, cam0[2] - pz) + 0.25; K.root.updateMatrixWorld(true);
  const hp = K.parts.hatch; hp.inner.position.x += 0.85; hp.inner.position.z += 0.4; hp.inner.rotation.y = -1.25;
  const dark = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.4), new THREE.MeshBasicMaterial({ color: '#1a2030' })); dark.position.set(0, 0, 0.1); dark.rotation.x = -0.12; hp.g.add(dark);
  // Flump in the open hatch, strapped in, and Flop's painted face behind one window
  const flump = B.person('flump'); hp.g.add(flump.root); flump.at(0.0, -0.95, 0.12).face(0).pose('sit'); flump.root.scale.setScalar(0.62); R.people.flump = flump;
  for (const sx of [-1, 1]) box(flump.torso, sx * 0.17, 0.05, 0.2, 0.07, 0.72, 0.02, mat('#2a3a5a'));
  const w0 = K.windows[1]; const flop = B.person('flop'); const fh = new THREE.Group(); w0.parent.add(fh); fh.position.copy(w0.position); fh.rotation.copy(w0.rotation); fh.translateZ(-0.015); fh.add(flop.head); flop.head.position.set(0, -0.3, -0.25); flop.head.scale.setScalar(1.25); flop.root.visible = false; R.people.flop = flop;
  w0.material = w0.material.clone(); w0.material.transparent = true; w0.material.opacity = 0.22; w0.material.depthWrite = false; w0.renderOrder = 2;
  // the top platform runs on as a deck along the south side of the capsule (see QUESTIONS.md, question 4)
  const deck = mat('#7a808c', { tex: 'plate', rep: [6, 2], rough: 0.6, metal: 0.3 }), rl = mat(COL.teal, { rough: 0.45 }); box(g, tx + 4.0, y - 0.3, pz + 4.1, 13, 0.3, 3.0, deck); for (const [x, zz, w, d] of [[tx + 4.0, pz + 5.6, 13, 0.08], [tx + 10.5, pz + 4.1, 0.08, 3.0]]) { box(g, x, y + 1.0, zz, w, 0.08, d, rl); box(g, x, y + 0.5, zz, w, 0.05, d, rl); } for (let i = 0; i <= 10; i++) box(g, tx - 2.5 + i * 1.3, y, pz + 5.6, 0.08, 1.05, 0.08, rl);
  for (let i = 0; i < 3; i++) box(g, tx + 1 + i * 4, y - 3.2, pz + 5.4, 0.25, 2.9, 0.25, mat(COL.orangeDark)).rotation.x = 0.5;
  // the camera stands on the platform, looking east along the crew arm, the capsule close on the left (the diagonal braces of the top bay are left out, base.js)
  R.cam = { eye: cam0, at: [px + 10, y + 1.7, pz + 1.6], fov: 62, shift: 0.06 };
  // Imani in the middle at the rail, Zara at the right edge beside the stand with the practice stick, Tomas kneeling by the hatch, Tick at the far right
  const imani = P('imani'); imani.at(tx + 2.6, y, pz + 4.6).face(-1.75).pose('stand'); imani.look(cam0);
  const zara = P('zara'); zara.at(tx + 1.6, y, pz + 5.25).face(-2.0).pose('hold'); zara.look(cam0);
  const stand = new THREE.Group(); stand.position.set(tx + 2.3, y, pz + 5.15); g.add(stand); box(stand, 0, 0, 0, 0.5, 0.06, 0.5, mat('#30343e')); cyl(stand, 0, 0.06, 0, 0.05, 0.05, 0.9, mat('#5a606c', { metal: 0.5 }), 8); box(stand, 0, 0.96, 0, 0.36, 0.1, 0.3, mat('#30343e')); cyl(stand, 0, 1.06, 0, 0.035, 0.03, 0.28, mat('#1d2028'), 10); cyl(stand, 0, 1.32, 0, 0.06, 0.06, 0.08, mat(COL.orange), 12);
  const hatchW = hp.at(); const tomas = P('tomas'); const tq = [hatchW.x - 1.05, hatchW.z + 0.55]; tomas.at(tq[0], y, tq[1]).face(Math.atan2(hatchW.x - tq[0], hatchW.z - tq[1])).pose('stick'); tomas.body.position.y = -0.55; tomas.L.rotation.x = -1.6; tomas.R.rotation.x = 0.1; tomas.look(hatchW.toArray());
  const tk = B.tick_; tk.root.visible = true; tk.root.position.set(tx + 3.2, y, pz + 5.2); tk.root.rotation.y = -1.9;
  // the rail at the front of the platform, two gulls on it, and Booster on the warm housing of a floodlight
  const fl = new THREE.Group(); fl.position.set(tx - 1.6, y, pz - 1.8); g.add(fl); box(fl, 0, 0, 0, 0.9, 0.55, 0.7, mat('#3a3f4a')); const lens = box(fl, 0.47, 0.1, 0, 0.02, 0.4, 0.55, glow('#fff1d8', 1.3), false);
  if (B.cat) { B.cat.root.visible = true; B.cat.root.position.set(tx - 1.6, y + 0.55, pz - 1.8); B.cat.root.rotation.y = 0.8; }
  if (B.gulls) { const [a, b] = B.gulls.list; a.g.position.set(tx + 5.4, y + 1.06, pz + 5.6); a.home = a.g.position.toArray(); b.g.position.set(tx + 6.2, y + 1.06, pz + 5.6); b.home = b.g.position.toArray(); }
  R.spots.board = [tx + 6.6, y, pz + 4.2];   // the fail-safe board stands here, in the right half of the picture, in front of the rail
  R.setTime = () => {}; }

// ---- the room of Launch Control ----------------------------------------------------------------------------------------------------------------------------
function control(R, B, s, o, P) { const cg = B.controlGroup, g = new THREE.Group(); cg.add(g); R.group = g; if (B.controlWarmMesh) B.controlWarmMesh.visible = false;
  const Wd = 17, D = 11, H = 6.2; const steel = mat('#4a505c', { rough: 0.5 }), deskM = mat('#6a7282', { rough: 0.55 }), top = mat('#3a404c', { rough: 0.4 });
  box(g, 0, -0.05, 0, Wd - 0.6, 0.06, D - 0.6, mat('#3c4250', { tex: 'concrete', rep: [3, 2] }));
  box(g, 0, H - 0.12, 0, Wd - 0.4, 0.1, D, mat('#2e333e'));
  // three rows of consoles, each with screens that glow
  R.consoles = []; const rows = [[-1.6, 0], [0.9, 0], [3.2, 0]];
  rows.forEach(([z], ri) => { for (let c = 0; c < 3; c++) { if ((ri === 0 || ri === 2) && c === 1) continue; const q = new THREE.Group(); q.position.set(-5.2 + c * 5.0, 0, z); g.add(q); box(q, 0, 0, 0, 3.6, 0.78, 1.0, deskM); box(q, 0, 0.78, -0.05, 3.7, 0.05, 1.1, top);
      for (let k = 0; k < 2; k++) { const sc = new THREE.Group(); sc.position.set(-0.85 + k * 1.7, 1.06, -0.35); sc.rotation.x = -0.3; q.add(sc); const d = display(sc, { w: 1.1, h: 0.42, lines: [['42', '17'], ['08', '63'], ['31', '50']][(c + ri + k) % 3], colour: '#7fd8f0', k: 1.0 }); box(sc, 0, -0.3, -0.05, 0.12, 0.2, 0.12, steel); R.consoles.push(d); }
      const lamp = box(q, 1.5, 0.83, 0.3, 0.18, 0.04, 0.12, glow('#ffd8a8', 0.9), false); } });
  lampLight(g, -5, 1.6, -0.6, '#8fc8ff', 1.6, 6); lampLight(g, 5, 1.6, -0.6, '#8fc8ff', 1.6, 6); lampLight(g, 0, 1.6, 1.7, '#8fc8ff', 1.4, 6); lampLight(g, 0, 4.5, 3.5, '#ffd8b0', 1.2, 10);
  // the Evidence Wall: a cork board on the left wall, turned a little towards the camera, with a narrow shelf and a tin of pins under it
  const ew = new THREE.Group(); ew.position.set(-Wd / 2 + 0.7, 0, -0.4); ew.rotation.y = Math.PI / 2 - 0.22; g.add(ew); box(ew, 0, 1.25, -0.05, 6.2, 3.0, 0.1, mat('#b88a58', { tex: 'cork', rep: [3, 1.5], rough: 0.95 })); for (const [x, yy, w, h] of [[0, 1.2, 6.4, 0.1], [0, 4.25, 6.4, 0.1], [-3.15, 1.2, 0.1, 3.15], [3.15, 1.2, 0.1, 3.15]]) box(ew, x, yy, 0, w, h, 0.16, mat('#6a4a30'));
  box(ew, 0, 1.0, 0.18, 6.2, 0.06, 0.3, mat('#6a4a30')); const tin = cyl(ew, 2.4, 1.06, 0.18, 0.1, 0.1, 0.14, mat('#c8ccd4', { metal: 0.7, rough: 0.3 }), 16);
  R.evidenceWall = ew; R.spots.cards = [0, 1, 2, 3].map((i) => W(ew, -2.2 + (i % 2) * 2.9 + 0.7, 3.4 - Math.floor(i / 2) * 1.45, 0.05));
  // the large screen on the front wall under the window, where the level shows Zara and Tomas in the capsule
  const scrG = new THREE.Group(); scrG.position.set(0, 0.12, -D / 2 + 1.0); g.add(scrG); R.crewScreen = display(scrG, { w: 2.4, h: 1.0, lines: [''], k: 1.0 }); R.crewScreen.root.position.y = 0.55;
  // the countdown clock, large, hanging above the window, in figures, with the time of day beside it
  const cl = new THREE.Group(); cl.position.set(0, H - 1.05, -D / 2 + 1.2); cl.rotation.x = 0.1; g.add(cl); R.countdown = display(cl, { w: 3.6, h: 0.8, lines: ['60:00'], k: 1.5 }); const tod = new THREE.Group(); tod.position.set(3.0, H - 1.0, -D / 2 + 1.2); g.add(tod); R.timeOfDay = display(tod, { w: 1.5, h: 0.5, lines: ['05:40'], k: 1.2 });
  // the people, from left to right: Gus and Priya at consoles with their backs to the camera, Wen standing at the right-hand end of the window with a mug, Imani nearest the camera on the right
  const seatAt = (n, x, z) => { const p = P(n); p.root.parent.remove(p.root); g.add(p.root); p.at(x, 0, z).face(Math.PI).pose('sit'); box(g, x, 0, z + 0.15, 0.62, 0.44, 0.6, mat('#2a2e36')); box(g, x, 0.44, z + 0.48, 0.62, 0.75, 0.1, mat('#2a2e36')); return p; };
  const gus = seatAt('gus', -5.6, -0.7); gus.LA.rotation.x = gus.RA.rotation.x = -1.1;
  const priya = seatAt('priya', -1.2, 1.8); priya.LA.rotation.x = priya.RA.rotation.x = -1.1;
  const wen = P('wen'); wen.root.parent.remove(wen.root); g.add(wen.root); wen.at(6.6, 0, -3.9).face(-2.6).pose('mug'); box(wen.holds, 0, 0.05, 0.05, 0.14, 0.18, 0.14, mat('#f4f4f0'));
  const imani = P('imani'); imani.root.parent.remove(imani.root); g.add(imani.root); imani.at(1.5, 0, 2.9).face(-0.7 + Math.PI).pose('clip'); imani.look(W(g, -0.6, 1.4, 5.6));
  // Tick in the middle of the front row, and Booster asleep on Gus's console
  const tk = B.tick_; tk.root.visible = true; tk.root.parent.remove(tk.root); g.add(tk.root); tk.root.position.set(0, 0, -1.7); tk.root.rotation.y = Math.PI;
  if (B.cat) { B.cat.root.visible = true; B.cat.root.parent.remove(B.cat.root); g.add(B.cat.root); B.cat.root.position.set(-4.4, 0.83, -1.7); B.cat.root.rotation.y = 0.6; }
  R.spots.desk = W(g, -0.6, 0.8, 4.6); R.spots.balloonPanel = W(g, 7.0, 2.6, -4.6);
  // the camera: at the back of the room, at a child's eye height, looking north-east over the consoles to the window (see QUESTIONS.md, question 3)
  R.cam = { eye: W(g, -0.6, 1.35, 5.0), at: W(g, -0.9, 2.4, -12), fov: 66, shift: 0.12 };
  R.setTime = () => {}; }

// ---- the roof terrace of Launch Control ---------------------------------------------------------------------------------------------------------------------
function terrace(R, B, s, o, P) { const cg = B.controlGroup, g = new THREE.Group(); g.position.y = B.controlRoofY; cg.add(g); R.group = g;
  // a folding table in front of Imani, and two folding chairs at the far left for Flop and Flump
  const tbl = new THREE.Group(); tbl.position.set(-0.4, 0, -3.6); g.add(tbl); box(tbl, 0, 0.72, 0, 1.6, 0.05, 0.8, mat('#e8e4da')); for (const s1 of [-1, 1]) { const l = box(tbl, s1 * 0.6, 0, 0, 0.05, 0.75, 0.7, mat('#9aa0aa', { metal: 0.5 })); l.rotation.z = s1 * 0.12; }
  R.spots.table = W(tbl, 0, 0.76, 0);
  const chair = (x, z, ry) => { const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry; g.add(c); box(c, 0, 0.44, 0, 0.5, 0.05, 0.48, mat('#1f9a96')); box(c, 0, 0.5, 0.24, 0.5, 0.5, 0.05, mat('#1f9a96')); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(c, a * 0.22, 0, b * 0.2, 0.04, 0.46, 0.04, mat('#9aa0aa')); return c; };
  // the people along the rail, close and large, with gaps between them: Gus on Imani's left, Priya on her right, Wen at the far right looking up
  const camL = [-0.8, 1.25, -0.2];
  const imani = P('imani'); imani.root.parent.remove(imani.root); g.add(imani.root); imani.at(-0.4, 0, -4.7).face(0.05).pose('clip'); imani.look(W(g, ...camL));
  const gus = P('gus'); gus.root.parent.remove(gus.root); g.add(gus.root); gus.at(-2.3, 0, -4.9).face(0.35).pose('mug'); box(gus.holds, 0, 0.05, 0.05, 0.14, 0.18, 0.14, mat('#f4f4f0')); gus.look(W(g, ...camL)); if (gus.defenders) gus.defenders.visible = false;
  const capG = new THREE.Group(); gus.head.add(capG); box(capG, 0, 0.53, -0.12, 0.56, 0.14, 0.5, mat(COL.orange)); box(capG, 0, 0.5, 0.18, 0.4, 0.04, 0.16, mat(COL.orange)); capG.rotation.x = -0.25;
  const priya = P('priya', { hardHat: null }); priya.root.parent.remove(priya.root); g.add(priya.root); priya.at(1.8, 0, -4.8).face(-0.3).pose('pocket'); priya.LA.rotation.x = -0.6; const hh = box(priya.LA, 0, -0.62, 0.16, 0.5, 0.22, 0.46, mat('#fbfbf8', { rough: 0.35 })); priya.look(W(g, ...camL));
  const wen = P('wen'); wen.root.parent.remove(wen.root); g.add(wen.root); wen.at(3.8, 0, -5.1).face(-0.6).pose('pocket'); wen.look(W(g, 30, 60, -60));
  const c1 = chair(-4.7, -4.3, 0.5), c2 = chair(-3.8, -4.9, 0.3);
  for (const [n, c] of [['flop', c1], ['flump', c2]]) { const p = B.person(n); p.root.parent.remove(p.root); c.add(p.root); p.at(0, 0.0, 0.0).face(0).pose('sit'); p.flop(0.25); R.people[n] = p;
    const fl = new THREE.Group(); p.holds.add(fl); cyl(fl, 0, -0.1, 0.05, 0.012, 0.012, 0.6, mat('#c8a878'), 6); const fp = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.22), mat(BANDS[o.colour] || '#ef6f5e', { side: 'double' })); fp.position.set(0.18, 0.4, 0.05); fl.add(fp); p.RA.rotation.x = -1.4; }
  const tk = B.tick_; tk.root.visible = true; tk.root.parent.remove(tk.root); g.add(tk.root); tk.root.position.set(-2.9, 0, -3.5); tk.root.rotation.y = 0.35;
  // Booster walks along the top of the rail
  if (B.cat) { B.cat.root.visible = true; B.cat.root.parent.remove(B.cat.root); g.add(B.cat.root); B.cat.root.position.set(2.6, 1.55, -6.12); B.cat.root.rotation.y = Math.PI / 2; R.ticks.push((t) => { B.cat.root.position.x = 2.6 + Math.sin(t * 0.15) * 1.5; }); }
  R.cam = { eye: W(g, ...camL), at: W(g, -0.6, 4.4, -14), fov: 70, shift: 0.0 };
  R.setTime = () => {}; }
