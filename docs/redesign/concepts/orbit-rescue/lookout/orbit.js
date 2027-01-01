// The real sky, and the dive into it. The orbit scene is the table at its true scale: one unit is one kilometre, and every place comes from the same where() of approach-model.js.
//
// The dive is one camera path. The camera flies in to Herald and swings round it, and all the way Herald stands at one and the same pixel: the one where it stands on the table.
// Both scenes are seen by that same camera. In the first half the room fades and leaves the band, Herald and C4 on a sky of stars, in the same places and at the same sizes; in the second half
// the real Earth fades in behind the band. The Earth is held still in the picture from the moment it can be seen, so that its rim stays in one place.
// Beside Herald the camera rides along with it, so Herald and the rim stand still while C4 and the band come by. The return is the same path backwards.
//   const O = orbit(L);   O.set(t, s)   things at the minute t, with what is known, s;   O.look(s)  the band;   O.tick(t, dt, camera)
//   dive(T, O, k, t)      the camera for k from 0 (over the table) to 1 (beside Herald) at the minute t; it gives what L.through() asks for
import { THREE, ring, group } from './mats.js';
import { band, wire, ruler, clamp, mix, ease, step } from './fx.js';
import { softShadow } from '../../careers-chapter/shell/look.js';
import { TABLE, YAW, VIEWS } from './layout.js';
import { KM, PASS, RING, TRUE_GAP, where, trueGap, band as range, km } from './approach-model.js';
import { earth, stars } from './sky.js';
import { herald, c4 } from './things.js';
import { surroundings } from './room.js';
import { END } from './table.js';

const V3 = (a) => new THREE.Vector3(...a), up = (a) => a.map((v) => v / KM), rad = Math.PI / 180, rot = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), -YAW * rad), back = rot.clone().invert(), MID = new THREE.Vector3(0, TABLE.sky, 0), FRONT = new THREE.Vector3(0, 0, -1);
// ---- the end of the path: D kilometres from Herald, el degrees above it and az degrees to the side of the way it flies. The Earth: its radius, and how far below Herald its ground lies
export const BESIDE = { D: 50, el: 20, az: 20 }, EARTH = { r: 200, below: 7 }, SIZE = { herald: [0.115 / KM, 3.4], c4: [0.056 / KM, 2.7] };   // SIZE: how large the two things are over the table and beside Herald, in kilometres
// ---- the camera's path, in the table's own frame --------------------------------------------------------------------------------------------------
// the turn of a camera that looks along d with u upwards
const basis = (d, u) => { const z = d.clone().negate().normalize(), x = new THREE.Vector3().crossVectors(u, z).normalize(); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, new THREE.Vector3().crossVectors(z, x), z)); };
const eyeA = V3(VIEWS.table.eye).sub(MID).applyQuaternion(back), turnA = (() => { const y = VIEWS.table.yaw * rad, p = VIEWS.table.pitch * rad; return basis(new THREE.Vector3(Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p)).applyQuaternion(back), new THREE.Vector3(0, 1, 0)); })();
// Herald's own three directions at the minute t: the way it flies, outwards from the Earth, and to the side
export const frame = (t) => { const P = V3(where('herald', t)), out = P.clone().normalize(), fwd = V3(where('herald', t + 0.2)).sub(V3(where('herald', t - 0.2))).normalize(); return { P, out, fwd, side: new THREE.Vector3().crossVectors(fwd, out).normalize() }; };
export const mixAt = (e) => step(0, 0.5, e), earthAt = (e) => step(0.5, 1, e);
export function path(k, t = PASS - 9) { const e = ease(clamp(k)), F = frame(t), v = F.P.clone().sub(eyeA), lA = v.length(), lB = BESIDE.D * KM, M = new THREE.Quaternion().setFromUnitVectors(v.applyQuaternion(turnA.clone().invert()).normalize(), FRONT);   // M turns the pixel of Herald to the middle of the picture
  const o = F.fwd.clone().multiplyScalar(Math.cos(BESIDE.az * rad)).addScaledVector(F.side, Math.sin(BESIDE.az * rad)).multiplyScalar(Math.cos(BESIDE.el * rad)).addScaledVector(F.out, Math.sin(BESIDE.el * rad)), a = turnA.clone().multiply(M.clone().invert()), b = basis(o.negate(), F.out), q = a.slerp(b, e), l = lA * Math.pow(lB / lA, e), eye = F.P.clone().addScaledVector(FRONT.clone().applyQuaternion(q), -l), turn = q.multiply(M);
  return { e, t, F, l, eye, turn, dir: FRONT.clone().applyQuaternion(turn), up: new THREE.Vector3(0, 1, 0).applyQuaternion(turn), hTan: VIEWS.table.hTan }; }
const START = frame(PASS), turnOf = (F) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(F.fwd, F.out, F.side)), START_Q = turnOf(START).invert();
// in the dive the Sun stands behind the camera and to one side, so that the satellites are bright and the Earth below is by day
const sunDir = (F) => F.out.clone().multiplyScalar(0.62).addScaledVector(F.fwd, 0.32).addScaledVector(F.side, 0.70).normalize();
export function dive(T, O, k, t = PASS - 9) { const c = path(k, t), z = c.l / KM; for (const [n, o] of [['herald', O.H], ['c4', O.C]]) { const [a, b] = SIZE[n], s = a * Math.pow(b / a, c.e); o.g.scale.setScalar(s / b); T.M[n].g.scale.setScalar(s / a); }
  // the Earth stands where the end of the path sees it, and is carried along with the camera until then
  const end = path(1, t), q = c.turn.clone().multiply(end.turn.clone().invert()), mid = end.F.P.clone().addScaledVector(end.F.out, -(EARTH.r + EARTH.below) * KM).sub(end.eye).applyQuaternion(q).add(c.eye).divideScalar(KM), g = O.E.g; g.position.copy(mid); g.quaternion.copy(q).multiply(new THREE.Quaternion().slerp(turnOf(c.F).multiply(START_Q), 0.65)); O.E.sun(sunDir(end.F).applyQuaternion(q)).fade(earthAt(c.e));
  return { k: mixAt(c.e), room: { eye: c.eye.clone().applyQuaternion(rot).add(MID), dir: c.dir.clone().applyQuaternion(rot), up: c.up.clone().applyQuaternion(rot), hTan: c.hTan, focus: mix(VIEWS.table.focus, c.l, clamp(c.e * 4)), blur: mix(VIEWS.table.blur, 6, clamp(c.e * 3)) }, orbit: { eye: c.eye.clone().divideScalar(KM), dir: c.dir, up: c.up, hTan: c.hTan, focus: z, blur: 0.6, range: 14 } }; }

export function orbit(L) { const scene = new THREE.Scene(); scene.background = new THREE.Color('#05081c'); scene.environment = surroundings(L.renderer, true); scene.environmentIntensity = 0.5; stars(scene, 1500);
  const E = earth(scene, EARTH.r, { seg: 260 }).real(1).thick(0.022).back(true).fade(0); const sun = new THREE.DirectionalLight('#ffffff', 4.6), fill = new THREE.HemisphereLight('#23306a', '#5fa4e6', 1.0); scene.add(sun, sun.target, fill); fill.position.copy(START.out); softShadow(sun, { size: 4, map: 2048 }); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 80 }); sun.shadow.bias = -0.001; sun.shadow.normalBias = 0.05;
  const place = (t, s) => up(where('c4', t, s)), H = herald(scene, SIZE.herald[1]), C = c4(scene, SIZE.c4[1], true), Bd = band(scene, { place }), line = wire(scene, { px: 2.6, colour: '#8ff0e4', k: 0.9, soft: 1.1, max: 120 }), hT = wire(scene, { px: 4.5, colour: '#7ff2e2', k: 0.7, soft: 1.3, max: 40 }), cT = wire(scene, { px: 5, colour: '#ffb9cc', k: 0.8, soft: 1.3, max: 40 }); line.set(Array.from({ length: 120 }, (_, i) => up(where('herald', 105 + i))), (q) => Math.sin(q * Math.PI) ** 0.5);
  const safe = group(scene), rm = new THREE.MeshBasicMaterial({ color: new THREE.Color('#4fe0d0'), transparent: true }); ring(safe, 0, 0, 0, RING, 0.05, rm, 'z', 120, false); const veil = new THREE.Mesh(new THREE.CircleGeometry(RING, 72), new THREE.MeshBasicMaterial({ color: '#4fe0d0', transparent: true, opacity: 0.05, depthWrite: false, side: THREE.DoubleSide })); safe.add(veil); const R = ruler(scene, { size: 1 }); R.op(0);
  const O = { scene, E, H, C, band: Bd, safe, ruler: R, t: PASS, shown: 0, unit: ['', ''],
    set(t, s) { O.t = t; O.s = s; const F = frame(t), h = V3(up(where('herald', t))), c = V3(place(t, TRUE_GAP)); H.g.position.copy(h); H.g.quaternion.copy(turnOf(F)); C.g.position.copy(c); safe.position.copy(h); sun.target.position.copy(h); sun.position.copy(h).addScaledVector(sunDir(F), 40); hT.set(Array.from({ length: 30 }, (_, i) => up(where('herald', t - 4 * (1 - i / 29)))), (q) => q * q); cT.set(Array.from({ length: 30 }, (_, i) => place(t - 5 * (1 - i / 29), TRUE_GAP)), (q) => q * q); Bd.now(t); return O; },
    look(s) { Bd.set((t) => range(s, t), s.obs, END); return O; },
    tick(t, dt, cam) { H.tick(t, dt); C.tick(t, dt); E.turn(0.8); safe.quaternion.copy(cam.quaternion); const g = trueGap(O.t), n = km(g), warm = g < RING; rm.color.set(warm ? '#ff7a4f' : '#4fe0d0'); veil.material.color.set(warm ? '#ff7a4f' : '#4fe0d0'); if (O.shown > 0) { R.set(H.g.position.toArray(), C.g.position.toArray(), g, cam.position, [String(n), n === 1 ? O.unit[1] : O.unit[0]], warm); } R.op(O.shown); } };
  return O; }
