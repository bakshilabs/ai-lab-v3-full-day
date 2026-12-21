// The place of the finale (levels/6-finale/BRIEF.md): the plaza in front of the Main Stage at 21:30, built from the shared ground (../../ground/).
// The camera stands among the friends at a child's eye height, looking north at the stage and a little upwards, so that the lower half of the picture is
// people and the upper half is stage and sky. What this file adds is the level's own furniture: where each person stands, how each looks from the
// record, the drones' path for the child's emblem, the pool of light for the jobs and the two people who do them, and the folding chair.
import { THREE } from '../../../level-kit/stage.js';
import { buildGround } from '../../ground/ground.js';
import { tipBot } from '../../ground/tipbot.js';
import { named, person, dog } from '../../ground/folk.js';
import { crowdPlan, buildCrowd } from '../../ground/crowd.js';
import { M, G, box, slab, cyl, ball, group, T } from '../../ground/mats.js';
import { cellX, cellZ, A, EMBLEM_COLOUR, BEYOND } from '../../ground/layout.js';
import { EMBLEM } from '../../ground/signs.js';

// ---- the camera: a child's eye height in the plaza, looking north and a little upwards --------------------------------------------------------------
export const VFOV = 50, BASE_W = 1280, BASE_H = 530;          // the picture is 1280 by 530 above Florence's band at 1280 by 720
export const EYE = [0, 1.35, -6.0], TILT = 20;               // degrees upwards
const HX = Math.tan(VFOV * Math.PI / 360) * (BASE_W / BASE_H);
export const spot = (d, sx) => [EYE[0] + ((sx - BASE_W / 2) / (BASE_W / 2)) * HX * d, EYE[2] - d];   // d units ahead (north) at screen x sx
export const toEye = (x, z) => Math.atan2(EYE[0] - x, EYE[2] - z);
// a camera looking north turned by yaw (degrees, positive to the left) and tilted up by tilt degrees
export const camAt = (tilt = TILT, yaw = 0) => { const a = yaw * Math.PI / 180, t = tilt * Math.PI / 180; return { eye: [...EYE], at: [EYE[0] - Math.sin(a) * 10, EYE[1] + Math.tan(t) * 10, EYE[2] - Math.cos(a) * 10], fov: VFOV }; };

// where the people of the hour stand, as depth ahead and screen x; each is turned half towards the camera and half towards the stage
export const AT = { marlo: [3.7, 150], pia: [3.5, 335], tariq: [3.05, 500], wren: [3.2, 668], ines: [3.15, 868], tip: [2.8, 1112], crumbs: [3.35, 586] };
// the jobs (step 6): three people in a pool of stage light at the left; Pia and Tariq step back to make room
export const JOBS = { marlo: [3.3, 150], checker: [3.35, 372], designer: [3.45, 592] };
export const BACK = { pia: [5.6, 430], tariq: [4.9, 790] };
// the emblem in the sky over the stage roof: its middle, its size, and the twelve drones' places along its outline
// PROUD-PLAN item 2: the emblem hangs in front of the stage's roof (the roof reaches z -15.9), large, so that nothing stands in front of it
export const SKY = { c: [0, 10.45, -15.0], size: 10.2 };
// the camera of the light show (PROUD-PLAN item 2): it sinks a little and steps back to a child's crouch so that the friends' faces are along the bottom
// third and the sky with the emblem fills the rest; it tilts up 27.5 degrees
export const SHOW_EYE = [0, 0.9, -3.5], SHOW_TILT = 27.5, SHOW_FOV = 55;
// the last picture (PROUD-PLAN item 3): level, from behind the friends at shoulder height, looking north-north-east past the right side of the stage to
// the sky over the hedge. yaw is degrees to the right of north; shift moves the picture's frame up by that part of its height (a lens shift), so the
// camera stays level, its upright lines stay upright, and the sky fills the upper part. The odd light hangs in the clear sky to the right of the Lookout,
// and Crumbs stands on the plaza in front, side on, looking at it.
export const END = { eye: [2.4, 1.35, -2.6], yaw: 18, shift: 0.22, odd: [92.0, 50.0, -83.3], crumbs: [5.6, -1.3], fov: 50, crumbsTurn: 75 };
export const endCam = () => { const a = END.yaw * Math.PI / 180; return { eye: [...END.eye], at: [END.eye[0] + Math.sin(a) * 10, END.eye[1], END.eye[2] - Math.cos(a) * 10], fov: END.fov }; };
// a spot d units ahead of the end camera and side units to its right
export const endSpot = (d, side) => { const a = END.yaw * Math.PI / 180; return [END.eye[0] + Math.sin(a) * d + Math.cos(a) * side, END.eye[2] - Math.cos(a) * d + Math.sin(a) * side]; };
export const showCam = () => { const t = SHOW_TILT * Math.PI / 180; return { eye: [...SHOW_EYE], at: [SHOW_EYE[0], SHOW_EYE[1] + Math.tan(t) * 10, SHOW_EYE[2] - 10], fov: SHOW_FOV }; };

// (round 4) the kite as the drones draw it: the flags' own diamond (its corners unchanged) and cross, drawn as one line without lifting, and under it one
// tail in a gentle curve with two small bows. The flags' drawing is made of separate filled shapes, which one line of light joined into a knot.
const SKY_PATH = { kite: 'M20 38L50 2L80 38L50 72L20 38L80 38L50 2L50 72Q57 76 53 81l4 -3l0 6l-4 -3l-4 -3l0 6l4 -3Q46 87 49 93l4 -3l0 6l-4 -3l-4 -3l0 6l4 -3Q51 96 50 99' };
// samples the emblem's outline into n points spaced evenly along it, in the plane facing the camera (x across, y up), using the browser's own path maths
export function emblemPath(name, n = 120) { const svgNS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(svgNS, 'svg'), p = document.createElementNS(svgNS, 'path');
  p.setAttribute('d', SKY_PATH[name] || EMBLEM[name] || EMBLEM.kite); svg.append(p); svg.style.cssText = 'position:absolute;width:0;height:0;visibility:hidden'; document.body.append(svg);
  const L = p.getTotalLength(), pts = []; for (let i = 0; i < n; i++) { const q = p.getPointAtLength(L * i / (n - 1)); pts.push([(q.x - 50) / 100 * SKY.size, (50 - q.y) / 100 * SKY.size]); } svg.remove(); return pts; }

// ---- building the place -------------------------------------------------------------------------------------------------------------------------------
export function buildPlace(s, o = {}) {
  const emblem = o.emblem || 'kite', look = o.look || {};
  const ground = buildGround(s, { hour: 21.5, emblem }), R = ground.root;
  ground.stage.open(1); ground.stage.beams(1); ground.lookout.clock('21:30');
  const people = {}, moving = [];
  const put = (p, [d, sx], turn = 0) => { const [x, z] = spot(d, sx); p.at(x, p.root.position.y, z); p.face(toEye(x, z) + turn); return p; };
  // the people of the hour, round the child
  people.marlo = put(named(R, 'marlo'), AT.marlo, -0.35);
  people.pia = put(named(R, 'pia'), AT.pia, -0.25);
  people.tariq = put(named(R, 'tariq'), AT.tariq, -0.15);
  people.wren = put(named(R, 'wren'), AT.wren, 0.12);
  people.bo = named(R, 'bo'); { const [x, z] = spot(...AT.wren); people.bo.at(x, 1.22, z + 0.02); people.bo.face(toEye(x, z) + 0.12); }
  // Ines on a folding chair: a blue seat on a grey frame
  const chair = group(R); { const [x, z] = spot(...AT.ines); chair.position.set(x, 0, z); chair.rotation.y = toEye(x, z) + 0.3; slab(chair, 0, 0.46, 0, 0.66, 0.07, 0.58, M('#2f5fb8')); slab(chair, 0, 0.53, -0.28, 0.66, 0.6, 0.06, M('#2f5fb8'));
    for (const sx of [-0.3, 0.3]) { const l = box(chair, sx, 0.24, 0, 0.05, 0.62, 0.05, M('#6a7080')); l.rotation.x = 0.35; const l2 = box(chair, sx, 0.24, 0, 0.05, 0.62, 0.05, M('#6a7080')); l2.rotation.x = -0.35; } }
  people.ines = named(R, 'ines'); { const [x, z] = spot(...AT.ines); people.ines.at(x, 0.5, z + 0.05); people.ines.face(toEye(x, z) + 0.3); people.ines.pose('sit'); }
  for (const p of Object.values(people)) moving.push(p);
  // Tip at the right front with its rule board, and Crumbs at the front
  const tip = tipBot(R, { emblem, jars: { music: 3, games: 2, food: 2, sport: 2, making: 2 } }); put(tip, AT.tip, -0.55); moving.push(tip);
  // Crumbs sits at the front edge of the Main Stage, in the gap between Tariq and Wren: anything on the plaza nearer than the stage is below the picture
  const crumbs = dog(R); { const [x, z] = spot(EYE[2] - (cellZ(1) - 0.6 + 3.2), 586); crumbs.at(x, 1.3, z); crumbs.face(toEye(x, z) + 0.2); } moving.push(crumbs);
  // how each person looks follows the record (the brief's "The camera"): Ines rubs a foot after a walk that ended on a bench; Wren holds a pot she made;
  // Bo wears a climbing helmet if he found the Climbing Wall, and holds his game token if he did not; Luna Loop sings at the front or at the side
  if (look.inesBench) { people.ines.rub(1e6); people.ines.feel('smile'); } else people.ines.feel('grin');
  if (look.wrenPot) { const pot = group(null); cyl(pot, 0, -0.16, 0.12, 0.13, 0.09, 0.22, M('#c8743f'), 14); cyl(pot, 0, -0.04, 0.12, 0.15, 0.13, 0.04, M('#b0602f'), 14); people.wren.pot = people.wren.hold(pot, 'R'); people.wren.pose('hold'); }
  if (look.boHelmet) { if (people.bo.token) people.bo.token.visible = false; const h = group(people.bo.head, 0, 0.6, -0.02); const shell = ball(h, 0, 0, 0, 0.36, M('#4fae3e'), 16); shell.scale.set(1, 0.55, 0.95); box(h, 0, -0.13, 0.27, 0.5, 0.04, 0.1, M('#3a8a30')); for (const s2 of [-1, 1]) box(h, s2 * 0.31, -0.3, 0.0, 0.03, 0.3, 0.03, M('#2a2f3c')); people.bo.helmet = h; }
  people.bo.feel('grin'); people.wren.feel('grin'); people.tariq.feel('grin'); people.pia.feel('smile'); people.marlo.feel('smile');
  // the Brass Badgers and Luna Loop play together on the stage, smaller
  const stageY = 1.3, sz = cellZ(1) - 0.6; people.badgers = [];
  for (let i = 0; i < 4; i++) { const b = named(R, `badger${i + 1}`); b.at(-4.6 + i * 1.5, stageY, sz - 0.2); b.face(0); b.clap(1e6); people.badgers.push(b); moving.push(b); }
  people.luna = named(R, 'luna'); if (look.lunaFront) { people.luna.at(0.9, stageY, sz + 2.2); people.luna.pose('up'); } else { people.luna.at(5.6, stageY, sz + 0.6); people.luna.pose('up'); } people.luna.face(0); moving.push(people.luna);
  // the crowd on the plaza, in rows facing the stage, kept clear of the friends and the camera
  const crowd = buildCrowd(R, crowdPlan(110, { groups: [{ at: [0, cellZ(3) + 0.8], face: [0, cellZ(1)], count: 70, rows: 5, gap: 0.7 }], skip: ['tentSpur'] }), { THREE, scale: 1, band: '#3fe0d0', clear: [EYE[0], EYE[2] - 2.6, 7.2] }); moving.push(crowd);
  // the two people of the jobs, waiting a little behind at the left until step 6
  const checker = person(R, { name: 'a fact-checker', k: 0.98, skin: '#b07a52', hair: '#1a1a22', style: 'long', shirt: '#14a3a0', legs: '#33384a', shoes: '#2a2a33', glasses: true, lash: true });
  { const nb = group(null); box(nb, 0, -0.08, 0.12, 0.32, 0.42, 0.06, M('#c43a2a')); box(nb, 0.02, -0.08, 0.155, 0.26, 0.38, 0.01, M('#fbf6ec')); nb.rotation.x = -0.5; checker.hold(nb, 'L');
    const lens = group(null); cyl(lens, 0, -0.08, 0.1, 0.03, 0.03, 0.26, M('#6b4a2a'), 8); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.025, 8, 24), M('#2a2f3c')); ring.position.set(0, 0.12, 0.1); lens.add(ring); const glass = new THREE.Mesh(new THREE.CircleGeometry(0.12, 24), new THREE.MeshBasicMaterial({ color: '#cfeff6', transparent: true, opacity: 0.55 })); glass.position.set(0, 0.12, 0.1); lens.add(glass); checker.hold(lens, 'R'); }
  const designer = person(R, { name: 'an app designer', k: 1.03, skin: '#f2cba4', hair: '#8a5a2e', style: 'short', shirt: '#7b52c9', legs: '#2b3a55', shoes: '#3a2a20', beard: '#8a5a2e' });
  { const tab = group(null); box(tab, 0, -0.06, 0.16, 0.5, 0.36, 0.04, M('#262a3a')); const tex = T((x, w, h) => { x.fillStyle = '#1d2840'; x.fillRect(0, 0, w, h); ['#f0705a', '#14a3a0', '#7b52c9', '#4fae3e'].forEach((c, i) => { x.fillStyle = c; x.fillRect(8 + i * 30, 22, 24, 30); x.fillStyle = '#fbf6ec'; x.fillRect(8 + i * 30, 56, 24, 5); }); }, 128, 80);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.3), new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.3, 1.3, 1.3) })); scr.position.set(0, -0.06, 0.185); tab.add(scr); tab.rotation.x = -0.6; designer.hold(tab, 'L'); designer.pose('holdBoth'); }
  for (const [p, sp] of [[checker, [7.5, 300]], [designer, [7.8, 520]]]) { const [x, z] = spot(...sp); p.at(x, 0, z); p.face(toEye(x, z)); p.root.visible = false; moving.push(p); }
  people.checker = checker; people.designer = designer;
  // the pool of stage light at the left, for the jobs: a soft spot from the stage's truss and a warm disc on the plaza
  const pool = new THREE.SpotLight('#ffe8d0', 0, 30, 0.42, 0.6, 1.2); { const [x, z] = spot(3.4, 370); pool.position.set(x + 1.5, 9, z - 5); pool.target.position.set(x, 0, z); R.add(pool, pool.target); }
  const disc = new THREE.Mesh(new THREE.CircleGeometry(3.4, 48), new THREE.MeshBasicMaterial({ color: '#fff1d8', transparent: true, opacity: 0, depthWrite: false })); disc.rotation.x = -Math.PI / 2; { const [x, z] = spot(3.4, 370); disc.position.set(x, 0.02, z); } R.add(disc);
  const setPool = (k) => { pool.intensity = 160 * k; disc.material.opacity = 0.45 * k; };
  // the odd light to the north, a little larger so that it can be seen, hidden until the end
  ground.beyond.oddLight.scale.setScalar(2.2);
  return { ground, R, people, tip, crumbs, crowd, moving, setPool, emblem, stageZ: sz };
}

// ---- the drones draw the emblem: rise, unspool along the outline, hang and turn; break up and fly to the Sky Tower -------------------------------------
export function droneShow(ground, R, emblem) {
  const pts = emblemPath(emblem, 160), colour = '#' + new THREE.Color(EMBLEM_COLOUR[emblem] || '#7b52c9').getHexString();
  const at = (u) => { const f = Math.max(0, Math.min(1, u)) * (pts.length - 1), i = Math.floor(f), k = f - i, a = pts[i], b = pts[Math.min(pts.length - 1, i + 1)]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; };
  // the light trail the drones leave: a soft glowing tube along the outline, drawn as they go
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0))), RS = 8, TS = 220;
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, TS, 0.11, RS, false), new THREE.MeshBasicMaterial({ color: new THREE.Color(colour).lerp(new THREE.Color('#ffffff'), 0.35).multiplyScalar(1.6), transparent: true, opacity: 0.95 }));
  const sky = group(R, SKY.c[0], SKY.c[1], SKY.c[2]); sky.add(tube); tube.geometry.setDrawRange(0, 0);
  const halo = new THREE.Mesh(new THREE.TubeGeometry(curve, TS, 0.32, RS, false), new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity: 0.22, depthWrite: false })); sky.add(halo); halo.geometry.setDrawRange(0, 0);
  const total = TS * RS * 6;
  const st = { phase: 'rack', t0: 0, u: 0, spin: 0, away: 0, alpha: 1 };
  const worldOf = (lx, ly) => { const v = new THREE.Vector3(lx, ly, 0); sky.updateMatrixWorld(); return sky.localToWorld(v); };
  const rest = (i) => ground.drones.list[i].rest;
  const tower = [BEYOND.skyTower.at[0], 30, BEYOND.skyTower.at[1]];
  ground.drones.shape = (i, t) => {
    if (st.phase === 'rack') return rest(i);
    const off = (1 - i / 11);   // the leading drone first; at the end the twelve are spread evenly along the outline
    const [lx, ly] = at(st.u * off), w = worldOf(lx, ly);
    if (st.phase === 'rise') { const k = Math.min(1, st.rise); const start = worldOf(...at(0)), r = rest(i); return [r[0] + (start.x - r[0]) * k + Math.sin(i) * 0.6 * (1 - k), r[1] + (start.y - r[1]) * k, r[2] + (start.z - r[2]) * k]; }
    if (st.phase === 'away') { const k = Math.min(1, st.away * (0.8 + i * 0.03)), e = k * k * (3 - 2 * k); return [w.x + (tower[0] - w.x) * e + Math.sin(t + i) * 0.3, w.y + (tower[1] - w.y) * e + Math.sin(e * 3.1) * 3, w.z + (tower[2] - w.z) * e]; }
    return [w.x, w.y + Math.sin(t * 2 + i) * 0.05, w.z]; };
  const me = { st, sky, tube, halo, colour,
    // phase times in seconds: rise 2.6, draw 5.4 (8 in all, as the brief says)
    tick(dt) { if (st.phase === 'rise') { st.rise += dt / 2.6; if (st.rise >= 1) { st.phase = 'draw'; st.u = 0; } }
      else if (st.phase === 'draw') { st.u = st.hold != null ? st.hold : Math.min(1, st.u + dt / 5.4); if (st.u >= 1) st.phase = 'hang'; }
      // (PROUD-PLAN round 2 item 2) the flight home takes six seconds; the trail fades to nothing within one second and is then hidden
      else if (st.phase === 'away') { st.away += dt / 6; st.alpha = Math.max(0, 1 - st.away * 6); }
      if (st.phase === 'hang' || st.phase === 'draw' || st.phase === 'away') st.spin += dt;
      sky.rotation.y = st.phase === 'hang' || st.phase === 'away' ? Math.sin(st.spin * 0.35) * 0.32 : 0;
      const n = Math.floor((st.phase === 'draw' ? st.u : st.phase === 'rise' || st.phase === 'rack' ? 0 : 1) * TS) * RS * 6; tube.geometry.setDrawRange(0, n); halo.geometry.setDrawRange(0, n);
      tube.material.opacity = 0.95 * st.alpha; halo.material.opacity = 0.22 * st.alpha; tube.visible = halo.visible = st.alpha > 0; },
    go() { st.phase = 'rise'; st.rise = 0; ground.drones.fly(1); },
    hang() { st.phase = 'hang'; st.u = 1; st.rise = 1; ground.drones.fly(1); ground.drones.k = 1; },
    away() { st.phase = 'away'; st.away = 0; },
    // after the show the emblem drifts back up to hang high over the stage, where the later steps' lower camera sees it whole (PROUD-PLAN item 2)
    late(k = 1) { const L = [0, 14.6, -24.0], f = 0.85 * 7.6 / SKY.size; /* (round 2 item 3) 0.85 of its size, further back and higher: its top 31 and its bottom 172 pixels down */ sky.position.set(SKY.c[0] + (L[0] - SKY.c[0]) * k, SKY.c[1] + (L[1] - SKY.c[1]) * k, SKY.c[2] + (L[2] - SKY.c[2]) * k); sky.scale.setScalar(1 + (f - 1) * k); },
    total };
  return me; }
