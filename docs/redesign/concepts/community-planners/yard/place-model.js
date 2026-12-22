// Level 1, Place Housing and Services: the rules, the prices and Florence's two ways of proposing (levels/1-place-housing-and-services/BRIEF.md).
// Plain data and plain functions with no picture, so that a level and a Node check use the same file.
// A plot is a string such as 'C3': the column A to E (west to east) and the row 1 to 4 (north to south). A plan is
//   { shop, school, doctor, wilf, novak, halima, tovi, plain: [p, p, p] }, each a plot or null when the piece is not on the table.
//   where(plot)            what the ground is: 'flat' | 'slope' | 'soft' | 'bus' | null (off the table)
//   price(kind, plot)      the coins a piece takes: { piece, wall }          tin(plan, round)   { large, small, total } the coins left in the two parts of the tin
//   canDrop(plan, id, plot, round)   { ok, why }: why is 'soft' | 'bus' | 'off' | 'full' | 'noSpare' (one kind sentence of Greta's for each; 'full' is for the level)
//   moods(plan)            { wilf, novak, amir, halima, tovi }: 2 glad, 1 all right, 0 not happy, null while what they need is not on the table yet
//   trail(plan, who)       the dots of a neighbour's walks: [{ to, plots: ['B2', ...] }]
//   forOne(plan, who)      Florence's plan for one neighbour;  forAll(plan)  her plan for everyone.  Each gives
//                          { plan, moves: [{ id, from, to }], moods, worse: [who], glad, spare (coins left for walls), uses (coins it uses for walls) }
export const COLS = ['A', 'B', 'C', 'D', 'E'], ROWS = [1, 2, 3, 4], SOFT = ['A1', 'A2', 'B1'], BUS = 'C2', SLOPE = ['C1', 'D1', 'E1'];
export const PLOTS = ROWS.flatMap((r) => COLS.map((c) => c + r)).filter((p) => !SOFT.includes(p) && p !== BUS);   // the sixteen plots for building
export const PRICE = { home: 1, shop: 2, doctor: 2, school: 3, wall: 1 }, PURSE = { 1: { large: 5, small: 1 }, 2: { large: 14, small: 2 } };   // all the coins of each round, spent or not
export const IDS = ['shop', 'school', 'doctor', 'wilf', 'novak', 'halima', 'tovi', 'plain0', 'plain1', 'plain2'], HOMES = IDS.slice(3), WHO = ['wilf', 'novak', 'amir', 'halima', 'tovi'], ROUND1 = ['wilf', 'doctor', 'shop'];
export const kindOf = (id) => (['shop', 'school', 'doctor'].includes(id) ? id : 'home');
const xy = {}; for (const c of COLS) for (const r of ROWS) xy[c + r] = [COLS.indexOf(c), r - 1];
export const dist = (a, b) => Math.abs(xy[a][0] - xy[b][0]) + Math.abs(xy[a][1] - xy[b][1]);
export const where = (p) => (p === BUS ? 'bus' : SOFT.includes(p) ? 'soft' : SLOPE.includes(p) ? 'slope' : xy[p] ? 'flat' : null);
export const get = (plan, id) => (id.startsWith('plain') ? (plan.plain || [])[+id[5]] : plan[id]) || null;
export const set = (plan, id, p) => { const q = { ...plan, plain: [...(plan.plain || [null, null, null])] }; if (id.startsWith('plain')) q.plain[+id[5]] = p; else q[id] = p; return q; };
export const empty = () => ({ shop: null, school: null, doctor: null, wilf: null, novak: null, halima: null, tovi: null, plain: [null, null, null] });
export const price = (id, p) => ({ piece: PRICE[kindOf(id)], wall: p && where(p) === 'slope' ? PRICE.wall : 0 });
export function tin(plan, round = 2) { let large = PURSE[round].large, small = PURSE[round].small; for (const id of IDS) { const p = get(plan, id); if (!p) continue; const c = price(id, p); large -= c.piece; small -= c.wall; } return { large, small, total: large + small }; }
export const spare = (plan, round = 2) => tin(plan, round).small;
export function canDrop(plan, id, p, round = 2) { const w = where(p); if (!w) return { ok: false, why: 'off' }; if (w === 'soft' || w === 'bus') return { ok: false, why: w };
  if (IDS.some((o) => o !== id && get(plan, o) === p)) return { ok: false, why: 'full' }; const lifted = set(plan, id, null); if (w === 'slope' && spare(lifted, round) < 1) return { ok: false, why: 'noSpare' }; if (tin(lifted, round).large < price(id, p).piece) return { ok: false, why: 'noCoins' }; return { ok: true }; }

export const customers = (plan) => (plan.shop ? HOMES.filter((h) => get(plan, h) && dist(get(plan, h), plan.shop) <= 2).length : 0);
export function mood(plan, who) { const { shop, school, doctor, wilf, novak, halima, tovi } = plan;
  if (who === 'wilf') { if (!wilf || !doctor || !shop) return null; const d = Math.max(dist(wilf, doctor), dist(wilf, shop)); return d <= 2 ? 2 : d <= 4 ? 1 : 0; }
  if (who === 'novak') { if (!novak || !school) return null; if (school[1] === '4') return 0; const d = dist(novak, school); return d <= 2 ? 2 : d <= 4 ? 1 : 0; }
  if (who === 'amir') { if (!shop) return null; const n = customers(plan); return n >= 7 ? 2 : n >= 4 ? 1 : 0; }
  if (who === 'halima') { if (!halima || !school || !shop) return null; if (halima[1] === '4') return 0; const s = dist(halima, school); return s >= 3 && dist(halima, shop) > 2 ? 2 : s >= 2 ? 1 : 0; }
  if (!tovi || !school || !shop) return null; const d = Math.max(dist(tovi, school), dist(tovi, shop), dist(tovi, BUS)); return d <= 3 ? 2 : d <= 5 ? 1 : 0; }
export const moods = (plan) => Object.fromEntries(WHO.map((w) => [w, mood(plan, w)]));

// the plots a walk passes, from the first step to the door: along the row first and then along the column
export function walk(a, b) { const out = []; let [x, y] = xy[a]; const [u, v] = xy[b]; while (x !== u) { x += Math.sign(u - x); out.push(COLS[x] + (y + 1)); } while (y !== v) { y += Math.sign(v - y); out.push(COLS[x] + (y + 1)); } return out; }
const NEEDS = { wilf: ['doctor', 'shop'], novak: ['school'], halima: [], tovi: ['school', 'shop', 'bus'] };
export function trail(plan, who) { const from = who === 'amir' ? null : plan[who]; if (!from) return []; return NEEDS[who].map((to) => ({ to, at: to === 'bus' ? BUS : plan[to] })).filter((t) => t.at).map((t) => ({ to: t.to, plots: walk(from, t.at) })); }

// ---- Florence's plans. The search tries every arrangement that moves no piece, then one piece, then two and so on, and stops at the first number of
// moves that can do what she was asked. Every arrangement with that number of moves is looked at, so the choice among equals is the one the brief gives.
function search(plan, want, score, pinned) { const start = IDS.map((id) => get(plan, id)), N = IDS.length, IX = Object.fromEntries(PLOTS.map((p, i) => [p, i])), at0 = start.map((p) => (p ? IX[p] : -1)), sl = PLOTS.map((p) => where(p) === 'slope');
  let best = null, bs = null; const cur = Array(N).fill(-1), used = Array(16).fill(-1), D = PLOTS.map((a) => PLOTS.map((b) => dist(a, b)));
  const owner = Array(16).fill(-1); at0.forEach((p, i) => { if (p >= 0) owner[p] = i; });
  const bad = (i) => { // a home that must move, or a pair that already breaks what is wanted
    return want.break(i, cur, D); };
  const go = (i, moved, slopes, K, lastPlain) => {
    if (i === N) { if (moved !== K) return; const q = empty(); IDS.forEach((id, k) => { const p = PLOTS[cur[k]]; if (id.startsWith('plain')) q.plain[+id[5]] = p; else q[id] = p; }); const m = moods(q); if (!want.ok(m)) return; const s = score(q, m, 2 - slopes); if (!bs || cmp(s, bs) < 0) { bs = s; best = { plan: q, moods: m, spare: 2 - slopes }; } return; }
    const order = at0[i] >= 0 ? [at0[i], ...ALL.filter((p) => p !== at0[i])] : ALL;
    for (const p of order) { if (used[p] >= 0) continue; const mv = p === at0[i] ? 0 : 1, s = slopes + (sl[p] ? 1 : 0); if (s > 2 || moved + mv > K) continue;
      if (i >= 7 && mv && lastPlain > p) continue;   // the three plain homes are alike: those that move are tried in one order only
      cur[i] = p; used[p] = i; let forced = 0; for (let j = i + 1; j < N; j++) { const a = at0[j]; if (a < 0 || used[a] >= 0 || want.must(j, a, cur, D)) forced++; }
      if (moved + mv + forced <= K && !bad(i)) go(i + 1, moved + mv, s, K, i >= 7 && mv ? p : lastPlain); used[p] = -1; cur[i] = -1; } };
  for (let K = 0; K <= N && !best; K++) go(0, 0, 0, K, -1); if (!best) return null;
  best.moves = IDS.map((id, i) => ({ id, from: start[i], to: get(best.plan, id) })).filter((m) => m.from !== m.to); best.uses = 2 - best.spare; best.glad = Object.values(best.moods).filter((v) => v === 2).length;
  const was = moods(plan); best.worse = WHO.filter((w) => was[w] !== null && best.moods[w] < was[w]); best.better = WHO.filter((w) => was[w] !== null && best.moods[w] > was[w]); return best; }
const ALL = Array.from({ length: 16 }, (_, i) => i), cmp = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };
const [SHOP, SCHOOL, DOC, W, NV, H, T] = [0, 1, 2, 3, 4, 5, 6], row4 = (p) => PLOTS[p][1] === '4', busD = PLOTS.map((p) => dist(p, BUS));
const FREE = { must: () => false, break: () => false };
const GLAD = {
  wilf: { ...FREE, break: (i, c, D) => i === W && (D[c[W]][c[DOC]] > 2 || D[c[W]][c[SHOP]] > 2) },
  novak: { ...FREE, break: (i, c, D) => (i === SCHOOL && row4(c[SCHOOL])) || (i === NV && D[c[NV]][c[SCHOOL]] > 2) },
  amir: { must: (j, a, c, D) => j >= 3 && D[a][c[SHOP]] > 2, break: (i, c, D) => i >= 3 && D[c[i]][c[SHOP]] > 2 },
  halima: { ...FREE, break: (i, c, D) => i === H && (row4(c[H]) || D[c[H]][c[SCHOOL]] < 3 || D[c[H]][c[SHOP]] <= 2) },
  tovi: { ...FREE, break: (i, c, D) => (i === T && (busD[c[T]] > 3 || D[c[T]][c[SCHOOL]] > 3 || D[c[T]][c[SHOP]] > 3)) } };
export function forOne(plan, who) { const was = moods(plan); return search(plan, { ...GLAD[who], ok: (m) => m[who] === 2 }, (q, m, left) => [WHO.filter((w) => w !== who && was[w] !== null && m[w] < was[w]).length, 2 - left], who); }
const FINE = { must: () => false, break: (i, c, D) => (i === SCHOOL && row4(c[SCHOOL])) || (i === W && (D[c[W]][c[DOC]] > 4 || D[c[W]][c[SHOP]] > 4)) || (i === NV && D[c[NV]][c[SCHOOL]] > 4) || (i === H && (row4(c[H]) || D[c[H]][c[SCHOOL]] < 2)) || (i === T && (busD[c[T]] > 5 || D[c[T]][c[SCHOOL]] > 5 || D[c[T]][c[SHOP]] > 5)) };
export const forAll = (plan) => search(plan, { ...FINE, ok: (m) => WHO.every((w) => m[w] > 0) }, (q, m, left) => [-Object.values(m).filter((v) => v === 2).length, 2 - left]);
