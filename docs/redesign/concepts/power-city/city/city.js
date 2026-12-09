// Power City, built once and shared by every level (DIRECTION.md sections 4, 9 and 10; BUILDER-RULES.md "The order of building").
// It builds the place, the people, the beads of light and the sounds, and gives positions. It makes no camera, no activity and no interface.
// NOTES.md says how a level uses it. In short:
//   const s = newScene(100);                       the kit's scene
//   const city = buildCity(s, { hour: 18.5 });     the city, its sky and its light at 18:30, put into s
//   Object.assign(s, { ...CAMERAS.opening });      the level's own camera
//   s.tick = (t, dt) => { city.tick(t, dt); };     the city must be ticked every picture
import { THREE, canvas, cam } from '../../level-kit/stage.js';
import * as stage from '../../level-kit/stage.js';
import { U, MAT, setChildColour, paleMat, bandTexture, dotTexture, glowMat } from './mats.js';
import { PLACES, LINES, LINES_IN, DISTRICTS, D, CAMERAS, TURBINES, toWorld, ridgeStep, SQ, rect } from './layout.js';
import { cityLook, buildSky, sunAt } from './sky.js';
import { buildMirror } from './mirror.js';
import { buildGround, buildWater, buildLand, buildNeighbours } from './ground.js';
import { buildPlaces } from './places.js';
import { jar, forecaster, tram, bigWheel, turbine, engine, beads, puffCloud, cloudUniforms } from './things.js';
import { person, citizen, dog, pigeons, NAMED } from './people.js';
import * as snd from './city-sound.js';
export { CAMERAS, PLACES, LINES, DISTRICTS, cityLook, paleMat, snd };

// A shifted lens for a camera marked `shift: true` in CAMERAS: it looks down as the spec's eye and point say, but keeps upright things
// upright, as an architect's camera does (the Watch Room's window bars then stand straight). Use it as the scene's camera:
//   Object.assign(s, CAMERAS.watchWest, { camera: shiftLens(CAMERAS.watchWest) })
// A level that later turns to a camera without the shift must call cam.clearViewOffset() first.
export function shiftLens(spec) {
  return (c) => { const { eye, at, fov } = spec, dx = at[0] - eye[0], dz = at[2] - eye[2], tp = (eye[1] - at[1]) / Math.hypot(dx, dz), t = Math.tan(fov * Math.PI / 360), k = 1 + Math.max(0, tp) / t, H = 1000;
    const A = (canvas.clientWidth / canvas.clientHeight) || 16 / 9; c.position.set(eye[0], eye[1], eye[2]); c.lookAt(eye[0] + dx, eye[1], eye[2] + dz);
    c.fov = 2 * Math.atan(t * k) * 180 / Math.PI; c.aspect = A / k; c.setViewOffset(A * H, H * k, 0, H * (k - 1), A * H, H); };
}

export const COLOURS ={ mint: '#5fe3b0', sky: '#6cc8ff', violet: '#b79bff' };
// the ground under a point: the steps of Windy Ridge and the sun terraces, and 0 elsewhere
export function groundAt(x, z) { const c = Math.round(x / SQ + 14), r = Math.round(z / SQ + 11);
  if (c >= 5 && c <= 8 && r >= 15 && r <= 18) return r >= 17 ? 2 : r === 16 ? 4 : 6; if (c >= 2 && c <= 5 && r >= 5 && r <= 15) return ridgeStep(c); return 0; }

// o: hour (0 to 24), storm (0 to 1), colour (the child's colour), people (true, false, or a list of names), walkers (true), trams ('run', 'still' or 'none'),
//    hide (a list of group names to leave out, for example ['lanternSouth']), lit (0 to 1, how lit every district starts), jars (0 to 10), centre ([x, z] for the shadows),
//    shadowHalf (how far the shadows reach each way, default 100), land (true), clouds (true), alive (true: everything answers the pointer)
export function buildCity(s, o = {}) {
  const scene = s.scene, root = new THREE.Group(); root.name = 'city'; s.g.add(root); scene.background = null;
  const renderer = stage.renderer, sky = buildSky(scene), mirror = buildMirror(scene, renderer, PLACES.canal.water);
  const ground = buildGround(root), water = buildWater(root), land = o.land === false ? null : buildLand(root), neighbours = o.land === false ? {} : buildNeighbours(root);
  mirror.hide([water.mesh]);
  const P = buildPlaces(root, o);
  for (const name of o.hide || []) if (P.groups[name]) P.groups[name].visible = false;

  // ---- the light lines: slim copper posts and a faint glass tube; lines that share a stretch share one tube ------------------------------
  const lines = {}; for (const [name, pts] of Object.entries(LINES)) lines[name] = pts.map((p) => [p[0], p[1], p[2] ?? 5, p[3] || '']);
  const lg = new THREE.Group(); lg.name = 'lightLines'; root.add(lg); const seen = new Set(), postAt = [], tubeMat = new THREE.MeshLambertMaterial({ color: '#cfeff2', transparent: true, opacity: 0.38, emissive: new THREE.Color('#3a6a6a'), emissiveIntensity: 0.3, depthWrite: false });
  const copper = new THREE.MeshLambertMaterial({ color: '#b8683a' }), inCanal = (x, z) => Math.abs(z) < 2.15 && x > PLACES.canal.x1 && x < PLACES.canal.x2;
  const inHallFront = (x, z) => x > PLACES.jarHall.x1 + 0.5 && x < PLACES.jarHall.x2 - 0.5 && z > -3.6 && z < -1.5;
  const addPost = (x, z, y) => { if (inCanal(x, z) || inHallFront(x, z)) return; for (const q of postAt) if (Math.hypot(q[0] - x, q[1] - z) < 1.4) { q[2] = Math.max(q[2], y); return; } postAt.push([x, z, y]); };
  for (const pts of Object.values(lines)) for (let i = 0; i + 1 < pts.length; i++) { const [ax, az, ay, w] = pts[i], [bx, bz, by] = pts[i + 1], key = [ax, az, ay, bx, bz, by].map((v) => v.toFixed(1)).join(), rev = [bx, bz, by, ax, az, ay].map((v) => v.toFixed(1)).join();
    const len = Math.hypot(bx - ax, by - ay, bz - az); if (!seen.has(key) && !seen.has(rev)) { seen.add(key); const t = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, len, 8, 1, true), tubeMat); t.position.set((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2); t.lookAt(bx, by, bz); t.rotateX(Math.PI / 2); lg.add(t); }
    addPost(ax, az, ay); addPost(bx, bz, by); if (w !== 'w') { const n = Math.floor(len / 9); for (let k = 1; k <= n; k++) { const f = k / (n + 1); addPost(ax + (bx - ax) * f, az + (bz - az) * f, ay + (by - ay) * f); } } }
  for (const [x, z, y] of postAt) { const g0 = groundAt(x, z), h = y - g0; const p = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, h + 0.2, 6), copper); p.position.set(x, g0 + h / 2, z); p.castShadow = true; lg.add(p); const cap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.42), copper); cap.position.set(x, y + 0.05, z); lg.add(cap); }
  const B = beads(root, Object.fromEntries(Object.entries(lines).map(([k, v]) => [k, v.map((p) => [p[0], p[1], p[2]])])));

  // ---- the jars in the Jar Hall -------------------------------------------------------------------------------------------------------
  const JH = PLACES.jarHall, jarH = o.jarHeight || 5.6, jars = [];
  for (let k = 0; k < 10; k++) { const j = jar(P.groups.jarHall, { h: jarH, r: 0.7 }); j.root.position.set(JH.x1 + 0.7 + (k + 0.5) * (JH.w - 1.4) / 10, 0.06, JH.z2 - 1.9); jars.push(j); }
  let jarCount = o.jars ?? 10, jarBright = 1;
  const setJars = (n, now) => { jarCount = Math.max(0, Math.min(10, n)); jars.forEach((j, k) => j.set(Math.max(0, Math.min(1, jarCount - k)), now)); };
  setJars(jarCount, true);
  // the skylight over the jars glows in the child's colour above each full jar, so that the battery can be read from above
  // (short glowing blocks, not flat panes, so that they also read from the side, as from the Watch Room's east window)
  const skyGlow = jars.map((j) => { const m = new THREE.Mesh(new THREE.BoxGeometry((JH.w - 1.4) / 10 - 0.35, 0.4, 2.6), new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    m.position.set(j.root.position.x, JH.h + 0.6, JH.z2 - 1.8); P.groups.jarHall.add(m); return m; });

  // ---- the moving things -----------------------------------------------------------------------------------------------------------------
  const wheel = bigWheel(P.groups.canalSquare); wheel.root.position.set(PLACES.bigWheel.x, 0, PLACES.bigWheel.z);
  const turbines = TURBINES.map((t, i) => { const tb = turbine(P.groups.windyRidge); tb.root.position.set(t.x, t.base, t.z); tb.root.rotation.y = 0.35; return tb; });
  const eng = engine(P.groups.engineHouse, { top: P.engineTop });
  const fc = forecaster(root); fc.root.position.set(13.5, 0, -1.2); fc.root.rotation.y = 0;
  // the trams: three charging in the depot, and two that run along the street
  const trams = [], DP = PLACES.tramDepot; for (let k = 0; k < 3; k++) { const t = tram(P.groups.tramDepot); t.root.position.set(DP.x1 + 2 + k * 4, 0, DP.z + 0.5); t.root.rotation.y = Math.PI / 2; t.lit(1); trams.push(t); }
  const people = {}, want = o.people === false ? [] : Array.isArray(o.people) ? o.people : Object.keys(NAMED);
  const mk = (name, x, y, z, turn, pose) => { if (!want.includes(name)) return null; const p = person(root, NAMED[name]); p.at(x, y, z).face(turn); if (pose) p.pose(pose); people[name] = p; return p; };
  const runners = []; if ((o.trams || 'run') !== 'none') for (let k = 0; k < 2; k++) { const driver = k === 0 && want.includes('tilly') ? person(root, NAMED.tilly) : null; if (driver) people.tilly = driver; const t = tram(root, { driver }); t.root.position.set(k ? 60 : -30, 0, 18); t.lit(1); runners.push({ t, x: k ? 60 : -30, dir: k ? -1 : 1, wait: 0, still: o.trams === 'still' }); }
  mk('jonas', -11.6, 0, 15.4, 0, 'hold'); mk('rivera', -29.4, 0, 15.6, 0.2); mk('bao', -20.2, 0, -7.4, 0.1); mk('nell', 32.4, 0, 9.2, -Math.PI / 2, 'hold'); mk('dara', 38.5, 0, -24.4, -0.3, 'point');
  mk('kit', -57.6, 8, 9.6, 0.6, 'hold'); const volt = want.includes('kit') ? dog(root) : null; if (volt) volt.root.position.set(-56.2, 8, 10.4), (volt.root.rotation.y = 0.4);
  mk('amara', 15.6, 0, -1.0, 0.2);
  const family = []; for (const [n, x, z, t] of [['parentA', 9.2, 7.0, 2.6], ['olderChild', 10.4, 6.4, 2.9], ['youngerChild', 11.4, 6.9, 3.2], ['parentB', 12.6, 6.6, 3.5]]) { const p = mk(n, x, 0, z, t); if (p) family.push(p); }
  // passers-by on the quays, the square, the bridge, Lantern Street, Power Road and Eco Road, kept away from the cameras' feet
  const walkers = []; if (o.walkers !== false) { const routes = [[[-40, 4.2], [-8, 4.2]], [[4, 4.6], [20, 4.6]], [[-1.6, -6], [-1.6, 6]], [[-44, 20.2], [-26, 20.2]], [[-14, 20.4], [-6, 20.4]], [[-1.2, 22], [-1.2, 50]], [[1.4, 50], [1.4, 24]], [[26, 20.2], [60, 20.2]], [[-40, -4.2], [-6, -4.2]], [[30, -16.6], [44, -16.6]], [[-30, 47], [-12, 47]], [[24, 15.6], [40, 15.6]]];
    routes.forEach((r, i) => { const len = Math.hypot(r[1][0] - r[0][0], r[1][1] - r[0][1]); for (let k = 0; k < 2; k++) { const p = citizen(root, i * 3 + k); const pts = k ? [...r].reverse() : r; p.at(pts[0][0], 0, pts[0][1]); p.walk(pts, 0.9 + (i % 3) * 0.2, true, len * (0.15 + k * 0.4)); walkers.push(p); } }); }
  const birds = pigeons(root, [7.5, 0, 5.6], 7);
  // clouds high over the city, which drift with the wind and cast soft shadows
  const clouds = []; if (o.clouds !== false) for (let k = 0; k < 7; k++) { const c = puffCloud(root, 1.4 + (k % 3) * 0.5, k + 1); c.root.position.set(-120 + k * 42, 52 + (k % 3) * 8, -70 + ((k * 37) % 110)); clouds.push(c); }

  // ---- the light of the hour ---------------------------------------------------------------------------------------------------------------
  const litWant = new Array(DISTRICTS.length).fill(o.lit ?? 1); for (let i = 0; i < litWant.length; i++) U.uLit.value[i] = litWant[i];
  let look = null, wetWant = 0, windK = 0.4, rainK = 0, centre = o.centre || [0, 0], shadowHalf = o.shadowHalf || 100, storm = o.storm || 0, hourNow = o.hour ?? 19;
  const fill = new THREE.DirectionalLight('#ffd9b0', 0.4); fill.castShadow = false; root.add(fill); root.add(fill.target);
  function setHour(h, opt = {}) { hourNow = h; if (opt.storm != null) storm = opt.storm; look = cityLook(h, { storm }); const L = look;
    s.hemi.color.copy(L.skyLight); s.hemi.groundColor.copy(L.groundLight); s.hemi.intensity = L.lightPower;
    const d = L.light; s.sun.position.set(centre[0] + d.x * 160, d.y * 160, centre[1] + d.z * 160); s.sun.target.position.set(centre[0], 0, centre[1]); s.sun.target.updateMatrixWorld(); s.sun.color.copy(L.sunColour); s.sun.intensity = L.sunPower;
    const sc = s.sun.shadow.camera; Object.assign(sc, { left: -shadowHalf, right: shadowHalf, top: shadowHalf, bottom: -shadowHalf, near: 10, far: 400 }); sc.updateProjectionMatrix(); s.sun.shadow.bias = -0.0004; s.sun.shadow.normalBias = 0.05; s.sun.shadow.radius = 3;
    if (!scene.fog) scene.fog = new THREE.FogExp2(L.haze, L.hazeK); scene.fog.color.copy(L.haze); scene.fog.density = L.hazeK;
    sky.setLook(L); U.uSkyTop.value.copy(L.top); U.uSkyMid.value.copy(L.mid); U.uHorizon.value.copy(L.hor); U.uSunDir.value.copy(L.sun); U.uNight.value = L.night; U.uWinK.value = Math.min(L.winK, o.winMax ?? 1); U.uLampK.value = L.lampK;
    s.bloom = Math.min(L.bloom, o.bloomMax ?? 1); s.ao = 0.75;
    // a soft warm light from just above the camera, like the glow of the lamps around whoever is looking, so that the faces of the people turned
    // towards the child can be read at dusk and at night. It casts no shadow and is weak in daylight.
    fill.color.set('#ffd9b0').lerp(L.sunColour, 0.3 * (1 - L.night)); fill.intensity = 0.3 + 0.85 * L.night;
    cloudUniforms.uTopC.value.copy(L.hor).lerp(new THREE.Color('#ffffff'), 0.7 * (1 - L.night)).lerp(new THREE.Color('#2a3354'), L.night * 0.75 + L.storm * 0.3);
    cloudUniforms.uBelly.value.copy(L.mid).lerp(new THREE.Color('#c0c8da'), 0.5 * (1 - L.night)).lerp(new THREE.Color('#141a30'), L.night * 0.7 + L.storm * 0.4); cloudUniforms.uRim.value.copy(L.band).multiplyScalar(0.8 * (1 - L.night * 0.6));
    water.setDeep(new THREE.Color('#0d2a36').lerp(new THREE.Color('#050c1c'), L.night).getHexString().replace(/^/, '#'));
    P.clock.set(Math.floor(h), Math.round((h % 1) * 60)); P.stopClock.set(Math.floor(h), Math.round((h % 1) * 60));
    for (const c of clouds) c.root.visible = L.storm < 0.5;
    for (const t of turbines) t.hubLight(L.night > 0.5);
    if (L.light) P.jarHall.setShafts(P.jarHall.shafts.visible ? 1 : 0, L.sun);
    return L; }
  setHour(hourNow);
  if (storm > 0.5) { sky.setRain(1); wetWant = 1; rainK = 1; water.setRain(1); P.glassRain.set(1); }

  // ---- the pointer: everything answers with a small movement and a sound, and never changes the game (DIRECTION.md section 10) ------------
  const alive = [], stoneMeshes = [], glowMeshes = []; root.traverse((m) => { if (m.isMesh && m.material === MAT.stone) stoneMeshes.push(m); if (m.isMesh && m.material === glowMat) glowMeshes.push(m); });
  const toCam = () => [cam.position.x, cam.position.y, cam.position.z];
  const add = (hit, on, hoverOn) => { if (hit) alive.push({ hit, on, hover: hoverOn }); };
  for (const p of Object.values(people)) add(p.hit, () => { p.poke(toCam()); snd.hello(); }, () => p.look(toCam()));
  for (const p of walkers) add(p.hit, () => { p.poke(toCam()); snd.hello(); });
  if (volt) add(volt.hit, () => { volt.poke(); snd.bark(); });
  add(birds.hit, () => { birds.poke(); snd.coo(); });
  for (const t of [...trams, ...runners.map((r) => r.t)]) add(t.hit, () => { t.ring(); snd.bell(); });
  add(wheel.hit, () => { wheel.poke(); snd.whirr(); });
  for (const t of turbines) add(t.hit, () => { t.poke(); snd.whoosh(); });
  jars.forEach((j) => add(j.hit, () => { j.poke(); snd.chime(j.fill); }));
  add(eng.hit, () => { eng.poke(); snd.cough(); });
  add(fc.hit, () => { fc.poke(); snd.tick(); }, null);
  for (const c of clouds) add(c.hit, () => { c.poke(); snd.puff(); });
  for (const g of P.trees) { const hb = new THREE.Mesh(new THREE.BoxGeometry(2.4, 5, 2.4), new THREE.MeshBasicMaterial({ visible: false })); hb.position.y = 2.5; g.add(hb); g.userData.shiver = 0; add(hb, () => { g.userData.shiver = 1; snd.rustle(); }); }
  for (const sg of P.signs) add(sg.mesh, () => { sg.cycle = 1.2; snd.click(); });
  add(B.mesh, (hitInfo) => { B.spark(hitInfo.point); snd.sparkle(); });
  add(water.mesh, (hitInfo) => { water.ripple(hitInfo.point.x, hitInfo.point.z); snd.plink(); });
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(); let aliveOn = o.alive !== false, lastMove = 0;
  const levelTakes = () => s.picks && s.picks.some((p) => p.can() && ray.intersectObject(p.mesh, false).length);
  const castAt = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); };
  const nearest = () => { let best = null; for (const a of alive) { if (!a.hit.visible || !isShown(a.hit)) continue; const h = ray.intersectObject(a.hit, false)[0]; if (h && (!best || h.distance < best.h.distance)) best = { a, h }; } return best; };
  const isShown = (m) => { for (let p = m; p; p = p.parent) if (!p.visible) return false; return true; };
  canvas.addEventListener('pointermove', (e) => { if (!aliveOn) return; const now = performance.now(); if (now - lastMove < 50) return; lastMove = now; castAt(e);
    const hit = ray.intersectObjects([...stoneMeshes, ...glowMeshes].filter(isShown), false)[0]; if (hit) U.uHover.value.set(hit.point.x, hit.point.y, hit.point.z, 1.3); else U.uHover.value.set(0, -999, 0, 1.3);
    fc.lookAt([hit ? hit.point.x : cam.position.x, hit ? hit.point.y : cam.position.y, hit ? hit.point.z : cam.position.z]);
    const n = nearest(); if (n && n.a.hover) n.a.hover(n.h); });
  canvas.addEventListener('click', (e) => { if (!aliveOn) return; castAt(e); if (levelTakes()) return; const n = nearest(), wall = ray.intersectObjects(stoneMeshes.filter(isShown), false)[0];
    if (n && (!wall || n.h.distance <= wall.distance + 0.5)) { n.a.on(n.h); return; } if (wall) { U.uBlink.value.set(wall.point.x, wall.point.y, wall.point.z, U.uTime.value); snd.click(); setTimeout(snd.lightOn, 420); } });

  // ---- the city's own movement each picture ---------------------------------------------------------------------------------------------
  const tmp = new THREE.Vector3(); let lastT = 0, humK = -1;
  const city = {
    root, scene, sky, mirror, water, ground, land, neighbours, groups: P.groups, places: PLACES, cameras: CAMERAS, lines, beads: B, jars, wheel, turbines, engine: eng, forecaster: fc, trams, runners, people, family, walkers, volt, pigeons: birds, clouds,
    clock: P.clock, stopClock: P.stopClock, beacon: P.beacon, jarHall: P.jarHall, mastLine: P.mastLine, bell: P.bell, sound: snd, groundAt,
    get look() { return look; }, get hour() { return hourNow; },
    setHour, setCentre(c, half) { centre = c; if (half) shadowHalf = half; setHour(hourNow); },
    // how lit a district is: 0 dark, 1 fully lit. The windows, lamps and signs of that district follow over about a second and a half
    light(name, k, now = false) { const i = D[name]; if (i == null) return city; litWant[i] = k; if (now) U.uLit.value[i] = k; return city; },
    lightAll(k, now = false) { DISTRICTS.forEach((n) => city.light(n, k, now)); return city; },
    lit(name) { return U.uLit.value[D[name]]; },
    // the beads on a line: amount from 0 to 10, kind 'bright' (sun, wind and jars, in the child's colour) or 'engine' (dull grey-brown)
    flow(name, amount, kind = 'bright') { B.flow(name, amount, kind); return city; },
    setJars(n, now = false) { setJars(n, now); return city; }, get jarCount() { return jarCount; },
    // how bright the jars' light is, inside each jar and in the skylight over it (1 as built); proud plan item 8 lowers it in Blackout Challenge
    setJarBright(k) { jarBright = k; for (const j of jars) j.setBright(k); return city; },
    // the glass tubes and posts of the light lines, and the beads on them, shown or hidden (proud plan item 8: hidden in the close view of the jars)
    showLines(on) { lg.visible = on; B.mesh.visible = on; return city; },
    setColour(hex) { setChildColour(COLOURS[hex] || hex); return city; },
    setWind(k) { windK = k; for (const t of turbines) t.speed(k); sky.uniforms.uWind.value.set(0.002 + k * 0.012, 0.001 + k * 0.004); return city; },
    setRain(k) { rainK = k; sky.setRain(k); water.setRain(k); P.glassRain.set(k); wetWant = Math.max(wetWant, k); return city; },
    setWet(k) { wetWant = k; return city; },
    flash(at) { sky.flash(at); return city; },
    setEngine(k) { eng.set(k); return city; },
    setShafts(k) { P.jarHall.setShafts(k, look.sun); return city; },
    setPanelGlow(k) { U.uPanelGlow.value = k; return city; },
    setTurbineGlow(k) { for (const t of turbines) t.glow(k); return city; },
    setCloudShade(i, x, z, r, k) { U.uShade.value[i].set(x, z, r, k); return city; },
    setAlive(on) { aliveOn = on; return city; },
    // a pale copy of anything, for the Forecaster's guess: paper-white and a little see-through. It is not added to the scene
    paleCopy(obj) { const c = obj.clone(true); const m = paleMat(); c.traverse((x) => { if (x.isMesh || x.isInstancedMesh) { x.material = m; x.castShadow = false; } if (x.isSprite) x.visible = false; }); return c; },
    // a guess that is not sure: it sways gently and has a soft wide band round it. band is [width, height] in units
    notSure(obj, band = [3, 3]) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: bandTexture(), color: '#f4f1e8', transparent: true, opacity: 0.55, depthWrite: false })); sp.scale.set(band[0], band[1], 1); obj.add(sp); obj.userData.notSure = { sp, base: obj.rotation.z, seed: Math.random() * 6 }; swayers.push(obj); return sp; },
    tick(t, dt = 1 / 60) { dt = Math.min(0.1, Math.max(0, t - lastT || dt)); lastT = t; U.uTime.value = t;
      for (let i = 0; i < litWant.length; i++) U.uLit.value[i] += (litWant[i] - U.uLit.value[i]) * Math.min(1, dt * 2.2);
      U.uWet.value += (wetWant - U.uWet.value) * Math.min(1, dt * 0.8);
      const lit = (n) => U.uLit.value[D[n]];
      wheel.lit(lit('wheel') * Math.max(0.15, U.uLampK.value)); for (const tr of trams) tr.lit(lit('trams')); for (const r of runners) r.t.lit(lit('trams'));
      P.floods.mat.uniforms.uK.value = lit('stadium') * U.uLampK.value; P.floods.group.visible = lit('stadium') * U.uLampK.value > 0.02; P.pinkHaze.material.opacity = 1; P.pinkHaze.material.color.set('#ff6fb0').multiplyScalar(0.14 * lit('glasshouses') * (0.25 + U.uLampK.value));
      P.beacon.userData.halo.material.color.copy(U.uChild.value); P.beacon.userData.halo.material.opacity = 0.32 + 0.12 * Math.sin(t * 1.6); P.beacon.userData.beamMat.uniforms.uK.value = 0.3 + 0.7 * U.uNight.value; P.beacon.userData.orb.rotation.y = t * 0.4;
      // the city's trams run along the street and stop at the tram stop
      for (const r of runners) { if (r.still) { r.t.root.position.x = r.x; continue; } if (r.wait > 0) { r.wait -= dt; } else { const prev = r.x; r.x += r.dir * dt * 6; if ((prev - -18) * (r.x - -18) <= 0 || (prev - 30) * (r.x - 30) <= 0) { r.wait = 4; r.t.ring(); } if (r.x > 96) r.dir = -1; if (r.x < -40) r.dir = 1; }
        r.t.root.position.set(r.x, 0, 18); r.t.root.rotation.y = r.dir > 0 ? 0 : Math.PI; }
      for (const p of Object.values(people)) p.tick(t, dt); for (const p of walkers) p.tick(t, dt); if (volt) volt.tick(t, dt); birds.tick(t);
      skyGlow.forEach((m, i) => m.material.color.copy(U.uChild.value).multiplyScalar((0.15 + jars[i].fill * 1.9) * jarBright));
      for (const x of [wheel, ...turbines, eng, fc, ...trams, ...runners.map((r) => r.t), ...jars, ...clouds]) x.tick(t, dt);
      B.tick(t, dt); P.fountain.tick(t); P.cups.rotation.y -= dt * (2 + windK * 10); P.vane.rotation.y = Math.sin(t * 0.3) * 0.2;
      for (const g of P.trees) if (g.userData.shiver > 0) { g.userData.shiver = Math.max(0, g.userData.shiver - dt * 1.5); g.rotation.z = Math.sin(t * 40) * 0.05 * g.userData.shiver; }
      for (const sg of P.signs) { if (sg.cycle > 0) { sg.cycle -= dt; const hues = ['#ff5a4a', '#ff9a3a', '#4a7bff', '#3fd36a', '#36c8d8']; sg.mesh.material.color.set(hues[Math.floor(sg.cycle * 8) % hues.length]).multiplyScalar(2.6); } else sg.mesh.material.color.set(sg.colour).multiplyScalar(2.6 * (0.05 + 0.95 * lit('shops') * Math.max(0.25, U.uLampK.value))); }
      // clouds drift with the wind; when the sun is up their shadows lie on the land
      clouds.forEach((c, i) => { c.root.position.x += dt * (0.6 + windK * 3.5); if (c.root.position.x > 170) c.root.position.x = -170; const sh = look && !look.byMoon ? 0.5 * look.sunUp : 0; if (i < 6 && !userShade[i]) { const sx = c.root.position.x - look.sun.x / Math.max(0.2, look.sun.y) * c.root.position.y, sz = c.root.position.z - look.sun.z / Math.max(0.2, look.sun.y) * c.root.position.y; U.uShade.value[i].set(sx, sz, 14, c.root.visible ? sh : 0); } });
      for (const ob of swayers) { const u = ob.userData.notSure; ob.rotation.z = u.base + Math.sin(t * 1.3 + u.seed) * 0.05; u.sp.material.opacity = 0.42 + 0.12 * Math.sin(t * 1.7 + u.seed); }
      sky.tick(t, cam.position);
      { const f = new THREE.Vector3(); cam.getWorldDirection(f); fill.position.copy(cam.position).add(new THREE.Vector3(0, 3, 0)); fill.target.position.copy(cam.position).addScaledVector(f, 10); fill.target.updateMatrixWorld(); }
      // the city's hum grows fuller as more of it is lit
      const total = U.uLit.value.reduce((a, b) => a + b, 0) / DISTRICTS.length; if (Math.abs(total - humK) > 0.05) { humK = total; snd.hum(0.25 + 0.75 * total * Math.max(0.3, U.uLampK.value)); }
    },
    snd,
  };
  const swayers = [], userShade = [];
  const shade0 = city.setCloudShade; city.setCloudShade = (i, x, z, r, k) => { userShade[i] = k > 0; return shade0(i, x, z, r, k); };
  if (o.colour) city.setColour(o.colour);
  return city;
}
