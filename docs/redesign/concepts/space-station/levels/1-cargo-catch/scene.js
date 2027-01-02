// Cargo Catch: the picture (BRIEF.md, "Place, camera, time and light" and "The arrangement"). It holds no rule of the game: level.js says where the claw and the crate are,
// and this file draws them. Places in the catch zone are the model's units (station/cargo-model.js). The model counts along the crate's way, and on the screen that way runs
// from right to left, so x is turned round here and nowhere else. One unit is 70 pixels of the 1280 by 524 picture.
import '../../../level-kit/shell.js'; import { setPlace } from '../../../level-kit/shell.js';
import { THREE, newScene, setScene, start, view, canvas, cam, project } from '../../../level-kit/stage.js';
import { mat, glow, box, cyl, ball, plane, canvasTex, picMat, COL } from '../../station/mats.js';
import { CAMERAS, spot, sizeAt } from '../../station/layout.js'; import { earth } from '../../station/earth.js'; import * as S from '../../station/station.js'; import { person, knitted } from '../../station/folk.js';
import { reach, crate, sign } from '../../station/machines.js'; import { alive } from '../../station/alive.js'; import { SIZES } from '../../station/cargo-model.js'; import { pulse } from '../../../engage/wave.js'; import { unitFor } from '../../../engage/base.js';
export { THREE, view, canvas };
export const UNIT = 70, MID = [615, 272], D = 12.5, C = CAMERAS.cargo;
const W1 = sizeAt(C, UNIT, D);                                       // one unit of the model in the world, at the plane of the catch
export const px = (x, y) => [MID[0] - x * UNIT, MID[1] - y * UNIT];     // the model's place in pixels of 1280 by 524
export const world = (x, y, d = D) => spot(C, ...px(x, y), d);
setPlace({ number: 13, town: 'Space Station', level: 'Cargo Catch', label: '' });

const s = newScene(9, { haze: 0, sun: [3, 5, 4] }); s.eye = C.eye; s.at = C.at; s.fov = C.fov; s.still = true; s.minAspect = 1; s.bloom = 0.42; s.ao = 0.6;
const ticks = [], use = (t) => { ticks.push(t); return t; };
const E = use(earth(s, {})); E.under(C, 0.42, 0.88).turn(0.6); E.sun([-0.35, 0.75, 0.6]).showSun(0);
S.indoor(s, { sun: [-4, 7, 9], power: 3.0, sky: '#b8cdf4', ground: '#5c9be8', fill: 1.0, half: 9 }); S.dome(s, { z: -1.6, cx: 0.5 });   // half a unit to the right, so that no strut crosses the rack's twelve places
{ const f = new THREE.DirectionalLight('#dfe8ff', 1.1); f.position.set(1, 0.6, -2.2); s.scene.add(f); }

// ---- Tomas at the arm desk ----
const desk = S.armDesk(s.scene, 1.5); desk.root.position.set(...spot(C, 215, 470, 2.9)); desk.root.rotation.y = 0.35;
const far = (H, u = 1.8) => u * 524 / (2 * H * Math.tan(C.fov * Math.PI / 360));
export const tomas = use(person(s.scene, 'tomas', { pose: 'desk' })); tomas.at(spot(C, 128, 400, far(500))).turn(0.72); tomas.set = true; const REST = spot(C, 292, 402, 2.72); tomas.aim('R', REST);
export const knit = use(knitted(s.scene, { size: 0.1 })); knit.at(spot(C, 300, 128, 2.9));

// ---- Reach: it hangs from its rail at the top right, with its elbow in view, and its two fingers point down and close from the sides on the upright handle ----
const K = sizeAt(C, 112, D) / 0.95; export const arm = use(reach(s.scene, { k: K })); const TO = new THREE.Vector3(0, -1, -0.3).normalize(), PINCH = 0.62;
// p: a pixel of 1280 by 524, d: how far away, q: how far the fingers are closed, look: where Reach's camera looks
export function setClaw([x, y], d = D, q = 0.1, look = null, lift = 0) { const at = new THREE.Vector3(...spot(C, x, y - lift, d)), P = at.clone().addScaledVector(TO, -PINCH * K); const ex = Math.min(1010, x * 0.42 + 640), ey = Math.min(58, y * 0.3 - 26);
  arm.pose(spot(C, 1090, -260, 17), spot(C, ex, ey, 14.6), P.toArray(), Math.PI, TO.toArray()); arm.grip(q); if (look) arm.eye(look); clawAt = P; }
// one bead of light runs once round the claw's closed fingers
export function pulseClaw() { const r = sizeAt(C, 62, D), at = clawAt.clone().addScaledVector(TO, PINCH * K); at.z += 0.9 * W1; return pulse({ THREE, scene: s.scene, sec: 0.4, unit: 2.2 * unitFor(cam, at, canvas, { pulse: true }), path: Array.from({ length: 33 }, (_, i) => { const a = Math.PI / 2 - i / 32 * Math.PI * 2; return [at.x + Math.cos(a) * r, at.y + Math.sin(a) * r, at.z]; }) }); }
let clawAt = new THREE.Vector3(); const stopSign = sign(s.scene, 'stop', sizeAt(C, 62, D - 2)); stopSign.visible = false;
export const showStop = (on) => { stopSign.visible = !!on; };
const placeStop = () => { if (!stopSign.visible) return; const r = { left: 0, top: 0, width: 1280, height: 524 }, [a, b] = project(...clawAt.toArray(), r); stopSign.position.set(...spot(C, a + 84, b + 4, D - 2)); };

// ---- the crates ----
const COLOURS = ['#e3e9f0', '#cfe0ea', '#f1e3d8', '#dfe8dc'], BANDS = ['#1f9a96', '#2b55b8', '#7a4fb0'];
export const crateSize = (c) => SIZES[c.size] * W1;
// one free crate. Its handle stands exactly on the plane of the catch, and it turns about its handle, so that the model's numbers are the picture's
export function makeCrate(c, i = 0) { const g = new THREE.Group(), size = crateSize(c), A = crate(g, size, { colour: COLOURS[i % 4], band: BANDS[i % 3], strap: c.strap }); A.root.position.z = -(0.43 + 0.16) * size; A.handle.scale.x = W1 * 0.98 / (size * 0.66); s.scene.add(g); let dead = false;
  return { root: g, size, crate: A, gone: () => dead, pose(p, deg, scale = 1, tilt = 0) { g.position.set(...p); g.rotation.set(tilt, 0, (deg + 90) * Math.PI / 180); g.scale.setScalar(scale); }, show(on) { g.visible = on; }, flap: (t) => A.flap && A.flap(t), remove() { dead = true; s.scene.remove(g); } }; }
// two or three crates still far off, so that the week's cargo is a row and not one box
const farOff = [[704, 104, 34, 0], [762, 60, 40, 1], [642, 52, 46, 2]].map(([x, y, d, i]) => { const A = crate(s.scene, 1.9, { colour: COLOURS[i], band: BANDS[i] }); A.root.position.set(...spot(C, x, y, d)); return { A, i, x, y, d }; });
export const farCrates = (n) => farOff.forEach((f, i) => { f.A.root.visible = i < n; });

// ---- the rack: twelve places at the lower right, each crate with a small tag that shows a hand or a claw ----
export function pic(x, kind, cx, cy, r, ink = '#1f2a44') { x.save(); x.translate(cx, cy); x.scale(r / 50, r / 50); x.lineJoin = x.lineCap = 'round'; x.fillStyle = x.strokeStyle = ink;
  if (kind === 'hand') { x.lineWidth = 13; for (const [a, b, c, d] of [[-21, 4, -27, -24], [-8, 0, -10, -37], [6, 0, 8, -36], [19, 5, 25, -23], [-20, 20, -40, 2]]) { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); } x.beginPath(); x.roundRect(-27, -4, 53, 44, 17); x.fill(); }
  else { x.lineWidth = 12; x.beginPath(); x.moveTo(0, -42); x.lineTo(0, -20); x.stroke(); x.beginPath(); x.roundRect(-25, -26, 50, 18, 6); x.fill(); for (const q of [-1, 1]) { x.beginPath(); x.moveTo(q * 19, -12); x.lineTo(q * 34, 10); x.lineTo(q * 13, 36); x.stroke(); } }
  x.restore(); }
const TAGS = {}, tag = (by) => (TAGS[by] = TAGS[by] || canvasTex(128, 128, (x) => { x.fillStyle = '#fffaf0'; x.beginPath(); x.roundRect(4, 4, 120, 120, 18); x.fill(); x.strokeStyle = '#1f2a44'; x.lineWidth = 7; x.stroke(); pic(x, by === 'hand' ? 'hand' : 'claw', 64, 66, 46, by === 'hand' ? '#a4511f' : '#0c6f6b'); }));
const rackG = new THREE.Group(); s.scene.add(rackG); rackG.position.set(...spot(C, 1114, 392, 13)); rackG.rotation.set(0.05, -0.06, 0); const RS = sizeAt(C, 218, 13) / 5.5; rackG.scale.setScalar(RS); const rackR = S.rack(rackG, { crates: 0 }), on = [];
export const rackPlace = (i) => { rackG.updateMatrixWorld(true); return new THREE.Vector3(...rackR.place(i)).applyMatrix4(rackG.matrixWorld).toArray(); };
export const RACK_SIZE = 1.08 * RS;
export function putOnRack(i, by, strap = false, knot = false) { const A = crate(rackG, 1.08, { colour: COLOURS[i % 4], band: BANDS[i % 3], strap: strap && !knot }); A.root.position.set(...rackR.place(i)); A.handle.visible = false; plane(A.root, 0, -0.02, 0.5, 0.84, 0.84, picMat(tag(by), true)); on[i] = { A, by, strap, pop: 1 }; if (knot) knotOn(i); }
export function knotOn(i) { const o = on[i]; if (!o) return; if (o.A.strap) o.A.strap.visible = false; const m = mat('#2c4f9a'), g = new THREE.Group(); o.A.root.add(g); box(g, 0, 0.56, 0, 0.13, 0.04, 0.96, m); box(g, 0, 0.0, 0.47, 0.13, 1.1, 0.03, m).visible = false; ball(g, 0, 0.6, 0.42, 0.13, m); for (const q of [-1, 1]) { const b = box(g, q * 0.17, 0.62, 0.44, 0.24, 0.13, 0.05, m); b.rotation.z = q * 0.5; } o.pop = 1; }
export function clearRack() { for (const o of on) if (o) rackG.remove(o.A.root); on.length = 0; }
export const rackPoint = () => rackPlace(5);

// ---- the pale copy of Reach's first miss: the claw's fingers and the crate as they were when the fingers closed, in one pale colour ----
const PALE = new THREE.MeshBasicMaterial({ color: '#bfe9ff', transparent: true, opacity: 0.34, depthWrite: false, depthTest: false, fog: false }); let pale = null;
export function paleCopy(c, at, deg) { dropPale(); pale = new THREE.Group(); const A = crate(pale, crateSize(c), {}); A.handle.scale.x = W1 * 0.98 / (crateSize(c) * 0.66); A.root.position.z = -0.59 * crateSize(c); pale.rotation.z = (deg + 90) * Math.PI / 180; const keep = new Set(); A.handle.traverse((o) => keep.add(o));
  const bars = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.72, depthWrite: false, depthTest: false, fog: false }); pale.traverse((o) => { if (o.isMesh) { o.material = keep.has(o) ? bars : PALE; o.castShadow = o.receiveShadow = false; o.renderOrder = keep.has(o) ? 9 : 8; } }); pale.position.set(...at); s.scene.add(pale); }
export function dropPale() { if (pale) { s.scene.remove(pale); pale = null; } }
export const movePale = (at) => { if (pale) pale.position.set(...at); };

// ---- the edge of a solar wing, which hides every crate between 520 and 700 across in the harder row ----
const wing = new THREE.Group(); s.scene.add(wing); wing.visible = false; { const d = D - 0.75, w = sizeAt(C, 172, d), h = sizeAt(C, 118, d); wing.position.set(...spot(C, 610, 210, d)); for (let i = 0; i < 5; i++) { box(wing, 0, (1.6 - i) * h, 0, w, h * 0.95, 0.07, mat(COL.wing, { tex: 'cells', rep: [2, 1], rough: 0.32, metal: 0.3 })); box(wing, 0, (1.1 - i) * h, 0, w * 1.05, 0.09, 0.14, mat(COL.copper, { rough: 0.4, metal: 0.4 })); } for (const q of [-1, 1]) box(wing, q * w * 0.52, -0.4 * h, 0, 0.12, h * 5, 0.16, mat(COL.copper, { rough: 0.4, metal: 0.4 })); }
export const showWing = (v) => { wing.visible = !!v; }; export const CLAW_D = () => (wing.visible ? D - 1.75 : D);   // the claw passes in front of the wing

// ---- where things are on the page ----
export const pagePoint = (p) => { const r = canvas.getBoundingClientRect(); return project(...p, r); };
export const viewPoint = (p) => { const r = canvas.getBoundingClientRect(); return project(...p, { left: 0, top: 0, width: r.width, height: r.height }); };
// a place of the page as a place of the model: the camera looks straight along -z, so the plane of the catch is a plain sum
export function toModel(X, Y) { const r = canvas.getBoundingClientRect(), k = Math.tan(cam.fov * Math.PI / 360) * D, x = ((X - r.left) / r.width * 2 - 1) * k * cam.aspect + cam.position.x, y = (1 - (Y - r.top) / r.height * 2) * k + cam.position.y, o = spot(C, ...MID, D); return { x: -(x - o[0]) / W1, y: (y - o[1]) / W1 }; }
export const unitPx = () => { const a = viewPoint(world(0, 0)), b = viewPoint(world(-1, 0)); return b[0] - a[0]; };

export let toys = null; let onTick = () => {}, watch = 0;
export function go(tick, busy) { onTick = tick; setScene(s); toys = alive({ camera: cam, canvas, things: [tomas, knit, arm], busy, earth: E }); start(); }
s.tick = (t, dt) => { onTick(t, dt); for (const k of ticks) k.tick(t, dt); if (toys) toys.tick(dt); placeStop(); farOff.forEach((f) => { f.A.root.rotation.set(0.3 + f.i, 0.4, t * (0.5 + f.i * 0.12)); }); for (const o of on) if (o && o.pop > 0) { o.pop = Math.max(0, o.pop - dt / 0.45); o.A.root.scale.setScalar(1 + Math.sin(o.pop * Math.PI) * 0.16); } if (watch > 0) watch -= dt; };
export const tomasRest = () => tomas.aim('R', REST);
export const tomasHand = (k) => tomas.aim('R', [REST[0] + Math.sin(k * 9) * 0.035, REST[1] + Math.abs(Math.sin(k * 7)) * 0.04, REST[2]]);
