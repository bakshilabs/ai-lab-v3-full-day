// Rocket Base: the shared base, built once for every level (DIRECTION.md section 4). A level imports this file and calls buildBase(s, options).
// It builds the headland, the sea, the low cliff and the beach, every landmark, Kestrel, the people, the machines and the animals, and gives the look
// of any hour of the two days. It makes no camera, no activity and no interface: those belong to each level (README.md says how a level uses it).
import { THREE } from '../../level-kit/stage.js';
import { mat, glow, flat, canvasTex, COL, BANDS } from './mats.js';
import { SQ, cx, cz, rect, PLACES, SEA_Y, seaDepth, beachness, northCoast, eastCoast, ROCKET_AT, FLAGS, SIGNS, KESTREL, CAMERAS, TIMES, LEVELS, LEVEL_NAMES } from './layout.js';
import { baseLook, makeSky } from './sky.js';
import { kestrel, crawler, steam, patchTexture, foamModel, testEngine } from './rocket.js';
import { person, NAMED, cat, gulls, seal, oystercatchers, crowd, setPatchTexture, LAUNCH_SUIT } from './folk.js';
import { tick as makeTick, compass as makeCompass, display, beacon } from './machines.js';
import { buildRoom, lift } from './rooms.js';

export { CAMERAS, TIMES, PLACES };
const box = (g, x, y, z, w, h, d, m, shadow = true) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y + h / 2, z); o.castShadow = shadow; o.receiveShadow = true; g.add(o); return o; };
const cyl = (g, x, y, z, r0, r1, h, m, seg = 24) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, seg), m); o.position.set(x, y + h / 2, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hash = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, z) => { const ix = Math.floor(x), iz = Math.floor(z), fx = x - ix, fz = z - iz, u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz); const a = hash(ix, iz), b = hash(ix + 1, iz), c = hash(ix, iz + 1), d = hash(ix + 1, iz + 1); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };

// the height of the ground at a point: flat on the headland, a low cliff to the north, a beach to the south-east, and the sea floor below
export function groundAt(x, z) { const d = seaDepth(x, z), b = beachness(x, z), w = 1.2 + b * 11; let y;
  if (d < -w) y = 0.12 * (noise(x * 0.08, z * 0.08) - 0.5) * smooth(-w - 6, -w - 20, d) + (x < -60 || z > 40 ? 0.6 * noise(x * 0.03, z * 0.03) * smooth(40, 90, Math.hypot(x, z)) : 0);
  else if (d < 0) { const t = (d + w) / w; y = SEA_Y * 0.25 * (b > 0.5 ? t : smooth(0, 1, t) * 1.2) + (b > 0.5 ? (SEA_Y + 0.4) * 0.75 * t : SEA_Y * 0.95 * smooth(0.2, 1, t)); }
  else y = (b > 0.5 ? SEA_Y + 0.4 : SEA_Y - 0.4) - Math.min(4, d * 0.25);
  return y; }
// the rectangles where nothing grows (buildings, roads, gravel)
const BARE = [];
const bare = (x, z, w, d) => BARE.push([x - w / 2, z - d / 2, x + w / 2, z + d / 2]);
const isBare = (x, z, m = 0) => BARE.some(([a, b, c, d]) => x > a - m && x < c + m && z > b - m && z < d + m);

// ---- the ground: one height field with its colours ----------------------------------------------------------------------------------------------------
function ground(g) { const W = 340, D = 280, geo = new THREE.PlaneGeometry(W, D, 340, 280); geo.rotateX(-Math.PI / 2); geo.translate(5, 0, 10);
  const pos = geo.attributes.position, col = new Float32Array(pos.count * 3), c = new THREE.Color(), grass = new THREE.Color(COL.grass), grassD = new THREE.Color(COL.grassDark), thrift = new THREE.Color('#c98aa8'), heather = new THREE.Color('#8f78a8'), sand = new THREE.Color(COL.sand), wet = new THREE.Color('#b8a688'), rock = new THREE.Color('#9c958c'), rockD = new THREE.Color('#6f6a66'), bed = new THREE.Color('#5a6a6a'), mown = new THREE.Color('#8fb07a');
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i), y = groundAt(x, z); pos.setY(i, y); const d = seaDepth(x, z), b = beachness(x, z), n = noise(x * 0.35, z * 0.35), n2 = noise(x * 0.07 + 30, z * 0.07);
    c.copy(grass).lerp(grassD, n * 0.6); if (n2 > 0.62) c.lerp(thrift, Math.min(0.55, (n2 - 0.62) * 3)); else if (n2 < 0.26) c.lerp(heather, Math.min(0.45, (0.26 - n2) * 3));
    if (Math.abs(z - cz(8) + 1.5) < 3 && x > cx(2) - 3 && x < cx(4) + 3) { c.copy(mown).lerp(grass, Math.floor(x / 1.5) % 2 ? 0.0 : 0.25); }   // the mown launch lawn, in stripes
    if (y < -0.3) { if (b > 0.5) c.copy(sand).lerp(wet, smooth(-1.2, SEA_Y, y)); else c.copy(rock).lerp(rockD, n); } if (y < SEA_Y - 0.2) c.copy(bed);
    col.set([c.r, c.g, c.b], i * 3); }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, map: (() => { const t = mat('#ffffff', { tex: 'grass', rep: [90, 75] }).map; return t; })() });
  const mesh = new THREE.Mesh(geo, m); mesh.receiveShadow = true; g.add(mesh); return mesh; }

// the sea, with small moving waves that catch the light, and surf along the beach
function sea(g) { const nT = canvasTex(256, 256, (x) => { const img = x.createImageData(256, 256); for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) { const a = Math.sin(i * 0.12 + Math.sin(j * 0.05) * 2) + Math.sin(j * 0.19 + i * 0.04) * 0.7 + (Math.random() - 0.5) * 0.5; const k = (j * 256 + i) * 4; img.data[k] = 128 + a * 18; img.data[k + 1] = 128 + Math.cos(j * 0.16 + i * 0.03) * 18; img.data[k + 2] = 255; img.data[k + 3] = 255; } x.putImageData(img, 0, 0); });
  nT.colorSpace = THREE.NoColorSpace; nT.wrapS = nT.wrapT = THREE.RepeatWrapping; nT.repeat.set(70, 70);
  const m = new THREE.MeshStandardMaterial({ color: '#4c84b6', roughness: 0.22, metalness: 0.15, normalMap: nT, normalScale: new THREE.Vector2(0.35, 0.35), transparent: true, opacity: 0.94 });
  const water = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), m); water.rotation.x = -Math.PI / 2; water.position.y = SEA_Y; water.receiveShadow = true; g.add(water);
  // surf: a soft white line where the water meets the beach
  const pts = []; for (let z = 4; z < 120; z += 1.5) { let x = eastCoast(z); while (groundAt(x, z) > SEA_Y + 0.05 && x < 80) x += 0.4; pts.push(new THREE.Vector3(x, SEA_Y + 0.04, z)); }
  const surfM = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55, depthWrite: false }); const surf = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.35, 4), surfM); surf.scale.y = 0.08; surf.position.y = SEA_Y * 0.92; g.add(surf);
  return { water, m, nT, surf, surfM }; }

// ---- the landmarks ---------------------------------------------------------------------------------------------------------------------------------------
const CONC = () => mat(COL.concrete, { tex: 'concrete', rep: [1, 1] });
function ribbed(w, h) { return mat('#eef0f2', { tex: 'ribs', rep: [Math.max(1, w / 17), Math.max(1, h / 16)] }); }
function concrete(w, h) { return mat(COL.concrete, { tex: 'concrete', rep: [Math.max(1, w / 9), Math.max(1, h / 9)] }); }

// the Rocket Hall: a pale grey box ten squares high with one enormous door in its east wall
function hall(g, B) { const P = PLACES.hall, H = P.h, t = 0.9, x0 = P.x - P.w / 2, x1 = P.x + P.w / 2, z0 = P.z - P.d / 2, z1 = P.z + P.d / 2, door = 11.5, dh = H - 3.5;
  const hg = new THREE.Group(); g.add(hg); bare(P.x, P.z, P.w + 2, P.d + 2);
  box(hg, x0 + t / 2, 0, P.z, t, H, P.d, ribbed(P.d, H)); box(hg, P.x, 0, z0 + t / 2, P.w, H, t, ribbed(P.w, H)); box(hg, P.x, 0, z1 - t / 2, P.w, H, t, ribbed(P.w, H));
  // the east wall with the door's opening
  const side = (P.d - door) / 2; box(hg, x1 - t / 2, 0, z0 + side / 2, t, H, side, ribbed(side, H)); box(hg, x1 - t / 2, 0, z1 - side / 2, t, H, side, ribbed(side, H)); box(hg, x1 - t / 2, dh, P.z - 3 + 3, t, H - dh, door, ribbed(door, H - dh));
  const doorZ = P.z; B.hallDoor = { x: x1, z: doorZ, w: door, h: dh };
  // the frame round the door, in red-orange and white stripes, so that its great size reads at a glance
  const hz = canvasTex(64, 256, (x) => { x.fillStyle = '#f4f4f2'; x.fillRect(0, 0, 64, 256); x.fillStyle = COL.orange; for (let i = -64; i < 300; i += 48) { x.beginPath(); x.moveTo(0, i); x.lineTo(64, i + 24); x.lineTo(64, i + 48); x.lineTo(0, i + 24); x.fill(); } });
  hz.wrapS = hz.wrapT = THREE.RepeatWrapping; hz.repeat.set(1, dh / 6); const frameM = new THREE.MeshLambertMaterial({ map: hz });
  for (const s of [-1, 1]) box(hg, x1 + 0.2, 0, doorZ + s * (door / 2 + 0.4), 0.7, dh, 0.8, frameM); box(hg, x1 + 0.2, dh, doorZ, 0.7, 0.9, door + 1.6, mat(COL.orange));
  // the two door leaves, slid open to each side in front of the wall
  B.doorLeaves = [-1, 1].map((s) => { const leaf = box(hg, x1 + 1.1, 0, doorZ + s * (door / 2 + 3.4), 0.6, dh, 6.2, mat('#e4e7ea', { tex: 'ribs', rep: [0.4, dh / 16] })); return leaf; });
  // the roof and its parapet, and the inside: a concrete floor and the soft dark of the far end
  box(hg, P.x, H, P.z, P.w + 0.6, 0.8, P.d + 0.6, mat('#c8ccd2')); box(hg, P.x, -0.02, P.z, P.w - 1, 0.06, P.d - 1, mat('#bdb8ae', { tex: 'concrete', rep: [3, 3] }), false);
  // a row of high windows along the south wall, and a small door for people
  for (let i = 0; i < 5; i++) box(hg, x0 + 2.4 + i * 3.4, H - 8, z1 + 0.02, 2.2, 3.2, 0.1, mat(COL.glass, { rough: 0.1, metal: 0.4 }), false);
  box(hg, x1 + 0.05, 0, z1 - 1.8, 0.12, 2.4, 1.3, mat(COL.teal));
  B.hallGroup = hg; return hg; }

// the launch pad: a concrete mound, a flame trench that opens north towards the sea, a red-orange tower with a crew arm, four lightning masts
function pad(g, B) { const [px, pz] = ROCKET_AT.pad, top = 3; const pg = new THREE.Group(); g.add(pg); bare(px, pz, 22, 22);
  const mound = new THREE.Mesh(new THREE.CylinderGeometry(7.5, 10.5, top, 4, 1), concrete(14, 3)); mound.rotation.y = Math.PI / 4; mound.position.set(px, top / 2, pz); mound.castShadow = mound.receiveShadow = true; pg.add(mound);
  box(pg, px, top - 0.02, pz, 10.6, 0.08, 10.6, mat('#c4bfb6', { tex: 'concrete', rep: [2, 2] }));
  box(pg, px, -3, pz - 9.5, 4.6, top + 3.1, 9, mat('#2a2a30'), false);   // the trench, dark, opening north
  const scorch = new THREE.Mesh(new THREE.CircleGeometry(4.5, 40), new THREE.MeshBasicMaterial({ color: '#1d1b1c', transparent: true, opacity: 0, depthWrite: false })); scorch.rotation.x = -Math.PI / 2; scorch.position.set(px, top + 0.07, pz); pg.add(scorch); B.padScorch = scorch;
  // the hold-down ring on which Kestrel stands
  cyl(pg, px, top, pz, 3.8, 3.6, 0.8, mat('#5a606c', { rough: 0.5, metal: 0.5 }), 32);
  // the tower: a red-orange lattice on the west side, with a crew arm near the top
  const tx = px - 7.2, H = 58, w = 4.2, O = mat(COL.orange, { rough: 0.55, metal: 0.25 }), Od = mat(COL.orangeDark, { rough: 0.6, metal: 0.2 }); const tg = new THREE.Group(); tg.position.set(tx, top, pz); pg.add(tg); B.tower = tg;
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) box(tg, a * w / 2, 0, b * w / 2, 0.5, H, 0.5, O);
  const armY0 = 1.6 + KESTREL.stage1 + KESTREL.stage2 + KESTREL.capsule * 0.3 - 1.2;
  for (let y = 0; y < H; y += 4) { if (y > armY0 - 6 && y < armY0 + 3) continue;   // the top bay is open, so that the platform looks out along the crew arm
    for (const s of [-1, 1]) { box(tg, 0, y, s * w / 2, w, 0.3, 0.3, Od); box(tg, s * w / 2, y, 0, 0.3, 0.3, w, Od); }
    for (const s of [-1, 1]) { const br = box(tg, 0, y + 0.2, s * w / 2, 0.18, 5.6, 0.18, Od); br.rotation.x = 0; br.rotation.z = s * 0.78; br.position.y = y + 2.1; const b2 = box(tg, s * w / 2, y + 0.2, 0, 0.18, 5.6, 0.18, Od); b2.rotation.x = s * 0.78; b2.position.y = y + 2.1; } }
  box(tg, 0, H, 0, w + 1, 0.4, w + 1, O); cyl(tg, 0, H + 0.4, 0, 0.12, 0.08, 9, mat('#c8ccd4', { metal: 0.6, rough: 0.4 }), 8);
  // platforms every 12 units, with teal rails
  const plat = (y) => { box(tg, 1.2, y - 0.3, 0, w + 3.2, 0.3, w + 2.4, mat('#7a808c', { tex: 'plate', rep: [3, 3], rough: 0.6, metal: 0.3 })); for (const s of [-1, 1]) box(tg, 1.2, y, s * (w / 2 + 1.15), w + 3.2, 0.08, 0.08, mat(COL.teal)); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) box(tg, -w / 2 - 0.4 + i * 1.9, y - 0.05, s * (w / 2 + 1.15), 0.08, 1.1, 0.08, mat(COL.teal)); box(tg, -w / 2 - 0.4 + 4 * 1.9, y + 1.0, 0, 0.08, 0.08, w + 2.3, mat(COL.teal)); };
  for (const y of [12, 24, 36]) plat(y);
  // the top platform (Abort Drill stands here) and the crew arm, which reaches across to the capsule's hatch
  const armY = 1.6 + KESTREL.stage1 + KESTREL.stage2 + KESTREL.capsule * 0.3 - 1.2; B.towerTop = top + armY; plat(armY);
  const arm = new THREE.Group(); arm.position.set(w / 2, armY, 0); tg.add(arm); B.crewArm = arm; box(arm, 1.4, -0.3, 0, 2.8, 0.3, 2.0, mat('#7a808c', { tex: 'plate', rep: [2, 1] })); for (const s of [-1, 1]) box(arm, 1.1, 0, s * 1.0, 2.2, 1.1, 0.08, mat(COL.teal));
  // four thin lightning masts, and the white water tower
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const mx = px + a * 13, mz = pz + b * 13; cyl(pg, mx, 0, mz, 0.35, 0.18, 72, mat('#d8dce2', { rough: 0.4, metal: 0.5 }), 10); for (let y = 12; y < 72; y += 12) box(pg, mx, y, mz, 0.9, 0.12, 0.12, mat('#d23a2e')); }
  const W = PLACES.waterTower; for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = cyl(pg, W.x + a * 1.6, 0, W.z + b * 1.6, 0.18, 0.18, 12, mat('#c8ccd4', { metal: 0.5, rough: 0.4 }), 8); }
  cyl(pg, W.x, 11.5, W.z, 2.8, 2.8, 4.5, mat('#f4f5f6', { tex: 'panel', rep: [4, 1] }), 32); cyl(pg, W.x, 16, W.z, 2.8, 0.4, 1.2, mat('#e8eaee'), 32); bare(W.x, W.z, 6, 6);
  // floodlights round the pad: tall poles with banks of lamps, lit before dawn and after dusk
  B.flood = []; for (const [fx, fz, rot] of [[px - 14, pz + 12, -0.8], [px + 14, pz + 12, 0.8], [px - 15, pz - 10, -2.3], [px + 15, pz - 12, 2.3]]) { const f = new THREE.Group(); f.position.set(fx, 0, fz); f.rotation.y = rot; pg.add(f); cyl(f, 0, 0, 0, 0.25, 0.2, 16, mat('#9aa2ae', { metal: 0.6, rough: 0.4 }), 8); box(f, 0, 16, 0, 3, 1.6, 0.4, mat('#3a3f4a'));
    const lamp = box(f, 0, 16.1, -0.22, 2.7, 1.4, 0.06, glow('#fff6e0', 2.2), false); B.lampMeshes.push({ m: lamp, on: '#fff6e0', k: 2.2 }); const sl = new THREE.SpotLight('#fff1dc', 0, 80, 0.55, 0.6, 1.2); sl.position.set(fx, 16.5, fz); sl.target.position.set(px, 30, pz); g.add(sl, sl.target); B.flood.push(sl); }
  B.padGroup = pg; return pg; }

// Launch Control: a low building with one very wide window that slopes outward and faces north-east towards the pad; its flat roof is a terrace
function control(g, B) { const P = PLACES.control, cg = new THREE.Group(); cg.position.set(P.x, 0, P.z); cg.rotation.y = -0.675; g.add(cg); B.controlGroup = cg; bare(P.x, P.z, 20, 14);
  const W = 17, D = 11, H = 6.2, back = mat('#e8e6e0', { tex: 'concrete', rep: [2, 1] });
  // walls: the back (south-west) and the two ends; the front is the great window
  box(cg, 0, 0, D / 2 - 0.3, W, H, 0.6, back); for (const s of [-1, 1]) box(cg, s * (W / 2 - 0.3), 0, 0, 0.6, H, D, back);
  box(cg, 0, 0, -D / 2 + 0.4, W, 1.1, 0.8, back);   // the low wall under the window
  // the window slopes outward: wide panes of blue-tinted glass between thin dark mullions
  const glass = new THREE.MeshStandardMaterial({ color: '#9cc4e4', roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide }); B.controlGlass = glass;
  const win = new THREE.Group(); win.position.set(0, 1.1, -D / 2); win.rotation.x = 0.32; cg.add(win); const pane = new THREE.Mesh(new THREE.PlaneGeometry(W - 1.2, H - 1.1), glass); pane.position.y = (H - 1.1) / 2; win.add(pane);
  for (let i = 0; i <= 8; i++) box(win, -W / 2 + 0.6 + i * (W - 1.2) / 8, 0, 0, 0.14, H - 1.1, 0.14, mat('#30343e', { rough: 0.4 }));
  box(cg, 0, H, 0, W + 0.4, 0.5, D + 1.4, mat('#d8d6d0', { tex: 'concrete', rep: [2, 1] })); B.controlRoofY = H + 0.5;
  // the terrace's rail, teal, round the roof
  const R = mat(COL.teal, { rough: 0.45, metal: 0.2 }); for (const [x, z, w, d] of [[0, -D / 2 - 0.6, W + 0.4, 0.08], [0, D / 2 + 0.6, W + 0.4, 0.08], [-W / 2 - 0.15, 0, 0.08, D + 1.3], [W / 2 + 0.15, 0, 0.08, D + 1.3]]) { box(cg, x, H + 1.5, z, w, 0.09, d + 0.02, R); box(cg, x, H + 0.95, z, w, 0.05, d + 0.02, R); }
  for (let i = 0; i <= 12; i++) { box(cg, -W / 2 + i * W / 12, H + 0.5, -D / 2 - 0.6, 0.08, 1.05, 0.08, R); box(cg, -W / 2 + i * W / 12, H + 0.5, D / 2 + 0.6, 0.08, 1.05, 0.08, R); }
  // the windows glow warm before dawn and after dusk
  const warm = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd9a8'), transparent: true, opacity: 0, depthWrite: false }); B.controlWarm = warm; const wp = new THREE.Mesh(new THREE.PlaneGeometry(W - 1.4, H - 1.4), warm); wp.position.set(0, (H - 1.4) / 2 + 0.2, 0.3); win.add(wp); B.controlWarmMesh = wp;
  box(cg, -W / 2 + 0.2, 0, D / 2 + 0.02, 1.4, 2.4, 0.1, mat(COL.teal)); return cg; }

// the Sim Dome: a white dome with a round door; over the door a screen shows the child's last flown path
function simDome(g, B) { const P = PLACES.simDome; const sg = new THREE.Group(); sg.position.set(P.x, 0, P.z); g.add(sg); bare(P.x, P.z, 8, 8);
  const d = new THREE.Mesh(new THREE.SphereGeometry(3.6, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f6f7f8', { tex: 'panel', rep: [6, 2], rough: 0.4 })); d.castShadow = d.receiveShadow = true; sg.add(d); cyl(sg, 0, 0, 0, 3.7, 3.7, 0.5, mat('#c8ccd2'), 40);
  const door = new THREE.Mesh(new THREE.CircleGeometry(1.1, 32), mat(COL.teal)); door.position.set(0, 1.15, 3.42); sg.add(door); const rim = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.1, 8, 32), mat('#5a606c', { metal: 0.5, rough: 0.4 })); rim.position.copy(door.position); sg.add(rim);
  const scr = new THREE.Group(); scr.position.set(0, 2.85, 3.05); scr.rotation.x = -0.25; sg.add(scr); B.domeScreen = display(scr, { w: 1.9, h: 0.62, lines: [''] }); B.domeScreen.root.visible = false; return sg; }

// the engine test stand on the cliff, with its curved chute, and the bunker dug into a bank
function testStand(g, B) { const sx = cx(1) + 0.5, sz = northCoast(cx(1)) + 4.6, sg = new THREE.Group(); sg.position.set(sx, 0, sz); g.add(sg); B.standGroup = sg; bare(sx, sz, 13, 10);
  const S = mat('#6a707c', { rough: 0.5, metal: 0.55 }), Sd = mat('#3a3f4a', { rough: 0.6, metal: 0.4 });
  box(sg, 0, -0.2, 0, 11, 0.4, 8.6, concrete(11, 2));
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { box(sg, a * 3.4, 0, b * 2.6, 0.9, 12, 0.9, S); } for (const y of [5.8, 11.2]) { for (const s of [-1, 1]) { box(sg, 0, y, s * 2.6, 7.7, 0.8, 0.8, S); box(sg, s * 3.4, y, 0, 0.8, 0.8, 6.1, S); } }
  for (const s of [-1, 1]) { const b = box(sg, s * 3.4, 0.4, 0, 0.35, 7, 0.35, Sd); b.rotation.x = 0.75; b.position.y = 3.2; }
  box(sg, 0, 10.4, 0, 3.6, 0.8, 3.6, Sd); B.engineMount = new THREE.Vector3(sx, 10.4, sz);
  B.engine = testEngine(g); B.engine.root.position.copy(B.engineMount);   // the one engine of Engine Fire, bell downward over the chute
  // the curved chute that turns the flame out over the sea (to the north); it is scorched after Engine Fire
  const chuteM = mat('#b8b2a8', { tex: 'concrete', rep: [2, 1] }); B.chuteMat = chuteM; const shape = new THREE.Shape(); shape.moveTo(-2.6, 0); shape.lineTo(2.6, 0); shape.lineTo(2.6, 0.5); shape.lineTo(-2.6, 0.5); shape.closePath();
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 3.6, 0), new THREE.Vector3(0, 1.0, -1.2), new THREE.Vector3(0, 0.2, -4.2), new THREE.Vector3(0, -0.6, -8.2)]);
  const ch = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { steps: 30, extrudePath: curve, bevelEnabled: false }), chuteM); ch.castShadow = ch.receiveShadow = true; sg.add(ch); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.ExtrudeGeometry((() => { const q = new THREE.Shape(); q.moveTo(0, -0.3); q.lineTo(1.8, -0.3); q.lineTo(1.8, 0.3); q.lineTo(0, 0.3); q.closePath(); return q; })(), { steps: 30, extrudePath: curve, bevelEnabled: false }), chuteM); w.position.x = s * 2.75; sg.add(w); }
  B.chuteOut = new THREE.Vector3(sx, -0.4, sz - 9);
  // two lamps on the stand
  for (const s of [-1, 1]) { const l = box(sg, s * 3.4, 12.0, 2.9, 0.4, 0.4, 0.3, glow('#fff1d8', 2.0), false); B.lampMeshes.push({ m: l, on: '#fff1d8', k: 2.0 }); const pl = new THREE.PointLight('#ffe8c8', 0, 26, 1.4); pl.position.set(sx + s * 3.4, 12, sz + 3.4); g.add(pl); B.lampLights.push({ l: pl, k: 60 }); }
  // the bunker: a low concrete room dug into a bank, with a long window slot facing the stand
  const P = PLACES.bunker, bg = new THREE.Group(); bg.position.set(P.x + 1.5, 0, P.z + 2.0); bg.rotation.y = Math.atan2(sx - (P.x + 1.5), sz - (P.z + 2.0)) + Math.PI; g.add(bg); B.bunkerGroup = bg; bare(P.x + 1.5, P.z + 2, 9, 9);
  const bank = new THREE.Mesh(new THREE.SphereGeometry(6.2, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(COL.grassDark)); bank.scale.set(1, 0.48, 1); bank.position.z = 1.6; bank.receiveShadow = bank.castShadow = true; bg.add(bank);
  const front = box(bg, 0, 0, -2.2, 6.4, 3.0, 2.6, concrete(6, 3)), slot = box(bg, 0, 1.55, -3.52, 5.2, 0.62, 0.08, mat('#16202e', { rough: 0.05, metal: 0.5 }), false); B.bunkerShell = [bank, front, slot];
  // gravel between the bunker and the stand
  const gm = mat(COL.gravel, { tex: 'gravel', rep: [3, 3] }); const path = new THREE.Mesh(new THREE.PlaneGeometry(8, 22), gm); path.rotation.x = -Math.PI / 2; path.position.set((sx + P.x) / 2 + 0.6, 0.03, (sz + P.z) / 2 + 1.2); path.rotation.z = Math.atan2(P.x - sx, P.z - sz) + Math.PI; path.receiveShadow = true; g.add(path);
  return sg; }

// the fuel tanks, the weather station, the tracking dish, the crew house, the jetty and the boat, the gate
function others(g, B) { const T = PLACES.fuelTanks; for (const k of [-1, 1]) { const x = T.x + k * 3.1; for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) cyl(g, x + a * 1.6, 0, T.z + b * 1.6, 0.18, 0.18, 3, mat('#9aa2ae', { metal: 0.5, rough: 0.4 }), 8);
    const s = new THREE.Mesh(new THREE.SphereGeometry(2.9, 32, 20), mat('#f6f7f8', { tex: 'panel', rep: [4, 2], rough: 0.35 })); s.position.set(x, 5.6, T.z); s.castShadow = s.receiveShadow = true; g.add(s); } bare(T.x, T.z, 13, 7);
  // the weather station: a small shed, a striped windsock on a pole, a turning radar and a rack of weather balloons
  const Wp = PLACES.weather, wg = new THREE.Group(); wg.position.set(Wp.x, 0, Wp.z); g.add(wg); B.weatherGroup = wg; bare(Wp.x, Wp.z, 7, 7);
  box(wg, -1, 0, 0.5, 3.2, 2.6, 2.6, mat('#f0eee8', { tex: 'ribs', rep: [0.3, 0.3] })); box(wg, -1, 2.6, 0.5, 3.6, 0.3, 3.0, mat(COL.teal)); box(wg, -1, 0, 1.82, 0.9, 2.0, 0.06, mat(COL.teal));
  cyl(wg, 1.8, 0, -1.2, 0.08, 0.06, 6.5, mat('#c8ccd4', { metal: 0.6, rough: 0.4 }), 8); const sock = new THREE.Group(); sock.position.set(1.8, 6.3, -1.2); wg.add(sock); B.sock = sock;
  for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.34 - i * 0.04, 0.38 - i * 0.04, 0.5, 14, 1, true), mat(i % 2 ? '#f4f4f2' : COL.orange, { side: 'double' })); c.rotation.z = Math.PI / 2; c.position.x = 0.3 + i * 0.48; c.castShadow = true; sock.add(c); }
  const radar = new THREE.Group(); radar.position.set(-1, 3.0, 0.5); wg.add(radar); B.radar = radar; box(radar, 0, 0, 0, 0.3, 0.8, 0.3, mat('#5a606c')); box(radar, 0, 0.8, 0, 1.8, 0.5, 0.12, mat('#e8eaee'));
  for (let i = 0; i < 3; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), mat('#fbfbf8', { rough: 0.3 })); b.position.set(-2.6 + i * 0.9, 1.6 + (i % 2) * 0.2, -1.6); b.scale.y = 1.2; b.castShadow = true; wg.add(b); } box(wg, -1.7, 0, -1.6, 2.8, 1.0, 0.2, mat('#8a909c'));
  // the tracking dish on the eastern point; it turns slowly to follow whatever flies
  const Dp = PLACES.dish, dg = new THREE.Group(); dg.position.set(Dp.x, 0, Dp.z); g.add(dg); B.dish = dg; bare(Dp.x, Dp.z, 6, 6); cyl(dg, 0, 0, 0, 1.4, 1.0, 4.5, concrete(4, 4), 16);
  const head = new THREE.Group(); head.position.y = 5.2; dg.add(head); B.dishHead = head; box(head, 0, -0.7, 0, 1.4, 1.4, 1.4, mat('#9aa2ae', { metal: 0.5, rough: 0.4 })); const bowl = new THREE.Mesh(new THREE.SphereGeometry(4, 36, 14, 0, Math.PI * 2, 0, 0.7), mat('#f4f5f6', { rough: 0.35, side: 'double' })); bowl.rotation.x = -Math.PI / 2 - 0.7; bowl.position.set(0, 1.0, 3.4); bowl.castShadow = true; head.add(bowl); cyl(head, 0, 0.6, 0.6, 0.1, 0.1, 3.2, mat('#5a606c'), 8).rotation.x = 0.9; B.dishBowl = bowl;
  // the crew house: a small white house with a blue door and a garden
  const Cp = PLACES.crewHouse, hg = new THREE.Group(); hg.position.set(Cp.x, 0, Cp.z); g.add(hg); B.crewGroup = hg; bare(Cp.x, Cp.z - 0.6, 7, 5);
  box(hg, 0, 0, 0, 5.6, 3.0, 4.2, mat('#fbfaf6', { tex: 'concrete', rep: [1, 1] })); for (let i = 0; i < 4; i++) box(hg, 0, 3.0 + i * 0.45, 0, 5.9 - i * 1.4, 0.45, 4.5, mat('#3f5f86'));
  box(hg, -0.6, 0, -2.12, 1.0, 2.1, 0.08, mat('#2f6fd0')); for (const s of [-1, 1]) box(hg, 1.6 * (s > 0 ? 1 : -0.1) + (s > 0 ? 0 : -1.2), 1.2, -2.12, 1.0, 0.9, 0.06, mat('#9cc4e4', { rough: 0.1, metal: 0.3 }));
  for (let i = 0; i < 14; i++) { const fx = -3.2 + i * 0.5; box(hg, fx, 0, -4.4, 0.1, 0.8, 0.1, mat('#f4f4f0')); } box(hg, -0.0, 0.55, -4.4, 6.6, 0.08, 0.1, mat('#f4f4f0')); for (const s of [-1, 1]) box(hg, s * 3.3, 0, -3.4, 0.1, 0.8, 2.2, mat('#f4f4f0'));
  for (let i = 0; i < 18; i++) { const fl = box(hg, -2.8 + (i % 9) * 0.62, 0, -3.4 + Math.floor(i / 9) * 0.6, 0.22, 0.28, 0.22, mat(['#e8579a', '#f08a3a', '#9a6cc0', '#e84a4a', '#ffffff'][i % 5])); }
  B.deckSpot = [Cp.x + 3.2, 0, Cp.z - 3.4];
  // the jetty and the orange recovery boat tied up beside it
  const J = { x: eastCoast(cz(9)) - 1.5, z: cz(9) - 1.8 }; const jg = new THREE.Group(); jg.position.set(J.x, 0, J.z); g.add(jg); B.jettyGroup = jg; const plank = mat('#9a7a58', { rough: 0.85 });
  box(jg, 6, -0.25, 0, 14, 0.25, 2.2, plank); for (let i = 0; i < 8; i++) for (const s of [-1, 1]) cyl(jg, -0.5 + i * 2, SEA_Y - 1, s * 1.0, 0.15, 0.15, -SEA_Y + 1, mat('#6a5038'), 8);
  const boat = new THREE.Group(); boat.position.set(J.x + 9, SEA_Y + 0.1, J.z + 3.2); g.add(boat); B.boat = boat; box(boat, 0, 0, 0, 7, 1.4, 2.8, mat(COL.orange, { rough: 0.5 })); box(boat, 0.4, 1.4, 0, 3.2, 1.2, 2.2, mat('#f4f5f6', { tex: 'panel', rep: [1, 1] })); box(boat, 0.4, 2.0, 1.12, 2.4, 0.5, 0.04, mat('#9cc4e4', { rough: 0.1, metal: 0.3 })); box(boat, -3.4, 0.2, 0, 0.6, 1.0, 2.6, mat(COL.orangeDark));
  // the gate: two posts, a striped barrier and the sign "Rocket Base" (the gate sign's words are the direction's own, DIRECTION.md section 4)
  const Gp = { x: cx(1) - 1.4, z: cz(8) + 2.0 }, gg = new THREE.Group(); gg.position.set(Gp.x, 0, Gp.z); g.add(gg); B.gateGroup = gg;
  box(gg, 0, 0, -2.8, 0.5, 1.4, 0.5, mat('#5a606c')); const bar = new THREE.Group(); bar.position.set(0, 1.2, -2.8); gg.add(bar); B.barrier = bar; const st = canvasTex(256, 16, (x) => { for (let i = 0; i < 16; i++) { x.fillStyle = i % 2 ? '#f4f4f2' : COL.orange; x.fillRect(i * 16, 0, 16, 16); } });
  const bm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 5.4), new THREE.MeshLambertMaterial({ map: st })); bm.position.z = 2.7; bm.castShadow = true; bar.add(bm); bar.rotation.x = -1.2;
  const signT = canvasTex(512, 160, (x, w, h) => { x.fillStyle = '#24365e'; x.fillRect(0, 0, w, h); x.fillStyle = '#f4f1e8'; x.fillRect(8, 8, w - 16, h - 16); x.fillStyle = '#24365e'; x.font = '800 78px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Rocket Base', w / 2, h / 2 + 4); });
  const sign = new THREE.Group(); sign.position.set(-1.2, 0, -5.6); sign.rotation.y = Math.PI / 2 + 0.15; gg.add(sign); for (const s of [-1, 1]) box(sign, s * 2.2, 0, 0, 0.2, 2.8, 0.2, mat('#5a606c')); const sf = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.44), new THREE.MeshLambertMaterial({ map: signT })); sf.position.y = 2.4; sign.add(sf); const sb = box(sign, 0, 1.68, -0.06, 4.7, 1.5, 0.1, mat('#3a3f4a')); }

// the five flagpoles and the lawn clock on the launch lawn
function lawn(g, B) { B.flags = FLAGS.map(([x, z], i) => { const f = new THREE.Group(); f.position.set(x, 0, z); g.add(f); cyl(f, 0, 0, 0, 0.1, 0.07, 8.4, mat('#e4e7ea', { metal: 0.6, rough: 0.35 }), 10); cyl(f, 0, 8.4, 0, 0.14, 0.14, 0.2, mat('#c8ccd4'), 10); box(f, 0, 0, 0, 0.7, 0.2, 0.7, concrete(1, 1));
    const geo = new THREE.PlaneGeometry(2.6, 1.6, 16, 6); geo.translate(1.3, 0, 0); const cm = new THREE.MeshLambertMaterial({ color: '#f4f4f2', side: THREE.DoubleSide }); const cloth = new THREE.Mesh(geo, cm); cloth.position.set(0.1, 7.5, 0); cloth.castShadow = true; f.add(cloth);
    const base = geo.attributes.position.array.slice(); return { f, cloth, cm, geo, base, up: false, ph: i * 0.9, patch: null }; });
  // the lawn clock: a digital sign as wide as a bus, in figures and plain words
  const lc = new THREE.Group(); lc.position.set(cx(3) + 1, 0, cz(8) - 4.0); lc.rotation.y = 0.18; g.add(lc); B.lawnClockGroup = lc; for (const s of [-1, 1]) box(lc, s * 4.8, 0, -0.2, 0.4, 4.0, 0.4, mat('#5a606c'));
  box(lc, 0, 3.2, -0.25, 11.2, 2.9, 0.4, mat('#30343e')); const d = new THREE.Group(); d.position.set(0, 4.65, 0.0); lc.add(d); B.lawnClock = display(d, { w: 10.6, h: 2.4, lines: [''], sans: true, k: 1.4 }); B.lawnClock.root.visible = false; }

// lamp posts along the roads, lit before dawn and after dusk
function lamps(g, B, spots) { for (const [x, z] of spots) { cyl(g, x, 0, z, 0.1, 0.08, 4.6, mat('#5a606c', { metal: 0.5, rough: 0.4 }), 8); box(g, x, 4.6, z, 0.5, 0.18, 0.5, mat('#3a3f4a')); const l = box(g, x, 4.45, z, 0.4, 0.12, 0.4, glow('#ffe4b8', 2.2), false); B.lampMeshes.push({ m: l, on: '#ffe4b8', k: 2.2 }); } }

// the roads and the gravel: Base Road from the west, the crawler way from the hall door to the pad, and paths
function roads(g) { const R = mat('#7c818c', { tex: 'road', rep: [40, 1] }), Gr = mat(COL.gravel, { tex: 'gravel', rep: [8, 2] });
  const flatBox = (x, z, w, d, m, ry = 0) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, d), m); p.rotation.x = -Math.PI / 2; p.rotation.z = ry; p.position.set(x, 0.035, z); p.receiveShadow = true; g.add(p); bare(x, z, Math.abs(ry) > 0.7 ? d : w, Math.abs(ry) > 0.7 ? w : d); return p; };
  flatBox(-90, cz(8) + 2.0, 160, 4.2, mat('#7c818c', { tex: 'road', rep: [80, 1] }));   // Base Road, from far in the west to the gate
  flatBox(cx(5) + 6, cz(8) + 2.0, 70, 4.2, R);                                            // on inside the gate, past the lawn and Launch Control, to the weather station
  // the white line down the middle of Base Road
  for (let x = -165; x < 35; x += 5) { const l = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.16), flat('#f4f4f0')); l.rotation.x = -Math.PI / 2; l.position.set(x, 0.045, cz(8) + 2.0); g.add(l); }
  flatBox((PLACES.hall.x + PLACES.hall.w / 2 + ROCKET_AT.pad[0]) / 2 - 2, cz(5) + 0.6, 26, 12, mat(COL.gravel, { tex: 'gravel', rep: [6, 3] }));   // the crawler way, broad pale gravel
  flatBox(cx(3) + 2, cz(7) + 1.2, 6, 10, Gr); flatBox(cx(8), cz(7) + 2, 3, 18, Gr); flatBox(cx(1), cz(9) + 3, 3, 6, Gr); flatBox(cx(12), cz(4), 3, 36, Gr); flatBox(cx(14) - 2, cz(6) + 1, 3, 16, Gr); flatBox(cx(4) + 3, cz(3), 3, 14, Gr); }

// far away to the south-west: the Sky Tower of Sky Routes with tiny drones round it, the workshop roofs of Impossible Inventions, and the clock tower of City Streets
function far(g, B) { const fg = new THREE.Group(); g.add(fg); const pale = mat('#c8d0dc'), pale2 = mat('#b8c2d0');
  const st = new THREE.Group(); st.position.set(-150, 0, 60); fg.add(st); cyl(st, 0, 0, 0, 2.6, 1.6, 46, pale, 16); cyl(st, 0, 44, 0, 6, 6, 2, pale2, 24); cyl(st, 0, 46, 0, 1, 0.2, 8, pale, 8);
  B.drones = []; for (let i = 0; i < 5; i++) { const d = box(fg, 0, 0, 0, 1.2, 0.3, 1.2, mat('#7a8496'), false); B.drones.push({ d, ph: i * 1.3, c: [-150, 40, 60] }); }
  for (let i = 0; i < 6; i++) { const wx = -112 + i * 7, wz = 96 + (i % 2) * 3; box(fg, wx, 0, wz, 6.4, 5, 9, pale2); for (let k = 0; k < 3; k++) { const r = box(fg, wx, 5, wz - 3 + k * 3, 6.4, 1.6, 0.4, pale); r.rotation.x = 0.6; } }
  const ct = new THREE.Group(); ct.position.set(-40, 0, 170); fg.add(ct); box(ct, 0, 0, 0, 4, 26, 4, pale2); box(ct, 0, 26, 0, 4.6, 3, 4.6, pale); box(ct, 0, 29, 0, 2.4, 3, 2.4, pale2);
  const ctD = new THREE.Group(); ctD.position.set(0, 27.5, 2.35); ct.add(ctD); B.farClock = display(ctD, { w: 3.6, h: 1.4, lines: ['16:00'], k: 1.0 });
  // low hills far away, so that the land has a horizon to the south and the west
  for (let i = 0; i < 8; i++) { const h = new THREE.Mesh(new THREE.SphereGeometry(40, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#9aaa8a')); h.scale.set(1.6, 0.25 + (i % 3) * 0.08, 1); h.position.set(-230 + i * 38, -2, 150 + (i % 2) * 30); h.receiveShadow = true; fg.add(h); } return fg; }

// tufts of thrift, heather and long grass over the headland, many and small, so that the near ground is never a flat colour
function tufts(g) { const n = 5200, geo = new THREE.BoxGeometry(0.42, 0.28, 0.42); geo.translate(0, 0.14, 0); const m = new THREE.MeshLambertMaterial(); const inst = new THREE.InstancedMesh(geo, m, n); const M4 = new THREE.Matrix4(), c = new THREE.Color(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(); let k = 0, tries = 0;
  const cols = ['#d995b4', '#c9849f', '#9580b0', '#7f9a68', '#a2b486', '#6f8a5a', '#eab4c8'];
  while (k < n && tries < n * 6) { tries++; const near = Math.random() < 0.55; const x = near ? -60 + Math.random() * 110 : -120 + Math.random() * 180, z = near ? -36 + Math.random() * 76 : -40 + Math.random() * 130; if (seaDepth(x, z) > -2.5 || isBare(x, z, 0.8)) continue; if (Math.abs(z - cz(8) + 1.5) < 3 && x > cx(2) - 3 && x < cx(4) + 3) continue;
    const y = groundAt(x, z), sc = 0.4 + Math.random() * 0.6; p.set(x, y, z); q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.random() * 3); s.set(sc, sc * (0.6 + Math.random() * 0.8), sc); M4.compose(p, q, s); inst.setMatrixAt(k, M4); const n2 = noise(x * 0.07 + 30, z * 0.07); c.set(cols[n2 > 0.55 ? (Math.random() < 0.7 ? 0 : 1) : n2 < 0.3 ? (Math.random() < 0.6 ? 2 : 3) : 3 + Math.floor(Math.random() * 3)]); if (Math.random() < 0.08) c.set(cols[6]); inst.setColorAt(k, c); k++; }
  inst.count = k; inst.castShadow = false; inst.receiveShadow = true; g.add(inst); return inst; }

// ---- the base ----------------------------------------------------------------------------------------------------------------------------------------------
// buildBase(s, o): s is the kit's scene (newScene()); o: hour (or a name in TIMES), colour, patch, rocket ('hall' | 'pad' | 'flown' | 'none'), badges, braces,
// tower, room (an inside place from rooms.js: 'bunker' | 'hall' | 'cockpit' | 'tower' | 'control' | 'terrace'), centre and shadowHalf (where the sun's shadows
// are sharpest and how far they reach), people (a list of names from NAMED, or true for all), animals (true), alive (true)
export function buildBase(s, o = {}) {
  BARE.length = 0; const g = new THREE.Group(); s.g.add(g); const B = { s, g, lampMeshes: [], lampLights: [], things: [], people: {}, marks: {} };
  s.scene.background = null; if (!s.scene.fog) s.scene.fog = new THREE.FogExp2('#cfe0ee', 0.005);
  B.sky = makeSky(s.scene); B.ground = ground(g); B.sea = sea(g);
  roads(g); hall(g, B); pad(g, B); control(g, B); simDome(g, B); testStand(g, B); others(g, B); lawn(g, B); far(g, B);
  lamps(g, B, [[cx(0) - 2, cz(8) + 4.6], [cx(2), cz(8) + 4.6], [cx(4) + 2, cz(8) + 4.6], [cx(7), cz(8) + 4.6], [cx(10), cz(8) + 4.6], [cx(12) - 2, cz(8) + 4.6], [cx(7) - 1, cz(5) + 6.6], [cx(5), cz(5) + 6.6]]);
  B.tufts = tufts(g);
  // Kestrel, standing in the hall, on the pad, or flown
  B.rocket = kestrel(g, { colour: o.colour ?? null, patch: o.patch ?? null, badges: o.badges ?? 0, braces: o.braces || [], tower: !!o.tower });
  B.crawler = crawler(g); B.steam = steam(g, { max: 160, wind: [1.6, 0.4, 0.8] });
  B.setRocket = (where) => { B.rocketAt = where; const R = B.rocket.root; R.visible = where !== 'flown' && where !== 'none'; if (where === 'hall') { R.position.set(ROCKET_AT.hall[0], 0.05, ROCKET_AT.hall[1]); B.crawler.root.position.set(cx(6), 0, cz(5)); B.crawler.root.rotation.y = 0; }
    if (where === 'pad') { R.position.set(ROCKET_AT.pad[0], 3.8, ROCKET_AT.pad[1]); B.crawler.root.position.set(cx(7) + 1, 0, cz(5) + 0.5); }
    if (where === 'flown') { B.crawler.root.position.set(cx(6), 0, cz(5)); } B.padScorch.material.opacity = where === 'flown' ? 0.82 : 0; return B; };
  B.setRocket(o.rocket || 'hall'); if (o.patch) setPatchTexture(patchTexture(o.patch));
  B.setColour = (c) => { B.rocket.setColour(c); B.flags[0].cm.color.set(c ? (BANDS[c] || c) : '#f4f4f2'); return B; };
  B.setPatch = (p) => { B.rocket.setPatch(p); if (p) setPatchTexture(patchTexture(p)); return B; };
  // the flags: n flags are up, the first in the child's colour (DIRECTION.md section 5)
  B.setFlags = (n, colour) => { B.flags.forEach((f, i) => { f.up = i < n; f.cloth.visible = i < n; f.cm.color.set(i === 0 && colour ? (BANDS[colour] || colour) : ['#f4f4f2', '#1f9a96', '#24365e', '#e2572c', '#8a62c8'][i]); }); return B; };
  B.setFlags(o.flags ?? 0, o.colour);
  B.wind = 1; B.setWind = (k) => { B.wind = k; return B; };
  // the launch trail: a white trail that curls up into the sky from the pad, after T-Minus 60
  const tp = []; for (let i = 0; i <= 40; i++) { const t = i / 40; tp.push(new THREE.Vector3(ROCKET_AT.pad[0] + Math.pow(t, 2.2) * 150, 6 + t * 230, ROCKET_AT.pad[1] - Math.pow(t, 1.6) * 60)); }
  const trailM = new THREE.MeshLambertMaterial({ color: '#f4f6fa', transparent: true, opacity: 0.72, emissive: '#ffffff', emissiveIntensity: 0.08, depthWrite: false }); B.trail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(tp), 120, 0.8, 12), trailM);
  { const pa = B.trail.geometry.attributes.position, c0 = new THREE.Vector3(); for (let i = 0; i < pa.count; i++) { const k = Math.floor(i / 13) / 120, p = new THREE.CatmullRomCurve3(tp).getPointAt(Math.min(1, k)); c0.set(pa.getX(i), pa.getY(i), pa.getZ(i)).sub(p).multiplyScalar(1 + k * 3.5).add(p); pa.setXYZ(i, c0.x, c0.y, c0.z); } B.trail.geometry.computeVertexNormals(); }
  B.trail.visible = false; g.add(B.trail);
  B.setTrail = (on) => { B.trail.visible = !!on; return B; };
  // the marks of the levels on the base map (DIRECTION.md section 5); each can be set on or off
  const para = new THREE.Group(); para.position.set(cx(12), groundAt(cx(12), cz(10) + 2) + 0.06, cz(10) + 2); para.rotation.y = 0.4; g.add(para); for (let i = 0; i < 10; i++) { const seg = new THREE.Mesh(new THREE.CircleGeometry(3, 1, i * Math.PI / 5, Math.PI / 5), mat(i % 2 ? '#f4f4f2' : COL.orange, { side: 'double' })); seg.rotation.x = -Math.PI / 2; para.add(seg); } para.visible = false; B.marks.parachute = para;
  const chairs = new THREE.Group(); chairs.position.set(...B.deckSpot); g.add(chairs); chairs.visible = false; B.marks.deckchairs = chairs;
  for (const [i, n] of ['flop', 'flump'].entries()) { const c = new THREE.Group(); c.position.set(i * 1.3, 0, 0); c.rotation.y = Math.PI + 0.2; chairs.add(c); const stripeT = canvasTex(32, 64, (x) => { for (let k = 0; k < 8; k++) { x.fillStyle = k % 2 ? '#f4f4f2' : '#1f9a96'; x.fillRect(k * 4, 0, 4, 64); } }); const sl = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.4), new THREE.MeshLambertMaterial({ map: stripeT, side: THREE.DoubleSide })); sl.rotation.x = -0.9; sl.position.set(0, 0.7, 0.1); c.add(sl);
    const p = person(c, NAMED[n]); p.pose('sit'); p.at(0, 0.18, -0.15); p.flop(0.4); B.marks[n + 'Chair'] = p; B.things.push({ kind: 'dummy', obj: p.hit, p }); }
  B.setMarks = (m) => { if ('engine' in m) { B.chuteMat.color.set(m.engine ? '#6a645e' : COL.concrete); } if ('parachute' in m) para.visible = !!m.parachute; if ('deckchairs' in m) chairs.visible = !!m.deckchairs; if ('domeScreen' in m) { B.domeScreen.root.visible = !!m.domeScreen; if (m.domeScreen) B.domeScreen.set(m.domeScreen === true ? ['1 2 3 4 5 6 7 8 9 10 11 12'] : [].concat(m.domeScreen)); } return B; };
  // the people of the base (made when first asked for); each answers the pointer
  B.person = (name, look) => { if (B.people[name]) return B.people[name]; const L = { ...(NAMED[name] || {}), ...(look || {}) }; const p = person(g, L); p.name = name; B.people[name] = p; B.things.push({ kind: name === 'flop' || name === 'flump' ? 'dummy' : 'person', obj: p.hit, p }); return p; };
  B.launchSuits = () => { for (const n of ['zara', 'tomas']) { const p = B.people[n]; if (p) { p.root.parent.remove(p.root); delete B.people[n]; } B.person(n, LAUNCH_SUIT); } return B; };
  if (o.people) for (const n of o.people === true ? Object.keys(NAMED) : o.people) B.person(n);
  B.tick_ = makeTick(g); B.tick_.root.visible = false; B.things.push({ kind: 'tick', obj: B.tick_.hit, p: B.tick_ });
  B.compass = makeCompass(g); B.compass.root.visible = false; B.things.push({ kind: 'compass', obj: B.compass.hit, p: B.compass });
  // the animals
  if (o.animals !== false) { B.cat = cat(g); B.cat.root.visible = false; B.things.push({ kind: 'cat', obj: B.cat.hit, p: B.cat });
    B.gulls = gulls(g, o.gulls || [[FLAGS[1][0], 8.6, FLAGS[1][1], 0.4], [FLAGS[3][0], 8.6, FLAGS[3][1], -0.6], [cx(3) - 6, 60.8, cz(4), 1.2], [cx(3) + 2, 60.8, cz(6) - 2, 2.4], [ROCKET_AT.pad[0] - 7, 61.6, ROCKET_AT.pad[1] - 1, 0.2]]);
    for (const q of B.gulls.list) B.things.push({ kind: 'gull', obj: q.hit, p: q });
    B.seal = seal(g); B.seal.root.position.set(B.jettyGroup.position.x + 4, SEA_Y, B.jettyGroup.position.z - 2.6); B.things.push({ kind: 'seal', obj: B.seal.b, p: B.seal });
    B.oyster = oystercatchers(g, [cx(12) - 2, groundAt(cx(12) - 2, cz(11)) + 0.02, cz(11)], 4); }
  // the painters' lift beside Kestrel in the hall (the opening), the launch-day crowd behind a rope, and the signboards of the base map
  B.addPainters = () => { const lf = lift(g); const [hx, hz] = ROCKET_AT.hall; lf.root.position.set(hx - 0.4, 0, hz + 4.9); lf.root.rotation.y = 0; lf.setHeight(16); B.painterLift = lf;
    for (const [n, x] of [['painterA', -0.45], ['painterB', 0.45]]) { const p = B.person(n); lf.basket.add(p.root); p.at(x, 0.06, 0.1).face(Math.PI + (x > 0 ? 0.4 : -0.3)).pose(x > 0 ? 'point' : 'hold'); }
    const lamps = []; for (const [x, z] of [[hx - 5, hz - 5], [hx - 5, hz + 6], [hx + 3, hz - 6]]) { cyl(g, x, 0, z, 0.1, 0.08, 5, mat('#5a606c'), 8); const l = box(g, x, 5, z, 0.7, 0.5, 0.5, glow('#fff0d0', 2.2), false); const pl = new THREE.PointLight('#ffeacc', 14, 30, 1.4); pl.position.set(x, 5.6, z); g.add(pl); lamps.push(pl); } B.workLamps = lamps; return B; };
  B.addCrowd = (spots) => { B.crowd = crowd(g, spots); for (const p of B.crowd) B.things.push({ kind: 'person', obj: p.hit, p }); const rope = []; for (let i = 0; i < spots.length; i++) rope.push(new THREE.Vector3(spots[i][0], 0.9, spots[i][2] - 1.2)); if (rope.length > 1) { const r = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rope), 60, 0.04, 6), mat('#d23a2e')); g.add(r); for (const v of rope) cyl(g, v.x, 0, v.z, 0.06, 0.05, 0.95, mat('#c8ccd4', { metal: 0.6 }), 8); } return B; };
  B.foam = null; B.addFoam = (x, z, turn = 0) => { B.foam = foamModel(g); B.foam.root.position.set(x, 0.02, z); B.foam.root.rotation.y = turn; B.foam.setColour(o.colour ?? null); B.foam.setPatch(o.patch ?? null); return B; };
  B.signs = {}; B.addSigns = (names = Object.keys(SIGNS)) => { for (const n of names) { const [x, z] = SIGNS[n], sg = new THREE.Group(); sg.position.set(x, n === 'closing' ? B.controlRoofY : 0, z); sg.rotation.y = n === 'closing' ? 0.2 : 0.35; g.add(sg); for (const s1 of [-1, 1]) box(sg, s1 * 1.5, 0, 0, 0.18, 2.6, 0.18, mat('#6a5038'));
      const t = canvasTex(512, 176, (x2, w, h, state = 'closed') => { x2.fillStyle = state === 'closed' ? '#f4f2ec' : '#ffd84a'; x2.fillRect(0, 0, w, h); x2.fillStyle = '#1d2433'; x2.font = '800 58px system-ui, sans-serif'; x2.textAlign = 'center'; x2.textBaseline = 'middle'; const name = LEVEL_NAMES[LEVELS.indexOf(n)]; const words = name.split(' '); if (x2.measureText(name).width > w - 40 && words.length > 1) { x2.fillText(words.slice(0, -1).join(' '), w / 2, h * 0.33); x2.fillText(words.at(-1), w / 2, h * 0.7); } else x2.fillText(name, w / 2, h / 2 + 3); });
      const face = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.24, 0.16), [mat('#c8c4b8'), mat('#c8c4b8'), mat('#c8c4b8'), mat('#c8c4b8'), new THREE.MeshLambertMaterial({ map: t }), mat('#c8c4b8')]); face.position.y = 2.2; face.castShadow = true; sg.add(face);
      B.signs[n] = { root: sg, face, tex: t, top: [x, sg.position.y + 3.0, z], set(state) { t.redraw(state); face.position.z = state === 'closed' ? 0 : 0.12; face.scale.z = state === 'closed' ? 1 : 1.8; return this; } }; B.things.push({ kind: 'sign', obj: face, p: B.signs[n] }); } return B; };
  // the room inside, if the level stands inside one
  if (o.room) B.room = buildRoom(o.room, B, s, o);
  // ---- the look of an hour ----
  B.setTime = (hour, opt = {}) => { const h = typeof hour === 'string' ? TIMES[hour] : hour; const L = baseLook(h); B.look = L; B.sky.set(L); const inside = opt.inside ?? (B.room && B.room.inside);
    s.scene.fog.color.set(L.sky[2]).lerp(new THREE.Color(L.sky[1]), 0.18); s.scene.fog.density = L.fog * (o.haze ?? 1) * (B.room ? B.room.fogK ?? 1 : 1);
    const hh = Math.floor(h), mm = Math.round((h - hh) * 60), clock = `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`; B.tick_.setClock(clock); if (B.farClock) B.farClock.set(clock);
    s.hemi.color.set(L.hemi[0]); s.hemi.groundColor.set(L.hemi[1]); s.hemi.intensity = L.hemi[2] * (inside ? (B.room.hemiK ?? 0.55) : 1);
    s.sun.color.set(L.sun[0]); s.sun.intensity = Math.max(0, L.sun[1]) * (L.el > -1 ? 1 : 0); const c = B.focusAt || [0, 0]; s.sun.position.set(c[0] + L.dir[0] * 120, Math.max(8, L.dir[1] * 120), c[1] + L.dir[2] * 120); s.sun.target.position.set(c[0], 0, c[1]);
    // under the horizon, a cool moon-like light keeps the picture blue and readable, never black
    if (!B.moon) { B.moon = new THREE.DirectionalLight('#9fb0e8', 0); s.scene.add(B.moon, B.moon.target); } B.moon.intensity = L.el < 0 ? 0.55 : 0; B.moon.position.set(c[0] - 60, 90, c[1] + 40); B.moon.target.position.set(c[0], 0, c[1]);
    B.sea.m.color.set(L.sea); B.sea.surfM.opacity = 0.25 + 0.35 * Math.max(0, Math.min(1, (L.el + 6) / 20));
    const lk = L.lamps; for (const q of B.lampMeshes) q.m.material.color.set(lk > 0.05 ? q.on : '#9aa0aa').multiplyScalar(lk > 0.05 ? q.k * lk + 0.3 : 1); for (const q of B.lampLights) q.l.intensity = q.k * lk; for (const f of B.flood) f.intensity = (o.floods ?? lk) * 4000;
    B.controlWarm.opacity = 0.0 + 0.5 * lk; if (B.room && B.room.setTime) B.room.setTime(L, h); B.hour = h; return B; };
  B.focus = (centre, half = 60) => { B.focusAt = centre; Object.assign(s.sun.shadow.camera, { left: -half, right: half, top: half, bottom: -half, near: 1, far: 400 }); s.sun.shadow.camera.updateProjectionMatrix(); if (B.look) B.setTime(B.hour); return B; };
  B.focus(o.centre || [0, 0], o.shadowHalf || 60); B.setTime(o.hour ?? 16);
  // ---- every picture ----
  // a camera for the kit's stage: eye, at, fov and a lens shift (a fraction of the picture's height) that moves the picture up without tilting the camera
  B.camera = (C) => (camera) => { camera.position.set(...C.eye); camera.up.set(0, 1, 0); camera.lookAt(...C.at); camera.fov = C.fov; const a = camera.aspect; if (C.shift) camera.setViewOffset(a, 1, 0, -C.shift, a, 1); else camera.clearViewOffset(); camera.aspect = a; };
  B.tick = (t, dt) => { B.sky.tick(t, dt); B.sea.nT.offset.set(t * 0.004, t * 0.006); B.rocket.tick(t, dt); B.steam.tick(t, dt); B.crawler.tick(t, dt); B.engine.tick(t, dt); if (B.foam) {} if (B.crowd) for (const p of B.crowd) p.tick(t, dt);
    const w = B.wind; for (const f of B.flags) { const p = f.geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = f.base[i * 3], y = f.base[i * 3 + 1]; const a = x / 2.6; p.setZ(i, Math.sin(x * 2.2 - t * 7 * (0.3 + w) + f.ph) * 0.18 * a * (0.25 + w)); p.setY(i, y - (1 - w) * a * a * 1.2 * (1 - w * 0.0)); p.setX(i, x * (0.55 + 0.45 * w) + (1 - w) * 0); } p.needsUpdate = true; f.cloth.rotation.y = 0; f.cloth.rotation.z = -(1 - w) * 1.2; }
    if (B.sock) { B.sock.rotation.z = -(1 - B.wind) * 1.25 + Math.sin(t * 3) * 0.05 * B.wind; B.sock.rotation.y = 0.6 + Math.sin(t * 0.7) * 0.15 * B.wind; }
    if (B.radar) B.radar.rotation.y = t * 1.2; if (B.dishHead) B.dishHead.rotation.y = Math.sin(t * 0.08) * 0.6 - 0.8;
    for (const d of B.drones) { d.d.position.set(d.c[0] + Math.cos(t * 0.3 + d.ph) * 9, d.c[1] + Math.sin(t * 0.7 + d.ph) * 2 + d.ph, d.c[2] + Math.sin(t * 0.3 + d.ph) * 9); }
    if (B.boat) B.boat.position.y = SEA_Y + 0.1 + Math.sin(t * 0.9) * 0.08;
    for (const p of Object.values(B.people)) p.tick(t, dt); if (B.marks.flopChair) { B.marks.flopChair.tick(t, dt); B.marks.flumpChair.tick(t, dt); }
    B.tick_.tick(t, dt); B.compass.tick(t, dt); if (B.cat) { B.cat.tick(t, dt); B.gulls.tick(t, dt); B.seal.tick(t, dt); B.oyster.tick(t); }
    if (B.room && B.room.tick) B.room.tick(t, dt); };
  return B; }
