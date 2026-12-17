// The place of Go Viral! (levels/4-go-viral/BRIEF.md): the whole festival ground at 19:30, seen from the Lookout's platform five storeys up.
// Everything is built from the shared ground (../../ground/): the attractions, the people, Tip and the crowd's figures (crowd.js draws them). The
// shared crowd walks fixed loops only and "a level that needs a figure to turn a corner moves it itself" (ground/QUESTIONS.md item 10), so this file
// moves the crowd's figures itself: each one walks the paths of layout.js from where it stands to its own standing place inside or outside a rope,
// at a watching place or along the paths, keeps to the right, and gives way to whoever is close in front of it.
import { THREE } from '../../../level-kit/stage.js';
import { buildGround } from '../../ground/ground.js';
import { tipBot } from '../../ground/tipbot.js';
import { named, person } from '../../ground/folk.js';
import { crowdPlan, buildCrowd } from '../../ground/crowd.js';
import { A, ATTRACTIONS, ROOMS, PATH_CELLS, cellX, cellZ, toCell, inPlot, CELL } from '../../ground/layout.js';
import { viral, stageOf, LUNA_FANS } from '../../ground/tip.js';
import { M, G, box, slab, cyl, group, T, hash } from '../../ground/mats.js';

// ---- the camera: on the Lookout's platform, looking south-west and down over the whole ground. It never moves in this level ------------------------
export const LH = 15.5;
// PROUD-PLAN round 2 item 1: the same spot, looking more steeply down with a longer lens (the starting values tuned within the plan's limits)
export const CAM = { eye: [12.6, LH + 2.8, -17.1], at: [-11.4, 0.0, -8.1], fov: 50 };
// PROUD-PLAN round 3: the view from high above the south side of the ground, looking north and steeply down, so that the whole ground and all five
// places on the board are in the picture; Marlo and Tip stand side by side at the Lookout's south rail, facing the ground. FIG3 is how large the
// crowd's figures are drawn in that view (each figure stands for ten visitors, so it may be larger than a person)
export const CAM3 = { eye: [13, 58, 24], at: [13, 0.0, -4.5], fov: 39 }, FIG3 = 1.35, WHO3 = { marlo: [12.7, -14.75, 0], tip: [14.3, -14.75, 0] };
export const BOARD_PLACES = ['luna', 'badgers', 'pixelTent', 'pizzaWheel', 'climbingWall'];
export const OTHERS = ATTRACTIONS.map((a) => a.id).filter((id) => !['mainStage', 'littleStage', 'pixelTent', 'pizzaWheel', 'climbingWall'].includes(id));
export const SILVER = '#e8eef8', TEAL_BAND = '#3fe0d0';

const V = (x, z) => new THREE.Vector2(x, z);

export function buildPlace(s, o = {}) {
  const ground = buildGround(s, { hour: 19.5, emblem: o.emblem || 'kite' }), R = ground.root;
  const people = {};
  // Marlo at the platform's rail at the left of the picture, seen from the side, with the radio; Tip beside him with its megaphone
  const P = (x, z) => [x, z];
  // (round 2 item 1: both moved along the west rail, inside it, so that their faces show at the left of the picture, turned to the camera)
  people.marlo = named(R, 'marlo').pose('radio'); people.marlo.at(11.3, LH, -14.3); people.marlo.face(2.71); people.marlo.look([-6, 0, -6]);
  const tip = tipBot(R, { emblem: o.emblem || 'kite', jars: { music: 8, games: 2, food: 2, sport: 1, making: 1 } }); tip.at(11.25, LH, -14.75); tip.face(2.62);
  if (o.who) { const [mx, mz, mf] = o.who.marlo, [tx, tz, tf] = o.who.tip; people.marlo.at(mx, LH, mz); people.marlo.face(mf); people.marlo.look([mx - 6, 0, mz + 16]); tip.at(tx, LH, tz); tip.face(tf); }
  // the performers: Luna Loop on the Little Stage (the ground's own performer of the loop) and the four Brass Badgers on the Main Stage
  const little = ground.acts.littleStage; if (little.perf) little.perf.g.visible = false;
  people.luna = named(R, 'luna'); people.badgers = [1, 2, 3, 4].map((i) => named(R, `badger${i}`));
  const STAGE_SPOTS = { littleStage: (i) => { const g = little.g, v = new THREE.Vector3(i === -1 ? 0 : -1.1 + i * 0.72, 0, i === -1 ? 0.2 : -0.35); g.localToWorld(v); return [v.x, v.z]; },
    mainStage: (i) => [i === -1 ? 0 : -3.2 + i * 2.1, cellZ(1) + 0.3] };
  const stageY = { littleStage: 0.55, mainStage: 1.3 };
  // put Luna Loop and the Badgers on their stages (lunaStage 'little' or 'main')
  const placeActs = (lunaStage) => { const ls = lunaStage === 'main' ? 'mainStage' : 'littleStage', bs = lunaStage === 'main' ? 'littleStage' : 'mainStage';
    const [lx, lz] = STAGE_SPOTS[ls](-1); people.luna.at(lx, stageY[ls], lz); people.luna.face(ls === 'littleStage' ? little.g.rotation.y : 0);
    people.badgers.forEach((b, i) => { const [x, z] = STAGE_SPOTS[bs](i); b.at(x, stageY[bs], z); b.face(bs === 'littleStage' ? little.g.rotation.y : 0); }); };
  placeActs('little');
  // the steward's sign by each rope, "Full", with a raised hand; built once for each place and shown only when that place is over its room
  const signTex = T((x, w, h) => { x.fillStyle = '#d9dce2'; x.fillRect(0, 0, w, h); x.strokeStyle = '#6a7080'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6);
    x.fillStyle = '#2a2f3c'; x.font = '800 54px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(o.full || 'Full', w * 0.6, h / 2 + 2);
    x.beginPath(); x.roundRect(20, 26, 28, 44, 8); x.fill(); for (let i = 0; i < 4; i++) x.fillRect(20 + i * 7, 12, 5, 20); }, 192, 96);
  return { ground, R, people, tip, placeActs, STAGE_SPOTS, stageY, signTex }; }

// ---- where everybody can stand --------------------------------------------------------------------------------------------------------------------
// The footprints of everything on the ground that a figure must not walk or stand in, as rectangles on the ground
export function obstacles(ground) { const out = [], b = new THREE.Box3();
  const add = (o, pad = 0.25) => { const obj = o && (o.isObject3D ? o : o.g || o.root); if (!obj) return; b.setFromObject(obj); if (!isFinite(b.min.x)) return; out.push([b.min.x - pad, b.min.z - pad, b.max.x + pad, b.max.z + pad]); };
  for (const [id, a] of Object.entries(ground.acts)) { if (id === 'mainStage') { const g = a.g; b.setFromObject(g); out.push([b.min.x - 0.2, b.min.z - 0.2, b.max.x + 0.2, g.position.z + 3.9]); continue; }
    // an attraction's own hit box is its body; its sign and flag stand at its front corners
    const g = a.g, v = new THREE.Vector3(); a.hit.getWorldPosition(v); const r = 1.55; out.push([v.x - r, v.z - r, v.x + r, v.z + r]); }
  for (const k of ['board', 'buzz', 'wheel', 'boathouse', 'tent', 'gate', 'homePost']) if (ground[k]) add(ground[k]);
  if (ground.turntable) add(ground.turntable, 0.4); if (ground.lookout) { const [x, , z] = ground.lookout.platform; out.push([x - 1.6, z - 1.6, x + 1.6, z + 1.6]); }
  return out; }
const blocked = (obs, x, z, pad = 0) => { for (const [a, b, c, d] of obs) if (x > a - pad && x < c + pad && z > b - pad && z < d + pad) return true; const [cc, rr] = toCell(x, z); return !inPlot(cc, rr); };

// the rows of a watching place: spots in rows facing the thing watched, from the front row back, skipping any spot that would be in a tent
function rows(obs, from, n, dirAway, across, opts = {}) { const gap = opts.gap || 0.66, width = opts.width || 6, cols = Math.max(2, Math.floor(width / gap)), out = [];
  for (let r = 0; out.length < n && r < 60; r++) for (let c = 0; c < cols && out.length < n; c++) { const k = (c % 2 ? 1 : -1) * Math.ceil(c / 2), j = (hash(r, c) - 0.5) * 0.08;
    const x = from[0] + dirAway[0] * (r * gap) + across[0] * k * gap + j, z = from[1] + dirAway[1] * (r * gap) + across[1] * k * gap + j; if (!blocked(obs, x, z, 0.22)) out.push([x, z, r]); }
  return out; }

// the watching places: for each of the five places on the board, at each stage it may be on, the room's spots inside the rope and spots outside it;
// for each of the other fifteen attractions, eight spots in front of it. face: where they look.
export function places(ground, obs) { const P = {};
  const dirOf = (id) => { const a = ground.acts[id], c = new THREE.Vector3(); a.hit.getWorldPosition(c); const f = a.front, d = V(f[0] - c.x, f[1] - c.z); if (d.length() < 0.3) { const ry = a.g.rotation.y; d.set(Math.sin(ry), Math.cos(ry)); } d.normalize(); return { c: [c.x, c.z], d: [d.x, d.y], x: [-d.y, d.x] }; };
  const big = (id, room, start, width, outWidth) => { const { c, d, x } = id === 'mainStage' ? { c: [ground.acts.mainStage.front[0], cellZ(2)], d: [0, 1], x: [1, 0] } : dirOf(id);
    const from = [c[0] + d[0] * start, c[1] + d[1] * start];
    const inside = rows(obs, from, room, d, x, { width, gap: 0.62 }); const lastRow = inside.length ? Math.max(...inside.map((p) => p[2])) : 0;
    const rope = ropeOf(inside, d, x); const outFrom = [from[0] + d[0] * ((lastRow + 1) * 0.62 + 0.75), from[1] + d[1] * ((lastRow + 1) * 0.62 + 0.75)];
    const outside = id === 'mainStage' ? [] : rows(obs, outFrom, 100, d, x, { width: outWidth || width, gap: 0.6 });
    return { id, face: [c[0], c[1]], inside, outside, rope, d, x, front: from }; };
  P.littleStage = big('littleStage', ROOMS.littleStage, 1.9, 7.4, 8.6);
  P.mainStage = big('mainStage', ROOMS.mainStage, 1.0, 13.0);
  P.pixelTent = big('pixelTent', ROOMS.pixelTent, 1.95, 6.0, 2.0);     // the queues of the three places stand in lines two wide
  P.pizzaWheel = big('pizzaWheel', ROOMS.pizzaWheel, 1.95, 6.0, 2.0);
  P.climbingWall = big('climbingWall', ROOMS.climbingWall, 1.95, 4.6, 2.0);
  for (const id of ['littleStage', 'mainStage']) P[id].room = ROOMS[id]; for (const id of ['pixelTent', 'pizzaWheel', 'climbingWall']) P[id].room = ROOMS[id];
  for (const id of ['pixelTent', 'pizzaWheel', 'climbingWall', 'littleStage']) P[id].outside = P[id].outside.slice(0, 100);
  for (const id of OTHERS) { const { c, d, x } = dirOf(id); const from = [c[0] + d[0] * 1.95, c[1] + d[1] * 1.95]; P[id] = { id, face: c, inside: rows(obs, from, 8, d, x, { width: 2.8, gap: 0.66 }), outside: [] }; }
  return P; }
function ropeOf(spots, d, x) { if (!spots.length) return null; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
  for (const [px, pz] of spots) { const a = px * x[0] + pz * x[1], b = px * d[0] + pz * d[1]; a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); }
  a0 -= 0.45; a1 += 0.45; b0 -= 0.5; b1 += 0.4; const pt = (a, b) => [x[0] * a + d[0] * b, x[1] * a + d[1] * b];
  return { corners: [pt(a0, b0), pt(a1, b0), pt(a1, b1), pt(a0, b1)], back: [pt(a0, b1), pt(a1, b1)] }; }

// ---- the ropes: posts and a rope round each place's room, and the steward with the sign ---------------------------------------------------------------
export function buildRopes(R, P, signTex) { const out = {};
  for (const id of ['littleStage', 'mainStage', 'pixelTent', 'pizzaWheel', 'climbingWall']) { const r = P[id].rope; if (!r) continue; const g = group(R), cs = r.corners;
    for (let i = 0; i < 4; i++) { const [ax, az] = cs[i], [bx, bz] = cs[(i + 1) % 4]; if (i === 0) continue;   // the side that faces the stage stays open
      const len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(len / 1.3));
      for (let k = 0; k <= n; k++) { const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n; cyl(g, x, 0.42, z, 0.05, 0.06, 0.84, M('#c9b08a'), 6); cyl(g, x, 0.86, z, 0.07, 0.07, 0.05, M('#a8905e'), 8); }
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, len, 5), M('#d0483a')); rope.position.set((ax + bx) / 2, 0.74, (az + bz) / 2); rope.rotation.z = Math.PI / 2; rope.rotation.y = -Math.atan2(bz - az, bx - ax); g.add(rope); }
    // the steward stands at the back corner of the rope, outside it, with the sign held up
    const [sx, sz] = r.back[1], st = person(R, { k: 0.95, skin: '#d9a679', hair: '#2a1d14', style: 'short', shirt: '#2f5fb8', legs: '#2b3a55', shoes: '#2a2a33', vest: 'crew', band: false });
    const d = P[id].d, x = P[id].x; st.at(sx + d[0] * 0.5 + x[0] * 0.6, 0, sz + d[1] * 0.5 + x[1] * 0.6); st.face(Math.atan2(d[0], d[1])); st.pose('up');
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.7), new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide })); sg.position.set(0, 2.85, 0.1); st.root.add(sg);
    st.root.visible = false; out[id] = { g, steward: st, sign: sg }; }
  return out; }

// ---- the path network: every path cell, and the shortest way between two cells along the paths --------------------------------------------------
const CELLS = [...PATH_CELLS].map((k) => k.split(',').map(Number)); const KEY = (c, r) => `${c},${r}`;
const centre = ([c, r]) => [cellX(c), cellZ(r)];
const LONG = new Set(); for (let r = 5; r <= 15; r++) { LONG.add(KEY(9, r)); LONG.add(KEY(10, r)); }
function nearestCell(x, z) { let best = null, bd = 1e9; for (const cr of CELLS) { const [cx, cz] = centre(cr), d = Math.hypot(cx - x, cz - z); if (d < bd) { bd = d; best = cr; } } return best; }
function route(from, to) { const s = KEY(...from), e = KEY(...to); if (s === e) return [from]; const prev = new Map([[s, null]]), q = [from];
  while (q.length) { const [c, r] = q.shift(); if (KEY(c, r) === e) break; for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = [c + dc, r + dr], k = KEY(...n); if (!PATH_CELLS.has(k) || prev.has(k)) continue; prev.set(k, [c, r]); q.push(n); } }
  if (!prev.has(e)) return [from, to]; const out = []; for (let k = e; k; ) { const cr = k.split(',').map(Number); out.unshift(cr); const p = prev.get(k); k = p ? KEY(...p) : null; } return out; }
// the way a figure walks from (x, z) to a standing place: along the cells' middles, kept to the right by 0.7 units, with the Long Walk's two
// columns walked as one wide path (the north-going side on the east and the south-going side on the west)
export function wayTo(x, z, tx, tz) { const a = nearestCell(x, z), b = nearestCell(tx, tz), cells = route(a, b); let pts = cells.map((cr) => { const [cx, cz] = centre(cr); return LONG.has(KEY(...cr)) ? [cellX(9.5), cz] : [cx, cz]; });
  pts = pts.filter((p, i) => i === 0 || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 0.05);
  // keep to the right of the direction of walking
  const off = pts.map((p, i) => { const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(pts.length - 1, i + 1)], dx = p1[0] - p0[0], dz = p1[1] - p0[1], d = Math.hypot(dx, dz) || 1, k = LONG.has(KEY(...toCell(p[0], p[1]))) ? 1.4 : 0.6; return [p[0] - dz / d * k, p[1] + dx / d * k]; });
  return [[x, z], ...off, [tx, tz]]; }

// ---- the crowd: 300 figures drawn by the shared crowd.js, each moved here ---------------------------------------------------------------------------
// state of figure i: at (x, z), heading h, a group id ('luna.in', 'w.drumCircle', 'stroll' ...), a spot index within that group, a way to walk
export function buildFlock(R, P, o = {}) {
  const N = 300, plan = crowdPlan(N, { groups: [{ at: [0, 0], count: N, rows: 15, gap: 0.6 }] }); const draw = buildCrowd(R, plan, { THREE, scale: 0.9, band: TEAL_BAND });
  // raised arms for those who stand on tiptoe outside a rope: two small blocks above the head
  const arms = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 0.34, 0.1), new THREE.MeshLambertMaterial({ color: '#f2cba4' }), N); arms.castShadow = true; R.add(arms);
  const F = Array.from({ length: N }, (_, i) => ({ i, x: 0, z: 0, h: 0, g: null, spot: -1, way: null, wi: 0, v: 2, stood: false, fan: false, tip: false, wait: 0, k: plan.figs[i].k, sway: hash(i, 9) * 6 }));
  // the fans of Luna Loop: 120 figures, spread through the crowd
  const order = F.map((f) => f.i).sort((a, b) => hash(a, 2) - hash(b, 2)); for (let j = 0; j < LUNA_FANS; j++) F[order[j]].fan = true;
  const taken = {}; for (const id of Object.keys(P)) taken[id] = { inside: [], outside: [] };
  const spotOf = (g) => { const [pid, part] = g.split('.'); const pl = P[pid]; return pl ? (part === 'out' ? pl.outside : pl.inside) : null; };
  const takenOf = (g) => { const [pid, part] = g.split('.'); return taken[pid] && taken[pid][part === 'out' ? 'outside' : 'inside']; };
  const free = (f) => { if (f.real && f.spot >= 0) { const t = takenOf(f.real); if (t && t[f.spot] === f.i) t[f.spot] = undefined; } f.spot = -1; f.stood = false; };
  const claim = (f) => { const list = spotOf(f.real), t = takenOf(f.real); if (!list || !t) return null; for (let k = 0; k < list.length; k++) if (t[k] === undefined) { t[k] = f.i; f.spot = k; return list[k]; } return null; };
  // which place a group stands at: 'luna.in' -> the stage Luna Loop is on
  let lunaStage = 'little'; const groupAt = (gid) => { const [p, part] = gid.split('.'); if (BOARD_PLACES.includes(p)) return `${stageOf(p, lunaStage)}.${part}`; return gid; };
  const target = (f) => { if (f.g === 'stroll') return null; const real = groupAt(f.g); const list = spotOf(real); if (!list) return null; return { real, list }; };
  // walking to a group: first to the back middle of the place, then to the first free spot from the front
  const sendTo = (f, gid) => { free(f); f.g = gid; f.stood = false; f.tip = false; f.arrive = false;
    if (gid === 'stroll') { strollOn(f); return; } const real = groupAt(gid), [pid] = real.split('.'), pl = P[pid]; const list = spotOf(real);
    const last = list[Math.min(list.length - 1, Math.max(0, Math.floor(list.length * 0.5)))] || [pl.face[0], pl.face[1]];
    const entry = real.endsWith('.out') ? (list[list.length - 1] || last) : (list.length ? list[list.length - 1] : last);
    f.way = wayTo(f.x, f.z, entry[0], entry[1]); f.wi = 0; f.v = Math.max(1.6, Math.min(7.5, pathLen(f.way) / 5.4)); f.real = real; };
  const strollOn = (f) => { const c = CELLS[Math.floor(Math.random() * CELLS.length)], [tx, tz] = centre(c); f.way = wayTo(f.x, f.z, tx + (Math.random() - 0.5) * 1.2, tz + (Math.random() - 0.5) * 1.2); f.wi = 0; f.v = 1.3 + hash(f.i, 4) * 0.5; };
  const pathLen = (w) => { let s = 0; for (let k = 1; k < w.length; k++) s += Math.hypot(w[k][0] - w[k - 1][0], w[k][1] - w[k - 1][1]); return s; };

  // the groups a desk wants: how many figures stand in each place, and how many stroll (BRIEF.md "The numbers"; ground/tip.js viral())
  function want(d) { const v = viral({ order: d.order, megaphone: d.megaphone, lunaStage: d.lunaStage, secondShow: d.secondShow }); const G = {};
    for (const p of v.places) { G[`${p.place}.in`] = p.inside; G[`${p.place}.out`] = p.outside; }
    const each = v.each >= 3 ? Math.floor(v.each) : 0; for (const id of OTHERS) G[`${id}.in`] = each; G.stroll = 300 - Object.values(G).reduce((a, b) => a + b, 0); return { G, v }; }

  // a new desk: figures who can stay where they are stay; the rest go to the nearest place that needs people. The front of each place is kept, the
  // back leaves first, and the fans of Luna Loop are the first to go inside her rope
  function setDesk(d, o2 = {}) { const oldStage = lunaStage; lunaStage = d.lunaStage; const { G } = want(d);
    // when Luna Loop changes stage, her and the Badgers' watchers walk to the new stages: their spots are given up and taken again
    if (oldStage !== lunaStage) for (const f of F) if (f.g && /^(luna|badgers)\./.test(f.g)) { free(f); f.g = null; }
    const members = {}; for (const f of F) if (f.g) (members[f.g] ||= []).push(f);
    const pool = []; for (const f of F) if (!f.g || !(f.g in G)) { free(f); f.g = null; pool.push(f); }
    // Luna Loop's inside: fans first
    const lin = members['luna.in'] || []; const fansWanted = Math.min(G['luna.in'], LUNA_FANS);
    const fansIn = lin.filter((f) => f.fan).length; if (fansIn < fansWanted) { for (const f of lin.filter((q) => !q.fan)) { free(f); f.g = null; pool.push(f); }
      let need = fansWanted - fansIn; const elsewhere = F.filter((f) => f.fan && f.g !== 'luna.in').sort((a, b) => (a.g === 'luna.out' ? -1 : 0) - (b.g === 'luna.out' ? -1 : 0) || (b.spot - a.spot));
      for (const f of elsewhere) { if (!need) break; if (!pool.includes(f)) { free(f); f.g = null; pool.push(f); } need--; } }
    for (const [gid, list] of Object.entries(members)) { if (!(gid in G)) continue; const keep = list.filter((f) => f.g === gid).sort((a, b) => (gid === 'luna.in' ? (a.fan ? 0 : 1) - (b.fan ? 0 : 1) : 0) || a.spot - b.spot);
      for (const f of keep.slice(G[gid])) { free(f); f.g = null; pool.push(f); } }
    const count = {}; for (const f of F) if (f.g) count[f.g] = (count[f.g] || 0) + 1;
    // fill: Luna Loop's inside with fans from the pool, then everything else with the nearest figures in the pool
    const fill = (gid, pick) => { let need = G[gid] - (count[gid] || 0); if (need <= 0) return; const real = groupAt(gid), [pid] = real.split('.'), c = P[pid] ? P[pid].face : [0, 0];
      const cand = pool.filter((f) => !f.g && pick(f)).sort((a, b) => Math.hypot(a.x - c[0], a.z - c[1]) - Math.hypot(b.x - c[0], b.z - c[1]));
      for (const f of cand.slice(0, need)) { sendTo(f, gid); count[gid] = (count[gid] || 0) + 1; } };
    fill('luna.in', (f) => f.fan); fill('luna.in', () => true);
    for (const gid of Object.keys(G)) if (gid !== 'stroll') fill(gid, (f) => (gid === 'luna.out' ? true : !f.fan || true));
    for (const f of pool) if (!f.g) sendTo(f, 'stroll');
    // those who stay but whose place moved (Luna Loop or the Badgers on a new stage) walk there
    for (const f of F) if (f.g && f.g !== 'stroll' && f.real !== groupAt(f.g)) sendTo(f, f.g);
    if (o2.instant) settleNow(); }
  // everybody straight to their places (for ?at= and for the start)
  function settleNow() { for (const f of F) { if (f.g === 'stroll') { const c = CELLS[(f.i * 7) % CELLS.length], [cx, cz] = centre(c); f.x = cx + (hash(f.i, 1) - 0.5) * 1.5; f.z = cz + (hash(f.i, 2) - 0.5) * 1.5; strollOn(f); continue; }
      if (!f.real) continue; const p = f.spot >= 0 ? spotOf(f.real)[f.spot] : claim(f); if (p) { f.x = p[0]; f.z = p[1]; f.stood = true; f.way = null; f.tip = f.real.endsWith('.out'); const pl = P[f.real.split('.')[0]]; f.h = Math.atan2(pl.face[0] - f.x, pl.face[1] - f.z); } } }

  // ---- moving, every picture ----
  const cellSize = 1.0, hashMap = new Map(); const hk = (x, z) => `${Math.floor(x / cellSize)},${Math.floor(z / cellSize)}`;
  const O = new THREE.Object3D(); let paused = false;
  function step(t, dt) { if (paused) dt = 0; dt = Math.min(dt, 0.05);
    hashMap.clear(); for (const f of F) { const k = hk(f.x, f.z); let b = hashMap.get(k); if (!b) hashMap.set(k, b = []); b.push(f); }
    if (dt > 0) for (const f of F) { if (f.stood || !f.way) { if (f.g === 'stroll' && !f.way) strollOn(f); continue; }
      const tgt = f.way[f.wi + 1]; if (!tgt) { arrive(f); continue; }
      let dx = tgt[0] - f.x, dz = tgt[1] - f.z, d = Math.hypot(dx, dz); if (d < 0.25) { f.wi++; continue; }
      dx /= d; dz /= d; let sp = f.v;
      // give way to whoever is close in front (a lower number gives way to nobody walking beside it, so two never wait for each other)
      const cx = Math.floor(f.x / cellSize), cz = Math.floor(f.z / cellSize); let near = 0, px = 0, pz = 0;
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { const list = hashMap.get(`${cx + a},${cz + b}`); if (!list) continue;
        for (const q of list) { if (q === f) continue; const ex = q.x - f.x, ez = q.z - f.z, e = Math.hypot(ex, ez); if (e > 0.62 || e < 1e-4) continue;
          const ahead = (ex * dx + ez * dz) / e; if (ahead > 0.35 && (q.stood || q.i < f.i || ahead > 0.9)) near = Math.max(near, ahead * (1 - e / 0.62));
          px -= ex / e * (0.62 - e); pz -= ez / e * (0.62 - e); } }
      if (near > 0) { f.wait += dt; sp *= f.wait > 1.2 ? 0.45 : Math.max(0, 1 - near * 1.6); } else f.wait = Math.max(0, f.wait - dt * 2);
      // a sideways step away from anybody too close, never back through a tent
      const side = Math.min(1.2, Math.hypot(px, pz)) * 2.2; let nx = f.x + (dx * sp + (side ? px / (Math.hypot(px, pz) || 1) * side * 0.5 : 0)) * dt, nz = f.z + (dz * sp + (side ? pz / (Math.hypot(px, pz) || 1) * side * 0.5 : 0)) * dt;
      if (blocked(o.obs, nx, nz) && !blocked(o.obs, f.x, f.z)) { nx = f.x + dx * sp * dt; nz = f.z + dz * sp * dt; }
      f.x = nx; f.z = nz; let want = Math.atan2(dx, dz), da = want - f.h; da = Math.atan2(Math.sin(da), Math.cos(da)); f.h += da * Math.min(1, dt * 9); }
    // drawing
    for (const f of F) { const k = f.k * (o.fig || 0.9), walking = !f.stood && f.way, bob = walking ? Math.abs(Math.sin(t * 7 + f.i)) * 0.05 : f.tip ? Math.abs(Math.sin(t * 6 + f.i)) * 0.14 : (f.cheer ? Math.abs(Math.sin(t * 6 + f.i)) * 0.12 : 0);
      const put = (m, y) => { O.position.set(f.x, (y + bob) * k, f.z); O.rotation.set(0, f.h + (f.stood && !f.tip ? Math.sin(t * 0.7 + f.sway) * 0.12 : 0), 0); O.scale.setScalar(k); O.updateMatrix(); m.setMatrixAt(f.i, O.matrix); };
      put(draw.legs, 0.31); put(draw.body, 0.9); put(draw.head, 1.36); O.position.set(f.x + Math.cos(f.h) * 0.24 * k, (0.78 + bob) * k, f.z - Math.sin(f.h) * 0.24 * k); O.updateMatrix(); draw.band.setMatrixAt(f.i, O.matrix);
      if (f.tip) { O.position.set(f.x, (1.72 + bob) * k, f.z); O.scale.setScalar(k); O.updateMatrix(); } else { O.scale.setScalar(0.0001); O.updateMatrix(); } arms.setMatrixAt(f.i, O.matrix); }
    for (const m of [draw.legs, draw.body, draw.head, draw.band, arms]) m.instanceMatrix.needsUpdate = true; }
  function arrive(f) { if (f.g === 'stroll') { f.way = null; return; } if (f.spot < 0) { const p = claim(f); if (!p) { sendTo(f, 'stroll'); return; } f.way = [[f.x, f.z], [p[0], p[1]]]; f.wi = 0; f.v = Math.max(1.4, f.v * 0.6); return; }
    f.stood = true; f.way = null; f.tip = f.real.endsWith('.out'); const pl = P[f.real.split('.')[0]]; f.h = Math.atan2(pl.face[0] - f.x, pl.face[1] - f.z); }

  // what the picture shows now, counted from the figures that have arrived: how many stand at each place, and the three counts
  function counted(d) { const at = {}; for (const f of F) if (f.stood && f.real && f.g && f.g !== 'stroll') { const pid = f.real.split('.')[0]; at[pid] = (at[pid] || 0) + 1; }
    const lunaAt = stageOf('luna', d.lunaStage); let outside = 0, fansIn = 0; for (const f of F) if (f.stood && f.real && f.real.endsWith('.out')) outside++;
    for (const f of F) if (f.stood && f.fan && f.real === `${lunaAt}.in`) fansIn++;
    let missed = LUNA_FANS - fansIn; if (d.secondShow) missed -= ROOMS[lunaAt]; missed = Math.max(0, missed);
    const nobody = OTHERS.filter((id) => (at[id] || 0) < 3).length; return { at, outside, missed, nobody, moving: F.some((f) => !f.stood && f.g !== 'stroll' && f.g) }; }
  return { F, draw, arms, setDesk, settleNow, step, counted, pause(on) { paused = on; }, get paused() { return paused; }, bandFans(on) { for (const f of F) if (f.fan) draw.bandColour(f.i, on ? SILVER : TEAL_BAND); },
    cheer(gid, on) { for (const f of F) if (f.real === gid) f.cheer = on; } }; }
