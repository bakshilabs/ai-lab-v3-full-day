// The one shared town of Sky Routes, built from the level kit's blocks at one fixed scale. Every level uses this town, and no level builds its own.
// The layout comes from layout.js, which holds the numbers of SHARED-DISTRICT-BRIEF.md and DIRECTION.md section 4. The look follows
// LOOK-AND-FEEL-UPGRADE.md, Part A: the land beyond the town (land.js), the sky (skyworks.js), the lake (water.js), the trees (flora.js),
// life that never stops (life.js) and the shared shader helpers (bake.js).
//
//   districtLook({ time, view })  gives the sky, haze, sun and glow for a time of day (8 to 20) and a view ('street' or 'high'), in the form that the kit's newScene takes
//   applyLook(s, look, o)          puts a look on a scene made by newScene: the sun from the right direction, the haze colour, the sky, the glow (see README.md)
//   buildDistrict(parent, options) builds the town inside `parent` and gives back what a level needs
//
// This module is thin on purpose. It makes no camera, no activity and no interface. East is +x and south is +z.
import { B, M, blk, group, texBox, tileMat, patTex, hash, dimLeaves, THREE } from '../../level-kit/blocks.js';
import { drawSky, tw } from '../../level-kit/stage.js';
import { SQ, COLS, ROWS, toWorld, toSquare, inPlot, kindAt, groundAt, ROADS, HILL_HOMES, PLACES, POINTS, SITES, AREAS, CLOSED, HEIGHTS } from './layout.js';
import { pad, taxiStop, aeroplane, heron, nurse, teacher, ranger, pilot, grandmother, crew, baker, child, setCraftNight, tickPads } from './craft.js';
import { U, patch, bake, vbox } from './bake.js';
import { buildLand } from './land.js';
import { buildSky } from './skyworks.js';
import { buildLake, waterMat } from './water.js';
import { plotTree, anyTree, treeParts, LEAVES } from './flora.js';
import { buildWalkers, buildTraffic, buildDogs } from './life.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ca = new THREE.Color(), cb = new THREE.Color();
const mix = (a, b, t) => '#' + ca.set(a).lerp(cb.set(b), clamp(t)).getHexString();
const mixList = (a, b, t) => a.map((c, i) => mix(c, b[i], t));

// ---- the look: sky, haze and light for each time (LOOK-AND-FEEL-UPGRADE.md, A5) ---------------------------------------------------------
// each row: the time, the sky (top, middle, horizon), the glow near the sun, the sun or moon (colour, power, height above the horizon in degrees,
// compass bearing in degrees), the light from the sky and from the ground with its power, and the haze colour. 16:00 holds the 15:00 row.
// After the independent review (DIRECTOR-AFTER-REVIEW.md, point 5) the 9:00, 10:00 and 12:00 suns are low (28 to 32 degrees) and warm, the fill
// light is weaker so that colours and shading are stronger, and the daytime haze is about a third thinner up to 15:00.
const LOOKS = [
  [9, ['#2a7fd6', '#86c4f2', '#f6f4ec'], '#ffe6bf', '#ffdca6', 3.7, 28, 135, '#cfe2ff', '#c4d98a', 1.1, '#e2eefc'],
  [10, ['#2a7fd6', '#86c4f2', '#f6f4ec'], '#ffe6bf', '#ffe0ae', 3.7, 30, 155, '#cfe2ff', '#c4d98a', 1.1, '#e2eefc'],
  [12, ['#2f86d8', '#8fc8f0', '#f2f4ee'], '#ffe8c4', '#ffe4b6', 3.8, 32, 190, '#cfe2ff', '#c4d98a', 1.05, '#e2eefc'],
  [15, ['#3a88d2', '#9ccaf0', '#fff0d8'], '#ffe9c8', '#ffe2b0', 3.3, 38, 225, '#d6e6ff', '#c8d490', 1.2, '#f3ecd8'],
  [16, ['#3a88d2', '#9ccaf0', '#fff0d8'], '#ffe9c8', '#ffe2b0', 3.3, 38, 225, '#d6e6ff', '#c8d490', 1.2, '#f3ecd8'],
  [17.5, ['#27306f', '#8a5aa6', '#ff9a5c'], '#ffd08a', '#ff9b57', 2.2, 9, 270, '#6f78c8', '#3a3f6a', 1.0, '#c98aa0'],
  [20, ['#0b1030', '#1d2a66', '#4a4a8f'], '#a9c4ff', '#a9c4ff', 0.9, 50, 135, '#3b4aa0', '#141a3c', 0.9, '#2b3470'],
];
const dirOf = (alt, bear) => { const a = alt * Math.PI / 180, b = bear * Math.PI / 180; return new THREE.Vector3(Math.sin(b) * Math.cos(a), Math.sin(a), -Math.cos(b) * Math.cos(a)); };
// the clouds' top, side and belly colours by day, at dusk and at night (A4.2)
const CLOUD_LOOK = [['#ffffff', '#f2f6ff', '#dde7f4'], ['#c9a6d8', '#f2a6a6', '#ffb070'], ['#5a6a9a', '#34406e', '#262f5a']];
function stageOf(t) { return t <= 16 ? 0 : t <= 17.5 ? (t - 16) / 1.5 : 1 + (t - 17.5) / 2.5; }
const by = (s, day, dusk, night) => (s <= 1 ? day + (dusk - day) * s : dusk + (night - dusk) * (s - 1));
const byList = (s, l) => (s <= 1 ? mixList(l[0], l[1], s) : mixList(l[1], l[2], s - 1));
export function districtLook({ time = 9, view = 'street' } = {}) {
  const t = clamp(time, 8, 20); let k = 0; while (k < LOOKS.length - 2 && t > LOOKS[k + 1][0]) k++;
  const A = LOOKS[k], Bq = LOOKS[k + 1], f = clamp((t - A[0]) / (Bq[0] - A[0])), s = stageOf(t);
  const sky = mixList(A[1], Bq[1], f), d = dirOf(A[5], A[6]).lerp(dirOf(Bq[5], Bq[6]), f).normalize().multiplyScalar(120);
  const night = t <= 16 ? 0 : t <= 17.5 ? 0.6 * (t - 16) / 1.5 : 0.6 + 0.4 * (t - 17.5) / 2.5, cl = byList(s, CLOUD_LOOK);
  return {
    time: t, view, skies: [sky, sky, sky], sky, glowColour: mix(A[2], Bq[2], f),
    haze: (view === 'high' ? 0.0008 : 0.0020) * (t <= 15 ? 0.65 : t >= 17.5 ? 1 : 0.65 + 0.35 * (t - 15) / 2.5), hazeColour: mix(A[10], Bq[10], f),
    sun: [d.x, d.y, d.z], sunColour: mix(A[3], Bq[3], f), sunPower: A[4] + (Bq[4] - A[4]) * f,
    skyLight: mix(A[7], Bq[7], f), groundLight: mix(A[8], Bq[8], f), lightPower: A[9] + (Bq[9] - A[9]) * f,
    bloom: by(s, 0.45, 0.6, 0.9), night, clouds: { top: cl[0], side: cl[1], belly: cl[2] },
  };
}
// Puts a look on a scene made by the kit's newScene: the sun 150 units out from `centre` [x, z] in the look's direction, a shadow map of 4096 that
// reaches 110 units each way (or `half` if given), the haze, the sky dome's colours, the light from the sky, the clouds' colours and the glow.
// A level calls it once after newScene, and again whenever it moves the time of day.
export function applyLook(s, look, { centre = [-3, -3], half = 110 } = {}) {
  const [cx, cz] = centre, d = new THREE.Vector3(...look.sun).normalize(), sh = s.sun.shadow, cam = sh.camera;
  s.sun.position.set(cx + d.x * 150, d.y * 150, cz + d.z * 150); s.sun.target.position.set(cx, 0, cz); s.sun.target.updateMatrixWorld();
  s.sun.color.set(look.sunColour); s.sun.intensity = look.sunPower; cam.far = 400; Object.assign(cam, { left: -half, right: half, top: half, bottom: -half }); cam.updateProjectionMatrix();
  if (sh.mapSize.x < 4096) { sh.mapSize.set(4096, 4096); if (sh.map) { sh.map.dispose(); sh.map = null; } }
  s.hemi.color.set(look.skyLight); s.hemi.groundColor.set(look.groundLight); s.hemi.intensity = look.lightPower;
  drawSky(0, 0, look.skies); if (s.scene.fog) { s.scene.fog.color.set(look.hazeColour); s.scene.fog.density = look.haze; s.scene.userData.hazeBase = look.haze; }
  const [top, midc, hor] = look.sky; U.uSkyTop.value.set(top); U.uSkyMid.value.set(midc); U.uHorizon.value.set(hor); U.uSunDir.value.copy(d); U.uSunCol.value.set(look.sunColour);
  U.uGlowCol.value.set(look.glowColour || '#fff1d2'); if (look.clouds) { U.uCTop.value.set(look.clouds.top); U.uCSide.value.set(look.clouds.side); U.uCBelly.value.set(look.clouds.belly); }
  if (look.night != null) U.uNight.value = look.night;
  s.bloom = look.bloom; return s;
}

// ---- the colours (DIRECTION.md section 5). Nothing here is yellow: the clock figures are the only yellow in the town -------------------
export const COLOURS = {
  grass: ['#8fcf6a', '#7cc05a'], meadow: '#a9d977', fields: ['#b9dc7a', '#a6d06a'], pave: '#e6dccb', road: '#5b5d68', line: '#f4f1e6', outer: '#8fcf6a',
  water: '#4fb0e6', deep: '#3a98d4', reeds: '#6fa84f', walls: ['#f6f3ea', '#dfe3e8', '#f3e2c4'], roofs: ['#5aa9e6', '#ff8a2a', '#2bb3a3', '#6d7684'], glass: '#9fd8ee',
  shaft: '#f6f3ea', band: '#ff8a2a', room: '#7fd0e8', figures: '#ffd23f', clockFace: '#1f2a44', depotWall: '#dfe3e8', depotRoof: '#3b4a66', circle: '#f4f1e6',
  hospital: '#f6f3ea', cross: '#e5484d', schoolWall: '#e9a66b', schoolRoof: '#c9573f', steps: ['#8fcf6a', '#9ad674', '#a6dd80'], rock: '#c9b79a', strata: '#b39f80', navy: '#1f2a44', dark: '#3b4a66',
};
const K = COLOURS, DOORS = ['#5aa9e6', '#ff8a2a', '#2bb3a3', '#e5484d', '#fbfbf6'];
const rectOf = (c1, r1, c2, r2) => ({ x1: (c1 - 14.5) * SQ, x2: (c2 - 13.5) * SQ, z1: (r1 - 11.5) * SQ, z2: (r2 - 10.5) * SQ });
// how far a point lies outside the plot's oval, in units (negative inside)
const beyond = (x, z) => (Math.hypot((x + 3) / 84, (z + 3) / 63) - 1) * 66;
const GRASSY = new Set(['grass', 'homes', 'hill', 'wood', 'park']);

// ---- the ground: one picture for the whole grid, 64 pixels to a square -----------------------------------------------------------------
const PX = 64, PU = PX / SQ, X0 = -87, Z0 = -69;
function drawGround() {
  const cv = document.createElement('canvas'); cv.width = COLS * PX; cv.height = ROWS * PX; const x = cv.getContext('2d');
  const px = (wx) => (wx - X0) * PU, pz = (wz) => (wz - Z0) * PU, fill = (col, a, b, w, h) => { x.fillStyle = col; x.fillRect(a, b, w, h); };
  const wrect = (col, x1, z1, x2, z2) => fill(col, px(x1), pz(z1), (x2 - x1) * PU, (z2 - z1) * PU);
  const flecks = (c, r, col, n = 16) => { for (let i = 0; i < n; i++) fill(hash(c * 7 + i, r * 3) > 0.5 ? mix(col, '#ffffff', 0.12) : mix(col, '#2f5a20', 0.12), c * PX + Math.floor(hash(c + i * 1.3, r) * 60), r * PX + Math.floor(hash(r + i * 2.1, c) * 56), 2, 5); };
  const paving = (c, r, col = K.pave) => { fill(col, c * PX, r * PX, PX, PX); x.fillStyle = mix(col, '#8a7a60', 0.16); for (let k = 0; k <= PX; k += 16) { x.fillRect(c * PX + k, r * PX, 1, PX); x.fillRect(c * PX, r * PX + k, PX, 1); } };
  const isRoad = (c, r) => kindAt(c, r) === 'road';
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const k = kindAt(c, r), a = c * PX, b = r * PX, chk = K.grass[(c + r) % 2];
    if (!k) { fill(chk, a, b, PX, PX); flecks(c, r, chk); continue; }   // the town's grass runs on past the plot and fades out below (A1.2)
    if (k === 'water') { x.clearRect(a, b, PX, PX); continue; }
    if (GRASSY.has(k)) { fill(chk, a, b, PX, PX); flecks(c, r, chk); }
    else if (k === 'fields') { for (let s = 0; s < PX; s += 16) fill(K.fields[Math.floor((a + s) / 16) % 2], a + s, b, 16, PX); for (let s = 4; s < PX; s += 8) fill('rgba(80,110,40,0.12)', a, b + s, PX, 1); }
    else if (k === 'meadow') { fill(K.meadow, a, b, PX, PX); flecks(c, r, K.meadow, 10); const FL = ['#ffffff', '#f28bb8', '#b79ae0', '#7fb8ff', '#ffffff']; for (let i = 0; i < 22; i++) fill(FL[Math.floor(hash(c * 5 + i, r * 11) * 5)], a + Math.floor(hash(i, c * r + 3) * 61), b + Math.floor(hash(c + i * 3.7, r) * 61), 3, 3); }
    else if (k === 'airfield' && r === 13) fill('#5f6673', a, b, PX, PX);
    else if (k === 'school' && r === 14) paving(c, r, '#efe6d6');
    else if (k === 'road') fill(K.road, a, b, PX, PX);
    else if (k === 'square') {
      // Tower Square: paving in two tones laid in rings round the tower (A3.5)
      x.save(); x.beginPath(); x.rect(a, b, PX, PX); x.clip(); const cx = px(PLACES.skyTower.x), cy = pz(PLACES.skyTower.z);
      for (let rr = 26; rr > 2; rr -= 2) { x.fillStyle = (rr / 2) % 2 ? '#e6dccb' : '#d9cbb2'; x.beginPath(); x.arc(cx, cy, rr * PU, 0, Math.PI * 2); x.fill(); }
      x.strokeStyle = 'rgba(138,122,96,0.22)'; x.lineWidth = 1; for (let k2 = 0; k2 < 24; k2++) { const an = k2 / 24 * Math.PI * 2; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(an) * 30 * PU, cy + Math.sin(an) * 30 * PU); x.stroke(); }
      x.restore();
    }
    else paving(c, r);
  }
  // the roads: a dashed middle line, except where two roads meet
  const inRoads = (c, r) => Object.values(ROADS).filter(([c1, r1, c2, r2]) => c >= c1 && c <= c2 && r >= r1 && r <= r2).length;
  for (const [c1, r1, c2, r2] of Object.values(ROADS)) { const q = rectOf(c1, r1, c2, r2), along = c2 > c1;
    for (let t = (along ? q.x1 : q.z1) + 1; t < (along ? q.x2 : q.z2) - 1; t += 4) { const wx = along ? t + 1 : (q.x1 + q.x2) / 2, wz = along ? (q.z1 + q.z2) / 2 : t + 1, s = toSquare(wx, wz);
      if (!isRoad(s.c, s.r) || inRoads(s.c, s.r) > 1) continue; if (along) wrect(K.line, t, wz - 0.1, t + 2, wz + 0.1); else wrect(K.line, wx - 0.1, t, wx + 0.1, t + 2); } }
  // pavements 1 wide on each side of Tower Road and Long Street, taken from the neighbouring squares, with a kerb line
  const walk = (c, r, x1, z1, x2, z2) => { const k = kindAt(c, r); if (!k || k === 'road' || k === 'water') return; wrect(K.pave, x1, z1, x2, z2); x.fillStyle = mix(K.pave, '#8a7a60', 0.16); for (let t = (x2 - x1 > 1 ? x1 : z1); t < (x2 - x1 > 1 ? x2 : z2); t += 1.5) { if (x2 - x1 > 1) x.fillRect(px(t), pz(z1), 1, PU); else x.fillRect(px(x1), pz(t), PU, 1); } };
  for (let r = 1; r <= 20; r++) { const z = (r - 11) * SQ; walk(16, r, 14, z - 3, 15, z + 3); walk(18, r, 21, z - 3, 22, z + 3); }
  for (let c = 0; c < COLS; c++) { const xx = (c - 14) * SQ; walk(c, 10, xx - 3, -4, xx + 3, -3); walk(c, 12, xx - 3, 3, xx + 3, 4); }
  // the lane of Old Town, 3 wide along z = 27, and the paths through Kite Park
  wrect('#eadfca', 45, 25.5, 63, 28.5); wrect('#eadfca', -21, 17, 9, 19); wrect('#eadfca', -7, 9, -5, 27);
  // a strip of sand 1 wide round Heron Lake (A2), the hospital's paved bay for the ambulance and the path to its garden
  { const L = PLACES.lake; wrect('#ecd9a6', L.x1 - 1, L.z1 - 1, L.x2 + 1, L.z1); wrect('#ecd9a6', L.x1 - 1, L.z2, L.x2 + 1, L.z2 + 1); wrect('#ecd9a6', L.x1 - 1, L.z1, L.x1, L.z2); wrect('#ecd9a6', L.x2, L.z1, L.x2 + 1, L.z2); }
  wrect('#dfd6c4', -51.2, -7.8, -45.6, -4.6); wrect('#eadfca', -51.2, -13.6, -45, -12.2);
  // the playground's bright painted games (A3.6): hopscotch, a ring, a square for four, a snake of numbers and a target
  x.lineWidth = 3; x.strokeStyle = '#ffffff'; for (let k = 0; k < 4; k++) x.strokeRect(px(-37.4), pz(16 + k * 1.1), 1.1 * PU, 1.1 * PU); x.strokeStyle = '#ff8a2a'; x.beginPath(); x.arc(px(-31.5), pz(18), 1.5 * PU, 0, 7); x.stroke();
  x.strokeStyle = '#2f86d8'; x.strokeRect(px(-29.6), pz(16.4), 2.4 * PU, 2.4 * PU); x.beginPath(); x.moveTo(px(-28.4), pz(16.4)); x.lineTo(px(-28.4), pz(18.8)); x.moveTo(px(-29.6), pz(17.6)); x.lineTo(px(-27.2), pz(17.6)); x.stroke();
  const SNAKE = ['#f0509b', '#2bb3a3', '#ff8a2a', '#5aa9e6', '#8a63e6', '#e5484d']; for (let k = 0; k < 6; k++) { x.fillStyle = SNAKE[k]; x.beginPath(); x.arc(px(-36.6 + k * 1.0), pz(20.4 + Math.sin(k * 1.2) * 0.35), 0.38 * PU, 0, 7); x.fill(); }
  for (const [rr, col] of [[1.3, '#e5484d'], [0.9, '#ffffff'], [0.5, '#e5484d']]) { x.fillStyle = col; x.beginPath(); x.arc(px(-33.2), pz(16.6), rr * PU, 0, 7); x.fill(); }
  // the runway: white edges, a dashed middle line, the bars at its west end and its number, which reads to an aeroplane coming from the west
  wrect('#f4f1e6', 57, 9.35, 81, 9.6); wrect('#f4f1e6', 57, 14.4, 81, 14.65); for (let t = 63; t < 80; t += 4) wrect('#f4f1e6', t, 11.9, t + 2, 12.1);
  for (let k = 0; k < 6; k++) wrect('#f4f1e6', 57.5, 10 + k * 0.78, 59.3, 10.4 + k * 0.78);
  x.save(); x.translate(px(60.6), pz(12)); x.rotate(Math.PI / 2); x.fillStyle = '#f4f1e6'; x.font = '700 30px "DejaVu Sans", Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('09', 0, 0); x.restore();
  // the dotted red line along the middle of the meadow, 0.4 wide, from x = 24 to the runway at x = 57
  for (let t = 24; t < 57; t += 2) wrect(K.cross, t, 14.8, t + 1, 15.2);
  // the edge of the plot disappears (A1.2): beyond the oval the grass fades over 12 units into the colour of the land, and then the picture is
  // see-through, so that the land and its fields show; no straight line or square is left
  { const img = x.getImageData(0, 0, cv.width, cv.height), D = img.data, tr = 0x8f, tg = 0xcf, tb = 0x6a;   // #8fcf6a, the colour of the land at the plot
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { const k = kindAt(c, r); if (k && !GRASSY.has(k)) continue;
      for (let j = 0; j < PX; j++) for (let i = 0; i < PX; i++) { const X = c * PX + i, Y = r * PX + j, d = beyond(X0 + (X + 0.5) / PU, Z0 + (Y + 0.5) / PU); if (d <= 0) continue; const o = (Y * cv.width + X) * 4;
        if (d >= 12) { D[o + 3] = 0; continue; } const f = d / 12; D[o] += (tr - D[o]) * f; D[o + 1] += (tg - D[o + 1]) * f; D[o + 2] += (tb - D[o + 2]) * f; } }
    x.putImageData(img, 0, 0); }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 16; return tex;
}
// warm pools of light on the ground at dusk and at night (A5.5): red is how bright, green is the moment each light comes on
function drawPools(list) {
  const P = 16, cv = document.createElement('canvas'); cv.width = COLS * P; cv.height = ROWS * P; const x = cv.getContext('2d'), u = P / SQ, px = (wx) => (wx - X0) * u, pz = (wz) => (wz - Z0) * u;
  x.fillStyle = '#000000'; x.fillRect(0, 0, cv.width, cv.height);
  for (const [wx, wz, r, key] of list) { x.fillStyle = `rgb(0,${Math.round(key * 255)},0)`; x.beginPath(); x.arc(px(wx), pz(wz), r * u, 0, 7); x.fill(); }
  x.globalCompositeOperation = 'lighter';
  for (const [wx, wz, r, , k = 1] of list) { const gr = x.createRadialGradient(px(wx), pz(wz), 0, px(wx), pz(wz), r * u); gr.addColorStop(0, `rgba(255,0,0,${0.95 * k})`); gr.addColorStop(0.45, `rgba(255,0,0,${0.5 * k})`); gr.addColorStop(1, 'rgba(255,0,0,0)'); x.fillStyle = gr; x.fillRect(px(wx) - r * u, pz(wz) - r * u, 2 * r * u, 2 * r * u); }
  const t = new THREE.CanvasTexture(cv); return t;
}
// a small square picture for a hanging shop sign
function signTex(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#f6f0dc'; x.fillRect(0, 0, 64, 64); x.strokeStyle = '#3b4a66'; x.lineWidth = 5; x.strokeRect(3, 3, 58, 58);
  if (kind === 'loaf') { x.fillStyle = '#c98a4a'; x.beginPath(); x.ellipse(32, 36, 20, 12, 0, 0, 7); x.fill(); x.strokeStyle = '#8a5a34'; x.lineWidth = 3; for (const s of [-8, 0, 8]) { x.beginPath(); x.moveTo(26 + s, 28); x.lineTo(34 + s, 44); x.stroke(); } }
  else if (kind === 'cup') { x.fillStyle = '#2bb3a3'; x.fillRect(18, 26, 24, 22); x.strokeStyle = '#2bb3a3'; x.lineWidth = 4; x.beginPath(); x.arc(44, 36, 6, -1.4, 1.4); x.stroke(); x.strokeStyle = '#9aa3b0'; x.lineWidth = 2; for (const s of [24, 32]) { x.beginPath(); x.moveTo(s, 22); x.quadraticCurveTo(s + 4, 16, s, 10); x.stroke(); } }
  else if (kind === 'book') { x.fillStyle = '#2f86d8'; x.fillRect(16, 16, 32, 34); x.fillStyle = '#fbfbf6'; x.fillRect(20, 20, 24, 3); x.fillStyle = '#e5484d'; x.fillRect(16, 16, 5, 34); }
  else { x.fillStyle = '#3f9a4a'; x.fillRect(30, 34, 4, 20); for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; x.fillStyle = '#f0509b'; x.beginPath(); x.arc(32 + Math.cos(a) * 8, 26 + Math.sin(a) * 8, 6, 0, 7); x.fill(); } x.fillStyle = '#ff8a2a'; x.beginPath(); x.arc(32, 26, 5, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
// dark blue solar tiles with a fine grid
let SOLAR_MAT = null;
function solarMat() { if (SOLAR_MAT) return SOLAR_MAT; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.fillStyle = '#2f4a7a'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#6f88b8'; for (let k = 0; k < 64; k += 16) { x.fillRect(k, 0, 1, 64); x.fillRect(0, k, 64, 1); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); return (SOLAR_MAT = new THREE.MeshLambertMaterial({ map: t })); }

// ---- the town ------------------------------------------------------------------------------------------------------------------------------
// options: hour, minute (the clock), night (0 to 1), people (false leaves out every person, child, walker and dog), pads (site numbers),
// colour (the fleet's colour), stops (false leaves out the taxi stops), traffic (false leaves out the buses, cars and cyclists; on unless turned off)
export function buildDistrict(parent, options = {}) {
  const g = new THREE.Group(); g.name = 'district'; parent.add(g);
  // everything that never moves is built into `stat` and merged at the end into a few meshes, so that the town draws in few calls
  const stat = group(g, 0, 0, 0); stat.name = 'district-static';
  const b = (p, x, z, w, d, y, h, hex, o = {}) => B(p, x, z, w, d, y, h, hex, { raw: true, ...o });
  const glow = (hex, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) });
  const lit = [];   // [material, the most it glows] for setNight
  const emit = (hex, glowHex, most, o = {}) => { const m = new THREE.MeshLambertMaterial({ color: hex, emissive: new THREE.Color(glowHex), emissiveIntensity: 0, ...o }); lit.push([m, most]); return m; };
  const WIN = emit(K.glass, '#ffbf80', 1.5, { map: patTex('pane') }); patch(WIN, { win: true, winKey: true });
  const ROOFLIGHT = emit('#fbfbf6', '#ffcf9a', 2.2); patch(ROOFLIGHT, { win: true, winKey: true });
  const winBox = (p, x, z, w, d, y, h) => blk(p, x, z, w, d, y, h, K.glass, { shadow: false, mat: WIN });
  const roofLight = (p, x, z, y, s = 0.55) => blk(p, x, z, s, s, y, 0.14, '#fbfbf6', { shadow: false, mat: ROOFLIGHT });
  const keepClear = [...SITES.map((s) => s.at), ...Object.values(POINTS.stops)];
  const ok = (x, z, r = 6) => !keepClear.some((p) => Math.hypot(p[0] - x, p[2] - z) < r);
  const nearLine = (x, z) => Math.hypot(x - clamp(x, 24, 57), z - 15) < 6;
  const bench = (p, x, z, turn = 0, y = 0) => { const q = group(p, x, y, z); q.rotation.y = turn; b(q, 0, 0, 1.8, 0.6, 0.45, 0.12, '#c98a5a', { tex: 'board' }); b(q, 0, -0.26, 1.8, 0.1, 0.57, 0.45, '#c98a5a', { tex: 'board' }); for (const s of [-0.75, 0.75]) b(q, s, 0, 0.12, 0.5, 0, 0.45, K.dark); return q; };
  const planter = (p, x, z, w, d, y = 0, flower = '#f0509b') => { b(p, x, z, w, d, y, 0.5, '#c98a5a', { tex: 'board' }); vbox(p, x, z, w - 0.2, d - 0.2, y + 0.5, 0.35, '#58b24a', { vc: 'hedge' }); for (let k = 0; k < Math.max(2, Math.round(w * d)); k++) vbox(p, x + (hash(x + k, z) - 0.5) * (w - 0.5), z + (hash(z, x + k) - 0.5) * (d - 0.5), 0.22, 0.22, y + 0.82, 0.16, [flower, '#ffffff', '#ff8a2a', '#7fb8ff'][k % 4], { vc: 'plain', shadow: false }); };
  const live = [];   // things that move in tick
  const pools = [];  // [x, z, radius, the moment it comes on]

  // the ground of the plot: one picture, see-through where the land beyond shows; the land and the sky sit in an offset group so that the levels
  // that hide the far things of the old town (the outer sheet) hide them too
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(COLS * SQ, ROWS * SQ), new THREE.MeshLambertMaterial({ map: drawGround(), alphaTest: 0.5 }));
  ground.rotation.x = -Math.PI / 2; ground.position.set(X0 + COLS * SQ / 2, 0, Z0 + ROWS * SQ / 2); ground.receiveShadow = true; g.add(ground);
  const wrap = group(g, 1000, 0, 0), far = group(wrap, -1000, 0, 0); wrap.name = 'district-land';

  // ---- the Sky Tower's clock (the digits are also used by City Streets' clock tower far off) -----------------------------------------------
  const digitCanvas = document.createElement('canvas'); digitCanvas.width = 320; digitCanvas.height = 192; const digitTex = new THREE.CanvasTexture(digitCanvas); digitTex.colorSpace = THREE.SRGBColorSpace; digitTex.anisotropy = 8;
  const digitMat = new THREE.MeshBasicMaterial({ map: digitTex, toneMapped: false });
  const land = buildLand(far, { WIN, water: waterMat({ width: 5 }), digitMat });
  const sky = buildSky(far);

  // ---- Lookout Hill: three steps with lighter grass as they go up, faces of layered rock, tufts, bushes, a stair with a white rail (A2) ------
  const hillTop = PLACES.hillTop;
  { for (let r = 4; r <= 6; r++) for (let c = 2; c <= 7; c++) { if (!inPlot(c, r)) continue; const w = toWorld(c, r), h = groundAt(w.x, w.z); if (!h) continue;
      vbox(stat, w.x, w.z, SQ, SQ, 0, h - 0.05, K.rock); for (let y = 0.9; y < h - 0.5; y += 1.5) vbox(stat, w.x, w.z, SQ + 0.06, SQ + 0.06, y, 0.38, K.strata, { shadow: false });
      texBox(stat, w.x, w.z, SQ, SQ, h - 0.12, 0.12, tileMat('grass', K.steps[h / 3 - 1]), 2, 2);
      // tufts of grass along the edges that drop to something lower
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nh = groundAt(w.x + dx * SQ, w.z + dz * SQ); if (nh >= h) continue;
        for (let k = 0; k < 3; k++) { const t = (k - 1) * 1.9 + (hash(c * 3 + k, r) - 0.5) * 0.8, tx = w.x + dx * 2.75 + (dz ? t : 0), tz = w.z + dz * 2.75 + (dx ? t : 0); if (tx > -46.5 && tx < -37 && tz > -37.5 && tz < -27) continue;
          vbox(stat, tx, tz, 0.9, 0.9, h - 0.05, 0.35, '#6fbf4f', { vc: 'hedge', shadow: false }); } } }
    // ten small bushes along the south foot
    for (let k = 0; k < 10; k++) { const x = -74 + k * 3.6 + hash(k, 2) * 1.2; if (x > -40.5) continue; vbox(stat, x, -26.4, 1.5, 1.1, 0, 0.9, LEAVES[k % 4], { vc: 'hedge' }); vbox(stat, x + 0.3, -26.4, 0.9, 0.7, 0.8, 0.45, LEAVES[(k + 1) % 4], { vc: 'hedge' }); }
    // the stone stair in three flights, with a white handrail
    const STONE = '#e3d9c6', RAIL = '#fbfbf6';
    const flight = (x1, z1, x2, z2, y1, y2, across) => { const n = Math.round((y2 - y1) / 0.5), alongX = Math.abs(x2 - x1) > Math.abs(z2 - z1);
      for (let k = 0; k < n; k++) { const f = (k + 0.5) / n, x = x1 + (x2 - x1) * f, z = z1 + (z2 - z1) * f, len = (alongX ? Math.abs(x2 - x1) : Math.abs(z2 - z1)) / n + 0.02;
        vbox(stat, x, z, alongX ? len : across, alongX ? across : len, 0, y1 + (k + 1) * 0.5, STONE); }
      // the rail on the open side: posts and a sloping bar
      const side = across / 2 - 0.08, o = alongX ? [0, side] : [side, 0];
      for (let k = 0; k <= n; k += 2) { const f = k / n, x = x1 + (x2 - x1) * f + o[0], z = z1 + (z2 - z1) * f + o[1]; vbox(stat, x, z, 0.1, 0.1, y1 + f * (y2 - y1), 1.0, RAIL, { shadow: false }); }
      const a = new THREE.Vector3(x1 + o[0], y1 + 1.0, z1 + o[1]), c2 = new THREE.Vector3(x2 + o[0], y2 + 1.0, z2 + o[1]), mid = a.clone().add(c2).multiplyScalar(0.5), L = a.distanceTo(c2);
      const bar = vbox(stat, 0, 0, 0.09, 0.09, 0, 1, RAIL, { shadow: false }); bar.scale.set(0.09, L, 0.09); bar.position.copy(mid); bar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), c2.clone().sub(a).normalize()); };
    flight(-38.3, -27.6, -38.3, -32, 0, 3, 1.4); vbox(stat, -38.3, -32.7, 1.4, 1.4, 0, 3, STONE);
    flight(-39.6, -32.7, -44.6, -32.7, 3, 6, 1.4); flight(-46.2, -36, -50.8, -36, 6, 9, 1.4);
    // paths of pale paving from the stair's landings towards the homes
    for (const [x1, z1, x2, z2, y] of [[-46.2, -33.4, -45, -32, 6], [-45.6, -37, -44.9, -33.4, 6], [-40, -33.6, -39, -38, 3]]) vbox(stat, (x1 + x2) / 2, (z1 + z2) / 2, Math.abs(x2 - x1) + 1, Math.abs(z2 - z1) + 1, y, 0.04, '#eadfca', { shadow: false });
    // the Hill Top green: the tree, the bench, a white flagpole with a long sky-blue pennant, and a small telescope on a post
    bench(stat, hillTop.x2 - 1.2, hillTop.z + 1.5, -Math.PI / 2, 9);
    vbox(stat, -51.6, -38.6, 0.16, 0.16, 9, 8, '#fbfbf6'); vbox(stat, -51.6, -38.6, 0.3, 0.3, 17, 0.2, '#fbfbf6');
    const pennant = group(g, -51.6, 16.4, -38.6); for (let k = 0; k < 5; k++) b(pennant, 0.45 + k * 0.62, 0, 0.64, 0.05, -0.32 + k * 0.05, 0.64 - k * 0.1, '#7fc4f2', { shadow: false });
    live.push((t) => { pennant.rotation.y = 0.4 + Math.sin(t * 1.4) * 0.22; pennant.children.forEach((m, k) => { m.position.z = Math.sin(t * 4 - k * 0.9) * 0.08 * k; }); });
    vbox(stat, -51.7, -36.2, 0.12, 0.12, 9, 1.1, K.dark); const scope = group(stat, -51.7, 10.15, -36.2); scope.rotation.set(0, 0.8, 0.35); b(scope, 0, 0, 0.9, 0.22, 0, 0.22, '#fbfbf6'); b(scope, 0.42, 0, 0.12, 0.28, -0.03, 0.28, K.dark); }

  // ---- homes: four shapes, coloured doors, framed windows with sills, two or three extras each, solar tiles on one in three (A3) -------------
  // No two neighbouring homes share a roof colour: the colour of the home on square (c, r) is number (c + 2r) mod 4. Nothing rises higher than before.
  const homes = [], lakeHomes = [];
  function home(c, r, { y = 0, low = false, face = 0, dz = 0, deep = 4.5, flat = false } = {}) {
    const w = toWorld(c, r), x0 = w.x, z0 = w.z + dz, i = c * 3 + r, wall = K.walls[i % 3], roof = K.roofs[(c + 2 * r) % 4], tile = tileMat('tile', roof);
    const marker = group(g, x0, y, z0); marker.rotation.y = face; marker.userData.keep = true; marker.name = 'home';
    const p = group(stat, x0, y, z0); p.rotation.y = face;
    const shape = flat ? 'flat' : ['one', 'two', 'L', 'dormer'][low ? [0, 2, 3][(c * 5 + r * 3) % 3] : (c * 7 + r * 3) % 4], wh = low ? 2.5 : shape === 'two' ? 4.0 : 3.5;
    const wx = (lx, lz) => [x0 + (face ? -lx : lx), z0 + (face ? -lz : lz)];
    const wallBox = (x, z, w2, d2, h) => (i % 2 ? texBox(p, x, z, w2, d2, 0, h, tileMat('board', wall), 1.6, 0.8) : b(p, x, z, w2, d2, 0, h, wall));
    // a window with a slate frame and a stone sill, on the front (z) or on the east side (x)
    const win = (x, z, w2, y2, h2, side = false) => { if (side) { b(p, x - 0.02, z, 0.08, w2 + 0.22, y2 - 0.11, h2 + 0.22, K.dark, { shadow: false }); winBox(p, x + 0.02, z, 0.08, w2, y2, h2); b(p, x + 0.1, z, 0.2, w2 + 0.3, y2 - 0.12, 0.1, '#dfe3e8', { shadow: false }); }
      else { b(p, x, z - 0.02, w2 + 0.22, 0.08, y2 - 0.11, h2 + 0.22, K.dark, { shadow: false }); winBox(p, x, z + 0.02, w2, 0.08, y2, h2); b(p, x, z + 0.1, w2 + 0.3, 0.2, y2 - 0.12, 0.1, '#dfe3e8', { shadow: false }); } };
    const front = shape === 'L' ? deep / 2 - 1.5 : deep / 2, bodyZ = shape === 'L' ? -0.75 : 0, bodyD = shape === 'L' ? deep - 1.5 : deep;
    wallBox(0, bodyZ, 4.5, bodyD, wh); if (shape === 'L') { wallBox(1.25, deep / 2 - 0.75, 2.0, 1.5, wh - 0.6); texBox(p, 1.25, deep / 2 - 0.7, 2.4, 1.8, wh - 0.6, 0.4, tile, 1.6, 1.6); }
    if (shape === 'flat') { b(p, 0, 0, 4.7, deep + 0.2, wh, 0.3, K.roofs[3]); for (const s of [-1, 1]) b(p, s * 2.3, 0, 0.12, deep + 0.2, wh + 0.3, 0.3, '#dfe3e8', { shadow: false }); }
    else if (shape === 'two') { texBox(p, 0, 0, 5, deep + 0.5, wh, 0.5, tile, 1.6, 1.6); texBox(p, 0, 0, 3.6, deep - 0.9, wh + 0.5, 0.5, tile, 1.6, 1.6); }
    else { texBox(p, 0, bodyZ, 5, bodyD + 0.5, wh, 0.5, tile, 1.6, 1.6); texBox(p, 0, bodyZ, 3.6, bodyD - 0.9, wh + 0.5, 0.5, tile, 1.6, 1.6); texBox(p, 0, bodyZ, 2.2, Math.max(1, bodyD - 2.3), wh + 1, 0.5, tile, 1.6, 1.6); }
    const top = shape === 'flat' ? wh + 0.3 : shape === 'two' ? wh + 1.0 : wh + 1.5;
    b(p, -1.1, front + 0.04, 1.0, 0.1, 0, 1.9, DOORS[(c * 2 + r * 3) % 5]); b(p, -1.1, front + 0.06, 1.2, 0.06, 1.9, 0.14, '#dfe3e8', { shadow: false });
    if (shape === 'L') win(1.25, deep / 2 + 0.02, 1.0, 1.0, 1.0); else win(1.1, front + 0.02, 1.1, wh * 0.3, 0.95);
    win(2.27, bodyZ, 1.2, wh * 0.3, 0.95, true);
    if (shape === 'two') { win(-1.1, front + 0.02, 1.0, 2.5, 0.9); win(1.1, front + 0.02, 1.0, 2.5, 0.9); win(2.27, bodyZ, 1.0, 2.5, 0.9, true); }
    if (shape === 'dormer') { b(p, 0.9, 1.75, 1.3, 1.0, wh + 0.5, 0.9, wall); texBox(p, 0.9, 1.75, 1.5, 1.2, wh + 1.4, 0.1, tile, 1.6, 1.6); b(p, 0.9, 2.24, 0.94, 0.06, wh + 0.62, 0.7, K.dark, { shadow: false }); winBox(p, 0.9, 2.27, 0.8, 0.06, wh + 0.68, 0.58); }
    // skylights on the roof that light at night, so that the town glows from straight above too (A5.5)
    if (shape === 'two') for (const s of [-0.9, 0.9]) roofLight(p, s, 0, top - 0.12, 0.6);
    else if (shape !== 'flat') for (const s of [-1.45, 1.45]) roofLight(p, s, bodyZ, wh + 0.9, 0.5);
    // solar tiles on the sunny side of one roof in three
    if (shape !== 'dormer' && shape !== 'flat' && hash(c * 1.7, r * 2.3) < 0.36) { const sz = face ? -1 : 1, zA = sz * (bodyZ + (bodyD + 0.5) / 2 - 0.05), zB = sz * (bodyZ + 1.0), yA = wh + 0.5, yB = top - 0.05, L = Math.hypot(zA - zB, yB - yA);
      const m = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.07, L), solarMat()); m.position.set(0, (yA + yB) / 2, (zA + zB) / 2); m.rotation.x = Math.atan2(yB - yA, Math.abs(zA - zB)) * sz; m.castShadow = true; m.receiveShadow = true; p.add(m); }
    // two or three extras, never within 6 of a pad site or a taxi stop
    const list = ['chimney', 'porch', 'planter', 'bicycle', 'hedge', 'fence', 'bench'].sort((a, d2) => hash(c * 3 + a.length, r) - hash(c * 3 + d2.length, r)), want = 2 + (hash(c, r * 5) < 0.5 ? 1 : 0); let got = 0, slot = false;
    for (const e of list) { if (got >= want) break; const small = deep < 4.5 || shape === 'L';
      const at = { chimney: [1.2, bodyZ - 0.6], porch: [-1.1, front + 0.45], planter: [1.1, front + 0.45], bench: [1.2, front + 0.5], bicycle: [2.55, bodyZ + 0.6], hedge: [-2.6, 0], fence: [0, front + 0.75] }[e];
      if ((e === 'fence' || e === 'porch') && small) continue; if ((e === 'planter' || e === 'bench') && (slot || shape === 'L')) continue; if (e === 'chimney' && shape === 'flat') continue;
      const [ex, ez] = wx(at[0], at[1]); if (!ok(ex, ez)) continue; got++;
      if (e === 'chimney') b(p, 1.2, bodyZ - 0.6, 0.6, 0.6, wh + 0.6, Math.max(0.6, (low ? 4.0 : 5.7) - wh - 0.6), K.rock);
      else if (e === 'porch') { b(p, -1.1, front + 0.45, 1.6, 0.9, 2.15, 0.14, roof); for (const s of [-0.7, 0.7]) b(p, -1.1 + s, front + 0.82, 0.1, 0.1, 0, 2.15, '#fbfbf6', { shadow: false }); }
      else if (e === 'planter') { slot = true; b(p, 1.1, front + 0.45, 1.3, 0.5, 0, 0.45, '#c98a5a', { tex: 'board' }); b(p, 1.1, front + 0.45, 1.1, 0.35, 0.45, 0.3, '#f0509b', { tex: 'leaf' }); }
      else if (e === 'bench') { slot = true; bench(p, 1.2, front + 0.55, Math.PI); }
      else if (e === 'bicycle') { const q = group(p, 2.55, 0, bodyZ + 0.6); q.rotation.y = Math.PI / 2; for (const s of [-0.45, 0.45]) b(q, s, 0, 0.62, 0.06, 0.05, 0.62, K.dark, { shadow: false }); b(q, 0, 0, 0.9, 0.06, 0.5, 0.08, DOORS[(c + r) % 5], { shadow: false }); b(q, 0.2, 0, 0.08, 0.06, 0.4, 0.4, DOORS[(c + r) % 5], { shadow: false }); }
      else if (e === 'hedge') vbox(p, -2.65, 0, 0.6, Math.min(deep, 4.6), 0, 1.0, LEAVES[(c + r) % 4], { vc: 'hedge' });
      else if (e === 'fence') { for (let t = -2.6; t <= 2.61; t += 0.65) if (Math.abs(t + 1.1) > 0.6) b(p, t, front + 0.75, 0.1, 0.1, 0, 0.8, '#fbfbf6', { shadow: false }); for (const [a1, a2] of [[-2.65, -1.7], [-0.5, 2.65]]) b(p, (a1 + a2) / 2, front + 0.75, a2 - a1, 0.06, 0.6, 0.08, '#fbfbf6', { shadow: false }); } }
    homes.push({ c, r, x: x0, z: z0, y, group: marker }); return { p, wh, front, shape, top };
  }
  for (const [c, r] of HILL_HOMES) { const w = toWorld(c, r), y = groundAt(w.x, w.z), h = home(c, r, { y, low: true, dz: -0.6 });
    // a small terraced garden for each Hill Home: a fence, a washing line or a vegetable bed (A2)
    const kind = (c + r) % 3, p = h.p, z = h.front + 0.55, [gx, gz] = [w.x + 1.2, w.z - 0.6 + z]; if (!ok(gx, gz)) continue;
    if (kind === 0) { for (let t = -2.6; t <= 2.61; t += 0.65) if (Math.abs(t + 1.1) > 0.6) b(p, t, z + 0.3, 0.1, 0.1, 0, 0.75, '#fbfbf6', { shadow: false }); b(p, -1.6, z + 0.3, 2.0, 0.06, 0.55, 0.08, '#fbfbf6', { shadow: false }); b(p, 1.0, z + 0.3, 3.3, 0.06, 0.55, 0.08, '#fbfbf6', { shadow: false }); }
    else if (kind === 1) { for (const s of [0.2, 2.5]) b(p, s, z, 0.08, 0.08, 0, 1.6, K.dark, { shadow: false }); b(p, 1.35, z, 2.3, 0.03, 1.55, 0.03, '#fbfbf6', { shadow: false }); for (const [k2, col] of ['#e5484d', '#5aa9e6', '#fbfbf6'].entries()) b(p, 0.7 + k2 * 0.65, z, 0.45, 0.04, 1.0, 0.55, col, { shadow: false }); }
    else { b(p, 1.4, z, 2.2, 0.8, 0, 0.25, '#7a5638'); for (let k2 = 0; k2 < 3; k2++) vbox(p, 0.65 + k2 * 0.75, z, 0.35, 0.6, 0.25, 0.25, '#58b24a', { vc: 'hedge', shadow: false }); }
    vbox(p, -1.1, z, 0.9, 0.9, 0, 0.04, '#eadfca', { shadow: false }); }
  for (const c of [18, 19, 22, 23]) for (const r of [3, 4]) if (inPlot(c, r)) { const h = home(c, r); if (r === 4) lakeHomes.push(h.p); }
  for (const c of [2, 6, 7]) for (const r of [15, 16]) if (inPlot(c, r)) home(c, r);
  // Old Town: the homes face each other across the lane (see QUESTIONS.md); two of them have flat roofs with roof gardens (A3.7)
  for (const c of [22, 23, 24]) { const flatA = c === 22, flatB = c === 24;
    const a = home(c, 15, { deep: 3.5, dz: -1.25, flat: flatA }), d = home(c, 16, { deep: 3.5, dz: 1.25, face: Math.PI, flat: flatB });
    for (const [h, on, cc, rr, sz] of [[a, flatA, c, 15, -1.25], [d, flatB, c, 16, 1.25]]) { if (!on) continue; const w = toWorld(cc, rr), y = h.wh + 0.3;
      for (const [lx, lz, kind] of [[-1.4, 0.6, 'p'], [1.4, 0.6, 'p'], [-1.5, -0.7, 't'], [0.6, -0.6, 'b'], [1.6, -0.7, 'l']]) { const [ex, ez] = [w.x + (sz > 0 ? -lx : lx), w.z + sz + (sz > 0 ? -lz : lz)]; if (!ok(ex, ez)) continue;
        if (kind === 'p') planter(h.p, lx, lz, 1.2, 0.6, y); else if (kind === 't') treeParts(h.p, lx, lz, { kind: 'bush', k: 0.8, y, col: LEAVES[1] }); else if (kind === 'b') bench(h.p, lx, lz, 0, y); else roofLight(h.p, lx, lz, y); } } }
  // the greens: two trees at the north edge of the Lakeside green, kept clear of its stop and its pad site
  { const lg = PLACES.lakesideGreen; anyTree(g, lg.x1 + 0.6, lg.z1 + 0.6, { k: 0.9, kind: 'oak' }); anyTree(g, lg.x2 - 0.6, lg.z1 + 0.6, { k: 0.9, kind: 'blossom' }); }

  // ---- Heron Lake as water (A2), with the Lakeside Homes upside down in it -------------------------------------------------------------------
  const lake = buildLake(g, { reflect: lakeHomes });

  // ---- trees (A3): five kinds, in loose clumps of two to five, never in rows; the wood; the avenue of poplars along Tower Road --------------
  // (the avenue starts at z 36 on both sides, so that the street camera at z 30 sees the Sky Tower; see QUESTIONS.md)
  const hillTree = plotTree(g, hillTop.x2 - 1.6, hillTop.z1 + 1.6, { kind: 'oak', k: 1.1, y: 9 });
  for (let r = 7; r <= 8; r++) for (let c = 2; c <= 7; c++) { if (!inPlot(c, r)) continue; const w = toWorld(c, r), n = 2 + (hash(c, r * 3) < 0.5 ? 1 : 0);
    for (let k = 0; k < n; k++) { const x = w.x + (hash(c * 3 + k, r) - 0.5) * 4.2, z = w.z + (hash(r * 3 + k, c) - 0.5) * 4.2; if (!ok(x, z)) continue; anyTree(g, x, z, { k: 1.2, kind: hash(x, z) < 0.45 ? 'fir' : hash(z, x) < 0.15 ? 'blossom' : 'oak' }); } }
  const AVENUE = (c, r) => (c === 16 && r >= 13 && r <= 20) || (c === 18 && r >= 17), HOSPITAL = (c, r) => (c === 6 || c === 7) && (r === 9 || r === 10);
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) { if (kindAt(c, r) !== 'grass' || hash(c * 5.3, r * 2.9) > 0.22 || AVENUE(c, r) || HOSPITAL(c, r)) continue;
    const w = toWorld(c, r), n = 2 + Math.floor(hash(c * 1.9, r * 7.1) * 4);
    for (let k = 0; k < n; k++) { const x = w.x + (hash(c * 3 + k, r * 3) - 0.5) * 3.6, z = w.z + (hash(r * 3 + k, c * 3) - 0.5) * 3.6; if (!ok(x, z) || nearLine(x, z)) continue; anyTree(g, x, z); } }
  for (let z = 36; z <= 60; z += 8) { const q = toSquare(12.8, z); if (kindAt(q.c, q.r) === 'grass' && ok(12.8, z)) plotTree(g, 12.8, z, { kind: 'poplar', k: 1.15, ry: z * 0.3, col: LEAVES[2] }); }
  for (let z = 36; z <= 60; z += 8) { const q = toSquare(23.2, z); if (kindAt(q.c, q.r) === 'grass' && ok(23.2, z)) plotTree(g, 23.2, z, { kind: 'poplar', k: 1.15, ry: z * 0.3, col: LEAVES[2] }); }

  // ---- North Fields: three white wind turbines 22 tall whose blades turn once in six seconds ------------------------------------------------
  const rotors = PLACES.northFields.turbines.map(([c, r]) => { const w = toWorld(c, r); b(stat, w.x, w.z, 1.1, 1.1, 0, 8, '#fbfbf6'); b(stat, w.x, w.z, 0.8, 0.8, 8, 7.6, '#fbfbf6'); b(stat, w.x, w.z, 1.1, 2.4, 15.4, 1.2, '#fbfbf6');
    const rot = group(g, w.x, 16, w.z + 1.35); b(rot, 0, 0, 0.7, 0.5, -0.35, 0.7, '#dfe3e8'); for (let k = 0; k < 3; k++) { const a = group(rot, 0, 0, 0); a.rotation.z = k * Math.PI * 2 / 3; b(a, 0, 0, 0.55, 0.2, 0.3, 5.7, '#fbfbf6'); } return rot; });
  const turbines = { tick(t) { for (const [k, r] of rotors.entries()) r.rotation.z = -t * Math.PI * 2 / 6 + k; } };

  // ---- the hospital: white, rows of windows, red crosses, its round roof pad, a glass canopy, a lower wing with a roof garden, a garden, an ambulance
  { const h = PLACES.hospital, p = group(stat, h.x, 0, h.z - 0.5), cross = (q, x, y, z, alongX) => { const w = alongX ? [3, 0.12] : [0.12, 3], v = alongX ? [1, 0.12] : [0.12, 1]; b(q, x, z, ...w, y - 0.5, 1, K.cross); b(q, x, z, ...v, y - 1.5, 3, K.cross); };
    b(p, 0, 0, 11, 11, 0, 14.7, K.hospital); b(p, 0, 0, 11.3, 11.3, 14.1, 0.6, '#dfe3e8');
    for (let f = 0; f < 4; f++) { const y = 1.4 + f * 3.1; winBox(p, -1, 5.52, 7, 0.08, y, 1.4); winBox(p, 0, -5.52, 9, 0.08, y, 1.4); winBox(p, -5.52, 0, 0.08, 9, y, 1.4); winBox(p, 5.52, 1, 0.08, 7, y, 1.4);
      for (const z of [5.56, -5.56]) b(p, 0, z, 11.1, 0.1, y - 0.2, 0.14, '#dfe3e8', { shadow: false }); }
    cross(p, 3.6, 12.2, 5.58, true); cross(p, 5.58, 12.2, -3.4, false); b(p, 3.6, 5.6, 2.6, 0.1, 0, 2.3, '#9fd8ee');
    // the glass entrance canopy on four posts, with planters either side of the door
    const GL = new THREE.MeshLambertMaterial({ color: '#bfe9ff', transparent: true, opacity: 0.45, depthWrite: false }); blk(p, 3.6, 7.0, 4.4, 2.8, 2.7, 0.12, '#bfe9ff', { shadow: false, mat: GL });
    b(p, 3.6, 7.0, 4.6, 3.0, 2.82, 0.08, '#dfe3e8', { shadow: false }); for (const [sx, sz] of [[-2.1, 1.3], [2.1, 1.3]]) b(p, 3.6 + sx, 7.0 + sz, 0.14, 0.14, 0, 2.7, '#dfe3e8');
    planter(p, 1.0, 6.3, 1.2, 0.7); planter(p, 6.0, 6.3, 0.9, 0.7, 0, '#ffffff');
    const hp = group(p, 0, 14.7, 0.5), on = glow('#3ddc84', 2.4); b(hp, 0, 0, 6, 6, 0, 0.1, '#dfe3e8'); const disc = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 0.3, 40), M('#fbfbf6', { raw: true })); disc.position.y = 0.15; disc.receiveShadow = true; hp.add(disc);
    b(hp, 0, 0, 3.2, 0.9, 0.3, 0.02, K.cross, { shadow: false }); b(hp, 0, 0, 0.9, 3.2, 0.3, 0.02, K.cross, { shadow: false });
    for (const [x, z] of [[0, 2.75], [2.75, 0], [0, -2.75], [-2.75, 0]]) blk(hp, x, z, 0.3, 0.3, 0.3, 0.14, '#3ddc84', { shadow: false, mat: on });
    for (const [x, z] of [[-4.7, -4.7], [4.7, -4.7], [-4.7, 4.7], [4.7, 4.7]]) roofLight(p, x, z, 14.7, 0.6);
    // the lower wing to the east, 4 tall, with a roof garden: planters, a small tree and a bench
    b(stat, -49, -9.5, 5, 4, 0, 4, K.hospital); b(stat, -49, -9.5, 5.2, 4.2, 4, 0.3, '#dfe3e8'); winBox(stat, -49, -7.48, 3.6, 0.08, 1.3, 1.4); winBox(stat, -46.48, -9.5, 0.08, 2.6, 1.3, 1.4);
    planter(stat, -50.6, -10.9, 1.4, 0.7, 4.3); planter(stat, -47.4, -10.9, 1.4, 0.7, 4.3, '#ffffff'); treeParts(stat, -47.3, -8.4, { kind: 'oak', k: 0.45, y: 4.3, col: LEAVES[1] }); bench(stat, -49.6, -8.3, Math.PI, 4.3); roofLight(stat, -50.9, -8.1, 4.3);
    // the garden with benches, and the electric ambulance at the door
    for (const [x, z, t] of [[-49.2, -12.9, 0], [-46.6, -12.9, 0]]) bench(stat, x, z, t); planter(stat, -51.0, -13.7, 1.0, 0.8); vbox(stat, -45.4, -13.4, 1.6, 1.4, 0, 0.9, LEAVES[0], { vc: 'hedge' });
    const amb = group(stat, -48.5, 0, -6.2); b(amb, 0, 0, 3.4, 1.7, 0.35, 1.6, '#fbfbf6'); b(amb, -1.3, 0, 0.8, 1.72, 0.9, 0.7, '#9fd8ee'); b(amb, 0.2, 0, 2.6, 1.74, 0.75, 0.22, '#3ddc84'); b(amb, 0.6, 0, 0.9, 1.76, 1.15, 0.12, K.cross);
    b(amb, -0.6, 0, 0.9, 0.4, 1.95, 0.14, '#5aa9e6'); for (const [sx, sz] of [[-1.1, -0.85], [1.1, -0.85], [-1.1, 0.85], [1.1, 0.85]]) b(amb, sx, sz, 0.6, 0.2, 0, 0.6, K.navy); }

  // ---- the Glass Towers: floor bands, roof terraces with small trees, a mast with a red light each, and glass that shows the sky ----------------
  const towerTex = patTex('win').clone(); towerTex.wrapS = towerTex.wrapT = THREE.RepeatWrapping; towerTex.needsUpdate = true;
  const GLASS = new THREE.MeshLambertMaterial({ color: K.glass, map: towerTex, emissive: new THREE.Color('#ffbf80'), emissiveMap: towerTex, emissiveIntensity: 0 }); lit.push([GLASS, 0.75]); patch(GLASS, { glassy: true, win: true, winKey: true });
  const red = glow('#ff4d4d', 2.4);
  // placed off the line from the start view on the hill top (-66, 12.5, -36) to the Sky Tower, so that the tower is not hidden (see QUESTIONS.md)
  for (const [x, z, w, d, h] of [[-12.6, -17.3, 4.6, 4.4, 22], [-5, -25.4, 4, 3.2, 28], [-6.5, -17, 4.4, 3.8, 25]]) { texBox(stat, x, z, w, d, 0, h, GLASS, 1.25, 1.5); b(stat, x, z, w + 0.3, d + 0.3, 0, 0.9, '#dfe3e8'); b(stat, x, z, w + 0.3, d + 0.3, h, 0.5, '#dfe3e8');
    for (let y = 3; y < h - 1; y += 3) b(stat, x, z, w + 0.16, d + 0.16, y, 0.16, '#dfe3e8', { shadow: false });
    b(stat, x + w * 0.2, z - d * 0.2, w * 0.4, d * 0.4, h + 0.5, 1.2, '#dfe3e8');
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b(stat, x + sx * w / 2, z + sz * d / 2, 0.36, 0.36, 0, h, '#dfe3e8');
    planter(stat, x - w * 0.22, z + d * 0.28, w * 0.45, 0.6, h + 0.5); treeParts(stat, x - w * 0.25, z - d * 0.15, { kind: 'oak', k: 0.42, y: h + 0.5, col: LEAVES[3] });
    roofLight(stat, x + w * 0.32, z + d * 0.3, h + 0.5, 0.5); vbox(stat, x + w * 0.2, z - d * 0.2, 0.14, 0.14, h + 1.7, 3.0, '#dfe3e8', { shadow: false }); blk(stat, x + w * 0.2, z - d * 0.2, 0.36, 0.36, h + 4.7, 0.36, '#ff4d4d', { shadow: false, mat: red }); }

  // ---- Tower Square: four trees in planters, eight benches, the noticeboard with its face empty, and a round fountain at (0, -21) ----------------
  { for (const [x, z] of [[-0.5, -25], [7, -25.5], [-0.5, -14.5], [7.5, -11]]) { b(stat, x, z, 2.2, 2.2, 0, 0.7, '#dfe3e8'); plotTree(g, x, z, { kind: hash(x, z) < 0.5 ? 'oak' : 'blossom', k: 0.8, y: 0.7 }); }
    for (const [x, z, t] of [[2.6, -21.5, 0], [5.4, -21.5, 0], [2.6, -15.5, Math.PI], [5.4, -15.5, Math.PI], [-1.7, -19.8, Math.PI / 2], [-1.7, -17.2, Math.PI / 2], [9.6, -23.6, 0], [4.2, -10.6, Math.PI]]) bench(stat, x, z, t);
    const nb = PLACES.noticeboard, p = group(stat, nb.x, 0, nb.z); for (const s of [-1.4, 1.4]) b(p, s, 0, 0.22, 0.22, 0, 2.9, K.dark); b(p, 0, 0, 3.2, 0.3, 1.0, 1.9, K.dark); b(p, 0, 0.16, 2.9, 0.04, 1.15, 1.6, '#f6f0dc', { shadow: false }); b(p, 0, 0, 3.6, 0.7, 2.9, 0.22, '#2bb3a3');
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.35, 0.55, 28), M('#dfe3e8', { raw: true })); basin.position.set(0, 0.275, -21); basin.castShadow = basin.receiveShadow = true; stat.add(basin);
    const pool = new THREE.Mesh(new THREE.CircleGeometry(1.08, 28), new THREE.MeshLambertMaterial({ color: '#7fd3e8', emissive: new THREE.Color('#3a98d4'), emissiveIntensity: 0.25 })); pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.56, -21); g.add(pool);
    const jetM = new THREE.MeshBasicMaterial({ color: '#e8f8ff', transparent: true, opacity: 0.75, depthWrite: false }), jet = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 1, 8), jetM); jet.position.set(0, 0.56, -21); g.add(jet);
    const drops = Array.from({ length: 8 }, () => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.16, 0.1), jetM); g.add(m); return m; });
    live.push((t) => { const hh = 1.5 + Math.sin(t * 3.1) * 0.12; jet.scale.y = hh; jet.position.y = 0.56 + hh / 2; drops.forEach((m, k) => { const f = ((t * 0.9 + k / 8) % 1), a = k / 8 * Math.PI * 2; m.position.set(Math.cos(a) * f * 0.9, 0.56 + hh + f * 0.3 - f * f * (hh + 0.4), -21 + Math.sin(a) * f * 0.9); }); }); }

  // ---- the Sky Tower: a white shaft, an orange band with a digital clock on each side and a ring of lights, a balcony, a glass control room with
  // two people at desks, a radar dish, two flags, a mast with a red light, a glass lift, and a pale beam that turns at dusk and at night
  const ST = PLACES.skyTower;
  const ROOM = emit(K.room, '#bfe9ff', 0.9, { transparent: true, opacity: 0.55, depthWrite: false });
  const BANDLIGHT = emit('#fbfbf6', '#ffd9b8', 2.4);
  let liftCar;
  { const p = group(stat, ST.x, 0, ST.z); b(p, 0, 0, 5, 5, 0, 0.4, '#dfe3e8'); b(p, 0, 0, 4, 4, 0, 30, K.shaft); b(p, 0, 0, 4.3, 4.3, 24, 4, K.band);
    for (let k = 0; k < 4; k++) { const f = group(p, Math.sin(k * Math.PI / 2) * 2.16, 26, Math.cos(k * Math.PI / 2) * 2.16); f.rotation.y = k * Math.PI / 2; const face = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.4), digitMat); f.add(face);
      for (const s of [-1.5, -0.5, 0.5, 1.5]) blk(f, s, 0.03, 0.22, 0.06, 1.48, 0.22, '#fbfbf6', { shadow: false, mat: BANDLIGHT }); }
    b(p, 0, 0, 11.4, 11.4, 28.7, 0.3, '#dfe3e8'); for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2, d = group(p, 0, 0, 0); d.rotation.y = a; b(d, 0, 5.6, 11.2, 0.08, 29.75, 0.08, '#fbfbf6', { shadow: false }); for (let s = -5.4; s <= 5.41; s += 1.35) b(d, s, 5.6, 0.08, 0.08, 29, 0.8, '#fbfbf6', { shadow: false }); }
    b(p, 0, 0, 9.4, 9.4, 29.6, 0.5, '#dfe3e8'); const room = new THREE.Mesh(new THREE.BoxGeometry(9, 3.4, 9), ROOM); room.position.y = 31.8; p.add(room);
    const SCREEN = glow('#8fd6ff', 1.3);
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b(p, sx * 4.4, sz * 4.4, 0.3, 0.3, 30.1, 3.4, '#dfe3e8'); for (let k = 0; k < 4; k++) { const d = group(p, Math.sin(k * Math.PI / 2) * 3.2, 30.1, Math.cos(k * Math.PI / 2) * 3.2); d.rotation.y = k * Math.PI / 2; b(d, 0, 0, 3.6, 0.8, 0, 1.0, K.dark); blk(d, 0, -0.2, 3.2, 0.12, 1.0, 0.5, '#8fd6ff', { shadow: false, mat: SCREEN }); }
    b(p, 0, 0, 9.6, 9.6, 33.5, 0.5, '#fbfbf6'); b(p, 0, 0, 4, 4, 34, 0.3, '#fbfbf6'); b(p, 0, 0, 0.25, 0.25, 34, 1.7, '#dfe3e8'); blk(p, 0, 0, 0.45, 0.45, 35.6, 0.4, '#ff4d4d', { shadow: false, mat: glow('#ff4d4d', 2.4) });
    for (const sx of [-0.7, 0.7]) b(p, sx, 2.12, 0.12, 0.24, 0, 29.6, '#dfe3e8');
    liftCar = group(g, ST.x, 0.4, ST.z + 3); const glassCar = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.4, 1.6), new THREE.MeshLambertMaterial({ color: K.room, transparent: true, opacity: 0.5, depthWrite: false })); glassCar.position.y = 1.2; liftCar.add(glassCar);
    b(liftCar, 0, 0, 1.7, 1.7, 0, 0.15, '#dfe3e8'); b(liftCar, 0, 0, 1.7, 1.7, 2.4, 0.15, '#dfe3e8'); }
  // the radar dish, turning once in 4 seconds; two flags; the beam
  const radar = group(g, ST.x - 3.6, 34, ST.z - 3.6); b(radar, 0, 0, 0.22, 0.22, 0, 0.8, '#dfe3e8'); const dish = group(radar, 0, 0.9, 0); { const q = group(dish, 0, 0, 0); q.rotation.x = -0.5; b(q, 0, 0, 1.8, 0.14, -0.5, 1.0, '#fbfbf6'); b(q, 0, 0.5, 0.1, 0.9, 0, 0.1, K.dark, { shadow: false }); }
  const flags = [[ST.x + 3.8, ST.z - 3.8, '#2bb3a3'], [ST.x - 3.8, ST.z + 3.8, '#ff8a2a']].map(([x, z, col]) => { b(stat, x, z, 0.12, 0.12, 34, 2.6, '#dfe3e8'); const f = group(g, x, 35.9, z); b(f, 0.62, 0, 1.2, 0.05, 0, 0.7, col, { shadow: false }); return f; });
  const beamMat = new THREE.MeshBasicMaterial({ color: '#cfe0ff', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  const beam = group(g, ST.x, 35.6, ST.z); { const geo = new THREE.ConeGeometry(7, 70, 20, 1, true); geo.translate(0, -35, 0); geo.rotateZ(Math.PI / 2); const m = new THREE.Mesh(geo, beamMat); m.rotation.z = -0.12; m.frustumCulled = false; beam.add(m); }
  const deskPeople = [crew(g, { at: [ST.x - 1.0, 30.1, ST.z + 2.3], heading: 0 }), crew(g, { at: [ST.x + 1.2, 30.1, ST.z + 2.3], heading: 0.2 })];
  const clock = { hour: options.hour ?? 9, minute: options.minute ?? 0 };
  function setClock(hour, minute = 0) { clock.hour = hour; clock.minute = minute; const x = digitCanvas.getContext('2d'), text = String(Math.floor(hour) % 24).padStart(2, '0') + ':' + String(Math.floor(minute)).padStart(2, '0');
    x.fillStyle = K.clockFace; x.fillRect(0, 0, 320, 192); x.fillStyle = K.figures; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 118px ui-monospace, "DejaVu Sans Mono", Menlo, Consolas, monospace'; x.fillText(text, 160, 100); digitTex.needsUpdate = true; }
  setClock(clock.hour, clock.minute);
  const tower = { x: ST.x, z: ST.z, top: ST.y, clockY: ST.clockY, roomY: ST.roomY, roomTop: ST.roomTop, setClock, clock: () => ({ ...clock }),
    lift: { car: liftCar, height: 0.4, setHeight(y) { this.height = clamp(y, 0.4, 27.2); liftCar.position.y = this.height; } } };

  // ---- the Drone Depot: three wide doors to the south showing racks of drones with pulsing green charging lights, a belt of parcels, trolleys
  const CHARGE = new THREE.MeshBasicMaterial({ color: new THREE.Color('#3ddc84').multiplyScalar(2.2) }), CHARGE0 = CHARGE.color.clone();
  { const d = PLACES.depot, p = group(stat, d.x, 0, d.z - 0.5), W = K.depotWall;
    b(p, 0, -5.35, 11, 0.3, 0, 4.6, W); for (const s of [-1, 1]) b(p, s * 5.35, 0, 0.3, 11, 0, 4.6, W); for (const [x1, x2] of [[-5.5, -5], [-2.2, -1.4], [1.4, 2.2], [5, 5.5]]) b(p, (x1 + x2) / 2, 5.35, x2 - x1, 0.3, 0, 3.6, W); b(p, 0, 5.35, 11, 0.3, 3.6, 1.0, W);
    for (const x of [-3.6, 0, 3.6]) b(p, x, 5.52, 2.8, 0.06, 3.5, 0.12, '#ff8a2a', { shadow: false });
    b(p, 0, 0, 11.3, 11.3, 4.6, 0.4, K.depotRoof); b(p, 0, 0, 10.6, 10.6, 0.02, 0.06, '#c9ced6', { shadow: false });
    for (const x of [-3.6, 0, 3.6]) { for (const sx of [-1.1, 1.1]) b(p, x + sx, -4.3, 0.14, 1.4, 0, 3.4, '#9aa3b0'); for (const y of [0.6, 1.6, 2.6]) { b(p, x, -4.3, 2.4, 1.4, y, 0.1, '#c9ced6');
      for (const sx of [-0.55, 0.55]) { b(p, x + sx, -4.2, 0.7, 0.7, y + 0.1, 0.28, '#fbfbf6'); const m = blk(p, x + sx, -3.82, 0.16, 0.04, y + 0.15, 0.12, '#3ddc84', { shadow: false, mat: CHARGE }); m.userData.ownMat = true; } } }
    b(p, 0, -1.2, 8.6, 1.0, 0, 0.75, '#5b5d68'); b(p, 0, -1.2, 8.8, 1.1, 0.75, 0.06, '#2a2f3d', { shadow: false });
    for (const sx of [-4.1, 4.1]) { const q = group(p, sx, 0, 3.4); b(q, 0, 0, 1.2, 0.8, 0.25, 0.1, '#9aa3b0'); b(q, -0.6, 0, 0.08, 0.8, 0.25, 1.0, '#9aa3b0'); for (const [px2, py] of [[0.05, 0.35], [0.1, 0.8]]) b(q, px2, 0, 0.8, 0.6, py, 0.45, '#c9a36b'); for (const s of [-0.4, 0.4]) b(q, s, 0, 0.12, 0.7, 0, 0.25, K.navy, { shadow: false }); }
    for (const [x, z] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) roofLight(p, x, z, 5.0, 0.5);
    const inside = new THREE.PointLight('#fff4e0', 14, 12, 2); inside.position.set(d.x, 3.6, d.z - 0.5); g.add(inside);
    const ringMat = M(K.circle, { raw: true }); for (const z of [0.5, 3.9]) for (const x of [-3.4, 0, 3.4]) { const ring = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.2, 40), ringMat); ring.rotation.x = -Math.PI / 2; ring.position.set(x, 5.02, z); p.add(ring); const dot = new THREE.Mesh(new THREE.CircleGeometry(0.22, 20), ringMat); dot.rotation.x = -Math.PI / 2; dot.position.set(x, 5.02, z); p.add(dot); }
    for (const x of [-3.6, 0, 3.6]) pools.push([d.x + x, d.z + 5.6, 3.2, 0.22]); }
  const parcels = Array.from({ length: 5 }, () => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.45, 0.6), M('#c9a36b', { raw: true })); m.castShadow = true; g.add(m); return m; });
  live.push((t) => { const d = PLACES.depot; parcels.forEach((m, k) => { m.position.set(d.x - 4 + ((k * 1.7 + t * 0.6) % 8.5), 1.04, d.z - 1.7); }); const f = 1.0 + 0.45 * Math.sin(t * 3.2); CHARGE.color.copy(CHARGE0).multiplyScalar(f); });

  // ---- Market Row: shops with striped awnings, hanging picture signs, bunting, crates of fruit, four café tables with parasols, roof gardens -----
  { const SHOPS = [[18, '#ff8a2a', K.walls[2]], [19, '#2bb3a3', K.walls[0]]];
    for (const [c, awning, wall] of SHOPS) { const w = toWorld(c, 12), p = group(stat, w.x, 0, 6.5); b(p, 0, 0, 5.4, 4.6, 0, 4.6, wall); b(p, 0, 0, 5.6, 4.8, 4.6, 0.4, K.roofs[3]);
      b(p, -0.8, -2.28, 2.8, 0.06, 0.6, 2, '#3b3f4f'); b(p, 1.6, -2.32, 1.0, 0.1, 0, 2.2, DOORS[c % 5]); blk(p, -0.8, -2.42, 2.8, 0.04, 0.6, 2, K.glass, { shadow: false, mat: new THREE.MeshLambertMaterial({ color: K.glass, transparent: true, opacity: 0.3, depthWrite: false }) });
      winBox(p, -0.8, -2.3, 2.6, 0.03, 0.65, 1.9);
      b(p, -0.8, -2.4, 2.8, 0.18, 0.55, 0.1, '#dfe3e8');
      if (c === 18) for (let k = 0; k < 4; k++) b(p, -1.9 + k * 0.72, -2.38, 0.55, 0.18, 0.65, 0.3, '#c98a4a');   // the bakery's loaves
      for (let k = 0; k < 6; k++) b(p, -2.25 + k * 0.9, -2.9, 0.9, 1.2, 2.85, 0.14, k % 2 ? '#fbfbf6' : awning); b(p, 0, -3.5, 5.4, 0.08, 2.5, 0.4, awning);
      // the roof garden: planters, a small tree, a bench and two roof lights
      planter(p, -1.6, 1.4, 1.6, 0.7, 5.0); treeParts(p, 1.5, 1.2, { kind: 'bush', k: 0.75, y: 5.0, col: LEAVES[3] }); bench(p, -0.2, -0.6, 0, 5.0); roofLight(p, 2.0, -1.4, 5.0); roofLight(p, -2.1, -1.5, 5.0);
      pools.push([w.x - 0.8, 3.2, 3.4, 0.18]); }
    // four hanging picture signs, a loaf, a cup, a book and a flower
    for (const [x, kind] of [[21.8, 'loaf'], [27.8, 'cup'], [32.2, 'book'], [33.6, 'flower']]) { const wallZ = x > 33 ? 3.5 : 4.2; b(stat, x, (wallZ + 3.1) / 2, 0.08, wallZ - 3.1, 3.55, 0.08, K.dark, { shadow: false });
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.9), [M(K.dark, { raw: true }), M(K.dark, { raw: true }), M(K.dark, { raw: true }), M(K.dark, { raw: true }), new THREE.MeshLambertMaterial({ map: signTex(kind) }), new THREE.MeshLambertMaterial({ map: signTex(kind) })]);
      m.rotation.y = Math.PI / 2; m.position.set(x, 3.0, 3.2); m.castShadow = true; g.add(m); }
    // bunting of small coloured flags across the front, swaying in the wind
    const bunt = group(g, 0, 4.25, 3.2), BC = ['#e5484d', '#2bb3a3', '#5aa9e6', '#ff8a2a', '#f0509b', '#fbfbf6'];
    b(bunt, 27.5, 0, 11, 0.03, 0, 0.03, '#fbfbf6', { shadow: false }); for (let k = 0; k < 20; k++) { const x = 22.3 + k * 0.55, sag = -Math.sin(k / 19 * Math.PI) * 0.35, f = b(bunt, x, 0, 0.34, 0.03, sag - 0.34, 0.34, BC[k % 6], { shadow: false }); f.rotation.z = Math.PI / 4; f.scale.set(1, 1, 1); }
    bake(bunt, { name: 'bunting' }); live.push((t) => { bunt.rotation.x = Math.sin(t * 1.6) * 0.12; });
    // crates of fruit, and four café tables with parasols (orange, teal, white)
    for (const [x, fruit] of [[23.8, ['#e5484d', '#ff8a2a', '#58b24a']], [30.2, ['#ff8a2a', '#8a63e6', '#e5484d']]]) { b(stat, x, 4.0, 1.0, 0.6, 0, 0.5, '#c98a5a', { tex: 'board' }); fruit.forEach((col, k) => vbox(stat, x - 0.3 + k * 0.3, 4.0, 0.26, 0.4, 0.5, 0.14, col, { vc: 'plain', shadow: false })); }
    for (const [x, col] of [[22.6, '#ff8a2a'], [27.0, '#2bb3a3'], [28.6, '#fbfbf6'], [33.0, '#ff8a2a']]) { const z = 3.45; b(stat, x, z, 0.1, 0.1, 0, 0.75, K.dark); b(stat, x, z, 0.8, 0.8, 0.75, 0.06, '#fbfbf6'); for (const s of [-0.55, 0.55]) b(stat, x + s, z, 0.35, 0.35, 0, 0.45, '#c98a5a');
      b(stat, x, z, 0.06, 0.06, 0.8, 1.6, '#dfe3e8', { shadow: false }); b(stat, x, z, 1.9, 1.9, 2.3, 0.1, col); b(stat, x, z, 1.2, 1.2, 2.4, 0.12, col === '#fbfbf6' ? '#e5484d' : '#fbfbf6'); }
    // the Market Hall: planters along its two short ends, leaving the middle of its flat roof clear for site 7 (see QUESTIONS.md), and wall lanterns
    const mh = PLACES.marketHall, p = group(stat, mh.x, 0, mh.z); b(p, 0, 0, 11, 5, 0, 5.7, K.walls[2]); b(p, 0, 0, 11.2, 5.2, 5.7, 0.3, K.roofs[3]);
    for (const x of [-4, -2, 2, 4]) winBox(p, x, -2.54, 1.3, 0.08, 1.8, 2.4); b(p, 0, -2.54, 2.2, 0.1, 0, 2.8, '#2bb3a3'); b(p, 0, -2.9, 3.4, 0.8, 3.1, 0.2, '#ff8a2a'); for (const x of [-4, 0, 4]) winBox(p, x, 2.54, 1.6, 0.08, 2, 2);
    for (const s of [-1, 1]) planter(p, s * 5.15, 0, 0.6, 3.6, 6.0, s > 0 ? '#ffffff' : '#f0509b');
    const LANTERN = emit('#fbfbf6', '#ffcf9a', 2.4); for (const x of [-2.9, 2.9]) { b(p, x, -2.75, 0.08, 0.4, 3.4, 0.08, K.dark, { shadow: false }); blk(p, x, -2.95, 0.36, 0.36, 2.95, 0.45, '#fbfbf6', { shadow: false, mat: LANTERN }); }
    pools.push([mh.x, mh.z - 3.4, 3.4, 0.2]); }

  // ---- the fire station: two red doors facing Tower Road, a red engine half out of one, and a roof garden ---------------------------------------
  { const f = PLACES.fireStation, p = group(stat, f.x, 0, f.z); b(p, 0, 0, 10, 10, 0, 5.6, K.walls[1]); b(p, 0, 0, 10.2, 10.2, 5.6, 0.4, K.roofs[3]); b(p, 0, 0, 10.05, 10.05, 4.2, 0.5, K.cross, { shadow: false });
    b(p, -5.04, -2.3, 0.1, 3.4, 0, 3.6, '#2a2f3d'); b(p, -5.04, 2.3, 0.1, 3.4, 0, 3.6, K.cross); for (let k = 1; k < 4; k++) b(p, -5.1, 2.3, 0.06, 3.4, k * 0.9, 0.06, '#b8323a', { shadow: false });
    for (const x of [-2.5, 0, 2.5]) winBox(p, x, 5.04, 1.4, 0.08, 1.6, 1.4); for (const z of [-2.5, 0, 2.5]) winBox(p, 5.04, z, 0.08, 1.4, 1.6, 1.4);
    const e = group(stat, 23.1, 0, 24.7); b(e, 0, 0, 5.0, 2.0, 0.45, 1.6, K.cross); b(e, -1.9, 0, 1.2, 2.02, 1.05, 0.8, '#9fd8ee'); b(e, 0.3, 0, 4.2, 2.04, 0.9, 0.16, '#fbfbf6'); b(e, 0.6, 0, 3.4, 0.5, 2.05, 0.14, '#c9ced6'); for (let k = 0; k < 6; k++) b(e, -0.9 + k * 0.6, 0, 0.06, 0.6, 2.05, 0.2, '#c9ced6', { shadow: false });
    b(e, -1.9, 0, 0.5, 0.4, 2.05, 0.14, '#5aa9e6'); for (const [sx, sz] of [[-1.6, -1.0], [1.4, -1.0], [-1.6, 1.0], [1.4, 1.0]]) b(e, sx, sz, 0.7, 0.22, 0, 0.7, K.navy);
    for (const [lx, lz, kind] of [[-3.6, -3.4, 'p'], [-3.6, 3.4, 'p'], [0.5, -3.3, 't'], [-1.0, 0, 'b'], [2.2, 3.4, 'l'], [2.2, -1.0, 'l']]) { if (f.x + lx > 29.5) continue;
      if (kind === 'p') planter(p, lx, lz, 1.6, 0.7, 6.0); else if (kind === 't') treeParts(p, lx, lz, { kind: 'oak', k: 0.45, y: 6.0, col: LEAVES[0] }); else if (kind === 'b') bench(p, lx, lz, Math.PI / 2, 6.0); else roofLight(p, lx, lz, 6.0); } }

  // ---- the school: a flag, a bicycle shed, and the playground with its low fence (its roof stays empty for site 2) ------------------------------
  const schoolFlag = (() => { const s = PLACES.school, sx = s.x, sz = s.z1 + SQ / 2, p = group(stat, sx, 0, sz); b(p, 0, 0, 11, 5, 0, 6.7, K.schoolWall); b(p, 0, 0, 11.2, 5.2, 6.7, 0.3, K.schoolRoof);
    for (const y of [1.2, 4.0]) for (const x of [-3.6, -1.2, 1.2, 3.6]) { if (y < 2 && x === 1.2) continue; winBox(p, x, 2.54, 1.6, 0.08, y, 1.5); winBox(p, x, -2.54, 1.6, 0.08, y, 1.5); }
    b(p, 1.2, 2.56, 1.4, 0.1, 0, 2.4, '#2f86d8'); b(p, 1.2, 2.95, 2.2, 0.8, 2.5, 0.18, K.schoolRoof);
    const bt = group(p, -4.5, 7, 0); for (const [a, c] of [[-0.75, -0.75], [0.75, -0.75], [0.75, 0.75], [-0.75, 0.75]]) b(bt, a, c, 0.3, 0.3, 0, 3.4, K.schoolWall); b(bt, 0, 0, 2.2, 2.2, 3.4, 0.6, K.schoolRoof); b(bt, 0, 0, 0.8, 0.8, 1.6, 0.9, K.dark); b(bt, 0, 0, 0.12, 0.12, 1.3, 0.3, K.dark);
    const pg = PLACES.playground, fence = '#2bb3a3'; for (let x = pg.x1 + 0.5; x <= pg.x2 - 0.4; x += 1.5) b(stat, x, pg.z2 - 0.4, 0.14, 0.14, 0, 0.9, fence); for (let z = pg.z1 + 0.5; z <= pg.z2 - 0.4; z += 1.5) for (const x of [pg.x1 + 0.4, pg.x2 - 0.4]) b(stat, x, z, 0.14, 0.14, 0, 0.9, fence);
    b(stat, pg.x, pg.z2 - 0.4, pg.w - 0.8, 0.1, 0.7, 0.12, fence); b(stat, pg.x1 + 0.4, (pg.z1 + pg.z2) / 2, 0.1, pg.d - 0.8, 0.7, 0.12, fence); b(stat, pg.x2 - 0.4, (pg.z1 + pg.z2) / 2, 0.1, pg.d - 0.8, 0.7, 0.12, fence);
    // the bicycle shed: a roof on four posts over a row of bicycles
    const sh = group(stat, -29, 0, 20.2); for (const [a, c] of [[-1.6, -0.6], [1.6, -0.6], [-1.6, 0.6], [1.6, 0.6]]) b(sh, a, c, 0.12, 0.12, 0, 2.0, K.dark); b(sh, 0, 0, 3.6, 1.6, 2.0, 0.12, '#2bb3a3');
    for (let k = 0; k < 4; k++) { const x = -1.2 + k * 0.8; for (const s of [-0.35, 0.35]) b(sh, x, s, 0.06, 0.5, 0.05, 0.5, K.dark, { shadow: false }); b(sh, x, 0, 0.06, 0.7, 0.45, 0.07, ['#e5484d', '#5aa9e6', '#ff8a2a', '#8a63e6'][k], { shadow: false }); }
    b(stat, -38.6, 20.4, 0.12, 0.12, 0, 6, '#fbfbf6'); const f = group(g, -38.6, 5.2, 20.4); b(f, 0.6, 0, 1.2, 0.05, 0, 0.75, '#2bb3a3', { shadow: false }); b(f, 0.6, 0, 1.2, 0.055, 0.25, 0.25, '#fbfbf6', { shadow: false }); return f; })();
  flags.push(schoolFlag);

  // ---- Kite Park: clumps of trees at its corners, six flower beds, a small round pond and a bandstand at its north edge --------------------------
  { for (const [cx, cz] of [[-19.2, 11], [7.2, 11], [-19.2, 25.2], [7.2, 25.2]]) for (let k = 0; k < 3; k++) { const x = cx + (hash(cx + k, cz) - 0.5) * 3, z = cz + (hash(cz, cx + k) - 0.5) * 2.4; if (ok(x, z)) anyTree(g, x, z, { k: 1.05 }); }
    const BED = ['#ffffff', '#f0509b', '#ff8a2a', '#5aa9e6'];
    for (const [k, [x, z]] of [[-19, 15.5], [-10, 15.5], [-19, 21], [-10, 24.5], [1, 20.5], [6.5, 17]].entries()) { b(stat, x, z, 2.4, 1.5, 0, 0.3, '#c9b79a'); b(stat, x, z, 2.1, 1.2, 0.3, 0.04, '#7a5638', { shadow: false });
      for (let i = 0; i < 10; i++) vbox(stat, x - 0.85 + (i % 5) * 0.42, z - 0.3 + Math.floor(i / 5) * 0.6, 0.26, 0.26, 0.34, 0.2, BED[(k + i) % 4], { vc: 'plain', shadow: false }); }
    const pond = new THREE.Mesh(new THREE.CircleGeometry(1.9, 28), waterMat({ width: 3.8 })); pond.rotation.x = -Math.PI / 2; pond.position.set(2.5, 0.04, 11.8); g.add(pond);
    const rim = new THREE.Mesh(new THREE.RingGeometry(1.9, 2.3, 28), M('#dfd6c4', { raw: true })); rim.rotation.x = -Math.PI / 2; rim.position.set(2.5, 0.05, 11.8); rim.receiveShadow = true; stat.add(rim);
    const bs = group(stat, -9.5, 0, 11.5), base = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.2, 0.45, 8), M('#fbfbf6', { raw: true })); base.position.y = 0.22; base.castShadow = base.receiveShadow = true; bs.add(base);
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2 + Math.PI / 8; b(bs, Math.cos(a) * 1.85, Math.sin(a) * 1.85, 0.14, 0.14, 0.45, 2.3, '#fbfbf6'); }
    const roofA = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 2.4, 0.5, 8), M('#2bb3a3', { raw: true })); roofA.position.y = 3.0; roofA.castShadow = true; bs.add(roofA); const roofB = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 1.4, 0.5, 8), M('#2bb3a3', { raw: true })); roofB.position.y = 3.5; roofB.castShadow = true; bs.add(roofB); }

  // ---- the airfield: the hangar, the windsock, white and blue edge lights along the runway, and a second small aeroplane -----------------------
  const sock = group(g, 63, 0, 20.9);
  { const p = group(stat, 63, 0, 17.8); b(p, 0, 0, 10, 5, 0, 5.4, K.walls[1]); texBox(p, 0, 0, 10.4, 5.4, 5.4, 0.3, tileMat('tile', K.roofs[0]), 1.6, 1.6); texBox(p, 0, 0, 8.4, 3.4, 5.7, 0.3, tileMat('tile', K.roofs[0]), 1.6, 1.6);
    b(p, 0, -2.52, 7, 0.08, 0, 4.2, '#9aa3b0'); for (let k = -3; k <= 3; k++) b(p, k, -2.58, 0.06, 0.06, 0, 4.2, '#7d8693', { shadow: false }); for (const x of [-3.5, 3.5]) roofLight(p, x, 0, 6.0, 0.5);
    b(sock, 0, 0, 0.18, 0.18, 0, 7, '#dfe3e8'); const s = group(sock, 0, 6.6, 0); s.rotation.y = Math.PI / 2 + 0.3; for (let k = 0; k < 4; k++) b(s, 0, 0.3 + k * 0.45, 0.5 - k * 0.07, 0.45, -0.25 + k * 0.03, 0.5 - k * 0.07, k % 2 ? '#fbfbf6' : '#ff8a2a', { shadow: false }); sock.userData.sock = s;
    for (let x = 58; x <= 80; x += 2) for (const z of [9.2, 14.8]) vbox(stat, x, z, 0.3, 0.3, 0, 0.16, (x / 2) % 2 ? '#ffffff' : '#7fb8ff', { vc: 'glow', shadow: false }); }

  // ---- street lamps every 12 units on the pavements of Tower Road and Long Street, each laying a warm pool on the ground at dusk ---------------
  const LAMPHEAD = emit('#f4f1e6', '#ffcf9a', 2.6); patch(LAMPHEAD, { win: true, winKey: true, direct: true });
  const lamps = [], lampLights = [];
  const lamp = (x, z, ax, az) => { const q = toSquare(x, z), k = kindAt(q.c, q.r); if (!k || k === 'road' || k === 'water') return; if (Math.hypot(x - PLACES.busStop.x, z - PLACES.busStop.z) < 3.5) return;
    if (Math.hypot(x - 16.5, z - 30) < 8) return;   // keeps the street view from (16.5, 3.4, 30) clear of a lamp in front of the Sky Tower (see QUESTIONS.md)
    const key = 0.1 + 0.55 * clamp(Math.hypot(x - ST.x, z - ST.z) / 110), marker = group(g, x, 0, z); marker.userData.keep = true; marker.name = 'lamp';
    const p = group(stat, x, 0, z); b(p, 0, 0, 0.22, 0.22, 0, 4.7, K.dark); b(p, ax * 0.6, az * 0.6, ax ? 1.4 : 0.18, az ? 1.4 : 0.18, 4.6, 0.16, K.dark);
    const head = blk(p, ax * 1.2, az * 1.2, 0.7, 0.7, 4.25, 0.36, '#f4f1e6', { shadow: false, mat: LAMPHEAD }); head.userData.key = key;
    pools.push([x + ax * 1.2, z + az * 1.2, 5, key]); lamps.push({ x, z, group: marker }); };
  for (let z = -60; z <= 54; z += 12) { lamp(14.5, z, 1, 0); lamp(21.5, z + 6, -1, 0); }
  for (let x = -84; x <= 78; x += 12) { lamp(x, -3.5, 0, 1); lamp(x + 6, 3.5, 0, -1); }
  for (const [k, l] of lamps.entries()) if (k % 5 === 2 && lampLights.length < 6) { const pl = new THREE.PointLight('#ffcf9a', 0, 22, 2); pl.position.set(l.x, 4.1, l.z); g.add(pl); lampLights.push(pl); }
  ground.material = patch(new THREE.MeshLambertMaterial({ map: ground.material.map, alphaTest: 0.5 }), { tint: true, clouds: true, pools: { uPools: { value: drawPools(pools) }, uPoolCol: { value: new THREE.Color('#ffc890').multiplyScalar(0.85) } } });

  // ---- the clouds: three layers in the sky; levels reach the middle layer through clouds.list, as before ---------------------------------------
  const clouds = sky.clouds;

  // ---- things that fly and the people: the aeroplanes, the herons, the taxi stops, the pads ---------------------------------------------------
  const flying = [];
  let planeFree = true;   // the aeroplane keeps its own round of taxiing out and taking off until a level calls park, land or climbAway
  const plane = (() => { const a = aeroplane(g); a.set(66, 0, 10.5, -Math.PI / 2); flying.push(a); let job = 0;
    return { craft: a,
      park() { planeFree = false; a.group.visible = true; job++; a.set(66, 0, 10.5, -Math.PI / 2); a.setTilt(0, 0); },
      // it comes from the west at height 22, is still at 22 over Tower Road, comes down along the meadow's dotted line, touches the runway at x = 62 and rolls to a stop at x = 74
      land(seconds = 12) { planeFree = false; a.group.visible = true; const id = ++job, v = 206 / seconds, tAir = 182 / v, acc = v * v / 24;
        return tw(seconds, (k) => { if (id !== job) return; const t = k * seconds; let x, y, z, pitch = 0;
          if (t < tAir) { x = -120 + v * t; if (x <= 18) { y = 22; z = 15; } else { const f = (x - 18) / 44; y = 22 * (1 - f); z = 15 - 3 * f * f; pitch = 0.06; } }
          else { const u = t - tAir; x = 62 + v * u - acc * u * u / 2; y = 0; z = 12; }
          a.set(Math.min(x, 74), y, z, Math.PI / 2); a.setTilt(pitch, 0); }); },
      // it breaks off and climbs away to the north-east
      climbAway(seconds = 8) { planeFree = false; a.group.visible = true; const id = ++job, s0 = [a.x, a.y, a.z]; return tw(seconds, (k) => { if (id !== job) return; const e = k * k; a.set(s0[0] + 160 * k, s0[1] + 70 * e + 8 * k, s0[2] - 130 * e, Math.PI / 2 + 0.7 * Math.min(1, k * 2)); a.setTilt(-0.25 * Math.min(1, k * 4), -0.3 * Math.sin(Math.min(1, k * 2) * Math.PI)); }); },
    }; })();
  // its round of 90 seconds: parked, taxiing to the west end, taking off to the east and out of sight, landing from the east, rolling back to park
  function planeRound(t) { const a = plane.craft, u = t % 90, ease = (f) => f * f * (3 - 2 * f); a.group.visible = true;
    if (u < 30) { a.set(66, 0, 10.5, -Math.PI / 2); a.setTilt(0, 0); }
    else if (u < 34) { const f = ease((u - 30) / 4); a.set(66 - 7 * f, 0, 10.5 + 1.5 * f, -Math.PI / 2); a.setTilt(0, 0); }
    else if (u < 36) { a.set(59, 0, 12, -Math.PI / 2 + Math.PI * ease((u - 34) / 2)); }
    else if (u < 56) { const s = u - 36, x = 59 + 0.35 * s * s, y = Math.max(0, x - 74) * 0.22; a.set(x, y, 12, Math.PI / 2); a.setTilt(y > 0 ? 0.12 : 0, 0); }
    else if (u < 60) a.group.visible = false;
    else if (u < 80) { const f = (u - 60) / 20, x = 240 - 175 * (1 - (1 - f) * (1 - f)), y = Math.max(0, x - 82) * 0.18; a.set(x, y, 12, -Math.PI / 2); a.setTilt(y > 0 ? 0.05 : 0, 0); }
    else { const f = ease(Math.min(1, (u - 80) / 4)); a.set(65 + f, 0, 12 - 1.5 * f, -Math.PI / 2); a.setTilt(0, 0); } }
  { const second = aeroplane(g); second.set(75, 0, 18.5, -Math.PI / 2 - 0.3); flying.push(second); }
  const isl = PLACES.reedIsland, heronHome = [[0, 0], [1.2, 0.5], [-1.1, 0.7], [0.4, -1.3], [-0.9, -0.8], [1.3, -0.6]].map(([dx, dz], k) => [isl.x + dx, 0.15, isl.z + dz, k * 1.1]);
  const heronList = heronHome.map(([x, y, z, h]) => { const c = heron(g); c.set(x, y, z, h); flying.push(c); return c; });
  let heronJob = 0, heronsUp = false;
  const herons = { list: heronList,
    // they rise in a loose flock to height 20 over the lake, circle once in eight seconds and settle again
    flyUp() { const id = ++heronJob, L = PLACES.lake; heronsUp = true; heronList.forEach((c) => c.fly(true));
      return tw(12, (k) => { if (id !== heronJob) return; const t = k * 12;
        heronList.forEach((c, i) => { const [hx, hy, hz] = heronHome[i], r = 7 + (i % 3) * 1.6, a0 = i * 0.5, yy = 20 + (i % 2) * 1.5 - (i % 3) * 0.8;
          const at = (tt) => { if (tt < 2) { const f = tt / 2, a = a0, cx = L.x + Math.cos(a) * r, cz = L.z + Math.sin(a) * r * 0.55; return [hx + (cx - hx) * f, hy + (yy - hy) * Math.sin(f * Math.PI / 2), hz + (cz - hz) * f]; }
            if (tt < 10) { const a = a0 + (tt - 2) / 8 * Math.PI * 2; return [L.x + Math.cos(a) * r, yy, L.z + Math.sin(a) * r * 0.55]; }
            const f = Math.min(1, (tt - 10) / 2), a = a0, cx = L.x + Math.cos(a) * r, cz = L.z + Math.sin(a) * r * 0.55; return [cx + (hx - cx) * f, yy + (hy - yy) * (1 - Math.cos(f * Math.PI / 2)), cz + (hz - cz) * f]; };
          const p = at(t), q = at(Math.min(12, t + 0.1)), hd = Math.hypot(q[0] - p[0], q[2] - p[2]) > 1e-4 ? Math.atan2(q[0] - p[0], q[2] - p[2]) : c.heading; c.set(p[0], p[1], p[2], hd); });
        if (k >= 1) herons.settle(); }); },
    settle() { heronJob++; heronsUp = false; heronList.forEach((c, i) => { c.fly(false); c.set(...heronHome[i]); }); } };
  const stops = options.stops === false ? [] : Object.entries(POINTS.stops).map(([name, at]) => ({ name, at, ...taxiStop(g, { at }) }));
  const pads = (options.pads || []).map((n) => { const s = SITES[n - 1]; return s ? { n, site: s, ...pad(g, { at: s.at, colour: options.colour || 'orange' }) } : null; }).filter(Boolean);

  // ---- the people of the story and the children (DIRECTION.md section 5), the walkers, the dogs and the traffic (A6) ---------------------------
  const people = {}, children = [], kites = [];
  const walkers = options.people !== false ? buildWalkers(g, { n: 40 }) : null, dogs = options.people !== false ? buildDogs(g) : null, traffic = options.traffic !== false ? buildTraffic(g) : null;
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
      const kite = group(g, x + 3, 8, z - 4), d = b(kite, 0, 0, 1.3, 0.08, -0.65, 1.3, KC[k], { shadow: false }); d.rotation.z = Math.PI / 4; d.position.y = 0; const tail = [];
      for (let t = 0; t < 4; t++) tail.push(b(kite, 0, 0.05, 0.3, 0.06, -1.1 - t * 0.5, 0.18, t % 2 ? '#fbfbf6' : KC[(k + 1) % 3], { shadow: false }));
      const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, 1.55, z), new THREE.Vector3(x + 3, 8, z - 4)]), line = new THREE.Line(geo, LINE); g.add(line); kites.push({ kite, line, tail, x, z, k }); }
  }

  // ---- merge everything that never moves ----------------------------------------------------------------------------------------------------
  bake(stat, { name: 'district' });

  // ---- night: the tint of the land, windows and lamps one by one, pools of light, the beam, the leaves, without building again ----------------
  const T1 = new THREE.Color('#2f6f78'), T2 = new THREE.Color('#1f4f6a');
  function setNight(n) { n = clamp(n); U.uNight.value = n;
    if (n <= 0.6) { U.uTint.value.copy(T1); U.uTintK.value = 0.6 * n / 0.6; U.uWinOn.value = 0.7 * n / 0.6; }
    else { const f = (n - 0.6) / 0.4; U.uTint.value.copy(T1).lerp(T2, f); U.uTintK.value = 0.6 + 0.25 * f; U.uWinOn.value = 0.7 + 0.15 * f; }
    for (const [m, most] of lit) m.emissiveIntensity = most * clamp(n / 0.45);
    for (const l of lampLights) l.intensity = 34 * n; setCraftNight(n); dimLeaves(n * n * 0.8); beam.visible = n > 0.05; beamMat.opacity = 0.22 * n;
    const gone = n >= 0.9; for (const i of [8, 9, 10]) if (children[i]) children[i].group.visible = !gone; for (const kk of kites) { kk.kite.visible = !gone; kk.line.visible = !gone; }
    state.night = n; }
  const state = { night: 0 }; setNight(options.night ?? 0);

  function tick(t) { U.uTime.value = t; turbines.tick(t); sky.tick(t); land.tick(t); lake.tick(t);
    for (const c of flying) c.tick(t); for (const p of Object.values(people)) for (const q of [].concat(p)) q.tick(t); for (const c of children) c.tick(t); for (const p of deskPeople) p.tick(t);
    if (walkers) walkers.tick(t, state.night); if (dogs) dogs.tick(t, state.night); if (traffic) traffic.tick(t, state.night); tickPads(t);
    if (planeFree) planeRound(t);
    // one of the herons stalks slowly round the reed island while the others stand
    if (!heronsUp) { const a = t * 0.12, c = heronList[5]; c.set(isl.x + Math.cos(a) * 2.2, 0.15, isl.z + Math.sin(a) * 2.2, Math.atan2(-Math.sin(a), Math.cos(a))); }
    radar.rotation.y = t * Math.PI * 2 / 4; beam.rotation.y = t * Math.PI * 2 / 8;
    const wind = Math.sin(t * 0.7) * 0.5 + Math.sin(t * 1.9) * 0.2; for (const f of flags) f.rotation.y = 0.5 + wind * 0.5 + Math.sin(t * 5 + f.position.x) * 0.08;
    for (const fn of live) fn(t);
    for (const { kite, line, tail, x, z, k } of kites) { const kx = x + 3 + Math.sin(t * 0.9 + k) * 0.7, ky = 8 + Math.sin(t * 1.3 + k * 2) * 0.9 - Math.max(0, Math.sin(t * 0.45 + k * 1.7)) * 1.2; kite.position.set(kx, ky, z - 4); kite.rotation.z = Math.sin(t * 1.1 + k) * 0.25;
      tail.forEach((m, i) => { m.position.x = Math.sin(t * 4 - i * 0.8 + k) * 0.12 * (i + 1); }); const a = line.geometry.attributes.position; a.setXYZ(1, kx, ky, z - 4); a.needsUpdate = true; }
    if (sock.userData.sock) sock.userData.sock.rotation.z = Math.sin(t * 1.7) * 0.06 + wind * 0.08; }

  const places = {}; for (const [id, pl] of Object.entries(PLACES)) places[id] = { ...pl };
  return {
    group: g, places, points: POINTS, sites: SITES, areas: AREAS, closed: CLOSED, heights: HEIGHTS, toWorld, toSquare, inPlot, kindAt, groundAt,
    tower, setClock, setNight, get night() { return state.night; }, clouds, turbines, children, herons, plane, people, stops, pads, homes, lamps, tick, applyLook,
    lake, traffic, hillTree,
    dispose() { for (const c of flying) c.dispose(); g.traverse((m) => { if (m.geometry) m.geometry.dispose(); }); g.removeFromParent(); },
  };
}
