// How a storm is worked out on the 24 by 16 grid (DIRECTION.md, section 4, "The water model, exactly"). Plain code, no picture: the page and model-check.mjs use the same file.
//   storm({ pattern, ground })  gives { times, rain, tide, runs: [low, mid, high], high }, where each run is { depth: Float32Array[73], flowX, flowY, level: [73], locked: [73] }
//   rangeAt(storm, x, y, step)  gives { low, mid, high } in centimetres, rounded to 5
// Depths inside are in metres. A storm is 72 steps of ten minutes, from 18:00 to 06:00.
import { W, H, N, STEP, at, inside, ground, cover, isWater, isHarbour, walls, drains } from './layout.js';
export const STEPS = 72, START = 18 * 60, minutes = (s) => (START + s * 10) % 1440;
export const stepAt = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return (((h * 60 + m) - START + 1440) % 1440) / 10; };
const span = (a, b, mm) => ({ a: stepAt(a), b: stepAt(b), mm });
export const PATTERNS = { long: [span('19:00', '01:00', 8)], short: [span('20:00', '20:40', 30)], two: [span('19:30', '20:30', 16), span('22:30', '23:30', 16)] };
export const rainOf = (pattern) => Array.from({ length: STEPS }, (_, s) => PATTERNS[pattern].reduce((t, p) => t + (s >= p.a && s < p.b ? p.mm : 0), 0));
export const GRADES = ['dry', 'damp', 'soaked'];
const RUNOFF = { g: [0.3, 0.6, 0.9], t: [0.15, 0.35, 0.7] };
// the tide: a smooth rise and fall with its high point at 23:30. Figures in metres above the river's usual level
export const TIDE = { high: '23:30', low: -0.35, top: 0.24 };
const MOUTH = 0.08;   // a drain's mouth lies this far under its street, in metres; the river shuts the drain when it stands above the mouth
export const tideAt = (s, o = {}) => { const k = Math.cos((s - stepAt(o.high || TIDE.high)) / 74.5 * Math.PI * 2) * 0.5 + 0.5, top = TIDE.top + (o.higher || 0); return TIDE.low + (top - TIDE.low) * k; };
const DRAIN = 0.04, MARSH = 0.4;
function run(pattern, grade, times, o) { const rain = rainOf(pattern), g = Math.max(-0.5, Math.min(2.5, grade)), depth = [new Float32Array(N)], fx = [new Float32Array(N)], fy = [new Float32Array(N)], level = [], locked = [], held = new Float32Array(N), excess = new Float32Array(W);
  // half a grade past either end (drier than dry, wetter than soaked) is worked out from the slope of the three figures the plan gives
  const share = (c) => { const t = RUNOFF[c]; if (!t) return 0.9; const i = Math.max(0, Math.min(1, Math.floor(g))); return Math.max(0.05, Math.min(0.97, t[i] + (t[i + 1] - t[i]) * (g - i))); };
  const tide = (s) => tideAt(s, o); let d = depth[0]; const riverAt = (x, s) => Math.max(tide(s), 0) * (isFinite(x) ? 1 : 1) + excess[Math.min(W - 1, x)]; level.push(Float32Array.from({ length: W }, (_, x) => riverAt(x, 0))); locked.push(new Uint8Array(drains.length));
  for (let s = 0; s < STEPS; s++) { const n = Float32Array.from(d), qx = new Float32Array(N), qy = new Float32Array(N), into = new Float32Array(W), mm = rain[s] * times / 1000;
    for (let i = 0; i < N; i++) { if (isWater[i]) { if (!isHarbour[i]) into[i % W] += mm; continue; } if (cover[i] === 'm') { const room = Math.max(0, MARSH - held[i]), soak = Math.min(room, mm + n[i]); held[i] += soak; n[i] += mm - soak; } else n[i] += mm * share(cover[i]); }
    const base = Float32Array.from(n), lv = Float32Array.from({ length: W }, (_, x) => riverAt(x, s));
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = at(x, y); if (isWater[i]) continue; const mine = ground[i] + base[i], give = [];
      let want = 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (!inside(X, Y)) continue; const j = at(X, Y), wall = walls.has(dx === 1 ? `${x},${y},e` : dx === -1 ? `${X},${y},e` : dy === 1 ? `${x},${y},s` : `${x},${Y},s`) ? STEP : 0;
        if (isWater[j]) { const over = isHarbour[j] ? tide(s) : lv[X], top = ground[i] + wall; if (mine > Math.max(over, top)) { const q = (mine - Math.max(over, top)) / 3; give.push([j, q, dx, dy]); want += q; } else if (over > Math.max(mine, top)) { const q = (over - Math.max(mine, top)) / 3; n[i] += q; qx[i] -= dx * q; qy[i] -= dy * q; if (!isHarbour[j]) into[X] -= q * 0.5; } continue; }
        const other = ground[j] + base[j], lip = wall ? Math.max(ground[i], ground[j]) + wall : -9; if (mine > Math.max(other, lip)) { const q = (mine - Math.max(other, lip)) / 3; give.push([j, q, dx, dy]); want += q; } }
      const k = want > 0 ? Math.min(1, base[i] / want) : 0; for (const [j, q, dx, dy] of give) { const a = q * k; n[i] -= a; qx[i] += dx * a; qy[i] += dy * a; if (isWater[j]) { if (!isHarbour[j]) into[j % W] += a; } else n[j] += a; } }
    const lock = new Uint8Array(drains.length); drains.forEach(([x, y], k) => { const i = at(x, y); if (o.blocked && o.blocked.includes(k)) { lock[k] = 2; return; } if (lv[x] > ground[i] - MOUTH) { lock[k] = 1; return; } const a = Math.min(DRAIN, n[i]); n[i] -= a; into[x] += a; });
    // the river: eight squares east in a step, so an eighth of what came in stands in each square at a time
    for (let x = 0; x < W; x++) excess[x] = Math.max(0, excess[x] + into[x]); for (let k = 0; k < 8; k++) for (let x = W - 1; x >= 0; x--) { const a = excess[x] * 0.8; excess[x] -= a; if (x + 1 < 20) excess[x + 1] += a; }
    for (let i = 0; i < N; i++) if (n[i] < 1e-5) n[i] = 0; d = n; depth.push(d); fx.push(qx); fy.push(qy); locked.push(lock); level.push(Float32Array.from({ length: W }, (_, x) => (x >= 20 ? Math.max(tide(s + 1), -0.35) : riverAt(x, s + 1)))); }
  return { depth, fx, fy, level, locked }; }
export function storm({ pattern = 'long', ground: g = 'damp', factor = 1, higher = 0, blocked = null } = {}) { const i = GRADES.indexOf(g), o = { higher, blocked };
  const runs = [run(pattern, i - 0.5, 0.8 * factor, o), run(pattern, i, factor, o), run(pattern, i + 0.5, 1.2 * factor, o)]; const S = { pattern, ground: g, rain: rainOf(pattern).map((r) => r * factor), runs, high: 0 };
  return S; }
const five = (m) => Math.round(m * 20) * 5;
export const depthAt = (run, x, y, s) => { const a = Math.floor(s), b = Math.min(STEPS, a + 1), k = s - a, i = at(x, y); return run.depth[a][i] * (1 - k) + run.depth[b][i] * k; };
export const rangeAt = (S, x, y, s) => { const v = S.runs.map((r) => depthAt(r, x, y, s)); return { low: five(Math.min(...v)), mid: five(v[1]), high: five(Math.max(...v)) }; };
export const peakAt = (S, x, y) => { let best = { mid: -1 }, step = 0, m = -1; for (let s = 0; s <= STEPS; s++) { const v = depthAt(S.runs[1], x, y, s); if (v > m) { m = v; step = s; } } best = rangeAt(S, x, y, step); return { ...best, step, exact: m * 100 }; };
