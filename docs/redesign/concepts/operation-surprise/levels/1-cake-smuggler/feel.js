// Engagement round (docs/redesign/engagement/BUILD-PLAN.md, OS-3 and section 2.19): what a lost flower and a near miss look like, and what the music does on the way in.
// Nothing here changes what is lost or counted.
//   seeFlower({ pod })    one sugar flower leaves the box in an arc of 0.6 seconds, bounces once and lies there, and Juno's hand reaches for it. pod: the box rides in the pod, so the flower lies in the pod
//   safely(name, kind)    the first time the danger of this name is passed: a small burst lands behind Juno's heel and her shoulders drop once. Later times do nothing
//   clearFlowers()        a new way in begins
//   tread(walking)        called on every picture: the mood 'thin' while Juno stands still, the layer 'pulse' while she walks;  tread(null) gives both back
//   watched(yes)          called on every picture: the music sinks to 15 per cent while the camera's cone is within one tile of her
import { reduced, unitFor, pixelsAt, clampColour } from '../../../engage/base.js';
import { makeBursts } from '../../../engage/burst.js';
import { music, mood, layer } from '../../house/tune.js';
import { s, S, folk, house, box, cam, view, THREE, tickers, SPEED } from './core.js';

const COLS = ['#ff6fae', '#ffd84a', '#9a6cf2', '#5cbd46', '#4fb3ff'].map(clampColour);   // the cake's own flowers; the yellow one is cream here, because yellow is for what can be pressed
const bursts = makeBursts(THREE, s.scene), lying = [], moves = []; export const felt = new Set(), seen = { flowers: 0, near: 0, last: null };
let begun = false; const begin = () => { if (begun) return; begun = true;   // begun at the first use, so that it runs after the way's own tick, which sets Juno's pose on every picture
  tickers.push((t, d) => { bursts.tick(d / SPEED); for (const m of [...moves]) { m.t += d; if (m.step(Math.min(1, m.t / m.sec))) moves.splice(moves.indexOf(m), 1); } }); };
const move = (sec, fn) => { begin(); moves.push({ t: 0, sec, step: (k) => { fn(k); return k >= 1; } }); };

function flower(colour, size) { const g = new THREE.Group(), lam = (c) => new THREE.MeshLambertMaterial({ color: c }), petal = new THREE.SphereGeometry(size * 0.3, 10, 8), m = lam(colour);
  for (let i = 0; i < 5; i++) { const p = new THREE.Mesh(petal, m), a = i / 5 * Math.PI * 2; p.scale.y = 0.55; p.position.set(Math.cos(a) * size * 0.3, 0, Math.sin(a) * size * 0.3); g.add(p); }
  const c = new THREE.Mesh(petal, lam('#fff3d6')); c.scale.setScalar(0.62); c.position.y = size * 0.08; g.add(c); g.traverse((o) => { o.castShadow = true; o.raycast = () => {}; }); return g; }

// the arm nearer to the flower goes out towards it and comes back
function reach(at) { const p = folk.juno; if (!p.root.visible) return; const a = new THREE.Vector3(), arm = [...p.arms].sort((x, y) => x.getWorldPosition(a).distanceTo(at) - y.getWorldPosition(a).distanceTo(at))[0];
  const down = new THREE.Vector3(0, -1, 0), q0 = arm.quaternion.clone(), q1 = new THREE.Quaternion();
  move(1.1, (k) => { const own = k > 0 && !arm.quaternion.equals(last) ? arm.quaternion.clone() : q0; q0.copy(own); const dir = arm.parent.worldToLocal(at.clone()).sub(arm.position).normalize(); q1.setFromUnitVectors(down, dir);
    const e = k < 0.3 ? k / 0.3 : k < 0.65 ? 1 : 1 - (k - 0.65) / 0.35; arm.quaternion.copy(own).slerp(q1, e * e * (3 - 2 * e)); last.copy(arm.quaternion); if (k >= 1) arm.quaternion.copy(own); });
  const last = new THREE.Quaternion().copy(arm.quaternion); }

// the outer upper corner of the box: of its top corners, the one that is furthest from Juno's head (review C, Operation Surprise, number 1)
function corner() { const b = new THREE.Box3(), head = folk.juno.head.getWorldPosition(new THREE.Vector3()); box.root.updateWorldMatrix(true, true); const inv = box.root.matrixWorld.clone().invert(), m = new THREE.Matrix4(), one = new THREE.Box3(); b.makeEmpty();
  box.root.traverse((o) => { if (!o.isMesh || !o.visible) return; o.geometry.computeBoundingBox(); one.copy(o.geometry.boundingBox).applyMatrix4(m.multiplyMatrices(inv, o.matrixWorld)); b.union(one); });
  let best = null, far = -1; for (const x of [b.min.x, b.max.x]) for (const z of [b.min.z, b.max.z]) { const v = box.root.localToWorld(new THREE.Vector3(x, b.max.y, z)), d = Math.hypot(v.x - head.x, v.z - head.z); if (d > far) { far = d; best = v; } } return best; }

export function seeFlower({ pod = null } = {}) { const i = Math.max(0, 10 - S.lost), colour = COLS[i % 5], parent = pod || s.scene, from = corner();
  const juno = folk.juno.root.position, to3 = cam.position.clone().sub(pod ? pod.getWorldPosition(new THREE.Vector3()) : juno).setY(0).normalize(), px = pixelsAt(cam, from, view), size = (pod ? 20 : 38) / px, f = flower(colour, size);
  // it lands on the ground on the camera's side of her, a little behind, so that she does not hide it; in the pod it lies beside the box
  const back = new THREE.Vector3(-Math.sin(folk.juno.root.rotation.y), 0, -Math.cos(folk.juno.root.rotation.y)), rest = pod ? null : juno.clone().addScaledVector(to3, 0.75).addScaledVector(back, 0.2); if (rest) rest.y = juno.y + size * 0.4;
  const tilt = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0).cross(to3).normalize(), 0.95);   // it lies leaning towards the camera, so that it can be seen to be a flower
  const a = pod ? pod.worldToLocal(from.clone()) : from, b = pod ? new THREE.Vector3(0.34, -0.2, 0.3) : rest, high = pod ? 0.12 : 0.7; parent.add(f);
  // the whole flower stays below her chin: it leaves at the corner or a little lower, and the arc is only as high as that allows
  let arc = high; if (!pod) { const top = folk.juno.head.getWorldPosition(new THREE.Vector3()).y - size * 0.75; a.y = Math.min(a.y, top - 0.04); const peak = (h) => { let y = -1e9; for (let k = 0; k <= 1; k += 0.05) y = Math.max(y, a.y + (b.y - a.y) * k * k + Math.sin(k * Math.PI) * h * (1 - k * 0.5)); return y; }; while (arc > 0 && peak(arc) > top) arc -= 0.02; arc = Math.max(0, arc); } f.position.copy(a); lying.push(f); seen.flowers++; seen.last = f;
  if (reduced()) { f.position.copy(b); f.quaternion.copy(tilt); return; }
  move(0.6, (k) => { f.position.lerpVectors(a, b, k); f.position.y = a.y + (b.y - a.y) * k * k + Math.sin(k * Math.PI) * arc * (1 - k * 0.5); f.rotation.set(k * 5, k * 3, 0);
    if (k >= 1) { const q0 = f.quaternion.clone(); move(0.24, (j) => { f.position.y = b.y + Math.sin(j * Math.PI) * high * 0.3; f.position.addScaledVector(pod ? new THREE.Vector3() : back, 0.004 * (1 - j));  f.quaternion.slerpQuaternions(q0, tilt, j); }); } });
  reach(pod ? pod.localToWorld(b.clone()) : b.clone().setY(b.y + 0.2)); }
export function clearFlowers() { for (const f of lying) { f.removeFromParent(); f.traverse((o) => { if (o.isMesh) o.material.dispose(); }); } lying.length = 0; bursts.clear(); }

export function safely(name, kind = 'drops') { if (felt.has(name)) return; felt.add(name); seen.near++; begin(); const p = folk.juno, r = p.root, y = r.rotation.y, heel = r.position.clone().add(new THREE.Vector3(-Math.sin(y) * 0.45, 0.05, -Math.cos(y) * 0.45));
  bursts.burst(kind, heel, { ...(kind === 'puff' ? { size: 'm', colour: ['#6f97a8', '#8fb3c2'] } : { size: 's' }), unit: unitFor(cam, heel, view) });   // the kitchen's floor is pale and she faces the picture there, so a white puff of the small size could not be seen
  if (reduced()) return;
  const home = p.arms.map((a) => a.position.y), neck = p.neck.position.y; move(0.9, (k) => { const e = k < 0.3 ? 1 - (1 - k / 0.3) ** 2 : 1 - (k - 0.3) / 0.7, low = k >= 1 ? 0 : e * 0.085; p.arms.forEach((a, i) => { a.position.y = home[i] - low; }); p.neck.position.y = neck - low * 0.45; }); }

// ---- the music ----------------------------------------------------------------------------------------------------------------------------
let step = null, wish = null, since = 0, eye = false, told = 0;
export function tread(walking) { if (walking !== wish) { wish = walking; since = performance.now(); } if (wish === step || (wish !== null && performance.now() - since < 300 / SPEED)) return; step = wish;   // a step that lasts under a third of a second changes nothing
  if (step === null) { mood(null); layer('pulse', null); } else { mood(step ? null : 'thin'); layer('pulse', step); } }
export function watched(yes) { const now = performance.now(); if (yes && (!eye || now - told > 8000)) { told = now; music({ dip: 0.15, sec: 0.5 }); } else if (!yes && eye) music({ rise: 0.8 }); eye = yes; }   // said again before the music's own guard, which brings a dip back after ten seconds
export const musicBack = () => { tread(null); watched(false); };
