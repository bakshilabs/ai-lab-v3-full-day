// catalogue.js: the one table of Game 0 and the nineteen missions, and the one place that says how "finished" and "started" are read from the device
// (docs/redesign/PART-2-SHARED-PLAN.md, sections 0 and 1.3). It imports nothing and writes nothing, so every page and every script can load it.
//   MISSIONS                 the nineteen missions in the order they are played; START is Game 0; CATALOGUE is START and then MISSIONS
//   entry(id)                one row, or null:
//                              id, n (null for Community Planners, 0 for Game 0), name, chapter (1, 2 or 3; null for Game 0), prefix (of its record keys)
//                              folder, page, data   from docs/redesign/concepts/: its folder, its joined page, and the file with its rewards (REWARDS)
//                              concept              the id of its AI concept label in words.js
//                              list                 the key that holds its list of finished steps
//                              attempt              where its attempt is kept: 'game' in <prefix>.game.v1 (the six Mars missions), 'own' in <prefix>.attempt.v1 (the other thirteen)
//                              creative             the key of its creative world
//                              creativeMade         false while its creative play is not built (CREATIVE_WAITS below), so that nothing promises to keep what the child created
//   CHAPTERS                 the owner's names of the three chapters
//   finished(id, read)       true when the mission has been completed at least once: its list says so, or its rewards say `once: true` (Community Planners says `done: true`)
//   started(id, read)        true when at least one step of the present attempt has ended (a finished mission is usually "started" too; ask finished() first)
//   onceIn(rewards)          the same `once` test for a rewards record that has already been read
//   read(key)                gives the parsed value of a key, or null. Without it the browser's own storage is read
// The start page keeps a second copy of these tests in games/ecotown/game/js/series.js, because it cannot import from here. done-agree.mjs fails when the two disagree.

export const CHAPTERS = { 1: 'Build the Future City', 2: 'Bring the City to Life', 3: 'Build on Mars' };

const steps = (v) => (Array.isArray(v) ? v : Array.isArray(v?.done) ? v.done : []);
const ecoLevels = (v) => (Array.isArray(v) ? new Set(v.filter((i) => Number.isInteger(i) && i >= 0 && i < 6)).size : 0);
const some = (v) => steps(v).length >= 1, holds = (n) => (v) => steps(v).includes(n), plainList = (v) => (Array.isArray(v) ? v : []), inDone = (v) => (Array.isArray(v?.done) ? v.done : []);

// the missions whose creative play is not built yet. Take an id out when its "Continue Creating" opens something: the replay question (finished.js) then speaks of the things the child has created
const CREATIVE_WAITS = ['sky', 'robot', 'wild', 'power', 'fest', 'inv', 'surp', 'port', 'resc', 'rock'];

// id, number, name, chapter, prefix, folder, the list's key, is the list finished, is it started. A row may name its own key for the creative world
const row = (id, n, name, chapter, prefix, folder, list, done, begun, more = {}) => Object.freeze({ id, n, name, chapter, prefix, folder, page: folder === 'game' ? 'game/index.html' : `${folder}/game/index.html`, data: folder === 'game' ? 'game/rewards-data.js' : `${folder}/game/rewards-data.js`,
  concept: `W-concept-${id}`, list, attempt: 'own', creative: `${prefix}.creative.v1`, creativeMade: !CREATIVE_WAITS.includes(id), done, begun, ...more });
const mars = (id, n, name, prefix, folder, world = 'creative') => row(id, n, name, 3, prefix, folder, `${prefix}.game.v1`, (v) => v?.complete === true, (v) => inDone(v).length >= 1, { attempt: 'game', creative: `${prefix}.${world}.v1` });
const chapter2 = (id, n, name, prefix, folder) => row(id, n, name, 2, prefix, folder, `${prefix}.game.v1`, holds(6), some);

export const MISSIONS = Object.freeze([
  row('eco', 1, 'Eco Town', 1, 'ecogame', 'game', 'eco-town-game-1', (v) => ecoLevels(v) >= 6, (v) => ecoLevels(v) >= 1),
  row('plan', null, 'Community Planners', 1, 'planners', 'community-planners', 'planners.game.v1', holds(7), some, { creative: 'planners.dream.v1' }),   // 7 is its closing
  row('roads', 2, 'City Streets', 1, 'citystreets', 'city-streets', 'citystreets.game.v1', (v) => Number.isInteger(v) && v >= 7, (v) => Number.isInteger(v) && v >= 1),
  row('sky', 3, 'Sky Routes', 1, 'skyroutes', 'sky-routes', 'skyroutes.game.v1', (v) => plainList(v).includes(6), (v) => plainList(v).length >= 1),
  row('robot', 4, 'Robot Farm', 1, 'robotfarm', 'robot-farm', 'robotfarm.game.v1', (v) => plainList(v).includes(6), (v) => plainList(v).length >= 1),
  row('wild', 5, 'Wildlife Detective', 1, 'wildlife', 'wildlife-detective', 'wildlife.game.v1', (v) => [0, 1, 2, 3, 4, 5, 6, 7].every((i) => inDone(v).includes(i)), (v) => inDone(v).length >= 1),
  row('power', 6, 'Power City', 1, 'powercity', 'power-city', 'powercity.v1', (v) => inDone(v).includes(6), (v) => inDone(v).length >= 1),   // its list is inside the game's own record
  chapter2('fest', 7, 'Festival Frenzy', 'festival', 'festival-frenzy'),
  chapter2('inv', 8, 'Impossible Inventions', 'inventions', 'impossible-inventions'),
  chapter2('surp', 9, 'Operation Surprise', 'opsurprise', 'operation-surprise'),
  chapter2('port', 10, 'Smart Port', 'smartport', 'smart-port'),
  chapter2('resc', 11, 'Rescue Crew', 'rescuecrew', 'rescue-crew'),
  chapter2('rock', 12, 'Rocket Base', 'rocketbase', 'rocket-base'),
  mars('station', 13, 'Space Station', 'spacestation', 'space-station', 'studio'),
  mars('mland', 14, 'Mars Landing', 'marslanding', 'mars-landing'),
  mars('mbase', 15, 'Mars Base', 'marsbase', 'mars-base', 'studio'),
  mars('mfarm', 16, 'Mars Farm', 'marsfarm', 'mars-farm', 'studio'),
  mars('signal', 17, 'Mars Signal Crisis', 'marssignal', 'mars-signal-crisis'),
  mars('mayor', 18, 'Mars Mayor', 'marsmayor', 'mars-mayor'),
]);
// Game 0 keeps one flag in explorer.v1 and has no rewards. Its name is a word of words.js, because it is a sign that a child presses
export const START = Object.freeze({ id: 'start', n: 0, name: null, nameWord: 'W-starthere-name', chapter: null, prefix: null, folder: 'start-here', page: 'start-here/index.html', data: null, concept: null, list: 'explorer.v1', attempt: null, creative: null, done: (v) => v?.startHere === 'done', begun: () => false });
export const CATALOGUE = Object.freeze([START, ...MISSIONS]);
export const entry = (id) => CATALOGUE.find((m) => m.id === id) || null;
export const byPrefix = (prefix) => MISSIONS.find((m) => m.prefix === prefix) || null;

const device = (key) => { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; } };   // no storage or a broken record: nothing is finished
const test = (fn, v) => { try { return !!fn(v); } catch (e) { return false; } };
export const onceIn = (rewards) => rewards?.once === true || rewards?.done === true;
export function finished(id, read = device) { const m = entry(id); return !!m && (test(m.done, read(m.list)) || (!!m.prefix && onceIn(read(`${m.prefix}.rewards.v1`)))); }
export function started(id, read = device) { const m = entry(id); return !!m && test(m.begun, read(m.list)); }
