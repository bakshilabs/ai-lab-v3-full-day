// Space Station: the game's record on the device (key 'spacestation.v1', as the agreement's section on record keys says). No name is ever asked or kept.
// Every read and write is wrapped in try/catch, and the game works when the device keeps nothing (a private window, blocked storage). A Node script can read this file.
//   record()               the whole record, or {} ; record().cargo is one level's field
//   save(field, value)     writes one level's field whole (garden, opening, debrief)
//   result(field, value)   for the five mini-games and Expansion Day: `first` is written once and never replaced, `shown` is replaced each time
//   ready(field)           what the device holds, or the ready-made value of the brief when that level has not been played
//   whole()                every field, each as ready() gives it;   clear()
import { run, fromRecord, BEST } from './crew-model.js';
export const KEY = 'spacestation.v1';
const cargo = { hand: { caught: 3, bumps: 2 }, repeat: { caught: 8, misses: 0 }, strap: { repeatMisses: 2, caughtBy: 'hand' }, measures: { hand: { cm: 14, seconds: 11, collisions: 2 }, repeat: { cm: 0, seconds: 4, collisions: 0 }, strap: { collisions: 2 } } };
const walk = { bolt: { tool: 'pliers', help: 'lamp', tries: 1 }, panel: { tried: ['zara-holds'], worked: 'bobbin-holds' }, corner: { fastening: 'clamp', held: true, gap: 0, measured: true }, looks: ['edge'] };
const dock = { hand: { puffs: 19, approaches: 2, offset: 7, seconds: 74, zara: false }, guided: { puffs: 6, offset: 1, seconds: 50 }, real: { bumps: 0, tookOverAt: 18, guided: true, by: 'child' } };
const sample = { testsBefore: 3, cells: ['magnet', 'water', 'lamp'], drawers: ['crystal', 'new'], sticker: 'bubbles', question: 2 };
const day = { given: [['unload', 'robots'], ['path', 'florence'], ['jars', 'robots'], ['carry', 'astronauts'], ['carry', 'robots'], ['latch', 'astronauts'], ['bolt', 'robots'], ['spill', 'astronauts'], ['hose', 'astronauts']], stops: 1, spill: { by: 'astronauts', caught: 6 }, boltedBefore: 'first', asked: true, hose: 'sleep' };
// a rehearsal's result as the record keeps it, worked out by crew-model.js: idle is the minutes with nothing to do in each lane
export function crewResult(plan) { const r = run(fromRecord(plan)); return { plan, finished: r.count, stopped: r.stopped, idle: r.idle }; }
export const READY = { garden: { colour: 'green', emblem: 'leaf' }, opening: { tried: { bolts: ['robot'], bag: ['astronaut'], gauges: ['florence'] } }, cargo: { first: cargo, shown: cargo, tags: ['hand', 'hand', 'hand', 'repeat', 'repeat', 'repeat', 'repeat', 'hand', 'repeat', 'repeat', 'repeat', 'repeat'], looked: true }, walk: { first: walk, shown: walk }, dock: { first: dock, shown: dock }, sample: { first: sample, shown: sample },
  crew: { first: crewResult({ A: 'robots', B: 'robots', C: 'florence', D: 'florence', E: 'robots', F: 'robots' }), shown: crewResult(Object.fromEntries(Object.entries(BEST).flatMap(([lane, jobs]) => jobs.map((j) => [j, lane])))), runs: 2 }, day: { first: day, shown: day }, debrief: { answers: [], seen: true } };
const copy = (v) => JSON.parse(JSON.stringify(v)); let mem = {};
const read = () => { try { const r = JSON.parse(localStorage.getItem(KEY) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return mem; } };
const write = (r) => { mem = r; try { localStorage.setItem(KEY, JSON.stringify(r)); return true; } catch (e) { return false; } };
export const record = () => read();
export function save(field, value) { const r = read(); r[field] = value; return write(r); }
export function result(field, value, more = {}) { const r = read(), was = r[field] || {}; r[field] = { ...was, ...more, first: was.first || copy(value), shown: copy(value) }; return write(r); }
export function ready(field) { const r = read(); return r[field] !== undefined ? r[field] : READY[field] !== undefined ? copy(READY[field]) : null; }
export const whole = () => Object.fromEntries(Object.keys(READY).map((k) => [k, ready(k)]));
export function clear() { mem = {}; try { localStorage.removeItem(KEY); } catch (e) { /* nothing was kept */ } }
