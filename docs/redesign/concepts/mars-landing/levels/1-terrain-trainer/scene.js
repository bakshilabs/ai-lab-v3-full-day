// Terrain Trainer: the picture. The practice corner of the chart room at 07:00, all of it from ../../basin/ (nothing here is a new machine or a new person), with the
// people and Beady at the shares of BRIEF.md, the drawer, and the places (anchors) at which level.js puts its cards. An anchor gives { x, y, w } in per cent of the picture.
import { setScene, start, cam, canvas, view, tw, ease, THREE } from '../../../level-kit/stage.js';
import { CAMERAS, onWall, onFloor, camera } from '../../basin/layout.js';
import { mat, box, group, canvasTex, picture, COL } from '../../basin/mats.js';
import { marsScene } from '../../basin/basin.js';
import { crew, settle } from '../../basin/folk.js';
import * as SHIP from '../../basin/ship.js';
import * as M from '../../basin/machines.js';
import { tile } from '../../basin/tiles.js';
import { alive, tip } from '../../basin/alive.js';
import { colour } from '../../basin/record.js';
export const C = CAMERAS.trainer, C0 = colour().hex, ticks = [];
const V = (a) => new THREE.Vector3(...a), E = V(C.eye), F = V(C.at).sub(E).normalize(), T = Math.tan(C.fov * Math.PI / 360);
// the point at distance d from the camera, seen at share u of the width and v of the height
const at = (u, v, d) => { const a = V(onWall(C, u, v, C.eye[2] - 1)).sub(E); return a.multiplyScalar(d / a.dot(F)).add(E); };
export const S = marsScene('07:00', { indoors: true, half: 8 }), ROOM = SHIP.chartRoom(S.g, 'practice'); S.scene.background = new THREE.Color('#0b0b18'); ticks.push(ROOM.tick);
export const P = SHIP.practice(S.g, C);
// the table top is darker and browner than the wall, so that the cards and Beady stand out on it (ANSWERS.md F1); its front edge is one shade darker
const TOP = P.root.children[0]; TOP.material = mat('#a0675c');
function person(name, { u, v, hh, d, pose, look, face = 0 }) { const Q = crew(S.g, name, { colour: C0 }), k = Q.k, sc = hh * 2 * T * d / (0.54 * k), h = at(u, v, d); Q.root.scale.setScalar(sc); Q.pose(pose); Q.at(h.x, h.y - 1.8 * k * sc, h.z); Q.face(Math.atan2(C.eye[0] - h.x, C.eye[2] - h.z) + face); if (look) Q.look(look); settle(Q); ticks.push((t, dt) => Q.tick(t, dt)); return Q; }
export const tomas = person('tomas', { u: 0.86, v: 0.42, hh: 0.15, d: 4.7, pose: 'elbows', face: -0.3, look: [0, 1.4, 3] });
// Beady, from 34 to 86 per cent of the height at 12.5 per cent of the width
export const beady = M.beady(S.g, { stand: true });
{ const p = onFloor(C, 0.125, 0.86, P.y), d = V(p).sub(E).dot(F), a = at(0.125, 0.86, d), sc = 0.52 * 2 * T * d / 2.92; beady.root.position.copy(a); beady.root.scale.setScalar(sc); beady.root.rotation.y = Math.atan2(C.eye[0] - a.x, C.eye[2] - a.z) + 0.15; ticks.push((t, dt) => beady.tick(t, dt)); }
// where Beady looks: a place of the picture at a share of it, on the table or on the wall
export const TABLE = (u, v) => onFloor(C, u, v, P.y + 0.15), WALL = (u, v) => onWall(C, u, v, -3.1), LENS = [0, 1.25, 1.6];
beady.lookAt(LENS); for (let i = 0; i < 30; i++) beady.tick(0, 0.1);

// ---- the drawer under the left end of the table: a wooden box that slides out towards the child ----
const DY = P.y + 0.3; export const DRAWER = { u0: 0.03, u1: 0.58, v0: 0.745, v1: 0.955, k: 0 }; const drawer = group(S.g);
{ const a = onFloor(C, DRAWER.u0, DRAWER.v1, DY), b = onFloor(C, DRAWER.u1, DRAWER.v1, DY), c = onFloor(C, 0.3, DRAWER.v0, DY), w = b[0] - a[0], d = a[2] - c[2], x = (a[0] + b[0]) / 2, z = (a[2] + c[2]) / 2, W = '#8a6460'; drawer.userData.home = z;
  box(drawer, x, DY - 0.2, z, w, 0.04, d, '#d9c3bb'); for (const [bx, bz, bw, bd] of [[0, -d / 2, w, 0.05], [0, d / 2, w * 1.03, 0.07], [-w / 2, 0, 0.05, d], [w / 2, 0, 0.05, d]]) box(drawer, x + bx, DY - 0.1, z + bz, bw, 0.22, bd, W); box(drawer, x, DY - 0.1, z + d / 2 + 0.05, w * 0.16, 0.05, 0.05, COL.teal); drawer.visible = false; }
const trayZ = Object.fromEntries(Object.entries(P.trays).map(([k, g]) => [k, g.position.z]));
// k from 0 (shut, the trays in front) to 1 (open, the trays slid back)
export function setDrawer(k) { DRAWER.k = k; drawer.visible = k > 0.01; drawer.position.z = (1 - k) * 1.3; drawer.position.y = -(1 - k) * 0.35; for (const [n, g] of Object.entries(P.trays)) g.position.z = trayZ[n] - 0.34 * k; S.g.updateMatrixWorld(true); }
export const slideDrawer = (open, sec = 0.9) => { const a = DRAWER.k, b = open ? 1 : 0; return tw(sec, (k) => { setDrawer(a + (b - a) * ease(k)); relayout(); }); };

// ---- the shelf, which comes forward when it is clicked ----
export const shelf = P.shelf[0].parent, frames = P.shelf.slice(12); const sh0 = { p: shelf.position.clone(), k: 0 };
{ const b = new THREE.Box3().setFromObject(shelf), s = new THREE.Vector3(), m = new THREE.Vector3(); b.getSize(s); b.getCenter(m); sh0.size = s; sh0.mid = m; sh0.local = m.clone().sub(shelf.position); }
export function setShelf(k) { sh0.k = k; const d = 2.0, want = 0.53 * 2 * T * d * (1280 / 530) / sh0.size.x, sc = 1 + (want - 1) * k, m = sh0.mid.clone().lerp(at(0.5, 0.5, d), k); shelf.scale.setScalar(sc); shelf.position.copy(m).addScaledVector(sh0.local, -sc); shelf.rotation.x = 0; S.g.updateMatrixWorld(true); }
export const moveShelf = (on) => { const a = sh0.k, b = on ? 1 : 0; return tw(0.45, (k) => { setShelf(a + (b - a) * ease(k)); relayout(); }); };
const inFrame = [null, null, null]; export function fillFrame(i, id) { if (inFrame[i]) { frames[i].remove(inFrame[i]); inFrame[i] = null; } if (id) { const w = sh0.cw || (sh0.cw = P.shelf[1].position.x - P.shelf[0].position.x); inFrame[i] = SHIP.card(id, { w: w * 0.8 }); inFrame[i].position.z = 0.02; frames[i].add(inFrame[i]); } }

// ---- Noor at the end, with a real picture from the window ----
let noor = null, real = null;
export async function noorComes(sec = 1.6) { noor = person('noor', { u: 0.315, v: 0.4, hh: 0.145, d: 4.6, pose: 'stand', look: [beady.root.position.x, 1.5, beady.root.position.z], face: -0.35 }); const x = noor.root.position.x, hold = at(0.225, 0.5, 4.1);
  if (noor.magnifier) noor.magnifier.visible = false; real = group(S.g, 0, 0, 0); box(real, 0, 0, -0.02, 0.56, 0.44, 0.03, COL.white); const tx = canvasTex(320, 250, (c, w, h) => { tile(c, w, h, { pale: 0.4, smooth: 0.3, shade: 0.55, kind: 'slope', seed: 41, sun: 32 }); c.fillStyle = 'rgba(178,58,30,.34)'; c.fillRect(0, 0, w, h); }); picture(real, 0, 0, 0.01, 0.5, 0.39, tx); real.position.copy(hold); real.lookAt(E.x - 0.8, E.y, E.z);
  things.push({ obj: noor.root, poke: () => noor.poke() }); const from = -3.2, rx = real.position.x; const put = (k) => { const e = (1 - k) * from; noor.root.position.x = x + e; real.position.x = rx + e; noor.root.position.y += 0; }; put(0); noor.reach([rx, hold.y - 0.16, hold.z], -1); if (sec) await tw(sec, (k) => put(ease(k))); put(1); noor.reach([rx, hold.y - 0.16, hold.z], -1); noor.look([beady.root.position.x, 1.5, beady.root.position.z + 0.4]); beady.lookAt([rx, hold.y, hold.z]); }
export const NOOR_HEAD = { x: 31.5, y: 40 };

// ---- the places of the cards, as { x, y, w } in per cent of the picture ----
const v3 = new THREE.Vector3(); export const pct = (o, x, y, z) => { v3.set(x, y, z); if (o) o.localToWorld(v3); v3.project(cam); return [(v3.x + 1) * 50, (1 - v3.y) * 50]; };
export const rectOf = (o, hw, hh, z = 0) => { const a = pct(o, -hw, hh, z), b = pct(o, hw, -hh, z); return { x0: a[0], y0: a[1], x1: b[0], y1: b[1] }; };
// (the cards in a tray lie side by side in its front half, clear of the two side views that open under the compare stand)
export const trayBox = (k) => { const g = P.trays[k], q = g.children[1].geometry.parameters, dz = g.children[3].geometry.parameters.depth; return { g, w: q.width, d: dz }; };
export const ANCHOR = {
  deal: () => ({ x: 50, y: 80, w: 12 }), fan: (i, n) => ({ x: 84.5 + (i - (n - 1) / 2) * 2.7, y: 65 + Math.abs(i - (n - 1) / 2) * 1.3, w: 4.4, r: (i - (n - 1) / 2) * 9 }),
  judged: (k) => ({ x: k === 'safe' ? 32.4 : 67.6, y: 76.5, w: 10.4 }),
  tray: (k, i) => (DRAWER.k > 0.5 ? { x: k === 'safe' ? 39.2 - i * 5.1 : 60.8 + i * 5.1, y: 68.4, w: 4.7 } : { x: k === 'safe' ? 35.6 - i * 5 : 62.2 + i * 5, y: 77, w: 4.8 }),
  stand: (i) => { const r = slotRect(i); return { x: (r.x0 + r.x1) / 2, y: (r.y0 + r.y1) / 2, w: (r.x1 - r.x0) * 0.98 }; },
  drawer: (i) => ({ x: 6.6 + i * 6.85, y: 84.6, w: 5.9 }), frame: (i) => { const r = frameRect(i); return { x: (r.x0 + r.x1) / 2, y: (r.y0 + r.y1) / 2, w: r.x1 - r.x0 }; } };
export const slotRect = (i) => rectOf(P.slots[i], P.slotW * 0.5, P.slotW * 0.41, 0.03);
export const frameRect = (i) => { const cw = P.shelf[1].position.x - P.shelf[0].position.x; return rectOf(frames[i], cw * 0.44, cw * 0.38, 0.02); };
export const shelfRect = () => { const a = P.shelf[0].position, b = frames[2].position, c = P.shelf[6].position, cw = P.shelf[1].position.x - a.x, p = pct(shelf, a.x - cw * 1.45, a.y + cw * 0.62, 0.1), q = pct(shelf, b.x + cw * 0.62, c.y - cw * 0.62, 0.1); return { x0: p[0], y0: p[1], x1: q[0], y1: q[1] }; };
export const trayPath = (k) => { const { g, w, d } = trayBox(k), y = 0.14, m = 0.02; return [[-w / 2 - m, -d / 2 - m], [w / 2 + m, -d / 2 - m], [w / 2 + m, d / 2 + m], [-w / 2 - m, d / 2 + m]].map(([x, z]) => pct(g, x, y, z)); };

// ---- the stage ----
const moves = new Set(); export const onLayout = (f) => { moves.add(f); return () => moves.delete(f); }; export const relayout = () => { for (const f of moves) f(); };
export const things = [{ obj: beady.root, poke: () => beady.poke() }, { obj: tomas.root, poke: () => tomas.poke() }, { obj: ROOM.mars.mesh, poke: () => ROOM.mars.spin() }, ...P.shelf.slice(0, 12).map((e) => ({ obj: e, poke: tip(e) })), ...Object.values(P.trays).map((e) => ({ obj: e, poke: tip(e) })), { obj: P.stand, poke: tip(P.stand) }];
let A = null; const ray = new THREE.Raycaster(), m2 = new THREE.Vector2(); let miss = () => {};
export const onMiss = (f) => { miss = f || (() => {}); };
export function go() { Object.assign(S, { eye: C.eye, at: C.at, fov: C.fov, camera: camera(C), tick: (t, dt) => { for (const f of ticks) f(t, dt); if (A) A.tick(dt); } }); start(); setScene(S); A = alive(things, { camera: cam, canvas }); new ResizeObserver(() => { S.camera(cam); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); S.g.updateMatrixWorld(true); relayout(); }).observe(view);
  canvas.addEventListener('click', (e) => { const r = canvas.getBoundingClientRect(); m2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(m2, cam); miss(ray.intersectObjects(things.map((t) => t.obj), true).length > 0); }); S.camera(cam); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); S.g.updateMatrixWorld(true); }
