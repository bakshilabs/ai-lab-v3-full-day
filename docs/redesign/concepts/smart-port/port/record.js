// The record of Smart Port (DIRECTION.md section 9): one object in localStorage named smartport.v1, with one field for each level:
// flag, jobs, sort, cranes, handoff, rush and close. A level writes only its own field and replaces it when played again. If the record or a
// field is missing or broken, the ready-made value of the level's brief is used, so that every level still plays by itself. Every read and
// write is inside a small try, because storage can be missing or blocked. The discoveries are not kept here (the shared discovery module
// keeps them under smartport.discovery.v1), and the joined game keeps its list of finished steps under smartport.game.v1.
//
//   get(field)              the level's field, or the ready-made value when it is missing or broken (a fresh copy each time)
//   has(field)              true when the child's own value is in the record
//   put(field, value)       replaces the level's field, keeping its "first", which is written once and never replaced
//   first(field, result)    writes the result of the first test ever run in that level, once; later calls change nothing
//   all()                   every field, each from the record or ready-made; clear() empties the record (for "Start a new game")
//   READY: the ready-made values of the briefs; KEY and GAME_KEY: the names in localStorage
export const KEY = 'smartport.v1', GAME_KEY = 'smartport.game.v1';
const copy = (v) => JSON.parse(JSON.stringify(v));
const fit = { 1: 'beacon', 2: 'beacon', 3: 'lofty', 4: 'lofty', 5: 'tally', 6: 'tally', 7: 'rumble', 8: 'rumble', 9: 'marla' };
export const READY = {
  // level 0: the house flag, what is inside box 07, and how many boxes the lamp toy moved
  flag: { flag: 'stripes', inside: 'kites', first: { moved: 2 }, last: { moved: 2 }, tries: 1 },
  // level 1: every tag on the owner it fits
  jobs: { owners: { ...fit }, first: { reached: 2, warm: false, box05: 'notMoved' }, last: { reached: 6, warm: false, box05: 'right' }, tries: 2 },
  // level 2: every box as in "Right" in the brief, with box 03 sent to the Fast Lane when the Cold Row was full
  sort: { boxes: { 11: { care: 'none', time: '16:00', row: 'long' }, 12: { care: 'cold', time: '12:00', row: 'cold' }, 13: { care: 'apart', time: '15:00', row: 'safe' }, 14: { care: 'none', time: '15:30', row: 'ship' },
      15: { care: 'none', time: '10:15', row: 'fast' }, 16: { care: 'cold', time: '15:30', row: 'cold' }, 17: { care: 'none', time: '10:30', row: 'fast' }, 18: { care: 'none', time: '16:00', row: 'long' },
      19: { care: 'apart', time: '14:30', row: 'safe' }, 20: { care: 'cold', time: '16:30', row: 'cold' } },
    coldFull: 'send03', stamped: [16, 17, 19], first: { good: 8 }, last: { good: 11 }, tries: 2 },
  // level 3: the second plan under "Results that must come out"
  cranes: { plan: [{ A: 'M1', B: 'E1', C: 'E2' }, { A: 'M1', B: 'E1', C: 'E2' }, { A: 'M1', B: 'E1', C: 'E2' }, { A: 'W1', B: 'M2', C: 'E2' }, { A: 'W1', B: 'M2', C: 'E2' }, { A: 'W1', B: 'M2', C: 'E2' }],
    first: { onTime: 1, idle: 8, done: { star: null, otter: '12:00', puffin: null } }, last: { onTime: 3, idle: 0, done: { star: '14:00', otter: '14:00', puffin: '15:00' } }, tries: 2 },
  // level 4: the number and the pad stamped on Lofty's message, every switch off, the plug tag on Tally
  handoff: { lines: ['number', 'pad'], switches: { beacon: false, lofty: false, tally: false, rumble: false }, plug: 'tally', first: { right: 2, stopped: 1, left: 0 }, last: { right: 3, stopped: 0, left: 0 }, tries: 2 },
  // level 5: switches 3 to 6 on "Ask me first" with the answers of the second result that must come out
  rush: { switches: { 1: 'agents', 2: 'agents', 3: 'ask', 4: 'ask', 5: 'ask', 6: 'ask' }, answers: { e1: 'yes', e2: 'open', e3: 'yes', e4: 'one', e5: 'first', e6: 'yes', e7: 'stop', e8: 'yes' },
    first: { moved: 25, asks: 0, wrong: ['dinners', 'wind'], medicine: '20:10', onTime: false }, last: { moved: 24, asks: 4, wrong: [], medicine: '19:05', onTime: true }, tries: 2 },
  // level 6: the closing has been seen, and the number of the answer first clicked in each question (or 'skipped'); nothing reads it
  close: { seen: false, quiz: [] },
};
const FLAGS = ['stripes', 'cross', 'diamond', 'squares'], INSIDE = ['kites', 'bicycles', 'drums'], OWNERS = ['atlas', 'beacon', 'lofty', 'tally', 'rumble', 'marla', 'nobody'];
const PLACES = ['W1', 'W2', 'M1', 'M2', 'E1', 'E2'];
// the shape each field must have to be used; anything else is treated as broken and the ready-made value is used instead
const OK = {
  flag: (v) => v && FLAGS.includes(v.flag) && INSIDE.includes(v.inside),
  jobs: (v) => v && v.owners && [1, 2, 3, 4, 5, 6, 7, 8, 9].every((t) => OWNERS.includes(v.owners[t])) && v.last && Number.isFinite(v.last.reached),
  sort: (v) => v && v.boxes && [11, 12, 13, 14, 15, 16, 17, 18, 19, 20].every((b) => v.boxes[b] && ['cold', 'safe', 'fast', 'ship', 'long'].includes(v.boxes[b].row)) && v.last && Number.isFinite(v.last.good),
  cranes: (v) => v && Array.isArray(v.plan) && v.plan.length === 6 && v.plan.every((h) => h && PLACES.includes(h.A) && PLACES.includes(h.B) && PLACES.includes(h.C)) && v.last,
  handoff: (v) => v && Array.isArray(v.lines) && v.switches && ['lofty', 'tally'].includes(v.plug) && v.last && Number.isFinite(v.last.right),
  rush: (v) => v && v.switches && [1, 2, 3, 4, 5, 6].every((k) => ['agents', 'ask'].includes(v.switches[k])) && v.last && Number.isFinite(v.last.moved),
  close: (v) => v && Array.isArray(v.quiz),
};
function load() { try { const r = JSON.parse(localStorage.getItem(KEY) || '{}'); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } }
function save(r) { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { /* storage is blocked: the level still plays */ } }
export const has = (field) => { const v = load()[field]; try { return !!OK[field](v); } catch (e) { return false; } };
export const get = (field) => copy(has(field) ? load()[field] : READY[field]);
export const all = () => Object.fromEntries(Object.keys(READY).map((f) => [f, get(f)]));
export function put(field, value) { const r = load(), old = r[field]; const v = copy(value); if (old && typeof old === 'object' && old.first && v && typeof v === 'object') v.first = old.first; r[field] = v; save(r); return v; }
export function first(field, result) { const r = load(); const v = r[field] && typeof r[field] === 'object' ? r[field] : {}; if (v.first) return false; v.first = copy(result); r[field] = v; save(r); return true; }
export function clear() { try { localStorage.removeItem(KEY); localStorage.removeItem(GAME_KEY); } catch (e) { /* nothing to clear */ } }
