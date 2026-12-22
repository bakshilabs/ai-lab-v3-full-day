// Level 3, Choose City Upgrades: the tin through the year, the six upgrades and Florence's forecast (levels/3-choose-city-upgrades/BRIEF.md).
// An order is a list of up to three ids, one for spring, one for summer and one for autumn. States: 0 as found, 1 better, 2 fine.
//   needs(order, season)     { bins, cars, power } in a season (1 spring, 2 summer, 3 autumn, 4 winter)
//   tinAfter(order)          the coins left after paying for the order, or null when the tin cannot pay;  tinNow(order)  the coins there are to spend in the next season
//   canPay(order, id)        whether the tin can pay for one more
//   forecast(order, id)      Florence's sheet for the card if it is built next: { season, price, tin, rows: [{ need, boxes }], also: who or null }. There is one row, for the need the upgrade helps, with two boxes:
//                            { when: 'now', state } is the season it is built in and { when: 'after', state } the next one. No upgrade's boxes depend on another upgrade.  charge: true when the bike dock and the wind mast or the sun roofs are now both built, for the "Also" row: the dock's lamps light and two bikes charge there, and no need changes
//   happened(order, id, upTo)  the same row for what really happened: a box's state is null until its season has ended.  charges(order, season) says whether the bikes charge in that season
//   year(order)              the year sheet: { needs: [4 seasons], waited, winter, moods, touched, spent, left }
export const SEASONS = ['spring', 'summer', 'autumn', 'winter'], NEEDS = ['bins', 'cars', 'power'], INCOME = [3, 2, 1], SPEAKS = { bins: 'wilf', cars: 'marta', power: 'halima' };
export const UPGRADES = { shed: { need: 'bins', price: 3, fast: true, touches: 'wilf' }, compost: { need: 'bins', price: 1 }, bus: { need: 'cars', price: 3, fast: true, touches: 'halima' }, bike: { need: 'cars', price: 2 }, wind: { need: 'power', price: 3, fast: true, touches: 'marta' }, sun: { need: 'power', price: 2 } };
export const IDS3 = Object.keys(UPGRADES);
const one = (order, id, season) => { const i = order.indexOf(id); if (i < 0 || i + 1 > season) return 0; const u = UPGRADES[id]; if (u.fast) return 2; return season > i + 1 ? 2 : 1; };
export function needs(order, season) { const best = (n) => Math.max(...IDS3.filter((id) => UPGRADES[id].need === n).map((id) => one(order, id, season))); return { bins: best('bins'), cars: best('cars'), power: best('power') }; }
export function tinAfter(order) { let t = 0; for (let i = 0; i < order.length; i++) { t += INCOME[i]; t -= UPGRADES[order[i]].price; if (t < 0) return null; } return t; }
export const tinNow = (order) => (order.length > 2 ? tinAfter(order) : tinAfter(order) + INCOME[order.length]);
export const canPay = (order, id) => order.length < 3 && !order.includes(id) && UPGRADES[id].price <= tinNow(order);
export const power = (order, season) => needs(order, season).power >= 1;
export const charges = (order, season = 4) => { const o = order.slice(0, season); return o.includes('bike') && (o.includes('wind') || o.includes('sun')); };
const meets = (o, id) => charges(o) && (id === 'bike' || UPGRADES[id].need === 'power') && !charges(o.slice(0, -1));   // this card is the second of the two
const rows = (o, id, state) => { const s = o.indexOf(id) + 1; return [{ need: UPGRADES[id].need, boxes: ['now', 'after'].map((when, i) => ({ when, state: state(s + i) })) }]; };
export function forecast(order, id) { const o = [...order, id], s = o.length, now = tinNow(order); return { id, season: s, price: UPGRADES[id].price, tin: now - UPGRADES[id].price, missing: Math.max(0, UPGRADES[id].price - now), rows: rows(o, id, (t) => needs(o, t)[UPGRADES[id].need]), also: UPGRADES[id].touches || null, charge: meets(o, id) }; }
export function happened(order, id, upTo) { const s = order.indexOf(id) + 1; return { id, season: s, tin: tinAfter(order.slice(0, s)), rows: rows(order, id, (t) => (t <= upTo ? needs(order, t)[UPGRADES[id].need] : null)), also: UPGRADES[id].touches || null, charge: meets(order.slice(0, s), id) }; }
export function year(order) { const by = [1, 2, 3, 4].map((s) => needs(order, s)), winter = by[3], touched = order.map((id) => UPGRADES[id].touches).filter(Boolean), m = {}; for (const n of NEEDS) m[SPEAKS[n]] = winter[n]; for (const w of touched) m[w] = Math.min(m[w], 1);
  const waited = Object.fromEntries(NEEDS.map((n) => [n, by.filter((b) => b[n] < 2).length])), zero = Object.fromEntries(NEEDS.map((n) => [n, by.filter((b) => b[n] === 0).length]));
  return { needs: by, winter, moods: m, touched, waited, asFound: zero, spent: order.map((id) => UPGRADES[id].price), left: tinAfter(order), blooms: order.includes('compost') }; }
export const orders = () => IDS3.flatMap((a) => IDS3.filter((b) => b !== a).flatMap((b) => IDS3.filter((c) => c !== a && c !== b).map((c) => [a, b, c])));
