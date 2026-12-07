// A copy of docs/redesign/concepts/city-streets/journey/journey.js for the opening of Sky Routes. Only the four numbers of TIMES and the paths of the imports differ,
// because the brief asks for a twelve-second journey and the engine's times cannot be set from a route file.
// The journey that opens a game: the world map, one press to set off, and a short ride from the town that was finished to the town that comes next.
// This file is the engine and knows nothing about any one town. A route file (for this game, eco-to-streets.js) gives it the start town, the destination town,
// the way the vehicle takes, the scenery, the two looks and the last view. A later game adds a route file of its own and changes nothing here.
// There is no score, no timer, no way to fail and nothing to read from or write to any record. EVERY WORD THAT A ROUTE GIVES IS A PLACEHOLDER.
//
//   const J = makeJourney({ from, to, done, modelled, clear, looks, sunDir, map, stop, path, turn, end, place, label, words })
//     from, to   the ids of the start town and the destination town, as in world.js
//     done       the ids of the finished towns (drawn in full colour on the map)
//     looks      { from, to }: each is { sky: [top, middle, horizon], haze, sunColour, sunPower, lightPower }. mapHaze is the haze from the height of the map
//     map        the first view: { at: [x, y, z], dist, el (degrees above the ground), fov }. North is at the top
//     stop       [x, z]: where the family stands and waits
//     path       the way of the vehicle as points [x, z]; its first point is where the vehicle waits. turn is the radius of its corners
//     end        the last view: { eye, at, fov, sunAt: [x, z] }
//   J.s is the scene and J.g its group, for the route's own scenery. J.world is the map.
//   J.run({ vehicle, rig, lookAlong, tick })
//     vehicle    { group, seats: [[ahead, up, side] x 3] for the child and the two grown-ups, pose(name) } - pose is called with 'wait', 'ride1', 'ride2', 'ride3' and 'end'
//     rig        the camera of the ride, as moments { u, ang, rad, up, at: [ahead, up, side], fov }: u is the share of the ride, ang the angle round the vehicle in degrees
//                (0 is straight ahead of it, 90 is on its right, 180 is behind it), rad the distance, up the height, and at the place it looks at, all measured from the vehicle
//     lookAlong  (metres along the way, length) => 0 to 1: how far the look has changed from the start town's to the destination's
// The whole scene is worked out from one number, the time T in seconds since the press, so that any moment can be shown again exactly (see window.journey at the end).
import { ui, btn, setPlace, $ } from '../../../../level-kit/shell.js';
import { newScene, setScene, start, plate, cam, drawSky, SPEED, QS, THREE } from '../../../../level-kit/stage.js';
import { B, blk, group, fig, FAMILY, M } from '../../../../level-kit/blocks.js';
import { beep, chime } from '../../../../level-kit/sound.js';
import { buildWorld, TOWNS, town } from '../../../../city-streets/journey/world.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, k) => a + (b - a) * k, mix3 = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k);
const smooth = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const DEG = Math.PI / 180;
export const TIMES = { dive: 3, board: 0.6, ride: 8, settle: 0.4 };                       // seconds at normal speed. Sky Routes: the whole journey takes twelve seconds after the press
const T_BOARD = TIMES.dive, T_RIDE = T_BOARD + TIMES.board, T_STOP = T_RIDE + TIMES.ride, T_END = T_STOP + TIMES.settle;
const TOKEN = 14;                                                                            // how many times larger than life the family stands on the map, like a piece on a board

// the way of the vehicle: straight stretches joined by round corners. at(d) gives the place and the heading d units along it. Heading 0 drives east and PI / 2 drives north
export function makePath(pts, r = 6) { const parts = []; let from = pts[0];
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], c = pts[i + 1], d0 = unit(a, b); let to = b;
    if (c) { const d1 = unit(b, c), th = Math.acos(clamp(d0[0] * d1[0] + d0[1] * d1[1], -1, 1)), t = r * Math.tan(th / 2), side = Math.sign(d0[0] * d1[1] - d0[1] * d1[0]) || 1; to = [b[0] - d0[0] * t, b[1] - d0[1] * t];
      parts.push({ line: [from, to], len: dist(from, to), h: head(d0) }); const cen = [to[0] - d0[1] * side * r, to[1] + d0[0] * side * r]; parts.push({ cen, r, a0: Math.atan2(to[1] - cen[1], to[0] - cen[0]), th: th * side, len: r * th, h0: head(d0), h1: head(d0) - th * side }); from = [b[0] + d1[0] * t, b[1] + d1[1] * t]; }
    else parts.push({ line: [from, to], len: dist(from, to), h: head(d0) }); }
  const length = parts.reduce((n, p) => n + p.len, 0);
  return { length, at(d) { d = clamp(d, 0, length); for (const p of parts) { if (d > p.len && p !== parts[parts.length - 1]) { d -= p.len; continue; } const k = p.len ? clamp(d / p.len) : 0;
      if (p.line) return { x: lerp(p.line[0][0], p.line[1][0], k), z: lerp(p.line[0][1], p.line[1][1], k), h: p.h }; const a = p.a0 + p.th * k; return { x: p.cen[0] + Math.cos(a) * p.r, z: p.cen[1] + Math.sin(a) * p.r, h: lerp(p.h0, p.h1, k) }; } } }; }
const unit = (a, b) => { const d = dist(a, b) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }, dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), head = (d) => Math.atan2(-d[1], d[0]);
// the vehicle pulls away gently, drives at one speed, and slows gently to its stop: the share of the way covered at the share u of the time
const drive = (u, a = 0.16, d = 0.24) => { const v = 1 / (1 - a / 2 - d / 2); return u < a ? 0.5 * v * u * u / a : u < 1 - d ? v * (u - a / 2) : 1 - 0.5 * v * (1 - u) * (1 - u) / d; };
// a smooth line through the moments of the camera
const cr = (a, b, c, d, t) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
function rigAt(rig, u) { let i = 0; while (i < rig.length - 2 && u > rig[i + 1].u) i++; const k = [rig[Math.max(0, i - 1)], rig[i], rig[i + 1], rig[Math.min(rig.length - 1, i + 2)]], t = clamp((u - k[1].u) / (k[2].u - k[1].u)), f = (get) => cr(get(k[0]), get(k[1]), get(k[2]), get(k[3]), t);
  return { ang: f((q) => q.ang), rad: f((q) => q.rad), up: f((q) => q.up), fov: f((q) => q.fov), at: [0, 1, 2].map((n) => f((q) => q.at[n])) }; }

export function makeJourney(cfg) { const W = cfg.words, sunDir = cfg.sunDir || [-40, 70, 52], HALF = 62, A = cfg.looks.from, Z = cfg.looks.to;
  setPlace(cfg.place); $('label').textContent = cfg.label;
  const s = newScene(HALF, { skies: [A.sky, Z.sky, Z.sky], haze: A.haze, sunColour: A.sunColour, sunPower: A.sunPower, lightPower: A.lightPower, sun: sunDir }), g = s.g; Object.assign(s, { still: true, minAspect: 1.7, bloom: 0.45, eye: [0, 100, 100], at: [0, 0, 0], fov: 40 });
  cam.far = 2400;
  const world = buildWorld(g, { done: cfg.done, modelled: cfg.modelled, clear: cfg.clear }), path = makePath(cfg.path, cfg.turn || 6), [sx, sz] = cfg.stop;

  // ---- the look: the sky, the haze and the light, mixed from the start town's to the destination's --------------------------------------------
  const cA = new THREE.Color(A.sunColour), cZ = new THREE.Color(Z.sunColour); let lookNow = -1, hazeNow = -1;
  function setLook(k, haze) { if (Math.abs(k - lookNow) > 0.002) { lookNow = k; s.scene.fog.color.copy(drawSky(k, 0, [A.sky, Z.sky, Z.sky])); s.sun.color.copy(cA).lerp(cZ, k); s.sun.intensity = lerp(A.sunPower, Z.sunPower, k); s.hemi.intensity = lerp(A.lightPower, Z.lightPower, k); s.bloom = lerp(A.bloom ?? 0.45, Z.bloom ?? 0.45, k); }
    if (haze !== hazeNow) { hazeNow = haze; s.scene.fog.density = haze; } }
  // the sun stands in the same part of the sky all the way. Its shadows cover a square round (cx, cz); from the height of the map the square is the whole world
  function setSun(cx, cz, half) { const d = half / HALF, c = s.sun.shadow.camera; s.sun.target.position.set(cx, 0, cz); s.sun.position.set(cx + sunDir[0] * d, sunDir[1] * d, cz + sunDir[2] * d);
    if (c.right !== half) { Object.assign(c, { left: -half, right: half, top: half * 0.75, bottom: -half * 0.75, far: 160 * d }); c.updateProjectionMatrix(); } }

  // ---- the family as they stand and wait: on the map they are a piece on a board, many times larger than life, on a yellow base ---------------
  const piece = group(g, sx, 0, sz), base = blk(piece, 0, 0.1, 3.4, 3.0, 0, 1, '#ffdf3d', { mat: M('#ffdf3d', { raw: true }) }), STAND = [[0, 0.62], [-0.82, -0.2], [0.82, -0.2]];
  const stand = STAND.map(([x, z], i) => fig(piece, x, 0, z, { ...FAMILY[i], ...(i ? {} : { pack: '#ffd257' }), arms: [['up', 'down'], ['down', 'down'], ['down', 'up']][i] }));

  // ---- the signs on the map: one for each town, a tick on the finished ones, and yellow for the town that comes next ---------------------------
  const signs = TOWNS.map((t) => { const isDone = cfg.done.includes(t.id), next = t.id === cfg.to, [x, , z] = world.labelAt(t), at = (cfg.signs && cfg.signs[t.id]) || [x, t.small ? 22 : 26, z - (t.small ? t.r[1] * 4 : 0)];
    const p = plate(s, '', at, `town${isDone ? ' done' : ''}${next ? ' next' : ''}`); p.el.innerHTML = `<b>${t.n}</b>${t.name}${isDone ? `<em>${W.done}</em>` : ''}${next ? `<em>${W.next}</em>` : ''}`; return p; });
  // Sky Routes (7 December 2026): yellow means clickable, so the sign of the next town is a plain sign that cannot be clicked; the yellow button in the band sets off
  const you = plate(s, W.you, [sx, TOKEN * 2.75, sz], 'on you');

  let api = null;
  function run({ vehicle, rig, lookAlong, tick }) { const V = vehicle.group, L = path.length;
    const local = (ahead, up, side, p, h) => [p.x + Math.cos(h) * ahead + Math.sin(h) * side, up, p.z - Math.sin(h) * ahead + Math.cos(h) * side];
    const rideCam = (u) => { const d = drive(u) * L, p = path.at(d), h = (path.at(d - 5).h + path.at(d + 1.5).h) / 2, r = rigAt(rig, u), a = r.ang * DEG, e = local(Math.cos(a) * r.rad, r.up, Math.sin(a) * r.rad, p, h), at = local(r.at[0], r.at[1], r.at[2], p, h), w = smooth((u - 0.84) / 0.16);
      return { eye: mix3(e, cfg.end.eye, w), at: mix3(at, cfg.end.at, w), fov: lerp(r.fov, cfg.end.fov, w), p, d }; };
    // the first view, round the middle of the map, and the view at the bus stop, round the family, both as a distance, a height above the ground and a side
    const C0 = rideCam(0), F1 = [sx, 2.0, sz], M0 = cfg.map, v1 = [C0.eye[0] - F1[0], C0.eye[1] - F1[1], C0.eye[2] - F1[2]], d1 = Math.hypot(...v1), el1 = Math.asin(v1[1] / d1), az1 = Math.atan2(v1[0], v1[2]);
    const seat = (i) => { const p = path.at(0), [a, up, sd] = vehicle.seats[i]; return local(a, up + V.position.y, sd, p, p.h); }, seatAt = [0, 1, 2].map(seat), faceAt = [(seatAt[0][0] + seatAt[1][0] + seatAt[2][0]) / 3, seatAt[0][1] + 0.8, (seatAt[0][2] + seatAt[1][2] + seatAt[2][2]) / 3];
    const STAGES = ['map', 'dive', 'board', 'ride1', 'ride2', 'ride3', 'end']; let stage = '', T = 0, going = false, held = false, over = false; const holds = [];
    const stageAt = (t) => (!going ? 'map' : t < T_BOARD ? 'dive' : t < T_RIDE ? 'board' : t >= T_STOP ? 'end' : (t - T_RIDE) / TIMES.ride < 0.42 ? 'ride1' : (t - T_RIDE) / TIMES.ride < 0.74 ? 'ride2' : 'ride3');

    function setT(t) { T = t; const u = clamp((t - T_RIDE) / TIMES.ride), R = rideCam(u), p = R.p;
      V.position.x = p.x; V.position.z = p.z; V.rotation.y = p.h;
      if (t < T_BOARD) { // down from the map to the bus stop, round the family in a wide curve, so that north stays at the top for as long as the map can be read
        const e = smooth(t / TIMES.dive), ez = smooth(clamp(t / TIMES.dive * 1.15)), dd = M0.dist * Math.pow(d1 / M0.dist, ez), el = lerp(M0.el * DEG, el1, smooth(clamp((t / TIMES.dive - 0.12) / 0.88))), az = az1 * smooth(clamp((t / TIMES.dive - 0.3) / 0.7)), f = mix3(M0.at, F1, smooth(clamp(t / TIMES.dive * 1.6)));
        s.eye = [f[0] + dd * Math.cos(el) * Math.sin(az), f[1] + dd * Math.sin(el), f[2] + dd * Math.cos(el) * Math.cos(az)]; s.at = f; s.fov = lerp(M0.fov, C0.fov, e);
        const K = Math.max(1, TOKEN * Math.pow(clamp((dd - d1) / (M0.dist - d1)), 0.62)), th = lerp(0.07, 0.42, clamp((K - 1) / (TOKEN - 1))); piece.scale.setScalar(K); piece.rotation.y = az; base.scale.y = th; base.position.y = th / 2; for (const f2 of stand) f2.position.y = th;
        you.pos.set(sx, K * 2.75 + 1, sz); setLook(0, lerp(cfg.looks.mapHaze ?? 0.0004, A.haze, smooth(clamp((t / TIMES.dive - 0.45) / 0.55)))); cam.near = clamp(dd / 60, 1, 8);
        const half = lerp(cfg.mapHalf || 330, HALF, smooth(clamp(t / TIMES.dive * 1.5))); setSun(lerp(M0.at[0], F1[0], e), lerp(M0.at[2], F1[2], e), half);
      } else { piece.scale.setScalar(1); piece.rotation.y = az1; base.scale.y = 0.07; base.position.y = 0.035; cam.near = 1;
        const kb = clamp((t - T_BOARD) / TIMES.board), ka = smooth(kb);
        s.eye = R.eye; s.fov = R.fov; s.at = t < T_RIDE ? mix3(F1, R.at, ka) : R.at;
        // the family hop on, one after another
        stand.forEach((f, i) => { const k = smooth(clamp((kb * 1.3 - i * 0.14) / 0.9)), to = piece.worldToLocal(new THREE.Vector3(...seatAt[i])); f.position.set(lerp(STAND[i][0], to.x, k), lerp(0.07, to.y, k) + Math.sin(k * Math.PI) * 1.5, lerp(STAND[i][1], to.z, k)); f.visible = t < T_RIDE; });
        setLook(lookAlong ? clamp(lookAlong(R.d, L)) : u, lerp(A.haze, Z.haze, lookAlong ? clamp(lookAlong(R.d, L)) : u));
        const w = smooth((u - 0.8) / 0.2); setSun(lerp(p.x + Math.cos(p.h) * 6, cfg.end.sunAt[0], w), lerp(p.z - Math.sin(p.h) * 6, cfg.end.sunAt[1], w), HALF); }
      piece.updateMatrixWorld(true);
      const st = stageAt(t); if (st !== stage) enter(st); }

    function enter(st) { const was = STAGES.indexOf(stage); stage = st; const n = STAGES.indexOf(st);
      for (const q of signs) q.hide = n > 0; you.hide = n > 0;
      vehicle.pose(n < 3 ? 'wait' : st); vehicle.riders(n >= 3);
      if (st === 'map') ui({ step: W.mapT, say: W.map, tray: [btn(W.go, 'sun big', setOff)] });
      else if (st === 'dive' || st === 'board') ui({ step: W.leaveT, say: W.leave });
      else if (st === 'ride1') ui({ step: W.rideT, say: W.ride1 });
      else if (st === 'ride2') ui({ step: W.rideT, say: W.ride2 });
      else if (st === 'ride3') ui({ step: W.rideT, say: W.ride3 });
      else if (st === 'end') ui({ step: W.endT, say: W.end });
      if (n > was && going && !jumped) { if (st === 'board') chime(); else if (st === 'ride1') [392, 494, 587].forEach((f, i) => setTimeout(() => beep(f, 0.12), i * 130 / SPEED)); else if (st === 'ride2') beep(523, 0.12); else if (st === 'ride3') [440, 349].forEach((f, i) => setTimeout(() => beep(f, 0.14), i * 180 / SPEED)); else if (st === 'end') chime(); } }
    let jumped = false;
    function setOff() { if (going) return; going = true; beep(660, 0.1); setT(0.0001); }
    // the journey is over: the page that holds this one is told, and a moment later it is asked for the next part. Alone, the page offers the journey again
    function arrive() { if (over) return; over = true; cfg.tell('end');
      if (window.parent !== window) setTimeout(() => cfg.tell('next'), 1300 / SPEED); else ui({ step: W.endT, say: W.end, tray: [btn(W.again, '', () => location.reload())] }); }

    let lastT = 0; s.tick = (t) => { const dt = Math.min(0.25, lastT ? t - lastT : 0); lastT = t; world.tick(t); if (tick) tick(t, dt * SPEED);
      if (going && !held && T < T_END) { let n = Math.min(T_END, T + dt * SPEED); if (holds.length && n >= holds[0]) { n = holds.shift(); held = true; } setT(n); }
      if (going && T >= T_END && !held) arrive(); };
    setT(0); setScene(s); enter('map'); start();
    // "?at=12" shows the journey as it is 12 seconds after the press and holds it there, for a single picture
    if (QS.has('at')) { going = true; jumped = true; held = true; setT(clamp(+QS.get('at') || 0, 0.0001, T_END)); }
    // for the script that plays the journey and takes its pictures: holdAt([seconds]) stops the journey at each of those moments until release() is called
    api = { TIMES: { ...TIMES, board0: T_BOARD, ride0: T_RIDE, stop: T_STOP, end: T_END }, get T() { return T; }, get stage() { return stage; }, get going() { return going; }, get held() { return held; }, get over() { return over; }, length: L,
      holdAt: (list) => { holds.length = 0; holds.push(...list); }, release: () => { held = false; }, jump: (t) => { going = true; jumped = true; held = true; setT(t); }, setOff, scene: s };
    window.journey = api; return api; }
  return { s, g, world, path, run, town }; }
