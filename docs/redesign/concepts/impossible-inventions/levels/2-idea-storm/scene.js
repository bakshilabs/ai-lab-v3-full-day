// Idea Storm's picture (levels/2-idea-storm/BRIEF.md, "Place, time and light" and "The camera"): inside Popper's tent at 11:00, one camera that does
// not move, looking down at about 40 degrees onto a round wooden turntable on the yard's table. The yard is the shared one (../../yard/); this file
// places the yard's people and Popper for this camera, adds the level's own props (the turntable with six stands, the trapdoor lever and the parts
// rail) and plays the short scenes of the level. Every idea, part, person and animal comes from the yard.
import { THREE, view, tw, wait, project, newScene, cam } from '../../../level-kit/stage.js';
import { buildYard } from '../../yard/yard.js';
import { HOURS } from '../../yard/layout.js';
import { M, G, COL, box, cyl, ball, group, PRESS_YELLOW } from '../../yard/mats.js';
import { pickle as makePickle, person, FOLK } from '../../yard/folk.js';
import { ideaModel, IDEAS } from '../../yard/popper.js';
import { part as makePart } from '../../yard/parts.js';
import { sound } from '../../yard/yard-sound.js';

// ?tune={...} replaces the camera's and the places' numbers, for the builder's checks of the layout only
const TUNE = (() => { try { return JSON.parse(new URLSearchParams(location.search).get('tune') || '{}'); } catch (e) { return {}; } })();
// the camera: its distance from the middle of the turntable, how far it looks down, and how far the point it looks at sits from the middle
// handover pass: dist 6.9 -> 5.6; at 6.9 the turntable was about 250 pixels across (the brief asks 520), and the plates of the five other ideas lay over the front idea's rings
// PROUD-PLAN item 5: nearer the table (the plan's starting values were dist 3.4, down 30, fov 40; 4.0 and lookUp 0.48 keep Popper's globe and the
// front of the turntable in the picture together)
export const CAM = { dist: 4.0, down: 30, fov: 40, lookUp: 0.48, lookBack: 0.35, ...(TUNE.cam || {}) };
// the places, in units from the middle of the turntable: along the line to the camera (+ towards it) and across the picture (+ to the right)
export const PLACE = { popper: [-2.05, 0.05], juno: [-0.9, -1.65], mango: [2.05, -1.95], lever: [0.98, 0.98], clip: [0.25, 1.02], ...(TUNE.place || {}) };
// handover pass: small 0.31 -> 0.36, big 0.72 -> 0.5, invFront 1.5 -> 0.9 (the front idea was about 720 pixels across and hid the five others)
export const SIZE = { table: 1.22, ring: 0.84, ringFront: 1.04, small: 0.36, big: 0.5, turnM: -0.54, invFront: 0.9, ...(TUNE.size || {}) };
const TURN_M = SIZE.turnM; const lerp = (a, b, k) => a + (b - a) * k, ease = (k) => k * k * (3 - 2 * k);

export function makeWorld(o = {}) {
  const s = newScene(14); s.still = true; s.minAspect = 1.6;
  const yard = buildYard(s, { hour: HOURS.storm, paint: o.paint, stamp: o.stamp, lever: 'press' });
  const F = yard.folk; yard.setClock('11:00');
  // the camera stands outside the round tent wall, so the tent is shown cut away: its outer skin is hidden and only the inside of the far
  // wall and roof is drawn (the inner skin is drawn from the inside only), as with the doll's-house view of the shed
  yard.tent.group.traverse((o) => { const p = o.geometry && o.geometry.parameters; if (o.isMesh && p && p.openEnded && (p.radiusBottom || p.radius || 0) > 2 && o.material.side === THREE.DoubleSide) o.visible = false; });
  for (const k of ['soupA', 'soupB', 'gus', 'tin', 'inv1', 'inv2', 'inv3', 'inv4', 'nanDot', 'pickle', 'bao', 'fizz']) if (F[k]) F[k].at(0, -60, 0);
  // the middle of the turntable, and the two directions of the picture on the ground: towards the camera (d) and to the right (r)
  const table = yard.tent.table, tc = new THREE.Vector3(); table.getWorldPosition(tc); const TOP = 0.62;
  const PHI = -0.71 + (TUNE.turn || 0);                         // the camera stands to the south-west of the table and looks north-east, towards the open flap
  const d = [Math.sin(PHI), Math.cos(PHI)], r = [Math.cos(PHI), -Math.sin(PHI)];
  { const w = new THREE.Vector3(); yard.tent.group.traverse((o) => { const p = o.geometry && o.geometry.parameters; if (!o.isMesh || !p || o.geometry.type !== 'ConeGeometry' || p.openEnded) return; o.getWorldPosition(w); if ((w.x - tc.x) * d[0] + (w.z - tc.z) * d[1] > 0.5) o.visible = false; }); }
  const at = (k, y = 0) => [tc.x + d[0] * PLACE[k][0] + r[0] * PLACE[k][1], y, tc.z + d[1] * PLACE[k][0] + r[1] * PLACE[k][1]];
  const rad = CAM.down * Math.PI / 180, eye = [tc.x + d[0] * CAM.dist * Math.cos(rad), TOP + CAM.dist * Math.sin(rad), tc.z + d[1] * CAM.dist * Math.cos(rad)];
  Object.assign(s, { eye, at: [tc.x - d[0] * CAM.lookBack, TOP + CAM.lookUp, tc.z - d[1] * CAM.lookBack], fov: CAM.fov });
  const toward = (p, q) => Math.atan2(q[0] - p[0], q[2] - p[2]);

  // ---- Popper behind the turntable, its slot and lever towards the camera ----
  const pp = at('popper'); yard.popper.at(...pp).face(toward(pp, eye) - 0.18); yard.popper.setHandle(false);
  // ---- Juno leans on the rim at the left; Mango on a crate in the bottom left corner ----
  // PROUD-PLAN item 5: Juno stands at the far left of the turntable, turned three quarters to the camera, looking at the idea in front
  const jp = at('juno'), jf = [tc.x + d[0] * 1.6, 0, tc.z + d[1] * 1.6]; F.juno.at(...jp).face(toward(jp, jf) + (TUNE.junoTurn ?? 0)).pose('lean');
  const cp = at('mango'); const crate = group(yard.root, cp[0], 0, cp[2], toward(cp, eye)); box(crate, 0, 0, 0, 0.7, 0.62, 0.6, M('#9a7048')); box(crate, 0, 0.62, 0, 0.74, 0.04, 0.64, M('#6e4a2e'));
  const mg = F.mango; mg.at(cp[0], 0.66, cp[2]).face(toward(cp, [tc.x, 0, tc.z]) + 0.4);

  // ---- the turntable: a round wooden top on the yard's table, with a copper rim and six small stands; it turns about its middle ----
  const TT = group(yard.root, tc.x, TOP, tc.z);
  cyl(TT, 0, 0, 0, SIZE.table, SIZE.table, 0.07, M('#9a6a3e', { shine: 18 }), { seg: 56 });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(SIZE.table, 0.025, 8, 72), M(COL.copper, { shine: 90, specK: 0.6 })); rim.rotation.x = Math.PI / 2; rim.position.y = 0.07; TT.add(rim);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; box(TT, Math.sin(a) * SIZE.table * 0.55, 0.07, Math.cos(a) * SIZE.table * 0.55, 0.012, 0.004, SIZE.table * 0.9, M('#7e5430'), { ry: a }); }
  cyl(TT, 0, 0.07, 0, 0.16, 0.18, 0.05, M(COL.copper, { shine: 90 }), { seg: 24 });
  const slots = IDEAS.map((idea, i) => { const a = i * Math.PI / 3; const g = group(TT, 0, 0.07, 0); g.userData.a = a;
    const stand = cyl(g, 0, 0, 0, 0.17, 0.19, 0.035, M('#6e4a2e', { shine: 20 }), { seg: 24 });
    const m = ideaModel(g, idea.id, { scale: SIZE.small }); const tp = makePickle(m.inv.carrier); tp.at(0, m.inv.seatAt.y, 0).face(Math.PI / 2).sit(true);
    return { id: idea.id, idea, i, a, g, stand, m, tp, inv: m.inv, invS0: m.inv.root.scale.x, carrier0: m.inv.carrier.position.clone(), shown: true, k: 0 }; });
  // the black hole of the trapdoor, under the front place (it opens only when the lever is pulled)
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.34, 32), M('#120c0a')); hole.rotation.x = -Math.PI / 2; hole.scale.setScalar(0.001); yard.root.add(hole);
  // ---- the trapdoor lever on the rim of the table at the bottom right ----
  const lp = at('lever', TOP); const LV = group(yard.root, lp[0], lp[1], lp[2], toward(lp, eye));
  box(LV, 0, 0, 0, 0.16, 0.06, 0.12, M(COL.iron, { shine: 40 })); const arm = group(LV, 0, 0.05, 0); box(arm, 0, 0, 0, 0.035, 0.34, 0.035, M(COL.copper, { shine: 80 }));
  const handle = ball(arm, 0, 0.37, 0, 0.065, M(PRESS_YELLOW, { shine: 40, em: 0.12 }), { scale: [1, 1.2, 1] }); arm.rotation.z = -0.35;
  const WOOD_STAND = M("#6e4a2e", { shine: 20 }), PLATE_STAND = M(PRESS_YELLOW, { shine: 30, em: 0.1 }), PLATE_EDGE = M(COL.navy);
  for (const sl of slots) { sl.edge = cyl(sl.g, 0, -0.012, 0, 0.215, 0.215, 0.02, PLATE_EDGE, { seg: 28 }); sl.edge.visible = false; }
  const setPlate = (sl, on) => { sl.stand.material = on ? PLATE_STAND : WOOD_STAND; sl.edge.visible = on; };
  const setTrapHandle = (on) => { handle.material = on ? M(PRESS_YELLOW, { shine: 40, em: 0.12 }) : M(COL.copper, { shine: 80 }); };

  // ---- the turn of the table: idea i is in front when the turntable's angle plus its own angle points at the camera ----
  let theta = PHI, spin = 0;
  const frontness = (sl) => { let x = theta + sl.a - PHI; x = Math.atan2(Math.sin(x), Math.cos(x)); return Math.max(0, Math.cos(x)); };
  function lay() { TT.rotation.y = theta + spin; for (const sl of slots) { if (sl.free) continue; const c = Math.pow(frontness(sl), 6); sl.k = c; const rr = lerp(SIZE.ring, SIZE.ringFront, c), sc = lerp(SIZE.small, SIZE.big, c);
    sl.g.position.set(Math.sin(sl.a) * rr, 0.07, Math.cos(sl.a) * rr); sl.g.rotation.y = sl.a; if (sl.shown) sl.m.root.scale.setScalar(sc * (sl.pop ?? 1)); sl.m.root.rotation.y = TURN_M; sl.m.root.position.set(-0.01 * sc, 0, 0.11 * sc); sl.m.inv.root.scale.setScalar(sl.invS0 * (1 + SIZE.invFront * c)); sl.m.inv.root.position.x = -0.3 - 0.14 * c; } }
  lay();
  const thetaFor = (sl) => PHI - sl.a;
  async function turnTo(sl, sec = 1) { const from = theta; let to = thetaFor(sl); to = from + Math.atan2(Math.sin(to - from), Math.cos(to - from)); if (Math.abs(to - from) < 1e-3) return;
    sound('clank', { gain: 0.3 }); await tw(sec, (q) => { theta = lerp(from, to, ease(q)); }); theta = to; }
  const setFront = (sl) => { theta = thetaFor(sl); };

  // ---- the parts rail: a board down the right edge of the picture with eight hooks, held a little in front of the camera so that it never moves ----
  const RAIL_D = 1.6, rail = group(yard.root); const railBoard = box(rail, 0, -0.5, 0, 1, 1, 0.04, M('#8a5a36', { shine: 12 })); railBoard.castShadow = false;
  const railEdge = box(rail, 0, -0.5, -0.01, 1, 1, 0.03, M('#5a3a22')); railEdge.castShadow = false;
  const hookMeshes = []; for (let i = 0; i < 8; i++) { const h = cyl(rail, 0, 0, 0.02, 0.018, 0.018, 0.08, M(COL.copper, { shine: 90 }), { rx: Math.PI / 2 }); hookMeshes.push(h); }
  // the rail is drawn over the tent, so that no part of the far wall or roof can cut across it
  for (const [m, o] of [[railEdge, 40], [railBoard, 41], ...hookMeshes.map((h) => [h, 42])]) { m.material = m.material.clone(); m.material.depthTest = false; m.renderOrder = o; }
  const ray = new THREE.Vector3();
  // a place on the screen (pixels of #view) at a distance in front of the camera
  function screenAt(px, py, depth) { const w = view.clientWidth, h = view.clientHeight; ray.set(px / w * 2 - 1, -(py / h) * 2 + 1, 0.5).unproject(cam).sub(cam.position).normalize();
    const f = new THREE.Vector3(); cam.getWorldDirection(f); const t = depth / ray.dot(f); return cam.position.clone().addScaledVector(ray, t); }
  const unitsPerPx = (depth) => depth * 2 * Math.tan(cam.fov * Math.PI / 360) / view.clientHeight;
  // the rail's box on the screen: x from the right edge, the hooks evenly down its height
  const RAIL = { w: 96, top: 10, bottom: 10, lift: 0, shake: 0 };
  const railBox = () => { const W = view.clientWidth, H = view.clientHeight; return { x: W - RAIL.w - 6 + RAIL.shake, y: RAIL.top - RAIL.lift, w: RAIL.w, h: H - RAIL.top - RAIL.bottom }; };
  const hookAt = (i) => { const b = railBox(), step = b.h / 8; return [b.x + b.w / 2, b.y + step * i + 14]; };
  const slotPx = () => railBox().h / 8;
  function layRail() { const b = railBox(), u = unitsPerPx(RAIL_D); const c = screenAt(b.x + b.w / 2, b.y + b.h / 2, RAIL_D + 0.08); rail.position.copy(c); rail.quaternion.copy(cam.quaternion);
    railBoard.scale.set(b.w * u, b.h * u, 1); railBoard.position.set(0, 0, 0); railEdge.scale.set((b.w + 8) * u, (b.h + 8) * u, 1); railEdge.position.set(0, 0, -0.01);
    for (let i = 0; i < 8; i++) { const [hx, hy] = hookAt(i); hookMeshes[i].position.set((hx - (b.x + b.w / 2)) * u, -(hy - (b.y + b.h / 2)) * u, 0.04); }
    for (const h of hung) { if (h.flying) continue; placeHung(h); } }
  // a part hung on a hook: a toy of the part from parts.js, made as large as its place on the rail allows
  const hung = [];
  function partToy(id) { const holder = group(yard.root); const p = makePart(id, holder); const bb = new THREE.Box3().setFromObject(p), sz = new THREE.Vector3(), mid = new THREE.Vector3(); bb.getSize(sz); bb.getCenter(mid);
    p.position.set(-mid.x, -mid.y, -mid.z); p.traverse((o) => { if (o.isMesh) { o.renderOrder = 43; o.castShadow = false; } }); const big = Math.max(sz.x, sz.y * 1.1, sz.z * 0.6); return { holder, p, big, tick: p.userData.tick }; }
  function placeHung(h) { const [hx, hy] = hookAt(h.slot), u = unitsPerPx(RAIL_D - 0.1); const px = Math.min(RAIL.w - 18, slotPx() - 16); const sc = px * u / h.toy.big;
    h.toy.holder.position.copy(screenAt(hx, hy + slotPx() * 0.42, RAIL_D - 0.1)); h.toy.holder.quaternion.copy(cam.quaternion); h.toy.holder.rotateY(-0.5); h.toy.holder.rotateX(0.25); h.toy.holder.scale.setScalar(sc); }
  // a part flies from the model in front to a hook; on the way back it flies from the hook to its model
  async function hang(id, slot, from) { const toy = partToy(id); const h = { id, slot, toy, flying: true }; hung.push(h);
    const a = from ? from.clone() : screenAt(...hookAt(slot), RAIL_D - 0.1); placeHung(h); const endPos = toy.holder.position.clone(), endSc = toy.holder.scale.x; const startSc = endSc * 0.4;
    await tw(0.6, (q) => { const e = ease(q); toy.holder.position.lerpVectors(a, endPos, e); toy.holder.position.y += Math.sin(q * Math.PI) * 0.25; toy.holder.scale.setScalar(lerp(startSc, endSc, e)); });
    h.flying = false; placeHung(h); sound('tick', { gain: 1 }); return h; }
  async function unhang(h, to) { h.flying = true; const a = h.toy.holder.position.clone(), s0 = h.toy.holder.scale.x;
    await tw(0.55, (q) => { const e = ease(q); h.toy.holder.position.lerpVectors(a, to, e); h.toy.holder.position.y += Math.sin(q * Math.PI) * 0.25; h.toy.holder.scale.setScalar(s0 * (1 - 0.7 * e)); });
    yard.root.remove(h.toy.holder); hung.splice(hung.indexOf(h), 1); }
  const restack = () => { hung.forEach((h, i) => { h.slot = i; if (!h.flying) placeHung(h); }); };

  // ---- the pale outline left on a model when a part is taken ----
  const PALE = new THREE.MeshBasicMaterial({ color: '#f6efe2', transparent: true, opacity: 0.28, depthWrite: false });
  function setPale(obj, on) { obj.traverse((m) => { if (!m.isMesh) return; if (on) { if (!m.userData.mat0) m.userData.mat0 = m.material; m.material = PALE; m.castShadow = false; } else if (m.userData.mat0) { m.material = m.userData.mat0; m.castShadow = true; } }); }

  // ---- the places of things in the world ----
  const wpos = (obj) => { const v = new THREE.Vector3(); obj.getWorldPosition(v); return v; };
  function partAnchor(sl, id) { const P = sl.inv.parts[id]; if (!P) return null;
    if (id === 'rockets') { const r = P.userData.rockets[1]; const v = new THREE.Vector3(0, 0.95, 0); r.localToWorld(v); return v; }
    const bb = new THREE.Box3(); P.traverse((m) => { if (m.isMesh && m.geometry && m.visible !== false && m.material !== PALE) { m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld); bb.union(b); } });
    if (bb.isEmpty()) return wpos(P); const c = new THREE.Vector3(); bb.getCenter(c);
    if (id === 'pod' || id === 'tub' || id === 'basket' || id === 'bucket') c.y = lerp(c.y, bb.max.y, 0.35);
    if (id === 'balloons') c.y = lerp(bb.min.y, bb.max.y, 0.72);
    if (id === 'hoist') { c.x = lerp(bb.min.x, bb.max.x, 0.5); c.y = lerp(bb.min.y, bb.max.y, 0.8); }
    if (id === 'carpet') c.y = lerp(bb.min.y, bb.max.y, 0.4);
    return c; }
  const standAnchor = (sl) => { const v = new THREE.Vector3(0, 0.01, 0); sl.g.localToWorld(v); v.x += d[0] * 0.2; v.z += d[1] * 0.2; return v; };   // the edge of the stand nearest the camera
  const baseAnchor = (sl) => { const v = new THREE.Vector3(0, 0.0, 0.0); sl.g.localToWorld(v); return v; };
  const topAnchor = (sl) => { const bb = new THREE.Box3().setFromObject(sl.m.root); return new THREE.Vector3((bb.min.x + bb.max.x) / 2, bb.max.y, (bb.min.z + bb.max.z) / 2); };
  const modelBox = (sl) => { const bb = new THREE.Box3().setFromObject(sl.m.root); return bb; };
  const modelBoxAll = () => new THREE.Box3().setFromObject(TT);

  // ---- the front model's loop: Popper's picture of how the idea would work, again and again (a toy acting out a claim, never a test) ----
  const actState = { on: false, n: 0 };
  function stairsTopInv(sl) { const sInv = sl.idea.look === 'plain' ? 0.32 : 0.42, base = sl.idea.look === 'grand' ? 0.22 : 0; return { sInv, top: (1.05 + base * 0) / sInv, foot: (0.35 + 0.3) / sInv, topX: (1.02 + 0.3) / sInv, z: (-0.21 - 0.05) / sInv }; }
  function setCarrier(sl, k) { const way = sl.idea.parts.wayUp, c = sl.inv.carrier, c0 = sl.carrier0, S = stairsTopInv(sl);
    if (way === 'hoist') { sl.inv.lift(2.8 * k); return; }
    if (way === 'carpet') { c.position.set(c0.x, c0.y + k * 0.9, c0.z - k * 1.2); return; }
    if (way === 'crawler') { const a = Math.min(1, k * 2.2), b = Math.max(0, (k - 0.45) / 0.55); c.position.set(lerp(0, S.foot, a) + (S.topX - S.foot) * b, S.top * 0.95 * b, S.z * a); return; }
    c.position.set(c0.x, c0.y + S.top * 0.9 * k, c0.z); }
  // handover pass: actState.on is true while a loop plays, so that the level can keep the parts' rings at their resting places (a ring that flew with
  // its part could not be clicked)
  async function act(sl, o = {}) { const me = ++actState.n; actState.on = true; try { await actOnce(sl, o, me); } finally { if (me === actState.n) actState.on = false; } }
  async function actOnce(sl, o, me) { const way = sl.idea.parts.wayUp, still = () => me === actState.n; const g = o.gain ?? 0.35;
    if (way === 'rockets') { sound('rockets', { gain: g, toy: true }); sl.inv.trick('rockets'); }
    else if (way === 'spring') { sound('spring', { gain: g, toy: true }); sl.inv.trick('spring'); }
    else if (way === 'balloons') sound('balloons', { gain: g, toy: true });
    else if (way === 'crawler') { sound('crawler', { gain: g * 0.7, toy: true }); sl.inv.trick('crawler'); }
    else if (way === 'carpet') { sound('carpet', { gain: g, toy: true }); sl.inv.trick('carpet'); }
    else if (way === 'hoist') { sound('hoist', { gain: g, toy: true }); sl.inv.trick('hoist'); }
    const up = way === 'rockets' ? 0.55 : way === 'spring' ? 0.45 : way === 'balloons' ? 1.6 : 1.3;
    await tw(up, (q) => { if (still()) setCarrier(sl, way === 'spring' ? Math.sin(q * Math.PI / 2) : ease(q)); }); if (!still()) return;
    sl.tp.wag(1.2); await wait(0.7); if (!still()) return;
    await tw(0.9, (q) => { if (still()) setCarrier(sl, 1 - ease(q)); }); if (!still()) return; setCarrier(sl, 0); }
  const stopAct = (sl) => { actState.n++; actState.on = false; if (sl) setCarrier(sl, 0); };
  const acting = () => actState.on;

  // ---- what the model shows when the child points at a part that truly breaks a rule (at most 3 seconds) ----
  const fx = group(yard.root);
  async function soundRings(sl, id) { const c = partAnchor(sl, id); const rings = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.012, 6, 32), G('#ffffff', 1.1, { op: 0.9 })); m.position.copy(c); m.quaternion.copy(cam.quaternion); fx.add(m); return m; });
    sound(id === 'bell' ? 'bell' : id === 'horn' ? 'horn' : id === 'rockets' ? 'rockets' : 'crawler', { gain: 0.6 }); const ears = sl.tp.ears;
    await tw(1.8, (q) => { rings.forEach((m, i) => { const k = (q * 1.6 + i * 0.33) % 1; m.scale.setScalar(1 + k * 4); m.material.opacity = 0.9 * (1 - k); }); for (const [j, e] of ears.entries()) e.rotation.z = (j ? -1 : 1) * 1.1 * Math.min(1, q * 4); });
    rings.forEach((m) => fx.remove(m)); await wait(0.3); for (const [j, e] of ears.entries()) e.rotation.z = 0; }
  async function bounceOff(sl) { const tp = sl.tp, c = sl.inv.carrier; const home = tp.root.position.clone(); sound('spring', { gain: 0.5 });
    // the landing place: on the turntable beside the model, in the carrier's own frame
    const land = new THREE.Vector3(0.55, 0, 0.32); sl.g.localToWorld(land); c.worldToLocal(land);
    await tw(0.25, (q) => { tp.root.position.y = home.y + Math.sin(q * Math.PI / 2) * 0.25 / 0.42 * 0.3; tp.root.rotation.z = q * 0.6; });
    await tw(0.6, (q) => { tp.root.position.set(lerp(home.x, land.x, q), lerp(home.y + 0.18, land.y, q) + Math.sin(q * Math.PI) * 0.6, lerp(home.z, land.z, q)); tp.root.rotation.z = 0.6 + q * 5.6; });
    tp.root.rotation.z = 0; sound('bonk', { gain: 0.4 }); tp.sit(false); await wait(1.2); tp.root.position.copy(home); tp.sit(true); }
  let figure = null;
  async function stuckOnStairs(sl, id) { if (!figure) { figure = person(yard.root, { ...FOLK.bao }); figure.pose('basket'); }
    const way = sl.idea.parts.wayUp; const scale = sl.m.root.scale.x * 0.32; figure.root.scale.setScalar(scale);
    // the figure stands at the foot of the toy stairs (or of the carpet's own steps) and cannot get past the part on them
    const foot = way === 'carpet' ? new THREE.Vector3(0, 0, 0.62) : new THREE.Vector3(0.28, 0.0, 0.35); const parent = way === 'carpet' ? sl.inv.root : sl.m.root; parent.localToWorld(foot);
    figure.root.position.copy(foot); figure.face(Math.atan2(cam.position.x - foot.x, cam.position.z - foot.z) + (way === 'carpet' ? Math.PI : -1.1)); figure.root.visible = true;
    if (way === 'crawler') await tw(0.9, (q) => setCarrier(sl, 0.55 * ease(q)));
    sound('bonk', { gain: 0.35 }); await tw(1.6, (q) => { figure.root.rotation.z = Math.sin(q * 22) * 0.06; figure.root.position.y = foot.y + Math.abs(Math.sin(q * 11)) * 0.02; });
    figure.root.rotation.z = 0; await wait(0.3); figure.root.visible = false; if (way === 'crawler') setCarrier(sl, 0); }
  async function dullShake(sl) { const r0 = sl.m.root.rotation.y; await tw(0.6, (q) => { sl.m.root.rotation.y = r0 + Math.sin(q * 20) * 0.05 * (1 - q); }); sl.m.root.rotation.y = r0; }
  async function slowGo(sl) { stopAct(sl); await tw(1.8, (q) => setCarrier(sl, 0.45 * Math.sin(q * Math.PI))); setCarrier(sl, 0); }
  // a part shakes when the child points at it for a rule it does not break
  async function shakePart(sl, id) { const P = sl.inv.parts[id]; if (!P) return; const p0 = P.position.clone(); await tw(0.45, (q) => { P.position.x = p0.x + Math.sin(q * 40) * 0.05 * (1 - q); }); P.position.copy(p0); }
  // the picked part lifts a little
  function liftPart(sl, id, on) { const P = sl.inv.parts[id]; if (!P) return; if (on) { if (!P.userData.y0) P.userData.y0 = P.position.y; P.position.y = P.userData.y0 + 0.18; } else if (P.userData.y0 !== undefined) P.position.y = P.userData.y0; }

  // ---- the storm: Popper's lever, then six capsules in six seconds ----
  async function pullPopper() { const P0 = yard.popper; sound('rattle'); P0.rattle(1.4); await tw(0.35, (q) => P0.pull(ease(q))); await tw(0.4, (q) => P0.pull(1 - ease(q))); sound('hum', { gain: 0.6 }); }
  async function capsule(sl) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 12), M([COL.coral, COL.teal, COL.copper, '#86427a', COL.coral, COL.teal][sl.i], { shine: 90 })); c.castShadow = true; yard.root.add(c);
    const a = new THREE.Vector3(); yard.popper.tray.getWorldPosition(a); a.y += 0.12; const b = baseAnchor(sl); b.y += 0.12; sound('pock');
    await tw(0.5, (q) => { c.position.set(lerp(a.x, b.x, q), lerp(a.y, b.y, q) + Math.sin(q * Math.PI) * 0.7, lerp(a.z, b.z, q)); c.rotation.z = q * 9; });
    sound('pop', { gain: 0.5 }); await tw(0.22, (q) => { c.position.y = b.y + Math.sin(q * Math.PI) * 0.16; });
    await tw(0.16, (q) => c.scale.setScalar(1 + q * 1.6)); yard.root.remove(c); sl.shown = true; sl.m.root.visible = true; sl.pop = 0.05; await tw(0.3, (q) => { sl.pop = Math.max(0.05, ease(q) * (1 + Math.sin(q * Math.PI) * 0.18)); }); sl.pop = 1; }
  // the trapdoor: the front model drops through the hole with a slide whistle
  async function drop(sl, fast) { const c = baseAnchor(sl); hole.position.set(c.x, TOP + 0.075, c.z); if (!fast) { sound('clank', { gain: 0.4 }); await tw(0.25, (q) => { arm.rotation.z = -0.35 + 0.8 * q; hole.scale.setScalar(Math.max(0.001, q)); }); sound('whistle', { gain: 0.6 });
      const y0 = sl.m.root.position.y; await tw(0.55, (q) => { sl.m.root.position.y = y0 - q * q * 0.9; sl.pop = 1 - q * 0.6; }); sl.m.root.visible = false; sl.m.root.position.y = y0; sl.pop = 1; sound('splat', { gain: 0.25 });
      await tw(0.3, (q) => { arm.rotation.z = 0.45 - 0.8 * q; hole.scale.setScalar(Math.max(0.001, 1 - q)); }); } else sl.m.root.visible = false;
    sl.shown = false; }
  async function rise(sl, fast) { sl.shown = true; sl.m.root.visible = true; if (fast) { sl.pop = 1; return; } const c = baseAnchor(sl); hole.position.set(c.x, TOP + 0.075, c.z); hole.scale.setScalar(1); sound('pop', { gain: 0.6 });
    await tw(0.45, (q) => { sl.pop = ease(q); }); sl.pop = 1; hole.scale.setScalar(0.001); }
  // at the end the ideas still on the table drop back into Popper's globe
  async function swallow() { const g = new THREE.Vector3(); yard.popper.globe.getWorldPosition(g); g.y += 0.6; const live = slots.filter((sl) => sl.shown); sound('rattle', { gain: 0.8 }); yard.popper.rattle(1.6);
    const from = live.map((sl) => wpos(sl.m.root)); live.forEach((sl) => { sl.free = true; yard.root.attach(sl.m.root); });
    await tw(1.0, (q) => { const e = ease(q); live.forEach((sl, i) => { sl.m.root.position.set(lerp(from[i].x, g.x, e), lerp(from[i].y, g.y, e) + Math.sin(q * Math.PI) * 0.4, lerp(from[i].z, g.z, e)); sl.m.root.scale.setScalar(SIZE.small * (1 - 0.9 * e)); }); });
    live.forEach((sl) => { sl.m.root.visible = false; sl.shown = false; }); }

  const ticks = [];
  s.tick = (t, dt) => { yard.tick(t, dt); lay(); layRail(); for (const sl of slots) { sl.m.tick(t, dt); sl.tp.tick(t, dt); } if (figure) figure.tick(t, dt); for (const h of hung) if (h.toy.tick) h.toy.tick(t, dt); for (const f of ticks) f(t, dt); };

  // the people's places for the speech bubble, and the boxes of everything in pixels (for the play script's checks of the brief's sizes)
  const anchors = { junoHead: () => { const v = wpos(F.juno.head); v.y += 0.45; return v; }, junoFace: () => wpos(F.juno.head), popperLever: () => wpos(yard.popper.handle), slot: () => wpos(yard.popper.slot),
    trap: () => wpos(handle), clip: () => new THREE.Vector3(...at('clip', TOP + 0.08)), rim: () => { const v = new THREE.Vector3(...at('clip', TOP + 0.08)); return v; }, globe: () => wpos(yard.popper.globe), mango: () => wpos(mg.root) };
  const measure = () => { const out = {}; const things = { popper: yard.popper.root, juno: F.juno.root, junoHead: F.juno.head, mango: mg.root, turntable: TT, lever: LV };
    for (const sl of slots) if (sl.shown) things['m' + sl.i] = sl.m.root;
    for (const [k, ob] of Object.entries(things)) { const b = new THREE.Box3().setFromObject(ob); if (b.isEmpty()) continue; out[k] = pxBox(b); } return out; };
  return { s, yard, F, TT, slots, hung, setPlate, anchors, measure, partAnchor, standAnchor, baseAnchor, topAnchor, modelBox, modelBoxAll, frontness, turnTo, setFront, act, stopAct, acting, setCarrier,
    soundRings, bounceOff, stuckOnStairs, dullShake, slowGo, shakePart, liftPart, setPale, pullPopper, capsule, drop, rise, swallow, hang, unhang, restack, railBox, hookAt, slotPx, RAIL,
    setTrapHandle, screenAt, ticks, wpos, PHI, eye };
}

// a box in the world as a box of pixels on the screen [x0, y0, x1, y1]
export function pxBox(b) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const [px, py] = toView(new THREE.Vector3(x, y, z)); x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py); }
  return [Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1)]; }
// a world point in pixels of the picture (#view), with the stage's own camera
export function toView(v) { const r = view.getBoundingClientRect(); const [x, y] = project(v.x, v.y, v.z, r); return [x - r.left, y - r.top]; }
export { cam };
