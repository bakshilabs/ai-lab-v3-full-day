// The record of Festival Frenzy (DIRECTION.md section 8). Levels read and write one record in localStorage named festival.v1, inside small try
// blocks. A level writes only its own field and replaces it when played again. If the record or a field is missing or broken, readField gives
// back the ready-made value the level passes, so that the level still plays by itself. The record holds no discoveries (the shared discovery module
// keeps those under festival.discovery.v1). The joined game keeps its own list of finished steps under festival.game.v1.
//   readField('bubble', READY)            the level's field, or READY when it is missing or broken
//   writeField('bubble', value)           replaces the level's field
//   firstResult('bubble', result)         writes field.first once, at the end of the first run, and never replaces it
//   addTry('bubble', tryValue)            adds one try to field.tries (earlier tries stay listed on a later visit)
//   readAll(), clearAll()                 the whole record; "Start a new game" clears festival.v1 and festival.game.v1
//   gameSteps(), markStep(id)             the joined game's list of finished steps ('opening', 'lineup', ..., 'finale')
export const KEY = 'festival.v1', GAME_KEY = 'festival.game.v1';
export const FIELDS = ['emblem', 'lineup', 'routes', 'bubble', 'viral', 'fake', 'finale'];
const get = (k) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } };
const set = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
export function readAll() { const r = get(KEY); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; }
export function readField(name, ready) { const r = readAll(), v = r[name]; if (v === undefined || v === null) return ready; if (ready && typeof ready === 'object' && (typeof v !== 'object' || Array.isArray(v) !== Array.isArray(ready))) return ready; return v; }
export function writeField(name, value) { if (!FIELDS.includes(name)) return false; const r = readAll(); r[name] = value; return set(KEY, r); }
export function firstResult(name, result) { const r = readAll(), f = r[name] && typeof r[name] === 'object' ? r[name] : {}; if (f.first !== undefined) return false; f.first = result; r[name] = f; return set(KEY, r); }
export function addTry(name, t) { const r = readAll(), f = r[name] && typeof r[name] === 'object' ? r[name] : {}; f.tries = Array.isArray(f.tries) ? f.tries : []; f.tries.push(t); r[name] = f; return set(KEY, r); }
export function clearAll() { try { localStorage.removeItem(KEY); localStorage.removeItem(GAME_KEY); } catch (e) { /* the device may refuse; the game still plays */ } }
export function gameSteps() { const g = get(GAME_KEY); return Array.isArray(g) ? g : []; }
export function markStep(id) { const g = gameSteps(); if (!g.includes(id)) g.push(id); return set(GAME_KEY, g); }
export const finished = () => gameSteps().includes('finale');
