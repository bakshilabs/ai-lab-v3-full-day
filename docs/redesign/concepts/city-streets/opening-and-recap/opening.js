// City Streets, the opening: "The district opens" (minutes 0 to 7). A playable piece. Every word for children is a placeholder.
// The child rides the first bus into the district, looks at its six places from the direction board, finds that Florence changes nothing until
// she is given a goal, tries two or three goals at the crossroads, and chooses the goal Florence starts with. That goal is written to the record.
// The town is the shared district in its car town look (better: 0). East is +x and south is +z; the crossroads is at (0, 0).
import { ui, btn, setPlace, $ } from '../../level-kit/shell.js';
import { newScene, setScene, start, plate, glowMarks, hitBox, project, hover, SPEED, cur } from '../../level-kit/stage.js';
import { frame } from '../../level-kit/blocks.js';
import { beep, chime, jingle } from '../../level-kit/sound.js';
import { glass } from '../../discovery/discovery.js'; import { DISCOVERIES } from '../district/discoveries.js';   // the discovery glass in Florence's band (../game/PART-2-PLAN.md, section 3)
import { speakable } from '../../explorer/speak.js';   // the yellow button that reads the three results aloud
import { trial, bright } from '../game/engage-round.js';   // the music that listens (../game/ENGAGE-NOTES.md)
import { buildDistrict, districtLook } from '../district/district.js';
import { tag } from '../alive/alive.js'; import { aliveDistrict, looseThing } from '../alive/district-things.js';   // everything a child sees responds (../ALIVE-PLAN.md)
import { B, blk, group, fig, FAMILY, GL, hot, QS, PI, INK, YEL, PAPER, TEAL, readRecord, writeRecord, tellParent, cut, board, R, O, T, PIC, WORDS, card, pic, person, kid, walkers, car, bus as makeBus, family, fromBus,
  lookFrom, hideAt, waits, el, setLabel } from './common.js';

setPlace({ number: 2, town: 'City Streets', level: 'The town opens' }); setLabel();
const L = districtLook({ better: 0, view: 'street' });
const s = newScene(62, L), g = s.g; Object.assign(s, { still: true, minAspect: 1.7, bloom: L.bloom });
const town = buildDistrict(g, { better: 0, hour: 8, minute: 0, stops: false });
for (const [x, z] of [[-18, 6.5], [-30, 6.5], [-6, 6.6], [12, -3.5], [24, -3.5], [30, 3.5]]) hideAt(town, x, z); aliveDistrict(town);   // two lamps that would stand in front of the board and the signal box, the noticeboard on the corner where the people wait, and two lamps beside the place where the bus stops beyond the crossroads
const G = { seen: new Set(), tried: [], results: {}, goal: null, step: 'load' }; let busy = false;
const view = (eye, at, fov, c) => lookFrom(s, L, eye, at, fov, c);

// ---- the traffic: four moving lanes that meet at the crossroads -------------------------------------------------------------------------------
// Each vehicle follows the one in front of it and stops at its stop line while its light is red. p is how far a vehicle has come along its lane.
// E is Cross Street eastbound (the bus's lane), W is Cross Street westbound, N and S are School Street. The westbound lane also has a gate
// before the bridge, where the queue for the bridge lets one car through at a time.
const LANES = {
  E: { at: (p) => [-80 + p, -1.5], dir: 0, stop: 70.5, mark: 80, end: 150, every: 5.5, grp: 'EW' },
  W: { at: (p) => [70 - p, 1.5], dir: PI, stop: 64.8, mark: 70, end: 150, every: 4.2, grp: 'EW', gate: 118 },
  N: { at: (p) => [-1.5, 62 - p], dir: PI / 2, stop: 56.8, mark: 62, end: 124, every: 1.25, grp: 'NS' },
  S: { at: (p) => [1.5, -62 + p], dir: -PI / 2, stop: 56.8, mark: 62, end: 124, every: 1.25, grp: 'NS' },
};
for (const l of Object.values(LANES)) Object.assign(l, { list: [], green: false, passed: 0, spawnT: 0, spawning: false, gateT: Infinity });
let carN = 0; const GAP = 0.75;
function addCar(l, p, o = {}) { const [x, z] = l.at(p), v = { g: car(g, x, z, l.dir, carN++), p, v: 0, len: 3.9, vmax: 12 + (carN % 3), lane: l, ...o }; l.list.push(v); return v; }
const theBus = makeBus(g, -58.5, -1.5, 0), busV = { g: theBus, p: 21.5, v: 0, len: 9.5, vmax: 8.5, lane: LANES.E, bus: true, hold: true }; family(theBus);
function clearStreet() { busV.free = false; for (const l of Object.values(LANES)) { for (const v of l.list) if (!v.bus) v.g.removeFromParent(); l.list = []; l.passed = 0; l.green = false; l.spawnT = 0; l.gateT = Infinity; l.quota = 0; } theBus.visible = true; }
// fills a lane's queue back from its stop line: n cars, then the bus if asked, then more cars
function queue(l, n, withBus = false, behind = 0) { let front = l.stop; for (let i = 0; i < n; i++) { addCar(l, front - 1.95); front -= 3.9 + GAP; }
  if (withBus) { Object.assign(busV, { p: front - 4.75, v: 0, hold: false }); l.list.push(busV); front -= 9.5 + GAP; for (let i = 0; i < behind; i++) { addCar(l, front - 1.95); front -= 3.9 + GAP; } } }
// 'arrive': the bus waits on the bridge and five cars stand before it. 'junction': the bus is fourth in the queue, as it is at 8:00 in every test
function resetStreet(mode) { clearStreet(); const { E, W, N, S } = LANES;
  if (mode === 'arrive') { queue(E, 5); Object.assign(busV, { p: 21.5, v: 0, hold: true }); E.list.push(busV); } else queue(E, 3, true, 3);
  queue(W, 4); let f = W.gate; for (let i = 0; i < 4; i++) { addCar(W, f - 1.95); f -= 3.9 + GAP; } queue(N, 8); queue(S, 8);
  for (const l of [E, W, N, S]) { l.spawning = mode !== 'arrive' || l.grp === 'NS'; for (const v of l.list) placeV(v); } setLights(null); }
function placeV(v) { const [x, z] = v.lane.at(v.p); v.g.position.x = x; v.g.position.z = z; v.g.puff.visible = v.v < 1.5; v.g.streak.visible = v.v > 9; }
let onPass = () => {};
function stepSim(dt) { for (const l of Object.values(LANES)) { l.list.sort((a, b) => b.p - a.p); let lead = null; l.gateT -= dt;
    for (const v of l.list) { let lim = Infinity; if (lead) lim = lead.p - lead.len / 2 - v.len / 2 - GAP;
      if (!l.green && v.p + v.len / 2 <= l.stop + 0.4) lim = Math.min(lim, l.stop - v.len / 2);
      if (l.gate && l.gateT > 0 && v.p + v.len / 2 <= l.gate + 0.4) lim = Math.min(lim, l.gate - v.len / 2);
      if (v.hold) lim = v.p;
      v.v = Math.min(v.v + 5 * dt, v.vmax, Math.max(0, (lim - v.p) * 2.4)); const np = v.p + v.v * dt;
      if (l.gate && v.p + v.len / 2 <= l.gate + 0.4 && np + v.len / 2 > l.gate + 0.4) l.gateT = l.gateEvery || Infinity;
      if (l.quota && v.p + v.len / 2 <= l.stop + 0.4 && np + v.len / 2 > l.stop + 0.4 && --l.quota === 0) setLights(null);   // only so many may pass, and then the light is red again
      if (v.p < l.mark && np >= l.mark) { l.passed++; onPass(v); } v.p = np; placeV(v); lead = v; }
    for (const v of [...l.list]) if (v.p > l.end && !v.bus) { v.g.removeFromParent(); l.list.splice(l.list.indexOf(v), 1); }
    if (l.spawning) { l.spawnT -= dt; const last = l.list[l.list.length - 1]; if (l.spawnT <= 0 && (!last || last.p > 8)) { addCar(l, 0, { v: 6 }); l.spawnT = l.every; } } } }
// Beyond the crossroads the bus pulls in to the kerb and stops, so that the cars behind it can go on
const BUSEND = 88.7; function stepBus(dt) { const E = LANES.E; if (!busV.free && busV.p > 83 && E.list.includes(busV)) { E.list.splice(E.list.indexOf(busV), 1); busV.free = true; } if (!busV.free) return;
  busV.v = Math.min(busV.v + 5 * dt, busV.vmax, Math.max(0, (BUSEND - busV.p) * 2.4)); busV.p += busV.v * dt; const k = Math.max(0, Math.min(1, (busV.p - 83) / 5)); theBus.position.x = -80 + busV.p; theBus.position.z = -1.5 - 1.9 * k * k * (3 - 2 * k); }
// the lights: which group is green ('EW', 'NS', 'WALK' or null for all red). The four posts of the district show it, and so does a sign over the crossroads
const SIG = { EW: [0, 1], NS: [2, 3] }; let green = null;
const turnPlate = plate(s, '', [5, 4.6, -8], 'on turn');   // to the right of the clock tower, clear of the two signs that count the people turnPlate.hide = true;
// (repair, 1 Dec 2026: in the views of the six places this sign stood at the edge of the picture and was cut, so it is put away while a place is shown and comes back with the board)
const TURN = { EW: 'Green light: Cross Street', NS: 'Green light: School Street', WALK: 'Green light: people on foot', null: 'Red light for everyone' };
function setLights(grp) { green = grp; for (const l of Object.values(LANES)) l.green = l.grp === grp; town.signals.forEach((q, i) => q.set(grp && SIG[grp] && SIG[grp].includes(i) ? 'green' : 'red')); turnPlate.el.textContent = TURN[grp]; walkSign(grp === 'WALK'); }

// ---- parked cars and vans at the kerbs of Cross Street, and people on the pavements ------------------------------------------------------------
{ let i = 0; for (let x = -49; x <= -14; x += 5.1, i++) { if (i !== 3 && i !== 4) car(g, x + (i % 3) * 0.2, -4.5, 0, i + 3, { puff: i % 2 === 0 }); if (i !== 6) car(g, x + 1.2, 4.5, PI, i + 6, { puff: i % 2 === 1 }); } }
[[-47, -7.6, -36, -7.6, 0], [-20, -7.5, -34, -7.7, 1], [-48, 7.6, -37, 7.5, 2], [-40, 7.8, -52, 7.6, 3], [-53.5, -9.5, -45, -7.7, 4], [26, -5.6, 44, -5.6, 5], [34, 4.6, 14, 4.6, 6]].forEach(([x, z, x2, z2, i]) => walkers.add(person(g, x, z, 0, i + 2, { sad: true, bag: i % 2 ? '#7a5230' : undefined }), [[x, z], [x2, z2]], { loop: true, speed: 1.1 + (i % 3) * 0.25 }));

// ---- the people who wait to cross Cross Street, on the corner beside the zebra crossing -----------------------------------------------------
const crowd = { list: [], all: [], crossed: 0, n: 0, gone: 0 };
const slotAt = (i) => [-7.9 + (i % 4) * 1.12, 4.2 + Math.floor(i / 4) * 1.1], BIG = 1.3;   // the people at the crossing are drawn a little larger than life, so that they can be counted from the corner
const waitPlate = plate(s, '', [-6.2, 5.0, 5.4], 'count'), crossPlate = plate(s, '', [-12, 2.6, -5.6], 'count'); waitPlate.hide = crossPlate.hide = true;
const showCounts = (on) => { waitPlate.hide = crossPlate.hide = !on; };
function addWaiter(walkIn) { const i = crowd.list.length, [x, z] = slotAt(i), n = crowd.n++, w = { n, arrived: !walkIn, going: false }; w.f = (n % 4 === 1 ? kid : person)(g, walkIn ? -9.2 : x, walkIn ? 9.8 : z, PI, n + 2, { sad: true, head: ((n * 5) % 7 - 3) * 0.2 }); w.f.scale.multiplyScalar(BIG);
  crowd.list.push(w); crowd.all.push(w); if (walkIn) walkers.add(w.f, [[-9.2, 9.8], [-8.6, 7.4], [x, z]], { speed: 2.0, done: () => { w.arrived = true; w.f.rotation.y = PI; } }); }
function clearCrowd() { for (const w of crowd.all) w.f.removeFromParent(); walkers.list = walkers.list.filter((w) => !crowd.all.some((c) => c.f === w.f)); crowd.list = []; crowd.all = []; crowd.crossed = 0; crowd.n = 0; crowd.gone = 0; for (let i = 0; i < 4; i++) addWaiter(false); }
// when the people on foot have the green light, everyone who waits sets off, one after another, and is glad
function stepCrowd() { if (green === 'WALK') { let k = 0; for (const w of crowd.list) if (w.arrived && !w.going) { w.going = true; const { x, z } = w.f.position; w.f.removeFromParent(); w.f = (w.n % 4 === 1 ? kid : person)(g, x, z, PI, w.n + 2, { arms: w.n % 2 ? ['up', 'down'] : ['down', 'down'], step: 0.12 }); w.f.scale.multiplyScalar(BIG);
        const c = crowd.gone++; walkers.add(w.f, [[x, z], [x, -4.6], [-10.4 - (c % 4) * 1.15, -6.4 - Math.floor(c / 4) * 1.05]], { speed: 2.3, wait: k++ * 0.28, done: () => { w.f.rotation.y = 0.5; } }); } crowd.list = crowd.list.filter((w) => !w.going); }
  for (const w of crowd.all) if (w.going && !w.over && w.f.position.z < -3.3) { w.over = true; crowd.crossed++; beep(700 + (crowd.crossed % 4) * 60, 0.06, 'triangle', 0.03); } }
// the sign for people on foot, on the corner by the clock tower: a standing figure for wait and a walking figure for go, with the word as well
const walkBoard = board(g, -3.75, 3.1, -4.6, 1.5, 1.9, PI / 2, () => {}, 80); B(g, -3.9, -4.6, 0.22, 0.22, 0.2, 3.0, INK); B(g, -3.9, -4.6, 0.3, 1.7, 3.0, 2.1, INK); looseThing(g, { kind: 'signal', x: -3.85, z: -4.6, w: 0.8, d: 1.9, y0: 0.2, y1: 5.2 });
function walkSign(go) { walkBoard.paint((k, W, H) => { R(k, 0, 0, W, H, '#1a1f2e'); const c = go ? '#5cf07a' : '#ff5a4d'; O(k, 50, 28, 13, c); R(k, 38, 44, 24, 34, c); if (go) { k.save(); k.translate(50, 78); k.rotate(0.45); R(k, -11, 0, 9, 30, c); k.restore(); k.save(); k.translate(50, 78); k.rotate(-0.45); R(k, 2, 0, 9, 30, c); k.restore(); } else { R(k, 39, 78, 9, 28, c); R(k, 52, 78, 9, 28, c); } T(k, go ? 'GO' : 'WAIT', 50, 122, 17, '#fff'); }); }

// ---- the direction board over Cross Street ---------------------------------------------------------------------------------------------------
// A simple map of the district with a yellow marker on each of the six places. It hangs from a post on the south pavement and faces the bus.
const PLACE = { shops: 'Shops', school: 'School', hospital: 'Hospital', work: 'Offices', park: 'Park', homes: 'Far homes' };
// (repair, 1 Dec 2026: the board hangs 1.4 higher and the bus camera looks from a little further left, so that the roof on the right no longer covers the Offices marker)
const SPOT = { shops: [29, 21], school: [65.5, 31], hospital: [72, 10.6], work: [89, 30], park: [38, 64.5], homes: [70, 64.5] }, BD = { x: -23.6, zc: 3.85, w: 13, h: 9.9, y: 6.6 };
const markDraw = (id, st) => (k) => { const on = st === 'hover'; if (on) R(k, 0, 0, 100, 100, '#fff'); R(k, on ? 5 : 0, on ? 5 : 0, on ? 90 : 100, on ? 90 : 100, INK); R(k, on ? 9 : 5, on ? 9 : 5, on ? 82 : 90, on ? 82 : 90, st === 'seen' ? '#fffdf0' : YEL); k.save(); k.translate(16, 12); k.scale(0.68, 0.68); R(k, -4, -4, 108, 58, '#fffdf0'); PIC[id](k); k.restore();
  T(k, PLACE[id], 50, 77 + (PLACE[id].length > 9 ? 0 : 3), PLACE[id].length > 9 ? 12.5 : 17); if (st === 'seen') { k.save(); k.translate(72, 20); k.rotate(0.3); R(k, -24, -9, 48, 17, INK); T(k, 'Seen', 0, 4.5, 13, '#fff'); k.restore(); } };
const boardG = tag(group(g, 0, 0, 0), 'sign'); let boardHover = null;
{ const { x, zc, w, h, y } = BD; B(boardG, x + 0.5, 9.0, 0.8, 0.8, 0.25, y + h + 0.6, '#2f3a55'); B(boardG, x + 0.5, 9.0, 1.6, 1.6, 0.25, 0.8, '#8d95a8'); B(boardG, x + 0.5, zc + 0.9, 0.4, w - 1, y + h + 0.1, 0.5, '#2f3a55'); B(boardG, x + 0.2, zc, 0.3, w + 0.5, y - 0.25, h + 0.5, INK); }
const mapDraw = (k, W, H) => { const road = '#9aa0ad'; R(k, 0, 0, W, H, PAPER); R(k, 4, 0, 6, H, '#8cc6ee'); R(k, 3, 40.5, 8, 8, '#d8cbb4');
  R(k, 0, 41.5, W, 6, road); R(k, 49.5, 0, 5.5, H, road); R(k, 76, 19, 4, 23, road); R(k, 84, 47, 4, 12, road); R(k, 78, 55, 10, 4, road); R(k, 20, 50.5, 30, 3.5, road);
  for (let a = 12; a < 96; a += 7) if (a < 47 || a > 57) R(k, a, 44.1, 3.5, 0.8, '#fff');
  R(k, 43, 30, 6, 11.5, '#b9553a'); R(k, 41.5, 26, 9, 5.5, INK); T(k, '8:00', 46, 30.2, 3.4, '#ffd257');
  O(k, 23, 44.5, 7.2, '#fff'); O(k, 23, 44.5, 6.2, TEAL); R(k, 18.5, 42, 9, 5, PAPER); R(k, 19.3, 42.8, 2, 1.8, TEAL); R(k, 22, 42.8, 2, 1.8, TEAL); R(k, 24.7, 42.8, 2, 1.8, TEAL); T(k, 'You are here', 23, 55, 3.1);
  for (const [id, [cx, cy]] of Object.entries(SPOT)) { const st = id === boardHover ? 'hover' : G.seen.has(id) ? 'seen' : '', sz = st === 'hover' ? 22.5 : 19.5; k.save(); k.translate(cx - sz / 2, cy - sz / 2); k.scale(sz / 100, sz / 100); markDraw(id, st)(k); k.restore(); } };
const mapMesh = board(boardG, BD.x - 0.02, BD.y, BD.zc, BD.w, BD.h, -PI / 2, mapDraw, 96);
const markAt = (id) => [BD.x - 0.3, BD.y + BD.h - SPOT[id][1] * BD.w / 100, BD.zc + (SPOT[id][0] / 100 - 0.5) * BD.w];
const markPick = {}; for (const id of Object.keys(SPOT)) { const [x, y, z] = markAt(id), m = 19.5 * BD.w / 100; markPick[id] = hitBox(s, g, x, y - m / 2, z, 1.0, m, m, () => G.step === 'board' && !busy, () => visit(id)); markPick[id].id = id; }

// ---- the signal box: the Goal frame with the rack of three goal cards beside it -----------------------------------------------------------------
// The box stands on a piece of pavement built out into the parking lane, and is turned to face the family's seat, so that nothing stands in front of the frame or the cards.
const BOX = { x: -12.7, z: 4.75, k: 0.9 }, SEATBOX = [-30.35, -3.1];
B(g, -12.3, 4.5, 6.2, 3.0, 0.1, 0.17, '#d2ccbd');
const box = (() => { const p = group(g, BOX.x, 0.25, BOX.z), FR = -1.4, RK = 2.3; p.scale.setScalar(BOX.k); p.rotation.y = Math.atan2(SEATBOX[0] - BOX.x, SEATBOX[1] - BOX.z);
  B(p, 0, 0, 7.6, 1.9, 0, 0.5, '#8d95a8'); B(p, FR, 0, 4.6, 1.4, 0.5, 5.9, '#2b3a55'); B(p, FR, 0, 5.0, 1.6, 6.4, 0.3, TEAL);
  board(p, FR, 5.1, 0.72, 4.3, 1.1, 0, (k, W, H) => { R(k, 0, 0, W, H, '#2b3a55'); T(k, 'Goal', 50, H * 0.8, 21, '#fff'); }); B(p, FR, 0.69, 4.3, 0.06, 1.1, 3.8, PAPER);
  const fr = frame(p, FR, 1.3, 0.75, 3.9, 3.4, true, { fill: 0.92, t: 0.16, c: PAPER }) /* 7 Dec 2026: the empty Goal frame cannot be pressed, so it is pale paper with its dashes, not yellow (../CLICK-AUDIT.md) */, inside = card(p, 'cars', FR, 1.3, 0.79, 3.7, 0, 'on'); inside.visible = false;
  const ask = group(p, FR, 0, 0); for (const [a, y, w, h] of [[0, 3.6, 1.3, 0.34], [0.48, 3.0, 0.34, 0.6], [0.16, 2.7, 0.98, 0.34], [-0.16, 2.2, 0.34, 0.5], [-0.16, 1.62, 0.34, 0.34]]) blk(ask, a, 0.83, w, 0.06, y, h, INK, { shadow: false, mat: GL(INK) }); ask.visible = false;
  // the rack: three cards in a column beside the frame
  B(p, RK, 0, 2.6, 1.2, 0.5, 6.95, '#8d95a8'); B(p, RK, 0, 2.8, 1.4, 7.45, 0.25, TEAL); const rack = {}, picks = {};
  ['cars', 'bus', 'crossing'].forEach((id, i) => { const y = 5.2 - i * 2.26; rack[id] = card(p, id, RK, y, 0.63, 2.34);
    picks[id] = hitBox(s, p, RK, y - 0.05, 0.55, 2.6, 2.3, 0.8, () => (G.step === 'box' || G.step === 'choose') && !busy, () => pickCard(id)); picks[id].id = id; });
  // the lamp on top shows whether Florence is running the lights
  B(p, FR, 0, 0.36, 0.36, 6.7, 0.3, '#3a4258'); B(p, FR, 0, 1.2, 0.9, 7.0, 2.6, INK); const bulbs = ['red', 'amber', 'green'].map((n, i) => { const c = ['#ff3b30', '#ffb020', '#3ddc5a'][i], m = blk(p, FR, 0.47, 0.66, 0.06, 8.75 - i * 0.8, 0.66, c, { shadow: false, mat: GL('#4a4f5c') }); return { n, on: GL(hot(c, 2.4)), off: GL('#4a4f5c'), m }; });
  let hoverId = null; const paint = () => { for (const id of Object.keys(rack)) rack[id].set(inside.visible && inside.cid === id ? 'dim' : id === hoverId ? 'hover' : G.tried.includes(id) && G.step !== 'choose' ? 'tried' : ''); };
  return { p, rack, picks, set(id) { inside.visible = !!id; inside.cid = id; fr.visible = !id; if (id) inside.set('on', id); paint(); }, get id() { return inside.visible ? inside.cid : null; },
    ask(on) { ask.visible = on; }, lamp(c) { for (const b of bulbs) b.m.material = b.n === c ? b.on : b.off; }, hover(id) { if (id !== hoverId) { hoverId = id; paint(); } }, paint,
    cardAt(id) { const v = rack[id].getWorldPosition(new (rack[id].position.constructor)()); return [v.x, v.y, v.z]; } }; })();
box.lamp('red'); tag(box.p, 'sign');

// ---- the six places: what stands and moves at each, and the camera that looks at it ------------------------------------------------------------
// The school's bell tower is this part's own prop (the district's school has only a small bell on its roof).
{ const x = 9.2, z = -18.4; B(g, x, z, 2.4, 2.4, 0.2, 7.4, '#c9603f'); B(g, x, z, 2.9, 2.9, 7.6, 0.4, '#f3e3c6'); for (const a of [-1, 1]) for (const c of [-1, 1]) B(g, x + a, z + c, 0.4, 0.4, 8.0, 1.8, '#f3e3c6'); B(g, x, z, 1.0, 1.0, 8.4, 1.0, '#ffd257'); B(g, x, z, 3.1, 3.1, 9.8, 0.5, '#d26a45'); B(g, x, z, 2.1, 2.1, 10.3, 0.5, '#b9553a'); B(g, x, z, 1.0, 1.0, 10.8, 0.5, '#d26a45'); looseThing(g, { kind: 'bell', x, z, w: 3.3, d: 3.3, y0: 0.2, y1: 11.4 }); }
// cars that drive past a place again and again while the child looks at it: each is [x1, z1, x2, z2, dir, seconds for one pass, when it starts]
function loopCars(list) { const cars = list.map(([x1, z1, x2, z2, dir, sec, off], i) => { const c = car(g, x1, z1, dir, i + 11, { fast: true }); c.puff.visible = false; c.visible = false; return { c, x1, z1, x2, z2, sec, off }; });
  return { show(on) { for (const q of cars) q.c.visible = on; }, tick(t) { for (const q of cars) { const k = ((t + q.off) % q.sec) / q.sec; q.c.position.x = q.x1 + (q.x2 - q.x1) * k; q.c.position.z = q.z1 + (q.z2 - q.z1) * k; } } }; }
const VISIT = {};
// the shops: a van has stopped at the kerb and the shopkeeper carries its boxes in
{ const v = car(g, -29.8, -5.3, 0, 0, { van: '#e8e2d2', c: '#e8e2d2' }); B(v, -2.2, -0.75, 0.9, 0.08, 1.2, 1.2, '#cfc8b6'); B(v, -2.2, 0.75, 0.9, 0.08, 1.2, 1.2, '#cfc8b6'); for (const [a, b, y] of [[-32.6, -6.6, 0.25], [-32.6, -6.6, 0.85], [-33.4, -6.7, 0.25], [-32.9, -7.5, 0.25], [-33.0, -8.3, 0.25], [-32.9, -7.6, 0.85]]) B(g, a, b, 0.7, 0.7, y, 0.6, '#c98a5a'); looseThing(g, { kind: 'furniture', x: -33, z: -7.45, w: 1.7, d: 2.4, y0: 0.2, y1: 1.5 });
  const keeper = person(g, -31.6, -6.4, PI, 3, { shirt: '#f4f1e6', arms: ['fwd', 'fwd'], k: 1.2 }); B(keeper, 0, 0.42, 0.5, 0.4, 0.86, 0.4, '#c98a5a'); walkers.add(keeper, [[-31.6, -6.3], [-31.6, -8.5]], { loop: true, speed: 1.2 });
  { const w = person(g, -35.4, -7.4, PI / 2, 4, { sad: true, arms: ['fwd', 'fwd'] }); B(w, 0, 0.85, 0.6, 0.8, 0.25, 0.7, '#3f78b5'); B(w, 0, 0.85, 0.66, 0.5, 0.95, 0.35, '#2f66a8'); kid(g, -36.3, -8.0, PI / 2, 2, { sad: true }); }
  VISIT.shops = { eye: [-24.5, 2.5, -7.5], at: [-35, 1.7, -7.4], fov: 42, words: ['These are the shops on Cross Street.', 'A van has stopped to unload. Its boxes are in the way of people who walk here.'] }; }
// the school: children wait at the gate while cars go past the crossing
{ [[3.9, -22.6, 0], [4.8, -23.6, 1], [3.8, -24.6, 2], [4.9, -25.6, 3], [3.9, -26.6, 0]].forEach(([x, z, i], n) => kid(g, x, z, -PI / 2, i + n, { y: 0.26, k: 1.0, sad: true, head: n % 2 ? 0.7 : -0.5 })); person(g, 5.9, -24.4, -PI / 2, 5, { y: 0.26, k: 1.3, sad: true, head: 0.5, arms: ['up', 'down'] });
  [[14, -17.2, 0.4, 0], [16.5, -16.6, -0.8, 1], [19, -17.4, 2.4, 2]].forEach(([x, z, t, i]) => kid(g, x, z, t, i, { y: 0.26, arms: ['up', 'up'] }));
  const cars = loopCars([[-1.5, -4, -1.5, -60, PI / 2, 4.2, 0], [-1.5, -4, -1.5, -60, PI / 2, 4.2, 2.1]]);
  VISIT.school = { eye: [-11.25, 5.7, -19], at: [10, 4.5, -25], fov: 46, c: [8, -26], sun: [-55, 62, 6], cars, plate: [16, 11.6, -25], words: ['This is the school.', 'The children want to cross the road, but the cars do not stop.'] }; }
// the hospital: an ambulance waits in the queue on the only road to it
const ambLights = [];
{ [-13, -17.7, -27.9, -32.6].forEach((z, i) => car(g, 40.5, z, PI / 2, i + 1)); const a = tag(car(g, 40.5, -22.6, PI / 2, 0, { van: '#f8f9fb', c: '#f8f9fb' }), 'car', { voice: 'ambulance' }); B(a, -0.5, 0.91, 2.9, 0.04, 1.5, 0.4, '#e0503a'); B(a, -0.5, -0.91, 2.9, 0.04, 1.5, 0.4, '#e0503a');
  for (const sd of [-0.5, 0.5]) ambLights.push(blk(a, 0.3, sd, 0.55, 0.5, 2.4, 0.4, '#2f6fd0', { shadow: false, mat: GL(hot('#4f9bff', 2.6)) }));
  car(g, 43.5, -30, -PI / 2, 5); car(g, 43.5, -35, -PI / 2, 7);
  VISIT.hospital = { eye: [44.4, 2.9, -13.5], at: [41.0, 5.6, -44], fov: 46, words: ['This is the hospital, on a hill.', 'An ambulance is waiting in the queue, on the only road that leads there.'], sound: () => { beep(660, 0.3, 'sine', 0.05); setTimeout(() => beep(520, 0.3, 'sine', 0.05), 330); } }; }
// the work district: people hurry to the offices past a queue of cars
{ [[32, -4.6, 50, -4.7, 0], [36, -4.4, 52, -4.5, 1], [48, -4.7, 34, -4.6, 2], [40, 4.4, 52, 4.3, 3], [50, 5.6, 41, 5.7, 4]].forEach(([x, z, x2, z2, i]) => walkers.add(person(g, x, z, 0, i + 1, { bag: i % 2 ? '#3a4258' : '#7a5230', sad: i % 2 === 0 }), [[x, z], [x2, z2]], { loop: true, speed: 2.1 + i * 0.12 }));
  for (let i = 0; i < 8; i++) car(g, 24 + i * 4.75, -1.5, 0, i + 2);
  VISIT.work = { eye: [29.5, 5.2, 8.2], at: [50, 5.0, -9], fov: 50, words: ['These are the offices, with the tallest buildings.', 'Most people come to work here by car, so the street outside the offices is one long queue.'] }; }
// the park: nobody is in it, and a busy road runs past its gate
{ [[-13.6, 14.6, 0, 1], [-12.4, 14.4, 0.2, 4]].forEach(([x, z, t, i]) => person(g, x, z, t, i, { sad: true, y: 0.12 })); kid(g, -11.3, 14.6, -0.2, 2, { sad: true, y: 0.12 });
  B(g, -9.2, 27, 2.2, 0.6, 0.6, 0.16, '#c98a5a', { tex: 'board' }); for (const a of [-0.8, 0.8]) B(g, -9.2 + a, 27, 0.16, 0.5, 0.16, 0.45, '#2f3a55'); B(g, -15.4, 28.5, 0.7, 0.7, 0.2, 0.7, '#e0503a'); looseThing(g, { kind: 'furniture', x: -9.2, z: 27, w: 2.4, d: 0.8, y0: 0.1, y1: 0.85 }); looseThing(g, { kind: 'furniture', x: -15.4, z: 28.5, w: 0.8, d: 0.8, y0: 0.2, y1: 0.95 });
  const cars = loopCars([[-50, 16.5, -2, 16.5, 0, 3.8, 0], [-50, 16.5, -2, 16.5, 0, 3.8, 1.9], [-2, 19.5, -50, 19.5, PI, 4.4, 0.6], [-2, 19.5, -50, 19.5, PI, 4.4, 2.9]]);
  VISIT.park = { eye: [-4.6, 3.6, 34], at: [-13.2, 2.9, 20], fov: 46, cars, words: ['This is the park, with a pond and a music stage.', 'Nobody is in it this morning. A busy road runs right past the gate.'] }; }
// the far homes: the school is a long walk away, so a family gets into its car
{ const c = car(g, 36, 38.5, 0, 2); c.puff.visible = false; person(g, 34.2, 37.0, 2.6, 4, { arms: ['down', 'fwd'], y: 0.12, sad: true }); const k = kid(g, 37.6, 36.9, 3.4, 1, { y: 0.12, sad: true }); walkers.add(k, [[37.6, 36.9], [38.4, 36.6]], { loop: true, speed: 0.5 });
  B(g, 40.2, 37.4, 0.2, 0.2, 0.1, 3.4, '#2f3a55'); board(g, 40.2, 2.1, 37.28, 3.4, 1.5, PI, (q, W, H) => { R(q, 0, 0, W, H, INK); R(q, 2.5, 2.5, W - 5, H - 5, '#fffdf0'); T(q, 'To the school', 50, 17, 10.5); T(q, '30 minutes on foot', 50, 34, 9); }); looseThing(g, { kind: 'sign', x: 40.2, z: 37.35, w: 3.6, d: 0.6, y0: 0.1, y1: 3.7 });
  VISIT.homes = { eye: [37.5, 2.7, 29.8], at: [37.3, 2.1, 38], fov: 48, words: ['These are the far homes, at the end of the long road.', 'The school is a long walk from here, so this family is getting into the car.'] }; }
const visitPlate = plate(s, '', [0, 0, 0], ''); visitPlate.hide = true; let active = null;

// ---- the cameras ------------------------------------------------------------------------------------------------------------------------------
// ride: while it is set, the camera is carried by the bus. Each entry is a place in the bus's own space (ahead, up, side); at may also be a fixed place in the world
let ride = null, rideFrom = null, rideK = 1, rideSec = 1;
const RIDE = { board: { eye: [-2.15, 5.6, -2.0], atW: [BD.x, 10.4, 1.4], fov: 50 }, box: { eye: [-2.15, 6.3, -1.6], atRel: [19.6, -1.45, 4.0], fov: 28 }, choose: { eye: [-2.15, 6.3, -1.6], atRel: [19.6, -4.0, 4.0], fov: 36 }, run: { eye: [-2.15, 6.0, -1.6], atRel: [19.75, -1.6, 3.13], fov: 37 }, faces: { eye: [11.4, 5.5, 1.5], at: [3.35, 4.25, 0], fov: 30 }, back: { eye: [12.2, 5.8, 2.0], at: [0, 4.2, -0.5], fov: 40 } };
// goes to another camera on the bus; with seconds, it turns there smoothly
const setRide = (name, sec = 0) => { if (sec && ride) { rideFrom = { eye: [...s.eye], at: [...s.at], fov: s.fov }; rideK = 0; rideSec = sec; } else rideK = 1; ride = name; };
function rideCam(dt) { if (!ride) return; const r = RIDE[ride], e = fromBus(theBus, ...r.eye); let a = r.atW ? r.atW : r.atRel ? [e[0] + r.atRel[0], e[1] + r.atRel[1], e[2] + r.atRel[2]] : fromBus(theBus, ...r.at), ee = e, f = r.fov;
  if (rideK < 1) { rideK = Math.min(1, rideK + dt / rideSec); const k = rideK * rideK * (3 - 2 * rideK), mix = (p, q) => p.map((v, i) => v + (q[i] - v) * k); ee = mix(rideFrom.eye, e); a = mix(rideFrom.at, a); f = rideFrom.fov + (f - rideFrom.fov) * k; }
  s.eye = ee; s.at = a; s.fov = f; s.sun.position.set(e[0] + 8 + L.sun[0], L.sun[1], L.sun[2]); s.sun.target.position.set(e[0] + 8, 0, 0); }
// the tests are seen from one fixed place above the south-east corner of the crossroads: the crossing and the people who wait are in the middle, the bus comes up Cross Street on the left, and School Street runs across the front
const CORNER = [16, 9.5, 11], camCorner = (low) => { ride = null; view(CORNER, low ? [-4, -0.8, -1] : [-4, 0.8, -1], 46, [-4, 0]); };
const camBridge = () => { ride = null; view([-67, 9.2, 1.0], [-20, 6.6, -1.4], 50, [-34, 0]); };

// ---- the band: the six places, and the counts of each test ------------------------------------------------------------------------------------
function placesRow() { const row = el('div', 'places'); row.dataset.alive = 'panel'; for (const id of Object.keys(PLACE)) { const c = el('span', `pl${G.seen.has(id) ? ' seen' : ''}${id === active ? ' now' : ''}`); c.append(pic(id, 62), el('b', '', PLACE[id]), el('i', '', G.seen.has(id) ? 'Seen' : 'Not yet')); row.append(c); } return row; }
const minute = (m) => `8:0${m}`;
const T_END = 25, MIN = 5, ARRIVE = [2.5, 5.5, 8.5, 11.5, 14.5, 17.5, 20];   // a test lasts 25 seconds, which is 8:00 to 8:05, and seven more people come to the crossing during it
const busWords = (r) => (r.busMin === null ? (r.done ? 'Still waiting at 8:05' : 'Waiting') : r.busMin <= 2 ? `Across at ${minute(r.busMin)}, on time` : `Across at ${minute(r.busMin)}, late`);
const dots = (n, cls) => `<span class="dots ${cls}">${'<i></i>'.repeat(Math.min(n, 14))}</span>`;
const people = (n) => (n === 1 ? '1 person' : `${n} people`);
// the small table for the band, while the child chooses the next goal
function tally() { const t = el('div', 'tally'), rows = G.tried.map((id) => [id, G.results[id]]).filter(([, r]) => r); t.dataset.alive = 'panel';
  t.innerHTML = `<div class="th"><span>Florence’s goal</span><span>Cars through</span><span>The bus (due by 8:02)</span><span>People on foot</span></div>` + rows.map(([id, r]) => `<div class="tr"><b>${WORDS[id]}</b><span><em>${r.cars}</em> cars</span><span>${busWords(r)}</span><span><em>${r.crossed}</em> crossed, <em>${r.waiting}</em> waiting</span></div>`).join(''); return t; }
// the large counters for the band during a test: the time, the cars, the bus and the people on foot
function liveBox(r) { const w = el('div', 'live'); w.dataset.alive = 'panel'; w.innerHTML = `<div class="clock"><small>The time</small><b>${minute(r.min)}</b></div><div class="lv"><small>Cars through</small><b>${r.cars}</b></div><div class="lv wide"><small>The bus (due by 8:02)</small><b class="txt">${busWords(r)}</b></div><div class="lv wide"><small>People on foot</small><b class="txt">${r.crossed} crossed ${dots(r.crossed, 'did')}</b><b class="txt">${r.waiting} waiting ${dots(r.waiting, 'wait')}</b></div>`; return w; }
// the three results side by side, over the bottom of the picture: one large card for each goal. choose: each card has a button that starts with that goal
function resultCards(choose) { return ['cars', 'bus', 'crossing'].map((id) => { const r = G.results[id], left = `<div class="rl"><div class="rh"><canvas data-pic="${id}" width="100" height="50"></canvas><b>${WORDS[id]}</b></div>${choose ? `<button class="btn sun" data-goal="${id}">Start with this goal</button>` : ''}</div>`;
    if (!r) return `<div class="card rc none">${left}<div class="rf"><p>You have not tried this goal.</p></div></div>`;
    return `<div class="card rc">${left}<div class="rf"><p><b>${r.cars}</b> cars got through</p><p>The bus: <b class="txt">${busWords(r).toLowerCase()}</b></p><p><b>${r.crossed}</b> crossed on foot, <b>${r.waiting}</b> still waiting</p></div></div>`; }).join(''); }
function showCards(choose) { const o = $('over'); o.innerHTML = resultCards(choose); o.querySelectorAll('canvas[data-pic]').forEach((c) => { const k = c.getContext('2d'); PIC[c.dataset.pic](k); }); o.querySelectorAll('[data-goal]').forEach((b) => { b.onclick = () => { if (busy) return; pickCard(b.dataset.goal); finish(); }; }); speakable(o); }

// ---- the steps ------------------------------------------------------------------------------------------------------------------------------
// 1. the view from the bridge
function stepBridge() { G.step = 'bridge'; resetStreet('arrive'); clearCrowd(); camBridge(); family(theBus, { heads: [0.55, 0.2, -0.5], arms: [['down', 'down'], ['up', 'up'], ['down', 'up']] }); boardG.visible = false; box.p.visible = false;
  ui({ step: 'The view from the bridge', say: ['This is the first bus of the morning into the town.', 'It is 8:00 on Monday morning, and Cross Street is full of cars.'], tray: [btn('Drive into the town', 'sun big', drive)] }); }
// the bus rolls off the bridge and stops at the back of the queue; the camera comes down onto the top deck behind the family
async function drive() { if (busy) return; busy = true; beep(440, 0.12); ui({ step: 'The view from the bridge', say: ['Here we go.'] }); busV.hold = false; LANES.E.spawning = true; boardG.visible = true; mapMesh.paint(mapDraw);
  const a = { eye: [...s.eye], at: [...s.at], fov: s.fov }; let k = 0; glideTo = (dt) => { k = Math.min(1, k + dt / 5.5); const e = k * k * (3 - 2 * k), r = RIDE.board, be = fromBus(theBus, ...r.eye); s.eye = a.eye.map((v, i) => v + (be[i] - v) * e); s.at = a.at.map((v, i) => v + (r.atW[i] - v) * e); s.fov = a.fov + (r.fov - a.fov) * e; };
  await waits.until(() => k >= 1 && busV.v < 0.05 && busV.p > 30); glideTo = null; ride = 'board'; family(theBus, { heads: [0.7, -0.35, -0.9], arms: [['down', 'down'], ['down', 'up'], ['down', 'down']], sad: [true, false, true] }); beep(300, 0.25, 'square', 0.03); setTimeout(() => beep(300, 0.3, 'square', 0.03), 380); busy = false; stepBoard(); }
let glideTo = null;
// 2. the bus is stuck, so the child looks around
function stepBoard(after) { G.step = 'board'; active = null; ride = 'board'; visitPlate.hide = true; const all = G.seen.size === 6, n = 6 - G.seen.size;
  ui({ step: 'Look around the town', say: all ? ['You have looked at all six places.', 'We are still not moving.'] : after ? [`There ${n === 1 ? 'is one more place' : `are ${n} more places`} to look at.`, 'Click a yellow marker on the map.'] : ['We are not moving. Let us look around while we wait.', 'Click a yellow marker on the map to look at that place.'], tray: [placesRow(), ...(all ? [btn('Next', 'sun', toBox)] : [])] }); mapMesh.paint(mapDraw); }
async function visit(id) { if (busy) return; busy = true; beep(560, 0.1); const V = VISIT[id]; G.seen.add(id);
  await cut(() => { ride = null; active = id; turnPlate.hide = true; lookFrom(s, V.sun ? { ...L, sun: V.sun } : L, V.eye, V.at, V.fov, V.c); if (V.cars) V.cars.show(true);  });
  if (V.sound) V.sound(); else if (id === 'school') chime(); G.step = 'visit'; ui({ step: PLACE[id], say: V.words, tray: [placesRow(), btn('Back to the bus', 'sun', back)] }); busy = false; }
async function back() { if (busy) return; busy = true; beep(420, 0.1); const V = VISIT[active]; await cut(() => { if (V.cars) V.cars.show(false); turnPlate.hide = false; stepBoard(true); }); if (G.seen.size === 6) chime(); busy = false; }
// 3. Florence offers to help, and the Goal frame is empty. First the queue moves up a little, which brings the bus to the signal box
async function toBox() { if (busy) return; busy = true; beep(440, 0.12); G.step = 'creep'; ui({ step: 'The queue moves a little', say: ['The lights changed for a moment. We move forward.'] });
  const E = LANES.E; setLights('EW'); E.quota = 2; await cut(() => { boardG.visible = false; box.p.visible = true; ride = 'box'; }); await waits.until(() => !E.quota && busV.v < 0.05 && busV.p > 50); setLights(null); busy = false; stepBox(true); }
function stepBox(first) { G.step = 'box'; ride = 'box'; turnPlate.hide = true; showCounts(false); box.p.visible = true; box.set(null); box.ask(false); box.lamp('red'); family(theBus, { heads: [-0.7, -0.6, -0.9], arms: [['down', 'down'], ['down', 'up'], ['down', 'down']], sad: [true, false, true] });
  ui({ step: first ? 'Florence offers to help' : 'It is 8:00 again', say: first ? ['I can change the traffic lights at the crossroads. What is my goal?', 'The Goal frame is empty, so I am waiting. Click a goal card to put it in the frame.'] : ['It is 8:00 again, and the street is just as it was.', 'Give me a different goal. Click a goal card.'], tray: G.tried.length ? [tally()] : [] }); }
function pickCard(id) { if (busy) return; beep(620, 0.1); box.set(id); box.ask(false);
  if (G.step === 'choose') ui({ step: 'Which goal should Florence start with?', say: [`You have chosen: ${WORDS[id]}.`, 'You can change it now, and you can change it later.'], tray: [btn('Start with this goal', 'sun', finish)], over: null });
  else ui({ step: 'Give Florence a goal', say: [`My goal is: ${WORDS[id]}.`, 'Press “Try it”, and I will run the lights from 8:00 to 8:05.'], tray: [...(G.tried.length ? [tally()] : []), btn('Try it', 'sun big', () => runGoal(id))] }); }
// 4 and 5. Florence runs the lights for the goal from 8:00 to 8:05 (twenty-five seconds), and the counts fill up. The whole test is seen from one place above the corner.
// each plan is a list of [second it starts, who has the green light]
const PLAN = { cars: [[0, 'NS'], [9.5, 'EW'], [13, 'NS']], bus: [[0, 'EW'], [11, 'NS'], [18, 'EW']], crossing: [[0, 'WALK'], [7, 'NS'], [12, 'EW'], [19, 'WALK']] };
const DOING = { cars: ['I am giving the longest green lights to School Street, because it has the most cars.', 'Look at the cars, the bus and the people who wait to cross.'], bus: ['I am giving the bus on Cross Street a green light first.', 'Look at the cars, the bus and the people who wait to cross.'], crossing: ['I am giving people on foot a green light whenever they are waiting.', 'Look at the cars, the bus and the people who wait to cross.'] };
const CHEER = { arms: [['up', 'up'], ['up', 'up'], ['up', 'up']], glad: true }, GLUM = { arms: [['down', 'down'], ['ears', 'ears'], ['down', 'down']], sad: true };
let test = null, paused = false; const holds = [];
const countFoot = (r) => { r.crossed = crowd.all.filter((w) => w.going).length; r.waiting = crowd.all.length - r.crossed; waitPlate.el.textContent = `${r.waiting} waiting`; crossPlate.el.textContent = `${r.crossed} crossed`; };
async function runGoal(goal) { if (busy) return; busy = true; trial(); chime(); if (!G.tried.includes(goal)) G.tried.push(goal); G.step = 'run';
  await cut(() => { resetStreet('junction'); clearCrowd(); LANES.W.gateT = 0; LANES.W.gateEvery = 1.5; town.setClock(8, 0); box.set(goal); box.lamp('green'); camCorner(false); turnPlate.hide = false; showCounts(true); family(theBus);
    test = { goal, t: 0, phase: -1, gap: 0, min: 0, cars: 0, crossed: 0, waiting: 4, busMin: null, ai: 0, shown: '' }; ui({ step: `Florence’s goal: ${WORDS[goal]}`, say: DOING[goal], tray: [liveBox(test)] }); });
  onPass = (v) => { if (v.bus) { test.busMin = Math.min(5, Math.floor(test.t / MIN)); chime(); family(theBus, test.busMin <= 2 ? CHEER : { arms: [['down', 'down'], ['up', 'down'], ['down', 'down']] }); } else test.cars++; };
  await waits.until(() => test.t >= T_END);
  const r = { goal, cars: test.cars, busMin: test.busMin, done: true }; countFoot(r); G.results[goal] = r; test = null; onPass = () => {}; setLights(null); turnPlate.hide = true; box.lamp('red'); for (const l of Object.values(LANES)) l.spawning = false;
  if (r.busMin === null) family(theBus, GLUM); if (r.busMin !== null && r.busMin <= 2) { jingle(); bright(); } else chime();
  // the street stays in view as the test left it, and the three results stand side by side over the bottom of the picture
  const cross = r.crossed ? `${people(r.crossed)} crossed on foot` : 'nobody could cross on foot', wait = r.waiting ? `, and ${people(r.waiting)} ${r.waiting === 1 ? 'was' : 'were'} still waiting` : '', busS = r.busMin === null ? 'The bus was still waiting at 8:05.' : `The bus got across at ${minute(r.busMin)}, ${r.busMin <= 2 ? 'on time' : 'late'}.`;
  const say = { cars: [`I gave the longest green lights to School Street, which has the most cars. ${r.cars} cars got through.`, `${busS} On the crossing, ${cross}${wait}.`], bus: [`I gave the bus a green light first. ${busS}`, `${r.cars} cars got through. On the crossing, ${cross}${wait}.`], crossing: [`I gave people on foot a green light whenever they were waiting. On the crossing, ${cross}${wait}.`, `${r.cars} cars got through. ${busS}`] }[goal];
  const left = ['cars', 'bus', 'crossing'].filter((id) => !G.tried.includes(id)), tray = [];
  if (G.tried.length < 2) tray.push(btn('Try another goal', 'sun', again)); else { if (left.length) tray.push(btn('Try the last goal', '', again)); tray.push(btn('Go on', 'sun', toChoose)); }
  const a0 = [...s.at]; glideTo = (dt) => { a0.k = Math.min(1, (a0.k || 0) + dt / 1.2); const e = a0.k * a0.k * (3 - 2 * a0.k); s.at = [a0[0], a0[1] + (-0.8 - a0[1]) * e, a0[2]]; if (a0.k >= 1) glideTo = null; };
  G.step = 'result'; ui({ step: 'Here is who got through', say, tray }); showCards(false); busy = false; }
async function again() { if (busy) return; busy = true; beep(420, 0.1); await cut(() => { glideTo = null; resetStreet('junction'); clearCrowd(); town.setClock(8, 0); stepBox(false); }); busy = false; }
// 6. Florence asks which goal is right for everyone, and the child chooses the goal she starts with: from the three result cards, or from the rack beside the frame
async function toChoose() { if (busy) return; busy = true; beep(440, 0.12); await cut(() => { glideTo = null; resetStreet('junction'); clearCrowd(); town.setClock(8, 0); G.step = 'choose'; ride = 'choose'; showCounts(false); box.p.visible = true; box.set(null); box.ask(true); box.lamp('red'); family(theBus, { heads: [-0.9, 0.5, -0.6], arms: [['down', 'down'], ['down', 'up'], ['down', 'down']] });
    ui({ step: 'Which goal should Florence start with?', say: ['I did what you asked each time, and each goal made a different street. Which goal is right for the whole town?', 'Choose the goal I should start with. You can change it later.'], tray: [] }); showCards(true); }); busy = false; }
async function finish() { if (busy || !box.id) return; busy = true; G.goal = box.id;
  // 10 Dec 2026 (../QUIZ-RETHINK.md, section 4, step 1): beside the goal, every goal tried and what it did to the street, for Florence's first question in the closing
  const results = {}; for (const id of G.tried) { const r = G.results[id]; if (r) results[id] = { cars: r.cars, busMin: r.busMin, crossed: r.crossed, waiting: r.waiting }; }
  writeRecord({ goal: G.goal, goals: { tried: [...G.tried], results } }); jingle(); bright(); G.step = 'end'; box.lamp('amber'); ride = 'box'; tellParent('end', 'opening');
  ui({ step: 'Find out what people need', say: [`I will start with your goal: ${WORDS[G.goal]}.`, 'Now let us find out what the people of the town need.'], tray: [btn(QS.get('alone') ? 'Back to the start screen' : 'Go on to Traffic Detective', 'sun', () => { tellParent('next', 'opening'); if (window.parent === window) ui({ step: 'The end of the opening', say: ['This is the end of the opening. The next part of City Streets is Traffic Detective.'], tray: [btn('Play again', '', () => location.reload())] }); }), btn('Play again', '', () => location.reload())] }); busy = false; }

// ---- every picture ------------------------------------------------------------------------------------------------------------------------------
let lastT = 0, blink = 0;
s.tick = (t) => { const real = Math.min(0.4, lastT ? t - lastT : 0) * SPEED; lastT = t; let left = paused ? 0 : real; while (left > 0) { const dt = Math.min(0.05, left); left -= dt; stepSim(dt); stepBus(dt); if (test && test.t < T_END) stepTest(dt); walkers.tick(t, dt); stepCrowd(); if (test && holds.length && test.t >= holds[0]) { holds.shift(); paused = true; break; } }
  if (glideTo) glideTo(real); rideCam(real); if (active && VISIT[active].cars) VISIT[active].cars.tick(t * SPEED); blink = Math.floor(t * 2.5) % 2; for (const m of ambLights) m.visible = !!blink;
  const h = cur === s && hover ? hover.id : null; if (G.step === 'board' && h !== boardHover && (SPOT[h] || boardHover)) { boardHover = SPOT[h] ? h : null; mapMesh.paint(mapDraw); } box.hover(WORDS[h] && (G.step === 'box' || G.step === 'choose') ? h : null);
  if (test) { countFoot(test); const sig = `${test.min}|${test.cars}|${test.crossed}|${test.waiting}|${test.busMin}`; if (sig !== test.shown) { test.shown = sig; $('tray').replaceChildren(liveBox(test)); } } waits.tick(); };
// one step of a test: the plan says who has the green light; there is a short all-red gap at each change; seven more people come to the crossing at fixed times; the clock moves on one minute every five seconds
function stepTest(dt) { test.t += dt; const plan = PLAN[test.goal]; let i = 0; while (i + 1 < plan.length && plan[i + 1][0] <= test.t) i++;
  if (i !== test.phase) { test.phase = i; test.gap = i ? 0.9 : 0.2; setLights(null); } else if (test.gap > 0) { test.gap -= dt; if (test.gap <= 0) { setLights(plan[i][1]); beep(plan[i][1] === 'WALK' ? 880 : 520, 0.1); } }
  while (test.ai < ARRIVE.length && test.t >= ARRIVE[test.ai]) { addWaiter(true); test.ai++; }
  const m = Math.min(5, Math.floor(test.t / MIN)); if (m !== test.min) { test.min = m; town.setClock(8, m); } }

// what the script that plays the part needs: the state, and where the things to click are in the world
// hold(times) stops a test at each of those seconds until release() is called, so that the recording script can take its picture
window.part = { G, s, lanes: LANES, crowd, get busy() { return busy; }, get test() { return test; }, get paused() { return paused; }, hold: (times) => { holds.length = 0; holds.push(...times); }, release: () => { paused = false; }, spot: (name, id) => (name === 'marker' ? markAt(id) : box.cardAt(id)) }; window.partProject = project;
async function go() { try { await document.fonts.load('800 20px Nunito'); } catch (e) { /* the boards still draw with the next font in the list */ } mapMesh.paint(mapDraw); box.paint(); walkSign(false);
  camBridge(); setScene(s); stepBridge(); start();
  if (QS.get('hold')) holds.push(...QS.get('hold').split('_').map(Number)); const j = QS.get('jump'); if (j === 'results') { G.tried = ['cars', 'bus']; G.results = { cars: { cars: 44, busMin: null, crossed: 0, waiting: 11, done: true }, bus: { cars: 27, busMin: 1, crossed: 0, waiting: 11, done: true } }; busV.hold = false; toChoose(); } else if (j) { busV.hold = false; resetStreet('junction'); if (j.startsWith('visit-')) { resetStreet('arrive'); busV.hold = false; busV.p = 42.5; boardG.visible = true; G.step = 'board'; visit(j.slice(6)); } else if (j === 'creep') { resetStreet('arrive'); busV.p = 42.5; busV.hold = false; LANES.E.spawning = true; boardG.visible = true; ride = 'board'; G.step = 'board'; toBox(); } else if (j === 'board') { resetStreet('arrive'); busV.p = 42.5; busV.hold = false; boardG.visible = true; stepBoard(); } else if (j === 'box') { stepBox(true); if (QS.get('card')) pickCard(QS.get('card')); } else if (j === 'choose') { G.tried = ['cars', 'bus']; toChoose(); } else if (j.startsWith('run-')) { G.step = 'box'; runGoal(j.slice(4)); } } }
go(); glass(DISCOVERIES, { slip: 'top' });
