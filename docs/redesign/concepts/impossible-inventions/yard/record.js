// The record of the game (DIRECTION.md section 8): one object in localStorage named `inventions.v1`, read and written inside small try blocks.
// A level writes only its own field and replaces it when it is played again. Crash Test and the Showdown change the brief's rules and the
// invention's parts only through setRule() and setBuild(), so that there is only one copy of each. A missing or broken field gives the
// ready-made value of the level's brief (READY), so that every level still plays by itself. The record holds no discoveries.
//
//   read()                 the whole record, with every missing or broken field filled from READY
//   get(field)             one field, or its ready-made value
//   put(field, value)      replaces one field (a level's own)
//   first(field, key, v)   writes record[field][key] only if it is not there yet: the result of the first test ever run in a level, never replaced
//   setRule(rule, on)      adds (on true) or takes away (on false) a rule on the brief; at most three rules
//   setBuild(build)        replaces the parts of the invention ({ wayUp, seat, extras }) wherever they are read
//   clear()                forgets the record (for a test)
//   KEY, GAME_KEY, DISCOVERY_KEY, READY
export const KEY = 'inventions.v1', GAME_KEY = 'inventions.game.v1', DISCOVERY_KEY = 'inventions.discovery.v1';
// the ready-made values, as the briefs give them
export const READY = {
  mark: { paint: 'teal', stamp: 'cog' },
  brief: { who: 'pickle', need: 'loft', rules: ['quiet', 'gentle', 'stairs'] },
  storm: { rail: ['hoist', 'crawler', 'balloons', 'pod', 'basket', 'tub', 'cushion', 'strap'], out: ['rocketKennel', 'boing'] },
  build: { wayUp: 'hoist', seat: 'pod', extras: ['strap'], name: ['Sausage', 'Lift'] },
  crash: { build: { wayUp: 'hoist', seat: 'pod', extras: ['strap', 'umbrella'] }, tested: true },
  showdown: { rosette: 'made' },
  closing: {},
};
const SHAPE = { mark: (v) => v && typeof v.paint === 'string' && typeof v.stamp === 'string', brief: (v) => v && Array.isArray(v.rules), storm: (v) => v && Array.isArray(v.rail),
  build: (v) => v && typeof v.wayUp === 'string', crash: (v) => v && typeof v === 'object', showdown: (v) => v && typeof v === 'object', closing: (v) => v && typeof v === 'object' };
const copy = (v) => JSON.parse(JSON.stringify(v));
function load() { try { const r = JSON.parse(localStorage.getItem(KEY) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return {}; } }
function save(r) { try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) { /* the level still plays without a record */ } }
export function get(field) { const r = load(), v = r[field]; return SHAPE[field] && SHAPE[field](v) ? v : copy(READY[field] ?? null); }
export function read() { const out = {}; for (const f of Object.keys(READY)) out[f] = get(f); return out; }
export function put(field, value) { const r = load(); r[field] = value; save(r); return value; }
export function first(field, key, value) { const r = load(); const f = r[field] && typeof r[field] === 'object' ? r[field] : {}; if (!(key in f)) { f[key] = value; r[field] = f; save(r); } return f[key]; }
export function setRule(rule, on = true) { const b = get('brief'); const rules = b.rules.filter((x) => x !== rule); if (on) { if (rules.length >= 3) return b; rules.push(rule); } b.rules = rules; put('brief', b); return b; }
// the invention lives in build; Crash Test and the Showdown keep theirs there too, so that every later level reads the newest
export function setBuild(parts) { const b = get('build'); Object.assign(b, { wayUp: parts.wayUp, seat: parts.seat ?? null, extras: [...(parts.extras || [])] }); put('build', b); return b; }
export function clear() { try { localStorage.removeItem(KEY); } catch (e) { /* nothing to forget */ } }
export const record = { read, get, put, first, setRule, setBuild, clear, KEY, READY };
export default record;
