// The festival ground (DIRECTION.md section 4): the whole place, its landmarks, its twenty attractions, its light for any hour from 14:30 to 21:30,
// and the places beyond the hedge. A level makes a scene with the kit and builds the ground into it:
//   const s = newScene(42, { haze: 0 }); const ground = buildGround(s, { hour: 15, emblem: 'kite' });
// and ticks it every picture with ground.tick(t, dt). Nothing here is a level: the people of each story are placed by the level (folk.js),
// and Tip is made by tipbot.js. What buildGround gives back:
//   look                   the light of the hour (sky.js); setHour(h) changes it
//   acts[id]               the twenty attractions (acts.js), each with perform(), tick() and front [x, z]
//   stage                  the Main Stage (open(k), lit(k)); beams(k) turns its night beams on
//   board                  the Big Board: board.show(i, kind) turns slat i (0 to 4) to a kind, board.blank() turns them all back
//   buzz                   the Buzz Wall: buzz.glow(k) sets how bright its screens are
//   lookout                the Lookout tower; lookout.clock(text) sets its digital clock, for example '19:30'
//   wheel, pond, boathouse, balloon, turntable, tent, gate, homePost, posts (the eight Tip posts), benches
//   flags                  every festival flag: setEmblem(name) prints the child's emblem on all of them, or plain cream when name is null
//   banners[id]            the tall level banners of the home view: state('cream' | 'open' | 'played' | 'next')
//   drones                 the twelve show drones: drones.fly(k) lifts them from their rack (0) into a ring over the stage (1)
//   beyond                 the far places (clock tower, Sky Tower, Eco Town roofs, turbines, odd light); beyond.oddLight.visible
//   tick(t, dt)            moves everything that moves by itself
import { THREE, M, G, lampMat, box, slab, cyl, ball, group, hash, T, woodMat, canvasMat, leafMat, detailTex } from './mats.js';
import { CELL, COLS, ROWS, cellX, cellZ, PLOT, inPlot, KINDS, KIND, ATTRACTIONS, LANDMARKS, PATHS, PATH_CELLS, BENCHES, POSTS, BEYOND, EMBLEM_COLOUR, CREAM, CORAL, TEAL, VIOLET, LEAF, DEEP } from './layout.js';
import { look, buildSky } from './sky.js';
import { EMBLEM, SIGN, drawPath } from './signs.js';
import { buildAct, mainStage, flutter, kindFlag } from './acts.js';
import { tipPost } from './tipbot.js';

const W = COLS * CELL, D = ROWS * CELL, PX = 24;   // the ground picture has 24 pixels to a unit
const YELLOW = '#ffdf3d';                        // the kit's button yellow: only on the level banners, which can be pressed
// ---- the painted ground: trodden grass, wood-chip paths, the paved plaza ------------------------------------------------------------------
export function paintGround() { return T((x, w, h) => {
  const U = (v) => v * PX, cx = (c) => U(cellX(c) + W / 2), cz = (r) => U(cellZ(r) + D / 2);
  x.fillStyle = '#6fae4a'; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 4200; i++) { const r = 2 + hash(i, 3) * 9; x.fillStyle = ['#64a442', '#79b852', '#6aa846', '#82be5a', '#5d9a3e'][i % 5]; x.globalAlpha = 0.5; x.beginPath(); x.arc(hash(i, 1) * w, hash(i, 2) * h, r, 0, 7); x.fill(); }
  x.globalAlpha = 1;
  // the wear: paler, browner grass in a broad band either side of every path, where people step off it
  const stroke = (pts, width, style, cap = 'round') => { x.strokeStyle = style; x.lineWidth = U(width); x.lineCap = cap; x.lineJoin = 'round'; x.beginPath(); pts.forEach(([c, r], i) => (i ? x.lineTo(cx(c), cz(r)) : x.moveTo(cx(c), cz(r)))); x.stroke(); };
  for (const p of Object.values(PATHS)) if (!p.area) { x.globalAlpha = 0.35; stroke(p.cells, p.width + 2.2, '#a8b86a'); x.globalAlpha = 0.45; stroke(p.cells, p.width + 0.9, '#b9b37a'); }
  x.globalAlpha = 1;
  // the paths of wood chip, with a darker edge and chips scattered in them
  for (const p of Object.values(PATHS)) if (!p.area) { stroke(p.cells, p.width + 0.18, '#a88a5e'); stroke(p.cells, p.width, '#d8bf94'); }
  const pa = PATHS.plaza.area, px0 = U(cellX(pa[0][0]) - CELL / 2 + W / 2), pz0 = U(cellZ(pa[0][1]) - CELL / 2 + D / 2), pw = U((pa[1][0] - pa[0][0] + 1) * CELL), ph = U((pa[1][1] - pa[0][1] + 1) * CELL);
  x.fillStyle = '#c9b48e'; x.fillRect(px0 - 6, pz0 - 6, pw + 12, ph + 12);
  // the plaza is laid in pale stone slabs
  const sl = U(1.5); for (let i = 0; i * sl < pw; i++) for (let j = 0; j * sl < ph; j++) { const k = hash(i, j); x.fillStyle = k < 0.33 ? '#e3d7bf' : k < 0.66 ? '#dccfb4' : '#e8ddc8'; x.fillRect(px0 + i * sl + 1.5, pz0 + j * sl + 1.5, sl - 3, sl - 3); }
  // the turntable's and the crew tent's trodden patches
  for (const [c, r, rad] of [[7, 14, 3.6], [13, 14, 3.8], [10, 13, 1.9]]) { const g = x.createRadialGradient(cx(c), cz(r), 0, cx(c), cz(r), U(rad)); g.addColorStop(0, 'rgba(190,170,120,0.85)'); g.addColorStop(1, 'rgba(190,170,120,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx(c), cz(r), U(rad), 0, 7); x.fill(); }
  for (let i = 0; i < 9000; i++) { const X = hash(i, 11) * w, Z = hash(i, 12) * h, c = Math.floor(X / PX / CELL), r = Math.floor(Z / PX / CELL); if (!PATH_CELLS.has(`${c},${r}`)) continue; x.fillStyle = ['#b89a6a', '#e8d4ac', '#9a7a52', '#f0e0bc'][i % 4]; x.fillRect(X, Z, 2 + hash(i, 13) * 4, 1.5 + hash(i, 14) * 2); }
}, W * PX, D * PX); }

// the meadow round the festival, plain grass that fades into the haze
function meadowTex() { return T((x, w, h) => { x.fillStyle = '#74ad4c'; x.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { x.fillStyle = ['#6aa444', '#7fb856', '#709f48'][i % 3]; x.globalAlpha = 0.5; x.beginPath(); x.arc(hash(i, 21) * w, hash(i, 22) * h, 2 + hash(i, 23) * 8, 0, 7); x.fill(); } }, 256, 256, { repeat: true }); }

// ---- the hedge round the oval plot, with a gap for the gate ---------------------------------------------------------------------------------
const edge = (a) => { const c = Math.cos(a), s = Math.sin(a), p = 2 / PLOT.power; return [Math.sign(c) * Math.pow(Math.abs(c), p) * PLOT.halfX * CELL, Math.sign(s) * Math.pow(Math.abs(s), p) * PLOT.halfZ * CELL]; };
function hedge(g) { const n = 150, mat = leafMat(), out = group(g);
  for (let i = 0; i < n; i++) { const [x0, z0] = edge(i / n * Math.PI * 2), [x1, z1] = edge((i + 1) / n * Math.PI * 2), mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
    if (mz > 18 && Math.abs(mx) < 3.6) continue;   // the gate
    const len = Math.hypot(x1 - x0, z1 - z0) + 0.25, b = box(out, mx, 0.8 + hash(i, 5) * 0.1, mz, len, 1.6 + hash(i, 6) * 0.25, 1.2, mat); b.rotation.y = -Math.atan2(z1 - z0, x1 - x0); }
  return out; }

// a block tree: a timber trunk and two or three stacked boxes of leaves
function tree(g, x, z, k = 1, seed = 0) { const t = group(g, x, 0, z); cyl(t, 0, 1.0 * k, 0, 0.18 * k, 0.24 * k, 2.0 * k, woodMat('#8a6a4a'), 7);
  const m = leafMat(), n = 2 + Math.floor(hash(seed, 1) * 2); for (let i = 0; i < n; i++) { const s = (2.3 - i * 0.55) * k; const b = box(t, (hash(seed, i + 2) - 0.5) * 0.4, (2.1 + i * 1.0) * k, (hash(seed, i + 5) - 0.5) * 0.4, s, 1.15 * k, s, m); b.rotation.y = hash(seed, i) * 1.5; }
  t.rotation.y = hash(seed, 9) * 3; return t; }

// ---- bunting and lanterns --------------------------------------------------------------------------------------------------------------------
// A string of triangular bunting between two points, sagging, with flags in the five kind colours and cream. Lanterns hang from some strings.
const BUNT = [KIND.music.colour, KIND.games.colour, KIND.food.colour, KIND.sport.colour, KIND.making.colour, CREAM];
function buildBunting(g, lines) { const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-0.17, 0, 0, 0.17, 0, 0, 0, -0.42, 0], 3)); tri.computeVertexNormals();
  const pts = []; for (const L of lines) { const [a, b] = L, n = Math.max(3, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 0.48)); for (let i = 1; i < n; i++) { const k = i / n, sag = Math.sin(k * Math.PI) * (L.sag ?? 0.7); pts.push({ p: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - sag, a[2] + (b[2] - a[2]) * k], yaw: Math.atan2(-(b[2] - a[2]), b[0] - a[0]), c: BUNT[(i + pts.length) % 6] }); } }
  const mat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide }), inst = new THREE.InstancedMesh(tri, mat, pts.length); inst.castShadow = true; const col = new THREE.Color(), o = new THREE.Object3D();
  pts.forEach((q, i) => { inst.setColorAt(i, col.set(q.c)); q.ph = hash(i, 4) * 6; }); g.add(inst);
  // the strings themselves
  const lm = new THREE.LineBasicMaterial({ color: '#5a4a3a' }); for (const L of lines) { const [a, b] = L, arr = []; for (let i = 0; i <= 16; i++) { const k = i / 16; arr.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * (L.sag ?? 0.7), a[2] + (b[2] - a[2]) * k)); } g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(arr), lm)); }
  const set = (t, wind) => { pts.forEach((q, i) => { o.position.set(...q.p); o.rotation.set(Math.sin(t * 3.0 + q.ph) * 0.35 * wind, q.yaw, 0); o.updateMatrix(); inst.setMatrixAt(i, o.matrix); }); inst.instanceMatrix.needsUpdate = true; };
  set(0, 1); return { inst, set }; }

// paper lanterns hanging along strings: paper by day, warm at night. One material lights them all
const LANTERN_MATS = ['#ffb46a', '#ff9a7a', '#ffd1a0', '#f0a0c8'].map((c) => lampMat('#f6ecd6', c, 2.6));
function lanterns(g, lines) { const geo = new THREE.SphereGeometry(0.2, 12, 9), all = [];
  for (const L of lines) { const [a, b] = L, n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 1.6)); for (let i = 1; i < n; i++) { const k = i / n, m = new THREE.Mesh(geo, LANTERN_MATS[(i + all.length) % 4]); m.scale.y = 1.25; m.position.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * (L.sag ?? 0.7) - 0.35, a[2] + (b[2] - a[2]) * k); m.castShadow = false; g.add(m); all.push(m); } }
  return all; }

// ---- the festival flags: cream cloth that carries the child's emblem once it is chosen ------------------------------------------------------
const flagTexs = new Map();
function festFlagTex(emblem) { const k = emblem || 'plain'; if (flagTexs.has(k)) return flagTexs.get(k);
  const t = T((x, w, h) => { x.fillStyle = '#f6ecd6'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(160,130,90,0.14)'; for (let i = 0; i < h; i += 6) x.fillRect(0, i, w, 2);
    x.fillStyle = CORAL; x.fillRect(0, 0, 10, h); if (emblem) drawPath(x, EMBLEM[emblem], w / 2 - 70, h / 2 - 70, 140, EMBLEM_COLOUR[emblem]); }, 256, 192); flagTexs.set(k, t); return t; }
function festFlag(g, x, z, h = 5.2, yaw = 0) { const p = group(g, x, 0, z); cyl(p, 0, h / 2, 0, 0.06, 0.08, h, woodMat('#b08a5a'), 8); ball(p, 0, h + 0.08, 0, 0.11, M(CORAL), 10);
  const geo = new THREE.PlaneGeometry(1.6, 1.2, 8, 2); geo.translate(0.8, 0, 0); const mat = new THREE.MeshLambertMaterial({ map: festFlagTex(null), side: THREE.DoubleSide }), cloth = new THREE.Mesh(geo, mat); cloth.position.y = h - 0.7; cloth.rotation.y = yaw; cloth.castShadow = true; p.add(cloth);
  const base = geo.attributes.position.array.slice(); return { p, cloth, mat, wave: (t, wind) => { const a = geo.attributes.position.array; for (let i = 0; i < a.length; i += 3) { const u = base[i] / 1.6; a[i + 2] = Math.sin(t * 4 + base[i] * 3 + x) * 0.16 * u * wind; } geo.attributes.position.needsUpdate = true; } }; }

// ---- the level banners of the home view --------------------------------------------------------------------------------------------------------
// A tall cloth banner on a pole. 'cream' is plain cloth (not open yet); 'open' and 'played' have the yellow face of a thing that can be pressed, and a
// played one carries the crew's stamp; 'next' is open and also has the turning outline: a thin band of colour that travels round its edge.
const stampTex = (emblem) => T((x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = '#b2402e'; x.lineWidth = 10; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 10, 0, 7); x.stroke(); x.lineWidth = 4; x.beginPath(); x.arc(w / 2, h / 2, w / 2 - 24, 0, 7); x.stroke(); if (emblem) drawPath(x, EMBLEM[emblem], w / 2 - 50, h / 2 - 50, 100, '#b2402e'); }, 256, 256);
function outlineTex() { return T((x, w, h) => { const g = x.createLinearGradient(0, 0, w, 0); [['#ff7a59', 0], ['#7b52c9', 0.25], ['#14a3a0', 0.5], ['#2f5fb8', 0.75], ['#ff7a59', 1]].forEach(([c, k]) => g.addColorStop(k, c)); x.fillStyle = g; x.fillRect(0, 0, w, h); }, 256, 4, { repeat: true }); }
function banner(g, x, z, o = {}) { const B = group(g, x, 0, z), H = o.h ?? 7.5, bw = 2.2, bh = 3.6; B.rotation.y = o.yaw || 0; if (o.k) B.scale.setScalar(o.k);
  cyl(B, 0, H / 2, 0, 0.09, 0.11, H, woodMat('#a07a4a'), 8); ball(B, 0, H + 0.12, 0, 0.16, M(CORAL), 10); box(B, bw / 2 + 0.05, H - 0.12, 0, bw + 0.3, 0.1, 0.1, woodMat('#a07a4a'));
  // a banner that can be pressed keeps its yellow at every hour (unlit, like the buttons); one not open yet is cream cloth that takes the light
  const face = new THREE.MeshLambertMaterial({ color: CREAM, side: THREE.DoubleSide }), lit = new THREE.MeshBasicMaterial({ color: YELLOW, side: THREE.DoubleSide }), cloth = new THREE.Mesh(new THREE.PlaneGeometry(bw, bh, 1, 6), face); cloth.position.set(bw / 2 + 0.1, H - 0.2 - bh / 2, 0.02); cloth.castShadow = true; B.add(cloth);
  const sm = new THREE.MeshBasicMaterial({ map: stampTex(o.emblem), transparent: true, depthWrite: false }), stamp = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), sm); stamp.position.set(bw / 2 + 0.1, H - 0.2 - bh * 0.62, 0.05); stamp.visible = false; B.add(stamp);
  // the kind of the level's picture: a plain mark in the top of the banner, drawn by the level if it wants one (o.mark is a canvas painter)
  if (o.mark) { const mk = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshBasicMaterial({ map: T(o.mark, 256, 256), transparent: true, depthWrite: false })); mk.position.set(bw / 2 + 0.1, H - 0.2 - bh * 0.3, 0.05); B.add(mk); }
  // the turning outline: four thin bars round the cloth whose colours run along them
  const ot = outlineTex(), om = new THREE.MeshBasicMaterial({ map: ot, color: new THREE.Color(1.6, 1.6, 1.6) }), ring = group(B, bw / 2 + 0.1, H - 0.2 - bh / 2, 0.06), t = 0.09;
  const bars = [[0, bh / 2 + t / 2, bw + 2 * t, t, 0], [bw / 2 + t / 2, 0, t, bh + 2 * t, 1], [0, -bh / 2 - t / 2, bw + 2 * t, t, 2], [-bw / 2 - t / 2, 0, t, bh + 2 * t, 3]].map(([bx, by, w, h, i]) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), om); m.position.set(bx, by, 0); if (i % 2) m.rotation.z = Math.PI / 2; m.scale.set(i % 2 ? h / w : 1, i % 2 ? w / h : 1, 1); ring.add(m); return m; });
  ring.visible = false;
  const hit = new THREE.Mesh(new THREE.BoxGeometry(bw + 0.6, bh + 0.6, 0.8), new THREE.MeshBasicMaterial({ visible: false })); hit.position.copy(cloth.position); B.add(hit);
  const base = cloth.geometry.attributes.position.array.slice(); let flapT = 0, state = 'cream';
  const me = { g: B, cloth, hit, id: o.id, top: () => B.localToWorld(new THREE.Vector3(bw / 2 + 0.1, H + 0.3, 0)),
    state(s) { state = s; cloth.material = s === 'cream' ? face : lit; stamp.visible = s === 'played'; ring.visible = s === 'next'; return me; },
    flap() { flapT = 1.2; return me; }, poke() { flapT = 1.2; return me; },
    tick(time, dt) { ot.offset.x = (time * 0.35) % 1; if (flapT > 0) flapT -= dt; const a = cloth.geometry.attributes.position.array, k = 0.05 + (flapT > 0 ? 0.25 * flapT : 0); for (let i = 0; i < a.length; i += 3) a[i + 2] = Math.sin(time * 3.4 + base[i + 1] * 1.6 + x) * k * (0.4 + (base[i] + bw / 2) / bw); cloth.geometry.attributes.position.needsUpdate = true; } };
  hit.userData.who = me; return me; }

// ---- digital clock faces (clocks in the games are digital) ---------------------------------------------------------------------------------
function clockFace(w = 256, h = 96) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const draw = (text) => { const x = c.getContext('2d'); x.fillStyle = '#121826'; x.fillRect(0, 0, w, h); x.fillStyle = '#7ff0e0'; x.font = `700 ${Math.round(h * 0.72)}px ui-monospace, Menlo, monospace`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, w / 2, h / 2 + 2); t.needsUpdate = true; };
  return { t, draw }; }
const hhmm = (hour) => { const h = Math.floor(hour), m = Math.round((hour - h) * 60); return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`; };

// =================================================================================================================================================
export function buildGround(s, o = {}) {
  const root = group(s.g), scene = s.scene; let L = look(o.hour ?? 14.5);
  const sky = buildSky(scene); scene.background = null; scene.fog = new THREE.FogExp2(L.haze, L.hazeK);
  const sun = s.sun, hemi = s.hemi; sun.shadow.camera.left = -40; sun.shadow.camera.right = 40; sun.shadow.camera.top = 34; sun.shadow.camera.bottom = -34; sun.shadow.camera.far = 220; sun.shadow.camera.updateProjectionMatrix(); sun.shadow.radius = 3;
  const fill = new THREE.DirectionalLight('#bcd0ff', 0.0); fill.position.set(30, 25, -20); scene.add(fill);
  // ---- the land ----
  const meadow = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshLambertMaterial({ map: meadowTex() })); meadow.material.map.repeat.set(90, 90); meadow.rotation.x = -Math.PI / 2; meadow.position.y = -0.03; meadow.receiveShadow = true; root.add(meadow);
  const groundTex = paintGround(), land = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshLambertMaterial({ map: groundTex })); land.rotation.x = -Math.PI / 2; land.receiveShadow = true; root.add(land);
  // the meadow just round the plot is a little greener than the trodden ground; the hedge closes it in
  hedge(root);
  // the roads from Eco Town (south-west) and City Streets (east) arrive at the gate
  const road = M('#cdb68c'); for (const [x0, z0, x1, z1] of [[0, 25, -18, 44], [-18, 44, -60, 64], [3, 26, 40, 27], [40, 27, 90, 0]]) { const len = Math.hypot(x1 - x0, z1 - z0), r = new THREE.Mesh(new THREE.PlaneGeometry(len, 3.4), road); r.rotation.x = -Math.PI / 2; r.rotation.z = -Math.atan2(z1 - z0, x1 - x0); r.position.set((x0 + x1) / 2, 0.01, (z0 + z1) / 2); r.receiveShadow = true; root.add(r); }
  // trees round the outside of the hedge, and a few inside where nothing stands
  const used = new Set(PATH_CELLS); for (const a of ATTRACTIONS) { used.add(`${a.cell[0]},${a.cell[1]}`); }
  for (const lm of Object.values(LANDMARKS)) { if (lm.cell) used.add(`${lm.cell[0]},${lm.cell[1]}`); if (lm.cells) for (let c = lm.cells[0][0]; c <= lm.cells[1][0]; c++) for (let r = lm.cells[0][1]; r <= lm.cells[1][1]; r++) used.add(`${c},${r}`); }
  for (let i = 0; i < 46; i++) { const a = i / 46 * Math.PI * 2 + hash(i, 1) * 0.08, [ex, ez] = edge(a), f = 1.12 + hash(i, 2) * 0.35; const x = ex * f, z = ez * f; if (z > 20 && Math.abs(x) < 9) continue; tree(root, x, z, 0.9 + hash(i, 3) * 0.5, i); }
  for (let i = 0; i < 40; i++) { const a = hash(i, 31) * Math.PI * 2, r = 60 + hash(i, 32) * 90; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.hypot(x - 95, z + 10) < 18) continue; tree(root, x, z, 1.1 + hash(i, 33) * 0.7, i + 100); }
  const inner = []; for (let c = 0; c < COLS; c++) for (let r = 0; r < ROWS; r++) { if (!inPlot(c, r) || used.has(`${c},${r}`)) continue; const ux = Math.abs(c + 0.5 - COLS / 2) / PLOT.halfX, uz = Math.abs(r + 0.5 - ROWS / 2) / PLOT.halfZ; if (Math.pow(ux, 4) + Math.pow(uz, 4) < 0.55 || hash(c, r) > 0.42) continue; inner.push([c, r]); }
  for (const [c, r] of inner) tree(root, cellX(c) + (hash(c, r + 1) - 0.5), cellZ(r) + (hash(c + 1, r) - 0.5), 0.8 + hash(c, r + 2) * 0.3, c * 31 + r);

  // ---- the attractions ----
  const acts = {}; for (const a of ATTRACTIONS) if (a.id !== 'mainStage') acts[a.id] = buildAct(root, a, { people: o.people !== false });
  const stage = mainStage(root); acts.mainStage = { id: 'mainStage', a: ATTRACTIONS[0], g: stage.g, people: [], hit: stage.hit, front: stage.front, name: stage.name, perform: stage.poke, poke: stage.poke, tick: stage.tick };
  // the stage's beams at night: soft cones of violet, teal and coral light that sweep the sky
  const beamMat = (c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  const beams = ['#9a6af0', '#3fe0d0', '#ff8a6a', '#9a6af0', '#3fe0d0', '#ff8a6a'].map((c, i) => { const geo = new THREE.ConeGeometry(2.2, 26, 20, 1, true); geo.translate(0, -13, 0); geo.rotateX(Math.PI); const m = new THREE.Mesh(geo, beamMat(c)); m.position.set(-7 + i * 2.8, 7.3, cellZ(1) + 1.0); m.userData.i = i; root.add(m); return m; });
  let beamK = 0; stage.beams = (k) => { beamK = k; };

  // ---- the gate arch, which says "Festival Frenzy" and carries the child's flags ----
  const gate = group(root, 0, 0, 24.4); for (const sx of [-3.3, 3.3]) { slab(gate, sx, 0, 0, 0.8, 5.6, 0.8, woodMat('#c9a26a')); for (let i = 0; i < 4; i++) box(gate, sx, 0.7 + i * 1.4, 0, 0.86, 0.12, 0.86, M(CORAL)); }
  const archTex = T((x, w, h) => { const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, VIOLET); g.addColorStop(0.5, DEEP); g.addColorStop(1, TEAL); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = '#fbf6ec'; x.font = '800 92px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Festival Frenzy', w / 2, h / 2 + 4); }, 1024, 160);
  const arch = new THREE.Mesh(new THREE.BoxGeometry(7.8, 1.25, 0.5), [M('#5a3f8a'), M('#5a3f8a'), M('#5a3f8a'), M('#5a3f8a'), new THREE.MeshLambertMaterial({ map: archTex }), new THREE.MeshLambertMaterial({ map: archTex })]); arch.position.y = 6.2; arch.castShadow = true; gate.add(arch);
  for (let i = 0; i < 9; i++) { const c = [CORAL, TEAL, VIOLET, LEAF, DEEP][i % 5], p = box(gate, -3.6 + i * 0.9, 6.95, 0, 0.5, 0.25, 0.55, M(c)); p.rotation.z = 0.785; }
  const flags = []; for (const sx of [-3.3, 3.3]) { const f = festFlag(gate, sx, 0.9, 8.4, sx < 0 ? Math.PI : 0); flags.push(f); }
  // festival flags round the plaza and along the Long Walk
  for (const [x, z, y] of [[-7.6, -9.4, 0], [7.6, -9.4, Math.PI], [-3.6, 4.4, 0], [3.6, 4.4, Math.PI], [-3.6, 13.6, 0], [3.6, 13.6, Math.PI], [-16.2, -10.0, 0], [16.4, -10.0, Math.PI]]) flags.push(festFlag(root, x, z, 5.6, y));
  const setEmblem = (name) => { for (const f of flags) { f.mat.map = festFlagTex(name); f.mat.needsUpdate = true; } };

  // ---- the balloon that brought the child, tied to its mast ----
  const bx = cellX(12), bz = cellZ(15), balloon = group(root, bx, 0, bz);
  cyl(balloon, 0, 2.2, 0, 0.12, 0.16, 4.4, woodMat('#8a6a4a'), 8); slab(balloon, 0, 0, 0, 1.0, 0.3, 1.0, woodMat('#a07a4a'));
  const basket = group(balloon, 0, LANDMARKS.balloon.height, 3.1), bw = 2.4;
  const wick = woodMat('#b8864a'); slab(basket, 0, -0.05, 0, bw, 0.1, bw, wick); for (const [sx, sz, w, d] of [[0, -bw / 2, bw, 0.12], [0, bw / 2, bw, 0.12], [-bw / 2, 0, 0.12, bw], [bw / 2, 0, 0.12, bw]]) { slab(basket, sx, -1.0, sz, w, 2.1, d, wick); box(basket, sx, 1.12, sz, w + 0.08, 0.16, d + 0.1, M('#7a4a2a')); }
  const env = group(basket, 0, 9.2, -0.4), envMat = canvasMat(CORAL, CREAM, 16); const envM = new THREE.Mesh(new THREE.SphereGeometry(4.2, 32, 20), envMat); envM.scale.set(1, 1.15, 1); envM.castShadow = true; env.add(envM); const neck = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 0.7, 2.2, 24, 1, true), envMat); neck.position.y = -4.9; env.add(neck);
  const ropeMat = new THREE.LineBasicMaterial({ color: '#4a3a2a' }), rope = (a, b) => basket.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(...a), new THREE.Vector3(...b)]), ropeMat));
  // the four load ropes from the corners of the basket up to the envelope's mouth: thick enough to be seen in the foreground of the home view
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const a = new THREE.Vector3(sx * (bw / 2 - 0.06), 1.2, sz * (bw / 2 - 0.06)), b = new THREE.Vector3(sx * 0.8, 3.6, sz * 0.8 - 0.4), r = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, a.distanceTo(b), 6), M('#6a4a2a')); r.position.copy(a.clone().add(b).multiplyScalar(0.5)); r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); basket.add(r); }
  // two thick ropes at the front corners of the basket, seen in the foreground of the home view, and the tether down to the mast
  for (const sx of [-1, 1]) { const r = cyl(basket, sx * (bw / 2 - 0.08), 2.2, bw / 2 - 0.08, 0.035, 0.035, 2.2, M('#6a4a2a'), 6); r.rotation.z = sx * -0.28; r.rotation.x = 0.18; }
  // the two mooring ropes run from the front corners of the basket down to the top of the mast, and are seen in the foreground of the home view
  const mooring = []; for (const sx of [-1, 1]) { const a = new THREE.Vector3(sx * (bw / 2 - 0.1), LANDMARKS.balloon.height + 1.1, 3.1 - bw / 2 + 0.06), b = new THREE.Vector3(sx * 0.1, 4.4, 0), mid = a.clone().add(b).multiplyScalar(0.5), len = a.distanceTo(b);
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, len, 6), M('#7a5a3a')); r.position.copy(mid); r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); r.castShadow = true; balloon.add(r); mooring.push(r); }
  balloon.userData.basket = basket;

  // ---- the Taster Turntable: a round wooden stage that turns, with striped wings on both sides ----
  const ttx = cellX(7), ttz = cellZ(14), turntable = group(root, ttx, 0, ttz), deck = group(turntable);
  cyl(deck, 0, 0.36, 0, 2.5, 2.55, 0.72, woodMat('#d9b98a'), 40); const rim = cyl(deck, 0, 0.74, 0, 2.52, 2.52, 0.04, M(CORAL), 40, { shadow: false });
  for (let i = 0; i < 10; i++) { const p = box(deck, 0, 0.755, 0, 0.04, 0.02, 4.9, M('#b8986a'), { shadow: false }); p.rotation.y = i / 10 * Math.PI; }
  // the rail round the east half, where Marlo leans
  for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI; cyl(turntable, Math.cos(a) * 2.75, 0.55, Math.sin(a) * 2.75, 0.04, 0.04, 1.1, woodMat('#a07a4a'), 6); }
  { const railC = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.05, 6, 32, Math.PI), woodMat('#c9a26a')); railC.rotation.x = Math.PI / 2; railC.rotation.z = -Math.PI / 2; railC.position.y = 1.1; turntable.add(railC); }
  for (const sz of [-1, 1]) { const wing = group(turntable, -0.9, 0, sz * 3.2); slab(wing, 0, 0, 0, 2.6, 3.6, 0.16, canvasMat(sz < 0 ? TEAL : VIOLET, CREAM, 8)); slab(wing, 0, 3.6, 0, 2.8, 0.25, 0.26, M(CORAL)); for (const sx of [-1.3, 1.3]) cyl(wing, sx, 1.95, 0, 0.07, 0.07, 3.9, woodMat('#a07a4a'), 6); }
  const ttBack = slab(turntable, -3.3, 0, 0, 0.16, 3.4, 5.6, canvasMat(CORAL, CREAM, 10)); ttBack.rotation.y = 0;
  let ttSpin = 0; const ttMe = { g: turntable, deck, turn(k = 1) { ttSpin = k; } };

  // ---- the crew tent with Marlo's planning table (model.js puts the model on it) ----
  const tx = cellX(13), tz = cellZ(14), tent = group(root, tx, 0, tz);
  for (const [sx, sz] of [[-3, -2.4], [3, -2.4], [-3, 2.4], [3, 2.4]]) cyl(tent, sx, 2.45, sz, 0.09, 0.1, 4.9, woodMat('#b08a5a'), 8);
  const roofG = new THREE.ConeGeometry(4.6, 2.2, 4, 1, true); roofG.rotateY(Math.PI / 4); const roof = new THREE.Mesh(roofG, canvasMat(CORAL, CREAM, 12)); roof.scale.set(1.0, 1, 0.8); roof.position.y = 5.9; roof.castShadow = true; tent.add(roof);
  for (const sz of [-2.45, 2.45]) { const v = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 0.5, 12, 1), canvasMat(CORAL, CREAM, 24)); v.position.set(0, 4.55, sz); tent.add(v); }
  const table = group(tent, 0, 0, -0.6); slab(table, 0, 0.9, 0, 4.6, 0.08, 2.7, woodMat('#d9b98a')); for (const [sx, sz] of [[-2.1, -1.2], [2.1, -1.2], [-2.1, 1.2], [2.1, 1.2]]) slab(table, sx, 0, sz, 0.14, 0.9, 0.14, woodMat('#a07a4a'));
  const tentMe = { g: tent, table, top: [tx, 0.98, tz - 0.6] };

  // ---- Tip's home post, just inside the gate: a round pad with a little arch and the jar rack the line-up fills ----
  const hx = cellX(10) - 1.5, hz = cellZ(13), homePost = group(root, hx, 0, hz);
  cyl(homePost, 0, 0.06, 0, 1.4, 1.45, 0.12, M('#e8dcc4'), 32); const hp = { g: homePost, at: [hx, hz] };
  for (const s2 of [-1, 1]) cyl(homePost, s2 * 1.2, 1.4, -0.9, 0.07, 0.07, 2.8, woodMat('#a07a4a'), 8); const hpArch = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.08, 8, 24, Math.PI), M(CORAL)); hpArch.position.set(0, 2.8, -0.9); homePost.add(hpArch);
  // the jar rack: five tall glass jars on a shelf behind Tip's pad, which Pick the Line-up fills with the child's own marbles
  const rack = group(homePost, 0, 0, -1.2); slab(rack, 0, 0.6, 0, 2.2, 0.1, 0.5, woodMat('#c9a26a')); slab(rack, 0, 0, 0, 0.12, 0.6, 0.12, woodMat('#a07a4a'));
  const glassM = new THREE.MeshLambertMaterial({ color: '#dff4f4', transparent: true, opacity: 0.3, depthWrite: false }); const rackJars = {};
  KINDS.forEach((k, i) => { const jg = group(rack, -0.84 + i * 0.42, 0.7, 0); cyl(jg, 0, 0.45, 0, 0.15, 0.15, 0.9, glassM, 16, { shadow: false, open: true }); const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.26), new THREE.MeshLambertMaterial({ map: T((x, w, h) => { x.fillStyle = '#fbf6ec'; x.fillRect(0, 0, w, h); drawPath(x, SIGN[KIND[k].sign], 12, 12, w - 24, KIND[k].colour); }, 64, 64), transparent: true })); sg.position.set(0, -0.2, 0.26); jg.add(sg); rackJars[k] = { g: jg, n: 0, ms: [] }; });
  hp.jars = (j) => { for (const k of KINDS) { const R = rackJars[k], n = Math.min(12, j[k] || 0); while (R.ms.length < n) { const m = ball(R.g, (R.ms.length % 2 ? 0.05 : -0.05), 0.07 + R.ms.length * 0.068, 0, 0.065, M(KIND[k].colour, { emissive: [KIND[k].colour, 0.2] }), 10); R.ms.push(m); } while (R.ms.length > n) R.g.remove(R.ms.pop()); } return hp; };

  // ---- the eight Tip posts at the path junctions, and the benches ----
  const posts = POSTS.map(([c, r]) => { const p = tipPost(root); p.root.position.set(cellX(c), 0, cellZ(r)); return p; });
  const benches = BENCHES.map(([c, r, side], i) => { const off = { n: [0, -1.2], s: [0, 1.2], e: [1.2, 0], w: [-1.2, 0] }[side], b = group(root, cellX(c) + off[0] * 0.2, 0, cellZ(r) + off[1] * 0.2); b.rotation.y = side === 'e' || side === 'w' ? Math.PI / 2 : 0;
    slab(b, 0, 0.42, 0, 1.7, 0.09, 0.46, woodMat('#c9a26a')); slab(b, 0, 0.55, -0.22, 1.7, 0.4, 0.07, woodMat('#c9a26a')); for (const sx of [-0.7, 0.7]) slab(b, sx, 0, 0, 0.1, 0.42, 0.42, M('#4a4f5c')); return b; });

  // ---- the Big Board: a tall board of five wooden slats that flip ----
  const bbx = cellX(13) + 0.4, bbz = cellZ(3), boardG = group(root, bbx, 0, bbz); boardG.rotation.y = -Math.PI / 2;
  for (const sx of [-1.5, 1.5]) slab(boardG, sx, 0, 0, 0.24, 6.2, 0.24, woodMat('#a07a4a')); slab(boardG, 0, 6.0, 0, 3.4, 0.3, 0.36, M(DEEP)); slab(boardG, 0, 0.4, -0.1, 2.9, 5.4, 0.08, M('#3a3f4c'));
  const blankTex = T((x, w, h) => { x.fillStyle = '#e8dcc4'; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(120,90,60,0.18)'; for (let i = 0; i < h; i += 5) x.fillRect(0, i, w, 1.5); }, 256, 72);
  const slatTex = (k) => T((x, w, h) => { x.fillStyle = '#f4ead6'; x.fillRect(0, 0, w, h); x.fillStyle = KIND[k].colour; x.fillRect(0, 0, 16, h); drawPath(x, SIGN[KIND[k].sign], 30, 6, h - 12, KIND[k].colour); }, 256, 72);
  const slats = []; for (let i = 0; i < 5; i++) { const sg = group(boardG, 0, 5.15 - i * 1.0, 0.04), mat = new THREE.MeshLambertMaterial({ map: blankTex }), sl = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.86, 0.1), [M('#c9a26a'), M('#c9a26a'), M('#c9a26a'), M('#c9a26a'), mat, mat]); sl.castShadow = true; sg.add(sl); slats.push({ sg, mat, flip: 0 }); }
  const board = { g: boardG, slats, show(i, kind) { const S = slats[i]; S.want = kind ? slatTex(kind) : blankTex; S.flip = 1; return board; }, blank() { slats.forEach((_, i) => board.show(i, null)); return board; }, poke() { const S = slats[Math.floor(Math.random() * 5)]; S.rattle = 0.5; } };

  // ---- the Buzz Wall: a wall of screens that shows the clips visitors are sharing ----
  const bzx = cellX(6) - 0.6, bzz = cellZ(3), buzzG = group(root, bzx, 0, bzz); buzzG.rotation.y = Math.PI / 2;
  slab(buzzG, 0, 0, -0.3, 5.4, 0.5, 0.9, M('#3a3f4c')); for (const sx of [-2.6, 2.6]) slab(buzzG, sx, 0, -0.3, 0.24, 5.6, 0.4, M('#3a3f4c'));
  const screenCols = [VIOLET, TEAL, CORAL, LEAF, DEEP, '#ff9a5a'], screens = [], frame = M('#1e2230');
  const clipTex = (i, w = 160, h = 96) => T((x) => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, screenCols[i % 6]); g.addColorStop(1, screenCols[(i + 2) % 6]); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,0.85)'; x.beginPath(); x.moveTo(w * 0.42, h * 0.32); x.lineTo(w * 0.42, h * 0.68); x.lineTo(w * 0.64, h * 0.5); x.fill(); x.fillStyle = 'rgba(255,255,255,0.5)'; x.fillRect(w * 0.1, h * 0.84, w * 0.8 * (0.3 + hash(i, 7) * 0.6), Math.max(4, h * 0.05)); }, w, h);
  const scr = (x, y, w, h, i, big) => { const m = new THREE.MeshBasicMaterial({ map: clipTex(i, big ? 512 : 160, big ? 288 : 96) }); const sc = box(buzzG, x, y, -0.25, w, h, 0.12, [frame, frame, frame, frame, m, frame]); screens.push({ sc, m }); return sc; };
  slab(buzzG, 0, 0.5, -0.36, 6.6, 3.9, 0.14, M('#2a2f3c'));
  const mainScreen = scr(0, 2.45, 3.6, 2.05, 0, true); for (const sx of [-1, 1]) for (let j = 0; j < 3; j++) scr(sx * 2.65, 1.25 + j * 1.0, 1.2, 0.85, 1 + j + (sx > 0 ? 3 : 0));
  const buzz = { g: buzzG, screens, main: mainScreen, k: 1, glow(k) { buzz.k = k; return buzz; }, poke() { buzz.flick = 0.4; } };

  // ---- the Lookout: a lighting tower with a railed platform five storeys up, and its digital clock ----
  const lkx = cellX(14), lkz = cellZ(2), LH = LANDMARKS.lookout.height, lookG = group(root, lkx, 0, lkz);
  for (const [sx, sz] of [[-1.3, -1.3], [1.3, -1.3], [-1.3, 1.3], [1.3, 1.3]]) slab(lookG, sx, 0, sz, 0.22, LH, 0.22, M('#5a6070'));
  for (let y = 2; y < LH; y += 2.6) for (const [sx, sz, w, d] of [[0, -1.3, 2.6, 0.1], [0, 1.3, 2.6, 0.1], [-1.3, 0, 0.1, 2.6], [1.3, 0, 0.1, 2.6]]) box(lookG, sx, y, sz, w, 0.1, d, M('#6a7080'));
  for (let y = 1.3; y < LH; y += 2.6) { const b = box(lookG, 0, y, -1.3, 3.6, 0.08, 0.08, M('#6a7080')); b.rotation.z = 0.78; }
  const PW = 4.8, ph = PW / 2; slab(lookG, 0, LH - 0.2, 0, PW, 0.2, PW, woodMat('#c9a26a')); for (const [sx, sz, w, d] of [[0, -ph, PW, 0.06], [0, ph, PW, 0.06], [-ph, 0, 0.06, PW], [ph, 0, 0.06, PW]]) { box(lookG, sx, LH + 1.0, sz, w, 0.08, d, M(CORAL)); box(lookG, sx, LH + 0.5, sz, w, 0.05, d, M('#6a7080')); }
  for (const [sx, sz] of [[-ph, -ph], [ph, -ph], [-ph, ph], [ph, ph], [0, ph], [-ph, 0]]) slab(lookG, sx, LH, sz, 0.08, 1.05, 0.08, M('#6a7080'));
  const lamps = []; for (let i = 0; i < 4; i++) { const lg = group(lookG, -1.2 + i * 0.8, LH + 1.55, -2.2); box(lg, 0, 0, 0, 0.42, 0.42, 0.42, '#2a2f3c'); lamps.push(box(lg, 0, 0, 0.22, 0.32, 0.32, 0.03, G('#ffe0b8', 1.0), { shadow: false })); }
  const clk = clockFace(); const clockM = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.82), new THREE.MeshBasicMaterial({ map: clk.t, color: new THREE.Color(1.3, 1.3, 1.3) })); clockM.position.set(0, LH - 3.2, 1.42); lookG.add(clockM); box(lookG, 0, LH - 3.2, 1.36, 2.4, 1.0, 0.1, M('#2a2f3c'));
  const clockW = clockM.clone(); clockW.rotation.y = -Math.PI / 2; clockW.position.set(-1.42, LH - 3.2, 0); lookG.add(clockW); box(lookG, -1.36, LH - 3.2, 0, 0.1, 1.0, 2.4, M('#2a2f3c'));
  const lookout = { g: lookG, platform: [lkx, LH, lkz], clock(text) { clk.draw(text); return lookout; } };

  // ---- the Big Wheel, on the west edge, with coral, teal, violet and green gondolas ----
  const wx = cellX(1.5) - 0.4, wz = cellZ(8), wheelG = group(root, wx, 0, wz), WR = 5.0, WH = 6.4; wheelG.rotation.y = Math.PI / 2;
  for (const s2 of [-1, 1]) { const legA = box(wheelG, -1.6, WH / 2, s2 * 0.9, 0.24, WH + 0.6, 0.24, M('#e8e2d6')); legA.rotation.z = -0.24; const legB = box(wheelG, 1.6, WH / 2, s2 * 0.9, 0.24, WH + 0.6, 0.24, M('#e8e2d6')); legB.rotation.z = 0.24; }
  const spin = group(wheelG, 0, WH, 0); for (const s2 of [-0.6, 0.6]) { const r = new THREE.Mesh(new THREE.TorusGeometry(WR, 0.09, 8, 48), M('#e8e2d6')); r.position.z = s2; r.castShadow = true; spin.add(r); }
  cyl(spin, 0, 0, 0, 0.34, 0.34, 1.6, M(CORAL), 16).rotation.x = Math.PI / 2;
  const gond = []; const GC = [CORAL, TEAL, VIOLET, LEAF]; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, sp = box(spin, Math.cos(a) * WR / 2, Math.sin(a) * WR / 2, 0, WR, 0.08, 0.08, M('#d8d2c6')); sp.rotation.z = a;
    const gp = group(spin, Math.cos(a) * WR, Math.sin(a) * WR, 0), gg = group(gp, 0, 0, 0); box(gg, 0, -0.75, 0, 1.0, 0.8, 1.0, M(GC[i % 4])); box(gg, 0, -0.3, 0, 1.1, 0.08, 1.1, M(CREAM)); cyl(gg, 0, -0.15, 0, 0.03, 0.03, 0.3, '#4a4f5c', 4); gond.push(gg); }
  const wheelLights = []; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; wheelLights.push(ball(spin, Math.cos(a) * WR, Math.sin(a) * WR, 0.7, 0.09, LANTERN_MATS[i % 4], 8)); }
  const wheel = { g: wheelG, spin, gond, speed: 0.08, nudge() { wheel.kick = 1.2; } };

  // ---- Mirror Pond and the closed Boathouse Stage ----
  const pondX = cellX(17.3), pondZ = cellZ(0.4), pond = new THREE.Mesh(new THREE.CircleGeometry(3.1, 40), new THREE.MeshLambertMaterial({ color: '#5aa6c8', emissive: new THREE.Color('#2a6a9a'), emissiveIntensity: 0.25 })); pond.rotation.x = -Math.PI / 2; pond.scale.set(1.15, 0.9, 1); pond.position.set(pondX, 0.03, pondZ); root.add(pond);
  const pondRim = new THREE.Mesh(new THREE.RingGeometry(3.1, 3.5, 40), M('#cfc2a4')); pondRim.rotation.x = -Math.PI / 2; pondRim.scale.copy(pond.scale); pondRim.position.set(pondX, 0.025, pondZ); root.add(pondRim);
  const ripples = []; for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.36, 32), new THREE.MeshBasicMaterial({ color: '#d8f0ff', transparent: true, opacity: 0 })); r.rotation.x = -Math.PI / 2; r.position.set(pondX, 0.05, pondZ); root.add(r); ripples.push(r); }
  const bhx = cellX(18.4), bhz = cellZ(1.6), boatG = group(root, bhx, 0, bhz); boatG.rotation.y = -Math.PI * 0.75;
  slab(boatG, 0, 0, 0, 3.2, 0.5, 2.6, woodMat('#b89a72')); slab(boatG, 0, 0.5, -0.4, 3.0, 2.6, 1.6, woodMat('#c9a87e')); const bRoof = box(boatG, 0, 3.4, -0.4, 3.5, 0.25, 2.2, M('#4a6a8a')); bRoof.rotation.x = 0.1;
  for (let i = 0; i < 9; i++) box(boatG, 0, 0.75 + i * 0.27, 0.42, 2.6, 0.22, 0.06, M(i % 2 ? '#8a9aa8' : '#9aaab8'));   // the shutters, down
  for (let i = 0; i < 3; i++) slab(boatG, 0, 0, 1.4 + i * 0.35, 1.6, 0.5 - i * 0.16, 0.35, woodMat('#b89a72'));
  for (const sx of [-0.9, 0.9]) cyl(boatG, sx, 0.55, 2.2, 0.05, 0.05, 1.1, woodMat('#8a6a4a'), 6); const ropeC = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.035, 6, 20, Math.PI), M('#c43a2a')); ropeC.rotation.z = Math.PI; ropeC.position.set(0, 1.05, 2.2); boatG.add(ropeC);
  const boathouse = { g: boatG, rope: ropeC };

  // ---- the show drones on their rack behind the Main Stage ----
  const rackG = group(root, cellX(13), 0, cellZ(0) - 0.4); slab(rackG, 0, 0, 0, 3.4, 1.1, 1.2, M('#4a4f5c')); slab(rackG, 0, 1.1, 0, 3.6, 0.1, 1.4, M('#2a2f3c'));
  const DC = ['#c08af0', '#3fe0d0', '#ff9a7a', '#ffffff'], drones = []; for (let i = 0; i < 12; i++) { const d = group(root), body = group(d); box(body, 0, 0, 0, 0.36, 0.1, 0.36, '#e8e8ee'); for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) cyl(body, sx * 0.24, 0.07, sz * 0.24, 0.13, 0.13, 0.02, '#3a3f4c', 10); const light = ball(body, 0, -0.08, 0, 0.09, G(DC[i % 4], 1.0), 8);
    const rx = cellX(13) - 1.4 + (i % 6) * 0.56, rz = cellZ(0) - 0.4 + (i < 6 ? -0.3 : 0.3); d.position.set(rx, 1.3, rz); drones.push({ d, light, rest: [rx, 1.3, rz], c: DC[i % 4] }); }
  let flyK = 0; const ring = (i) => { const a = i / 12 * Math.PI * 2; return [cellX(9.5) + Math.cos(a) * 5.5, 14 + Math.sin(a) * 5.5, cellZ(1) + 1]; };
  const droneApi = { list: drones, k: 0, fly(k) { flyK = k; return droneApi; }, shape: null };

  // ---- beyond the hedge: small, pale and blue with distance ----
  const far = (hex) => M('#' + new THREE.Color(hex).lerp(new THREE.Color('#b8cce0'), 0.45).getHexString());
  const beyond = {};
  { const [x, z] = BEYOND.clockTower.at, g = group(root, x, 0, z); slab(g, 0, 0, 0, 7, 26, 7, far('#c9a27a')); slab(g, 0, 26, 0, 8, 1.2, 8, far('#8a6a52')); const r = new THREE.Mesh(new THREE.ConeGeometry(5.6, 8, 4), far('#6a5a8a')); r.rotation.y = Math.PI / 4; r.position.y = 31.2; g.add(r);
    const cf = clockFace(256, 96); cf.draw(hhmm(o.hour ?? 14.5)); for (let i = 0; i < 2; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 2.0), new THREE.MeshBasicMaterial({ map: cf.t, color: new THREE.Color(1.15, 1.15, 1.15) })); if (i === 0) { m.position.set(-3.56, 21, 0); m.rotation.y = -Math.PI / 2; } else { m.position.set(0, 21, 3.56); } g.add(m); }
    for (let i = 0; i < 7; i++) slab(g, -6 + hash(i, 41) * 4 - 6, 0, -14 + i * 5, 6 + hash(i, 42) * 3, 6 + hash(i, 43) * 10, 4.4, far(['#c98a6a', '#8aa2c0', '#d9c29a', '#9a8ac0'][i % 4]));
    beyond.clockTower = { g, clock: cf }; }
  { const [x, z] = BEYOND.skyTower.at, g = group(root, x, 0, z); cyl(g, 0, 22, 0, 1.6, 2.6, 44, far('#dfe6f0'), 12); cyl(g, 0, 40, 0, 5, 5, 1.2, far('#8ab0d8'), 24); cyl(g, 0, 44.5, 0, 0.2, 0.2, 7, far('#dfe6f0'), 6);
    const ds = []; for (let i = 0; i < 6; i++) { const d = box(g, 0, 0, 0, 0.9, 0.3, 0.9, far('#f0f0f4')); ds.push(d); } beyond.skyTower = { g, ds }; }
  { const [x, z] = BEYOND.ecoRoofs.at, g = group(root, x, 0, z); for (let i = 0; i < 9; i++) { const hx2 = (i % 3) * 9 - 9 + hash(i, 51) * 2, hz2 = Math.floor(i / 3) * 9 - 9, h = 4 + hash(i, 52) * 3; slab(g, hx2, 0, hz2, 6, h, 6, far(['#e8d8bc', '#f0e2c8', '#d8c8a8'][i % 3])); slab(g, hx2, h, hz2, 6.6, 1.0, 6.6, far('#c0603a')); slab(g, hx2, h + 1, hz2, 4.4, 1.0, 4.4, far('#c0603a')); slab(g, hx2 + 0.8, h + 2, hz2, 2.2, 0.15, 3.4, far('#3a5a8a')); }
    beyond.ecoRoofs = { g }; }
  { const [x, z] = BEYOND.turbines.at, g = group(root, x, 0, z), rotors = []; for (let i = 0; i < 4; i++) { const tg = group(g, (i % 2) * 14 - 7, 0, i * 18 - 27); cyl(tg, 0, 15, 0, 0.5, 0.9, 30, far('#f0f2f4'), 10); const r = group(tg, 0, 30, 1.2); for (let k = 0; k < 3; k++) { const b = box(r, 0, 6, 0, 0.9, 12, 0.3, far('#f4f6f8')); const p = group(r); p.rotation.z = k * Math.PI * 2 / 3; p.add(b); } rotors.push(r); } beyond.turbines = { g, rotors }; }
  { const [x, z] = BEYOND.oddLight.at, odd = ball(root, x, 9, z, 0.7, G('#9affd8', 1.6), 12); odd.visible = false; beyond.oddLight = odd; }

  // ---- bunting and lanterns along the Long Walk, Ribbon Row and round the plaza ----
  const strings = [];
  for (let z = 21; z > -8; z -= 5.4) strings.push([[-3.4, 4.2, z], [3.4, 4.2, z - 2.7]]), strings.push([[3.4, 4.2, z - 2.7], [-3.4, 4.2, z - 5.4]]);
  for (let x = -21; x < 21; x += 6) if (Math.abs(x) > 4) strings.push([[x, 3.8, cellZ(8) - 2.0], [x + 6, 3.8, cellZ(8) - 2.0]]), strings.push([[x, 3.8, cellZ(8) + 2.0], [x + 6, 3.8, cellZ(8) + 2.0]]);
  for (const [a, b] of [[[-7.6, 5.0, -9.4], [7.6, 5.0, -9.4]], [[-7.6, 5.0, -9.4], [-16.2, 5.0, -10.0]], [[7.6, 5.0, -9.4], [16.4, 5.0, -10.0]], [[-3.4, 4.6, -7.5], [-7.6, 5.0, -9.4]], [[3.4, 4.6, -7.5], [7.6, 5.0, -9.4]]]) strings.push([a, b]);
  for (const st of strings) st.sag = 0.55;
  const poleSet = new Set(); for (const [a, b] of strings) for (const p of [a, b]) { const k = `${p[0].toFixed(1)},${p[2].toFixed(1)}`; if (poleSet.has(k)) continue; poleSet.add(k); cyl(root, p[0], p[1] / 2, p[2], 0.05, 0.06, p[1], woodMat('#a07a4a'), 6); }
  const bunting = buildBunting(root, strings);
  const lantStrings = strings.filter((_, i) => i % 2 === 0); const lants = lanterns(root, lantStrings);
  // warm light pools from the lanterns and stages at night (a few lights only, placed where people stand)
  const pools = [[0, -11, '#ffb070', 1.4], [0, 2, '#ffb070', 1.1], [0, 14, '#ffb070', 1.0], [-14, 1.5, '#ffb070', 0.9], [14, 1.5, '#ffb070', 0.9], [cellX(9.5), cellZ(2), '#c8a0ff', 1.3], [bzx + 2, bzz, '#90e0ff', 1.0], [cellX(5), cellZ(6) + 1.5, '#80f0e0', 1.0]].map(([x, z, c, k]) => { const p = new THREE.PointLight(c, 0, 18, 1.4); p.position.set(x, 4.2, z); p.userData.k = k; root.add(p); return p; });

  // ---- the light of the hour ----
  function setHour(h) { L = look(h); sky.setLook(L);
    scene.fog.color.set(L.haze); scene.fog.density = L.hazeK;
    sun.color.set(L.sunC); sun.intensity = L.sunP; sun.position.set(L.sunDir.x * 70, Math.max(6, L.sunDir.y * 70), L.sunDir.z * 70); sun.target.position.set(0, 0, 0);
    hemi.color.set(L.sky); hemi.groundColor.set(L.gnd); hemi.intensity = L.skyP;
    fill.color.set(L.night > 0.5 ? '#8aa0ff' : '#ffd8b0'); fill.intensity = 0.35 + 0.6 * L.night;
    for (const m of LANTERN_MATS) m.userData.set(L.lamp); for (const p of pools) p.intensity = L.lamp * 22 * p.userData.k;
    stage.lit(L.lamp); for (const l of lamps) l.material = G('#ffe0b8', 0.6 + L.lamp * 2.2);
    s.bloom = L.bloom; s.ao = 0.75; lookout.clock(hhmm(h)); beyond.clockTower.clock.draw(hhmm(h));
    return L; }
  setHour(o.hour ?? 14.5);
  if (o.emblem) setEmblem(o.emblem);

  // ---- the level banners (shown on the home view only) ----
  const BANNERS = { opening: [4.2, 14.5, 0], lineup: [ttx + 1.2, ttz - 3.2, 0], routes: [tx - 1.1, tz - 7.0, 0], bubble: [cellX(15) - 1.6, cellZ(10) - 1.2, 0], viral: [lkx - 2.6, lkz + 2.4, 0], fake: [bzx + 1.8, bzz + 2.6, 0], finale: [-4.0, -11.0, 0] };
  // the home view's checks (proud plan, item 5): For You Festival's banner stands clear of the basket and its rope, The Bubble's left of that rope,
  // and the finale's stands in front of the Main Stage, drawn twice as large so that it is as large on the screen as the near ones
  const banners = {}; for (const [id, [x, z, yaw]] of Object.entries(BANNERS)) { const b = banner(root, x, z, { id, yaw, emblem: o.emblem, h: id === 'finale' ? 5.2 : id === 'viral' ? 6.1 : id === 'fake' ? 4.0 : 7.5, k: id === 'finale' ? 2.1 : id === 'viral' ? 1.4 : id === 'fake' ? 1.9 : 0 }   /* (round 4) the two far banners are drawn larger on shorter poles, so that each is a fair target in the home view */); b.g.visible = !!o.banners; banners[id] = b; }

  // ---- moving ----
  const me = { s, root, groundTex, look: () => L, setHour, acts, stage, board, buzz, lookout, wheel, pond, boathouse, balloon, basket, turntable: ttMe, tent: tentMe, gate, homePost: hp, posts, benches, flags, setEmblem, banners, drones: droneApi, beyond, bunting, lanterns: lants, wind: 1, sky };
  const tmp = new THREE.Vector3();
  me.tick = (t, dt) => { sky.tick(t); const wind = me.wind; flutter(t, wind); bunting.set(t, wind); for (const f of flags) f.wave(t, wind);
    for (const a of Object.values(acts)) if (a.tick) a.tick(t, dt);
    for (const b of Object.values(banners)) if (b.g.visible) b.tick(t, dt);
    for (const p of posts) p.tick(t, dt);
    // the wheel turns slowly; its gondolas hang straight
    wheel.spin.rotation.z += dt * (wheel.speed + (wheel.kick > 0 ? 0.5 : 0)); if (wheel.kick > 0) wheel.kick -= dt; for (const g2 of gond) g2.rotation.z = -wheel.spin.rotation.z;
    if (ttSpin) deck.rotation.y += dt * 0.6 * ttSpin;
    // the board's slats flip over to their new faces
    for (const S of slats) { if (S.flip > 0) { S.flip = Math.max(0, S.flip - dt * 2.2); S.sg.rotation.x = (1 - S.flip) * Math.PI * 2; if (S.flip < 0.5 && S.want) { S.mat.map = S.want; S.mat.needsUpdate = true; S.want = null; } } else if (S.rattle > 0) { S.rattle -= dt; S.sg.rotation.x = Math.sin(t * 40) * 0.12 * S.rattle; } else S.sg.rotation.x = 0; }
    // the Buzz Wall's screens shimmer
    for (const [i, sc] of screens.entries()) { const fl = buzz.flick > 0 && i % 3 === 0 ? 0.4 : 1; sc.m.color.setScalar((0.9 + 0.12 * Math.sin(t * 3 + i * 1.7)) * (0.7 + 0.9 * buzz.k * (0.4 + L.night)) * fl); } if (buzz.flick > 0) buzz.flick -= dt;
    // the pond ripples now and then
    ripples.forEach((r, i) => { const k = ((t * 0.25 + i / 3) % 1); r.scale.setScalar(1 + k * 6); r.material.opacity = (1 - k) * 0.35; });
    // the balloon's basket sways by a very small amount
    basket.rotation.z = Math.sin(t * 0.6) * 0.008; basket.rotation.x = Math.sin(t * 0.45) * 0.006; env.rotation.y = Math.sin(t * 0.2) * 0.05;
    // beams
    beams.forEach((b) => { b.material.opacity = beamK * 0.16; b.visible = beamK > 0.01; b.rotation.z = Math.sin(t * 0.5 + b.userData.i) * 0.35; b.rotation.x = 0.25 + Math.cos(t * 0.4 + b.userData.i * 1.3) * 0.15; });
    // the drones lift from the rack to the ring
    droneApi.k += (flyK - droneApi.k) * Math.min(1, dt * 1.2); drones.forEach((d, i) => { const to = droneApi.shape ? droneApi.shape(i, t) : ring(i), k = Math.min(1, Math.max(0, droneApi.k * 1.2 - i * 0.015)); d.d.position.set(d.rest[0] + (to[0] - d.rest[0]) * k, d.rest[1] + (to[1] - d.rest[1]) * k + Math.sin(t * 2 + i) * 0.06 * k, d.rest[2] + (to[2] - d.rest[2]) * k); d.light.material = G(d.c, Math.round((1.0 + 1.8 * k) * 10) / 10); });
    // Sky Tower's drones circle, the turbines turn
    beyond.skyTower.ds.forEach((d, i) => { const a = t * 0.3 + i * 1.05; d.position.set(Math.cos(a) * (9 + i), 28 + i * 3 + Math.sin(t + i) * 0.6, Math.sin(a) * (9 + i)); });
    for (const r of beyond.turbines.rotors) r.rotation.z += dt * 0.6;
    if (beyond.oddLight.visible) beyond.oddLight.material = G('#9affd8', Math.round((1.0 + 1.2 * (0.5 + 0.5 * Math.sin(t * 5))) * 10) / 10);
  };
  return me; }
