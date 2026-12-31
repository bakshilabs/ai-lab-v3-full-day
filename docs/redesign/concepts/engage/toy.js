// Toy responses for scenery. docs/redesign/engagement/BUILD-PLAN.md, section E9. What the plan left open is in NOTES-B.md.
//   respond(THREE, object, material, { strong, bursts, at, camera, view, pivot })   one answer, a promise. A thing that is still answering is left alone, except by a strong answer
//   second(object)   call it once for each click: true when the same thing was clicked in the last 4 seconds
// material: 'cloth', 'metal', 'glass', 'plant', 'person', 'machine', 'water', 'snow' or 'weightless'
// at: the point in the scene under the pointer (a hit's point), for the things that lean away from it or look towards it. bursts: from makeBursts() of burst.js. camera: always give it. The largest movement of an answer is then at least 5 pixels at a page 1280 wide, by making a small answer up to twice as large, and its bursts are sized for the screen (view, the element that holds the picture, is only needed when the picture does not fill the page); without it a pixel is taken as a two-hundredth of the thing's size
// pivot: 'bottom', 'top', 'middle' or 'origin', the part that stays still when the thing sways (a plant's foot, the top edge of a cloth)
// A person's head is object.userData.head or a child named 'head'; a machine's lamp is object.userData.lamp or a child named 'lamp'.
// A toy has no outline, no ring, no yellow and no hand pointer. Nothing that can be pressed is given an answer.
import { reduced, wait, unitFor } from './base.js';
import { sfx } from './sound.js';
import { play, pose } from './carry.js';

const SOUND = { cloth: 'rustle', metal: 'clink', glass: 'plink', plant: 'rustle', machine: 'clack', water: 'plink', snow: 'flump' };
const busy = new WeakMap(), clicked = new WeakMap(), rad = Math.PI / 180, still = (k) => (1 - k) ** 2;   // still: a sway that dies away
const part = (o, n) => (o.userData && o.userData[n] && o.userData[n].isObject3D ? o.userData[n] : o.getObjectByName ? o.getObjectByName(n) : null);

export function second(object) { const t = performance.now(), was = clicked.get(object); clicked.set(object, t); return was !== undefined && t - was < 4000; }

// one blink of a lamp, on a material of its own, so that other things that share the material do not blink too
function blink(lamp) { if (!lamp?.material || Array.isArray(lamp.material)) return () => {}; const own = lamp.material, m = own.clone(); if (m.emissive) { m.emissive.copy(m.color); m.emissiveIntensity = 1.2; } else m.color.multiplyScalar(1.6); lamp.material = m; return () => { if (lamp.material === m) lamp.material = own; m.dispose(); }; }

export async function respond(THREE, object, material, { strong = false, bursts = null, at = null, camera = null, view = null, pivot = null } = {}) {
  const was = busy.get(object); if (was) { if (!strong) return was.done; was.end(); }
  const few = reduced(), big = strong ? 1.6 : 1, V = THREE.Vector3; object.updateWorldMatrix(true, true);
  const box = new THREE.Box3().setFromObject(object), mid = box.getCenter(new V()), size = box.getSize(new V()), up = object.parent ? object.parent.getWorldScale(new V()).y : 1, tall = (size.y || 1) / up;
  const px = !camera ? Math.max(size.x, size.y, size.z) / 200 / up : (camera.isOrthographicCamera ? (camera.top - camera.bottom) / camera.zoom : 2 * Math.tan(camera.fov / 2 * rad) * camera.getWorldPosition(new V()).distanceTo(mid)) / innerHeight / up, px4 = 4 * px * innerWidth / 1280;   // 4 pixels of a page 1280 wide
  if (SOUND[material]) sfx(SOUND[material], strong ? { gain: 1.3, pitch: 0.92 } : undefined);
  const spot = at ? new V(at.x, at.y, at.z) : new V(mid.x, box.max.y, mid.z);
  if (bursts) { const top = new V(mid.x, box.max.y, mid.z), unit = (p) => (camera ? { unit: unitFor(camera, p, view) } : {}); if (material === 'water') { bursts.ring('drops', spot, { radius: 0.5 * big, ...unit(spot) }); bursts.burst('drops', spot, { size: strong ? 'm' : 's', ...unit(spot) }); } if (material === 'snow') bursts.burst('snow', top, { size: strong ? 'l' : 'm', ...unit(top) }); if (material === 'plant' && strong) bursts.burst('leaves', spot, { size: 's', ...unit(spot) }); }
  // away: from the pointer to the thing, along the ground
  const away = at ? new V(mid.x - at.x, 0, mid.z - at.z) : new V(1, 0, 0); if (away.lengthSq() < 1e-6) away.set(1, 0, 0); away.normalize();
  const P = pose(object), base = P.base, q = new THREE.Quaternion(), arm = new V(), ax = new V(), turnTo = new V();
  // draws the thing moved by d and turned by a about axis, round its pivot
  const foot = pivot || (material === 'weightless' ? 'middle' : ['plant', 'snow', 'glass', 'metal'].includes(material) ? 'bottom' : material === 'cloth' ? 'top' : 'origin'), hinge = object.getWorldPosition(new V()); if (foot === 'middle') hinge.copy(mid); else if (foot !== 'origin') hinge.set(foot === 'top' ? mid.x : hinge.x, foot === 'top' ? box.max.y : box.min.y, foot === 'top' ? mid.z : hinge.z); if (object.parent) object.parent.worldToLocal(hinge); const reach = object.position.clone().sub(hinge);
  const draw = (d, a = 0, axis = null) => { P.own(); object.position.copy(base.p); object.quaternion.copy(base.q); object.scale.copy(base.s); if (axis && a) { q.setFromAxisAngle(axis, a); object.quaternion.premultiply(q); object.position.add(arm.copy(reach).applyQuaternion(q).sub(reach)); } if (d) object.position.add(d); P.keep(); };
  // more: how much larger the answer is drawn so that it can be seen, 1 to 2. top makes the widest point of a sway the number of degrees that is asked for
  let more = 1; const swing = (deg, axis, turns) => { const f = (k) => Math.sin(k * turns * Math.PI * 2) * still(k); let top = 0; for (let i = 1; i < 100; i++) top = Math.max(top, Math.abs(f(i / 100))); return (k) => draw(null, f(k) / top * deg * more * rad, axis); }, shiver = (amp, k) => arm.set(Math.sin(k * 40) * amp * more * (1 - k), 0, Math.cos(k * 53) * amp * more * (1 - k) * 0.5).clone();
  let fn = null, sec = 0.4, after = () => {}; const across = ax.set(away.z, 0, -away.x).clone(), look = part(object, 'head'), see = camera ? mid.clone().sub(camera.getWorldPosition(new V())).setY(0) : new V(0, 0, 1); if (see.lengthSq() > 1e-6) see.normalize(); else see.set(0, 0, 1);   // a turn about `see` is from side to side as the child sees it
  if (few) { sec = 0.3; if (material !== 'glass' && material !== 'water') fn = (k) => draw(turnTo.set(0, Math.sin(k * Math.PI) * 2 * px, 0)); }
  else if (material === 'cloth') { sec = 0.6 * (strong ? 1.4 : 1); fn = swing(12 * big, see, 2); }
  else if (material === 'metal') { sec = 0.35 * big; fn = (k) => draw(shiver(px4 * big, k), Math.sin(k * Math.PI) * 5 * big * more * rad, see); }
  else if (material === 'glass') { sec = 0.3 * big; fn = (k) => draw(null, Math.sin(k * Math.PI) * 5 * big * more * rad, see); }
  else if (material === 'plant') { sec = 0.55 * (strong ? 1.3 : 1); fn = (k) => { const go = 0.1 / 0.55; draw(null, (k < go ? Math.sin(k / go * Math.PI / 2) : Math.cos((k - go) / (1 - go) * Math.PI * 2.5) * (1 - (k - go) / (1 - go))) * 14 * big * more * rad, across); }; }
  else if (material === 'person') { sec = 0.6; const face = look && at ? pose(look) : null, side = new V(), y = new V(0, 1, 0); let want = 0; if (face) { look.parent.updateWorldMatrix(true, false); const l = look.parent.worldToLocal(side.copy(at)).sub(look.position); want = Math.atan2(l.x, l.z); want = Math.min(35, Math.max(-35, want / rad)) * rad; }   // the figures of these games face +z
    fn = (k) => { draw(turnTo.set(0, Math.max(0, Math.sin(Math.min(1, k * 1.6) * Math.PI)) * 0.1 * tall * big * more, 0)); if (face) { face.own(); look.quaternion.copy(face.base.q).multiply(q.setFromAxisAngle(y, want * Math.sin(k * Math.PI))); face.keep(); } }; if (face) after = () => face.off(); }
  else if (material === 'machine') { sec = 0.35 * big; fn = (k) => draw(shiver(px4 * big, k)); const off = blink(part(object, 'lamp')); wait(0.25 * big).then(off); after = off; }
  else if (material === 'snow') { sec = 0.4 * big; fn = swing(8 * big, across, 3); }
  else if (material === 'weightless') { sec = 2.5; const far = 0.3 * big, dir = at ? mid.clone().sub(spot).normalize() : new V(0, 1, 0); if (dir.lengthSq() < 0.5) dir.set(0, 1, 0); const over = new V(0.3, 0.2, 1).normalize(); fn = (k) => { const s = k * k * (3 - 2 * k); draw(turnTo.copy(dir).multiplyScalar(far * more * Math.sin(s * Math.PI)), s * Math.PI * 2, over); }; }
  if (!fn) return true;
  // the floor: the answer is tried out before it is drawn, and the corners of the thing are followed on the screen. It is the plain answer that is measured, so that a strong one stays 1.6 times as large
  if (camera && !few) { const w = object.matrixWorld.clone().invert(), corners = []; for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) corners.push(new V(x, y, z).applyMatrix4(w));
    const v = new V(), wide = innerHeight * camera.projectionMatrix.elements[5] / camera.projectionMatrix.elements[0], where = () => { object.updateWorldMatrix(true, false); return corners.map((c) => { v.copy(c).applyMatrix4(object.matrixWorld).project(camera); return [v.x * wide / 2, v.y * innerHeight / 2]; }); }, rest = where(); let most = 0;
    for (let i = 1; i < 40; i++) { fn(i / 40); where().forEach((p, j) => { most = Math.max(most, Math.hypot(p[0] - rest[j][0], p[1] - rest[j][1])); }); } fn(1); draw(null); object.updateWorldMatrix(true, true); if (most > 0) more = Math.min(2, Math.max(1, 5 / (most / big * 1280 / innerWidth))); }
  const a = play(sec, fn), tidy = () => { P.off(); after(); if (busy.get(object) === me) busy.delete(object); }, me = { end() { a.cancel(); tidy(); }, done: a.done }; busy.set(object, me);
  const ok = await a.done; if (ok) tidy(); return ok; }
