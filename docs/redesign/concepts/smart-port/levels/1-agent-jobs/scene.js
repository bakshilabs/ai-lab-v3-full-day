// The place of Agent Jobs (BRIEF.md "Place, time and light", "The two cameras", "The trial hour"): Roll-call Square at 07:30 with the five agents,
// Marla, Finn and the "Nobody yet" rack in a row, and the view from a crane cab at the west end of the quay for the trial hour. Everything is the
// shared port's (../../port/): the agents, the people, the boxes, the ship, the tube and the sounds. This file only places them, moves them and
// gives the level the screen positions it needs. What happens to each box comes from port/sim.js jobs(), never from here.
import { THREE, mat, box, cyl, group, sign } from '../../port/mats.js';
import { portScene, portCamera, buildPort } from '../../port/port.js';
import { PLACES, PADS, BERTHS, QUAY_EDGE, SHIPS, CRANE_PLACES, sq, tideY } from '../../port/layout.js';
import { agent } from '../../port/agents.js';
import { person, cat, gull, seal, crab, mug } from '../../port/folk.js';
import { container, ship, lorry, carrier } from '../../port/boxes.js';
import { canister } from '../../port/tube.js';
import { sound } from '../../port/port-sound.js';
import { tw, wait, ease, glide, view, cam } from '../../../level-kit/stage.js';

export const HOUR = 7.5;
// the roll-call view: at a child's height, facing the row (the port's postcard for this level, widened so that the tags have room)
export const ROW_CAM = { eye: [-24.6, 1.2, 10.2], at: [-36, 1.55, 10.45], fov: 52 };
// the cab view: high over the water, out beyond the booms of cranes A and B, looking inland over Sea Otter, crane B, the pads, the yard and the gate
export const CAB_CAM = { eye: [-16, 36, 62], at: [-2, 0, -4], fov: 40 };
export const OWNERS = ['nobody', 'atlas', 'beacon', 'lofty', 'tally', 'rumble', 'marla'];
const F = new THREE.Vector2(ROW_CAM.at[0] - ROW_CAM.eye[0], ROW_CAM.at[2] - ROW_CAM.eye[2]).normalize(), RT = new THREE.Vector2(-F.y, F.x);
const rel = (r, f, y = 0) => [ROW_CAM.eye[0] + RT.x * r + F.x * f, y, ROW_CAM.eye[2] + RT.y * r + F.y * f];
// where each owner stands in the row: right of the line of sight by r, forward by f. anchor: the height just under the face, where the tags begin
// cols: how many columns of hooks the owner's tags hang in on the screen
export const ROW = {
  nobody: { r: -5.35, f: 5.6, anchor: 2.05, cols: 2, hooks: 9 },
  atlas: { r: -2.55, f: 5.5, anchor: 1.58, cols: 3, hooks: 9 },
  beacon: { r: -0.22, f: 5.2, anchor: 1.36, cols: 1, hooks: 3 },
  lofty: { r: 0.98, f: 5.3, anchor: 1.95, cols: 1, hooks: 3 },
  tally: { r: 1.95, f: 4.6, anchor: 1.16, cols: 1, hooks: 3 },
  rumble: { r: 2.95, f: 4.4, anchor: 0.9, cols: 1, hooks: 3 },
  marla: { r: 4.1, f: 4.2, anchor: 1.3, cols: 1, hooks: 1 },
};
// the posts of the trial hour (DIRECTION.md section 4): Beacon on its mast's pier, Lofty at the foot of crane B, Tally on the pads with its carrier,
// Rumble at the gate, Marla on Roll-call Square with Finn, Atlas at the Port Board
export const POSTS = {
  beacon: [-37.2, 0, 17.4], lofty: [-8.6, 0, 14.6], tally: [-1.0, 0, 5.2], rumble: [-0.6, 0, -18.6], atlas: [-31.5, 0, 9.0], marla: [-30.4, 0, 12.4], finn: [-29.6, 0, 13.4],
};
// the six boxes of Sea Otter, and where a box can be: on the ship, on a pad, in Long Stay, at the gate or on a lorry
const COLS = ['coral', 'teal', 'white', 'green', 'blue', 'violet'];
const SHIP_X = BERTHS.Middle.x - 4, SHIP_Z = QUAY_EDGE + SHIPS.seaOtter.w / 2 + 0.7;

export function makeWorld({ flag = 'stripes' } = {}) {
  const s = portScene(HOUR, { half: 46, centre: [-18, 0, 6] });
  portCamera(s, { eye: [...ROW_CAM.eye], at: [...ROW_CAM.at], fov: ROW_CAM.fov, near: 0.05 });
  const port = buildPort(s, { hour: HOUR, flag, near: [-24, 8], lorries: 4, cranes: { A: CRANE_PLACES.W1.x, B: CRANE_PLACES.M1.x, C: CRANE_PLACES.E2.x } });
  port.setClock(7, 30); port.board.set([]);
  const cast = [], tide = tideY(HOUR);
  const faceTo = (o, x, z, extra = 0) => { o.rotation.y = Math.atan2(x - o.position.x, z - o.position.z) + extra; return o; };
  const faceCam = (o, extra = 0) => faceTo(o, ROW_CAM.eye[0], ROW_CAM.eye[2], extra);
  // ---- the row ---------------------------------------------------------------------------------------------------------------------------
  const A = {};
  for (const n of ['atlas', 'beacon', 'lofty', 'tally', 'rumble']) { const R = ROW[n]; const a = agent(s.g, n, { at: rel(R.r, R.f), flag, mood: 'happy' }); faceCam(a); A[n] = a; cast.push(a); a.userData.home = a.position.clone(); a.userData.homeRot = a.rotation.y; }
  // Atlas's arms sag under nine tags at the start; each arm that loses its tag rises (armLoad sets how many each arm holds)
  const armRest = A.atlas.parts.arms.map((h) => h.a.rotation.x);
  const marla = person(s.g, 'marla', { at: rel(ROW.marla.r, ROW.marla.f), pose: 'lean', mood: 'smile' }); faceCam(marla, -0.25); marla.hold(mug(null), 'R', [0, -0.12, 0.08]); cast.push(marla);
  marla.userData.home = marla.position.clone(); marla.userData.homeRot = marla.rotation.y;
  const bol = group(s.g, ...rel(4.75, 3.5)); cyl(bol, 0, 0, 0, 0.28, 0.42, mat('#3a3f48', { rough: 0.45, metal: 0.5 }));
  const finn = person(s.g, 'finn', { at: rel(4.75, 3.5, 0.4), pose: 'sit', mood: 'grin' }); faceCam(finn, -0.35); cast.push(finn);
  finn.userData.home = finn.position.clone(); finn.userData.homeRot = finn.rotation.y; bol.userData.home = bol.position.clone();
  // the "Nobody yet" rack: a plain grey frame with a top rail and its small sign (the sign's words are the brief's)
  const rack = group(s.g, ...rel(ROW.nobody.r, ROW.nobody.f)); faceCam(rack); rack.name = 'Nobody yet'; const RM = mat('#8a8f96', { rough: 0.4, metal: 0.6 });
  for (const x of [-0.75, 0.75]) { box(rack, x, 0, 0, 0.09, 2.4, 0.09, RM); box(rack, x, 0, 0, 0.36, 0.06, 0.5, RM); }
  box(rack, 0, 2.3, 0, 1.6, 0.09, 0.09, RM); box(rack, 0, 1.25, -0.02, 1.5, 0.05, 0.05, RM);
  const rackSign = sign(rack, 'Nobody yet', 0, 2.62, 0.05, 1.3, { size: 60, ink: '#f4f2ec', bg: '#3a4150', pad: 14 });
  rack.userData.kind = 'sign';
  // gulls on the Port Board's top edge, Anchor asleep by the tower, a crab on the square
  const birds = [[-35.4, 5.45, 8.4], [-35.5, 5.45, 11.0, 'Chip'], [-35.4, 5.45, 13.6]].map(([x, y, z, nm]) => gull(s.g, { at: [x, y, z], turn: 1.6, name: nm }));
  const anchor = cat(s.g, { at: [-34.2, 0, 6.6], turn: 0.9 }); const crabby = crab(s.g, { at: rel(-1.2, 2.8, 0.02) }); const salty = seal(s.g, { at: [-22, tide, 23] });
  cast.push(...birds, anchor, crabby, salty);
  // ---- Sea Otter at the Middle berth, with the six boxes of the trial hour on her deck ------------------------------------------------------
  const otter = ship(s.g, 'seaOtter', { at: [SHIP_X, SHIP_Z], water: tide, boxes: [] }); cast.push(otter);
  const deckY = otter.deck + tide + 0.06;
  const deckAt = (i) => [SHIP_X - 2.0 + (i % 3) * 0 + Math.floor(i / 2) * (5.4 + 0.3) - 2.6, deckY, SHIP_Z + ((i % 2) - 0.5) * 2.4];
  const BX = COLS.map((c, i) => { const b = container(s.g, { colour: c, number: `0${i + 1}`, fridge: i === 2, frost: i === 2, at: deckAt(i), turn: 0 }); b.userData.i = i; cast.push(b); return b; });
  // the warm cold box: the same box without its frost and with a wet, beaded look (set when tag 6 is not done)
  const warmBox = container(s.g, { colour: 'white', number: '03', fridge: true, at: [0, -50, 0] }); warmBox.visible = false;
  // the six lorries in the lorry park beside the gate, each waiting for one box
  const lorrySpot = (i) => [6.0 + (i % 3) * 3.2, 0, -23.0 + Math.floor(i / 3) * 0.0 - (i >= 3 ? 9.2 : 0)];
  const lorries = [0, 1, 2, 3, 4, 5].map((i) => { const l = lorry(s.g, { at: lorrySpot(i), turn: -Math.PI / 2, colour: ['#1f7f86', '#2c5aa8', '#4f9a3f', '#7f5ac2', '#1f7f86', '#2c5aa8'][i] }); l.scale.set(0.98, 0.98, 0.98); cast.push(l); return l; });
  const car = carrier(s.g, { at: [PADS[2].x + 6.5, 0, PADS[2].z - 1], turn: Math.PI / 2 }); cast.push(car);
  // ---- the tick ----------------------------------------------------------------------------------------------------------------------------
  const extra = [];
  s.tick = (t, dt) => { port.tick(t, dt); for (const o of cast) o.tick && o.tick(t, dt); for (const f of extra) f(t, dt); if (s.sky) s.sky.tick(t, cam.position); };
  // ---- screen helpers -------------------------------------------------------------------------------------------------------------------
  const v3 = new THREE.Vector3();
  const toView = (p) => { v3.set(p[0], p[1], p[2]).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight]; };
  const ownerObj = (o) => (o === 'nobody' ? rack : o === 'marla' ? marla : A[o]);
  // the screen point under the owner's face where its tags begin, in the roll-call view
  const anchorOf = (o) => { const ob = ownerObj(o); return toView([ob.position.x, ROW[o].anchor, ob.position.z]); };
  // the rectangle an owner covers on the screen (for a drop or a click on its body)
  const box3 = new THREE.Box3();
  const rectOf = (o) => { const ob = ownerObj(o); box3.setFromObject(ob); const xs = [], ys = []; for (const x of [box3.min.x, box3.max.x]) for (const y of [box3.min.y, box3.max.y]) for (const z of [box3.min.z, box3.max.z]) { const [a, b] = toView([x, y, z]); xs.push(a); ys.push(b); } return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; };
  const headOf = (o) => { const ob = ownerObj(o); box3.setFromObject(ob); return toView([ob.position.x, box3.max.y, ob.position.z]); };

  // ---- Atlas's arms: each arm with a tag sags; one without rises a little, and the face brightens as the load goes ------------------------
  const armLoad = (n) => { A.atlas.parts.arms.forEach((h, i) => { const on = i < n; h.a.userData.want = armRest[i] + (on ? 0.32 : -0.28); });
    A.atlas.face(n >= 7 ? 'busy' : n >= 4 ? 'neutral' : 'happy'); };
  extra.push((t, dt) => { for (const h of A.atlas.parts.arms) { const w = h.a.userData.want; if (w !== undefined) h.a.rotation.x += (w - h.a.rotation.x) * Math.min(1, dt * 4); } });
  armLoad(9);

  // ---- putting everyone back in the row, and the boxes back on the ship --------------------------------------------------------------
  const lamp = (k) => A.atlas.parts.lamp.set(k);
  function home() { for (const o of [...Object.values(A), marla, finn]) { o.position.copy(o.userData.home); o.rotation.y = o.userData.homeRot; } bol.position.copy(bol.userData.home); finn.pose('sit');
    for (const a of Object.values(A)) { a.ask(false); a.face('happy'); a.userData.busy = 0; } lamp(0); marla.pose('lean'); }
  function boxesHome() { BX.forEach((b, i) => { if (b.parent !== s.g) s.g.add(b); b.position.set(...deckAt(i)); b.rotation.set(0, 0, 0); b.visible = true; }); warmBox.visible = false; warmBox.position.set(0, -50, 0); BX[2].visible = true; }
  // where a box stands for each place in jobs().boxes: on a lorry, on the ship, on a pad, at the gate, in Long Stay
  const lorryTop = (i) => { const p = lorrySpot(i); return [p[0] - 0.0, 0.9, p[2] + 1.0]; };
  const PADP = [PADS[1], PADS[2], PADS[3]];
  const padAt = (k) => { const p = PADP[k % 3]; return [p.x, 0.08 + Math.floor(k / 3) * 2.45, p.z]; };
  const gateAt = (k) => [-6.0 + (k % 3) * 0.0, 0.05 + Math.floor(k / 2) * 2.45, -15.0 + (k % 2) * 2.6];
  const longStay = [6.0, 0.05, -1.5];
  // where each of the six boxes ends, as jobs() left it: { p, turn, path } where path is the journey ('none' stays on the ship, 'pad' is lifted
  // to a pad, 'gate' and 'long' are lifted and then carried, 'lorry' goes the whole way). A box always stands on something
  function dests(res) { let lor = 0, pad = 0, gate = 0;
    return res.boxes.map((bx) => { const at = bx.at;
      if (at === 'lorry') return { p: lorryTop(lor++), turn: Math.PI / 2, path: 'lorry' };
      if (at === 'pad' || at === 'pads') return { p: padAt(pad++), turn: 0, path: 'pad' };
      if (at === 'gate') return { p: gateAt(gate++), turn: Math.PI / 2, path: 'gate' };
      if (at === 'longStay') return { p: longStay, turn: 0, path: 'long' };
      return { p: null, turn: 0, path: 'none' }; }); }
  function placeBoxes(res) { boxesHome(); dests(res).forEach((d, i) => { if (d.p) { BX[i].position.set(...d.p); BX[i].rotation.y = d.turn; } }); setWarm(res.warm); }
  function setWarm(w) { if (w) { warmBox.position.copy(BX[2].position); warmBox.rotation.copy(BX[2].rotation); warmBox.visible = true; BX[2].visible = false; } else { warmBox.visible = false; BX[2].visible = true; } }
  const boxPos = (i) => { const b = BX[i] && BX[i].visible ? BX[i] : warmBox; return [b.position.x, b.position.y + 1.2, b.position.z]; };

  // ---- the trial hour: 12 seconds (6 when it is run again), from the result of jobs() --------------------------------------------------------
  // events: what the level wants to know as the hour goes (to fill the spyglass and the bubbles): ev(name, data)
  async function trial(res, owners, { fast = false, ev = () => {}, me } = {}) {
    const K = fast ? 0.5 : 1, sp = (sec) => sec * K;
    home(); boxesHome();
    // "To your posts." The agents roll, climb and stride to their posts in two seconds while the camera rises to the cab view
    ev('posts');
    const from = {}; for (const n of ['beacon', 'lofty', 'tally', 'rumble', 'atlas']) from[n] = A[n].position.clone(); const mFrom = marla.position.clone(), fFrom = finn.position.clone();
    finn.pose('stand'); marla.pose('walk', 0.4);
    const to = { beacon: POSTS.beacon, lofty: POSTS.lofty, tally: POSTS.tally, rumble: POSTS.rumble, atlas: POSTS.atlas };
    glide({ eye: CAB_CAM.eye, at: CAB_CAM.at, fov: CAB_CAM.fov }, sp(2));
    await tw(sp(2), (k) => { const e = ease(k); for (const n of Object.keys(to)) { const a = A[n]; a.position.lerpVectors(from[n], new THREE.Vector3(...to[n]), e); a.position.y = Math.sin(k * Math.PI) * 0.15; }
      marla.position.lerpVectors(mFrom, new THREE.Vector3(...POSTS.marla), e); finn.position.lerpVectors(fFrom, new THREE.Vector3(...POSTS.finn), e); bol.position.y = -5; });
    if (me && me()) return false;
    for (const n of Object.keys(to)) { faceTo(A[n], -4, 8); A[n].position.y = 0; } faceTo(A.rumble, -4, 0); faceTo(A.beacon, SHIP_X, SHIP_Z); faceTo(marla, -3, 9); faceTo(finn, -3, 9); marla.pose('stand'); finn.pose('point');
    // the clock runs from 07:30 to 08:30 over the remaining ten seconds
    const T0 = performance.now(), dur = sp(10) * 1000; let clockOn = true; extra.push(() => { if (!clockOn) return; const k = Math.min(1, (performance.now() - T0) / dur); const m = 30 + Math.round(k * 60); port.setClock(7 + Math.floor(m / 60), m % 60); if (k >= 1) clockOn = false; });
    // an agent given a job that does not fit goes to where the job is, looks, raises its flag and says its sentence (one at a time, in order)
    const JOB_PLACE = { 1: [SHIP_X + 4, 0, QUAY_EDGE - 1.8], 2: [SHIP_X - 2, 0, QUAY_EDGE - 1.8], 3: [CRANE_PLACES.M1.x - 2.5, 0, 14.5], 4: [CRANE_PLACES.M1.x + 2.5, 0, 14.5], 5: [PADS[1].x, 0, PADS[1].z - 3.2], 6: [PADS[2].x + 1.5, 0, PADS[2].z - 3.2], 7: [-4, 0, -16.5], 8: [-1, 0, -16.5], 9: [PADS[2].x - 1.5, 0, PADS[2].z + 2.8] };
    const wrong = []; for (let t = 1; t <= 9; t++) { const o = owners[t]; if (o && o !== 'nobody' && o !== 'atlas' && !res.done[t] && !wrong.find((w) => w.o === o)) wrong.push({ o, t }); }
    const stopAt = res.stoppedAt, n = res.through || 0;
    // the boxes: one at a time through each hand-off, each starting after the one in front of it
    const D = dests(res), go = D.map((d, i) => ({ ...d, i })).filter((d) => d.path !== 'none'), slot = go.length > 1 ? sp(6.4) / (go.length - 1) : 0;
    const boxRuns = go.map((d, j) => (async () => { await wait(sp(0.3) + j * slot); if (me && me()) return; await moveBox(d, sp, ev); })());
    // canisters at each hand-off, whistling along the tube (Beacon -> Lofty -> Tally -> Rumble), as long as there is work at that hand-off
    const tubeRuns = (async () => { const legs = [['beacon', 'lofty'], ['lofty', 'tally'], ['tally', 'rumble']]; const fr = stationFracs(port);
      for (let k = 0; k < Math.max(1, Math.min(4, n || 1)); k++) { const slot = sp(1.6); for (let L = 0; L < legs.length; L++) { if (stopAt && L >= ['ship', 'crane', 'pads', 'gate'].indexOf(stopAt)) break; const [a, b] = legs[L]; sound('tubeOut', { gain: 0.5 }); port.tube.send('main', { from: fr[a], to: fr[b], sec: sp(1.1) }).then(() => sound('tubeIn', { gain: 0.5 })); await wait(sp(0.45)); } await wait(sp(slot)); } })();
    // Atlas shuttles from place to place with its lamp while it holds jobs; its other jobs wait
    const atlasRun = (async () => { if (!res.atlasTags) return; A.atlas.userData.busy = 1; lamp(0.9); const stops = [[-8, 0, 12], [-3, 0, 4], [-3, 0, -14], [-8, 0, 12]]; let p = A.atlas.position.clone();
      for (const q of stops) { const Q = new THREE.Vector3(...q), P0 = p.clone(); faceTo(A.atlas, Q.x, Q.z); await tw(sp(2.2), (k) => { A.atlas.position.lerpVectors(P0, Q, ease(k)); }); p = Q; if (me && me()) return; } })();
    // the agents with a job that does not fit: one after another
    const wrongRun = (async () => { await wait(sp(1.2)); for (const w of wrong) { if (me && me()) return; const a = w.o === 'marla' ? marla : A[w.o]; const P0 = a.position.clone(), Q = new THREE.Vector3(...JOB_PLACE[w.t]);
        faceTo(a, Q.x, Q.z); if (w.o === 'marla') marla.pose('walk', 0.5); await tw(sp(1.1), (k) => { a.position.lerpVectors(P0, Q, ease(k)); }); if (w.o === 'marla') marla.pose('stand');
        faceTo(a, CAB_CAM.eye[0], CAB_CAM.eye[2]); if (a.ask) { a.ask(true); a.face('wonder'); } sound('hm', { gain: 0.7 }); ev('flag', { who: w.o, tag: w.t }); await wait(sp(1.3)); } })();
    // box 05: Marla walks to the pad, opens the door, reads the note inside and writes a new slip; or Atlas guesses from the outside of the box
    const b05 = (async () => { if (res.box05 === 'right') { await wait(sp(3.4)); if (me && me()) return; const P0 = marla.position.clone(), Q = new THREE.Vector3(PADS[2].x + 3.3, 0, PADS[2].z + 0.4); faceTo(marla, Q.x, Q.z); marla.pose('walk', 0.5);
        await tw(sp(1.6), (k) => { marla.position.lerpVectors(P0, Q, ease(k)); }); marla.pose('reach'); faceTo(marla, PADS[2].x, PADS[2].z); ev('marla05'); await wait(sp(1.6)); marla.pose('stand'); }
      else if (res.box05 === 'wrongRow') { await wait(sp(4.6)); if (me && me()) return; ev('atlas05'); } else if (res.box05 === 'waiting') { await wait(sp(5)); ev('waiting05'); } })();
    await Promise.all([...boxRuns, tubeRuns, atlasRun, wrongRun, b05, wait(sp(10))]);
    if (me && me()) return false;
    clockOn = false; port.setClock(8, 30);
    placeBoxes(res);
    if (res.stoppedAt) sound('bonk', { gain: 0.6 });
    return true; }
  // one box's journey: lifted off the ship by the crane, set on a pad, carried to the gate, loaded on a lorry (only as far as the result allows)
  async function moveBox(d, sp, ev) { const b = BX[d.i];
    const hop = async (to, sec, h) => { const P0 = b.position.clone(), Q = new THREE.Vector3(...to); await tw(sp(sec), (k) => { b.position.lerpVectors(P0, Q, ease(k)); b.position.y += Math.sin(k * Math.PI) * h; }); };
    const padSpot = [PADS[1 + (d.i % 3)].x, 0.08, PADS[1 + (d.i % 3)].z];
    ev('box', { i: d.i, leg: 'lift' }); sound('crane', { gain: 0.35 }); await hop(d.path === 'pad' ? d.p : padSpot, 1.1, 6); sound('bong', { pitch: COLS[d.i], gain: 0.5 });
    if (d.path === 'pad') return;
    ev('box', { i: d.i, leg: 'carry' });
    if (d.path !== 'lorry') { b.rotation.y = d.turn; await hop(d.p, 1.2, 2.6); sound(d.path === 'gate' ? 'bonk' : 'bong', { pitch: COLS[d.i], gain: 0.4 }); return; }
    await hop([-3.2, 0.06, -15.5], 1.1, 2.6); ev('box', { i: d.i, leg: 'load' }); b.rotation.y = Math.PI / 2; await hop(d.p, 0.8, 1.4); sound('bong', { pitch: COLS[d.i], gain: 0.5 }); }

  // ---- Atlas's new job: the Port Board ------------------------------------------------------------------------------------------------------
  function boardOn() { port.board.set(['', '', '      SMART PORT', '', '         08:30']); sound('flaps', { gain: 0.8 }); A.atlas.userData.busy = 1; A.atlas.face('proud'); }

  return { s, port, A, marla, finn, rack, rackSign, otter, BX, lorries, car, cast, birds, anchor, crab: crabby, salty, toView, anchorOf, rectOf, headOf, ownerObj, armLoad, home, boxesHome, placeBoxes, boxPos, trial, boardOn, lamp, faceTo, faceCam, POSTS, extra };
}

// the fraction along the tube's main route at each agent's station, measured by sampling
function stationFracs(port) { const path = port.tube.routes.main, st = port.tube.stations, out = {}; const N = 400, pts = []; for (let i = 0; i <= N; i++) pts.push(path.getPointAt(i / N));
  for (const n of ['beacon', 'lofty', 'tally', 'rumble']) { const at = st[n].at; let best = 0, bd = Infinity; pts.forEach((p, i) => { const d = (p.x - at.x) ** 2 + (p.z - at.z) ** 2; if (d < bd) { bd = d; best = i; } }); out[n] = best / N; } return out; }
