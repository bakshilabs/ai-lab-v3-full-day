// The close approach, as plain numbers (levels/2-close-approach-predictor/BRIEF.md, "The numbers"). No drawing, no clock of the computer, no three.js.
// Time is t: minutes after 22:00, from 0 to 240 along the time rail. Distances are round, invented kilometres.
// Only approach 1 (C4 and Herald) is here so far: the second approach and the lifting of a lane come with level 2 itself.
export const RAIL = 240, NOTCH = 5, PASS = 165, RING = 5, TRUE_GAP = 14, RATE = 1.4;   // RATE: how many kilometres the two things close along their paths in one minute, near the pass
export const clock = (t) => { const m = Math.round(22 * 60 + t + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
export const notch = (t) => Math.max(0, Math.min(RAIL, Math.round(t / NOTCH) * NOTCH));

// What Sweep has: when it last saw C4, its one best line, the lowest and the highest the gap can be at the pass, and when it thinks the pass is
export const START = { obs: -20, best: 20, lo: 1, hi: 39, at: 162 };
// Where the telescope can see C4: the two stretches of its path that are above the ridge, and what a look there gives
export const LOOKS = [{ from: 10, to: 30, best: 13, lo: 11, hi: 16, at: 165 }, { from: 100, to: 120, best: 14, lo: 13, hi: 15, at: 165 }];
export const RADAR = { t: 110, best: 14, lo: 13, hi: 15, at: 165 };                    // Sweep's own radar sees C4 again at 23:50 if nobody has looked
export const bright = (t) => LOOKS.find((q) => t >= q.from && t <= q.to) || null;
// what Sweep has after a look (or the radar) at the moment t; null where nothing can be seen
export function seen(t, radar = false) { const q = radar ? RADAR : bright(t); return q ? { obs: t, best: q.best, lo: q.lo, hi: q.hi, at: q.at } : null; }

// The band at the moment t: how far aside of Herald's path C4 could be, from lo to hi. It is nothing at the newest observation and opens evenly after it
export function band(s, t) { const w = Math.max(0, (t - s.obs) / (PASS - s.obs)); return { lo: s.best - (s.best - s.lo) * w, hi: s.best + (s.hi - s.best) * w, best: s.best }; }
export const width = (s, t) => { const b = band(s, t); return b.hi - b.lo; };
// The gap at the moment t: the nearest and the furthest it could be, and Sweep's one best line
export function gap(s, t) { const b = band(s, t), a = RATE * (t - s.at), near = b.lo <= 0 && b.hi >= 0 ? 0 : Math.min(Math.abs(b.lo), Math.abs(b.hi)); return { near: Math.hypot(a, near), far: Math.hypot(a, Math.max(Math.abs(b.lo), Math.abs(b.hi))), best: Math.hypot(a, b.best) }; }
export const trueGap = (t) => Math.hypot(RATE * (t - PASS), TRUE_GAP);
// A pin: is it at the closest moment (within five minutes)? If not, is the gap still getting smaller there, or already getting bigger?
export function pinned(s, t) { return Math.abs(t - s.at) <= NOTCH ? 'right' : t < s.at ? 'early' : 'late'; }
export const km = (x) => Math.max(0, Math.round(x));

// ---- the paths on the table ----------------------------------------------------------------------------------------------------------------
// Places are in the table's own frame, in metres, measured from the middle of the globe: x to the right, z towards the child, y up.
// The two paths cross at the meeting place, at the front right of the table. KM turns a kilometre into metres of the table, for the gap, the band and the safety ring.
export const LANE = { low: 0.62, middle: 0.95, high: 1.22 }, KM = 0.0075, MEET = 35;
const rad = Math.PI / 180;
export const THINGS = {
  herald: { r: LANE.middle, rate: 1.6, tilt: 8, meet: PASS, off: 0 },
  c4: { r: LANE.middle, rate: 1.15, tilt: -10, meet: PASS, off: 0 },
  lodestar: { r: LANE.middle, rate: 1.6, tilt: 8, meet: PASS, off: 165 },
  lapwing: { r: LANE.middle, rate: 1.25, tilt: -3, meet: PASS, off: 262 },
  postie: { r: LANE.low, rate: 3.1, tilt: 24, meet: PASS, off: 40 },
  tindrum: { r: LANE.high, rate: 0.85, tilt: 5, meet: PASS, off: 200 },
  yard: { r: LANE.high, rate: 0.35, tilt: 2, meet: PASS, off: 228 },
};
// where a thing is at the moment t, side kilometres aside of its lane. The direction aside is outwards, a little up and a little back along the path: it stands square to the way the two things close on each other,
// so that the drawn gap is smallest at the pass itself and is the same as the figure (model-check.mjs proves it)
const OUT = 0.82, BACK = -0.68, UP = 0.733, REST = Math.sqrt(1 - OUT * OUT);
export function where(who, t, side = 0) { const q = typeof who === 'string' ? THINGS[who] : who, d = (q.off + q.rate * (t - q.meet)) * rad, m = (q.node ?? MEET) * rad, k = q.tilt * rad, c = Math.cos(d), s = Math.sin(d), cm = Math.cos(m), sm = Math.sin(m), ck = Math.cos(k), sk = Math.sin(k);
  const out = [cm * c - sm * s * ck, s * sk, sm * c + cm * s * ck], on = [-cm * s - sm * c * ck, c * sk, -sm * s + cm * c * ck]; return out.map((v, i) => v * q.r + (v * OUT + REST * (on[i] * BACK + (i === 1 ? UP : 0))) * side * KM); }
// the direction aside, for the band's own surface
export function aside(who, t) { const a = where(who, t, 0), b = where(who, t, 1 / KM); return b.map((v, i) => v - a[i]); }
