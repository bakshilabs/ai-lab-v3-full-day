// The picture of The Big Snow (BRIEF.md, "Place, camera, time and light"): the shared valley (../../valley/) at dusk for the plough's ride and the
// night, and then the watch tower at 6:30, seen from just inside the room, looking out through the middle windows. Everything is the shared
// valley's: the tower, Captain Ife, Tally, Maple, Bo's plough, the bakery, Mrs Pell's hut and Mill Pond. This file only places them, moves the
// station's flagpole to where it can be seen from the tower, adds the morning's own things (the drift on the bridge hill, Mrs Pell's shovel, six
// ducks on the pond, a ring of reeds, the baker's broom and the three little flags), turns the telescope and draws what it sees. It holds no words.
import { THREE, newScene, cam, renderer, resize } from '../../../level-kit/stage.js';
import { buildValley } from '../../valley/valley.js';
import { PLACES, STATION } from '../../valley/layout.js';
import { mat } from '../../valley/folk.js';
import { path as ridePath, rideCam } from './ride.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, sm = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const TAU = Math.PI * 2, nearA = (h, ref) => h - TAU * Math.round((h - ref) / TAU);
export const SPOTS = ['bakery', 'pond', 'bridge'];   // from the left of the room's picture to the right

// The emblem on the flag, drawn on a canvas (the badges on the sill are drawn by the page in the same shapes)
export function drawEmblem(x, kind, cx, cy, r, ink = '#ffffff') {
  x.save(); x.translate(cx, cy); x.fillStyle = ink; x.strokeStyle = ink; x.lineCap = 'round'; x.lineJoin = 'round';
  if (kind === 'snowflake') { x.lineWidth = r * 0.16; for (let i = 0; i < 6; i++) { x.save(); x.rotate(i * Math.PI / 3); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -r); x.moveTo(0, -r * 0.55); x.lineTo(-r * 0.28, -r * 0.8); x.moveTo(0, -r * 0.55); x.lineTo(r * 0.28, -r * 0.8); x.stroke(); x.restore(); } }
  else if (kind === 'lantern') { x.fillRect(-r * 0.32, -r * 0.98, r * 0.64, r * 0.16); x.beginPath(); x.moveTo(-r * 0.5, -r * 0.78); x.lineTo(r * 0.5, -r * 0.78); x.lineTo(r * 0.62, r * 0.62); x.lineTo(-r * 0.62, r * 0.62); x.closePath(); x.fill();
    x.fillRect(-r * 0.72, r * 0.62, r * 1.44, r * 0.2); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.ellipse(0, r * 0.02, r * 0.26, r * 0.4, 0, 0, TAU); x.fill(); x.globalCompositeOperation = 'source-over';
    x.lineWidth = r * 0.12; x.beginPath(); x.arc(0, -r * 1.0, r * 0.22, Math.PI, 0); x.stroke(); }
  else { x.beginPath(); x.ellipse(0, r * 0.35, r * 0.5, r * 0.42, 0, 0, TAU); x.fill(); for (const [dx, dy, rr] of [[-0.62, -0.22, 0.2], [-0.24, -0.62, 0.22], [0.24, -0.62, 0.22], [0.62, -0.22, 0.2]]) { x.beginPath(); x.ellipse(dx * r, dy * r, rr * r, rr * r * 1.25, dx * 0.4, 0, TAU); x.fill(); } }
  x.restore(); }

// The room's own camera and stands, in the station's frame (BRIEF.md: at a child's height, looking out through the middle windows to the east and
// south-east). The valley's suggested tower camera (layout.js CAMERAS.tower) stands in the middle of the room, from where the sill hides the
// valley below the windows; this level's camera stands nearer the windows so that the valley shows (QUESTIONS.md, "The Big Snow").
export const ROOM_CAM = { eye: [0.48, 12.65, -0.138], at: [10.09, 9.55, -2.9], fov: 52 };
export const ROOM_STANDS = { ife: [2.86, 10.2, -2.0, -0.85], tally: [3.41, 10.2, 1.36, -2.0], maple: [3.49, 10.2, -0.17, -1.8], telescope: [2.32, 10.2, -0.97, 0.8] };

export function makeValley(o = {}) { const { colour = '#1fa39a', hour = 17.4, room: roomCam = ROOM_CAM, stands = ROOM_STANDS } = o;
  const s = newScene(60), V = buildValley(s, { hour, colour, people: ['ife', 'bo', 'pell', 'baker'], snowfall: 0, lit: { keeper: 1, bakery: 0.7, eco: 0.8, port: 1, school: 0.2, health: 0.5 } });
  Object.assign(s, { still: true, minAspect: 1.7 });
  const P = V.people, S = V.station, st = V.st, TS = stands;
  const ROOM = { eye: st(...roomCam.eye), at: st(...roomCam.at), fov: roomCam.fov };
  const put = (who, [x, y, z, a = 0]) => { who.at(...st(x, y, z)).face(a); who.root.visible = true; return who; };
  const onGround = (who, x, z, a = 0) => { who.at(x, V.groundAt(x, z), z).face(a); who.root.visible = true; return who; };

  // ---- the watch tower: Captain Ife at the left with her mug, Tally at the right, Maple lying by the stove, the telescope in the middle ----
  put(P.ife, TS.ife).pose('mug'); P.ife.look(ROOM.eye);
  put(V.tally, TS.tally); V.tally.lamps(0);
  put(V.maple, TS.maple); V.maple.lie(true);
  // the lantern room's stove is moved beside Maple, where the room's camera sees it (the station gives no handle to it, so it is found by its place)
  { const stove = S.tower.children.find((c) => c.isGroup && Math.abs(c.position.x - 1.6) < 0.01 && Math.abs(c.position.z - 2.95) < 0.01); if (stove && TS.stove) stove.position.set(TS.stove[0], TS.stove[1], TS.stove[2]); }
  const TL = S.telescope; TL.root.position.set(TS.telescope[0], TS.telescope[1], TS.telescope[2]); TL.root.rotation.y = 0; TL.root.scale.setScalar(TS.telescope[3] || 1);
  // the scope sits a little lower so that the room's camera looks along it, and turns only left and right (the head), tipping to its target
  const scopeWorld = () => TL.head.getWorldPosition(new THREE.Vector3());
  // ---- the flagpole: the station's own pole, moved from the yard to the snow behind the station, where the tower's middle window shows it ----
  const FP = S.flagpole, cloth = FP.cloth;
  // it stands on the snow east of the station, where the room's camera sees it through the middle window between Captain Ife and Tally
  { const fx = o.flagAt ? o.flagAt[0] : 14.4, fz = o.flagAt ? o.flagAt[1] : -1.0, w = st(fx, 0, fz); FP.root.position.set(fx, V.groundAt(w[0], w[2]) - V.stY, fz); FP.root.scale.setScalar(1.5); FP.root.rotation.y = -1.45; }   // turned so that the cloth faces the room
  const flagC = document.createElement('canvas'); flagC.width = 256; flagC.height = 160; const flagX = flagC.getContext('2d'); const flagT = new THREE.CanvasTexture(flagC); flagT.colorSpace = THREE.SRGBColorSpace;
  cloth.material.map = flagT; let flagColour = colour, flagEmblem = null;
  const drawFlag = () => { flagX.fillStyle = flagColour; flagX.fillRect(0, 0, 256, 160); flagX.fillStyle = 'rgba(255,255,255,.18)'; flagX.fillRect(0, 0, 256, 10); if (flagEmblem) drawEmblem(flagX, flagEmblem, 128, 84, 50); flagT.needsUpdate = true; cloth.material.color.set('#ffffff'); cloth.material.needsUpdate = true; };
  drawFlag();
  let flagUp = 1; const flagY = (k) => { flagUp = k; cloth.position.y = lerp(0.9, 6.0, k); };
  // ---- the morning's own things --------------------------------------------------------------------------------------------------------
  const morning = new THREE.Group(); V.root.add(morning); morning.visible = false;
  const SNOW = mat('#f4f7fd');
  // the deep, smooth drift over the top of the bridge hill, up to the tops of the fence posts (the fence runs from x 24 to 36 at z 0.8); it lies across
  // the road from about x 29 to 36, so that the road can be seen coming up the hill to it from the west (PROUD-PLAN item 4)
  { const W = 18, D = 10, geo = new THREE.PlaneGeometry(W, D, 48, 28); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position, cx = 31, cz = 2.6;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) + cx, z = p.getZ(i) + cz, ex = 1 - sm((Math.abs(x - 32.5) - 2.8) / 1.8), ez = 1 - sm((Math.abs(z - 2.2) - 2.4) / 2.4), ripple = Math.sin(x * 0.7) * 0.06 + Math.sin(z * 1.3 + x * 0.2) * 0.05;
      p.setX(i, x); p.setZ(i, z); p.setY(i, V.groundAt(x, z) - 0.05 + (1.22 + ripple) * ex * ez); }
    geo.computeVertexNormals(); const drift = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: '#f8faff' })); drift.receiveShadow = true; drift.castShadow = true; morning.add(drift); }
  // the drift right across Bridge Road on the bridge hill, as high as the fence: the same drift the Override Room's window shows (PROUD-PLAN item 4)
  { const dX = PLACES.bridgeHill.x - 1.2, dZ = PLACES.bridgeHill.z, g = new THREE.Group(); g.position.set(dX, V.roadY(dX, dZ), dZ); morning.add(g);
    for (const [x, y, z, w, h, d] of [[0, 0.45, 0, 1.6, 0.9, 4.6], [0.3, 0.95, 0.4, 1.1, 0.5, 3.4], [-0.5, 0.25, -0.6, 1.2, 0.5, 4.2]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), SNOW); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); }
    g.scale.setScalar(1.5); }   // round 2 item 2: the drift 1.5 times as wide, high and deep, higher than the fence and over the strip and both banks
  // round 2 item 2: a strip of packed grey-blue snow along Bridge Road up to the drift, with a low bank on each side, so that the telescope shows a road
  { const z0 = PLACES.bridgeHill.z, x0 = PLACES.bridgeHill.x - 16, x1 = PLACES.bridgeHill.x - 2.2, L = x1 - x0, n = Math.ceil(L), geo = new THREE.PlaneGeometry(L, 2.3, n, 1); geo.rotateX(-Math.PI / 2);
    const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + x0 + L / 2, z = p.getZ(i) + z0; p.setX(i, x); p.setZ(i, z); p.setY(i, V.roadY(x, z) + 0.04); }
    geo.computeVertexNormals(); const strip = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: '#aebbd2' })); strip.receiveShadow = true; morning.add(strip);
    const bankG = new THREE.BoxGeometry(1.0, 0.3, 0.4); for (let x = x0 + 0.5; x <= x1 - 0.5; x += 1.5) for (const side of [-1, 1]) { const z = z0 + side * (1.15 + 0.2), m = new THREE.Mesh(bankG, SNOW); m.position.set(x, V.roadY(x, z) + 0.15, z); m.castShadow = m.receiveShadow = true; morning.add(m); }
    // the road sign, 3 units before the drift on the south side, its board towards the road coming up the hill
    const driftStart = PLACES.bridgeHill.x - 1.2 - 1.2, sx = driftStart - 3, sz = z0 + 1.15 + 0.4 + 0.5, sign = new THREE.Group(); sign.position.set(sx, V.groundAt(sx, sz), sz); sign.rotation.y = -Math.PI / 2; morning.add(sign);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.6, 0.12), mat('#6a4a30')); post.position.y = 0.8; post.castShadow = true; sign.add(post);
    const sc = document.createElement('canvas'); sc.width = 512; sc.height = 154; const sx2 = sc.getContext('2d'); sx2.fillStyle = '#f4ecd8'; sx2.fillRect(0, 0, 512, 154); sx2.fillStyle = '#2a2420'; sx2.font = '800 84px system-ui, sans-serif'; sx2.textAlign = 'center'; sx2.textBaseline = 'middle'; sx2.fillText('Bridge Road', 256, 82);
    const st2 = new THREE.CanvasTexture(sc); st2.colorSpace = THREE.SRGBColorSpace; const plain = mat('#f4ecd8'), face = new THREE.MeshLambertMaterial({ map: st2 });
    const board = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 0.06), [plain, plain, plain, plain, face, face]); board.position.set(0, 1.45, 0.1); board.castShadow = true; sign.add(board);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.1, 0.14), SNOW); cap.position.set(0, 1.72, 0.1); sign.add(cap); }
  // Mrs Pell at her hut door with a shovel, waving
  const hut = PLACES.keeperHut; onGround(P.pell, hut.x + 0.6, hut.z + 2.0, -1.3);
  const shovel = new THREE.Group(); morning.add(shovel); { const h = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.5, 0.07), mat('#8a5a32')); h.position.y = 0.75; shovel.add(h); const b = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 0.06), mat('#5a6a7a')); b.position.y = 0.05; shovel.add(b); const g = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.06, 0.06), mat('#2a2a30')); g.position.y = 1.5; shovel.add(g); }
  shovel.position.set(hut.x + 0.05, V.groundAt(hut.x, hut.z + 2.3) + 0.2, hut.z + 2.3); shovel.rotation.set(0.15, 0.4, -0.25);
  // six ducks on Mill Pond, standing on the ice and looking puzzled, and a ring of reeds round the pond
  const pond = PLACES.millPond, ICE = -0.75 + 0.04, ducks = [];   // the ice lies just above the pond's water (-0.75)
  // the pond frozen white and hard: a sheet of ice over the water, a little blue at its edge
  { const ice = new THREE.Mesh(new THREE.CylinderGeometry(pond.r + 0.9, pond.r + 0.9, 0.1, 40), new THREE.MeshStandardMaterial({ color: '#eef4fb', roughness: 0.35, metalness: 0.05 })); ice.position.set(pond.x, ICE - 0.05, pond.z); ice.receiveShadow = true; morning.add(ice);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(pond.r + 0.85, 0.12, 6, 40), mat('#c4d8ee')); rim.rotation.x = Math.PI / 2; rim.position.set(pond.x, ICE + 0.01, pond.z); morning.add(rim); }
  const duckAt = [[-1.8, 0.2, 0.4], [-0.6, -0.9, 1.6], [0.5, 0.6, -0.8], [1.6, -0.3, 2.6], [0.2, 1.9, 0.1], [-1.4, 1.6, -1.9]];
  for (const [dx, dz, a] of duckAt) { const d = new THREE.Group(); d.position.set(pond.x + dx * 1.5, ICE, pond.z + dz * 1.5); d.rotation.y = a; morning.add(d); d.scale.setScalar(1.6);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.3, 0.62), mat('#f6f2e8')); body.position.y = 0.34; body.castShadow = true; d.add(body);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.16), mat('#f6f2e8')); tail.position.set(0, 0.46, -0.34); d.add(tail);
    const head = new THREE.Group(); head.position.set(0, 0.62, 0.24); d.add(head); const hm = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.26, 0.26), mat(['#2f6a4a', '#7a5a3a'][ducks.length % 2])); hm.castShadow = true; head.add(hm);
    const beak = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.07, 0.18), mat('#f0a028')); beak.position.set(0, -0.04, 0.2); head.add(beak);
    for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.05, 0.02), mat('#111318')); e.position.set(sx * 0.131, 0.04, 0.06); e.rotation.y = sx * Math.PI / 2; head.add(e); const leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.2, 0.05), mat('#f0a028')); leg.position.set(sx * 0.1, 0.1, 0.02); d.add(leg); const foot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.16), mat('#f0a028')); foot.position.set(sx * 0.1, 0.015, 0.08); d.add(foot); }
    ducks.push({ d, head, ph: ducks.length * 1.7 }); }
  for (let i = 0; i < 34; i++) { const a = i / 34 * TAU + Math.sin(i * 3.1) * 0.06; if (Math.cos(a) > 0.82 && Math.sin(a) < 0.3) continue; const r = pond.r + 0.9 + Math.sin(i * 5.3) * 0.4, x = pond.x + Math.cos(a) * r, z = pond.z + Math.sin(a) * r, y = Math.max(ICE, V.groundAt(x, z));
    for (let k = 0; k < 3; k++) { const h = 1.0 + ((i * 7 + k * 3) % 5) * 0.18, reed = new THREE.Mesh(new THREE.BoxGeometry(0.07, h, 0.07), mat(k === 1 ? '#a8864a' : '#8a6a3a')); reed.position.set(x + (k - 1) * 0.16, y + h / 2, z + ((k * 13) % 3 - 1) * 0.12); reed.rotation.z = (k - 1) * 0.12; morning.add(reed);
      if (k === 1) { const head = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.32, 0.13), mat('#5a3a22')); head.position.set(reed.position.x, y + h + 0.1, reed.position.z); morning.add(head); } } }
  // the baker sweeping the bakery's step, with a broom that swings; steam from the bakery's chimney is the valley's own
  const bk = PLACES.bakery, step = [bk.x + 1.1, bk.z + 2.6]; onGround(P.baker, step[0] + 0.7, step[1] + 0.6, -0.9).pose('hold');
  const broom = new THREE.Group(); morning.add(broom); { const h = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.6, 0.06), mat('#a8784a')); h.position.y = 0.8; broom.add(h); const b = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.24, 0.16), mat('#d8b060')); b.position.y = 0.1; broom.add(b); }
  const broomBase = [step[0] + 0.1, V.groundAt(step[0], step[1]) + 0.02, step[1] + 0.9];
  // ---- the three little flags in the valley: at the drift on the bridge hill, at the stand-in place of the pond, and at the bakery's step ----
  // Mill Pond lies behind the tower (QUESTIONS.md, the valley's question 2), so its little flag stands on open snow in the middle of the room's view;
  // the telescope's round view shows the real pond when it points at that flag (see viewAt below).
  const pb = Math.atan2(ROOM.at[0] - ROOM.eye[0], ROOM.at[2] - ROOM.eye[2]) + (o.pondTurn ?? -0.04), pd = o.pondFar ?? 33;
  const FLAG_AT = { bakery: [bk.x - 2.2, bk.z + 3.4], pond: [ROOM.eye[0] + Math.sin(pb) * pd, ROOM.eye[2] + Math.cos(pb) * pd], bridge: [32.6, 8.1] };   // round 2 item 2: 2.5 further south, so that its pole does not stand in front of the drift in the round picture
  const little = {};
  for (const k of SPOTS) { const g = new THREE.Group(), [x, z] = FLAG_AT[k]; g.position.set(x, V.groundAt(x, z), z); V.root.add(g); g.scale.setScalar(1.25);
    const pole = new THREE.Mesh(new THREE.BoxGeometry(0.12, 4.4, 0.12), mat('#3a3e48')); pole.position.y = 2.2; pole.castShadow = true; g.add(pole);
    const top = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.22), mat('#c8963c')); top.position.y = 4.45; g.add(top);
    const geo = new THREE.PlaneGeometry(2.0, 1.25, 8, 1); geo.translate(1.0, 0, 0); const cm = new THREE.MeshLambertMaterial({ color: colour, side: THREE.DoubleSide, emissive: new THREE.Color(colour), emissiveIntensity: 0.25 });
    const c = new THREE.Mesh(geo, cm); c.position.y = 3.7; c.castShadow = true; g.add(c); little[k] = { g, cloth: c, base: geo.attributes.position.array.slice(), top: new THREE.Vector3(x, 0, z) }; }
  const littleMid = (k) => { const L = little[k]; return L.g.localToWorld(new THREE.Vector3(0.9, 3.2, 0)); };

  // ---- the telescope: its yaw towards each little flag, and the round view's own camera between the three places ----
  const TW = scopeWorld();
  const yawTo = (p) => Math.atan2(p.x - TW.x, p.z - TW.z);
  const YAW = Object.fromEntries(SPOTS.map((k) => [k, yawTo(littleMid(k))]));
  // turning to the right lowers the yaw; the order from the left is bakery, pond, bridge, so YAW.bakery > YAW.pond > YAW.bridge
  const KEYS = SPOTS.map((k) => YAW[k]);
  // u: 0 at the bakery's flag, 1 at the pond's, 2 at the bridge's; outside, a little further on
  const uOf = (yaw) => { if (yaw >= KEYS[0]) return -(yaw - KEYS[0]) / (KEYS[0] - KEYS[1]); if (yaw >= KEYS[1]) return (KEYS[0] - yaw) / (KEYS[0] - KEYS[1]); if (yaw >= KEYS[2]) return 1 + (KEYS[1] - yaw) / (KEYS[1] - KEYS[2]); return 2 + (KEYS[2] - yaw) / (KEYS[1] - KEYS[2]); };
  const YAW_MIN = KEYS[2] - 0.32, YAW_MAX = KEYS[0] + 0.32;
  // what the telescope shows at each place: an eye a little way off, on the tower's side, and the point looked at (world units)
  const VIEW = {
    bakery: { eye: [bk.x + 3.2, 6.0, bk.z + 13.5], at: [bk.x - 0.2, 2.0, bk.z + 1.0], fov: 30 },
    pond: { eye: [pond.x + 9.5, 6.5, pond.z - 10.5], at: [pond.x - 0.4, -0.6, pond.z + 0.6], fov: 29 },
    // the bridge: from the south, low, along the road: the road coming up the hill at the left, the drift across it as high as the fence, the top of
    // Snow Post 4 out of the drift, and the corner of Mrs Pell's hut with her at the door at the right (PROUD-PLAN item 4)
    bridge: { eye: [PLACES.bridgeHill.x - 16, V.roadY(PLACES.bridgeHill.x - 16, PLACES.bridgeHill.z + 4.5) + 6.2, PLACES.bridgeHill.z + 4.5], at: [PLACES.bridgeHill.x - 1, 1.6, PLACES.bridgeHill.z], fov: 40 },   // round 2 item 2
    ...(o.views || {}),
  };
  const VL = SPOTS.map((k) => VIEW[k]);
  function viewAt(u) { const i = clamp(Math.floor(u), 0, 1), k = sm(clamp(u - i)), a = VL[i], b = VL[i + 1];
    let eye = a.eye.map((v, j) => lerp(v, b.eye[j], k)), at = a.at.map((v, j) => lerp(v, b.at[j], k)); const fov = lerp(a.fov, b.fov, k);
    // between two places the view rises a little, as if the telescope swept over the snow
    const lift = Math.sin(Math.PI * k) * 5; eye = [eye[0], eye[1] + lift, eye[2]];
    // beyond the first or the last place the view turns a little further, as the telescope does
    if (u < 0 || u > 2) { const out = u < 0 ? u : u - 2, ang = out * 0.35, dx = at[0] - eye[0], dz = at[2] - eye[2], c = Math.cos(-ang), sn = Math.sin(-ang); at = [eye[0] + dx * c - dz * sn, at[1], eye[2] + dx * sn + dz * c]; }
    return { eye, at, fov }; }
  // the tube tips down towards the little flag it points at (a positive rotation.x tips it down), and between two flags in between
  const PITCH = SPOTS.map((k) => { const p = littleMid(k); return Math.atan2(TW.y - p.y, Math.hypot(p.x - TW.x, p.z - TW.z)); });
  let yaw = (KEYS[0] + KEYS[2]) / 2 + 0.06, pitch = 0.2;
  const aim = (y) => { yaw = clamp(y, YAW_MIN, YAW_MAX); TL.head.rotation.y = yaw; const u = uOf(yaw);
    pitch = u <= 1 ? lerp(PITCH[0], PITCH[1], clamp(u)) : lerp(PITCH[1], PITCH[2], clamp(u - 1)); TL.tube.rotation.x = pitch; return u; };
  aim(yaw);
  // which little flag the telescope is resting on (within a small angle), or null
  const SNAP = 0.06;
  const onFlag = () => { for (const k of SPOTS) if (Math.abs(yaw - YAW[k]) < SNAP) return k; return null; };

  // ---- drawing the round view, and taking a photograph: a camera of its own renders onto the main canvas, and the middle is copied ----
  const capCam = new THREE.PerspectiveCamera(34, 1, 0.3, 500);
  function renderTo(cx, side, u) { const v = viewAt(u), c = renderer.domElement; capCam.aspect = c.width / c.height; capCam.fov = v.fov; capCam.position.set(...v.eye); capCam.lookAt(...v.at); capCam.updateProjectionMatrix(); capCam.updateMatrixWorld();
    renderer.setRenderTarget(null); renderer.render(s.scene, capCam);
    const sq = Math.min(c.width, c.height); cx.drawImage(c, (c.width - sq) / 2, (c.height - sq) / 2, sq, sq, 0, 0, side, side); }
  const photoC = document.createElement('canvas'); photoC.width = photoC.height = 360; const photoX = photoC.getContext('2d');
  function photo(k) { renderTo(photoX, 360, SPOTS.indexOf(k)); return photoC.toDataURL('image/jpeg', 0.9); }

  // ---- the ride: the plough on its way, Bo in the cab, the evening light; the camera follows on its left ----
  const PL = V.plough;
  const groundY = (x, z) => V.roadY(x, z);
  function rideAt(d) { const p = ridePath.at(d), c = rideCam(d); PL.root.visible = true; PL.at(p.x, groundY(p.x, p.z) + 0.02, p.z); PL.root.rotation.y = p.h; PL.lamps(true); PL.engine(1);
    const ey = Math.max(groundY(c.eye[0], c.eye[2]), groundY(p.x, p.z)) + c.eye[1], ay = groundY(c.at[0], c.at[2]) + c.at[1];
    return { eye: [c.eye[0], ey, c.eye[2]], at: [c.at[0], ay, c.at[2]], fov: c.fov }; }
  const park = () => { const end = ridePath.at(ridePath.length); PL.at(end.x, groundY(end.x, end.z) + 0.02, end.z); PL.root.rotation.y = end.h; PL.engine(0); };
  // the night: the yard and the road seen from above the drive, the plough parked, the snow falling and the sky darkening and lightening
  const NIGHT = { eye: st(-1.0, 9.0, 21.0), at: st(1.4, 5.2, 2.0), fov: 50 };
  // the snow that piles up on the yard and the drive in the night: one layer over the hilltop in front of the station, rising with k (0 to 1)
  const yard = (() => { const x0 = STATION.at[0] + STATION.west - 1, x1 = STATION.at[0] + STATION.east + 1, z0 = STATION.at[1] + STATION.front + 0.15, z1 = z0 + 11;
    const geo = new THREE.PlaneGeometry(x1 - x0, z1 - z0, 30, 14); geo.rotateX(-Math.PI / 2); geo.translate((x0 + x1) / 2, 0, (z0 + z1) / 2); const p = geo.attributes.position, base = [], bump = [];
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); base.push(V.groundAt(x, z)); const ex = Math.min(x - x0, x1 - x, z1 - z) ; bump.push(sm(ex / 2.5) * (1 + Math.sin(x * 0.9) * 0.08 + Math.sin(z * 1.4 + x * 0.3) * 0.08)); }
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: '#f6f8ff' })); m.receiveShadow = true; V.root.add(m); m.visible = false;
    return { m, set(k) { m.visible = k > 0.01; for (let i = 0; i < p.count; i++) p.setY(i, base[i] - 0.04 + 0.42 * k * bump[i]); p.needsUpdate = true; geo.computeVertexNormals(); } }; })();

  // ---- every picture ----
  let T = 0;
  V.onTick((t, dt) => { T = t;
    for (const L of Object.values(little)) { const p = L.cloth.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x0 = L.base[i * 3]; p.setZ(i, Math.sin(t * 4.2 - x0 * 2.6) * 0.16 * x0); } p.needsUpdate = true; }
    if (morning.visible) { for (const q of ducks) { q.head.rotation.z = Math.sin(t * 0.9 + q.ph) * 0.32; q.head.rotation.y = Math.sin(t * 0.55 + q.ph * 2) * 0.6; q.d.position.y = ICE + Math.abs(Math.sin(t * 2.1 + q.ph)) * (Math.sin(t * 0.3 + q.ph) > 0.85 ? 0.08 : 0); }
      const sw = Math.sin(t * 3.4); broom.position.set(broomBase[0] + sw * 0.45, broomBase[1], broomBase[2]); broom.rotation.set(0.35, 0, -0.35 + sw * 0.25);
      if (P.pell.root.visible && (t % 3.2) < dt * 1.5) P.pell.wave(2.6); } });
  s.tick = (t, dt) => { V.tick(t, dt, cam.position); if (api.onTick) api.onTick(t, dt); };

  // ---- the hour, the room and the morning ----
  function room(on) { morning.visible = on; Object.assign(s, { eye: [...ROOM.eye], at: [...ROOM.at], fov: ROOM.fov }); P.ife.root.visible = on; V.tally.root.visible = on; V.maple.root.visible = on; P.baker.root.visible = on; P.pell.root.visible = on;
    for (const L of Object.values(little)) L.g.visible = on; if (on) { V.setCentre([20, -4], 52); park(); P.bo.root.visible = false; yard.set(1); } }
  room(false);
  // the colour: the flag's cloth, both scarves, Tally's stripe, the little flags and every crew stripe (V.setColour), all at once
  function setColour(hex) { flagColour = hex; V.setColour(hex); drawFlag(); for (const L of Object.values(little)) { L.cloth.material.color.set(hex); L.cloth.material.emissive.set(hex); } }
  function setEmblem(kind) { flagEmblem = kind; drawFlag(); }

  // ---- the page's helpers: where things stand on the screen ----
  const toView = (v) => { const p = v.clone().project(cam); return [(p.x + 1) / 2 * renderer.domElement.clientWidth, (1 - p.y) / 2 * renderer.domElement.clientHeight]; };
  const box3 = new THREE.Box3();
  function rectOf(obj) { box3.setFromObject(obj); const c = [], mn = box3.min, mx = box3.max; for (const x of [mn.x, mx.x]) for (const y of [mn.y, mx.y]) for (const z of [mn.z, mx.z]) c.push(toView(new THREE.Vector3(x, y, z)));
    return { x0: Math.min(...c.map((q) => q[0])), x1: Math.max(...c.map((q) => q[0])), y0: Math.min(...c.map((q) => q[1])), y1: Math.max(...c.map((q) => q[1])) }; }
  const headOf = (who) => toView(who.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, 0.45 * (who.k || 1), 0)));
  // a point on the sill of the lantern room's window i (0 to 7 round the octagon), along it by f (-1 to 1), in the world
  const sill = (i, f) => { const r = STATION.tower.r, apo = r * Math.cos(Math.PI / 8), side = 2 * r * Math.sin(Math.PI / 8), a = i * Math.PI / 4, along = f * side * 0.42, rr = apo - 0.12;
    return new THREE.Vector3(...st(Math.sin(a) * rr + Math.cos(a) * along, STATION.tower.floor + 0.42, Math.cos(a) * rr - Math.sin(a) * along)); };
  const scopeTip = () => TL.tube.localToWorld(new THREE.Vector3(0, 0, 1.15));
  const scopeEnd = () => TL.tube.localToWorld(new THREE.Vector3(0, 0, -0.8));
  const scopeFoot = () => TL.root.getWorldPosition(new THREE.Vector3());
  const flagTop = () => cloth.localToWorld(new THREE.Vector3(0, 0, 0));

  const api = { s, V, P, S, ROOM, NIGHT, little, littleMid, YAW, YAW_MIN, YAW_MAX, KEYS, aim, uOf, onFlag, get yaw() { return yaw; }, renderTo, photo, viewAt, rideAt, park, room, yardSnow: (k) => yard.set(k), setColour, setEmblem, flagY, get flagUp() { return flagUp; },
    toView, rectOf, headOf, sill, scopeTip, scopeEnd, scopeFoot, flagTop, yawTo, scopeWorld: () => TW.clone(), onTick: null, setClock: (h, m) => S.setTime(h, m), resize };
  return api;
}
