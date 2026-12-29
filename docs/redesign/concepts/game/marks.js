// marks.js: the colours the child chose in the levels, kept so that the town can show them (PART-2-PLAN.md, section 2.1).
//   mark(name, data)   joins data to what is kept for a level: land { flag }, around { pave }, homes { roof, door }, power { stripe }, school { flag }. Colours are hex strings
//   marks()            everything that is kept, { land: {…}, … }
// It is one entry on this device, ecogame.v1 = { marks: {…} }; "Replay Mission" clears it by its prefix, so a new attempt is a new town. Every use of the device's memory may fail quietly
const KEY = 'ecogame.v1', plain = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
export const PLACES = ['land', 'around', 'homes', 'food', 'power', 'school'];   // the levels' names here, in the order of the game
const read = () => { try { return plain(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (e) { return {}; } };
export const marks = () => plain(read().marks);
export function mark(name, data) { const all = read(), m = plain(all.marks); try { localStorage.setItem(KEY, JSON.stringify({ ...all, marks: { ...m, [name]: { ...plain(m[name]), ...data } } })); } catch (e) { /* the town keeps today's colours */ } }
