// Crazy Brief's picture (levels/1-crazy-brief/BRIEF.md, "Place, time and light" and "The camera"): Tower Court at 9:30, one camera that does not
// move, at a child's eye height, looking north at the south face of the tower. The yard is the shared one (../../yard/); this file only places the
// yard's people and things for this camera, adds the level's own prop (the shelf across Popper's stand) and plays the short scenes of the level.
// Nothing here is a person, dog, part or idea of its own: they all come from the yard.
import { THREE, cam, view, tw, wait, project } from '../../../level-kit/stage.js';
import { newScene } from '../../../level-kit/stage.js';
import { buildYard, TOWER } from '../../yard/yard.js';
import { HOURS } from '../../yard/layout.js';
import { M, COL, box, group } from '../../yard/mats.js';
import { pickle as makePickle } from '../../yard/folk.js';
import { invention, toyStairs } from '../../yard/parts.js';
import { IDEA, SAMPLES, oddModel } from '../../yard/popper.js';
import { sound } from '../../yard/yard-sound.js';

// ---- the camera (QUESTIONS.md, Crazy Brief: the brief's sizes of the people and the door in full view decide it) ------------------------------
export const CAM = { eye: [11.4, 1.35, -3.2], at: [9.8, 2.2, -12.0], fov: 56 };   // handover pass: at.y 2.6 -> 2.2, so Pickle is not cut by the band
// ?tune={...} replaces the camera's and the places' numbers, for the builder's checks of the layout only
const TUNE = (() => { try { return JSON.parse(new URLSearchParams(location.search).get('tune') || '{}'); } catch (e) { return {}; } })();
if (TUNE.cam) Object.assign(CAM, TUNE.cam);
const DESIGN_ASPECT = 1280 / 520;
const T = TOWER, ST = T.stairs, Z_OUT = T.face + 1.2 + ST.width / 2;   // the flights stand at z = Z_OUT
export const FLIGHT = { x0: ST.x1, x1: ST.x2, z: Z_OUT };              // the first flight rises from x0 at the ground to x1 at the first landing (y 4)
const onFlight = (k) => [FLIGHT.x0 + (FLIGHT.x1 - FLIGHT.x0) * k, 4 * k + 0.02, FLIGHT.z];

// a point on the ground at horizontal distance d from the eye, on the line of sight whose place across the picture is fx (−0.5 left edge, 0.5 right edge)
const ghostCam = new THREE.PerspectiveCamera(CAM.fov, DESIGN_ASPECT, 0.1, 400); ghostCam.position.set(...CAM.eye); ghostCam.lookAt(...CAM.at); ghostCam.updateMatrixWorld();
export function spot(d, fx, y = 0) { const v = new THREE.Vector3(fx * 2, 0, 0.5).unproject(ghostCam).sub(ghostCam.position); v.y = 0; v.normalize(); return [CAM.eye[0] + v.x * d, y, CAM.eye[2] + v.z * d]; }
export const toward = (q, p) => Math.atan2(p[0] - q[0], p[2] - q[2]);
const EYE = CAM.eye;

// where everyone stands (distance from the eye, place across the picture): the left third the machines, the middle the people, the right the stairs
export const PLACE = {
  // handover pass, 15 Dec 2026: popper -0.40 -> -0.365 (was cut by the left edge), nanDot 0.04 -> 0.055 (clear of the tickets' column),
  // pickle [3.3, 0.17] -> [3.6, 0.205] (was cut by the band and then hidden by the trolley), fizz [5.0, 0.43] -> [5.6, 0.38] (was cut by the right edge)
  popper: [8.5, -0.365], shelf: [4.8, -0.385], before: [4.6, -0.43], now: [4.6, -0.335],
  board: [5.6, -0.18],
  // PROUD-PLAN item 6: everyone stands further back, so that Pickle is whole above the band and every ring lies round feet that can be seen;
  // Juno at the right, clear of Ms Fizz, and the soup machine moved out from behind Ms Fizz (were nanDot [3.2, 0.055], pickle [3.6, 0.205],
  // trolley [3.0, 0.12], juno [3.3, 0.33], fizz [5.6, 0.38], soup [8.5, 0.25])
  nanDot: [4.2, 0.06], pickle: [4.7, 0.2], trolley: [3.9, 0.12], bench: [5.4, 0.14],
  juno: [5.4, 0.39], fizz: [7.0, 0.265], soup: [8.5, 0.17],
};
const JUNO_TURN = 0.7, PK_TURN = 0.7;   // PROUD-PLAN item 6: turns away from facing the camera squarely (three quarters)
const BOARD_TALL = 1.45, SAMPLE_K = 0.58, SHELF_H = 1.22;   // handover pass, 15 Dec 2026: samples larger, shelf higher so their tags stay above the band (were 0.42 and 0.98)
if (TUNE.place) Object.assign(PLACE, TUNE.place);

export function makeWorld(o = {}) {
  const s = newScene(40); Object.assign(s, { eye: [...CAM.eye], at: [...CAM.at], fov: CAM.fov, minAspect: 1.6 });
  const yard = buildYard(s, { hour: HOURS.brief, paint: o.paint, stamp: o.stamp, lever: 'press' });
  const F = yard.folk, P = (k, y = 0) => spot(PLACE[k][0], PLACE[k][1], y);
  // the people who are not in this level's picture go about the fair out of sight
  for (const k of ['soupA', 'soupB', 'gus', 'tin', 'inv1', 'inv2', 'inv3', 'inv4']) if (F[k]) F[k].at(0, -60, 0);
  // Popper at the far left, its lever turned towards the camera
  const pp = P('popper'); yard.popper.at(...pp).face(toward(pp, EYE) - 0.62);
  // the Brief Board beside it, turned square to the camera and made tall enough for its reels and clips
  const bp = P('board'); const BB = yard.court.board; BB.position.set(bp[0], 0, bp[2]); BB.rotation.y = toward(bp, EYE); BB.scale.set(1, BOARD_TALL, 1);
  // PROUD-PLAN item 6: the title must be wholly seen or wholly absent. Seen, it needs the reels moved down by about 70 pixels, and then the third
  // clip runs off the board (tried with the board 1.6 and 1.75 tall, pictures pr6-t2 to pr6-t6); so the painted title "Brief" is not shown in this
  // level, where the reels and clips cover the whole chalk face, and Florence names the board in her words
  for (const c of yard.court.boardFace.children) if (Math.abs(c.position.y - 2.1) < 0.01) c.visible = false;
  // Nan Dot, her trolley (the vet's card turned to the camera) and her bench; Pickle at the foot of the stairs, side on, looking up
  const np = P('nanDot'); F.nanDot.at(...np).face(toward(np, EYE) - 0.35).pose('stand');
  const tp = P('trolley'); const TR = yard.court.trolley; TR.position.set(tp[0], 0, tp[2]); TR.rotation.y = toward(tp, EYE) - Math.PI / 2 - 0.15;
  const benchP = P('bench'); const BE = yard.court.bench; BE.position.set(benchP[0], 0, benchP[2]); BE.rotation.y = toward(benchP, EYE);
  // Pickle rides in two groups of the level's own (a place and a tilt), because his own body is set by the yard every picture
  const pk = F.pickle, pkHome = P('pickle'); const pkPlace = group(yard.root), pkTilt = group(pkPlace); pkTilt.add(pk.root); pk.root.position.set(0, 0, 0); pk.root.rotation.set(0, 0, 0);
  // Juno in the right foreground turned to Pickle, Ms Fizz behind her shoulder, the soup machine across the way in the gap at the right
  // PROUD-PLAN item 6: Juno turned to the camera by three quarters, standing where she covers nobody
  const junoYaw = () => toward(jp, EYE) + (TUNE.junoTurn ?? JUNO_TURN);
  const jp = P('juno'); F.juno.at(...jp).face(junoYaw()).pose('hips');
  const fp = P('fizz'); F.fizz.at(...fp).face(toward(fp, EYE) - 0.3).pose('hold');
  const sp = P('soup'); yard.soupMachine.position.set(sp[0], 0, sp[2]); yard.soupMachine.rotation.y = toward(sp, EYE);
  // Mango half-way up the first flight; Mr Bao is inside his door until his scene
  const mg = F.mango; const mangoHome = onFlight(0.5); mg.at(...mangoHome).face(Math.PI / 2);
  F.bao.at(T.doors.bao.x, -60, T.face + 0.6);
  yard.setClock('9:30');
  // Mr Bao's door swings on a hinge of the level's own (the yard's door is one leaf with no hinge)
  const door = yard.tower.baoDoor, hinge = group(door.parent, door.position.x - 0.55, door.position.y, door.position.z); door.parent.remove(door); hinge.add(door); door.position.set(0.55, 0, 0);

  // ---- the shelf across Popper's stand, the level's own prop, for the two samples ----
  const sh = P('shelf'), shelf = group(yard.root, sh[0], 0, sh[2], toward(sh, EYE)); const SHELF_Y = SHELF_H;
  box(shelf, 0, SHELF_Y, 0, 1.95, 0.09, 0.62, M('#b23a30', { shine: 30 })); box(shelf, 0, SHELF_Y + 0.09, 0.3, 1.95, 0.05, 0.04, M(COL.copper, { shine: 80 }));
  for (const x of [-0.9, 0.9]) box(shelf, x, 0, 0, 0.1, SHELF_Y, 0.5, M('#8e2f27'));

  // ---- Pickle's two places ----
  // PROUD-PLAN item 6: his face towards the child (was side on, facing the stairs, Math.PI / 2)
  const pkHomeYaw = toward(pkHome, EYE) + (TUNE.pkTurn ?? PK_TURN);
  const pickleHome = () => { pkPlace.position.set(pkHome[0], 0, pkHome[2]); pkPlace.rotation.set(0, pkHomeYaw, 0); pkTilt.rotation.set(0, 0, 0); pkTilt.position.set(0, 0, 0); pkTilt.scale.set(1, 1, 1); pk.sit(true).lookUp(1); };
  pickleHome();

  const ticks = [];
  s.tick = (t, dt) => { yard.tick(t, dt); for (const f of ticks) f(t, dt); };

  // ---- the short scenes. Each one gives back a promise; a scene that is started again while it plays is cut short and starts afresh ----
  let pkN = 0, nanN = 0, baoN = 0, junoN = 0, mangoN = 0;
  const lerp = (a, b, k) => a + (b - a) * k, ease = (k) => k * k * (3 - 2 * k);
  const moveTo = async (grp, from, to, sec, yawTo, me, now, legs) => { await tw(sec, (k) => { if (me !== now()) return; const e = ease(k); grp.position.set(lerp(from[0], to[0], e), lerp(from[1], to[1], e), lerp(from[2], to[2], e)); if (legs) legs(k * sec); if (yawTo !== undefined) grp.rotation.y = yawTo; }); };
  const footOfStairs = [FLIGHT.x0 - 0.65, 0, FLIGHT.z];

  // Pickle: he trots to the foot of the stairs, puts his front paws on the first step, paddles, slides back, sighs, and trots back
  async function pickleClimb(k = 1) { const me = ++pkN, now = () => pkN; pickleHome(); pk.sit(false).lookUp(0.6); const from = [...pkHome], yaw = toward(from, footOfStairs);
    pkPlace.rotation.y = yaw; await moveTo(pkPlace, from, footOfStairs, 1.0 / k, yaw, me, now); if (me !== pkN) return;
    pkPlace.rotation.y = Math.PI / 2; sound('whimper', { gain: 0.6 });
    await tw(0.35 / k, (q) => { if (me === pkN) { pkTilt.rotation.x = -0.55 * ease(q); pkTilt.position.y = 0.06 * q; } });
    await tw(0.9 / k, (q) => { if (me === pkN) { pkTilt.rotation.x = -0.55 + Math.sin(q * 26) * 0.05; pkTilt.position.z = Math.sin(q * 26) * 0.03; } }); if (me !== pkN) return;
    sound('whistle', { gain: 0.5 }); await tw(0.35 / k, (q) => { if (me === pkN) { pkTilt.rotation.x = -0.55 * (1 - ease(q)); pkTilt.position.y = 0.06 * (1 - q); pkPlace.position.x = footOfStairs[0] - 0.25 * q; } });
    sound('whimper', { gain: 0.4 }); pk.sit(true); await wait(0.35 / k); if (me !== pkN) return; pk.sit(false);
    const back = [pkPlace.position.x, 0, pkPlace.position.z], yb = toward(back, pkHome); await moveTo(pkPlace, back, pkHome, 0.95 / k, yb, me, now); if (me !== pkN) return; pickleHome(); }

  // Pickle shoots under the bench at a bang; only his nose shows; after three seconds he comes out again
  const underBench = () => { const b = BE.position, a = BE.rotation.y; return [b.x - Math.cos(a) * 0.1 + Math.sin(a) * -0.05, 0, b.z + Math.sin(a) * 0.1 - 0.05]; };
  async function pickleHide(k = 1, hideFor = 3) { const me = ++pkN, now = () => pkN; pickleHome(); pk.sit(false).lookUp(0); const ub = underBench(), from = [...pkHome];
    const yaw = toward(from, ub); await tw(0.35 / k, (q) => { if (me !== pkN) return; const e = ease(q); pkPlace.position.set(lerp(from[0], ub[0], e), 0, lerp(from[2], ub[2], e)); pkPlace.rotation.y = yaw; pkTilt.scale.y = 1 - 0.3 * e; }); if (me !== pkN) return;
    pkPlace.rotation.y = toward(ub, EYE); sound('whimper', { gain: 0.35 }); await wait(hideFor / k); if (me !== pkN) return; pkTilt.scale.y = 1;
    await moveTo(pkPlace, [...ub], pkHome, 0.6 / k, toward(ub, pkHome), me, now); if (me !== pkN) return; pickleHome(); }

  // Nan Dot bends to pick Pickle up, stops, holds her back and straightens
  async function nanBend(k = 1) { const me = ++nanN, N = F.nanDot; N.face(toward(np, pkHome)).pose('stand');
    await tw(0.9 / k, (q) => { if (me === nanN) { N.torso.rotation.x = 0.06 + 0.55 * ease(q); N.LA.rotation.x = N.RA.rotation.x = -0.9 * ease(q); } }); if (me !== nanN) return;
    await wait(0.25 / k); if (me !== nanN) return; N.pose('back'); sound('hm', { gain: 0.5 });
    await tw(0.9 / k, (q) => { if (me === nanN) N.torso.rotation.x = 0.61 - 0.55 * ease(q); }); if (me !== nanN) return;
    await wait(0.5 / k); if (me !== nanN) return; N.pose('stand').face(toward(np, EYE) - 0.35); }

  // the vet's card swings round on the trolley's handle (the large card is drawn over the picture by the level)
  async function vetSwing(k = 1) { const vc = yard.court.vetCard; await tw(0.6 / k, (q) => { vc.rotation.y = Math.sin(q * Math.PI * 2) * 0.9 * (1 - q); }); vc.rotation.y = 0; }

  // the soup machine's lid goes pop and lands back with a clang
  async function soupPop(k = 1) { const toy = yard.toys.find((t) => t.kind === 'soup'); sound('pock'); if (toy) toy.t = 0.9; await wait(0.45 / k); sound('clank', { gain: 0.8 }); }

  // Mr Bao comes out with his laundry basket and walks down the whole flight; o.say(true) when he passes Nan Dot and Pickle
  const walkLegs = (p, sp = 9) => (t) => { p.L.rotation.x = Math.sin(t * sp) * 0.5; p.R.rotation.x = -Math.sin(t * sp) * 0.5; };
  async function baoWalk(k = 1, cb = {}) { const me = ++baoN, now = () => baoN, B = F.bao; B.pose('basket');
    const doorAt = [T.doors.bao.x, 4.02, T.face + 0.45]; B.at(...doorAt).face(Math.PI / 2); sound('clank', { gain: 0.3 });
    await tw(0.35 / k, (q) => { if (me === baoN) hinge.rotation.y = -1.6 * ease(q); });
    const pts = [doorAt, [FLIGHT.x1 - 0.2, 4.02, T.face + 0.8], [FLIGHT.x1, 4.02, FLIGHT.z], onFlight(0), [FLIGHT.x0 - 1.2, 0.02, FLIGHT.z + 0.4]];
    const secs = [0.55, 0.3, 1.9, 0.5];
    for (let i = 0; i < secs.length; i++) { const a = pts[i], b = pts[i + 1]; const yaw = Math.atan2(b[0] - a[0], b[2] - a[2]); B.root.rotation.y = yaw;
      if (i === 2) sound('tick', { gain: 0.6 });
      await tw(secs[i] / k, (q) => { if (me !== baoN) return; B.at(lerp(a[0], b[0], q), lerp(a[1], b[1], q), lerp(a[2], b[2], q)); walkLegs(B)(q * secs[i]); if (i === 2 && q > 0.1 && Math.floor(q * 14) !== Math.floor((q - 0.02) * 14)) sound('tick', { gain: 0.35, toy: true }); });
      if (me !== baoN) return; if (i === 0) hinge.rotation.y = 0; }
    B.face(toward(B.root.position.toArray(), EYE)); B.L.rotation.x = B.R.rotation.x = 0; if (cb.say) cb.say(B); B.wave(1.0);
    await wait(0.6 / k); if (me !== baoN) return;
    // he walks on round the tower's corner and out of sight
    const c0 = B.root.position.toArray(), c1 = [T.x1 - 0.8, 0.02, FLIGHT.z + 0.2], c2 = [T.x1 - 0.8, 0.02, T.z - 2];
    for (const [a, b, sec] of [[c0, c1, 1.6], [c1, c2, 1.0]]) { B.root.rotation.y = Math.atan2(b[0] - a[0], b[2] - a[2]); await tw(sec / k, (q) => { if (me === baoN) { B.at(lerp(a[0], b[0], q), 0.02, lerp(a[2], b[2], q)); walkLegs(B)(q * sec); } }); if (me !== baoN) return; }
    B.at(T.doors.bao.x, -60, T.face + 0.6); if (cb.gone) cb.gone(); }

  // Juno runs a few steps towards the stairs and back (the sample of the Pogo Lift)
  async function junoRun(k = 1) { const me = ++junoN, J = F.juno, a = [...jp], b = [jp[0] - 0.5, 0, jp[2] - 1.4];
    J.pose('stand'); for (const [p, q, sec] of [[a, b, 0.7], [b, a, 0.7]]) { J.root.rotation.y = Math.atan2(q[0] - p[0], q[2] - p[2]);
      await tw(sec / k, (u) => { if (me === junoN) { J.at(lerp(p[0], q[0], u), Math.abs(Math.sin(u * 12)) * 0.06, lerp(p[2], q[2], u)); walkLegs(J, 16)(u * sec); } }); if (me !== junoN) return; }
    J.L.rotation.x = J.R.rotation.x = 0; J.at(...jp).face(junoYaw()).pose('hips'); }

  // Mango trots down to the foot and up the whole flight with no trouble, and back to her place half-way up
  async function mangoTrot(k = 1) { const me = ++mangoN; const legs = (u) => { mg.root.position.y += Math.abs(Math.sin(u * 30)) * 0.03; };
    for (const [a, b, sec] of [[0.5, 0, 0.7], [0, 1, 1.5], [1, 0.5, 0.8]]) { mg.face(b > a ? Math.PI / 2 : -Math.PI / 2);
      await tw(sec / k, (u) => { if (me !== mangoN) return; mg.at(...onFlight(lerp(a, b, u))); legs(u); }); if (me !== mangoN) return; if (b === 1) { mg.poke(); await wait(0.5 / k); if (me !== mangoN) return; } }
    mg.at(...mangoHome).face(Math.PI / 2); }

  // ---- the samples: each made by row 5 stands on a small copy of the stairs with a toy Pickle; the others are block models ----
  const shelfTop = SHELF_Y + 0.14;
  function sampleModel(sample, where) { const at = spot(PLACE[where][0], PLACE[where][1], shelfTop); const root = group(yard.root, at[0], at[1], at[2], toward(at, EYE)); let move = () => {}, tick = () => {};
    if (sample.parts) { const k = SAMPLE_K; const st = toyStairs(root); st.root.scale.setScalar(0.72 * k); st.root.position.set(0.06, 0, -0.22);
      const inv = invention(root, sample.parts, { scale: 0.42 * k }); inv.root.position.set(-0.22, 0, 0.05); const tp = makePickle(inv.carrier); tp.at(0, inv.seatAt.y, 0).face(Math.PI / 2); tp.sit(true);
      tick = (t, dt) => { inv.tick(t, dt); tp.tick(t, dt); };
      const way = sample.parts.wayUp;
      move = async () => { if (way === 'rockets') { sound('rockets', { gain: 0.5 }); inv.trick('rockets'); await tw(0.45, (q) => inv.lift(0.34 * ease(q))); await wait(0.25); await tw(0.6, (q) => inv.lift(0.34 * (1 - q * q))); }
        else if (way === 'spring') { sound('spring', { gain: 0.6 }); inv.trick('spring'); await tw(0.3, (q) => inv.lift(0.55 * Math.sin(q * Math.PI / 2))); await tw(0.55, (q) => inv.lift(0.55 * (1 - q) + Math.abs(Math.sin(q * 9)) * 0.04 * (1 - q))); }
        else if (way === 'balloons') { sound('balloons', { gain: 0.5 }); await tw(1.4, (q) => inv.lift(0.3 * Math.sin(q * Math.PI))); }
        else if (way === 'carpet') { sound('carpet', { gain: 0.6 }); inv.trick('carpet'); const c = inv.carrier, c0 = c.position.clone(); await tw(1.4, (q) => { const e = Math.sin(q * Math.PI); c.position.set(c0.x, c0.y + e * 0.9, c0.z - e * 1.2); }); c.position.copy(c0); }
        else { inv.trick(way); await wait(0.6); } };
      return { root, tick, move, sample, inv }; }
    // a block model: the idea for nobody, the other samples, or the thimble on a string beside a toy Pickle many times too big
    const m = oddModel(root, sample.id, { scale: 0.55 }); m.root.position.set(sample.id === 'pocketLift' ? -0.25 : 0, 0, 0); tick = m.tick;
    if (sample.id === 'pocketLift') { const tp = makePickle(root); tp.root.scale.setScalar(0.42); tp.at(0.2, 0, 0.05).face(Math.PI / 2).sit(true); const t0 = tick; tick = (t, dt) => { t0(t, dt); tp.tick(t, dt); }; }
    move = async () => { await tw(0.5, (q) => { m.root.rotation.y = Math.sin(q * Math.PI * 2) * 0.4; }); m.root.rotation.y = 0; };
    return { root, tick, move, sample }; }
  // a sample drops into Popper's globe and is gone
  async function intoGlobe(m) { const from = m.root.position.clone(), g = new THREE.Vector3(); yard.popper.globe.getWorldPosition(g); g.y += 0.6; const s0 = m.root.scale.x;
    await tw(0.7, (q) => { const e = ease(q); m.root.position.set(lerp(from.x, g.x, e), lerp(from.y, g.y, e) + Math.sin(q * Math.PI) * 0.5, lerp(from.z, g.z, e)); m.root.scale.setScalar(s0 * (1 - 0.85 * e)); });
    m.root.parent && m.root.parent.remove(m.root); }
  async function slideAcross(m, to) { const from = m.root.position.clone(), at = spot(PLACE[to][0], PLACE[to][1], shelfTop); await tw(0.45, (q) => { const e = ease(q); m.root.position.set(lerp(from.x, at[0], e), at[1], lerp(from.z, at[2], e)); }); }
  // a capsule pops from Popper's chute, flies to the shelf and opens into the model
  async function capsuleTo(where) { const c = new THREE.Mesh(new THREE.SphereGeometry(0.12, 18, 12), M(COL.coral, { shine: 90 })); c.castShadow = true; yard.root.add(c);
    const a = new THREE.Vector3(); yard.popper.tray.getWorldPosition(a); a.y += 0.15; const b = spot(PLACE[where][0], PLACE[where][1], shelfTop + 0.12);
    sound('pock'); await tw(0.45, (q) => { c.position.set(lerp(a.x, b[0], q), lerp(a.y, b[1], q) + Math.sin(q * Math.PI) * 0.6, lerp(a.z, b[2], q)); c.rotation.z = q * 8; });
    await tw(0.18, (q) => c.scale.setScalar(1 + q * 1.4)); yard.root.remove(c); }
  // the lever's pull: Popper reads the board, rattles, and its lever goes down and up again
  async function pullLever(k = 1) { const P0 = yard.popper; sound('rattle'); P0.rattle(2.0); await tw(0.4 / k, (q) => P0.pull(ease(q))); await tw(0.5 / k, (q) => P0.pull(1 - ease(q))); sound('hum', { gain: 0.6 }); }

  // ---- the places of the things the child can look at, in the world (the level draws the rings over them) ----
  const wp = (obj, dy = 0) => () => { const v = new THREE.Vector3(); obj.getWorldPosition(v); v.y += dy; return v; };
  const anchors = {
    pickle: () => { const v = new THREE.Vector3(); pk.root.getWorldPosition(v); v.y += 0.38; return v; },
    nanDot: () => { const v = new THREE.Vector3(); F.nanDot.root.getWorldPosition(v); v.y += 1.25; return v; },
    vetCard: wp(yard.court.vetCard, 0.0),
    soup: wp(yard.soupMachine, 0.75),
    bao: () => new THREE.Vector3(T.doors.bao.x, 5.2, T.face + 0.1),
    juno: () => { const v = new THREE.Vector3(); F.juno.root.getWorldPosition(v); v.y += 1.0; return v; },
    fizz: () => { const v = new THREE.Vector3(); F.fizz.root.getWorldPosition(v); v.y += 1.45; return v; },
    lever: () => { const v = new THREE.Vector3(); yard.popper.handle.getWorldPosition(v); return v; },
    shelf: () => { const a = spot(PLACE.shelf[0], PLACE.shelf[1], shelfTop + 0.35); return new THREE.Vector3(...a); },
    globe: () => { const v = new THREE.Vector3(); yard.popper.globe.getWorldPosition(v); v.y += 0.7; return v; },
    nanHead: () => { const v = new THREE.Vector3(); F.nanDot.head.getWorldPosition(v); v.y += 0.55; return v; },
    junoHead: () => { const v = new THREE.Vector3(); F.juno.head.getWorldPosition(v); v.y += 0.5; return v; },
    fizzHead: () => { const v = new THREE.Vector3(); F.fizz.head.getWorldPosition(v); v.y += 0.95; return v; },
    baoHead: () => { const v = new THREE.Vector3(); F.bao.head.getWorldPosition(v); v.y += 0.5; return v; },
    model: (where) => { const a = spot(PLACE[where][0], PLACE[where][1], shelfTop); return new THREE.Vector3(...a); },
  };
  // the board's chalk face, as four corners in the world (its face is 1.5 by 2.1 at y 0.25 to 2.35 in the board's own frame, before the board's scale)
  const boardCorners = (top = 2.33) => { const out = []; for (const [x, y] of [[-0.75, 0.3], [0.75, 0.3], [-0.75, top], [0.75, top]]) { const v = new THREE.Vector3(x, y, 0.21); BB.localToWorld(v); out.push(v); } return out; };

  // the boxes in pixels of the picture of everyone and everything placed here, for the play script's checks of the brief's sizes and parts
  const measure = () => { const out = {}; const things = { popper: yard.popper.root, board: BB, nanDot: F.nanDot.root, pickle: pk.root, trolley: TR, bench: BE, juno: F.juno.root, fizz: F.fizz.root, soup: yard.soupMachine, mango: mg.root, baoDoor: door, shelf };
    for (const [k, o] of Object.entries(things)) { const b = new THREE.Box3().setFromObject(o); if (b.isEmpty()) continue; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const [px, py] = toView(new THREE.Vector3(x, y, z)); x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py); }
      out[k] = [Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1)]; }
    out.foot = toView(new THREE.Vector3(FLIGHT.x0, 0, FLIGHT.z)).map(Math.round); out.landing = toView(new THREE.Vector3(FLIGHT.x1, 4, FLIGHT.z)).map(Math.round); return out; };

  return { s, yard, F, pk, ticks, anchors, boardCorners, measure, sampleModel, intoGlobe, slideAcross, capsuleTo, pullLever, pickleClimb, pickleHide, pickleHome, nanBend, vetSwing, soupPop, baoWalk, junoRun, mangoTrot };
}

// a world point in pixels of the picture (#view), with the stage's own camera
export function toView(v) { const r = view.getBoundingClientRect(); const [x, y] = project(v.x, v.y, v.z, r); return [x - r.left, y - r.top]; }
export { cam };
