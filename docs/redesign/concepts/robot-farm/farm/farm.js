// The one farm that every level of Robot Farm uses (DIRECTION.md sections 4 and 13). It builds the land, the buildings, the fields, the
// orchard, the animals' places and the far horizon for a season, and puts the look of a time of day on a kit scene. It makes no camera, no
// activity and no interface: each level adds those itself.
//
//   const s = farmScene(time)                     a kit scene (stage.js newScene) with the farm's light for that time; time 6.5 to 20
//   const farm = buildFarm(s, { season, time, emblem, near })
//       season 'summer' or 'autumn'; emblem: the team's badge on the barn's flag ('apple', 'bee', 'raindrop', 'leaf' or null)
//       near: [x, z] the part of the farm the level looks at; the fine detail (grass tufts, pebbles) is laid most thickly round it
//     gives: places (every landmark of layout.js in world units, with x, z and y), spots (named standing points: see SPOTS below), ground(x, z),
//       setClock(h, m) (the barn's digital clock), setNight(k) (windows, lanterns and lamps light from 0 to 1), setMist(k), flag (its group),
//       lanterns (the strings of lanterns), doors (the barn's two doors, which can swing), board (the barn's notice board), pump (the wind pump's
//       wheel), vane (the weathervane), trees (the orchard's trees, each with apples), oak, scarecrow, puddles, toys (everything alive.js can make
//       respond), tick(t, dt), and group (everything)
//   farmCamera(s, { eye, at, fov, near, far })    gives the scene a camera with the near and far limits that close views need; glide() still works
import { THREE, mat, box, cyl, ball, rbox, group, merge, hash, rnd, canvasTex, sign, label, pic } from './mats.js';
import { PLACES, groundAt, toWorld, BEDS, TERRACE, STREAM, FAR, WEED_PATCH, OAK } from './layout.js';
import { farmLook, lightScene } from './sky.js';
import { newScene, cam, QS } from '../../level-kit/stage.js';
import { plant, pumpkin, apple } from './produce.js';
import { emblemTex } from './robots.js';

export function farmScene(time = 10, o = {}) { const look = farmLook(time); const s = newScene(o.half || 30, {}); lightScene(s, look, { centre: o.centre || [0, 0, 0], half: o.half || 30 }); s.time = time; s.minAspect = o.minAspect || 1.6; return s; }
export function farmCamera(s, v = {}) { Object.assign(s, { eye: v.eye || s.eye, at: v.at || s.at, fov: v.fov || s.fov || 50, still: v.still ?? true });
  s.camera = (c) => { const min = s.minAspect || 1.6, f = s.fov * Math.PI / 180; c.fov = c.aspect >= min ? s.fov : 2 * Math.atan(Math.tan(f / 2) * min / c.aspect) * 180 / Math.PI; c.near = v.near || 0.05; c.far = v.far || 3000; c.position.set(...s.eye); c.lookAt(...s.at); if (s.sky) s.sky.dome.position.copy(c.position); };
  return s; }

const SUMMER = { grass: ['#6fae3f', '#82bc4c', '#5e9e3a', '#8fc25a'], meadow: '#a9c97a', hedge: '#566f2e', leaf: ['#4f9a36', '#62ab3e', '#3f8a33'], crop: '#3f7a35', field: '#8a6a44' };
const AUTUMN = { grass: ['#7fa043', '#8fa84e', '#6e9440', '#99ae5a'], meadow: '#b9b57a', hedge: '#6f6a2e', leaf: ['#c8612a', '#d98a2e', '#a8442a', '#b97a36', '#8f9a3a'], crop: '#9a8a4a', field: '#8a6a44' };

export function buildFarm(s, o = {}) {
  const season = o.season || 'summer', autumn = season === 'autumn', P = autumn ? AUTUMN : SUMMER, root = group(s.g), stat = group(root), live = group(root); root.name = 'farm';
  const near = o.near || [0, 0], toys = [], lights = [], glows = [];
  const Y = (x, z) => groundAt(x, z);
  // ---- the ground: the plot and the land round it, out to the far hills -----------------------------------------------------------------
  { const R = 700, N = 260, geo = new THREE.PlaneGeometry(R * 2, R * 2, N, N); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
    // finer near the farm: the plane's points are pulled towards the middle
    for (let i = 0; i < p.count; i++) { let x = p.getX(i), z = p.getZ(i); const d = Math.hypot(x, z) / R, k = Math.pow(d, 1.7) / Math.max(d, 1e-6); x *= k; z *= k; p.setX(i, x); p.setZ(i, z);
      const ex = x / 92, ez = z / 74, out = Math.max(0, Math.hypot(ex, ez) - 1); let y = Y(x, z) * (out > 0.3 ? 0 : 1);
      if (out > 0) { const hill = Math.sin(x * 0.012 + 1) * Math.cos(z * 0.01) * 6 + Math.sin(x * 0.031 + z * 0.02) * 2.5; y = y * Math.max(0, 1 - out * 3) + (hill * Math.min(1, out * 1.5) + Math.pow(Math.min(out, 3), 1.2) * 9) * Math.min(1, out * 2); if (z > 40 && z < 140 && x > -120 && x < 200) y -= 4 * Math.min(1, out * 2); }
      p.setY(i, y);
      // colour: grass of the farm, with a quilt of fields beyond the plot
      const g = P.grass[Math.floor(hash(Math.floor(x / 9), Math.floor(z / 9)) * 4)]; c.set(g); const n = hash(Math.floor(x * 0.7), Math.floor(z * 0.7)); c.offsetHSL(0, 0, (n - 0.5) * 0.05);
      if (out > 0.05) { const fx = Math.floor((x + 13) / 46), fz = Math.floor((z + 7) / 38), h = hash(fx * 3.1, fz * 1.7); const fc = autumn ? ['#b49a58', '#8f8a46', '#a06a3c', '#7f9a46', '#c2ab6a'] : ['#7fae46', '#a7bc5a', '#5f9a3e', '#c4b96a', '#8fb65a'];
        c.lerp(new THREE.Color(fc[Math.floor(h * 5)]), Math.min(1, out * 4) * 0.85); const ux = ((x + 13) % 46 + 46) % 46, uz = ((z + 7) % 38 + 38) % 38; if (ux < 1.6 || uz < 1.6) c.lerp(new THREE.Color(P.hedge), Math.min(1, out * 4)); }
      const md = (x - PLACES.meadow.x) / 22, mz = (z - PLACES.meadow.z) / 10; if (md * md + mz * mz < 1) c.lerp(new THREE.Color(P.meadow), 0.7);
      // (proud plan F1) large soft patches of the pale meadow green over about a third of the farm's grass, 6 to 14 units across
      if (out < 0.3) { const pw = smoothPatch(vnoise(x / 9.5 + 3.3, z / 9.5 + 7.1)) * (1 - Math.min(1, out / 0.3)); if (pw > 0) c.lerp(PATCH_C.set(P.meadow), pw * 0.9); }
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals(); const gm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, map: pic('grass'), bumpMap: pic('grass'), bumpScale: 0.8, envMapIntensity: 0.5 });
    const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / 2.2, p.getZ(i) / 2.2);
    const ground = new THREE.Mesh(geo, gm); ground.receiveShadow = true; ground.name = 'ground'; root.add(ground); }
  // grass tufts, thickest near the part of the farm in view
  { const n = 40000, geo = new THREE.ConeGeometry(0.03, 0.15, 3, 1), m = new THREE.MeshStandardMaterial({ roughness: 0.9, envMapIntensity: 0.4 }), inst = new THREE.InstancedMesh(geo, m, n), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color(); let k = 0; const r = rnd(7);
    const busy = (x, z) => inArea(PLACES.yard, x, z, 0.5) || inArea(PLACES.barn, x, z, 1) || inArea(PLACES.house, x, z, 1) || inArea(PLACES.greenhouse, x, z, 1) || inArea(PLACES.longField, x, z, -2) || Math.abs(z + 45) < 3.5 || inArea(PLACES.pumpkins, x, z, -1) || inArea(PLACES.shed, x, z, 0.5) || inArea(PLACES.coop, x, z, 0) || (x > 0 && x < 37 && z > 13 && z < 32) || Math.hypot((x + 42) / 7.5, (z + 15) / 4.6) < 1.1;
    for (let t = 0; t < n * 3 && k < n; t++) { const far = r() < 0.55, a = r() * Math.PI * 2, d = far ? 6 + r() * 90 : Math.pow(r(), 0.7) * 30; const x = far ? (r() - 0.5) * 180 : near[0] + Math.cos(a) * d, z = far ? (r() - 0.5) * 140 : near[1] + Math.sin(a) * d; if (busy(x, z)) continue;
      const s2 = 0.6 + r() * 0.7; e.set((r() - 0.5) * 0.4, r() * 6, (r() - 0.5) * 0.4); q.setFromEuler(e); M.compose(new THREE.Vector3(x, Y(x, z) + 0.08 * s2, z), q, new THREE.Vector3(s2, s2 * (0.7 + r() * 0.8), s2)); inst.setMatrixAt(k, M); c.set(P.grass[Math.floor(r() * 4)]).offsetHSL(0, 0.02, -0.06 + (r() - 0.5) * 0.08); inst.setColorAt(k, c); k++; }
    inst.count = k; inst.receiveShadow = true; inst.castShadow = false; root.add(inst); }
  // ---- (proud plan F1) worn earth paths and clumps of longer grass and meadow flowers, so that the grass is never one flat green ----------------
  const PATHS = [
    [[10, -6.4], [11.6, -1.5], [13.6, 3.5], [15, 7.4]],                                  // from the yard to the water tower
    [[15, 10.6], [15, 12.6]], [[1.0, 12.6], [34.6, 12.6]], [[1.0, 21.5], [34.6, 21.5]], [[1.0, 31.0], [34.6, 31.0]],   // from the tower along the top of each terrace wall
    [[1.0, 12.6], [1.0, 31.0]],                                                         // joining the three at the west end of the terraces
    [[15.2, -6.4], [17.0, -2.6], [18.6, 0]]];                                           // from the yard to the greenhouse door
  { const PW = 0.9, soft = canvasTex(64, 8, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.22, 'rgba(255,255,255,1)'); g.addColorStop(0.78, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }, { data: true });
    const PM = new THREE.MeshStandardMaterial({ color: '#8a8275', roughness: 1, map: pic('earth'), alphaMap: soft, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, envMapIntensity: 0.4 });
    for (const line of PATHS) { const pos = [], uv = [], idx = []; let n = 0, run = 0;
      for (let s = 0; s < line.length - 1; s++) { const [x0, z0] = line[s], [x1, z1] = line[s + 1], L = Math.hypot(x1 - x0, z1 - z0), nx = -(z1 - z0) / L, nz = (x1 - x0) / L, steps = Math.max(1, Math.ceil(L / 0.5));
        for (let i = s === 0 ? 0 : 1; i <= steps; i++) { const t = i / steps, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; for (const side of [0, 1]) { const px = x + nx * PW * (side - 0.5), pz = z + nz * PW * (side - 0.5); pos.push(px, Y(px, pz) + 0.035, pz); uv.push(side, (run + L * t) / 2); }
          if (n > 0) idx.push((n - 1) * 2, (n - 1) * 2 + 1, n * 2, (n - 1) * 2 + 1, n * 2 + 1, n * 2); n++; } run += L; }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, PM); m.receiveShadow = true; m.renderOrder = 1; m.name = 'path'; root.add(m); } }
  { const onPath = (x, z) => PATHS.some((line) => line.slice(1).some(([x1, z1], i) => { const [x0, z0] = line[i], dx = x1 - x0, dz = z1 - z0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz))); return Math.hypot(x - x0 - dx * t, z - z0 - dz * t) < 0.95; }));
    // where nothing grows: the buildings, the yard, the fields, the beds, the paths, and every place where a person or robot stands in a level or on the map
    const STAND = [[-4.5, -27.2], [-1.5, -27.2], [1.5, -27.2], [4.5, -27.2], [-4.4, -14.6], [-30.5, 22.2], [24, 0.5], [14.2, 11.6], [2.2, -16.4], [37.5, -9], [19.2, -16.2], [3.5, -19.8], [9.5, -27.5], [12.5, -27], [7.5, -14.5], [-29.5, -27], [-3.4, -19.2],
      [20.6, 36.6], [24.4, 36.9], [28.2, 35.4], [-31.75, 22.7], [-29.15, 22.7], [18.5, 40.4], [21.5, 35.6], [24, 34], [27.5, 34.5]];
    const bare = (x, z) => inArea(PLACES.yard, x, z, 0.8) || inArea(PLACES.barn, x, z, 1.2) || inArea(PLACES.house, x, z, 1.2) || inArea(PLACES.greenhouse, x, z, 1.2) || inArea(PLACES.longField, x, z, 0.3) || Math.abs(z + 45) < 3.6 || inArea(PLACES.pumpkins, x, z, 0.5) || inArea(PLACES.shed, x, z, 0.8) || inArea(PLACES.coop, x, z, 0.5) || inArea(PLACES.orchard, x, z, 1)
      || BEDS.some((b) => Math.abs(x - b.x) < b.w / 2 + 0.7 && Math.abs(z - b.z) < b.d / 2 + 0.7) || Math.hypot((x + 42) / 7.9, (z + 15) / 5.0) < 1.05 || Math.hypot(x - 15, z - 9) < 2.2 || onPath(x, z) || STAND.some(([sx, sz]) => Math.hypot(x - sx, z - sz) < 1.6)
      || (z > 12.9 && z < 14.3 && x > 0 && x < 36) || (z > 21.8 && z < 22.9 && x > 0 && x < 36) || (z > 31.3 && z < 32.4 && x > 0 && x < 36) || (x > 37 && x < 44 && z > -48 && z < -26) || (x > 14 && x < 25 && z > 43.5 && z < 54);   // the last: where Drip, Nell and Kit stand in Water Predictor's working view, and the ground before them
    // the foot of each hedge, terrace wall and dry stone wall: clumps there are about one for every 4 square units in a band 1.4 units wide on each side
    const FEET = [[-62, -1.5, -10, -1.5], [-62, 31.5, -14, 31.5], [-62.5, -1, -62.5, 31], [-75, -21.5, -29, -21.5], [-6, 1, -6, 30], [1.5, 13.6, 34.5, 13.6], [1.5, 22.3, 34.5, 22.3], [1.5, 31.8, 34.5, 31.8], [-6, -31, -6, -24], [16, -31, 16, -26], [7, -31, 16, -31], [18, -6, 30, -6], [30, -26, 30, -6]];
    const spots = [], r = rnd(53);
    for (const [x0, z0, x1, z1] of FEET) { const L = Math.hypot(x1 - x0, z1 - z0), nx = -(z1 - z0) / L, nz = (x1 - x0) / L, n = Math.round(L * 2 * 1.4 / 4); for (let i = 0; i < n; i++) { const t = r(), side = r() < 0.5 ? -1 : 1, off = side * (0.7 + r() * 1.4); spots.push([x0 + (x1 - x0) * t + nx * off, z0 + (z1 - z0) * t + nz * off]); } }
    // and fewer, scattered over the open grass of the plot
    for (let i = 0; i < 900; i++) { const x = -80 + r() * 160, z = -60 + r() * 130; spots.push([x, z]); }
    const BL = new THREE.ConeGeometry(0.035, 0.62, 3, 1); BL.translate(0, 0.31, 0); const FLG = new THREE.BoxGeometry(0.1, 0.06, 0.1);
    const blades = new THREE.InstancedMesh(BL, new THREE.MeshStandardMaterial({ roughness: 0.85, envMapIntensity: 0.4 }), spots.length * 7), flowers = new THREE.InstancedMesh(FLG, new THREE.MeshStandardMaterial({ roughness: 0.7 }), spots.length * 3);
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color(), FLC = autumn ? ['#d9c6b4', '#a8789a', '#e6dccf'] : ['#f4f1ea', '#e07aa0', '#f7f4ee', '#eaa0bc']; let kb = 0, kf = 0;
    for (const [x, z] of spots) { if (bare(x, z) || Math.hypot(x / 92, z / 74) > 1.05) continue; const y = Y(x, z), sz = 0.7 + r() * 0.6;
      for (let j = 0; j < 7; j++) { const a = r() * 6.28, d = r() * 0.22; e.set((r() - 0.5) * 0.7, r() * 6.28, (r() - 0.5) * 0.7); q.setFromEuler(e); M.compose(new THREE.Vector3(x + Math.cos(a) * d, y, z + Math.sin(a) * d), q, new THREE.Vector3(sz, sz * (0.7 + r() * 0.6), sz)); blades.setMatrixAt(kb, M); c.set(P.grass[Math.floor(r() * 4)]).offsetHSL(0, 0.04, -0.1 + r() * 0.06); blades.setColorAt(kb, c); kb++; }
      const nf = r() < 0.6 ? 1 + Math.floor(r() * 3) : 0; for (let j = 0; j < nf; j++) { const a = r() * 6.28, d = 0.1 + r() * 0.25; M.makeTranslation(x + Math.cos(a) * d, y + 0.42 + r() * 0.25, z + Math.sin(a) * d); flowers.setMatrixAt(kf, M); c.set(FLC[Math.floor(r() * FLC.length)]); flowers.setColorAt(kf, c); kf++; } }
    blades.count = kb; flowers.count = kf; blades.receiveShadow = flowers.receiveShadow = true; blades.castShadow = false; flowers.castShadow = false; blades.name = 'longGrass'; flowers.name = 'meadowFlowers'; root.add(blades, flowers); }

  // ---- Farm Road, the lane, the gate and the stall ---------------------------------------------------------------------------------------
  const ROADM = mat('#8a8275', { tex: 'gravel', rough: 0.95, bump: 0.6 }), DRYWALL = mat('#9c9484', { tex: 'stone', rough: 0.95, bump: 2 });
  box(stat, 0, -0.2, -45, 700, 0.24, 5.2, mat('#6f6a64', { tex: 'gravel', rough: 0.9, bump: 0.4 }), { tile: 3, cast: false });
  for (let i = -30; i < 30; i++) box(stat, i * 12, 0.045, -45, 4, 0.01, 0.16, mat('#d8d2c2', { rough: 0.7 }), { cast: false });   // the white dashes
  // the lane from the gate down to the yard: two wheel ruts with grass between
  const laneP = [[39, -42], [38, -36], [35, -30], [28, -27], [19, -24]]; for (let i = 0; i < laneP.length - 1; i++) { const [x0, z0] = laneP[i], [x1, z1] = laneP[i + 1], L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(x1 - x0, z1 - z0); const g = group(stat, (x0 + x1) / 2, 0, (z0 + z1) / 2, a); box(g, 0, -0.2, 0, 3.2, 0.24, L + 1.2, ROADM, { tile: 2.4, cast: false }); }
  // the gate, its sign, and the stall where finished crates wait for the truck
  { const gx = 39, gz = -42; const PO = mat('#7a5a3a', { tex: 'planks', rough: 0.9 }); for (const s2 of [-1, 1]) box(stat, gx + s2 * 2.2, 0, gz, 0.26, 1.6, 0.26, PO); const gate = group(stat, gx - 2.1, 0.25, gz); for (let i = 0; i < 5; i++) box(gate, 1.9, i * 0.26, 0, 3.6, 0.09, 0.06, mat('#c9c0ae', { rough: 0.8 })); box(gate, 1.9, 0, 0, 0.08, 1.15, 0.06, mat('#c9c0ae', { rough: 0.8 })).rotation.z = 0.95; gate.rotation.y = -1.3;
    const sg = group(stat, gx + 3.6, 0, gz - 0.4); box(sg, -0.7, 0, 0, 0.12, 1.9, 0.12, PO); box(sg, 0.7, 0, 0, 0.12, 1.9, 0.12, PO); box(sg, 0, 1.1, 0, 1.9, 0.72, 0.08, mat('#3f5a3a', { rough: 0.8 })); sign(sg, 'Robot Farm', 0, 1.46, 0.05, 1.7, { ink: '#f4ecd8', size: 80 });
    const st = group(stat, gx + 5.5, 0, gz + 3.4, -0.3); box(st, 0, 0, 0, 2.6, 0.9, 1.2, mat('#a47447', { tex: 'planks', rough: 0.85 }), { tile: 1.2 }); for (const s2 of [-1, 1]) box(st, s2 * 1.2, 0.9, -0.5, 0.1, 1.4, 0.1, PO); const aw = box(st, 0, 2.2, -0.1, 2.9, 0.08, 1.6, mat('#d8e4ea', { tex: 'sheet', rough: 0.6 }), { tile: 1.5 }); aw.rotation.x = -0.18; for (let i = 0; i < 6; i++) box(st, -1.0 + i * 0.4, 2.12, 0.66, 0.4, 0.28, 0.02, mat(i % 2 ? '#f2ede2' : '#3f7d4f', { rough: 0.8 }), { cast: false }); }
  // dry stone walls along the north side of the yard and round the lane's end
  for (const [x0, z0, x1, z1] of [[-6, -31, -6, -24], [16, -31, 16, -26], [7, -31, 16, -31], [-6, -6, -6, -4], [18, -6, 30, -6], [30, -26, 30, -6]]) { const L = Math.hypot(x1 - x0, z1 - z0) || 0.6, a = Math.atan2(x1 - x0, z1 - z0); const g = group(stat, (x0 + x1) / 2, Y((x0 + x1) / 2, (z0 + z1) / 2), (z0 + z1) / 2, a); box(g, 0, 0, 0, 0.6, 0.95, L, DRYWALL, { tile: 1.6 }); box(g, 0, 0.95, 0, 0.66, 0.12, L + 0.04, mat('#8a8274', { tex: 'stone', rough: 0.95, bump: 1.4 }), { tile: 0.8 }); }

  // ---- the farmyard: cobbles, a water trough, a bench ------------------------------------------------------------------------------------
  const yd = PLACES.yard; box(stat, yd.x + 1, -0.12, yd.z, yd.wide + 2, 0.14, yd.deep, mat('#9a8e80', { tex: 'cobble', rough: 0.8, bump: 3.2 }), { tile: 1.3, cast: false, name: 'cobbles' });
  // a drain and a few loose straws on the cobbles
  const STRAW = mat('#c4a462', { tex: 'straw', rough: 0.95 }); for (let i = 0; i < 40; i++) { const sx = yd.x + (hash(i, 1) - 0.5) * yd.wide, sz = yd.z + (hash(i, 2) - 0.5) * yd.deep; box(stat, sx, 0.02, sz, 0.3, 0.008, 0.012, STRAW, { ry: hash(i, 3) * 6, cast: false }); }
  const trough = group(live, 12.6, 0, -21.2, 0.0); trough.name = 'trough'; trough.userData.kind = 'trough'; { const ST = mat('#8f8b84', { tex: 'stone', rough: 0.9, bump: 1.5 }); box(trough, 0, 0, 0, 2.2, 0.7, 0.8, ST); box(trough, 0, 0.62, 0, 2.0, 0.06, 0.6, mat('#5a8aa2', { rough: 0.05, env: 1.6, op: 0.85 }), { cast: false }); cyl(trough, -1.1, 0, -0.5, 0.06, 1.3, mat('#5a5f66', { metal: 0.7, rough: 0.4 })); box(trough, -0.85, 1.15, -0.5, 0.5, 0.06, 0.06, mat('#5a5f66', { metal: 0.7, rough: 0.4 })); } toys.push(trough);
  const bench = group(live, 3.5, 0, -7.6, Math.PI); bench.name = 'bench'; bench.userData.kind = 'bench'; { const W = mat('#8e9590', { tex: 'planks', rough: 0.85 }); box(bench, 0, 0.42, 0, 1.8, 0.07, 0.4, W, { tile: 0.8 }); box(bench, 0, 0.5, -0.2, 1.8, 0.4, 0.06, W, { tile: 0.8 }); for (const s2 of [-1, 1]) box(bench, s2 * 0.75, 0, 0, 0.08, 0.42, 0.36, mat('#3a3a3a', { metal: 0.5, rough: 0.5 })); } toys.push(bench);

  // ---- the red barn (the packing barn): great doors facing east onto the yard, a digital clock in the gable, a notice board ----------------
  const BARN = mat('#9a3a2c', { tex: 'boards', rough: 0.86, bump: 2.6 }), TRIM = mat('#efe6d6', { tex: 'planks', rough: 0.8, bump: 0.6 }), SLATE = mat('#58606a', { tex: 'slate', rough: 0.7, bump: 2, env: 0.9 }), DARKWOOD = mat('#4a3626', { tex: 'planks', rough: 0.9 });
  const barn = group(stat, -15, 0, -15); const BW = 16, BD = 14, BH = 6.2, RH = 4.0; const doorW = 5.2, doorH = 4.6;
  { // walls: the east face has the door opening
    box(barn, -BW / 2 + 0.15, 0, 0, 0.3, BH, BD, BARN, { tile: 1.6 }); box(barn, 0, 0, -BD / 2 + 0.15, BW, BH, 0.3, BARN, { tile: 1.6 }); box(barn, 0, 0, BD / 2 - 0.15, BW, BH, 0.3, BARN, { tile: 1.6 });
    const side = (BD - doorW) / 2; for (const s2 of [-1, 1]) box(barn, BW / 2 - 0.15, 0, s2 * (doorW / 2 + side / 2), 0.3, BH, side, BARN, { tile: 1.6 }); box(barn, BW / 2 - 0.15, doorH, 0, 0.3, BH - doorH, doorW, BARN, { tile: 1.6 });
    // the gables: stepped blocks, the roof of slate, white trim on every edge
    for (const gx of [-BW / 2 + 0.15, BW / 2 - 0.15]) for (let i = 0; i < 8; i++) { const w = BD * (1 - (i + 0.5) / 8); box(barn, gx, BH + i * RH / 8, 0, 0.3, RH / 8 + 0.01, w, BARN, { tile: 1.6 }); }
    const pitch = Math.atan2(RH, BD / 2), rl = Math.hypot(RH, BD / 2) + 0.7; for (const s2 of [-1, 1]) { const r = box(barn, 0, BH + RH / 2 - 0.25, s2 * (BD / 4 + 0.1), BW + 1.2, 0.22, rl, SLATE, { tile: 1.4 }); r.rotation.x = s2 * pitch; r.position.y = BH + RH / 2 - 0.05; }
    box(barn, 0, BH + RH - 0.05, 0, BW + 1.3, 0.24, 0.42, mat('#4a5058', { rough: 0.6 }));
    for (const s2 of [-1, 1]) { box(barn, BW / 2 - 0.05, 0, s2 * (BD / 2 - 0.1), 0.34, BH, 0.3, TRIM, { tile: 0.6 }); box(barn, -BW / 2 + 0.05, 0, s2 * (BD / 2 - 0.1), 0.34, BH, 0.3, TRIM, { tile: 0.6 }); }
    for (const s2 of [-1, 1]) { const t = box(barn, BW / 2 + 0.05, BH + RH / 2 - 0.12, s2 * BD / 4, 0.2, 0.28, rl - 0.4, TRIM, { tile: 0.6 }); t.rotation.x = s2 * pitch; t.position.y = BH + RH / 2 - 0.1; }
    // the door frame and the door's white X braces, and two hayloft doors in the gable
    box(barn, BW / 2 + 0.02, 0, -doorW / 2 - 0.15, 0.36, doorH + 0.3, 0.3, TRIM); box(barn, BW / 2 + 0.02, 0, doorW / 2 + 0.15, 0.36, doorH + 0.3, 0.3, TRIM); box(barn, BW / 2 + 0.02, doorH, 0, 0.36, 0.3, doorW + 0.6, TRIM);
    box(barn, BW / 2 + 0.01, BH + 0.2, 0, 0.32, 1.5, 1.6, mat('#7a2a20', { tex: 'boards', rough: 0.85 })); box(barn, BW / 2 + 0.03, BH + 0.1, 0, 0.32, 0.14, 1.9, TRIM); box(barn, BW / 2 + 0.03, BH + 1.7, 0, 0.32, 0.14, 1.9, TRIM);
    // inside: a plank floor, posts, beams and a hay loft
    box(barn, 0, -0.04, 0, BW - 0.6, 0.06, BD - 0.6, mat('#8a6a46', { tex: 'planks', rough: 0.9, bump: 1.5 }), { tile: 1.6, cast: false });
    const POST = mat('#6a4a30', { tex: 'bark', rough: 0.9, bump: 1 }); for (const px of [-5, 0, 5]) for (const pz of [-4.2, 4.2]) box(barn, px, 0, pz, 0.36, BH, 0.36, POST, { tile: 1 });
    for (const px of [-5, 0, 5]) box(barn, px, BH - 0.4, 0, 0.3, 0.4, BD - 0.4, POST, { tile: 1 }); box(barn, 0, BH - 0.4, -4.2, BW - 0.4, 0.34, 0.3, POST, { tile: 1 }); box(barn, 0, BH - 0.4, 4.2, BW - 0.4, 0.34, 0.3, POST, { tile: 1 });
    box(barn, -3.5, 3.4, 0, 8.4, 0.18, BD - 0.6, mat('#7a5a3a', { tex: 'planks', rough: 0.9 }), { tile: 1.4 });   // the loft floor at the back (west) half
    for (let i = 0; i < 7; i++) { const hx = -6.8 + (i % 4) * 1.25, hz = -5.6 + Math.floor(i / 4) * 0.9; box(barn, hx, 3.58, hz + (i % 2) * 0.2, 1.15, 0.5, 0.8, STRAW, { tile: 0.6 }); }
  }
  // the clock in the gable over the doors: figures, never hands (owner, 30 Nov 2026)
  const clockC = document.createElement('canvas'); clockC.width = 320; clockC.height = 120; const clockX = clockC.getContext('2d'), clockT = new THREE.CanvasTexture(clockC); clockT.colorSpace = THREE.SRGBColorSpace;
  const clockM = new THREE.MeshBasicMaterial({ map: clockT, color: new THREE.Color(1.6, 1.6, 1.6) }); { const cg = group(barn, BW / 2 + 0.2, BH + 2.45, 0); box(cg, 0, -0.42, 0, 0.18, 0.84, 1.9, mat('#2a2622', { rough: 0.5 })); const face = new THREE.Mesh(new THREE.PlaneGeometry(1.66, 0.62), clockM); face.rotation.y = Math.PI / 2; face.position.x = 0.1; cg.add(face); }
  function setClock(h, m) { const x = clockX; x.fillStyle = '#120c0a'; x.fillRect(0, 0, 320, 120); x.font = '700 92px "DSEG7 Classic", "Courier New", monospace'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = 'rgba(255,90,60,0.12)'; x.fillText('88:88', 160, 64); x.fillStyle = '#ff6a48'; x.shadowColor = '#ff4a2a'; x.shadowBlur = 10; x.fillText(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`, 160, 64); x.shadowBlur = 0; clockT.needsUpdate = true; }
  const ti = o.time ?? s.time ?? 10; setClock(Math.floor(ti), Math.round((ti % 1) * 60));
  // the notice board beside the doors, where the robots' picture books hang (a level hangs its books on board.group)
  const board = { group: group(barn, BW / 2 + 0.2, 1.2, -doorW / 2 - 1.9) }; { const b = board.group; b.rotation.y = Math.PI / 2; box(b, 0, 0, 0, 1.9, 1.3, 0.08, mat('#b48a5a', { tex: 'planks', rough: 0.9 })); box(b, 0, 0.06, 0.03, 1.7, 1.18, 0.04, mat('#c89a68', { tex: 'earth', rough: 1, bump: 0.6 })); box(b, 0, 1.3, 0.05, 2.1, 0.12, 0.2, DARKWOOD); }
  // the great doors, swung open against the wall; doors.left and doors.right can be turned (0 shut, 1 open)
  const doors = {}; for (const [nm, s2] of [['left', 1], ['right', -1]]) { const hinge = group(barn, BW / 2 + 0.18, 0, s2 * doorW / 2); const d = group(hinge, 0, 0, -s2 * doorW / 4); box(d, 0, 0, 0, 0.14, doorH - 0.05, doorW / 2, mat('#8f3428', { tex: 'boards', rough: 0.85, bump: 2.6 }), { tile: 1.6 });
    for (const yy of [0.15, doorH - 0.35]) box(d, 0.09, yy, 0, 0.06, 0.2, doorW / 2 - 0.1, TRIM); box(d, 0.09, 0.3, 0, 0.06, 0.18, Math.hypot(doorW / 2, doorH - 0.6) - 0.2, TRIM).rotation.x = s2 * Math.atan2(doorH - 0.6, doorW / 2) * 1; const dd = d.children[d.children.length - 1]; dd.position.y = doorH / 2 - 0.05; dd.rotation.x = -s2 * Math.atan2(doorH - 0.6, doorW / 2 - 0.2);
    d.userData.kind = 'door'; doors[nm] = { hinge, set(k) { hinge.rotation.y = s2 * k * 1.75; } }; doors[nm].set(1); toys.push(d); }
  // a flagpole at the barn's yard corner, with the team's flag
  const flag = group(live, -6.4, 0, -4.6); { cyl(flag, 0, 0, 0, 0.06, 7.5, mat('#e9e6df', { rough: 0.4, metal: 0.3 })); ball(flag, 0, 7.55, 0, 0.1, mat('#cfa64a', { metal: 0.7, rough: 0.3 })); const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.0, 12, 6), new THREE.MeshStandardMaterial({ map: flagTex(o.emblem), side: THREE.DoubleSide, roughness: 0.8 })); cloth.position.set(0.78, 6.9, 0); cloth.castShadow = true; flag.add(cloth); flag.cloth = cloth; flag.setEmblem = (e) => { cloth.material.map = flagTex(e); cloth.material.needsUpdate = true; }; flag.userData.kind = 'flag'; toys.push(flag); }
  // the weathervane on the barn's ridge: a cockerel
  const vane = group(live, -15 + BW / 2 - 1.5, BH + RH + 0.1, -15); { cyl(vane, 0, 0, 0, 0.03, 1.2, mat('#2c2a28', { metal: 0.6, rough: 0.4 })); const v = group(vane, 0, 1.1, 0); box(v, 0.1, 0, 0, 0.7, 0.32, 0.03, mat('#2c2a28', { metal: 0.6, rough: 0.4 })); box(v, 0.4, 0.2, 0, 0.18, 0.28, 0.03, mat('#2c2a28', { metal: 0.6, rough: 0.4 })); box(v, -0.3, 0.05, 0, 0.18, 0.5, 0.03, mat('#2c2a28', { metal: 0.6, rough: 0.4 })); for (const [ax, az] of [[0.45, 0], [0, 0.45]]) box(vane, 0, 0.7, 0, ax * 2 + 0.03, 0.03, az * 2 + 0.03, mat('#2c2a28', { metal: 0.6, rough: 0.4 })); vane.spin = v; vane.userData.kind = 'vane'; toys.push(vane); }

  // ---- the robot shed: a lean-to with four charging bays ----------------------------------------------------------------------------------
  const shed = group(stat, 0, 0, -27.6); { const W2 = mat('#7a6a58', { tex: 'boards', rough: 0.9, bump: 2 }); box(shed, 0, 0, -2.2, 11.6, 3.4, 0.24, W2, { tile: 1.4 }); for (const s2 of [-1, 1]) box(shed, s2 * 5.8, 0, -0.6, 0.24, 3.0, 3.4, W2, { tile: 1.4 });
    const rf = box(shed, 0, 3.0, -0.6, 12.2, 0.12, 4.0, mat('#a9b3b8', { tex: 'sheet', rough: 0.5, metal: 0.4 }), { tile: 1 }); rf.rotation.x = 0.16; for (let i = 0; i < 5; i++) box(shed, -5.8 + i * 2.9, 0, 1.0, 0.18, 2.75, 0.18, mat('#6a5a48', { tex: 'planks', rough: 0.9 }));
    box(shed, 0, -0.05, -0.6, 11.4, 0.08, 3.2, mat('#7d7a74', { rough: 0.9, tex: 'gravel' }), { cast: false });
    for (let i = 0; i < 4; i++) { const bx = -4.35 + i * 2.9; box(shed, bx, 1.1, -2.04, 0.5, 0.7, 0.12, mat('#e8eef0', { clear: true })); const led = box(shed, bx, 1.55, -1.96, 0.16, 0.08, 0.04, new THREE.MeshStandardMaterial({ color: '#2a4a3a', emissive: '#3fe07a', emissiveIntensity: 1.6 }), { cast: false }); glows.push({ m: led.material, day: 1.6, night: 2.4 });
      sign(shed, ['1', '2', '3', '4'][i], bx, 2.35, -2.07, 0.36, { ink: '#2b3a55', bg: '#f2ede2', size: 70 }); box(shed, bx, 0.01, -0.6, 2.4, 0.01, 2.4, mat('#cfc6b2', { rough: 0.8 }), { cast: false }).scale.set(1, 1, 1); } }

  // ---- the farmhouse: cream walls, a porch facing the yard, a kitchen window that glows at dusk ---------------------------------------
  const winM = new THREE.MeshStandardMaterial({ color: '#2a3442', roughness: 0.1, metalness: 0.2, emissive: '#ffb066', emissiveIntensity: 0, envMapIntensity: 1.6 }); glows.push({ m: winM, day: 0, night: 1.9 });
  const house = group(stat, 24, 0, -18); { const HW = 10, HD = 9, HH = 6.4, CREAM = mat('#efe3c8', { tex: 'plaster', rough: 0.9, bump: 0.8 });
    box(house, 0, 0, 0, HW, HH, HD, CREAM, { tile: 2 }); box(house, 0, 0, 0, HW + 0.1, 0.5, HD + 0.1, mat('#8a8274', { tex: 'stone', rough: 0.9 }), { tile: 1 });
    for (let i = 0; i < 6; i++) { const w = HD * (1 - (i + 0.5) / 6); for (const gx of [-HW / 2 + 0.1, HW / 2 - 0.1]) box(house, gx, HH + i * 0.6, 0, 0.2, 0.61, w, CREAM, { tile: 2 }); }
    const pitch = Math.atan2(3.6, HD / 2), rl = Math.hypot(3.6, HD / 2) + 0.6; for (const s2 of [-1, 1]) { const r = box(house, 0, HH + 1.8, s2 * (HD / 4 + 0.05), HW + 0.9, 0.24, rl, SLATE, { tile: 1.4 }); r.rotation.x = s2 * pitch; r.position.y = HH + 1.75; }
    box(house, 2.4, HH + 1.2, -1, 0.9, 3.2, 0.9, mat('#8f5a44', { tex: 'stone', rough: 0.9 }));   // the chimney
    // windows on the west face (towards the yard) and the south; the kitchen window is the big one by the porch
    const W3 = (x, y, z, w, h, ry) => { const g = group(house, x, y, z, ry); box(g, 0, 0, 0, w + 0.24, h + 0.24, 0.12, TRIM); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), winM); p.position.set(0, h / 2 + 0.12, 0.07); g.add(p); box(g, 0, h / 2 + 0.07, 0.08, 0.06, h, 0.04, TRIM, { cast: false }); box(g, 0, -0.08, 0.06, w + 0.4, 0.1, 0.24, TRIM); return g; };
    W3(-HW / 2 - 0.02, 1.2, -2.4, 1.6, 1.4, -Math.PI / 2); W3(-HW / 2 - 0.02, 4.0, -2.4, 1.2, 1.2, -Math.PI / 2); W3(-HW / 2 - 0.02, 4.0, 2.4, 1.2, 1.2, -Math.PI / 2); W3(0, 1.2, HD / 2 + 0.02, 1.4, 1.3, 0); W3(3, 4.0, HD / 2 + 0.02, 1.2, 1.2, 0); W3(-3, 4.0, HD / 2 + 0.02, 1.2, 1.2, 0);
    // the front door and porch on the west side
    box(house, -HW / 2 - 0.02, 0, 1.6, 0.1, 2.3, 1.1, mat('#3f6a5a', { tex: 'planks', rough: 0.6 }), { turnTex: true }); box(house, -HW / 2 - 1.2, 0, 1.6, 2.4, 0.22, 3.4, mat('#9a8a74', { tex: 'planks', rough: 0.9 }), { tile: 1 });
    for (const s2 of [-1, 1]) box(house, -HW / 2 - 2.2, 0.2, 1.6 + s2 * 1.5, 0.16, 2.6, 0.16, TRIM); const pr = box(house, -HW / 2 - 1.2, 2.75, 1.6, 2.7, 0.14, 3.6, SLATE, { tile: 1.2 }); pr.rotation.z = 0.25;
    for (let i = 0; i < 3; i++) { const pt = group(house, -HW / 2 - 2.0 + i * 0.5, 0.22, 3.6); cyl(pt, 0, 0, 0, 0.18, 0.3, mat('#b45a3a', { rough: 0.8 }), { r2: 0.22 }); ball(pt, 0, 0.42, 0, 0.2, mat(['#c2556a', '#8f6ad6', '#e0884a'][i], { rough: 0.8 })); } }
  // the kitchen's warm light spills onto the porch at dusk
  const kitchenL = new THREE.PointLight('#ffb36a', 0, 14, 1.6); kitchenL.position.set(18.4, 2, -20.4); root.add(kitchenL); lights.push({ l: kitchenL, night: 6 });

  // ---- the hen coop and its run --------------------------------------------------------------------------------------------------------
  { const cg = group(stat, 12, 0, -33.4); const W4 = mat('#c9b48a', { tex: 'boards', rough: 0.9 }); box(cg, -3, 0.5, 0, 2.6, 1.6, 2.0, W4, { tile: 1 }); for (const s2 of [-1, 1]) for (const z2 of [-0.9, 0.9]) box(cg, -3 + s2 * 1.2, 0, z2, 0.12, 0.5, 0.12, W4);
    const r = box(cg, -3, 2.1, 0, 3.0, 0.1, 2.4, mat('#7a3a2a', { tex: 'slate', rough: 0.8 })); r.rotation.z = 0.2; const ramp = box(cg, -1.4, 0.1, 0.3, 1.2, 0.05, 0.5, W4); ramp.rotation.z = 0.45;
    const WIRE = mat('#c9ccc8', { rough: 0.4, metal: 0.6, op: 0.35 }); for (const [x0, z0, w, d] of [[1.5, -1.6, 6.4, 0.04], [1.5, 1.6, 6.4, 0.04], [4.7, 0, 0.04, 3.2]]) box(cg, x0, 0, z0, w, 1.2, d, WIRE, { cast: false }); for (const [px, pz] of [[-1.7, -1.6], [4.7, -1.6], [-1.7, 1.6], [4.7, 1.6], [1.5, -1.6], [1.5, 1.6]]) box(cg, px, 0, pz, 0.1, 1.25, 0.1, W4); }

  // ---- the greenhouse: a long glass house with tomato vines and beans ------------------------------------------------------------------
  const GLASS = new THREE.MeshPhysicalMaterial({ color: '#d9efe2', roughness: 0.05, transparent: true, opacity: 0.16, envMapIntensity: 1.4, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), FRAME = mat('#f1efe8', { rough: 0.4, metal: 0.2 });
  const gh = group(stat, 27, 0, 0); const GL = 16, GW = 7, GH = 2.8, GR = 1.6; { box(gh, 0, -0.06, 0, GL, 0.1, GW, mat('#8a7a68', { tex: 'gravel', rough: 0.95 }), { tile: 1.2, cast: false }); { const BASE = mat('#b6a58e', { tex: 'stone', rough: 0.9 }); for (const s2 of [-1, 1]) { box(gh, 0, 0, s2 * GW / 2, GL + 0.3, 0.5, 0.3, BASE, { tile: 1 }); box(gh, s2 * GL / 2, 0, 0, 0.3, 0.5, GW + 0.3, BASE, { tile: 1 }); } }
    const pane = (w, h, x, y, z, ry = 0, rx = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), GLASS); m.position.set(x, y, z); m.rotation.set(rx, ry, 0, 'YXZ'); m.renderOrder = 2; gh.add(m); };
    for (const s2 of [-1, 1]) pane(GL, GH - 0.5, 0, 0.5 + (GH - 0.5) / 2, s2 * GW / 2, 0); for (const s2 of [-1, 1]) pane(GW, GH - 0.5, s2 * GL / 2, 0.5 + (GH - 0.5) / 2, 0, Math.PI / 2);
    const rp = Math.atan2(GR, GW / 2), rw = Math.hypot(GR, GW / 2); for (const s2 of [-1, 1]) pane(GL, rw, 0, GH + GR / 2, s2 * GW / 4, 0, -s2 * (Math.PI / 2 - rp));
    for (const s2 of [-1, 1]) for (let i = 0; i < 6; i++) { const w = GW * (1 - (i + 0.5) / 6); pane(w, GR / 6, s2 * GL / 2, GH + (i + 0.5) * GR / 6, 0, Math.PI / 2); }
    for (let i = 0; i <= 8; i++) { const x = -GL / 2 + i * GL / 8; for (const s2 of [-1, 1]) { box(gh, x, 0.5, s2 * GW / 2, 0.08, GH - 0.5, 0.08, FRAME); const rr = box(gh, x, GH, s2 * GW / 4, 0.08, 0.08, rw + 0.1, FRAME); rr.rotation.x = s2 * rp; rr.position.y = GH + GR / 2; } }
    for (const s2 of [-1, 1]) { box(gh, 0, GH - 0.04, s2 * GW / 2, GL, 0.08, 0.1, FRAME); box(gh, 0, 1.6, s2 * GW / 2, GL, 0.05, 0.06, FRAME); } box(gh, 0, GH + GR - 0.05, 0, GL + 0.1, 0.1, 0.14, FRAME);
    // the benches and the vines inside; the west end (towards the yard) has the door
    for (const s2 of [-1, 1]) { box(gh, 0, 0.7, s2 * 2.4, GL - 1.2, 0.08, 1.4, mat('#a07a52', { tex: 'planks', rough: 0.85 }), { tile: 1 }); for (let i = 0; i < 6; i++) box(gh, -6.6 + i * 2.6, 0, s2 * 2.4, 0.08, 0.7, 1.2, mat('#7a5a3a', { rough: 0.9 }));
      for (let i = 0; i < 10; i++) { const vx = -6.8 + i * 1.5, vz = s2 * 2.7; box(gh, vx, 0.78, vz, 0.42, 0.34, 0.42, mat('#b4683e', { rough: 0.85 })); vine(gh, vx, 1.12, vz, 1.5 + hash(i, s2) * 0.4, autumn, i + s2 * 7); } }
    for (let i = 0; i < 6; i++) { const bx = -6.2 + i * 2.6; for (const s2 of [-1, 1]) { const b = plant(gh, 'bean', { at: [bx + 0.6, 0.78, s2 * 1.95], scale: 0.9, seed: i + s2 }); } }
  }
  // ---- the water tower and its wind pump --------------------------------------------------------------------------------------------------
  const tower = group(stat, 15, Y(15, 9), 9); const pump = { wheel: null, speed: 0.6 }; { const IRON = mat('#5f6b66', { metal: 0.6, rough: 0.45 }); for (const s2 of [-1, 1]) for (const s3 of [-1, 1]) { const l = box(tower, s2 * 1.1, 0, s3 * 1.1, 0.16, 5.4, 0.16, IRON); l.rotation.set(s3 * 0.05, 0, -s2 * 0.05); }
    for (const y of [1.6, 3.4]) for (const [w, d] of [[2.4, 0.08], [0.08, 2.4]]) for (const s2 of [-1, 1]) box(tower, w > 1 ? 0 : s2 * 1.12, y, w > 1 ? s2 * 1.12 : 0, w, 0.08, d, IRON);
    cyl(tower, 0, 5.3, 0, 1.55, 1.9, mat('#8a6a4a', { tex: 'boards', rough: 0.8, bump: 2 }), { seg: 24 }); for (const y of [5.5, 6.3, 7.0]) { const hp = new THREE.Mesh(new THREE.TorusGeometry(1.57, 0.035, 6, 32), IRON); hp.rotation.x = Math.PI / 2; hp.position.y = y; tower.add(hp); }
    cyl(tower, 0, 7.2, 0, 1.6, 0.6, mat('#5d6670', { tex: 'sheet', rough: 0.5, metal: 0.4 }), { r2: 0.15, seg: 24 }); cyl(tower, 0, 7.7, 0, 0.06, 2.4, IRON);
    const head = group(tower, 0, 10.0, 0, -0.6); const wheel = group(head, 0, 0, 0.35); for (let i = 0; i < 16; i++) { const b = box(wheel, 0, 0.35, 0, 0.22, 1.1, 0.03, mat('#e8e4da', { rough: 0.6 })); b.geometry.translate(0, 0, 0); const arm = group(wheel); arm.rotation.z = i / 16 * Math.PI * 2; arm.add(b); b.rotation.y = 0.35; }
    const hub = cyl(head, 0, 0, 0.2, 0.15, 0.3, mat('#b8402c', { rough: 0.5 }), { rx: Math.PI / 2 }); hub.position.set(0, 0, 0.3); const tail = box(head, 0, -0.5, -1.2, 0.05, 1.0, 1.4, mat('#b8402c', { rough: 0.5 })); box(head, 0, -0.03, -0.5, 0.06, 0.06, 1.4, IRON);
    pump.wheel = wheel; tower.userData.kind = 'pump'; toys.push(tower); }
  const pumpToy = tower;

  // ---- the terraces: six raised beds on two steps, each frame painted -----------------------------------------------------------------------
  const FRAMES = { blue: '#4a78b8', red: '#b8483a', green: '#4f8a4a' }, beds = [];
  { // retaining walls of dry stone along the front of each step
    for (const [zz, y0, y1] of [[TERRACE.zUpper[1] + 0.9, TERRACE.lower, TERRACE.upper], [TERRACE.zUpper[0] - 0.6, TERRACE.upper, TERRACE.top], [TERRACE.zLower[1] + 1.0, TERRACE.foot, TERRACE.lower]]) box(stat, (TERRACE.x0 + TERRACE.x1) / 2, y0 - 0.3, zz, TERRACE.x1 - TERRACE.x0 + 2, y1 - y0 + 0.3, 0.8, DRYWALL, { tile: 1.6 });
    for (const b of BEDS) { const g = group(stat, b.x, b.y, b.z); g.name = `bed${b.n}`; const FM = mat(FRAMES[b.frame], { tex: 'planks', rough: 0.7, bump: 1 }); for (const s2 of [-1, 1]) { box(g, 0, 0, s2 * b.d / 2, b.w + 0.24, 0.5, 0.2, FM, { tile: 0.8 }); box(g, s2 * b.w / 2, 0, 0, 0.2, 0.5, b.d, FM, { tile: 0.8 }); }
      const soil = box(g, 0, 0, 0, b.w - 0.1, 0.44, b.d - 0.1, mat(b.n === 6 ? '#a8865a' : '#5a3e28', { tex: b.n === 6 ? 'earth' : 'soil', rough: 1, bump: 2.4 }), { tile: 1.2, cast: false }); soil.userData.bed = b.n;
      const crops = group(g, 0, 0.44, 0); const n = b.crop === 'seedlings' ? 24 : b.crop === 'beans' ? 6 : 12; for (let i = 0; i < n; i++) { const cols = b.crop === 'seedlings' ? 8 : b.crop === 'beans' ? 6 : 6, cx = -b.w / 2 + 0.7 + (i % cols) * ((b.w - 1.4) / (cols - 1)), cz = (Math.floor(i / cols) - (Math.ceil(n / cols) - 1) / 2) * (b.d / (Math.ceil(n / cols) + 0.5));
        plant(crops, { beans: 'bean', cabbages: 'cabbage', leeks: 'leek', strawberries: 'strawberry', lettuces: 'lettuce', seedlings: 'seedling' }[b.crop], { at: [cx, 0, cz], scale: b.crop === 'seedlings' ? 2.2 : b.crop === 'beans' ? 1.6 : 1.9, seed: i + b.n * 13 }); }
      // the painted name board and the soil probe standing beside it
      const nb = group(g, -b.w / 2 + 1.4, 0.5, b.d / 2 + 0.14); for (const sx of [-0.9, 0.9]) box(nb, sx, 0, 0, 0.09, 0.6, 0.09, DARKWOOD); box(nb, 0, 0.5, 0.04, 2.5, 0.72, 0.06, mat('#efe6d2', { rough: 0.9 })); sign(nb, `${b.n} ${b.crop[0].toUpperCase()}${b.crop.slice(1)}`, 0, 0.86, 0.08, 2.3, { size: 60, ink: '#2b3a55' });
      const probe = group(g, b.w / 2 - 0.5, 0.44, b.d / 2 - 0.4); cyl(probe, 0, -0.3, 0, 0.03, 1.15, mat('#e9e1cf', { rough: 0.6 })); for (let i = 0; i < 5; i++) box(probe, 0, 0.0 + i * 0.12, 0, 0.075, 0.012, 0.075, mat('#2b3a55', { rough: 0.6 }), { cast: false }); ball(probe, 0, 0.85, 0, 0.06, mat(FRAMES[b.frame], { rough: 0.5 }));
      if (b.n === 5) { const net = new THREE.Mesh(new THREE.PlaneGeometry(b.w + 0.4, b.d + 0.4, 1, 1), new THREE.MeshStandardMaterial({ color: '#f6f6f2', transparent: true, opacity: 0.55, side: THREE.DoubleSide, roughness: 1, alphaMap: netTex() })); net.rotation.x = -Math.PI / 2; net.position.y = 1.35; net.castShadow = true; g.add(net); for (const s2 of [-1, 1]) for (const s3 of [-1, 1]) box(g, s2 * (b.w / 2 + 0.1), 0, s3 * (b.d / 2 + 0.1), 0.07, 1.4, 0.07, DARKWOOD); }
      if (b.n === 2) { const pipe = group(g, 0, 0.08, -b.d / 2 - 0.45); cyl(pipe, 0, -0.05, 0, 0.07, b.w + 2, mat('#5d6a74', { metal: 0.6, rough: 0.4 }), { rz: Math.PI / 2 }).position.set(0, 0, 0); const jt = cyl(pipe, 1.6, -0.05, 0, 0.1, 0.24, mat('#7a7f86', { metal: 0.6, rough: 0.35 }), { rz: Math.PI / 2 }); jt.position.set(1.6, 0, 0); const pd = new THREE.Mesh(new THREE.CircleGeometry(0.7, 20), mat('#6b8aa2', { rough: 0.05, env: 1.8 })); pd.rotation.x = -Math.PI / 2; pd.position.set(1.6, -0.06, 0.1); pd.scale.set(1.4, 1, 1); pipe.add(pd); }
      beds.push({ ...b, group: g, crops, soil, probe, nameBoard: nb }); } }

  // ---- the compost heap, beside the goat's favourite gap in the hedge ------------------------------------------------------------------------
  const compost = group(live, 35.4, Y(35.4, 10.6), 10.6, -0.5); /* at the east edge of its square (19, 12), nearest the orchard (QUESTIONS.md) */ compost.name = 'compost'; compost.userData.kind = 'compost'; { const W5 = mat('#7a5a3a', { tex: 'planks', rough: 0.9 }); for (const [x, z, w, d] of [[0, -1.4, 3.2, 0.12], [-1.6, 0, 0.12, 2.8], [1.6, 0, 0.12, 2.8]]) box(compost, x, 0, z, w, 0.9, d, W5, { tile: 0.8 });
    const heap = new THREE.Mesh(new THREE.SphereGeometry(1.4, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#5a3e24', { tex: 'soil', rough: 1, bump: 3 })); heap.scale.set(1, 0.6, 0.85); heap.castShadow = heap.receiveShadow = true; compost.add(heap); compost.heap = heap;
    for (let i = 0; i < 14; i++) box(compost, (hash(i) - 0.5) * 2, 0.5 + hash(i, 2) * 0.3, (hash(i, 3) - 0.5) * 1.6, 0.2, 0.04, 0.12, mat(['#8a9a3a', '#c07a2a', '#6a8a2a'][i % 3], { rough: 0.9 }), { ry: hash(i, 5) * 6, cast: false }); } toys.push(compost);

  // ---- the orchard: apple trees in rows that run north to south ------------------------------------------------------------------------
  const trees = []; const ORX = [40, 46.5, 53, 59.5, 66], ORZ = [-26, -20.5, -15, -9.5, -4, 1.5, 7]; let ti2 = 0;
  for (const x of ORX) for (const z of ORZ) { if ((x > 63 && z < -20) || (x < 41 && z > 5)) continue; const t = appleTree(live, x + (hash(x, z) - 0.5) * 0.8, Y(x, z), z + (hash(z, x) - 0.5) * 0.8, autumn, ti2++); trees.push(t); toys.push(t); }
  // fallen leaves in autumn
  if (autumn) { const LV = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.14, 0.1), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: 0.9 }), 5000), M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color(), r = rnd(31); let k = 0;
    for (let i = 0; i < 5000; i++) { const x = 34 + r() * 40, z = -30 + r() * 45; if (r() < 0.3 && Math.abs(x - 53) < 2) continue; e.set(-Math.PI / 2 + (r() - 0.5) * 0.5, r() * 6, 0); q.setFromEuler(e); M.compose(new THREE.Vector3(x, Y(x, z) + 0.015, z), q, new THREE.Vector3(1, 1, 1).multiplyScalar(0.8 + r() * 0.8)); LV.setMatrixAt(k, M); c.set(AUTUMN.leaf[Math.floor(r() * 4)]).offsetHSL(0, 0, (r() - 0.5) * 0.1); LV.setColorAt(k, c); k++; }
    LV.count = k; LV.receiveShadow = true; root.add(LV); }
  // the beehives at the orchard's north edge
  for (let i = 0; i < 4; i++) { const hv = group(stat, 48 + i * 2, Y(48, -33), -33); for (let j = 0; j < 3; j++) box(hv, 0, 0.3 + j * 0.3, 0, 0.6, 0.3, 0.6, mat(['#e9e1cf', '#d9c9a6', '#cfdccb'][j], { tex: 'planks', rough: 0.85 })); box(hv, 0, 1.2, 0, 0.75, 0.1, 0.75, mat('#7a8088', { rough: 0.5, metal: 0.4 })); for (const s2 of [-1, 1]) box(hv, s2 * 0.25, 0, 0, 0.08, 0.3, 0.6, DARKWOOD); }

  // ---- the pumpkin patch --------------------------------------------------------------------------------------------------------------
  { const pp = PLACES.pumpkins; box(stat, pp.x, Y(pp.x, pp.z) - 0.2, pp.z, pp.wide - 2, 0.26, pp.deep - 2, mat('#5a4028', { tex: 'soil', rough: 1, bump: 2 }), { tile: 2.4, cast: false });
    const r = rnd(5); for (let i = 0; i < 40; i++) { const x = pp.w + 2 + r() * (pp.wide - 4), z = pp.n + 2 + r() * (pp.deep - 4); if (autumn) pumpkin(stat, { at: [x, Y(x, z) + 0.05, z], size: 0.18 + r() * 0.16 }); for (let j = 0; j < 3; j++) plant(stat, 'pumpkin', { at: [x + (r() - 0.5) * 1.2, Y(x, z) + 0.05, z + (r() - 0.5) * 1.2], scale: 2.6, autumn, seed: i * 3 + j }); } }

  // ---- Long Field: rows running east to west, the great oak, the scarecrow, the muddy dip -----------------------------------------------------
  const lf = PLACES.longField; const oak = { group: null }, puddles = [];
  { const soilM = mat(autumn ? '#7a6040' : '#4e3622', { tex: 'soil', rough: 0.95, bump: 3, env: autumn ? 0.5 : 1.1 }); const fy = (x, z) => Y(x, z);
    // the soil, in strips so that it follows the fall of the ground
    for (let z = lf.n + 1; z < lf.s - 1; z += 3) { const g = group(stat, lf.x, fy(lf.x, z + 1.5), z + 1.5); box(g, 0, -0.25, 0, lf.wide - 2, 0.3, 3.05, soilM, { tile: 1.2, cast: false, turnTex: false }); }
    // crops in rows (left out where the weed patch is, which a level fills itself); autumn shows stubble
    const r = rnd(11), kinds = ['cabbage', 'carrot', 'lettuce', 'kale', 'cabbage', 'bean', 'leek']; let rowN = 0;
    for (let z = lf.n + 2.2; z < lf.s - 1.6; z += 1.7, rowN++) { const kind = kinds[rowN % kinds.length]; for (let x = lf.w + 2; x < lf.e - 2; x += kind === 'bean' ? 1.4 : 0.95) { if (x > WEED_PATCH.x0 - 1.6 && x < WEED_PATCH.x0 + 12.6 && z > WEED_PATCH.rows[0] - 1.2 && z < WEED_PATCH.rows[3] + 1.2) continue; if (Math.hypot(x - OAK[0], z - OAK[1]) < 4) continue;
        if (autumn) { if (r() < 0.6) box(stat, x, fy(x, z), z, 0.04, 0.18, 0.04, mat('#c4a462', { rough: 1 }), { cast: false }); continue; }
        plant(stat, kind, { at: [x + (r() - 0.5) * 0.2, fy(x, z), z], scale: kind === 'bean' ? 1.4 : 1.6, seed: rowN * 100 + x }); } }
    // the muddy dip: wet dark soil and puddles that shine
    const dip = PLACES.dip; const mud = new THREE.Mesh(new THREE.CircleGeometry(1, 28), mat('#3e2a1a', { tex: 'earth', rough: 0.35, env: 1.6, bump: 1.6 })); mud.rotation.x = -Math.PI / 2; mud.scale.set(6.5, 3.2, 1); mud.position.set(dip.x, fy(dip.x, dip.z) - 0.08, dip.z); mud.receiveShadow = true; stat.add(mud);
    for (const [px, pz, sx, sz] of [[-30.6, 20.2, 0.9, 0.45], [-28.4, 22.6, 1.4, 0.6], [-25.6, 19.4, 0.7, 0.35], [-33.6, 23.2, 1.0, 0.5], [-22, 16, 0.8, 0.4], [-44, 12.5, 1.1, 0.5]]) { const pdl = new THREE.Mesh(new THREE.CircleGeometry(1, 24), new THREE.MeshPhysicalMaterial({ color: '#6c879c', roughness: 0.02, metalness: 0.1, envMapIntensity: 2.2, clearcoat: 1 })); pdl.rotation.x = -Math.PI / 2; pdl.scale.set(sx, sz, 1); pdl.position.set(px, fy(px, pz) - 0.06, pz); stat.add(pdl); pdl.userData.kind = 'puddle'; puddles.push(pdl); }
    // the great oak: its shade lies over the west end of the rows. The sun at 10:00 is in the south-east, so the oak's real shadow would fall
    // north-west of it; a dappled shade is laid on the ground over the west third of the weed patch instead (QUESTIONS.md, choice 1)
    oak.group = bigOak(live, OAK[0], fy(...OAK), OAK[1], autumn); toys.push(oak.group);
    { const st = canvasTex(256, 256, (x) => { const g0 = x.createRadialGradient(128, 128, 30, 128, 128, 128); g0.addColorStop(0, 'rgba(0,0,0,0.78)'); g0.addColorStop(0.75, 'rgba(0,0,0,0.6)'); g0.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g0; x.fillRect(0, 0, 256, 256);
        x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 70; i++) { const cx = hash(i, 11) * 256, cy = hash(i, 12) * 256, r = 3 + hash(i, 13) * 9; const g1 = x.createRadialGradient(cx, cy, 0, cx, cy, r); g1.addColorStop(0, 'rgba(0,0,0,0.85)'); g1.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g1; x.fillRect(cx - r, cy - r, r * 2, r * 2); } }, { clamp: true });
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: st, transparent: true, depthWrite: false, color: '#10202a', opacity: 0.85, fog: true, polygonOffset: true, polygonOffsetFactor: -2 })); sh.rotation.x = -Math.PI / 2; sh.scale.set(13, 9.5, 1); sh.position.set(-37.4, fy(-37.4, 19.4) + 0.03, 19.4); sh.renderOrder = 1; root.add(sh); oak.shade = sh; }
    // the scarecrow
    const sc = group(live, -39, fy(-39, 15), 15, 0.4); sc.name = 'scarecrow'; sc.userData.kind = 'scarecrow'; { const PO = mat('#6a4a2e', { tex: 'bark', rough: 0.9 }); box(sc, 0, 0, 0, 0.12, 2.3, 0.12, PO); box(sc, 0, 1.5, 0, 1.6, 0.1, 0.1, PO); box(sc, 0, 1.0, 0, 0.6, 0.75, 0.32, mat('#5a6fa0', { rough: 0.95, tex: 'straw', bump: 0.3 })); for (const s2 of [-1, 1]) box(sc, s2 * 0.55, 1.42, 0, 0.5, 0.24, 0.26, mat('#a8462e', { rough: 0.95 }));
      box(sc, 0, 1.75, 0, 0.38, 0.4, 0.34, mat('#d9c29a', { tex: 'straw', rough: 1 })); for (const s2 of [-1, 1]) box(sc, s2 * 0.08, 1.95, 0.172, 0.06, 0.06, 0.01, mat('#2a1d14', { rough: 0.5 }), { cast: false }); box(sc, 0, 1.84, 0.172, 0.14, 0.03, 0.01, mat('#2a1d14', { rough: 0.5 }), { cast: false });
      const hat = group(sc, 0, 2.14, 0); box(hat, 0, 0, 0, 0.7, 0.04, 0.6, mat('#8a6a3a', { tex: 'straw', rough: 1 })); box(hat, 0, 0.02, 0, 0.4, 0.26, 0.36, mat('#8a6a3a', { tex: 'straw', rough: 1 })); sc.hat = hat; for (let i = 0; i < 6; i++) box(sc, (i % 2 ? 1 : -1) * (0.78 + hash(i) * 0.1), 1.38 - (i % 3) * 0.06, 0, 0.12, 0.02, 0.03, STRAW, { cast: false, rz: (hash(i, 2) - 0.5) }); } toys.push(sc);
  }
  // hedges round Long Field and the meadow (olive green, with a little light of their own)
  const HEDGE = mat(P.hedge, { tex: 'leaves', rough: 0.95, bump: 2.2 });
  for (const [x0, z0, x1, z1] of [[-62, -1.5, -10, -1.5], [-62, 31.5, -14, 31.5], [-62.5, -1, -62.5, 31], [-75, -21.5, -29, -21.5], [-6, 1, -6, 30], [-10, -1.5, -10, 2]]) { const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(x1 - x0, z1 - z0); for (let i = 0; i < L; i += 2) { const x = x0 + Math.sin(a) * i, z = z0 + Math.cos(a) * i; if (x > -40 && x < -36 && z > -2 && z < -1) continue; box(stat, x, Y(x, z) - 0.1, z, 1.6, 1.3 + hash(x, z) * 0.5, 2.1, HEDGE, { tile: 1.2, ry: a }); } }
  // ---- the goat paddock, the duck pond, the wildflower meadow --------------------------------------------------------------------------
  { const pd = PLACES.paddock, FENCE = mat('#b8a888', { tex: 'planks', rough: 0.9 }); for (const [x0, z0, x1, z1] of [[pd.w, pd.n, pd.e, pd.n], [pd.w, pd.s, pd.e, pd.s], [pd.w, pd.n, pd.w, pd.s], [pd.e, pd.n, pd.e, pd.s]]) { const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(x1 - x0, z1 - z0); const g = group(stat, (x0 + x1) / 2, Y((x0 + x1) / 2, (z0 + z1) / 2), (z0 + z1) / 2, a); for (const yy of [0.45, 0.85]) box(g, 0, yy, 0, 0.06, 0.1, L, FENCE, { tile: 1 }); for (let i = 0; i <= L; i += 2) box(g, 0, 0, -L / 2 + i, 0.12, 1.05, 0.12, FENCE); }
    const sh = group(stat, pd.x - 3, 0, pd.z - 1.8); box(sh, 0, 0, 0, 2.4, 1.6, 1.6, mat('#9a7a5a', { tex: 'boards', rough: 0.9 }), { tile: 1 }); const rf = box(sh, 0, 1.6, 0, 2.8, 0.1, 2, mat('#7a3a2a', { tex: 'slate', rough: 0.8 })); rf.rotation.x = 0.2; }
  { const pond = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshPhysicalMaterial({ color: '#4f7f8f', roughness: 0.04, envMapIntensity: 2, clearcoat: 1 })); pond.rotation.x = -Math.PI / 2; pond.scale.set(7.2, 4.4, 1); pond.position.set(-42, Y(-42, -15) + 0.12, -15); pond.receiveShadow = true; stat.add(pond); pond.userData.kind = 'puddle'; puddles.push(pond);
    for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, x = -42 + Math.cos(a) * 7.4, z = -15 + Math.sin(a) * 4.6; if (i % 3 === 0) for (let j = 0; j < 4; j++) box(stat, x + (hash(i, j) - 0.5), Y(x, z), z + (hash(j, i) - 0.5), 0.04, 0.7 + hash(i, j) * 0.6, 0.04, mat('#6a8a3a', { rough: 0.9 }), { cast: false }); } }
  { const md = PLACES.meadow, r = rnd(19), n = 1400, geo = new THREE.BoxGeometry(0.09, 0.05, 0.09), inst = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.8 }), n), M = new THREE.Matrix4(), c = new THREE.Color(); const FL = autumn ? ['#d9c6b4', '#a8789a', '#c08a6a'] : ['#f4f1ea', '#e07aa0', '#9a7ad6', '#6a8ae0', '#e8873a'];
    for (let i = 0; i < n; i++) { const x = md.w + r() * md.wide, z = md.n + r() * md.deep; M.makeTranslation(x, Y(x, z) + 0.3 + r() * 0.25, z); inst.setMatrixAt(i, M); c.set(FL[Math.floor(r() * FL.length)]); inst.setColorAt(i, c); } stat.add(inst); }

  // ---- the stream along the south edge, and the woods beyond ----------------------------------------------------------------------------
  { const pts = STREAM.map(([x, z]) => new THREE.Vector3(x, 0, z)), curve = new THREE.CatmullRomCurve3(pts), N = 120, P2 = [], idx = [];
    for (let i = 0; i <= N; i++) { const p = curve.getPoint(i / N), t = curve.getTangent(i / N), nx = -t.z, nz = t.x, w = 2.2 + Math.sin(i * 0.3) * 0.5, y = Math.min(Y(p.x, p.z), -4) - 0.9; P2.push(p.x + nx * w, y, p.z + nz * w, p.x - nx * w, y, p.z - nz * w); if (i < N) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P2, 3)); geo.setIndex(idx); geo.computeVertexNormals(); const w = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({ color: '#4f7a88', roughness: 0.06, envMapIntensity: 2, clearcoat: 1, side: THREE.DoubleSide })); stat.add(w); }

  // ---- the far land: woods, Florence's house, Eco Town, Power City, the Sky Tower ------------------------------------------------------
  buildFar(stat, autumn, glows);
  // ---- strings of lanterns from the barn to the farmhouse (warm orange and cream, never yellow) -----------------------------------------
  const lanterns = []; const LANT = new THREE.MeshStandardMaterial({ color: '#f6d9b8', emissive: '#ff9a4a', emissiveIntensity: 0, roughness: 0.5 }); glows.push({ m: LANT, day: 0, night: 3.2 });
  const strings = [[[-6.2, 5.2, -12], [18.6, 4.6, -15.5]], [[-6.2, 5.2, -18], [18.6, 4.6, -21]], [[-6.2, 4.8, -8], [18.6, 4.4, -10.5]]];
  for (const [a, b] of strings) { const n = 16; for (let i = 0; i <= n; i++) { const k = i / n, x = a[0] + (b[0] - a[0]) * k, z = a[2] + (b[2] - a[2]) * k, y = a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * 0.9; if (i > 0) { const px = a[0] + (b[0] - a[0]) * (i - 1) / n, pz = a[2] + (b[2] - a[2]) * (i - 1) / n, py = a[1] + (b[1] - a[1]) * (i - 1) / n - Math.sin((i - 1) / n * Math.PI) * 0.9; const L = Math.hypot(x - px, y - py, z - pz); const wire = cyl(live, 0, 0, 0, 0.008, L, mat('#2a2622', { rough: 0.6 }), { seg: 4, cast: false }); wire.position.set((x + px) / 2, (y + py) / 2, (z + pz) / 2); wire.lookAt(x, y, z); wire.rotateX(Math.PI / 2); }
      if (i > 0 && i < n) { const lg = group(live, x, y - 0.12, z); lg.userData.kind = 'lantern'; ball(lg, 0, 0, 0, 0.11, LANT, { sy: 1.25, seg: 12, seg2: 10, cast: false }); cyl(lg, 0, 0.12, 0, 0.04, 0.05, mat('#3a2a22', { rough: 0.5 }), { cast: false }); lanterns.push(lg); toys.push(lg); } } }
  // a few warm lights for the lanterns (a light for every lantern would be too many; one in every few gives the pools of light)
  for (let i = 1; i < lanterns.length; i += 3) { const l = new THREE.PointLight('#ffa860', 0, 11, 1.4); l.position.copy(lanterns[i].position); root.add(l); lights.push({ l, night: 5.5 }); }
  // the stable's porch light and a lamp on the barn
  { const l = new THREE.PointLight('#ffb070', 0, 16, 1.4); l.position.set(-5.6, 5.4, -15); root.add(l); lights.push({ l, night: 5 }); const lm = new THREE.MeshStandardMaterial({ color: '#efe6d6', emissive: '#ffb070', emissiveIntensity: 0 }); glows.push({ m: lm, day: 0, night: 3 }); box(stat, -6.6, 5.4, -15, 0.3, 0.25, 0.4, lm, { cast: false }); }
  // inside the barn a warm glow at night
  { const l = new THREE.PointLight('#ffa860', 0, 18, 1.3); l.position.set(-12, 3.6, -15); root.add(l); lights.push({ l, night: 8 }); }

  // ---- shafts of low sun through the barn's doors, with dust in them (Training Table); shafts(k) shows them from 0 to 1 -------------------------
  const shaftG = group(root); shaftG.visible = false; const dust = []; { const sun = (s.look && s.look.sun) ? s.look.sun.clone() : new THREE.Vector3(1, 0.3, 0); const into = sun.clone().negate(); into.y = Math.min(into.y, -0.12); into.normalize();
    const st = canvasTex(64, 256, (x) => { const g0 = x.createLinearGradient(0, 0, 0, 256); g0.addColorStop(0, 'rgba(255,255,255,0.9)'); g0.addColorStop(0.6, 'rgba(255,255,255,0.35)'); g0.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g0; x.fillRect(0, 0, 64, 256); const g1 = x.createLinearGradient(0, 0, 64, 0); g1.addColorStop(0, 'rgba(0,0,0,1)'); g1.addColorStop(0.25, 'rgba(0,0,0,0)'); g1.addColorStop(0.75, 'rgba(0,0,0,0)'); g1.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-out'; x.fillStyle = g1; x.fillRect(0, 0, 64, 256); }, { clamp: true });
    const SM = new THREE.MeshBasicMaterial({ map: st, color: '#ffcf96', transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    for (let i = 0; i < 9; i++) { const z = -17.2 + i * 0.6 + (hash(i, 3) - 0.5) * 0.3, y = 0.6 + hash(i, 4) * 3.6, L = 9 + hash(i, 5) * 4; const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5 + hash(i, 6) * 0.6, L), SM); m.geometry.translate(0, -L / 2, 0); m.position.set(-6.9, y, z); const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), into); m.quaternion.copy(q); m.rotateY(hash(i, 7) * 3); m.renderOrder = 4; shaftG.add(m); }
    const DM = new THREE.MeshBasicMaterial({ color: '#fff0d8', transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }); for (let i = 0; i < 140; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.012, 4, 3), DM); const k = hash(i, 21); d.position.set(-7 + into.x * k * 9, 0.5 + hash(i, 22) * 3.8 + into.y * k * 9, -17.4 + hash(i, 23) * 4.8); d.userData.p = d.position.clone(); shaftG.add(d); dust.push(d); } }
  const shafts = (k) => { shaftG.visible = k > 0.01; shaftG.children.forEach((m) => { if (m.material.opacity !== undefined && m.geometry.type === 'PlaneGeometry') m.material.opacity = 0.22 * k; }); };
  // ---- the brazier in the yard, lit for the supper; brazier(on) ---------------------------------------------------------------------------
  const braz = group(live, 8.6, 0, -11.2); braz.visible = false; braz.userData.kind = 'brazier'; const flames = []; { const IRON = mat('#2a2624', { metal: 0.6, rough: 0.5 }); for (let i = 0; i < 3; i++) { const a = i * 2.1; const l = box(braz, Math.cos(a) * 0.3, 0, Math.sin(a) * 0.3, 0.05, 0.7, 0.05, IRON); l.rotation.set(Math.sin(a) * 0.2, 0, -Math.cos(a) * 0.2); }
    cyl(braz, 0, 0.6, 0, 0.4, 0.3, IRON, { r2: 0.5, open: true, side: THREE.DoubleSide }); cyl(braz, 0, 0.62, 0, 0.36, 0.05, new THREE.MeshStandardMaterial({ color: '#3a1a0a', emissive: '#ff5a1a', emissiveIntensity: 2 }), { cast: false });
    const FM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffa040').multiplyScalar(2.2), transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }); for (let i = 0; i < 7; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.1 + hash(i) * 0.08, 0.5 + hash(i, 2) * 0.3, 6), FM); f.position.set((hash(i, 3) - 0.5) * 0.4, 0.95, (hash(i, 4) - 0.5) * 0.4); braz.add(f); flames.push(f); }
    const fl = new THREE.PointLight('#ff8a3a', 0, 12, 1.5); fl.position.set(0, 1.3, 0); braz.add(fl); braz.light = fl; } toys.push(braz);
  const brazier = (on) => { braz.visible = !!on; braz.light.intensity = on ? 7 : 0; };

  // ---- mist lying in the fields at dawn ---------------------------------------------------------------------------------------------------
  const mist = group(root); { const mt = canvasTex(256, 256, (x) => { for (let i = 0; i < 40; i++) { const cx = 20 + hash(i) * 216, cy = 40 + hash(i, 2) * 176, r = 30 + hash(i, 3) * 60; const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 256, 256); } }, { clamp: true });
    for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ map: mt, transparent: true, depthWrite: false, opacity: 0, color: '#fff2ea', fog: true })); m.rotation.x = -Math.PI / 2; m.rotation.z = hash(i) * 6; const x = -72 + hash(i, 4) * 64, z = 4 + hash(i, 5) * 34; m.position.set(x, Y(x, z) + 0.4 + (i % 3) * 0.45, z); m.renderOrder = 3; mist.add(m); } }
  const setMist = (k) => mist.children.forEach((m, i) => { m.material.opacity = k * (0.55 + (i % 3) * 0.15); m.visible = k > 0.01; });

  // ---- dew and the look of the time ---------------------------------------------------------------------------------------------------
  const setNight = (k) => { for (const g of glows) g.m.emissiveIntensity = g.day + (g.night - g.day) * k; for (const l of lights) l.l.intensity = l.night * k; };
  const look = s.look; setNight(look ? look.night : 0); setMist(look ? look.mist : 0);
  // ---- merge the still parts into few meshes ---------------------------------------------------------------------------------------------
  merge(stat, { name: 'farm-still' });

  // ---- named places and spots for people and robots -----------------------------------------------------------------------------------
  const places = {}; for (const [k, a] of Object.entries(PLACES)) places[k] = { ...a, y: Y(a.x, a.z) };
  places.barnDoors = { x: -6.9, y: 0, z: -15 }; places.oak = { x: OAK[0], y: Y(...OAK), z: OAK[1] }; places.board = { x: -6.6, y: 1.8, z: -15 - 2.6 - 1.9 };
  let tLast = 0;
  const tick = (t, dt = 0.016) => { tLast = t; pump.wheel.rotation.z -= dt * pump.speed * 3; pump.speed += (0.6 - pump.speed) * Math.min(1, dt * 0.5);
    if (flag.cloth) { const p = flag.cloth.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 0.75; p.setZ(i, Math.sin(t * 3 + x * 3.2) * 0.1 * x); } p.needsUpdate = true; }
    vane.spin.rotation.y = Math.sin(t * 0.2) * 0.3 + (vane.extra || 0); if (vane.extra) vane.extra *= 0.97;
    for (const tr of trees) tr.tick(t); oak.group.tick && oak.group.tick(t); for (const l of lanterns) l.rotation.z = Math.sin(t * 1.1 + l.position.x) * 0.04 + (l.userData.swing || 0) * Math.sin(t * 6); lanterns.forEach((l) => { if (l.userData.swing) l.userData.swing *= 0.97; });
    mist.children.forEach((m, i) => { m.position.x += Math.sin(t * 0.05 + i) * 0.004; });
    if (shaftG.visible) dust.forEach((d, i) => { const p = d.userData.p; d.position.set(p.x + Math.sin(t * 0.3 + i) * 0.15, p.y + Math.sin(t * 0.2 + i * 1.7) * 0.2, p.z + Math.cos(t * 0.25 + i) * 0.15); });
    if (braz.visible) { flames.forEach((f, i) => { f.scale.y = 0.8 + Math.sin(t * 9 + i * 2) * 0.25 + Math.sin(t * 23 + i) * 0.1; f.rotation.z = Math.sin(t * 5 + i) * 0.15; }); braz.light.intensity = 6.5 + Math.sin(t * 13) * 0.6 + Math.sin(t * 7.3) * 0.5; } };
  return { group: root, places, spots: SPOTS, ground: Y, setClock, setNight, setMist, shafts, brazier, flag, lanterns, doors, board, pump, pumpToy, vane, trees, oak: oak.group, scarecrow: live.getObjectByName('scarecrow'), compost, trough, puddles, beds, toys, tick, season };
}
// (proud plan F1) a smooth value noise for the soft patches of meadow green, and the soft step that turns it into patches with soft edges
const vnoise = (x, z) => { const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi, sx = fx * fx * (3 - 2 * fx), sz = fz * fz * (3 - 2 * fz);
  const a = hash(xi + 71, zi + 13), b = hash(xi + 72, zi + 13), c = hash(xi + 71, zi + 14), d = hash(xi + 72, zi + 14), top = a + (b - a) * sx, bot = c + (d - c) * sx; return top + (bot - top) * sz; };
const PATCH_LO = 0.56, PATCH_HI = 0.66; const smoothPatch = (v) => { const t = Math.max(0, Math.min(1, (v - PATCH_LO) / (PATCH_HI - PATCH_LO))); return t * t * (3 - 2 * t); };
const PATCH_C = new THREE.Color();
const inArea = (a, x, z, m = 0) => x > a.w - m && x < a.e + m && z > a.n - m && z < a.s + m;

// Rosa's electric market truck: a small cab-forward truck in the farm's green, tailgate down, with room for ten crates on its bed.
// truck(parent, { at, turn, crates }) gives the group, with bed (where crates go, 2.6 by 1.7, top at bedY), lights (the headlamps, turned on with lights(k)) and setCrates(n)
export function truck(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0]), o.turn || 0); g.name = 'truck'; g.userData.kind = 'truck'; const BODY = mat('#2f7a5c', { clear: true, rough: 0.35 }), DARK = mat('#22282c', { rough: 0.6 }), CHROME = mat('#c9ced2', { metal: 0.9, rough: 0.2 });
  // the truck faces +z; the bed is behind the cab
  for (const [x, z] of [[-0.95, 1.4], [0.95, 1.4], [-0.95, -1.3], [0.95, -1.3]]) { const w = cyl(g, x, 0.42, z, 0.42, 0.32, DARK, { rz: Math.PI / 2, seg: 20 }); w.position.set(x, 0.42, z); cyl(g, x + Math.sign(x) * 0.17, 0.42, z, 0.2, 0.02, CHROME, { rz: Math.PI / 2, seg: 16 }).position.set(x + Math.sign(x) * 0.17, 0.42, z); }
  box(g, 0, 0.45, 0, 2.0, 0.3, 4.6, DARK); rbox(g, 0, 0.7, 1.55, 2.1, 1.9, 1.5, 0.22, BODY); const glass = mat('#2a3a48', { rough: 0.05, env: 1.8, clear: true }); box(g, 0, 1.55, 2.31, 1.8, 0.8, 0.02, glass, { cast: false }); for (const s2 of [-1, 1]) box(g, s2 * 1.06, 1.6, 1.6, 0.02, 0.6, 0.9, glass, { cast: false });
  box(g, 0, 0.9, -1.0, 2.1, 0.12, 2.9, mat('#8a6a46', { tex: 'planks', rough: 0.85 }), { tile: 1 }); for (const s2 of [-1, 1]) box(g, s2 * 1.02, 1.02, -1.0, 0.08, 0.4, 2.9, BODY); box(g, 0, 1.02, 0.42, 2.1, 0.5, 0.08, BODY);
  const gate = group(g, 0, 1.02, -2.45); box(gate, 0, -0.4, 0, 2.1, 0.4, 0.08, BODY); gate.rotation.x = 0; g.tailgate = gate;
  sign(g, 'Market truck', 0, 1.25, -2.52, 1.4, { ink: '#f4ecd8', size: 54, ry: Math.PI });
  const lm = new THREE.MeshStandardMaterial({ color: '#fff4e0', emissive: '#ffe2b0', emissiveIntensity: 0.2 }); for (const s2 of [-1, 1]) { const l = cyl(g, s2 * 0.72, 0.95, 2.3, 0.14, 0.06, lm, { rx: Math.PI / 2, cast: false }); l.position.set(s2 * 0.72, 0.95, 2.31); box(g, s2 * 0.85, 0.85, -2.5, 0.22, 0.14, 0.04, new THREE.MeshStandardMaterial({ color: '#7a1a14', emissive: '#ff3020', emissiveIntensity: 0.3 }), { cast: false }); }
  const beams = []; for (const s2 of [-1, 1]) { const sl = new THREE.SpotLight('#ffe6c0', 0, 40, 0.5, 0.6, 1.2); sl.position.set(s2 * 0.72, 0.95, 2.4); sl.target.position.set(s2 * 0.72, 0, 14); g.add(sl, sl.target); beams.push(sl); }
  g.lights = (k) => { lm.emissiveIntensity = 0.2 + k * 3; beams.forEach((b) => { b.intensity = k * 30; }); };
  const crates = []; g.setCrates = (n, fill) => { crates.forEach((c) => g.remove(c)); crates.length = 0; for (let i = 0; i < n; i++) { const c = crate(g, { at: [-0.6 + (i % 2) * 1.2 - 0.0, 0.96 + Math.floor(i / 6) * 0.42, -2.0 + (Math.floor(i / 2) % 3) * 0.75], fill }); crates.push(c); } }; g.setCrates(o.crates ?? 10, o.fill);
  g.bedY = 0.96; return g; }
// a wooden crate, 0.9 by 0.6 and 0.4 high, optionally full of apples or tomatoes of one colour
export function crate(parent, o = {}) { const g = group(parent, ...(o.at || [0, 0, 0]), o.turn || 0); g.userData.kind = 'crate'; const W = mat('#b08452', { tex: 'planks', rough: 0.85 });
  for (const s2 of [-1, 1]) { box(g, 0, 0, s2 * 0.29, 0.9, 0.4, 0.03, W); box(g, s2 * 0.44, 0, 0, 0.03, 0.4, 0.58, W); } box(g, 0, 0.0, 0, 0.88, 0.03, 0.58, W);
  if (o.fill) { const m = mat(o.fill, { clear: true, rough: 0.35 }); for (let i = 0; i < 18; i++) ball(g, -0.32 + (i % 6) * 0.13, 0.3, -0.18 + Math.floor(i / 6) * 0.18, 0.065, m, { seg: 10, seg2: 8 }); }
  if (o.text) sign(g, o.text, 0, 0.2, 0.31, 0.8, { size: 52, ink: '#3a2a1a' }); return g; }

// standing points for each level's camera (from the briefs); a level may use its own
export const SPOTS = {
  opening: { camera: [6.5, 1.15, -15.2], pip: [4.3, 0, -15.6], nell: [3.9, 0, -14.0], biscuit: [5.0, 0, -13.7], joe: [-5.6, 0, -18.1] },
};

// ---- trees ------------------------------------------------------------------------------------------------------------------------------
function appleTree(p, x, y, z, autumn, i) { const g = group(p, x, y, z, hash(i, 9) * 6); g.userData.kind = 'tree'; g.name = `appleTree${i}`; const BARK = mat('#6a5038', { tex: 'bark', rough: 0.95, bump: 2 });
  // a short trunk that leans a little and flares at the foot, and four limbs that run up into the crown
  shapedTrunk(g, BARK, { h: 1.25, w0: 0.46, w1: 0.3, lean: (hash(i) - 0.5) * 0.12, roots: 4, seed: i });
  for (let k = 0; k < 4; k++) { const a = k * 1.57 + hash(i, k) * 0.8, b = box(g, 0, 0, 0, 0.17, 1.25, 0.17, BARK, { tile: 0.8 }); b.geometry.translate(0, 0, 0); b.position.set(Math.cos(a) * 0.22, 1.15, Math.sin(a) * 0.22); b.rotation.set(Math.sin(a) * 0.75, 0, -Math.cos(a) * 0.75); }
  const crown = group(g, 0, 2.45, 0); const cols = autumn ? AUTUMN.leaf : SUMMER.leaf;
  crownBlocks(crown, { rx: 1.95, ry: 1.2, rz: 1.95, n: 85, s0: 0.42, s1: 0.78, cols, seed: 101 + i * 7, light: autumn ? '#e8a446' : '#8cc455' });
  // the apples hang on the outside of the crown's lower half; in summer they are small and green
  const apples = []; const kinds = autumn ? ['red', 'red', 'russet', 'greening', 'red'] : ['unripe']; for (let k = 0; k < (autumn ? 22 : 12); k++) { const a = hash(i, k * 5) * Math.PI * 2, uy = -0.62 + hash(k, i * 2) * 0.7, ring = Math.sqrt(1 - uy * uy), h = 2.45 + uy * 1.2 - 0.1, r = ring * 1.95 * 1.18 + 0.08, kind = kinds[k % kinds.length];
    const t = kind === 'red' ? { colour: 'red', size: 'medium', skin: 'smooth' } : kind === 'russet' ? { colour: 'brown', size: 'medium', skin: 'rough', kind: 'russet' } : kind === 'greening' ? { colour: 'green', size: 'big', skin: 'smooth', kind: 'greening' } : { colour: 'green', size: 'small', skin: 'smooth' };
    const ap = apple(g, t, { at: [Math.cos(a) * r, h, Math.sin(a) * r], scale: 1.6, kind: t.kind, autumn }); ap.userData.kind = 'apple'; apples.push(ap); }
  g.apples = apples; g.crown = crown; let wob = 0; g.shake = () => { wob = 1; }; g.tick = (t) => { crown.rotation.z = Math.sin(t * 0.9 + i) * 0.012 + Math.sin(t * 14) * 0.05 * wob; crown.rotation.x = Math.cos(t * 0.7 + i) * 0.01; wob *= 0.96; }; return g; }
function bigOak(p, x, y, z, autumn) { const g = group(p, x, y, z, 0.4); g.name = 'oak'; g.userData.kind = 'tree'; const BARK = mat('#5a4636', { tex: 'bark', rough: 0.95, bump: 3 });
  // an old, thick trunk that narrows as it rises, with buttress roots, and five great limbs that fork into the crown
  shapedTrunk(g, BARK, { h: 4.4, w0: 1.55, w1: 1.0, lean: 0.04, roots: 7, rootW: 0.75, seed: 3, knots: true });
  for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 + 0.3, L = 3.4 + hash(k, 1) * 0.8; const limb = group(g, Math.cos(a) * 0.35, 3.9, Math.sin(a) * 0.35); limb.rotation.set(Math.sin(a) * 0.8, 0, -Math.cos(a) * 0.8);
    box(limb, 0, 0, 0, 0.62, L * 0.55, 0.62, BARK, { tile: 1 }); const fork = group(limb, 0, L * 0.5, 0); for (const s2 of [-1, 1]) { const f = box(fork, 0, 0, 0, 0.36, L * 0.55, 0.36, BARK, { tile: 1 }); f.rotation.z = s2 * 0.45; } }
  const crown = group(g, 0, 7.4, 0); const cols = autumn ? ['#a8662a', '#c2802e', '#8a5a26', '#6f7a2e', '#b8702c'] : ['#3d6f2c', '#4a7f30', '#355f28', '#567f34', '#44782e'];
  crownBlocks(crown, { rx: 7.2, ry: 3.4, rz: 6.6, n: 300, s0: 0.8, s1: 1.6, cols, seed: 7, light: autumn ? '#d99a3e' : '#6f9e3c', lobes: 6 });
  g.crown = crown; let wob = 0; g.shake = () => { wob = 1; }; g.tick = (t) => { crown.rotation.z = Math.sin(t * 0.5) * 0.006 + Math.sin(t * 12) * 0.02 * wob; wob *= 0.96; }; return g; }
// a tomato vine in a pot, climbing its string
function vine(p, x, y, z, h, autumn, i) { const LF = mat('#3f8a34', { tex: 'leaves', rough: 0.8, bump: 1.5, side: THREE.DoubleSide }); cyl(p, x, y, z, 0.014, h + 0.4, mat('#5f8a3a', { rough: 0.9 }), { seg: 4, cast: false });
  // a full vine: leaf clusters of several small leaves all the way up, and trusses of tomatoes, red below and green above
  const LF2 = mat('#4f9a3a', { tex: 'leaves', rough: 0.8, bump: 1.5, side: THREE.DoubleSide });
  for (let k = 0; k < 9; k++) { const yy = y + 0.05 + k * h / 9, a = k * 2.4 + i; for (let j = 0; j < 4; j++) { const b = a + j * 1.6, rr = 0.07 + hash(i + k, j) * 0.1; box(p, x + Math.cos(b) * rr, yy + j * 0.03, z + Math.sin(b) * rr, 0.17 + hash(k, j + i) * 0.08, 0.015, 0.11, (j % 2 ? LF2 : LF), { ry: -b, rz: 0.25 + hash(j, k) * 0.4, cast: j === 0 }); } }
  for (let k = 0; k < 3; k++) { const yy = y + 0.25 + k * 0.38, a = k * 2 + i; for (let j = 0; j < 3; j++) ball(p, x + Math.cos(a) * 0.12 + (j - 1) * 0.045, yy - j * 0.04, z + Math.sin(a) * 0.12, 0.042, mat(k === 2 ? '#7fae3a' : k === 1 && j === 2 ? '#e07a2c' : '#d33a2c', { clear: true }), { seg: 10, seg2: 8 }); } }
// the trunk of a tree: stacked blocks that narrow and lean a little as they rise, with root blocks sloping out at the foot
function shapedTrunk(g, BARK, { h, w0, w1, lean = 0, roots = 4, rootW = 0.2, seed = 0, knots = false }) { const n = 5; let x = 0;
  for (let k = 0; k < n; k++) { const w = w0 + (w1 - w0) * (k / (n - 1)), seg = h / n; box(g, x, k * seg - 0.02, 0, w, seg + 0.04, w * (0.92 + hash(seed, k) * 0.1), BARK, { tile: 0.8, ry: hash(seed + k, 2) * 0.25 }); x += lean * seg; }
  for (let k = 0; k < roots; k++) { const a = k / roots * Math.PI * 2 + hash(seed, k) * 0.5, L = w0 * (0.7 + hash(k, seed) * 0.5); const r = box(g, Math.cos(a) * w0 * 0.55, -0.1, Math.sin(a) * w0 * 0.55, L, rootW + w0 * 0.15, rootW + w0 * 0.12, BARK, { tile: 0.8 }); r.rotation.set(0, -a, Math.PI * 0.12); }
  if (knots) for (let k = 0; k < 5; k++) { const a = hash(seed, k + 9) * 6.28, yy = 0.8 + hash(k, 11) * (h - 1.4); box(g, Math.cos(a) * w0 * 0.46, yy, Math.sin(a) * w0 * 0.46, 0.34, 0.3, 0.34, BARK, { tile: 0.6, ry: a }); } }
// a crown of many smaller leafy blocks in a rounded shape, thicker at the outside, darker underneath and lighter on top; joined by colour
function crownBlocks(crown, { rx, ry, rz, n, s0, s1, cols, seed, light, lobes = 0 }) { const r = rnd(seed), LIGHT = mat(light, { tex: 'leaves', rough: 0.85, bump: 2.5, env: 0.6 }), M = cols.map((c) => mat(c, { tex: 'leaves', rough: 0.9, bump: 2.5, env: 0.55 }));
  const centres = [[0, 0, 0]]; for (let k = 0; k < lobes; k++) { const a = k / lobes * Math.PI * 2 + r(); centres.push([Math.cos(a) * rx * 0.55, (r() - 0.3) * ry * 0.5, Math.sin(a) * rz * 0.55]); }
  for (let k = 0; k < n; k++) { const c = centres[k % centres.length], sc = k % centres.length === 0 ? 1 : 0.55; let ux = r() * 2 - 1, uy = r() * 2 - 1, uz = r() * 2 - 1; const L = Math.hypot(ux, uy, uz) || 1; ux /= L; uy /= L; uz /= L; const t = 0.5 + 0.5 * Math.sqrt(r());
    let px = c[0] + ux * rx * t * sc, py = c[1] + uy * ry * t * sc, pz = c[2] + uz * rz * t * sc; if (py < -ry * 0.55) py = -ry * 0.55 + r() * 0.2; const s = s0 + r() * (s1 - s0), top = py > ry * 0.35 && r() < 0.6;
    box(crown, px, py - s / 2, pz, s, s * (0.8 + r() * 0.3), s, top ? LIGHT : M[Math.floor(r() * M.length)], { tile: 1, ry: r() * 1.5, rx: (r() - 0.5) * 0.3, rz: (r() - 0.5) * 0.3 }); }
  merge(crown, { name: 'crown' }); }
// the net over bed 5
let NET = null; function netTex() { if (NET) return NET; NET = canvasTex(64, 64, (x) => { x.fillStyle = '#000'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#fff'; for (let i = 0; i < 64; i += 8) { x.fillRect(i, 0, 2, 64); x.fillRect(0, i, 64, 2); } }, { data: true }); NET.repeat.set(10, 5); return NET; }
// the team's flag: the badge on a field of the robots' white with a navy edge
const FT = {}; function flagTex(e) { const k = e || 'none'; if (FT[k]) return FT[k]; return (FT[k] = canvasTex(256, 170, (x) => { x.fillStyle = '#f4efe4'; x.fillRect(0, 0, 256, 170); x.fillStyle = '#2b3a55'; x.fillRect(0, 0, 256, 14); x.fillRect(0, 156, 256, 14); if (e) x.drawImage(emblemTex(e).userData.canvas, 78, 35, 100, 100); else { x.fillStyle = '#c9c0ae'; x.font = '800 30px Georgia'; x.textAlign = 'center'; x.fillText('Robot Farm', 128, 96); } })); }

// ---- the far land --------------------------------------------------------------------------------------------------------------------
function buildFar(p, autumn, glows) {
  const r = rnd(3), far = group(p);
  // woods: clumps of dark rounded blocks, paler with distance (the haze does the rest)
  // woods: soft rounded clumps, low-faceted balls overlapping so that they read as tree canopies, not boxes; paler with distance (the haze does the rest)
  const woodC = autumn ? ['#7a7434', '#9a7434', '#6a6a30', '#a8823c'] : ['#4a7a36', '#3f6e32', '#5a8a3e', '#4f8238'];
  const WM = woodC.map((c) => mat(c, { tex: 'leaves', rough: 1, env: 0.35 }));
  const wood = (cx, cz, n, rad) => { for (let i = 0; i < n; i++) { const a = r() * Math.PI * 2, d = Math.sqrt(r()) * rad, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, s = 2.6 + r() * 3, y = farY(x, z); ball(far, x, y + s * 0.45, z, s, WM[Math.floor(r() * WM.length)], { seg: 7, seg2: 5, sy: 0.8, cast: false }); } };
  wood(150, 150, 90, 60); wood(-200, 120, 55, 45); wood(-260, -180, 65, 50); wood(220, -200, 40, 35); wood(-120, -240, 40, 40); wood(330, 110, 40, 40); wood(-330, 20, 55, 45);
  // hedgerow trees scattered along the field edges: a soft crown on a thin trunk
  for (let i = 0; i < 160; i++) { const a = r() * Math.PI * 2, d = 120 + r() * 380, x = Math.cos(a) * d * 1.1, z = Math.sin(a) * d, s = 1.8 + r() * 1.6, y = farY(x, z); if (Math.abs(z + 45) < 8) continue; ball(far, x, y + s * 1.1, z, s, WM[i % WM.length], { seg: 7, seg2: 5, sy: 0.85, cast: false }); box(far, x, y - 0.5, z, 0.45, s * 0.9, 0.45, mat('#4a3a2a'), { cast: false }); }
  // houses: small blocks with roofs; Florence's house has a light on
  const home = (x, z, s, roof, lit) => { const y = farY(x, z); box(far, x, y - 0.5, z, 6 * s, 4 * s, 5 * s, mat('#efe6d2', { rough: 0.9 }), { cast: false }); const rf = box(far, x, y + 3.4 * s, z, 6.4 * s, 0.4 * s, 5.4 * s, mat(roof, { rough: 0.8 }), { cast: false }); for (const s2 of [-1, 1]) { const r2 = box(far, x, y + 3.4 * s, z + s2 * 1.35 * s, 6.6 * s, 0.4 * s, 3.1 * s, mat(roof, { rough: 0.8 }), { cast: false }); r2.rotation.x = s2 * 0.6; } rf.visible = false;
    if (lit) { const wm = new THREE.MeshStandardMaterial({ color: '#3a3a40', emissive: '#ffb066', emissiveIntensity: 1.2 }); glows.push({ m: wm, day: 1.2, night: 3 }); box(far, x - 3.05 * s, y + 1 * s, z, 0.1, 1.2 * s, 1.4 * s, wm, { cast: false }); } };
  home(FAR.florence[0], FAR.florence[1], 1.3, '#4a6fb5', true);
  for (let i = 0; i < 26; i++) home(FAR.ecoTown[0] + (r() - 0.5) * 90, FAR.ecoTown[1] + (r() - 0.5) * 70, 1 + r() * 0.5, ['#c8643f', '#3f78b5', '#2e9b5a', '#b5553a'][i % 4]);
  // Power City on the northern horizon: towers and turbines, small
  for (let i = 0; i < 9; i++) { const x = FAR.powerCity[0] + (i - 4) * 18 + (r() - 0.5) * 6, z = FAR.powerCity[1] + (r() - 0.5) * 30, h = 18 + r() * 40, y = farY(x, z); box(far, x, y - 1, z, 9, h, 9, mat(['#c9d2da', '#aeb9c4', '#dfe6ea'][i % 3], { rough: 0.6, env: 0.8 }), { cast: false }); }
  for (let i = 0; i < 7; i++) { const x = FAR.powerCity[0] - 120 + i * 40, z = FAR.powerCity[1] + 40 + (i % 2) * 20, y = farY(x, z); const t = group(far, x, y, z); cyl(t, 0, 0, 0, 0.8, 34, mat('#f2f2ee', { rough: 0.5 }), { r2: 0.5, cast: false }); const bl = group(t, 0, 34, 1); bl.userData.blade = true; for (let k = 0; k < 3; k++) { const b = box(bl, 0, 0, 0, 1.2, 16, 0.4, mat('#f2f2ee', { rough: 0.5 }), { cast: false }); const pv = group(bl); pv.rotation.z = k * Math.PI * 2 / 3 + i; pv.add(b); } }
  // the Sky Tower of Sky Routes, far to the north-east, with tiny drones round it
  { const [x, z] = FAR.skyTower, y = farY(x, z); box(far, x, y - 1, z, 6, 70, 6, mat('#efe4cc', { rough: 0.6 }), { cast: false }); const top = box(far, x, y + 66, z, 16, 2.4, 16, mat('#e9dfcc', { rough: 0.6 }), { cast: false }); box(far, x, y + 68, z, 11, 5, 11, mat('#8fc8c8', { rough: 0.1, env: 1.6 }), { cast: false }); const lm = new THREE.MeshStandardMaterial({ color: '#ff8a4a', emissive: '#ff7a3a', emissiveIntensity: 1.5 }); glows.push({ m: lm, day: 1.2, night: 4 }); box(far, x, y + 73.5, z, 1.2, 1.2, 1.2, lm, { cast: false }); }
  // the glow of the city to the east at night
  { const gm = new THREE.MeshBasicMaterial({ color: '#ffb880', transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }); const glow = new THREE.Mesh(new THREE.SphereGeometry(140, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), gm); glow.position.set(FAR.cityGlow[0], -10, FAR.cityGlow[1]); glow.scale.set(1.3, 0.35, 1); p.add(glow); glows.push({ m: { set emissiveIntensity(v) { gm.opacity = v * 0.05; } }, day: 0, night: 1 }); }
}
// the far ground's height, matching the big ground mesh
function farY(x, z) { const ex = x / 92, ez = z / 74, out = Math.max(0, Math.hypot(ex, ez) - 1); const hill = Math.sin(x * 0.012 + 1) * Math.cos(z * 0.01) * 6 + Math.sin(x * 0.031 + z * 0.02) * 2.5; let y = (hill * Math.min(1, out * 1.5) + Math.pow(Math.min(out, 3), 1.2) * 9) * Math.min(1, out * 2); if (z > 40 && z < 140 && x > -120 && x < 200) y -= 4 * Math.min(1, out * 2); return y; }
