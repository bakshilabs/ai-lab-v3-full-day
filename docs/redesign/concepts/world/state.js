// Which towns of chapter 1 the world map shows as finished, part-way through, and next (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md, section 2.3).
// One small shared file, so that no game's opening keeps its own hand-written list of finished towns. It reads the device and writes nothing.
//
//   ORDER                the six games of chapter 1, in order, by their ids in ../city-streets/journey/world.js
//   CHAPTER1             (24 Dec 2026) the seven places of chapter 1 in the order they are played: Eco Town, then Community Planners ('plan', which has no number of its own),
//                        then the other five. Everything below works from this list. ORDER stays the list of the six numbered games, because the finished opening of
//                        Power City gives every town of ORDER a sign from its own table of six places, and would stop at a seventh
//   worldState(here)     here: the id of the game being opened ('robot', say), or null on the world map screen
//                        gives back { done: [ids], started: [ids], here, next }
//                          done     finished on this device, or coming before `here` in CHAPTER1 (a child may be on a different laptop from last week);
//                                   `here` itself is never in it, because an opening plays only for a new game
//                          started  part-way through on this device and not done
//                          here     the same as the argument
//                          next     `here` when it is given; on the world map screen, the first town in CHAPTER1 that is not done (null when all seven are)
//   NAMES                the ids of world.js against the ids of the start page (games/ecotown/game/js/series.js) and the device keys, for reference
//
// For checking only: ?worlddone=eco,roads on a page's address replaces what the device says is finished, and ?worldstarted=sky what it says is started
// (CHAPTER1 before `here` still counts as done). Nothing is written.
//
// Chapter 2 ("Bring the City to Life", games 7 to 12). ORDER above is unchanged and still means chapter 1; a game of chapter 2 asks for the wider world:
//   ORDER2               ['fest', 'inv', 'surp', 'port', 'resc', 'rock'], the ids of world.js
//   ALL                  CHAPTER1 then ORDER2: the thirteen towns of Earth in order
//   chapterOf(id)        1 or 2 (null for an unknown id)
//   worldState(here, { chapter })   here in ORDER2 (or chapter: 2 with here null, the world map screen) gives the chapter 2 state:
//                          done     every town of chapter 1 at once, the chapter 2 towns before `here`, and those finished on this device (never `here`)
//                          started  chapter 2 towns part-way through on this device and not done
//                          next     `here`, or on the world map screen the first chapter 2 town that is not done (null when all are)
//                          chapter  2;  towns  ORDER2 (the towns of the chapter being played);  order  ALL
//                        A chapter 1 call is unchanged; it only gains chapter: 1, towns: CHAPTER1 and order: CHAPTER1.
//
// Chapter 3 ("Build on Mars", games 13 to 18; ../mars-chapter/AGREEMENT.md, section 4.2). ALL stays the towns of Earth, because the built games read it:
//   ORDER3               ['station', 'mland', 'mbase', 'mfarm', 'signal', 'mayor'];   EVERY   every game in order
//   worldState(here, { chapter: 3 })   here in ORDER3, or chapter: 3 with here null, gives the chapter 3 state: done holds every town of Earth, the games of chapter 3
//                        before `here` and those finished on this device (never `here`); chapter 3; towns ORDER3; order EVERY
//   chapter3Reached()    true when a chapter 3 game is finished or started on this device (or named in ?worlddone= / ?worldstarted=)
//   chapter2Reached()    true when a chapter 2 game is finished or started on this device (or named in ?worlddone= / ?worldstarted=)
export const ORDER = ['eco', 'roads', 'sky', 'robot', 'wild', 'power'];
export const CHAPTER1 = ['eco', 'plan', 'roads', 'sky', 'robot', 'wild', 'power'];
export const ORDER2 = ['fest', 'inv', 'surp', 'port', 'resc', 'rock'];
export const ALL = [...CHAPTER1, ...ORDER2];
export const ORDER3 = ['station', 'mland', 'mbase', 'mfarm', 'signal', 'mayor'];
export const EVERY = [...ALL, ...ORDER3];
export const chapterOf = (id) => (CHAPTER1.includes(id) ? 1 : ORDER2.includes(id) ? 2 : ORDER3.includes(id) ? 3 : null);

// The tests below are copied from the start page, because a file under docs/redesign/concepts/ cannot import from games/:
//   GAME_DONE and GAME_STARTED in games/ecotown/game/js/series.js (City Streets, Sky Routes, Robot Farm, Wildlife Detective, Power City), and for Eco Town
//   the list 'eco-town-game-1' (games/ecotown/game/js/hub.js and progress() in series.js: six levels from 0 to 5 is done, one or more is started).
// If the start page's tests change, change these to match.
// chapter 3: every game keeps { done: [finished levels], complete: true or false }, written through ../mars-chapter/shell/attempt.js. A game that was completed once also has
// once: true in <prefix>.rewards.v1, and stays finished here while the child replays it (../mars-chapter/chapter-play/REPAIR-PLAN.md, point 2)
const KEY3 = { station: 'spacestation.game.v1', mland: 'marslanding.game.v1', mbase: 'marsbase.game.v1', mfarm: 'marsfarm.game.v1', signal: 'marssignal.game.v1', mayor: 'marsmayor.game.v1' };
const table3 = (test) => Object.fromEntries(ORDER3.map((id) => [id, [KEY3[id], test]]));
const steps = (v) => (Array.isArray(v) ? v : Array.isArray(v?.done) ? v.done : []);
const ecoLevels = (v) => (Array.isArray(v) ? new Set(v.filter((i) => Number.isInteger(i) && i >= 0 && i < 6)).size : 0);
const DONE = {
  eco: ['eco-town-game-1', (v) => ecoLevels(v) >= 6],
  plan: ['planners.game.v1', (v) => steps(v).includes(7)],   // Community Planners: its list of finished steps holds 7, the closing
  roads: ['citystreets.game.v1', (v) => Number.isInteger(v) && v >= 7],
  sky: ['skyroutes.game.v1', (v) => Array.isArray(v) && v.includes(6)],
  robot: ['robotfarm.game.v1', (v) => Array.isArray(v) && v.includes(6)],
  wild: ['wildlife.game.v1', (v) => Array.isArray(v?.done) && [0, 1, 2, 3, 4, 5, 6, 7].every((i) => v.done.includes(i))],
  power: ['powercity.v1', (v) => Array.isArray(v?.done) && v.done.includes(6)],
  // chapter 2: each game's own list of finished steps (its direction, section "The record"); finished when its last level, 6, is in that list.
  // The directions say "a list"; a list kept as { done: [...] } is read too, until the joined games are built
  fest: ['festival.game.v1', (v) => steps(v).includes(6)],
  inv: ['inventions.game.v1', (v) => steps(v).includes(6)],
  surp: ['opsurprise.game.v1', (v) => steps(v).includes(6)],
  port: ['smartport.game.v1', (v) => steps(v).includes(6)],
  resc: ['rescuecrew.game.v1', (v) => steps(v).includes(6)],
  rock: ['rocketbase.game.v1', (v) => steps(v).includes(6)],
  ...table3((v) => v?.complete === true),
};
const STARTED = {
  eco: ['eco-town-game-1', (v) => ecoLevels(v) >= 1],
  plan: ['planners.game.v1', (v) => steps(v).length >= 1],
  roads: ['citystreets.game.v1', (v) => Number.isInteger(v) && v >= 1],
  sky: ['skyroutes.game.v1', (v) => Array.isArray(v) && v.length >= 1],
  robot: ['robotfarm.game.v1', (v) => Array.isArray(v) && v.length >= 1],
  wild: ['wildlife.game.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
  power: ['powercity.v1', (v) => Array.isArray(v?.done) && v.done.length >= 1],
  fest: ['festival.game.v1', (v) => steps(v).length >= 1],
  inv: ['inventions.game.v1', (v) => steps(v).length >= 1],
  surp: ['opsurprise.game.v1', (v) => steps(v).length >= 1],
  port: ['smartport.game.v1', (v) => steps(v).length >= 1],
  resc: ['rescuecrew.game.v1', (v) => steps(v).length >= 1],
  rock: ['rocketbase.game.v1', (v) => steps(v).length >= 1],
  ...table3((v) => Array.isArray(v?.done) && v.done.length >= 1),
};
// world.js id -> [start page id (series.js), the game's page from this folder (concepts/world/)]
export const NAMES = {
  eco: ['town', '../game/index.html'],
  plan: [null, '../community-planners/game/index.html'],
  roads: ['roads', '../city-streets/game/index.html'],
  sky: ['drone', '../sky-routes/game/index.html'],
  robot: ['robots', '../robot-farm/game/index.html'],
  wild: ['film', '../wildlife-detective/game/index.html'],
  power: ['power', '../power-city/game/index.html'],
  // chapter 2 has no start page ids yet (null); the pages are where each direction puts its joined game
  fest: [null, '../festival-frenzy/game/index.html'],
  inv: [null, '../impossible-inventions/game/index.html'],
  surp: [null, '../operation-surprise/game/index.html'],
  port: [null, '../smart-port/game/index.html'],
  resc: [null, '../rescue-crew/game/index.html'],
  rock: [null, '../rocket-base/game/index.html'],
  station: [null, '../space-station/game/index.html'],
  mland: [null, '../mars-landing/game/index.html'],
  mbase: [null, '../mars-base/game/index.html'],
  mfarm: [null, '../mars-farm/game/index.html'],
  signal: [null, '../mars-signal-crisis/game/index.html'],
  mayor: [null, '../mars-mayor/game/index.html'],
};

const get = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };   // the device's memory may be off: nothing is finished
const read = (table, ids = CHAPTER1) => ids.filter((id) => { const [key, test] = table[id]; try { return !!test(JSON.parse(get(key) || 'null')); } catch (e) { return false; } });
const doneOf3 = () => ORDER3.filter((id) => { if (read(DONE, [id]).length) return true; try { return JSON.parse(get(KEY3[id].replace('.game.v1', '.rewards.v1')) || 'null')?.once === true; } catch (e) { return false; } });
const fromQuery = (name) => { try { const q = new URLSearchParams(location.search); if (!q.has(name)) return null; return q.get(name).split(',').filter((id) => EVERY.includes(id)); } catch (e) { return null; } };

export function worldState(here = null, { chapter } = {}) {
  if (chapter === 3 || ORDER3.includes(here)) return worldState3(ORDER3.includes(here) ? here : null);
  if (chapter === 2 || ORDER2.includes(here)) return worldState2(ORDER2.includes(here) ? here : null);
  const before = here && CHAPTER1.includes(here) ? CHAPTER1.slice(0, CHAPTER1.indexOf(here)) : [];
  const device = fromQuery('worlddone') ?? read(DONE), deviceStarted = fromQuery('worldstarted') ?? read(STARTED);
  const done = CHAPTER1.filter((id) => id !== here && (before.includes(id) || device.includes(id)));   // the game being opened is never shown as finished in its own opening
  const started = CHAPTER1.filter((id) => !done.includes(id) && deviceStarted.includes(id));
  const next = here || CHAPTER1.find((id) => !done.includes(id)) || null;
  return { done, started, here, next, chapter: 1, towns: CHAPTER1, order: CHAPTER1 };
}

// chapter 2: every town of chapter 1 counts as finished at once (a child who has reached chapter 2 has played them, perhaps on another laptop)
function worldState2(here) {
  const before = here ? ORDER2.slice(0, ORDER2.indexOf(here)) : [];
  const device = fromQuery('worlddone') ?? read(DONE, ORDER2), deviceStarted = fromQuery('worldstarted') ?? read(STARTED, ORDER2);
  const done = ALL.filter((id) => id !== here && (CHAPTER1.includes(id) || before.includes(id) || device.includes(id)));
  const started = ORDER2.filter((id) => !done.includes(id) && id !== here && deviceStarted.includes(id));
  const next = here || ORDER2.find((id) => !done.includes(id)) || null;
  return { done, started, here, next, chapter: 2, towns: ORDER2, order: ALL };
}
// chapter 3: every town of Earth counts as finished at once
function worldState3(here) {
  const before = here ? ORDER3.slice(0, ORDER3.indexOf(here)) : [];
  const device = fromQuery('worlddone') ?? doneOf3(), deviceStarted = fromQuery('worldstarted') ?? read(STARTED, ORDER3);
  const done = EVERY.filter((id) => id !== here && (ALL.includes(id) || before.includes(id) || device.includes(id)));
  const started = ORDER3.filter((id) => !done.includes(id) && id !== here && deviceStarted.includes(id));
  const next = here || ORDER3.find((id) => !done.includes(id)) || null;
  return { done, started, here, next, chapter: 3, towns: ORDER3, order: EVERY };
}
export function chapter3Reached() {
  const q = [...(fromQuery('worlddone') ?? []), ...(fromQuery('worldstarted') ?? [])];
  return q.some((id) => ORDER3.includes(id)) || doneOf3().length > 0 || read(STARTED, ORDER3).length > 0;
}
export function chapter2Reached() {
  const q = [...(fromQuery('worlddone') ?? []), ...(fromQuery('worldstarted') ?? [])];
  return q.some((id) => ORDER2.includes(id)) || read(DONE, ORDER2).length > 0 || read(STARTED, ORDER2).length > 0;
}
