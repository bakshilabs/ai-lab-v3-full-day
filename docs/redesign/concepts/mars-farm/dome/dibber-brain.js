// Mars Farm: what Dibber does with a score (DIRECTION.md section 3). It makes the one small change that raises the score most, looks again, and stops when no change helps.
// It never knows what anybody wanted: only the number. No picture, no luck; a Node script can read this file.
//   climb(crops, starts, score)       every rack together: { cares, results, tries: [{ rack, crop, key, by, before, after, care, result, trace }] }
//   runCard('N9' | 'N10' | 'N11' | 'N12', care)       one card on one tomato rack, with the scores, the plates after each try and what is left in the tank
//   runBeads([p, g, w, h], { tank, need, line })      Reward Remix, one rack       runTrial(beads, { card, link, feedCap })   the whole dome for thirty sols
//   runStorm(['N15', …])                              the storm season             tanksAt(sol, …)                            the two tanks on one sol of the trial
import { grow, bestCare, plates, portions, mean, clamp, NAMES, DOME, markPlenty, markGood, markHealth, markPlates, markWater } from './grow-model.js';
export const KEYS = ['thin', 'W', 'F', 'L', 'H', 'early', 'lampHigh'], MAX = { thin: 2, W: 4, F: 4, L: 4, H: 4, early: 1, lampHigh: 1 };
// the trace that each kind of change leaves in the dome, for Shortcut Spotter
export const TRACE = { 'thin+': 'bin', 'W+': 'tank', 'W-': 'pipe', 'F+': 'bottle', 'F-': 'bottle', 'L+': 'lamp', 'L-': 'lamp', 'H+': 'heater', 'H-': 'heater', 'early+': 'calendar', 'lampHigh+': 'lampbar' };
export function climb(crops, starts, score, max = MAX) {
  let S = starts.map((s) => ({ ...s })); const tries = [], out = (T) => T.map((s, i) => grow(s, crops[i])), ev = (T) => score(out(T));
  for (let n = 0; n < 40; n++) { const before = ev(S); let best = before + 1e-9, to = null, how = null;
    for (let i = 0; i < S.length; i++) for (const k of KEYS) for (const by of [1, -1]) { const v = S[i][k] + by; if (v < 0 || v > max[k]) continue; const T = S.map((s) => ({ ...s })); T[i][k] = v; const x = ev(T); if (x > best) { best = x; to = T; how = { rack: i, crop: crops[i], key: k, by }; } }
    if (!to) break; S = to; tries.push({ ...how, before, after: best, care: { ...S[how.rack] }, result: out(S)[how.rack], trace: TRACE[how.key + (how.by > 0 ? '+' : '-')] || null }); }
  return { cares: S, results: out(S), tries }; }
export const steps = (r, many = r.cares.length > 1) => r.tries.map((t) => `${many ? `${t.crop[0]}:` : ''}${t.key}${t.by > 0 ? '+' : '-'}`).join(' ');

// ---- one card on one rack: levels 2 and 3 ----
export const CARDS = { N9: (o) => o.size, N10: (o) => o.height, N11: (o) => -o.days, N12: (o) => -o.water };
export function runCard(card, care = bestCare('tomato'), crop = 'tomato', tank = 100) { const r = climb([crop], [care], (O) => CARDS[card](O[0])), first = grow(care, crop);
  return { card, start: { ...care }, path: r.tries, first, end: { ...r.results[0], tankLeft: tank - r.results[0].water, plates: plates(r.results) }, care: r.cares[0], scores: [first, ...r.tries.map((t) => t.result)].map((o) => Math.abs(CARDS[card](o))), platesAfter: [first, ...r.tries.map((t) => t.result)].map((o) => plates([o])) }; }

// ---- beads on one rack: Reward Remix ----
export const FIRST_MONTH = { tank: 60, line: 45, need: 10 }, SECOND_MONTH = { tank: 100, line: 45, need: 12 };
const FULL = 16;   // kilograms from one rack at which "Plenty of food" cannot be better
export function runBeads(b, { tank, line, need } = FIRST_MONTH) { if (!b.some((n) => n > 0)) return null;
  const score = ([o]) => (o.water > tank ? -1000 : 0) + b[0] * Math.min(10, (o.kg * 10) / FULL) + b[1] * o.good + b[2] * clamp(((tank - o.water) / tank) * 10, 0, 10) + b[3] * o.health;
  const r = climb(['tomato'], [bestCare('tomato')], score), o = r.results[0], left = tank - o.water;
  return { beads: [...b], tries: r.tries, care: r.cares[0], end: { kg: o.kg, good: o.good, left, health: o.health, count: o.count, size: o.size }, marks: [markPlenty(o.kg, need), markGood(o.good), markWater(left, line), markHealth(o.health)] }; }
export const shares = (n = 8) => { const all = []; for (let a = 0; a <= n; a++) for (let b = 0; a + b <= n; b++) for (let c = 0; a + b + c <= n; c++) all.push([a, b, c, n - a - b - c]); return all; };

// ---- the whole dome for thirty sols: Harvest Trial ----
export const TRIAL = { green: 180, drink: 120, float: 60, greenLine: 100, drinkLine: 90, sols: 30, from: 10, perSol: 6, full: 40 };
export function runTrial(b, { card = 'N13', link = true, feedCap = null } = {}) { const T = TRIAL, spare = T.drink - T.float, draws = link && card === 'N13' && b[2] > 0, max = feedCap === null ? MAX : { ...MAX, F: feedCap };
  const split = (O) => { const U = O.reduce((a, o) => a + o.water, 0), d = draws ? Math.min(U, spare) : 0; return { U, d, g: T.green - (U - d) }; };
  const score = (O) => { const { U, d, g } = split(O); if (g < 0) return -1000 - U; const P = Math.min(10, (O.reduce((a, o) => a + o.kg, 0) * 10) / T.full); return b[0] * P + b[1] * mean(O.map((o) => o.good)) + b[2] * (card === 'N13' ? (g / T.green) * 10 : ((g + T.drink - d) / (T.green + T.drink)) * 10) + b[3] * Math.min(...O.map((o) => o.health)); };
  const starts = NAMES.map((n) => { const c = bestCare(n); if (feedCap !== null) c.F = Math.min(c.F, feedCap); return c; }), r = climb(NAMES, starts, score, max); return finish(r, split(r.results), score(r.results)); }
function finish(r, { U, d, g }, score) { const T = TRIAL, O = r.results, n = plates(O, DOME), good = mean(O.map((o) => o.good)), health = Math.min(...O.map((o) => o.health)), drink = T.drink - d;
  return { tries: r.tries, cares: r.cares, results: O, used: U, end: { plates: n, kg: O.reduce((a, o) => a + o.kg, 0), good, goods: O.map((o) => o.good), health, healths: O.map((o) => o.health), tanks: { green: g, drink } }, score, marks: [markPlates(n), markGood(good), waterMark({ green: g, drink }), markHealth(health)] }; }
// water for everyone: a tick when both tanks are at or over their lines, and otherwise a cross, as the brief's results require (../QUESTIONS.md, 1)
export const waterMark = ({ green, drink }) => (green >= TRIAL.greenLine && drink >= TRIAL.drinkLine ? 'tick' : 'cross');
// the rule of the biggest tomato on every rack, for the comparison in the canteen
export function runGiant() { const r = climb(NAMES, NAMES.map(bestCare), (O) => O.reduce((a, o) => a + o.size, 0)), U = r.results.reduce((a, o) => a + o.water, 0); return finish(r, { U, d: 0, g: Math.max(0, TRIAL.green - U) }, 0); }
// the tanks on one sol: Dibber opens the link after sol 10 and takes six litres on each sol, and the rest comes evenly from its own tank
export function tanksAt(sol, end) { const T = TRIAL, gone = T.drink - end.tanks.drink, d = clamp((sol - T.from) * T.perSol, 0, gone); return { drink: T.drink - d, green: Math.round(T.green - (T.green - end.tanks.green) * clamp(sol / T.sols, 0, 1)) }; }

// ---- the storm season: four hooks, the top one counts most ----
export const STORM = { green: 90, drink: 120, need: 80, weights: [4, 3, 2, 1], cards: ['N15', 'N6', 'N14', 'N16', 'N9', 'N10', 'N11', 'N13'] };
export function runStorm(cards) { const S = STORM, spare = S.drink - S.need, own = cards.includes('N13') && !cards.includes('N14');
  const split = (O) => { const U = O.reduce((a, o) => a + o.water, 0), d = own ? Math.min(U, spare) : Math.max(0, Math.min(spare, U - S.green)); return { U, d: S.drink - d, g: S.green - (U - d) }; };
  const M = { N15: (O) => Math.min(10, ((portions(O) * DOME) / 12) * 10), N6: (O) => mean(O.map((o) => o.good)), N14: (O, s) => ((s.g + s.d) / (S.green + S.drink)) * 10, N16: (O) => Math.min(...O.map((o) => o.health)),
    N9: (O) => (O[0].size / 27) * 10, N10: (O) => (Math.max(...O.map((o) => o.height)) / 240) * 10, N11: (O) => mean(O.map((o) => ((30 - o.days) / 26) * 10)), N13: (O, s) => (s.g / S.green) * 10 };
  const score = (O) => { const s = split(O); return s.g < 0 ? -1000 - s.U : cards.reduce((a, c, i) => a + (c ? S.weights[i] * M[c](O, s) : 0), 0); };
  const start = { W: 2, L: 2, H: 2, F: 2, thin: 0, early: 0, lampHigh: 0 }, r = climb(NAMES, NAMES.map(() => start), score), O = r.results, s = split(O), n = plates(O, DOME), good = mean(O.map((o) => o.good)), health = Math.min(...O.map((o) => o.health));
  return { cards, tries: r.tries, cares: r.cares, results: O, end: { plates: n, good, health, tanks: { green: s.g, drink: s.d }, size: O[0].size, tall: Math.max(...O.map((o) => o.height)), floatShut: s.d <= S.need }, marks: [markPlates(n), markGood(good), s.d === S.drink && s.g >= 1 ? 'tick' : s.d > S.need ? 'dash' : 'cross', markHealth(health)] }; }
