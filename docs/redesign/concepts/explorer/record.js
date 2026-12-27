// record.js: attempts, completion, the Discovery Stamp and a replay, the same for every mission (docs/redesign/PART-2-SHARED-PLAN.md, sections 1.3, 1.4 and 9.2).
//   mission(id)          the record of one mission; README.md in this folder lists what it gives
//   explorerEarned()     true when all eighteen numbered missions have been completed at least once. Community Planners and Game 0 do not count for it
//   explorer(), saveExplorer({ … })   the record explorer.v1, which belongs to no mission: startHere, offered and explorerBadge. saveExplorer() joins what it is given to what is there
// The older calls of the Mars chapter, by prefix, which ../mars-chapter/shell/attempt.js passes on. A game of Mars may go on using them; they and mission(id) keep one and the same record:
//   gameRecord(prefix)            the list of finished levels: finish(level), complete(), isComplete(), attempt(), done(), has(level)
//   stampEarned(prefix, D)        true when 75 or more of the 100 were found; asked once in an attempt, and a stamp once given is never taken back
//   newAttempt(prefix, D, keys)   clears the attempt and leaves the rewards, the creative world and the marks on the map of Mars alone. It forgets only this game's instruction runs
//   runKey(prefix, name)          the name of an instruction run, for `seen` of pages() in ../instruct/instruct.js, so that a replay finds the runs of its own game
//   rewards(prefix)               the rewards as they are kept, or null
import { get, put, drop } from './keep.js';
import { entry, MISSIONS, finished } from './catalogue.js';
import { discoveries } from '../discovery/discovery.js';

export const NEEDED = 75;
export const STAGES = ['creative', 'debrief', 'questions', 'reveal', 'farewell', 'over'];
const EXPLORER = 'explorer.v1';
const gameOf = (prefix) => `${prefix}.game.v1`, rewardsOf = (prefix) => `${prefix}.rewards.v1`, attemptOf = (prefix) => `${prefix}.attempt.v1`;
const plain = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : null);
const count = (v) => (Number.isInteger(v) && v > 0 ? v : 1);
// `stage` and `briefed` are written only once there is something to say, so that a record without them keeps the shape it always had
const extra = (v) => ({ ...(STAGES.includes(v.stage) ? { stage: v.stage } : {}), ...(v.briefed === true ? { briefed: true } : {}) });
export const rewards = (prefix) => plain(get(rewardsOf(prefix)));
export const runKey = (prefix, name) => `${prefix}:${name}`;

// ---- the record of a Mars game: <prefix>.game.v1 = { done: [0 to 8], complete, attempt } ----
const readGame = (prefix) => { const v = plain(get(gameOf(prefix))) || {}; return { done: Array.isArray(v.done) ? [...new Set(v.done.filter(Number.isInteger))].sort((a, b) => a - b) : [], complete: v.complete === true, attempt: count(v.attempt), ...extra(v) }; };
const once = (prefix) => put(rewardsOf(prefix), { ...(rewards(prefix) || {}), once: true });
// the older games name their runs `<prefix>.…` and the Mars games `<prefix>:…`; no other game's marks are touched
const forgetRuns = (prefix) => { try { for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k && (k.startsWith(`instruct:seen:${prefix}:`) || k.startsWith(`instruct:seen:${prefix}.`))) localStorage.removeItem(k); } } catch (e) { /* nothing kept */ } };
const keptKeys = (prefix, more = []) => [rewardsOf(prefix), gameOf(prefix), attemptOf(prefix), `${prefix}.studio.v1`, `${prefix}.creative.v1`, 'planners.dream.v1', 'mars.marks.v1', EXPLORER, ...more];
function clear(prefix, D, keys, kept) { for (const k of new Set([`${prefix}.v1`, ...keys])) if (!kept.includes(k)) drop(k); if (D) discoveries(D).reset(); forgetRuns(prefix); }   // what is kept stays, even if a game lists it by mistake

export function gameRecord(prefix) { return {
  done: () => readGame(prefix).done, has: (level) => readGame(prefix).done.includes(level),
  finish(level) { const r = readGame(prefix); if (!r.done.includes(level)) r.done = [...r.done, level].sort((a, b) => a - b); put(gameOf(prefix), r); return r.done; },
  complete() { put(gameOf(prefix), { ...readGame(prefix), complete: true }); once(prefix); },
  isComplete: () => readGame(prefix).complete, attempt: () => readGame(prefix).attempt }; }

// the answer of attempt n: found once, kept with the attempt's number, and the same for the rest of that attempt whatever is found later
function settle(prefix, D, n) { const was = rewards(prefix) || {}; if (was.attempt === n && typeof was.stamp === 'boolean') return was.stamp;
  const stamp = was.stamp === true || Math.round(discoveries(D).share() * 100) >= NEEDED; put(rewardsOf(prefix), { ...was, attempt: n, stamp }); return stamp; }
export const stampEarned = (prefix, D) => settle(prefix, D, readGame(prefix).attempt);

export function newAttempt(prefix, D, keys = []) { const r = readGame(prefix), n = r.attempt + 1; if (r.complete) once(prefix); clear(prefix, D, keys, keptKeys(prefix)); put(gameOf(prefix), { done: [], complete: false, attempt: n }); return n; }

// ---- one mission, by its id in catalogue.js ----
export function mission(id) {
  const m = entry(id); if (!m || !m.prefix) throw new Error(`record.js: there is no mission "${id}"`);
  const p = m.prefix, inGame = m.attempt === 'game';
  const read = () => { if (inGame) { const g = readGame(p); return { n: g.attempt, complete: g.complete, ...extra(g) }; } const v = plain(get(attemptOf(p))) || {}; return { n: count(v.n), complete: v.complete === true, ...extra(v) }; };
  const write = (change) => { if (inGame) put(gameOf(p), { ...readGame(p), ...change }); else put(attemptOf(p), { ...read(), ...change }); };
  const kept = () => rewards(p) || {}, ever = () => read().complete || finished(id, get);
  // a Mars mission finished before `shown` was written kept only `postcard: true`, which its reveal wrote. `shown` may also be a word (Community Planners writes 'stamp')
  const seen = (r) => (r.shown === undefined ? r.postcard === true : !!r.shown);
  const mark = (change) => { const was = kept(); put(rewardsOf(p), { ...was, once: true, ...(id === 'plan' ? { done: true } : {}), shown: was.shown || seen(was), ...change }); };   // Community Planners' own pages read `done`
  return { id,
    attempt: () => read().n,
    complete(D) { write({ complete: true }); mark({}); return settle(p, D, read().n); },
    isComplete: () => read().complete, everComplete: ever, stamped: () => kept().stamp === true, rewards: () => rewards(p),
    shown: () => seen(kept()), setShown(badge) { mark({ shown: kept().shown || true, postcard: kept().postcard || true, ...(badge ? { badge } : {}) }); },
    briefed: () => read().briefed === true, setBriefed() { write({ briefed: true }); },
    stage: () => read().stage || null, setStage(stage) { if (!STAGES.includes(stage)) throw new Error(`record.js: there is no stage "${stage}"`); write({ stage }); },
    replay({ D, keys = [] } = {}) { if (inGame) return newAttempt(p, D, keys);
      const n = read().n + 1; if (ever()) put(rewardsOf(p), { ...kept(), once: true });                          // read before the list goes: a mission finished before there were rewards stays finished
      clear(p, D, [m.list, ...keys], keptKeys(p, [m.creative]).filter((k) => k !== gameOf(p))); put(attemptOf(p), { n, complete: false }); return n; } };
}

export const explorerEarned = () => MISSIONS.filter((m) => m.n !== null).every((m) => mission(m.id).everComplete());
export const explorer = () => plain(get(EXPLORER)) || {};
export const saveExplorer = (data) => put(EXPLORER, { ...explorer(), ...data });
