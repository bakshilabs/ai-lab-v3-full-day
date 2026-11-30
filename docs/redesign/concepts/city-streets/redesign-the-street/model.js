// The model of "Redesign the Street". It works out what happens on Cross Street in one busy lunchtime from the six strips that are really on the street.
// It draws nothing and holds no words. A street is a list of six kinds, from north to south: 'cars' | 'bus' | 'bikes' | 'trees' | 'parking' | 'walking'.
// There is no chance in it: the same street always gives the same answer.
export const KINDS = ['cars', 'bus', 'bikes', 'walking', 'trees', 'parking'];
export const STOCK = { cars: 4, bus: 1, bikes: 1, walking: 2, trees: 1, parking: 1 };   // ten strips for six spaces
export const FIRST = ['walking', 'cars', 'cars', 'cars', 'cars', 'walking'];          // the street as the child finds it

const next = (street, i, kind) => street[i - 1] === kind || street[i + 1] === kind;
export function work(street) {
  const n = (kind) => street.filter((k) => k === kind).length, cars = n('cars'), walking = n('walking'), bus = street.indexOf('bus'), bikes = street.indexOf('bikes'), trees = street.indexOf('trees'), parking = street.indexOf('parking');
  const busStop = bus >= 0 && next(street, bus, 'walking');          // a bus lane beside a pavement gets a bus stop
  const shade = trees >= 0 && next(street, trees, 'walking');       // trees beside a pavement give shade and benches
  // the delivery van: it parks if there is parking, and otherwise it stops in a traffic lane and holds up whatever uses that lane
  const van = parking >= 0 ? (cars || bus >= 0 ? 'parked' : 'none') : cars ? 'cars' : bus >= 0 ? 'bus' : 'none';
  const blocked = van === 'cars' && cars <= 2;                       // with three or four car lanes the cars can pass the van
  const busStuck = bus < 0 && cars > 0;                              // with no lane of its own, the number 7 bus sits among the cars
  const people = {
    car: [0, 4, 7, 9, 10][cars] - (blocked ? 1 : 0),
    bus: bus >= 0 ? (busStop ? 15 : 9) - (van === 'bus' ? 4 : 0) : [0, 3, 2, 1, 0][cars],
    bike: bikes >= 0 ? 6 : cars + (bus >= 0 ? 1 : 0) === 0 || cars >= 3 ? 0 : 1,
    foot: walking ? Math.max(0, [0, 4, 7][walking] + (shade ? 1 : 0) - [0, 0, 1, 3, 5][cars]) : 0,
  };
  const total = people.car + people.bus + people.bike + people.foot;
  const lamps = walking ? Math.min(5, cars + (cars >= 3 ? 1 : 0)) : null;   // how many waiting lamps light before the family can cross; null when there is no pavement to walk on
  const pollution = Math.max(0, Math.min(10, 2 * cars + (busStuck ? 2 : bus >= 0 ? 1 : 0) - (trees >= 0 ? 1 : 0)));
  const speed = cars ? [0, 2, 3, 4, 5][cars] - (blocked ? 1 : 0) : 0;      // how fast the cars went, out of 5; 0 when no car could use the street
  return { street, cars, walking, bus, bikes, trees, parking, busStop, shade, van, blocked, busStuck, people, total, lamps, pollution, speed, better: 0.04 + 0.92 * (1 - pollution / 10),
    friend: busStop ? 'arrives' : bus >= 0 ? 'no stop' : busStuck ? 'stuck' : 'no bus' };
}
// The marks of the four checks: 'g' is a tick, 'f' a dash and 'p' a cross.
export const marks = (r) => ({
  people: r.total >= 28 ? 'g' : r.total >= 16 ? 'f' : 'p',
  crossing: r.lamps === null ? 'p' : r.lamps <= 1 ? 'g' : r.lamps <= 3 ? 'f' : 'p',
  pollution: r.pollution <= 2 ? 'g' : r.pollution <= 6 ? 'f' : 'p',
  speed: r.speed >= 4 ? 'g' : r.speed >= 2 ? 'f' : 'p',
});

// Florence's streets. She keeps a pavement along each row of shops, so that people can reach the shop doors, and searches every way of filling
// the four spaces between them for the street that does best on the one goal she is given. Among equal streets she takes the one where more people get through.
export const GOALS = ['cars', 'people', 'air'];
const SCORE = { cars: (r) => [r.speed, r.people.car, r.total], people: (r) => [r.total, -r.pollution], air: (r) => [-r.pollution, r.total] };
export function arrange(goal) {
  const order = ['bus', 'cars', 'bikes', 'parking', 'trees'], left = { ...STOCK, walking: 0 }, inner = []; let best = null, bestScore = null;
  const better = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] > b[i]; return false; };
  const fill = () => { if (inner.length === 4) { const street = ['walking', ...inner, 'walking'], score = SCORE[goal](work(street)); if (!best || better(score, bestScore)) { best = street; bestScore = score; } return; }
    for (const k of order) if (left[k] > 0) { left[k]--; inner.push(k); fill(); inner.pop(); left[k]++; } };
  fill(); return best;
}
