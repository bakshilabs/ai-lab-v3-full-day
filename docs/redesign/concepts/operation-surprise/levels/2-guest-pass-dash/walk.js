// Guest Pass Dash: how the rules of passes.js become paths through the house, and the afternoon's timetable. Plain JavaScript with no page.
// Places are plan units [east, south] as in ../../house/layout.js. Everyone keeps to floors and doorways: a path from one room to the next goes
// from the room's middle to a point in front of the doorway, straight through it, and on to the next room's middle.

// the middle of each room, where a path turns, and the doorways between rooms (each with the two points on either side of it)
export const HUB = { porch: [27, 7.9], hall: [27.6, 11.6], living: [18.6, 12.6], kitchen: [36.2, 14.6], guest: [16.4, 21.6], library: [24.6, 21.8], pantry: [31, 22.2],
  garage: [37.6, 22.4], sun: [24.2, 29.4], gone: [27, 2.4], upstairs: [23.45, 17.2], garden: [47, 15] };
const D = (e, sv, along, a, b) => ({ e, s: sv, along, a, b });
export const LINKS = [
  ['porch', 'hall', D(27, 9, 'e', [27, 8.2], [27, 10.0])],
  ['hall', 'living', D(22, 11.2, 's', [24.9, 10.6], [21.0, 11.2]), 'hl'],
  ['hall', 'kitchen', D(32, 14, 's', [31.0, 14], [33.0, 14]), 'hk'],
  ['hall', 'library', D(25, 18, 'e', [25.6, 16.6], [25, 19.0]), 'hb'],
  ['living', 'guest', D(17, 18, 'e', [17, 17.0], [17, 19.0]), 'lg'],
  ['guest', 'library', D(20, 22, 's', [19.0, 22], [21.0, 22]), 'gb'],
  ['library', 'pantry', D(28, 22, 's', [27.0, 22], [29.0, 22]), 'bp'],
  ['kitchen', 'pantry', D(33.1, 18, 'e', [33.1, 17.0], [33.1, 19.0]), 'kp'],
  ['kitchen', 'garage', D(40, 18, 'e', [40, 17.0], [40, 19.0]), 'kg'],
  ['library', 'sun', D(23.2, 27, 'e', [23.2, 26.0], [23.2, 28.0]), 'bookcase'],
  ['hall', 'upstairs', D(23.45, 11.6, 'e', [25.0, 10.9], [23.45, 11.0]), 'stairs'],
  ['porch', 'garden', D(43.5, 9.4, 'e', [40, 7.6], [44.5, 10.6]), 'side'],
  ['porch', 'gone', D(27, 5, 'e', [27, 6.4], [27, 4.0])],
];
const NB = {}; for (const [a, b, d, door] of LINKS) { (NB[a] = NB[a] || []).push({ to: b, d, door, rev: false }); (NB[b] = NB[b] || []).push({ to: a, d, door, rev: true }); }
// the rooms on the shortest way from one room to another (breadth first)
export function route(a, b) { if (a === b) return [a]; const prev = { [a]: null }, q = [a]; while (q.length) { const x = q.shift(); for (const n of NB[x] || []) if (!(n.to in prev)) { prev[n.to] = x; if (n.to === b) { const out = [b]; let k = b; while (prev[k] !== null) { k = prev[k]; out.unshift(k); } return out; } q.push(n.to); } } return [a, b]; }
const link = (a, b) => (NB[a] || []).find((n) => n.to === b);

// The places where things happen in a room, for each visitor
export const SPOT = {
  porch: { dot: [23.9, 7.3], pop: [25.6, 5.4], mabel: [27.0, 6.7], cousins: [28.7, 5.3], okoro: [30.5, 7.0], trolley: [22.3, 6.2] },
  job: { trolley: [36.3, 12.6], dot: [38.4, 12.2], pop: [29.4, 12.6], okoro: [39.2, 23.6] },
  stay: { mabel: [21.6, 29.0], cousins: [26.4, 29.1] },
  piano: [19.7, 10.6], sandwich: [35.0, 16.2], refused: { mabel: [22.2, 25.6], cousins: [24.6, 25.6] }, wait: { mabel: [25.9, 6.6], cousins: [28.4, 6.6] },
};
// each visitor keeps to a lane of their own, a little to one side of the middle of the way, so that two never walk on one line
export const LANE = { trolley: 0, dot: -0.32, pop: 0.3, mabel: 0.26, cousins: -0.12, okoro: 0.14 };
export const SPEED = { trolley: 6.2, dot: 5.6, pop: 7.5, mabel: 4.6, cousins: 7.0, okoro: 5.6 };

// the points of a walk from point p in room a to point q in room b
function walkPts(p, a, q, b, lane) {
  const rooms = route(a, b), pts = [p];
  for (let i = 1; i < rooms.length; i++) { const n = link(rooms[i - 1], rooms[i]); const [x, y] = n.rev ? [n.d.b, n.d.a] : [n.d.a, n.d.b];
    if (i > 1 && rooms[i - 1] !== 'upstairs') pts.push(HUB[rooms[i - 1]]); pts.push(x, y); }
  pts.push(q); return offset(dedupe(pts), lane);
}
export const pathBetween = (a, p, b, q, lane = 0) => walkPts(p, a, q, b, lane);
const dedupe = (pts) => pts.filter((p, i) => !i || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 0.05);
// moves every point except the ends a little to the side of the way
function offset(pts, lane) { if (!lane) return pts; return pts.map((p, i) => { if (i === 0 || i === pts.length - 1) return p; const a = pts[i - 1], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [p[0] - dy / L * lane, p[1] + dx / L * lane]; }); }
export const lengthOf = (pts) => { let L = 0; for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); return L; };
// the point at distance d along a path, with the way it faces
export function along(pts, d) { for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= L || i === pts.length - 1) { const k = L ? Math.min(1, d / L) : 1; return { p: [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], dir: [b[0] - a[0], b[1] - a[1]] }; } d -= L; } return { p: pts[pts.length - 1], dir: [0, -1] }; }

// The afternoon's clock: from 13:30 to 14:00 in the first 8 seconds, then on to 18:00 in the last 4. A band of 20 minutes runs out at 13:50.
export const RUN = 12, GREY = 20 / 3.75;
export const clockMin = (t) => (t <= 8 ? 13.5 * 60 + t * 3.75 : 14 * 60 + (t - 8) * 60);
const T_OF = (min) => (min <= 14 * 60 ? (min - 13.5 * 60) / 3.75 : 8 + (min - 14 * 60) / 60);

// A visitor's afternoon as a list of legs: { walk: points, from, to } or { stay: seconds, act, at }. start is the second the visitor sets off.
// what: the visitor's result from passes.js; from: where they stand when the door opens (a room and a point)
export function legs(what, from, start) {
  const id = what.id, lane = LANE[id], out = []; let room = from.room, at = from.p;
  const go = (toRoom, p) => { const pts = walkPts(at, room, p, toRoom, lane); if (lengthOf(pts) > 0.05) out.push({ walk: pts, to: toRoom }); room = toRoom; at = p; };
  const stay = (sec, act) => out.push({ stay: sec, act, at, room });
  for (const st of what.stops) {
    const r = st.room;
    if (st.act === 'pass') continue;
    if (st.act === 'job') { go(r, (SPOT.job[id] || SPOT.stay[id] || HUB[r])); if (what.sentAway) stay(-1, 'until-grey'); else stay(what.served && !SPOT.stay[id] ? 0.8 : 0, id === 'trolley' ? 'trays' : id === 'pop' ? 'balloons' : id === 'okoro' ? 'ladder' : 'job'); continue; }
    if (st.act === 'stay') { go(r, SPOT.stay[id]); stay(-2, 'stay'); continue; }
    if (st.act === 'piano') { go('living', SPOT.piano); stay(what.sentAway ? -1 : -3, 'piano'); continue; }
    if (st.act === 'bed') { go('upstairs', HUB.upstairs); stay(0.9, 'bed'); go('hall', HUB.hall); continue; }
    if (st.act === 'sandwich') { go('kitchen', SPOT.sandwich); stay(0.9, 'sandwich'); continue; }
    if (st.act === 'refused') { go('library', SPOT.refused[id]); stay(0.5, 'knock'); go('porch', SPOT.wait[id]); stay(-2, 'puzzled'); continue; }
    if (st.act === 'map' || st.act === 'photos' || st.act === 'wait') { go(r, r === 'garden' ? HUB.garden : HUB[r]); if (st.act === 'wait') stay(-2, 'wait'); else if (r === 'sun') stay(0.3, 'clue'); continue; }
  }
  // anyone who is not staying leaves by the front door and goes down the path
  const last = out[out.length - 1]; if (!last || last.stay !== -2) { go('porch', [27 + lane, 7.0]); go('gone', HUB.gone); out.push({ stay: -2, act: 'gone', at, room: 'gone' }); }
  return out;
}

// times every leg: walks at the visitor's speed, made faster if the visitor would not otherwise be where the rules say in time
// (a party guest with a short band must be in the Sun Room, or at the piano, before 13:50; everyone else must be done before 18:00)
export function timetable(what, from, start) {
  const L = legs(what, from, start); let v = SPEED[id(what)];
  for (let tries = 0; tries < 12; tries++) { const t = timeLegs(L, start, v); if (t.ok) return { legs: L, end: t.end, speed: v }; v *= 1.18; }
  const t = timeLegs(L, start, v); return { legs: L, end: t.end, speed: v };
}
const id = (w) => w.id;
function timeLegs(L, start, v) {
  let t = start, ok = true;
  for (const g of L) { g.t0 = t;
    if (g.walk) { g.len = lengthOf(g.walk); g.t1 = t + g.len / v; t = g.t1; continue; }
    if (g.stay === -1) { if (t > GREY - 0.15) ok = false; g.t1 = Math.max(t, GREY); t = g.t1; continue; }        // until the band turns grey
    if (g.stay === -3) { g.t1 = Math.max(t + 0.6, T_OF(14 * 60 + 35)); t = g.t1; continue; }                  // the piano, for an hour
    if (g.stay === -2) { g.t1 = Infinity; continue; }                                                          // stays until six
    g.t1 = t + g.stay; t = g.t1; }
  const fin = L.filter((g) => g.t1 !== Infinity).reduce((a, g) => Math.max(a, g.t1), start);
  if (fin > RUN - 0.4) ok = false;
  return { ok, end: fin };
}
// where a visitor is at time t of the afternoon: { p, dir, moving, act }
export function where(tt, t) {
  let last = null;
  for (const g of tt.legs) { if (t < g.t0) break; last = g;
    if (t <= g.t1) { if (g.walk) { const a = along(g.walk, (t - g.t0) / Math.max(1e-6, g.t1 - g.t0) * g.len); return { ...a, moving: true, act: 'walk', leg: g }; } return { p: g.at, dir: null, moving: false, act: g.act, leg: g }; } }
  if (!last) return { p: null, dir: null, moving: false, act: 'before' };
  if (last.walk) { const n = last.walk.length; return { p: last.walk[n - 1], dir: [last.walk[n - 1][0] - last.walk[n - 2][0], last.walk[n - 1][1] - last.walk[n - 2][1]], moving: false, act: 'arrived', leg: last }; }
  return { p: last.at, dir: null, moving: false, act: last.act, leg: last };
}
// every point a visitor's trail goes through, up to time t (the whole trail when t is Infinity)
export function trailTo(tt, t = Infinity) { const pts = [];
  for (const g of tt.legs) { if (!g.walk || t < g.t0) continue; if (t >= g.t1) { pts.push(...g.walk); continue; }
    const d = (t - g.t0) / Math.max(1e-6, g.t1 - g.t0) * g.len; let acc = 0; pts.push(g.walk[0]); for (let i = 1; i < g.walk.length; i++) { const a = g.walk[i - 1], b = g.walk[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (acc + L >= d) { const k = (d - acc) / (L || 1); pts.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]); break; } acc += L; pts.push(b); } }
  return pts.filter((p, i) => !i || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 0.02); }
export { T_OF };
