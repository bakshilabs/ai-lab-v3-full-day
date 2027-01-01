// The place of Container Sort (BRIEF.md "Place, time and light", "The two cameras", "The tools", "The test"): the quay apron at the turntable at
// 09:40, low at a child's height, with the box on the turntable, Tally at the left, Finn at his stamp desk at the right, the five yard tracks that
// fan out behind to the five rows, and the gate view for the test. Everything that is a box, an agent, a person, an animal, a lorry, a boat, the
// tube or a sound is the shared port's (../../port/). This file places and moves them, and adds the level's own furniture: the lane signs on their
// posts, the coloured edges of the tracks, the arrow of light, the stamp desk and the small tube station on a post. What happens to each box at
// the gate comes from port/sim.js sort(), never from here.
import { THREE, mat, box, cyl, ball, group, canvasTex } from '../../port/mats.js';
import { portScene, portCamera, buildPort } from '../../port/port.js';
import { makeBursts } from '../../../engage/burst.js';
import { land } from '../../../engage/carry.js';
import { jolt } from '../../../engage/breath.js';
import { unitFor } from '../../../engage/base.js';
import { PLACES, TURNTABLE, CRANE_PLACES, BERTHS, QUAY_EDGE, SHIPS, BOX } from '../../port/layout.js';
import { agent } from '../../port/agents.js';
import { person, gull, crab, seal, cat } from '../../port/folk.js';
import { container, ship, lorry, carrier, wagon, hospitalBoat, insideTex } from '../../port/boxes.js';
import { canister } from '../../port/tube.js';
import { sound } from '../../port/port-sound.js';
import { tw, wait, ease, glide, view, cam } from '../../../level-kit/stage.js';
import { SORT } from '../../port/sim.js';
import { LANE, ROWS_ON_SCREEN } from './pics.js';

export const HOUR = 9 + 40 / 60;
const TX = TURNTABLE.x, TZ = TURNTABLE.z;
// the turntable view: low, two steps from the turntable, looking north over it to the five tracks (the port's own postcard for this level, a
// little higher, so that the glass tube that runs across the apron in front of the turntable lies under the frame of levers)
export const TURN_CAM = { eye: [TX - 0.6, 3.0, 16.3], at: [TX - 0.4, 0.85, 7.0], fov: 50 };
// the gate view: beside Rumble's gatehouse, looking south down the yard, with the rows behind and the lorries stopping one at a time in front
export const GATE_CAM = { eye: [6.2, 2.7, -27.6], at: [-2.2, 1.0, -13.0], fov: 52 };
// the result at the gate (PROUD-PLAN item 7). Views from the east and from inside the apron were tried (pictures/r1/i7): the yard's stacks stand
// in front of every box there, so the result keeps the gate view and changes what stands in it
export const RESULT_CAM = { eye: [6.2, 2.7, -27.6], at: [-2.2, 1.0, -13.0], fov: 52 };
// the rows: where each track goes (port.js draws the rails the same way), and where a box stands in each row in the gate view
const TRACK_TO = { cold: [PLACES.coldRow.x, PLACES.coldRow.z], safe: [PLACES.safeBay.x, PLACES.safeBay.z], fast: [PLACES.fastLane.x, PLACES.fastLane.z], ship: [PLACES.shipRow.x, PLACES.shipRow.z], long: [PLACES.longStay.x - 6, PLACES.longStay.z + 6] };
export const TRACK = {}; for (const [r, [x, z]] of Object.entries(TRACK_TO)) { const d = new THREE.Vector2(x - TX, z - TZ), len = Math.min(d.length(), 9); d.normalize(); TRACK[r] = { u: [d.x, d.y], len, ang: Math.atan2(d.x, d.y) }; }
// the lane signs stand on tall posts beside their tracks, high enough to be seen over the box; their places were set by looking at the picture
const SIGN_AT = { cold: { s: 6.2, side: -1.5, h: 3.9 }, fast: { s: 6.2, side: -1.5, h: 3.5 }, long: { s: 7.4, side: -1.4, h: 3.0 }, safe: { s: 4.5, side: 4.6, h: 2.3 }, ship: { s: 5.4, side: 3.4, h: 2.6 } };

export function makeWorld({ flag = 'stripes' } = {}) {
  const s = portScene(HOUR, { half: 34, centre: [TX + 4, 0, TZ - 6] });
  portCamera(s, { eye: [...TURN_CAM.eye], at: [...TURN_CAM.at], fov: TURN_CAM.fov, near: 0.05 });
  const port = buildPort(s, { hour: HOUR, flag, near: [TX, TZ - 2], lorries: 2, puddles: true, cranes: { A: CRANE_PLACES.W1.x, B: CRANE_PLACES.M1.x, C: CRANE_PLACES.E2.x } });
  for (const l of port.lorryLine) l.position.z -= 10;   // the waiting lorries stand 10 units further north, so that their wheels leave the gate's right corner (PROUD-PLAN round 2 item 7)
  port.setClock(9, 40); port.board.set([]);
  const cast = [], extra = [], tide = port.tide();
  const faceTo = (o, x, z, add = 0) => { o.rotation.y = Math.atan2(x - o.position.x, z - o.position.z) + add; return o; };
  const faceCam = (o, add = 0) => faceTo(o, TURN_CAM.eye[0], TURN_CAM.eye[2], add);

  // ---- Sea Otter behind the camera's left shoulder and Puffin at the East berth, Tally, its carrier, Finn and his desk ----------------------
  const otter = ship(s.g, 'seaOtter', { at: [BERTHS.West.x, QUAY_EDGE + SHIPS.seaOtter.w / 2 + 0.7], water: tide, boxes: ['teal', 'coral', 'white', 'blue', 'green', 'rust', 'violet', 'white', 'coral', 'teal'] }); cast.push(otter);
  const puffin = ship(s.g, 'puffin', { at: [BERTHS.East.x, QUAY_EDGE + SHIPS.puffin.w / 2 + 0.7], water: tide, boxes: ['blue', 'green', 'coral', 'teal'] }); cast.push(puffin);
  const car = carrier(s.g, { at: [TX - 4.7, 0, TZ - 4.2], turn: 0.25 }); cast.push(car);
  const tally = agent(s.g, 'tally', { at: [TX - 3.6, 0, TZ + 2.2], flag, mood: 'happy' }); faceCam(tally, 0.12); cast.push(tally);
  const desk = group(s.g, TX + 3.9, 0, TZ + 2.4); faceCam(desk, -0.35); desk.name = "Finn's stamp desk";
  box(desk, 0, 0, 0, 1.5, 0.82, 0.8, mat('#9a7048', { tex: 'planks', bump: 1 })); box(desk, 0, 0.82, 0, 1.62, 0.07, 0.9, mat('#7a5638', { rough: 0.7 }));
  const ink = box(desk, 0.48, 0.89, 0.08, 0.36, 0.04, 0.26, mat('#5b3f9a', { rough: 0.35 }));
  const finn = person(s.g, 'finn', { at: [TX + 2.75, 0, TZ + 3.0], pose: 'stand', mood: 'smile' }); faceCam(finn, -0.55); cast.push(finn);
  // gulls on the bollards, Chip on the apron, a crab, Salty in the harbour behind the camera's left shoulder, Anchor by the tower
  const birds = [[TX - 7.6, 0.1, TZ + 2.4, 'Chip'], [TX + 7.5, 7.5, TZ - 6]].map(([x, y, z, nm], i) => gull(s.g, { at: [x, y, z], turn: 1.2 + i, fly: i === 1, name: nm }));
  const crabby = crab(s.g, { at: [TX + 1.3, 0.02, TZ + 4.6] }); const salty = seal(s.g, { at: [TX - 6, tide, 22.5] });
  cast.push(...birds, crabby, salty);

  // ---- the turntable: the deck turns with the box; the box is the shared port's container ----------------------------------------------
  const TT = port.turntable, deck = TT.deck;
  let turn = Math.PI, onTable = null;
  const setTurn = (a) => { turn = a; deck.rotation.y = a; if (onTable) onTable.rotation.y = a; };
  const getTurn = () => turn;
  // every box of the level, made once, with its own markings (the port's container, with the two things the brief asks that the port does not
  // draw: a second diamond on one end of a box to keep apart, and the word "Hospital" beside the blue cross)
  const BX = {};
  const ids = [...SORT.order, '03'];
  for (const id of ids) { const b = SORT.boxes[id];
    const g = container(s.g, { colour: b.colour, number: String(id), fridge: !!b.fridge, frost: !!b.frost, apart: !!b.diamond, cross: !!b.cross, sticker: !!b.sticker, at: [0, -60, 0] });
    g.userData.id = String(id); g.visible = false; BX[id] = g;
    if (b.diamond) { const t = insideTex('diamond'); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(-BOX.l / 2 - 0.02, BOX.h * 0.55, 0); m.rotation.y = -Math.PI / 2; g.body.add(m); }
    if (b.cross) { const t = canvasTex(256, 96, (x, w, h) => { x.fillStyle = '#f7f4ee'; x.fillRect(0, 0, w, h); x.fillStyle = '#2f6fd0'; x.font = '900 58px Bricolage Grotesque, Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Hospital', w / 2, h / 2 + 3); }, { clamp: true });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.56), new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(BOX.l * 0.12, BOX.h * 0.55, BOX.w / 2 + 0.02); g.body.add(m); }
    /* the plug lamp on the fridge unit: lit while the box is cold, dark when it went warm (PROUD-PLAN item 7) */
    if (b.fridge) { const lm = new THREE.MeshStandardMaterial({ color: '#7be08a', emissive: '#3fdc5a', emissiveIntensity: 1.6, roughness: 0.3 }); const l = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), lm); l.position.set(-BOX.l / 2 - 0.2, BOX.h * 0.82, -0.6); g.body.add(l);
      g.plugLamp = (on) => { lm.color.set(on ? '#7be08a' : '#30343a'); lm.emissiveIntensity = on ? 1.6 : 0; }; } }
  const deckY = 0.26, bursts = makeBursts(THREE, s.scene, { max: 40 }); extra.push((t, dt) => bursts.tick(dt));
  function putOnTable(id, a = Math.PI) { if (onTable && onTable !== BX[id]) onTable.visible = false; const b = BX[id]; onTable = b; b.visible = true; b.position.set(TX, deckY, TZ); setTurn(a); return b; }
  // a box rolls on to the turntable from the pads at the right, in 0.8 seconds
  async function rollOn(id, sec = 0.8) { const b = putOnTable(id); const x0 = TX + 9; b.position.x = x0; await tw(sec, (k) => { b.position.x = x0 + (TX - x0) * ease(k); }); b.position.x = TX; sound('bong', { pitch: SORT.boxes[id].colour, gain: 0.45 }); }
  // a box goes down a track on a small flat wagon in 3 seconds; then it is in its row
  const wag = wagon(s.g, { at: [TX, 0, TZ] }); wag.visible = false;
  async function sendDown(row, sec = 3) { const b = onTable; if (!b) return; onTable = null; const T = TRACK[row], u = T.u, d0 = 0, d1 = 3.2 + T.len + 1.5;
    wag.visible = true; wag.rotation.y = T.ang + Math.PI / 2; 
    // SP-1 (docs/redesign/engagement/BUILD-PLAN.md): sparks at the points, the box is lifted and lands on its wagon, and the picture jolts by two pixels
    { const at = new THREE.Vector3(TX + 0.3, 0.55, TZ + 2.1); bursts.burst('sparks', at, { size: 's', unit: unitFor(cam, at, view) }); }
    const r0 = b.rotation.y, half = Math.round((r0 - T.ang - Math.PI / 2) / (2 * Math.PI)) * 2 * Math.PI, r1 = T.ang + Math.PI / 2 + half; await tw(0.2, (k) => { b.position.y = deckY + (0.95 - deckY) * ease(k); b.rotation.y = r0 + (r1 - r0) * ease(k); });
    await land(THREE, b, { weight: 'heavy', material: 'metal', at: [TX, 0.6, TZ], burst: () => jolt(cam, { strength: 2 }) });
    await tw(sec, (k) => { const d = d0 + (d1 - d0) * ease(k); wag.position.set(TX + u[0] * d, 0, TZ + u[1] * d); b.position.set(TX + u[0] * d, 0.6, TZ + u[1] * d); });
    b.visible = false; wag.visible = false; }

  // ---- the five tracks: a coloured edge along each, a white arrow of light for Tally's proposal, and a lane sign on a post ---------------
  const trackParts = {};
  for (const r of Object.keys(TRACK)) { const T = TRACK[r], u = T.u, g = group(s.g, 0, 0, 0);
    const edgeM = new THREE.MeshStandardMaterial({ color: LANE[r].colour, emissive: LANE[r].colour, emissiveIntensity: 0.35, roughness: 0.5 });
    const len = T.len, mid = 3.2 + len / 2; const e = box(g, 0, 0.06, 0, 0.2, 0.05, len, edgeM, { cast: false }); e.position.set(TX + u[0] * mid + u[1] * 1.0, 0.07, TZ + u[1] * mid - u[0] * 1.0); e.rotation.y = T.ang;
    const e2 = box(g, 0, 0.06, 0, 0.2, 0.05, len, edgeM, { cast: false }); e2.position.set(TX + u[0] * mid - u[1] * 1.0, 0.07, TZ + u[1] * mid + u[0] * 1.0); e2.rotation.y = T.ang;
    // the arrow of light: a flat white arrow lying on the rails, which slides gently along the track while it shows
    const sh = new THREE.Shape(); sh.moveTo(-0.45, 0); sh.lineTo(0.45, 0); sh.lineTo(0.45, 1.6); sh.lineTo(0.95, 1.6); sh.lineTo(0, 2.7); sh.lineTo(-0.95, 1.6); sh.lineTo(-0.45, 1.6); sh.closePath();
    const arM = new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 1.6, transparent: true, opacity: 0.85, depthWrite: false }); const ar = new THREE.Mesh(new THREE.ShapeGeometry(sh), arM);
    ar.rotation.x = -Math.PI / 2; const arG = group(s.g, 0, 0.1, 0); arG.add(ar); arG.rotation.y = T.ang; ar.rotation.z = Math.PI; arG.visible = false;
    // the lane sign: a painted enamel board with the row's picture and name, on a tall iron post
    const A = SIGN_AT[r], sx = TX + u[0] * A.s + u[1] * A.side, sz = TZ + u[1] * A.s - u[0] * A.side;
    const post = group(s.g, sx, 0, sz); cyl(post, 0, 0, 0, 0.08, A.h, mat('#3a3f48', { rough: 0.45, metal: 0.5 })); box(post, 0, 0, 0, 0.4, 0.06, 0.4, mat('#3a3f48', { rough: 0.5 }));
    const tex = canvasTex(512, 200, (x, w, h) => { LANE[r].paint(x, w, h); }, { clamp: true }); if (tex.image) tex.image.__tex = tex;
    const signM = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45, emissive: '#ffffff', emissiveIntensity: 0, emissiveMap: tex });
    const board = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.9, 0.08), [mat('#2b3a55'), mat('#2b3a55'), mat('#2b3a55'), mat('#2b3a55'), signM, mat('#2b3a55')]); board.position.set(0, A.h + 0.35, 0); board.castShadow = true; post.add(board);
    faceTo(post, TURN_CAM.eye[0], TURN_CAM.eye[2]); post.name = `lane sign ${r}`; post.userData.kind = 'sign';
    trackParts[r] = { edgeM, arrow: arG, arM, post, board, signM, sx, sz, top: A.h + 0.8 }; }
  let lit = null, hoverRow = null;
  function propose(r) { lit = r; for (const [k, P] of Object.entries(trackParts)) { P.arrow.visible = k === r; P.signM.emissiveIntensity = k === r ? 0.45 : 0; } }
  function hover(r) { hoverRow = r; for (const [k, P] of Object.entries(trackParts)) { const on = k === r; P.edgeM.color.set(on ? '#ffffff' : LANE[k].colour); P.edgeM.emissive.set(on ? '#ffffff' : LANE[k].colour); P.edgeM.emissiveIntensity = on ? 1.6 : 0.35; } }
  extra.push((t) => { if (!lit) return; const P = trackParts[lit], T = TRACK[lit], u = T.u, d = 3.6 + ((t * 1.6) % Math.max(1, T.len - 2.4)); P.arrow.position.set(TX + u[0] * d, 0.1, TZ + u[1] * d); P.arM.opacity = 0.65 + 0.25 * Math.sin(t * 4); });

  // ---- the small tube station on a post at the right edge, beside the tube's leg that turns north to Tally's hut ----------------------------
  const stationAt = [-5.95, 0, 7.4];
  const station = group(s.g, ...stationAt); faceCam(station); station.name = 'tube station'; station.userData.kind = 'canister';
  const BRASS = mat('#c99a48', { rough: 0.26, metal: 0.92 }), IRON = mat('#3a3f48', { rough: 0.5, metal: 0.4, tex: 'iron', bump: 0.3 });
  box(station, 0, 0, 0, 0.45, 1.55, 0.45, IRON); box(station, 0, 1.55, 0, 0.66, 0.46, 0.6, BRASS); const lid = group(station, 0, 2.01, -0.3); box(lid, 0, 0, 0.3, 0.68, 0.05, 0.62, BRASS);
  const stLamp = ball(station, 0.34, 1.86, 0.31, 0.06, new THREE.MeshStandardMaterial({ color: '#d8f0ff', emissive: '#7fd0ff', emissiveIntensity: 0.3 }), { cast: false });
  // the fraction of the tube's main route next to the station, and Beacon's at the mast
  const fracNear = (x, z) => { const path = port.tube.routes.main; let best = 0, bd = Infinity; for (let i = 0; i <= 400; i++) { const p = path.getPointAt(i / 400); const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; best = i / 400; } } return best; };
  const fSt = fracNear(-5.4, 7.4), fBeacon = 0;
  // "Ask the ship": a canister whistles to Beacon and one comes back, 3 seconds in all; the station's lid opens and its lamp glows
  async function askShip(sec = 3) { sound('tubeOut', { gain: 0.6 }); lid.rotation.x = -1.2; await port.tube.send('main', { from: fSt, to: Math.max(fBeacon, fSt - 0.42), sec: sec * 0.45 }); lid.rotation.x = 0;
    await port.tube.send('main', { from: Math.max(fBeacon, fSt - 0.42), to: fSt, sec: sec * 0.5, ask: true }); sound('tubeIn', { gain: 0.6 }); lid.rotation.x = -1.2; stLamp.material.emissiveIntensity = 2.6; await wait(0.12); lid.rotation.x = 0; }
  const stationLamp = (k) => { stLamp.material.emissiveIntensity = 0.3 + 2.3 * k; };

  // ---- the gate view: Rumble at its gatehouse, Priya, Marla and Jonah, the lorry at the barrier, Asha far away at the River Steps -------------
  const G = port.gate;
  const rumble = agent(s.g, 'rumble', { at: [2.2, 0, -23.6], flag, mood: 'happy' }); faceTo(rumble, GATE_CAM.eye[0], GATE_CAM.eye[2], 0.5); cast.push(rumble);
  const marla = person(s.g, 'marla', { at: [3.75, 0, -24.3], pose: 'stand', mood: 'smile' }); faceTo(marla, GATE_CAM.eye[0], GATE_CAM.eye[2], -0.6); cast.push(marla);
  const priya = person(s.g, 'priya', { at: [1.05, 0, -22.2], pose: 'stand', mood: 'smile' }); faceTo(priya, GATE_CAM.eye[0], GATE_CAM.eye[2], 0.4); cast.push(priya);
  const jonah = person(s.g, 'jonah', { at: [-5.5, 0, -11.5], pose: 'stand', mood: 'smile' }); faceTo(jonah, GATE_CAM.eye[0], GATE_CAM.eye[2]); jonah.visible = false; cast.push(jonah);
  const asha = person(s.g, 'asha', { at: [PLACES.riverSteps.x + 1.5, 0, PLACES.riverSteps.z], pose: 'stand', mood: 'smile' }); faceTo(asha, PLACES.riverSteps.x + 8, PLACES.riverSteps.z); cast.push(asha);
  const hboat = hospitalBoat(s.g, { at: [PLACES.riverSteps.x - 2.4, PLACES.riverSteps.z + 0.5], water: tide }); hboat.rotation.y = Math.PI / 2; cast.push(hboat);
  // the lorry at the barrier (the one in front), and the stop line where a lorry waits for its box
  const STOP = [-3.0, 0, -18.4];
  const lor = lorry(s.g, { at: [...STOP], turn: Math.PI / 2, colour: '#1f7f86' }); lor.visible = false; cast.push(lor);
  const van = lorry(s.g, { at: [...STOP], turn: Math.PI / 2, colour: '#2c5aa8', van: true }); van.visible = false; cast.push(van);
  // where each box of the result stands when it did not go on in good order: in a line on the apron of the gate, in front of the camera
  const GATE_SPOT = (i, n = 4) => { const m = Math.min(4, n - Math.floor(i / 4) * 4), o = ((i % 4) - (m - 1) / 2) * 3.4, row = Math.floor(i / 4) * 7.5; return [-6.0 + 0.866 * o - 0.5 * row, 0, -21.5 + 0.5 * o + 0.866 * row]; };

  // ---- the tick ---------------------------------------------------------------------------------------------------------------------------
  s.tick = (t, dt) => { port.tick(t, dt); for (const o of cast) o.tick && o.tick(t, dt); for (const b of Object.values(BX)) if (b.visible && b.tick) b.tick(t, dt); for (const f of extra) f(t, dt); if (s.sky) s.sky.tick(t, cam.position); };

  // ---- screen helpers -------------------------------------------------------------------------------------------------------------------
  const v3 = new THREE.Vector3(), box3 = new THREE.Box3();
  const toView = (p) => { v3.set(p[0], p[1], p[2]).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight]; };
  const rectOf = (o) => { box3.setFromObject(o); const xs = [], ys = []; for (const x of [box3.min.x, box3.max.x]) for (const y of [box3.min.y, box3.max.y]) for (const z of [box3.min.z, box3.max.z]) { const [a, b] = toView([x, y, z]); xs.push(a); ys.push(b); } return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; };
  const headOf = (o) => { box3.setFromObject(o); return toView([o.position.x, box3.max.y, o.position.z]); };
  const signXY = (r) => { const P = trackParts[r]; return toView([P.sx, P.top - 0.4, P.sz]); };
  const signRect = (r) => rectOf(trackParts[r].board);
  // which face of the box on the turntable faces the camera now: 'side' (+z, the marked long side), 'back' (-z), 'fridge' (-x end), 'doors' (+x end)
  function facing() { if (!onTable) return null; const a = turn, dirs = { side: [Math.sin(a), Math.cos(a)], back: [-Math.sin(a), -Math.cos(a)], fridge: [-Math.cos(a), Math.sin(a)], doors: [Math.cos(a), -Math.sin(a)] };
    const cx = cam.position.x - TX, cz = cam.position.z - TZ, L = Math.hypot(cx, cz); let best = null, bd = -2; for (const [k, d] of Object.entries(dirs)) { const dot = (d[0] * cx + d[1] * cz) / L; if (dot > bd) { bd = dot; best = k; } } return { face: best, dot: bd }; }

  // ---- the test at the gate (BRIEF.md step 8): one short scene for each box, in the order of its time ----------------------------------------
  // drips of pale water under a spoiled cold box
  const DRIP = new THREE.MeshStandardMaterial({ color: '#dff2ff', emissive: '#9fd4ff', emissiveIntensity: 0.4, transparent: true, opacity: 0.85, roughness: 0.1 });
  const drips = []; for (let i = 0; i < 14; i++) { const d = ball(s.g, 0, -50, 0, 0.07, DRIP, { cast: false, sy: 1.6 }); drips.push(d); }
  let dripOn = null; extra.push((t, dt) => { drips.forEach((d, i) => { if (!dripOn) { d.visible = false; return; } d.visible = true; const ph = (t * 0.9 + i / drips.length) % 1; d.position.set(dripOn[0] + ((i * 37) % 11) / 11 * 4.4 - 2.2, dripOn[1] - ph * dripOn[1], dripOn[2] + ((i * 17) % 7) / 7 * 1.8 - 0.9); }); });
  const puddle = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshStandardMaterial({ color: '#bfe2f7', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.6, depthWrite: false })); puddle.rotation.x = -Math.PI / 2; puddle.visible = false; s.g.add(puddle);
  const EXIT = [-3.0, 0, -31.5], PARK = [7.5, 0, -21.0];
  const lorryAt = (L, p, turn = Math.PI) => { L.visible = true; L.position.set(...p); L.rotation.y = turn; };
  // the box rides on the lorry's bed
  const onBed = (b, L) => { b.visible = true; b.rotation.set(0, L.rotation.y, 0); const off = new THREE.Vector3(-1.0, 0.9, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), L.rotation.y); b.position.set(L.position.x + off.x, 0.9, L.position.z + off.z); };
  const follow = (b, L) => () => onBed(b, L);
  async function drive(L, from, to, sec, b) { await tw(sec, (k) => { const e = ease(k); L.position.set(from[0] + (to[0] - from[0]) * e, 0, from[2] + (to[2] - from[2]) * e); if (b) onBed(b, L); }); }
  function gateHome() { placePeople(PEOPLE_HOME, GATE_CAM); for (const b of Object.values(BX)) if (b.plugLamp) b.plugLamp(true); lor.visible = false; van.visible = false; if (van.doors) van.doors(0); G.lift(0); dripOn = null; puddle.visible = false; jonah.visible = false; for (const b of Object.values(BX)) b.visible = false;
    priya.face && priya.face('smile'); priya.pose('stand'); marla.pose('stand'); marla.face && marla.face('smile'); rumble.ask(false); rumble.face('happy'); }
  // a box in good order: its lorry is loaded at the barrier and drives out through the gate
  async function goodLorry(id, sec) { const b = BX[id]; lorryAt(lor, STOP); onBed(b, lor); sound('bong', { pitch: SORT.boxes[id].colour, gain: 0.35 }); G.lift(1); await drive(lor, STOP, EXIT, sec, b); b.visible = false; lor.visible = false; G.lift(0); }
  // a cold box that went warm: the doors are opened, pale water drips, Priya holds her nose and shakes her head
  async function spoiled(id, sec) { const b = BX[id], L = SORT.boxes[id].fridge && id !== '03' ? van : van; lorryAt(L, STOP); if (L.doors) L.doors(0);
    b.visible = true; b.rotation.set(0, Math.PI, 0); b.position.set(STOP[0], 0, STOP[2] + 4.3); await tw(sec * 0.25, (k) => { if (L.doors) L.doors(k); });
    dripOn = [STOP[0], 0.9, STOP[2] + 4.3]; puddle.visible = true; puddle.position.set(STOP[0], 0.06, STOP[2] + 4.3); puddle.scale.setScalar(0.4);
    priya.face && priya.face('wince'); priya.pose('cover'); sound('plop', { gain: 0.5 }); sound('bonk', { gain: 0.5 });
    const head = priya.joints && priya.joints.head; await tw(sec * 0.6, (k) => { puddle.scale.setScalar(0.4 + k * 1.6); if (head) head.rotation.y = Math.sin(k * Math.PI * 4) * 0.35; }); if (head) head.rotation.y = 0;
    await wait(sec * 0.15); dripOn = null; priya.pose('stand'); if (L.doors) L.doors(0); L.visible = false; }
  // a box to keep apart that stood among the others: Jonah finds it, holds up a hand, and it is carried away to the Safe Bay
  async function unsafeRow(id, sec) { const b = BX[id]; b.visible = true; b.rotation.set(0, 0, 0); const P0 = [-6.5, 0, -8.5]; b.position.set(...P0); jonah.visible = true; jonah.position.set(-3.8, 0, -10.2); faceTo(jonah, GATE_CAM.eye[0], GATE_CAM.eye[2]); jonah.pose('wave');
    sound('hm', { gain: 0.5 }); await wait(sec * 0.45); jonah.pose('point'); await tw(sec * 0.5, (k) => { b.position.set(P0[0] + 9 * ease(k), 0, P0[2] - 1.5 * ease(k)); }); jonah.pose('stand'); }
  // a box to keep apart whose slip did not say so: Marla stops the lorry at the barrier and the box is lifted off again
  async function unsafeSlip(id, sec) { const b = BX[id]; lorryAt(lor, [STOP[0], 0, STOP[2] + 5]); onBed(b, lor); await drive(lor, [STOP[0], 0, STOP[2] + 5], STOP, sec * 0.3, b);
    marla.pose('hips'); marla.face && marla.face('o'); sound('hm', { gain: 0.6 }); rumble.ask(true); rumble.face('wonder');
    await wait(sec * 0.2); const p0 = b.position.clone(); await tw(sec * 0.4, (k) => { b.position.set(p0.x + 2.6 * k, p0.y + Math.sin(k * Math.PI) * 2.2 - p0.y * k, p0.z); }); sound('bonk', { gain: 0.5 });
    await wait(sec * 0.1); lor.visible = false; marla.pose('stand'); marla.face && marla.face('smile'); rumble.ask(false); rumble.face('happy'); }
  // a late box: the lorry waits at the barrier with the clock running past its time, and leaves without it
  async function lateLorry(id, sec) { const b = BX[id]; lorryAt(lor, STOP); b.visible = true; b.rotation.set(0, 0, 0); b.position.set(-8.0, 0, -12.5);
    priya.pose('hips'); await wait(sec * 0.6); G.lift(1); sound('horn', { gain: 0.4 }); await drive(lor, STOP, EXIT, sec * 0.4); lor.visible = false; G.lift(0); priya.pose('stand'); }
  // a muddle: a lorry of the wrong kind drives into the lorry park, turns round and drives out again
  async function muddle(id, sec) { const b = BX[id]; b.visible = true; b.rotation.set(0, 0, 0); b.position.set(-8.0, 0, -12.5); const L = van; L.visible = true; if (L.doors) L.doors(0);
    const A = [PARK[0], 0, PARK[2] - 6]; L.rotation.y = 0; L.position.set(...A); await tw(sec * 0.3, (k) => { L.position.z = A[2] + 6 * ease(k); }); sound('horn', { gain: 0.3 });
    await tw(sec * 0.35, (k) => { L.rotation.y = Math.PI * ease(k); }); await tw(sec * 0.35, (k) => { L.position.z = PARK[2] - 6 * ease(k); }); L.visible = false; }
  // where the boxes that did not go on in good order stand for the result
  /* PROUD-PLAN item 7: the result is seen from RESULT_CAM. The boxes stand clear at the left, turned so that their doors and numbers face the
     camera, or, for a cold box that went warm, its fridge end with the plug lamp dark and a drip under it; the lorry at the barrier carries a box
     that went on in good order; the people stand whole by the barrier. gateHome() puts everyone back for the test. */
  const PEOPLE_HOME = { rumble: [2.2, 0, -23.6], marla: [3.75, 0, -24.3], priya: [1.05, 0, -22.2] }, PEOPLE_RESULT = { rumble: [2.2, 0, -23.6], marla: [3.0, 0, -22.6], priya: [1.05, 0, -22.2] };
  const PEOPLE_TURN = { rumble: 0.5, marla: -0.6, priya: 0.4 }, PEOPLE = { rumble, marla, priya };
  function placePeople(at, C) { for (const [k, o] of Object.entries(PEOPLE)) { o.position.set(...at[k]); faceTo(o, C.eye[0], C.eye[2], PEOPLE_TURN[k]); } }
  function standForResult(list, good = []) { gateHome(); placePeople(PEOPLE_RESULT, RESULT_CAM); const C = RESULT_CAM;
    list.forEach((id, i) => { const b = BX[id], [x, , z] = GATE_SPOT(i, list.length), c = Math.atan2(C.eye[2] - z, C.eye[0] - x), warm = !!(b.plugLamp && SORT.boxes[id].fridge && spoiledIds.has(id));
      b.visible = true; b.rotation.set(0, warm ? 3 * Math.PI / 4 - c : -c + Math.PI / 4, 0); b.position.set(x, 0, z);
      if (b.plugLamp) b.plugLamp(!warm);
      if (warm) { dripOn = [x, 0.9, z]; puddle.visible = true; puddle.position.set(x, 0.06, z); puddle.scale.setScalar(1.6); } });
    if (good.length) { lorryAt(lor, STOP); onBed(BX[good[0]], lor); lorryAt(van, [STOP[0], 0, STOP[2] + 7.4]); if (van.doors) van.doors(0); } }
  const spoiledIds = new Set(); const setSpoiled = (ids) => { spoiledIds.clear(); ids.forEach((i) => spoiledIds.add(i)); };

  return { gateHome, goodLorry, spoiled, unsafeRow, unsafeSlip, lateLorry, muddle, standForResult, setSpoiled,
    s, port, cast, extra, tally, finn, desk, car, rumble, marla, priya, jonah, asha, hboat, otter, puffin, lor, van, BX, G, STOP, GATE_SPOT, station, stationAt,
    putOnTable, rollOn, sendDown, setTurn, getTurn, onTable: () => onTable, propose, hover, lit: () => lit, trackParts, askShip, stationLamp, faceTo, faceCam, toView, rectOf, headOf, signXY, signRect, facing, birds, crab: crabby, salty, wag };
}
