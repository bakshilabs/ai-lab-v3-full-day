// The quay of the opening (BRIEF.md "Place, time and light", "The camera", steps 4 to 9): the west end of the quay at 06:00, seen at a child's
// height from Roll-call Square looking east, with Atlas, Marla and Finn in the foreground and the four places of the lamp toy along the quay.
// Everything is the shared port's (../../port/): the agents, the people, the boxes, the ships, the lorries, the carrier and the light. This file
// only places them and moves them. What happens to the boxes comes from port/sim.js opening(), never from here: draw(state) is given the
// simulation's state at each moment and shows it.
import { THREE, mat, box, cyl, group } from '../../port/mats.js';
import { portScene, portCamera, buildPort } from '../../port/port.js';
import { portLook } from '../../port/sky.js';
import { PLACES, QUAY_EDGE, RAIL_Z, CRANE_PLACES, BOX, SHIPS, tideY } from '../../port/layout.js';
import { agent, tagMesh } from '../../port/agents.js';
import { person, mug, cat, gull, crab } from '../../port/folk.js';
import { container, ship, lorry, carrier, waterBus } from '../../port/boxes.js';
import { cam, view } from '../../../level-kit/stage.js';
import { QUAY_CAM, STOP } from './ride.js';

export const TOY_CAM = QUAY_CAM;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, ease = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// a place on the ground right of the line of sight by r and forward by f
export const rel = (r, f, y = 0) => { const F = new THREE.Vector2(TOY_CAM.at[0] - TOY_CAM.eye[0], TOY_CAM.at[2] - TOY_CAM.eye[2]).normalize(), RT = new THREE.Vector2(-F.y, F.x);
  return [TOY_CAM.eye[0] + RT.x * r + F.x * f, y, TOY_CAM.eye[2] + RT.y * r + F.y * f]; };

// ---- where things are -----------------------------------------------------------------------------------------------------------------------
const TIDE = tideY(6);
const G = PLACES.gate;
export const SPOT = {
  otterOut: [6, 40.5], otterBerth: [-6, QUAY_EDGE + SHIPS.seaOtter.w / 2 + 0.7],
  puffinFrom: [92, 46], puffinOut: [22, 44.5], puffinBerth: [14, QUAY_EDGE + SHIPS.puffin.w / 2 + 0.7],
  quay: [-6, RAIL_Z], gateStack: [G.x - 6.2, G.z + 3.4], yardRest: [-7, -2.5],
  gateIn: [G.x + 1.4, G.z + 0.6], lineFront: [G.x + 1.4, G.z0 - 5], westRoad: PLACES.westRoad.z,
};
// the four places of the toy: where the beam lands, and where each yellow ring stands (in the world; the level turns them into screen rings)
export const PLACE_AT = {
  mouth: { beam: [SPOT.otterOut[0], 2.5, SPOT.otterOut[1] - 6], ring: [SPOT.otterOut[0] - 2, 2.2, SPOT.otterOut[1] - 4] },
  crane: { beam: [SPOT.quay[0], 4, QUAY_EDGE + 1.5], ring: [SPOT.quay[0], 9, RAIL_Z] },
  yard: { beam: [SPOT.yardRest[0], 1, SPOT.yardRest[1]], ring: [SPOT.yardRest[0], 4, SPOT.yardRest[1]] },
  gate: { beam: [G.x, 1, G.z + 2], ring: [G.x, 3.5, G.z] },
};
// where each count stands: by the ships, by the quay's boxes, by the gate's boxes, by the line of lorries
export const COUNT_AT = { ship: [SPOT.otterOut[0] - 4, 1.0, SPOT.otterOut[1] - 12], quay: [SPOT.quay[0] + 8, 0.5, RAIL_Z - 3.5], gate: [SPOT.gateStack[0] - 3, 0.5, SPOT.gateStack[1] + 4], lorries: [G.x + 6, 0.5, G.z0 - 12] };
const COLS = ['coral', 'teal', 'blue', 'green', 'white', 'violet'], PCOLS = ['green', 'rust', 'coral', 'blue', 'teal', 'white'];

export function makeQuay({ flag = null } = {}) {
  const s = portScene(6.0, { half: 64, centre: [-6, 0, 6] });
  portCamera(s, { eye: [...TOY_CAM.eye], at: [...TOY_CAM.at], fov: TOY_CAM.fov, near: 0.05 });
  const port = buildPort(s, { hour: 6.0, flag, near: [-20, 6], lorries: 0, yard: 'choked', cranes: { A: CRANE_PLACES.W1.x, B: CRANE_PLACES.M1.x, C: CRANE_PLACES.E2.x } });
  port.setClock(6, 0); port.board.set([]);
  const cast = [], extra = [];
  const faceTo = (o, x, z, extra = 0) => { o.rotation.y = Math.atan2(x - o.position.x, z - o.position.z) + extra; return o; };
  const faceCam = (o, k = 0) => faceTo(o, TOY_CAM.eye[0], TOY_CAM.eye[2], k);

  // ---- the people and Atlas ---------------------------------------------------------------------------------------------------------------
  const atlas = agent(s.g, 'atlas', { at: rel(-2.9, 4.9), flag: null, mood: 'happy' }); faceCam(atlas, 0.35); cast.push(atlas);
  atlas.parts.arms.forEach((a) => { const tg = tagMesh(a.hand, { pic: 'box' }); tg.position.set(0, -0.04, 0.02); tg.scale.setScalar(0.6); });
  const marla = person(s.g, 'marla', { at: rel(1.9, 5.4), pose: 'lean', mood: 'smile' }); faceCam(marla, -0.35); marla.hold(mug(null), 'R', [0, -0.12, 0.08]); cast.push(marla);
  const finn = person(s.g, 'finn', { at: rel(0.75, 5.5), pose: 'stand', mood: 'grin' }); faceCam(finn, -0.2); cast.push(finn);
  // Atlas's lamp: its beam is aimed at a point in the port; a soft white cone of light runs from the lamp to it
  const lampP = atlas.parts.lamp; lampP.set(0.35);
  const aim = new THREE.Object3D(); s.g.add(aim); aim.position.set(...PLACE_AT.crane.beam); lampP.beam.target = aim; lampP.beam.distance = 140; lampP.beam.angle = 0.06; lampP.beam.penumbra = 0.7; lampP.beam.decay = 0.6;
  const coneM = new THREE.MeshBasicMaterial({ color: '#fff3d8', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const coneG = new THREE.CylinderGeometry(0.06, 1, 1, 24, 1, true); coneG.translate(0, -0.5, 0); coneG.rotateX(-Math.PI / 2);
  const cone = new THREE.Mesh(coneG, coneM); cone.renderOrder = 5; cone.frustumCulled = false; s.g.add(cone);
  const pool = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshBasicMaterial({ color: '#fff0cc', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })); pool.rotation.x = -Math.PI / 2; pool.renderOrder = 4; s.g.add(pool);
  // the pale ghost of the beam and of a box for page 2 of the instructions: see-through blue, it moves nothing real
  const ghostM = new THREE.MeshBasicMaterial({ color: '#9fd4ff', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const ghostCone = new THREE.Mesh(coneG, ghostM); ghostCone.renderOrder = 6; ghostCone.frustumCulled = false; s.g.add(ghostCone);
  const ghostBox = new THREE.Mesh(new THREE.BoxGeometry(BOX.w, BOX.h, BOX.l), new THREE.MeshBasicMaterial({ color: '#9fd4ff', transparent: true, opacity: 0, depthWrite: false })); s.g.add(ghostBox);
  const lampPos = new THREE.Vector3();
  const beamNow = { to: V(...PLACE_AT.crane.beam), k: 0, want: 0, at: V(...PLACE_AT.crane.beam) };
  function setCone(m, from, to, k, r = 2.4) { const d = to.clone().sub(from), L = d.length(); m.position.copy(from); m.scale.set(r * k + 0.001, r * k + 0.001, L); m.lookAt(to); }
  extra.push((t, dt) => { lampP.g.getWorldPosition(lampPos);
    beamNow.at.lerp(beamNow.to, Math.min(1, dt * 9)); beamNow.k += (beamNow.want - beamNow.k) * Math.min(1, dt * 6); aim.position.copy(beamNow.at);
    setCone(cone, lampPos, beamNow.at, 1, 2.2); coneM.opacity = 0.13 * beamNow.k; pool.position.set(beamNow.at.x, beamNow.at.y < 1.5 ? 0.06 : beamNow.at.y - 0.6, beamNow.at.z); pool.scale.setScalar(2.6); pool.material.opacity = 0.35 * beamNow.k;
    lampP.beam.intensity = 260 * beamNow.k; lampP.set(0.35 + 0.65 * beamNow.k); });
  // the lamp swings to a place (where: 'mouth' etc. or null for off)
  function beamTo(where) { if (!where) { beamNow.want = 0; return; } beamNow.to.set(...PLACE_AT[where].beam); beamNow.want = 1; }
  // SP-5 (docs/redesign/engagement/BUILD-PLAN.md): the lamp follows the pointer to any point of the quay. Only the picture changes: Atlas works at the four ringed places alone
  function aimBeam(p) { beamNow.to.set(...p); beamNow.want = Math.max(0.3, Math.min(1, (cam.position.distanceTo(beamNow.to) - 8) / 14)); }   // paler close to the camera, where it would lie over Finn and Marla

  // ---- the shed behind Atlas, with its roller door (the team comes out of it) ---------------------------------------------------------------
  const shedAt = rel(-8.5, -2), shed = group(s.g, shedAt[0], 0, shedAt[2]); faceCam(shed, 0.5); shed.name = 'shed'; shed.userData.kind = 'structure';
  const SH = mat('#5f7d95', { tex: 'sheet', bump: 0.6, rough: 0.55 }), TRIMM = mat('#f2efe8', { rough: 0.6 });
  box(shed, 0, 0, -3.5, 9, 5.2, 7, SH); box(shed, 0, 5.2, -3.5, 9.4, 0.35, 7.4, TRIMM);
  box(shed, 0, 0, 0.01, 6.2, 4.3, 0.1, mat('#1c2230', { rough: 0.8 }));    // the dark inside behind the door
  const door = group(shed, 0, 4.3, 0.08); const doorM = mat('#d9d4c6', { tex: 'ribs', bump: 1.8, rough: 0.5 }); const doorMesh = box(door, 0, -4.3, 0, 6.2, 4.3, 0.12, doorM);
  for (const sx of [-3.25, 3.25]) box(shed, sx, 0, 0.05, 0.3, 4.5, 0.3, TRIMM);
  const setDoor = (k) => { door.scale.y = Math.max(0.03, 1 - k); };
  // the four new agents wait inside the shed until the team arrives
  const team = {}; const ROWAT = { beacon: [-4.6, 7.8], lofty: [-3.0, 8.6], tally: [-1.4, 8.0], rumble: [0.0, 7.4] };
  for (const n of ['beacon', 'lofty', 'tally', 'rumble']) { const a = agent(s.g, n, { at: [shedAt[0], 0, shedAt[2]], flag: null, mood: 'happy' }); a.visible = false; team[n] = a; cast.push(a); a.userData.row = rel(...ROWAT[n]); }

  // ---- the ships, the boxes, the carrier and the lorries -------------------------------------------------------------------------------------
  const otter = ship(s.g, 'seaOtter', { at: SPOT.otterOut, turn: Math.PI, water: TIDE, boxes: [] }); cast.push(otter);
  const puffin = ship(s.g, 'puffin', { at: SPOT.puffinFrom, turn: Math.PI, water: TIDE, boxes: [] }); cast.push(puffin); puffin.visible = false;
  // six boxes on each ship, lying across the deck (as the crane's spreader takes them), in two tiers of three; box 07 is the last one Sea Otter gives up
  // the deck heights of port/boxes.js's ships (its table is not exported; layout.js's SHIPS has only length and width)
  const DECK = { seaOtter: 2.6, puffin: 2.2 }; const deckTop = (sh, name) => TIDE + DECK[name] + 0.06;
  const XS = { seaOtter: [-1.4, 2.1, 5.6], puffin: [-1.6, 1.0, 3.6] };
  const slot = (sh, name, i) => { const local = V(XS[name][i % 3], deckTop(sh, name) + Math.floor(i / 3) * BOX.h, 0); return local.applyAxisAngle(V(0, 1, 0), sh.rotation.y).add(sh.position); };
  const mk = (c, num) => { const b = container(s.g, { colour: c, number: num, at: [0, -50, 0], turn: Math.PI / 2 }); cast.push(b); return b; };
  // Sea Otter's six boxes are 02 to 07; box 07 is the bottom box at the far end, and the crane takes the top tier first, so box 07 comes off last
  const OB = COLS.map((c, i) => mk(c, ['02', '03', '07', '04', '05', '06'][i])), PB = PCOLS.map((c, i) => mk(c, `1${i + 1}`));
  const ORDER = [3, 4, 5, 0, 1, 2];
  const box07 = OB[2]; box07.userData.mine = true;
  const car = carrier(s.g, { at: [SPOT.yardRest[0], 0, SPOT.yardRest[1]], turn: 0 }); cast.push(car);
  const LORRY_C = ['#1f7f86', '#2c5aa8', '#4f9a3f', '#7f5ac2'];
  const lorries = Array.from({ length: 12 }, (_, i) => { const l = lorry(s.g, { at: [SPOT.lineFront[0], 0, -400], turn: -Math.PI / 2, colour: LORRY_C[i % 4] }); l.visible = false; l.userData.i = i; cast.push(l); return l; });

  // ---- small life: gulls on the quay's bollards, the port cat, a crab ------------------------------------------------------------------
  const birds = [gull(s.g, { at: rel(-1.0, 7.5, 0), turn: 1.2 }), gull(s.g, { at: [-14, 0.0, 17.2], turn: 2.6, name: 'Chip' })]; const kitty = cat(s.g, { at: rel(2.6, 6.0), turn: -1.2 }); const crabby = crab(s.g, { at: rel(0.6, 2.4, 0.02) });
  cast.push(...birds, kitty, crabby);

  // ---- the water bus, for the end of the journey (it stops beside the quay at the west end and stays there) ------------------------------
  const bus = waterBus(s.g, { at: STOP, turn: Math.PI / 2, water: TIDE }); cast.push(bus);

  // ---- the light: the look of a time, put on the scene without rebuilding the reflections (06:00 to 07:00) --------------------------------
  let hourNow = 6.0;
  function setHour(h) { hourNow = h; const look = portLook(h), dir = look.sun.y < 0.03 ? V(look.sun.x, 0.12, look.sun.z).normalize() : look.sun.clone();
    s.sun.color.set(look.sunColour); s.sun.intensity = look.sunPower; s.sun.position.copy(s.sun.target.position).addScaledVector(dir, 140);
    s.hemi.color.set(look.skyLight); s.hemi.groundColor.set(look.groundLight); s.hemi.intensity = look.skyPower;
    if (s.scene.fog) { s.scene.fog.color.set(look.haze); s.scene.fog.density = look.hazeK; } if (s.sky) s.sky.setLook(look);
    port.setNight(Math.max(0, Math.min(1, look.night * 1.4)));
    s.look = look; }

  // ---- the state of the toy, drawn from the simulation at each moment ------------------------------------------------------------------------
  // st: the state of port/sim.js opening() at the toy's time; work: { place, k } the share of the piece of work under way (0 to 1)
  const anim = { otterK: 0, puffinK: 0, puffinIn: 0, lift: 0, carry: 0, load: 0, lifted: 0, carried: 0, loaded: 0, leaving: [], carFrom: null };
  const shipAt = (sh, from, to, k) => { const e = ease(k); sh.position.set(lerp(from[0], to[0], e), 0, lerp(from[1], to[1], e) - Math.sin(e * Math.PI) * 1.2); sh.rotation.y = Math.PI + Math.sin(e * Math.PI) * 0.18; };
  const quayAt = (n) => V(SPOT.quay[0] + (n % 2 ? 0 : 0), 0.02 + n * BOX.h, SPOT.quay[1] + (n % 2 ? -0.1 : 0.1));
  const gateAt = (n) => V(SPOT.gateStack[0], 0.02 + n * BOX.h, SPOT.gateStack[1]);
  // where each lorry is: its place in the line (0 at the front), arriving down Port Road, or driving away along West Road
  const lorryLine = (i) => V(SPOT.lineFront[0], 0, SPOT.lineFront[1] - i * 8.5);
  function draw(st, work, dt = 0.016, now = 0) { if (!Number.isFinite(dt)) dt = 0.016; if (!Number.isFinite(work.k)) work.k = 0; for (const k in anim) if (!Number.isFinite(anim[k])) anim[k] = 0;
    // the ships: Sea Otter is guided in by the first work at the mouth; Puffin sails up outside from 06:17 and is guided in by the second
    const lg = st.log, guided = lg.filter((e) => e.did === 'guide').map((e) => e.ship), lifts = lg.filter((e) => e.did === 'lift'), carries = lg.filter((e) => e.did === 'carry').length, loads = lg.filter((e) => e.did === 'load').length;
    const gw = work.place === 'mouth' ? work.k : 0, toGuide = guided.includes('otter') ? 'puffin' : 'otter';
    const ok = guided.includes('otter') ? 1 : toGuide === 'otter' ? gw : 0; anim.otterK += ((guided.includes('otter') ? 1 : ok) - anim.otterK) * Math.min(1, dt * (guided.includes('otter') ? 3 : 6));
    shipAt(otter, SPOT.otterOut, SPOT.otterBerth, anim.otterK);
    const pArrive = clamp((st.t - 16.5) / 3.5); puffin.visible = st.t >= 16.5;
    if (!guided.includes('puffin')) { const pk = toGuide === 'puffin' ? gw : 0; anim.puffinK += (pk - anim.puffinK) * Math.min(1, dt * 6); }
    else anim.puffinK += (1 - anim.puffinK) * Math.min(1, dt * 3);
    if (anim.puffinK > 0.001) shipAt(puffin, SPOT.puffinOut, SPOT.puffinBerth, anim.puffinK);
    else { const e = 1 - Math.pow(1 - pArrive, 2); puffin.position.set(lerp(SPOT.puffinFrom[0], SPOT.puffinOut[0], e), 0, lerp(SPOT.puffinFrom[1], SPOT.puffinOut[1], e)); puffin.rotation.y = Math.PI; }
    // the boxes: each ship's boxes in the order they are lifted; a lifted box is on the quay, carried to the gate, or on a lorry (or gone)
    const order = (name) => ORDER.map((k) => (name === 'otter' ? OB : PB)[k]);
    const liftedBoxes = lifts.map((e, j) => order(e.ship)[lifts.slice(0, j).filter((x) => x.ship === e.ship).length]);
    const onShipBoxes = [...order('otter').slice(lifts.filter((e) => e.ship === 'otter').length), ...order('puffin').slice(lifts.filter((e) => e.ship === 'puffin').length)];
    for (const b of onShipBoxes) { const isO = OB.includes(b), sh = isO ? otter : puffin, k = (isO ? OB : PB).indexOf(b); b.visible = isO || puffin.visible; b.position.copy(slot(sh, isO ? 'seaOtter' : 'puffin', k)); b.rotation.y = sh.rotation.y + Math.PI / 2; }
    // the crane: the trolley runs out over the ship, the spreader comes down, takes the next box, rises, runs back and sets it on the quay
    const B = port.cranes.B, next = (() => { const s2 = !guided.length ? null : lifts.filter((e) => e.ship === 'otter').length < 6 && guided.includes('otter') ? 'otter' : guided.includes('puffin') && lifts.filter((e) => e.ship === 'puffin').length < 6 ? 'puffin' : null; return s2; })();
    const craneX = next === 'puffin' || (!next && guided.includes('puffin') && lifts.filter((e) => e.ship === 'otter').length >= 6) ? SPOT.puffinBerth[0] : SPOT.quay[0];
    B.place(lerp(B.x, craneX, Math.min(1, dt * 1.5)));
    const ck = work.place === 'crane' && next ? work.k : 0; anim.lift += (ck - anim.lift) * Math.min(1, dt * (ck > anim.lift ? 30 : 4));
    const nb = next ? order(next)[lifts.filter((e) => e.ship === next).length] : null;
    const shipZ = next === 'puffin' ? SPOT.puffinBerth[1] : SPOT.otterBerth[1], up = 17, nQ = st.onQuay;
    const k = anim.lift; let out, drop; const deckY = TIDE + DECK[next === 'puffin' ? 'puffin' : 'seaOtter'] + 2 * BOX.h + 0.2;
    if (k < 0.25) { out = lerp(0, shipZ - RAIL_Z, ease(k / 0.25)); drop = lerp(6, up - deckY, ease(k / 0.25)); }
    else if (k < 0.45) { out = shipZ - RAIL_Z; drop = up - deckY; }
    else if (k < 0.75) { const q = ease((k - 0.45) / 0.3); out = lerp(shipZ - RAIL_Z, 0, q); drop = lerp(up - deckY, 5, q); }
    else { const q = ease((k - 0.75) / 0.25); out = 0; drop = lerp(5, up - (0.02 + (nQ + 1) * BOX.h) - 0.2, q); }
    B.setHoist(out, drop);
    if (nb && k > 0.4) { const p = new THREE.Vector3(); B.spreader.getWorldPosition(p); nb.position.set(p.x, p.y - BOX.h - 0.18, p.z); nb.rotation.y = Math.PI / 2; nb.visible = true; }
    // the boxes on the quay and at the gate
    const quayBoxes = liftedBoxes.slice(carries), gateBoxes = liftedBoxes.slice(loads, carries);
    quayBoxes.forEach((b, j) => { if (b === carriedNow()) return; b.visible = true; b.position.copy(quayAt(j)); b.rotation.y = Math.PI / 2; });
    function carriedNow() { return work.place === 'yard' && anim.carry > 0.3 ? quayBoxes[0] : null; }
    // the carrier drives from where it stands to the quay, takes the oldest box, carries it to the gate and sets it down, and goes back to the yard
    const yk = work.place === 'yard' && quayBoxes.length ? work.k : 0; anim.carry += (yk - anim.carry) * Math.min(1, dt * (yk > anim.carry ? 30 : 3));
    const ka = anim.carry, Q = V(SPOT.quay[0], 0, SPOT.quay[1] - 0.2), R = V(SPOT.yardRest[0], 0, SPOT.yardRest[1]), Gs = V(SPOT.gateStack[0], 0, SPOT.gateStack[1]);
    let cp; if (ka < 0.3) cp = R.clone().lerp(Q, ease(ka / 0.3)); else if (ka < 0.4) cp = Q.clone(); else if (ka < 0.9) cp = Q.clone().lerp(Gs, ease((ka - 0.4) / 0.5)); else cp = Gs.clone();
    if (ka < 0.001) { const back = car.position.clone().lerp(R, Math.min(1, dt * 1.2)); cp = back; }
    car.position.copy(cp); car.rotation.y = 0; car.spreader.position.y = 6.6 - 1.0 - (ka > 0.3 && ka < 0.4 ? Math.sin((ka - 0.3) / 0.1 * Math.PI) * 2.2 : 0);
    if (quayBoxes.length && ka > 0.36) { const b = quayBoxes[0], p = new THREE.Vector3(); car.spreader.getWorldPosition(p); b.visible = true; b.position.set(p.x, Math.max(0.02 + gateBoxes.length * BOX.h, p.y - BOX.h - 0.05), p.z); b.rotation.y = 0; }
    gateBoxes.forEach((b, j) => { b.visible = true; b.position.copy(gateAt(j)); b.rotation.y = 0; });
    // the lorries: one comes down Port Road every 3 seconds; the front one takes a box from the gate and drives away west
    const came = Math.min(12, Math.floor(st.t / 3 + 1e-6) + 1), gk = work.place === 'gate' && gateBoxes.length && st.waiting > 0 ? work.k : 0; anim.load += (gk - anim.load) * Math.min(1, dt * (gk > anim.load ? 30 : 3));
    lorries.forEach((l, i) => { if (i >= came) { l.visible = false; return; } l.visible = true; const tIn = i * 3, kIn = clamp((st.t - tIn) / 2.6);
      if (i < loads) { // a loaded lorry: through the gate, then away along West Road
        const lt = lg.filter((e) => e.did === 'load')[i].t, ka2 = clamp((st.t - lt) / 4.5), pts = [lorryLine(0), V(SPOT.gateIn[0], 0, SPOT.gateIn[1]), V(SPOT.gateIn[0], 0, SPOT.westRoad), V(SPOT.gateIn[0] - 70, 0, SPOT.westRoad)];
        const seg = ka2 * 3, si = Math.min(2, Math.floor(seg)), f = seg - si; l.position.copy(pts[si].clone().lerp(pts[si + 1], si === 0 ? ease(f) : f)); l.rotation.y = si < 2 ? -Math.PI / 2 : lerp(-Math.PI / 2, -Math.PI, Math.min(1, f * 4)); if (si >= 2) l.rotation.y = -Math.PI; l.visible = ka2 < 0.999;
        if (l.userData.load) { l.userData.load.visible = l.visible; } return; }
      const line = i - loads, want = lorryLine(line); if (line === 0 && anim.load > 0) want.z += ease(anim.load / 0.5) * 3.5;
      const from = V(want.x, 0, want.z - 120); const p = kIn < 1 ? from.lerp(want, 1 - Math.pow(1 - kIn, 3)) : want; l.position.lerp(p, kIn < 1 ? 1 : Math.min(1, dt * 3)); l.rotation.y = -Math.PI / 2; });
    // the box being loaded hops from the gate's stack onto the front lorry
    if (gateBoxes.length && anim.load > 0.45) { const b = gateBoxes[0], fl = lorries[loads]; if (fl) { const q = ease((anim.load - 0.45) / 0.45), top = V(fl.position.x - 0.3, 1.0, fl.position.z + 0.4), from = gateAt(0); b.position.copy(from.clone().lerp(top, q)); b.position.y += Math.sin(q * Math.PI) * 2.0; b.rotation.y = lerp(0, -Math.PI / 2, q); } }
    // a box loaded on a lorry rides away on it
    for (let i = 0; i < loads; i++) { const b = liftedBoxes[i], l = lorries[i]; if (!b || !l) continue; b.visible = l.visible; b.position.set(l.position.x, 1.02, l.position.z); b.rotation.y = l.rotation.y; }
    port.gate.lift(clamp(Math.max(anim.load * 2 - 0.4, ...lorries.map((l, i) => (i < loads ? 1 - Math.abs(l.position.z - SPOT.gateIn[1]) / 9 : 0)))));
    return { box07: box07, liftedBoxes, quayBoxes, gateBoxes };
  }
  // the whole port back to the start of the toy: Sea Otter outside, Puffin far away, every box on its ship, no lorry yet
  function reset() { Object.assign(anim, { otterK: 0, puffinK: 0, lift: 0, carry: 0, load: 0 }); car.position.set(SPOT.yardRest[0], 0, SPOT.yardRest[1]); for (const l of lorries) { l.visible = false; l.position.set(SPOT.lineFront[0], 0, -400); } port.cranes.B.place(SPOT.quay[0]); port.cranes.B.setHoist(0, 6); }

  // ---- the tick ----------------------------------------------------------------------------------------------------------------------------
  s.tick = (t, dt) => { port.tick(t, dt); for (const o of cast) o.tick && o.tick(t, dt); for (const f of extra) f(t, dt); if (s.sky) s.sky.tick(t, cam.position); };

  // ---- screen helpers -------------------------------------------------------------------------------------------------------------------
  const v3 = new THREE.Vector3();
  const toView = (p) => { v3.set(p[0], p[1], p[2]).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight, v3.z]; };
  const box3 = new THREE.Box3();
  const rectOf = (o) => { box3.setFromObject(o); const xs = [], ys = []; for (const x of [box3.min.x, box3.max.x]) for (const y of [box3.min.y, box3.max.y]) for (const z of [box3.min.z, box3.max.z]) { const [a, b] = toView([x, y, z]); xs.push(a); ys.push(b); } return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; };
  const headOf = (o) => { box3.setFromObject(o); return toView([o.position.x, box3.max.y, o.position.z]); };
  return { s, port, atlas, marla, finn, team, otter, puffin, OB, PB, box07, car, lorries, bus, cast, extra, shed, setDoor, beamTo, aimBeam, beamNow, ghostCone, ghostBox, ghostM, lampPos, setCone, setHour, get hour() { return hourNow; },
    draw, reset, toView, rectOf, headOf, faceTo, faceCam, rel };
}
