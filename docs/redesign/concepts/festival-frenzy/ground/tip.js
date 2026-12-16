// How Tip decides (DIRECTION.md section 3, "How Tip decides"), and the small sums each level's brief gives. It is the same for every level,
// it needs no three.js and no page, and tip-check.mjs proves every "result that must come out" with it under plain Node.
//
//   emptyJars()                                   { music: 0, games: 0, food: 0, sport: 0, making: 0 }
//   signal(jars, kind, did)                       one action: 'more' +2, 'again' +1, 'stayed' +1, 'not' -1 (never below empty). Gives new jars
//   forYou(jars)                                  the kinds that are "for you", fullest first, ties in the order music, games, food, sport, making
//   why(jars)                                     { fullest, half, forYou, notForYou }: the numbers behind forYou, for the why card
//   picks(jars, { n, shown, newN, letIn, order }) Tip's next n picks, as attraction ids. shown: ids already shown (not shown come first in each kind);
//                                                 newN: how many of every four are "something new" (0 to 3); letIn: the kinds let in for new picks;
//                                                 order: an order of attractions for each kind, where a brief gives its own (BUBBLE_ORDER)
//   walk(route, who)                              a visitor walks four stops from the gate: { faces, smiles, walked, sat, kinds, reached }
//   learn(jars, faces)                            Tip learns from a walk or an hour: +2 for three smiles, +1 for two, -1 for one or none
//   hour(jars, liking, { wheel, windows })        Bo's next hour (The Bubble): eight visits with their smiles
//   viral({ order, megaphone, lunaStage, secondShow })   Go Viral!: where the 300 figures go and the three counts
//   fake({ checksBeforePause, cards, says })      Fake Out!: how many set off and how many still believed it
import { KINDS, ATTRACTIONS, A, ofKind, dist, LANDMARKS, ROOMS } from './layout.js';

export const emptyJars = () => Object.fromEntries(KINDS.map((k) => [k, 0]));
const DID = { more: 2, again: 1, stayed: 1, not: -1 };
export function signal(jars, kind, did) { const j = { ...jars }; j[kind] = Math.max(0, (j[kind] || 0) + DID[did]); return j; }

// the kinds that are "for you": a jar holds at least 1 marble and at least half as many as the fullest jar
export function why(jars) { const fullest = Math.max(0, ...KINDS.map((k) => jars[k] || 0)), half = fullest / 2;
  const forYou = KINDS.filter((k) => (jars[k] || 0) >= 1 && (jars[k] || 0) >= half).sort((a, b) => (jars[b] - jars[a]) || (KINDS.indexOf(a) - KINDS.indexOf(b)));
  return { fullest, half, forYou, notForYou: KINDS.filter((k) => !forYou.includes(k)) }; }
export const forYou = (jars) => why(jars).forYou;
export const isEmpty = (jars) => KINDS.every((k) => !(jars[k] > 0));

// The Bubble's own order of the stops of each kind (levels/3-the-bubble/BRIEF.md, "The numbers")
export const BUBBLE_ORDER = {
  games: ['pixelTent', 'giantChess', 'robotRace', 'mazeOfMirrors'],
  sport: ['climbingWall', 'hoopLane', 'skippingSquare', 'goalWall'],
  food: ['pizzaWheel', 'fruitKebabBar', 'noodleCart', 'iceLollyLab'],
  music: ['littleStage', 'ukuleleTree', 'drumCircle', 'mainStage'],
  making: ['potteryWheel', 'paintWall', 'badgeBench', 'kiteWorkshop'],
};

// a source of attractions for one list: those not shown yet first, in the order given, and then round the whole order again
function source(list, shown) { const fresh = list.filter((id) => !shown.has(id)); let i = 0;
  return () => { const id = i < fresh.length ? fresh[i] : list[(i - fresh.length) % list.length]; i++; return id; }; }

export function picks(jars, o = {}) {
  const n = o.n ?? 6, shown = new Set(o.shown || []), newN = Math.max(0, Math.min(3, o.newN || 0)), letIn = (o.letIn || []).filter((k) => KINDS.includes(k));
  const order = (k) => (o.order && o.order[k]) || ofKind(k).map((a) => a.id), out = [];
  // with every jar empty Tip gives every attraction in the fixed order, the same for everyone
  if (isEmpty(jars) && !(newN && letIn.length)) { const next = source(ATTRACTIONS.map((a) => a.id), shown); for (let i = 0; i < n; i++) out.push(next()); return out; }
  const fy = forYou(jars), from = Object.fromEntries(KINDS.map((k) => [k, source(order(k), shown)])), whole = source(ATTRACTIONS.map((a) => a.id), shown);
  let b = 0, w = 0;
  for (let i = 0; i < n; i++) { const isNew = newN > 0 && letIn.length > 0 && (i % 4) >= 4 - newN;
    if (isNew) { const k = letIn.sort((p, q) => KINDS.indexOf(p) - KINDS.indexOf(q))[w++ % letIn.length]; out.push(from[k]()); }
    else if (fy.length) { out.push(from[fy[b++ % fy.length]]()); }
    else out.push(whole()); }
  return out; }
// which of the picks are "something new" (true) and which come from the jars (false), for the same options
export const newMask = (n, newN, letIn) => Array.from({ length: n }, (_, i) => newN > 0 && (letIn || []).length > 0 && (i % 4) >= 4 - newN);

// ---- the visitors of For You Festival (levels/2-for-you-festival/BRIEF.md) ----------------------------------------------------------------------
export const VISITORS = {
  ines: { liking: { food: 3, music: 3, making: 2, games: 0, sport: 0 }, limit: 24, jars: { music: 4, games: 0, food: 5, sport: 0, making: 0 } },
  tariq: { liking: { sport: 3, games: 2, food: 2, music: 1, making: 0 }, limit: 44, jars: { music: 0, games: 2, food: 0, sport: 6, making: 0 } },
  wren: { liking: { making: 3, music: 3, food: 2, games: 1, sport: 1 }, limit: 34, jars: { music: 0, games: 6, food: 1, sport: 0, making: 0 } },
};
export const TOP_FOUR = ['pizzaWheel', 'pixelTent', 'goalWall', 'mainStage'];
export const GATE = LANDMARKS.gate.cell;
export const routeLength = (route) => { let at = GATE, d = 0; for (const id of route) { d += dist(at, A[id].cell); at = A[id].cell; } return d; };

// a visitor walks the route in order from the gate. If the next stop would take them past their limit, they sit on a bench and miss it and every stop after it
export function walk(route, who) { const v = typeof who === 'string' ? VISITORS[who] : who; let at = GATE, walked = 0, sat = null; const faces = [];
  for (let i = 0; i < route.length; i++) { const a = A[route[i]], d = dist(at, a.cell);
    if (walked + d > v.limit) { sat = i; for (let k = i; k < route.length; k++) faces.push(null); break; }
    walked += d; at = a.cell; faces.push({ id: a.id, kind: a.kind, smiles: v.liking[a.kind] || 0 }); }
  const reached = faces.filter(Boolean);
  return { faces, smiles: reached.reduce((s, f) => s + f.smiles, 0), of: route.length * 3, walked, sat, kinds: new Set(reached.map((f) => f.kind)).size, reached: reached.length, length: routeLength(route) }; }
// Tip learns from the faces of a walk or an hour (DIRECTION.md section 3, "Signals"): three smiles +2, two +1, one or none -1. A missed stop teaches nothing
export function learn(jars, faces) { let j = { ...jars }; for (const f of faces) { if (!f) continue; j = signal(j, f.kind, f.smiles >= 3 ? 'more' : f.smiles === 2 ? 'again' : 'not'); } return j; }
export const tipRoute = (jars) => picks(jars, { n: 4 });

// ---- The Bubble (levels/3-the-bubble/BRIEF.md) -------------------------------------------------------------------------------------------------
export const BO = { liking: { games: 3, sport: 3, food: 1, music: 1, making: 0 }, jars: { music: 0, games: 9, food: 1, sport: 0, making: 0 } };
export const INES_BUBBLE = { liking: VISITORS.ines.liking, jars: { music: 0, games: 0, food: 9, sport: 0, making: 0 } };
export const WHEEL = ['None new', '1 in 4 new', '2 in 4 new', '3 in 4 new'];
// eight visits. The first and second visits to a kind give its full smiles, the third one fewer, the fourth two fewer, never fewer than none
export function hour(jars, liking, o = {}) { const newN = o.wheel || 0, windows = (o.windows || []).slice(0, 2), ids = picks(jars, { n: 8, newN, letIn: windows, order: BUBBLE_ORDER }), mask = newMask(8, newN, windows), count = {};
  const visits = ids.map((id, i) => { const a = A[id]; count[a.kind] = (count[a.kind] || 0) + 1; const full = liking[a.kind] || 0, smiles = Math.max(0, full - Math.max(0, count[a.kind] - 2));
    return { id, kind: a.kind, smiles, isNew: mask[i], visit: count[a.kind] }; });
  const lovedVisit = visits.find((v) => v.isNew && v.smiles >= 3);
  return { visits, faces: visits, smiles: visits.reduce((s, v) => s + v.smiles, 0), of: 24, found: lovedVisit ? A[lovedVisit.id].name : null, foundId: lovedVisit ? lovedVisit.id : null,
    triedNew: visits.some((v) => v.isNew), kinds: new Set(visits.map((v) => v.kind)).size }; }

// ---- Go Viral! (levels/4-go-viral/BRIEF.md) ------------------------------------------------------------------------------------------------------
// the five places that can be on the Big Board. Luna Loop and the Brass Badgers swap stages when Luna Loop moves to the Main Stage
export const BOARD_START = ['badgers', 'pixelTent', 'pizzaWheel', 'luna', 'climbingWall'];
export const SHARES = { loud: [150, 42, 30, 24, 18, 36], normal: [90, 54, 42, 30, 24, 60], quiet: [48, 42, 36, 30, 24, 120] };
export const CROWD = 300, LUNA_FANS = 120;
export const stageOf = (place, lunaStage) => place === 'luna' ? (lunaStage === 'main' ? 'mainStage' : 'littleStage') : place === 'badgers' ? (lunaStage === 'main' ? 'littleStage' : 'mainStage') : place;
export function viral(o = {}) { const order = o.order || BOARD_START, sh = SHARES[o.megaphone || 'normal'], ls = o.lunaStage || 'little';
  const places = order.map((p, i) => { const at = stageOf(p, ls), room = ROOMS[at], n = sh[i]; return { place: p, at, room, n, inside: Math.min(n, room), outside: Math.max(0, n - room) }; });
  const rest = sh[5], others = ATTRACTIONS.length - 5, each = rest / others;
  const luna = places.find((p) => p.place === 'luna'); let missed = Math.max(0, LUNA_FANS - luna.inside); if (o.secondShow) missed = Math.max(0, missed - luna.room);
  return { places, rest, each, outside: places.reduce((s, p) => s + p.outside, 0), missed, nobody: each < 3 ? others : 0, lunaAt: luna.at }; }
export const PLANS = { share: { order: ['luna', 'badgers', 'pixelTent', 'pizzaWheel', 'climbingWall'], megaphone: 'quiet', lunaStage: 'little', secondShow: true },
  room: { order: ['luna', 'badgers', 'pixelTent', 'pizzaWheel', 'climbingWall'], megaphone: 'normal', lunaStage: 'main', secondShow: false } };

// ---- Fake Out! (levels/5-fake-out/BRIEF.md) --------------------------------------------------------------------------------------------------------
export const CARDS = {
  watched: { proof: false }, friends: { proof: false }, odd: { proof: false },
  began: { proof: true, source: 'the page' }, programme: { proof: true, source: 'the programme' }, radio: { proof: true, source: 'Marlo' }, camera: { proof: true, source: 'the Lookout camera' },
};
export function fake(o = {}) { const setOff = Math.min(160, 40 + 20 * (o.checksBeforePause || 0)), cards = (o.cards || []).slice(0, 3), proof = cards.filter((c) => CARDS[c] && CARDS[c].proof).length;
  const says = o.says || 'not true';
  const believed = says === 'true' ? setOff : proof === 0 ? Math.round(setOff * 4 / 5) : proof === 1 ? Math.round(setOff / 2) : Math.min(10, setOff);
  return { setOff, believed, proof }; }
