// Frankenstein Builder's picture (levels/3-frankenstein-builder/BRIEF.md, "Place, time and light" and "The camera"): inside the child's shed at 13:30,
// one camera that does not move, looking straight into the shed through its open long side at a child's eye height. The yard is the shared one
// (../../yard/); this file places the yard's people for this camera, adds the level's own props (the build stand with its sling and Sandbag Pickle,
// the pegboard, the chalkboard with its cord) and plays the short scenes of the level. Every part, person and animal comes from the yard.
// The pegboard and the chalkboard are held at a fixed place on the screen (as Idea Storm's rail is), because the camera never moves and the brief's
// sizes for them cannot be met on the side walls themselves (QUESTIONS.md, Frankenstein Builder).
import { THREE, view, tw, wait, project, newScene, cam } from '../../../level-kit/stage.js';
import { reduced } from '../../../engage/base.js';
import { buildYard, SHEDS } from '../../yard/yard.js';
import { HOURS } from '../../yard/layout.js';
import { M, G, COL, box, cyl, ball, group, childMat, PRESS_YELLOW, T, TM } from '../../yard/mats.js';
import { invention, part as makePart, badge } from '../../yard/parts.js';
import { sound } from '../../yard/yard-sound.js';

// ?tune={...} replaces the camera's and the places' numbers, for the builder's checks of the layout only
const TUNE = (() => { try { return JSON.parse(new URLSearchParams(location.search).get('tune') || '{}'); } catch (e) { return {}; } })();
// the camera, in units from the middle of the child's shed (x to the east, z to the south, the open side of the shed is z = +2.1)
export const CAM = { x: 0.2, y: 1.65, z: 6.35, ax: 0.2, ay: 1.36, az: 0, fov: 34, ...(TUNE.cam || {}) };
// the places, in units from the middle of the shed
export const PLACE = { stand: [0.55, 0.35], juno: [-0.95, -2.25], nan: [2.1, 1.9], pickle: [1.55, 1.95],   /* PROUD-PLAN round 2 item 3 */ ...(TUNE.place || {}) };
// the stand: k is its size (1 is the size of the numbers below); inv is the size of the invention on it
export const SIZE = { k: 0.62, inv: 0.62, nanY: -0.11, ...(TUNE.size || {}) };
// the boards held on the screen, in pixels of the picture at 1280 by 520 (scaled with the picture): x, y, w, h
export const BOARDS = { peg: [8, 226, 440, 290], chalk: [916, 10, 312, 262], ...(TUNE.boards || {}) };
const lerp = (a, b, k) => a + (b - a) * k, ease = (k) => k * k * (3 - 2 * k);

export function makeWorld(o = {}) {
  const s = newScene(14); s.still = true; s.minAspect = 1.6;
  const yard = buildYard(s, { hour: HOURS.build, paint: o.paint, stamp: o.stamp, open: ['shed'], doorOpen: 1.3 });
  const F = yard.folk; yard.setClock('13:30');
  const S0 = SHEDS.child, L = (x, y, z) => [S0.x + x, y, S0.z + z];
  for (const k of ['soupA', 'soupB', 'gus', 'tin', 'inv1', 'inv2', 'inv3', 'inv4', 'bao', 'fizz', 'mango']) if (F[k]) F[k].at(0, -60, 0);
  yard.popper.at(0, -60, 0);
  // the yard's own small pegboard, chalkboard and cord are put away: the level's own, larger ones stand in their places on the screen
  for (const k of ['pegboard', 'chalkboard', 'cord']) if (yard.sheds[k]) yard.sheds[k].visible = false;
  // the shaft of sun from the skylight falls on the build stand
  const IN = yard.sheds.inside; const [sx, sz] = PLACE.stand;
  IN.traverse((m) => { if (m.isSpotLight) { m.target.position.set(sx, 0, sz); m.intensity *= 1.15; } if (m.isMesh && m.material && m.material.blending === THREE.AdditiveBlending && m.geometry.type === 'CylinderGeometry') { m.position.x = (0.4 + sx) / 2; m.position.z = sz * 0.8; m.rotation.z = (0.4 - sx) / S0.h; } });
  Object.assign(s, { eye: L(CAM.x, CAM.y, CAM.z), at: L(CAM.ax, CAM.ay, CAM.az), fov: CAM.fov });
  const eye = s.eye, toward = (p, q) => Math.atan2(q[0] - p[0], q[2] - p[2]);

  // ---- the people: Juno leans in the doorway at the back, Nan Dot sits on a stool at the right, Pickle lies in the patch of sun ----
  const jp = L(...[PLACE.juno[0], 0, PLACE.juno[1]]); F.juno.at(...jp).face(toward(jp, eye) + 0.25).pose('lean');
  const np = L(PLACE.nan[0], 0, PLACE.nan[1]);
  const stool = group(yard.root, np[0], 0.08, np[2]); cyl(stool, 0, 0, 0, 0.26, 0.28, 0.06, M('#6e4a2e', { shine: 20 }), { seg: 18 }).position.y = 0.42;
  for (let i = 0; i < 3; i++) { const a = i * 2.09; const leg = box(stool, Math.sin(a) * 0.17, 0, Math.cos(a) * 0.17, 0.05, 0.45, 0.05, M('#5a3a22')); leg.rotation.z = Math.sin(a) * 0.12; leg.rotation.x = -Math.cos(a) * 0.12; }
  stool.scale.y = Math.max(0.04, SIZE.nanY / 0.5);   // round 2: nanY lowered by the plan's full 0.25; the stool is then flattened, never turned inside out
    // a low stool, so that Nan Dot's head stays under the chalkboard's lower edge
  F.nanDot.at(np[0], SIZE.nanY, np[2]).face(toward(np, eye) - 0.6).pose('sit');   // PROUD-PLAN round 2 item 3: her face by three quarters, her body still turned to the stand
  // her wheeled shopping trolley beside her
  const tr = group(yard.root, np[0] + 0.55, 0.08, np[2] - 0.25, -0.5); box(tr, 0, 0.12, 0, 0.42, 0.62, 0.32, M('#86427a', { shine: 15 })); box(tr, 0, 0.74, 0, 0.44, 0.05, 0.34, M('#5e2f55'));
  cyl(tr, -0.2, 0.06, 0, 0.07, 0.07, 0.05, M('#2a2a33'), { rx: Math.PI / 2 }).position.set(-0.2, 0.07, 0.17); cyl(tr, -0.2, 0.06, 0, 0.07, 0.07, 0.05, M('#2a2a33'), { rx: Math.PI / 2 }).position.set(-0.2, 0.07, -0.17);
  cyl(tr, 0.21, 0.4, 0, 0.018, 0.018, 0.75, M('#c9ced6', { shine: 80 })).position.set(0.21, 0.82, 0);
  const pk = L(PLACE.pickle[0], 0.08, PLACE.pickle[1]); F.pickle.at(...pk).face(toward(pk, eye) - 0.5).sit(false);

  // ---- the build stand: a frame in the child's colour, with the socket at the top, the cradle in the middle and three brackets on its right side ----
  const ST = group(yard.root, ...L(sx, 0.08, sz)); ST.rotation.y = 0; const K = SIZE.k; const SG = group(ST); SG.scale.setScalar(K);
  const H = 3.9, W = 2.3;   // in the stand's own units
  const ironM = M('#3a3f4a', { shine: 40 });
  box(SG, 0, 0, 0, W + 0.5, 0.14, 1.5, TM(T.planks('#8a5a3a'), 1, 0.6));                      // the base
  for (const sxp of [-1, 1]) { box(SG, sxp * W / 2, 0.14, 0, 0.14, H, 0.14, childMat(1)); box(SG, sxp * W / 2, 0.14, 0.55, 0.12, 0.6, 0.12, childMat(0.85)).rotation.x = 0.7; box(SG, sxp * W / 2, 0.14, -0.55, 0.12, 0.6, 0.12, childMat(0.85)).rotation.x = -0.7; }
  box(SG, 0, H + 0.14, 0, W + 0.3, 0.16, 0.2, childMat(1.05));                                  // the top bar
  // the socket for a way up: a copper cup under the middle of the top bar
  const socket = group(SG, 0, H + 0.02, 0); cyl(socket, 0, -0.18, 0, 0.17, 0.12, 0.2, M(COL.copper, { shine: 90, specK: 0.6 }), { seg: 20 }); cyl(socket, 0, -0.26, 0, 0.05, 0.05, 0.1, ironM);
  // the cradle in the middle, where a seat rests when there is no way up yet
  const cradleY = 1.75; const cradle = group(SG, 0, cradleY, 0); for (const sz2 of [-1, 1]) box(cradle, 0, 0, sz2 * 0.36, W - 0.1, 0.08, 0.08, childMat(0.95)); for (const sx2 of [-0.6, 0, 0.6]) box(cradle, sx2, -0.02, 0, 0.08, 0.06, 0.8, childMat(0.8));
  // three small brackets down the right side, for the extras
  const brackets = [3.1, 2.35, 1.6].map((y) => { const b = group(SG, W / 2 + 0.07, y, 0.1); box(b, 0.18, 0, 0, 0.36, 0.06, 0.26, M(COL.copper, { shine: 80 })); const st = box(b, 0.04, -0.22, 0, 0.06, 0.24, 0.06, M(COL.copper, { shine: 80 })); st.rotation.z = -0.6; return b; });
  // the dial's place on the left post, and the maker's mark on the base
  const dialAt = group(SG, -W / 2 - 0.1, 3.85, 0.1); badge(SG, 0.75, 0.07, 0.755, 0.12);
  // the sling under the cradle with Sandbag Pickle in it: a long sandbag with a painted face and a stencilled "9"
  const sling = group(SG, 0, 0.62, 0.42); const clothM = M('#d9c49a', { side: THREE.DoubleSide });
  const cloth = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.7, 16, 1, true, Math.PI / 2, Math.PI), clothM); cloth.rotation.z = Math.PI / 2; cloth.position.y = 0.26; cloth.castShadow = true; sling.add(cloth);
  for (const sx2 of [-1, 1]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.62, 6), M('#a6895e')); r.position.set(sx2 * 0.98, 0.52, 0); r.rotation.z = sx2 * 0.5; sling.add(r); }
  const bag = group(sling, 0, 0.14, 0); const sandTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 96; const x = c.getContext('2d'); x.fillStyle = '#cdb68a'; x.fillRect(0, 0, 256, 96);
    for (let i = 0; i < 300; i++) { x.fillStyle = `rgba(110,85,50,${Math.random() * 0.18})`; x.fillRect(Math.random() * 256, Math.random() * 96, 2, 2); }
    x.fillStyle = '#2b2a30'; x.font = '900 54px "Trebuchet MS", sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('9', 128, 52);
    x.lineWidth = 4; x.strokeStyle = '#2b2a30'; x.fillStyle = '#2b2a30'; x.beginPath(); x.arc(214, 38, 6, 0, 7); x.fill(); x.beginPath(); x.arc(236, 40, 5, 0, 7); x.fill(); x.beginPath(); x.arc(240, 60, 7, 0, 7); x.fill(); x.beginPath(); x.arc(222, 66, 10, 0.3, 2.6); x.stroke();
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const bagBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 1.0, 6, 16), new THREE.MeshLambertMaterial({ map: sandTex })); bagBody.rotation.z = Math.PI / 2; bagBody.rotation.x = Math.PI / 2 - 0.2; bagBody.castShadow = true; bag.add(bagBody);
  for (const sx2 of [-1, 1]) { const ear = box(bag, 0.55 * sx2 > 0 ? 0.62 : -0.66, 0.08, 0.08, 0.12, 0.04, 0.16, M('#a88c5c')); ear.visible = sx2 > 0; }
  const bagRope = cyl(bag, 0, 0.18, 0, 0.012, 0.012, 2.0, M('#d9c49a')); bagRope.visible = false;

  // the invention on the stand, rebuilt whenever its parts change
  let inv = null; const invHolder = group(SG, 0, 0.14, 0);
  function setInvention(parts) { if (inv) { invHolder.remove(inv.root); } const p = { wayUp: parts.wayUp || null, seat: parts.seat || null, extras: [...(parts.extras || [])] };
    const KI = SIZE.inv / SIZE.k;   // the invention's size inside the stand's own units
    const o2 = { scale: KI }; if (p.wayUp === 'hoist') { o2.mode = 'tower'; o2.ropeTop = (H + 0.02 - 0.14 - 0.24) / KI; }
    inv = invention(invHolder, p, o2); inv.root.position.set(0, 0, -0.05);
    if (!p.wayUp) inv.root.position.y = cradleY - 0.14 - 0.6 * KI + 0.05;
    cradle.visible = !p.wayUp; inv.root.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    return inv; }
  setInvention({});

  // ---- the pegboard and the chalkboard: boards held at a fixed place on the screen, drawn over the shed's walls ----
  const ray = new THREE.Vector3();
  function screenAt(px, py, depth) { const w = view.clientWidth, h = view.clientHeight; ray.set(px / w * 2 - 1, -(py / h) * 2 + 1, 0.5).unproject(cam).sub(cam.position).normalize();
    const f = new THREE.Vector3(); cam.getWorldDirection(f); const t = depth / ray.dot(f); return cam.position.clone().addScaledVector(ray, t); }
  const unitsPerPx = (depth) => depth * 2 * Math.tan(cam.fov * Math.PI / 360) / view.clientHeight;
  // a board's box in pixels of the picture: the numbers are for a picture 520 high and grow with it; x is kept from the left or the right edge
  const boxOf = (k) => { const [x, y, w, h] = BOARDS[k], sc = view.clientHeight / 520; const W0 = view.clientWidth; const right = k === 'chalk';
    const ww = w * sc, hh = h * sc; return { x: right ? W0 - (1280 - x) * sc : x * sc, y: y * sc, w: ww, h: hh }; };
  function panel(face, frameHex, depth, order) { const g = group(yard.root); const fr = box(g, 0, -0.5, -0.02, 1, 1, 0.04, M(frameHex, { shine: 16 })); const fc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), face); g.add(fc);
    for (const [m, ord] of [[fr, order], [fc, order + 1]]) { m.material = m.material.clone(); m.material.depthTest = false; m.renderOrder = ord; m.castShadow = false; }
    return { g, fr, fc, depth }; }
  // the pegboard: brown hardboard with rows of holes, in a wooden frame
  const pegTex = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); const gr = x.createLinearGradient(0, 0, 512, 256); gr.addColorStop(0, '#c9a274'); gr.addColorStop(1, '#b48c5e'); x.fillStyle = gr; x.fillRect(0, 0, 512, 256);
    for (let i = 8; i < 512; i += 16) for (let j = 8; j < 256; j += 16) { x.fillStyle = '#6e5236'; x.beginPath(); x.arc(i, j, 2.6, 0, 7); x.fill(); x.fillStyle = 'rgba(255,240,210,.25)'; x.beginPath(); x.arc(i + 0.8, j + 1.2, 1.4, 0, 7); x.fill(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const PEG = panel(new THREE.MeshLambertMaterial({ map: pegTex }), '#6e4a2e', 3.6, 40);
  // the chalkboard: dark green slate in a wooden frame (the chalk itself is drawn by chalk.js on a canvas laid exactly over the slate)
  const slateTex = (() => { const c = document.createElement('canvas'); c.width = 256; c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#2d3a35'; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 90; i++) { x.strokeStyle = `rgba(230,240,230,${Math.random() * 0.05})`; x.lineWidth = 6 + Math.random() * 14; x.beginPath(); const a = Math.random() * 256, b = Math.random() * 256; x.moveTo(a, b); x.lineTo(a + 40 - Math.random() * 80, b + 20 - Math.random() * 40); x.stroke(); }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const BOARD = panel(new THREE.MeshLambertMaterial({ map: slateTex }), '#7a5232', 3.9, 44);
  const chalkLedge = box(BOARD.g, 0, -1.02, 0.03, 1, 0.05, 0.08, M('#6e4a2e')); chalkLedge.material = chalkLedge.material.clone(); chalkLedge.material.depthTest = false; chalkLedge.renderOrder = 46;
  // the cord with its wooden handle, hanging at the right of the board (yellow while it can be pulled)
  const CORD = group(yard.root); const cordLine = cyl(CORD, 0, -1, 0, 0.008, 0.008, 1, M('#e6d6ae')); const handleG = group(CORD); const handle = cyl(handleG, 0, -0.07, 0, 0.032, 0.032, 0.14, M('#a6744a', { shine: 30 }), { seg: 12 });
  for (const m of [cordLine, handle]) { m.material = m.material.clone(); m.material.depthTest = false; m.renderOrder = 48; m.castShadow = false; }
  const HANDLE_WOOD = handle.material, HANDLE_YELLOW = (() => { const m = M(PRESS_YELLOW, { shine: 40, em: 0.12 }).clone(); m.depthTest = false; return m; })();
  let cordPull = 0, cordOn = false;
  // BUILD-PLAN II-6: the child's own hand holds the handle at k, from 0 to 1, with the small tremble (in pixels) of a handle at its end
  let cordX = 0; const setCord = (k, x = 0) => { cordPull = k; cordX = x; };
  const setCordHandle = (on) => { cordOn = on; handle.material = on ? HANDLE_YELLOW : HANDLE_WOOD; };
  const cordBox = () => { const b = boxOf('chalk'), sc = view.clientHeight / 520; return { x: b.x + b.w + 16 * sc + cordX, top: b.y + 4 * sc, len: (b.h - 30 + cordPull * 26) * sc }; };
  // the line along which the handle is pulled, in pixels of the picture: where it hangs, and 26 pixels (at a picture height of 520) lower
  const cordEnds = () => { const b = boxOf('chalk'), sc = view.clientHeight / 520, x = b.x + b.w + 16 * sc, y = b.y + 4 * sc + (b.h - 30) * sc + 8 * sc; return [[x, y], [x, y + 26 * sc]]; };
  function layBoards() {
    for (const [P, k] of [[PEG, 'peg'], [BOARD, 'chalk']]) { const b = boxOf(k), u = unitsPerPx(P.depth); const c = screenAt(b.x + b.w / 2, b.y + b.h / 2, P.depth + 0.08); P.g.position.copy(c); P.g.quaternion.copy(cam.quaternion);
      const fw = (k === 'peg' ? 12 : 14) * view.clientHeight / 520; P.fr.scale.set((b.w + fw) * u, (b.h + fw) * u, 1); P.fr.position.set(0, 0, -0.02); P.fc.scale.set(b.w * u, b.h * u, 1); P.fc.position.set(0, 0, 0); }
    chalkLedge.scale.set(boxOf('chalk').w * unitsPerPx(BOARD.depth), 1, 1); chalkLedge.position.set(0, -boxOf('chalk').h * unitsPerPx(BOARD.depth) / 2 - 0.035, 0.03);
    const cb = cordBox(), u = unitsPerPx(3.7); CORD.position.copy(screenAt(cb.x, cb.top, 3.7)); CORD.quaternion.copy(cam.quaternion);
    cordLine.scale.set(1, cb.len * u, 1); cordLine.position.set(0, -cb.len * u, 0); handleG.position.set(0, -cb.len * u, 0); handleG.scale.setScalar(Math.max(1, 0.9 * view.clientHeight / 520 * 0.2 / 0.14 * 0.55)); }

  // ---- pictures of each part, for the plates of the pegboard: drawn once by a small renderer of their own ----
  function partPictures(ids) { const out = {}; const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(192, 192, false); r.setPixelRatio(1); r.outputColorSpace = THREE.SRGBColorSpace; r.setClearColor(0x000000, 0);
    const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#fff4e0', '#8a6a48', 2.2)); const sun = new THREE.DirectionalLight('#ffffff', 2.6); sun.position.set(2, 4, 5); sc.add(sun);
    const pc = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    for (const id of ids) { const holder = group(sc); const p = makePart(id, holder); const bb = new THREE.Box3().setFromObject(p), sz = new THREE.Vector3(), mid = new THREE.Vector3(); bb.getSize(sz); bb.getCenter(mid);
      holder.rotation.y = -0.45; holder.rotation.x = 0.12; p.position.sub(mid); const big = Math.max(sz.x, sz.y, sz.z * 0.8); const dist = big / (2 * Math.tan(14 * Math.PI / 180)) * 1.12; pc.position.set(0, big * 0.12, dist); pc.lookAt(0, 0, 0);
      r.render(sc, pc); out[id] = r.domElement.toDataURL('image/png'); sc.remove(holder); }
    r.dispose(); return out; }

  // ---- the places of things, in pixels of the picture ----
  const wpos = (obj, v = new THREE.Vector3()) => { obj.getWorldPosition(v); return v; };
  const at = (obj, dx = 0, dy = 0, dz = 0) => { const v = new THREE.Vector3(dx, dy, dz); obj.localToWorld(v); return v; };
  const anchors = {
    socket: () => at(socket, 0, -0.2, 0), cradle: () => (inv && inv.inv.wayUp && inv.inv.seat && inv.parts[inv.inv.seat] ? centre(inv.parts[inv.inv.seat]) : at(cradle, 0, 0.2, 0.3)), bracket: (i) => at(brackets[i], 0.2, 0.06, 0), dial: () => at(dialAt, 0, 0, 0),
    top: () => at(SG, 0, H + 0.3, 0), base: () => at(SG, 0, 0, 0.75), join: () => { const w = inv && inv.inv.wayUp, sd = inv && inv.inv.seat; if (!inv || !w) return at(socket, 0, -0.9, 0);
      const pS = sd && inv.parts[sd] ? centre(inv.parts[sd]) : at(cradle, 0, 0.2, 0); const pW = centre(inv.parts[w]); return new THREE.Vector3(lerp(pW.x, pS.x, 0.5), lerp(pW.y, pS.y, 0.5), Math.max(pW.z, pS.z)); },
    part: (id) => (inv && inv.parts[id] ? centre(inv.parts[id]) : null), seat: () => (inv && inv.inv.seat && inv.parts[inv.inv.seat] ? centre(inv.parts[inv.inv.seat]) : at(cradle, 0, 0.2, 0)),
    junoHead: () => { const v = wpos(F.juno.head); v.y += 0.45; return v; }, nanHead: () => { const v = wpos(F.nanDot.head); v.y += 0.42; return v; }, sandbag: () => wpos(bag) };
  function centre(obj) { const bb = new THREE.Box3(); obj.traverse((m) => { if (m.isMesh && m.visible && m.geometry) { m.geometry.computeBoundingBox(); bb.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld)); } }); const c = new THREE.Vector3(); return bb.isEmpty() ? wpos(obj) : bb.getCenter(c); }
  const pegBox = () => boxOf('peg'), chalkBox = () => boxOf('chalk');
  const handleXY = () => { const cb = cordBox(); return [cb.x, cb.top + cb.len + 8 * view.clientHeight / 520]; };

  // ---- the short scenes ----
  // Nan Dot lowers the sandbag into its sling at the start
  async function lowerBag() { bagRope.visible = true; const y0 = bag.position.y; bag.position.y = y0 + 1.8; F.nanDot.pose('hold'); sound('clank', { gain: 0.3 });
    await tw(1.6, (q) => { bag.position.y = y0 + 1.8 * (1 - ease(q)); }); bag.position.y = y0; bagRope.visible = false; sound('bonk', { gain: 0.3 }); F.nanDot.pose('sit'); }
  // the stand sags a little and creaks when it is too heavy (k from 0 to 1, kept until the weight changes)
  let sag = 0, sagTo = 0; const setHeavy = (on) => { sagTo = on ? 1 : 0; };
  // the snap of a part: the invention gives a little jolt
  async function snap(id) { if (!inv) return; const p = inv.parts[id]; if (p && inv.trick) inv.trick(id); const r = invHolder; await tw(0.18, (q) => { r.position.y = 0.14 - Math.sin(q * Math.PI) * 0.06; }); r.position.y = 0.14; }
  // BUILD-PLAN II-1: a part is bolted on: the whole stand shakes by 2 degrees for 0.3 seconds (never where less movement is asked for)
  let shakeZ = 0; async function shake() { if (reduced()) return; await tw(0.3, (q) => { shakeZ = Math.sin(q * Math.PI * 6) * (1 - q) * 2 * Math.PI / 180; }); shakeZ = 0; }
  // the cord is pulled: it stretches down and springs back
  // BUILD-PLAN II-6: pulled = the child's hand, or the plain click, has already brought it down; it springs back past its place and settles
  async function pullCord({ pulled = false, onSpring = () => {} } = {}) { if (!pulled) { sound('clank', { gain: 0.4 }); await tw(0.25, (q) => { cordPull = ease(q); }); } cordX = 0; onSpring();
    await tw(0.35, (q) => { cordPull = Math.cos(q * Math.PI * 1.5) * (1 - q); }); cordPull = 0; }
  // Pickle lifts his head (at each new name) and thumps his tail
  const pickleLook = () => { F.pickle.lookUp(0.8); F.pickle.wag(1.2); setTimeout(() => F.pickle.lookUp(0), 900); };
  // at the end Juno and the stand roll out through the door on a trolley
  const trolley = group(ST, 0, -0.02, 0); trolley.visible = false; box(trolley, 0, 0, 0, W * K + 0.4, 0.06, 1.1, M('#5a616e', { shine: 40 })); for (const [x2, z2] of [[-0.7, 0.45], [0.7, 0.45], [-0.7, -0.45], [0.7, -0.45]]) cyl(trolley, x2, -0.08, z2, 0.07, 0.07, 0.05, M('#2a2a33'), { rx: Math.PI / 2 }).position.set(x2, -0.01, z2);
  async function rollOut() { trolley.visible = true; ST.position.y = 0.16; const a = ST.position.clone(), door = new THREE.Vector3(...L(-0.9, 0.16, -2.4)), j0 = F.juno.root.position.clone(); F.juno.pose('hold'); sound('crawler', { gain: 0.3 });
    await tw(1.0, (q) => { const e = ease(q); ST.position.set(lerp(a.x, door.x, e * 0.45), 0.16, lerp(a.z, a.z - 0.6, e)); F.juno.root.position.set(lerp(j0.x, a.x - 0.9, e), 0, lerp(j0.z, a.z - 0.9, e)); F.juno.face(toward([F.juno.root.position.x, 0, F.juno.root.position.z], [a.x, 0, a.z])); });
    const b = ST.position.clone(), j1 = F.juno.root.position.clone(); F.juno.face(Math.PI);
    await tw(1.6, (q) => { const e = ease(q); ST.position.set(lerp(b.x, door.x, e), 0.16, lerp(b.z, door.z - 1.6, e)); ST.scale.setScalar(1 - 0.05 * e); F.juno.root.position.set(lerp(j1.x, door.x - 0.3, e), 0, lerp(j1.z, door.z - 2.2, e)); });
    sound('clank', { gain: 0.25 }); }

  const ticks = [];
  s.tick = (t, dt) => { yard.tick(t, dt); layBoards(); if (inv) inv.tick(t, dt); sag += (sagTo - sag) * Math.min(1, dt * 6); SG.position.y = -sag * 0.05; SG.rotation.z = Math.sin(t * 13) * 0.004 * sag + shakeZ; for (const f of ticks) f(t, dt); };
  // the boxes of everything in pixels (for the play script's checks of the brief's sizes)
  const measure = () => { const out = {}; const things = { juno: F.juno.root, nanDot: F.nanDot.root, pickle: F.pickle.root, stand: SG, invention: inv && inv.root };
    for (const [k, ob] of Object.entries(things)) { if (!ob) continue; const b = new THREE.Box3().setFromObject(ob); if (b.isEmpty()) continue; out[k] = pxBox(b); } out.peg = pegBox(); out.chalk = chalkBox(); return out; };
  return { s, yard, F, SG, ST, setInvention, get inv() { return inv; }, anchors, measure, pegBox, chalkBox, handleXY, setCord, cordEnds, shake, setCordHandle, setHeavy, snap, pullCord, lowerBag, pickleLook, rollOut, partPictures, ticks, wpos, cam };
}

// a box in the world as a box of pixels on the screen [x0, y0, x1, y1]
export function pxBox(b) { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const [px, py] = toView(new THREE.Vector3(x, y, z)); x0 = Math.min(x0, px); y0 = Math.min(y0, py); x1 = Math.max(x1, px); y1 = Math.max(y1, py); }
  return [Math.round(x0), Math.round(y0), Math.round(x1), Math.round(y1)]; }
// a world point in pixels of the picture (#view), with the stage's own camera
export function toView(v) { const r = view.getBoundingClientRect(); const [x, y] = project(v.x, v.y, v.z, r); return [x - r.left, y - r.top]; }
export { cam };
