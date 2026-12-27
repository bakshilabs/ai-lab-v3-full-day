// Mars Farm: how plants grow (DIRECTION.md section 3). Plain numbers, no picture, no luck: the same care always gives the same harvest. A Node script can read this file.
//   grow({ W, L, H, F, thin, early, lampHigh }, 'tomato' | 'lettuce' | 'potato')   gives { health, count, size, kg, good, water, height, days }
//     W water, L light, H heat, F feed: notches 0 to 4.  thin: 0 none, 1 one flower left on each plant, 2 every flower gone.  early: picked early.  lampHigh: the lamp bar is raised
//   bestCare(crop)       the healthy care of a crop          SIGNS(care, crop)   the signs that plants.js draws, in words a script can test
//   portions(list)       how many portions a harvest gives   plates(list, k)     how many of 12 plates it fills; k is 1 for one rack and DOME for the whole dome
//   kgTomato, marks()    the checks of the briefs: 'tick' | 'dash' | 'cross'
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const CROPS = { tomato: { w: 2, l: 3, h: 3, f: 2 }, lettuce: { w: 3, l: 2, h: 1, f: 1 }, potato: { w: 1, l: 2, h: 2, f: 3 } };
export const NAMES = ['tomato', 'lettuce', 'potato'], DOME = 0.42, PLATES = 12;
export const bestCare = (crop = 'tomato') => ({ W: CROPS[crop].w, L: CROPS[crop].l, H: CROPS[crop].h, F: CROPS[crop].f, thin: 0, early: 0, lampHigh: 0 });
export function grow(s, crop = 'tomato') {
  const c = CROPS[crop], { W, L, H, F, thin = 0, early = 0, lampHigh = 0 } = s;
  const dev = Math.abs(W - c.w) + Math.abs(L - c.l) + Math.abs(H - c.h) + Math.abs(F - c.f);
  let health = clamp(8 - 2 * dev - 3 * lampHigh + thin, 0, 10); if (W === 0) health = 0;
  let each = thin === 2 ? 0 : thin === 1 ? 1 : clamp(L + 2, 2, 5);
  if (lampHigh) each = 0; if (thin === 0 && health < 4) each = Math.floor(each / 2); if (W === 0) each = 0;
  const count = 4 * each;
  let size = (3 + W + F / 2) * (thin === 1 ? (W > c.w ? 3 : 1.5) : 1); if (early) size = 2;
  const kg = Math.round(count * size) / 10;
  const good = count === 0 ? 0 : clamp(8 - 3 * Math.max(0, W - c.w) - 2 * Math.abs(F - c.f) - 2 * Math.max(0, c.l - L) + (thin === 1 ? 2 : 0) - (early ? 7 : 0), 0, 10);
  return { health, count, size, kg, good, water: 5 * W * W, height: 60 + 10 * F + (lampHigh ? 80 : 0) + 15 * (4 - L), days: (early ? 8 : 30 - 2 * H - 2 * L) - (early ? 2 * Math.max(0, c.f - F) : 0) };
}
export const portions = (O) => O.reduce((a, o) => a + o.kg * (o.good >= 5 ? 1 : o.good >= 2 ? 0.5 : 0.25), 0);
export const plates = (O, k = 1) => Math.min(PLATES, Math.round(portions(O) * k));
export const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
// the size that is shown is always a whole figure
export const shown = (x) => Math.floor(x + 0.5);
// what a plant shows for its care. Each sign is a shape as well as a colour
export function signs(s, crop = 'tomato') { const c = CROPS[crop], o = grow(s, crop); return { limp: s.W < c.w ? c.w - s.W : 0, rot: s.W > c.w ? s.W - c.w : 0, thin: s.L < c.l ? c.l - s.L : 0, scorch: s.L > c.l ? s.L - c.l : 0, small: s.H < c.h ? c.h - s.H : 0, curl: s.H > c.h ? s.H - c.h : 0,
  pale: s.F < c.f ? c.f - s.F : 0, burnt: s.F > c.f ? s.F - c.f : 0, bolt: crop === 'lettuce' && (s.H > c.h || s.L > c.l), bare: s.thin || 0, early: !!s.early, tall: !!s.lampHigh, health: o.health, fruit: o.count / 4, size: o.size, height: o.height, watery: s.W > c.w }; }
// ---- the four checks. A tick, a dash or a cross is a shape first and a colour second ----
export const mark3 = (v, tick, dash) => (v >= tick ? 'tick' : v >= dash ? 'dash' : 'cross');
export const markPlenty = (kg, tick = 10, dash = 6) => mark3(kg, tick, dash), markGood = (g) => mark3(g, 7, 4), markHealth = (h) => mark3(h, 6, 4), markPlates = (n) => mark3(n, 12, 8), markWater = (left, line) => mark3(left, line, line / 2);
