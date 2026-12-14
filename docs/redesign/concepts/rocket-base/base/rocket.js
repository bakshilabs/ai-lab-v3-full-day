// Rocket Base: Kestrel and the machines that move it or stand in for it (DIRECTION.md section 4, "Kestrel").
//   kestrel(parent, o)   Kestrel whole (o.part 'whole') or its top half (o.part 'top': the second stage and the capsule, for the shake table).
//                        o: colour (one of BANDS or any colour; null for plain white), patch ('kestrel' | 'comet' | 'star' | 'lighthouse' | null),
//                        badges (how many of the four painted badges: flame, wave, compass star, parachute), braces (a list of part names), tower (the escape tower)
//     It gives back { root, top, capsule, hatch, windows, parts, setColour(hex), setPatch(name), setBadges(n), setBrace(name, on), setPart(name, state),
//                     setTower(on), vent(), tick(t, dt), height }
//     parts: antennaDish, hatch, cameraPod, cableBundle, solarHinge, pipeBracket, boltRing, fin (levels/2-shake-test/BRIEF.md). Each has { g, at() }, at() its place in the world.
//     setPart(name, 'firm' | 'moved' | 'loose') shows its paint line whole, with a small step in it, or broken apart with the part hanging.
//   PATCHES and patchTexture(name) are the four mission patches; BADGES the four badges, each a picture
//   crawler(parent)      the low, flat, slow machine as wide as the crawler way, which carries Kestrel standing up
//   foamModel(parent)    the foam model of Kestrel on its air launcher with the hose, the foot plunger and the landing mat (levels/0-opening)
//   testEngine(parent)   the one engine of Engine Fire, bell downward, with its fuel pipe and clamp, and its flame: setFlame(0 | 'low' | 'full' | k)
//   steam(parent, o)     soft white steam that rolls and drifts: puff(x, y, z, n, k) adds some; tick(t, dt). Never smoke: flame and white steam only.
import { THREE } from '../../level-kit/stage.js';
import { mat, glow, flat, canvasTex, COL, BANDS } from './mats.js';
import { KESTREL } from './layout.js';

const box = (g, x, y, z, w, h, d, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
const cyl = (g, x, y, z, r0, r1, h, m, seg = 40, open = false) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, seg, 1, open), m); o.position.set(x, y + h / 2, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
const PANEL = (u = 6, v = 4) => mat('#f6f7f8', { tex: 'panel', rep: [u, v], rough: 0.55, metal: 0.05 });
const ORANGE = () => mat(COL.orange, { rough: 0.5, metal: 0.2 });

// ---- the pictures: four patches and four badges -----------------------------------------------------------------------------------------
const drawPatch = (name) => (x, w, h) => { const c = w / 2; x.clearRect(0, 0, w, h); x.fillStyle = '#1d2a4c'; x.beginPath(); x.arc(c, c, c - 2, 0, 7); x.fill(); x.fillStyle = '#f4efe2'; x.beginPath(); x.arc(c, c, c - 14, 0, 7); x.fill();
  x.save(); x.translate(c, c); x.fillStyle = '#24365e'; x.strokeStyle = '#24365e'; x.lineWidth = 6; x.lineJoin = 'round';
  if (name === 'kestrel') { x.fillStyle = '#c8743f'; x.beginPath(); x.moveTo(0, -18); x.lineTo(-62, -6); x.lineTo(-20, 6); x.lineTo(0, 40); x.lineTo(20, 6); x.lineTo(62, -6); x.closePath(); x.fill(); x.fillStyle = '#24365e'; x.beginPath(); x.arc(0, -22, 12, 0, 7); x.fill(); x.fillStyle = '#e2572c'; x.fillRect(-4, -14, 8, 8); }
  if (name === 'comet') { const g = x.createLinearGradient(-60, 40, 30, -30); g.addColorStop(0, 'rgba(78,164,230,0)'); g.addColorStop(1, '#4ea4e6'); x.fillStyle = g; x.beginPath(); x.moveTo(-64, 46); x.lineTo(14, -34); x.lineTo(36, -12); x.closePath(); x.fill(); x.fillStyle = '#ef6f5e'; x.beginPath(); x.arc(24, -24, 20, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(18, -30, 7, 0, 7); x.fill(); }
  if (name === 'star') { x.fillStyle = '#1fa6a0'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, r = i % 2 ? 20 : 62; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); x.fillStyle = '#e2572c'; x.beginPath(); x.moveTo(0, -62); x.lineTo(10, -14); x.lineTo(-10, -14); x.fill(); x.fillStyle = '#f4efe2'; x.beginPath(); x.arc(0, 0, 9, 0, 7); x.fill(); }
  if (name === 'lighthouse') { x.fillStyle = '#ef6f5e'; x.beginPath(); x.moveTo(-18, 52); x.lineTo(-10, -30); x.lineTo(10, -30); x.lineTo(18, 52); x.fill(); x.fillStyle = '#f4efe2'; x.fillRect(-14, 0, 28, 12); x.fillRect(-16, 28, 32, 12); x.fillStyle = '#24365e'; x.fillRect(-14, -46, 28, 16); x.fillStyle = '#ffcfa0'; x.globalAlpha = 0.85; x.beginPath(); x.moveTo(0, -38); x.lineTo(-70, -60); x.lineTo(-70, -20); x.fill(); x.beginPath(); x.moveTo(0, -38); x.lineTo(70, -60); x.lineTo(70, -20); x.fill(); x.globalAlpha = 1; }
  x.restore(); };
export const PATCHES = ['kestrel', 'comet', 'star', 'lighthouse'];
const patchCache = {}; export const patchTexture = (name) => patchCache[name] || (patchCache[name] = canvasTex(256, 256, drawPatch(name)));
const drawBadge = (name) => (x, w, h) => { const c = w / 2; x.clearRect(0, 0, w, h); x.fillStyle = '#24365e'; x.beginPath(); x.arc(c, c, c - 3, 0, 7); x.fill(); x.fillStyle = '#f7f3ea'; x.beginPath(); x.arc(c, c, c - 12, 0, 7); x.fill(); x.save(); x.translate(c, c);
  if (name === 'flame') { x.fillStyle = '#e2572c'; x.beginPath(); x.moveTo(0, -46); x.bezierCurveTo(34, -10, 30, 30, 0, 42); x.bezierCurveTo(-30, 30, -34, -10, 0, -46); x.fill(); x.fillStyle = '#8fd0f0'; x.beginPath(); x.moveTo(0, -10); x.bezierCurveTo(14, 8, 12, 26, 0, 32); x.bezierCurveTo(-12, 26, -14, 8, 0, -10); x.fill(); }
  if (name === 'wave') { x.strokeStyle = '#1f9a96'; x.lineWidth = 10; x.lineCap = 'round'; for (const y of [-18, 6, 30]) { x.beginPath(); x.moveTo(-44, y); x.bezierCurveTo(-24, y - 20, -4, y + 20, 14, y); x.bezierCurveTo(26, y - 12, 36, y - 8, 44, y); x.stroke(); } }
  if (name === 'star') { x.fillStyle = '#24365e'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, r = i % 2 ? 14 : 46; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); x.fillStyle = '#e2572c'; x.beginPath(); x.moveTo(0, -46); x.lineTo(8, -10); x.lineTo(-8, -10); x.fill(); }
  if (name === 'parachute') { x.fillStyle = '#e2572c'; x.beginPath(); x.arc(0, -6, 42, Math.PI, 0); x.fill(); x.fillStyle = '#f7f3ea'; x.beginPath(); x.moveTo(-14, -6); x.lineTo(0, -48); x.lineTo(14, -6); x.fill(); x.strokeStyle = '#24365e'; x.lineWidth = 3; for (const s of [-42, -14, 14, 42]) { x.beginPath(); x.moveTo(s, -6); x.lineTo(0, 34); x.stroke(); } x.fillStyle = '#24365e'; x.fillRect(-9, 30, 18, 14); }
  x.restore(); };
export const BADGES = ['flame', 'wave', 'star', 'parachute'];
const badgeCache = {}; export const badgeTexture = (name) => badgeCache[name] || (badgeCache[name] = canvasTex(128, 128, drawBadge(name)));
// black-and-white checks for the lower fins
const checks = canvasTex(64, 64, (x) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#1d2028' : '#f4f4f2'; x.fillRect(i * 16, j * 16, 16, 16); } });

// ---- Kestrel ------------------------------------------------------------------------------------------------------------------------------
const PART_NAMES = ['antennaDish', 'hatch', 'cameraPod', 'cableBundle', 'solarHinge', 'pipeBracket', 'boltRing', 'fin'];
export function kestrel(parent, o = {}) {
  const root = new THREE.Group(); parent.add(root); const whole = o.part !== 'top';
  const S1 = KESTREL.stage1, S2 = KESTREL.stage2, CAP = KESTREL.capsule, R1 = KESTREL.width / 2, R2 = R1 * 0.9;
  const base = whole ? 1.6 : 0;   // the engines stand below the first stage
  const bandMats = []; const bandMat = () => { const m = mat('#ffffff', { rough: 0.45 }).clone(); bandMats.push(m); return m; };
  const K = { root, parts: {}, braces: {}, badges: [], height: whole ? base + S1 + S2 + CAP : S2 + CAP };
  let y0 = 0;
  if (whole) {
    // four engines with their bells, under the first stage
    for (const [x, z] of [[-1.2, -1.2], [1.2, -1.2], [-1.2, 1.2], [1.2, 1.2]]) { const bell = new THREE.Mesh(new THREE.LatheGeometry([[0.25, 1.6], [0.35, 1.3], [0.55, 0.8], [0.85, 0.05], [0.9, 0]].map(([r, y]) => new THREE.Vector2(r, y)), 28), mat('#3a3f4a', { rough: 0.35, metal: 0.8 })); bell.position.set(x, 0, z); bell.castShadow = true; root.add(bell); }
    const s1 = cyl(root, 0, base, 0, R1, R1, S1, PANEL(8, 10), 48); s1.name = 'stage1';
    // the four small fins with black-and-white checks
    const finM = new THREE.MeshLambertMaterial({ map: checks }); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, f = new THREE.Group(); f.rotation.y = a; root.add(f); box(f, 0, base + 2.6, R1 + 1.0, 0.25, 5, 2.2, finM).rotation.x = 0.0; box(f, 0, base + 0.6, R1 + 1.6, 0.25, 1.2, 1.0, finM); }
    // the inter-stage ring, dark
    cyl(root, 0, base + S1 - 0.6, 0, R1 + 0.05, R1 + 0.05, 0.6, mat('#30343e', { rough: 0.5 }), 48);
    // the band of the child's colour round the first stage
    cyl(root, 0, base + S1 * 0.72, 0, R1 + 0.04, R1 + 0.04, 1.8, bandMat(), 48);
    // the four places of the painted badges, on the side that faces the camera in most pictures (+z)
    for (let i = 0; i < 4; i++) { const m = new THREE.MeshLambertMaterial({ map: badgeTexture(BADGES[i]), transparent: true }); const b = new THREE.Mesh(new THREE.CircleGeometry(0.78, 28), m); b.visible = false; const holder = new THREE.Group(); holder.rotation.y = i % 2 ? 0.29 : -0.29; holder.add(b); b.position.set(0, base + S1 * (0.5 - (i >> 1) * 0.085), R1 + 0.03); root.add(holder); K.badges.push(b); }
    // the word on the side, in dark letters on the white steel
    y0 = base + S1;
  }
  // the top half: the second stage and the capsule. It is its own group so that the shake table can carry it
  const top = new THREE.Group(); top.position.y = y0; root.add(top); K.top = top;
  cyl(top, 0, 0, 0, R2, R2, S2, PANEL(7, 5), 48);
  cyl(top, 0, S2 * 0.68, 0, R2 + 0.04, R2 + 0.04, 1.5, bandMat(), 48);
  // the capsule: a blunt cone with two round windows and a hatch
  const cap = new THREE.Group(); cap.position.y = S2; top.add(cap); K.capsule = cap;
  const shell = new THREE.Mesh(new THREE.LatheGeometry([[R2, 0], [R2 * 0.98, 0.6], [R2 * 0.62, CAP * 0.72], [R2 * 0.4, CAP * 0.94], [R2 * 0.3, CAP]].map(([r, y]) => new THREE.Vector2(r, y)), 48), mat('#f3f4f6', { tex: 'panel', rep: [6, 3], rough: 0.5 }));
  shell.castShadow = true; shell.receiveShadow = true; cap.add(shell); cyl(cap, 0, CAP - 0.05, 0, R2 * 0.32, R2 * 0.26, 0.5, mat('#30343e', { rough: 0.4, metal: 0.4 }), 32);
  const slope = Math.atan2(R2 - R2 * 0.62, CAP * 0.72); const onCone = (y, ang) => { const r = R2 + (R2 * 0.62 - R2) * (y / (CAP * 0.72)) + 0.04; return [Math.sin(ang) * r, y, Math.cos(ang) * r]; };
  K.windows = [-0.42, 0.42].map((a) => { const w = new THREE.Mesh(new THREE.CircleGeometry(0.42, 28), mat('#1c2a48', { rough: 0.1, metal: 0.4, em: '#28406a', emk: 0.4 })); const [x, y, z] = onCone(CAP * 0.5, a); w.position.set(x, y, z); w.rotation.set(-slope, a, 0, 'YXZ'); cap.add(w); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.44, 0.07, 8, 28), mat('#5a606c', { rough: 0.4, metal: 0.6 })); rim.position.copy(w.position); rim.rotation.copy(w.rotation); cap.add(rim); return w; });
  // the patch, above the windows
  const patchM = new THREE.MeshLambertMaterial({ transparent: true }); const patch = new THREE.Mesh(new THREE.CircleGeometry(0.62, 32), patchM); { const [x, y, z] = onCone(CAP * 0.15, 0); patch.position.set(x, y + 0.2, z + 0.02); patch.rotation.x = -slope; } cap.add(patch); patch.visible = false;
  // ---- the eight parts that the shake test looks at, each with its white paint line (levels/2-shake-test/BRIEF.md) ----
  const paint = mat('#ffffff'), steel = mat('#9aa2ae', { rough: 0.4, metal: 0.6 }), dark = mat('#3a3f4a', { rough: 0.5, metal: 0.4 });
  const mk = (name, parentG, x, y, z, ry) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parentG.add(g); const inner = new THREE.Group(); g.add(inner); const line = [box(inner, -0.14, 0, 0.36, 0.28, 0.06, 0.02, paint), box(inner, 0.14, 0, 0.36, 0.28, 0.06, 0.02, paint)]; line.forEach((l) => (l.castShadow = false));
    const P = { name, g, inner, line, state: 'firm', home: inner.position.clone(), at: () => g.localToWorld(new THREE.Vector3(0, 0, 0.4)) }; K.parts[name] = P; return P; };
  // the antenna dish, near the top, on the left
  { const P = mk('antennaDish', cap, -R2 * 0.55, CAP * 0.6, R2 * 0.35, -0.95); box(P.inner, 0, 0, 0.1, 0.18, 0.18, 0.5, steel); const d = new THREE.Mesh(new THREE.SphereGeometry(0.55, 24, 10, 0, Math.PI * 2, 0, 0.9), mat('#eef0f2', { rough: 0.4, side: 'double' })); d.rotation.x = Math.PI / 2; d.position.z = 0.5; d.castShadow = true; P.inner.add(d); P.line.forEach((l) => (l.position.z = 0.2)); }
  // the hatch, on the capsule's front, in the middle
  { const P = mk('hatch', cap, 0, CAP * 0.3, 0, 0); const [x, y, z] = onCone(CAP * 0.3, 0); P.g.position.set(x, y, z - 0.1); box(P.inner, 0, 0, 0.12, 1.3, 1.5, 0.12, mat('#e6e8ec', { rough: 0.5 })); box(P.inner, 0.42, 0, 0.2, 0.14, 0.5, 0.08, dark); P.inner.rotation.x = -slope; P.line.forEach((l) => (l.position.set(l.position.x, -0.5, 0.22))); K.hatch = P.g; }
  // the camera pod, on the capsule, on the right
  { const P = mk('cameraPod', cap, R2 * 0.62, CAP * 0.28, R2 * 0.5, 0.9); box(P.inner, 0, 0, 0.15, 0.4, 0.34, 0.4, mat('#3a3f4a')); const l = new THREE.Mesh(new THREE.CircleGeometry(0.12, 16), mat('#1a2a40', { rough: 0.1, metal: 0.5, em: '#3a6ab0', emk: 0.5 })); l.position.set(0, 0, 0.36); P.inner.add(l); P.line.forEach((q) => (q.position.y = -0.24)); }
  // the bolt ring: the band of bolts where the capsule joins the stage, in the middle
  { const P = mk('boltRing', top, 0, S2, 0, 0); const ring = new THREE.Mesh(new THREE.CylinderGeometry(R2 + 0.12, R2 + 0.12, 0.42, 48, 1, true), mat('#5a606c', { rough: 0.4, metal: 0.6, side: 'double' })); P.inner.add(ring);
    for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; const b = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.16, 8), mat('#c8ccd4', { rough: 0.3, metal: 0.8 })); b.rotation.x = Math.PI / 2; b.position.set(Math.sin(a) * (R2 + 0.16), 0, Math.cos(a) * (R2 + 0.16)); b.lookAt(0, 0, 0); P.inner.add(b); }
    P.line.forEach((l) => l.position.set(l.position.x, 0, R2 + 0.22)); P.gap = box(P.inner, 0, 0.02, R2 + 0.15, 1.6, 0.12, 0.06, mat('#15181e')); P.gap.visible = false; }
  // the cable bundle, down the left side of the stage
  { const P = mk('cableBundle', top, 0, 0, 0, -1.2); P.g.position.set(Math.sin(-1.2) * (R2 + 0.12), 7.4, Math.cos(-1.2) * (R2 + 0.12)); for (let i = 0; i < 3; i++) box(P.inner, -0.1 + i * 0.1, 0, 0.04, 0.09, 9, 0.09, mat(['#2a2e36', '#e2572c', '#3a3f4a'][i])); for (const y of [-3.6, 0, 3.6]) box(P.inner, 0, y, 0.06, 0.42, 0.14, 0.14, steel); P.line.forEach((l) => (l.position.z = 0.18)); }
  // the solar panel hinge, middle right, with the panel folded flat against the stage
  { const P = mk('solarHinge', top, 0, 0, 0, 1.15); P.g.position.set(Math.sin(1.15) * (R2 + 0.12), 8.4, Math.cos(1.15) * (R2 + 0.12)); box(P.inner, 0, 0, 0.06, 0.5, 0.5, 0.2, steel); const pan = new THREE.Group(); pan.position.set(0, -0.2, 0.18); P.inner.add(pan); P.panel = pan; box(pan, 0, -1.7, 0.04, 1.6, 3.2, 0.08, mat('#1e3a6e', { rough: 0.25, metal: 0.4 })); for (let i = 1; i < 4; i++) box(pan, 0, -1.7 - 1.6 + i * 0.8, 0.09, 1.62, 0.03, 0.01, mat('#c8d4e8')); P.line.forEach((l) => (l.position.z = 0.18)); }
  // the fuel pipe bracket, lower left, holding a pipe
  { const P = mk('pipeBracket', top, 0, 0, 0, -0.55); P.g.position.set(Math.sin(-0.55) * (R2 + 0.14), 2.6, Math.cos(-0.55) * (R2 + 0.14)); box(P.inner, 0, 0, 0.04, 0.6, 0.3, 0.16, steel); const pipe = cyl(P.inner, 0, -2.2, 0.28, 0.13, 0.13, 4.6, mat(COL.copper, { rough: 0.35, metal: 0.7 }), 12); P.pipe = pipe; P.line.forEach((l) => (l.position.z = 0.14)); }
  // the fin, lower right of the stage
  { const P = mk('fin', top, 0, 0, 0, 0.62); P.g.position.set(Math.sin(0.62) * (R2 + 0.05), 1.4, Math.cos(0.62) * (R2 + 0.05)); box(P.inner, 0, 0, 0.45, 0.16, 1.6, 0.9, new THREE.MeshLambertMaterial({ map: checks })); P.line.forEach((l) => (l.position.set(l.position.x, -0.6, 0.12))); }
  // the braces: a red-orange half-ring clamp round a part, shown where the child fitted one
  for (const n of PART_NAMES) { const P = K.parts[n]; const r = n === 'boltRing' ? R2 + 0.3 : n === 'cableBundle' ? 0.5 : 0.55; const br = new THREE.Mesh(new THREE.TorusGeometry(r, n === 'boltRing' ? 0.16 : 0.11, 10, 32, n === 'boltRing' ? Math.PI * 2 : Math.PI), ORANGE());
    if (n === 'boltRing') { br.rotation.x = Math.PI / 2; } else { br.position.z = 0.2; br.rotation.z = Math.PI; } br.castShadow = true; br.visible = false; P.g.add(br); K.braces[n] = br; }
  // the escape tower: a thin spike with four small nozzles on the capsule's tip (from Abort Drill on)
  const tower = new THREE.Group(); tower.position.y = CAP + 0.4; cap.add(tower); K.tower = tower; tower.visible = !!o.tower;
  cyl(tower, 0, 0, 0, 0.5, 0.45, 2.0, mat('#f0f0ee', { tex: 'panel', rep: [2, 1] }), 20); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; const n = cyl(tower, Math.sin(a) * 0.45, 0.2, Math.cos(a) * 0.45, 0.18, 0.12, 0.4, mat('#30343e'), 10); n.rotation.set(Math.cos(a) * 0.6, 0, -Math.sin(a) * 0.6); }
  for (let i = 0; i < 3; i++) { const a = i * Math.PI * 2 / 3; const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4.4, 6), ORANGE()); rod.position.set(Math.sin(a) * 0.3, 4.2, Math.cos(a) * 0.3); rod.castShadow = true; tower.add(rod); }
  cyl(tower, 0, 6.3, 0, 0.3, 0.22, 1.6, ORANGE(), 16); cyl(tower, 0, 7.9, 0, 0.22, 0.02, 1.1, mat('#f0f0ee'), 16);
  // a vent that breathes a small puff of white vapour (DIRECTION.md section 11)
  const ventSpot = new THREE.Object3D(); ventSpot.position.set(R1 * 0.9, whole ? base + S1 * 0.86 : S2 * 0.3, R1 * 0.4); root.add(ventSpot); K.ventSpot = ventSpot;
  K.setColour = (hex) => { const c = hex ? (BANDS[hex] || hex) : '#f4f5f6'; for (const m of bandMats) m.color.set(c); return K; };
  K.setPatch = (name) => { if (!name) { patch.visible = false; return K; } patchM.map = patchTexture(name); patchM.needsUpdate = true; patch.visible = true; return K; };
  K.setBadges = (n) => { K.badges.forEach((b, i) => (b.visible = i < n)); return K; };
  K.setBrace = (name, on) => { if (K.braces[name]) K.braces[name].visible = !!on; return K; };
  K.setTower = (on) => { tower.visible = !!on; return K; };
  // a part's paint line: firm (whole), moved (a small step), loose (broken apart, the part hanging or rattling)
  K.setPart = (name, state) => { const P = K.parts[name]; if (!P) return K; P.state = state; P.inner.position.copy(P.home); P.inner.rotation.set(name === 'hatch' ? -slope : 0, 0, 0); P.line[1].position.y = P.line[0].position.y; P.line[1].position.x = 0.14; P.line[1].rotation.z = 0;
    if (P.gap) P.gap.visible = false; if (P.panel) P.panel.rotation.x = 0;
    if (state === 'moved') { P.line[1].position.y += 0.05; P.inner.position.y -= 0.02; }
    if (state === 'loose') { P.line[1].position.y -= 0.16; P.line[1].position.x += 0.08; P.line[1].rotation.z = 0.5;
      if (name === 'antennaDish') P.inner.rotation.x = 0.7; if (name === 'solarHinge' && P.panel) P.panel.rotation.x = -1.3; if (name === 'pipeBracket') P.inner.rotation.z = 0.35; if (name === 'boltRing' && P.gap) P.gap.visible = true;
      if (name === 'cameraPod' || name === 'cableBundle' || name === 'fin' || name === 'hatch') P.inner.rotation.z = 0.12; }
    return K; };
  K.setColour(o.colour ?? null); K.setPatch(o.patch ?? null); K.setBadges(o.badges ?? 0); for (const b of o.braces || []) K.setBrace(b, true);
  K.puffs = 0; K.vent = () => { K.puffs = 1.2; };
  K.tick = (t, dt) => { if (K.parts.solarHinge.state === 'loose') K.parts.solarHinge.panel.rotation.x = -1.3 + Math.sin(t * 6) * 0.08; if (K.parts.antennaDish.state === 'loose') K.parts.antennaDish.inner.rotation.x = 0.7 + Math.sin(t * 5) * 0.05; };
  return K; }

// ---- the crawler: low, flat, slow, as wide as the crawler way, carries the rocket standing up ----------------------------------------------------
export function crawler(parent) { const g = new THREE.Group(); parent.add(g); const plate = mat('#8a909c', { tex: 'plate', rep: [4, 4], rough: 0.6, metal: 0.4 }), dark = mat('#3a3f4a', { rough: 0.7 });
  for (const [x, z] of [[-4.2, -4.2], [4.2, -4.2], [-4.2, 4.2], [4.2, 4.2]]) { box(g, x, 0.6, z, 2.6, 1.2, 3.6, dark); for (let i = 0; i < 7; i++) box(g, x, 0.62, z - 1.7 + i * 0.56, 2.7, 1.26, 0.12, mat('#262a32')); box(g, x, 1.6, z, 2.2, 0.9, 2.2, mat('#5a606c', { rough: 0.6, metal: 0.4 })); }
  box(g, 0, 2.5, 0, 12, 1.0, 12, plate); for (const s of [-1, 1]) box(g, s * 5.9, 3.2, 0, 0.12, 0.6, 12, mat(COL.teal)); box(g, 0, 3.05, 0, 4, 0.12, 4, mat('#5a606c'));
  const cab = new THREE.Group(); cab.position.set(-5.2, 3, 4.6); g.add(cab); box(cab, 0, 0.7, 0, 1.6, 1.4, 1.6, mat('#f0f0ee', { tex: 'panel', rep: [1, 1] })); box(cab, 0, 0.9, 0.81, 1.3, 0.6, 0.02, mat('#7fb2d6', { rough: 0.1, metal: 0.3 }));
  const lamp = box(cab, 0.5, 1.5, 0, 0.2, 0.2, 0.2, glow('#ff8a4a', 1.4));
  return { root: g, deck: 3.0, cab, lamp, hoot: 0, tick(t, dt) { lamp.visible = Math.sin(t * 3) > 0; } }; }

// ---- the foam model, its air launcher and its landing mat (levels/0-opening) -------------------------------------------------------------------
export function foamModel(parent) { const g = new THREE.Group(); parent.add(g);
  // the wooden base with the tube, the hose and the round foot plunger
  const launcher = new THREE.Group(); g.add(launcher); box(launcher, 0, 0.06, 0, 0.7, 0.12, 0.7, mat('#b88a58', { rough: 0.8 })); cyl(launcher, 0, 0.12, 0, 0.05, 0.05, 0.62, mat('#9aa2ae', { rough: 0.3, metal: 0.7 }), 12);
  const hose = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.2, 0.08, 0.1), new THREE.Vector3(0.6, 0.05, 0.6), new THREE.Vector3(1.0, 0.05, 1.1), new THREE.Vector3(1.3, 0.1, 1.3)]), 20, 0.035, 8), mat('#2a2e36'));
  hose.castShadow = true; launcher.add(hose); const plunger = new THREE.Group(); plunger.position.set(1.45, 0, 1.4); launcher.add(plunger); cyl(plunger, 0, 0, 0, 0.32, 0.32, 0.14, mat('#3a3f4a'), 24);
  const plungerTop = cyl(plunger, 0, 0.14, 0, 0.26, 0.26, 0.1, mat('#d8dce2', { rough: 0.5 }), 24);
  // the model: about as tall as a child's arm, with the same band of colour and patch as the real Kestrel
  const model = new THREE.Group(); model.position.y = 0.2; g.add(model); const bandM = mat('#ffffff').clone();
  cyl(model, 0, 0, 0, 0.09, 0.09, 0.5, mat('#f6f6f4', { rough: 0.7 }), 20); cyl(model, 0, 0.32, 0, 0.092, 0.092, 0.07, bandM, 20); cyl(model, 0, 0.5, 0, 0.08, 0.08, 0.22, mat('#f6f6f4', { rough: 0.7 }), 20); cyl(model, 0, 0.62, 0, 0.082, 0.082, 0.05, bandM, 20);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 20), mat('#f6f6f4', { rough: 0.7 })); nose.position.y = 0.83; nose.castShadow = true; model.add(nose);
  for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.rotation.y = i * Math.PI / 2 + Math.PI / 4; model.add(f); box(f, 0, 0.08, 0.14, 0.02, 0.16, 0.12, new THREE.MeshLambertMaterial({ map: checks })); }
  const pm = new THREE.MeshLambertMaterial({ transparent: true }); const p = new THREE.Mesh(new THREE.CircleGeometry(0.06, 20), pm); p.position.set(0, 0.56, 0.082); p.visible = false; model.add(p);
  // the round landing mat, three steps beyond the launcher
  const matG = new THREE.Group(); matG.position.set(0, 0, -2.2); g.add(matG); cyl(matG, 0, 0, 0, 0.75, 0.75, 0.06, mat('#1f9a96', { rough: 0.9 }), 32); cyl(matG, 0, 0.06, 0, 0.42, 0.42, 0.005, mat('#f4f4f0'), 32);
  return { root: g, model, launcher, plunger, plungerTop, mat: matG, setColour(hex) { bandM.color.set(hex ? (BANDS[hex] || hex) : '#f6f6f4'); }, setPatch(n) { if (!n) { p.visible = false; return; } pm.map = patchTexture(n); pm.needsUpdate = true; p.visible = true; } }; }

// ---- soft white steam that rolls and drifts (never smoke) --------------------------------------------------------------------------------------
const puffT = canvasTex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.45, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
export function steam(parent, o = {}) { const list = [], max = o.max || 90, wind = o.wind || [3, 0.6, 0];
  for (let i = 0; i < max; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffT, transparent: true, depthWrite: false, opacity: 0, color: o.colour || '#ffffff' })); s.visible = false; parent.add(s); list.push({ s, life: 0, max: 1, v: new THREE.Vector3(), size: 1 }); }
  let n = 0; const S = { list, tint(hex) { for (const q of list) q.s.material.color.set(hex); },
    puff(x, y, z, count = 1, k = 1, vel = [0, 0, 0]) { for (let i = 0; i < count; i++) { const q = list[n++ % max]; q.s.position.set(x + (Math.random() - 0.5) * k, y + (Math.random() - 0.5) * k * 0.5, z + (Math.random() - 0.5) * k); q.v.set(vel[0] + wind[0] * (0.6 + Math.random() * 0.8), vel[1] + wind[1] + Math.random() * 0.8, vel[2] + wind[2] + (Math.random() - 0.5) * 1.2); q.life = 0; q.max = (o.life || 6) * (0.7 + Math.random() * 0.6); q.size = k * (1 + Math.random()); q.s.visible = true; } },
    // fill: lay a bank of steam that has already been drifting for a while, for a picture taken in the middle of a burn
    fill(x, y, z, count, k, vel) { for (let i = 0; i < count; i++) { S.puff(x, y, z, 1, k, vel); const q = list[(n - 1) % max]; const age = Math.random() * q.max * 0.95; q.life = age; q.s.position.addScaledVector(q.v, age); } },
    tick(t, dt) { for (const q of list) { if (!q.s.visible) continue; q.life += dt; const a = q.life / q.max; if (a >= 1) { q.s.visible = false; continue; } q.s.position.addScaledVector(q.v, dt); q.v.multiplyScalar(1 - dt * 0.25); const sc = q.size * (1 + a * 4); q.s.scale.set(sc, sc, sc); q.s.material.opacity = Math.sin(Math.min(1, a * 3) * Math.PI / 2) * (1 - a) * (o.op || 0.8); } } };
  return S; }

// ---- the test engine of Engine Fire: one engine, bell downward, with its fuel pipe and clamp, and its flame ---------------------------------------
export function testEngine(parent) { const g = new THREE.Group(); parent.add(g); const steel = mat('#9aa2ae', { rough: 0.35, metal: 0.7 }), dark = mat('#3a3f4a', { rough: 0.5, metal: 0.5 }), cop = mat(COL.copper, { rough: 0.3, metal: 0.8 });
  // the engine stands upright with its bell pointing down; its top is at y = 0 of the group, its bell's mouth at about y = -6
  cyl(g, 0, -1.6, 0, 0.9, 0.9, 1.6, dark, 24); const bell = new THREE.Mesh(new THREE.LatheGeometry([[0.6, 0], [0.7, -0.5], [1.2, -2.2], [1.9, -4.2], [2.1, -4.5]].map(([r, y]) => new THREE.Vector2(r, y)), 40), mat('#4a4f5a', { rough: 0.3, metal: 0.85, side: 'double' }));
  bell.position.y = -1.6; bell.castShadow = true; g.add(bell); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; box(g, Math.sin(a) * 1.0, -0.6, Math.cos(a) * 1.0, 0.3, 1.0, 0.3, steel); }
  box(g, 1.4, -0.9, 0, 1.0, 1.6, 1.0, steel); box(g, -1.4, -0.9, 0, 1.0, 1.6, 1.0, steel);
  // the fuel pipe with its clamp; damage swaps it for a bright new copper pipe
  const pipe = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(1.4, -0.2, 0.4), new THREE.Vector3(1.9, -1.6, 0.9), new THREE.Vector3(1.3, -2.9, 1.1), new THREE.Vector3(0.7, -3.4, 0.9)]), 30, 0.14, 10), mat('#8a6a4a', { rough: 0.5, metal: 0.6 }));
  pipe.castShadow = true; g.add(pipe); const clamp = box(g, 1.75, -1.9, 1.02, 0.45, 0.3, 0.3, dark); const newPipe = new THREE.Mesh(pipe.geometry, cop); newPipe.visible = false; g.add(newPipe);
  // the flame: a white heart, then pale blue, then orange; low is a small blue cone
  const fl = new THREE.Group(); fl.position.y = -6.1; g.add(fl); const add = (r, h, hex, k, op) => { const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending }); const c = new THREE.Mesh(new THREE.ConeGeometry(r, h, 32, 1, true), m); c.rotation.x = Math.PI; c.position.y = -h / 2; fl.add(c); return c; };
  const outer = add(2.0, 11, '#ff8a3a', 1.6, 0.55), mid = add(1.4, 8.5, '#9ad4ff', 2.2, 0.7), heart = add(0.8, 5, '#ffffff', 3.0, 0.9);
  const diamonds = [0, 1, 2].map((i) => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.45 - i * 0.08, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffffff').multiplyScalar(3), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false })); d.scale.y = 1.6; d.position.y = -2.2 - i * 2.2; fl.add(d); return d; });
  const light = new THREE.PointLight('#ffd8b0', 0, 60, 1.4); light.position.y = -4; fl.add(light);
  const E = { root: g, pipe, newPipe, clamp, flame: fl, light, k: 0, target: 0, low: false, jet: null,
    // 0 | 'low' | 'full', or any number from 0 to 1; the flame swells over about a second and never starts at full
    setFlame(v) { E.low = v === 'low'; E.target = v === 'full' ? 1 : v === 'low' ? 0.22 : typeof v === 'number' ? v : 0; return E; },
    setDamage(on) { pipe.visible = !on; newPipe.visible = !!on; return E; },
    now() { E.k = E.target; return E; },
    tick(t, dt) { E.k += (E.target - E.k) * Math.min(1, dt * 1.6); const k = E.k, f = 0.94 + Math.sin(t * 41) * 0.03 + Math.sin(t * 17) * 0.03; fl.visible = k > 0.02;
      const full = Math.max(0, (k - 0.22) / 0.78); outer.scale.set(0.4 + full * 0.6, (0.18 + full * 0.82) * f, 0.4 + full * 0.6); mid.scale.set(0.45 + full * 0.55, (0.25 + full * 0.75) * f, 0.45 + full * 0.55); heart.scale.set(0.5 + full * 0.5, (0.3 + full * 0.7) * f, 0.5 + full * 0.5);
      outer.material.opacity = 0.55 * full; mid.material.color.set(E.low || full < 0.1 ? '#5aa8ff' : '#9ad4ff').multiplyScalar(2.2); heart.material.opacity = 0.35 + 0.55 * full; diamonds.forEach((d) => (d.visible = full > 0.5)); light.intensity = (0.4 + full * 9) * (k > 0.02 ? 1 : 0) * f; } };
  return E; }
