// The place of the Festival Studio (../../game/PART-2-PLAN.md, sections 8.2 to 8.5): the whole festival ground seen from above, with everything the child can
// change, Tip's ideas for a visitor laid as a ribbon on the ground, and the walk beside that visitor. It is built from the shared ground (../../ground/) and
// changes none of its files. It knows nothing of buttons or words: level.js calls it.
//   const st = makeStudio(s, { emblem })
//   st.read(), st.write(data)      the whole world as plain data (section 8.7), and the world put there at once, without a hop
//   st.swap(a, b), st.lift(id)     two stands change places in a hop; a stand is lifted (null puts it down)
//   st.act(name), st.curtain(i), st.dress(id, kind), st.emblem(name), st.hour(i), st.drones(on), st.board(id)
//   st.visitor(v), st.ideas(v)     the visitor by the gate with the ribbon (null lets them go); Tip's four stops, with where they end
//   st.look('build' | 'stage'), st.walk(v), st.stopWalk(), st.rings(on)
import { THREE, hitBox, hover, tw, wait, ease, SPEED } from '../../../level-kit/stage.js';
import { chime } from '../../../level-kit/sound.js';
import { buildGround } from '../../ground/ground.js';
import { performer } from '../../ground/acts.js';
import { tipBot, tipPost } from '../../ground/tipbot.js';
import { named } from '../../ground/folk.js';
import { crowdPlan, buildCrowd } from '../../ground/crowd.js';
import { makeAlive } from '../../ground/alive.js';
import { snd, ambience } from '../../ground/fest-sound.js';
import { picks, VISITORS } from '../../ground/tip.js';
import { KINDS, KIND, ATTRACTIONS, A, EMBLEMS, EMBLEM_COLOUR, CREAM, LANDMARKS, PATH_CELLS, toCell, dist, cellX, cellZ } from '../../ground/layout.js';
import { SIGN, drawPath } from '../../ground/signs.js';
import { M, T, group, cyl, ball, woodMat } from '../../ground/mats.js';
import { pathCells, corners, standAt, benchNear, RIBBON, VIS } from '../2-for-you-festival/scene.js';

export const STANDS = ATTRACTIONS.map((a) => a.id).filter((id) => id !== 'mainStage');
export const ACTS = ['brass', 'loop', 'controller', 'pizza', 'skip', 'paint'], ACT_KIND = { brass: 'music', loop: 'music', controller: 'games', pizza: 'food', skip: 'sport', paint: 'making' };
export const CURTAINS = ['#8a2a4a', '#2f5fb8', '#14a3a0'], DRESS = ['balloons', 'lanterns', 'streamers'], HOURS = [15, 19.5, 21.5], FIRST_HOUR = 17;
const FACING = { s: 0, n: Math.PI, e: Math.PI / 2, w: -Math.PI / 2 }, FEEL = ['yawn', 'flat', 'smile', 'grin'], FIG3 = 1.35;
// The build view. The plan's own numbers ([0, 58, 24] looking at [0, 0, -4.5], 39 degrees) cut off the gate and the south of the ground at 1280 by 720, so the
// camera stands further back and lower, where the whole ground, the Main Stage and rings of 40 pixels all fit (../../game/NOTES.md, "Part 2 stage 2 carried out")
export const VIEW = { build: { eye: [0, 63.0, 49.8], at: [0, 0, 0.5], fov: 30 }, stage: { eye: [0, 11.4, 5.5], at: [0, 4.4, -22], fov: 40 } };
const BIG = [2.6, 18.3];   // where the chosen visitor stands, just inside the gate, clear of the arch and of Tip
// Twelve small figures watch the stand on the Big Board. For each place, the middle of their front row (world x and z): on the grass at one side of the stand or in front of it,
// outside its ring and clear of every walkers' loop (../../game/PROUD-PLAN.md, "Small faults: repair plan (30 December 2026)", item 1). The key is the place, not the stand on it.
// The places of the Pizza Wheel and the Noodle Cart are left out: at both a pole of the strings of lights stands where the watchers would, and there is no second clear side.
const WATCH = { drumCircle: [-17.2, -13.5], littleStage: [-11.2, -4.5], ukuleleTree: [-5.2, 10.5], pixelTent: [14.2, 10.5], mazeOfMirrors: [20.2, 16.5], giantChess: [9.8, 10.5], robotRace: [22.1, 4.5], iceLollyLab: [-10.5, 3.8], fruitKebabBar: [10.5, 3.8], goalWall: [17.2, -13.5], climbingWall: [22.5, -5.2], skippingSquare: [15.8, -7.5], hoopLane: [14.2, -1.8], potteryWheel: [-17.2, 10.5], badgeBench: [-15.8, 13.5], kiteWorkshop: [-24.8, 16.5], paintWall: [-14.2, 4.5] };

export function makeStudio(s, o = {}) {
  const ground = buildGround(s, { hour: FIRST_HOUR, emblem: o.emblem || 'kite', banners: false }), R = ground.root, first = o.emblem || 'kite';
  Object.assign(s, { eye: [...VIEW.build.eye], at: [...VIEW.build.at], fov: VIEW.build.fov, minAspect: 2.4, still: true });
  const tip = tipBot(R, { emblem: first, jars: { music: 3, games: 2, food: 2, sport: 2, making: 2 } }); tip.at(cellX(10) - 1.5, 0, cellZ(13)); tip.face(Math.PI * 0.1);
  const crowdG = group(R), crowd = buildCrowd(crowdG, crowdPlan(110, { skip: ['tentSpur'] }), { THREE, scale: FIG3, band: '#3fe0d0', clear: [BIG[0], BIG[1], 2.2] });
  let viewNow = 'build', walking = null, vis = null, lifted = null;
  // the tied balloon hangs over the south of the ground and would hide stands from above, so it is only there during the walk
  const balloon = (on) => { ground.balloon.visible = on; ground.balloon.position.y = on ? 0 : -300; }; balloon(false);

  // ---- who plays on the Main Stage --------------------------------------------------------------------------------------------------------------
  const players = {}; let beatT = 0;
  const player = (k) => { if (!players[k]) { const p = performer(ground.stage.g, k); p.g.scale.setScalar(1.5); p.g.position.set(0, 1.3, 1.0); players[k] = p; } return players[k]; };
  const curtainM = CURTAINS.map((c) => new THREE.MeshLambertMaterial({ color: c })); ground.stage.open(1); ground.stage.lit(1);
  ground.acts.mainStage.perform = () => { ground.stage.poke(); player(w.act).perform(); };
  const alive = makeAlive(s); alive.ground(ground); alive.add(tip, 'tip');

  // ---- the world ----------------------------------------------------------------------------------------------------------------------------------
  const blank = () => ({ v: 1, plotOf: Object.fromEntries(STANDS.map((id) => [id, id])), act: 'brass', curtain: 0, dress: {}, emblem: first, hour: 0, drones: false, board: null, evening: true });
  // `evening` is kept only until an hour is chosen: the first world stands in the ground's 17:00 light (section 8.7), whatever else has been changed in it
  const w = blank(), clone = (v) => JSON.parse(JSON.stringify(v));
  const placeOf = (id) => (id === 'mainStage' ? 'mainStage' : w.plotOf[id]), standOn = (place) => STANDS.find((id) => w.plotOf[id] === place);
  const settle = (id) => { const a = A[w.plotOf[id]], g = ground.acts[id].g; g.position.set(cellX(a.cell[0]), id === lifted ? 0.6 : 0, cellZ(a.cell[1])); g.rotation.y = FACING[a.face] || 0; ground.acts[id].front = [cellX(a.front[0]), cellZ(a.front[1])]; };

  // ---- the rings: one flat yellow ring on the ground at each of the nineteen places, 3.6 across ----------------------------------------------------------
  const ringG = group(R), ringGeo = new THREE.RingGeometry(1.42, 1.8, 56), edgeGeo = new THREE.RingGeometry(1.8, 1.95, 56), ringM = new THREE.MeshBasicMaterial({ color: '#ffdf3d', fog: false }), edgeM = new THREE.MeshBasicMaterial({ color: '#8a6a1a', fog: false }), darkM = new THREE.MeshBasicMaterial({ color: '#1d2433', fog: false });
  const rings = {}; let ringsOn = false, onPick = () => {}, canPick = () => false;
  for (const id of STANDS) { const a = A[id], g = group(ringG, cellX(a.cell[0]), 0.05, cellZ(a.cell[1])), ring = new THREE.Mesh(ringGeo, ringM), edge = new THREE.Mesh(edgeGeo, edgeM); for (const m of [ring, edge]) { m.rotation.x = -Math.PI / 2; m.renderOrder = 1; g.add(m); }
    rings[id] = { g, edge, k: 1, pick: hitBox(s, R, cellX(a.cell[0]), 0, cellZ(a.cell[1]), 3.5, 2.6, 3.5, () => ringsOn && !walking && canPick(), () => onPick(standOn(id)), { lure: false }) }; }

  // ---- the dressings, built in a stand's own space --------------------------------------------------------------------------------------------------
  const lampM = [...new Set(ground.lanterns.map((l) => l.material))], streamM = [new THREE.MeshLambertMaterial({ color: EMBLEM_COLOUR[first], side: THREE.DoubleSide }), new THREE.MeshLambertMaterial({ color: CREAM, side: THREE.DoubleSide })];
  const lineM = new THREE.LineBasicMaterial({ color: '#5a4a3a' }), dressed = {};
  const line = (g, a, b, sag = 0) => { const pts = []; for (let i = 0; i <= 12; i++) { const k = i / 12; pts.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - Math.sin(k * Math.PI) * sag, a[2] + (b[2] - a[2]) * k)); } g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineM)); };
  const MAKE = {
    balloons(g) { cyl(g, 1.5, 1.8, -1.2, 0.04, 0.05, 3.6, woodMat('#b08a5a'), 6); const at = [[0, 0.62, 0], [-0.4, 0.3, 0.18], [0.42, 0.34, 0.1], [-0.12, 0.2, 0.44], [0.16, 0.1, -0.36]], bs = KINDS.map((k, i) => { const b = ball(g, 1.5 + at[i][0], 3.6 + at[i][1], -1.2 + at[i][2], 0.6, M(KIND[k].colour), 16); b.scale.y = 1.15; line(g, [1.5, 3.4, -1.2], [1.5 + at[i][0], 3.3 + at[i][1], -1.2 + at[i][2]]); return b; });
      return (t, k) => bs.forEach((b, i) => { b.position.y = 3.6 + at[i][1] + Math.sin(t * 1.6 + i * 1.3) * (0.05 + k * 0.16); b.position.x = 1.5 + at[i][0] + Math.sin(t * 1.1 + i) * (0.03 + k * 0.1); }); },
    lanterns(g) { for (const x of [-1.5, 1.5]) cyl(g, x, 1.6, 1.4, 0.04, 0.05, 3.2, woodMat('#a07a4a'), 6); line(g, [-1.5, 3.15, 1.4], [1.5, 3.15, 1.4], 0.4);
      const ls = [1, 2, 3, 4, 5].map((i) => { const k = i / 6, l = group(g, -1.5 + 3 * k, 3.15 - Math.sin(k * Math.PI) * 0.4, 1.4), m = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 10), lampM[i % lampM.length]); m.scale.y = 1.25; m.position.y = -0.28; l.add(m); return l; });
      return (t, k) => ls.forEach((l, i) => { l.rotation.x = Math.sin(t * 1.8 + i) * (0.06 + k * 0.5); }); },
    streamers(g) { cyl(g, 0, 2.1, -1.3, 0.05, 0.06, 4.2, woodMat('#b08a5a'), 6); ball(g, 0, 4.25, -1.3, 0.3, M('#f0705a'), 10);
      const rs = Array.from({ length: 6 }, (_, i) => { const a = (i + 0.5) / 6 * Math.PI * 2, to = new THREE.Vector3(Math.cos(a) * 1.8, 2.4, Math.sin(a) * 1.8), from = new THREE.Vector3(0, 4.15, -1.3), d = to.clone().sub(from), geo = new THREE.PlaneGeometry(0.26, 1, 1, 10), side = new THREE.Vector3(-d.z, 0, d.x).normalize(), at = geo.attributes.position;
        const mesh = new THREE.Mesh(geo, streamM[i % 2]); mesh.castShadow = true; mesh.frustumCulled = false; g.add(mesh); return { at, from, d, side, i, mesh }; });
      return (t, k) => { for (const r of rs) { for (let j = 0; j < r.at.count; j++) { const row = Math.floor(j / 2), e = j % 2 ? 0.2 : -0.2, u = row / 10, sway = Math.sin(t * 2.4 + r.i + u * 4) * u * (0.1 + k * 0.3), sag = Math.sin(u * Math.PI) * 0.22; r.at.setXYZ(j, r.from.x + r.d.x * u + r.side.x * (e + sway), r.from.y + r.d.y * u - sag, r.from.z + r.d.z * u + r.side.z * (e + sway)); } r.at.needsUpdate = true; } }; } };
  function putDress(id, kind) { const was = dressed[id]; if (was && was.kind === kind) return; if (was) { was.g.parent.remove(was.g); const i = alive.toys.findIndex((x) => x.thing === was); if (i >= 0) alive.toys.splice(i, 1); delete dressed[id]; } if (!kind) return;
    const g = group(ground.acts[id].g), d = { kind, g, hit: g, flapT: 0, flap() { d.flapT = 1; } }; d.move = MAKE[kind](g); d.move(0, 0); dressed[id] = d; alive.add(d, 'cloth'); }

  // ---- the stand on the Big Board, with its own Tip post ------------------------------------------------------------------------------------------------
  const post = tipPost(R); post.root.visible = false; { const a = Math.atan2(1.75, -1.8); post.point([a, a + 0.12, a - 0.12]); } alive.add(post, 'thing', { sound: 'wheel' });
  let boardWas; function putBoard(id) { if (id === boardWas) return; boardWas = id; ground.board.show(0, id ? A[id].kind : null); post.root.visible = !!id; if (id) { ground.acts[id].g.add(post.root); post.root.position.set(1.8, 0, 1.75); } else { R.add(post.root); post.root.position.set(0, -60, 0); } }

  // ---- the twelve who watch the stand on the Big Board, at the place that stand is on now ----------------------------------------------------------------------
  const watchG = group(R); let watchers = null, watchWas = null;
  const watchSeen = () => { watchG.visible = walking === null && !(lifted && lifted === w.board); };
  function watch() { const p = w.board ? w.plotOf[w.board] : null; watchSeen(); if (p === watchWas) return; watchWas = p; for (const m of watchG.children) { m.geometry.dispose(); m.material.dispose(); m.dispose(); } watchG.clear(); watchers = null; if (!p || !WATCH[p]) return;
    watchers = buildCrowd(watchG, crowdPlan(12, { groups: [{ at: WATCH[p], face: [cellX(A[p].cell[0]), cellZ(A[p].cell[1])], count: 12, rows: 2, gap: 0.62 }], seed: 7 }), { THREE, scale: FIG3, band: '#3fe0d0' }); }

  // ---- the hour --------------------------------------------------------------------------------------------------------------------------------------
  let hourWas = null; const lightHour = () => (w.evening ? FIRST_HOUR : HOURS[w.hour]);
  function light() { const h = lightHour(); if (h === hourWas) return; hourWas = h; ground.setHour(h); ground.stage.lit(1); ground.stage.beams(h === 21.5 ? 1 : 0); sounds(); }
  const sounds = () => { ambience.set({ people: 110, evening: lightHour() >= 19 ? 1 : 0, stage: w.act === 'brass' ? 'brass' : w.act === 'loop' ? 'loop' : null }); };

  // ---- Tip's ideas (section 8.4) --------------------------------------------------------------------------------------------------------------------------
  const kindOf = (id) => (id === 'mainStage' ? ACT_KIND[w.act] : A[id].kind);
  function ideas(v) { const order = Object.fromEntries(KINDS.map((k) => [k, ATTRACTIONS.map((a) => a.id).filter((id) => kindOf(id) === k)])), four = picks(VISITORS[v].jars, { n: 4, order }); if (w.board && !four.includes(w.board)) four[3] = w.board;
    let at = LANDMARKS.gate.cell, gone = 0, sat = null; const stops = four.map((id, i) => { const place = placeOf(id), d = dist(at, A[place].cell); if (sat === null && gone + d > VISITORS[v].limit) sat = i; if (sat === null) gone += d; const from = at; at = A[place].cell; return { id, place, kind: kindOf(id), smiles: VISITORS[v].liking[kindOf(id)] || 0, cost: dist(from, at), reached: sat === null }; });
    return { stops, sat, gone, limit: VISITORS[v].limit }; }
  const world = ([c, r]) => [cellX(c), cellZ(r)];
  function legsOf(stops) { let front = LANDMARKS.gate.cell, pos = world(front); return stops.map((q) => { const pts = [pos, ...corners(pathCells(front, A[q.place].front)).map(world), standAt(q.place)]; let len = 0; for (let i = 0; i + 1 < pts.length; i++) len += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); front = A[q.place].front; pos = standAt(q.place); return { ...q, pts, len }; }); }

  // ---- the ribbon on the ground: a strip 0.8 wide in the visitor's colour and white pattern, with the figures 1 to 4 over the stops ---------------------------
  const pat = {}; const patternTex = (v) => pat[v] || (pat[v] = T((x) => { const { colour, pattern } = RIBBON[v]; x.fillStyle = colour; x.fillRect(0, 0, 128, 64); x.fillStyle = x.strokeStyle = '#fff';
    if (pattern === 'dots') for (const cx of [32, 96]) { x.beginPath(); x.arc(cx, 32, 13, 0, 7); x.fill(); } else if (pattern === 'zigzag') { x.lineWidth = 10; x.beginPath(); x.moveTo(-32, 16); for (let i = 0; i <= 5; i++) x.lineTo(i * 32, i % 2 ? 16 : 48); x.stroke(); } else for (const sx of [20, 84]) x.fillRect(sx, 0, 20, 64); }, 128, 64, { repeat: true }));
  const figTex = {}; const figure = (n, kind) => figTex[n + kind] || (figTex[n + kind] = T((x) => { x.font = '900 104px Bricolage, system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 18; x.strokeStyle = '#141c30'; x.strokeText(n, 64, 68); x.fillStyle = '#fff'; x.fillText(n, 64, 68);
    x.beginPath(); x.arc(192, 64, 46, 0, 7); x.fillStyle = '#fbf6ec'; x.fill(); x.lineWidth = 6; x.stroke(); drawPath(x, SIGN[KIND[kind].sign], 162, 34, 60, KIND[kind].colour); }, 256, 128));   // beside the figure, the kind of that stop on a cream disc
  // the small board that floats over the stand on the Big Board: two posts and three slats, the top one in the stand's kind colour
  const boardTex = {}; const boardPic = (kind) => boardTex[kind] || (boardTex[kind] = T((x) => { x.lineJoin = 'round'; x.lineWidth = 6; x.strokeStyle = '#141c30'; const box = (a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a, b, w, h); x.strokeRect(a, b, w, h); }; for (const a of [20, 96]) box(a, 6, 12, 116, '#fff'); [KIND[kind].colour, '#fff', '#fff'].forEach((c, i) => box(8, 14 + i * 30, 112, 24, c)); }, 128, 128));
  const floating = (map, x, y, z, w, h) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map, depthTest: false, fog: false, toneMapped: false })); sp.position.set(x, y, z); sp.scale.set(w, h, 1); sp.renderOrder = 9; figG.add(sp); return sp; };
  function boardMark() { if (!w.board) return; const [x, z] = world(A[placeOf(w.board)].cell), stop = vis && ideas(vis).stops.some((q) => q.id === w.board); floating(boardPic(A[w.board].kind), x - (stop ? BESIDE : 0), 4.6, z, 2.6, 2.6); }
  const ribG = group(R), figG = group(R), HW = 0.4, BESIDE = 4;   // BESIDE: how far to the left of a stop's figure the small board stands, so that neither covers the other
  function lay() { watch(); ribG.clear(); figG.clear(); boardMark(); if (!vis) return; const legs = legsOf(ideas(vis).stops), pos = [], uv = [], idx = []; let run = 0, n = 0;
    for (const L of legs) for (let i = 0; i + 1 < L.pts.length; i++) { const [ax, az] = L.pts[i], [bx, bz] = L.pts[i + 1], len = Math.hypot(bx - ax, bz - az); if (len < 0.02) continue; const dx = (bx - ax) / len, dz = (bz - az) / len, y = 0.03 + n++ * 0.0006, base = pos.length / 3;
      for (const [px, pz, sg] of [[ax - dx * HW, az - dz * HW, 1], [ax - dx * HW, az - dz * HW, -1], [bx + dx * HW, bz + dz * HW, 1], [bx + dx * HW, bz + dz * HW, -1]]) pos.push(px - dz * HW * sg, y, pz + dx * HW * sg);
      const u0 = run / 1.6, u1 = (run + len + 0.8) / 1.6; uv.push(u0, 1, u0, 0, u1, 1, u1, 0); run += len; idx.push(base, base + 2, base + 1, base + 1, base + 2, base + 3); }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: patternTex(vis), side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 })); m.receiveShadow = true; ribG.add(m);
    legs.forEach((L, i) => { const [x, z] = L.place === 'mainStage' ? standAt('mainStage') : world(A[L.place].cell); floating(figure(i + 1, L.kind), x, 4.6, z, 6.2, 3.1); }); }
  const big = {}; function visitor(v) { if (vis && big[vis]) { big[vis].root.visible = false; big[vis].at(0, -60, 0); } vis = v; if (v) { if (!big[v]) { big[v] = named(R, v); big[v].root.scale.setScalar(2.2); big[v].feel('smile'); alive.add(big[v], 'visitor'); } const p = big[v]; p.root.visible = true; p.at(BIG[0], 0, BIG[1]); p.face(0.0); p.look(null); if (!walking) p.wave(1.2); } lay(); }

  // ---- putting a change, or the whole world, there ------------------------------------------------------------------------------------------------------
  let hopN = 0; const lift = (id) => { const was = lifted; lifted = id; if (was) settle(was); if (id) settle(id); for (const p of STANDS) rings[p].edge.material = id && w.plotOf[id] === p ? darkM : edgeM; watchSeen(); };
  function swap(a, b) { const me = ++hopN, pa = w.plotOf[a], pb = w.plotOf[b]; lift(null); for (const id of STANDS) settle(id); w.plotOf[a] = pb; w.plotOf[b] = pa;
    const ga = ground.acts[a].g, gb = ground.acts[b].g, from = [ga, gb].map((g) => ({ x: g.position.x, z: g.position.z, r: g.rotation.y })), turn = (d) => Math.atan2(Math.sin(d), Math.cos(d)), ends = [pb, pa].map((p) => ({ x: cellX(A[p].cell[0]), z: cellZ(A[p].cell[1]), r: FACING[A[p].face] || 0 }));
    lay(); snd.whoosh(); return tw(0.5, (k) => { if (me !== hopN) return; const e = ease(k); [ga, gb].forEach((g, i) => { g.position.set(from[i].x + (ends[i].x - from[i].x) * e, Math.sin(k * Math.PI) * (i ? 2.2 : 3.4) + (i ? 0 : 0.6 * (1 - k)), from[i].z + (ends[i].z - from[i].z) * e); g.rotation.y = from[i].r + turn(ends[i].r - from[i].r) * e; }); }).then(() => { if (me !== hopN) return; settle(a); settle(b); snd.clack(); }); }
  function setAct(k) { w.act = k; for (const [q, p] of Object.entries(players)) p.g.visible = q === k; const p = player(k); p.g.visible = true; p.perform(); beatT = 2.6; sounds(); lay(); }
  const setCurtain = (i) => { w.curtain = i; ground.stage.curtain.l.material = ground.stage.curtain.r.material = curtainM[i]; };
  const setEmblem = (n) => { w.emblem = n; ground.setEmblem(n); tip.emblem(n); streamM[0].color.set(EMBLEM_COLOUR[n]); };
  function write(d) { hopN++; lift(null); const b = blank(), good = (list, v, or) => (list.includes(v) ? v : or); const plots = d.plotOf || {}; Object.assign(w, b, { plotOf: new Set(STANDS.map((id) => plots[id])).size === STANDS.length && STANDS.every((id) => STANDS.includes(plots[id])) ? { ...plots } : b.plotOf,
      act: good(ACTS, d.act, 'brass'), curtain: good([0, 1, 2], d.curtain, 0), dress: Object.fromEntries(Object.entries(d.dress || {}).filter(([id, k]) => STANDS.includes(id) && DRESS.includes(k))), emblem: good(EMBLEMS, d.emblem, first), hour: good([0, 1, 2], d.hour, 0), drones: !!d.drones, board: good(STANDS, d.board, null) }); if (!d.evening) delete w.evening;
    for (const id of STANDS) { settle(id); putDress(id, w.dress[id] || null); } setCurtain(w.curtain); setEmblem(w.emblem); light(); ground.drones.fly(w.drones ? 1 : 0); putBoard(w.board); setAct(w.act); }

  // ---- the walk (section 8.5). The camera, follow() and the choice of the camera's side are For You Festival's own (../2-for-you-festival/level.js), copied ----------
  const walkers = {}, moving = new Set(), WC = { eye: new THREE.Vector3(), at: new THREE.Vector3(), want: new THREE.Vector3(), fov: 50, snap: true, who: null, stop: null, side: 1, stopSide: 0.3, glide: null };
  const walkCam = (c) => { const min = 1.9, f = WC.fov * Math.PI / 180; c.fov = c.aspect >= min ? WC.fov : 2 * Math.atan(Math.tan(f / 2) * min / c.aspect) * 180 / Math.PI; c.position.copy(WC.eye); c.lookAt(WC.at); };
  const onPath = (x, z) => PATH_CELLS.has(toCell(x, z).join(','));
  function camTick(dt) { const q = WC.who; if (viewNow !== 'walk' || !q) return; const p = q.root.position, k = q.k, H = 2.16 * k, d = H * 1.75; let dx, dz;
    if (WC.stop) { dx = p.x - WC.stop[0]; dz = p.z - WC.stop[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const a = WC.stopSide, cx = dx * Math.cos(a) - dz * Math.sin(a), cz = dx * Math.sin(a) + dz * Math.cos(a); dx = cx; dz = cz; }
    else { const ry = q.root.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry), side = (sg) => [fz * sg * 0.85 + fx * 0.5, -fx * sg * 0.85 + fz * 0.5], [ax, az] = side(WC.side), [bx, bz] = side(-WC.side); if (!onPath(p.x + ax * d, p.z + az * d) && onPath(p.x + bx * d, p.z + bz * d)) WC.side = -WC.side; [dx, dz] = side(WC.side); const l = Math.hypot(dx, dz); dx /= l; dz /= l; }
    WC.want.set(p.x + dx * d, p.y + 1.45 * k, p.z + dz * d); const at = new THREE.Vector3(p.x, p.y + H * 0.55, p.z);
    if (WC.stop && WC.glide && !WC.snap) { const g = WC.glide, u = Math.min(1, (performance.now() - g.t0) / g.ms), e = u * u * (3 - 2 * u); WC.eye.copy(g.from).lerp(WC.want, e); WC.at.copy(g.at0).lerp(at, e); return; }
    if (WC.snap) { WC.eye.copy(WC.want); WC.at.copy(at); WC.snap = false; } else { const r = 1 - Math.exp(-dt * (WC.stop ? 3 : 12)); WC.eye.lerp(WC.want, r); WC.at.copy(at); const hx = WC.eye.x - p.x, hz = WC.eye.z - p.z, hl = Math.hypot(hx, hz), min = d * 0.8; if (hl < min) { if (hl > 1e-3) { WC.eye.x = p.x + hx / hl * min; WC.eye.z = p.z + hz / hl * min; } else WC.eye.copy(WC.want); } } }
  function follow(p, pts, secs, n) { const seg = []; let L = 0; for (let i = 0; i + 1 < pts.length; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(l); L += l; } if (L < 1e-3) return Promise.resolve(); moving.add(p);
    return tw(Math.max(0.05, secs), (k) => { if (walking !== n) return; let d = k * L, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } const a = pts[i], b = pts[i + 1], f = seg[i] ? Math.min(1, d / seg[i]) : 1; p.root.position.x = a[0] + (b[0] - a[0]) * f; p.root.position.z = a[1] + (b[1] - a[1]) * f;
      if (seg[i] > 1e-3) { const want = Math.atan2(b[0] - a[0], b[1] - a[1]); let da = want - p.root.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da)); p.root.rotation.y += da * 0.25; } }).then(() => moving.delete(p)); }
  const cutAt = (pts, frac) => { const seg = []; let L = 0; for (let i = 0; i + 1 < pts.length; i++) { const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(l); L += l; } let d = L * Math.max(0, Math.min(1, frac)); const out = [pts[0]]; for (let i = 0; i < seg.length; i++) { if (d >= seg[i]) { out.push(pts[i + 1]); d -= seg[i]; continue; } const f = seg[i] ? d / seg[i] : 0; out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]); break; } return out; };
  const BENCH_FACE = { n: 0, s: Math.PI, e: -Math.PI / 2, w: Math.PI / 2 }, SIDES = [0.55, -0.55, 0.8, -0.8, 0.3, -0.3], RAY = new THREE.Raycaster(), GLIDE_T = 0.5, STOP_T = 2.2, WALK_T = 8;
  const thin = new Set([crowdG, watchG, ringG, ribG, figG]), shown = (ob) => { let q = ob; while (q) { if (!q.visible) return false; q = q.parent; } return true; };
  function clutterFrom(eye, look, who, solid) { const fwd = new THREE.Vector3().subVectors(look, eye), L = fwd.length(); fwd.normalize(); const right = new THREE.Vector3(-fwd.z, 0, fwd.x).normalize(), up = new THREE.Vector3().crossVectors(right, fwd); let n = 0;
    for (const gx of [-0.85, -0.55, -0.25, 0, 0.25, 0.55, 0.85]) for (const gy of [-0.3, 0, 0.3]) { const d = fwd.clone().addScaledVector(right, gx * 0.9).addScaledVector(up, gy * 0.45).normalize(); RAY.set(eye, d); RAY.far = L * 0.92; for (const it of RAY.intersectObjects(solid, false)) { const ob = it.object; if (ob.material && ob.material.visible === false) continue; n++; break; } } return n; }
  // only what stands within reach of the visitor can be in front of the camera, so only that is looked at (the whole ground would be slow to search)
  function solidNear(p, reach) { const out = [], v = new THREE.Vector3(), box = new THREE.Sphere(); const walkIn = (ob) => { if (!ob.visible || thin.has(ob) || ob === WC.who?.root) return; if (ob.isMesh && !ob.isInstancedMesh) { if (!ob.geometry.boundingSphere) ob.geometry.computeBoundingSphere(); box.copy(ob.geometry.boundingSphere).applyMatrix4(ob.matrixWorld); if (box.center.distanceTo(v.copy(p)) < box.radius + reach) out.push(ob); } for (const c of ob.children) walkIn(c); }; walkIn(R); return out; }
  function stopSide(p, stop) { const k = p.k, H = 2.16 * k, d = H * 1.75, q = p.root.position; let dx = q.x - stop[0], dz = q.z - stop[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; let best = SIDES[0], bn = Infinity; const solid = solidNear(q, d + 0.5);
    for (const a of SIDES) { const cx = dx * Math.cos(a) - dz * Math.sin(a), cz = dx * Math.sin(a) + dz * Math.cos(a), eye = new THREE.Vector3(q.x + cx * d, q.y + 1.45 * k, q.z + cz * d), n = clutterFrom(eye, new THREE.Vector3(q.x, q.y + H * 0.55, q.z), p, solid); if (n < bn) { bn = n; best = a; } if (n === 0) break; } return best; }
  const standUp = (p) => { p.pose('stand'); p.root.position.y = 0; p.feel('smile'); p.stop(); };
  let walkN = 0, stopNow = -1;
  // resolves 'end' after the last stop or the bench, and 'left' when stopWalk() ended it
  async function walk(v) { const n = ++walkN; walking = n; stopNow = -1; const p = walkers[v] || (walkers[v] = named(R, v)), id = ideas(v), legs = legsOf(id.stops), upTo = id.sat === null ? legs.length : id.sat, gone = () => walking !== n;
    for (const q of Object.values(walkers)) q.root.visible = false; standUp(p); p.root.visible = true; const [gx, gz] = world(LANDMARKS.gate.cell); p.root.position.set(gx, 0, gz); p.root.rotation.y = Math.PI;
    crowdG.visible = false; watchG.visible = false; ringG.visible = false; figG.visible = false; balloon(true); if (big[v]) big[v].root.visible = false; viewNow = 'walk'; s.camera = walkCam; Object.assign(WC, { who: p, stop: null, glide: null, snap: true, side: 1 }); camTick(0);
    let part = null; if (id.sat !== null) { const L = legs[id.sat], f = Math.max(0, (id.limit - id.gone) / L.cost); part = { pts: cutAt(L.pts, f * 0.999), len: L.len * f }; }
    const total = Math.max(1, legs.slice(0, upTo).reduce((a, l) => a + l.len, 0) + (part ? part.len : 0));
    for (let i = 0; i < upTo; i++) { const L = legs[i]; await follow(p, L.pts, WALK_T * L.len / total, n); if (gone()) return 'left';
      const [ax, az] = L.place === 'mainStage' ? [cellX(9.5), cellZ(1.4)] : world(A[L.place].cell); p.root.rotation.y = Math.atan2(p.root.position.x - ax, p.root.position.z - az);
      R.updateMatrixWorld(); WC.stopSide = stopSide(p, [ax, az]); WC.glide = { t0: performance.now(), ms: Math.max(1, GLIDE_T * 1000 / SPEED), from: WC.eye.clone(), at0: WC.at.clone() }; WC.stop = [ax, az]; await wait(GLIDE_T); if (gone()) return 'left';
      stopNow = i; p.feel(FEEL[L.smiles]); ground.acts[L.id].perform(); snd.kind(L.kind); if (L.smiles === 3) { chime(); p.cheer(0.8); } await wait(STOP_T); while (st.stay === stopNow && !gone()) await wait(0.1); if (gone()) return 'left'; WC.stop = null; WC.glide = null; }
    if (part) { await follow(p, part.pts, Math.max(0.4, WALK_T * part.len / total), n); if (gone()) return 'left'; const b = benchNear(ground, p.root.position.x, p.root.position.z); p.rub(1.2); snd.creak(true); await wait(0.6); if (gone()) return 'left'; if (b) { await follow(p, [[p.root.position.x, p.root.position.z], [b.x, b.z]], 0.8, n); if (gone()) return 'left'; p.root.rotation.y = BENCH_FACE[b.side] ?? 0; } p.pose('sit'); p.root.position.y = 0.42; p.feel('smile'); stopNow = 'bench';
      // the camera comes round in front of the bench
      const f = p.root.rotation.y, q = p.root.position; WC.stop = [q.x - Math.sin(f), q.z - Math.cos(f)]; WC.stopSide = 0.3; WC.glide = { t0: performance.now(), ms: Math.max(1, GLIDE_T * 1000 / SPEED), from: WC.eye.clone(), at0: WC.at.clone() }; await wait(GLIDE_T); if (gone()) return 'left'; }
    p.wave(2); while (st.stay === stopNow && !gone()) await wait(0.1); await wait(2); return gone() ? 'left' : 'end'; }
  const stopWalk = () => { walking = -1; };
  function leaveWalk(back) { walking = null; delete s.camera; viewNow = back; crowdG.visible = true; watchSeen(); ringG.visible = true; figG.visible = true; balloon(false); for (const q of Object.values(walkers)) { q.root.visible = false; q.root.position.y = -60; } WC.who = null; moving.clear(); if (vis && big[vis]) big[vis].root.visible = true; Object.assign(s, { eye: [...VIEW[back].eye], at: [...VIEW[back].at], fov: VIEW[back].fov }); }

  // ---- moving ------------------------------------------------------------------------------------------------------------------------------------------------
  s.tick = (t, dt) => { if (ringsOn !== ringG.visible && !walking) ringG.visible = ringsOn; ground.tick(t, dt); tip.tick(t, dt); alive.tick(t, dt); post.tick(t, dt); if (crowdG.visible) crowd.tick(t, dt); if (watchers && watchG.visible) watchers.tick(t, dt);
    s.scene.fog.density = ground.look().hazeK * (viewNow === 'build' ? 0.72 : 1);   // the build view stands further off than any level's camera, so the haze is thinned by as much
    beatT -= dt; const pl = players[w.act]; if (pl) { if (beatT < 0) { pl.perform(); beatT = 2.6; } pl.tick(t, dt); }
    for (const d of Object.values(dressed)) { if (d.flapT > 0) d.flapT = Math.max(0, d.flapT - dt); d.move(t, Math.sin(d.flapT * 12) * d.flapT); }
    for (const p of Object.values(big)) if (p.root.visible) p.tick(t, dt); for (const p of Object.values(walkers)) if (p.root.visible) p.tick(t, dt);
    for (const p of moving) { const sw = Math.sin(t * 11); p.L.rotation.x = sw * 0.6; p.R.rotation.x = -sw * 0.6; p.LA.g.rotation.x = -sw * 0.45; p.RA.g.rotation.x = sw * 0.45; }
    const h = st.hovered(); for (const id of STANDS) { const r = rings[id], want = h === id ? 1.07 : 1; r.k += (want - r.k) * Math.min(1, dt * 12); r.g.scale.set(r.k, 1, r.k); }
    camTick(dt); };
  const st = { s, ground, tip, alive, w, players, dressed, rings, VIEW, visitors: VIS, read: () => clone(w), write, ideas, swap, lift, get lifted() { return lifted; }, get view() { return viewNow; }, set view(v) { viewNow = v; }, get visitor() { return vis; }, get walking() { return walking !== null; }, get stopNow() { return stopNow; }, get walker() { return WC.who; }, get camSide() { return WC; }, placeOf, standOn, post, bigs: big,
    act: setAct, curtain: setCurtain, emblem: setEmblem, dress(id, kind) { if (kind) w.dress[id] = kind; else delete w.dress[id]; putDress(id, kind); }, hour(i) { delete w.evening; w.hour = i; light(); }, drones(on) { w.drones = on; ground.drones.fly(on ? 1 : 0); }, board(id) { w.board = id; putBoard(id); lay(); },
    pick: visitor, walk, stopWalk, leaveWalk, stay: null /* for the play script's pictures: the walk is held at this stop (0 to 3, or 'bench') until another value stands here */, choose: (fn, can) => { onPick = fn; canPick = can; }, ringsAt: (on) => { ringsOn = on; }, marked: (id) => id === w.board || !!(vis && ideas(vis).stops.some((q) => q.id === id)), get ringsShown() { return ringsOn && !walking; }, hovered: () => STANDS.find((id) => rings[id].pick === hover) || null };
  // the ground's own ring of drones is above the top edge of the build view, so the studio's ring lies flat, lower and a little in front, over the stage's front edge, where both views show it
  ground.drones.shape = (i, t) => { const q = i / 12 * Math.PI * 2 + t * 0.12; return [Math.cos(q) * 8, 10, -15 + Math.sin(q) * 4]; }; for (const d of ground.drones.list) { d.d.scale.setScalar(1.8); d.light.position.y = 0.12; d.light.scale.setScalar(3); }   // their lamps sit on top, because the child looks down on them
  write(blank()); return st; }
