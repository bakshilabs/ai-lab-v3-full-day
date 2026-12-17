// The picture of Resource Board (BRIEF.md, "Place, camera, time and light"): the Map Room of Beacon Station at 12:00, seen from the near edge of
// the Snow Table at a child's height. Everything big is the shared valley's (../../valley/): the room, the Snow Table's white land, the river in
// blue glass, the crew, Tally and Maple. This file places them, sets the five places (and the school hall) on the model far apart in one row so
// that each can be read and hit (BRIEF.md, "The three things most likely to go wrong", 1: the true map is bent a little), builds those small model
// buildings (QUESTIONS.md), paints the pieces and the waiting figure once as small pictures for the page, and takes the round pictures of the real
// places in the valley. It holds no words.
import { THREE, newScene, renderer, QS } from '../../../level-kit/stage.js';
import { buildValley } from '../../valley/valley.js';
import { STANDS, PLACES, heightAt } from '../../valley/layout.js';
import { person, mat } from '../../valley/folk.js';
import { plough, truck, van, trundle, scout } from '../../valley/machines.js';
import * as record from '../../valley/record.js';

// the picture above the band at 1280 by 720 is 1280 by 524. The places stand in one row; each has its need card above it, its building in the
// middle and its two docks below; the tray of pieces runs along the near edge. Everything on the page is placed from these once.
export const REF = [1280, 524];
export const ORDER = ['brook', 'bridge', 'pine', 'pavilion', 'farm', 'school'];
// The model's white land is seen as a trapezium, narrow at the back (about 420 pixels) and wide at the front (about 1040), between about 242
// and 393 pixels down; the row of places stands where it is about 800 wide, and the school hall, which comes only in the second hour, at the
// wide front right corner (QUESTIONS.md). Everything else on the page is placed in screen pixels from the projected building.
export const COL = { brook: 320, bridge: 480, pine: 640, pavilion: 800, farm: 960, school: 1090 };
export const ROW = { build: 330, dock: 382, tray: 468 };
export const BUILD_Y = { school: 366 };
export const DOCK_DX = 38, DOCK_DY = 52;
export const PIECES = ['plough', 'truck', 'van', 'trundle', 'scout'];
export const TRAY_X = { plough: 360, truck: 470, van: 580, trundle: 690, scout: 800 };
export const SPOT = { charge: [935, 468], slip: [1180, 352], start: [98, 470] };
const H = heightAt;

export function makeScene() {
  const s = newScene(60), colour = record.colour();
  const V = buildValley(s, { hour: 12, colour, people: true, snowfall: 0.12 });
  const C = V.cameras.map, t = (QS.get('cam') || '').split(',').map(Number);
  // the camera: the valley's own Map Room camera (?cam= moves it a little, for checking only)
  // raised by 35 per cent of its height over the floor, brought 0.7 nearer and tipped down, so that the model fills the picture (PROUD-PLAN item 6)
  const RAISE = 1.75 * 0.35, NEAR = 0.7;
  const eye = [C.eye[0], C.eye[1] + RAISE + (t[0] || 0), C.eye[2] - NEAR + (t[1] || 0)], at = [C.at[0], C.at[1] + 0.05 + (t[2] || 0), C.at[2] + (t[3] || 0)], fov = C.fov + (t[4] || 0);
  V.setCentre([(eye[0] + at[0]) / 2, (eye[2] + at[2]) / 2], 26);
  Object.assign(s, { eye, at, fov, still: true, minAspect: 1.7 });
  const P = V.people, st = V.st, S = V.station, SM = STANDS.map;
  const put = (who, [x, y, z, a = 0]) => { who.at(...st(x, y, z)).face(a); who.root.visible = true; return who; };
  const CREW = ['bo', 'lin', 'ife', 'kofi', 'juno'];
  for (const n of CREW) put(P[n], SM[n]).pose(n === 'ife' ? 'mug' : n === 'juno' ? 'hold' : 'stand');
  put(V.tally, [SM.tally[0] + 0.25, SM.tally[1], SM.tally[2] + 0.2, -0.9]); V.tally.lamps(0);
  put(V.maple, [-4.2, 3.4, -0.2, 1.3]).lie(true);
  S.setTime(12, 0);
  const tableTop = S.snowTable.root; tableTop.updateWorldMatrix(true, true);
  // the Snow Table keeps its white land, its blue glass river and its little firs; its tiny houses and grooves stand where the true map has them
  // and would be mistaken for the places, so they are put away, and this level's own places and grooves are set in one row instead
  tableTop.children.forEach((c, i) => { if (i > 1 && c.isMesh && c.geometry && c.geometry.type === 'BoxGeometry') c.visible = false; });
  const land = tableTop.children[0];

  // ---- from the screen of 1280 by 524 to the model: the ray through a point meets the white land ----
  const ref = new THREE.PerspectiveCamera(fov, REF[0] / REF[1], 0.05, 200); ref.position.set(...eye); ref.lookAt(...at); ref.updateProjectionMatrix(); ref.updateMatrixWorld();
  const ray = new THREE.Raycaster(); s.scene.updateMatrixWorld(true);
  const onLand = (sx, sy) => { ray.setFromCamera(new THREE.Vector2(sx / REF[0] * 2 - 1, -(sy / REF[1]) * 2 + 1), ref); const h = ray.intersectObject(land, false)[0]; if (h) return h.point.clone();
    const y = tableTop.getWorldPosition(new THREE.Vector3()).y + 0.02, k = (y - ray.ray.origin.y) / ray.ray.direction.y; return ray.ray.origin.clone().addScaledVector(ray.ray.direction, k); };
  const focal = REF[1] / 2 / Math.tan(fov * Math.PI / 360);
  const unit = (p, px) => px * p.distanceTo(ref.position) / focal;   // the world size of px pixels at p

  // ---- the places: a small model building for each, a short groove from its docks, and the anchors the page is placed from ----
  const anchors = {}, builds = {}, grooveM = mat('#d6dce8');
  const local = (p) => tableTop.worldToLocal(p.clone());
  for (const id of ORDER) { const x = COL[id], by = BUILD_Y[id] || ROW.build;
    const b = onLand(x, by), u = unit(b, 58);
    anchors[id] = { build: b, top: b.clone().add(new THREE.Vector3(0, u * 0.9, 0)), front: onLand(x, by + 22), dock: onLand(x, by + DOCK_DY), unit: u };
    const g = new THREE.Group(); g.position.copy(local(b)); g.scale.setScalar(u / tableTop.getWorldScale(new THREE.Vector3()).x); tableTop.add(g); builds[id] = makeBuilding(id, g);
    // the groove: from between the two docks up to the front of the building
    const a = local(onLand(x, by + DOCK_DY + 4)), f = local(anchors[id].front), L = Math.hypot(f.x - a.x, f.z - a.z), gr = new THREE.Mesh(new THREE.BoxGeometry(u * 0.22, 0.004, L), grooveM);
    gr.position.set((a.x + f.x) / 2, Math.max(a.y, f.y) + 0.002, (a.z + f.z) / 2); gr.rotation.y = Math.atan2(f.x - a.x, f.z - a.z); gr.receiveShadow = true; tableTop.add(gr); builds[id].groove = gr; }
  // the long groove along the row, the road that joins the places
  { const a = local(onLand(COL.brook - 70, ROW.dock + 6)), b2 = local(onLand(COL.farm + 70, ROW.dock + 6)), L = Math.hypot(b2.x - a.x, b2.z - a.z); const gr = new THREE.Mesh(new THREE.BoxGeometry(L, 0.004, anchors.brook.unit * 0.2), grooveM);
    gr.position.set((a.x + b2.x) / 2, Math.max(a.y, b2.y) + 0.001, (a.z + b2.z) / 2); gr.rotation.y = -Math.atan2(b2.z - a.z, b2.x - a.x); tableTop.add(gr); }
  builds.school.root.visible = false; builds.school.groove.visible = false;

  // ---- the round pictures: the real place in the valley at that time, in a camera of its own ----
  const capCam = new THREE.PerspectiveCamera(40, 1, 0.2, 300);
  const roundC = document.createElement('canvas'); roundC.width = roundC.height = 440; const roundX = roundC.getContext('2d');
  function shoot(c) { const el = renderer.domElement; capCam.aspect = el.width / el.height; capCam.fov = c.fov; capCam.position.set(...c.eye); capCam.lookAt(...c.at); capCam.updateProjectionMatrix(); capCam.updateMatrixWorld();
    renderer.setRenderTarget(null); renderer.render(s.scene, capCam); const side = Math.min(el.width, el.height); roundX.clearRect(0, 0, 440, 440); roundX.drawImage(el, (el.width - side) / 2, (el.height - side) / 2, side, side, 0, 0, 440, 440); return roundC.toDataURL('image/jpeg', 0.88); }
  const putW = (who, x, z, a = 0, dy = 0) => { who.at(x, V.groundAt(x, z) + dy, z).face(a); who.root.visible = true; return who; };
  const VALLEY_FOLK = ['ade', 'kaur', 'jas', 'ravi', 'pia', 'dot', 'albert', 'bell', 'wyn', 'pell', 'mo', 'finch'];
  const VEH = { plough: V.plough, truck: V.truck, van: V.van, trundle: V.trundle, scout: V.scout };
  const vehHome = Object.fromEntries(Object.entries(VEH).map(([k, v]) => [k, { p: v.root.position.clone(), r: v.root.rotation.y, vis: v.root.visible }]));
  const camAt = (x, z, dx, dz, up, look = 1.1, fovR = 44) => ({ eye: [x + dx, H(x + dx, z + dz) + up, z + dz], at: [x, H(x, z) + look, z], fov: fovR });
  // what is in each round picture: place is the place, helped is the piece that helped (or null), kind is 'helped', 'waiting', 'waited2' or 'comfort'
  function roundPicture(place, kind, by, extra = {}) {
    const shown = []; const show = (who, x, z, a, pose = 'stand') => { if (!who) return; putW(who, x, z, a).pose(pose); if (who.smile) who.smile(6); shown.push(who); };
    const veh = (k, x, z, a, dy = 0) => { const v = VEH[k]; v.root.position.set(x, V.groundAt(x, z) + dy, z); v.root.rotation.y = a; v.root.visible = true; };
    let c;
    if (place === 'brook') { const b = PLACES.brookHouse; const lx = b.x + 4.2, lz = b.z;
      V.light('lounge', kind === 'helped' ? 1 : 0.25, true); V.light('brook', kind === 'helped' ? 1 : 0.3, true);
      show(P.dot, lx - 0.8, lz + 0.6, 0.3, kind === 'helped' ? 'stand' : 'arms'); show(P.albert, lx + 0.6, lz + 0.9, -0.4); show(P.bell, lx, lz - 0.4, 0, 'mug');
      if (by && by !== 'scout') veh(by, lx - 1.5, lz + 4.4, -1.4);
      c = camAt(lx, lz + 0.4, 2.6, 7.6, 2.6, 1.0, 40); }
    else if (place === 'bridge') { const b = PLACES.bridgeHill;
      if (kind === 'helped') { veh(by === 'truck' ? 'truck' : 'plough', b.x - 2.5, b.z + 0.2, -1.57); show(P.mo, b.x + 1.8, b.z + 2.2, -0.8); show(P.pell, b.x + 2.6, b.z + 2.6, -1.2); }
      else if (kind === 'waited2') { const k = PLACES.keeperHut; show(P.mo, k.x - 1.2, k.z + 2.0, 0.4, 'mug'); show(P.pell, k.x + 0.6, k.z + 2.2, -0.5, 'mug'); show(P.finch, k.x - 0.2, k.z + 2.8, 3.1, 'mug'); c = camAt(k.x, k.z + 1.6, 1.8, 7.2, 2.4, 1.2, 40); }
      else { show(P.mo, b.x + 0.8, b.z + 1.8, -0.4); show(P.pell, b.x + 1.8, b.z + 2.0, -0.9, 'mug'); }
      if (!c) c = camAt(b.x, b.z + 0.8, 2.0, 8.0, 3.0, 1.0, 44); }
    else if (place === 'pine') { const pr = PLACES.pineRow, hx = pr.x, hz = pr.z;
      V.light('ade', 1, true); show(P.ade, hx - 0.3, hz + 1.9, 0, 'stand'); P.ade.wave(30);
      if (kind === 'neighbour' || !by) show(P.kaur, hx + 0.9, hz + 2.3, -0.6);
      if (by === 'scout') { VEH.scout.root.position.set(hx + 0.6, V.groundAt(hx + 0.6, hz + 2.6) + 0.35, hz + 2.6); VEH.scout.root.visible = true; show(P.kaur, hx + 1.3, hz + 2.2, -0.8); }
      else if (by) veh(by, hx + 2.4, hz + 4.6, -1.5);
      c = camAt(hx, hz + 1.6, 1.6, 6.0, 1.8, 1.2, 46); }
    else if (place === 'pavilion') { const pv = PLACES.pavilion;
      if (kind === 'helped') { show(P.jas, pv.x - 0.8, pv.z + 2.8, 0.2); show(P.ravi, pv.x + 0.1, pv.z + 3.0, 0); show(P.pia, pv.x + 0.8, pv.z + 2.9, -0.3); P.pia.wave(30);
        if (by === 'trundle') veh('trundle', pv.x + 2.6, pv.z + 3.4, -1.4); else if (by) veh(by, pv.x + 3.2, pv.z + 4.4, -1.5); }
      else if (kind === 'waited2') { show(P.jas, pv.x - 0.6, pv.z + 3.4, 0.3); show(P.ravi, pv.x + 0.3, pv.z + 3.6, 0); show(P.pia, pv.x + 1.0, pv.z + 3.4, -0.3); show(P.finch, pv.x + 1.8, pv.z + 3.2, -0.6); }
      else { show(P.jas, pv.x - 0.6, pv.z + 1.9, 0.1, 'sit'); show(P.ravi, pv.x + 0.1, pv.z + 2.0, 0, 'sit'); show(P.pia, pv.x + 0.75, pv.z + 1.9, -0.1, 'sit'); if (extra.comfort) { VEH.scout.root.position.set(pv.x + 1.8, V.groundAt(pv.x + 1.8, pv.z + 2.4) + 0.3, pv.z + 2.4); VEH.scout.root.visible = true; } }
      c = camAt(pv.x, pv.z + 2.2, 1.6, 6.4, 2.0, 0.9, 44); }
    else if (place === 'farm') { const fm = PLACES.farm; show(P.wyn, fm.x - 1.0, fm.z + 1.4, 0.3);
      if (kind === 'helped') { veh('truck', fm.x + 3.0, fm.z + 1.0, -1.2); }
      c = camAt(fm.x - 2, fm.z - 0.5, 3.0, 11.0, 4.0, 1.6, 46); }
    else { const sh = PLACES.schoolHall; V.light('school', kind === 'helped' ? 1 : 0.2, true); if (by) veh(by, sh.x + 4.6, sh.z + 1.0, -1.57);
      c = camAt(sh.x, sh.z, 8.0, 7.0, 3.0, 1.6, 46); }
    const pic = shoot(c);
    for (const w of shown) w.root.visible = false; P.ade.wave(0);
    for (const [k, v] of Object.entries(VEH)) { v.root.position.copy(vehHome[k].p); v.root.rotation.y = vehHome[k].r; v.root.visible = vehHome[k].vis; }
    V.light('lounge', 0.4, true); V.light('ade', 0.4, true); V.light('school', 0.3, true); V.light('brook', 0.4, true);
    return pic; }
  for (const n of VALLEY_FOLK) if (P[n]) P[n].root.visible = false;

  // ---- the small pictures of the pieces and of the waiting figure, painted once with a camera of their own ----
  const sprites = paintSprites(colour);

  // the lean towards a place when its round picture opens (two seconds; never while a piece is held)
  const base = { eye: [...eye], at: [...at] };
  const leanTo = (id, k) => { const b = anchors[id].build; const e = base.eye.map((v, i) => v + ([b.x, b.y, b.z][i] - v) * 0.12 * k), a2 = base.at.map((v, i) => v + ([b.x, b.y, b.z][i] - v) * 0.25 * k); s.eye = e; s.at = a2; };

  const tick = (tt, dt) => { for (const b of Object.values(builds)) b.tick && b.tick(tt, dt); };
  // the fixed spots in the near part of the table: the tray, the charging stand, Tally's slip and "Start the hour"
  const spots = { tray: Object.fromEntries(PIECES.map((p) => [p, onLand(TRAY_X[p], ROW.tray)])) };
  for (const [k, [x, y]] of Object.entries(SPOT)) spots[k] = onLand(x, y);
  const resetLean = () => { s.eye = [...base.eye]; s.at = [...base.at]; };
  return { s, V, P, S, CREW, anchors, builds, roundPicture, sprites, leanTo, resetLean, tick, tableTop, spots };
}

// ---- the small model buildings, in the block style, one unit about 58 pixels wide in the picture; each gives back { root, set(state) } ----
function makeBuilding(id, g) {
  const box = (x, y, z, w, h, d, hex, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m || mat(hex)); b.position.set(x, y, z); b.castShadow = true; b.receiveShadow = true; g.add(b); return b; };
  const SNOW = mat('#f6f9ff'), warm = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc070').multiplyScalar(1.5) }), cold = new THREE.MeshBasicMaterial({ color: '#5a6680' });
  const roof = (w, d, y, hex, steps = 2) => { for (let i = 0; i < steps; i++) { const ww = w + 0.1 - i * w * 0.2, dd = d + 0.1 - i * d * 0.32; box(0, y + i * 0.1 + 0.05, 0, ww, 0.1, dd, hex); box(0, y + i * 0.1 + 0.11, 0, ww - 0.02, 0.04, dd - 0.02, null, SNOW); } };
  const wins = (n, w, y, z, m) => { const out = []; for (let i = 0; i < n; i++) { const b = box(-w / 2 + (i + 0.5) * w / n, y, z, w / n * 0.5, 0.13, 0.02, null, m); b.castShadow = false; out.push(b); } return out; };
  const root = g; let state = null; const api = { root, tick: null, set(st2) { state = st2; } };
  if (id === 'brook') { box(0, 0.22, 0, 1.55, 0.44, 0.6, '#e8dcc8'); roof(1.55, 0.6, 0.44, '#5a5f72'); const w = wins(5, 1.35, 0.26, 0.31, warm); box(0.55, 0.7, -0.1, 0.1, 0.24, 0.1, '#8a5a4a');
    box(-0.1, 0.12, 0.31, 0.14, 0.24, 0.02, '#3a5a8a'); api.set = (st2) => { for (const b of w) b.material = st2 === 'cold' ? cold : warm; }; }
  if (id === 'bridge') { box(0, 0.06, 0, 1.6, 0.12, 0.7, '#f2f6fc'); box(0, 0.16, 0.02, 1.62, 0.04, 0.26, '#d6dce8');
    // the stone bridge over a strip of the blue glass, the milk lorry and two cars waiting behind the drift
    box(-0.55, 0.02, 0.02, 0.36, 0.03, 0.72, '#5a9ad8'); box(-0.55, 0.22, 0.02, 0.44, 0.08, 0.3, '#a8a49a'); for (const sx of [-0.2, 0.2]) box(-0.55 + sx * 0.9, 0.24, 0.02, 0.04, 0.12, 0.3, '#8a8478');
    const lorry = new THREE.Group(); g.add(lorry); lorry.position.set(0.05, 0.18, 0.02); const lb = (x, y, z, w, h, d, hex) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(hex)); b.position.set(x, y, z); b.castShadow = true; lorry.add(b); return b; };
    lb(0, 0.12, 0, 0.42, 0.22, 0.2, '#f4f2ec'); lb(0.27, 0.1, 0, 0.14, 0.18, 0.2, '#3a6ab8'); lb(-0.04, 0.12, 0.101, 0.3, 0.06, 0.005, '#4a7ac8');
    const cars = [['#c84a3a', 0.48], ['#4a8a5a', 0.7]].map(([c2, x]) => { const k = new THREE.Group(); g.add(k); k.position.set(x, 0.18, 0.04); const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.13), mat(c2)); b1.position.y = 0.05; b1.castShadow = true; k.add(b1); const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.12), mat('#b8d4e8')); b2.position.set(-0.01, 0.12, 0); k.add(b2); return k; });
    const drift = box(-0.28, 0.24, 0.02, 0.2, 0.16, 0.36, null, SNOW); drift.scale.set(1, 1, 1);
    api.set = (st2) => { drift.visible = st2 !== 'clear'; const away = st2 === 'clear'; lorry.visible = !away; cars.forEach((k) => { k.visible = !away; }); }; }
  if (id === 'pine') { box(0, 0.2, 0, 0.62, 0.4, 0.5, '#9fb89a'); roof(0.62, 0.5, 0.4, '#4a5266'); const w = wins(1, 0.3, 0.24, 0.26, warm); box(0.16, 0.12, 0.26, 0.13, 0.24, 0.02, '#8a3a3a');
    box(0.3, 0.62, -0.12, 0.08, 0.2, 0.08, '#8a5a4a'); box(-0.5, 0.06, 0.12, 0.5, 0.05, 0.02, '#6a4a32'); for (const x of [-0.72, -0.5, -0.28]) box(x, 0.06, 0.12, 0.03, 0.12, 0.03, '#6a4a32');
    const batt = box(-0.18, 0.1, 0.3, 0.12, 0.16, 0.06, '#2a2e38'); const bl = box(-0.18, 0.13, 0.335, 0.06, 0.04, 0.005, null, new THREE.MeshBasicMaterial({ color: new THREE.Color('#7ae0a0').multiplyScalar(1.4) })); bl.castShadow = false; void batt; void w; }
  if (id === 'pavilion') { box(0, 0.17, 0, 0.9, 0.34, 0.44, '#f2efe6'); roof(0.94, 0.5, 0.34, '#2e7a5a'); for (const x of [-0.38, -0.13, 0.13, 0.38]) box(x, 0.17, 0.27, 0.04, 0.34, 0.04, '#2e7a5a');
    box(0, 0.02, 0.3, 0.92, 0.04, 0.16, '#c8b89a'); wins(2, 0.6, 0.22, 0.225, warm); for (const x of [-0.62, -0.58, -0.54]) box(x, 0.08, 0.36, 0.015, 0.16, 0.015, '#f4ead4'); }
  if (id === 'farm') { box(-0.18, 0.2, 0, 1.0, 0.4, 0.5, '#a84a3a'); box(-0.18, 0.13, 0.26, 0.2, 0.26, 0.02, '#6a2a2a'); box(0.6, 0.2, 0.06, 0.4, 0.4, 0.4, '#efe6d4'); roof(0.4, 0.4, 0.4, '#6a3a3a', 2);
    // the barn's roof: two halves that meet in the middle under a heavy cap of snow, so that it can sag in the middle or come down at one corner
    const halves = [-1, 1].map((sx) => { const pv = new THREE.Group(); pv.position.set(-0.18 + sx * 0.5, 0.4, 0); g.add(pv); const r = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.58), mat('#4a4a52')); r.position.set(-sx * 0.25, 0.03, 0); r.castShadow = true; pv.add(r);
      const sn = new THREE.Mesh(new THREE.BoxGeometry(0.49, 0.09, 0.54), mat('#f6f9ff')); sn.position.set(-sx * 0.25, 0.1, 0); sn.castShadow = true; pv.add(sn); return pv; });
    const sheep = []; for (let i = 0; i < 6; i++) { const sg = new THREE.Group(); sg.position.set(0.2 + (i % 3) * 0.13, 0, 0.42 + Math.floor(i / 3) * 0.12); g.add(sg); const b = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.11), mat('#f4efe4')); b.position.y = 0.05; b.castShadow = true; sg.add(b); const hd = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.04), mat('#2a2a30')); hd.position.set(0, 0.07, 0.07); sg.add(hd); sheep.push(sg); }
    api.set = (st2) => { halves[0].rotation.z = st2 === 'sagging' ? -0.22 : st2 === 'cornerDown' ? -0.22 : 0; halves[1].rotation.z = st2 === 'sagging' ? 0.22 : st2 === 'cornerDown' ? 0.55 : 0; halves[1].rotation.x = st2 === 'cornerDown' ? 0.18 : 0; };
    api.tick = (tt) => { sheep.forEach((sg, i) => { sg.rotation.y = Math.sin(tt * 0.6 + i * 1.7) * 0.6; }); }; }
  if (id === 'school') { box(0, 0.25, 0, 1.2, 0.5, 0.56, '#b8644a'); roof(1.2, 0.56, 0.5, '#4a5266'); const w = wins(4, 1.0, 0.28, 0.29, cold); box(0, 0.86, 0, 0.16, 0.18, 0.16, '#f4f2ec'); box(0, 0.98, 0, 0.2, 0.05, 0.2, '#4a5266');
    box(0, 0.12, 0.29, 0.16, 0.24, 0.02, '#2a4a6a'); api.set = (st2) => { for (const b of w) b.material = st2 === 'lit' ? warm : cold; }; }
  return api;
}

// ---- the pieces and the waiting figure as small pictures (data URLs), lit like the room, with no ground ----
function paintSprites(colour) {
  const out = {}; let r2;
  try { const cv = document.createElement('canvas'); cv.width = 360; cv.height = 240; r2 = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, preserveDrawingBuffer: true }); r2.setClearColor(0x000000, 0); r2.outputColorSpace = THREE.SRGBColorSpace;
  } catch (e) { return out; }
  const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight('#fff4e4', '#c8a878', 1.7)); const sun = new THREE.DirectionalLight('#ffe2b8', 2.6); sun.position.set(-3, 6, 5); sc.add(sun); const fill = new THREE.DirectionalLight('#cfe0ff', 0.7); fill.position.set(4, 2, -3); sc.add(fill);
  const cam2 = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  const paint = (name, build, dir = [-2.2, 1.4, 3.2], w = 360, h = 240) => { const g = new THREE.Group(); sc.add(g); const thing = build(g); g.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(g), c = bb.getCenter(new THREE.Vector3()), size = bb.getSize(new THREE.Vector3()).length();
    cam2.position.copy(c).addScaledVector(new THREE.Vector3(...dir).normalize(), size * 3); cam2.lookAt(c); cam2.updateMatrixWorld();
    // the frame that fits the eight corners of the box, kept to the canvas's shape
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; const v = new THREE.Vector3(); cam2.left = -1; cam2.right = 1; cam2.top = 1; cam2.bottom = -1; cam2.updateProjectionMatrix();
    for (const px of [bb.min.x, bb.max.x]) for (const py of [bb.min.y, bb.max.y]) for (const pz of [bb.min.z, bb.max.z]) { v.set(px, py, pz).applyMatrix4(cam2.matrixWorldInverse); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
    let cw = (x1 - x0) * 1.06, ch = (y1 - y0) * 1.06; const asp = w / h; if (cw / ch > asp) ch = cw / asp; else cw = ch * asp; const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    Object.assign(cam2, { left: mx - cw / 2, right: mx + cw / 2, top: my + ch / 2, bottom: my - ch / 2 }); cam2.updateProjectionMatrix();
    r2.setSize(w, h, false); r2.clear(); r2.render(sc, cam2); out[name] = r2.domElement.toDataURL('image/png'); sc.remove(g); void thing; };
  const side = [-2.2, 1.4, 3.2];
  // on the tiles only (not in the valley), the thing that tells each vehicle apart is made larger: the plough's blade, the three bars on the truck's
  // back and the van's white round with its cross (PROUD-PLAN item 7)
  paint('plough', (g) => { const v = plough(g, colour); v.root.rotation.y = Math.PI / 2; v.tick(0.4, 0);
    const blade = v.g.children.find((c) => c.isGroup && Math.abs(c.position.z - 2.75) < 0.01); if (blade) { blade.scale.set(1, 1.7, 1.7); blade.position.y = 0.45; } });
  paint('truck', (g) => { const v = truck(g, colour); v.root.rotation.y = Math.PI / 2; v.tick(0.4, 0);
    for (const c of v.g.children) if (c.isMesh && c.geometry.type === 'BoxGeometry' && Math.abs(c.geometry.parameters.width - 1.8) < 0.01 && Math.abs(c.geometry.parameters.height - 0.08) < 0.01) c.scale.set(1, 3, 3); });
  paint('van', (g) => { const v = van(g, colour); v.root.rotation.y = Math.PI / 2; v.tick(0.4, 0);
    for (const c of v.g.children) if (c.isMesh && Math.abs(Math.abs(c.position.x) - 1.015) < 0.02 && Math.abs(c.position.y - 1.9) < 0.01) c.scale.multiply(c.geometry.type === 'CylinderGeometry' ? new THREE.Vector3(1.7, 1, 1.7) : new THREE.Vector3(1, 1.7, 1.7)); });
  paint('trundle', (g) => { const v = trundle(g, colour, true); v.root.rotation.y = Math.PI / 2; });
  paint('scout', (g) => { const v = scout(g, colour); v.root.rotation.y = 0.5; });
  for (const k of ['plough', 'truck', 'van', 'trundle', 'scout']) out[k + 'Dir'] = side;
  // the seated wooden figure looking at a watch: a person painted in the colours of pale wood, sitting, the left wrist raised
  paint('waiting', (g) => { const p = person(g, { skin: '#e0b884', hair: '#b07a48', style: 'short', shirt: '#d8aa70', coat: '#c8945a', legs: '#b8844e', boots: '#8a5a30' }); p.pose('sit'); p.tick(0, 0.016);
    for (let i = 0; i < 40; i++) p.tick(i * 0.05, 0.05);
    if (p.head) { p.head.rotation.x = 0.38; p.head.rotation.y = 0.35; }
    const stool = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.5, 0.5), mat('#9a6638')); stool.position.set(0, 0.25, -0.12); g.add(stool); p.root.position.y = 0.14; p.root.rotation.y = 0.3; }, [1.2, 1.0, 3.4], 200, 240);
  // the small pictures of the places, for the undersides, the docks' hints and the small models of "Compare two plans"
  for (const id of ORDER) paint(`place_${id}`, (g) => { const b = makeBuilding(id, g); if (id === 'school') b.set('lit'); }, [0.5, 0.9, 2.4], 200, 140);
  try { r2.dispose(); } catch (e) { /* nothing to free */ }
  return out;
}
