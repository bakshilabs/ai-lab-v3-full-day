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
