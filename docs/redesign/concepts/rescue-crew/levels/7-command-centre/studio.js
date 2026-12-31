// studio.js: the place of My Rescue Command Centre (../../game/PART-2-PLAN.md, sections 8.2 to 8.5): Beacon Station of Crisis Command, open like a doll's
// house, which the child paints, furnishes and lights. It keeps the creative world as plain data, builds the station from it at once, and lets the crew use
// what the child puts down. The buttons, the pointer and Florence's band are level.js. It changes nothing in the shared valley or in Crisis Command: every
// material it colours is a copy of its own. It holds no words.
import { THREE, cam, canvas, tw, wait, ease, glide, project, SPEED, resize } from '../../../level-kit/stage.js';
import { makeScene } from '../5-crisis-command/scene.js';
import { COLOURS, CORAL, STATION } from '../../valley/layout.js';
import { mat } from '../../valley/folk.js';
import { alive } from '../../valley/alive.js';
import { SOUND } from '../../valley/valley-sound.js';
import * as record from '../../valley/record.js';
import { build, extra, onWall, KINDS, EXTRAS } from './things.js';
import { drawEmblem, PICTURES, GROUNDS } from './emblem.js';

const F = STATION.floor;
export const CREW = { ...COLOURS, orange: '#e8823a', navy: '#2f4a8a', red: '#c8423a' };
export const BOARDS = [['coral', CORAL], ['pine', '#2f6a52'], ['sky', '#4a86c8'], ['plum', '#7a4a8a'], ['cream', '#efe4cc'], ['charcoal', '#4a5266']];
export const ROOM_PAINTS = [['built', null], ['sage', '#a8c4a0'], ['pale', '#bcd4e8'], ['rose', '#e8c0c0'], ['lilac', '#cdbfe6'], ['cream', '#efe4cc']];
export const MACHINE_PAINTS = [['built', null], ['white', '#f4f6fa'], ['graphite', '#3a3e48'], ['blue', '#3d78d8'], ['green', '#3c9a4c'], ['pink', '#e2649a']];
export const TIMES = { morning: { h: 8, lights: 0.4, night: 0, glow: 0.8 }, afternoon: { h: 14, lights: 0.3, night: 0, glow: 0.75 }, dusk: { h: 17, lights: 0.8, night: 0.6, glow: 1.4 }, night: { h: 20.5, lights: 1, night: 1, glow: 1.8 } };
export const MACHINES = ['tally', 'scout', 'trundle', 'plough', 'truck', 'van'], TALLY_ROOMS = ['call', 'bays', 'map', 'deck'];
// each place: its floor, its spots (floor 0 to 3, wall 4 and 5), the colour its boards were built in, who works there, and the built things that people walk round
// Seven spots were moved, each by less than the plan's one unit, after the first pictures (NOTES.md, "Part 2 stage 2 carried out")
export const ROOMS = {
  call: { y: 0, floor: [[-5.7, -2.5], [-4.05, 2.95], [-2.6, 2.3], [-5.5, 3.05]], wall: [-5.3, -2.9], built: '#e9d6b4', who: ['sam'], x: [-7.1, -1.95], solid: [[-5.05, -2.2, -3.55, 2.6], [-7.2, -3.4, -6.2, -2.2], [-7.1, 0.2, -5.9, 1.5]] },
  map: { y: F, floor: [[-6.6, 1.4], [-2.5, 2.4], [-2.4, -2.4], [-4.5, 2.7]], wall: [-6.4, -2.6], built: '#d8c8a8', who: ['ife'], x: [-7.1, -1.95], solid: [[-6.25, -2.0, -2.85, 0.8], [-7.2, 2.3, -6.4, 2.9]] },
  override: { y: F, floor: [[-1.2, 2.3], [1.2, 2.3], [-1.3, -2.0], [1.3, -2.0]], wall: [-1.2, 1.2], built: '#2f5a4a', who: ['lin'], x: [-1.65, 1.65], solid: [[-0.95, -1.5, 0.95, 0.4], [0.7, -1.1, 1.3, -0.4]] },
  hall: { y: 0, floor: [[-1.2, -2.4], [0.9, -2.6], [-1.3, 0.6], [-0.3, -0.9]], wall: [], built: '#c8ccd4', who: ['bo', 'kofi'], x: [-1.7, 10], solid: [[1.72, -1.4, 1.88, 3.5], [1.2, 1.0, 1.7, 1.3], [0.5, 1.4, 1.4, 2.9], [2.3, -2.8, 4.6, 3.4], [5.1, -3.1, 7.4, 2.4], [7.9, -2.7, 9.9, 1.9]] },
  deck: { y: F, floor: [[3.0, 2.2], [9.2, 2.2], [3.2, -2.4], [9.2, -2.2]], wall: [], built: CORAL, who: ['juno'], x: [2.05, 10], solid: [[5.7, -1.3, 7.5, 0.5]] },
};
const TURN = ['sam', 'juno', 'bo', 'kofi', 'lin', 'ife'], ROOM_OF = { sam: 'call', juno: 'deck', bo: 'hall', kofi: 'hall', lin: 'override', ife: 'map' };
const WALL_Z = -3.3, WALL_Y = 2.1;

export function makeStudio() {
  const X = makeScene(), { s, V, P, S, st } = X; X.barrier.visible = false; X.roomClocks.visible = false; X.piece.visible = false; V.bus.root.visible = false;
  // Nurse Lin has no place in Crisis Command. Here she works in the Override Room, so that every room has someone in it; and Kofi
  // stands further out than in the first build, because further in he hides one of the hall's spots;
  // Bo stands at the end of the partition, out of the crew hall's doorway and clear of the plough, whose side is at 2.33 when it stands out of its bay
  const HOME = { ...X.HOME, lin: [-1.35, F, 1.1, 0.5], kofi: [-1.35, 0, 3.6, 0.5], bo: [1.8, 0, 4.1, 0.35] }, POSE = { sam: 'write', bo: 'hold', kofi: 'stand', ife: 'point', juno: 'hold', lin: 'stand' }, DOG = [-6.55, 0, 2.5, 0.6];
  for (const n of TURN) P[n].root.visible = true;
  // four of the valley's lumps of old snow lie under the station and stood up through its floors; this page's own copy of them is drawn without those four
  { V.root.updateMatrixWorld(true); const M = new THREE.Matrix4(), v = new THREE.Vector3(), none = new THREE.Matrix4().makeScale(0, 0, 0); for (const m of V.root.children) if (m.isInstancedMesh && m.material.color && m.material.color.getHexString() === 'eef2fa') { for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, M); v.setFromMatrixPosition(M).applyMatrix4(m.matrixWorld); const x = v.x - STATION.at[0], z = v.z - STATION.at[1]; if (x > -7.4 && x < 10.4 && z > -3.6 && z < 3.6) m.setMatrixAt(i, none); } m.instanceMatrix.needsUpdate = true; } }
  const life = alive(s, V), hexOf = (m) => m && m.color ? `#${m.color.getHexString()}` : '';

  // ---- the boards that can be painted: each gets copies of its own, so that nothing outside the station changes colour ----
  const copies = new Map(), own = (m, tag) => { const k = `${m.material.uuid}/${tag}`; if (!copies.has(k)) copies.set(k, m.material.clone()); return (m.material = copies.get(k)); };
  const outside = new Set(), inside = { call: new Set(), map: new Set(), override: new Set(), hall: new Set(), deck: new Set() }, ALL = []; S.root.traverse((m) => { if (m.isMesh) ALL.push(m); });
  for (const m of ALL) { const hex = hexOf(m.material), board = !!m.material.map, p = m.position, q = m.geometry.parameters || {};
    if (board && hex === CORAL) { if (p.x > 2 && Math.abs(q.height - 1) < 0.01 && Math.abs(p.y - F - 0.5) < 0.01) inside.deck.add(own(m, 'deck')); else outside.add(own(m, 'out')); }
    else if (board && hex === ROOMS.call.built) { // the west wall is one piece over two floors: the upper part of it becomes the Map Room's
      const lo = p.y - q.height / 2, hi = p.y + q.height / 2; if (p.x < -7 && hi > F + 0.1) { if (lo >= F - 0.3) inside.map.add(own(m, 'map')); else { const up = m.clone(); up.geometry = new THREE.BoxGeometry(q.width, hi - F, q.depth); up.position.y = (hi + F) / 2; m.parent.add(up); inside.map.add(own(up, 'map')); m.geometry = new THREE.BoxGeometry(q.width, F - lo, q.depth); m.position.y = (lo + F) / 2; inside.call.add(own(m, 'call')); } } else inside.call.add(own(m, 'call')); }
    else if (board && hex === ROOMS.map.built) inside.map.add(own(m, 'map')); else if (board && hex === ROOMS.override.built) inside.override.add(own(m, 'ov')); else if (board && hex === ROOMS.hall.built) inside.hall.add(own(m, 'hall'));
    else if (!board && hex === '#d8c8a8' && m.parent === S.root && p.y < F && Math.abs(p.x) < 1.95) inside.hall.add(own(m, 'hall')); }   // the crew hall's own plain walls take the paint too, so that the place is one colour
  for (const set of [outside, ...Object.values(inside)]) for (const m of set) m.userData.built = hexOf(m);
  const paintSet = (set, hex) => { for (const m of set) m.color.set(hex || m.userData.built); };

  // ---- the machines' bodies ----
  const lambert = (m) => m && m.isMeshLambertMaterial, BODY = { tally: ['#1f5a45', '#174a38', '#2a6a52'], scout: ['#f4f6fa', '#e4e8ee'], trundle: [CORAL, '#b84a3c'], plough: [CORAL], truck: [CORAL], van: [CORAL] }, bodies = {}, tops = {}, small = [];
  for (const n of MACHINES) { const root = V[n].root, g = V[n].g || root.children[0], set = []; root.traverse((m) => { if (!m.isMesh || !lambert(m.material)) return; const i = BODY[n].indexOf(hexOf(m.material)), q = m.geometry.parameters || {}; if (i < 0 || (n === 'van' && q.width < 0.05)) return; m.material = m.material.clone(); set.push([m.material, i, BODY[n][i]]); }); bodies[n] = set;
    // the crew's small flag on Trundle and on each vehicle takes the emblem
    for (const c of g.children) if (c.isGroup && c.children.length === 2 && c.children[0].geometry.parameters.width < 0.04) small.push(c.children[1]);
    const cab = { plough: [4.6, 1.9, 2.0], truck: [5.2, 2.0, 2.3], van: [4.4, 1.5, 2.1] }[n]; tops[n] = { g, at: cab ? [0, 0.9 + cab[2] * 0.97 + 0.1, cab[0] / 2 - cab[1] / 2] : { tally: [0, 1.47, 0], scout: [0, 0.12, 0], trundle: [0, 0.99, -0.1] }[n], k: n === 'scout' ? 0.6 : 1, h: cab ? 0.9 + cab[2] : { tally: 1.47, scout: 0.12, trundle: 1.0 }[n], low: n === 'scout' ? -0.2 : 0 }; }

  // ---- the crew's colour and emblem ----
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return { c, x: c.getContext('2d'), t }; };
  const cloth = cv(480, 304), pen = cv(224, 288), fl = cv(192, 144), look = { mat: new THREE.MeshLambertMaterial({ color: '#1fa39a' }), pennant: new THREE.MeshLambertMaterial({ map: pen.t, side: THREE.DoubleSide }), flag: new THREE.MeshLambertMaterial({ map: fl.t, side: THREE.DoubleSide }) };
  S.flagpole.cloth.material.map = cloth.t; S.flagpole.cloth.material.needsUpdate = true; for (const m of small) m.material = look.flag;
  function drawCrew() { const colour = CREW[w.colour], e = { ...w.emblem, colour }; V.setColour(colour); S.flagpole.cloth.material.color.set('#ffffff'); S.beacon(true, colour); look.mat.color.set(colour);
    for (const [q, n, tint] of [[cloth, 236, 0], [pen, 176, 0], [fl, 128, 0]]) { const { x, c } = q; x.fillStyle = colour; x.fillRect(0, 0, c.width, c.height); x.save(); x.translate((c.width - n) / 2, (c.height - n) / 2 - (q === pen ? 16 : 0)); drawEmblem(x, n, { ...e, colour: shade(colour, 1.18) }); x.restore(); if (q === pen) { x.fillStyle = 'rgba(255,255,255,.85)'; x.fillRect(0, 0, c.width, 14); } q.t.needsUpdate = true; } document.documentElement.style.setProperty('--crew', colour); }
  const shade = (hex, k) => `#${new THREE.Color(hex).multiplyScalar(k).getHexString()}`;

  // ---- the hour, the snow and the lights ----
  let now = { ...TIMES.afternoon }, timeN = 0; const applyTime = () => { V.setHour(now.h); S.lights(now.lights); S.night(now.night); const m = Math.round(now.h * 60); S.setTime(Math.floor(m / 60), m % 60); };
  function setTime(k, glideIt) { w.time = k; const id = ++timeN, a = { ...now }, b = TIMES[k], late = k === 'dusk' || k === 'night'; V.lightAll(late ? 1 : 0, !glideIt); if (!late) { V.light('bakery', 1, !glideIt); V.light('keeper', 1, !glideIt); } V.lamps(late ? 1 : 0, !glideIt);
    if (!glideIt) { now = { ...b }; applyTime(); return Promise.resolve(); } return tw(1.2, (f) => { if (id !== timeN) return; const e = ease(f); for (const q in b) now[q] = a[q] + (b[q] - a[q]) * e; applyTime(); }); }
  const setSnow = (on) => { w.snow = on; V.setSnowfall(on ? 0.35 : 0); };

  // ---- the things in the rooms: live[room][spot] ----
  const live = { call: {}, map: {}, override: {}, hall: {}, deck: {} }, gone = new THREE.Group(); gone.visible = false; let lastNew = 0;
  const spotAt = (room, i) => { const R = ROOMS[room]; return i < 4 ? [R.floor[i][0], R.y + (R.y ? 0.06 : 0.05), R.floor[i][1]] : [R.wall[i - 4], R.y + WALL_Y, WALL_Z]; };
  const TOY = { rug: 'flag', plant: 'flag', armchair: 'thing', shelf: 'thing', lamp: 'rattle', bed: 'flag', trolley: 'rattle', radio: 'rattle', lights: 'rattle', pennant: 'flag' };
  function stand(room, kind, spot, order = ++lastNew) { const o = build(kind, look), p = spotAt(room, spot); o.g.position.set(...p); S.root.add(o.g); Object.assign(o, { room, spot, order, user: null }); o.toy = life.add(o.inner, TOY[kind], (ev) => { if (kind === 'radio' && ev === 'click') SOUND.radio('toy'); }); live[room][spot] = o; return o; }
  function away(o) { delete live[o.room][o.spot]; S.root.remove(o.g); o.toy.obj = gone; o.dead = true; }
  const listOf = (room) => Object.values(live[room]).sort((a, b) => a.order - b.order), every = () => Object.keys(live).flatMap(listOf);
  // the floor above comes down to the vehicles' roofs, so a vehicle stands with its cab out in front of its bay while its own view is open and as long as it wears something on top
  const OUT = 3.5, out = { plough: 0, truck: 0, van: 0 }; function bay(n, atOnce) { if (!(n in out)) return; const to = view === n || w.machines[n].extra !== 'none' ? 1 : 0, from = out[n], x = X.BAY[n], q = (k) => { const z = -0.4 + OUT * k, p = st(x, 0.04, z); V[n].at(...p); }; if (from === to) return; out[n] = to; if (atOnce) { q(to); return; } SOUND.whirr(); tw(0.9, (k) => { if (out[n] === to) q(from + (to - from) * ease(k)); }); }
  const worn = {}; function wear(n, kind) { if (worn[n]) { worn[n].g.parent.remove(worn[n].g); worn[n].toy.obj = gone; delete worn[n]; } w.machines[n].extra = kind; bay(n, building); if (kind === 'none') return; const o = extra(kind, look), t = tops[n]; o.g.position.set(...t.at); o.g.scale.setScalar(t.k); t.g.add(o.g); o.toy = life.add(o.inner, kind === 'lamp' ? 'rattle' : 'flag'); worn[n] = o; }
  function paintMachine(n, i) { w.machines[n].paint = i; const hex = MACHINE_PAINTS[i][1]; for (const [m, k, built] of bodies[n]) m.color.set(!hex ? built : k ? shade(hex, 0.85) : hex); }

  // ---- the world as plain data ----
  const crew = record.get('crew') || {}, first = () => ({ v: 1, colour: CREW[crew.colour] ? crew.colour : 'teal', emblem: { picture: PICTURES.includes(crew.emblem) ? crew.emblem : 'lantern', ground: 'round' }, boards: 0, time: 'afternoon', snow: true,
    rooms: Object.fromEntries(Object.keys(ROOMS).map((r) => [r, { paint: 0, things: [] }])), machines: Object.fromEntries(MACHINES.map((n) => [n, { paint: 0, extra: 'none', ...(n === 'tally' ? { room: 'call' } : {}) }])) });
  let w = first(), building = false, view = 'whole';
  const read = () => ({ v: 1, colour: w.colour, emblem: { ...w.emblem }, boards: w.boards, time: w.time, snow: w.snow, rooms: Object.fromEntries(Object.keys(ROOMS).map((r) => [r, { paint: w.rooms[r].paint, things: listOf(r).map((o) => ({ kind: o.kind, spot: o.spot })) }])), machines: JSON.parse(JSON.stringify(w.machines)) });
  // the order in which things were put down over all the rooms is kept in the room's own list only, so after a reload the bed that Maple uses is the last one of the ground floor's rooms in the plan's order
  function write(d) { building = true; const b = first(), pick = (v, list, el) => (list.includes(v) ? v : el), n6 = (v) => (v >= 0 && v < 6 ? Math.floor(v) : 0); d = d && typeof d === 'object' ? d : b; settle(); for (const o of every()) away(o);
    w = { ...b, colour: CREW[d.colour] ? d.colour : b.colour, emblem: { picture: pick(d.emblem?.picture, PICTURES, b.emblem.picture), ground: pick(d.emblem?.ground, GROUNDS, 'round') }, boards: n6(d.boards), time: TIMES[d.time] ? d.time : 'afternoon', snow: d.snow !== false };
    drawCrew(); paintSet(outside, BOARDS[w.boards][1]); setTime(w.time); setSnow(w.snow);
    for (const r of Object.keys(ROOMS)) { const q = d.rooms?.[r] || {}; paintRoom(r, n6(q.paint)); for (const t of q.things || []) if (KINDS.includes(t.kind) && t.spot >= 0 && t.spot < 4 + ROOMS[r].wall.length && onWall(t.kind) === t.spot > 3 && !live[r][t.spot]) stand(r, t.kind, t.spot); }
    for (const n of MACHINES) { const q = d.machines?.[n] || {}; paintMachine(n, n6(q.paint)); wear(n, pick(q.extra, EXTRAS, 'none')); } w.machines.tally.room = pick(d.machines?.tally?.room, TALLY_ROOMS, 'call'); X.tallyAt(w.machines.tally.room); mapleGoes(true); building = false; }
  function paintRoom(r, i) { w.rooms[r].paint = i; paintSet(inside[r], ROOM_PAINTS[i][1]); }

  // ---- walking: the shortest way round the built things and the furniture, on squares of a quarter of a unit ----
  const G = 0.25; function route(y, a, b, r = 0.3, dog = false) { const x0 = -7, x1 = 10, z0 = -3.1, z1 = y > 1 ? 3.3 : 4.9, nx = Math.round((x1 - x0) / G) + 1, nz = Math.round((z1 - z0) / G) + 1, bad = new Uint8Array(nx * nz), rects = [];
    for (const [k, R] of Object.entries(ROOMS)) if (R.y === y) { rects.push(...R.solid); for (const o of Object.values(live[k])) if (o.spot < 4 && o.kind !== 'rug' && !(dog && o.kind === 'bed')) { const [x, z] = R.floor[o.spot], h = o.kind === 'bed' ? 0.6 : 0.42; rects.push([x - h, z - 0.4, x + h, z + 0.4]); } }
    for (const [wx, d0, d1] of [[-1.8, -2.2, -1.1], [1.8, -2.6, -1.4]]) rects.push([wx - 0.08, -3.4, wx + 0.08, d0 + r - 0.05], [wx - 0.08, d1 - r + 0.05, wx + 0.08, 3.5]);
    for (const [ax, az, bx, bz] of rects) for (let i = Math.max(0, Math.ceil((ax - r - x0) / G)); i <= Math.min(nx - 1, (bx + r - x0) / G); i++) for (let j = Math.max(0, Math.ceil((az - r - z0) / G)); j <= Math.min(nz - 1, (bz + r - z0) / G); j++) bad[i * nz + j] = 1;
    const cell = ([x, z]) => Math.max(0, Math.min(nx - 1, Math.round((x - x0) / G))) * nz + Math.max(0, Math.min(nz - 1, Math.round((z - z0) / G))), at = (c) => [x0 + Math.floor(c / nz) * G, z0 + (c % nz) * G], A = cell(a), B = cell(b), free = (c) => !bad[c] || c === B || Math.hypot(at(c)[0] - a[0], at(c)[1] - a[1]) < 0.7 || Math.hypot(at(c)[0] - b[0], at(c)[1] - b[1]) < 0.55;
    const from = new Int32Array(nx * nz).fill(-1), dist = new Float32Array(nx * nz).fill(1e9), open = [A]; dist[A] = 0; from[A] = A;
    while (open.length) { let k = 0; for (let i = 1; i < open.length; i++) if (dist[open[i]] < dist[open[k]]) k = i; const c = open.splice(k, 1)[0]; if (c === B) break; const i = Math.floor(c / nz), j = c % nz; for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { if ((!u && !v) || i + u < 0 || i + u >= nx || j + v < 0 || j + v >= nz) continue; const q = (i + u) * nz + j + v; if (!free(q) || (u && v && (!free((i + u) * nz + j) || !free(i * nz + j + v)))) continue; const d = dist[c] + Math.hypot(u, v); if (d < dist[q] - 1e-6) { dist[q] = d; from[q] = c; open.push(q); } } }
    if (from[B] < 0) return null; const p = [b]; for (let c = from[B]; c !== A; c = from[c]) p.unshift(at(c)); p.unshift(a);
    // straight stretches become one step each
    const out = [p[0]]; for (let i = 1; i < p.length - 1; i++) { const q = out[out.length - 1], d1 = Math.atan2(p[i][0] - q[0], p[i][1] - q[1]), d2 = Math.atan2(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]); if (Math.abs(d1 - d2) > 0.02) out.push(p[i]); } out.push(p[p.length - 1]); return out; }
  const lengthOf = (p) => p.reduce((n, q, i) => n + (i ? Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0);

  // ---- the crew use what the child puts down (section 8.4) ----
  let gen = 0, turn = 0, busy = false, resting = false; const mugs = {};
  const put = (n) => { const [x, y, z, a] = HOME[n], p = P[n]; p.stop(); p.at(...st(x, y, z)).face(a).pose(POSE[n]).look(null); p.root.visible = true; if (mugs[n]) mugs[n].visible = false; if (n === 'sam' && samChair.parent !== P.sam.root) { P.sam.root.add(samChair); samChair.position.set(0, 0, 0); samChair.rotation.set(0, 0, 0); } };
  // Sam's wheelchair: when Sam moves over into the armchair it waits beside it
  const samChair = P.sam.root.children.find((c) => c.isGroup && c !== P.sam.body);
  function settle() { gen++; busy = false; for (const o of every()) { o.user = null; o.use(false); } for (const n of TURN) put(n); V.trundle.root.visible = V.scout.root.visible = V.tally.root.visible = true; }
  async function goTo(n, y, to, me) { const p = P[n], a = [p.root.position.x - STATION.at[0], p.root.position.z - STATION.at[1]], way = route(y, a, to) || [a, to], speed = n === 'sam' ? 1.1 : 1.2; if (lengthOf(way) < 0.1) return true; if (n === 'sam') p.pose('sit');
    p.walk(way.map(([x, z]) => { const q = st(x, 0, z); return [q[0], q[2]]; }), speed * SPEED, false); const end = way[way.length - 1], limit = lengthOf(way) / speed + 3; let t = 0; const t0 = performance.now(); while (t < limit) { await wait(0.1); t = (performance.now() - t0) / 1000 * SPEED; if (me !== gen) return false; if (Math.hypot(p.root.position.x - STATION.at[0] - end[0], p.root.position.z - STATION.at[1] - end[1]) < 0.03 || t > lengthOf(way) / speed + 0.6) break; }
    p.stop(); p.at(...st(end[0], y, end[1])); return true; }
  const USE = { rug: [0, 0, 1], plant: [0.1, 0.72, 3.5, 'hold'], armchair: [0, 0.12, 3.5, 'sit'], shelf: [0, 0.72, 3.5, 'point'], lamp: [0.45, 0.25, 3.5], trolley: [0, 0.68, 3.5, 'mug'], radio: [0, 0.7, 3.5] };
  function mugFor(n) { if (P[n].look.mug) return; if (!mugs[n]) { const g = new THREE.Group(), b = (x, y, a, h, d, c) => { const m = new THREE.Mesh(new THREE.BoxGeometry(a, h, d), mat(c)); m.position.set(x, y, 0); g.add(m); }; g.position.set(0, -0.82, 0.1); b(0, -0.06, 0.17, 0.2, 0.17, '#f2ece0'); b(0.11, -0.05, 0.04, 0.1, 0.05, '#f2ece0'); b(0, 0.04, 0.13, 0.02, 0.13, '#6a3a1a'); P[n].arms[1].add(g); mugs[n] = g; } mugs[n].visible = true; }
  async function use(n, o) { const me = gen, p = P[n], R = ROOMS[o.room], [dx, dz, sec, pose] = USE[o.kind], [x, z] = R.floor[o.spot], behind = z > 1.9 && dz > 0.5; let at = [x + dx, z + (behind ? -dz : dz)]; busy = true;
    if (R.solid.some(([x0, z0, x1, z1]) => at[0] > x0 - 0.3 && at[0] < x1 + 0.3 && at[1] > z0 - 0.3 && at[1] < z1 + 0.3)) at = [x + 0.85, z];   // nobody stands inside a built thing: beside it, on its east side
    o.user = n; const ok = () => me === gen && !o.dead;
    if (await goTo(n, R.y, at, me) && ok()) { sit(n, o, at, pose, behind); const t0 = performance.now(); while (ok() && (performance.now() - t0) / 1000 * SPEED < sec) await wait(0.1);
      if (me === gen) { o.use(false); if (mugs[n]) mugs[n].visible = false; p.pose(n === 'sam' ? 'sit' : 'stand').look(null); if (n === 'sam') { P.sam.root.add(samChair); samChair.position.set(0, 0, 0); samChair.rotation.set(0, 0, 0); }
        // a pennant close by on the wall: the person looks up at it for a moment
        const pn = listOf(o.room).find((q) => q.kind === 'pennant' && Math.abs(ROOMS[o.room].wall[q.spot - 4] - at[0]) < 1.8); if (pn && ok()) { p.face(Math.PI * 0.85).look(st(ROOMS[o.room].wall[pn.spot - 4], R.y + WALL_Y, WALL_Z)); await wait(1.4); if (me === gen) p.look(null); } } }
    if (me === gen) await goTo(n, R.y, [HOME[n][0], HOME[n][2]], me); if (me === gen) { put(n); busy = false; o.user = null; } }
  function sit(n, o, at, pose, behind) { const p = P[n], R = ROOMS[o.room], [x, z] = R.floor[o.spot]; if (o.kind === 'armchair') { p.at(...st(x, R.y + 0.06, z + 0.05)).face(0).pose('sit').smile(3); if (n === 'sam') { S.root.add(samChair); samChair.position.set(x + (x > -4 ? -1 : 1) * 1.0, R.y + 0.05, z + 0.15); samChair.rotation.set(0, 0.5, 0); } }
    else { p.at(...st(at[0], R.y, at[1])); if (o.kind === 'rug' || o.kind === 'lamp') p.face(0); else p.face(behind ? 0.5 : Math.PI + (n.length % 2 ? 0.7 : -0.7)); if (pose) p.pose(pose); if (o.kind === 'mug' || pose === 'mug') { mugFor(n); p.face(0.3); } p.look(o.kind === 'lamp' ? null : st(x, R.y + (o.kind === 'rug' ? 0 : 0.7), z + (o.kind === 'rug' ? 0.4 : 0))); p.smile(3); }
    o.use(true); if (o.kind === 'radio') SOUND.radio('toy'); if (o.kind === 'trolley') SOUND.clink(); }
  async function everySeven() { for (;;) { await wait(7); if (busy || resting) continue; for (let i = 0; i < TURN.length; i++) { const n = TURN[(turn + i) % TURN.length], here = P[n].root.position, o = listOf(ROOM_OF[n]).filter((q) => USE[q.kind] && !q.user).sort((a, b) => far(a, here) - far(b, here))[0]; if (!o) continue; turn = (turn + i + 1) % TURN.length; use(n, o); break; } } }
  const far = (o, p) => { const q = o.g.getWorldPosition(new THREE.Vector3()); return Math.hypot(q.x - p.x, q.z - p.z); };
  function notice(o) { for (const n of ROOMS[o.room].who) { const p = P[n], q = st(...spotAt(o.room, o.spot)); if (o.user === n) continue; p.look([q[0], q[1] + 0.5, q[2]]).nod(); setTimeout(() => { if (!resting) p.look(null); }, 1700); } SOUND.hm(); }

  // ---- Maple and her bed ----
  let dogN = 0, dogUp = false; const bedOf = () => every().filter((o) => o.kind === 'bed').sort((a, b) => b.order - a.order);
  async function mapleGoes(atOnce) { const id = ++dogN, D = V.maple, beds = bedOf(), b = beds.find((o) => ROOMS[o.room].y === 0), [x, z] = b ? ROOMS[b.room].floor[b.spot] : [DOG[0], DOG[2]], y = b ? 0.2 : 0, turnTo = b ? Math.PI / 2 : DOG[3]; dogUp = !!beds[0] && ROOMS[beds[0].room].y > 0;
    const here = [D.root.position.x - STATION.at[0], D.root.position.z - STATION.at[1]], lie = () => { D.at(...st(x, y, z)).face(turnTo).lie(true); D.wagNow(); }; if (atOnce || Math.hypot(here[0] - x, here[1] - z) < 0.05) { D.at(...st(x, y, z)).face(turnTo).lie(true); return; }
    const p = route(0, here, [x, z], 0.34, true) || [here, [x, z]]; D.lie(false); for (let i = 1; i < p.length; i++) { const [ax, az] = p[i - 1], [bx, bz] = p[i], a = Math.atan2(bx - ax, bz - az), a0 = D.root.rotation.y, da = Math.atan2(Math.sin(a - a0), Math.cos(a - a0)), len = Math.hypot(bx - ax, bz - az); await tw(len / 1.5, (k) => { if (id !== dogN) return; D.at(...st(ax + (bx - ax) * k, 0.03 + Math.abs(Math.sin(k * len * 9)) * 0.04, az + (bz - az) * k)).face(a0 + da * Math.min(1, k * len * 3)); }); if (id !== dogN) return; } lie(); }

  // ---- the glowing places ----
  const spotM = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffdf3d').multiplyScalar(1.6), transparent: true, opacity: 0.92, depthWrite: false }), rimM = new THREE.MeshBasicMaterial({ color: '#1d2433' }), hid = new THREE.MeshBasicMaterial({ visible: false }), glowing = []; let over = null;
  function mark(room, i) { const g = new THREE.Group(), wallS = i > 3, p = spotAt(room, i); S.root.add(g); if (wallS) { const b = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.2, 0.04), spotM), r = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.28, 0.02), rimM); b.position.z = 0.06; r.position.z = 0.03; g.add(r, b); g.position.set(p[0], p[1], p[2]); } else { const r = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.02, 0.98), rimM), b = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.03, 0.9), spotM); b.position.y = 0.012; g.add(r, b); g.position.set(p[0], p[1] + 0.02, p[2]); }
    const h = new THREE.Mesh(wallS ? new THREE.BoxGeometry(2.0, 1.0, 0.3) : new THREE.BoxGeometry(1.1, 0.5, 1.1), hid); h.position.y = wallS ? 0 : 0.2; g.add(h); glowing.push({ g, h, room, spot: i }); }
  function ringAt(room) { const [x, y, z] = X.TALLY[room], g = new THREE.Group(), t = (r, m) => { const q = new THREE.Mesh(new THREE.TorusGeometry(0.85, r, 8, 40), m); q.rotation.x = Math.PI / 2; g.add(q); return q; }; t(0.1, spotM); t(0.13, rimM).scale.z = 0.4; g.position.set(x, y + 0.12, z); S.root.add(g); const h = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.6, 1.9), hid); h.position.y = 0.7; g.add(h); glowing.push({ g, h, tally: room }); }
  function glow(what) { for (const o of glowing) S.root.remove(o.g); glowing.length = 0; over = null; if (!what) return; if (what === 'tally') { TALLY_ROOMS.forEach(ringAt); return; } const { room, wall } = what; for (let i = wall ? 4 : 0; i < (wall ? 4 + ROOMS[room].wall.length : 4); i++) if (!live[room][i]) mark(room, i); }
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), aim = (e) => { const r = canvas.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(v2, cam); };
  function pickSpot(e) { aim(e); let b = null, d = 1e9; for (const o of glowing) { o.h.updateWorldMatrix(true, false); const q = ray.intersectObject(o.h, false)[0]; if (q && q.distance < d) { d = q.distance; b = o; } } over = b; return b; }
  function pickThing(e, room) { aim(e); let b = null, d = 1e9; for (const o of listOf(room)) { const q = ray.intersectObject(o.g, true)[0]; if (q && q.distance < d) { d = q.distance; b = o; } } return b; }
  const plane = new THREE.Plane(), v3 = new THREE.Vector3(); function carry(o, e) { if (!e) { o.g.position.set(...spotAt(o.room, o.spot)); return; } aim(e); const R = ROOMS[o.room]; if (o.spot > 3) plane.set(new THREE.Vector3(0, 0, 1), -(WALL_Z + 0.1 + STATION.at[1])); else plane.set(new THREE.Vector3(0, 1, 0), -(st(0, R.y, 0)[1] + 0.2)); if (!ray.ray.intersectPlane(plane, v3)) return; const x = Math.max(R.x[0] + 0.5, Math.min(R.x[1] - 0.5, v3.x - STATION.at[0])); if (o.spot > 3) o.g.position.set(x, Math.max(R.y + 1.2, Math.min(R.y + 2.7, v3.y - st(0, 0, 0)[1])), WALL_Z + 0.1); else o.g.position.set(x, R.y + 0.2, Math.max(-3, Math.min(3, v3.z - STATION.at[1]))); }

  // ---- the views ----
  const C = (e, a, fov) => ({ eye: st(...e), at: st(...a), fov }), VIEWS = { whole: { ...X.CAMS.station },
    // Crisis Command's own room cameras stand inside the rooms and leave the front half of each floor out of the picture, so each stands further back here, on the open side (NOTES.md)
    call: C([-7.1, 3.2, 6.2], [-4.9, 0.4, 0], 46), map: C([-4.1, F + 2.9, 7.4], [-4.5, F + 0.95, 0], 46), deck: C([6.1, F + 2.6, 7.4], [6.1, F + 0.9, 0], 46), hall: C([0.2, 4.0, 8.4], [-0.2, 0.6, -0.8], 46), override: C([0, F + 2.6, 7.2], [0, F + 1.1, 0], 42),
    photo: C([-3, 2.4, 24], [1.2, 4.6, 0], 43) };
  // a machine view stands as the plan says, with the picture's middle raised a little so that what the machine wears is whole in it; where Tally stands close by a wall on its left it is seen from its right (Trundle too, because Bo stands on its left), and from higher, over the furniture
  function machineView(n) { const r = V[n].root.position, q = tops[n], car = n in out, x = r.x - STATION.at[0], y = r.y - st(0, 0, 0)[1], z = car ? -0.4 + OUT : r.z - STATION.at[1], tal = n === 'tally', wallBy = tal && x < 0;
    return C([x + (wallBy ? -0.7 : n === 'trundle' ? -0.9 : 0.9), y + q.h + (tal ? 1.5 : n === 'trundle' ? 1.1 : 0.6), z + (car ? 6.5 + 2.3 : n === 'trundle' ? 4.4 : 3.4)], [x, y + (q.h + q.low) / 2 + (car ? 0.45 : n === 'scout' ? 0.15 : 0.35), z + (car ? 1.2 : 0)], car ? 44 : 40); }
  const viewOf = (k) => VIEWS[k] || machineView(k), light = (v) => { V.setCentre([(v.eye[0] + v.at[0]) / 2, (v.eye[2] + v.at[2]) / 2], view === 'whole' || view === 'photo' ? 24 : 14); applyTime(); };
  function look2(k, sec = 0.9) { const was = view; view = k; bay(was); bay(k); const v = viewOf(k); light(v); if (!sec) { Object.assign(s, v); return Promise.resolve(); } return glide(v, sec); }

  // ---- the crew photograph (section 8.5) ----
  const LINE = ['ife', 'sam', 'kofi', 'bo', 'juno', 'lin'], lampsInWay = V.root.children.filter((l) => l.isGroup && l.children.length === 4 && Math.abs(l.children[1].position.y - 3.3) < 0.01 && l.position.z > st(0, 0, 6)[2] && l.position.z < st(0, 0, 26)[2] && Math.abs(l.position.x - st(0, 0, 0)[0]) < 14);
  // the plan's line, 9 units in front, stands just behind the lane's fence; it is 1.5 units further forward, so that the fence does not cross the crew
  const PH = { z: STATION.front + 10.5, x0: -5.2 }, yardAt = (x, z) => { const q = st(x, 0, z); return [q[0], V.groundAt(q[0], q[2]), q[2]]; }; let headOn = false;
  const heads = (on) => { headOn = on; for (const n of ['plough', 'truck', 'van']) V[n].lamps(on); }; heads(false);
  async function gather() { settle(); resting = true; const me = gen; glow(null); for (const l of lampsInWay) l.visible = false; heads(true); dogN++; const eye = VIEWS.photo.eye; const pad = [...X.PAD]; V.scout.fly(true); V.scout.lamp(true);
    LINE.forEach((n, i) => { const x = PH.x0 + i * 1.5, a = yardAt(x + 0.6, PH.z - 3.2), b = yardAt(x, PH.z); P[n].at(...a).pose(n === 'sam' ? 'sit' : 'stand'); P[n].walk([[a[0], a[2]], [b[0], b[2]]], (Math.hypot(b[0] - a[0], b[2] - a[2]) / 1.7) * SPEED, false); });
    V.maple.lie(false); const t0 = yardAt(PH.x0 - 1.5, PH.z); V.tally.at(...yardAt(PH.x0 - 1.5, PH.z - 3)); const m0 = yardAt(PH.x0 + 2.6, PH.z - 1.5), m1 = yardAt(PH.x0 + 3.0, PH.z + 1.5);
    void tw(1.6, (k) => { if (me !== gen) return; const e = ease(k); V.scout.at(...st(pad[0] - 1.9 * e, pad[1] + 4.4 * e, pad[2] + 2.4 * e)).face(-0.3 * e); const q = yardAt(PH.x0 - 1.5, PH.z - 3 + 3 * e); V.tally.at(...q).face(0); V.maple.at(m0[0] + (m1[0] - m0[0]) * e, m0[1] + (m1[1] - m0[1]) * e, m0[2] + (m1[2] - m0[2]) * e).face(0.2); }); void t0;
    await look2('photo', 1.6); if (me !== gen) return false; await wait(0.25); if (me !== gen) return false; LINE.forEach((n, i) => { const q = yardAt(PH.x0 + i * 1.5, PH.z), p = P[n]; p.stop(); p.at(...q).face(Math.atan2(eye[0] - q[0], eye[2] - q[2])).look(eye); p.wave(5).smile(9); }); V.maple.face(Math.atan2(eye[0] - m1[0], eye[2] - m1[2])); V.maple.wagNow(); await wait(1.5); return me === gen; }
  const snap = () => { resize(); const c = document.createElement('canvas'), k = Math.min(1, 1040 / canvas.width); c.width = Math.round(canvas.width * k); c.height = Math.round(canvas.height * k); c.getContext('2d').drawImage(canvas, 0, 0, c.width, c.height); return c; };
  function home() { settle(); resting = false; for (const l of lampsInWay) l.visible = true; heads(false); V.scout.fly(false); V.scout.lamp(false); V.scout.at(...st(...X.PAD)).face(0.3); X.tallyAt(w.machines.tally.room); mapleGoes(true); }

  // ---- moving Tally ----
  async function moveTally(room) { w.machines.tally.room = room; SOUND.whirr(); await tw(1.4, (k) => X.tallyTo(room, ease(k))); X.tallyAt(room); }

  s.tick = (t, dt) => { V.tick(t, dt, cam.position); for (const r of Object.values(live)) for (const k in r) r[k].tick(t, dt * SPEED, now.glow); for (const n in worn) worn[n].tick(t, dt); spotM.opacity = 0.8 + Math.sin(t * 3) * 0.12; for (const o of glowing) o.g.scale.setScalar(o === over ? 1.12 : 1); if (dogUp) V.maple.head.rotation.x = -0.45; };
  const rectOf = () => canvas.getBoundingClientRect(), onPage = (x, y, z) => project(...st(x, y, z), rectOf());
  return { X, s, camera: cam, V, P, S, st, life, read, write, first, CREW, w: () => w, live, listOf, look2, glow, glowing, pickSpot, pickThing, carry, setTime, setSnow, paintRoom, paintMachine, wear, moveTally, gather, snap, home, notice, mapleGoes, settle, use,
    firstPaint: Object.fromEntries(MACHINES.map((n) => [n, BODY[n][0]])), pose(n, o) { const [x, z] = ROOMS[o.room].floor[o.spot], u = USE[o.kind]; o.user = n; sit(n, o, [x + u[0], z + u[1]], u[3], false); },
    begin() { everySeven(); }, get view() { return view; }, get busy() { return busy; }, rest(on) { resting = on; },
    setCrew(o) { if (o.colour) w.colour = o.colour; if (o.picture) w.emblem.picture = o.picture; if (o.ground) w.emblem.ground = o.ground; drawCrew(); }, setBoards(i) { w.boards = i; paintSet(outside, BOARDS[i][1]); },
    place(room, kind, spot) { const o = stand(room, kind, spot); SOUND.clunk('task'); notice(o); if (kind === 'bed') mapleGoes(); return o; }, lift(o) { const bed = o.kind === 'bed'; away(o); SOUND.rustle('task'); if (bed) mapleGoes(); },
    shift(o, spot) { delete live[o.room][o.spot]; o.spot = spot; o.order = ++lastNew; o.dead = false; live[o.room][spot] = o; o.g.position.set(...spotAt(o.room, spot)); SOUND.clunk('task'); notice(o); if (o.kind === 'bed') mapleGoes(); },
    spotPoint: (room, i, h = 0) => { const [x, y, z] = spotAt(room, i); return onPage(x, y + h, z); }, tallyPoint: (r) => { const [x, y, z] = X.TALLY[r]; return onPage(x, y + 0.3, z); }, machinePoint: (n) => { const p = V[n].root.position; return project(p.x, p.y + (tops[n].h + tops[n].low) / 2, p.z, rectOf()); }, point: onPage };
}
