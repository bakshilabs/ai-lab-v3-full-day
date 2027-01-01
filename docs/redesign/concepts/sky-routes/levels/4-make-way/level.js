// Step 4 of Sky Routes: Make Way! Built from BRIEF.md on the shared town (../../district/) and the level kit (../../../level-kit/).
// Every word a child reads is a placeholder, copied word for word from BRIEF.md. The flights themselves are worked out in model.js,
// which has no drawing in it, so that check.mjs can run the same flights in Node. Choices the brief did not make are in QUESTIONS.md.
import { $, esc, setPlace, btn, ui, says } from '../../../level-kit/shell.js';
import { skyPress, lure, autoLures } from '../../press/press.js';
import { heldBreath, bright, mood, music } from '../../district/tune.js';
import { glass, found } from '../../../discovery/discovery.js';
import { DISCOVERIES } from '../../district/discoveries.js';
import { speaker } from '../../../explorer/speak.js';
import { THREE, newScene, setScene, start, tw, ease, glide, cam, view, canvas, renderer, QS, SPEED, hitBox, plate, project, hover } from '../../../level-kit/stage.js';
import { B, group, fig } from '../../../level-kit/blocks.js';
import { beep, chime, jingle } from '../../../level-kit/sound.js';
import { buildDistrict, districtLook, applyLook } from '../../district/district.js';
import { drone, taxi, emergencyDrone, noFly, fleetColour } from '../../district/craft.js';
import { groundAt } from '../../district/layout.js';
import { alert as skyAlert, urgent, thud, whoosh, hum, ambience } from '../../district/sky-sound.js';
// the town's quiet open air at dusk, half past five, from the child's first press (LOOK-AND-FEEL-UPGRADE.md B5 1; added with the sound, SOUND-NOTES.md)
window.addEventListener('pointerdown', () => { try { ambience(17.5); } catch (e) { /* no sound */ } }, { once: true, capture: true });
import * as MD from './model.js';

setPlace({ number: 3, town: 'Sky Routes', level: 'Make Way!' });
const PART = '4-make-way', framed = window.parent !== window, NEXT = QS.get('next');
let store = null; try { store = window.localStorage; } catch (e) { store = null; }
const rec = (() => { try { return MD.readRecord(store || { getItem: () => null }); } catch (e) { return { colour: MD.READY.colour, pads: MD.READY.pads, rules: MD.READY.rules }; } })();
const COL = fleetColour(rec.colour);

// ---- the words, word for word from the brief ------------------------------------------------------------------------------------------------
const W = {
  roofTitle: 'Make Way!',
  roof: ['Craft in the sky this evening: 24. A man in Old Town is unwell, and the nurse is sending his medicine by emergency drone. She would like it there in 8 minutes or less.', 'Click the emergency drone to get it ready.'],
  pathTitle: 'Clear a path',
  path: ['The emergency drone will fly along the white line. It slows down or stops whenever another craft comes near.', 'Drag a yellow handle to choose how wide a path the others must clear. Then send the emergency drone. While it flies, you can click any craft to send it down by hand.'],
  fact: { none: 'Nobody will move out of the way.', narrow: 'Craft on the line will move aside.', wide: 'Craft on the line and near it will move aside.', whole: 'Every craft in the sky will come down and wait.' },
  send: 'Send the emergency drone',
  runTitle: 'The emergency flight',
  stopTaxi: 'The emergency drone has stopped. A sky taxi is crossing in front of it.',
  stopDrone: 'The emergency drone has stopped. A drone is crossing in front of it.',
  slow: 'The emergency drone is flying slowly past craft that are close to its path.',
  aside: 'Craft are moving aside.',
  whole: 'Every craft in the sky is coming down.',
  warn: "Taxi 7's radio is broken. It did not hear your rule. Click it to send it down by hand.",
  hand: 'You sent it down by hand.',
  t7wait: 'The emergency drone saw Taxi 7 and waited for it to pass.',
  faster: 'The flight goes by faster this time.',
  handCount: 'Sent down by hand: {n}', waitCount: 'Waiting: {n}',
  resultTitle: 'What happened',
  medicine: 'The medicine arrived in {n} minutes. The nurse asked for 8 minutes or less.',
  nobody: 'Nobody else had to wait.', few: '{n} of the other 24 craft had to wait for a short time.', many: '{n} of the other 24 craft had to wait.', all: 'All 24 craft had to stop. Parcels and passengers all over the town were late.',
  saidHand: 'You sent {n} craft down by hand. That works for one flight, if you are quick.',
  saidPath: { none: 'With no rule, the emergency drone had to stop for everyone who crossed its line.', narrow: 'The others moved off the line, but they stayed so close that the emergency drone had to fly slowly.', whole: 'The medicine was fast, but every parcel and every passenger in the town had to wait for it.', wide: 'The path was wide enough for the emergency drone to fly fast, and only the craft near it had to wait.' },
  saidT7yes: "Taxi 7's radio was broken. The rule could not move it, so you did. A rule does most of the work, and a person watches for what the rule misses.",
  saidT7no: "Taxi 7's radio was broken, so the rule could not move it. The emergency drone had to wait for it.",
  keep: 'Keep this path', again: 'Try a different path', tried: 'Paths you have tried', earlier: 'Earlier', more: 'More',
  endTitle: 'Your rule for emergencies', end: 'From now on, when an emergency drone takes off, the autopilot will clear the path you chose.', play: 'Play again',
  // the brief gives one ending, which does not fit "No path" (REVIEW-played.md, fault 16); these two are placeholders for the director (QUESTIONS.md)
  endTitleNone: 'No rule for emergencies', endNone: 'You kept no path. From now on, when an emergency drone takes off, the others will not move aside, and it will stop for everyone who crosses its line.',
  checkMedicine: 'The medicine', checkEveryone: 'Everyone else',
};
const fill = (s, n) => s.replace('{n}', n);
// "1 minute" for one minute (QUESTIONS.md)
const minutesWords = (n) => (n === 1 ? '1 minute' : `${n} minutes`);
const tryName = (path, n) => `${MD.PATH_NAME[path]}, ${minutesWords(n)}`;

// ---- the state of the level, and what the play script reads -----------------------------------------------------------------------------
const S = { step: '', path: 'none', runs: 0, run: null, tries: [], shown: -1, holdAt: null, heldAt: null, running: false, idleT: 0, busySince: null };
const counts = { moveOn: 0, decisions: 0, longestWait: 0, firstAction: null }, WAITS = [];   // WAITS: every wait, for the play script's log
const sky = window.sky = {
  get step() { return S.step; }, counts, S, waits: WAITS,
  record: () => { try { return store ? store.getItem('skyroutes.v1') : null; } catch (e) { return null; } },
  run: () => (S.shown >= 0 && S.tries[S.shown] ? S.tries[S.shown].result : S.run ? S.run.result() : null),
  craftSpot: (name) => spotOf(name),
  get feel() { return FEEL; },
  get zipping() { return crafts.filter((k) => (k.zip || 0) > 0.6 && (k.peak || 0) > 0).length; }, get diving() { return !!S.dive; },   // the moments of the feel effects, for the play script's pictures
  // the place on the screen of a point beside the emergency line: f is how far along it is, side how far to its north side (for the play script's drags)
  spotAt: (f, side) => { const p = MD.at(f, side); return project(p[0], 17.2, p[1], canvas.getBoundingClientRect()); },
};
// The longest stretch in which no control on the page can be used, in seconds at normal speed (DIRECTION.md section 8b)
const busy = (on) => { const now = performance.now(); if (on) { if (S.busySince === null) S.busySince = now; return; } if (S.busySince !== null) { const w = +((now - S.busySince) / 1000 * SPEED).toFixed(1); counts.longestWait = Math.max(counts.longestWait, w); WAITS.push(`${S.step} ${w}`); S.busySince = null; } };

// ---- the scene: the town at 17:30, dusk --------------------------------------------------------------------------------------------------
const lookStreet = districtLook({ time: 17.5, view: 'street' }), lookHigh = districtLook({ time: 17.5, view: 'high' });
const s = newScene(104, lookStreet); applyLook(s, lookStreet, { centre: [-3, -3] });
const town = buildDistrict(s.g, { hour: 17, minute: 30, night: lookStreet.night, people: true, pads: rec.pads, colour: rec.colour });   // the district's buses, cars and cyclists drive as usual (QUESTIONS.md)
town.setClock(17, 30);
// the no-fly places the child painted in step 3: on this screen a dim deep red outline with a faint fill (the director's answer of 6 December 2026); hidden during the dive
const NOFLY = rec.rules.painted.map((cell) => { const [i, j] = cell, g = group(s.g, 12 * i - 81, 0, 12 * j - 69), geo = new THREE.BoxGeometry(12, 30, 12); geo.translate(0, 15, 0);
  const fillM = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: '#7a1424', transparent: true, opacity: 0.07, depthWrite: false })); fillM.renderOrder = 2; g.add(fillM);
  const line = new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: '#a3243a', transparent: true, opacity: 0.55, depthWrite: false })); line.renderOrder = 2; g.add(line);
  return { group: g, cell }; });
void noFly;
const ROOF = { eye: [-48, 18, -1], at: [-57, 16.2, -9], fov: 48 }, SKY = { eye: [-10, 120, 80], at: [-10, 12, 9], fov: 34 };
// The director's answer of 6 December 2026: the sky screen is a high tilted view from the south, 58 degrees down from the horizon, framed so that
// the whole emergency path, with the farthest places of its handles, fits with a small margin at every window size; the town below reads as a town.
// The camera stands on the south side of the path, square to it (21 degrees west of due south), so that the path runs across the picture from the
// hospital on the left to Old Town on the right, and the signs at the top of the picture do not cover either end.
const SKY_EL = 58 * Math.PI / 180, SKY_H = [-MD.N[0], -MD.N[1]], SKY_DIR = [SKY_H[0] * Math.cos(SKY_EL), Math.sin(SKY_EL), SKY_H[1] * Math.cos(SKY_EL)],
  SKY_RIGHT = [SKY_H[1], 0, -SKY_H[0]], SKY_UP = [-SKY_H[0] * Math.sin(SKY_EL), Math.cos(SKY_EL), -SKY_H[1] * Math.sin(SKY_EL)], fitCam = new THREE.PerspectiveCamera(34, 2, 1, 2000), fitV = new THREE.Vector3();
const FIT = (() => { const pts = []; for (const [f, side] of [[-0.08, 0], [1.08, 0], [0, 12], [0, -12], [1, 12], [1, -12], [0.5, 31], [0.5, -31], [0.25, 18], [0.75, -18]]) { const p = MD.at(f, side); pts.push([p[0], 17.2, p[1]]); } pts.push([MD.B[0], 0, MD.B[1]], [MD.A[0], 15, MD.A[1]]); return pts; })();
function skyFrame() {
  const a = Math.max(0.5, cam.aspect || 2); fitCam.aspect = a; fitCam.fov = SKY.fov; fitCam.updateProjectionMatrix();
  let T = [MD.at(0.5)[0], 12, MD.at(0.5)[1]];
  const place = (d) => { fitCam.position.set(T[0] + SKY_DIR[0] * d, T[1] + SKY_DIR[1] * d, T[2] + SKY_DIR[2] * d); fitCam.lookAt(T[0], T[1], T[2]); fitCam.updateMatrixWorld(); };
  const box = () => { let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const q of FIT) { fitV.set(q[0], q[1], q[2]).project(fitCam); x0 = Math.min(x0, fitV.x); x1 = Math.max(x1, fitV.x); y0 = Math.min(y0, fitV.y); y1 = Math.max(y1, fitV.y); } return [x0, x1, y0, y1]; };
  let d = 120;
  for (let pass = 0; pass < 3; pass++) {
    // what must show sits between 0.94 of the way to each side, 0.94 of the way down and 0.66 of the way up, below the signs at the top
    let lo = 20, hi = 900; for (let i = 0; i < 28; i++) { d = (lo + hi) / 2; place(d); const [x0, x1, y0, y1] = box(); if (x1 - x0 < 1.88 && y1 - y0 < 1.6) hi = d; else lo = d; } d = hi; place(d);
    // move the point looked at so that the box sits in that space: across by its offset from the middle, and up or down to its own middle at -0.14
    const [x0, x1, y0, y1] = box(), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + 0.14, hh = Math.tan(SKY.fov * Math.PI / 360) * d, hw = hh * a;
    for (let q = 0; q < 3; q++) T[q] += cx * hw * SKY_RIGHT[q] + cy * hh * SKY_UP[q];
  }
  place(d); SKY.at = [...T]; SKY.eye = [fitCam.position.x, fitCam.position.y, fitCam.position.z]; return SKY;
}
const ESKY = 2.5, EK = { now: 1.3 };   // the emergency drone's size on the sky screen (decision 2: clearly the largest thing in the sky), and its size now
Object.assign(s, ROOF, { still: false, minAspect: 1.9 });

// the nurse on the hospital roof, clipping the box under the emergency drone
const nurse = town.people.nurse; nurse.set(-60.5, 15, -5.4, Math.atan2(3.5, -3.6)); nurse.lookUp(false); nurse.setArms(['fwd', 'fwd']);

// ---- the man in Old Town at his gate (a grey-haired man made with the kit's figure, and a small gate of blocks; QUESTIONS.md) ---------------
const MAN_AT = [39.4, 0, 29], man = { g: group(s.g, ...MAN_AT), arms: ['down', 'down'], inner: null, box: null, waving: 0 };
man.g.rotation.y = Math.atan2(36 - MAN_AT[0], 27 - MAN_AT[2]);
const buildMan = () => { if (man.inner) man.inner.removeFromParent(); man.inner = fig(man.g, 0, 0, 0, { k: 1.16, shirt: '#6d7684', legs: '#3b4a66', hair: '#c9c9cf', arms: man.arms }); };
buildMan();
{ const gate = group(s.g, 41.2, 0, 29.6); gate.rotation.y = Math.PI / 2; for (const x of [-0.8, 0.8]) B(gate, x, 0, 0.22, 0.22, 0, 1.3, '#f6f3ea'); for (const y of [0.35, 0.85]) B(gate, 0, 0, 1.4, 0.1, y, 0.14, '#f6f3ea'); }

// ---- the emergency drone and the 24 other craft ---------------------------------------------------------------------------------------------
// Every craft is made at the size of the sky screen (2.5; the emergency drone 2.5 x 1.3) and scaled down for the roof, then grows as the camera rises.
const FLEET = MD.makeFleet(rec.rules, MD.meetTimes(rec.rules));
const shadowOf = () => s.g.children[s.g.children.length - 1];
const E = emergencyDrone(s.g, { size: 2.5 }), Eshadow = shadowOf(); E.group.scale.setScalar(1.3);
const PAD = [-57, 15, -9], CLEAR = 0.85;   // the box hangs 0.82 below the drone's body, so a drone stands that much above what it stands on
const eY = (h, k) => h + CLEAR * k;
const parcelParts = E.body.children.filter((m) => m.position.y < -0.1);
const crafts = FLEET.list.map((c) => { const api = c.kind === 'taxi' ? taxi(s.g, { colour: rec.colour, size: 2.5 }) : drone(s.g, { colour: rec.colour, size: 2.5 }); return { c, api, shadow: shadowOf() }; });
// each craft gets its own copies of its materials, so that it can be drawn at half brightness without changing any other craft
for (const k of crafts) { k.base = []; k.api.group.traverse((m) => { if (!m.isMesh || !m.material || Array.isArray(m.material)) return; m.material = m.material.clone(); if (m.material.color) k.base.push([m.material, m.material.color.clone(), m.material.opacity]); }); }
const hotMats = (api) => { const list = []; api.group.traverse((m) => { if (m.material && m.material.isMeshBasicMaterial && !m.material.transparent && (m.material.color.r > 1 || m.material.color.g > 1 || m.material.color.b > 1)) list.push([m.material, m.material.color.clone()]); }); return list; };
for (const k of crafts) k.hot = hotMats(k.api);
const dim = (k, on) => { k.dimmed = on; };   // the colours are set in feelTick, which also brightens a craft under the sweep or the pointer
const glowTo = (k, f) => { if (Math.abs((k.glow ?? 1) - f) < 0.02) return; k.glow = f; for (const [m, c] of k.hot) m.color.copy(c).multiplyScalar(f); };
// the body of a craft at a share of its brightness (the lights are set by glowTo)
const bodyTo = (k, f) => { if (Math.abs((k.body ?? 1) - f) < 0.02) return; k.body = f; for (const [m, c, op] of k.base) { if (k.hot.some((h) => h[0] === m)) continue; m.color.copy(c).multiplyScalar(f); if (m.transparent) m.opacity = op * (0.35 + 0.65 * f); } };
// The director's answer of 6 December 2026: the craft that matter to the story (the crossers, the two neighbours beside the line, any craft the chosen path
// will move, and any craft that is waiting or was sent down) are drawn fully bright with trails; every other craft at half brightness with no trail.
const REACH_SHOWN = { none: 0, narrow: 4, wide: 15, whole: 0 };
const matters = (k, c) => k.c.role !== 'other' || (k.c.minToLine ?? 99) < REACH_SHOWN[S.path] + 3 || (c && (c.held || c.clicked || (c.waitingNow && !c.down)));

// ---- the sky screen's own marks: the dark wash, the rings, the north line, the emergency line, the path and its handles ------------------------
const ov = group(s.g, 0, 0, 0); ov.visible = false;
const flat = (geo, colour, op, y, o = {}) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: colour, transparent: op < 1, opacity: op, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = y; m.renderOrder = o.order ?? 3; ov.add(m); return m; };
const brightC = (hex, k) => new THREE.Color(hex).multiplyScalar(k);
const TOWER = [12, -18];   // the director's answer of 6 December 2026: no dark wash, no rings and no north line, so that the town keeps its dusk colours
// the emergency line: a white dashed line with a small red cross at its start and a small house at its end
{ const mat = new THREE.MeshBasicMaterial({ color: brightC('#ffffff', 1.6) }); for (let d = 1; d < MD.LEN - 1; d += 5) { const len = Math.min(3, MD.LEN - 1 - d), m = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.9), mat), p = MD.at((d + len / 2) / MD.LEN); m.rotation.set(-Math.PI / 2, 0, 0); m.rotateZ(-Math.atan2(MD.U[1], MD.U[0])); m.position.set(p[0], 16.8, p[1]); m.renderOrder = 5; ov.add(m); } }
{ const red = new THREE.MeshBasicMaterial({ color: brightC('#e5484d', 1.3) }), white = new THREE.MeshBasicMaterial({ color: '#ffffff' });
  const c = group(ov, MD.A[0] - MD.U[0] * 3.5, 16.9, MD.A[1] - MD.U[1] * 3.5); for (const [w, d] of [[4.2, 1.4], [1.4, 4.2]]) { const bg = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.8, d + 0.8), white); bg.rotation.x = -Math.PI / 2; bg.renderOrder = 5; c.add(bg); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), red); m.rotation.x = -Math.PI / 2; m.position.y = 0.05; m.renderOrder = 6; c.add(m); }
  const h = group(ov, MD.B[0] + MD.U[0] * 4, 16.9, MD.B[1] + MD.U[1] * 4), shape = new THREE.Shape(); shape.moveTo(-2, -1.8); shape.lineTo(2, -1.8); shape.lineTo(2, 0.6); shape.lineTo(0, 2.4); shape.lineTo(-2, 0.6); shape.closePath();
  const hm = new THREE.Mesh(new THREE.ShapeGeometry(shape), white); hm.rotation.x = -Math.PI / 2; hm.renderOrder = 5; h.add(hm); const door = new THREE.Mesh(new THREE.PlaneGeometry(1, 1.5), red); door.rotation.x = -Math.PI / 2; door.position.set(0, 0.05, 1.05); door.renderOrder = 6; h.add(door); }
// the path: a band of pale blue light along the line with a bright edge on each side, and a round yellow handle in the middle of each edge
const EDGE = { none: 0, narrow: 4, wide: 15, whole: 40 };   // how far each edge is drawn from the line; at "The whole sky" the light covers the whole plot
const HSIDE = { none: 4.5, narrow: 8.5, wide: 19.5, whole: 25 };   // the middle of a handle: just outside its edge, and for "The whole sky" inside the picture (QUESTIONS.md)
const HANDLE = (p) => HSIDE[p];
const bandMat = new THREE.MeshBasicMaterial({ color: '#9fd8ee', transparent: true, opacity: 0.15, depthWrite: false }), edgeMat = new THREE.MeshBasicMaterial({ color: brightC('#c9f1ff', 1.5), transparent: true, opacity: 0.95, depthWrite: false });
const band = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), bandMat); band.rotation.set(-Math.PI / 2, 0, 0); band.renderOrder = 4; ov.add(band);
const plot = { visible: false };   // the director's answer of 6 December 2026: "The whole sky" no longer covers the town in pale blue; a thin border round the picture shows it
const edges = [1, -1].map(() => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), edgeMat); m.rotation.set(-Math.PI / 2, 0, 0); m.renderOrder = 4; ov.add(m); return m; });
const YEL = new THREE.MeshBasicMaterial({ color: brightC('#ffdf3d', 1.25) }), INKM = new THREE.MeshBasicMaterial({ color: '#1f2a44' });
const handles = [1, -1].map((sg) => { const g = group(ov, 0, 17.2, 0), rim = new THREE.Mesh(new THREE.CircleGeometry(5.3, 40), INKM); rim.rotation.x = -Math.PI / 2; rim.renderOrder = 7; g.add(rim);
  const top = new THREE.Mesh(new THREE.CircleGeometry(4.5, 40), YEL); top.rotation.x = -Math.PI / 2; top.position.y = 0.05; top.renderOrder = 8; g.add(top);
  for (const d of [-1.2, 0, 1.2]) { const grip = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 4.2), INKM); grip.rotation.set(-Math.PI / 2, 0, 0); grip.rotateZ(-Math.atan2(MD.U[1], MD.U[0])); grip.position.set(MD.U[0] * d, 0.1, MD.U[1] * d); grip.renderOrder = 9; g.add(grip); }
  return { g, sg }; });
const haloE = group(ov, 0, 16.95, 0); haloE.scale.setScalar(0.62);
{ const w = new THREE.Mesh(new THREE.CircleGeometry(7.6, 48), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.45, depthWrite: false })); w.rotation.x = -Math.PI / 2; w.renderOrder = 6; haloE.add(w);
  const r = new THREE.Mesh(new THREE.RingGeometry(7.6, 9.2, 48), new THREE.MeshBasicMaterial({ color: brightC('#e5484d', 1.3), depthWrite: false })); r.rotation.x = -Math.PI / 2; r.renderOrder = 6; haloE.add(r); }
const turnFlat = (m) => { m.rotation.set(-Math.PI / 2, 0, 0); m.rotateZ(-Math.atan2(MD.U[1], MD.U[0])); };
function drawPath(path) {
  const w = EDGE[path], mid = MD.at(0.5);
  band.visible = path === 'narrow' || path === 'wide'; plot.visible = false; wholeEdge.hidden = path !== 'whole';
  const u = Math.max(0.001, FEEL.unroll), um = MD.at(u / 2); void mid;
  if (band.visible) { band.scale.set(MD.LEN * u, 2 * w, 1); turnFlat(band); band.position.set(um[0], 16.5, um[1]); }
  edges.forEach((m, i) => { m.visible = band.visible; if (!m.visible) return; const p = MD.at(u / 2, (i ? -1 : 1) * w); m.scale.set(MD.LEN * u, 1.1, 1); turnFlat(m); m.position.set(p[0], 16.6, p[1]); });
  for (const h of handles) { const p = MD.at(0.5, h.sg * HANDLE(path)); h.home = [p[0], p[1]]; if (!(drag.on === h && drag.moved) && !h.settling) h.g.position.set(p[0], 17.2, p[1]); h.g.visible = S.step === 'path'; }
  widthSign.el.textContent = MD.PATH_NAME[path]; const sp = MD.at(0.3, -Math.min(EDGE[path] + 12, 22)); widthSign.pos.set(sp[0], 17, sp[1]);
}
// Taxi 7's pulsing yellow ring, 18 units across
const ring7 = new THREE.Mesh(new THREE.RingGeometry(7.9, 9, 64), new THREE.MeshBasicMaterial({ color: brightC('#ffdf3d', 1.3), transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide })); ring7.rotation.x = -Math.PI / 2; ring7.renderOrder = 9; ring7.visible = false; s.g.add(ring7);
// the yellow ring round the emergency drone on the roof
const ringE = new THREE.Mesh(new THREE.RingGeometry(2.7, 3.4, 48), new THREE.MeshBasicMaterial({ color: brightC('#ffdf3d', 1.3), transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide })); ringE.rotation.x = -Math.PI / 2; ringE.position.set(PAD[0], PAD[1] + 0.15, PAD[2]); s.g.add(ringE);

// ---- trails: a fading ribbon 12 units long behind each craft, in the fleet's colour --------------------------------------------------------
const TRAIL_N = 20, TRAIL_LEN = 16, TRAIL_W = 1.0, trailCol = new THREE.Color(COL).multiplyScalar(1.6), zipCol = new THREE.Color('#ffd9a0').multiplyScalar(1.35), tcol = new THREE.Color();
for (const k of crafts) { const geo = new THREE.BufferGeometry(), pos = new Float32Array((TRAIL_N + 1) * 2 * 3), col = new Float32Array((TRAIL_N + 1) * 2 * 4), idx = [];
  for (let i = 0; i < TRAIL_N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 4)); geo.setIndex(idx);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide })); m.frustumCulled = false; m.renderOrder = 6; m.visible = false; s.g.add(m); k.trail = m; k.hist = []; }
function updateTrail(k, now) {
  const h = k.hist, x = k.api.x, z = k.api.z, y = k.api.y - 1.2, zip = k.zip || 0; tcol.copy(trailCol).lerp(zipCol, zip);
  if (!h.length || Math.hypot(h[0][0] - x, h[0][2] - z) > 0.4) h.unshift([x, y, z, now]); else { h[0][1] = y; }
  // a point older than 5 seconds of the flight fades out, so that a craft that hovers loses its trail
  let len = 0, cut = h.length; for (let i = 1; i < h.length; i++) { len += Math.hypot(h[i][0] - h[i - 1][0], h[i][2] - h[i - 1][2]); if (len > TRAIL_LEN + 1) { cut = i + 1; break; } } h.length = Math.min(h.length, cut);
  const pos = k.trail.geometry.attributes.position, col = k.trail.geometry.attributes.color, pts = [[x, y, z, now], ...h];
  let total = 0; const acc = [0]; for (let i = 1; i < pts.length; i++) { total += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][2] - pts[i - 1][2]); acc.push(total); }
  for (let i = 0; i <= TRAIL_N; i++) { const d = Math.min(total, TRAIL_LEN) * i / TRAIL_N; let j = 1; while (j < pts.length - 1 && acc[j] < d) j++; const a = pts[Math.max(0, j - 1)], b = pts[Math.min(pts.length - 1, j)], seg = (acc[j] - acc[j - 1]) || 1, t = pts.length > 1 ? Math.min(1, Math.max(0, (d - acc[j - 1]) / seg)) : 0;
    const px = a[0] + (b[0] - a[0]) * t, pz = a[2] + (b[2] - a[2]) * t, py = a[1] + (b[1] - a[1]) * t, age = now - (a[3] + (b[3] - a[3]) * t);
    let dx = b[0] - a[0], dz = b[2] - a[2]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const w = TRAIL_W * (1 + 0.35 * zip) * (1 - i / TRAIL_N * 0.6);
    pos.setXYZ(i * 2, px - dz * w, py, pz + dx * w); pos.setXYZ(i * 2 + 1, px + dz * w, py, pz - dx * w);
    const alpha = (0.85 + 0.15 * zip) * (1 - i / TRAIL_N) * Math.max(0, 1 - Math.max(0, age - 2 - 3 * zip) / 3) * (total > 0.5 ? 1 : 0);
    for (const v of [i * 2, i * 2 + 1]) col.setXYZW(v, tcol.r, tcol.g, tcol.b, alpha); }
  pos.needsUpdate = true; col.needsUpdate = true;
}

// ---- signs over the picture ----------------------------------------------------------------------------------------------------------------------
// A "Waiting" sign with a small digital clock (DIRECTION.md: every clock shows figures), and the signs "Taxi 7" and the width of the path
const CLOCK_SVG = '<svg viewBox="0 0 20 16" aria-hidden="true"><rect x="1" y="1" width="18" height="14" rx="3" fill="#141a2c" stroke="#1f2a44" stroke-width="2"/><g fill="#ffd23d"><rect x="4" y="5" width="2" height="6"/><rect x="9.2" y="6" width="1.6" height="1.6"/><rect x="9.2" y="9" width="1.6" height="1.6"/><rect x="13" y="5" width="4" height="2"/><rect x="15" y="5" width="2" height="6"/></g></svg>';
for (const k of crafts) { k.sign = plate(s, '', [0, 0, 0], 'ws'); k.sign.el.innerHTML = `${CLOCK_SVG}Waiting`; k.sign.hide = true; }
const sign7 = plate(s, 'Taxi 7', [0, 0, 0], 't7'); sign7.hide = true;
const widthSign = plate(s, MD.PATH_NAME.none, [0, 0, 0], 'width south'); widthSign.hide = true;
const wholeEdge = document.createElement('div'); wholeEdge.id = 'wholeEdge'; wholeEdge.hidden = true; view.append(wholeEdge);   // the thin bright border of "The whole sky"
// the minutes sit in the band beside the two counts while the emergency drone flies (independent review); the result's first row shows them after the flight
const minsEl = document.createElement('div'); minsEl.id = 'mins'; minsEl.hidden = true;
const setMinutes = (n, now) => { if (minsEl.dataset.n === String(n)) return; const from = minsEl.dataset.n === undefined || now ? n : +minsEl.dataset.n; minsEl.dataset.n = n; minsEl.innerHTML = `<b>${from}</b>${n === 1 ? 'minute' : 'minutes'}`; rollTo(minsEl.querySelector('b'), from, n, (v) => String(v)); };

// ---- the small picture of the Old Town green (a second renderer, 320 pixels wide) --------------------------------------------------------------
const insetEl = document.createElement('canvas'); insetEl.id = 'inset'; insetEl.hidden = true; view.append(insetEl);
let r2 = null; const cam2 = new THREE.PerspectiveCamera(42, 16 / 9, 0.5, 600); cam2.position.set(44, 3, 36); cam2.lookAt(36, 2.5, 27);
function drawInset() {
  if (insetEl.hidden) return;
  if (!r2) { r2 = new THREE.WebGLRenderer({ canvas: insetEl, antialias: true }); r2.setPixelRatio(1); r2.setSize(320, 180, false); r2.outputColorSpace = THREE.SRGBColorSpace; r2.toneMapping = renderer.toneMapping; r2.shadowMap.enabled = true; r2.shadowMap.type = THREE.PCFSoftShadowMap; }
  // in the small picture the emergency drone is at its true size and nothing of the sky screen is drawn
  const keep = { x: E.x, y: E.y, z: E.z, h: E.heading }, k = E.group.scale.x; ov.visible = false; ring7.visible = false; const bg = blueGlow.visible, sl = skyLights.pts.visible; blueGlow.visible = false; skyLights.pts.visible = false;
  for (const c of crafts) { c.api.group.visible = false; c.shadow.visible = false; c.trail.visible = false; }
  E.group.scale.setScalar(1.3); E.set(keep.x, eY(groundAt(keep.x, keep.z) + (S.run ? S.run.dropY : 0), 1.3), keep.z, keep.h); Eshadow.scale.setScalar(0.4);
  r2.render(s.scene, cam2);
  E.group.scale.setScalar(k); E.set(keep.x, keep.y, keep.z, keep.h); Eshadow.scale.setScalar(1); ov.visible = true; blueGlow.visible = bg; skyLights.pts.visible = sl;
  for (const c of crafts) { c.api.group.visible = true; c.shadow.visible = true; c.trail.visible = true; }
}

// ---- where things are on the page, for the play script ---------------------------------------------------------------------------------------
function spotOf(name) {
  const r = canvas.getBoundingClientRect();
  if (name === 'handleNorth' || name === 'handleSouth') { const h = handles[name === 'handleNorth' ? 0 : 1].g.position; return project(h.x, h.y, h.z, r); }
  if (name === 'emergency') return project(E.x, E.y, E.z, r);
  const id = name === 'taxi7' ? 'crosser3' : name, k = crafts.find((q) => q.c.id === id); return k ? project(k.api.x, k.api.y, k.api.z, r) : null;
}

// ---- moving everything: the idle sky before a flight, and the flight itself --------------------------------------------------------------------
const SIZE = { now: 1 };   // the craft's share of their sky-screen size: 1 / 2.5 on the roof, 1 on the sky screen
const SKY_K = 1.6;   // the director's answer of 6 December 2026: craft at 1.6 times their size on the sky screen, so that 24 fit without clumps
const setSize = (k) => { SIZE.now = k; for (const c of crafts) c.api.group.scale.setScalar(1 + (SKY_K - 1) * (k - 0.4) / 0.6); };
const HEADING_E = Math.atan2(MD.U[0], MD.U[1]);
function placeIdle() { for (const k of crafts) { const p = k.c.pos(S.idleT); k.api.set(p[0], p[2], p[1], p[3]); k.api.setTilt(0.21, 0); } }
// the roof: craft very near the camera are left out of the picture, so that none flies through it
const nearCam = (k) => Math.hypot(k.api.x - ROOF.eye[0], k.api.y - ROOF.eye[1], k.api.z - ROOF.eye[2]) < 14;
// The director's decision 3: seen only, never in the rule. The model moves a craft that makes way straight out to the side; on the screen it
// bows up to 7 units towards Old Town on the way out and 7 units back towards the hospital on the way home, so its trail curls.
const ZIP = 7;
function zipOf(k, c) { const om = Math.hypot(c.off[0], c.off[1]);
  if (c.down || c.clicked || om < 0.05) { k.peak = 0; k.zip = Math.max(0, (k.zip || 0) - 0.01); return [0, 0]; }
  const leaving = c.held; if (leaving) k.peak = Math.max(0.05, Math.hypot(c.offTo[0], c.offTo[1])); const p = Math.min(1, om / (k.peak || om)), b = ZIP * Math.sin(Math.PI * p) * (leaving ? 1 : -1);
  k.zip = Math.min(1, (k.zip || 0) + 0.08); return [MD.U[0] * b, MD.U[1] * b]; }
function placeRun(R) {
  for (const [i, k] of crafts.entries()) { const c = R.craft[i], zb = zipOf(k, c), x = c.x + zb[0], z = c.z + zb[1]; let hd = c.heading;
    if (k.zip > 0.05 && k.lastXZ) { const dx = x - k.lastXZ[0], dz = z - k.lastXZ[1]; if (Math.hypot(dx, dz) > 0.02) k.zhd = Math.atan2(dx, dz); if (k.zhd !== undefined) hd = k.zhd; }
    k.lastXZ = [x, z]; k.api.set(x, c.y, z, hd); const moving = Math.hypot(c.vx, c.vz) > 0.5; k.api.setTilt(moving ? 0.21 : 0, 0); if (R.path === 'whole') dim(k, c.down && !c.clicked); else dim(k, false); }
  const e = R.eAt(), h = R.eHeight(); E.set(e[0], eY(groundAt(e[0], e[1]) + h, EK.now), e[1], HEADING_E); E.setTilt(R.arrived ? 0 : 0.21 * (R.v / MD.E_FAST), 0);
}
function signs(R) {
  if (S.dive) { for (const k of crafts) k.sign.hide = true; ring7.visible = false; sign7.hide = true; return; }
  for (const [i, k] of crafts.entries()) { const c = R.craft[i], show = !!R && c.waitingNow && c.waitT >= 1 && !c.down && !R.touchdown;   // craft that came down to wait need no sign (QUESTIONS.md) k.sign.hide = !show; if (!show) continue;
    const sd = MD.sideOf([c.x, c.z]), sg = sd >= 0 ? 1 : -1, a = MD.at(MD.alongOf([c.x, c.z]) / MD.LEN, sd + sg * 5.5); k.sign.pos.set(a[0], c.y, a[1]); k.sign.el.classList.toggle('south', sg < 0); }
  const t7 = R.craft.find((c) => c.taxi7), warnOn = R.warnedAt !== null && !t7.clicked && !R.taxi7Passed && !R.touchdown;
  ring7.visible = warnOn; sign7.hide = !warnOn;
  if (warnOn) { ring7.position.set(t7.x, t7.y - 1.5, t7.z); const p = 1 + 0.08 * Math.sin(performance.now() / 160); ring7.scale.set(p, p, p); const sd = MD.sideOf([t7.x, t7.z]), sg = sd >= 0 ? 1 : -1, a = MD.at(MD.alongOf([t7.x, t7.z]) / MD.LEN, sd + sg * 10); sign7.pos.set(a[0], t7.y, a[1]); sign7.el.classList.toggle('south', sg < 0); }
}

// ---- the loop ----------------------------------------------------------------------------------------------------------------------------------
let lastT = null, firstDrawn = false;
s.tick = (t) => {
  const real = lastT === null ? 0 : Math.min(3, Math.max(0, t - lastT)); lastT = t;
  town.tick(t); nurse.tick(t); for (const k of crafts) k.api.tick(t); FEEL.eClock += real * FEEL.eRate; if (S.step !== 'roof' || S.rising) E.tick(FEEL.eClock);
  if (FEEL.hum && FEEL.hum.speed) FEEL.hum.speed(0.2 + 0.5 * FEEL.eRate);   // the emergency drone's hum sinks as its rotors slow on landing (SOUND-NOTES.md)
  if (!firstDrawn) { firstDrawn = true; if (counts.firstAction === null && S.step === 'roof') counts.firstAction = +(performance.now() / 1000).toFixed(1); }
  if (S.step === 'roof' || S.step === 'path') { S.idleT += real * SPEED; if (!S.gliding) placeIdle(); }
  if (S.step === 'roof') { for (const k of crafts) k.api.group.visible = !nearCam(k); const p = 1 + 0.08 * Math.sin(t * 5); ringE.scale.set(p, p, p); }
  if (S.running && S.run) stepRun(real);
  if (S.step !== 'roof') { const now = S.run && S.running ? S.run.t : S.idleT; for (const [i, k] of crafts.entries()) { const c = S.run && S.running ? S.run.craft[i] : null; k.trail.visible = !S.dive && matters(k, c) && !(c && c.down); updateTrail(k, now + (S.trailBase || 0)); } }
  Eshadow.scale.setScalar(EK.now / 3.25);
  if (man.waving) { man.inner.rotation.z = Math.sin(t * 9) * 0.06; }
  haloE.position.set(E.x, 16.95, E.z); haloE.visible = E.y > 17.3; haloE.scale.setScalar(0.62 * (1 + 0.09 * Math.sin(fnow() * 5)));   // the ring pulses (independent review)   // the halo stays only while the emergency drone is above it
  drawInset();
};

// a flight moves on by the clock, never by the number of pictures drawn; repeats go twice as fast except during Taxi 7's moment
const DT = 1 / 60;
function factor(R) { if (S.runs < 2) return 1; const t7 = R.craft.find((c) => c.taxi7), warnOn = R.warnedAt !== null && !t7.clicked && !R.taxi7Passed; return warnOn ? 1 : 2; }
function stepRun(real) {
  const R = S.run; let budget = real * SPEED * (FEEL.slowUntil > fnow() ? 0.4 : 1);
  while (budget > 1e-6) {
    if (S.holdAt !== null && R.t >= S.holdAt) { S.heldAt = S.holdAt; break; }
    const f = factor(R), use = DT / f; if (budget < use * 0.5) break; budget -= use;
    if (!R.touchdown) { const before = R.arrived, nEv = R.events.length; R.step(DT); for (let q = nEv; q < R.events.length; q++) if (R.events[q].kind === 'stop') closeCall(R); if (R.arrived && !before) onArrived(); if (R.touchdown) onTouchdown(); }
    else { S.after += DT; if (S.after >= 1.0) { finishRun(); return; } }
  }
  placeRun(R); signs(R); talk(R);
  const n = MD.minutesOf(R.landedAt ?? R.t); setMinutes(n);
  rollCount($('cHand'), W.handCount, R.craft.filter((c) => c.clicked).length); rollCount($('cWait'), W.waitCount, R.craft.filter((c) => c.waitingNow && c.waitT >= 1).length);
}
// The director's decision 4: when the emergency drone reaches Old Town the camera dives in 1 second to the green, where the landing, its dust,
// the man at his gate and the parcel fill the picture; after the landing it rises back in 1 second for the result. The inset is gone.
const CLOSE = { eye: [45.5, 8, 36], at: [36.5, 1.6, 27.5], fov: 40 };   // high enough that the man at his gate does not hide the landing
function onArrived() { diveIn(); }   // the minutes stop here: the medicine is above the Old Town stop
async function diveIn() { S.dive = true; S.diveLook = false; s.minAspect = 1.9;
  tw(1, (k) => { const e = ease(k); EK.now = ESKY + (1.3 - ESKY) * e; E.group.scale.setScalar(EK.now); setSize(1 - 0.6 * e); if (k > 0.55 && !S.diveLook) { S.diveLook = true; ov.visible = false; for (const n of NOFLY) n.group.visible = false; applyLook(s, lookStreet, { centre: [36, 27] }); } });
  await glide(CLOSE, 1); }
async function riseBack() { s.minAspect = 0.1; skyFrame();
  tw(1, (k) => { const e = ease(k); EK.now = 1.3 + (ESKY - 1.3) * e; E.group.scale.setScalar(EK.now); setSize(0.4 + 0.6 * e); if (k > 0.45 && S.diveLook) { S.diveLook = false; ov.visible = true; for (const n of NOFLY) n.group.visible = true; applyLook(s, lookHigh, { centre: [-3, -3] }); } });
  await glide(SKY, 1); S.dive = false; }
function onTouchdown() { calmMusic(); WAITS.push('(touchdown)'); thud(true); landingFx(); busy(true); S.after = 0; for (const m of parcelParts) m.visible = false; man.box = B(man.inner, 0, 0.42, 0.55, 0.55, 0.85, 0.55, '#ffffff'); man.arms = ['up', 'fwd']; const box = man.box; buildMan(); man.inner.add(box); man.waving = 1; }

// Florence says what is happening, one sentence at a time (QUESTIONS.md says how the sentences take turns)
function talk(R) {
  let text = '', seen = R.events; const last = seen.filter((e) => ['whole', 'aside', 'slow', 'stop', 'taxi7wait', 'hand'].includes(e.kind)).pop();
  const t7 = R.craft.find((c) => c.taxi7), warnOn = R.warnedAt !== null && !t7.clicked && !R.taxi7Passed && !R.touchdown;
  if (last) text = last.kind === 'whole' ? W.whole : last.kind === 'aside' ? W.aside : last.kind === 'slow' ? W.slow : last.kind === 'taxi7wait' ? W.t7wait : last.kind === 'hand' ? W.hand : last.craft === 'taxi' ? W.stopTaxi : W.stopDrone;
  else if (R.path === 'none') text = W.fact.none;
  if (warnOn && !(last && last.kind === 'taxi7wait')) text = W.warn;
  const out = S.runs === 2 && R.t < 3 ? [W.faster, text] : [text];
  const key = out.join('|'); if (S.said !== key) { S.said = key; says(out.filter(Boolean)); }
  if (R.warnedAt !== null && !S.alerted) { S.alerted = true; skyAlert(); }
}

// ---- the steps ------------------------------------------------------------------------------------------------------------------------------------
function setStepName(n) { S.step = n; }
// roof: the first screen. The child clicks the emergency drone itself; there is no button
function stepRoof() {
  setStepName('roof'); ui({ step: W.roofTitle, say: W.roof, tray: [] });
  E.set(PAD[0], eY(PAD[1], 1.3), PAD[2], HEADING_E + Math.PI * 0.15); Eshadow.visible = false; for (const k of crafts) k.shadow.visible = false; setSize(0.4); placeIdle();
  hitBox(s, s.g, PAD[0], PAD[1], PAD[2], 7, 5, 7, () => S.step === 'roof' && !S.rising, rise);
}
async function rise() {
  S.rising = true; busy(true); beep(660); pressFx(E.body, [E.x, E.y, E.z], 1.3); ringE.visible = false; FEEL.riseAt = fnow(); nurse.setArms(['down', 'up']);
  const me = { fog0: lookStreet.haze, fog1: lookHigh.haze }; s.still = true;
  tw(2.5, (k) => { const e = ease(k); setSize(0.4 + 0.6 * e); EK.now = 1.3 + (ESKY - 1.3) * e; E.group.scale.setScalar(EK.now); E.set(PAD[0], eY(PAD[1], EK.now), PAD[2], HEADING_E); if (s.scene.fog) s.scene.fog.density = me.fog0 + (me.fog1 - me.fog0) * e; if (k > 0.35) ov.visible = true; });
  skyFrame(); s.minAspect = 0.1; await glide(SKY, 2.5); S.rising = false;
  applyLook(s, lookHigh, { centre: [-3, -3] }); Eshadow.visible = true; for (const k of crafts) { k.shadow.visible = true; k.api.group.visible = true; }
  try { renderer.compile(s.scene, cam); } catch (er) { /* the first dive may then pause while it is drawn for the first time */ }   // everything is made ready to draw now, not at the first landing
  stepPath(false);
}
function skyView() { skyFrame(); Object.assign(s, SKY, { still: true, minAspect: 0.1 }); applyLook(s, lookHigh, { centre: [-3, -3] }); ov.visible = true; ringE.visible = false; setSize(1); EK.now = ESKY; E.group.scale.setScalar(ESKY); Eshadow.visible = true; for (const k of crafts) { k.shadow.visible = true; k.api.group.visible = true; } }

// the four marks in the band of the page, and the fact Florence says when the width changes
function marks() { const box = document.createElement('div'); box.className = 'marks'; for (const p of MD.PATHS) { const b = btn(MD.PATH_NAME[p], `sun${p === S.path ? ' on' : ''}`, () => choose(p, true)); b.dataset.path = p; b.setAttribute('aria-pressed', p === S.path); box.append(b); } return box; }
function choose(p, counted) { if (S.step !== 'path') return; const changed = p !== S.path; S.path = p; drawPath(p); for (const b of document.querySelectorAll('.marks .btn')) { b.classList.toggle('on', b.dataset.path === p); b.setAttribute('aria-pressed', b.dataset.path === p); } if (changed) { beep(440 + MD.PATHS.indexOf(p) * 110); says([W.fact[p], W.path[1]]); if (counted) { counts.decisions++; unrollPath(); noteWidth(); } } }
function stepPath(again) {
  setStepName('path'); busy(false); S.running = false; S.run = null; S.idleT = 0; S.trailBase = 0; S.said = ''; S.alerted = false; minsEl.hidden = true; insetEl.hidden = true;
  for (const k of crafts) { k.hist = []; k.sign.hide = true; dim(k, false); } ring7.visible = false; sign7.hide = true; widthSign.hide = false;
  for (const m of parcelParts) m.visible = true; resetMan();
  E.set(PAD[0], eY(PAD[1], EK.now), PAD[2], HEADING_E); E.setTilt(0, 0); drawPath(S.path); placeIdle();
  ui({ step: W.pathTitle, say: W.path, tray: [marks(), btn(W.send, 'sun big', send)] });
  void again;
}
function resetMan() { man.arms = ['down', 'down']; man.waving = 0; buildMan(); }

// ---- dragging a handle (or clicking it and then clicking where its edge should go) --------------------------------------------------------------
const rc = new THREE.Raycaster(), v2 = new THREE.Vector2(), plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -17.2), hitP = new THREE.Vector3();
const groundPoint = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); rc.setFromCamera(v2, cam); return rc.ray.intersectPlane(plane, hitP) ? [hitP.x, hitP.z] : null; };
const handleAt = (e) => { const r = canvas.getBoundingClientRect(); for (const h of handles) { const p = project(h.g.position.x, h.g.position.y, h.g.position.z, r), q = project(h.g.position.x + 4.5, h.g.position.y, h.g.position.z, r), rad = Math.max(30, Math.abs(q[0] - p[0]) * 1.6); if (Math.hypot(e.clientX - p[0], e.clientY - p[1]) < rad) return h; } return null; };
const widthFrom = (pt) => { const d = Math.abs(MD.sideOf(pt)); return d < 6.5 ? 'none' : d < 14 ? 'narrow' : d < 22.25 ? 'wide' : 'whole'; };
const drag = { on: null, carrying: false, from: null, x: 0, y: 0, moved: false };
canvas.addEventListener('pointerdown', (e) => { if (S.step !== 'path') return; const h = handleAt(e); if (!h) return; beep(600); pressFx(h.g, [h.g.position.x, 17.4, h.g.position.z], 1.6); drag.on = h; drag.from = S.path; drag.x = e.clientX; drag.y = e.clientY; drag.moved = false; try { canvas.setPointerCapture(e.pointerId); } catch (er) { /* fine */ } });
canvas.addEventListener('pointermove', (e) => { if (S.step !== 'path') return; if (drag.on) { if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) drag.moved = true; if (drag.moved) { const pt = groundPoint(e); if (pt) { choose(widthFrom(pt), false); followPointer(drag.on, pt); } } } if (drag.on || drag.carrying || handleAt(e)) view.classList.add('can'); });
canvas.addEventListener('pointerup', (e) => {
  if (S.step !== 'path') return;
  if (drag.on) { const was = drag.from, h = drag.on; if (!drag.moved) { drag.carrying = true; } else { drag.carrying = false; if (S.path !== was) { counts.decisions++; noteWidth(); } drag.on = null; settle(h); return; } drag.on = null; return; }
  if (drag.carrying) { const pt = groundPoint(e); drag.carrying = false; if (pt) { const was = S.path; choose(widthFrom(pt), false); if (S.path !== was) { counts.decisions++; noteWidth(); } for (const h of handles) settle(h, true); } }
});
// the marks count as a decision in choose(); a drag counts once, when the handle is let go
// the discovery way.check: before the first flight of the visit the child has set the path to a second width, by a handle or by a button of the band
const widthsSet = new Set();
function noteWidth() { if (S.runs) return; widthsSet.add(S.path); if (widthsSet.size === 2) found(DISCOVERIES, 'way.check', { at: spotOf('handleNorth') }); }

// ---- a flight ---------------------------------------------------------------------------------------------------------------------------------
async function send() {
  if (S.step !== 'run' && S.step !== 'path') return; setStepName('run'); busy(true); heldBreath(); pulsing = true; mood('alone', 0.8); music({ layer: 'pulse', on: true }); music({ layer: 'shaker', on: false });   /* the emergency flight: the pulse alone, over the piece at a fifth */ drag.on = null; drag.carrying = false;
  S.runs++; urgent(); widthSign.hide = true; for (const h of handles) h.g.visible = false;
  ui({ step: W.runTitle, say: [], tray: [countsBox()] });
  // every craft goes back to its start in a moment, so that each flight begins the same way
  S.gliding = true; const from = crafts.map((k) => [k.api.x, k.api.y, k.api.z]), to = crafts.map((k) => k.c.pos(0)), glideS = S.runs > 1 ? 0.3 : 0.6;
  await tw(glideS, (k) => { const e = ease(k); crafts.forEach((q, i) => q.api.set(from[i][0] + (to[i][0] - from[i][0]) * e, from[i][1] + (to[i][2] - from[i][1]) * e, from[i][2] + (to[i][1] - from[i][2]) * e, to[i][3])); });
  S.gliding = false; for (const k of crafts) k.hist = [];
  S.run = MD.makeRun(S.path, FLEET, groundAt); S.after = 0; S.said = ''; S.alerted = false; S.heldAt = null; minsEl.hidden = false; setMinutes(0, true);
  for (const [i, k] of crafts.entries()) k.hit = k.hit || hitBox(s, s.g, 0, -50, 0, 16, 6, 16, () => S.step === 'run' && S.running && S.run && !S.run.touchdown && !S.run.craft[i].clicked && !S.run.craft[i].down, () => clickCraft(i));
  S.running = true; busy(false); placeRun(S.run); talk(S.run); FEEL.eRate = 1; humOn();
}
// the discovery way.byhand: Taxi 7 is clicked after Florence's warning and before the emergency drone had to stop for it
function clickCraft(i) { const R = S.run, own = R && R.craft[i].taxi7 && R.warnedAt !== null && !R.events.some((e) => e.kind === 'taxi7wait'); if (!R || !R.click(R.craft[i].id)) return; if (own) found(DISCOVERIES, 'way.byhand', { at: spotOf('taxi7') }); counts.decisions++; const k = crafts[i]; pressFx(k.api.body, [k.api.x, k.api.y, k.api.z], 2.5 * SIZE.now); beep(520 + (counts.decisions % 6) * 60); placeRun(R); talk(R); }
// the click areas follow their craft
const followHits = () => { for (const [i, k] of crafts.entries()) if (k.hit) { const c = S.run && S.step === 'run' ? S.run.craft[i] : null; if (c) k.hit.mesh.position.set(c.x, c.y - 1, c.z); else k.hit.mesh.position.set(0, -60, 0); } };
const tick0 = s.tick; s.tick = (t, dt) => { tick0(t, dt); followHits(); feelTick(); };
const ICON_HAND = '<svg viewBox="0 0 38 32" aria-hidden="true"><circle cx="19" cy="9" r="5" fill="#fff" stroke="#1f2a44" stroke-width="2.5"/><g stroke="#1f2a44" stroke-width="2.5"><line x1="8" y1="9" x2="30" y2="9"/></g><circle cx="7" cy="9" r="3" fill="#fff" stroke="#1f2a44" stroke-width="2"/><circle cx="31" cy="9" r="3" fill="#fff" stroke="#1f2a44" stroke-width="2"/><path d="M19 17 v10 M14 22 l5 6 l5 -6" fill="none" stroke="#1f2a44" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICON_CLOCK = '<svg viewBox="0 0 38 32" aria-hidden="true"><rect x="2" y="4" width="34" height="24" rx="5" fill="#141a2c" stroke="#1f2a44" stroke-width="2.5"/><g fill="#ffd23d"><rect x="7" y="10" width="3" height="12"/><rect x="17.5" y="12" width="3" height="3"/><rect x="17.5" y="18" width="3" height="3"/><rect x="25" y="10" width="7" height="3"/><rect x="29" y="10" width="3" height="12"/></g></svg>';
function countsBox() { const row = document.createElement('div'); row.className = 'countsRow'; const b = document.createElement('div'); b.className = 'counts'; b.innerHTML = `<div class="count">${ICON_HAND}<span id="cHand">${esc(fill(W.handCount, 0))}</span></div><div class="count">${ICON_CLOCK}<span id="cWait">${esc(fill(W.waitCount, 0))}</span></div>`; row.append(minsEl, b); return row; }

let pulsing = false; const calmMusic = () => { if (!pulsing) return; pulsing = false; mood(null); music({ layer: 'pulse', on: null }); music({ layer: 'shaker', on: null }); };
async function finishRun() {
  const R = S.run, T0 = performance.now(), ms = () => Math.round(performance.now() - T0); S.running = false; insetEl.hidden = true; humOff(); calmMusic(); await riseBack(); WAITS.push(`(rise back ${ms()} ms)`); man.waving = 0; const res0 = R.result(); if (markMed(res0.minutes) === 'g' && markAll(res0.delayed) === 'g') { setTimeout(goodWave, 100); bright(); } else chime();
  for (const k of crafts) k.sign.hide = true; ring7.visible = false; sign7.hide = true;
  const t = { path: R.path, R, result: R.result(), snapshot: snap(R) }; S.tries.push(t); S.shown = S.tries.length - 1; showResult(false);
  if (S.different && S.tries.length > 1 && S.tries[S.tries.length - 2].path !== t.path) found(DISCOVERIES, 'way.compare', { at: document.querySelector('.rrow') }); S.different = false;   // way.compare: a flight after "Try a different path" with another width than the flight before it
  WAITS.push(`(result shown ${ms()} ms)`);
}
// what a flight left behind: where every craft and the emergency drone stood at the end, so that an earlier flight can be shown again without flying
const snap = (R) => ({ craft: R.craft.map((c) => [c.x, c.y, c.z, c.heading, c.down && !c.clicked && R.path === 'whole']), e: [MD.B[0], eY(groundAt(MD.B[0], MD.B[1]), ESKY), MD.B[1]] });
function showSnap(sn) { crafts.forEach((k, i) => { const c = sn.craft[i]; k.api.set(c[0], c[1], c[2], c[3]); k.api.setTilt(0, 0); dim(k, c[4]); }); E.set(sn.e[0], sn.e[1], sn.e[2], HEADING_E); E.setTilt(0, 0); for (const m of parcelParts) m.visible = false; }

// ---- the result ------------------------------------------------------------------------------------------------------------------------------------
const markMed = (n) => (n <= 8 ? 'g' : n <= 11 ? 'f' : 'p');
const markAll = (n) => (n <= 8 ? 'g' : n < 24 ? 'f' : 'p');
const everyoneText = (n) => (n === 0 ? W.nobody : n <= 8 ? fill(W.few, n) : n < 24 ? fill(W.many, n) : W.all);
const medicineText = (n) => W.medicine.replace('{n} minutes', minutesWords(n));
function florenceSays(r) { const out = []; if (r.hand > 0) out.push(fill(W.saidHand, r.hand)); out.push(W.saidPath[r.path]); if (r.path !== 'none') out.push(r.byHand ? W.saidT7yes : W.saidT7no); return out; }
const MARKS = { g: '✓', f: '–', p: '✕' };
const MARK_PATH = { g: 'M7 15.5 L12.5 21 L22 9.5', f: 'M8 15 H22', p: 'M9 9 L21 21 M21 9 L9 21' }, MARK_WORD = { g: 'tick', f: 'dash', p: 'cross' };
// a mark that draws itself, 0.3 seconds, after the picture and the sentence of its row (LOOK-AND-FEEL-UPGRADE.md B3.4); r is the row's place in the order
const ROWGAP = 0.7;   // the director's decision 5: the result rows arrive 0.7 seconds apart, each with its sound
const markHtml = (m, r) => { const d = (r * ROWGAP + 0.2) / SPEED; return `<i class="mark ${m}" role="img" aria-label="${MARK_WORD[m]}" style="animation-delay:${d}s"><svg viewBox="0 0 30 30"><path d="${MARK_PATH[m]}" style="animation-delay:${d}s;animation-duration:${0.3 / SPEED}s"/></svg></i>`; };
const rowStyle = (r) => `style="--d0:${(r * ROWGAP) / SPEED}s;--d1:${(r * ROWGAP + 0.1) / SPEED}s;--dur:${0.3 / SPEED}s"`;
function markSounds(t) { const r = t.result; [markMed(r.minutes), markAll(r.delayed)].forEach((m, i) => setTimeout(() => { if (S.step !== 'result') return; if (m === 'g') beep(988, 0.12, 'triangle', 0.07); else if (m === 'f') beep(587, 0.1, 'triangle', 0.06); else beep(247, 0.16, 'sine', 0.07); }, ((i * ROWGAP + 0.2) / SPEED) * 1000)); [0, 1].forEach((i) => setTimeout(() => { if (S.step === 'result') beep(392 + i * 98, 0.06, 'triangle', 0.04); }, (i * ROWGAP / SPEED) * 1000)); }
const craftIcon = (kind, on) => kind === 'taxi'
  ? `<svg viewBox="0 0 15 15"><rect x="3.5" y="2" width="8" height="11" rx="3" fill="${on ? '#1f2a44' : '#fff'}" stroke="#1f2a44" stroke-width="1.6"/><line x1="0.5" y1="5" x2="14.5" y2="5" stroke="#1f2a44" stroke-width="1.4"/><line x1="0.5" y1="10" x2="14.5" y2="10" stroke="#1f2a44" stroke-width="1.4"/></svg>`
  : `<svg viewBox="0 0 15 15"><line x1="3" y1="3" x2="12" y2="12" stroke="#1f2a44" stroke-width="1.4"/><line x1="12" y1="3" x2="3" y2="12" stroke="#1f2a44" stroke-width="1.4"/>${[[3, 3], [12, 3], [3, 12], [12, 12]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.3" fill="#fff" stroke="#1f2a44" stroke-width="1.2"/>`).join('')}<rect x="4.5" y="4.5" width="6" height="6" rx="1.5" fill="${on ? '#1f2a44' : '#fff'}" stroke="#1f2a44" stroke-width="1.6"/></svg>`;
function resultRows(t) { const r = t.result, waited = t.R.craft.map((c) => c.waited);
  return `<div class="rrow" ${rowStyle(0)}><div class="bigmin" role="img" aria-label="${esc(minutesWords(r.minutes))}"><b>${r.minutes}</b>${r.minutes === 1 ? 'minute' : 'minutes'}</div><span><b>${esc(W.checkMedicine)}</b>${esc(medicineText(r.minutes))}</span>${markHtml(markMed(r.minutes), 0)}</div>
  <div class="rrow" ${rowStyle(1)}><div class="crafts" role="img" aria-label="${r.delayed} of 24">${FLEET.list.map((c, i) => craftIcon(c.kind, waited[i])).join('')}</div><span><b>${esc(W.checkEveryone)}</b>${esc(everyoneText(r.delayed))}</span>${markHtml(markAll(r.delayed), 1)}</div>`; }
function triedList() {
  const box = document.createElement('div'); box.className = 'tried';
  box.innerHTML = `<b>${esc(W.tried)}</b><div class="tryrow"><div class="chips">${S.tries.map((t, i) => `<button class="trybtn${i === S.shown ? ' on' : ''}" data-t="${i}" aria-pressed="${i === S.shown}">${esc(tryName(t.path, t.result.minutes))}</button>`).join('')}</div><div class="pager" hidden><button class="pg" data-d="-1">${esc(W.earlier)}</button><button class="pg" data-d="1">${esc(W.more)}</button></div></div>`;
  box.querySelectorAll('.trybtn').forEach((b) => { b.onclick = () => { const i = +b.dataset.t; if (i === S.shown) return; S.shown = i; beep(500); showResult(); }; });
  return box;
}
// The buttons stand in whole rows: when there are more than fit, "Earlier" and "More" turn to the other rows, so that no button is ever cut
function pageList() { const box = document.querySelector('.tried .chips'); if (!box) return; const pager = document.querySelector('.tried .pager'), [up, down] = pager.querySelectorAll('.pg'), first = box.querySelector('.trybtn'), ROW = first ? first.offsetHeight + parseFloat(getComputedStyle(first).marginBottom) : 44, on = box.querySelector('.trybtn.on');
  // one row of the list is one button and its margin, measured, because the compact result panel makes the rows shorter than on the path screen
  if (box.scrollHeight > box.clientHeight + 4) pager.hidden = false; const max = () => Math.max(0, Math.ceil((box.scrollHeight - box.clientHeight) / ROW) * ROW);
  const go = (top) => { box.scrollTop = Math.max(0, Math.min(max(), Math.round(top / ROW) * ROW)); up.disabled = box.scrollTop <= 0; down.disabled = box.scrollTop >= max() - 2; };
  up.onclick = () => go(box.scrollTop - ROW); down.onclick = () => go(box.scrollTop + ROW); go(on ? on.offsetTop - 0 : 0); }
// After a flight the camera's rise back from the green is the change of step, so the result needs no cross-fade of its own there.
function showResult(fade = true) {
  if (fade) crossfade(); const t = S.tries[S.shown]; setStepName('result'); busy(false); S.path = t.path; drawPath(t.path); widthSign.hide = true; showSnap(t.snapshot); minsEl.hidden = true; setMinutes(t.result.minutes);
  for (const k of crafts) { k.sign.hide = true; k.hist = []; } ring7.visible = false; sign7.hide = true; insetEl.hidden = true; resetMan();
  const res = document.createElement('div'); res.className = 'rows'; res.style.display = 'contents'; res.innerHTML = resultRows(t);
  const btns = document.createElement('div'); btns.className = 'rbtns'; btns.append(btn(W.again, '', () => { beep(480); crossfade(); S.different = true; stepPath(true); }), btn(W.keep, 'sun', keep));
  ui({ step: W.resultTitle, say: florenceSays(t.result), tray: [] });
  const tray = $('tray'); tray.className = 'tray res'; tray.replaceChildren(...res.children, triedList(), btns);
  { const rows = [...tray.querySelectorAll('.rrow')], sp = speaker({ read: () => rows }); sp.classList.add('spk-corner'); rows[0].style.position = 'relative'; rows[0].append(sp); }   // one read-aloud button for the two rows, which stand in the tray's own grid without a sheet round them
  requestAnimationFrame(pageList); markSounds(t);
}

// ---- the end ------------------------------------------------------------------------------------------------------------------------------------
function keep() {
  const t = S.tries[S.shown]; counts.moveOn++; MD.writeWay(store || { getItem: () => null, setItem: () => {} }, { path: t.path, minutes: t.result.minutes, delayed: t.result.delayed, byHand: t.result.byHand });
  setStepName('end'); jingle(); try { if (framed) window.parent.postMessage({ skyRoutes: 'end', part: PART }, '*'); } catch (e) { /* played by itself */ }
  const tray = [btn(W.play, framed && NEXT ? '' : 'sun', () => { counts.moveOn++; location.reload(); })]; if (framed && NEXT) tray.splice(0, 1, btn(NEXT, 'sun', () => { counts.moveOn++; window.parent.postMessage({ skyRoutes: 'next', part: PART }, '*'); }));
  const none = t.path === 'none'; ui({ step: none ? W.endTitleNone : W.endTitle, say: [none ? W.endNone : W.end], tray });
}

// ---- feel (LOOK-AND-FEEL-UPGRADE.md, Part B): every effect here is seen or heard only; none changes a rule, a word, a step or a count -------------
// The effects keep their own clock in seconds of the level (slowed by ?speed= like everything else).
const FEEL = { unroll: 1, slowUntil: -1, lastClose: -9, lean: null, drift: 0, eClock: 0, eRate: 1, hum: null, fx: [], swell: new Map(), shown: false, fxHold: null };
// fxHold is for the play script's pictures only: it stops the effects' clock at a moment, as S.holdAt stops the run's clock. It is never set in play.
const fnow = () => { const t = performance.now() / 1000 * SPEED; return FEEL.fxHold !== null ? Math.min(t, FEEL.fxHold) : t; };
const addFx = (dur, fn) => new Promise((res) => FEEL.fx.push({ t0: fnow(), dur, fn, res }));
const flatMesh = (geo, colour, op, o = {}) => { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity: op, depthWrite: false, depthTest: o.depthTest ?? true, blending: o.add ? THREE.AdditiveBlending : THREE.NormalBlending, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.renderOrder = o.order ?? 8; return m; };
// a ring that opens and fades: used for the sparks' flash, the dust of a landing, a close call and the wave of a good result
function ringFx(parent, x, y, z, r0, r1, colour, dur, o = {}) { const m = flatMesh(new THREE.RingGeometry(0.82, 1, 64), colour, o.op ?? 0.9, o); m.position.set(x, y, z); parent.add(m);
  return addFx(dur, (k) => { const e = 1 - (1 - k) ** 2, r = r0 + (r1 - r0) * e; m.scale.set(r, r, 1); m.material.opacity = (o.op ?? 0.9) * (1 - k); if (k >= 1) { m.removeFromParent(); m.geometry.dispose(); m.material.dispose(); } }); }
// B2.1: within a tenth of a second of a press the note plays (in the handler), the thing swells to 1.15 and settles in 0.18 s, and eight sparks of the fleet's colour open and fade in 0.4 s
const SPARK = new THREE.SphereGeometry(1, 8, 6);
function pressFx(obj, at, size) { FEEL.swell.set(obj, fnow());
  const parts = []; for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(SPARK, new THREE.MeshBasicMaterial({ color: new THREE.Color(COL).multiplyScalar(1.6), transparent: true, depthWrite: false })); m.scale.setScalar(0.22 * size); m.renderOrder = 10; s.g.add(m); parts.push(m); }
  addFx(0.4, (k) => { const e = 1 - (1 - k) ** 3, r = size * (0.9 + 2.4 * e); parts.forEach((m, i) => { const a = i / 8 * Math.PI * 2; m.position.set(at[0] + Math.cos(a) * r, at[1] + 0.3 * size * Math.sin(k * Math.PI), at[2] + Math.sin(a) * r); m.material.opacity = 1 - k; if (k >= 1) { m.removeFromParent(); m.material.dispose(); } }); }); }
const swellOf = (obj) => { const t0 = FEEL.swell.get(obj); if (t0 === undefined) return 1; const k = (fnow() - t0) / 0.18; if (k >= 1) { FEEL.swell.delete(obj); return 1; } return 1 + 0.15 * Math.sin(Math.min(1, k) * Math.PI) * (k < 0.5 ? 1 : 1 - (k - 0.5)); };
// B2.6: numbers roll to their new value in 0.3 s and swell once
function rollTo(el, from, to, fmt) { if (!el) return; if (from === to) { el.textContent = fmt(to); return; } const t0 = performance.now(), d = 300 / SPEED;
  const step = () => { const k = Math.min(1, (performance.now() - t0) / d); el.textContent = fmt(Math.round(from + (to - from) * k)); if (k < 1) requestAnimationFrame(step); }; step();
  el.classList.remove('swell'); void el.offsetWidth; el.classList.add('swell'); }
function rollCount(el, template, n) { if (!el || el.dataset.n === String(n)) return; const from = el.dataset.n === undefined ? n : +el.dataset.n; el.dataset.n = n; rollTo(el, from, n, (v) => fill(template, v)); }
// B2.3: a handle being dragged follows the pointer, leans into its movement and throws a shadow, and the four places it can land glow; let go, it is pulled on to its place and lands with a knock, a ring of dust and the note
for (const h of handles) { const sh = flatMesh(new THREE.CircleGeometry(5.3, 40), '#0b1020', 0.35, { order: 6 }); sh.position.set(1.4, -0.35, 1.4); sh.visible = false; h.g.add(sh); h.shadow = sh;
  h.places = MD.PATHS.map(() => { const m = flatMesh(new THREE.RingGeometry(3.6, 4.6, 40), brightC('#fff3b0', 1.2), 0.0, { order: 7, add: true }); ov.add(m); return m; }); }
function followPointer(h, pt) { const side = Math.max(4.5, Math.min(28, MD.sideOf(pt) * h.sg)), p = MD.at(0.5, h.sg * side), was = h.lastSide ?? side; h.lastSide = side; h.g.position.set(p[0], 18.2, p[1]); h.lean = Math.max(-0.35, Math.min(0.35, (side - was) * 0.06)); }
async function settle(h, quiet) { const from = h.g.position.clone(); h.settling = true; drawPath(S.path); const to = h.home;
  await addFx(0.25, (k) => { const e = ease(k); h.g.position.set(from.x + (to[0] - from.x) * e, 17.2 + Math.sin(k * Math.PI) * 1.2 + (from.y - 17.2) * (1 - e), from.z + (to[1] - from.z) * e); });
  h.settling = false; h.lean = 0; drawPath(S.path); thud(true); setTimeout(() => beep(523, 0.08), 100); ringFx(ov, to[0], 17.05, to[1], 4, 11, '#e8dcc0', 0.5, { op: 0.8 }); if (!quiet || true) unrollPath(); }
// Make Way! (2): the path unrolls from the hospital to Old Town as a carpet of light
function unrollPath() { if (S.path === 'none' || S.path === 'whole') { FEEL.unroll = 1; drawPath(S.path); return; } addFx(0.7, (k) => { FEEL.unroll = ease(k); drawPath(S.path); }); }
// B3.1: a close call: time slows to four tenths for 0.8 s, the camera leans in, the whoosh, a white ring, and both craft wobble
function closeCall(R) { const t = fnow(); if (t - FEEL.lastClose < 2) return; FEEL.lastClose = t; FEEL.slowUntil = t + 0.8;
  const e = R.eAt(); let best = null, bd = 1e9; for (const [i, c] of R.craft.entries()) { const d = Math.hypot(c.x - e[0], c.z - e[1]); if (d < bd) { bd = d; best = i; } }
  const c = R.craft[best], mx = (c.x + e[0]) / 2, mz = (c.z + e[1]) / 2; FEEL.lean = { p: [mx, 20, mz], t0: t }; FEEL.closeAt = t;
  try { whoosh(); } catch (er) { /* no sound */ } ringFx(ov, mx, 17.1, mz, 3, 16, '#ffffff', 0.8, { op: 0.95 }); E.wobble(); crafts[best].api.wobble(); }
// B3.5: a landing: the rotors slow, a ring of dust opens on the green, and the thud (in onTouchdown)
function landingFx() { const x = E.x, z = E.z, g = groundAt(x, z); FEEL.landAt = fnow(); ringFx(s.g, x, g + 0.15, z, 1, 6.5, '#b8975f', 1.6, { op: 0.95 }); ringFx(s.g, x, g + 0.2, z, 0.5, 4, '#e8d6ae', 1.2, { op: 0.9 }); ringFx(ov, x, 16.95, z, 3, 15, '#f3e6c8', 0.9, { op: 0.8 }); addFx(1, (k) => { FEEL.eRate = 1 - 0.85 * k; }); }
// B3.3: a good result: a wave of warm light in the fleet's colour runs outward from the Sky Tower in 1.2 s, the people it passes wave, and the ding
function goodWave() { FEEL.waveAt = fnow(); chime(); ringFx(ov, TOWER[0], 16.45, TOWER[1], 2, 150, new THREE.Color(COL).multiplyScalar(1.9), 1.2, { op: 0.95, add: true, order: 3 });
  const ppl = Object.values(town.people).flat(); for (const p of ppl) { const d = Math.hypot(p.group ? p.group.position.x - TOWER[0] : 0, p.group ? p.group.position.z - TOWER[1] : 0); setTimeout(() => { try { p.wave(2); } catch (er) { /* no wave */ } }, d / 150 * 1200 / SPEED); }
  man.waving = 1; setTimeout(() => { man.waving = 0; }, 2500 / SPEED); }
// B5.2: the emergency drone hums while it flies
function humOn() { try { if (!FEEL.hum) FEEL.hum = hum('drone'); if (FEEL.hum) FEEL.hum.near(0.35); } catch (er) { FEEL.hum = null; } }
function humOff() { try { if (FEEL.hum) FEEL.hum.stop(); } catch (er) { /* none */ } FEEL.hum = null; }
// B4.1: a change of step that is not a camera move is a cross-fade of 0.4 s from the last picture
function crossfade() { try { if (!canvas.width) return; renderer.setRenderTarget(null); renderer.render(s.scene, cam); const img = new Image(); img.className = 'xfade'; img.src = canvas.toDataURL('image/jpeg', 0.85); view.append(img);
  requestAnimationFrame(() => requestAnimationFrame(() => { img.style.transition = `opacity ${0.4 / SPEED}s ease`; img.style.opacity = '0'; })); setTimeout(() => img.remove(), 450 / SPEED + 200); } catch (er) { /* the step changes without the fade */ } }
// B4.2 and B4.3: the page is sky blue behind everything, and the first picture fades in from sky blue over 0.4 s
const fadeEl = document.createElement('div'); fadeEl.id = 'fadein'; document.body.append(fadeEl);
// B4.1: the band's words fade in and never flick
new MutationObserver(() => { for (const p of $('say').querySelectorAll('p')) if (!p.dataset.in) { p.dataset.in = 1; p.style.animationDuration = `${0.4 / SPEED}s`; p.classList.add('fin'); } }).observe($('say'), { childList: true });
// B2.4: a button that has just appeared pulses twice
new MutationObserver(() => { for (const b of $('tray').querySelectorAll('.btn.sun')) if (!b.dataset.in) { b.dataset.in = 1; b.classList.add('fresh'); } }).observe($('tray'), { childList: true, subtree: true });

// Make Way! (1): a pale line sweeps round the sky screen from the Sky Tower once in 4 seconds, and each craft brightens as it passes
const sweep = group(ov, TOWER[0], 16.4, TOWER[1]);
{ const n = 24, pos = [12, 0, 0], col = [1, 1, 1, 0.0], idx = []; for (let i = 0; i <= n; i++) { const a = -0.55 + 0.55 * i / n; pos.push(Math.cos(a) * 150, 0, Math.sin(a) * 150); col.push(1, 1, 1, 0.14 * (i / n) ** 2); if (i) idx.push(0, i, i + 1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 4)); geo.setIndex(idx);
  const fan = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); fan.renderOrder = 3; sweep.add(fan);
  const line = new THREE.Mesh(new THREE.PlaneGeometry(135, 0.7), new THREE.MeshBasicMaterial({ color: '#eaf6ff', transparent: true, opacity: 0.4, depthWrite: false, blending: THREE.AdditiveBlending })); line.rotation.x = -Math.PI / 2; line.position.x = 82.5; line.renderOrder = 3; sweep.add(line); }
// Make Way! (3): the emergency drone's blue light pulses on the roofs below it
// the warm light of the porch lamps on the Old Town green, which comes up only while the camera is down there, so that the man and the landing can be seen at dusk
const greenLamp = new THREE.PointLight('#ffc98a', 0, 30, 1.6); greenLamp.position.set(39, 7, 31); s.g.add(greenLamp);
const blueGlow = flatMesh(new THREE.CircleGeometry(6.5, 48), '#3f8cff', 0.3, { depthTest: false, add: true, order: 2 }); s.g.add(blueGlow);
const blueBeam = group(s.g, 0, 0, 0); for (const a of [0, Math.PI]) { const m = flatMesh(new THREE.CircleGeometry(24, 24, a, 0.75), '#5fa8ff', 0.42, { depthTest: false, add: true, order: 2 }); blueBeam.add(m); }
// Make Way! (4): on the hospital roof, the dusk sky of small lights moves behind the nurse
const skyLights = (() => { const n = 90, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), meta = []; const cols = [new THREE.Color('#ffffff'), new THREE.Color(COL), new THREE.Color('#ff5a5a'), new THREE.Color('#4fe3d0'), new THREE.Color('#ffe08a')];
  for (let i = 0; i < n; i++) { const r = 20 + Math.random() * 110, a = Math.random() * Math.PI * 2, h = 24 + Math.random() * 34, w = (0.04 + Math.random() * 0.08) * (Math.random() < 0.5 ? -1 : 1); meta.push({ r, a, h, w, tw: Math.random() * 6 }); const c = cols[i % cols.length].clone().multiplyScalar(1.6); col.set([c.r, c.g, c.b], i * 3); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 4.5, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 1, depthWrite: false, blending: THREE.AdditiveBlending })); pts.frustumCulled = false; s.g.add(pts);
  return { pts, meta, centre: [-160, -95] }; })();

// The director's answer of 6 December 2026: on the sky screen the street lamps are small warm points (their glow and their pools of light at a quarter),
// and the Sky Tower's turning beam is off. On the roof and on the green they are as the town draws them.
const LAMPS = { heads: [], pools: [], beam: [], lights: [] };
town.group.traverse((m) => { const ms = m.material ? [].concat(m.material) : [];
  for (const mt of ms) { if (mt.emissive && mt.defines && 'WINDIRECT' in mt.defines && !LAMPS.heads.some((h) => h[0] === mt)) LAMPS.heads.push([mt, mt.emissive.clone()]);
    if (mt.userData && mt.userData.pools && mt.userData.pools.uPoolCol && !LAMPS.pools.some((h) => h[0] === mt)) LAMPS.pools.push([mt, mt.userData.pools.uPoolCol.value.clone()]);
    if (m.geometry && m.geometry.type === 'ConeGeometry' && mt.blending === THREE.AdditiveBlending) LAMPS.beam.push(m); }
  if (m.isPointLight && m.color.getHexString() === 'ffcf9a') LAMPS.lights.push(m); });
let quiet = null;
function quietTown(on) { for (const b of LAMPS.beam) if (on) b.visible = false; else if (quiet) b.visible = true; if (quiet === on) return; quiet = on; const k = on ? 0.25 : 1;
  for (const l of LAMPS.lights) { if (on) { l.userData.full = l.intensity; l.intensity *= k; } else if (l.userData.full !== undefined) l.intensity = l.userData.full; }
  for (const [m, c] of LAMPS.heads) m.emissive.copy(c).multiplyScalar(k); for (const [m, c] of LAMPS.pools) m.userData.pools.uPoolCol.value.copy(c).multiplyScalar(on ? 0.1 : 1); }
function feelTick() {
  const t = fnow();
  if (!FEEL.shown) { FEEL.shown = true; requestAnimationFrame(() => { fadeEl.style.transition = `opacity ${0.4 / SPEED}s ease`; fadeEl.style.opacity = '0'; setTimeout(() => fadeEl.remove(), 400 / SPEED + 300); }); }
  for (const f of [...FEEL.fx]) { const k = Math.min(1, (t - f.t0) / f.dur); f.fn(k); if (k >= 1) { FEEL.fx.splice(FEEL.fx.indexOf(f), 1); f.res(); } }
  // B1.2 and B1.3: the camera drifts by half a degree over 9 seconds and back (not while a handle is held), and leans 6 per cent towards an important place
  if (!S.rising && !S.dive) { if (S.step !== 'roof') { skyFrame(); s.fov = SKY.fov; } const base = S.step === 'roof' ? ROOF : SKY, dragging = !!(drag.on || drag.carrying); if (!dragging) FEEL.drift = Math.sin(t * Math.PI * 2 / 18);
    const eye = [...base.eye], at = [...base.at], dist = Math.hypot(at[0] - eye[0], at[1] - eye[1], at[2] - eye[2]), off = dist * Math.tan(0.5 * Math.PI / 180) * FEEL.drift, top = base === SKY;
    // on the sky screen the camera slides instead of turning, so that the path keeps its place
    if (top) { eye[0] += off; at[0] += off; } else { at[0] += off; at[2] -= off * 0.4; }
    if (FEEL.lean && !dragging) { const q = t - FEEL.lean.t0, k = q < 0.4 ? ease(q / 0.4) : q < 1.2 ? 1 - ease((q - 0.4) / 0.8) : 0; if (q >= 1.2) FEEL.lean = null; const p = FEEL.lean ? FEEL.lean.p : eye; if (top) { const dx = (p[0] - eye[0]) * 0.06 * k, dz = (p[2] - eye[2]) * 0.06 * k; eye[0] += dx; at[0] += dx; eye[2] += dz; at[2] += dz; eye[1] += (p[1] - eye[1]) * 0.06 * k; } else for (let i = 0; i < 3; i++) { eye[i] += (p[i] - eye[i]) * 0.06 * k; at[i] += (p[i] - at[i]) * 0.06 * k; } }
    s.eye = eye; s.at = at; }
  // B2.1 and B2.2: swelling after a press, and lifting under the pointer
  const onSky = ov.visible && S.step !== 'roof', running = S.step === 'run' && S.running;
  E.body.scale.setScalar(swellOf(E.body)); if (S.step === 'roof' && !S.rising) { const want = hover && hover.mesh && hover.mesh.parent && Math.hypot(hover.mesh.position.x - PAD[0], hover.mesh.position.z - PAD[2]) < 1 ? 0.3 / 1.3 : 0; E.body.position.y = want; ringE.material.opacity = want ? 1 : 0.95; ringE.material.color.copy(brightC('#ffdf3d', want ? 1.7 : 1.3)); }
  sweep.visible = false;   // the director's answer of 6 December 2026: no sweeping wedges on the sky screen
  for (const [i, k] of crafts.entries()) { k.api.body.scale.setScalar(swellOf(k.api.body)); const hov = running && hover && k.hit === hover;
    if (hov) k.api.group.position.y += 0.3;
    const c = S.run && (S.step === 'run' || S.step === 'result') ? S.run.craft[i] : null, important = !onSky || matters(k, c);
    // "The whole sky": a craft that has come down settles with its lights at a slow pulse, so that the town falls still
    const settled = k.dimmed, pulse = 0.22 + 0.16 * (0.5 + 0.5 * Math.sin(t * 1.6 + i * 0.7));
    glowTo(k, (settled ? pulse : important ? 1 : 0.5) * (hov ? 1.4 : 1)); bodyTo(k, settled ? 0.7 : important ? 1 : 0.5); }
  for (const h of handles) { const hov = S.step === 'path' && (drag.on === h || (hover === null && false)); h.g.scale.setScalar(swellOf(h.g) * (drag.on === h ? 1.12 : 1)); h.g.rotation.z = h.lean || 0; h.shadow.visible = drag.on === h && drag.moved; void hov;
    const show = S.step === 'path' && ((drag.on === h && drag.moved) || drag.carrying); h.places.forEach((m, j) => { const p = MD.at(0.5, h.sg * HANDLE(MD.PATHS[j])); m.position.set(p[0], 17.0, p[1]); m.material.opacity = show ? 0.45 + 0.25 * Math.sin(t * 6 + j) : 0; m.visible = show; }); }
  // Make Way! (3) and (4)
  blueGlow.visible = onSky && !S.dive && E.y > 17.3 && (S.step === 'run' || S.step === 'path'); greenLamp.intensity += ((S.dive ? 70 : 0) - greenLamp.intensity) * 0.25; blueBeam.visible = false; if (blueBeam.visible) { blueBeam.position.set(E.x, groundAt(E.x, E.z) + 0.6, E.z); blueBeam.rotation.y = -t * Math.PI * 2 * 0.7; }
  if (blueGlow.visible) { blueGlow.position.set(E.x, groundAt(E.x, E.z) + 0.5, E.z); blueGlow.material.opacity = 0.14 + 0.14 * (0.5 + 0.5 * Math.sin(t * 6.5)); const sc = 1 + 0.08 * Math.sin(t * 6.5); blueGlow.scale.set(sc, sc, 1); }
  quietTown(onSky && !S.dive);
  const pathNow = (S.step === 'result' || S.step === 'end') && S.tries[S.shown] ? S.tries[S.shown].path : S.path; wholeEdge.hidden = !(onSky && !S.dive && !S.rising && pathNow === 'whole');
  const L = skyLights; L.pts.visible = S.step === 'roof' || S.rising; if (L.pts.visible) { const pos = L.pts.geometry.attributes.position; L.meta.forEach((m, i) => { const a = m.a + m.w * t; pos.setXYZ(i, L.centre[0] + Math.cos(a) * m.r, m.h + Math.sin(t * 0.7 + m.tw) * 1.5, L.centre[1] + Math.sin(a) * m.r); }); pos.needsUpdate = true; L.pts.material.opacity = S.rising ? Math.max(0, 1 - (t - (FEEL.riseAt ?? t)) / 1.2) : 1; }
}

// ---- opening ------------------------------------------------------------------------------------------------------------------------------------
setScene(s); start(); drawPath('none');
const AT = QS.get('at'), TRIED = (QS.get('tried') || '').split(',').filter((p) => MD.PATHS.includes(p));
function preRun(path, hand) { const r = MD.simulate(path, rec.rules, hand ? [{ id: 'taxi7', afterWarn: 1.5 }] : [], DT, groundAt, MD.meetTimes(rec.rules)); S.runs++; return { path, R: r.run, result: r.run.result(), snapshot: snap(r.run) }; }
if (AT === 'path' || AT === 'run' || AT === 'result' || AT === 'end' || TRIED.length) {
  skyView(); counts.firstAction = +(performance.now() / 1000).toFixed(1);
  if (AT === 'path') stepPath(false);
  else if (AT === 'run') { stepPath(false); if (MD.PATHS.includes(QS.get('path'))) choose(QS.get('path'), false); send(); }   // for the fit check of the band during a flight
  else { for (const p of TRIED) S.tries.push(preRun(p, true)); if (AT === 'result' || AT === 'end' || !TRIED.length) { const p = MD.PATHS.includes(QS.get('path')) ? QS.get('path') : 'wide'; S.tries.push(preRun(p, QS.get('hand') === '1')); } S.shown = S.tries.length - 1; showResult(); if (AT === 'end') keep(); }   // at=end: for the pictures of each closing
} else stepRoof();

// ---- what can be pressed (the click revision, CLICKABLE-AND-CLUTTER.md, 7 December 2026) ----------------------------------------------------------
// the emergency drone on the roof has a lure with a beam; during a flight every craft that can still be asked to give way has a quiet lure that follows
// it; while the path is chosen, its two handles have lures. The width that is chosen now is not pressable. The send button is the next press: the four
// widths are equal choices, so none of them is pushed forward
autoLures(s, { beam: (p) => (p.mesh.geometry.parameters.width > 10 ? 0 : 3), r: (p) => (p.mesh.geometry.parameters.width > 10 ? 4.2 : 4), small: (p) => p.mesh.geometry.parameters.width > 10 });
for (const h of handles) lure(h.g, { r: 5.6, beam: 0, can: () => S.step === 'path' && h.g.visible && !drag.on });
glass(DISCOVERIES, { slip: 'top' });
skyPress({ title: 'Make Way!', press: '.trybtn, .pg', next: '.btn.big, .rbtns .btn.sun', kitNext: false, off: (el) => el.classList.contains('on') && (el.closest('.marks') || el.classList.contains('trybtn')) });
