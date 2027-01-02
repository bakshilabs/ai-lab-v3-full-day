// The place of the closing, "Lights on the water" (BRIEF.md "Place, time and light" and "The camera"): the terrace of the control tower's
// balcony at 21:00, with the whole port lit below. Everything that is a box, a ship, a crane, an agent, a person, the tube, the mast or a sound
// is the shared port's (../../port/); this file places them, lights the night and moves the few things that move in this level: the canister
// lights along the tube, Kittiwake leaving on the tide, Beacon's three flashes, and the two blue lamps across the river at the very end.
// The camera has three places (VIEWS): the balcony over the port (every step up to the photograph and the end), the view down over the south
// rail to Beacon's mast at the harbour (the last thing to do), and the view west over the river at the end (QUESTIONS.md, "The closing").
import { THREE, mat, box, cyl, ball, group } from '../../port/mats.js';
import { portScene, portCamera, buildPort } from '../../port/port.js';
import { PLACES, CRANE_PLACES, BERTHS, QUAY_EDGE, SHIPS, tideY } from '../../port/layout.js';
import { agent } from '../../port/agents.js';
import { person, cat, gull, seal, mug } from '../../port/folk.js';
import { container, ship, carrier, hospitalBoat } from '../../port/boxes.js';
import { canister } from '../../port/tube.js';
import { view, cam } from '../../../level-kit/stage.js';
import { reduced } from '../../../engage/base.js';

export const HOUR = 21.0;
const FL = 22.4;   // the terrace's floor
// the three places of the camera (?cam=ex,ey,ez,ax,ay,az,fov tries another for the first, for checking only)
export const VIEWS = {
  main: { eye: [-35.0, 24.75, 16.0], at: [-2, 9.4, 11.6], fov: 50 },
  // the end is seen from the water off the river mouth (PROUD-PLAN round 2 item 3; ?lampcam= and ?endcam= try others, for checking only). The plan's
  // view of the lamp from the water (eye -14, 3, 66, at -14, 9, 18, fov 50) passed at ?at=lamp but not in the real play, where the photograph's
  // canister stands yellow in its sky beside the ring, so the lamp keeps its old view (NOTES.md, "Round 2 carried out", item 3)
  lamp: { eye: [-36.5, 25.6, 19.6], at: [-31, 0, 35], fov: 75 },
  end: { eye: [-42, 3, 58], at: [-66, 2.5, -7.8], fov: 30 },
};
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ez = (k) => { k = clamp(k); return k * k * (3 - 2 * k); };

export function makeWorld({ flag = 'stripes', flagColour = '#ec6a52', cam: camOver = null } = {}) {
  const s = portScene(HOUR, { half: 60, centre: [-12, 0, 8] });
  const V0 = camOver || VIEWS.main;
  portCamera(s, { eye: [...V0.eye], at: [...V0.at], fov: V0.fov, near: 0.05, far: 3000 });
  const port = buildPort(s, { hour: HOUR, flag, near: [-12, 8], lorries: 0, cranes: { A: CRANE_PLACES.W2.x, B: CRANE_PLACES.M1.x, C: CRANE_PLACES.E2.x } });
  port.board.set([]); port.setNight(1); port.room.light.intensity = 3;
  // PROUD-PLAN item 3: the string of pennants is small and hangs by the mast (no pennant taller than 90 pixels), shrunk towards the mast end of the string
  { const pen = port.tower.children.find((o) => o.name === 'pennants'); if (pen) { const k = 0.4, a = new THREE.Vector3(6.15, 22 + 5.0, 5.0); pen.scale.setScalar(k); pen.position.copy(a.multiplyScalar(1 - k)); } }
  const cast = [], extra = [];
  const faceTo = (o, x, z, add = 0) => { o.rotation.y = Math.atan2(x - o.position.x, z - o.position.z) + add; return o; };
  // places relative to the balcony camera: right of its line of sight by r, forward by f (the people stay framed when the camera is tried elsewhere)
  const E = VIEWS.main.eye, F = new THREE.Vector2(VIEWS.main.at[0] - E[0], VIEWS.main.at[2] - E[2]).normalize(), RT = new THREE.Vector2(-F.y, F.x);
  const rel = (r, f, y = FL) => [E[0] + RT.x * r + F.x * f, y, E[2] + RT.y * r + F.y * f];

  // ---- the terrace: Marla leaning on the rail with her mug, Finn in a blanket on a low crate beside her, Anchor asleep on a coil of rope ---------
  const marla = person(s.g, 'marla', { at: rel(-1.3, 2.2), pose: 'lean', mood: 'smile' }); faceTo(marla, E[0], E[2], 0.75); const mg = mug(null); marla.hold(mg, 'R', [0, -0.12, 0.08]); cast.push(marla);
  // PROUD-PLAN item 3: Marla stands upright with her forearms on the rail; nothing of the leaning pose tilts her body or her legs
  { const J = marla.joints; J.torso.rotation.z = 0; J.hips.rotation.z = 0; for (const leg of [J.legL, J.legR]) { leg.hip.rotation.set(0, 0, 0); leg.knee.rotation.set(0, 0, 0); } J.armL.sh.rotation.set(-0.85, 0, 0.12); J.armL.el.rotation.set(-0.55, 0, 0); }
  // Finn sits on the rail's lower bar; a small wooden crate under him makes the seat readable (port QUESTIONS.md 13)
  const seatAt = rel(-0.45, 2.25); const seat = group(s.g, ...seatAt); box(seat, 0, 0, 0, 0.55, 0.36, 0.42, mat('#9a7048', { tex: 'planks', bump: 0.8, rough: 0.75 })); faceTo(seat, E[0], E[2]);
  const finn = person(s.g, 'finn', { at: [seatAt[0], FL + 0.36, seatAt[2]], pose: 'sit', mood: 'grin' }); faceTo(finn, E[0], E[2], -0.45); cast.push(finn);
  const blanket = group(finn.joints.torso, 0, -0.05, 0); box(blanket, 0, 0, 0, 0.5, 0.62, 0.32, mat('#2c5aa8', { tex: 'straw', bump: 0.4, rough: 0.95 })); box(blanket, 0, 0.45, -0.02, 0.46, 0.16, 0.3, mat('#ec6a52', { tex: 'straw', bump: 0.4, rough: 0.95 }));
  const rope = group(s.g, ...rel(-2.1, 2.75)); for (let i = 0; i < 4; i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.34 - i * 0.04, 0.05, 6, 20), mat('#c9b48a', { tex: 'rope', rough: 0.9 })); t.rotation.x = -Math.PI / 2; t.position.y = 0.05 + i * 0.07; rope.add(t); }
  const anchor = cat(rope, { at: [0, 0.32, 0], turn: 0.8 }); cast.push(anchor);
  // the small brass tube station on the rail, in the middle, where the canisters arrive; its pipe runs down over the edge to the tube below
  const stAt = rel(0.45, 2.5); const station = group(s.g, ...stAt); faceTo(station, E[0], E[2]);
  const BRASS = mat('#c99a48', { rough: 0.26, metal: 0.92 }); box(station, 0, 0, 0, 0.1, 0.95, 0.1, mat('#3a3f48', { rough: 0.5, metal: 0.4 })); box(station, 0, 0.95, 0, 0.46, 0.32, 0.4, BRASS);
  cyl(station, 0, 1.27, 0, 0.09, 0.22, BRASS); ball(station, 0, 1.5, 0, 0.1, BRASS); cyl(station, 0, -6, -0.22, 0.06, 7.2, BRASS);
  const stLamp = new THREE.MeshStandardMaterial({ color: '#fff2da', emissive: '#ffc887', emissiveIntensity: 0.3, roughness: 0.2 }); const sl = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), stLamp); sl.position.set(0, 1.03, -0.21); station.add(sl);
  // a warm lamp on the glass room's wall lights the faces on the terrace, and a soft fill from the port below
  const wl = new THREE.PointLight('#ffcf9a', 5, 7, 1.6); wl.position.set(-36.1, 25.0, 14.2); s.g.add(wl);
  const fill = new THREE.PointLight('#9fb6ff', 2.2, 9, 1.4); fill.position.set(-32.0, 23.6, 15.0); s.g.add(fill);

  // ---- the ships: Kittiwake at the Middle berth with every lamp lit and steam at her funnel, Sea Otter at the East berth -----------------------
  const PAL = ['coral', 'teal', 'blue', 'green', 'white', 'rust', 'violet'], load = (n, seed) => Array.from({ length: n }, (_, i) => PAL[(i * 3 + seed) % 7]);
  const tide = tideY(HOUR), zOf = (n) => QUAY_EDGE + SHIPS[n].w / 2 + 0.7;
  const kitti = ship(s.g, 'kittiwake', { at: [BERTHS.Middle.x, zOf('kittiwake')], turn: 0, water: tide, boxes: load(8, 2), lights: 1, steam: true }); cast.push(kitti);
  const otter = ship(s.g, 'seaOtter', { at: [BERTHS.East.x, zOf('seaOtter')], turn: 0, water: tide, boxes: load(6, 4), lights: 1 }); cast.push(otter);
  const kStreaks = [port.addStreak(kitti.position.x - 6, QUAY_EDGE + 4, '#ffe0b0', 22, 1.2), port.addStreak(kitti.position.x + 6, QUAY_EDGE + 4, '#ffe0b0', 22, 1.2)].filter(Boolean);
  port.addStreak(BERTHS.East.x, QUAY_EDGE + 4, '#ffe0b0', 18, 1.0); port.addStreak(7.5, 28, '#fff0d0', 30, 2.0);
  // the path out on the tide: back off the berth, then south-west between the lighthouse and Beacon's mast, and away to sea
  const K0 = kitti.position.clone();
  const path = new THREE.CatmullRomCurve3([new THREE.Vector3(K0.x, 0, K0.z), new THREE.Vector3(K0.x - 3, 0, K0.z + 7), new THREE.Vector3(K0.x - 11, 0, K0.z + 17), new THREE.Vector3(K0.x - 24, 0, K0.z + 34), new THREE.Vector3(K0.x - 34, 0, K0.z + 64), new THREE.Vector3(K0.x - 40, 0, K0.z + 110)]);
  let leaveK = 0; function leave(k) { leaveK = clamp(k); const p = path.getPointAt(leaveK), q = path.getPointAt(Math.min(1, leaveK + 0.01)); kitti.position.set(p.x, K0.y, p.z);
    // the bow points +x at turn 0; she swings her bow out to sea as she leaves the berth, and then sails bow first along the path
    let head = Math.atan2(-(q.z - p.z), q.x - p.x); if (head > 0.5) head -= Math.PI * 2; kitti.rotation.y = head * ez(leaveK / 0.2);
    for (const m of kStreaks) m.visible = leaveK < 0.03; }

  // ---- the agents at their posts, small lit figures; Beacon on its mast with its lamp on --------------------------------------------------------
  const beacon = agent(s.g, 'beacon', { at: [port.beaconTop.x, port.beaconTop.y, port.beaconTop.z], flag, mood: 'happy' }); beacon.parts.lamp(1); cast.push(beacon);
  const rumble = agent(s.g, 'rumble', { at: [PLACES.gate.x + 2.2, 0, PLACES.gate.z + 3], flag, turn: Math.PI, mood: 'happy' }); cast.push(rumble);
  const car = carrier(s.g, { at: [PLACES.tallyHut.x + 4, 0, PLACES.tallyHut.z + 5] }); cast.push(car);
  const tally = agent(car, 'tally', { at: [car.seat.x, car.seat.y + 0.6, car.seat.z], flag, mood: 'happy' }); tally.scale.setScalar(1.25); cast.push(tally);
  const lofty = agent(s.g, 'lofty', { at: [CRANE_PLACES.M1.x - 3.2, 0, 12.4], flag, mood: 'happy' }); faceTo(lofty, -10, 6); cast.push(lofty);
  const atlas = agent(s.g, 'atlas', { at: [-34.6, 0, 9.2], flag, turn: Math.PI / 2, mood: 'proud' }); cast.push(atlas);
  for (const a of [rumble, tally, lofty, atlas]) a.lookAt3 && a.lookAt3(...E);
  // a few boxes in pools of light, and the animals of the night
  for (const [x, z, c] of [[-20, 3, 'white'], [-17.2, 3, 'white'], [-14.4, 3, 'teal'], [2, -6, 'coral'], [4.8, -6, 'blue'], [12, -12, 'green'], [15, -12, 'rust']]) cast.push(container(s.g, { colour: c, at: [x, 0.02, z], turn: Math.PI / 2, lite: true }));
  cast.push(hospitalBoat(s.g, { at: [-46.5, 2.6], turn: Math.PI, water: tide }));
  cast.push(seal(s.g, { at: [-16, tide, 22.5] })); cast.push(gull(s.g, { at: [-12, 15, 8], fly: true }));
  // canisters with their lights sliding along the tube, all the time
  const cans = [0.06, 0.31, 0.56, 0.81].map((f) => { const c = canister(s.g); return { c, f }; });
  const route = port.tube.routes.main;

  // ---- Beacon's lamp: three flashes in the colour of the child's flag ------------------------------------------------------------------------
  let lampM = null, lampL = null; beacon.traverse((o) => { if (o.isMesh && o.material && o.material.emissive && o.material.emissive.getHexString() === 'bfeaff') lampM = o.material; if (o.isPointLight) lampL = o; });
  const WHITE_C = new THREE.Color('#f2fbff'), WHITE_E = new THREE.Color('#bfeaff'), FLAG_C = new THREE.Color(flagColour);
  let flashT = -9; const flash = () => { flashT = performance.now() / 1000; };
  const lampWorld = () => { const v = new THREE.Vector3(); if (lampM) beacon.traverse((o) => { if (o.isMesh && o.material === lampM) o.getWorldPosition(v); }); else beacon.getWorldPosition(v); return v; };
  function lampTick(now) { const t = now - flashT; let k = 0; if (t >= 0 && t < 2.4) { const ph = (t % 0.8) / 0.8; k = ph < 0.45 ? Math.sin(ph / 0.45 * Math.PI) : 0; }
    if (lampM) { lampM.color.copy(WHITE_C).lerp(FLAG_C, k); lampM.emissive.copy(WHITE_E).lerp(FLAG_C, k); lampM.emissiveIntensity = 3.8 + 5 * k; }
    if (lampL) { lampL.color.set('#cdeeff').lerp(FLAG_C, k); lampL.intensity = 6 + 30 * k; } }
  // SP-5 (docs/redesign/engagement/BUILD-PLAN.md): Beacon's light follows the pointer over the sea, as a soft cone of light and a pool on the water, and each ship it crosses lights her own lamps once
  const coneG = new THREE.CylinderGeometry(0.06, 1, 1, 24, 1, true); coneG.translate(0, -0.5, 0); coneG.rotateX(-Math.PI / 2);
  const glowM = (o, side) => new THREE.MeshBasicMaterial({ color: '#dff0ff', transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side });
  const sweepG = group(s.g, 0, 0, 0), sweepCone = new THREE.Mesh(coneG, glowM(0, THREE.DoubleSide)), sweepPool = new THREE.Mesh(new THREE.CircleGeometry(2.6, 32), glowM(0, THREE.FrontSide)); sweepPool.rotation.x = -Math.PI / 2; for (const m of [sweepCone, sweepPool]) { m.renderOrder = 5; m.frustumCulled = false; m.raycast = () => {}; } sweepG.add(sweepCone, sweepPool); sweepG.visible = false;
  const sweep = { to: null, at: null, k: 0 }, SHIPS2 = [kitti, otter].map((g) => ({ g, half: SHIPS[g === kitti ? 'kittiwake' : 'seaOtter'].l / 2, lit: 0, glow: null }));
  // a ship's own lamp: a warm white round of light above the end of her that is inside the picture; it flares once and then stays lit, small
  const lampOn = (S) => { const e = [-0.72, 0.72].map((q) => new THREE.Vector3(q * S.half, 4.5, 0)), q = e.map((v) => toView(S.g.localToWorld(v.clone()))), i = q[0][0] > q[1][0] ? 0 : 1; const g = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowDot(), color: '#fff3e0', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false })); g.position.copy(e[i]); g.renderOrder = 6; g.raycast = () => {}; S.g.add(g); S.glow = g; };
  let dot = null; function glowDot() { if (dot) return dot; const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, '#fff'); gr.addColorStop(0.3, '#fff'); gr.addColorStop(0.42, 'rgba(255,255,255,.45)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); dot = new THREE.CanvasTexture(c); return dot; }
  const sweepTo = (p) => { sweep.to = p ? new THREE.Vector3(p[0], tide + 0.15, p[2]) : null; if (p && !sweep.at) sweep.at = sweep.to.clone(); };
  extra.push((t, dt) => { sweep.k += ((sweep.to ? 1 : 0) - sweep.k) * (reduced() ? 1 : Math.min(1, dt * 6)); if (sweep.to) sweep.at.lerp(sweep.to, reduced() ? 1 : Math.min(1, dt * 9)); sweepG.visible = sweep.k > 0.02;
    if (sweepG.visible) { const L = lampWorld(), d = sweep.at.clone().sub(L); sweepCone.position.copy(L); sweepCone.scale.set(2.4, 2.4, d.length()); sweepCone.lookAt(sweep.at); sweepPool.position.copy(sweep.at); sweepCone.material.opacity = 0.16 * sweep.k; sweepPool.material.opacity = 0.34 * sweep.k; }
    for (const S of SHIPS2) if (S.lit > 0) { S.lit = Math.max(0, S.lit - dt / 1.2); const k = Math.sin(Math.min(1, S.lit) * Math.PI); S.g.setLights(1 + 2.2 * k); S.glow.scale.setScalar(2.2 + 5 * (reduced() ? 0 : k)); } });
  // which ships the light is on now: the ship's line from stern to bow comes within 46 pixels of the pool, or the pool lies on her
  const shipsIn = () => { if (!sweep.at || sweep.k < 0.3) return []; const [px, py] = toView(sweep.at); return [0, 1].filter((i) => { const S = SHIPS2[i], e = [-1, 1].map((q) => toView(S.g.localToWorld(new THREE.Vector3(q * S.half, 1.5, 0)))), dx = e[1][0] - e[0][0], dy = e[1][1] - e[0][1], k = clamp(((px - e[0][0]) * dx + (py - e[0][1]) * dy) / (dx * dx + dy * dy || 1)); return Math.hypot(e[0][0] + dx * k - px, e[0][1] + dy * k - py) < 46; }); };
  const shipAnswers = (i) => { if (!SHIPS2[i].glow) lampOn(SHIPS2[i]); SHIPS2[i].lit = 1; };
  // the lighthouse answers: its beam sweeps round once, quickly
  let spinT = -9; const answerLight = () => { spinT = performance.now() / 1000; }, lightToSea = () => { port.lighthouse.userData.hold = -Math.PI / 2; };   // in the last picture its beam stands out to sea, away from the hospital

  // ---- the two blue lamps across the river: one on a roof beside the hospital, one far inland ------------------------------------------------
  const blue = [[-62, 5.4, -12, 1.0], [-150, 30, -40, 3.4]].map(([x, y, z, sc]) => { const g = group(s.g, x, y, z); g.scale.setScalar(sc);
    if (sc < 2) { box(g, 0, -5.4, 0, 3.6, 5.4, 3.6, mat("#d9dde3", { tex: "plaster", bump: 0.3, rough: 0.7 })); }
    cyl(g, 0, -0.05, 0, 0.32, 0.12, mat('#2a3040', { rough: 0.5 }));
    const lm = new THREE.MeshStandardMaterial({ color: '#7fb6ff', emissive: '#2f7bff', emissiveIntensity: 0, roughness: 0.2, transparent: true, opacity: 0.95 }); ball(g, 0, 0.3, 0, 0.26, lm);
    const bm = new THREE.MeshBasicMaterial({ color: '#5aa0ff', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    const sw = group(g, 0, 0.3, 0); for (const sd of [0, Math.PI]) { const cone = new THREE.Mesh(new THREE.ConeGeometry(0.9, 9, 16, 1, true), bm); cone.geometry.translate(0, -4.5, 0); cone.rotation.z = Math.PI / 2; cone.rotation.y = sd; sw.add(cone); }
    const pl = new THREE.PointLight('#4f8fff', 0, 14 * sc, 1.6); pl.position.set(0, 0.5, 0); g.add(pl);
    const halo = port.addHalo ? port.addHalo(g, 0, 0.3, 0, 2.2, '#6fa8ff') : null; if (halo) halo.visible = false;
    return { g, lm, bm, sw, pl, halo, on: 0 }; });
  const blueOn = (i, k) => { const b = blue[i]; b.on = k; };

  // ---- every frame ----------------------------------------------------------------------------------------------------------------------------
  s.tick = (t, dt) => { port.tick(t, dt); for (const o of cast) o.tick && o.tick(t, dt); for (const f of extra) f(t, dt); if (s.sky) s.sky.tick(t, cam.position);
    for (const x of cans) { x.f = (((x.f + dt * 0.022) % 1) + 1) % 1; /* on a very slow start the first step of time can be below nought */ x.c.position.copy(route.getPointAt(x.f)); }
    const now = performance.now() / 1000; lampTick(now);
    const sp = now - spinT; port.lighthouse.userData.spin = (port.lighthouse.userData.spin || 0) + (sp >= 0 && sp < 2 ? dt * 3.2 * Math.sin(sp / 2 * Math.PI) : 0);
    for (const b of blue) { b.sw.rotation.y = t * 2.6; b.lm.emissiveIntensity = 4 * b.on; b.bm.opacity = 0.32 * b.on; b.pl.intensity = 24 * b.on; if (b.halo) b.halo.visible = b.on > 0.05; } };

  // ---- screen helpers ----------------------------------------------------------------------------------------------------------------------
  const v3 = new THREE.Vector3(), box3 = new THREE.Box3();
  const toView = (p) => { v3.set(p[0] ?? p.x, p[1] ?? p.y, p[2] ?? p.z).project(cam); return [(v3.x + 1) / 2 * view.clientWidth, (1 - v3.y) / 2 * view.clientHeight, v3.z < 1]; };
  const rectOf = (o) => { box3.setFromObject(o); const xs = [], ys = []; for (const x of [box3.min.x, box3.max.x]) for (const y of [box3.min.y, box3.max.y]) for (const z of [box3.min.z, box3.max.z]) { const [a, b] = toView([x, y, z]); xs.push(a); ys.push(b); } return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; };
  const headOf = (o) => { box3.setFromObject(o); const c = new THREE.Vector3(); box3.getCenter(c); return toView([c.x, box3.max.y, c.z]); };
  const stationTop = () => { const v = new THREE.Vector3(); station.localToWorld(v.set(0, 1.25, 0)); return toView(v); };
  return { s, port, cast, extra, marla, finn, anchor, beacon, kitti, otter, station, mg, leave, flash, answerLight, lightToSea, sweepTo, shipsIn, shipAnswers, ships: SHIPS2.length, lampWorld, blue, blueOn, toView, rectOf, headOf, stationTop, faceTo, E, get leaveK() { return leaveK; } };
}
