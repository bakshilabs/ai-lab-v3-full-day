// The one shared town of Sky Routes, built from the level kit's blocks at one fixed scale. Every level uses this town, and no level builds its own.
// The layout comes from layout.js, which holds the numbers of SHARED-DISTRICT-BRIEF.md and DIRECTION.md section 4.
//
//   districtLook({ time, view })  gives the sky, haze, sun and glow for a time of day (8 to 20) and a view ('street' or 'high'), in the form that the kit's newScene takes
//   applyLook(s, look, o)          puts a look on a scene made by newScene: the sun from the right direction, the haze colour, the sky, the glow (see README.md)
//   buildDistrict(parent, options) builds the town inside `parent` and gives back what a level needs
//
// This module is thin on purpose. It makes no camera, no activity and no interface. East is +x and south is +z.
import { B, M, blk, group, texBox, tileMat, patTex, wallMat, hash, dimLeaves, THREE } from '../../level-kit/blocks.js';
import { drawSky, tw } from '../../level-kit/stage.js';
import { SQ, COLS, ROWS, toWorld, toSquare, inPlot, kindAt, groundAt, ROADS, HILL_HOMES, PLACES, POINTS, SITES, AREAS, CLOSED, HEIGHTS } from './layout.js';
import { pad, taxiStop, aeroplane, heron, nurse, teacher, ranger, pilot, grandmother, crew, baker, child } from './craft.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ca = new THREE.Color(), cb = new THREE.Color();
const mix = (a, b, t) => '#' + ca.set(a).lerp(cb.set(b), clamp(t)).getHexString();
const mixList = (a, b, t) => a.map((c, i) => mix(c, b[i], t));

// ---- the look: sky, haze and light (DIRECTION.md section 5) --------------------------------------------------------------------------
const DAY = ['#2f86d8', '#8fc8f0', '#eaf6ff'], DUSK = ['#3a3f8f', '#c7709a', '#ffb36b'], NIGHT = ['#141a3c', '#2b3470', '#5a4f8a'];
// where the sun is, as a direction from the ground, at each hour; the look blends between them (see QUESTIONS.md for the hours the direction does not give)
const SUNS = [[8, [60, 35, 55]], [9, [62, 45, 52]], [12, [0, 95, 28]], [15, [-55, 60, 50]], [17.5, [-90, 34, 8]], [20, [-40, 80, 30]]];
// three stages: the day look (to 16:00), the dusk look (17:30) and the night look (20:00); `stage` is 0 for day, 1 for dusk and 2 for night
function stageOf(t) { return t <= 16 ? 0 : t <= 17.5 ? (t - 16) / 1.5 : 1 + (t - 17.5) / 2.5; }
const by = (s, day, dusk, night) => (s <= 1 ? day + (dusk - day) * s : dusk + (night - dusk) * (s - 1));
const byC = (s, day, dusk, night) => (s <= 1 ? mix(day, dusk, s) : mix(dusk, night, s - 1));
export function districtLook({ time = 9, view = 'street' } = {}) {
  const t = clamp(time, 8, 20), s = stageOf(t), sky = s <= 1 ? mixList(DAY, DUSK, s) : mixList(DUSK, NIGHT, s - 1);
  let k = 0; while (k < SUNS.length - 2 && t > SUNS[k + 1][0]) k++; const [t0, a] = SUNS[k], [t1, b] = SUNS[k + 1], f = clamp((t - t0) / (t1 - t0));
  const d = new THREE.Vector3(...a.map((v, i) => v + (b[i] - v) * f)).normalize().multiplyScalar(120);
  const daySun = t <= 12 ? '#fff3d6' : mix('#fff3d6', '#ffe9c0', (t - 12) / 3);
  const night = t <= 16 ? 0 : t <= 17.5 ? 0.6 * (t - 16) / 1.5 : 0.6 + 0.4 * (t - 17.5) / 2.5;
  return {
    time: t, view, skies: [sky, sky, sky], sky,
    haze: view === 'high' ? 0.0006 : 0.0022, hazeColour: byC(s, '#dcefff', mix(DUSK[1], DUSK[2], 0.5), mix(NIGHT[1], NIGHT[2], 0.5)),
    sun: [d.x, d.y, d.z], sunColour: byC(s, daySun, '#ffb36b', '#8fa4e8'), sunPower: by(s, 3.2, 2.8, 0.5),
    skyLight: byC(s, '#e2ecff', '#ffd9b8', '#6a7cc8'), groundLight: byC(s, '#e0c090', '#d8a888', '#2c3260'), lightPower: by(s, 1.4, 1.7, 0.55),
    bloom: by(s, 0.45, 0.6, 0.8), night,
  };
}
// Puts a look on a scene made by the kit's newScene: the sun 150 units out from `centre` [x, z] in the look's direction, shadows deep enough to cover
// the whole town, the haze colour of the direction, the sky, the light from the sky and the glow. `half` changes the width of the shadows if given.
// A level calls it once after newScene, and again whenever it moves the time of day.
export function applyLook(s, look, { centre = [-3, -3], half } = {}) {
  const [cx, cz] = centre, d = new THREE.Vector3(...look.sun).normalize(), sh = s.sun.shadow.camera;
  s.sun.position.set(cx + d.x * 150, d.y * 150, cz + d.z * 150); s.sun.target.position.set(cx, 0, cz); s.sun.target.updateMatrixWorld();
  s.sun.color.set(look.sunColour); s.sun.intensity = look.sunPower; sh.far = 400; if (half) Object.assign(sh, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75 }); sh.updateProjectionMatrix();
  s.hemi.color.set(look.skyLight); s.hemi.groundColor.set(look.groundLight); s.hemi.intensity = look.lightPower;
  drawSky(0, 0, look.skies); if (s.scene.fog) { s.scene.fog.color.set(look.hazeColour); s.scene.fog.density = look.haze; }
  s.bloom = look.bloom; return s;
}

// ---- the colours (DIRECTION.md section 5). Nothing here is yellow: the clock figures are the only yellow in the town -------------------
export const COLOURS = {
  grass: ['#8fcf6a', '#7cc05a'], meadow: '#a9d977', fields: ['#b9dc7a', '#a6d06a'], pave: '#e6dccb', road: '#5b5d68', line: '#f4f1e6', outer: '#93c96f',
  water: '#4fb0e6', deep: '#3a98d4', reeds: '#6fa84f', walls: ['#f6f3ea', '#dfe3e8', '#f3e2c4'], roofs: ['#5aa9e6', '#ff8a2a', '#2bb3a3', '#6d7684'], glass: '#9fd8ee',
  shaft: '#f6f3ea', band: '#ff8a2a', room: '#7fd0e8', figures: '#ffd23f', clockFace: '#1f2a44', depotWall: '#dfe3e8', depotRoof: '#3b4a66', circle: '#f4f1e6',
  hospital: '#f6f3ea', cross: '#e5484d', schoolWall: '#e9a66b', schoolRoof: '#c9573f', steps: ['#8fcf6a', '#9ad674', '#a6dd80'], rock: '#c9b79a', navy: '#1f2a44', dark: '#3b4a66',
};
const K = COLOURS, LEAF = ['#58b24a', '#47a03f', '#6fbf4f', '#3f9a48'], DOORS = ['#2f86d8', '#e5484d', '#2bb3a3', '#8a63e6', '#3b4a66', '#ff8a2a'];
const rectOf = (c1, r1, c2, r2) => ({ x1: (c1 - 14.5) * SQ, x2: (c2 - 13.5) * SQ, z1: (r1 - 11.5) * SQ, z2: (r2 - 10.5) * SQ });

// ---- the ground: one picture for the whole grid, 64 pixels to a square -----------------------------------------------------------------
const PX = 64, U = PX / SQ, X0 = -87, Z0 = -69;
function drawGround() {
  const cv = document.createElement('canvas'); cv.width = COLS * PX; cv.height = ROWS * PX; const x = cv.getContext('2d');
  const px = (wx) => (wx - X0) * U, pz = (wz) => (wz - Z0) * U, fill = (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
  const wrect = (col, x1, z1, x2, z2) => fill(col, px(x1), pz(z1), (x2 - x1) * U, (z2 - z1) * U);
  const flecks = (c, r, col, n = 16) => { for (let i = 0; i < n; i++) fill(hash(c * 7 + i, r * 3) > 0.5 ? mix(col, '#ffffff', 0.12) : mix(col, '#2f5a20', 0.12), c * PX + Math.floor(hash(c + i * 1.3, r) * 60), r * PX + Math.floor(hash(r + i * 2.1, c) * 56), 2, 5); };
  const paving = (c, r, col = K.pave) => { fill(col, c * PX, r * PX, PX, PX); x.fillStyle = mix(col, '#8a7a60', 0.16); for (let k = 0; k <= PX; k += 16) { x.fillRect(c * PX + k, r * PX, 1, PX); x.fillRect(c * PX, r * PX + k, PX, 1); } };
  const isRoad = (c, r) => kindAt(c, r) === 'road';
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const k = kindAt(c, r), a = c * PX, b = r * PX, chk = K.grass[(c + r) % 2];
    if (!k) { fill(K.outer, a, b, PX, PX); continue; }
    if (k === 'water') { x.clearRect(a, b, PX, PX); continue; }
    if (k === 'grass' || k === 'homes' || k === 'hill' || k === 'wood' || k === 'park') { fill(chk, a, b, PX, PX); flecks(c, r, chk); }
    else if (k === 'fields') { for (let s = 0; s < PX; s += 16) fill(K.fields[Math.floor((a + s) / 16) % 2], a + s, b, 16, PX); for (let s = 4; s < PX; s += 8) fill('rgba(80,110,40,0.12)', a, b + s, PX, 1); }
    else if (k === 'meadow') { fill(K.meadow, a, b, PX, PX); flecks(c, r, K.meadow, 10); const FL = ['#ffffff', '#f28bb8', '#b79ae0', '#7fb8ff', '#ffffff']; for (let i = 0; i < 22; i++) fill(FL[Math.floor(hash(c * 5 + i, r * 11) * 5)], a + Math.floor(hash(i, c * r + 3) * 61), b + Math.floor(hash(c + i * 3.7, r) * 61), 3, 3); }
    else if (k === 'airfield' && r === 13) fill('#5f6673', a, b, PX, PX);
    else if (k === 'school' && r === 14) paving(c, r, '#efe6d6');
    else if (k === 'road') fill(K.road, a, b, PX, PX);
    else paving(c, r);
  }
  // the roads: a dashed middle line, except where two roads meet
  const inRoads = (c, r) => Object.values(ROADS).filter(([c1, r1, c2, r2]) => c >= c1 && c <= c2 && r >= r1 && r <= r2).length;
  for (const [c1, r1, c2, r2] of Object.values(ROADS)) { const q = rectOf(c1, r1, c2, r2), along = c2 > c1;
    for (let t = (along ? q.x1 : q.z1) + 1; t < (along ? q.x2 : q.z2) - 1; t += 4) { const wx = along ? t + 1 : (q.x1 + q.x2) / 2, wz = along ? (q.z1 + q.z2) / 2 : t + 1, s = toSquare(wx, wz);
      if (!isRoad(s.c, s.r) || inRoads(s.c, s.r) > 1) continue; if (along) wrect(K.line, t, wz - 0.1, t + 2, wz + 0.1); else wrect(K.line, wx - 0.1, t, wx + 0.1, t + 2); } }
  // pavements 1 wide on each side of Tower Road and Long Street, taken from the neighbouring squares, with a kerb line
  const walk = (c, r, x1, z1, x2, z2) => { const k = kindAt(c, r); if (!k || k === 'road' || k === 'water') return; wrect(K.pave, x1, z1, x2, z2); x.fillStyle = mix(K.pave, '#8a7a60', 0.16); for (let t = (x2 - x1 > 1 ? x1 : z1); t < (x2 - x1 > 1 ? x2 : z2); t += 1.5) { if (x2 - x1 > 1) x.fillRect(px(t), pz(z1), 1, U); else x.fillRect(px(x1), pz(t), U, 1); } };
  for (let r = 1; r <= 20; r++) { const z = (r - 11) * SQ; walk(16, r, 14, z - 3, 15, z + 3); walk(18, r, 21, z - 3, 22, z + 3); }
  for (let c = 0; c < COLS; c++) { const xx = (c - 14) * SQ; walk(c, 10, xx - 3, -4, xx + 3, -3); walk(c, 12, xx - 3, 3, xx + 3, 4); }
  // the lane of Old Town, 3 wide along z = 27, and the path through Kite Park
  wrect('#eadfca', 45, 25.5, 63, 28.5); wrect('#eadfca', -21, 17, 9, 19); wrect('#eadfca', -7, 9, -5, 27);
  // the playground's painted games: hopscotch, a ring and a square for four
  x.strokeStyle = '#ffffff'; x.lineWidth = 2; for (let k = 0; k < 4; k++) x.strokeRect(px(-37.4), pz(16 + k * 1.1), 1.1 * U, 1.1 * U); x.strokeStyle = '#ff8a2a'; x.beginPath(); x.arc(px(-31.5), pz(18), 1.5 * U, 0, 7); x.stroke();
  x.strokeStyle = '#2f86d8'; x.strokeRect(px(-29.6), pz(16.4), 2.4 * U, 2.4 * U); x.beginPath(); x.moveTo(px(-28.4), pz(16.4)); x.lineTo(px(-28.4), pz(18.8)); x.moveTo(px(-29.6), pz(17.6)); x.lineTo(px(-27.2), pz(17.6)); x.stroke();
  // the runway: white edges, a dashed middle line, the bars at its west end and its number, which reads to an aeroplane coming from the west
  wrect('#f4f1e6', 57, 9.35, 81, 9.6); wrect('#f4f1e6', 57, 14.4, 81, 14.65); for (let t = 63; t < 80; t += 4) wrect('#f4f1e6', t, 11.9, t + 2, 12.1);
  for (let k = 0; k < 6; k++) wrect('#f4f1e6', 57.5, 10 + k * 0.78, 59.3, 10.4 + k * 0.78);
  x.save(); x.translate(px(60.6), pz(12)); x.rotate(Math.PI / 2); x.fillStyle = '#f4f1e6'; x.font = '700 30px "DejaVu Sans", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('09', 0, 0); x.restore();
  // the dotted red line along the middle of the meadow, 0.4 wide, from x = 24 to the runway at x = 57
  for (let t = 24; t < 57; t += 2) wrect(K.cross, t, 14.8, t + 1, 15.2);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 16; return tex;
}

// ---- the town ------------------------------------------------------------------------------------------------------------------------------
// options: hour, minute (the clock), night (0 to 1), people (false leaves out every person and child), pads (site numbers), colour (the fleet's colour), stops (false leaves out the taxi stops)
export function buildDistrict(parent, options = {}) {
  const g = new THREE.Group(); g.name = 'district'; parent.add(g);
  const b = (p, x, z, w, d, y, h, hex, o = {}) => B(p, x, z, w, d, y, h, hex, { raw: true, ...o });
  const glow = (hex, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) });
  const lit = [];   // [material, day colour or null, the most it glows] for setNight
  const WIN = new THREE.MeshLambertMaterial({ color: K.glass, map: patTex('pane'), emissive: new THREE.Color('#ffbf80'), emissiveIntensity: 0 }); lit.push(['emit', WIN, 1.5]);
  const winBox = (p, x, z, w, d, y, h) => blk(p, x, z, w, d, y, h, K.glass, { shadow: false, mat: WIN });
  const tree = (p, x, z, k = 1, y = 0) => { const t = group(p, x, y, z), c = LEAF[Math.floor(hash(x * 1.3, z * 0.7) * 4)]; b(t, 0, 0, 0.5 * k, 0.5 * k, 0, 2.2 * k, '#8a5a34', { tex: 'bark' }); b(t, 0, 0, 2.7 * k, 2.7 * k, 1.9 * k, 2.1 * k, c, { tex: 'leaf' }); b(t, 0.2 * k, -0.1 * k, 1.8 * k, 1.8 * k, 4 * k, 1.2 * k, c, { tex: 'leaf' }); return t; };
  const bench = (p, x, z, turn = 0, y = 0) => { const q = group(p, x, y, z); q.rotation.y = turn; b(q, 0, 0, 1.8, 0.6, 0.45, 0.12, '#c98a5a', { tex: 'board' }); b(q, 0, -0.26, 1.8, 0.1, 0.57, 0.45, '#c98a5a', { tex: 'board' }); for (const s of [-0.75, 0.75]) b(q, s, 0, 0.12, 0.5, 0, 0.45, K.dark); return q; };

  // the ground of the plot, the land around it, the lake in its basin
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(COLS * SQ, ROWS * SQ), new THREE.MeshLambertMaterial({ map: drawGround(), alphaTest: 0.5 }));
  ground.rotation.x = -Math.PI / 2; ground.position.set(X0 + COLS * SQ / 2, 0, Z0 + ROWS * SQ / 2); ground.receiveShadow = true; g.add(ground);
  { const OUT = tileMat('grass', K.outer), R = 700, x1 = X0, x2 = X0 + COLS * SQ, z1 = Z0, z2 = Z0 + ROWS * SQ;
    for (const [x, z, w, d] of [[0, z1 - R / 2, 2 * R, R], [0, z2 + R / 2, 2 * R, R], [x1 - R / 2, (z1 + z2) / 2, R, z2 - z1], [x2 + R / 2, (z1 + z2) / 2, R, z2 - z1]]) { const m = texBox(g, x, z, w, d, -0.6, 0.6, OUT, 5, 5); m.castShadow = false; }
    // far hills: low stepped green mounds turned to face the town, so that they read as land and not as walls
    for (let k = 0; k < 18; k++) { const a = (k + hash(k, 7) * 0.4) / 18 * Math.PI * 2, rr = 270 + hash(k, 2) * 50, h = 2.5 + hash(k, 5) * 4, col = mix("#78b85a", "#cfe6f2", 0.15), q = group(g, Math.sin(a) * rr, 0, Math.cos(a) * rr); q.rotation.y = a;
      for (let st = 0; st < 3; st++) b(q, 0, 0, 110 - st * 32, 60 - st * 16, -0.5 + st * h, h + 0.5, mix(col, '#ffffff', st * 0.06), { shadow: false }); } }
  const lake = PLACES.lake;
  { b(g, lake.x, lake.z, lake.w, lake.d, -1.6, 1.0, K.deep, { shadow: false });
    const wc = document.createElement('canvas'); wc.width = 256; wc.height = 128; const wx = wc.getContext('2d'), gr = wx.createRadialGradient(128, 64, 10, 128, 64, 130); gr.addColorStop(0, K.deep); gr.addColorStop(1, K.water); wx.fillStyle = gr; wx.fillRect(0, 0, 256, 128);
    wx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 26; i++) wx.fillRect(Math.floor(hash(i, 3) * 240), Math.floor(hash(i, 7) * 124), 10 + Math.floor(hash(i, 9) * 12), 2);
    const wt = new THREE.CanvasTexture(wc); wt.colorSpace = THREE.SRGBColorSpace; const water = new THREE.Mesh(new THREE.PlaneGeometry(lake.w, lake.d), new THREE.MeshLambertMaterial({ map: wt })); water.rotation.x = -Math.PI / 2; water.position.set(lake.x, -0.3, lake.z); water.receiveShadow = true; g.add(water);
    for (const [x, z, w, d] of [[lake.x, lake.z1 + 0.12, lake.w, 0.24], [lake.x, lake.z2 - 0.12, lake.w, 0.24], [lake.x1 + 0.12, lake.z, 0.24, lake.d], [lake.x2 - 0.12, lake.z, 0.24, lake.d]]) b(g, x, z, w, d, -0.6, 0.6, K.rock, { shadow: false });
    // the rim of reeds, left open where the jetty's walkway reaches the west shore
    const spots = []; const edge = (x, z) => { if (Math.abs(z - PLACES.jetty.z) < 1.4 && x < lake.x1 + 2) return; spots.push([x + (hash(x, z) - 0.5) * 0.4, z + (hash(z, x) - 0.5) * 0.4]); };
    for (let t = lake.x1 + 0.6; t < lake.x2 - 0.4; t += 0.55) { edge(t, lake.z1 + 0.6 + hash(t, 1) * 0.5); edge(t, lake.z2 - 0.6 - hash(t, 2) * 0.5); }
    for (let t = lake.z1 + 0.6; t < lake.z2 - 0.4; t += 0.55) { edge(lake.x1 + 0.6 + hash(t, 3) * 0.5, t); edge(lake.x2 - 0.6 - hash(t, 4) * 0.5, t); }
    const isl = PLACES.reedIsland; for (let k = 0; k < 40; k++) { const a = k / 40 * Math.PI * 2; spots.push([isl.x + Math.cos(a) * 2.3, isl.z + Math.sin(a) * 2.3]); }
    const reeds = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 1, 0.16), M(K.reeds, { raw: true }), spots.length), mm = new THREE.Matrix4();
    spots.forEach(([x, z], i) => { const h = 0.7 + hash(x * 3, z * 5) * 0.8; mm.makeScale(1, h, 1).setPosition(x, -0.3 + h / 2, z); reeds.setMatrixAt(i, mm); }); reeds.castShadow = true; g.add(reeds);
    // the reed island, 5 across, and the jetty 5 by 5 over the water with its walkway to the west shore
    const island = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.7, 0.5, 28), tileMat('grass', '#7cbf5a')); island.position.set(isl.x, -0.1, isl.z); island.receiveShadow = true; g.add(island);
    const j = PLACES.jetty, deck = tileMat('board', '#c98a5a'); texBox(g, j.x, j.z, j.w, j.d, 0.25, 0.25, deck, 1.2, 1.2); texBox(g, (lake.x1 + j.x1) / 2, j.z, j.x1 - lake.x1 + 0.4, 1.6, 0.25, 0.25, deck, 1.2, 1.2);
    for (const [x, z] of [[j.x1 + 0.3, j.z1 + 0.3], [j.x2 - 0.3, j.z1 + 0.3], [j.x1 + 0.3, j.z2 - 0.3], [j.x2 - 0.3, j.z2 - 0.3]]) b(g, x, z, 0.35, 0.35, -0.9, 1.15, '#8a5a34'); }

  // ---- Lookout Hill: three steps of grass with rock faces, one box to a square -------------------------------------------------------------
  { const rock = M(K.rock, { raw: true });
    for (let r = 4; r <= 6; r++) for (let c = 2; c <= 7; c++) { if (!inPlot(c, r)) continue; const w = toWorld(c, r), h = groundAt(w.x, w.z); if (!h) continue;
      const top = tileMat('grass', K.steps[h / 3 - 1]), m = new THREE.Mesh(new THREE.BoxGeometry(SQ, h, SQ), [rock, rock, top, rock, rock, rock]); m.position.set(w.x, h / 2, w.z); m.castShadow = m.receiveShadow = true; g.add(m); }
    const ht = PLACES.hillTop; tree(g, ht.x2 - 1.6, ht.z1 + 1.6, 1.1, 9); bench(g, ht.x2 - 1.2, ht.z + 1.5, -Math.PI / 2, 9); }

  // ---- homes: 4.5 by 4.5 with a door, two windows, a stepped roof in one of the four roof colours, and a chimney or a planter --------------
  // No two neighbouring homes share a roof colour: the colour of the home on square (c, r) is number (c + 2r) mod 4.
  const homes = [];
  function home(c, r, { y = 0, low = false, face = 0, dz = 0, deep = 4.5 } = {}) {
    const w = toWorld(c, r), p = group(g, w.x, y, w.z + dz), i = c * 3 + r, wall = K.walls[i % 3], roof = K.roofs[(c + 2 * r) % 4], wh = low ? 2.5 : 3.5, tile = tileMat('tile', roof);
    p.rotation.y = face; if (i % 2) texBox(p, 0, 0, 4.5, deep, 0, wh, tileMat('board', wall), 1.6, 0.8); else b(p, 0, 0, 4.5, deep, 0, wh, wall);
    texBox(p, 0, 0, 5, deep + 0.5, wh, 0.5, tile, 1.6, 1.6); texBox(p, 0, 0, 3.6, deep - 0.9, wh + 0.5, 0.5, tile, 1.6, 1.6); texBox(p, 0, 0, 2.2, Math.max(1, deep - 2.3), wh + 1, 0.5, tile, 1.6, 1.6);
    b(p, -1.1, deep / 2 + 0.04, 1.0, 0.1, 0, 1.9, DOORS[i % 6]); winBox(p, 1.1, deep / 2 + 0.04, 1.1, 0.08, wh * 0.38, 0.95); winBox(p, 2.29, 0, 0.08, 1.2, wh * 0.38, 0.95);
    if (i % 3 === 0) b(p, 1.2, -0.6, 0.6, 0.6, wh + 0.6, 1.6, K.rock); else { b(p, 1.1, deep / 2 + 0.45, 1.3, 0.5, 0, 0.45, '#c98a5a', { tex: 'board' }); b(p, 1.1, deep / 2 + 0.45, 1.1, 0.35, 0.45, 0.3, '#f0509b', { tex: 'leaf' }); }
    homes.push({ c, r, x: w.x, z: w.z + dz, y, group: p }); return p; }
  for (const [c, r] of HILL_HOMES) { const w = toWorld(c, r); home(c, r, { y: groundAt(w.x, w.z), low: true, dz: -0.6 }); }
  for (const c of [18, 19, 22, 23]) for (const r of [3, 4]) if (inPlot(c, r)) home(c, r);
  for (const c of [2, 6, 7]) for (const r of [15, 16]) if (inPlot(c, r)) home(c, r);
  for (const c of [22, 23, 24]) { home(c, 15, { deep: 3.5, dz: -1.25 }); home(c, 16, { deep: 3.5, dz: 1.25, face: Math.PI }); }   // Old Town: the homes face each other across the lane (see QUESTIONS.md)
  // the greens: two trees at the north edge of the Lakeside green, kept clear of its stop and its pad site
  { const lg = PLACES.lakesideGreen; tree(g, lg.x1 + 0.6, lg.z1 + 0.6, 0.9); tree(g, lg.x2 - 0.6, lg.z1 + 0.6, 0.9); }

  // ---- the wood, and a few trees on the plain grass, never within 6 units of a pad site, a taxi stop or the dotted red line ----------------
  for (let r = 7; r <= 8; r++) for (let c = 2; c <= 7; c++) { if (!inPlot(c, r)) continue; const w = toWorld(c, r); tree(g, w.x + (hash(c, r) - 0.5) * 2, w.z + (hash(r, c) - 0.5) * 2, 1.15 + hash(c * 2, r) * 0.35); }
  const keepClear = [...SITES.map((s) => s.at), ...Object.values(POINTS.stops)];
  const nearLine = (x, z) => Math.hypot(x - clamp(x, 24, 57), z - 15) < 6;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { if (kindAt(c, r) !== 'grass' || hash(c * 5.3, r * 2.9) > 0.2) continue; const w = toWorld(c, r), x = w.x + (hash(c, r * 3) - 0.5) * 2.4, z = w.z + (hash(r, c * 3) - 0.5) * 2.4;
    if (keepClear.some((p) => Math.hypot(p[0] - x, p[2] - z) < 6) || nearLine(x, z)) continue; tree(g, x, z, 0.9 + hash(r, c) * 0.4); }

  // ---- North Fields: three white wind turbines 22 tall whose blades turn once in six seconds ------------------------------------------------
  const rotors = PLACES.northFields.turbines.map(([c, r]) => { const w = toWorld(c, r), p = group(g, w.x, 0, w.z); b(p, 0, 0, 1.1, 1.1, 0, 8, '#fbfbf6'); b(p, 0, 0, 0.8, 0.8, 8, 7.6, '#fbfbf6'); b(p, 0, 0, 1.1, 2.4, 15.4, 1.2, '#fbfbf6');
    const rot = group(p, 0, 16, 1.35); b(rot, 0, 0, 0.7, 0.5, -0.35, 0.7, '#dfe3e8'); for (let k = 0; k < 3; k++) { const a = group(rot, 0, 0, 0); a.rotation.z = k * Math.PI * 2 / 3; b(a, 0, 0, 0.55, 0.2, 0.3, 5.7, '#fbfbf6'); } return rot; });
  const turbines = { tick(t) { for (const [k, r] of rotors.entries()) r.rotation.z = -t * Math.PI * 2 / 6 + k; } };

  // ---- the hospital: white, rows of windows, a red cross on its south and east walls, and its round roof pad -------------------------------
  { const h = PLACES.hospital, p = group(g, h.x, 0, h.z - 0.5), cross = (q, x, y, z, alongX) => { const w = alongX ? [3, 0.12] : [0.12, 3], v = alongX ? [1, 0.12] : [0.12, 1]; b(q, x, z, ...w, y - 0.5, 1, K.cross); b(q, x, z, ...v, y - 1.5, 3, K.cross); };
    b(p, 0, 0, 11, 11, 0, 14.7, K.hospital); b(p, 0, 0, 11.3, 11.3, 14.1, 0.6, '#dfe3e8');
    for (let f = 0; f < 4; f++) { const y = 1.4 + f * 3.1; winBox(p, -1, 5.52, 7, 0.08, y, 1.4); winBox(p, 0, -5.52, 9, 0.08, y, 1.4); winBox(p, -5.52, 0, 0.08, 9, y, 1.4); winBox(p, 5.52, 1, 0.08, 7, y, 1.4); }
    cross(p, 3.6, 12.2, 5.58, true); cross(p, 5.58, 12.2, -3.4, false); b(p, 3.6, 5.6, 2.6, 0.1, 0, 2.3, '#9fd8ee'); b(p, 3.6, 6.1, 3.6, 1.2, 2.6, 0.25, '#2bb3a3');
    const hp = group(p, 0, 14.7, 0.5), on = glow('#3ddc84', 2.4); b(hp, 0, 0, 6, 6, 0, 0.1, '#dfe3e8'); const disc = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 0.3, 40), M('#fbfbf6', { raw: true })); disc.position.y = 0.15; disc.receiveShadow = true; hp.add(disc);
    b(hp, 0, 0, 3.2, 0.9, 0.3, 0.02, K.cross, { shadow: false }); b(hp, 0, 0, 0.9, 3.2, 0.3, 0.02, K.cross, { shadow: false });
    for (const [x, z] of [[0, 2.75], [2.75, 0], [0, -2.75], [-2.75, 0]]) blk(hp, x, z, 0.3, 0.3, 0.3, 0.14, '#3ddc84', { shadow: false, mat: on }); }

  // ---- the Glass Towers ------------------------------------------------------------------------------------------------------------------------
  const towerTex = patTex('win').clone(); towerTex.wrapS = towerTex.wrapT = THREE.RepeatWrapping; towerTex.needsUpdate = true;
  const GLASS = new THREE.MeshLambertMaterial({ color: K.glass, map: towerTex, emissive: new THREE.Color('#ffbf80'), emissiveMap: towerTex, emissiveIntensity: 0 }); lit.push(['emit', GLASS, 0.55]);
  // placed off the line from the start view on the hill top (-66, 12.5, -36) to the Sky Tower, so that the tower is not hidden (see QUESTIONS.md)
  for (const [x, z, w, d, h] of [[-12.6, -17.3, 4.6, 4.4, 22], [-5, -25.4, 4, 3.2, 28], [-6.5, -17, 4.4, 3.8, 25]]) { texBox(g, x, z, w, d, 0, h, GLASS, 1.25, 1.5); b(g, x, z, w + 0.3, d + 0.3, 0, 0.9, '#dfe3e8'); b(g, x, z, w + 0.3, d + 0.3, h, 0.5, '#dfe3e8'); b(g, x, z, w * 0.5, d * 0.5, h + 0.5, 1.2, '#dfe3e8');
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b(g, x + sx * w / 2, z + sz * d / 2, 0.36, 0.36, 0, h, '#dfe3e8'); }

  // ---- Tower Square: four trees in planters, six benches, the noticeboard with its face empty ------------------------------------------------
  { for (const [x, z] of [[-0.5, -25], [7, -25.5], [-0.5, -14.5], [7.5, -11]]) { b(g, x, z, 2.2, 2.2, 0, 0.7, '#dfe3e8'); tree(g, x, z, 0.8, 0.7); }
    for (const [x, z, t] of [[2.6, -21.5, 0], [5.4, -21.5, 0], [2.6, -15.5, Math.PI], [5.4, -15.5, Math.PI], [-1.7, -19.8, Math.PI / 2], [-1.7, -17.2, Math.PI / 2]]) bench(g, x, z, t);
    const nb = PLACES.noticeboard, p = group(g, nb.x, 0, nb.z); for (const s of [-1.4, 1.4]) b(p, s, 0, 0.22, 0.22, 0, 2.9, K.dark); b(p, 0, 0, 3.2, 0.3, 1.0, 1.9, K.dark); b(p, 0, 0.16, 2.9, 0.04, 1.15, 1.6, '#f6f0dc', { shadow: false }); b(p, 0, 0, 3.6, 0.7, 2.9, 0.22, '#2bb3a3'); }

  // ---- the Sky Tower: a white shaft, an orange band with a digital clock on each side, a glass control room, a mast with a red light, a glass lift
  const ST = PLACES.skyTower;
  const digitCanvas = document.createElement('canvas'); digitCanvas.width = 320; digitCanvas.height = 192; const digitTex = new THREE.CanvasTexture(digitCanvas); digitTex.colorSpace = THREE.SRGBColorSpace; digitTex.anisotropy = 8;
  const digitMat = new THREE.MeshBasicMaterial({ map: digitTex, toneMapped: false });
  const ROOM = new THREE.MeshLambertMaterial({ color: K.room, transparent: true, opacity: 0.55, emissive: new THREE.Color('#bfe9ff'), emissiveIntensity: 0, depthWrite: false }); lit.push(['emit', ROOM, 0.5]);
  let liftCar;
  { const p = group(g, ST.x, 0, ST.z); b(p, 0, 0, 5, 5, 0, 0.4, '#dfe3e8'); b(p, 0, 0, 4, 4, 0, 30, K.shaft); b(p, 0, 0, 4.3, 4.3, 24, 4, K.band);
    for (let k = 0; k < 4; k++) { const f = group(p, Math.sin(k * Math.PI / 2) * 2.16, 26, Math.cos(k * Math.PI / 2) * 2.16); f.rotation.y = k * Math.PI / 2; const face = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.4), digitMat); f.add(face); }
    b(p, 0, 0, 9.4, 9.4, 29.6, 0.5, '#dfe3e8'); const room = new THREE.Mesh(new THREE.BoxGeometry(9, 3.4, 9), ROOM); room.position.y = 31.8; p.add(room);
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b(p, sx * 4.4, sz * 4.4, 0.3, 0.3, 30.1, 3.4, '#dfe3e8'); for (let k = 0; k < 4; k++) { const d = group(p, Math.sin(k * Math.PI / 2) * 3.2, 30.1, Math.cos(k * Math.PI / 2) * 3.2); d.rotation.y = k * Math.PI / 2; b(d, 0, 0, 3.6, 0.8, 0, 1.0, K.dark); b(d, 0, -0.2, 3.2, 0.5, 1.0, 0.35, '#2f86d8'); }
    b(p, 0, 0, 9.6, 9.6, 33.5, 0.5, '#fbfbf6'); b(p, 0, 0, 4, 4, 34, 0.3, '#fbfbf6'); b(p, 0, 0, 0.25, 0.25, 34, 1.7, '#dfe3e8'); blk(p, 0, 0, 0.45, 0.45, 35.6, 0.4, '#ff4d4d', { shadow: false, mat: glow('#ff4d4d', 2.4) });
    for (const sx of [-0.7, 0.7]) b(p, sx, 2.12, 0.12, 0.24, 0, 29.6, '#dfe3e8');
    liftCar = group(p, 0, 0.4, 2.15 + 0.85); const glassCar = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.4, 1.6), new THREE.MeshLambertMaterial({ color: K.room, transparent: true, opacity: 0.5, depthWrite: false })); glassCar.position.y = 1.2; liftCar.add(glassCar);
    b(liftCar, 0, 0, 1.7, 1.7, 0, 0.15, '#dfe3e8'); b(liftCar, 0, 0, 1.7, 1.7, 2.4, 0.15, '#dfe3e8'); }
  const clock = { hour: options.hour ?? 9, minute: options.minute ?? 0 };
  function setClock(hour, minute = 0) { clock.hour = hour; clock.minute = minute; const x = digitCanvas.getContext('2d'), text = String(Math.floor(hour) % 24).padStart(2, '0') + ':' + String(Math.floor(minute)).padStart(2, '0');
    x.fillStyle = K.clockFace; x.fillRect(0, 0, 320, 192); x.fillStyle = K.figures; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 118px ui-monospace, "DejaVu Sans Mono", Menlo, Consolas, monospace'; x.fillText(text, 160, 100); digitTex.needsUpdate = true; }
  setClock(clock.hour, clock.minute);
  const tower = { x: ST.x, z: ST.z, top: ST.y, clockY: ST.clockY, roomY: ST.roomY, roomTop: ST.roomTop, setClock, clock: () => ({ ...clock }),
    lift: { car: liftCar, height: 0.4, setHeight(y) { this.height = clamp(y, 0.4, 27.2); liftCar.position.y = this.height; } } };

  // ---- the Drone Depot: a pale grey hangar with three wide doors to the south showing the charging racks, and six launch circles on its dark roof
  { const d = PLACES.depot, p = group(g, d.x, 0, d.z - 0.5), W = K.depotWall;
    b(p, 0, -5.35, 11, 0.3, 0, 4.6, W); for (const s of [-1, 1]) b(p, s * 5.35, 0, 0.3, 11, 0, 4.6, W); for (const [x1, x2] of [[-5.5, -5], [-2.2, -1.4], [1.4, 2.2], [5, 5.5]]) b(p, (x1 + x2) / 2, 5.35, x2 - x1, 0.3, 0, 3.6, W); b(p, 0, 5.35, 11, 0.3, 3.6, 1.0, W);
    for (const x of [-3.6, 0, 3.6]) b(p, x, 5.52, 2.8, 0.06, 3.5, 0.12, '#ff8a2a', { shadow: false });
    b(p, 0, 0, 11.3, 11.3, 4.6, 0.4, K.depotRoof); b(p, 0, 0, 10.6, 10.6, 0.02, 0.06, '#c9ced6', { shadow: false });
    const charge = glow('#3ddc84', 2.2); for (const x of [-3.6, 0, 3.6]) { for (const sx of [-1.1, 1.1]) b(p, x + sx, -4.3, 0.14, 1.4, 0, 3.4, '#9aa3b0'); for (const y of [0.6, 1.6, 2.6]) { b(p, x, -4.3, 2.4, 1.4, y, 0.1, '#c9ced6');
      for (const sx of [-0.55, 0.55]) { b(p, x + sx, -4.2, 0.7, 0.7, y + 0.1, 0.28, '#fbfbf6'); blk(p, x + sx, -3.82, 0.16, 0.04, y + 0.15, 0.12, '#3ddc84', { shadow: false, mat: charge }); } } }
    const inside = new THREE.PointLight('#fff4e0', 14, 12, 2); inside.position.set(0, 3.6, 0); p.add(inside);
    const ringMat = M(K.circle, { raw: true }); for (const z of [0.5, 3.9]) for (const x of [-3.4, 0, 3.4]) { const ring = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.2, 40), ringMat); ring.rotation.x = -Math.PI / 2; ring.position.set(x, 5.02, z); p.add(ring); const dot = new THREE.Mesh(new THREE.CircleGeometry(0.22, 20), ringMat); dot.rotation.x = -Math.PI / 2; dot.position.set(x, 5.02, z); p.add(dot); } }

  // ---- Market Row: two shops with striped awnings (the bakery has loaves in its window) and the Market Hall with its flat, empty roof -----------
  { const SHOPS = [[18, '#ff8a2a', K.walls[2]], [19, '#5aa9e6', K.walls[0]]];
    for (const [c, awning, wall] of SHOPS) { const w = toWorld(c, 12), p = group(g, w.x, 0, 6.5); b(p, 0, 0, 5.4, 4.6, 0, 4.6, wall); texBox(p, 0, 0, 5.6, 4.8, 4.6, 0.4, tileMat('tile', K.roofs[c % 4]), 1.6, 1.6);
      b(p, -0.8, -2.28, 2.8, 0.06, 0.6, 2, '#3b3f4f'); b(p, 1.6, -2.32, 1.0, 0.1, 0, 2.2, DOORS[c % 6]); blk(p, -0.8, -2.42, 2.8, 0.04, 0.6, 2, K.glass, { shadow: false, mat: new THREE.MeshLambertMaterial({ color: K.glass, transparent: true, opacity: 0.3, depthWrite: false }) });
      b(p, -0.8, -2.4, 2.8, 0.18, 0.55, 0.1, '#dfe3e8');
      if (c === 18) for (let k = 0; k < 4; k++) b(p, -1.9 + k * 0.72, -2.38, 0.55, 0.18, 0.65, 0.3, '#c98a4a');   // the bakery's loaves
      for (let k = 0; k < 6; k++) b(p, -2.25 + k * 0.9, -2.9, 0.9, 1.2, 2.85, 0.14, k % 2 ? '#fbfbf6' : awning); b(p, 0, -3.5, 5.4, 0.08, 2.5, 0.4, awning); }
    const mh = PLACES.marketHall, p = group(g, mh.x, 0, mh.z); b(p, 0, 0, 11, 5, 0, 5.7, K.walls[2]); b(p, 0, 0, 11.2, 5.2, 5.7, 0.3, K.roofs[3]);
    for (const x of [-4, -2, 2, 4]) winBox(p, x, -2.54, 1.3, 0.08, 1.8, 2.4); b(p, 0, -2.54, 2.2, 0.1, 0, 2.8, '#2bb3a3'); b(p, 0, -2.9, 3.4, 0.8, 3.1, 0.2, '#ff8a2a'); for (const x of [-4, 0, 4]) winBox(p, x, 2.54, 1.6, 0.08, 2, 2); }

  // ---- the fire station: a block 10 by 10 and 6 tall with two red doors facing Tower Road ----------------------------------------------
  { const f = PLACES.fireStation, p = group(g, f.x, 0, f.z); b(p, 0, 0, 10, 10, 0, 5.6, K.walls[1]); b(p, 0, 0, 10.2, 10.2, 5.6, 0.4, K.roofs[3]); b(p, 0, 0, 10.05, 10.05, 4.2, 0.5, K.cross, { shadow: false });
    for (const z of [-2.3, 2.3]) b(p, -5.04, z, 0.1, 3.4, 0, 3.6, K.cross); for (const z of [-2.3, 2.3]) for (let k = 1; k < 4; k++) b(p, -5.1, z, 0.06, 3.4, k * 0.9, 0.06, '#b8323a', { shadow: false });
    for (const x of [-2.5, 0, 2.5]) winBox(p, x, 5.04, 1.4, 0.08, 1.6, 1.4); for (const z of [-2.5, 0, 2.5]) winBox(p, 5.04, z, 0.08, 1.4, 1.6, 1.4); }

  // ---- the school: 11 by 5 and 7 tall with a flat, empty roof and a bell tower to 11 at its west end; the playground with its low fence ---
  { const s = PLACES.school, sx = s.x, sz = s.z1 + SQ / 2, p = group(g, sx, 0, sz); b(p, 0, 0, 11, 5, 0, 6.7, K.schoolWall); b(p, 0, 0, 11.2, 5.2, 6.7, 0.3, K.schoolRoof);
    for (const y of [1.2, 4.0]) for (const x of [-3.6, -1.2, 1.2, 3.6]) { if (y < 2 && x === 1.2) continue; winBox(p, x, 2.54, 1.6, 0.08, y, 1.5); winBox(p, x, -2.54, 1.6, 0.08, y, 1.5); }
    b(p, 1.2, 2.56, 1.4, 0.1, 0, 2.4, '#2f86d8'); b(p, 1.2, 2.95, 2.2, 0.8, 2.5, 0.18, K.schoolRoof);
    const bt = group(p, -4.5, 7, 0); for (const [a, c] of [[-0.75, -0.75], [0.75, -0.75], [0.75, 0.75], [-0.75, 0.75]]) b(bt, a, c, 0.3, 0.3, 0, 3.4, K.schoolWall); b(bt, 0, 0, 2.2, 2.2, 3.4, 0.6, K.schoolRoof); b(bt, 0, 0, 0.8, 0.8, 1.6, 0.9, K.dark); b(bt, 0, 0, 0.12, 0.12, 1.3, 0.3, K.dark);
    const pg = PLACES.playground, fence = '#2bb3a3'; for (let x = pg.x1 + 0.5; x <= pg.x2 - 0.4; x += 1.5) b(g, x, pg.z2 - 0.4, 0.14, 0.14, 0, 0.9, fence); for (let z = pg.z1 + 0.5; z <= pg.z2 - 0.4; z += 1.5) for (const x of [pg.x1 + 0.4, pg.x2 - 0.4]) b(g, x, z, 0.14, 0.14, 0, 0.9, fence);
    b(g, pg.x, pg.z2 - 0.4, pg.w - 0.8, 0.1, 0.7, 0.12, fence); b(g, pg.x1 + 0.4, (pg.z1 + pg.z2) / 2, 0.1, pg.d - 0.8, 0.7, 0.12, fence); b(g, pg.x2 - 0.4, (pg.z1 + pg.z2) / 2, 0.1, pg.d - 0.8, 0.7, 0.12, fence); }

  // ---- Kite Park: ten trees round its edge (the path is in the ground picture) ---------------------------------------------------------
  for (const [x, z] of [[-18.5, 10.6], [-11, 10.6], [-1.5, 10.6], [7.4, 10.6], [-18.5, 25.4], [-11, 25.4], [-1.5, 25.4], [7.4, 25.4], [7.6, 14.5], [7.6, 22]]) tree(g, x, z, 1.1);

  // ---- the airfield: the hangar (doors to the north) and the windsock on its pole just behind it (see QUESTIONS.md) ----------------------------
  const sock = group(g, 63, 0, 20.9);
  { const p = group(g, 63, 0, 17.8); b(p, 0, 0, 10, 5, 0, 5.4, K.walls[1]); texBox(p, 0, 0, 10.4, 5.4, 5.4, 0.3, tileMat('tile', K.roofs[0]), 1.6, 1.6); texBox(p, 0, 0, 8.4, 3.4, 5.7, 0.3, tileMat('tile', K.roofs[0]), 1.6, 1.6);
    b(p, 0, -2.52, 7, 0.08, 0, 4.2, '#9aa3b0'); for (let k = -3; k <= 3; k++) b(p, k, -2.58, 0.06, 0.06, 0, 4.2, '#7d8693', { shadow: false });
    b(sock, 0, 0, 0.18, 0.18, 0, 7, '#dfe3e8'); const s = group(sock, 0, 6.6, 0); s.rotation.y = Math.PI / 2 + 0.3; for (let k = 0; k < 4; k++) b(s, 0, 0.3 + k * 0.45, 0.5 - k * 0.07, 0.45, -0.25 + k * 0.03, 0.5 - k * 0.07, k % 2 ? '#fbfbf6' : '#ff8a2a', { shadow: false }); sock.userData.sock = s; }

  // ---- street lamps every 12 units on the pavements of Tower Road and Long Street ---------------------------------------------------
  const LAMP = new THREE.MeshBasicMaterial({ color: '#f4f1e6' }); lit.push(['lamp', LAMP]);
  const lamps = [], lampLights = [];
  const lamp = (x, z, ax, az) => { const q = toSquare(x, z), k = kindAt(q.c, q.r); if (!k || k === 'road' || k === 'water') return; if (Math.hypot(x - PLACES.busStop.x, z - PLACES.busStop.z) < 3.5) return;
    if (Math.hypot(x - 16.5, z - 30) < 8) return;   // keeps the street view from (16.5, 3.4, 30) clear of a lamp in front of the Sky Tower (see QUESTIONS.md)
    const p = group(g, x, 0, z); b(p, 0, 0, 0.22, 0.22, 0, 4.7, K.dark); b(p, ax * 0.6, az * 0.6, ax ? 1.4 : 0.18, az ? 1.4 : 0.18, 4.6, 0.16, K.dark); blk(p, ax * 1.2, az * 1.2, 0.7, 0.7, 4.25, 0.36, '#f4f1e6', { shadow: false, mat: LAMP }); lamps.push({ x, z, group: p }); };
  for (let z = -60; z <= 54; z += 12) { lamp(14.5, z, 1, 0); lamp(21.5, z + 6, -1, 0); }
  for (let x = -84; x <= 78; x += 12) { lamp(x, -3.5, 0, 1); lamp(x + 6, 3.5, 0, -1); }
  for (const [k, l] of lamps.entries()) if (k % 5 === 2 && lampLights.length < 6) { const pl = new THREE.PointLight('#ffcf9a', 0, 22, 2); pl.position.set(l.x, 4.1, l.z); g.add(pl); lampLights.push(pl); }

  // ---- the block clouds: eight of them at heights 70 to 90, drifting east at 0.4 units a second, in lanes outside the plot (see QUESTIONS.md) ----
  const CLOUD = new THREE.MeshLambertMaterial({ color: '#ffffff', emissive: new THREE.Color('#ffffff'), emissiveIntensity: 0.25 });
  const cloudList = Array.from({ length: 8 }, (_, k) => { const p = group(g, 0, 70 + hash(k, 1) * 20, k % 2 ? -90 - hash(k, 2) * 60 : 110 + hash(k, 3) * 50), n = 3 + Math.floor(hash(k, 4) * 3);
    for (let i = 0; i < n; i++) { const w = 10 + hash(k, i + 5) * 14; blk(p, (i - n / 2) * 7 + hash(i, k) * 3, (hash(i, k + 9) - 0.5) * 8, w, w * 0.7, hash(k, i) * 2, 4 + hash(i, k + 2) * 3, '#ffffff', { shadow: false, mat: CLOUD }); }
    return { p, x0: -260 + k * 65 + hash(k, 8) * 30 }; });
  const clouds = { list: cloudList, tick(t) { for (const c of cloudList) c.p.position.x = ((c.x0 + 0.4 * t + 260) % 520 + 520) % 520 - 260; } }; clouds.tick(0);

  // ---- things that fly and the people: the aeroplane, the herons, the taxi stops, the pads ---------------------------------------------------
  const flying = [];
  const plane = (() => { const a = aeroplane(g); a.set(66, 0, 10.5, -Math.PI / 2); flying.push(a); let job = 0;
    return { craft: a,
      park() { job++; a.set(66, 0, 10.5, -Math.PI / 2); a.setTilt(0, 0); },
      // it comes from the west at height 22, is still at 22 over Tower Road, comes down along the meadow's dotted line, touches the runway at x = 62 and rolls to a stop at x = 74
      land(seconds = 12) { const id = ++job, v = 206 / seconds, tAir = 182 / v, acc = v * v / 24;
        return tw(seconds, (k) => { if (id !== job) return; const t = k * seconds; let x, y, z, pitch = 0;
          if (t < tAir) { x = -120 + v * t; if (x <= 18) { y = 22; z = 15; } else { const f = (x - 18) / 44; y = 22 * (1 - f); z = 15 - 3 * f * f; pitch = 0.06; } }
          else { const u = t - tAir; x = 62 + v * u - acc * u * u / 2; y = 0; z = 12; }
          a.set(Math.min(x, 74), y, z, Math.PI / 2); a.setTilt(pitch, 0); }); },
      // it breaks off and climbs away to the north-east
      climbAway(seconds = 8) { const id = ++job, s0 = [a.x, a.y, a.z]; return tw(seconds, (k) => { if (id !== job) return; const e = k * k; a.set(s0[0] + 160 * k, s0[1] + 70 * e + 8 * k, s0[2] - 130 * e, Math.PI / 2 + 0.7 * Math.min(1, k * 2)); a.setTilt(-0.25 * Math.min(1, k * 4), -0.3 * Math.sin(Math.min(1, k * 2) * Math.PI)); }); },
    }; })();
  const isl = PLACES.reedIsland, heronHome = [[0, 0], [1.2, 0.5], [-1.1, 0.7], [0.4, -1.3], [-0.9, -0.8], [1.3, -0.6]].map(([dx, dz], k) => [isl.x + dx, 0.15, isl.z + dz, k * 1.1]);
  const heronList = heronHome.map(([x, y, z, h]) => { const c = heron(g); c.set(x, y, z, h); flying.push(c); return c; });
  let heronJob = 0;
  const herons = { list: heronList,
    // they rise in a loose flock to height 20 over the lake, circle once in eight seconds and settle again
    flyUp() { const id = ++heronJob, L = PLACES.lake; heronList.forEach((c) => c.fly(true));
      return tw(12, (k) => { if (id !== heronJob) return; const t = k * 12;
        heronList.forEach((c, i) => { const [hx, hy, hz] = heronHome[i], r = 7 + (i % 3) * 1.6, a0 = i * 0.5, yy = 20 + (i % 2) * 1.5 - (i % 3) * 0.8;
          const at = (tt) => { if (tt < 2) { const f = tt / 2, a = a0, cx = L.x + Math.cos(a) * r, cz = L.z + Math.sin(a) * r * 0.55; return [hx + (cx - hx) * f, hy + (yy - hy) * Math.sin(f * Math.PI / 2), hz + (cz - hz) * f]; }
            if (tt < 10) { const a = a0 + (tt - 2) / 8 * Math.PI * 2; return [L.x + Math.cos(a) * r, yy, L.z + Math.sin(a) * r * 0.55]; }
            const f = Math.min(1, (tt - 10) / 2), a = a0, cx = L.x + Math.cos(a) * r, cz = L.z + Math.sin(a) * r * 0.55; return [cx + (hx - cx) * f, yy + (hy - yy) * (1 - Math.cos(f * Math.PI / 2)), cz + (hz - cz) * f]; };
          const p = at(t), q = at(Math.min(12, t + 0.1)), hd = Math.hypot(q[0] - p[0], q[2] - p[2]) > 1e-4 ? Math.atan2(q[0] - p[0], q[2] - p[2]) : c.heading; c.set(p[0], p[1], p[2], hd); });
        if (k >= 1) herons.settle(); }); },
    settle() { heronJob++; heronList.forEach((c, i) => { c.fly(false); c.set(...heronHome[i]); }); } };
  const stops = options.stops === false ? [] : Object.entries(POINTS.stops).map(([name, at]) => ({ name, at, ...taxiStop(g, { at }) }));
  const pads = (options.pads || []).map((n) => { const s = SITES[n - 1]; return s ? { n, site: s, ...pad(g, { at: s.at, colour: options.colour || 'orange' }) } : null; }).filter(Boolean);

  // ---- the people of the story and the children (DIRECTION.md section 5) ---------------------------------------------------------------------
  const people = {}, children = [], kites = [];
  if (options.people !== false) {
    people.nurse = nurse(g, { at: [-53.4, 0, -3.5], heading: 0 }).lookUp(true);
    people.teacher = teacher(g, { at: [-33.5, 0, 15.8], heading: 0.4 }).setArms(['down', 'fwd']);
    people.ranger = ranger(g, { at: [31.6, 0, -31], heading: Math.PI / 2 }).point(isl.x, isl.z);
    people.pilot = pilot(g, { at: [59.5, 0, 13.8], heading: Math.PI / 2 }).setArms(['down', 'up']);
    people.grandmother = grandmother(g, { at: [-66, 6, -27.6], heading: 0.2 }).setArms(['up', 'down']);
    people.crew = [crew(g, { at: [35.4, 0, -3.5], heading: 0 }).setArms(['fwd', 'fwd']), crew(g, { at: [42.6, 0, -3.5], heading: -0.4 }).lookUp(true)];
    b(people.crew[0].group, 0, 0.75, 0.8, 0.6, 0.95, 0.6, '#c9a36b');   // the parcel the first of the crew carries
    people.baker = baker(g, { at: [25.8, 0, 3.6], heading: Math.PI }).setArms(['fwd', 'down']);
    const SHIRTS = ['#e5484d', '#5aa9e6', '#2bb3a3', '#ff8a2a', '#8a63e6', '#f0509b', '#3f8a56', '#2f86d8'], LEGS = ['#2b3a55', '#3b4a66', '#5b5d68'];
    const kid = (i, x, z, heading, arms, step = 0) => children.push(child(g, { shirt: SHIRTS[i % 8], legs: LEGS[i % 3], skin: ['#f1c9a0', '#c98d5e', '#8a5a3c', '#f6d7b8'][i % 4], hair: ['#3a2a1c', '#7a4a22', '#1f2a44', '#b5553a'][(i * 3) % 4], long: i % 3 === 1, arms, step }, { at: [x, 0, z], heading }));
    for (const [i, [x, z, h, arms, step]] of [[-36.8, 16.9, 0, ['up', 'up'], 0.25], [-35.2, 19.6, Math.PI, ['down', 'down'], 0.3], [-31.6, 17.1, 0.9, ['fwd', 'fwd'], 0], [-29.6, 18.7, -2.2, ['fwd', 'fwd'], 0],
      [-33.6, 20, 0.3, ['up', 'down'], 0.2], [-28.4, 16.3, -0.8, ['down', 'up'], 0], [-37.6, 20.1, 1.2, ['down', 'down'], 0.3], [-30.6, 20.3, 2.8, ['up', 'up'], 0]].entries()) kid(i, x, z, h, arms, step);
    b(g, -30.6, 17.9, 0.36, 0.36, 1.3, 0.36, '#ff8a2a');   // the ball between the two playing catch
    const KC = ['#f0509b', '#19b5a5', '#ff8a2a'], LINE = new THREE.LineBasicMaterial({ color: '#f4f1e6' });
    for (const [k, [x, z, h]] of [[-14, 14, 2.6], [-3.5, 22.6, 2.9], [3, 15.5, 2.4]].entries()) { kid(8 + k, x, z, h, ['down', 'up']);
      const kite = group(g, x + 3, 8, z - 4), d = b(kite, 0, 0, 1.3, 0.08, -0.65, 1.3, KC[k], { shadow: false }); d.rotation.z = Math.PI / 4; d.position.y = 0; for (let t = 0; t < 3; t++) b(kite, 0, 0.05, 0.3, 0.06, -1.1 - t * 0.5, 0.18, t % 2 ? '#fbfbf6' : KC[(k + 1) % 3], { shadow: false });
      const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, 1.55, z), new THREE.Vector3(x + 3, 8, z - 4)]), line = new THREE.Line(geo, LINE); g.add(line); kites.push({ kite, line, x, z, k }); }
  }

  // ---- night: windows, lamps, the control room and the leaves, without building again ---------------------------------------------------------
  const LAMP_DAY = new THREE.Color('#f4f1e6'), LAMP_NIGHT = new THREE.Color('#ffcf9a').multiplyScalar(3);
  function setNight(n) { n = clamp(n); for (const [kind, m, most] of lit) { if (kind === 'emit') m.emissiveIntensity = most * n; else m.color.copy(LAMP_DAY).lerp(LAMP_NIGHT, n); }
    for (const l of lampLights) l.intensity = 34 * n; dimLeaves(n * n * 0.8); state.night = n; }
  const state = { night: 0 }; setNight(options.night ?? 0);

  function tick(t) { turbines.tick(t); clouds.tick(t); for (const c of flying) c.tick(t); for (const p of Object.values(people)) for (const q of [].concat(p)) q.tick(t); for (const c of children) c.tick(t);
    for (const { kite, line, x, z, k } of kites) { const kx = x + 3 + Math.sin(t * 0.9 + k) * 0.5, ky = 8 + Math.sin(t * 1.3 + k * 2) * 0.35; kite.position.set(kx, ky, z - 4); kite.rotation.z = Math.sin(t * 1.1 + k) * 0.15; const a = line.geometry.attributes.position; a.setXYZ(1, kx, ky, z - 4); a.needsUpdate = true; }
    if (sock.userData.sock) sock.userData.sock.rotation.z = Math.sin(t * 1.7) * 0.06; }

  const places = {}; for (const [id, pl] of Object.entries(PLACES)) places[id] = { ...pl };
  return {
    group: g, places, points: POINTS, sites: SITES, areas: AREAS, closed: CLOSED, heights: HEIGHTS, toWorld, toSquare, inPlot, kindAt, groundAt,
    tower, setClock, setNight, get night() { return state.night; }, clouds, turbines, children, herons, plane, people, stops, pads, homes, lamps, tick, applyLook,
    dispose() { for (const c of flying) c.dispose(); g.traverse((m) => { if (m.geometry) m.geometry.dispose(); }); g.removeFromParent(); },
  };
}
