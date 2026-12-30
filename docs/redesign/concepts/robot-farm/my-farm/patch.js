// patch.js: the place of My Robot Farm (../game/PART-2-PLAN.md, section 7): the child's own patch of Long Field, its robot and everything that can stand there.
// It draws and moves things and knows nothing about buttons or words; main.js holds those. The ground, the shade, the tags, the flag and the pull were copied
// from ../levels/2-weed-hunt/level.js, which this file never imports. Every decision of the robot is digby(plant, tags) of ../farm/brain.js.
//   const p = makePatch({ emblem })
//   p.w                       the world, as plain data (section 7.6);  p.write(data) builds it at once;  p.fresh() is Long Field as Weed Hunt begins
//   p.plantAt(i, kind), p.lift(i), p.movePlant(a, b), p.setTag(i, label | null), p.addThing(kind, spot), p.liftThing(spot), p.moveThing(a, b), p.setRobot({...}), p.rain(on)
//   p.run({ onSee })          the robot works the rows; it resolves when the robot is back at its waiting place;  p.stop() ends it at any moment
//   p.putBack()               the pulled plants stand in their squares again, and the rings of sticks and the flags are gone;  p.last: Map of square -> what the robot decided
//   p.mark([i, j])          the squares that the card speaks of have their pale rings, larger;  p.mark([]) takes them away;  p.hop(i) one small hop of the tag, or of the plant
//   p.glow('cells' | 'spots' | 'tags' | null)   what can be pressed now;  p.pick(e, 'cells' | 'spots' | 'tags' | 'all') gives { cell } or { spot } under the pointer
import { view, canvas, cam, tw, ease, THREE } from '../../level-kit/stage.js';
import { mat, box, cyl, ball, group, hash, canvasTex } from '../farm/mats.js';
import { farmScene, buildFarm, crate } from '../farm/farm.js';
import { WEED_PATCH, PLACES } from '../farm/layout.js';
import { DATA, weedPlant, digby } from '../farm/brain.js';
import { robot } from '../farm/robots.js';
import { basket, hen, duck, bees } from '../farm/folk.js';
import { plant, pumpkin } from '../farm/produce.js';
import { alive } from '../farm/alive.js';
import { sound } from '../farm/farm-sound.js';
import { PAINTS } from './icons.js';

export { PAINTS };
export const PLANTS = ['carrot', 'lettuce', 'kale', 'pumpkin', 'thistle', 'dock', 'bindweed'];
export const THINGS = ['crate', 'basket', 'pumpkin', 'hen', 'duck', 'hive', 'scarecrow', 'lantern'];
export const HATS = ['none', 'straw', 'woolly', 'flowers'];
const P = WEED_PATCH, ROWZ = [P.rows[3], P.rows[2], P.rows[1], P.rows[0]], XW = P.x0, ZTOP = P.rows[0] - P.dz / 2;   // rows are counted from the south, as in the saved world
export const cellAt = (i) => [XW + (i % 9 + 0.5) * P.dx, ROWZ[Math.floor(i / 9)]];
export const spotAt = (k) => [-35.6 + 2 * (k % 6), k < 6 ? 16.2 : 24.4];
export const HOME = [-37.6, 21.6], HEAP = [-23.6, 19.5];
export const RUN_SPEED = 2.4;

export function makePatch({ emblem = null } = {}) {
  const s = farmScene(10, { half: 16, centre: [-30, 0, 19.6] }); s.still = true;
  const farm = buildFarm(s, { season: 'summer', time: 10, emblem, near: [-30.6, 19.5] }); farm.setClock(10, 0);
  // the farm's own flat painted shade would cut through the ground that is laid here as a dark band, so it is hidden in this page only (PROUD-PLAN.md, small faults, item 1)
  s.scene.traverse((o) => { if (o.isMesh && o.material && o.material.color && o.material.color.getHexString() === '10202a' && o.scale.x === 13) o.visible = false; });
  const Y = farm.ground, LIFT = 0.2, inSlab = (x, z) => x > XW - 2.6 && x < -21.6 && z > ZTOP - 1.9 && z < 25.5, GY = (x, z) => Y(x, z) + (inSlab(x, z) ? LIFT : 0);
  const sunDir = s.sun.position.clone().sub(s.sun.target.position).normalize(), SUN = s.sun.intensity;

  // ---- the ground (copied from Weed Hunt, and reaching a little further, so that the two rows of things stand on it too) ----
  const Z0 = ZTOP - 1.9, Z1 = 25.5, ZC = (Z0 + Z1) / 2, tiltAt = (x) => { const g = group(s.g, x, GY(x, ZC), ZC); g.rotation.x = Math.atan2(GY(x, Z0 + 0.01) - GY(x, Z1 - 0.01), Z1 - Z0); return g; };
  const MUD = mat('#3b2716', { tex: 'earth', rough: 0.22, bump: 1.4, env: 1.9 });
  { const sun = mat('#80593a', { tex: 'soil', rough: 0.93, bump: 3.4, env: 0.8 }), wet = mat('#4a3220', { tex: 'soil', rough: 0.5, bump: 2, env: 1.4 });
    const third = (x0, x1, m) => box(tiltAt((x0 + x1) / 2), 0, -0.1, 0, x1 - x0, 0.1, Z1 - Z0, m, { tile: 0.9, cast: false }); third(XW - 2.6, XW + 3.6, sun); third(XW + 3.6, XW + 7.2, wet); third(XW + 7.2, -21.6, sun); }
  const MZ0 = ZTOP - 0.7, MZ1 = 23.3, MW = 3.6 + 2 * 0.85, MD = MZ1 - MZ0;
  const alpha = canvasTex(256, 256, (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, 256, 256); x.filter = 'blur(5px)'; x.fillStyle = '#fff'; const px = (u) => u / MW * 256, inner = px(0.6), pz = 0.6 / MD * 256; x.beginPath();
    for (let i = 0; i <= 40; i++) x.lineTo(inner + (Math.sin(i * 0.9) * 0.5 + hash(i, 61) - 0.5) * px(0.5), i / 40 * 256);
    for (let i = 40; i >= 0; i--) x.lineTo(256 - inner - (Math.sin(i * 1.3 + 2) * 0.5 + hash(i, 62) - 0.5) * px(0.5), i / 40 * 256); x.closePath(); x.fill();
    for (let i = 0; i < 26; i++) { const side = i % 2, cx = side ? 256 - hash(i, 63) * inner * 1.1 : hash(i, 63) * inner * 1.1; x.beginPath(); x.arc(cx, pz + hash(i, 64) * (256 - 2 * pz), 3 + hash(i, 65) * 7, 0, 7); x.fill(); } x.filter = 'none'; }, { clamp: true, data: true });
  const puddleM = new THREE.MeshPhysicalMaterial({ color: '#7b97ad', roughness: 0.03, envMapIntensity: 2.4, clearcoat: 1, transparent: true });
  function mudSheet(xc, puddles) { const m = MUD.clone(); m.transparent = true; m.alphaMap = alpha; m.depthWrite = false; m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; for (const k of ['map', 'bumpMap']) if (MUD[k]) { m[k] = MUD[k].clone(); m[k].repeat.set(MW / 0.9, MD / 0.9); m[k].needsUpdate = true; }
    const g = tiltAt(xc), sheet = new THREE.Mesh(new THREE.PlaneGeometry(MW, MD), m); sheet.rotation.x = -Math.PI / 2; sheet.position.set(0, 0.004, (MZ0 + MZ1) / 2 - ZC); sheet.receiveShadow = true; g.add(sheet);
    const pools = puddles.map(([x, z, sx, sz]) => { const p = new THREE.Mesh(new THREE.CircleGeometry(1, 28), puddleM); p.rotation.x = -Math.PI / 2; p.scale.set(sx, sz, 1); p.position.set(x, GY(x, z) + 0.006, z); p.userData.kind = 'puddle'; s.g.add(p); farm.puddles.push(p); return p; }); return { m, sheet, pools }; }
  mudSheet(XW + 5.4, [[-31.2, 19.45, 0.42, 0.16], [-29.6, 18.42, 0.36, 0.14], [-28.8, 20.48, 0.5, 0.17], [-30.4, 21.3, 0.34, 0.12], [-32.05, 20.45, 0.3, 0.12], [-29.0, 22.15, 0.4, 0.14]]);
  const wetEast = mudSheet(XW + 9.0, [[-27.4, 18.45, 0.36, 0.14], [-26.0, 19.44, 0.46, 0.17], [-27.2, 20.5, 0.4, 0.15], [-25.9, 21.6, 0.42, 0.14]]);
  const showWet = (k) => { wetEast.m.opacity = k; wetEast.sheet.visible = k > 0.01; for (const p of wetEast.pools) { p.visible = k > 0.5; } }; showWet(0);

  // the oak's dappled shade over the west third
  const SHADE = {};
  { const w = 9.6, d = 7.2, right = XW + 3.6, cx = right + 0.5 - w / 2, cz = 19.6, gy = GY(cx, cz), edge = (right - (cx - w / 2)) / w * 256;
    const crown = (x, holes) => { x.beginPath(); x.moveTo(0, 0); for (let i = 0; i <= 48; i++) x.lineTo(edge + (Math.sin(i * 0.7) * 0.6 + Math.sin(i * 1.9 + 1) * 0.4 + (hash(i, 31) - 0.5)) * 14, i / 48 * 256); x.lineTo(0, 256); x.closePath(); x.fill();
      if (holes) { x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 46; i++) { x.beginPath(); x.arc(hash(i, 21) * (edge - 8), hash(i, 22) * 256, 3 + hash(i, 23) * 7, 0, 7); x.fill(); } x.globalCompositeOperation = 'source-over'; } };
    const tex = canvasTex(256, 256, (x) => { x.clearRect(0, 0, 256, 256); x.fillStyle = '#000'; crown(x, true); }, { clamp: true }), H = 5;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide })); m.rotation.x = -Math.PI / 2; m.position.set(cx + sunDir.x / sunDir.y * H, gy + H, cz + sunDir.z / sunDir.y * H); m.castShadow = true;
    m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5, side: THREE.DoubleSide }); s.g.add(m); SHADE.m = m; SHADE.x0 = m.position.x;
    const wash = canvasTex(256, 256, (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, 256, 256); x.filter = 'blur(9px)'; x.fillStyle = '#fff'; crown(x, false); x.filter = 'none'; }, { clamp: true, data: true });
    const g = group(s.g, cx, GY(cx, cz), cz); g.rotation.x = Math.atan2(GY(cx, Z0 + 0.01) - GY(cx, Z1 - 0.01), Z1 - Z0); const wp = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: '#1d4a4e', transparent: true, opacity: 0.3, alphaMap: wash, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); wp.rotation.x = -Math.PI / 2; wp.position.y = 0.008; g.add(wp); }

  // the farm's own crops and bean canes that would stand among the two rows of things, or between them and the camera, are folded away, in this page only.
  // The farm merges its still parts into a few meshes, so their triangles are found by where they lie (as Weed Hunt does with the beans). The flat pool of the
  // farm's muddy dip, whose southern edge would stand out of the ground that is laid here, is folded away in the same manner
  { const v = new THREE.Vector3(), X0 = XW - 2.5, X1 = -21.3, Zs = Z0 - 0.1, Ze = 27.4, D = PLACES.dip, dipY = Y(D.x, D.z) - 0.08, a3 = [0, 3, 6]; s.scene.updateMatrixWorld(true);
    s.scene.traverse((o) => { if (o.userData.kind !== 'plant') return; o.getWorldPosition(v); if (v.x > X0 && v.x < X1 && v.z > Zs && v.z < Ze) o.visible = false; });
    s.scene.traverse((m) => { if (!m.isMesh || m.name !== 'farm-still' || !m.geometry.attributes.position) return; const pa = m.geometry.attributes.position, a = pa.array; let n = 0; const at = (k) => v.set(a[k], a[k + 1], a[k + 2]).applyMatrix4(m.matrixWorld);
      const stands = (k) => { at(k); return v.x > (v.z > 21.9 ? X0 - 1.6 : X0) && v.x < X1 && v.z > Zs && v.z < Ze && v.y - Y(v.x, v.z) > 0.03 && v.y - Y(v.x, v.z) < 5; }, pool = (k) => { at(k); return Math.abs(v.y - dipY) < 0.002 && Math.abs(v.x - D.x) < 6.6 && Math.abs(v.z - D.z) < 3.3; };
      const low = (t) => { let y = 9; for (const k of a3) { at(t + k); y = Math.min(y, v.y - Y(v.x, v.z)); } return y; };
      for (let t = 0; t + 8 < a.length; t += 9) if (a3.every((k) => pool(t + k)) || (a3.some((k) => stands(t + k)) && a3.every((k) => { at(t + k); return v.x > X0 - 2.2 && v.x < X1 + 0.6 && v.z > Zs - 0.6 && v.z < Ze + 0.6; }) && low(t) > -0.2)) { for (const k of [3, 6]) for (const q of [0, 1, 2]) a[t + k + q] = a[t + q]; n++; }
      if (n) { pa.needsUpdate = true; m.geometry.computeBoundingSphere(); } }); }

  // ---- the state: the world, and beside it what a run has done, which is never kept ----
  const KIND = (i) => { const row = Math.floor(i / 9) + 1, c = i % 9, set = row <= 2 ? DATA.weeds.tagRows : DATA.weeds.testRows, j = c % 3; return set[Math.floor(c / 3)][row === 1 || row === 3 ? j : 3 + j]; };
  const fresh = () => ({ v: 1, robot: { who: 'digby', paint: 1, emblem: emblem || 'apple', hat: 'none' }, plants: Array.from({ length: 36 }, (_, i) => KIND(i)), tags: Array(36).fill(null), rain: false, things: [] });
  const w = fresh(), last = new Map();
  const zoneOf = (i, rain = w.rain) => { const z = P.zones[i % 9]; return z === 'sun' && rain ? 'mud' : z; };

  // ---- plants ----
  const SCALE = 2.15, MUDC = new THREE.Color('#4a301a'), MUDS = new Map(), MUDSPOT = mat('#3a2412', { rough: 0.35 }), MUDPOOL = new THREE.MeshPhysicalMaterial({ color: '#4a2f18', roughness: 0.12, clearcoat: 1, envMapIntensity: 1.6 }), ROOTM = mat('#5a3a22', { tex: 'earth', rough: 1, bump: 2 }), STICK = mat('#c99a5a', { rough: 0.9 });
  function splashMud(root) { root.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(root), cut = bb.min.y + (bb.max.y - bb.min.y) * 2 / 3, c = new THREE.Vector3();
    root.traverse((m) => { if (!m.isMesh || !m.material || !m.material.color) return; new THREE.Box3().setFromObject(m).getCenter(c); if (c.y > cut) return; const key = m.material.uuid; if (!MUDS.has(key)) { const mm = m.material.clone(); mm.color = MUDC.clone(); mm.roughness = Math.min(mm.roughness ?? 1, 0.45); MUDS.set(key, mm); } m.material = MUDS.get(key); });
    const p0 = root.position, seed = Math.round((p0.x * 7 + p0.z * 13) * 10), n = 3 + Math.abs(seed) % 2; for (let i = 0; i < n; i++) { const h = (k) => hash(seed + i, k); ball(root, bb.min.x - p0.x + (bb.max.x - bb.min.x) * (0.2 + 0.6 * h(71)), cut - p0.y + (bb.max.y - cut) * (0.25 + 0.6 * h(72)), bb.min.z - p0.z + (bb.max.z - bb.min.z) * (0.2 + 0.6 * h(73)), 0.045 + 0.03 * h(74), MUDSPOT, { sy: 0.55 }); } }
  const HID = new THREE.MeshBasicMaterial({ visible: false }), YEL = new THREE.MeshBasicMaterial({ color: '#ffd257', transparent: true, opacity: 0.85, depthWrite: false }), YEL2 = new THREE.MeshBasicMaterial({ color: '#ffe79a', transparent: true, opacity: 1, depthWrite: false }), PALE = new THREE.MeshBasicMaterial({ color: '#fbf3dc', transparent: true, opacity: 0.9 });
  const squareG = new THREE.PlaneGeometry(0.42, 0.42).rotateX(-Math.PI / 2), ringG = new THREE.TorusGeometry(0.42, 0.014, 6, 40).rotateX(Math.PI / 2);
  const square = (x, z) => { const m = new THREE.Mesh(squareG, YEL); m.position.set(x, GY(x, z) + 0.03, z); m.visible = false; m.renderOrder = 3; s.g.add(m); return m; };
  const hit = (x, z, bw, h, d) => { const m = new THREE.Mesh(new THREE.BoxGeometry(bw, h, d), HID); m.position.set(x, GY(x, z) + h / 2 - 0.05, z); s.g.add(m); return m; };
  const cells = Array.from({ length: 36 }, (_, i) => { const [x, z] = cellAt(i), c = { i, x, z, gy: GY(x, z), root: null, kind: null, muddy: false, square: square(x, z), flat: hit(x, z, 1.14, 0.1, 0.98), tall: hit(x, z, 0.96, 0.78, 0.8) };
    c.pale = new THREE.Mesh(ringG, PALE); c.pale.position.set(x, c.gy + 0.05, z); c.pale.visible = false; s.g.add(c.pale);
    c.sticks = group(s.g, x, c.gy, z); for (let k = 0; k < 9; k++) { const a = k / 9 * Math.PI * 2; box(c.sticks, Math.cos(a) * 0.34, 0, Math.sin(a) * 0.3, 0.045, 0.34, 0.045, STICK); } c.sticks.visible = false; return c; });
  let toys = null;
  function drawPlant(c) { const kind = w.plants[c.i], muddy = zoneOf(c.i) === 'mud'; if (c.root && c.kind === kind && c.muddy === muddy) return; if (c.root) { if (toys) toys.remove(c.plant); s.g.remove(c.root); c.root = null; } if (c.pool) c.pool.visible = false; c.kind = kind; c.muddy = muddy; if (!kind) return;
    c.root = group(s.g, c.x, c.gy, c.z); c.plant = plant(c.root, kind, { at: [0, 0.02, 0], mud: muddy, scale: kind === 'pumpkin' ? 2.4 : SCALE, seed: c.i * 3 + 14 }); if (muddy) { splashMud(c.root); if (!c.pool) { c.pool = new THREE.Mesh(new THREE.CircleGeometry(0.36, 24), MUDPOOL); c.pool.rotation.x = -Math.PI / 2; c.pool.scale.set(1, 0.75, 1); c.pool.position.set(c.x, c.gy + 0.012, c.z); s.g.add(c.pool); } c.pool.visible = true; }
    c.roots = ball(c.root, 0, -0.02, 0, 0.09, ROOTM, { sy: 0.7 }); c.roots.visible = false; if (toys) toys.add(c.plant); }

  // ---- tags and flags (the look of Weed Hunt) ----
  const GREEN = mat('#2f9a55', { rough: 0.45 }), BROWN = mat('#7a4a24', { rough: 0.6 }), WHITE = mat('#f4f1ea', { rough: 0.5 });
  function drawTag(c, drop = false) { const label = w.tags[c.i]; if (c.tag && c.tagLabel === label) return; if (c.tag) { if (toys) toys.remove(c.tag); s.g.remove(c.tag); c.tag = null; } c.tagLabel = label; if (!label) return;
    const g = c.tag = group(s.g, c.x + 0.43, c.gy, c.z + 0.31); cyl(g, 0, 0, 0, 0.022, 0.34, label === 'Keep' ? GREEN : BROWN); const face = group(g, 0, 0.36, 0); face.rotation.x = 0.9;   /* the face of the tag looks at the camera, which stands in the south in both views */
    if (label === 'Keep') { cyl(face, 0, -0.012, 0, 0.15, 0.024, WHITE, { seg: 24 }); cyl(face, 0, -0.008, 0, 0.125, 0.028, GREEN, { seg: 24 }); } else { box(face, 0, -0.012, 0, 0.28, 0.024, 0.28, WHITE); box(face, 0, -0.008, 0, 0.23, 0.028, 0.23, BROWN); }
    g.userData.kind = 'sign'; if (toys) toys.add(g); if (drop) tw(0.35, (k) => { g.position.y = c.gy + (1 - k) * 0.6; g.scale.setScalar(0.4 + 0.6 * ease(k)); }); }
  const flagM = new THREE.MeshStandardMaterial({ color: '#8fc8f8', side: THREE.DoubleSide, roughness: 0.6, emissive: '#5f8fbf', emissiveIntensity: 0.25 });
  function makeFlag(c) { const g = group(s.g, c.x - 0.36, c.gy, c.z + 0.3); cyl(g, 0, 0, 0, 0.02, 0.72, WHITE); const f = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0.72, 0), new THREE.Vector3(0.38, 0.6, 0), new THREE.Vector3(0, 0.48, 0)]), flagM); f.geometry.computeVertexNormals(); g.add(f); g.rotation.y = -0.6; g.userData.kind = 'flag'; if (toys) toys.add(g); return g; }

  // ---- the hats ----
  const STRAW = mat('#d9b96a', { tex: 'straw', bump: 0.6, rough: 0.9 }), PINK = mat('#e0679a', { rough: 0.6 }), RIM = mat('#4f8f3a', { rough: 0.7 });
  function hatOf(name, trim) { const g = group(null), T = mat(trim, { rough: 0.8 }); if (name === 'straw') { cyl(g, 0, 0, 0, 0.34, 0.03, STRAW, { seg: 32 }); cyl(g, 0, 0.03, 0, 0.16, 0.12, STRAW, { r2: 0.145, seg: 28 }); cyl(g, 0, 0.032, 0, 0.164, 0.035, T, { seg: 28 }); }
    if (name === 'woolly') { const d = new THREE.Mesh(new THREE.SphereGeometry(0.2, 26, 14, 0, Math.PI * 2, 0, Math.PI / 2), T); d.castShadow = true; g.add(d); cyl(g, 0, 0, 0, 0.21, 0.05, T, { seg: 28 }); ball(g, 0, 0.235, 0, 0.06, WHITE); }
    if (name === 'flowers') { const r = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.022, 8, 32).rotateX(Math.PI / 2), RIM); r.position.y = 0.025; r.castShadow = true; g.add(r); for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; ball(g, Math.cos(a) * 0.17, 0.05, Math.sin(a) * 0.17, 0.045, k % 2 ? PINK : WHITE); } } return g; }
  // the top of each robot's head above the middle of its neck (farm/robots.js). The lamp, and Pip's round camera eye, stand on that top too, so with a hat they stand on the hat
  const TOP = { pip: 0.405, digby: 0.345, fern: 0.345, drip: 0.365 }, HATZ = { pip: 0, digby: 0, fern: 0, drip: 0 }, UP = { none: [0, 0], straw: [0.19, 0.19], woolly: [0.33, 0.19], flowers: [0.03, 0.03] };

  // ---- the robot ----
  let bot = null, look = '';
  const trimNow = () => PAINTS[w.robot.paint] || PAINTS[1];
  function drawRobot(hop = false) { const r = w.robot, key = `${r.who}${r.paint}${r.hat}${r.emblem}`; if (key === look) return; look = key; const old = bot;
    bot = robot(s.g, r.who, { lamp: 'sure', mood: 'happy', emblem: r.emblem, trim: trimNow() }); bot.userData.busy = false; if (bot.parts.telescope) bot.parts.telescope(0);
    if (old) { bot.position.copy(old.position); bot.rotation.copy(old.rotation); if (toys) toys.remove(old); s.g.remove(old); } else wait();
    if (r.hat !== 'none') { const h = hatOf(r.hat, trimNow()); h.position.set(0, TOP[r.who], HATZ[r.who]); bot.head.add(h); const [ly, ey] = UP[r.hat], lamp = bot.head.children.find((o) => o.isGroup && o.children.some((q) => q.isPointLight)); lamp.position.y += ly; if (r.hat !== 'flowers') lamp.position.x = 0; if (r.hat !== 'flowers') lamp.position.z = 0; if (r.who === 'pip' && bot.parts.lens) bot.parts.lens.parent.position.y += ey; }
    if (toys) toys.add(bot); for (const t of things.values()) if (t.kind === 'scarecrow') t.paint(trimNow()); if (hop) { bot.hop(); sound(r.who, { gain: 0.6 }); } }
  const wait = () => { bot.position.set(HOME[0], GY(...HOME), HOME[1]); bot.rotation.y = Math.PI / 2; };

  // ---- the farm things ----
  const things = new Map(), MAKE = {
    crate: (g) => crate(g, { fill: '#d42f27' }), basket: (g) => { const b = basket(g); b.children.at(-1).visible = false;   /* its own thin handle; seen from above it needs a rim, eggs and a thicker handle */
      const M = mat('#c99a5a', { rough: 0.9 }), E = mat('#f3ead8', { rough: 0.5 }); for (const k of [-1, 1]) { box(b, 0, 0.17, k * 0.145, 0.46, 0.03, 0.03, M); box(b, k * 0.215, 0.17, 0, 0.03, 0.03, 0.32, M); }
      for (const [x, z] of [[-0.12, -0.05], [0, -0.06], [0.12, -0.05], [-0.07, 0.06], [0.06, 0.07], [0.14, 0.05]]) ball(b, x, 0.19, z, 0.05, E, { sy: 1.25 });
      const h = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.028, 8, 24, Math.PI), mat('#6e4520', { rough: 0.9 })); h.position.y = 0.17; h.castShadow = true; b.add(h); b.scale.setScalar(1.45); b.userData.kind = 'crate'; return b; }, pumpkin: (g) => pumpkin(g, { size: 0.3 }),
    hen: (g, t) => { const o = hen(g, { colour: t.spot % 2 ? '#f0ede4' : '#9a5a2e', phase: t.spot }); o.scale.setScalar(1.35); return o; }, duck: (g, t) => { const o = duck(g, { at: [0, 0.05, 0], phase: t.spot }); o.scale.setScalar(1.35); return o; },
    hive: (g, t) => { const h = group(g), W = mat('#f4efe4', { rough: 0.7 }), L = mat('#8a6440', { rough: 0.9 }); for (const x of [-0.2, 0.2]) for (const z of [-0.2, 0.2]) box(h, x, 0, z, 0.05, 0.22, 0.05, L); box(h, 0, 0.22, 0, 0.5, 0.45, 0.5, W); box(h, 0, 0.42, 0.252, 0.51, 0.015, 0.012, L, { cast: false }); box(h, 0, 0.27, 0.252, 0.2, 0.035, 0.012, mat('#3a2a20', { rough: 0.9 }), { cast: false });
      const R = mat('#b5653a', { rough: 0.8 }); for (const k of [-1, 1]) { const r = box(h, k * 0.15, 0.7, 0, 0.36, 0.03, 0.6, R); r.rotation.z = -k * 0.55; } const sh = new THREE.Shape(); sh.moveTo(-0.25, 0); sh.lineTo(0.25, 0); sh.lineTo(0, 0.15); const gab = new THREE.ExtrudeGeometry(sh, { depth: 0.5, bevelEnabled: false }); const gm = new THREE.Mesh(gab, W); gm.position.set(0, 0.67, -0.25); gm.castShadow = true; h.add(gm);
      t.bees = bees(s.g, { n: 7, r: 0.4 }); t.bees.scale.setScalar(1.5); if (toys) toys.add(t.bees); h.userData.poke = () => { t.bees.swirl(); h.userData.wob = 0.6; sound('rustle', { gain: 0.3 }); }; return h; },
    scarecrow: (g, t) => { const h = group(g), W2 = mat('#8a6440', { tex: 'planks', rough: 0.9 }); box(h, 0, 0, 0, 0.08, 1.5, 0.08, W2); box(h, 0, 1.06, 0, 1.1, 0.07, 0.07, W2); const sh = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.45, 0.12), mat(trimNow(), { rough: 0.9 })); sh.position.set(0, 0.93, 0.0); sh.castShadow = true; h.add(sh);
      const arms = [-1, 1].map((k) => { const a = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.15, 0.11), sh.material); a.position.set(k * 0.36, 1.09, 0); a.castShadow = true; h.add(a); return a; }); ball(h, 0, 1.36, 0, 0.16, mat('#d9c9a6', { rough: 0.95 })); for (const k of [-1, 1]) ball(h, k * 0.055, 1.39, 0.145, 0.02, mat('#2a2018', { rough: 0.6 }));
      let hat = hatOf('straw', trimNow()); const put = () => { hat.position.set(0, 1.47, 0); h.add(hat); h.hat = hat; }; put(); t.paint = (c) => { sh.material = mat(c, { rough: 0.9 }); arms.forEach((a) => { a.material = sh.material; }); h.remove(hat); hat = hatOf('straw', c); put(); }; h.userData.kind = 'scarecrow'; return h; },
    lantern: (g, t) => { const h = group(g), D = mat('#3a342e', { rough: 0.7 }); cyl(h, 0, 0, 0, 0.035, 1.2, D); box(h, 0.12, 1.16, 0, 0.28, 0.035, 0.035, D); const l = t.lamp = group(h, 0.22, 1.16, 0); cyl(l, 0, -0.1, 0, 0.008, 0.1, D); const b = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffd9a0' })); b.position.y = -0.19; l.add(b); cyl(l, 0, -0.1, 0, 0.07, 0.03, D); const p = new THREE.PointLight('#ffb468', 2.2, 4, 1.7); p.position.y = -0.19; l.add(p); h.userData.kind = 'lantern'; return h; } };
  function addOne(kind, spot, pop = false) { const [x, z] = spotAt(spot), t = { kind, spot, x, z, g: group(s.g, x, GY(x, z), z) }; t.o = MAKE[kind](t.g, t); if (['hen', 'duck'].includes(kind)) { t.g.rotation.y = hash(spot, 5) * 6; Object.assign(t, { goal: null, rest: 1 + hash(spot, 6) * 2, seed: spot * 7 + 3 }); } if (kind === 'hive') t.trip = { k: 'home', t: 0, at: null };
    things.set(spot, t); if (toys) toys.add(t.o); if (pop) tw(0.3, (k) => t.g.scale.setScalar(0.3 + 0.7 * ease(k) + 0.12 * Math.sin(k * Math.PI))); return t; }
  function dropOne(spot) { const t = things.get(spot); if (!t) return; things.delete(spot); if (toys) { toys.remove(t.o); if (t.bees) toys.remove(t.bees); } s.g.remove(t.g); if (t.bees) s.g.remove(t.bees); }
  const spots = Array.from({ length: 12 }, (_, k) => { const [x, z] = spotAt(k); return { k, x, z, square: square(x, z), flat: hit(x, z, 1.7, 0.1, 1.3), tall: hit(x, z, 1.0, 1.0, 0.8) }; });
  // hens and ducks wander within 1.2 of their place and never on to a square; they hop aside from a robot that comes within 1.5
  function wander(t, dt) { const o = t.g, p = o.position, R = running && Math.hypot(bot.position.x - p.x, bot.position.z - p.z) < 1.5; const rnd = () => hash(t.seed++, 9);
    const choose = (away) => { let x, z; if (away) { const dx = p.x - bot.position.x, dz = t.spot < 6 ? -1 : 1, L = Math.hypot(dx, dz); x = t.x + dx / L * 1.1; z = t.z + dz * 0.9; } else { const a = rnd() * 6.3, r = 1.2 * Math.sqrt(rnd()); x = t.x + Math.cos(a) * r; z = t.z + Math.sin(a) * r; }
      z = t.spot < 6 ? Math.min(z, 17.0) : Math.min(24.9, Math.max(z, 22.1)); t.goal = [x, z]; t.fast = away; };
    if (R && !t.fast) { choose(true); if (t.o.flap) t.o.flap(); else t.o.userData.wob = 1; sound(t.kind === 'hen' ? 'cluck' : 'quack', { gain: 0.35 }); } if (!t.goal) { t.rest -= dt; if (t.rest <= 0) choose(false); return; }
    const dx = t.goal[0] - p.x, dz = t.goal[1] - p.z, d = Math.hypot(dx, dz), st = (t.fast ? 1.8 : 0.45) * dt; if (d <= st + 0.01) { t.goal = null; t.fast = false; t.rest = 1.2 + rnd() * 2.5; if (t.o.peck) t.o.peck(); return; } p.x += dx / d * st; p.z += dz / d * st; p.y = GY(p.x, p.z) + (t.fast ? Math.abs(Math.sin(performance.now() / 90)) * 0.12 : 0); o.rotation.y = Math.atan2(dx, dz); }
  // the bees drift out in 4 seconds to the nearest thistle or bindweed, hover over it for 5 and fly home in 4
  function fly(t, dt, time) { const T = t.trip, home = [t.x, GY(t.x, t.z) + 1.05, t.z], b = t.bees; T.t += dt; if (T.k === 'home' && T.t > 3) { let best = null, bd = 1e9; for (const c of cells) if (c.root && c.root.visible && !c.pulled && ['thistle', 'bindweed'].includes(c.kind)) { const d = Math.hypot(c.x - t.x, c.z - t.z); if (d < bd) { bd = d; best = c; } } T.t = 0; if (best) { T.k = 'out'; T.at = [best.x, best.gy + 0.6 + 0.35, best.z]; } }
    else if (T.k === 'out' && T.t > 4) { T.k = 'stay'; T.t = 0; } else if (T.k === 'stay' && T.t > 5) { T.k = 'back'; T.t = 0; } else if (T.k === 'back' && T.t > 4) { T.k = 'home'; T.t = 0; }
    const k = T.k === 'home' ? 0 : T.k === 'stay' ? 1 : T.k === 'out' ? ease(Math.min(1, T.t / 4)) : 1 - ease(Math.min(1, T.t / 4)), a = T.at || home; b.position.set(home[0] + (a[0] - home[0]) * k, home[1] + (a[1] - home[1]) * k + Math.sin(k * Math.PI) * 0.5, home[2] + (a[2] - home[2]) * k); b.tick(time, dt); }

  // ---- the rain ----
  const N = 520, rainG = new THREE.BufferGeometry(), rp = new Float32Array(N * 6), drops = Array.from({ length: N }, (_, i) => [-39 + hash(i, 1) * 19, hash(i, 2) * 8, 13.5 + hash(i, 3) * 15]); rainG.setAttribute('position', new THREE.BufferAttribute(rp, 3)); const rainM = new THREE.LineBasicMaterial({ color: '#d6ecff', transparent: true, opacity: 0 }), rainL = new THREE.LineSegments(rainG, rainM); rainL.frustumCulled = false; rainL.visible = false; s.g.add(rainL); const base = GY(-30, 20);
  const fall = (dt) => { if (!rainL.visible) return; drops.forEach((d, i) => { d[1] -= dt * 11; if (d[1] < 0) d[1] += 8; const j = i * 6; rp[j] = d[0]; rp[j + 1] = base + d[1]; rp[j + 2] = d[2]; rp[j + 3] = d[0] + 0.03; rp[j + 4] = base + d[1] + 0.34; rp[j + 5] = d[2]; }); rainG.attributes.position.needsUpdate = true; };
  let dimK = 1;
  async function rain(on) { w.rain = on; endRun(); if (on) { rainL.visible = true; sound('splash', { gain: 0.5 }); let done = false; await tw(3, (k) => { const v = Math.min(1, k * 5, (1 - k) * 5); rainM.opacity = 0.55 * v; dimK = 1 - 0.5 * v; showWet(ease(Math.min(1, k * 1.4))); if (k > 0.5 && !done) { done = true; cells.forEach(drawPlant); } }); rainL.visible = false; dimK = 1; }
    else { let done = false; await tw(2, (k) => { dimK = 1 + 0.12 * Math.sin(k * Math.PI); showWet(1 - ease(k)); if (k > 0.5 && !done) { done = true; cells.forEach(drawPlant); } }); dimK = 1; } cells.forEach(drawPlant); showWet(w.rain ? 1 : 0); }

  // ---- the whole world at once ----
  function write(d) { if (running) stop(); endRun(); const f = fresh(), g = d || f; w.robot = { ...f.robot, ...g.robot }; w.plants = Array.from({ length: 36 }, (_, i) => (PLANTS.includes(g.plants && g.plants[i]) ? g.plants[i] : null)); w.tags = Array.from({ length: 36 }, (_, i) => (w.plants[i] && ['Keep', 'Pull'].includes(g.tags && g.tags[i]) ? g.tags[i] : null)); w.rain = !!g.rain;
    w.things = (g.things || []).filter((t) => THINGS.includes(t.kind) && t.spot >= 0 && t.spot < 12).map((t) => ({ kind: t.kind, spot: t.spot })); sync(); }
  function sync() { cells.forEach((c) => { drawPlant(c); drawTag(c); }); for (const [k, t] of [...things]) if (!w.things.some((q) => q.spot === k && q.kind === t.kind)) dropOne(k); for (const t of w.things) if (!things.has(t.spot)) addOne(t.kind, t.spot); drawRobot(); showWet(w.rain ? 1 : 0); }
  const read = () => JSON.parse(JSON.stringify(w));

  // ---- the child's changes ----
  const plantAt = (i, kind) => { endRun(); w.plants[i] = kind; w.tags[i] = null; drawPlant(cells[i]); drawTag(cells[i]); const c = cells[i]; tw(0.28, (k) => { if (c.root) c.root.scale.setScalar(0.25 + 0.75 * ease(k) + 0.15 * Math.sin(k * Math.PI)); }); sound('pop', { gain: 0.6 }); };
  const lift = (i) => { endRun(); w.plants[i] = null; w.tags[i] = null; drawPlant(cells[i]); drawTag(cells[i]); sound('rustle', { gain: 0.6 }); };
  const movePlant = (a, b) => { endRun(); w.plants[b] = w.plants[a]; w.tags[b] = w.tags[a]; w.plants[a] = null; w.tags[a] = null; for (const i of [a, b]) { drawPlant(cells[i]); drawTag(cells[i]); } sound('pop', { gain: 0.6 }); };
  const setTag = (i, label) => { endRun(); w.tags[i] = label; drawTag(cells[i], true); if (cells[i].plant) cells[i].plant.userData.wob = 0.8; sound('knock', { gain: 0.6 }); };
  const addThing = (kind, spot) => { endRun(); w.things.push({ kind, spot }); addOne(kind, spot, true); sound({ hen: 'cluck', duck: 'quack' }[kind] || 'pop', { gain: 0.6 }); };
  const liftThing = (spot) => { endRun(); w.things = w.things.filter((t) => t.spot !== spot); dropOne(spot); sound('rustle', { gain: 0.6 }); };
  const moveThing = (a, b) => { endRun(); const t = w.things.find((q) => q.spot === a); dropOne(a); t.spot = b; addOne(t.kind, b, true); sound('pop', { gain: 0.6 }); };
  const setRobot = (o) => { endRun(); Object.assign(w.robot, o); drawRobot(true); };

  // ---- the run ----
  let running = false, runN = 0, halt = null, held = null; const pulled = [];
  const heapAt = (n) => { const a = n * 2.4, r = 0.62 * Math.sqrt((n % 12) / 12), y = Math.floor(n / 12) * 0.2 + 0.1 * (1 - r); return [HEAP[0] + Math.cos(a) * r, GY(...HEAP) + 0.08 + y, HEAP[1] + Math.sin(a) * r]; };
  const layOnHeap = (c, n) => { const [x, y, z] = heapAt(n); c.root.position.set(x, y, z); c.root.rotation.set(0.3 * Math.sin(n), n * 1.7, 1.2); c.roots.visible = true; };
  function endRun() { if (!last.size) return; for (const c of cells) { c.pulled = false; c.sticks.visible = false; if (c.flag) { if (toys) toys.remove(c.flag); s.g.remove(c.flag); c.flag = null; } if (c.root) { c.root.position.set(c.x, c.gy, c.z); c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(1); c.roots.visible = false; } } pulled.length = 0; last.clear(); }
  const book = () => cells.filter((c) => w.plants[c.i] && w.tags[c.i]).map((c) => ({ plant: weedPlant(w.plants[c.i], zoneOf(c.i), `sq${c.i}`), label: w.tags[c.i] }));
  const decide = (i, b = book()) => digby(weedPlant(w.plants[i], zoneOf(i), `sq${i}`), b);
  // where the robot stands for a square: Digby's tracks go either side of the row, as in Weed Hunt; the other three roll beside it, with the row on their working side
  const standAt = (c, dir) => [c.x - dir * 0.32, w.robot.who === 'digby' ? c.z : c.z + dir * 0.5];
  const HOLD = { digby: [0, 0.42, 0.62], fern: [0.34, 0.72, 0.2], drip: [0.2, 0.62, 0.52] }, hv = new THREE.Vector3();
  const holdPoint = () => { bot.updateMatrixWorld(true); return w.robot.who === 'pip' ? bot.parts.arm.grip.localToWorld(hv.set(0, -0.12, 0)) : bot.localToWorld(hv.set(...HOLD[w.robot.who])); };
  const REST = { sh: [-0.5, 0, 0.25], el: -1.25, wr: -0.2 }, reach = (k, up = 0) => { const p = bot.parts; if (w.robot.who === 'pip') { p.arm.sh.rotation.set(REST.sh[0] + (0.1 - 0.75 * up) * k, 0, REST.sh[2] + (0.55 - 0.1 * up) * k); p.arm.el.rotation.x = REST.el + (0.75 - 0.35 * up) * k; } if (p.claw) { p.claw.arm.position.y = 0.42 - 0.12 * k * (1 - up); p.claw.arm.position.z = 0.3 + 0.24 * k; } if (p.telescope) p.telescope(k * 0.6); if (p.trunk) p.trunk[0].rotation.x = 0.5 - 0.5 * k; };
  async function run({ onSee } = {}) { if (running) return; endRun(); running = true; bot.userData.busy = true; const me = ++runN, gone = () => me !== runN, stopped = new Promise((res) => { halt = res; }), step = (sec, fn) => Promise.race([tw(sec, (k) => { if (!gone()) fn(k); }), stopped]), b = book(), all = b.length;
    const go = async (x, z, turn = true) => { const p0 = bot.position.clone(), L = Math.hypot(x - p0.x, z - p0.z); if (L < 0.02) return; if (turn) { const a0 = bot.rotation.y, a1 = Math.atan2(x - p0.x, z - p0.z); let d = a1 - a0; d = Math.atan2(Math.sin(d), Math.cos(d)); if (Math.abs(d) > 0.05) await step(0.25, (k) => { bot.rotation.y = a0 + d * ease(k); }); } if (gone()) return; await step(L / RUN_SPEED, (k) => { bot.position.set(p0.x + (x - p0.x) * k, 0, p0.z + (z - p0.z) * k); bot.position.y = GY(bot.position.x, bot.position.z); }); };
    void all; bot.look(0, 0.4);
    for (let row = 0; row < 4 && !gone(); row++) { const dir = row % 2 ? -1 : 1, list = cells.slice(row * 9, row * 9 + 9); if (dir < 0) list.reverse(); const todo = list.filter((c) => w.plants[c.i] && !w.tags[c.i]);
      const z = standAt(list[0], dir)[1], x0 = (dir > 0 ? XW : XW + 10.8) - dir * 0.75, x1 = (dir > 0 ? XW + 10.8 : XW) + dir * 0.75; await go(bot.position.x, z); if (gone()) break; await go(x0, z); if (gone()) break;
      for (const c of todo) { if (gone()) break; const [x] = standAt(c, dir); await go(x, z); if (gone()) break; const d = decide(c.i, b); last.set(c.i, d); if (bot.parts.scanner) bot.parts.scanner(true); if (onSee) onSee(c.i, d);
        if (d.act === 'ask') { bot.lamp('unsure'); bot.face('wonder'); sound('hm'); c.flag = makeFlag(c); await step(1.2, (k) => { if (c.flag) c.flag.scale.setScalar(Math.max(0.01, Math.min(1, ease(Math.min(1, k * 4))))); }); if (c.flag) c.flag.scale.setScalar(1); }
        else { bot.lamp('sure'); bot.face('happy'); if (d.act === 'keep') { bot.nod(); sound(w.robot.who, { gain: 0.35 }); await step(0.6, () => {}); }
          else { held = c; const from = new THREE.Vector3(c.x, c.gy, c.z), at = new THREE.Vector3(); c.pulled = true; c.sticks.visible = true; c.roots.visible = true; sound('pop'); pulled.push(c.i); const n = pulled.length - 1, to = new THREE.Vector3(...heapAt(n)), r = c.root;
            await step(1, (k) => { reach(Math.min(1, k * 4), Math.max(0, Math.min(1, (k - 0.25) * 4))); at.copy(holdPoint()); at.y -= 0.18; r.position.lerpVectors(from, at, ease(Math.min(1, k * 2.4))); r.rotation.set(0.2 * Math.sin(k * 9), 0, 0); });
            if (!gone()) { sound('rustle', { gain: 0.4 }); const p0 = r.position.clone(); tw(0.8, (k) => { if (!c.pulled) return; const e = ease(k); r.position.lerpVectors(p0, to, e); r.position.y += Math.sin(k * Math.PI) * 1.1; r.rotation.set(0, e * 5, e * 1.2); if (k >= 1) layOnHeap(c, n); }); await step(0.2, (k) => reach(1 - k, 1 - k)); } held = null; } }
        if (bot.parts.scanner) bot.parts.scanner(false); }
      if (!gone()) await go(x1, z); }
    // back to the waiting place (also after "stop"), while the picture glides back
    reach(0); if (bot.parts.scanner) bot.parts.scanner(false); pulled.forEach((i, n) => { if (gone() || held === cells[i]) layOnHeap(cells[i], n); }); held = null; for (const c of cells) if (c.flag) c.flag.scale.setScalar(1); bot.lamp('sure'); bot.face('happy'); running = false; const back = ++runN, p0 = bot.position.clone(), mid = [HOME[0], p0.z], L = Math.hypot(mid[0] - p0.x) + Math.abs(HOME[1] - p0.z);
    s.home = tw(Math.min(2.2, 0.3 + L / 5), (k) => { if (back !== runN) return; const u = ease(k) * L, a = Math.abs(mid[0] - p0.x); if (u < a) { bot.position.set(p0.x + (mid[0] - p0.x) * (u / a), 0, p0.z); bot.rotation.y = -Math.PI / 2; } else { bot.position.set(mid[0], 0, p0.z + (HOME[1] - p0.z) * Math.min(1, (u - a) / Math.max(0.01, L - a))); bot.rotation.y = HOME[1] > p0.z ? 0 : Math.PI; } bot.position.y = GY(bot.position.x, bot.position.z); if (k >= 1) { wait(); bot.userData.busy = false; bot.look(0, 0); } }); }
  function stop() { if (!running) return; runN++; if (halt) halt(); }

  // ---- the two views ----
  const G0 = GY(-30.6, 19.9), buildPose = () => ({ eye: [-30.6, G0 + 7.0, 30.0], at: [-30.6, G0 + 0.2, 20.35], fov: 41.5 });
  const rowPose = () => { const x = bot.position.x, z = bot.position.z, g = GY(x, z); return { eye: [x + 1.3, g + 0.86, z + 2.25], at: [x - 0.3, g + 0.62, z - 0.3], fov: 47 }; };
  let camFn = buildPose, camFrom = null, camK = 1; const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  const camNow = () => { const b = camFn(); if (!camFrom || camK >= 1) return b; return { eye: mix(camFrom.eye, b.eye, camK), at: mix(camFrom.at, b.at, camK), fov: camFrom.fov + (b.fov - camFrom.fov) * camK }; };
  const lookFrom = (name, sec = 1.6) => { camFrom = camNow(); camFn = typeof name === 'function' ? name : name === 'row' ? rowPose : buildPose; if (!sec) { camK = 1; return Promise.resolve(); } camK = 0; return tw(sec, (k) => { camK = ease(k); }); };
  const fill = new THREE.HemisphereLight('#fff3d6', '#b89a72', 0); s.g.add(fill);
  s.camera = (c) => { const v = camNow(), high = Math.min(1, Math.max(0, (v.eye[1] - v.at[1] - 1.5) / 3)); fill.intensity = 1.9 * high * dimK; s.sun.intensity = SUN * dimK; if (farm.oak) farm.oak.visible = v.eye[1] - v.at[1] < 9 && !v.noOak; const f = v.fov * Math.PI / 180; c.fov = c.aspect >= 1.9 ? v.fov : 2 * Math.atan(Math.tan(f / 2) * 1.9 / c.aspect) * 180 / Math.PI; c.near = 0.05; c.far = 900; c.position.set(...v.eye); c.lookAt(...v.at); };

  // ---- what can be pressed, and what is under the pointer ----
  let glowing = null, over = null, marks = [];
  const free = (sp) => !w.things.some((t) => t.spot === sp.k);
  function glow(what) { glowing = what; for (const c of cells) { c.square.visible = what === 'cells' && !w.plants[c.i]; c.pale.visible = marks.includes(c.i) || (what === 'tags' && !!w.plants[c.i]); } for (const sp of spots) sp.square.visible = what === 'spots' && free(sp); }
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
  function pick(e, what) { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); const list = [], sure = [];
    if (what === 'cells') for (const c of cells) if (!w.plants[c.i]) list.push([c.flat, { cell: c.i }]); if (what === 'spots') for (const sp of spots) if (free(sp)) list.push([sp.flat, { spot: sp.k }]);
    if (what === 'tags' || what === 'all') for (const c of cells) if (w.plants[c.i]) { list.push([c.tall, { cell: c.i }]); sure.push([c.pulled ? c.flat : c.root, { cell: c.i }]); if (c.pulled) sure.push([c.sticks, { cell: c.i }]); if (c.flag) sure.push([c.flag, { cell: c.i }]); if (c.tag) sure.push([c.tag, { cell: c.i }]); } if (what === 'all') for (const sp of spots) if (!free(sp)) { const t = things.get(sp.k); if (t) sp.tall.position.x = t.g.position.x, sp.tall.position.z = t.g.position.z; sp.tall.updateMatrixWorld(); list.push([sp.tall, { spot: sp.k }]); }
    // the plant, tag, flag or ring of sticks that is really under the pointer comes first; the invisible boxes, which are easier to meet, come after
    let best = null, bd = 1e9; for (const [m, o] of sure) { const h = ray.intersectObject(m, true)[0]; if (h && h.distance < bd) { bd = h.distance; best = o; } } if (best) return best; for (const [m, o] of list) { const h = ray.intersectObject(m, false)[0]; if (h && h.distance < bd) { bd = h.distance; best = o; } } return best; }
  const groundAt = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); return ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -G0), new THREE.Vector3()); };
  const setOver = (o) => { over = o; for (const c of cells) c.square.material = o && o.cell === c.i ? YEL2 : YEL; for (const sp of spots) sp.square.material = o && o.spot === sp.k ? YEL2 : YEL; for (const c of cells) c.pale.scale.setScalar(marks.includes(c.i) ? 1.35 : o && o.cell === c.i ? 1.15 : 1); };
  const mark = (list) => { marks = [...list]; glow(glowing); for (const c of cells) c.pale.scale.setScalar(marks.includes(c.i) ? 1.35 : 1); };
  const hop = (i) => { const c = cells[i], g = c.tag || c.root; if (g) tw(0.25, (k) => { g.position.y = c.gy + 0.12 * Math.sin(k * Math.PI); }); };
  // a thing or a plant follows the pointer while it is dragged
  const carry = (o, e) => { const g = o.cell !== undefined ? cells[o.cell].root : things.get(o.spot)?.g; if (!g) return; if (!e) { const c = o.cell !== undefined ? cells[o.cell] : things.get(o.spot); g.position.set(c.x, GY(c.x, c.z), c.z); return; } const p = groundAt(e); if (p) g.position.set(p.x, GY(p.x, p.z) + 0.25, p.z); };

  // ---- the farm goes on ----
  drawRobot(); sync(); let holding = () => false;
  toys = alive(s, { farm, things: [bot, ...cells.map((c) => c.plant).filter(Boolean), ...[...things.values()].map((t) => t.o)], holding: () => holding() });
  s.tick = (t, dt) => { farm.tick(t, dt); SHADE.m.position.x = SHADE.x0 + 0.15 * Math.sin(t * Math.PI * 2 / 6); if (s.sky) s.sky.tick(t, cam.position); bot.tick(t, dt); toys.tick(t); fall(dt); YEL.opacity = 0.72 + 0.2 * Math.sin(t * 3);
    for (const th of things.values()) { if (th.o.tick) th.o.tick(t, dt); if (th.goal !== undefined) wander(th, dt); if (th.trip) fly(th, dt, t);
      if (th.kind === 'scarecrow' && running && Math.hypot(bot.position.x - th.x, bot.position.z - th.z) < 3) th.o.hat.rotation.z = Math.sin(t * 9) * 0.16; else if (th.kind === 'scarecrow' && !th.o.userData.tip && Math.abs(th.o.hat.rotation.z) > 0.001 && th.near) th.o.hat.rotation.z = 0; if (th.kind === 'scarecrow') th.near = running;
      if (th.lamp) { const u = th.o.userData; u.swing = (u.swing || 0) * 0.985; th.lamp.rotation.z = Math.sin(t * 5) * (0.04 + u.swing); } } };
  return { s, farm, w, cells, spots, things, last, pulled, GY, read, write, fresh, zoneOf, book, decide, plantAt, lift, movePlant, setTag, addThing, liftThing, moveThing, setRobot, rain, run, stop, putBack: endRun, glow, mark, hop, pick, setOver, carry, lookFrom, rowPose, buildPose, toys, set holding(f) { holding = f; }, get bot() { return bot; }, get running() { return running; }, get glowing() { return glowing; }, get over() { return over; }, hatOf, standAt, reach, holdPoint, heapAt, get view() { return view; } };
}
