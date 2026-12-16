// The journey that opens Robot Farm (DIRECTION.md section 6, BRIEF.md steps 1 and 2): the world map of twelve games, one press, and a flight by air
// taxi from the Sky Tower, south over Eco Town, west along Farm Road, over Florence's house where a light is on, and down towards the farmyard as the
// sun rises. It uses the world map of the City Streets journey (city-streets/journey/world.js) and works like its engine (city-streets/journey/journey.js):
// the whole picture is worked out from one number, the time T in seconds since the press, so that any moment can be shown again exactly.
// The bus engine's boarding step is left out, because an air taxi has no bus stop: the taxi itself is the child's piece on the map (see QUESTIONS.md).
// When the taxi is low over the farm, the dawn mist rises over the picture and the level goes on in the farmyard (level.js).
// EVERY WORD SHOWN HERE IS A PLACEHOLDER and is copied from BRIEF.md, except the town names of the shared world map and its two small words.
import { newScene, plate, cam, drawSky, SPEED, THREE } from '../../../../level-kit/stage.js';
import { B, group } from '../../../../level-kit/blocks.js';
import { buildWorld, TOWNS, wx, wz, ecoTree } from '../../../../city-streets/journey/world.js';
import { airTaxi } from '../taxi.js';
// (backlog plan 2) the shared world: which towns are finished (world/state.js), the arrival on the map and the map's look (world/arrive.js)
import { worldState } from '../../../../world/state.js';
import { arrive, mapLook } from '../../../../world/arrive.js';
const WS = worldState('robot'), DONE = WS.done;

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, mix3 = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };

// ---- the times, in seconds after the press at normal speed. The farmyard part of the landing (level.js) takes LAND more, so the whole wait is 11 seconds
export const TIMES = { lift: 0.25, dive: 2.1, fly: 8.25, veil0: 7.7, hand: 8.6, land: 2.4, words2: 4.3 };
// (coordinator's decision, 14 Dec 2026) the turn from the north-facing map camera to the chase camera behind the southbound taxi happens while the white
// cloud veil covers the whole picture: the veil rises from cloud0 to cloud1, stays whole until cloud2 and clears by cloud3; the camera changes at swap
export const CLOUD = { cloud0: 0.35, cloud1: 0.8, swap: 1.0, cloud2: 1.25, cloud3: 1.75 };
// ---- where things are on the world map (its units: one square is 6) ---------------------------------------------------------------------------------
const FARM = [wx(-32), wz(15)];                                  // the middle of the Robot Farm plot; the farm's own units are the map's, from this middle
const YARD = [FARM[0] + 6, FARM[1] - 15];                         // the farmyard (layout.js: the yard is at (6, -15) in the farm's units)
const PAD = [wx(3) + 12, wz(-20) + 2];                            // the landing pad beside the Sky Tower on the world map's picture of Sky Routes
const FLORENCE = [wx(-12.5), wz(13)];                             // Florence's house (Operation Surprise)
// the way: south from the Sky Tower over Eco Town, then west along Farm Road, over Florence's house, to the farmyard
const WAY = [PAD, [PAD[0] - 8, PAD[1] + 50], [wx(0) - 6, wz(0) + 40], [FLORENCE[0] + 26, FLORENCE[1] - 9], [FLORENCE[0] - 4, FLORENCE[1] - 3], [YARD[0] + 46, YARD[1] - 2], YARD];
const HIGH = 34, MAPK = 11, FLYK = 3;                             // the cruising height; the taxi is drawn 11 times its size on the map and 3 times in flight
// the views: the world map from the south, high, with north at the top; and the last view, low over the farm from the south-east
const MAP = { at: [-228, 0, 22], dist: 430, el: 64, fov: 40 };
// the dawn: the look at the Sky Tower before sunrise (bright enough for the map to read), and the look of the farm at 6:30 (farm/sky.js) at the end
const LOOK = { from: { sky: ['#3d5590', '#a3a6d2', '#f6c9ae'], haze: 0.0018, sunColour: '#ffc09a', sunPower: 2.6, lightPower: 1.55 },
  to: { sky: ['#5d78b8', '#e4b1b6', '#ffd6a4'], haze: 0.0032, sunColour: '#ffb37e', sunPower: 2.8, lightPower: 1.2 }, mapHaze: 0.0002 };   // (proud plan O1) the haze over the map halved (was 0.0004)
// (proud plan O1) the warm dawn light of the landing (LOOK.to.sunColour) on the Robot Farm plot only, so that its fields are green and gold and its barn
// red, while the places not yet played stay pale. A spot light from the low east sun, aimed at the middle of the plot, wide enough for the plot and no
// more; it fades out as the taxi dives, so the flight keeps its own light. FARM_LIGHT is its strength on the world map; ?farmlight= is for tuning only
const FARM_LIGHT = (() => { try { const q = new URLSearchParams(location.search).get('farmlight'); if (q) return +q; } catch (e) { /* none */ } return 1.8; })();
const SUN = [95, 26, 18];                                         // low in the east

// a smooth line through the points of the way: at(u) gives [x, z] and the heading for u from 0 to 1, evenly along its length
function makeWay(pts) { const N = 400, P = []; const cr = (a, b, c, d, t) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
  for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < N / (pts.length - 1); k++) { const t = k / (N / (pts.length - 1)), a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)]; P.push([cr(a[0], b[0], c[0], d[0], t), cr(a[1], b[1], c[1], d[1], t)]); }
  P.push(pts[pts.length - 1]); const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const total = L[L.length - 1];
  return { total, at(u) { const s = clamp(u) * total; let i = 1; while (i < L.length - 1 && L[i] < s) i++; const k = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]), a = P[i - 1], b = P[i];
    return { x: lerp(a[0], b[0], k), z: lerp(a[1], b[1], k), h: Math.atan2(b[0] - a[0], b[1] - a[1]) }; } }; }

export function makeJourney({ words, colour, onWords, onHand, wait = false, note = () => {}, arrived = () => {}, onGo = null }) {
  const W = words, A = LOOK.from, Z = LOOK.to, HALF = 70;
  const s = newScene(HALF, { skies: [A.sky, Z.sky, Z.sky], haze: A.haze, sunColour: A.sunColour, sunPower: A.sunPower, lightPower: A.lightPower, sun: SUN, skyLight: '#c9c4e8', groundLight: '#b89a84' });
  Object.assign(s, { still: true, minAspect: 1.7, bloom: 0.55, eye: [0, 100, 100], at: [0, 0, 0], fov: 40 });
  // (backlog plan 2.1) City Streets has its own plot and clock tower (streets: true), and the finished towns come from the device
  const g = s.g, world = buildWorld(g, { done: DONE, streets: true });
  world.marks.robot.visible = false;              // the map's small pale picture of the farm gives way to the farm in full colour (below)
  buildFarmToken(g);
  // (proud plan O1) the dawn light on the farm's plot (see FARM_LIGHT above): no fall-off with distance (decay 0), a cone that just covers the plot
  // (first picture: from 70 units east and a cone of 0.44 the light spilled west past the plot as a pale glare, so it now stands nearly overhead)
  const farmSun = new THREE.SpotLight(LOOK.to.sunColour, FARM_LIGHT, 0, 0.36, 0.5, 0); farmSun.position.set(FARM[0] + 25, 160, FARM[1] + 10); farmSun.target.position.set(FARM[0] - 2, 0, FARM[1] - 6);
  s.scene.add(farmSun, farmSun.target);
  // Florence's house, where a light is on: a warm window and a glow on its east and south sides
  { const q = world.marks.surp; if (q) { const WIN = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffc46a').multiplyScalar(1.15) });
      for (const [x, z, w, d] of [[1.05, -1.2, 0.2, 2.2], [1.05, 2.0, 0.2, 2.2], [-4, 4.55, 2.4, 0.2], [-7.5, 4.55, 2.0, 0.2]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 1.6, d), WIN); m.position.set(x, 2.4, z); q.add(m); }
      const glow = new THREE.PointLight('#ffb35a', 140, 26, 1.8); glow.position.set(4, 4, 4); q.add(glow); } }

  // ---- the signs of the towns: the finished ones have a tick, and Robot Farm is marked as next (it is not yellow: only the band's button is pressed)
  const SIGNS = { roads: [10, 30, -40], eco: [-150, 30, -2], power: [-300, 26, -34], sky: [-214, 30, -58], fest: [-81, 22, -40], resc: [-56, 18, 56], surp: [-214, 16, 84], inv: [-30, 18, -150], rock: [34, 30, -170], port: [52, 24, 50], wild: [-150, 24, 116], robot: [-346, 26, 74] };
  // (backlog plan 2.1) the City Streets sign stands over the clock tower (world/README.md: about [wx(25), y, wz(-6)]); only the six towns of chapter 1 have a sign
  SIGNS.roads = [wx(25), 34, wz(-6)];
  const SIX = TOWNS.filter((t) => t.n <= 6);
  const signs = SIX.map((t) => { const done = DONE.includes(t.id), next = t.id === 'robot', [x, , z] = world.labelAt(t), at = SIGNS[t.id] || [x, 22, z];
    const p = plate(s, '', at, `town${done ? ' done' : ''}${next ? ' next' : ''}`); p.el.innerHTML = `<b>${t.n}</b>${t.name}${done ? `<em>${W.done}</em>` : ''}${next ? `<em>${W.nextTown}</em>` : ''}`; return p; });

  // ---- the taxi on the pad beside the Sky Tower -------------------------------------------------------------------------------------------------
  const taxi = airTaxi(g, { colour }), T0 = taxi.group;
  const way = makeWay(WAY);
  // the camera of the flight: behind the taxi and above it, looking ahead and a little down
  const chase = (p, h) => { const dx = Math.sin(h), dz = Math.cos(h); return { eye: [p[0] - dx * 34, p[1] + 15, p[2] - dz * 34], at: [p[0] + dx * 26, p[1] - 9, p[2] + dz * 26], fov: 52 }; };
  const END = { eye: [YARD[0] + 34, 34, YARD[1] + 46], at: [YARD[0] - 2, 2, YARD[1] - 2], fov: 46 };
  const mapView = () => { const e = MAP.el * Math.PI / 180; return { eye: [MAP.at[0], MAP.at[1] + MAP.dist * Math.sin(e), MAP.at[2] + MAP.dist * Math.cos(e)], at: [...MAP.at], fov: MAP.fov }; };
  const M0 = mapView();
  const veil = document.getElementById('veil');
  // the look, the haze and the light, mixed from the dawn at the Sky Tower to the farm's 6:30
  const cA = new THREE.Color(A.sunColour), cZ = new THREE.Color(Z.sunColour);
  function setLook(k, haze) { s.scene.fog.color.copy(drawSky(k, 0, [A.sky, Z.sky, Z.sky])); s.scene.fog.density = haze; s.sun.color.copy(cA).lerp(cZ, k); s.sun.intensity = lerp(A.sunPower, Z.sunPower, k); s.hemi.intensity = lerp(A.lightPower, Z.lightPower, k); }
  function setSun(cx, cz, half) { const d = half / HALF, c = s.sun.shadow.camera; s.sun.target.position.set(cx, 0, cz); s.sun.position.set(cx + SUN[0] * d, SUN[1] * d, cz + SUN[2] * d);
    if (c.right !== half) { Object.assign(c, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75, far: 200 * d }); c.updateProjectionMatrix(); } }

  let T = 0, going = false, held = false, handed = false, said = 0, lastT = 0;
  // the height of the taxi along the way: up from the pad, cruising, and down over the farm
  const height = (u) => lerp(0.7, HIGH, smooth(u / 0.12)) - (HIGH - 9) * smooth((u - 0.72) / 0.28);
  function setT(t) { T = t; const u = clamp((t - TIMES.lift) / (TIMES.fly - TIMES.lift)), q = way.at(u), y = height(u), K = lerp(MAPK, FLYK, smooth(t / TIMES.dive));
    T0.position.set(q.x, y, q.z); T0.rotation.y = q.h + Math.sin(u * Math.PI * 3) * 0.04; T0.rotation.z = -Math.sin(Math.min(1, t / 1.2) * Math.PI) * 0.06; T0.scale.setScalar(K);
    taxi.spin(going ? clamp(t / 0.5) : 0.15);
    const C = chase([q.x, y, q.z], q.h), e = t < CLOUD.swap ? 0 : 1, w = smooth((u - 0.78) / 0.22);
    let eye = mix3(M0.eye, C.eye, e), at = mix3(M0.at, C.at, e), fov = lerp(M0.fov, C.fov, e);
    eye = mix3(eye, END.eye, w); at = mix3(at, END.at, w); fov = lerp(fov, END.fov, w);
    s.eye = eye; s.at = at; s.fov = fov; cam.far = 2400; cam.near = clamp(Math.hypot(eye[0] - at[0], eye[1] - at[1], eye[2] - at[2]) / 120, 0.5, 4);
    setLook(smooth(u), lerp(LOOK.mapHaze, lerp(A.haze, Z.haze, u), e));
    farmSun.intensity = FARM_LIGHT * (1 - e);   // (proud plan O1) only on the world map; gone once the taxi has dived
    setSun(lerp(MAP.at[0], q.x, e), lerp(MAP.at[2], q.z, e), lerp(330, HALF, e));
    for (const p of signs) p.hide = going;
    const cloud = t < CLOUD.cloud2 ? smooth((t - CLOUD.cloud0) / (CLOUD.cloud1 - CLOUD.cloud0)) : 1 - smooth((t - CLOUD.cloud2) / (CLOUD.cloud3 - CLOUD.cloud2));
    if (veil) veil.style.opacity = String(Math.max(cloud, smooth((t - TIMES.veil0) / (TIMES.hand - TIMES.veil0))));
    if (going) { const n = t < TIMES.words2 ? 1 : 2; if (n !== said) { said = n; onWords(n); } }
    if (going && t >= TIMES.hand && !handed) { handed = true; onHand(); } }
  // every town sign is kept wholly inside the picture, whatever the window's size (inside the joined game it is 40 pixels shorter): a sign that would
  // cross an edge is moved in by a margin, measured from where the kit placed it in the last frame; the top row of the title and the label is kept clear
  const box = document.getElementById('plates');
  // When a sign moved in this way would lie over a more important sign (Robot Farm first, then the finished towns, then the others), it is not shown,
  // as on a printed map where a small name gives way to a big one: a sign is never drawn over another one.
  const RANK = ['robot', 'eco', 'roads', 'sky'], order = SIX.map((t, i) => [t, i]).sort((a, b) => ((RANK.indexOf(a[0].id) + 1) || 99) - ((RANK.indexOf(b[0].id) + 1) || 99)).map(([, i]) => i);
  function keepSignsIn() { if (!box) return; const v = box.getBoundingClientRect(), pad = 6, top = 76, placed = [];
    for (const i of order) { const el = signs[i].el; if (el.style.display === 'none') continue; const mx = parseFloat(el.style.marginLeft) || 0, my = parseFloat(el.style.marginTop) || 0, r = el.getBoundingClientRect();
      const L = r.left - mx, R = r.right - mx, T = r.top - my, B = r.bottom - my; let dx = 0, dy = 0;
      if (L < v.left + pad) dx = v.left + pad - L; else if (R > v.right - pad) dx = v.right - pad - R;
      if (T < v.top + top) dy = v.top + top - T; else if (B > v.bottom - pad) dy = v.bottom - pad - B;
      el.style.marginLeft = `${Math.round(dx)}px`; el.style.marginTop = `${Math.round(dy)}px`;
      // A sign that lands on a more important one first tries to step just below or above it; only if neither fits does it give way.
      const hits = (q) => placed.find((o) => q.l < o.r + 2 && q.r > o.l - 2 && q.t < o.b + 2 && q.b > o.t - 2);
      const fits = (q) => q.t >= v.top + top && q.b <= v.bottom - pad;
      let q = { l: L + dx, r: R + dx, t: T + dy, b: B + dy }, o = hits(q);
      if (o) { const h = q.b - q.t, tries = [o.b + 4 - q.t, o.t - 4 - q.b];
        for (const s of tries) { const n = { l: q.l, r: q.r, t: q.t + s, b: q.t + s + h }; if (fits(n) && !hits(n)) { dy += s; q = n; o = null; break; } } }
      el.style.marginTop = `${Math.round(dy)}px`;
      el.style.visibility = o ? 'hidden' : ''; if (!o) placed.push(q); } }
  // (backlog plan 2.2) the shared arrival: the clouds part, the finished towns appear in turn with the ribbon of light, and Robot Farm's sign pops last.
  // The map has the shared look (world/arrive.js MAP_LOOK) while it waits; the flight's own dawn look takes over at the press.
  const SIGN_ID = {}; SIX.forEach((t, i) => { SIGN_ID[t.id] = signs[i]; });
  const arr = arrive({ THREE, scene: s, world, signs: (id) => SIGN_ID[id] || null, state: WS, note, wait, done: () => { const p = SIGN_ID.robot; if (p && onGo) { p.el.classList.add('tap'); p.el.onclick = () => onGo(); } arrived(); } });
  s.tick = (t, dt) => { keepSignsIn(); const dt0 = dt; dt = Math.min(0.25, lastT ? t - lastT : 0) * SPEED; lastT = t; world.tick(t); arr.tick(t, dt0 || dt / SPEED || 0); if (!going) mapLook(s, { drawSky }); taxi.tick(t, dt / SPEED); if (going && !held && !handed) setT(Math.min(TIMES.hand, T + dt)); };
  setT(0);
  const api = { s, TIMES, get T() { return T; }, get going() { return going; }, get handed() { return handed; },
    setOff() { if (going) return false; going = true; setT(0.0001); return true; },
    // for checking only: shows the journey as it is t seconds after the press, and holds it there
    jump(t) { going = true; held = true; setT(t); }, release() { held = false; },
    signAt: (id) => SIGN_ID[id] || null, arr, world,
    // for checking only (backlog plan 2.2): the taxi's heading and the camera's heading, in radians, at the moment shown
    headings: () => ({ taxi: T0.rotation.y, cam: Math.atan2(s.at[0] - s.eye[0], s.at[2] - s.eye[2]), veil: veil ? +veil.style.opacity : 0 }) };
  return api;
}

// ---- the farm on the world map, in full colour: the barn, the farmhouse, the yard, the greenhouse, Long Field, the terraces, the orchard and Farm Road
// It is drawn from the farm's own layout (farm/layout.js), whose middle is the middle of the plot on the map, at the map's plain scale.
function buildFarmToken(g) { const f = group(g, FARM[0], 0, FARM[1]);
  B(f, -2, -6, 118, 74, 0, 0.08, '#8fae5c');                                                              // the farm's grass, under everything else
  B(f, 0, -45, 168, 5, 0, 0.22, '#8d8780');                                                              // Farm Road along row 3
  B(f, 6, -15, 24, 18, 0, 0.16, '#a8998a');                                                              // the cobbled yard
  B(f, -15, -15, 16, 14, 0, 6.2, '#a8402e'); B(f, -15, -15, 16.8, 10, 6.2, 1.8, '#59626e'); B(f, -15, -15, 16.8, 4.6, 8.0, 1.8, '#59626e');   // the red barn
  B(f, 9, -18, 10, 10, 0, 4.8, '#f1e6cf'); B(f, 9, -18, 10.8, 7, 4.8, 1.6, '#59626e'); B(f, 9, -18, 10.8, 3, 6.4, 1.4, '#59626e');            // the farmhouse
  B(f, 0, -27.6, 11.6, 4, 0, 3, '#7a6a58');                                                              // the robot shed
  B(f, 12, 0, 16, 9, 0, 3.0, '#d6ebe2', { op: 0.85 }); B(f, 12, 0, 16.4, 4, 3.0, 1.0, '#e6f3ee', { op: 0.85 });   // the greenhouse
  for (let i = 0; i < 9; i++) B(f, -36, 2 + i * 3, 46, 1.6, 0, 0.5, i % 2 ? '#5c9a3c' : '#7aa848');      // Long Field's rows
  B(f, -36, 15, 48, 30, 0, 0.12, '#8a6a44');
  for (let i = 0; i < 6; i++) B(f, 2 + (i % 3) * 11 + 5, 17.8 + Math.floor(i / 3) * 9.4, 9.5, 4.4, -0.2 + 0.0, 0.9, ['#3f8a48', '#5aa64a', '#3f8a48'][i % 3]);   // the six beds
  B(f, 16, 12, 2.4, 2.4, 0, 9, '#c9c2b6');                                                               // the water tower
  B(f, -42, -15, 15, 9, 0, 0.12, '#6fb1d6');                                                             // the duck pond
  let n = 0; for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) ecoTree(f, 40 + c * 7, -26 + r * 9, 0.9, n++);    // the orchard
  ecoTree(f, -46, 7, 2.0, 40);                                                                           // the great oak
}
