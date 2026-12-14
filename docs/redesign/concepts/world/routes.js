// The roads as a grid of squares, and the shortest way along them between two towns. It imports nothing, so that arrive.js uses it in a page and
// path-check.mjs uses the very same code under Node. (Moved here from arrive.js on 14 December 2026, unchanged, so that the ribbon's routes of chapter 2
// can be checked under Node.)
//
//   makeRoutes({ isRoad, town, EDGE })   isRoad(ix, iz), town(id) and EDGE as in ../city-streets/journey/world.js
//     .route(a, b)                        the squares along the roads from the road square nearest town a's middle to the one nearest town b's
//                                         (a breadth-first search over the four neighbours); [] when there is no way
//     .nearestRoad(t)                     the road square nearest a town's middle
export function makeRoutes({ isRoad, town, EDGE }) {
  let ROAD = null;
  const roads = () => { if (ROAD) return ROAD; ROAD = new Set(); for (let iz = EDGE.z0; iz <= EDGE.z1; iz++) for (let ix = EDGE.x0; ix <= EDGE.x1; ix++) if (isRoad(ix, iz)) ROAD.add(ix + ',' + iz); return ROAD; };
  const nearestRoad = (t) => { let best = null, bd = Infinity; for (const k of roads()) { const [ix, iz] = k.split(',').map(Number), d = (ix + 0.5 - t.c[0]) ** 2 + (iz + 0.5 - t.c[1]) ** 2; if (d < bd) { bd = d; best = [ix, iz]; } } return best; };
  function route(a, b) { const R = roads(), s = nearestRoad(town(a)), e = nearestRoad(town(b)); if (!s || !e) return [];
    const key = (p) => p[0] + ',' + p[1], from = new Map([[key(s), null]]), q = [s];
    while (q.length) { const p = q.shift(); if (p[0] === e[0] && p[1] === e[1]) break; for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = [p[0] + dx, p[1] + dz], k = key(n); if (R.has(k) && !from.has(k)) { from.set(k, p); q.push(n); } } }
    if (!from.has(key(e))) return [];
    const out = []; for (let p = e; p; p = from.get(key(p))) out.push(p); return out.reverse(); }
  return { route, nearestRoad };
}

// The towns the ribbon of light runs through, in order (arrive.js uses this; path-check.mjs checks every one).
// Chapter 1: the finished towns, then the destination. Chapter 2: Power City (the last game of chapter 1), the finished towns of chapter 2, then the
// destination, so that the last stretch always runs from the previous game's town to this game's.
export function ribbonChain({ chapter = 1, finished = [], here = null }) {
  return chapter === 2 ? ['power', ...finished, ...(here ? [here] : [])] : (here ? [...finished, here] : finished); }
