// Toy responses for scenery. docs/redesign/engagement/BUILD-PLAN.md, section E9. What the plan left open is in NOTES-B.md.
//   respond(THREE, object, material, { strong, bursts, at, camera, pivot })   one answer, a promise. A thing that is still answering is left alone, except by a strong answer
//   second(object)   call it once for each click: true when the same thing was clicked in the last 4 seconds
// material: 'cloth', 'metal', 'glass', 'plant', 'person', 'machine', 'water', 'snow' or 'weightless'
// at: the point in the scene under the pointer (a hit's point), for the things that lean away from it or look towards it. bursts: from makeBursts() of burst.js. camera: so that "2 pixels" can be worked out; without it a pixel is taken as a two-hundredth of the thing's size
// pivot: 'bottom', 'top', 'middle' or 'origin', the part that stays still when the thing sways (a plant's foot, the top edge of a cloth)
// A person's head is object.userData.head or a child named 'head'; a machine's lamp is object.userData.lamp or a child named 'lamp'.
// A toy has no outline, no ring, no yellow and no hand pointer. Nothing that can be pressed is given an answer.
import { reduced } from './base.js';
import { sfx } from './sound.js';
import { play, pose } from './carry.js';

const SOUND = { cloth: 'rustle', metal: 'clink', glass: 'plink', plant: 'rustle', machine: 'clack', water: 'plink', snow: 'flump' };
const busy = new WeakMap(), clicked = new WeakMap(), rad = Math.PI / 180, still = (k) => (1 - k) ** 2;   // still: a sway that dies away
const part = (o, n) => (o.userData && o.userData[n] && o.userData[n].isObject3D ? o.userData[n] : o.getObjectByName ? o.getObjectByName(n) : null);

export function second(object) { const t = performance.now(), was = clicked.get(object); clicked.set(object, t); return was !== undefined && t - was < 4000; }

// one blink of a lamp, on a material of its own, so that other things that share the material do not blink too
function blink(lamp) { if (!lamp?.material || Array.isArray(lamp.material)) return () => {}; const own = lamp.material, m = own.clone(); if (m.emissive) { m.emissive.copy(m.color); m.emissiveIntensity = 1.2; } else m.color.multiplyScalar(1.6); lamp.material = m; return () => { if (lamp.material === m) lamp.material = own; m.dispose(); }; }

export async function respond(THREE, object, material, { strong = false, bursts = null, at = null, camera = null, pivot = null } = {}) {
  const was = busy.get(object); if (was) { if (!strong) return was.done; was.end(); }
  const few = reduced(), big = strong ? 1.6 : 1, V = THREE.Vector3; object.updateWorldMatrix(true, true);
  const box = new THREE.Box3().setFromObject(object), mid = box.getCenter(new V()), size = box.getSize(new V()), up = object.parent ? object.parent.getWorldScale(new V()).y : 1, tall = (size.y || 1) / up;
  const px = !camera ? Math.max(size.x, size.y, size.z) / 200 / up : (camera.isOrthographicCamera ? (camera.top - camera.bottom) / camera.zoom : 2 * Math.tan(camera.fov / 2 * rad) * camera.getWorldPosition(new V()).distanceTo(mid)) / innerHeight / up;
  if (SOUND[material]) sfx(SOUND[material], strong ? { gain: 1.3, pitch: 0.92 } : undefined);
  const spot = at ? new V(at.x, at.y, at.z) : new V(mid.x, box.max.y, mid.z);
  if (bursts) { if (material === 'water') { bursts.ring('drops', spot, { radius: 0.5 * big }); bursts.burst('drops', spot, { size: strong ? 'm' : 's' }); } if (material === 'snow') bursts.burst('snow', new V(mid.x, box.max.y, mid.z), { size: strong ? 'l' : 'm' }); if (material === 'plant' && strong) bursts.burst('leaves', spot, { size: 's' }); }
  // away: from the pointer to the thing, along the ground
  const away = at ? new V(mid.x - at.x, 0, mid.z - at.z) : new V(1, 0, 0); if (away.lengthSq() < 1e-6) away.set(1, 0, 0); away.normalize();
  const P = pose(object), base = P.base, q = new THREE.Quaternion(), arm = new V(), ax = new V(), turnTo = new V();
  // draws the thing moved by d and turned by a about axis, round its pivot
  const foot = pivot || (material === 'weightless' ? 'middle' : material === 'plant' || material === 'snow' ? 'bottom' : material === 'cloth' ? 'top' : 'origin'), hinge = object.getWorldPosition(new V()); if (foot === 'middle') hinge.copy(mid); else if (foot !== 'origin') hinge.set(foot === 'top' ? mid.x : hinge.x, foot === 'top' ? box.max.y : box.min.y, foot === 'top' ? mid.z : hinge.z); if (object.parent) object.parent.worldToLocal(hinge); const reach = object.position.clone().sub(hinge);
  const draw = (d, a = 0, axis = null) => { P.own(); object.position.copy(base.p); object.quaternion.copy(base.q); object.scale.copy(base.s); if (axis && a) { q.setFromAxisAngle(axis, a); object.quaternion.premultiply(q); object.position.add(arm.copy(reach).applyQuaternion(q).sub(reach)); } if (d) object.position.add(d); P.keep(); };
  const swing = (deg, axis, turns, from = 0) => (k) => draw(null, Math.sin((k * turns + from) * Math.PI * 2) * still(k) * deg * rad, axis), rattle = (amp) => (k) => draw(arm.set(Math.sin(k * 40) * amp * (1 - k), 0, Math.cos(k * 53) * amp * (1 - k) * 0.5).clone());
  let fn = null, sec = 0.4, after = () => {}; const across = ax.set(away.z, 0, -away.x).clone(), look = part(object, 'head');
  if (few) { sec = 0.3; if (material !== 'glass' && material !== 'water') fn = (k) => draw(turnTo.set(0, Math.sin(k * Math.PI) * 2 * px, 0)); }
  else if (material === 'cloth') { sec = 0.6 * (strong ? 1.4 : 1); const see = camera ? mid.clone().sub(camera.getWorldPosition(new V())).setY(0) : new V(0, 0, 1); fn = swing(8 * big, see.lengthSq() > 1e-6 ? see.normalize() : new V(0, 0, 1), 2); }   // from side to side as the child sees it
  else if (material === 'metal') { sec = 0.3 * big; fn = rattle(2 * px * big); }
  else if (material === 'plant') { sec = 0.5 * (strong ? 1.3 : 1); fn = (k) => { const go = 0.2; draw(null, (k < go ? Math.sin(k / go * Math.PI / 2) : Math.cos((k - go) / (1 - go) * Math.PI * 2.5) * (1 - (k - go) / (1 - go))) * 10 * big * rad, across); }; }
  else if (material === 'person') { sec = 0.6; const face = look && at ? pose(look) : null, side = new V(), y = new V(0, 1, 0); let want = 0; if (face) { look.parent.updateWorldMatrix(true, false); const l = look.parent.worldToLocal(side.copy(at)).sub(look.position); want = Math.atan2(l.x, l.z); want = Math.min(35, Math.max(-35, want / rad)) * rad; }   // the figures of these games face +z
    fn = (k) => { draw(turnTo.set(0, Math.max(0, Math.sin(Math.min(1, k * 1.6) * Math.PI)) * 0.06 * tall * big, 0)); if (face) { face.own(); look.quaternion.copy(face.base.q).multiply(q.setFromAxisAngle(y, want * Math.sin(k * Math.PI))); face.keep(); } }; if (face) after = () => face.off(); }
  else if (material === 'machine') { sec = 0.3 * big; fn = rattle(2 * px * big); const off = blink(part(object, 'lamp')); after = off; }
  else if (material === 'snow') { sec = 0.4 * big; fn = swing(5 * big, across, 3); }
  else if (material === 'weightless') { sec = 2.5; const far = 0.3 * big, dir = at ? mid.clone().sub(spot).normalize() : new V(0, 1, 0); if (dir.lengthSq() < 0.5) dir.set(0, 1, 0); const over = new V(0.3, 0.2, 1).normalize(); fn = (k) => { const s = k * k * (3 - 2 * k); draw(turnTo.copy(dir).multiplyScalar(far * Math.sin(s * Math.PI)), s * Math.PI * 2, over); }; }
  if (!fn && material !== 'machine') return true;
  const a = play(sec, fn || (() => {})), tidy = () => { P.off(); after(); if (busy.get(object) === me) busy.delete(object); }, me = { end() { a.cancel(); tidy(); }, done: a.done }; busy.set(object, me);
  const ok = await a.done; if (ok) tidy(); return ok; }
