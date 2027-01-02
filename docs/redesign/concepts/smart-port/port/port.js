// The one port that every level of Smart Port uses (DIRECTION.md sections 4 and 14). It builds the land, the quay and its wall, the harbour
// and the sea with their tide, the yard and its rows, the gate and the roads, the control tower with the Port Board, the tide board and the
// digital clock, Beacon's mast, the three cranes on their one rail, the breakwater and its lighthouse, the lamps, the message tube and the far
// things, and it puts the look of a time on a kit scene. It makes no camera, no activity and no interface: each level adds those itself.
//
//   const s = portScene(hour, { half, centre })   a kit scene (stage.js newScene) with the port's light for that time; hour 6 to 21
//   portCamera(s, { eye, at, fov, near, far })     gives the scene a camera with the near and far limits that close views need; glide() works
//   const port = buildPort(s, { hour, flag, near, lorries, cloudShadows, puddles, yard })
//       hour: the time (the clock, the tide, the lamps and the halos follow it); flag: the house flag on the tower's mast and the cranes' cabs
//       near: [x, z] the part of the port the level looks at; lorries: how many lorries wait in the line on Port Road (0 to 8)
//       cloudShadows: big cloud shadows that slide across the quay (the middle of the day); puddles: wet patches on the apron (09:40)
//       yard: 'full' (the default: tidy rows), 'choked' (the opening: boxes set down anywhere) or 'empty'
//     gives: places (layout.js PLACES), cranes { A, B, C } (each with place(x) to stand at an x on the rail, cab (its cab group), letter,
//       boom(k) (0 lowered over the water, 1 raised), flag(kind), lights(k), x), tube (tube.js buildTube), board (the Port Board: set(rows)
//       with rows of figures, and the group), tideBoard (set('14:00')), setClock(h, m), setTide(y) or setTide({ hour }), setNight(k) (lamps,
//       windows and the lighthouse from 0 to 1), setFlag(kind), water (the sea's mesh), lighthouse, mast (the tower's mast, with pennants),
//       beaconMast (its platform's top, where Beacon stands), gate (barriers: lift(k)), hut (Tally's hut), turntable, pads, lamps, toys
//       (everything alive.js can make respond), yardBoxes, lorryLine, tick(t, dt), group (everything)
import { THREE, mat, box, cyl, ball, rbox, group, merge, hash, rnd, canvasTex, sign, label, pic } from './mats.js';
import { PLACES, sq, rect, QUAY_EDGE, RAIL_Z, CRANE_PLACES, BERTHS, PADS, TURNTABLE, TUBE, TUBE_Y, tideY, COURSE, HIGH, LOW, BOX, FAR } from './layout.js';
import { portLook, lightScene } from './sky.js';
import { newScene, cam } from '../../level-kit/stage.js';
import { container, stack, COLOURS, flagTex, lorry } from './boxes.js';
import { buildTube } from './tube.js';

export function portScene(hour = 7.5, o = {}) { const look = portLook(hour); const s = newScene(o.half || 40, {}); lightScene(s, look, { centre: o.centre || [0, 0, 0], half: o.half || 40 }); s.hour = hour; s.minAspect = o.minAspect || 1.6;
  s.bloom = look.night > 0.5 ? 0.62 : look.fog > 0.5 ? 0.4 : 0.5; s.ao = 0.8; return s; }
export function portCamera(s, v = {}) { Object.assign(s, { eye: v.eye || s.eye, at: v.at || s.at, fov: v.fov || s.fov || 50, still: v.still ?? true });
  s.camera = (c) => { const min = s.minAspect || 1.6, f = s.fov * Math.PI / 180; c.fov = c.aspect >= min ? s.fov : 2 * Math.atan(Math.tan(f / 2) * min / c.aspect) * 180 / Math.PI; c.near = v.near || 0.05; c.far = v.far || 3000; c.position.set(...s.eye); c.lookAt(...s.at); if (s.sky) s.sky.dome.position.copy(c.position); };
  return s; }

// ---- the sea's ripples: a tiling normal map drawn from a sum of waves -----------------------------------------------------------------
function waterNormals() { const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), img = x.createImageData(N, N), H = new Float32Array(N * N), r = rnd(7);
  const waves = []; for (let i = 0; i < 14; i++) waves.push({ kx: Math.round((r() - 0.5) * 12), ky: Math.round((r() - 0.5) * 12) || 1, a: 0.4 + r(), p: r() * 7 });
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let h = 0; for (const w of waves) h += Math.sin((w.kx * i + w.ky * j) / N * Math.PI * 2 + w.p) * w.a / Math.hypot(w.kx, w.ky); H[j * N + i] = h; }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const dx = H[j * N + (i + 1) % N] - H[j * N + (i + N - 1) % N], dy = H[((j + 1) % N) * N + i] - H[((j + N - 1) % N) * N + i]; const n = new THREE.Vector3(-dx * 6, -dy * 6, 1).normalize(); const k = (j * N + i) * 4; img.data[k] = (n.x * 0.5 + 0.5) * 255; img.data[k + 1] = (n.y * 0.5 + 0.5) * 255; img.data[k + 2] = (n.z * 0.5 + 0.5) * 255; img.data[k + 3] = 255; }
  x.putImageData(img, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
// a soft round glow, for the halos of lamps in the fog and at night
let HALO = null; const haloTex = () => HALO || (HALO = canvasTex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.18, 'rgba(255,255,255,0.55)'); g.addColorStop(0.5, 'rgba(255,255,255,0.14)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); }, { clamp: true }));
// a long soft streak, for the reflections of lamps on the water at night
let STREAK = null; const streakTex = () => STREAK || (STREAK = canvasTex(64, 256, (x) => { for (let y = 0; y < 256; y++) { const k = y / 256, a = Math.pow(1 - k, 1.4) * 0.9; const g = x.createLinearGradient(0, 0, 64, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.5, `rgba(255,255,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, y, 64, 1); if (y % 9 < 3) x.clearRect(0, y, 64, 1); } }, { clamp: true }));

// ---- the digital clock: figures in glowing segments, peach on dark glass (clocks are digital; owner, 30 Nov 2026) -----------------------
const SEG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg' };
export function drawClock(x, w, h, text, o = {}) { x.fillStyle = o.bg || '#141a26'; x.fillRect(0, 0, w, h); const on = o.on || '#ffb38a', off = 'rgba(255,179,138,0.07)', cw = w / (text.length + 0.6), dh = h * 0.72, dw = cw * 0.62, t = Math.max(3, cw * 0.13); let X = cw * 0.4;
  x.shadowColor = on; x.shadowBlur = t * 1.6; for (const ch of text) { if (ch === ':') { x.fillStyle = on; for (const y of [0.38, 0.62]) { x.beginPath(); x.arc(X + cw * 0.2, h * y, t * 0.7, 0, 7); x.fill(); } X += cw * 0.45; continue; }
    const y0 = (h - dh) / 2, segs = SEG[ch] || ''; const S = { a: [0, 0, 1, 0], b: [1, 0, 1, 0.5], c: [1, 0.5, 1, 1], d: [0, 1, 1, 1], e: [0, 0.5, 0, 1], f: [0, 0, 0, 0.5], g: [0, 0.5, 1, 0.5] };
    for (const [k, [x1, y1, x2, y2]] of Object.entries(S)) { x.strokeStyle = segs.includes(k) ? on : off; x.lineWidth = t; x.lineCap = 'round'; x.beginPath(); x.moveTo(X + x1 * dw + (x1 === x2 ? 0 : t * 0.7) * (x2 > x1 ? 1 : 0), y0 + y1 * dh + (y1 === y2 ? 0 : t * 0.7)); x.lineTo(X + x2 * dw - (x1 === x2 ? 0 : t * 0.7) * (x2 > x1 ? 1 : 0), y0 + y2 * dh - (y1 === y2 ? 0 : t * 0.7)); x.stroke(); }
    X += cw; } x.shadowBlur = 0; }
const two = (n) => String(n).padStart(2, '0');

export function buildPort(s, o = {}) {
  const hour = o.hour ?? s.hour ?? 7.5, look = s.look, root = group(s.g), stat = group(root), live = group(root); root.name = 'port';
  const toys = [], lamps = [], halos = [], windows = [], streaks = [], ticks = [], near = o.near || [0, 0];
  // ---- materials -------------------------------------------------------------------------------------------------------------------------
  const PAVE = mat('#d8d2c4', { tex: 'paving', bump: 0.9, rough: 0.82 }), CONC = mat('#c8c4ba', { tex: 'concrete', bump: 0.6, rough: 0.86 }), SQUARE = mat('#e3d6c2', { tex: 'paving', bump: 0.9, rough: 0.8 });
  const WALLD = mat('#bdb5a4', { tex: 'wall', bump: 2.2, rough: 0.8 }), WALLW = mat('#6e6a60', { tex: 'wall', bump: 2.2, rough: 0.3, env: 1.2 }), WEED = mat('#4b5a38', { tex: 'weed', bump: 2.5, rough: 0.5 });
  const COPE = mat('#e6e0d2', { tex: 'concrete', bump: 0.6, rough: 0.7 }), IRON = mat('#3a3f48', { tex: 'iron', bump: 0.3, rough: 0.45, metal: 0.5 }), RAIL = mat('#8f969e', { rough: 0.25, metal: 0.9 });
  const WHITE = mat('#f4f2ec', { clear: true, rough: 0.3 }), CORAL = mat('#ec6a52', { clear: true, rough: 0.3 }), TAR = mat('#4a4d55', { tex: 'gravel', bump: 0.4, rough: 0.9 }), GRASS = mat('#78a856', { tex: 'grass', bump: 0.8, rough: 0.95 });
  const PAINTW = mat('#f6f4ee', { rough: 0.7 }), PAINTO = mat('#ec7a2c', { rough: 0.7 }), ROCK = mat('#8d8a84', { tex: 'stone', bump: 2.0, rough: 0.85 }), RUB = mat('#25262b', { rough: 0.75 }), BRASS = mat('#c99a48', { rough: 0.26, metal: 0.92 });
  const GLASSW = new THREE.MeshStandardMaterial({ color: '#2a4060', roughness: 0.05, metalness: 0.3, emissive: '#ffd6a0', emissiveIntensity: 0 }); windows.push(GLASSW);
  // ---- the land --------------------------------------------------------------------------------------------------------------------------
  const DEEP = -9;
  // the plot, from the river to the east margin, rows 0 to 6, with its sides as dressed stone where it meets the water
  box(stat, 6, DEEP, -9, 96, -DEEP, 42, PAVE, { tile: 6 });                      // x -42..54, z -30..12
  box(stat, 0, DEEP, 15, 84, -DEEP, 6, CONC, { tile: 5 });                       // the quay, row 7: x -42..42, z 12..18
  box(stat, 6, DEEP, -330, 96, -DEEP, 600, GRASS, { tile: 8 });                  // the land to the north of the plot
  box(stat, 230, DEEP, -330, 352, -DEEP, 600, GRASS, { tile: 8 });              // and on to the north-east
  box(stat, -330, DEEP, -260, 552, -DEEP, 640, GRASS, { tile: 8 });             // the far bank of the river, to the west, down to the coast
  box(stat, -170, DEEP, 85, 232, -DEEP, 50, mat('#cdbf9c', { tex: 'gravel', bump: 0.6, rough: 0.95 }), { tile: 6 });   // its beach
  // the river bank's wall and the quay wall: dressed stone, dry above high water, wet and dark below it, with weed lower down
  const wallFace = (x0, x1, z, face = 1) => { const w = x1 - x0, cx = (x0 + x1) / 2; box(stat, cx, HIGH + 0.05, z + face * 0.06, w, -HIGH - 0.05, 0.12, WALLD, { tile: 1.6 }); box(stat, cx, LOW - 0.6, z + face * 0.08, w, HIGH - LOW + 0.65, 0.12, WALLW, { tile: 1.6 }); box(stat, cx, DEEP + 1, z + face * 0.1, w, LOW - DEEP - 1.3, 0.12, WEED, { tile: 2.4 });
    for (let x = x0 + 1; x < x1 - 0.5; x += 6) { box(stat, x + 1.5, -2.6, z + face * 0.28, 0.7, 2.2, 0.36, RUB); } };
  wallFace(-42, 42, QUAY_EDGE, 1);
  // the river's walls (west side of the plot and of the tower's corner), facing west
  { const g = group(stat, -42, 0, 0); g.rotation.y = Math.PI / 2; } box(stat, -42.06, HIGH + 0.05, -9, 0.12, -HIGH - 0.05, 54, WALLD, { tile: 1.6 }); box(stat, -42.08, LOW - 0.6, -9, 0.12, HIGH - LOW + 0.65, 54, WALLW, { tile: 1.6 });
  // the coping along the quay edge, a lip of pale stone, and bollards
  box(stat, 0, -0.02, QUAY_EDGE - 0.35, 84.2, 0.22, 0.75, COPE, { tile: 2 }); box(stat, -42 + 0.35, -0.02, -9, 0.75, 0.22, 54, COPE, { tile: 2 });
  const bollard = (p, x, z) => { const g = group(p, x, 0.2, z); cyl(g, 0, 0, 0, 0.32, 0.55, IRON, { seg: 16 }); ball(g, 0, 0.6, 0, 0.36, IRON, { sy: 0.6, seg: 16 }); g.userData.kind = 'bollard'; toys.push(g); return g; };
  for (let x = -39; x <= 39; x += 6) bollard(live, x, QUAY_EDGE - 0.9);
  // ladders down the quay wall
  for (const x of [-27, 3, 33]) { for (const sx of [-0.3, 0.3]) box(stat, x + sx, -5, QUAY_EDGE + 0.2, 0.08, 5.2, 0.08, IRON); for (let y = -4.8; y < 0; y += 0.4) box(stat, x, y, QUAY_EDGE + 0.2, 0.6, 0.05, 0.06, IRON); }
  // ---- the harbour and the sea ---------------------------------------------------------------------------------------------------------
  const wGeo = new THREE.PlaneGeometry(3200, 3200, 220, 220); wGeo.rotateX(-Math.PI / 2); { const p = wGeo.attributes.position, colr = new Float32Array(p.count * 3), c = new THREE.Color(), NEAR = new THREE.Color('#3f8f86'), MID = new THREE.Color('#1f5f86'), FARC = new THREE.Color('#2c6a9a');
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), z = p.getZ(i); const d0 = Math.hypot(x, z) / 1600, k = Math.pow(d0, 2.2) / Math.max(d0, 1e-6); x *= k; z *= k; p.setX(i, x); p.setZ(i, z);
      const dq = Math.max(0, z - QUAY_EDGE) * (x > -42 && x < 48 ? 1 : 0.5) + (x < -42 && x > -54 ? 0 : Math.max(0, Math.abs(x + 48) - 6) * 0.15), d = Math.min(1, dq / 40), far = Math.min(1, Math.hypot(x, z) / 700);
      c.copy(NEAR).lerp(MID, d).lerp(FARC, far * 0.7); const n = hash(Math.floor(x / 7), Math.floor(z / 7)); c.offsetHSL(0, 0, (n - 0.5) * 0.02); colr.set([c.r, c.g, c.b], i * 3); }
    wGeo.setAttribute('color', new THREE.BufferAttribute(colr, 3)); }
  const wn = waterNormals(); wn.repeat.set(160, 160); const wn2 = wn.clone(); wn2.repeat.set(70, 70);
  const WATER = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.07, metalness: 0.05, normalMap: wn, normalScale: new THREE.Vector2(0.32, 0.32), envMapIntensity: 1.25, clearcoat: 0.6, clearcoatRoughness: 0.12, clearcoatNormalMap: wn2, clearcoatNormalScale: new THREE.Vector2(0.4, 0.4), transparent: true, opacity: 0.96 });
  const water = new THREE.Mesh(wGeo, WATER); water.receiveShadow = true; water.name = 'sea'; root.add(water); water.userData.kind = 'sea'; toys.push(water);
  // the harbour floor, seen through the water only as a darkening (and as mud when the tide is low under the East berth)
  box(stat, 0, DEEP, 32, 140, 0.2, 30, mat('#2f4a4a', { rough: 1 }));
  const mud = group(live, BERTHS.East.x, 0, QUAY_EDGE + 2.6); box(mud, 0, LOW - 0.35, 0, 26, 0.3, 5.2, mat('#5a5040', { tex: 'earth', bump: 1.4, rough: 0.35, env: 1.2 }), { tile: 3 }); for (let i = 0; i < 26; i++) box(mud, (hash(i) - 0.5) * 24, LOW - 0.1, (hash(i, 3) - 0.5) * 4.5, 0.6 + hash(i, 5), 0.12, 0.4, WEED, { cast: false });
  // ---- the mast's pier and the tower's corner ------------------------------------------------------------------------------------------
  box(stat, -39, DEEP, 21.2, 4.6, -DEEP, 6.4, CONC, { tile: 3 }); box(stat, -39, -0.02, 24.2, 4.8, 0.22, 0.5, COPE);
  // ---- the breakwater: rock armour with a concrete top, and the lighthouse at its tip ----------------------------------------------------
  const R = rnd(31); const rocks = (x0, x1, z0, z1) => { for (let x = x0; x < x1; x += 1.6) for (let z = z0; z < z1; z += 1.6) { if (R() < 0.15) continue; const sz = 1.2 + R() * 1.4; const m = box(stat, x + R() * 0.8, -3.4 + R() * 1.2, z + R() * 0.8, sz, sz * (0.6 + R() * 0.5), sz * (0.8 + R() * 0.4), ROCK, { tile: 2 }); m.rotation.set((R() - 0.5) * 0.6, R() * 3, (R() - 0.5) * 0.6); } };
  rocks(40.5, 49.5, 12, 31); rocks(5, 49, 24.5, 31.5); box(stat, 45, -2.2, 21, 4.2, 3.0, 18, CONC, { tile: 3 }); box(stat, 27, -2.2, 28, 43, 3.0, 3.6, CONC, { tile: 3 });
  box(stat, 45, 0.78, 21, 4.4, 0.12, 18, COPE, { tile: 2 }); box(stat, 27, 0.78, 28, 43.2, 0.12, 3.8, COPE, { tile: 2 });
  const LH = group(live, 7.5, 0.9, 28); LH.name = 'lighthouse'; LH.userData.kind = 'lighthouse'; toys.push(LH);
  for (let i = 0; i < 5; i++) cyl(LH, 0, i * 1.3, 0, 1.25 - i * 0.12, 1.3, i % 2 ? CORAL : WHITE, { r2: 1.25 - (i + 1) * 0.12, seg: 24 });
  cyl(LH, 0, 6.5, 0, 0.9, 0.12, IRON, { seg: 24 }); const lhLampM = new THREE.MeshStandardMaterial({ color: '#fff4e0', emissive: '#ffe6c0', emissiveIntensity: 0.5, roughness: 0.1, transparent: true, opacity: 0.9 }); cyl(LH, 0, 6.62, 0, 0.6, 1.0, lhLampM, { seg: 20, cast: false }); cyl(LH, 0, 7.62, 0, 0.8, 0.5, CORAL, { r2: 0.1, seg: 20 });
  const lhLight = new THREE.PointLight('#ffe6c0', 0, 30, 1.6); lhLight.position.set(0, 7.1, 0); LH.add(lhLight);
  const beamG = group(LH, 0, 7.1, 0); const beamM = new THREE.MeshBasicMaterial({ color: '#fff0d0', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: true });
  // a toy (alive.js): the lighthouse winks, its lamp flashing once while its beam sweeps a little faster for a moment
  LH.wink = () => { if (LH.userData.winking) return; LH.userData.winking = true; const e0 = lhLampM.emissiveIntensity; lhLampM.emissiveIntensity = e0 + 4; const s0 = LH.userData.spin || 0, t0 = performance.now();
    const step = () => { const k = Math.min(1, (performance.now() - t0) / 900); LH.userData.spin = s0 + (1 - Math.cos(k * Math.PI)) * 0.5 * Math.PI; if (k > 0.35) lhLampM.emissiveIntensity = e0; if (k < 1) requestAnimationFrame(step); else LH.userData.winking = false; }; step(); };
  // the beam fades to nothing along its length, so that it is light and not a pipe with a lid (engagement review C, Smart Port). userData.hold, an angle, turns it to one side and keeps it there, with the second beam drawn in
  { const n = 64, a = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { const v = Math.round(255 * Math.max(0, (i / (n - 1) - 0.04) / 0.96) ** 1.7); a.set([v, v, v, 255], i * 4); } const fade = new THREE.DataTexture(a, 1, n); fade.minFilter = fade.magFilter = THREE.LinearFilter; fade.needsUpdate = true; beamM.alphaMap = fade; }   // the cone's own v runs from 1 at the lamp to 0 at the far end
  const beams = []; let holdK = 0, holdA = 0;
  for (const sd of [0, Math.PI]) { const cone = new THREE.Mesh(new THREE.ConeGeometry(4.5, 70, 24, 1, true), beamM); cone.geometry.translate(0, -35, 0);
    cone.rotation.z = Math.PI / 2; cone.rotation.y = sd; const holder = group(beamG); holder.add(cone); beams.push(holder); }
  // ---- the yard ------------------------------------------------------------------------------------------------------------------------
  // the apron and the quay are paler concrete; Roll-call Square is warm paving; the yard's lanes have white lines and orange edges
  box(stat, -3, 0, 9, 72, 0.04, 6, CONC, { tile: 5, cast: false }); box(stat, PLACES.rollCall.x, 0.01, PLACES.rollCall.z, 12, 0.04, 6, SQUARE, { tile: 3, cast: false });
  for (let c = 3; c <= 14; c++) box(stat, rect(c, 6).x0 + 3, 0.05, 12.05, 0.12, 0.02, 0.12, PAINTW, { cast: false });
  box(stat, -3, 0.05, 6.15, 72, 0.02, 0.14, PAINTW, { cast: false }); box(stat, -3, 0.05, 11.85, 72, 0.02, 0.14, PAINTO, { cast: false });
  // the crane rail along the middle of row 7: two iron rails on a sunken bed
  for (const dz of [-2.2, 2.2]) { box(stat, 0, 0.0, RAIL_Z + dz, 84, 0.05, 0.6, IRON, { cast: false }); box(stat, 0, 0.04, RAIL_Z + dz, 84, 0.08, 0.16, RAIL, { cast: false }); }
  // the six crane places, white squares on the quay
  for (const [n, p] of Object.entries(CRANE_PLACES)) for (const dz of [-2.2, 2.2]) { const sqm = box(stat, p.x, 0.045, p.z + dz + (dz < 0 ? -0.75 : 0.75), 1.1, 0.02, 1.1, PAINTW, { cast: false }); }
  // the three berth signs on the quay edge (Crane Scheduler names them; the child never needs the compass)
  for (const [n, b] of Object.entries(BERTHS)) { const t = sign(stat, `${n} berth`, b.x, 0.7, QUAY_EDGE - 0.6, 3.6, { size: 64, bg: '#2b3a55', ink: '#f6f4ee', ry: Math.PI }); t.userData.kind = 'sign'; box(stat, b.x, 0, QUAY_EDGE - 0.55, 0.1, 0.5, 0.1, IRON); }
  // the three set-down pads with big white figures, and pad 2's plug post
  const pads = {}; for (const [n, p] of Object.entries(PADS)) { box(stat, p.x, 0.02, p.z, 5.8, 0.06, 3.2, mat('#b9b4aa', { tex: 'concrete', bump: 0.6, rough: 0.6 }), { cast: false }); for (const dz of [-1.55, 1.55]) box(stat, p.x, 0.07, p.z + dz, 5.8, 0.02, 0.1, PAINTW, { cast: false });
    const t = label(n, { size: 220, ink: '#f6f4ee', weight: 900, pad: 4 }); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6 * t.userData.canvas.height / t.userData.canvas.width), new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.rotation.x = -Math.PI / 2; m.rotation.z = Math.PI; m.position.set(p.x + 2.1, 0.09, p.z); stat.add(m); pads[n] = { ...p, figure: m }; }
  const plugPost = (p, x, z, on = true) => { const g = group(p, x, 0, z); box(g, 0, 0, 0, 0.36, 1.3, 0.36, WHITE); box(g, 0, 0.9, 0.19, 0.24, 0.24, 0.04, mat('#3a3f48', { rough: 0.4 })); const lm = new THREE.MeshStandardMaterial({ color: '#d8ffe0', emissive: '#2fe07a', emissiveIntensity: on ? 2.4 : 0, roughness: 0.2 }); ball(g, 0, 1.42, 0, 0.11, lm, { cast: false });
    const cable = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.04, 6, 16, Math.PI), RUB); cable.position.set(0.0, 0.6, 0.2); g.add(cable); g.userData.kind = 'plug'; g.lamp = (k) => { lm.emissiveIntensity = 2.4 * k; }; return g; };
  pads[2].plug = plugPost(live, PADS[2].x - 2.6, PADS[2].z - 1.9);
  // the turntable of Container Sort and its five tracks that fan out to the rows
  const TT = group(live, TURNTABLE.x, 0, TURNTABLE.z); TT.name = 'turntable'; cyl(TT, 0, 0, 0, 2.9, 0.16, mat('#6f757e', { rough: 0.35, metal: 0.7, tex: 'iron', bump: 0.3 }), { seg: 40 }); cyl(TT, 0, 0.16, 0, 2.95, 0.04, BRASS, { seg: 40, cast: false }); const deck = group(TT, 0, 0.2, 0); for (const dz of [-0.7, 0.7]) box(deck, 0, 0, dz, 5.6, 0.06, 0.12, RAIL); TT.deck = deck;
  const tracks = [[PLACES.coldRow.x, PLACES.coldRow.z], [PLACES.safeBay.x, PLACES.safeBay.z], [PLACES.fastLane.x, PLACES.fastLane.z], [PLACES.shipRow.x, PLACES.shipRow.z], [PLACES.longStay.x - 6, PLACES.longStay.z + 6]];
  for (const [tx, tz] of tracks) { const a = new THREE.Vector2(TURNTABLE.x, TURNTABLE.z), b = new THREE.Vector2(tx, tz), d = b.clone().sub(a), len = Math.min(d.length(), 9), ang = Math.atan2(d.x, d.y); for (const off of [-0.7, 0.7]) { const m = box(stat, 0, 0.02, 0, 0.12, 0.06, len, RAIL, { cast: false }); m.position.set(TURNTABLE.x + Math.sin(ang) * (3.2 + len / 2) + Math.cos(ang) * off, 0.05, TURNTABLE.z + Math.cos(ang) * (3.2 + len / 2) - Math.sin(ang) * off); m.rotation.y = ang; } }
  // the rows of boxes: tidy in a full yard, set down anywhere in the choked yard of the opening
  const PAL = ['coral', 'teal', 'blue', 'green', 'white', 'rust', 'violet'], yardBoxes = [], rr = rnd(o.seed || 5), yard = o.yard || 'full';
  const putBox = (x, y, z, c, turn = 0, extra = {}) => { const b = container(live, { colour: c, at: [x, y, z], turn, lite: true, ...extra }); yardBoxes.push(b); b.userData.kind = 'box'; return b; };
  const rowOf = (R0, fill = 1, only) => { for (let x = R0.x0 + 3; x < R0.x1; x += 6) for (let z = R0.z0 + 1.6; z < R0.z1 - 1; z += 2.75) { if (rr() > fill) continue; const n = rr() < 0.55 ? 2 : 1; for (let j = 0; j < n; j++) putBox(x + (rr() - 0.5) * 0.15, j * BOX.h, z, only ? only[Math.floor(rr() * only.length)] : PAL[Math.floor(rr() * PAL.length)], rr() < 0.5 ? 0 : Math.PI); } };
  if (yard === 'full') { const LS = PLACES.longStay; for (let c = 7; c <= 10; c++) for (let r = 3; r <= 5; r++) { if (c === 8) continue;   /* the middle lane, where the tube runs and Hand-off Debugger walks, stays clear */ if (c === 9 && r === 5 && o.shed) continue; const R0 = rect(c, r); rowOf({ x0: R0.x0, x1: R0.x1, z0: R0.z0 + 0.4, z1: R0.z1 - 0.4 }, 0.92); }
    rowOf(PLACES.shipRow, 0.85); rowOf(PLACES.fastLane, 0.5); rowOf({ ...PLACES.safeBay, z0: PLACES.safeBay.z0 + 1 }, 0.4, ['white', 'rust']); }
  if (yard === 'choked') { for (let i = 0; i < 26; i++) { const x = -30 + rr() * 64, z = -14 + rr() * 22; if (Math.abs(x + 3) < 3.5 && Math.abs(z + 3) < 3.5) continue; putBox(x, 0, z, PAL[Math.floor(rr() * PAL.length)], rr() * 0.8 - 0.4); } }
  // the Cold Row: three places, each with a white plug post whose lamp glows green when a box is plugged in
  const coldPosts = []; for (let i = 0; i < 3; i++) { const x = PLACES.coldRow.x0 + 3 + i * 6; coldPosts.push(plugPost(live, x - 2.9, PLACES.coldRow.z0 + 0.6, yard === 'full')); if (yard === 'full') putBox(x, 0, PLACES.coldRow.z + 0.6, i === 1 ? 'teal' : 'white', 0, { fridge: true }); }
  // the Safe Bay's low white wall
  { const S = PLACES.safeBay; box(stat, S.x, 0, S.z0 + 0.2, S.x1 - S.x0, 1.2, 0.4, WHITE); box(stat, S.x0 + 0.2, 0, S.z, 0.4, 1.2, S.z1 - S.z0, WHITE); box(stat, S.x1 - 0.2, 0, S.z, 0.4, 1.2, S.z1 - S.z0, WHITE); box(stat, S.x, 0, S.z1 - 0.2, (S.x1 - S.x0) * 0.6, 1.2, 0.4, WHITE); }
  // ---- Tally's hut: a small cabin on stilts in the middle of the yard, with its tube station underneath -----------------------------
  const hut = group(live, PLACES.tallyHut.x + 0.8, 0, PLACES.tallyHut.z - 0.6); hut.name = "Tally's hut"; for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(hut, sx * 1.3, 0, sz * 1.1, 0.2, 2.6, 0.2, IRON);
  box(hut, 0, 2.6, 0, 3.2, 2.2, 2.8, mat('#c9b6e6', { tex: 'boards', bump: 0.8, rough: 0.7 })); box(hut, 0, 4.8, 0, 3.6, 0.18, 3.2, mat('#5f4a8a', { tex: 'sheet', bump: 0.6, rough: 0.5 }));
  for (const sd of [-1, 1]) box(hut, 0, 3.3, sd * 1.41, 2.0, 0.9, 0.02, GLASSW, { cast: false }); box(hut, -1.61, 2.6, 0, 0.02, 1.9, 0.9, mat('#5f4a8a', { rough: 0.5 })); for (let i = 0; i < 8; i++) box(hut, -1.9, i * 0.32, 0.9, 0.5, 0.06, 0.4, IRON);
  // ---- the gate: Rumble's gatehouse, two barriers, a lorry park of six bays and the gate sign ------------------------------------------
  const G = PLACES.gate; const gate = group(live, G.x, 0, G.z); gate.name = 'gate';
  box(gate, -2.2, 0, 1.2, 2.6, 2.8, 3.0, mat('#f0c8a8', { tex: 'plaster', bump: 0.4, rough: 0.8 })); box(gate, -2.2, 2.8, 1.2, 3.0, 0.2, 3.4, mat('#ec7a2c', { rough: 0.5 })); for (const sd of [-1, 1]) box(gate, -0.89, 1.2, 1.2 + sd * 0.7, 0.02, 1.0, 1.0, GLASSW, { cast: false });
  const barriers = []; for (const sz of [-1.6, 1.6]) { const b = group(gate, 0.2, 1.0, sz); box(b, 0, -1.0, 0, 0.5, 1.1, 0.5, mat('#ec7a2c', { rough: 0.5 })); const arm = group(b, 0, 0.15, 0); for (let i = 0; i < 6; i++) box(arm, 0.3 + i * 0.5, -0.06, 0, 0.5, 0.12, 0.12, i % 2 ? PAINTW : PAINTO); barriers.push(arm); arm.rotation.z = 0; }
  // the gate sign over Port Road: an arch of two white posts and a board with the port's name
  { const gs = group(stat, G.x + 0.2, 0, G.z0 - 0.5); for (const sx of [-2.8, 2.8]) box(gs, sx, 0, 0, 0.4, 5.6, 0.4, WHITE); box(gs, 0, 5.2, 0, 6.4, 1.3, 0.3, mat('#2b3a55', { rough: 0.5 })); const t = sign(gs, 'Smart Port', 0, 5.85, 0.17, 5.6, { size: 90, ink: '#f6f4ee' }); const t2 = sign(gs, 'Smart Port', 0, 5.85, -0.17, 5.6, { size: 90, ink: '#f6f4ee', ry: Math.PI }); for (const sx of [-2.4, 2.4]) { const lm = ball(gs, sx, 5.0, 0.3, 0.12, new THREE.MeshStandardMaterial({ color: '#fff0d8', emissive: '#ffcf9a', emissiveIntensity: 0.3 }), { cast: false }); lamps.push({ m: lm.material, base: 0.3, k: 3, p: lm }); } }
  // the lorry park's six bays
  { const LP = PLACES.lorryPark; for (let i = 0; i <= 6; i++) box(stat, LP.x0 + 0.5 + i * 1.8 * 1.0 + 0.0, 0.05, LP.z, 0.12, 0.02, 5.2, PAINTW, { cast: false }); }
  // ---- the roads: Port Road north to the clock tower of City Streets, and West Road along row 2 to the river bridge --------------------
  box(stat, G.x, 0.02, -220, 6, 0.04, 380, TAR, { tile: 4, cast: false }); for (let z = -30; z > -400; z -= 6) box(stat, G.x, 0.05, z, 0.18, 0.02, 2.5, PAINTW, { cast: false });
  box(stat, -26, 0.02, PLACES.westRoad.z, 56, 0.04, 6, TAR, { tile: 4, cast: false }); box(stat, -48, 0.02, PLACES.westRoad.z, 14, 0.4, 6.4, CONC); for (const sd of [-3.1, 3.1]) box(stat, -48, 0.4, PLACES.westRoad.z + sd, 14, 0.9, 0.25, WHITE); box(stat, -90, 0.02, PLACES.westRoad.z, 70, 0.04, 6, TAR, { tile: 4, cast: false });
  // the line of lorries waiting on Port Road
  const lorryLine = []; for (let i = 0; i < (o.lorries ?? 0); i++) { const l = lorry(live, { at: [G.x + 1.4, 0, G.z0 - 4 - i * 8.5], turn: Math.PI / 2, colour: ['#1f7f86', '#2c5aa8', '#4f9a3f', '#7f5ac2'][i % 4] }); lorryLine.push(l); }
  // ---- the control tower: a white tower on the corner, the glass room and its balcony, the mast, the digital clock -----------------------
  const T = PLACES.tower, TX = T.x, TZ = 12, TOWER_H = 22; const tower = group(live, TX, 0, TZ); tower.name = 'control tower';
  box(tower, 0, 0, 0, 6, 6.2, 12, mat('#f2efe8', { tex: 'plaster', bump: 0.5, rough: 0.75 }));                                 // the base, two squares deep
  box(tower, 0, 6.2, 3, 5.2, TOWER_H - 6.2, 5.2, mat('#f2efe8', { tex: 'plaster', bump: 0.5, rough: 0.75 }));                 // the shaft, over the quay corner
  for (let y = 8; y < TOWER_H - 1; y += 3.2) for (const [x, z, ry] of [[2.61, 3, Math.PI / 2], [0, 5.61, 0]]) box(tower, x, y, z, ry ? 0.02 : 1.6, 1.4, ry ? 1.6 : 0.02, GLASSW, { cast: false });
  // the balcony: a narrow ring round the glass room, which widens on the east into a terrace over the port, where the closing stands
  box(tower, 1.45, TOWER_H, 3, 10.3, 0.4, 7.4, mat('#e6e2d8', { tex: 'concrete', bump: 0.4, rough: 0.7 }));                       // the balcony floor
  box(tower, 4.6, TOWER_H - 1.2, 3, 3.6, 1.2, 7.0, mat('#f2efe8', { tex: 'plaster', bump: 0.5, rough: 0.75 }));                  // the terrace's underside
  const railM = mat('#f4f2ec', { rough: 0.4 }); for (const [x, z, w, d] of [[1.45, 3 + 3.65, 10.3, 0.08], [1.45, 3 - 3.65, 10.3, 0.08], [6.55, 3, 0.08, 7.4], [-3.65, 3, 0.08, 7.4]]) { box(tower, x, TOWER_H + 1.05, z, w, 0.08, d, railM); box(tower, x, TOWER_H + 0.5, z, w, 0.05, d, railM); }
  for (let a = -3.6; a <= 6.5; a += 0.9) for (const z of [6.65, -0.65]) box(tower, a, TOWER_H + 0.4, z, 0.06, 0.7, 0.06, railM);
  for (let a = -3.6; a <= 3.6; a += 0.9) for (const x of [6.55, -3.65]) box(tower, x, TOWER_H + 0.4, 3 + a, 0.06, 0.7, 0.06, railM);
  const glassRoom = new THREE.MeshPhysicalMaterial({ color: '#b8d4ea', roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.38, envMapIntensity: 1.4, emissive: '#ffcf9a', emissiveIntensity: 0, depthWrite: false }); windows.push(glassRoom);
  box(tower, 0, TOWER_H + 0.4, 3, 5.6, 3.4, 5.6, glassRoom, { cast: false }); for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(tower, sx * 2.75, TOWER_H + 0.4, 3 + sz * 2.75, 0.18, 3.4, 0.18, WHITE);
  // inside the glass room: a warm wooden floor, a white sill round the great windows, slim mullions and the ceiling, for a camera that stands inside
  const room = group(tower, 0, TOWER_H + 0.4, 3); room.name = 'glass room'; box(room, 0, 0.0, 0, 5.4, 0.04, 5.4, mat('#b9875a', { tex: 'planks', bump: 0.8, rough: 0.6 }), { tile: 1.2 });
  for (const [x, z, w, d] of [[2.55, 0, 0.3, 5.3], [-2.55, 0, 0.3, 5.3], [0, 2.55, 5.3, 0.3], [0, -2.55, 5.3, 0.3]]) { box(room, x, 0, z, w, 0.85, d, mat('#f4f2ec', { rough: 0.5 })); box(room, x, 3.18, z, w, 0.2, d, mat('#f4f2ec', { rough: 0.5 })); }
  for (const t of [-1.4, 0, 1.4]) for (const [x, z] of [[2.66, t], [-2.66, t], [t, 2.66], [t, -2.66]]) box(room, x, 0.85, z, 0.07, 2.4, 0.07, mat('#e9e6df', { rough: 0.4 }));
  box(room, 0, 3.36, 0, 5.4, 0.04, 5.4, mat('#e9e6df', { tex: 'plaster', rough: 0.8 })); const roomLight = new THREE.PointLight('#ffd9a8', 0, 7, 1.5); roomLight.position.set(0, 3.0, 0); room.add(roomLight); room.light = roomLight;
  box(tower, 0, TOWER_H + 3.8, 3, 6.4, 0.35, 6.4, CORAL); box(tower, 0, TOWER_H + 4.15, 3, 4.2, 0.4, 4.2, WHITE);
  // the digital clock on the shaft's east and south faces
  const clockC = document.createElement('canvas'); clockC.width = 512; clockC.height = 200; const clockT = new THREE.CanvasTexture(clockC); clockT.colorSpace = THREE.SRGBColorSpace;
  const clockM = new THREE.MeshBasicMaterial({ map: clockT, color: new THREE.Color(1.3, 1.3, 1.3), toneMapped: false });
  for (const [x, z, ry] of [[2.68, 3, Math.PI / 2], [0, 5.68, 0]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.33), clockM); m.position.set(x, TOWER_H - 2.0, z); m.rotation.y = ry; tower.add(m); box(tower, ry ? 2.62 : 0, TOWER_H - 2.8, ry ? 3 : 5.62, ry ? 0.1 : 3.8, 1.6, ry ? 3.8 : 0.1, mat('#2b3a55', { rough: 0.4 })); }
  let clockText = ''; const setClock = (h, m = 0) => { const t = `${two(h)}:${two(m)}`; if (t === clockText) return; clockText = t; drawClock(clockC.getContext('2d'), 512, 200, t); clockT.needsUpdate = true; };
  // the mast on the roof, the house flag, and a short string of signal pennants (scenery that counts nothing)
  // the mast stands at the terrace's south-east corner, so that it rises at the right of the closing's picture and is seen from the square
  const mast = group(tower, 6.15, TOWER_H + 0.4, 6.25); cyl(mast, 0, 0, 0, 0.1, 6.5, WHITE); cyl(mast, 0, 0, 0, 0.22, 0.3, WHITE); box(mast, 0, 4.6, 0, 0.08, 0.08, 2.6, WHITE); ball(mast, 0, 6.55, 0, 0.14, BRASS);
  const flagMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.4, 16, 4), new THREE.MeshStandardMaterial({ map: flagTex(o.flag || 'stripes'), side: THREE.DoubleSide, roughness: 0.8 })); flagMesh.position.set(1.1, 5.7, 0); flagMesh.castShadow = true; mast.add(flagMesh); flagMesh.visible = !!o.flag; flagMesh.userData.kind = 'flag'; toys.push(flagMesh);
  const flagBase = flagMesh.geometry.attributes.position.array.slice();
  const PEN = ['#ec6a52', '#f4f2ec', '#1f9a96', '#2c5aa8', '#ec7a2c', '#7f5ac2', '#f4f2ec', '#4f9a3f'], pennants = group(tower); pennants.name = 'pennants'; pennants.userData.kind = 'pennants'; toys.push(pennants);
  // the string runs from the mast's yard down to the balcony rail's south-east corner
  { const a = new THREE.Vector3(6.15, TOWER_H + 5.0, 5.0), b = new THREE.Vector3(6.5, TOWER_H + 1.15, -0.6); for (let i = 0; i < PEN.length; i++) { const k = (i + 0.5) / PEN.length, p = a.clone().lerp(b, k); p.y -= Math.sin(k * Math.PI) * 0.6; const tri = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, -0.35), new THREE.Vector3(0, 0, 0.35), new THREE.Vector3(0, -0.9, 0)]), new THREE.MeshStandardMaterial({ color: PEN[i], side: THREE.DoubleSide, roughness: 0.8 })); tri.geometry.computeVertexNormals(); tri.position.copy(p); pennants.add(tri); }
    const line = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, a.distanceTo(b), 4), railM); line.position.copy(a.clone().add(b).multiplyScalar(0.5)); line.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); pennants.add(line); }
  // the roller door on the base's north face, which the four new agents come out of in the opening
  const door = group(tower, 0, 0, -6.02); box(door, 0, 0, 0, 3.6, 3.6, 0.06, mat('#c6ccd2', { tex: 'sheet', bump: 0.8, rough: 0.5, metal: 0.3 })); box(door, 0, 3.6, 0, 4.0, 0.3, 0.3, mat('#2b3a55', { rough: 0.5 })); tower.door = door;
  // ---- the Port Board on the base's landward (east) wall, facing Roll-call Square: a great board of flaps -----------------------------------
  const BW = 10.6, BH = 4.4, boardC = document.createElement('canvas'); boardC.width = 1060; boardC.height = 440; const boardT = new THREE.CanvasTexture(boardC); boardT.colorSpace = THREE.SRGBColorSpace; boardT.anisotropy = 8;
  const boardM = new THREE.MeshStandardMaterial({ map: boardT, roughness: 0.35, metalness: 0.2, emissive: '#ffffff', emissiveMap: boardT, emissiveIntensity: 0.05 });
  const boardG = group(tower, 3.02, 0.9, 0); box(boardG, 0, -0.2, 0, 0.3, BH + 0.4, BW + 0.4, mat('#1c2230', { rough: 0.4, metal: 0.4 })); const boardMesh = new THREE.Mesh(new THREE.PlaneGeometry(BW, BH), boardM); boardMesh.position.set(0.16, BH / 2, 0); boardMesh.rotation.y = Math.PI / 2; boardG.add(boardMesh);
  const drawBoard = (rows = []) => { const x = boardC.getContext('2d'), W = boardC.width, H = boardC.height; x.fillStyle = '#121722'; x.fillRect(0, 0, W, H); const cols = 26, rowsN = 7, cw = W / cols, ch = H / rowsN;
    for (let r = 0; r < rowsN; r++) for (let c = 0; c < cols; c++) { const X = c * cw + 2, Y = r * ch + 3, g = x.createLinearGradient(0, Y, 0, Y + ch - 6); g.addColorStop(0, '#2a3142'); g.addColorStop(0.49, '#222838'); g.addColorStop(0.51, '#161b26'); g.addColorStop(1, '#1d2230'); x.fillStyle = g; x.fillRect(X, Y, cw - 4, ch - 6); x.fillStyle = '#0c0f16'; x.fillRect(X, Y + (ch - 6) / 2 - 1, cw - 4, 2);
      const ch2 = (rows[r] || '')[c]; if (ch2 && ch2 !== ' ') { x.fillStyle = '#f2efe6'; x.font = `800 ${Math.round(ch * 0.62)}px Bricolage Grotesque, Arial, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ch2, X + (cw - 4) / 2, Y + (ch - 6) / 2 + 2); } }
    boardT.needsUpdate = true; };
  drawBoard(o.board || []); const board = { group: boardG, mesh: boardMesh, set: drawBoard }; boardG.userData.kind = 'board';
  // the tide board on a stand beside it: a blue panel with a wave and the time of the next low water in figures
  const tideC = document.createElement('canvas'); tideC.width = 360; tideC.height = 240; const tideT = new THREE.CanvasTexture(tideC); tideT.colorSpace = THREE.SRGBColorSpace;
  const drawTide = (time = '14:00') => { const x = tideC.getContext('2d'); x.fillStyle = '#244a7a'; x.fillRect(0, 0, 360, 240); x.strokeStyle = '#cfe6ff'; x.lineWidth = 8; x.beginPath(); for (let i = 0; i <= 360; i += 6) x.lineTo(i, 70 + Math.sin(i / 360 * Math.PI * 4) * 16); x.stroke();
    x.fillStyle = '#f6f4ee'; x.font = '800 38px Bricolage Grotesque, Arial, sans-serif'; x.textAlign = 'center'; x.fillText('Low water', 180, 140); x.font = '900 62px Bricolage Grotesque, Arial, sans-serif'; x.fillText(time, 180, 208); tideT.needsUpdate = true; };
  drawTide(o.lowWater || '14:00'); const tideG = group(live, TX + 3.9, 0, TZ - 5.0); tideG.rotation.y = Math.PI / 2; for (const sx of [-0.8, 0.8]) box(tideG, sx, 0, 0, 0.12, 2.4, 0.12, IRON); const tideMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.2), new THREE.MeshStandardMaterial({ map: tideT, roughness: 0.6 })); tideMesh.position.set(0, 2.0, 0.08); tideG.add(tideMesh); box(tideG, 0, 1.36, 0, 1.9, 1.28, 0.1, mat('#1c2230', { rough: 0.5 })); tideG.userData.kind = 'tide board';
  // ---- Beacon's signal mast on its short pier at the harbour mouth ------------------------------------------------------------------------
  const BM = group(live, -39, 0, 21.5); BM.name = "Beacon's mast"; for (const sx of [-1, 1]) for (const sz of [-1, 1]) box(BM, sx * 0.9, 0, sz * 0.9, 0.16, 6.2, 0.16, WHITE);
  for (let y = 0.8; y < 6; y += 1.4) for (const [x, z, w, d] of [[0, 0.9, 1.9, 0.08], [0, -0.9, 1.9, 0.08], [0.9, 0, 0.08, 1.9], [-0.9, 0, 0.08, 1.9]]) box(BM, x, y, z, w, 0.08, d, mat('#1fa39a', { rough: 0.4 }));
  box(BM, 0, 6.2, 0, 2.8, 0.2, 2.8, mat('#e6e2d8', { tex: 'concrete', rough: 0.6 })); for (const [x, z, w, d] of [[0, 1.4, 2.8, 0.06], [0, -1.4, 2.8, 0.06], [1.4, 0, 0.06, 2.8], [-1.4, 0, 0.06, 2.8]]) box(BM, x, 7.1, z, w, 0.06, d, railM);
  for (let i = 0; i < 10; i++) box(BM, -0.4, 0.3 + i * 0.6, -0.96, 0.6, 0.05, 0.05, IRON); const beaconTop = new THREE.Vector3(-39, 6.4, 21.5);
  // ---- the cranes A, B and C on their one rail: white with coral-red legs, a glass cab and a big letter on the cab and on a leg ---------------
  const cranes = {}; const letterTex = (L) => label(L, { size: 200, ink: '#2b3a55', weight: 900, pad: 6, bg: '#f6f4ee' });
  const CRANE_H = 17, BOOM_OUT = 26, BACK = 10;
  const makeCrane = (L, x) => { const g = group(live, x, 0, RAIL_Z); g.name = `crane ${L}`; g.userData.kind = 'crane';
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { box(g, sx * 3.2, 0.3, sz * 2.2, 0.7, CRANE_H - 0.3, 0.7, CORAL, { tile: 2 }); box(g, sx * 3.2, 0, sz * 2.2, 1.6, 0.6, 0.9, IRON); for (const w of [-0.45, 0.45]) cyl(g, sx * 3.2 + w, 0.22, sz * 2.2, 0.22, 0.95, RUB, { rx: Math.PI / 2, seg: 12 }); }
    for (const sz of [-1, 1]) { box(g, 0, 3.2, sz * 2.2, 7.1, 0.5, 0.5, CORAL); box(g, 0, CRANE_H - 0.2, sz * 2.2, 7.1, 0.9, 0.9, WHITE); }
    for (const sx of [-1, 1]) { const br = box(g, sx * 3.2, CRANE_H * 0.5, 0, 0.3, 0.3, 4.9, CORAL); br.rotation.x = 0.7; }
    // the boom out over the water and the back-reach over the land, on a white girder
    const boomG = group(g, 0, CRANE_H + 0.7, 0); box(boomG, 0, 0, -BACK / 2 + BOOM_OUT / 2, 2.4, 1.3, BOOM_OUT + BACK, WHITE, { tile: 3 }); for (let z = -BACK + 2; z < BOOM_OUT; z += 2.6) box(boomG, 0, -0.1, z, 2.5, 0.15, 0.2, mat('#d9d6ce', { rough: 0.5 }), { cast: false });
    box(boomG, 0, 0.2, -BACK + 1.6, 3.4, 2.4, 3.2, mat('#d9d6ce', { tex: 'sheet', bump: 0.5, rough: 0.5 }));                         // the machinery house
    const apex = group(g, 0, CRANE_H + 2.0, 0); for (const sx of [-1, 1]) { const a = box(apex, sx * 0.9, 0, 0, 0.35, 6.2, 0.35, WHITE); a.rotation.z = -sx * 0.12; }
    for (const [z, len] of [[BOOM_OUT * 0.55, BOOM_OUT * 0.62], [-BACK * 0.6, BACK * 0.75]]) for (const sx of [-0.5, 0.5]) { const a = new THREE.Vector3(sx, CRANE_H + 8.0, 0), b = new THREE.Vector3(sx, CRANE_H + 1.4, z); const m = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, a.distanceTo(b), 6), mat('#2a2d33', { rough: 0.4, metal: 0.6 })); m.position.copy(a.clone().add(b).multiplyScalar(0.5)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); m.castShadow = true; g.add(m); }
    // the cab hangs under the boom just out over the quay edge; its letter is large on the cab's sides and on the seaward west leg
    const cab = group(g, 0, CRANE_H - 1.0, 4.2); box(cab, 0, -1.6, 0, 2.2, 1.9, 2.0, WHITE); box(cab, 0, -1.2, 1.01, 1.9, 1.2, 0.02, GLASSW, { cast: false }); for (const sd of [-1, 1]) box(cab, sd * 1.11, -1.2, 0.3, 0.02, 1.1, 1.2, GLASSW, { cast: false }); box(cab, 0, -1.72, 0, 2.3, 0.14, 2.1, CORAL);
    for (const sd of [-1, 1]) { const lm = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), new THREE.MeshStandardMaterial({ map: letterTex(L), roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 })); lm.position.set(sd * 1.115, -0.65, -0.5); lm.rotation.y = sd * Math.PI / 2; cab.add(lm); }
    { const lm = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.3), new THREE.MeshStandardMaterial({ map: letterTex(L), roughness: 0.6 })); lm.position.set(-3.2, 9.0, -2.2 - 0.36); lm.rotation.y = Math.PI; g.add(lm); const lm2 = lm.clone(); lm2.position.set(-3.2, 9.0, 2.2 + 0.36); lm2.rotation.y = 0; g.add(lm2); }
    const cabFlag = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.48), new THREE.MeshStandardMaterial({ map: flagTex(o.flag || 'stripes'), roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 })); cabFlag.position.set(0, -2.2, 1.02); cab.add(cabFlag); cabFlag.visible = !!o.flag;
    // the hoist: a spreader on four wires, which can run out along the boom and down
    const trolley = group(boomG, 0, -0.7, 8); box(trolley, 0, -0.3, 0, 2.0, 0.6, 1.6, mat('#d9d6ce', { rough: 0.5 })); const wires = group(trolley, 0, -0.6, 0); const spreader = group(trolley, 0, -6, 0); box(spreader, 0, 0, 0, 2.6, 0.3, 5.8, mat('#3a3f48', { rough: 0.5, metal: 0.4 })); box(spreader, 0, 0.3, 0, 1.0, 0.4, 1.0, CORAL);
    for (const [sx, sz] of [[-0.6, -0.5], [0.6, -0.5], [-0.6, 0.5], [0.6, 0.5]]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 4), mat('#2a2d33', { rough: 0.4, metal: 0.6 })); w.position.set(sx, 0, sz); wires.add(w); }
    const setHoist = (out = 8, drop = 6) => { trolley.position.z = out; spreader.position.y = -drop; wires.children.forEach((w) => { w.scale.y = drop - 0.3; w.position.y = -(drop - 0.3) / 2; }); };
    setHoist(8, 6);
    // little lamps along the boom and the legs, for the night (the closing: "the cranes outlined in small lamps")
    const LM = new THREE.MeshStandardMaterial({ color: '#fff4e4', emissive: '#ffd6a8', emissiveIntensity: 0 }); for (let z = -BACK + 1; z < BOOM_OUT; z += 2.2) ball(boomG, 1.25, 0.66, z, 0.1, LM, { cast: false }); for (const sx of [-1, 1]) for (let y = 2; y < CRANE_H; y += 2.5) ball(g, sx * 3.56, y, 2.2, 0.1, LM, { cast: false }); lamps.push({ m: LM, base: 0, k: 2.6 });
    const flood = new THREE.SpotLight('#ffe8cc', 0, 40, 0.75, 0.6, 1.2); flood.position.set(0, CRANE_H - 0.5, 6); const ft = new THREE.Object3D(); ft.position.set(0, 0, 10); g.add(ft); flood.target = ft; g.add(flood);
    const crane = { group: g, letter: L, cab, cabFlag, boom: boomG, trolley, spreader, setHoist, x, flood, lampMat: LM,
      place(nx) { this.x = nx; g.position.x = nx; return this; }, flag(k) { cabFlag.visible = !!k; if (k) { cabFlag.material.map = flagTex(k); cabFlag.material.needsUpdate = true; } return this; }, lights(k) { LM.emissiveIntensity = 2.6 * k; flood.intensity = 160 * k; return this; },
      nod() { g.userData.nod = 1; } };
    g.crane = crane; toys.push(g); return crane; };
  const startAt = o.cranes || { A: CRANE_PLACES.W2.x, B: CRANE_PLACES.M1.x, C: CRANE_PLACES.E2.x };
  for (const L of ['A', 'B', 'C']) cranes[L] = makeCrane(L, startAt[L]);
  // ---- lamps: quay lamp posts with warm heads, four tall floodlight masts in the yard, and halos for the fog and the night ------------------
  const lampPost = (x, z, h = 6.0, ry = 0) => { const g = group(stat, x, 0, z); cyl(g, 0, 0, 0, 0.12, h, IRON, { seg: 10 }); box(g, 0, h - 0.1, 0.5, 0.12, 0.12, 1.1, IRON); const head = group(live, x, h - 0.35, z + 1.0); box(head, 0, 0, 0, 0.5, 0.2, 0.5, IRON);
    const lm = new THREE.MeshStandardMaterial({ color: '#fff4e4', emissive: '#ffcf96', emissiveIntensity: 0 }); box(head, 0, -0.06, 0, 0.4, 0.06, 0.4, lm, { cast: false }); const pl = new THREE.PointLight('#ffcf96', 0, 18, 1.6); pl.position.set(0, -0.4, 0); head.add(pl);
    lamps.push({ m: lm, base: 0, k: 3.2, light: pl, power: 7, p: head }); head.userData.kind = 'lamp';
    // a toy (alive.js): the lamp glows brighter for a moment and settles back to what the time of day gives it
    head.glow = () => { if (head.userData.glowing) return; head.userData.glowing = true; const e0 = lm.emissiveIntensity, i0 = pl.intensity; lm.emissiveIntensity = e0 + 2.5; pl.intensity = i0 + 4; setTimeout(() => { lm.emissiveIntensity = e0; pl.intensity = i0; head.userData.glowing = false; }, 600); }; toys.push(head); halo(head, 0, -0.2, 0, 3.0, '#ffd2a0'); streak(x, z + 1.0, '#ffcf96'); return head; };
  const halo = (p, x, y, z, size, colour) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex(), color: colour, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); sp.position.set(x, y, z); sp.scale.setScalar(size); sp.renderOrder = 8; p.add(sp); halos.push({ sp, size }); return sp; };
  // a streak lies on the water from below a lamp towards the eye; its group turns each frame so that its long side points at the camera
  const streak = (x, z, colour, len = 16, w = 1.4) => { if (z < QUAY_EDGE - 2.2) return; const g = group(live, x, 0, Math.max(z, QUAY_EDGE + 0.3)); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, len), new THREE.MeshBasicMaterial({ map: streakTex(), color: colour, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: true })); m.rotation.x = -Math.PI / 2; m.position.z = len / 2; m.renderOrder = 4; g.add(m); streaks.push({ m, g, x, z }); return m; };
  for (let x = -36; x <= 36; x += 12) lampPost(x, QUAY_EDGE - 1.6 - 1.0, 6.0);
  for (const [x, z] of [[-15, -14], [15, -14], [-15, 5.5], [21, 5.5], [-27, -2]]) lampPost(x, z, 6.0);
  const floodMast = (x, z) => { const g = group(stat, x, 0, z); cyl(g, 0, 0, 0, 0.3, 20, WHITE, { r2: 0.18, seg: 12 }); box(g, 0, 20, 0, 3.2, 0.3, 0.6, IRON); const head = group(live, x, 19.6, z); const lm = new THREE.MeshStandardMaterial({ color: '#fffaf0', emissive: '#fff0d8', emissiveIntensity: 0 }); for (let i = -1; i <= 1; i++) box(head, i * 1.0, 0, 0, 0.8, 0.5, 0.5, lm, { cast: false });
    const sl = new THREE.SpotLight('#fff0dc', 0, 80, 1.0, 0.7, 1.1); sl.position.set(0, 0, 0); const tg = new THREE.Object3D(); tg.position.set(0, -20, 8); head.add(tg); sl.target = tg; head.add(sl); lamps.push({ m: lm, base: 0, k: 3.0, light: sl, power: 240, p: head }); halo(head, 0, 0, 0, 5, '#fff0dc'); return head; };
  for (const [x, z] of [[-33, -6], [-6, -26], [33, -6], [27, 10.5]]) floodMast(x, z);
  // warm windows in the gatehouse, the hut and the tower are in "windows"; the Cold Row's plug lamps are green and never change with the night
  // ---- the River Steps and the hospital of Rescue Crew across the water --------------------------------------------------------------------
  { const RS = PLACES.riverSteps; for (let i = 0; i < 8; i++) box(stat, -42.6 - i * 0.55, -i * 0.45 - 0.2, RS.z, 0.6, 0.25, 5.2, COPE); for (const z of [RS.z0 + 0.3, RS.z1 - 0.3]) bollard(live, -41.4, z); }
  const hosp = group(live, FAR.hospital[0], 0, FAR.hospital[1]); hosp.name = 'hospital'; box(hosp, 0, 0, 0, 10, 6, 12, mat('#f4f4f2', { tex: 'plaster', bump: 0.3, rough: 0.7 })); box(hosp, 0, 6, 0, 10.6, 0.4, 12.6, mat('#2f6fd0', { rough: 0.5 }));
  const hospWin = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const wm = new THREE.MeshStandardMaterial({ color: '#2a4060', roughness: 0.1, emissive: '#ffe0b0', emissiveIntensity: 0 }); box(hosp, 5.01, 1.2 + j * 2.4, -4.2 + i * 2.8, 0.02, 1.2, 1.4, wm, { cast: false }); hospWin.push(wm); }
  { const t = canvasTex(128, 128, (x) => { x.fillStyle = '#f4f4f2'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#2f6fd0'; x.fillRect(48, 16, 32, 96); x.fillRect(16, 48, 96, 32); }, { clamp: true }); const m = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 })); m.position.set(5.02, 4.6, 0); m.rotation.y = Math.PI / 2; hosp.add(m); }
  for (let i = 0; i < 6; i++) box(hosp, 6.5 + i * 0.5, -i * 0.4, 6, 0.6, 0.3, 3, COPE);
  // ---- far things: the clock tower of City Streets on the skyline, the woods of the nature reserve, the rocket, far ships ------------------
  { const [fx, fz] = FAR.clockTower; const ct = group(stat, fx, 0, fz); box(ct, 0, 0, 0, 7, 34, 7, mat('#d9c2a4', { tex: 'stone', bump: 0.8, rough: 0.8 })); box(ct, 0, 34, 0, 8, 6, 8, mat('#c9b294', { rough: 0.8 })); box(ct, 0, 40, 0, 5, 6, 5, mat('#6a8aa8', { rough: 0.5 }));
    const cc = document.createElement('canvas'); cc.width = 256; cc.height = 100; drawClock(cc.getContext('2d'), 256, 100, '06:00'); const ctT = new THREE.CanvasTexture(cc); ctT.colorSpace = THREE.SRGBColorSpace; const cm = new THREE.Mesh(new THREE.PlaneGeometry(6, 2.4), new THREE.MeshBasicMaterial({ map: ctT, toneMapped: false })); cm.position.set(0, 36.5, 4.05); ct.add(cm); ct.userData.clock = { c: cc, t: ctT };
    for (let i = 0; i < 18; i++) { const bx = fx - 60 + hash(i) * 120, bz = fz + 20 + hash(i, 2) * 40, bh = 6 + hash(i, 3) * 16; box(stat, bx, 0, bz, 6 + hash(i, 4) * 6, bh, 6 + hash(i, 5) * 6, mat(['#e8d8c0', '#d9c8b4', '#c8d4dc', '#f0e2d0'][i % 4], { rough: 0.8 })); } }
  { const [wx, wz] = FAR.woods, LEAF = mat('#4f8a3a', { tex: 'leaves', bump: 1.2, rough: 0.9 }), LEAF2 = mat('#3f7a33', { tex: 'leaves', bump: 1.2, rough: 0.9 }); const w = rnd(9); for (let i = 0; i < 150; i++) { const x = wx + (w() - 0.5) * 220, z = wz + (w() - 0.5) * 160 - 40; if (x > -55 && z > -40) continue; const h = 6 + w() * 8; cyl(stat, x, 0, z, 0.4, h * 0.4, mat('#6a4a30', { rough: 0.9 })); ball(stat, x, h * 0.55, z, h * 0.38, w() < 0.5 ? LEAF : LEAF2, { sy: 1.3, seg: 8, seg2: 6 }); } }
  { const [rx, rz] = FAR.rocket; const rk = group(stat, rx, 0, rz); cyl(rk, 0, 0, 0, 3.2, 52, mat('#f4f4f2', { rough: 0.4 }), { seg: 20 }); cyl(rk, 0, 52, 0, 3.2, 12, mat('#f4f4f2', { rough: 0.4 }), { r2: 0.2, seg: 20 }); box(rk, 9, 0, 0, 3, 58, 3, mat('#b9c2c9', { rough: 0.5, metal: 0.5 })); }
  for (const [x, z, s] of [[260, 420, 1], [-120, 520, 0.8], [520, 220, 0.9]]) { const fs = group(stat, x, -0.6, z); box(fs, 0, 0, 0, 22 * s, 2.6 * s, 5 * s, mat('#3f4a5a', { rough: 0.6 })); box(fs, -7 * s, 2.6 * s, 0, 4 * s, 3.6 * s, 4 * s, WHITE); for (let i = 0; i < 4; i++) box(fs, i * 3.2 * s, 2.6 * s, 0, 3 * s, 2.2 * s, 4.4 * s, mat(['#ec6a52', '#1f9a96', '#2c5aa8', '#d9733a'][i], { rough: 0.6 })); }
  // ---- the message tube --------------------------------------------------------------------------------------------------------------------
  const tube = buildTube(live, {});
  // ---- puddles on the apron, from the night (09:40), which mirror the sky -------------------------------------------------------------------
  if (o.puddles) { const PM = new THREE.MeshPhysicalMaterial({ color: '#7a8796', roughness: 0.03, metalness: 0.0, envMapIntensity: 1.6, clearcoat: 1, transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -4 }); const pr = rnd(13);
    for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 24), PM); m.rotation.x = -Math.PI / 2; m.scale.set(0.8 + pr() * 2.4, 0.5 + pr() * 1.2, 1); m.position.set(-34 + pr() * 66, 0.07, 6.8 + pr() * 4.6); m.receiveShadow = true; m.userData.kind = 'puddle'; live.add(m); toys.push(m); } }
  // ---- cloud shadows: big soft shapes high above, seen only as their shadows sliding across the quay (the middle of the day) -------------
  const shadowsG = group(live, 0, 0, 0); if (o.cloudShadows) { const SH = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); const cr = rnd(17); for (let i = 0; i < 7; i++) { const g = group(shadowsG, -80 + cr() * 160, 55, -40 + cr() * 90); for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(10 + cr() * 14, 2, 8 + cr() * 10), SH); m.position.set((k - 1.5) * 8, 0, (cr() - 0.5) * 6); m.castShadow = true; g.add(m); } } }
  // ---- what changes with the time --------------------------------------------------------------------------------------------------------
  let tide = tideY(hour); const setTide = (v) => { tide = typeof v === 'number' ? v : tideY(v.hour); water.position.y = tide; return tide; }; setTide(tide);
  let night = 0; const setNight = (k) => { night = k; for (const l of lamps) { l.m.emissiveIntensity = l.base + l.k * k; if (l.light) l.light.intensity = (l.power || 20) * k; } for (const w of windows) w.emissiveIntensity = 1.4 * k; hospWin.forEach((w, i) => { w.emissiveIntensity = (i === 2 ? 2 : 1.4 * k); });
    for (const c of Object.values(cranes)) c.lights(k); lhLampM.emissiveIntensity = 0.5 + 3 * k; lhLight.intensity = 40 * k; beamM.opacity = 0.12 * k; };
  const fogK = look.fog; const lampsOn = Math.max(look.night, fogK * 0.6);
  setNight(lampsOn);
  for (const h of halos) h.sp.material.opacity = Math.min(0.85, fogK * 0.7 + look.night * 0.45);
  for (const st of streaks) st.m.material.opacity = look.night * 0.8;
  const h0 = Math.floor(hour), m0 = Math.round((hour - h0) * 60); setClock(h0 + Math.floor(m0 / 60), m0 % 60);
  // the house flag on the mast and the cranes' cabs
  const setFlag = (k) => { flagMesh.visible = !!k; if (k) { flagMesh.material.map = flagTex(k); flagMesh.material.needsUpdate = true; } for (const c of Object.values(cranes)) c.flag(k); return k; };
  merge(stat, { name: 'port' });
  const gateApi = { group: gate, barriers, lift: (k) => barriers.forEach((a) => { a.rotation.z = k * 1.45; }) };
  const wind = o.wind ?? (look.fog > 0.5 ? 0.15 : look.night > 0.5 ? 0.9 : 0.5);
  const tick = (t, dt = 0.016) => { wn.offset.set(t * 0.004, t * 0.0025); wn2.offset.set(-t * 0.003, t * 0.004);
    const fp = flagMesh.geometry.attributes.position; for (let i = 0; i < fp.count; i++) { const X = flagBase[i * 3] + 1.05; fp.setZ(i, Math.sin(t * (3 + wind * 5) + X * 3) * 0.12 * X * (0.4 + wind)); } fp.needsUpdate = true;
    pennants.children.forEach((p, i) => { if (p.geometry.type === 'BufferGeometry') p.rotation.x = Math.sin(t * (2 + wind * 6) + i) * 0.35 * wind; });
    if (LH.userData.hold === undefined) beamG.rotation.y = t * 0.5 + (LH.userData.spin || 0); else { const full = Math.PI * 2; if (!holdK) holdA = ((beamG.rotation.y - LH.userData.hold) % full + full) % full - full; holdK = Math.min(1, holdK + dt / 1.2); beamG.rotation.y = LH.userData.hold + holdA * (1 - holdK) ** 2; beams[1].scale.setScalar(Math.max(0.001, 1 - holdK)); }
    tube.tick(t, dt);
    if (o.cloudShadows) shadowsG.children.forEach((g) => { g.position.x += dt * 1.6; if (g.position.x > 90) g.position.x = -90; });
    for (const c of Object.values(cranes)) { const g = c.group; if (g.userData.nod) { g.userData.nod = Math.max(0, g.userData.nod - dt * 1.2); c.boom.rotation.x = -Math.sin((1 - g.userData.nod) * Math.PI) * 0.06; } }
    // the reflections of lamps on the water lie along the line from the lamp to the eye
    if (streaks.length && look.night > 0.1) for (const st of streaks) { st.g.position.y = tide + 0.05; st.g.rotation.y = Math.atan2(cam.position.x - st.g.position.x, cam.position.z - st.g.position.z); }
    for (const f of ticks) f(t, dt); };
  return { group: root, places: PLACES, cranes, tube, board, tideBoard: { group: tideG, set: drawTide }, setClock, setTide, setNight, setFlag, water, lighthouse: LH, mast, flag: flagMesh, beaconMast: BM, beaconTop, gate: gateApi, hut, turntable: TT, pads, coldPosts, lamps, toys, yardBoxes, lorryLine, tower, hospital: hosp, mud, tick, ticks,
    room, addStreak: (x, z, colour, len, w) => { const m = streak(x, z, colour, len, w); if (m) m.material.opacity = look.night * 0.8; return m; }, addHalo: (p, x, y, z, size, colour) => { const sp = halo(p, x, y, z, size, colour); sp.material.opacity = Math.min(1, look.fog * 0.9 + look.night * 0.65); return sp; },
    tide: () => tide, look };
}
