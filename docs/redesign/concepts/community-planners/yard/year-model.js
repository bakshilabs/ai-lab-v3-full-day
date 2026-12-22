// Level 3, Choose City Upgrades: the tin through the year, the six upgrades and Florence's forecast (levels/3-choose-city-upgrades/BRIEF.md).
// An order is a list of up to three ids, one for spring, one for summer and one for autumn. States: 0 as found, 1 better, 2 fine.
//   needs(order, season)     { bins, cars, power } in a season (1 spring, 2 summer, 3 autumn, 4 winter)
//   tinAfter(order)          the coins left after paying for the order, or null when the tin cannot pay;  tinNow(order)  the coins there are to spend in the next season
//   canPay(order, id)        whether the tin can pay for one more
//   forecast(order, id)      Florence's sheet for the card if it is built next: { season, price, tin, rows: [{ need, boxes: [{ season, state }] }], also: who or null }
//   happened(order, upTo)    the same rows for what really happened, filled as far as a season. Both come from needs(), so they always match
//   year(order)              the year sheet: { needs: [4 seasons], waited, winter, moods, touched, spent, left }
export const SEASONS = ['spring', 'summer', 'autumn', 'winter'], NEEDS = ['bins', 'cars', 'power'], INCOME = [3, 2, 1], SPEAKS = { bins: 'wilf', cars: 'marta', power: 'halima' };
export const UPGRADES = { shed: { need: 'bins', price: 3, fast: true, touches: 'wilf' }, compost: { need: 'bins', price: 1 }, bus: { need: 'cars', price: 3, fast: true, touches: 'halima' }, bike: { need: 'cars', price: 2, power: true }, wind: { need: 'power', price: 3, fast: true, touches: 'marta' }, sun: { need: 'power', price: 2 } };
export const IDS3 = Object.keys(UPGRADES);
const one = (order, id, season, ownPower) => { const i = order.indexOf(id); if (i < 0 || i + 1 > season) return 0; const u = UPGRADES[id]; if (u.fast) return 2; return season > i + 1 && (!u.power || ownPower) ? 2 : 1; };
export function needs(order, season) { const best = (n, p) => Math.max(...IDS3.filter((id) => UPGRADES[id].need === n).map((id) => one(order, id, season, p))), power = best('power', false); return { bins: best('bins'), cars: best('cars', power >= 1), power }; }
export function tinAfter(order) { let t = 0; for (let i = 0; i < order.length; i++) { t += INCOME[i]; t -= UPGRADES[order[i]].price; if (t < 0) return null; } return t; }
export const tinNow = (order) => (order.length > 2 ? tinAfter(order) : tinAfter(order) + INCOME[order.length]);
export const canPay = (order, id) => order.length < 3 && !order.includes(id) && UPGRADES[id].price <= tinNow(order);
const changed = (id) => [UPGRADES[id].need];
const rows = (order, id, from, to) => { const more = ['wind', 'sun'].includes(id) && order.includes('bike') && order.indexOf('bike') < order.indexOf(id) ? ['cars'] : []; return [...changed(id), ...more].map((need) => ({ need, boxes: Array.from({ length: to - from + 1 }, (_, k) => ({ season: from + k, state: needs(order, from + k)[need] })) })); };
export function forecast(order, id) { const o = [...order, id], s = o.length, now = tinNow(order); return { id, season: s, price: UPGRADES[id].price, tin: now - UPGRADES[id].price, missing: Math.max(0, UPGRADES[id].price - now), rows: rows(o, id, s, 4), also: UPGRADES[id].touches || null }; }
export function happened(order, id, upTo) { const s = order.indexOf(id) + 1; return { id, season: s, tin: tinAfter(order.slice(0, s)), rows: rows(order.slice(0, s), id, s, 4).map((r) => ({ need: r.need, boxes: r.boxes.map((b) => ({ season: b.season, state: b.season <= upTo ? needs(order, b.season)[r.need] : null })) })), also: UPGRADES[id].touches || null }; }
export function year(order) { const by = [1, 2, 3, 4].map((s) => needs(order, s)), winter = by[3], touched = order.map((id) => UPGRADES[id].touches).filter(Boolean), m = {}; for (const n of NEEDS) m[SPEAKS[n]] = winter[n]; for (const w of touched) m[w] = Math.min(m[w], 1);
  const waited = Object.fromEntries(NEEDS.map((n) => [n, by.filter((b) => b[n] < 2).length])), zero = Object.fromEntries(NEEDS.map((n) => [n, by.filter((b) => b[n] === 0).length]));
  return { needs: by, winter, moods: m, touched, waited, asFound: zero, spent: order.map((id) => UPGRADES[id].price), left: tinAfter(order), blooms: order.includes('compost') }; }
export const orders = () => IDS3.flatMap((a) => IDS3.filter((b) => b !== a).flatMap((b) => IDS3.filter((c) => c !== a && c !== b).map((c) => [a, b, c])));
