// The land of the map of Mars and its places (../../mars-chapter/AGREEMENT.md, sections 2.3, 4.4 and 4.6), as blocks. layout.js holds the plain data.
//   const mars = buildMars(s, { stands, marks, albatross });
//     s          the kit scene;   stands   the ids of the places that stand now;   marks   the record mars.marks.v1, or {};   albatross   show the point of light
//   mars.places[id]        { g, rise(k), top, foot, box() }   rise(k) shows the place built up to the share k from the ground, lowest layer first
//   mars.way[id]           { grow(k), bead(t) }               the dotted track from the place before it (the first comes down out of the sky)
//   mars.sky(w, h)         puts Lantern, the moons and Albatross where they belong in the picture; called again when the picture changes its shape
//   mars.title(on)         true hides what belongs only to the map's own view (the Earth, the moons, Albatross, the dust devil, the pegs, the track out of the sky) for the cover of a game (title3.js); false puts each back
//   mars.tick(t)           the toys and the movers;  mars.day(k) carries the sun once across the sky (the years before game 18)
import { THREE, B, group, M } from '../../level-kit/blocks.js';
import { cam, hitBox } from '../../level-kit/stage.js';
import * as F from '../../mars-chapter/shell/far.js';
import { tag } from '../../city-streets/alive/alive.js';
import { SQ, COLS, wx, wz, C, cell, hash, PLACES, CRATES, PANFLAG, MASTS, BEAMS, FARRIDGE, WAYS, VIEW } from './layout.js';

export const readMarks = () => { try { const q = new URLSearchParams(location.search).get('marks'); if (q) return Object.fromEntries(['station', 'mland', 'mbase', 'mfarm', 'signal', 'mayor'].map((id) => [id, { colour: '#' + q, place: new URLSearchParams(location.search).get('flag') || 'shelf' }])); return JSON.parse(localStorage.getItem('mars.marks.v1') || 'null') || {}; } catch (e) { return {}; } };   // ?marks=8a5fc2 and ?flag=pan are for checking only

// ---- the look: the sky from butterscotch at the edge of the land to salmon and mauve, a low warm sun from the south-west, hard shadows ---------------------------------
export function marsLook(s, renderer) { const c = document.createElement('canvas'); c.width = 8; c.height = 512; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, C.top); g.addColorStop(0.09, C.mid); g.addColorStop(0.17, C.haze); g.addColorStop(1, C.haze); x.fillStyle = g; x.fillRect(0, 0, 8, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; s.scene.background = t; s.scene.fog = new THREE.FogExp2(new THREE.Color(C.haze), 0.0011);
  s.hemi.color.set('#fff0ea'); s.hemi.groundColor.set('#b59a92'); s.hemi.intensity = 1.15; s.sun.color.set('#fff0e0'); s.sun.intensity = 2.0; renderer.shadowMap.type = THREE.PCFShadowMap;
  const cs = s.sun.shadow.camera; Object.assign(cs, { left: -200, right: 200, top: 130, bottom: -130, near: 1, far: 700 }); cs.updateProjectionMatrix(); setSun(s, 0); }
export const setSun = (s, k) => { const a = -0.75 + (k ? Math.PI * 2 * k : 0), up = k ? 0.62 + 0.38 * Math.cos(Math.PI * 2 * k) : 1; s.sun.target.position.set(0, 0, 0); s.sun.position.set(Math.sin(a) * 190, 60 + 170 * up, Math.cos(a) * 190); };

// many plain boxes in one mesh, each with its own colour, so that the whole ground is drawn at once
function boxes(parent, list, o = {}) { const base = new THREE.BoxGeometry(1, 1, 1), P = base.attributes.position, N = base.attributes.normal, I = base.index, n = P.count, pos = new Float32Array(list.length * n * 3), nor = new Float32Array(list.length * n * 3), col = new Float32Array(list.length * n * 3), idx = [], c = new THREE.Color(), hsl = {};   // the kit's filmic curve makes colours stronger, so the land is laid a little greyer than its figures and comes out as them
  list.forEach(([x, z, w, d, y, h, hex, dl = 0], j) => { c.set(hex); c.getHSL(hsl); c.setHSL(hsl.h, hsl.s * 0.7, hsl.l * 1.02 + dl); for (let i = 0; i < n; i++) { const k = (j * n + i) * 3; pos[k] = x + P.getX(i) * w; pos[k + 1] = y + h / 2 + P.getY(i) * h; pos[k + 2] = z + P.getZ(i) * d; nor[k] = N.getX(i); nor[k + 1] = N.getY(i); nor[k + 2] = N.getZ(i); col[k] = c.r; col[k + 1] = c.g; col[k + 2] = c.b; } for (let i = 0; i < I.count; i++) idx.push(I.getX(i) + j * n); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setIndex(idx);
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = o.shadow !== false; m.receiveShadow = true; parent.add(m); return m; }
const top = (c, r) => cell(Math.floor(c), Math.floor(r)).h * SQ;   // how high the ground is at a place given in squares, parts allowed
const X = (c) => (c - COLS / 2) * SQ, Zz = (r) => (r - 12) * SQ;       // the same without the half square: a corner of the grid

function land(g) { const L = [], put = (x, z, w, d, y, h, c, dl) => L.push([x, z, w, d, y, h, c, dl]);
  // the board, and the same ground carried on to the west, east and south so that it fills the picture. Every square is one block; a ridge is laid in bands
  for (let r = 0; r < 28; r++) for (let c = -16; c < COLS + 16; c++) { const q = cell(c, r), x = wx(c), z = wz(r), v = (hash(c + 40, r) - 0.5) * 0.022;
    if (q.kind === 'ridge') { for (let i = 0; i < q.h * 2; i++) put(x, z, SQ, SQ, i * 3, 3, i % 2 ? C.band1 : C.band2, v); put(x, z, SQ, SQ, -8, 8, C.band2, 0); if (hash(c, r + 9) > 0.7) put(x + 1, z - 1, 2.6, 2.2, q.h * SQ, 1.1, C.band2, 0.02); }
    else put(x, z, SQ, SQ, -10, 10 + q.h * SQ, q.c, v); }
  // Striped Shelf: six ragged pale stripes from south-west to north-east
  for (let s = 0; s < 6; s++) for (let i = 0; i < 46; i++) { const c = 9 + s * 3.6 + i * 0.42 + (hash(s, 3) - 0.5), r = 18.6 - i * 0.28 + (hash(i, s) - 0.5) * 0.25; if (c < 12 || c > 28.8 || r < 6 || r > 18.9 || cell(Math.floor(c), Math.floor(r)).kind !== 'shelf' || hash(i * 3, s + 5) > 0.9) continue; put(X(c), Zz(r), 2.9, 1.5 + hash(i, s + 2) * 1.5, 0, 0.14 + s * 0.01 + (i % 3) * 0.012, C.stripe, (hash(i, s + 8) - 0.5) * 0.05); }
  // the ragged edge of the shelf: half blocks of cocoa over the red ground
  for (let i = 0; i < 60; i++) { const e = i % 4, u = hash(i, 71), c = e === 0 ? 11.7 : e === 1 ? 29 : 12 + u * 17, r = e < 2 ? 6 + u * 13 : e === 2 ? 5.7 : 19; if (cell(Math.floor(c), Math.floor(r)).kind === 'ground') put(X(c), Zz(r), 2 + hash(i, 4) * 4, 2 + hash(i, 5) * 3, 0, 0.12, C.shelf, 0.01); }
  // small dark rocks, most of them on Crate Flats, and half blocks of ochre so that the patches are not all square
  for (let i = 0; i < 150; i++) { const flat = i < 60, c = flat ? 2.5 + hash(i, 11) * 9 : -14 + hash(i, 11) * 64, r = flat ? 7 + hash(i, 12) * 9 : hash(i, 12) * 27, q = cell(Math.floor(c), Math.floor(r)); if (q.kind !== 'ground' && q.kind !== 'pan') continue; if (CRATES.some(([a, b]) => Math.hypot(a - c, b - r) < 1.2)) continue; const w = 0.7 + hash(i, 13) * 1.5; put(X(c), Zz(r), w, w * 0.8, 0, w * 0.6, C.rock, 0); }
  // Kettle Crater's broken rim, Table Rock's cap, Glitter Bank, Old Dusty's wheels are drawn with the toys
  for (let i = 0; i < 12; i++) { const a2 = (i / 12) * Math.PI * 2; put(wx(3) + Math.cos(a2) * 13, wz(3) + Math.sin(a2) * 13, 5, 5, 0, 8.2 + hash(i, 2) * 2.2, C.band1, 0); }
  put(wx(3), wz(20), 20, 20, 0, 4.5, C.band2, 0); put(wx(3), wz(20), 16, 16, 9, 1.6, C.ground, 0.03);
  for (let i = 0; i < 9; i++) put(wx(6) + (hash(i, 21) - 0.5) * 15, wz(17) + (hash(i, 22) - 0.5) * 7, 3 + hash(i, 23) * 4, 2.6 + hash(i, 24) * 2.4, 0, 1.6 + hash(i, 25) * 3, C.ice, (hash(i, 26) - 0.4) * 0.12);
  for (const [x, z, w, d] of [[-1.6, 0, 6, 3.4], [2.8, -0.6, 4, 3], [0.6, 1.6, 4.4, 2]]) put(wx(6) + x, wz(17) + z, w, d, 3.2, 3 - (d < 2.5 ? 0.6 : 0), '#c9ece8', 0);   // the bank of ice on top, pale (ANSWERS.md, section 3)
  // the canyon track, pale, through the Gap, and the terraces' ledges on the west face
  for (let i = 0; i < 9; i++) put(X(27.6 + i * 0.8), Zz(8), 3.4, 1.4, 0, 0.16, C.stripe, 0);
  return boxes(g, L); }

// ---- a place that rises from the ground: its boxes are shown from the lowest up, and each settles from a little below ----------------------------------------
function riser(g) { g.updateWorldMatrix(true, true); const list = [], v = new THREE.Vector3(); let hi = 1; g.traverse((m) => { if (m.isMesh && m.material.visible !== false) { m.getWorldPosition(v); const y = v.y - (m.scale.y * 0.5 || 0) * 0.5; list.push({ m, y, p: m.position.y }); hi = Math.max(hi, y); } });
  const lo = Math.min(...list.map((e) => e.y)), span = Math.max(1, hi - lo); let last = -1;
  return (k) => { if (k === last) return; last = k; g.visible = k > 0; for (const e of list) { const at = ((e.y - lo) / span) * 0.78, u = Math.max(0, Math.min(1, (k - at) / 0.22)); e.m.visible = u > 0; e.m.position.y = e.p - (1 - u) * (1 - u) * 2.2; } }; }
// the city rises part by part, in the order its parts were built below: the two domes of Dome Gardens, Greenhouse Row, Night Works, Far Ridge, the solar field and the rail. The Great Dome is last
function city(g) { const [dome, ...rest] = g.children, up = rest.map(riser), last = riser(dome), n = rest.length; return (k) => { g.visible = k > 0; up.forEach((r, i) => r(Math.max(0, Math.min(1, (k - (i / n) * 0.5) / 0.14)))); last(Math.max(0, Math.min(1, (k - 0.56) / 0.44))); }; }
const bar = (g, a, b, w, h, c, o) => { const d = new THREE.Vector3().subVectors(b, a), p = group(g, a.x, a.y, a.z); p.rotation.order = 'YZX'; p.rotation.y = Math.atan2(-d.z, d.x); p.rotation.z = Math.atan2(d.y, Math.hypot(d.x, d.z)); return B(p, d.length() / 2, 0, d.length(), w, -h / 2, h, c, o); };
const V3 = (c, r, y) => new THREE.Vector3(X(c), y, Zz(r));

// the child's marks, on this map only (ANSWERS.md, section 3): a pole with a flat cloth that faces the camera in the south and reaches east. far.js keeps its own small flags
const flag = (g, x, y, z, high, wide, tall, c) => { B(g, x, z, 0.6, 0.6, y, high, '#efe9e0'); B(g, x + 0.3 + wide / 2, z, wide, 0.4, y + high - tall, tall, c).userData.cloth = true; };
// a mark that is the yellow of the buttons, or close to it, is drawn in orange, so that nothing on the land is yellow
const markOf = (hex) => { const q = new THREE.Color(hex).getHSL({}, THREE.SRGBColorSpace), h = q.h * 360; return h >= 38 && h <= 56 && q.s > 0.25 ? '#f08a3c' : hex; };
export function buildMars(s, { stands = [], marks = {}, albatross = false } = {}) {
  const root = group(s.g), col = (id) => markOf((marks[id] && marks[id].colour) || F.TEAL), places = {}, way = {}, movers = [];
  tag(land(root), 'ground'); const add = (parent, m, c, r, y = 0) => { m.position.set(wx(c), y, wz(r)); parent.add(m); return m; };
  // ---- what is there from the start ----
  const crates = group(root); CRATES.forEach(([c, r], i) => { const q = tag(group(crates, wx(c), 0, wz(r)), 'structure'); B(q, 0, 0, 4.6, 3.6, 0, 3.4, '#f4f2ec'); B(q, 0, 0, 4.7, 3.7, 1.3, 0.8, F.TEAL); B(q, 2.6 - i, 3.6, 0.2, 0.2, 0, 4.4, '#d9d7d2');
    for (let j = 0; j < 5; j++) B(q, -5.2 + j * 1.1, 1.6 + Math.sin(j + i) * 0.7, 1.15, 4.2 - Math.abs(j - 2) * 0.8, 0.02 * j, 0.45 + (j % 2) * 0.25, j % 2 ? '#fbfbf6' : '#d6452f'); });
  { const q = tag(group(root, wx(18), top(18, 22), wz(22)), 'structure'); q.rotation.y = 0.5; B(q, 0, 0, 3.4, 2.2, 0.3, 1.2, '#9a948f'); B(q, -0.8, 0, 0.3, 0.3, 1.5, 1.8, '#7d7873'); B(q, -0.6, 0, 1.2, 0.7, 3, 0.6, '#9a948f'); for (const x of [-1.2, 1.2]) B(q, x, 1.2, 0.9, 0.4, 0, 0.9, '#4a4548'); }   // Old Dusty
  // the dust devil of Crate Flats: a toy that tips over under the pointer
  const devil = group(root); { const mat = new THREE.MeshLambertMaterial({ color: '#d59a80', transparent: true, opacity: 0.62, depthWrite: false }); for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(1.4 + i * 0.75, 1.5, 1.4 + i * 0.75), mat); m.position.y = 0.9 + i * 1.55; devil.add(m); } }
  let tip = 0; const box = hitBox(s, devil, 0, 0, 0, 7, 11, 7, () => tip <= 0, () => { tip = 1; }, { toy: true }); s.devil = { get tip() { return tip; }, push() { tip = 1; }, box };
  movers.push((t, dt, over) => { devil.position.set(wx(6.4 + Math.sin(t * 0.13) * 3.2), 0, wz(12.6 + Math.sin(t * 0.21 + 1) * 2.2)); if (over === box && tip <= 0) tip = 1; tip = Math.max(0, tip - dt / 1.8); devil.rotation.z = Math.sin(Math.min(1, tip) * Math.PI) * 1.25; devil.children.forEach((m, i) => { if (m.isMesh && m !== box.mesh) { m.rotation.y = t * (3 - i * 0.3) + i; m.position.x = Math.sin(t * 2.2 + i * 0.8) * 0.12 * i; } }); });

  // ---- the places ----
  const place = (id, build, tall) => { const g = tag(group(root), 'structure'); build(g); const [c, r] = PLACES[id].at, y = top(c, r), rise = id === 'mayor' ? city(g) : riser(g); places[id] = { g, rise, top: new THREE.Vector3(wx(c), y + tall, wz(r)), foot: new THREE.Vector3(wx(c), y + 1, wz(r) + 14) }; };   // foot: where the small round tick hangs, so that its mark lies at the place's near edge
  const bodies = {};   // the main building of each place: signs3.js hangs an opening's small tick below it
  let padPetrel; const flagAt = marks.mland && marks.mland.place === 'pan' ? PANFLAG : [15.15, 14.3];
  place('mland', (g) => { const [x, z] = [wx(14), wz(15)]; for (const [w, d] of [[14, 8], [8, 14], [12, 12]]) B(g, x, z, w, d, 0, 0.5, '#d9cabb'); B(g, x, z, 9, 9, 0.5, 0.12, '#efe6da', { shadow: false }); padPetrel = group(g); bodies.mland = add(padPetrel, F.petrel({ colour: col('mland'), k: 0.95 }), 14, 15, 0.5);
    flag(group(g, wx(flagAt[0]), 0, wz(flagAt[1])), 0, 0, 0, 16, 9, 5.5, col('mland'));
    for (let i = 0; i < 22; i++) { const u = i / 21, c = 9.6 + u * 17, r = 11.4 + Math.sin(u * Math.PI) * 1.2 + u * 1; if (Math.floor(c) >= 27) continue; for (const e of [-0.12, 0.12]) B(g, X(c), Zz(r + e), 2.6, 0.45, 0.16, 0.1, '#523329', { shadow: false }); }
    [[12.6, 16.8], [13.6, 17.5], [15.4, 17.6]].forEach(([c, r], i) => { const b = group(g, X(c), 0, Zz(r)); B(b, 0, 0, 1.8, 1.8, 0, 1.4, '#efe9e0'); const l = B(b, 0, 0, 0.9, 0.9, 1.4, 0.7, col('mland'), { mat: new THREE.MeshBasicMaterial({ color: col('mland') }) }); movers.push((t) => l.material.color.set(col('mland')).lerp(new THREE.Color('#ffffff'), 0.5 + 0.5 * Math.sin(t * 2 + i * 2.1))); }); }, 12);
  place('mbase', (g) => { bodies.mbase = add(g, F.base({ colour: col('mbase'), k: 0.6 }), 26, 14.9); flag(g, wx(26) - 5.7, 5.3, wz(14.9) - 0.3, 16, 9, 5.5, col('mbase')); B(g, wx(26) + 9.4, wz(14.9) - 0.4, 5, 5, 0, 3.4, '#33201d'); }, 10);
  let cmast; const mastAt = (g, i, c) => add(g, F.mast({ colour: c, k: 0.62, turn: [0.6, 0.2, -0.5, 0.1][i] }), ...MASTS[i]);
  place('mfarm', (g) => { bodies.mfarm = add(g, F.gardenDome({ colour: col('mfarm'), studio: true, canteen: true, k: 0.62 }), 22, 15);
    { const x = wx(22), z = wz(15) + 6.1; flag(g, x, 2.1, z, 14, 6, 5.5, col('mfarm')); B(g, x + 7.8, z, 3, 0.4, 2.1 + 14 - 4, 2.5, col('mfarm')).userData.cloth = true; } B(g, 41.6, wz(15), 5.4, 1.5, 0, 1.5, '#cfeaf0'); B(g, 41.6, wz(15), 0.4, 1.8, 0, 1.8, '#f4f2ec'); cmast = mastAt(g, 0, col('signal')); }, 9);
  const BEAM = new THREE.MeshBasicMaterial({ color: new THREE.Color(col('signal')), transparent: true, opacity: 0.95, depthWrite: false }); let bead17, beamPts = [], oldGH = [];
  place('signal', (g) => { const h = add(g, F.signalHouse({ colour: col('signal'), k: 0.6 }), 16.9, 19.5, SQ); bodies.signal = h; flag(g, wx(16.9) - 5.4, SQ + 6.5, wz(19.5), 16, 9, 5.5, col('signal')); const masts = [cmast, mastAt(g, 1, col('signal')), mastAt(g, 2, col('signal')), mastAt(g, 3, col('signal'))];
    movers.push((t) => { h.userData.dish.rotation.y = Math.sin(t * 0.12) * 0.9; masts.forEach((m, i) => { m.userData.dish.rotation.y = Math.sin(t * 0.2 + i * 2) * 0.25; }); });
    const head = (i) => new THREE.Vector3(wx(MASTS[i][0]), 8.4, wz(MASTS[i][1])); for (const [a, b] of BEAMS) { const m = bar(g, head(a), head(b), 0.8, 0.8, '#ffffff', { mat: BEAM, shadow: false }); m.castShadow = m.receiveShadow = false; }
    const dishAt = new THREE.Vector3(wx(16.9) + 4.2, SQ + 7.5, wz(19.5)); { const m = bar(g, dishAt, head(1), 0.8, 0.8, '#ffffff', { mat: BEAM, shadow: false }); m.castShadow = m.receiveShadow = false; }
    beamPts = [dishAt, head(1), head(0), head(3), head(2)]; bead17 = B(g, 0, 0, 1.5, 1.5, 0, 1.5, '#ffffff', { mat: new THREE.MeshBasicMaterial({ color: '#ffffff' }), shadow: false });
    const gh = group(g), well = group(g); add(gh, F.fieldGreenhouse({ colour: col('signal'), k: 0.5 }), 13.6, 9.4); B(well, wx(18), wz(7.2), 4, 4, 0, 2.6, '#f4f2ec'); B(well, wx(18), wz(7.2), 2.4, 2.4, 2.6, 1.4, C.ice); oldGH = [gh, well];
    B(g, wx(19.4), wz(14.1), 7, 4.6, 0, 3, '#f4f2ec'); B(g, wx(19.4), wz(14.1) + 2.35, 4.4, 0.2, 0, 2.2, '#3b4356', { shadow: false }); B(g, wx(19.4), wz(14.1), 7.2, 4.8, 3, 0.5, F.TEAL);   // the Rover Garage
    B(g, wx(25), wz(6.9), 13, 7, 0, 0.35, '#d9cabb'); for (let i = 0; i < 4; i++) for (const e of [-1, 1]) B(g, wx(25) - 4.5 + i * 3, wz(6.9) + e * 1.8, 2.3, 1.9, 0.35, 0.5, '#27406e'); }, 14);
  let tr, rail = [], domeOf = [];
  place('mayor', (g) => { const c = col('mayor'), gd = group(g, wx(19), 0, wz(10)); bodies.mayor = gd;
    B(gd, 0, 0, 24, 24, 0, 0.5, '#d9d7d2'); for (const [x, z, w, d] of [[-7.5, 4, 6, 8], [7.5, 5, 6, 7], [0, 9, 8, 4]]) B(gd, x, z, w, d, 0.5, 0.5, '#5fae55'); for (const [x, z] of [[-8, 6], [-6, 2], [8, 7], [6.5, 3], [-2, 9.4], [2.6, 9]]) B(gd, x, z, 2, 2, 1, 2.2, '#3d9445');
    B(gd, 0, -4, 12, 6, 0.5, 4, '#f4f2ec'); B(gd, 0, -4.4, 9, 5, 4.5, 2.6, '#f4f2ec'); B(gd, 0, -4.8, 6, 4, 7.1, 2.2, '#f4f2ec'); B(gd, 0, -4, 12.3, 6.3, 4.2, 0.4, F.TEAL); B(gd, 0, -0.9, 7, 0.2, 1.5, 1.4, '#a9d8ea', { shadow: false });
    const n0 = gd.children.length; F.glassDome(gd, 0, 0, 14.6, 14, { n: 6, glass: '#cfeef2', op: 0.13 }); flag(gd, 0, 14, 0, 20, 13, 8, c); domeOf = gd.children.slice(n0);   // the Great Dome and its flag alone, for the tick beside it on the map screen
    // Dome Gardens to the west, Greenhouse Row to the east, Night Works to the south-west, Far Ridge far to the north-east
    for (const [dc, dr, r] of [[13.2, 9.4, 6], [14.9, 11.9, 4.4]]) { const q = group(g, wx(dc), 0, wz(dr)); B(q, 0, 0, r * 1.3, r * 1.1, 0.3, r * 0.34, '#f4f2ec'); B(q, 0, 0, r * 0.8, r * 0.8, 0.3 + r * 0.34, r * 0.22, '#5fae55'); F.glassDome(q, 0, 0, r, r * 0.95, { n: 4, op: 0.2 }); }
    for (let i = 0; i < 6; i++) { const q = F.fieldGreenhouse({ colour: F.TEAL, k: 0.4 }); q.position.set(wx(24.4) + (i % 2) * 11.4 - 3, 0, wz(8.6 + Math.floor(i / 2) * 0.95)); g.add(q); }
    for (const [dc, dr] of [[8.6, 15.6], [10, 16.6], [8.4, 17.3]]) { const q = group(g, wx(dc), 0, wz(dr)); B(q, 0, 0, 4.4, 4, 0, 2.8, '#f4f2ec'); B(q, 0, 0, 3.4, 3, 2.8, 1.2, '#34508a'); B(q, 0, 2.05, 1.2, 0.15, 1, 1.2, '#34508a', { shadow: false }); }
    const fy = top(...FARRIDGE); add(g, F.petrel({ colour: col('mland'), k: 0.72 }), FARRIDGE[0], FARRIDGE[1], fy); for (const [dc, dr] of [[30, 3.6], [30, 6.2], [30, 2.4]]) { const q = group(g, wx(dc), fy, wz(dr)); B(q, 0, 0, 3.6, 3.2, 0, 2.4, '#f4f2ec'); B(q, 0, 0, 3.7, 3.3, 1.6, 0.5, '#d6452f'); }
    for (let i = 0; i < 6; i++) B(g, wx(11.6) + i * 3.6, wz(18) + 1, 3, 3.4, 0.3, 0.4, '#27406e');   // the solar field at the foot of Signal Ridge
    rail = [V3(19.8, 19.8, SQ + 4), V3(19.9, 17.6, 6), V3(20, 13, 5)]; const rail2 = [V3(21.6, 9.2, 5), V3(24, 7.9, 6), V3(28.4, 6.8, 10), V3(30, 6.3, fy + 4)]; for (const R of [rail, rail2]) { for (let i = 1; i < R.length; i++) bar(g, R[i - 1], R[i], 1, 0.7, '#efe9e0'); for (const p of R) B(g, p.x, p.z, 0.8, 0.8, p === rail[0] ? SQ : 0, p.y - (p === rail[0] ? SQ : 0), '#b9b2ab'); }
    tr = F.tram({ colour: c, k: 0.62 }); g.add(tr); tr.position.copy(rail[1]); rail.push(...rail2); }, 16);
  let mayorUp = false, landUp = false;
  // ---- the dotted tracks between the places, with a bright bead ----
  const DOT = new THREE.MeshLambertMaterial({ color: '#f6e3d2', emissive: '#c9a28e', emissiveIntensity: 0.35 }), BEAD = new THREE.MeshBasicMaterial({ color: new THREE.Color('#d6fbf5').multiplyScalar(1.35), toneMapped: false });
  const track = (pts, gap, size) => { const g = group(root), len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + pts[i].distanceTo(pts[i - 1])); const all = len[len.length - 1], at = (d) => { let i = 1; while (i < pts.length - 1 && d > len[i]) i++; return pts[i - 1].clone().lerp(pts[i], Math.max(0, Math.min(1, (d - len[i - 1]) / Math.max(1e-6, len[i] - len[i - 1])))); };
    const dots = []; for (let d = 0; d <= all; d += gap) { const p = at(d), m = B(g, p.x, p.z, size, size, p.y, 0.3, '#ffffff', { mat: DOT, shadow: false }); m.receiveShadow = false; dots.push([m, d / all]); } const b = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.2, 1.5), BEAD); g.add(b); let grown = 0;
    return { g, grow(k) { grown = k; for (const [m, d] of dots) m.visible = d <= k && k > 0; b.visible = k > 0; if (k < 1) b.position.copy(at(all * k)); }, bead(t) { if (grown >= 1) { b.position.copy(at(((t * 9) % (all + 26)))); b.visible = (t * 9) % (all + 26) < all; } } }; };
  for (const id of Object.keys(WAYS)) way[id] = track(WAYS[id].map(([c, r]) => V3(c, r, 0.3)), 2.1, 0.95);

  // ---- the sky: Earth with Lantern going round it, two moons, Albatross. They stand far beyond the board and keep their size in the picture ----
  const sky = group(root), earth = group(sky), E = group(earth); { const u = (c) => ({ mat: new THREE.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: 0.25, fog: false }), shadow: false }); const b1 = u('#3b83cf'), b2 = u('#5fae6a'), b3 = u('#f2f6f8'); for (const [w, h, d] of [[46, 20, 20], [38, 34, 24], [20, 46, 20], [30, 40, 30]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), b1.mat); E.add(m); } for (const [x, y, w, h] of [[-9, 6, 14, 10], [8, -5, 12, 14], [2, 13, 10, 5]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 6), b2.mat); m.position.set(x, y, 14); E.add(m); } for (const [x, y, w] of [[-4, 20, 16], [3, -20, 16]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 5, 18), b3.mat); m.position.set(x, y, 8); E.add(m); } }
  const lant = F.lantern({ colour: col('station'), k: 64 / 60 }); lant.traverse((m) => { if (m.isMesh) { m.castShadow = m.receiveShadow = false; m.material = m.material.clone(); m.material.fog = false; const q = m.material.color.getHSL({}, THREE.SRGBColorSpace); if (m.material.emissive && q.l > 0.8) { m.material.emissive.copy(m.material.color); m.material.emissiveIntensity = 0.6; } } }); earth.add(lant); const skyBits = []; const block = (w, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, w, w), new THREE.MeshBasicMaterial({ color: c, fog: false })); sky.add(m); return m; };
  const moons = [block(9, '#cdb6b4'), block(6, '#c3a9ab')], alba = block(5, '#ffffff'); tag(earth, 'structure'); let W = 1280, HH = 530, unit = 0.3;
  const eyeC = new THREE.PerspectiveCamera(VIEW.fov, 2, 1, 2000); const at = (px, py, dist = 420) => { const v = new THREE.Vector3((px / W) * 2 - 1, 1 - (py / HH) * 2, 0.5).unproject(eyeC).sub(eyeC.position).normalize(); const f = new THREE.Vector3(); eyeC.getWorldDirection(f); return v.multiplyScalar(dist / v.dot(f)).add(eyeC.position); };
  const skyAt = { earth: [0.30, 0.085] };
  function placeSky(w, h) { W = w; HH = h; eyeC.aspect = w / h; const min = s.minAspect || 1.9, f = (VIEW.fov * Math.PI) / 180; eyeC.fov = eyeC.aspect >= min ? VIEW.fov : (2 * Math.atan((Math.tan(f / 2) * min) / eyeC.aspect) * 180) / Math.PI; eyeC.position.set(...VIEW.eye); eyeC.lookAt(...VIEW.at); eyeC.updateProjectionMatrix(); eyeC.updateMatrixWorld();
    unit = (2 * 420 * Math.tan((eyeC.fov * Math.PI) / 360)) / h; earth.position.copy(at(skyAt.earth[0] * w, skyAt.earth[1] * h)); earth.scale.setScalar(unit); earth.quaternion.copy(eyeC.quaternion); for (const m of [...moons, alba]) { m.scale.setScalar(unit); m.quaternion.copy(eyeC.quaternion); } alba.position.copy(at(0.955 * w, 0.135 * h)); }
  placeSky(W, HH); alba.visible = albatross;
  { const a0 = at(skyAt.earth[0] * W + 30, skyAt.earth[1] * HH + 26, 300), b0 = V3(14.5, 15.3, 14), pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24, p = a0.clone().lerp(b0, u); p.y += Math.sin(u * Math.PI) * 9; pts.push(p); } way.mland = track(pts, 6.5, 1.1); }
  for (const w of Object.values(way)) w.grow(0);
  const orbit = (t) => { const a = (t * Math.PI * 2) / 40; lant.position.set(Math.cos(a) * 52, Math.sin(a) * 14 - 8, 46);   // a flat oval, always in front of the Earth, once round in 40 seconds. The oval lies 8 pixels lower than the Earth's middle, or the solar wings would leave the top of the picture
    lant.rotation.set(0.95, 0.2, -0.14); };
  let covered = null; const api = { root, places, way, crates, sky: placeSky, eye: eyeC, at,
    earth: { g: earth, show(v) { lant.visible = v; }, lantern: lant, orbit, px: () => [skyAt.earth[0] * W, skyAt.earth[1] * HH] }, albatross: (v) => { alba.visible = v; },
    stand(id, k) { places[id].rise(k); if (id === 'mbase') crates.visible = k < 0.5; if (id === 'mland') { landUp = k > 0; padPetrel.visible = !mayorUp; } if (id === 'mayor') { mayorUp = k > 0; padPetrel.visible = !mayorUp; oldGH.forEach((g) => { g.visible = !mayorUp; }); } },
    day: (k) => setSun(s, k),
    title(on) { if (on === !!covered) return; if (on) { covered = [earth, ...moons, alba, devil, way.mland.g, ...Object.values(api.plots)].map((g) => [g, g.visible]); for (const [g] of covered) g.visible = false; } else { for (const [g, v] of covered) g.visible = v; covered = null; } },
    tick(t, dt = 0, over = null) { for (const m of movers) m(t, dt, over); orbit(t); E.rotation.y = Math.sin(t * 0.05) * 0.4; moons.forEach((m, i) => { const u = (t * (i ? 0.006 : 0.01) + 0.42 + i * 0.2) % 1; m.position.copy(at((0.36 + 0.3 * u) * W, (0.05 + i * 0.045) * HH)); });
      for (const w of Object.values(way)) w.bead(t); if (bead17 && beamPts.length) { const u = (t * 0.35) % (beamPts.length - 1), i = Math.floor(u); bead17.position.copy(beamPts[i]).lerp(beamPts[i + 1], u - i); }
      if (tr) { const u = (t * 0.12) % 4, k = u < 2 ? u : 4 - u, i = Math.min(1, Math.floor(k)); tr.position.copy(rail[i]).lerp(rail[i + 1], k - i); tr.position.y += 0.4; const d = rail[i + 1].clone().sub(rail[i]); tr.rotation.order = 'YZX'; tr.rotation.y = Math.atan2(-d.z, d.x); tr.rotation.z = Math.atan2(d.y, Math.hypot(d.x, d.z)); } } };
  const pointsOf = (o, cloth) => { const pts = [], v = new THREE.Vector3(); o.updateWorldMatrix(true, true); o.traverse((m) => { if (!m.isMesh || (m.userData.cloth && !cloth)) return; m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) pts.push(v.set(x, y, z).applyMatrix4(m.matrixWorld).clone()); }); return pts; };
  for (const id in bodies) places[id].body = pointsOf(bodies[id]); places.mayor.dome = domeOf.flatMap((o) => pointsOf(o, true));   // measured while everything still stands at its full height
  // a building plot: eight white pegs in a ring where a place will stand
  api.plots = {}; for (const id of Object.keys(places)) { const [c, r] = PLACES[id].at, R = { mland: 8, mbase: 7.4, mfarm: 8, signal: 5.4, mayor: 14 }[id], y = top(c, r), g = group(root, wx(c), y, wz(r)); for (let i = 0; i < 8; i++) { const a = ((i + 0.5) / 8) * Math.PI * 2, x = Math.cos(a) * R, z = Math.sin(a) * R * (id === 'signal' ? 0.85 : 1); B(g, x, z, 0.9, 0.9, 0, 2.6, '#ffffff'); } api.plots[id] = g; }
  for (const id of Object.keys(places)) { const up = stands.includes(id); api.stand(id, up ? 1 : 0); api.plots[id].visible = !up; }
  for (const id of stands) if (way[id]) way[id].grow(1);
  return api; }
