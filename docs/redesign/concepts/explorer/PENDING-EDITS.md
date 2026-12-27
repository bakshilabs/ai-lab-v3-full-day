# The edits to existing files that wait for the release

The shared Explorer code of step 1 is written, and nothing uses it yet. These edits connect it. They were not made on 27 December 2026 because a release was being checked on the same working copy. Make them all together, because the built site breaks if the maps and the shell import from `explorer/` and the build does not copy it.

Run `node docs/redesign/concepts/explorer/apply-pending.mjs --check` first. It says whether every old text is still in its file exactly once, and changes nothing. Then run it without `--check`; it makes every edit, or none of them if one no longer fits. It reads the texts from this page, so the old and new texts below must not be changed by hand unless the edit itself changes.

Afterwards run, from `docs/redesign/concepts/`: `explorer/record-check.mjs`, `explorer/player-check.mjs`, `explorer/done-agree.mjs`, `mars-chapter/shell/replay-check.mjs`, `mars-chapter/shell/play.mjs`, `world/path-check.mjs`, `world/mars/state3-check.mjs` and `world/signs-check.mjs`. Then this page has done its work.

## Edit 1: `docs/redesign/concepts/mars-chapter/shell/attempt.js`

The shell's record file passes every call on. The six Mars games and the shell's own files go on importing the same names from it.

Old:

~~~js
// attempt.js: which levels are finished, when the mission is complete, whether the stamp is earned, and a new attempt (../AGREEMENT.md, section 5.4).
//   gameRecord(prefix)            the list of finished levels: finish(level), complete(), isComplete(), attempt(), done()
//   stampEarned(prefix, D)        true when 75 or more of the 100 were found; asked once in an attempt, and a stamp once given is never taken back
//   newAttempt(prefix, D, keys)   clears the attempt and leaves the rewards, the creative world and the marks on the map of Mars alone. It forgets only this game's instruction runs
//   runKey(prefix, name)          the name of an instruction run, for `seen` of pages() in ../../instruct/instruct.js, so that newAttempt() finds the runs of its own game
// `once: true` in <prefix>.rewards.v1 says that the mission has been completed at least once: ../../world/state.js keeps such a game finished on the maps while it is replayed.
// The record is <prefix>.game.v1 = { done: [0 to 8], complete, attempt }. `attempt` is the one thing added to the shape of section 4.2: the number has
// to be kept somewhere that a replay may change, and <prefix>.rewards.v1 is left alone by a replay.
import { get, put, drop } from './keep.js';
import { discoveries } from '../../discovery/discovery.js';

export const NEEDED = 75;
const nameOf = (prefix) => `${prefix}.game.v1`, rewardsOf = (prefix) => `${prefix}.rewards.v1`;
const read = (prefix) => { const v = get(nameOf(prefix)) || {}; return { done: Array.isArray(v.done) ? [...new Set(v.done.filter(Number.isInteger))].sort((a, b) => a - b) : [], complete: v.complete === true, attempt: Number.isInteger(v.attempt) && v.attempt > 0 ? v.attempt : 1 }; };
export const rewards = (prefix) => get(rewardsOf(prefix));
export const runKey = (prefix, name) => `${prefix}:${name}`;
const once = (prefix) => put(rewardsOf(prefix), { ...(rewards(prefix) || {}), once: true });
const forgetRuns = (prefix) => { try { for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k && k.startsWith(`instruct:seen:${prefix}:`)) localStorage.removeItem(k); } } catch (e) { /* nothing kept */ } };

export function gameRecord(prefix) { return {
  done: () => read(prefix).done, has: (level) => read(prefix).done.includes(level),
  finish(level) { const r = read(prefix); if (!r.done.includes(level)) r.done = [...r.done, level].sort((a, b) => a - b); put(nameOf(prefix), r); return r.done; },
  complete() { put(nameOf(prefix), { ...read(prefix), complete: true }); once(prefix); },
  isComplete: () => read(prefix).complete, attempt: () => read(prefix).attempt }; }

export function stampEarned(prefix, D) { const n = read(prefix).attempt, was = rewards(prefix) || {};
  if (was.attempt === n && typeof was.stamp === 'boolean') return was.stamp;      // this attempt has had its answer: nothing found later changes it
  const stamp = was.stamp === true || Math.round(discoveries(D).share() * 100) >= NEEDED;
  put(rewardsOf(prefix), { ...was, attempt: n, stamp }); return stamp; }

export function newAttempt(prefix, D, keys = []) { if (read(prefix).complete) once(prefix); const n = read(prefix).attempt + 1, kept = [rewardsOf(prefix), `${prefix}.studio.v1`, `${prefix}.creative.v1`, 'mars.marks.v1'];
  for (const k of [`${prefix}.v1`, ...keys]) if (!kept.includes(k)) drop(k);       // these four are never cleared, even if a game lists one of them by mistake
  if (D) discoveries(D).reset(); forgetRuns(prefix); put(nameOf(prefix), { done: [], complete: false, attempt: n }); return n; }
~~~

New:

~~~js
// attempt.js: moved to ../../explorer/record.js, where every mission's attempts, completion and stamp are kept. This file only passes the Mars games' calls on.
export { NEEDED, rewards, runKey, gameRecord, stampEarned, newAttempt } from '../../explorer/record.js';
~~~

## Edit 2: `docs/redesign/concepts/mars-chapter/shell/keep.js`

The same for reading and writing the device.

Old:

~~~js
// keep.js: how the shell reads and writes the device's records, always inside try. A device that keeps nothing still works for the page's life.
// Used by attempt.js, rewards.js, creative.js and marks.js. A game does not call it.
const MEM = {};
export function get(key) { try { const s = localStorage.getItem(key); if (s != null) return JSON.parse(s); } catch (e) { /* not readable: fall through */ } return key in MEM ? JSON.parse(MEM[key]) : null; }
export function put(key, value) { const s = JSON.stringify(value); try { localStorage.setItem(key, s); delete MEM[key]; } catch (e) { MEM[key] = s; } return value; }
export function drop(key) { delete MEM[key]; try { localStorage.removeItem(key); } catch (e) { /* nothing kept */ } }
~~~

New:

~~~js
// keep.js: moved to ../../explorer/keep.js. This file only passes the shell's calls on.
export { get, put, drop } from '../../explorer/keep.js';
~~~

## Edit 3: `docs/redesign/concepts/world/state.js`

The maps take their tests from the catalogue. Every name the file exports stays.

Old:

~~~js
export const ORDER = ['eco', 'roads', 'sky', 'robot', 'wild', 'power'];
~~~

New:

~~~js
import { finished, started } from '../explorer/catalogue.js';
export const ORDER = ['eco', 'roads', 'sky', 'robot', 'wild', 'power'];
~~~

## Edit 4: `docs/redesign/concepts/world/state.js`

The two tables of tests go.

Old:

~~~js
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
~~~

New:

~~~js
// "Finished" and "started" are read by ../explorer/catalogue.js, the one place for every mission's tests. A mission that was completed once (`once: true` in <prefix>.rewards.v1) stays finished
// here while the child replays it. The start page keeps a second copy in games/ecotown/game/js/series.js; ../explorer/done-agree.mjs fails when the two disagree.
const DONE = finished, STARTED = started;
~~~

## Edit 5: `docs/redesign/concepts/world/state.js`

The functions that read the tables read the catalogue.

Old:

~~~js
const get = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };   // the device's memory may be off: nothing is finished
const read = (table, ids = CHAPTER1) => ids.filter((id) => { const [key, test] = table[id]; try { return !!test(JSON.parse(get(key) || 'null')); } catch (e) { return false; } });
const doneOf3 = () => ORDER3.filter((id) => { if (read(DONE, [id]).length) return true; try { return JSON.parse(get(KEY3[id].replace('.game.v1', '.rewards.v1')) || 'null')?.once === true; } catch (e) { return false; } });
~~~

New:

~~~js
const read = (test, ids = CHAPTER1) => ids.filter((id) => test(id));   // the device's memory may be off: nothing is finished
const doneOf3 = () => read(DONE, ORDER3);
~~~

## Edit 6: `games/ecotown/build.mjs`

The built site needs the new folder as soon as the edits above are made, because the maps and the seven new games then import from it. (The plan gives this file to builder G; this one line must not wait for the rest of that work.)

Old:

~~~js
  want.push(...dirFiles('concepts/mars-chapter/shell', (f) => /\.(js|css)$/.test(f) && !/^demo/.test(f)));   // the Mars chapter's shared shell; the map uses far.js
~~~

New:

~~~js
  want.push(...dirFiles('concepts/mars-chapter/shell', (f) => /\.(js|css)$/.test(f) && !/^demo/.test(f)));   // the Mars chapter's shared shell; the map uses far.js
  want.push(...dirFiles('concepts/explorer', (f) => /\.(js|css)$/.test(f) && !/^demo/.test(f)));   // the shared Explorer code: the records and the catalogue, which the maps and the Mars shell import
~~~

## Still for builder G: the start page

The start page reads `once` only for the six Mars missions. In `games/ecotown/game/js/series.js`, `GAME_REWARDS` must gain the rewards key of each of the other thirteen missions (Eco Town's is `ecogame.rewards.v1`, under the id `town`), Community Planners must also count `done: true`, and `hub.js` must count Eco Town as finished when its rewards say `once: true`. The unit test in `games/ecotown/game/tests/series.test.mjs` that says `GAME_REWARDS.planners` is undefined changes with it. Until then `node explorer/done-agree.mjs` passes and prints how many answers wait for this change; when it is done, `node explorer/done-agree.mjs --strict` must pass too.

Until builder G has done this there is one small difference on the site: Community Planners writes `done: true` at the end of its final challenge, so the maps will show it finished from that moment, while the start page says "Carry on" until its closing has ended.
