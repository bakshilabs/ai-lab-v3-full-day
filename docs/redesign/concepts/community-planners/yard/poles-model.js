// Level 2, Balance Green Space and Density: the rules of the Top Yard, the price of a home and Florence's plans (levels/2-balance-green-space-and-density/BRIEF.md).
// An arrangement is nine figures, none to four floors, row 1 first (a1 b1 c1 a2 b2 c2 a3 b3 c3). Column a is beside the river meadow, row 1 is the north.
//   look(f)               everything that is counted: { homes, doors, price, green: [plots of the largest sunny green], birds: [plots joined to the meadow], shade: [9], dark: [frames in shadow], open: [grass plots] }
//   moods(f)              { list, doors, play, birds, sun }: 2 glad, 1 all right, 0 not happy
//   moveIn(f)             how many of the twelve families walk in on Saturday, and how many wait
//   prepare()             works out every arrangement once (about a second); forGoal calls it the first time by itself
//   forGoal(cards, f)     Florence's plan for the cards on her slip; cards are 'notice' and the five wishes 'list' 'doors' 'play' 'birds' 'sun'
//   another(i)            the three plans of "Show me another" when all five wishes are on the slip
export const WISHES = ['list', 'doors', 'play', 'birds', 'sun'], CARDS = ['notice', ...WISHES], PLOTS2 = ['a1', 'b1', 'c1', 'a2', 'b2', 'c2', 'a3', 'b3', 'c3'], MAXFLOORS = 4, FAMILIES = 12, PURSE3 = 3;
export const priceOfHome = (homes) => (homes >= 12 ? 2 : homes >= 10 ? 3 : 4);
const NB = Array.from({ length: 9 }, (_, i) => { const c = i % 3, r = (i - c) / 3, o = []; if (c) o.push(i - 1); if (c < 2) o.push(i + 1); if (r) o.push(i - 3); if (r < 2) o.push(i + 3); return o; });
export const shadeOf = (f) => { const s = Array(9).fill(false); for (let i = 3; i < 9; i++) { if (f[i] >= 3) s[i - 3] = true; if (f[i] === 4 && i >= 6) s[i - 6] = true; } return s; };
function group(ok, from) { const seen = Array(9).fill(false); let best = []; for (const st of from) { if (seen[st] || !ok(st)) continue; const q = [st], g = []; seen[st] = true; while (q.length) { const p = q.pop(); g.push(p); for (const n of NB[p]) if (!seen[n] && ok(n)) { seen[n] = true; q.push(n); } } if (g.length > best.length) best = g; } return { best: best.sort((a, b) => a - b), seen }; }
export function look(f) { const shade = shadeOf(f), homes = f.reduce((a, b) => a + b, 0), doors = f.filter((v) => v > 0).length, sunny = group((i) => f[i] === 0 && !shade[i], [...Array(9).keys()]).best, w = group((i) => f[i] === 0, [0, 3, 6]).seen;
  return { homes, doors, price: priceOfHome(homes), shade, green: sunny, birds: w.map((v, i) => (v ? i : -1)).filter((i) => i >= 0), dark: f.map((v, i) => (v > 0 && shade[i] ? i : -1)).filter((i) => i >= 0), open: f.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0) }; }
const st3 = (v, glad, ok) => (v >= glad ? 2 : v >= ok ? 1 : 0);
export const moodsOf = (L) => ({ list: st3(L.homes, 12, 10), doors: st3(L.doors, 6, 4), play: st3(L.green.length, 4, 3), birds: st3(L.birds.length, 3, 2), sun: L.dark.length === 0 ? 2 : L.dark.length === 1 ? 1 : 0 });
export const moods = (f) => moodsOf(look(f));
export const moveIn = (f) => { const h = f.reduce((a, b) => a + b, 0), p = priceOfHome(h); return { price: p, in: p > PURSE3 ? 0 : Math.min(FAMILIES, h), wait: p > PURSE3 ? FAMILIES : Math.max(0, FAMILIES - h), left: Math.max(0, PURSE3 - p) }; };
export const ALLN = 5 ** 9; let TABLE = null, FLOORS = null; const P5 = Array.from({ length: 9 }, (_, i) => 5 ** i);
export const unpack = (n) => P5.map((p) => Math.floor(n / p) % 5), pack = (f) => f.reduce((a, v, i) => a + v * P5[i], 0);
export function prepare() { if (TABLE) return TABLE; TABLE = new Uint16Array(ALLN); FLOORS = new Uint8Array(ALLN); const f = Array(9).fill(0), comp = {};   // the green groups depend only on which plots are free, so they are worked out once for each pattern
  const sizes = (mask) => { if (comp[mask] !== undefined) return comp[mask]; const ok = (i) => !!(mask & (1 << i)), g = group(ok, [...Array(9).keys()]).best.length, b = group(ok, [0, 3, 6]).seen.filter(Boolean).length; return (comp[mask] = g | (b << 4)); };
  for (let n = 0; n < ALLN; n++) { let x = n, H = 0, P = 0, free = 0, sh = 0; for (let i = 0; i < 9; i++) { const v = x % 5; x = (x - v) / 5; H += v; if (v) P++; else free |= 1 << i; if (v >= 3 && i >= 3) sh |= 1 << (i - 3); if (v === 4 && i >= 6) sh |= 1 << (i - 6); }
    let d = 0, k = sh & ~free & 511; while (k) { d += k & 1; k >>= 1; } const S = sizes(free & ~sh) & 15, B = sizes(free) >> 4;
    TABLE[n] = st3(H, 12, 10) | (st3(P, 6, 4) << 2) | (st3(S, 4, 3) << 4) | (st3(B, 3, 2) << 6) | ((d === 0 ? 2 : d === 1 ? 1 : 0) << 8); FLOORS[n] = H; } return TABLE; }
export const stateAt = (n, k) => (prepare()[n] >> (k * 2)) & 3;
// in this order: the most wishes on the slip glad; the fewest of them not happy; with the notice on the slip, the most floors; the fewest of the child's frames changed; then the smallest change in floors
export function forGoal(cards, now = Array(9).fill(0)) { const T = prepare(), ks = WISHES.map((w, k) => (cards.includes(w) ? k * 2 : -1)).filter((k) => k >= 0), notice = cards.includes('notice'); let best = -1, a = -1, b = 99, c = -1, d = 99, e = 99;
  for (let n = 0; n < ALLN; n++) { let g = 0, u = 0; const t = T[n]; for (const k of ks) { const v = (t >> k) & 3; if (v === 2) g++; else if (v === 0) u++; } if (g < a || (g === a && u > b)) continue; const fl = notice ? FLOORS[n] : 0; if (g === a && u === b && fl < c) continue;
    let ch = 0, df = 0, x = n; for (let i = 0; i < 9; i++) { const v = x % 5; x = (x - v) / 5; if (v !== now[i]) { ch++; df += Math.abs(v - now[i]); } } if (g === a && u === b && fl === c && (ch > d || (ch === d && df >= e))) continue; best = n; a = g; b = u; c = fl; d = ch; e = df; }
  const f = unpack(best); return { floors: f, look: look(f), moods: moods(f), changes: d }; }
export const THREE_WAYS = [{ id: 'doors', floors: [2, 2, 2, 2, 0, 2, 0, 0, 2] }, { id: 'green', floors: [3, 3, 2, 0, 0, 2, 0, 0, 2] }, { id: 'north', floors: [4, 4, 4, 0, 0, 0, 0, 0, 0] }];
export const another = (i) => { const w = THREE_WAYS[((i % 3) + 3) % 3]; return { ...w, look: look(w.floors), moods: moods(w.floors) }; };
