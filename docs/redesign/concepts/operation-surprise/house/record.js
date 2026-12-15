// The game's record on the device (DIRECTION.md section 8): one entry, opsurprise.v1, with one field for each level. No name is ever kept.
// Every read and write is inside try and catch; when the device's memory is off, the record lives in memory for the page's life.
// A level that needs an earlier level's result and finds none takes that level's ready-made value (READY), as each brief says.
//   import { load, save, field, keep, READY } from './record.js';
//   ?record=ready on a page uses the ready-made value of every field and never writes; ?record=none starts empty and never writes.

export const KEY = 'opsurprise.v1';
// The ready-made values each brief gives. Those marked (b) are the builder's where the brief could not be read again (QUESTIONS.md); together
// they make the shelf that the summary of Surprise Countdown starts from: 4 cards.
export const READY = {
  colour: 'teal',
  opening: { looked: ['peep', 'gate'], second: 'gate', both: false },
  cake: { looked: [], runs: [{ route: 'kitchen', flowers: 10, clues: ['bakery-label', 'box-seen'], choices: { beep: 'read', seen: true, frosty: 'cold', ladle: 'job' } }],
    first: { route: 'kitchen', flowers: 10, clues: ['bakery-label', 'box-seen'] }, kept: { route: 'kitchen', flowers: 10, clues: [] } },
  passes: { bands: {}, first: { served: 6, wandered: 1, always: 1, clues: ['trolley-map'] }, kept: { served: 6, wandered: 0, always: 0, clues: [] }, tries: 1 },
  // Nook's Clue Chain: the brief's own ready-made value (filled in by that level's builder on 15 December 2026)
  chain: { fittings: { peep: 'funnel', calendar: 'funnel', list: 'open', speaker: 'funnel', lights: 'open' },
    first: { clues: ['chain-calendar', 'chain-song', 'joined-birthday'], jobs: 5, bell: true }, kept: { clues: ['chain-plates', 'chain-lamp'], jobs: 5, bell: false }, tries: 2 },
  spill: { dial: 'hello', kept: { clues: ['dad-coats'] } },                                                                       // (b)
  // Surprise Countdown: the brief's own ready-made value (filled in by that level's builder on 15 December 2026)
  countdown: { set: { music: 'player', peep: 'chime', blinds: 'closed', meter: 'house', speaker: 'funnel', band: 'sun', dad: null, teddy: true, hide: true, mainOff: false },
    first: { boxes: 4, clues: ['music-everywhere', 'music-title', 'door-drone', 'power-room'], total: 8, ending: 'surprise' },
    kept: { boxes: 4, clues: [], total: 4, ending: 'surprise' }, tries: 2 },
  party: { quiz: [], forgot: true },
};

const MODE = (() => { try { const v = new URLSearchParams(location.search).get('record'); return v === 'ready' || v === 'none' ? v : null; } catch (e) { return null; } })();
let MEM = null, OK = true;
const copy = (o) => JSON.parse(JSON.stringify(o));
export function load() {
  if (MODE === 'ready') return MEM || (MEM = copy(READY));
  if (MODE === 'none') return MEM || (MEM = {});
  if (OK) { try { const s = localStorage.getItem(KEY); MEM = s ? JSON.parse(s) : {}; if (!MEM || typeof MEM !== 'object') MEM = {}; return MEM; } catch (e) { OK = false; } }
  return MEM || (MEM = {});
}
export function save(rec) { MEM = rec; if (MODE || !OK) return; try { localStorage.setItem(KEY, JSON.stringify(rec)); } catch (e) { OK = false; } }
// one field, or its ready-made value when the level has no record yet
export function field(name, ready = true) { const r = load(); return r[name] !== undefined ? r[name] : ready ? copy(READY[name]) : undefined; }
// sets one field and saves
export function keep(name, value) { const r = load(); r[name] = value; save(r); return r; }
// the whole record with ready-made values filled in where a field is missing (for the shelf at the start of a level)
export function withReady() { const r = load(), out = {}; for (const k of Object.keys(READY)) out[k] = r[k] !== undefined ? r[k] : copy(READY[k]); return out; }
export function forget() { MEM = {}; if (MODE || !OK) return; try { localStorage.removeItem(KEY); } catch (e) { OK = false; } }
