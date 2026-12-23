// Wrong Brain's picture: the Control Room with Keeper's rack at the left, the window on the base at the right with Commander Noor and Idris behind it, and the room concerned in that window.
// level.js runs the steps. Nothing here writes a sentence.
import { newScene, setScene, start } from '../../../level-kit/stage.js';
import { THREE, empty, round, box, plane, mat, flat } from '../../hab/mats.js';
import { buildHab } from '../../hab/hab.js';
import { ROOMS, LOW, HIGH, DEPTH } from '../../hab/layout.js';
import { alive } from '../../hab/alive.js';
import { crew, settle } from '../../hab/folk.js';
import { sfx, cam, canvas, view, scr, wpos, under, ease, REC, QS, px, pt, liveWindow, walkTo } from '../kit/kit.js';
const given = REC.from(QS.get('record')) || REC.read(), mk = given.mark || REC.READY.mark, Xc = (ROOMS.control.x0 + ROOMS.control.x1) / 2, Y = HIGH;
export const s = newScene(40), H = buildHab(s, { stripe: mk.stripe, flag: mk.flag, look: 'noon' }), K3 = H.rooms.control.parts.keeper;
// the camera of the Control Room, a little lower on the bench, and Keeper on a plinth, so that all three slots are seen above Florence's band
export const CAM = { eye: [-1.42, Y + 1.32, 1.95], at: [-0.95, Y + 1.12, -5], fov: 36 }; H.view('control'); Object.assign(s, { ...CAM, minAspect: 2.2, still: true, bloom: 0.45, ao: 0.75 });
K3.root.position.y += 0.36; K3.root.rotation.y = 0.1; round(H.rooms.control.root, K3.root.position.x, Y, -0.95, 2.1, 0.38, 0.74, 0.04, '#c2c8d1'); K3.clock('Sol 2 13:00');
H.scoot.root.position.set(-0.55, Y, -4.2); H.scoot.root.rotation.y = 0.3;
export const P = { noor: H.person('noor'), idris: H.person('idris') };
export function crewStand() { const n = pt(CAM, [1010, 285], -3.95), i = pt(CAM, [1168, 285], -3.95), to = [-2, Y + 1.2, -0.4]; P.noor.at(n.x, Y, -3.95).face(-0.2).pose('stand').mood('calm').look(to); P.idris.at(i.x, Y, -3.95).face(-0.3).pose('stand').mood('calm').look(to); }
export const headOf = (p) => wpos(p.head);

// ---- the window on the base: a wide screen that stands on the light table --------------------------------------------------------------------------------------------------
export const screen_ = {};
const s2 = newScene(40); export const H2 = buildHab(s2, { stripe: mk.stripe, flag: mk.flag, look: 'night' }); const R = H2.rooms, W = liveWindow(H2, 640, 512); { const z = -1.7, c = pt(CAM, [1090, 432], z), k = 285 / (Math.tan(CAM.fov * Math.PI / 360) * (CAM.eye[2] - z)), g = empty(s.g, c.x, c.y, z), w = 320 / k, h = 256 / k; round(g, 0, -h / 2 - 0.035, -0.05, w + 0.09, h + 0.08, 0.07, 0.04, '#8d97a8'); const f = plane(g, 0, 0, 0, w, h, new THREE.MeshBasicMaterial({ map: W.texture })); f.castShadow = false; g.lookAt(CAM.eye[0], CAM.eye[1], CAM.eye[2]); g.rotation.x *= 0.2; H.rooms.control.parts.table.position.x += 0.0; screen_.g = g; }

const cx = (r) => (ROOMS[r].x0 + ROOMS[r].x1) / 2, eye = (r, x, y, z, a, b, c, fov) => ({ eye: [cx(r) + x, y, z], at: [cx(r) + a, b, c], fov });
export const SEE = { bunk: eye('bunk', 0.45, HIGH + 1.75, 0.8, 0.45, HIGH + 1.1, -5, 33), common: eye('common', 0, HIGH + 1.7, 1.2, 0, HIGH + 1.15, -5, 36), water: eye('water', 0.55, LOW + 1.4, 0.6, 0.7, LOW + 0.85, -5, 32) };
export const look2 = (room) => W.see(room, SEE[room]), holdWindow = () => W.hold();
// the Bunk Room at night: Idris half sits in a bed in the middle of the room, under his quilt
const bed = empty(R.bunk.root, cx('bunk') + 0.45, HIGH, -2.9); round(bed, 0, 0, 0, 2.2, 0.32, 0.95, 0.05, '#c99a6a'); round(bed, 0, 0.3, 0, 2.12, 0.16, 0.9, 0.05, '#fbf8f0'); round(bed, -0.86, 0.42, 0, 0.5, 0.34, 0.8, 0.12, '#ffffff'); const quilt = round(bed, 0.42, 0.46, 0, 1.36, 0.3, 0.98, 0.12, mat('#4fa39d', { tex: 'quilt', rep: [3, 2] }));
const D = { idris: H2.person('idris'), noor: H2.person('noor'), emeka: H2.person('emeka', { holds: 'torch' }), mei: H2.person('mei') }; const wrench = crew(R.water.root, 'emeka', { holds: 'wrench', stripe: mk.stripe }); H2.things.push(wrench); wrench.root.visible = false;
const torch = new THREE.SpotLight('#ffe9c4', 0, 6, 0.5, 0.7, 1.2); s2.g.add(torch, torch.target); const can = empty(H2.scoot.hand); round(can, 0, 0.02, 0.05, 0.16, 0.2, 0.12, 0.04, '#e2572c'); const sp = box(can, 0, 0.2, 0.12, 0.03, 0.16, 0.03, '#8d97a8'); sp.rotation.x = 0.9; can.visible = false;
const hide = () => { for (const p of [...Object.values(D), wrench]) p.root.visible = false; bed.visible = true; can.visible = false; torch.intensity = 0; };
let asleep = null;
export const scene2 = {
  bunk() { hide(); H2.set('night'); R.bunk.set(0.62); D.idris.root.visible = true; D.idris.at(cx('bunk') - 0.25, HIGH + 0.42, -2.9).face(1.15).pose('prop').mood('calm').look(null); D.idris.body.position.y = -0.7; D.idris.LA.rotation.set(-0.4, 0, -0.1); D.idris.RA.rotation.set(-0.4, 0, 0.1); D.idris.asleep = true; D.idris.shiver(0); D.idris.hat(false); quilt.visible = true; quilt.rotation.z = 0; quilt.position.set(0.42, 0.61, 0); look2('bunk'); this.heat(20, false); },
  heat(v, on) { R.bunk.parts.sensor.set(Math.round(v)); R.bunk.parts.heater.set(on ? 1 : 0); R.frost('bunk', Math.max(0, Math.min(0.9, (19 - v) / 13))); },
  how(kind) { const p = D.idris; p.asleep = !['wakes', 'cold', 'hot'].includes(kind); p.hat(kind === 'hat' || kind === 'cold'); p.shiver(kind === 'cold' ? 1 : 0); p.mood({ cold: 'cold', wakes: 'oh', hot: 'oh' }[kind] || (kind === 'sleeps' ? 'smile' : 'calm')); if (kind === 'hot') { quilt.position.set(1.0, 0.25, 0.62); quilt.rotation.z = -0.35; } else { quilt.position.set(0.42, 0.61, 0); quilt.rotation.z = 0; } },
  wake() { D.idris.asleep = false; D.idris.mood('oh').yawn(1.4); sfx('yawn'); }, sleep() { D.idris.asleep = true; D.idris.mood('calm'); },
  common(day) { hide(); H2.set({ sunny: 'noon', today: 'dusk' }[day] || 'night'); R.common.set(0.5); R.common.supperLight(1); H2.lit({ bunk: 0.3, control: 0.3 }); const c = cx('common'); D.noor.root.visible = D.mei.root.visible = true; D.noor.at(c - 0.75, HIGH, -3.85).face(0.35).pose('sit').mood('smile').look([c, HIGH + 1, -2]); D.mei.at(c + 0.75, HIGH, -3.85).face(-0.35).pose('sit').mood('smile').look([c, HIGH + 1, -2]); look2('common'); },
  lights(k) { R.common.set(0.5 * k); R.common.supperLight(k > 0.9 ? 1 : k * 0.8); },
  dark() { this.lights(0.03); sfx('fall'); D.noor.mood('oh').look([cx('common') + 0.5, HIGH + 1.5, 1]); D.mei.mood('oh'); }, torches() { const c = cx('common'); D.emeka.root.visible = true; D.emeka.at(c - 1.75, HIGH, -2.0).face(0.9).pose('torch').mood('calm').look([c, HIGH + 1.2, -3]); torch.position.set(c - 1.3, HIGH + 1.25, -1.6); torch.target.position.set(c + 0.3, HIGH + 1.0, -3.8); torch.intensity = 16; sfx('click'); },
  water() { hide(); H2.set('morning'); R.water.set(0.8); look2('water'); R.water.parts.pump.set(1); H2.scoot.root.position.set(cx('water') - 0.35, LOW, -2.4); H2.scoot.root.rotation.y = 0.9; H2.scoot.root.visible = false; asleep = null; },
  knock() { const p = R.water.parts.pump.root; p.rotation.z = 0.05; setTimeout(() => { p.rotation.z = 0; }, 90); sfx('wood'); },
  jam() { R.water.parts.pump.set(0); R.water.parts.pump.root.rotation.z = 0.12; sfx('clip'); },
  async free(tw) { wrench.root.visible = true; wrench.at(cx('water') + 1.75, LOW, -2.45).pose('stand').mood('calm').face(-0.9).look([cx('water') + 0.75, LOW + 0.6, -3]); await tw(1.1, (k) => { wrench.RA.rotation.x = -0.9 + Math.sin(k * 14) * 0.3; }); R.water.parts.pump.root.rotation.z = 0; R.water.parts.pump.set(0.5); sfx('repair'); },
  async oil(tw) { H2.scoot.root.visible = true; can.visible = true; sfx('scoot'); await tw(1.2, (k) => { H2.scoot.a1.rotation.x = 0.35 + 0.75 * ease(k); H2.scoot.a2.rotation.x = 1.15 - 0.3 * ease(k); }); sfx('gurgle'); R.water.parts.pump.set(1.4); },
  async supper(tw) { this.common(); D.emeka.root.visible = false; await tw(1.8, () => {}); this.lights(0.05); sfx('click'); R.common.set(0.06); H2.scoot.root.visible = true; can.visible = false; H2.scoot.root.position.set(cx('common') - 1.55, HIGH, -1.7); H2.scoot.root.rotation.y = 0.5; H2.scoot.light(26); D.noor.mood('oh'); D.mei.mood('oh'); await tw(1.2, () => {}); },
};
void asleep;

// ---- the cards in the rack ---------------------------------------------------------------------------------------------------------------------------------------------------
export const SLOT = { heat: 'heat', power: 'power', pump: 'water' }, slotAt = (job, dx = 0) => () => { K3.slots[SLOT[job]].updateWorldMatrix(true, false); return scr(new THREE.Vector3(dx, 0, 0.03).applyMatrix4(K3.slots[SLOT[job]].matrixWorld)); };
export function setCards(a) { for (const job in a) if (!K3.cards[SLOT[job]] || K3.cards[SLOT[job]].name !== a[job]) K3.card(SLOT[job], a[job]); }
export const slotLen = (m) => { const a = slotAt('heat', -0.41)(), b = slotAt('heat', 0.41)(); return m * (b[0] - a[0]) / 0.82; };
export const card3 = (job) => K3.cards[SLOT[job]].root;
export function liftTo(c, x, y) { const w = under(x, y, 2.1); K3.root.updateWorldMatrix(true, true); c.parent.updateWorldMatrix(true, false); c.position.copy(c.parent.worldToLocal(w)); }
export const seat = (c) => c.position.set(0.2, 0, 0.04), outAt = (c) => c.position.set(0.24, 0.02, 0.17);

let A = null; const ticks = []; export const onTick = (f) => ticks.push(f);
s.tick = (t, dt0) => { const dt = Math.min(dt0, 0.1); H.tick(t, dt); if (W.on) H2.tick(t, dt); W.tick(t); if (A) A.tick(dt); for (const f of ticks) f(t, dt); };
export function begin(busy) { setScene(s); start(); crewStand(); A = alive(H, { camera: cam, canvas, busy: () => busy() || !!document.body.dataset.instruct }); H.settle(); H2.settle(); if (screen_.g) A.add(screen_.g.children[0], () => 'glass'); scene2.bunk(); holdWindow(); }
void view; void px; void walkTo; void settle; void flat; void DEPTH;
