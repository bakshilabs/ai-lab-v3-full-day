// The record of Robot Farm (DIRECTION.md section 8): one object in localStorage named robotfarm.v1, with one field for each level.
// A level writes only its own field. If the record or a field is missing or broken, the ready-made value of the level's brief is used,
// so that every level still plays by itself. Every read and write is inside a small try, because storage can be missing or blocked.
//
//   get(field)              the level's field, or the ready-made value when it is missing or broken (a fresh copy each time)
//   has(field)              true when the child's own value is in the record
//   put(field, value)       replaces the level's field (keeping its "first", which is written once and never replaced)
//   first(field, result)    writes the result of the first test ever run in that level, once; later calls change nothing
//   all()                   every field, each from the record or ready-made; READY: the ready-made values; KEY: the name in localStorage
export const KEY = 'robotfarm.v1', GAME_KEY = 'robotfarm.game.v1';
const copy = (v) => JSON.parse(JSON.stringify(v));
export const READY = {
  emblem: 'apple',
  table: { book: [{ id: 'ripe1', label: 'Ripe' }, { id: 'ripe-small', label: 'Ripe' }, { id: 'ripe-big', label: 'Ripe' }, { id: 'green-medium', label: 'Not ripe yet' }, { id: 'half-medium', label: 'Not ripe yet' },
    { id: 'brown-medium', label: 'Rotten' }, { id: 'mouldy-medium', label: 'Rotten' }, { id: 'green-small', label: 'Not ripe yet' }, { id: 'm1', label: 'Ripe' }, { id: 'm5', label: 'Rotten' }],
    first: { right: 8, wrong: 2, asked: 2 }, last: { right: 12, wrong: 0, asked: 0 }, purple: { right: 8, wrong: 0, asked: 0 }, tries: 2,
    // (backlog plan 9.2) the book of the first belt and how often the first belt ran, and Kit's peppers (Kit's book gives 5 of 8; two swaps give 8)
    firstBook: [1, 2, 3, 4, 5, 6].map((i) => ({ id: `ripe${i}`, label: 'Ripe' })).concat([{ id: 'green-medium', label: 'Not ripe yet' }, { id: 'brown-medium', label: 'Rotten' }]), firstTries: 2,
    peppers: { first: { right: 5, wrong: 3 }, last: { right: 8, wrong: 0 }, swapped: ['s1', 's3'], tries: 2 } },
  // the twelve tags of Weed Hunt's second result. Rows 1 and 2 are the two nearest (tagging) rows and row 3 holds the pumpkin; col 0 to 8
  // run from the west, 9 is the pumpkin's column. This assumes that row 1 holds the first three plants of each zone's list in the brief
  // (carrot, lettuce, kale in every zone) and row 2 the other three; a level that lays the rows out otherwise maps its own positions
  weeds: { tags: [{ row: 1, col: 6, label: 'Keep' }, { row: 1, col: 7, label: 'Keep' }, { row: 1, col: 8, label: 'Keep' }, { row: 2, col: 6, label: 'Pull' }, { row: 2, col: 7, label: 'Pull' }, { row: 2, col: 8, label: 'Pull' },
    { row: 3, col: 9, label: 'Keep' }, { row: 1, col: 3, label: 'Keep' }, { row: 1, col: 4, label: 'Keep' }, { row: 2, col: 3, label: 'Pull' }, { row: 2, col: 0, label: 'Pull' }, { row: 1, col: 0, label: 'Keep' }],
    pumpkin: 'kept', first: { right: 11, cropsPulled: 4, weedsLeft: 3, asked: 0 }, last: { right: 16, cropsPulled: 0, weedsLeft: 0, asked: 2 }, tries: 2,
    // (backlog plan 4.6 and 9.2) the tags of the first run (stage one: the six sunny plants) and what Digby got wrong with them, as farm/brain.js works it out
    firstTags: [{ row: 1, col: 6, label: 'Keep' }, { row: 1, col: 7, label: 'Keep' }, { row: 1, col: 8, label: 'Keep' }, { row: 2, col: 6, label: 'Pull' }, { row: 2, col: 7, label: 'Pull' }, { row: 2, col: 8, label: 'Pull' }],
    firstWrong: [{ row: 3, col: 3, did: 'pull' }, { row: 3, col: 4, did: 'pull' }, { row: 3, col: 5, did: 'pull' }, { row: 3, col: 9, did: 'pull' }, { row: 4, col: 0, did: 'keep' }, { row: 4, col: 1, did: 'keep' }, { row: 4, col: 2, did: 'keep' }, { row: 4, col: 3, did: 'pull' }] },
  doctor: { acts: { A: 'treat', B: 'leave', C: 'leave', D: 'watch', E: 'treat', F: 'leave' }, added: ['C', 'E'], first: { spread: 2, wasted: 1 }, last: { spread: 0, wasted: 0 }, second: { sure: 3, sureWrong: 0, asked: 2 }, tries: 2 },
  water: { saturday: [1, 3, 4, 6], uses: { weather: true, probe: true, colour: false }, sunday: [2, 3, 4], first: { well: 4, thirsty: 1, flooded: 1 }, last: { well: 6, thirsty: 0, flooded: 0, saved: 1 }, tries: 2 },
  harvest: { ideas: ['camera'], photos: [{ apple: 'russet1', label: 'Ripe' }, { apple: 'red-shade1', label: 'Ripe' }, { apple: 'greening1', label: 'Ripe' }],
    first: { right: 6, thrown: 4, left: 2, rottenSent: 0 }, last: { right: 12, thrown: 0, left: 0, rottenSent: 0 }, crates: 10, tries: 1 },
  supper: { picks: [], done: false },
};
// the shape each field must have to be used; anything else is treated as broken and the ready-made value is used instead
const OK = {
  emblem: (v) => ['apple', 'bee', 'raindrop', 'leaf'].includes(v),
  table: (v) => v && Array.isArray(v.book) && v.first && v.last,
  weeds: (v) => v && Array.isArray(v.tags) && (v.pumpkin === 'kept' || v.pumpkin === 'pulled') && v.first && v.last,
  doctor: (v) => v && v.acts && Array.isArray(v.added) && v.first && v.last,
  water: (v) => v && Array.isArray(v.saturday) && v.uses && Array.isArray(v.sunday) && v.first && v.last,
  harvest: (v) => v && Array.isArray(v.ideas) && Array.isArray(v.photos) && v.first && v.last,
  supper: (v) => v && Array.isArray(v.picks),
};
function load() { try { const r = JSON.parse(localStorage.getItem(KEY) || '{}'); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } }
function save(r) { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { /* storage is blocked: the level still plays */ } }
export const has = (field) => { const v = load()[field]; try { return !!OK[field](v); } catch (e) { return false; } };
export const get = (field) => copy(has(field) ? load()[field] : READY[field]);
export const all = () => Object.fromEntries(Object.keys(READY).map((f) => [f, get(f)]));
export function put(field, value) { const r = load(), old = r[field]; const v = copy(value); if (old && typeof old === 'object' && old.first && v && typeof v === 'object') v.first = old.first; r[field] = v; save(r); return v; }
export function first(field, result) { const r = load(); const v = r[field] && typeof r[field] === 'object' ? r[field] : {}; if (v.first) return false; v.first = copy(result); r[field] = v; save(r); return true; }
