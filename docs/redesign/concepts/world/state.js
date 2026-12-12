// Which towns of chapter 1 the world map shows as finished, part-way through, and next (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md, section 2.3).
// One small shared file, so that no game's opening keeps its own hand-written list of finished towns. It reads the device and writes nothing.
//
//   ORDER                the six games of chapter 1, in order, by their ids in ../city-streets/journey/world.js
//   worldState(here)     here: the id of the game being opened ('robot', say), or null on the world map screen
//                        gives back { done: [ids], started: [ids], here, next }
//                          done     finished on this device, or coming before `here` in ORDER (a child may be on a different laptop from last week);
//                                   `here` itself is never in it, because an opening plays only for a new game
//                          started  part-way through on this device and not done
//                          here     the same as the argument
//                          next     `here` when it is given; on the world map screen, the first town in ORDER that is not done (null when all six are)
//   NAMES                the ids of world.js against the ids of the start page (games/ecotown/game/js/series.js) and the device keys, for reference
//
// For checking only: ?worlddone=eco,roads on a page's address replaces what the device says is finished, and ?worldstarted=sky what it says is started
// (ORDER before `here` still counts as done). Nothing is written.
export const ORDER = ['eco', 'roads', 'sky', 'robot', 'wild', 'power'];

// The tests below are copied from the start page, because a file under docs/redesign/concepts/ cannot import from games/:
//   GAME_DONE and GAME_STARTED in games/ecotown/game/js/series.js (City Streets, Sky Routes, Robot Farm, Wildlife Detective, Power City), and for Eco Town
//   the list 'eco-town-game-1' (games/ecotown/game/js/hub.js and progress() in series.js: six levels from 0 to 5 is done, one or more is started).
// If the start page's tests change, change these to match.
const ecoLevels = (v) => (Array.isArray(v) ? new Set(v.filter((i) => Number.isInteger(i) && i >= 0 && i < 6)).size : 0);
const DONE = {
  eco: ['eco-town-game-1', (v) => ecoLevels(v) >= 6],
  roads: ['citystreets.game.v1', (v) => Number.isInteger(v) && v >= 7],
  sky: ['skyroutes.game.v1', (v) => Array.isArray(v) && v.includes(6)],
  robot: ['robotfarm.game.v1', (v) => Array.isArray(v) && v.includes(6)],
  wild: ['wildlife.game.v1', (v) => Array.isArray(v?.done) && [0, 1, 2, 3, 4, 5, 6, 7].every((i) => v.done.includes(i))],
  power: ['powercity.v1', (v) => Array.isArray(v?.done) && v.done.includes(6)],
};
const STARTED = {
  eco: ['eco-town-game-1', (v) => ecoLevels(v) >= 1],
  roads: ['citystreets.game.v1', (v) => Number.isInteger(v) && v >= 1],
  sky: ['skyroutes.game.v1', (v) => Array.isArray(v) && v.length >= 1],
  robot: ['robotfarm.game.v1', (v) => Array.isArray(v) && v.length >= 1],
  wild: ['wildlife.game.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
  power: ['powercity.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
};
// world.js id -> [start page id (series.js), the game's page from this folder (concepts/world/)]
export const NAMES = {
  eco: ['town', '../game/index.html'],
  roads: ['roads', '../city-streets/game/index.html'],
  sky: ['drone', '../sky-routes/game/index.html'],
  robot: ['robots', '../robot-farm/game/index.html'],
  wild: ['film', '../wildlife-detective/game/index.html'],
  power: ['power', '../power-city/game/index.html'],
};

const get = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };   // the device's memory may be off: nothing is finished
const read = (table) => ORDER.filter((id) => { const [key, test] = table[id]; try { return !!test(JSON.parse(get(key) || 'null')); } catch (e) { return false; } });
const fromQuery = (name) => { try { const q = new URLSearchParams(location.search); if (!q.has(name)) return null; return q.get(name).split(',').filter((id) => ORDER.includes(id)); } catch (e) { return null; } };

export function worldState(here = null) {
  const before = here && ORDER.includes(here) ? ORDER.slice(0, ORDER.indexOf(here)) : [];
  const device = fromQuery('worlddone') ?? read(DONE), deviceStarted = fromQuery('worldstarted') ?? read(STARTED);
  const done = ORDER.filter((id) => id !== here && (before.includes(id) || device.includes(id)));   // the game being opened is never shown as finished in its own opening
  const started = ORDER.filter((id) => !done.includes(id) && deviceStarted.includes(id));
  const next = here || ORDER.find((id) => !done.includes(id)) || null;
  return { done, started, here, next };
}
