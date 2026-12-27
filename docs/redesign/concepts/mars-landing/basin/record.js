// Mars Landing: the game's record on the device (key 'marslanding.v1'). No name is ever asked or kept. Every read and write is wrapped, and the game works when the
// device keeps nothing. A result under `first` is written once and never replaced (BUILDER-RULES.md, 5.10), and failed tries are kept beside the good ones.
//   record()              the whole record, {} when there is none
//   save('scout', {…})    joins fields into one part; a field `first` inside is kept as it was if there is one already
//   ready('scout')        the part as the child left it, or the ready-made value when a level is opened alone
//   colour()              the mission colour as { name, hex }; ?colour= wins for pictures
export const KEY = 'marslanding.v1';
export const KEYS = { record: KEY, game: 'marslanding.game.v1', discovery: 'marslanding.discovery.v1', creative: 'marslanding.creative.v1', rewards: 'marslanding.rewards.v1', quiz: 'marslanding.quiz.v1' };
import { COLOURS } from './layout.js';
import { FLAT } from './descent-model.js';
export const SHAPES = {
  colour: "'teal' | 'violet' | 'green' | 'blue'",
  trainer: '{ sort: { card: { child, beady } }, first, tries, kept: [drawer picture], knowsSlopes, looked, paired }',
  scout: "{ opened: { A: [check] … }, tried: [place], pinned: [place], failed: [{ rank, place }], rank: [place ×4], first: 'A'|'C', second, beadyPick: 'A'|'D', plans: [[place ×4]] }",
  fusion: '{ set, m1, m2, m3: { peg, ok, looked: [tool] }, bouncers: [{ flag, metres, way, ok, bags }], first }',
  storm: "{ dir: 'west'|'east', set, approaches: [{ off, good, aim, lever, changes }], first, aim, failed }",
  descent: '{ attempts: [{ set, ok, at, fuel, alarms, choices }], first, fuel, practice }',
  touchdown: "{ truth, order, choice, failed, used, left, flag: 'foot'|'rise'|'sent', first }", mission: '{ complete }', creative: '{ opened }' };
const READY = { colour: 'teal', trainer: { kept: ['d4', 'd6', 'd7'], knowsSlopes: true, tries: 1, looked: true, paired: true }, scout: { rank: ['C', 'A', 'B', 'D'], first: 'C', second: 'A', beadyPick: 'A', failed: [], tried: ['C'], pinned: ['C', 'A'] },
  fusion: { set: 1, bouncers: [{ flag: 'C', metres: 600, way: 'aside', ok: false, bags: true }, { flag: 'C', metres: 0, way: null, ok: true, bags: true }, { flag: 'A', metres: 0, way: null, ok: true, bags: true }] },
  storm: { dir: 'west', set: 1, aim: 'first', approaches: [{ off: 0, good: true, aim: 'first', lever: 'dish' }], failed: 0 }, descent: { attempts: [], fuel: 30 }, touchdown: { truth: 'rock', choice: 'rise', used: 8, left: 22, flag: 'foot' }, mission: {}, creative: {} };
const read = (k) => { try { const r = JSON.parse(localStorage.getItem(k) || '{}'); return r && typeof r === 'object' ? r : {}; } catch (e) { return {}; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
export const record = () => read(KEY);
export function save(part, value) { const r = record(), old = r[part]; if (value && typeof value === 'object' && !Array.isArray(value)) { const j = { ...(old && typeof old === 'object' ? old : {}), ...value }; if (old && old.first !== undefined && part !== 'scout') j.first = old.first; r[part] = j; } else r[part] = value; write(KEY, r); return r[part]; }
export const ready = (part) => { const v = record()[part]; return v !== undefined ? v : JSON.parse(JSON.stringify(READY[part] ?? {})); };
export function colour() { let c = null; try { c = new URLSearchParams(location.search).get('colour'); } catch (e) { /* Node */ } const name = COLOURS[c] ? c : COLOURS[ready('colour')] ? ready('colour') : 'teal'; return { name, hex: COLOURS[name] }; }
// the kept fuel for Touchdown: what Final Descent left, or the value touchdown-model.js gives when there is none
export const fuelLeft = (fallback) => { const d = record().descent; return d && typeof d.fuel === 'number' ? d.fuel : fallback; };
export const flatSpot = () => Number(Object.keys(FLAT).find((k) => FLAT[k]));
