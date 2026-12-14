// Florence's house, built once and shared by every level (DIRECTION.md sections 4 and 14). It builds the house and garden, opens it in the
// five ways the levels need, and gives it the light of each time of day. It makes no camera, no activity and no interface.
//
//   const s = newScene(60);                        the kit's scene (stage.js)
//   const house = buildHouse(s, { hour: 10.5, colour: 'teal', open: 'cutaway' });
//   house.open('whole', 2)                         opens the house one of the ways in OPENINGS, over 2 seconds
//   house.look(17.5)                               the light of another hour
//   house.tick(t, dt)                              must be called before every picture (the level's s.tick does it)
// README.md lists everything it gives back.
import { THREE, M, C, texMat, fadeMat, fade, glassMat, glowMat, flat, airMat } from './mats.js';
import { ROOMS, WALLS, BOOKCASE, SUN_ROOM, TOWER, STAIRWELL, STAIRS, H, PARTY, wx, wz, HOURS } from './layout.js';
import { bw, bp, bl, bt, btp, cyl, ball, grp, rnd } from './parts.js';
import { buildGarden } from './garden.js';
import { furnish } from './rooms.js';
import { buildTubes } from './tubes.js';
import { buildSky } from './sky.js';
import { buildDevices, buildNookLamps } from './devices.js';
import { tw, ease } from '../../level-kit/stage.js';

export { ROOMS, PARTY };
const T = H.wall;
// the room on a floor that holds a plan point, or null outside
export function roomAt(e, s, floor) { for (const [id, r] of Object.entries(ROOMS)) if (r.floor === floor && e > r.r[0] && e < r.r[1] && s > r.r[2] && s < r.r[3]) return id; if (floor === 0 && e > 18 && e < 34 && s > 27 && s < 35) return 'sun'; return null; }

// ---- the ways the house opens (BUILDER-RULES.md section 9, duty 4) -------------------------------------------------------------------------
// Each is the share of each part that is seen (1 solid, 0 gone), how far the roof is lifted, and how tall the ground-floor walls stand.
export const OPENINGS = {
  none:    {},
  room:    {},                                                                                   // from inside a room: the house stands whole
  cutaway: { front0: 0.1, front1: 0, east0: 0.14, east1: 0, upper: 0, roof: 0, lift: 9, hallLib: 1, bookcase: 0.25 },   // Cake Smuggler, part one: from above the drive
  above:   { front0: 0, front1: 0, upper: 0, roof: 0, lift: 12, cut: 1.25, bookcase: 0.3 },      // Guest Pass Dash: the ground floor from above, like a board game
  up:      {},                                                                                   // Nook's Clue Chain: from the hall floor looking up (the camera is inside)
  side:    { front0: 0, front1: 0 },                                                             // Secret Spill: from the side, with the front wall away
  whole:   { front0: 0, front1: 0, roof: 0.55, lift: 2.6, hallLib: 0.12, bookcase: 0.1 },       // Surprise Countdown: the whole house, like a doll's house
  map:     { front0: 0.08, front1: 0.1, east0: 0.12, east1: 0.14, roof: 0.6, lift: 3.4, hallLib: 1 },   // the house map
  tubes:   { front0: 0, front1: 0, soil: 0.18 },                                                  // Cake Smuggler, route C: from the front, like an ant farm, with the earth under the floor cut away
};
const PART_NAMES = ['front0', 'front1', 'back0', 'back1', 'west0', 'west1', 'east0', 'east1', 'upper', 'roof', 'hallLib', 'bookcase', 'soil'];

export function buildHouse(s, o = {}) {
  const root = grp(s.g), house = grp(root), floor0 = grp(house), floor1 = grp(house), roofG = grp(house), walls0 = grp(floor0, 0, H.f0, 0);
  const colour = PARTY[o.colour] || PARTY.teal, lamps = [], tickers = [], api = { root, house, floor0, floor1, roof: roofG, colour, lamps, tickers, rooms: {} };

  // ---- floors -------------------------------------------------------------------------------------------------------------------------
  bp(floor0, [11.7, 42.3], [0, H.f0 - 0.02], [8.7, 27.3], '#d8d0c2');                                         // the plinth of the house
  for (const [id, r] of Object.entries(ROOMS)) { const [e0, e1, s0, s1] = r.r, y = r.floor ? H.f1 : H.f0, g = r.floor ? floor1 : floor0, mat = id === 'sun' ? null : r.concrete ? M(r.boards) : texMat(r.tiles ? 'tile' : 'board', r.boards);
    if (!mat) continue; if (id === 'landing') continue; btp(g, [e0, e1], [y - 0.04, y], [s0, s1], mat, r.tiles ? 0.8 : 2.4, 1, { shadow: false }); }
  // the landing's floor goes round the stairwell
  const [he0, he1, hs0, hs1] = STAIRWELL.r, lm = texMat('board', ROOMS.landing.boards);
  for (const [es, ss] of [[[22, 32], [9, hs0]], [[22, 32], [hs1, 18]], [[22, he0], [hs0, hs1]], [[he1, 32], [hs0, hs1]]]) btp(floor1, es, [H.f1 - 0.04, H.f1], ss, lm, 2.4, 1, { shadow: false });
  // the ceiling of the ground floor and the slab under the upper floor, with the stairwell's hole
  const ceil = fadeMat('upper', M('#f6f0e4'));
  for (const [es, ss] of [[[11.7, 42.3], [8.7, hs0]], [[11.7, 42.3], [hs1, 27.3]], [[11.7, he0], [hs0, hs1]], [[he1, 42.3], [hs0, hs1]]]) bp(floor1, es, [H.f0 + H.h0, H.f1 - 0.04], ss, ceil);
  // the edge of the stairwell, with a brass rail round it upstairs
  const rail = M(C.brass), post = M('#8a5a34');
  for (const [a, b] of [[[he0, hs0], [he1, hs0]], [[he1, hs0], [he1, hs1]], [[he0, hs1], [he1 - 0, hs1]]]) { const horiz = a[1] === b[1];
    bp(floor1, horiz ? [a[0], b[0]] : [a[0] - 0.06, a[0] + 0.06], [H.f1 + 1.05, H.f1 + 1.15], horiz ? [a[1] - 0.06, a[1] + 0.06] : [a[1], b[1]], rail);
    const n = Math.round((horiz ? b[0] - a[0] : b[1] - a[1]) / 0.55); for (let i = 0; i <= n; i++) { const k = i / n, e = a[0] + (b[0] - a[0]) * k, s2 = a[1] + (b[1] - a[1]) * k; bp(floor1, [e - 0.04, e + 0.04], [H.f1, H.f1 + 1.05], [s2 - 0.04, s2 + 0.04], post); } }

  // ---- walls ----------------------------------------------------------------------------------------------------------------------------
  const winGlass = glassMat('#d6ecf4', 0.3), frameOut = M(C.teal), frameIn = M('#f3ead8'), doorWood = M('#b58250'), skirting = M('#ffffff');
  api.winGlass = winGlass; api.doors = [];
  for (const w of WALLS) buildWall(w);
  function buildWall(w) {
    const alongE = w.a[1] === w.b[1], L = alongE ? w.b[0] - w.a[0] : w.b[1] - w.a[1], f = w.floor, y0 = f ? H.f0 + H.h0 : 0, top = f ? H.roof - (H.f0 + H.h0) : H.h0;
    const g = f ? floor1 : walls0, base = f ? y0 : 0, part = w.part || (w.a[1] === 18 && w.b[1] === 18 && w.a[0] === 22 && w.b[0] === 28 && f === 0 ? 'hallLib' : w.side ? w.side + f : f ? 'upper' : 'inner0');
    // the two faces: each takes the colour of the room on its side (warm white outside)
    const faces = [-1, 1].map((k) => { const pe = alongE ? (w.a[0] + w.b[0]) / 2 : w.a[0] + k * 0.6, ps = alongE ? w.a[1] + k * 0.6 : (w.a[1] + w.b[1]) / 2, r = roomAt(pe, ps, f);
      const hex = r ? ROOMS[r].wall : C.white; return { k, hex, mat: fadeMat(part, M(hex)), room: r }; });
    const holes = [...(w.holes || [])].sort((p, q) => p.at - q.at);
    const piece = (a, b, ya, yb) => { if (b - a < 0.01 || yb - ya < 0.01) return; for (const fc of faces) { const off0 = fc.k < 0 ? -T / 2 : 0, off1 = fc.k < 0 ? 0 : T / 2;
        const es = alongE ? [w.a[0] + a, w.a[0] + b] : [w.a[0] + off0, w.a[0] + off1], ss = alongE ? [w.a[1] + off0, w.a[1] + off1] : [w.a[1] + a, w.a[1] + b];
        const m = bp(g, es, [base + ya, base + yb], ss, fc.mat); m.userData.part = part; }
      // a white skirting board along the inside faces
      for (const fc of faces) { if (!fc.room || ya > 0.01) continue; const o2 = fc.k * (T / 2 + 0.03); const es = alongE ? [w.a[0] + a, w.a[0] + b] : [w.a[0] + o2 - 0.03, w.a[0] + o2 + 0.03], ss = alongE ? [w.a[1] + o2 - 0.03, w.a[1] + o2 + 0.03] : [w.a[1] + a, w.a[1] + b]; bp(g, es, [base, base + 0.16], ss, fadeMat(part === 'inner0' ? 'inner0' : part, skirting), { shadow: false }); } };
    let at = 0;
    for (const h of holes) { const a = h.at - h.w / 2, b = h.at + h.w / 2; piece(at, a, 0, top); piece(a, b, 0, h.y0); piece(a, b, h.y0 + h.h, top); at = b;
      const mid = alongE ? [w.a[0] + h.at, w.a[1]] : [w.a[0], w.a[1] + h.at], ext = !!w.side;
      if (h.kind === 'window') windowIn(g, mid, alongE, h, base, ext, part);
      else if (h.kind === 'door') doorIn(g, mid, alongE, h, base, ext, part, f);
      else if (h.kind === 'hatch') hatchIn(g, mid, alongE, h, base, part);
      else if (h.kind === 'garage') garageIn(g, mid, alongE, h, base, part); }
    piece(at, L, 0, top);
  }
  // a window: a pane of glass, a deep teal frame outside, a cream frame inside, a sill, and a cross of glazing bars
  function windowIn(g, [e, s], alongE, h, base, ext, part) { const fo = fadeMat(part, frameOut), fi = fadeMat(part, frameIn), gl = fadeMat(part, winGlass), a = h.w / 2, y0 = base + h.y0, y1 = y0 + h.h;
    const box = (u0, u1, v0, v1, n0, n1, m) => bp(g, alongE ? [e + u0, e + u1] : [e + n0, e + n1], [v0, v1], alongE ? [s + n0, s + n1] : [s + u0, s + u1], m, { shadow: false });
    const outN = alongE ? (s < 15 ? -1 : 1) : (e < 27 ? -1 : 1);   // which side is outside
    box(-a, a, y0, y1, -0.03, 0.03, gl).renderOrder = 2;
    for (const [n0, n1, m] of [[outN * T / 2, outN * (T / 2 + 0.08), ext ? fo : fi], [-outN * (T / 2 + 0.05), -outN * T / 2, fi]]) { const lo = Math.min(n0, n1), hi = Math.max(n0, n1);
      box(-a - 0.12, a + 0.12, y1, y1 + 0.12, lo, hi, m); box(-a - 0.12, a + 0.12, y0 - 0.12, y0, lo, hi, m); box(-a - 0.12, -a, y0, y1, lo, hi, m); box(a, a + 0.12, y0, y1, lo, hi, m); }
    box(-0.03, 0.03, y0, y1, -0.05, 0.05, ext ? fo : fi); box(-a, a, (y0 + y1) / 2 - 0.03, (y0 + y1) / 2 + 0.03, -0.05, 0.05, ext ? fo : fi);
    const sill = Math.min(-outN * (T / 2 + 0.22), -outN * T / 2), sill2 = Math.max(-outN * (T / 2 + 0.22), -outN * T / 2); box(-a - 0.18, a + 0.18, y0 - 0.16, y0 - 0.04, sill, sill2, fi); }
  // a door: a wooden frame; the front door has its deep teal leaf, standing open, with the brass letterbox
  function doorIn(g, [e, s], alongE, h, base, ext, part, f) { const fr = fadeMat(part, ext ? frameOut : doorWood), a = h.w / 2, y1 = base + h.h;
    const box = (u0, u1, v0, v1, n0, n1, m) => bp(g, alongE ? [e + u0, e + u1] : [e + n0, e + n1], [v0, v1], alongE ? [s + n0, s + n1] : [s + u0, s + u1], m, { shadow: false });
    box(-a - 0.12, a + 0.12, y1, y1 + 0.14, -T / 2 - 0.04, T / 2 + 0.04, fr); box(-a - 0.12, -a, base, y1, -T / 2 - 0.04, T / 2 + 0.04, fr); box(a, a + 0.12, base, y1, -T / 2 - 0.04, T / 2 + 0.04, fr);
    if (!h.front) return;
    // the front door stands open into the hall, hinged on its east side
    const hinge = grp(g, wx(e + a), base, wz(s) - 0.05), leaf = grp(hinge); hinge.rotation.y = -1.25; api.frontDoor = hinge;
    const tealD = fadeMat(part, M(C.teal)), brassM = M(C.brass);
    bl(leaf, -a, 0, 0, h.w - 0.04, h.h - 0.04, 0.12, tealD); for (const [y, hh] of [[0.25, 1.0], [1.45, 1.0]]) { bl(leaf, -a - 0.34, y, 0.07, 0.5, hh, 0.03, fadeMat(part, M(C.tealLight)), { shadow: false }); bl(leaf, -a + 0.34, y, 0.07, 0.5, hh, 0.03, fadeMat(part, M(C.tealLight)), { shadow: false }); }
    api.letterbox = bl(leaf, -a, 1.15, 0.075, 0.6, 0.12, 0.04, brassM, { shadow: false }); bl(leaf, -a - 0.62, 1.2, 0.09, 0.08, 0.16, 0.1, brassM, { shadow: false });
    // a fanlight over the door, and the house number in brass
    box(-a, a, y1 + 0.14, y1 + 0.5, -0.03, 0.03, fadeMat(part, winGlass)); box(-a - 0.12, a + 0.12, y1 + 0.5, y1 + 0.62, -T / 2 - 0.04, T / 2 + 0.06, fr); }
  function hatchIn(g, [e, s], alongE, h, base, part) { const br = fadeMat(part, M(C.brass)), a = h.w / 2, y0 = base + h.y0, y1 = y0 + h.h;
    const box = (u0, u1, v0, v1, n0, n1, m) => bp(g, alongE ? [e + u0, e + u1] : [e + n0, e + n1], [v0, v1], alongE ? [s + n0, s + n1] : [s + u0, s + u1], m, { shadow: false });
    for (const n of [-1, 1]) { box(-a - 0.1, a + 0.1, y1, y1 + 0.1, n * T / 2, n * (T / 2 + 0.06), br); box(-a - 0.1, a + 0.1, y0 - 0.1, y0, n * T / 2, n * (T / 2 + 0.06), br); box(-a - 0.1, -a, y0, y1, n * T / 2, n * (T / 2 + 0.06), br); box(a, a + 0.1, y0, y1, n * T / 2, n * (T / 2 + 0.06), br); }
    box(-a, a, y0 - 0.06, y0, -T / 2 - 0.5, T / 2 + 0.5, fadeMat(part, M('#a87a4c'))); }
  function garageIn(g, [e, s], alongE, h, base, part) { const a = h.w / 2; const box = (u0, u1, v0, v1, n0, n1, m) => bp(g, alongE ? [e + u0, e + u1] : [e + n0, e + n1], [v0, v1], alongE ? [s + n0, s + n1] : [s + u0, s + u1], m);
    for (let i = 0; i < 6; i++) box(-a, a, base + i * h.h / 6 + 0.02, base + (i + 1) * h.h / 6, -0.04, 0.04, fadeMat(part, M(i % 2 ? '#e8e2d6' : '#efeadf'))); box(-a - 0.12, a + 0.12, base + h.h, base + h.h + 0.14, -T / 2 - 0.04, T / 2 + 0.04, fadeMat(part, frameOut)); }

  // the bookcase between the library and the Sun Room: dark shelves full of books on both sides, on a rail, so that it can slide aside (east)
  const bc = grp(floor0, 0, H.f0, 0), bcMat = fadeMat('bookcase', M('#4a3326')); api.bookcase = bc;
  { const [e0, e1] = [BOOKCASE.a[0], BOOKCASE.b[0]], s = BOOKCASE.a[1];
    bp(bc, [e0, e1], [0, H.h0], [s - 0.32, s + 0.32], bcMat); const bookCols = ['#7a2f3a', '#2f5a7a', '#3f6a3a', '#a8683a', '#5a3a7a', '#c9a87a', '#2a4a4a', '#8a4a2a'];
    for (const side of [-1, 1]) for (let row = 0; row < 5; row++) { const y = 0.25 + row * 0.66; bp(bc, [e0 + 0.1, e1 - 0.1], [y - 0.06, y], [s + side * 0.33 - 0.02, s + side * 0.33 + 0.02], bcMat, { shadow: false });
      let e = e0 + 0.2; while (e < e1 - 0.3) { const bw2 = 0.12 + rnd(e * 3, row + side) * 0.16, hh = 0.38 + rnd(e, row * 7 + side) * 0.18, lean = rnd(e * 5, row) > 0.93; const b = bp(bc, [e, e + bw2], [y, y + hh], side > 0 ? [s + 0.33, s + 0.33 + 0.24] : [s - 0.33 - 0.24, s - 0.33], fadeMat('bookcase', M(bookCols[Math.floor(rnd(e * 11, row + side * 3) * bookCols.length)])), { shadow: false }); if (lean) b.rotation.z = 0.2; e += bw2 + 0.02; } } }
  api.slideBookcase = (k, sec = 1.4) => { const from = bc.position.x, to = k * BOOKCASE.slide; return sec ? tw(sec, (t) => { bc.position.x = from + (to - from) * ease(t); }) : (bc.position.x = to); };

  // ---- the great staircase along the hall's west wall, rising towards the back, with a brass banister on its open side -----------------------
  { const n = 13, rise = (H.f1 - H.f0) / n, run = (STAIRS.s[1] - STAIRS.s[0]) / n, wood = texMat('board', '#c99a64', 'stair'), runner = M('#2f6f7a'); api.steps = [];
    for (let i = 0; i < n; i++) { const s0 = STAIRS.s[0] + i * run, y = H.f0 + (i + 1) * rise; const st = btp(floor0, STAIRS.e, [H.f0, y], [s0, s0 + run + 0.02], wood, 1.6, 1); api.steps.push(st);
      bp(floor0, [STAIRS.e[0] + 0.35, STAIRS.e[1] - 0.35], [y, y + 0.02], [s0, s0 + run], runner, { shadow: false });
      // the stair lights: a small light in the side of every step that can light one step ahead of a foot
      const sl = bp(floor0, [STAIRS.e[1] - 0.02, STAIRS.e[1] + 0.03], [y - rise * 0.6, y - rise * 0.4], [s0 + run * 0.35, s0 + run * 0.65], glowMat('#ffd9a0', 0.3), { shadow: false }); st.userData.light = sl; }
    const e = STAIRS.e[1] + 0.05; for (let i = 0; i <= n; i += 1) { const s0 = STAIRS.s[0] + i * run, y = H.f0 + i * rise; bp(floor0, [e - 0.04, e + 0.04], [y, y + 1.05], [s0 - 0.04, s0 + 0.04], post); }
    const rl = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.1, Math.hypot(STAIRS.s[1] - STAIRS.s[0], H.f1 - H.f0)), rail); rl.position.set(wx(e), H.f0 + (H.f1 - H.f0) / 2 + 1.05, wz((STAIRS.s[0] + STAIRS.s[1]) / 2)); rl.rotation.x = Math.atan2(H.f1 - H.f0, STAIRS.s[1] - STAIRS.s[0]); floor0.add(rl);
    bp(floor0, [e - 0.1, e + 0.1], [H.f0, H.f0 + 1.3], [STAIRS.s[0] - 0.15, STAIRS.s[0] + 0.05], M('#8a5a34')); ball(floor0, wx(e), H.f0 + 1.38, wz(STAIRS.s[0] - 0.05), 0.12, rail); }

  // ---- the roof: stepped slate-blue blocks with dark solar tiles, and the slim tower with its glass lantern ----------------------------------
  const roofMat = fadeMat('roof', M(C.slate)), roofDark = fadeMat('roof', M(C.slateDark)), solar = fadeMat('roof', M(C.solar)), solarLine = fadeMat('roof', M(C.solarLine)), eaves = fadeMat('roof', M('#f2ece0'));
  const rb = H.roof;
  bp(roofG, [11.5, 42.5], [rb, rb + 0.3], [8.5, 27.5], eaves);
  const steps = [[11.6, 42.4, 8.6, 27.4, 0.7], [13.4, 40.6, 10.2, 25.8, 0.7], [15.2, 38.8, 11.8, 24.2, 0.7], [17.4, 36.6, 13.6, 22.4, 0.6]];
  steps.forEach(([e0, e1, s0, s1, h], i) => { const y = rb + 0.3 + i * 0.7; bp(roofG, [e0, e1], [y, y + h], [s0, s1], i % 2 ? roofDark : roofMat);
    // the solar tiles lie on the top of each step, on its front and back strips
    if (i < 3) { const nx = steps[i + 1]; for (const [ss0, ss1] of [[s0 + 0.2, nx[2] - 0.2], [nx[3] + 0.2, s1 - 0.2]]) for (let e = e0 + 0.6; e < e1 - 1.2; e += 1.5) { bp(roofG, [e, e + 1.3], [y + h, y + h + 0.06], [ss0, ss1], solar, { shadow: false }); bp(roofG, [e + 0.62, e + 0.68], [y + h + 0.06, y + h + 0.07], [ss0, ss1], solarLine, { shadow: false }); } } });
  // the tower: Florence's workshop, warm white with teal windows, and a lantern that is lit at all times
  { const [e0, e1, s0, s1] = TOWER.r, yb = rb, yt = TOWER.top, tw2 = fadeMat('roof', M(C.white));
    bp(roofG, [e0, e1], [yb, yt], [s0, s1], tw2); for (const [es, ss] of [[[e0 - 0.05, e1 + 0.05], [s0 - 0.05, s0]], [[e0 - 0.05, e0], [s0, s1]], [[e1, e1 + 0.05], [s0, s1]]]) bp(roofG, es, [yt - 2.4, yt - 0.9], ss, fadeMat('roof', M('#ffd9a8')), { shadow: false });
    bp(roofG, [e0 - 0.25, e1 + 0.25], [yt, yt + 0.25], [s0 - 0.25, s1 + 0.25], fadeMat('roof', M(C.teal)));
    const lantern = bp(roofG, [e0 + 0.4, e1 - 0.4], [yt + 0.25, yt + 0.25 + TOWER.lantern], [s0 + 0.4, s1 - 0.4], glowMat('#ffd59a', 1.6), { shadow: false }); api.lantern = lantern;
    for (const [de, ds] of [[0.4, 0.4], [-0.4, 0.4], [0.4, -0.4], [-0.4, -0.4]]) bp(roofG, [(de > 0 ? e0 : e1) + de - 0.08, (de > 0 ? e0 : e1) + de + 0.08], [yt + 0.25, yt + 0.25 + TOWER.lantern], [(ds > 0 ? s0 : s1) + ds - 0.08, (ds > 0 ? s0 : s1) + ds + 0.08], M(C.brass));
    bp(roofG, [e0 + 0.1, e1 - 0.1], [yt + 0.25 + TOWER.lantern, yt + 0.55 + TOWER.lantern], [s0 + 0.1, s1 - 0.1], M(C.teal)); cyl(roofG, wx((e0 + e1) / 2), yt + 0.55 + TOWER.lantern, wz((s0 + s1) / 2), 0.7, 0.6, M(C.teal), { r2: 0.05, seg: 4 });
    const halo = new THREE.Mesh(new THREE.SphereGeometry(2.6, 20, 14), airMat('#ffb860', 0.12)); halo.position.set(wx((e0 + e1) / 2), yt + 1.4, wz((s0 + s1) / 2)); roofG.add(halo); api.lanternHalo = halo;
    const ll = new THREE.PointLight('#ffc27a', 6, 20, 1.4); ll.position.copy(halo.position); roofG.add(ll); api.lanternLight = ll; }

  // ---- the porch: a teal canopy over the door on two posts, with a bench, a Nook lamp and the doormat ---------------------------------------
  { const g = floor0, ph = 3.3; bp(g, [25, 29], [ph, ph + 0.22], [7.4, 9.05], M(C.teal)); bp(g, [24.9, 29.1], [ph + 0.22, ph + 0.32], [7.3, 9.05], M('#f2ece0'));
    for (const e of [25.25, 28.75]) bp(g, [e - 0.12, e + 0.12], [0.3, ph], [7.6, 7.84], M('#f2ece0'));
    bp(g, [24.6, 29.4], [0, 0.32], [7.2, 9.0], M('#c9bba6'));   // the porch step
    // the doormat is the weight pad; the bench at the west end of the porch
    bp(g, [26.25, 27.75], [0.32, 0.36], [7.95, 8.75], texMat('stripe', '#8a6a48'), { shadow: false });
    const bench = grp(g, wx(24.95), 0.32, wz(8.0)); bl(bench, 0, 0.5, 0, 1.0, 0.12, 1.8, '#a0703e', { ry: 0 }); for (const z of [-0.75, 0.75]) bl(bench, 0, 0, z, 0.9, 0.5, 0.14, '#7a5230'); bl(bench, -0.42, 0.62, 0, 0.12, 0.7, 1.8, '#a0703e');
    api.bench = bench; }

  // ---- the Sun Room ------------------------------------------------------------------------------------------------------------------------
  buildSunRoom(api, floor0);
  // ---- the rooms' furniture, the parcel tubes and the garden ------------------------------------------------------------------------------
  furnish(api, floor0, floor1, colour);
  buildTubes(api, floor0);
  buildGarden(api, root, colour);
  // ---- Nook and the machines ---------------------------------------------------------------------------------------------------------------
  buildDevices(api, { fleet: o.fleet });
  buildNookLamps(api, ROOMS);

  // ---- light: the sky, the sun and each room's lamp --------------------------------------------------------------------------------------
  const sky = buildSky(s, api);
  api.look = (hour) => { sky.look(hour); api.hour = hour; };
  api.look(o.hour ?? HOURS.opening);

  // ---- opening the house -----------------------------------------------------------------------------------------------------------------
  const state = { lift: 0, cut: H.h0 }; PART_NAMES.forEach((p) => (state[p] = 1));
  const apply = () => { for (const p of PART_NAMES) fade(p, state[p]); floor1.visible = state.upper > 0.01; roofG.visible = state.roof > 0.01; roofG.position.y = state.lift; walls0.scale.y = state.cut / H.h0;
    floor0.traverse((m) => { if (m.isMesh && m.material && m.material.userData && m.material.userData.part) m.castShadow = m.material.opacity > 0.6 || !m.material.transparent; }); };
  api.open = (way = 'none', sec = 0) => { const to = { lift: 0, cut: H.h0, ...Object.fromEntries(PART_NAMES.map((p) => [p, 1])), ...OPENINGS[way] }; if (to.cut === undefined) to.cut = H.h0; const from = { ...state }; api.opened = way;
    if (!sec) { Object.assign(state, to); apply(); return Promise.resolve(); }
    return tw(sec, (k) => { const e = ease(k); for (const key of Object.keys(to)) state[key] = from[key] + (to[key] - from[key]) * e; apply(); }); };
  api.openParts = (parts) => { Object.assign(state, parts); apply(); };
  api.open(o.open || 'none');

  api.tick = (t, dt) => { sky.tick(t, dt); for (const f2 of tickers) f2(t, dt); };
  return api;
}

// The Sun Room: an old glass garden room from before the house was made smart. Stone floor, white-painted iron, glass, plants, a glass roof with
// cloth blinds, a long table, the old cold cabinet, the old record player with its own loudspeaker, and a door to the garden on its east side.
function buildSunRoom(api, g) {
  const [e0, e1, s0, s1] = SUN_ROOM.r, h = SUN_ROOM.h, ridge = SUN_ROOM.ridge, sun = grp(g); api.sunRoom = sun;
  btp(sun, [e0, e1], [0, H.f0], [s0, s1], texMat('pave', '#d2c8b4', 'sun'), 1.4, 1);
  const iron = M(C.iron), glass = glassMat('#e2f2f0', 0.18), plinth = texMat('brick', '#cfc4b0', 'plinth');
  // a low wall of old stone under the glass on the west, south and east sides
  for (const [es, ss] of [[[e0, e0 + 0.3], [s0, s1]], [[e0, e1], [s1 - 0.3, s1]], [[e1 - 0.3, e1], [s0, 30.0]], [[e1 - 0.3, e1], [32.0, s1]]]) btp(sun, es, [H.f0, H.f0 + 0.7], ss, plinth, 1, 0.5);
  // the glass walls with white iron posts every two units
  const y0 = H.f0 + 0.7, y1 = H.f0 + h;
  for (const [es, ss] of [[[e0 + 0.12, e0 + 0.18], [s0, s1]], [[e0, e1], [s1 - 0.18, s1 - 0.12]], [[e1 - 0.18, e1 - 0.12], [s0, 30.0]], [[e1 - 0.18, e1 - 0.12], [32.0, s1]]]) bp(sun, es, [y0, y1], ss, glass, { shadow: false }).renderOrder = 2;
  for (let e = e0; e <= e1 + 0.01; e += 2) bp(sun, [e - 0.08, e + 0.08], [H.f0, y1], [s1 - 0.25, s1 - 0.05], iron);
  for (let s = s0; s <= s1 + 0.01; s += 2) { bp(sun, [e0 + 0.05, e0 + 0.25], [H.f0, y1], [s - 0.08, s + 0.08], iron); if (s < 30 || s > 32) bp(sun, [e1 - 0.25, e1 - 0.05], [H.f0, y1], [s - 0.08, s + 0.08], iron); }
  for (const yy of [y0, y1 - 0.05]) { bp(sun, [e0, e1], [yy, yy + 0.1], [s1 - 0.25, s1 - 0.05], iron); bp(sun, [e0 + 0.05, e0 + 0.25], [yy, yy + 0.1], [s0, s1], iron); bp(sun, [e1 - 0.25, e1 - 0.05], [yy, yy + 0.1], [s0, s1], iron); }
  // the glass roof: two slopes meeting at an iron ridge that runs east and west, with rafters
  const midS = (s0 + s1) / 2, run = (s1 - s0) / 2, rise = ridge - h, len = Math.hypot(run, rise), ang = Math.atan2(rise, run);
  for (const side of [-1, 1]) { const pane = new THREE.Mesh(new THREE.BoxGeometry(e1 - e0, 0.06, len), glass); pane.position.set(wx((e0 + e1) / 2), H.f0 + h + rise / 2, wz(midS + side * run / 2)); pane.rotation.x = side * ang; pane.renderOrder = 3; sun.add(pane);
    for (let e = e0; e <= e1 + 0.01; e += 2) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, len), iron); r.position.set(wx(e), H.f0 + h + rise / 2, wz(midS + side * run / 2)); r.rotation.x = side * ang; r.castShadow = true; sun.add(r); }
    // the cloth blinds, rolled up along the top of each slope (a level can unroll them with api.blinds(k), k from 0 rolled up to 1 closed)
    const holder = new THREE.Group(); holder.position.copy(pane.position); holder.rotation.x = side * ang; sun.add(holder);
    const bl2 = new THREE.Mesh(new THREE.BoxGeometry(e1 - e0 - 0.6, 0.04, len * 0.94), M('#efe3cc')); bl2.position.y = -0.12; holder.add(bl2); (api.blindCloth = api.blindCloth || []).push({ m: bl2, side, len }); }
  bp(sun, [e0, e1], [H.f0 + ridge - 0.08, H.f0 + ridge + 0.1], [midS - 0.12, midS + 0.12], iron);
  api.blinds = (k) => { const sc = 0.07 + 0.93 * k; for (const b of api.blindCloth) { b.m.scale.z = sc; b.m.position.z = b.side * (1 - sc) * b.len * 0.47; } api.blindsK = k; };
  api.blinds(0);
  // the door to the garden on the east side, of glass in a white iron frame, standing open
  { const hinge = grp(sun, wx(e1 - 0.15), H.f0, wz(30.05)); hinge.rotation.y = -1.9; bl(hinge, 0, 0, -0.95, 0.08, 2.8, 1.9, glass, { shadow: false }); for (const z of [-0.02, -1.88]) bl(hinge, 0, 0, z, 0.1, 2.8, 0.1, iron); bl(hinge, 0, 1.4, -0.95, 0.1, 0.08, 1.9, iron); api.gardenDoor = hinge;
    bp(sun, [e1 - 0.3, e1], [H.f0 + 2.8, y1], [30, 32], iron); bp(sun, [e1, e1 + 1.6], [0, 0.26], [29.8, 32.2], M('#c9bba6')); }
}
