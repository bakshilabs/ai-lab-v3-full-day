// The demonstration page of the shared Invention Yard. It shows how a level uses it: make a scene with the kit, build the yard into it at the
// level's hour, place the level's camera, and tick the yard every picture. The people placed here stand where each brief puts them; a level
// places them itself. The props of a level's activity (the build stand, the turntable, the controls, the plates) are not here: they are the level's.
import '../../level-kit/shell.js';
import { newScene, setScene, start, QS, plate } from '../../level-kit/stage.js';
import { THREE } from '../../level-kit/stage.js';
import { buildYard, CAMERAS, TOWER, BRIEF_BOARD, TENT, SHEDS, DOME, STAGE, ROUND, COURT } from './yard.js';
import { HOURS } from './layout.js';
import { M, box, group, COL } from './mats.js';
import { part, invention, toyStairs } from './parts.js';
import { WAYS, SEATS, EXTRAS, PARTS } from './judge.js';
import { ideaModel, IDEAS } from './popper.js';
import { pickle as makePickle } from './folk.js';
import { alive } from './alive.js';
import { briefCard } from './brief-card.js';
import { READY } from './record.js';

if (QS.get('band') === '0') document.body.classList.add('noband');
// one picture from each level's camera at that level's hour (DIRECTION.md section 14 and each level's BRIEF.md), the yard map, and three sheets
const SHOTS = {
  opening: { cam: 'opening', hour: HOURS.opening },
  shed: { cam: 'shed', hour: 9.2 },
  brief: { cam: 'brief', hour: HOURS.brief, paint: 'coral', stamp: 'paw' },
  storm: { cam: 'storm', hour: HOURS.storm, paint: 'coral', stamp: 'paw', lever: 'press' },
  build: { cam: 'build', hour: HOURS.build, paint: 'coral', stamp: 'paw', open: ['shed'], doorOpen: 1.3 },
  crash: { cam: 'crash', hour: HOURS.crash, paint: 'coral', stamp: 'paw' },
  showdown: { cam: 'showdown', hour: HOURS.showdown, paint: 'coral', stamp: 'paw' },
  prize: { cam: 'prize', hour: HOURS.prize, paint: 'coral', stamp: 'paw' },
  map: { cam: 'map', hour: 10, paint: 'teal', stamp: 'cog' },
  parts: { studio: true, paint: 'teal', stamp: 'cog' },
  ideas: { studio: true, paint: 'teal', stamp: 'cog' },
  pairs: { studio: true, paint: 'navy', stamp: 'bolt' },
};
const name = SHOTS[QS.get('shot')] ? QS.get('shot') : 'opening', sh = SHOTS[name];
const toward = (q, p) => Math.atan2(p[0] - q[0], p[1] - q[1]);
let s, ticks = [];
if (!sh.studio) {
  s = newScene(40); const C = CAMERAS[sh.cam]; Object.assign(s, { eye: [...C.eye], at: [...C.at], fov: C.fov });
  const yard = buildYard(s, { hour: sh.hour, paint: sh.paint, stamp: sh.stamp, open: sh.open, lever: sh.lever, doorOpen: sh.doorOpen }); ticks.push(yard.tick); window.yard = yard;
  const F = yard.folk, E = [C.eye[0], C.eye[2]], put = (p, x, y, z, a) => { p.at(x, y, z); p.face(a ?? toward([x, z], E)); return p; };
  // along the camera's line: d steps in front of the eye, then side steps to the right (negative is left)
  const dir = new THREE.Vector2(C.at[0] - C.eye[0], C.at[2] - C.eye[2]).normalize(), along = (d, side) => [C.eye[0] + dir.x * d - dir.y * side, C.eye[2] + dir.y * d + dir.x * side];
  if (name === 'opening') { const [px, pz] = along(4.2, -0.5); put(yard.popper, px, 0, pz); const [fx, fz] = along(4.6, 1.7); put(F.fizz, fx, 0, fz).pose('wide'); const [jx, jz] = along(2.9, 1.9); put(F.juno, jx, 0, jz).pose('lean');
    put(F.soupA, 9.4, 0, 5.2, -1.2).pose('stand'); put(F.soupB, 8.6, 0, 5.6, 1.9).pose('stand'); }
  if (name === 'shed') { const [jx, jz] = along(3.6, -2.0); put(F.juno, jx, 0, jz, toward([jx, jz], [SHEDS.child.x, SHEDS.child.z])).pose('point'); }
  if (name === 'brief') { put(yard.popper, BRIEF_BOARD.x - 1.7, 0, BRIEF_BOARD.z + 0.7); put(F.nanDot, 10.0, 0, -8.4).pose('hips'); put(F.pickle, TOWER.stairs.x1 + 0.4, 0, TOWER.face + 1.9, -2.6).lookUp(1);
    put(F.juno, 13.3, 0, -3.6, toward([13.3, -3.6], [12.4, -10.1])).pose('hips'); put(F.fizz, 14.6, 0, -5.4).pose('wide'); put(F.soupA, 0, -50, 0); put(F.soupB, 0, -50, 0); }
  if (name === 'storm') { const tw = [TENT.x - 0.5, TENT.z - 0.3]; put(yard.popper, tw[0] + 0.66 * 1.7, 0, tw[1] - 0.75 * 1.7); put(F.juno, tw[0] - 1.45, 0, tw[1] - 0.9, toward([tw[0] - 1.45, tw[1] - 0.9], tw)).pose('lean');
    const top = group(yard.tent.table, 0, 0.62, 0); IDEAS.forEach((d, i) => { const m = ideaModel(top, d.id, { scale: i ? 0.32 : 0.5, stairs: true }); const a = Math.atan2(0.75, -0.66) + i * Math.PI / 3; m.root.position.set(Math.cos(a) * 0.62, 0, Math.sin(a) * 0.62); m.root.rotation.y = toward([tw[0] + Math.cos(a) * 0.42, tw[1] + Math.sin(a) * 0.42], E); ticks.push(m.tick); }); }
  if (name === 'build') { const S0 = SHEDS.child; put(F.juno, S0.x - 0.9, 0, S0.z - S0.d / 2 - 0.4).pose('lean'); put(F.nanDot, S0.x + 1.9, 0, S0.z - 0.2).pose('stand'); put(F.pickle, S0.x + 1.1, 0.08, S0.z + 1.3, 1.9);
    const inv = invention(yard.root, { wayUp: 'hoist', seat: 'pod', extras: ['strap'] }, { scale: 0.62 }); inv.root.position.set(S0.x + 0.15, 0.08, S0.z + 0.3); ticks.push(inv.tick); }
  if (name === 'crash') { put(F.gus, -17.4, 0, -10.7, toward([-17.4, -10.7], [-13.0, -12.6])).pose('point'); put(F.nanDot, -13.4, 0, -9.0).pose('stand'); put(F.juno, -12.6, 0, -9.7).pose('hips'); put(F.pickle, -13.9, 0.5, -8.4, -2.2); }
  if (name === 'showdown') { const bx = TOWER.beam.x, bz = TOWER.face + TOWER.beam.out - 0.25; const inv = invention(yard.root, { wayUp: 'hoist', seat: 'pod', extras: ['strap', 'umbrella'] }, { mode: 'tower', ropeTop: TOWER.beam.y - 0.32, lift: 0.62 }); inv.root.position.set(bx, 0, bz); ticks.push(inv.tick);
    const pk = makePickle(inv.carrier); pk.at(0, inv.seatAt.y, 0).face(Math.PI / 2); ticks.push(pk.tick);
    put(F.nanDot, bx + 1.8, 0, bz + 1.4).pose('clap'); put(F.pickle, 0, -50, 0); put(F.juno, 9.2, 0, -5.6).pose('wide'); put(F.fizz, 8.3, 0.5, -6.6).pose('wide'); F.nanDot.look([bx, 9, bz]);
    put(F.bao, TOWER.doors.bao.x + 0.4, 4, TOWER.face + 0.7).pose('basket'); put(F.soupA, 9.4, 0, -4.6).pose('clap'); put(F.soupB, 10.4, 0, -4.9).pose('clap'); put(F.inv1, 12.6, 0, -4.4).pose('wide'); }
  if (name === 'prize') { put(F.fizz, STAGE.x, STAGE.h, STAGE.z + 0.8).pose('wide'); put(F.nanDot, STAGE.x - 1.3, STAGE.h, STAGE.z + 0.4).pose('clap'); put(F.pickle, STAGE.x - 0.7, STAGE.h, STAGE.z + 1.1, 0);
    [[ROUND.x - 2, ROUND.z - 3.5, F.juno], [ROUND.x - 0.6, ROUND.z - 3.0, F.soupA], [ROUND.x + 0.4, ROUND.z - 3.3, F.soupB], [ROUND.x - 3.4, ROUND.z - 2.6, F.inv2], [ROUND.x + 1.6, ROUND.z - 2.4, F.inv4], [ROUND.x - 1.2, ROUND.z - 1.8, F.gus], [ROUND.x + 2.6, ROUND.z - 3.0, F.bao]].forEach(([x, z, p]) => { put(p, x, 0, z, toward([x, z], [STAGE.x, STAGE.z])).pose('clap'); }); }
  // the yard map: the next press is a yellow sign over Tower Court, with the turning outline that pressable.css draws on data-press="next"
  if (name === 'map') { const p = plate(s, 'Crazy Brief', [BRIEF_BOARD.x, 3.4, BRIEF_BOARD.z], 'on tap'); p.el.dataset.press = 'next'; }
  // the brief card hangs at the top left from Idea Storm onwards (each brief says where; here the corner below the round map button)
  if (['storm', 'build', 'crash'].includes(name)) { const c = briefCard(document.getElementById('view'), READY.brief, { paint: sh.paint, width: 230 }); Object.assign(c.el.style, { left: '16px', top: '92px' }); }
  window.life = alive(yard);
} else {
  // a plain studio: warm floor, soft sky, one sun
  s = newScene(14, { haze: 0, sun: [-10, 22, 16] }); const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), M('#efe4cc')); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; s.g.add(floor);
  if (name === 'parts') { // every part at full size, with the toy of the same part beside it (the toys of the turntable and the pegboard are 0.35 of full size)
    const ids = [...WAYS, ...SEATS, ...EXTRAS]; ids.forEach((id, i) => { const c = i % 6, r = Math.floor(i / 6), x = (c - 2.5) * 2.7, z = (r - 1) * 2.6;
      const big = part(id, s.g); big.position.set(x - 0.35, 0, z); if (big.userData.tick) ticks.push(big.userData.tick); const toy = group(s.g, x + 0.85, 0, z + 0.6); toy.scale.setScalar(0.35); const t = part(id, toy); if (t.userData.tick) ticks.push(t.userData.tick); });
    Object.assign(s, { eye: [0, 8.2, 9.6], at: [0, 0.5, 0.3], fov: 44 }); }
  if (name === 'ideas') { IDEAS.forEach((d, i) => { const m = ideaModel(s.g, d.id, { scale: 1.6 }); m.root.position.set((i - 2.5) * 2.9, 0, 0); ticks.push(m.tick); }); Object.assign(s, { eye: [0, 3.4, 10.2], at: [0, 1.3, 0], fov: 42 }); }
  if (name === 'pairs') { const seats = [...SEATS, null]; WAYS.forEach((w, r) => seats.forEach((sid, c) => { const inv = invention(s.g, { wayUp: w, seat: sid, extras: [] }, { scale: 0.5 }); inv.root.position.set((c - 2.5) * 2.2, 0, (r - 2.5) * 2.1); ticks.push(inv.tick); }));
    Object.assign(s, { eye: [0, 10.5, 10.2], at: [0, 0.2, 0.6], fov: 46 }); }
  s.minAspect = 1.6;
}
let frames = 0; s.tick = (t, dt) => { for (const f of ticks) f(t, dt); if (++frames === 40) window.ready = true; };
setScene(s); start();
