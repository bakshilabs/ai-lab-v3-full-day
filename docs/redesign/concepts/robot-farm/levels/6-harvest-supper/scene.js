// The place of Harvest Supper: the farmyard at 20:00 on the autumn night, with the long table, the family, the four robots, the animals and
// the closed picture book. Everything here comes from the shared farm (../../farm/); the table, its food, the benches, the two hanging lamps
// and the book are this level's own props (farm/NOTES.md: "each level builds its own"). The level's steps are in level.js.
import { THREE, mat, box, cyl, ball, group, hash } from '../../farm/mats.js';
import { farmScene, farmCamera, buildFarm, truck } from '../../farm/farm.js';
import { robot, emblemTex } from '../../farm/robots.js';
import { person, dog, hen, goat, cat, mug } from '../../farm/folk.js';
import { tomato, pumpkin, apple } from '../../farm/produce.js';
import { cam, view, QS } from '../../../level-kit/stage.js';

// ---- the cameras ---------------------------------------------------------------------------------------------------------------------------
// close: at the near (east) end of the table, at the height of someone seated, looking down its length to the lit barn doors.
// wide: the camera has risen and stepped back to take in the whole table (the teacher's question and good night).
export const CAMS = {
  close: { eye: [12.0, 1.36, -15.0], at: [3.0, 0.3, -15.0], fov: 33 },
  wide: { eye: [12.2, 3.4, -15.0], at: [4.2, 0.85, -15.0], fov: 44 },
  // (proud plan U1) good night: low at the south-west end of the table, looking north-east across it to the farmhouse, the gate and Farm Road
  // (proud plan, round 2, item 1) nearer, so that the people are larger, the truck crosses the view and the moon is in it. Tuned within the plan's
  // limits from its starting values ([2.5, 2.2, -9.0], fov 42): one unit west and 1.5 north, so that the lamp's cord and the lanterns keep off the
  // moon and Grandad Joe's turned face can be seen, and fov 40 so that he is at least 100 pixels from the bench to his hat
  night: { eye: [1.5, 2.2, -10.5], at: [13.0, 1.8, -23.0], fov: 40 },
};
{ const n = QS.get('ncam'); if (n) { const v = n.split(',').map(Number); CAMS.night = { eye: v.slice(0, 3), at: v.slice(3, 6), fov: v[6] || 40 }; } }
{ const w = QS.get('wcam'); if (w) { const v = w.split(',').map(Number); CAMS.wide = { eye: v.slice(0, 3), at: v.slice(3, 6), fov: v[6] || 42 }; } }
const q = QS.get('cam'); if (q) { const v = q.split(',').map(Number); CAMS.close = { eye: v.slice(0, 3), at: v.slice(3, 6), fov: v[6] || 33 }; }

export const TABLE = { x0: 2.9, x1: 9.5, z: -15.0, w: 1.3, h: 0.78 };
const TX = (TABLE.x0 + TABLE.x1) / 2, TL = TABLE.x1 - TABLE.x0;

export function buildSupper(rec) {
  const s = farmScene(20, { half: 13, centre: [6.5, 0, -15], minAspect: 2.3 });
  farmCamera(s, { ...CAMS.close, near: 0.04 });
  const farm = buildFarm(s, { season: 'autumn', time: 20, emblem: rec.emblem, near: [7, -15] });
  farm.setClock(20, 0); farm.doors.left.set(1); farm.doors.right.set(1); farm.brazier(true);
  // the strings of lanterns glow a deeper orange here, so that no warm light comes near the button yellow
  { const lm = farm.lanterns[0] && farm.lanterns[0].children[0] && farm.lanterns[0].children[0].material; if (lm && lm.emissive) { lm.emissive.set('#ff7a34'); lm.color.set('#f2c4a2'); } }
  const out = { s, farm, people: {}, robots: {}, things: [], cast: [] };

  // ---- the fire: the farm's brazier is moved from the near corner to the far left of the yard, and its flames and light are softened,
  // so that it glows warm in the distance and never glares (the known weak point of the shared camera)
  const braz = farm.toys.find((t) => t.userData.kind === 'brazier');
  if (braz) { braz.position.set(-3.0, 0, -9.0); braz.traverse((m) => { if (m.isMesh && m.material && m.material.blending === THREE.AdditiveBlending) { m.material = m.material.clone(); m.material.color.set('#ff7a2e').multiplyScalar(1.15); m.material.opacity = 0.7; } });
    braz.light.distance = 9; out.braz = braz; }

  // ---- the table, the cloth, the runner and the benches -----------------------------------------------------------------------------------
  const WOOD = mat('#8a6440', { tex: 'planks', rough: 0.8, bump: 1 }), DARKW = mat('#6e4c30', { tex: 'planks', rough: 0.85, bump: 1 });
  const T = group(s.g, TX, 0, TABLE.z); out.table = T;
  box(T, 0, TABLE.h - 0.07, 0, TL, 0.07, TABLE.w, WOOD, { tile: 1 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(T, sx * (TL / 2 - 0.25), 0, sz * (TABLE.w / 2 - 0.12), 0.1, TABLE.h - 0.07, 0.1, DARKW);
  for (const sx of [-1, 0, 1]) box(T, sx * (TL / 2 - 0.25), 0.18, 0, 0.08, 0.06, TABLE.w - 0.3, DARKW);
  box(T, 0, TABLE.h, 0, TL + 0.1, 0.01, TABLE.w - 0.08, mat('#efe5d2', { rough: 0.95, tex: 'plaster', bump: 0.2 }), { cast: false });   // the cloth
  box(T, 0, TABLE.h + 0.004, 0, TL - 0.2, 0.01, 0.42, mat('#9a3f2c', { rough: 0.9, tex: 'straw', bump: 0.15 }), { cast: false });     // a rust-red runner
  for (const sz of [-1, 1]) { const b = group(s.g, TX, 0, TABLE.z + sz * 0.98); box(b, 0, 0.42, 0, TL - 0.3, 0.06, 0.34, WOOD, { tile: 1 }); for (const sx of [-1, 0, 1]) box(b, sx * (TL / 2 - 0.5), 0, 0, 0.08, 0.42, 0.28, DARKW); }

  // ---- the food: apple pies, bread, the bowl of the child's tomatoes, jugs, plates and mugs, small candle jars, and Mina's pumpkin ------------
  const top = TABLE.h + 0.012, CRUST = mat('#c98a4a', { rough: 0.7, bump: 0.4, tex: 'plaster' }), LATT = mat('#e0a866', { rough: 0.6 }), PLATE = mat('#f1ece2', { rough: 0.3 }), BREAD = mat('#b9783e', { rough: 0.75, tex: 'straw', bump: 0.3 });
  const pie = (x, z) => { const g = group(T, x, top, z); cyl(g, 0, 0, 0, 0.19, 0.012, PLATE, { seg: 28 }); cyl(g, 0, 0.012, 0, 0.165, 0.05, CRUST, { seg: 28 }); for (let i = -2; i <= 2; i++) { box(g, i * 0.055, 0.062, 0, 0.022, 0.012, 0.28 - Math.abs(i) * 0.04, LATT, { cast: false }); box(g, 0, 0.066, i * 0.055, 0.28 - Math.abs(i) * 0.04, 0.012, 0.022, LATT, { cast: false }); } return g; };
  const loaf = (x, z, r = 0) => { const g = group(T, x, top, z, r); box(g, 0, 0, 0, 0.36, 0.012, 0.22, mat('#8a5a34', { tex: 'planks', rough: 0.8 })); const b = ball(g, 0, 0.085, 0, 0.1, BREAD, { sx: 1.45, sy: 0.75, sz: 0.9 }); for (let i = -1; i <= 1; i++) box(g, i * 0.06, 0.155, 0, 0.012, 0.012, 0.1, mat('#e8c08a', { rough: 0.8 }), { cast: false, ry: 0.4 }); return g; };
  const jug = (x, z, c = '#d8e2ea') => { const g = group(T, x, top, z); cyl(g, 0, 0, 0, 0.065, 0.22, mat(c, { clear: true, rough: 0.12 }), { r2: 0.055, seg: 20 }); cyl(g, 0, 0.02, 0, 0.058, 0.13, mat('#c86a3a', { rough: 0.3 }), { seg: 20 }); return g; };
  const mugAt = (x, z) => { const m = mug(T, { at: [x, top, z] }); m.scale.setScalar(1.25); return m; };
  const plate = (x, z) => cyl(T, x, top, z, 0.13, 0.012, PLATE, { seg: 24 });
  // candle jars: warm amber glass with a small flame (warm orange and cream, never button yellow)
  const JAR = new THREE.MeshStandardMaterial({ color: '#e8a070', emissive: '#ff8a3a', emissiveIntensity: 1.7, roughness: 0.3, transparent: true, opacity: 0.92 });
  const FLAME = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb070').multiplyScalar(1.6) }); const flames = [];
  const jar = (x, z) => { const g = group(T, x, top, z); cyl(g, 0, 0, 0, 0.04, 0.08, JAR, { seg: 14, cast: false }); const f = ball(g, 0, 0.1, 0, 0.012, FLAME, { sy: 2.2, cast: false }); flames.push(f); return g; };
  // laid along the table from the near end (x local +) to the far end (x local -); the near middle is left clear for the book
  const L = (x) => x - TX;
  for (const sz of [-1, 1]) for (const x of [8.75, 7.65, 6.55, 5.45, 4.35, 3.4]) { plate(L(x), sz * 0.42); }
  mugAt(L(8.6), 0.55); mugAt(L(7.5), -0.56); mugAt(L(6.4), 0.55); mugAt(L(5.3), -0.55); mugAt(L(8.5), -0.55);
  pie(L(7.2), -0.12); pie(L(4.6), 0.12); loaf(L(6.1), 0.14, 0.2); loaf(L(3.7), -0.12, -0.3); jug(L(7.85), 0.18); jug(L(5.0), -0.2, '#e6dccd');
  for (const x of [8.05, 6.75, 5.55, 4.15]) jar(L(x), x % 2 > 1 ? 0.24 : -0.24);
  // the bowl of the child's tomatoes (the ripe ones in Pip's book; Midnight tomatoes too if Pip learned them)
  { const bowl = group(T, L(6.55), top, -0.02); cyl(bowl, 0, 0, 0, 0.13, 0.12, mat('#e9e3d6', { rough: 0.3 }), { r2: 0.2, seg: 28 }); const purple = (rec.table.book || []).some((e) => /^m[1-3]$|^p/.test(e.id));
    for (let i = 0; i < 9; i++) tomato(bowl, { colour: purple && i % 3 === 2 ? 'purple' : 'red', size: 'medium', skin: 'smooth' }, { at: [(hash(i) - 0.5) * 0.2, 0.1 + (i > 5 ? 0.06 : 0), (hash(i, 2) - 0.5) * 0.2], scale: 1.2 }); out.bowl = bowl; }
  // a basket of apples from the harvest
  { const bk = group(T, L(4.0), top, 0.25); cyl(bk, 0, 0, 0, 0.16, 0.12, mat('#a8743e', { tex: 'straw', rough: 0.9, bump: 0.8 }), { r2: 0.2, seg: 18 }); for (let i = 0; i < 6; i++) apple(bk, { colour: i % 3 === 1 ? 'green' : 'red', size: 'medium', skin: 'smooth' }, { at: [(hash(i, 4) - 0.5) * 0.2, 0.11, (hash(i, 5) - 0.5) * 0.2], scale: 1.3, autumn: true }); }
  // Mina's pumpkin, as Weed Hunt's record says: kept and grown big, or replanted and still small
  const pk = pumpkin(T, { at: [L(5.75), top, 0.02], size: rec.weeds.pumpkin === 'pulled' ? 0.12 : 0.2 }); out.pumpkin = pk; out.things.push(pk);

  // ---- two warm lamps hanging over the table, and the light that falls on the faces ---------------------------------------------------------
  const SHADE = mat('#3f4a44', { rough: 0.5, metal: 0.4 }), BULB = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc890').multiplyScalar(2.2) });
  for (const x of [7.9, 4.7]) { const g = group(s.g, x, 2.45, TABLE.z); cyl(g, 0, 0.18, 0, 0.012, 2.2, mat('#2a2622', { rough: 0.6 }), { seg: 4 }); cyl(g, 0, 0, 0, 0.2, 0.16, SHADE, { r2: 0.05, open: true, seg: 20, side: THREE.DoubleSide }); ball(g, 0, 0.02, 0, 0.05, BULB, { cast: false });
    const l = new THREE.PointLight('#ffb070', 7.5, 6.5, 1.5); l.position.set(0, -0.05, 0); g.add(l); g.userData.kind = 'lantern'; out.things.push(g); }
  // the barn's doorway glows: a warm light just inside the open doors
  { const l = new THREE.PointLight('#ffa860', 9, 11, 1.3); l.position.set(-8.6, 2.6, -15.0); s.g.add(l); }
  // a soft warm fill from the camera's side, as if from the kitchen's open door behind it, so that every face can be read
  { const l = new THREE.PointLight('#ffb98a', 3.2, 9, 1.2); l.position.set(11.6, 2.2, -15.0); s.g.add(l); out.fill = l; }

  // ---- the book: closed at the near end of the table, the team's badge on its cover, on a yellow plate -----------------------------------
  { const g = group(T, L(8.95), top, 0, Math.PI / 2); const COVER = mat('#2f5a46', { rough: 0.55, tex: 'plaster', bump: 0.3 });
    g.scale.setScalar(1.2); box(g, 0, 0, 0, 0.5, 0.075, 0.36, COVER); box(g, 0.012, 0.008, 0, 0.47, 0.058, 0.345, mat('#f3ede0', { rough: 0.9 })); box(g, -0.245, 0, 0, 0.02, 0.078, 0.362, mat('#244636', { rough: 0.5 }));
    const badge = new THREE.Mesh(new THREE.CircleGeometry(0.085, 40), new THREE.MeshStandardMaterial({ map: emblemTex(rec.emblem || 'apple'), roughness: 0.3 })); badge.rotation.x = -Math.PI / 2; badge.position.set(0.02, 0.077, 0); g.add(badge);
    box(g, 0.02, 0.0765, 0.13, 0.32, 0.002, 0.03, mat('#e9dcc0', { rough: 0.6 }), { cast: false });
    // the yellow plate: a raised yellow tray with an ink edge, the sign of a thing that can be clicked
    const plateM = new THREE.MeshStandardMaterial({ color: '#ffd257', emissive: '#ffcf4a', emissiveIntensity: 0.55, roughness: 0.6 });
    const ink = box(g, 0, -0.012, 0, 0.7, 0.012, 0.54, mat('#1f2a44', { rough: 0.6 }), { cast: false }); const pl = box(g, 0, -0.006, 0, 0.66, 0.012, 0.5, plateM, { cast: false });
    out.book = g; out.bookPlate = [ink, pl]; out.bookMid = () => g.localToWorld(new THREE.Vector3(0, 0.05, 0)); }

  // ---- the people at the table (Grandad Joe and Mina on the left, Nell, Kit and Rosa on the right), turned a little towards the camera -------
  // side +1 is the left of the picture (south, +z): the people there face north, across the table; a is how far each turns towards the camera (east, +x)
  const sit = (who, x, side, a = 0) => { const z = TABLE.z + side * 0.98; const p = person(s.g, who, { at: [x, 0.0, z], pose: 'sit', mood: 'grin' }); p.rotation.y = side > 0 ? Math.PI - a : a; out.people[who] = p; out.cast.push(p); return p; };
  sit('mina', 8.75, 1, 0.7); sit('joe', 7.4, 1, 0.55);
  sit('kit', 8.75, -1, 0.7); sit('nell', 7.4, -1, 0.55);
  // Rosa stands behind the bench between Kit and Nell, mug in hand: she has the truck to drive tonight
  { const r = person(s.g, 'rosa', { at: [7.45, 0, -17.45], pose: 'stand', mood: 'grin' }); r.rotation.y = 0.7; r.joints.armR.sh.rotation.set(-0.7, 0, -0.1); r.joints.armR.el.rotation.x = -1.2; r.hold(mug(null), 'R', [0, -0.12, 0.05]); out.people.rosa = r; out.cast.push(r); }
  // the two children kneel up on the bench, the better to see the book: thighs upright, shins folded back along the bench
  for (const who of ['mina', 'kit']) { const p = out.people[who], J = p.joints, k = p.height / 1.67; p.pose('sit'); for (const leg of [J.legL, J.legR]) { leg.hip.rotation.x = 0; leg.knee.rotation.x = Math.PI / 2; }
    J.hips.position.y = 0.74; p.position.y = 0.48 + 0.24 * k - 0.74 * k; }
  // the robots stand behind the benches, two on each side, Pip nearest on the left, each with its lamp green and the team's badge
  const stand = (name, x, z) => { const r = robot(s.g, name, { at: [x, 0, z], lamp: 'sure', mood: 'happy', emblem: rec.emblem || 'apple' }); r.rotation.y = Math.atan2(TX + 2.5 - x, TABLE.z - z); out.robots[name] = r; out.cast.push(r); return r; };
  stand('pip', 8.6, -13.2); stand('fern', 7.2, -12.45); stand('drip', 6.75, -17.0); stand('digby', 8.4, -16.9);
  // the animals: Biscuit under the near end of the table, Mog on the bench, Pepper asleep on the barn's half door, Clover over the yard wall
  const bis = dog(s.g, { at: [9.6, 0, -13.75] }); bis.rotation.y = Math.PI / 2 + 0.3; bis.lie(); out.biscuit = bis; out.cast.push(bis);
  const mog = cat(s.g, { at: [3.35, 0.48, -14.02] }); mog.rotation.y = 1.2; out.cast.push(mog);
  const pep = hen(s.g, { at: [-6.55, 1.25, -12.15], name: 'Pepper', speckled: true }); pep.rotation.y = 1.6; out.cast.push(pep);
  { const wall = group(s.g, -5.4, 0, -9.0); box(wall, 0, 0, 0, 0.6, 0.95, 4.0, mat('#9c9484', { tex: 'stone', rough: 0.95, bump: 2 }), { tile: 1.6 }); box(wall, 0, 0.95, 0, 0.66, 0.12, 4.04, mat('#8a8274', { tex: 'stone', rough: 0.95, bump: 1.4 }), { tile: 0.8 });
    const g2 = goat(s.g, { at: [-6.05, 0.2, -9.2] }); g2.rotation.y = Math.PI / 2; out.cast.push(g2); out.clover = g2; }
  // the market truck waits far off on Farm Road, and leaves at good night
  // (proud plan U1) it waits at the farm gate (PLACES.gate, x 36 to 42 on Farm Road), so that it can be seen leaving from the good night view
  // (proud plan, round 2, item 1) it waits on Farm Road due north of the yard, so that its lamps cross the good night view before the farmhouse hides them
  const tr = truck(s.g, { at: [+(QS.get('truckx') || 12), 0, -44.6], turn: Math.PI / 2, crates: 10, fill: '#c2402e' }); tr.lights(0.4); out.truck = tr; out.cast.push(tr);
  // soft glows round its lamps, so that they can be seen from the far end of the yard (cream in front, red behind)
  { const glow = (col, x, y, z, k) => { const m = new THREE.SpriteMaterial({ map: glowTex(), color: col, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }); const sp = new THREE.Sprite(m); sp.position.set(x, y, z); sp.scale.setScalar(k); tr.add(sp); return m; };
    const G = [glow('#ffe8c8', -0.72, 0.95, 2.5, 2.2), glow('#ffe8c8', 0.72, 0.95, 2.5, 2.2), glow('#ff4a30', -0.85, 0.85, -2.6, 2.0), glow('#ff4a30', 0.85, 0.85, -2.6, 2.0)];
    const l0 = tr.lights; tr.lights = (k) => { l0(k); G.forEach((m) => { m.opacity = Math.min(1, k * 0.9); }); }; tr.lights(0.4); }

  // the harvest moon: the shared sky puts it low in the west behind the barn; here it is moved a little south, over the dark trees to the
  // left of the barn, and made larger, so that it is in the picture (pale cream, never yellow)
  if (s.sky && s.look) { const lk = { ...s.look, moonDir: new THREE.Vector3(-0.914, 0.2, 0.36).normalize() }; s.sky.setLook(lk); s.sky.moon.scale.setScalar(1.7); }
  // every face turns a little towards the camera at the start
  for (const p of Object.values(out.people)) p.lookAt3(...CAMS.close.eye);
  out.tick = (t) => { flames.forEach((f, i) => { f.scale.y = 1 + Math.sin(t * 11 + i * 2) * 0.18; }); if (out.braz) out.braz.light.intensity *= 0.5; };
  return out;
}

// a soft round glow for lamps seen from far away
let GT = null; function glowTex() { if (GT) return GT; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,255,255,0.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); GT = new THREE.CanvasTexture(c); GT.colorSpace = THREE.SRGBColorSpace; return GT; }
// how tall something is in pixels on the page (for the play script's checks)
export function headAt(o) { const h = o.joints ? o.joints.head : o.head; if (!h) return null; h.updateMatrixWorld(true); const p = onPage(h.getWorldPosition(new THREE.Vector3())); return [Math.round(p.x), Math.round(p.y)]; }
export function pxSize(o, axis = 'h') { const b = new THREE.Box3().setFromObject(o), r = view.getBoundingClientRect(); const xs = [], ys = []; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const v = new THREE.Vector3(x, y, z).project(cam); xs.push((v.x + 1) / 2 * r.width); ys.push((1 - v.y) / 2 * r.height); }
  return axis === 'w' ? Math.round(Math.max(...xs) - Math.min(...xs)) : Math.round(Math.max(...ys) - Math.min(...ys)); }
// where a point of the world is on the page, relative to the view
export function onPage(v3) { const r = view.getBoundingClientRect(), v = v3.clone().project(cam); return { x: (v.x + 1) / 2 * r.width, y: (1 - v.y) / 2 * r.height, z: v.z }; }
