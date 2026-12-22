// Mars Mayor: the game's record on the device (key 'marsmayor.v1'). No name of a child is ever asked or kept. Every read and write is wrapped, and the game works when the device keeps nothing.
//   record()             the whole record, {} when there is none
//   save('storm', {…})   joins fields into one part; a field `first` inside is written once and never replaced
//   ready('storm')       the part as the child left it, or the ready-made value of its brief when a level is opened alone
//   clear()              for a new attempt; it never touches the creative world, the rewards or the discoveries
import { NOORS } from './charter-model.js'; import { FLAGS, EMBLEMS } from './layout.js';
export const KEY = 'marsmayor.v1';
export const KEYS = { record: KEY, game: 'marsmayor.game.v1', discovery: 'marsmayor.discovery.v1', creative: 'marsmayor.creative.v1', rewards: 'marsmayor.rewards.v1', quiz: 'marsmayor.quiz.v1' };
export const SHAPES = {
  flag: "{ colour: 'leaf'|'teal'|'blue'|'coral'|'white', emblem: 'dome'|'star'|'sprout'|'wheel'|'mountain', nameA: 1 to 8, nameB: 1 to 8 }",
  sort: "{ trays: [8 of 'alone'|'ask'|'person'], first: [the eight trays as first filed], turned: [8], ranOut: [8], seconds: [8 figures left] }",
  storm: '{ faced: { days: [three lists of six places], figures: [three days of four figures], bad }, first, shown, tries, storms, water, night }',
  tram: "{ kept: { who, night }, first: { who, night, waits, pleased, marks }, shown, heard: [names], tries }", rule: '{ water: { plates, bell, litres, marks }, first, trams, traced, tries }',
  charter: "{ first: 'thrift'|'people'|'pleased', plates, data: { meters, reports, homes }, small, big, bell, opening, looks: [bays run], changedAfterLook }",   // here `first` is the goal that comes first, as the brief names it, so it may change
  day: '{ first: { charter, events, figures, lost, decisions }, kept, runs, lostRuns, second }', debrief: '{ answers: [first answer to each question asked], seen }' };
const BEST = [1, 2, 3, 4, 11, 12];
export const READY = { flag: { colour: 'teal', emblem: 'dome', nameA: 1, nameB: 1 }, sort: { trays: Array(8).fill('alone'), first: Array(8).fill('alone'), turned: Array(8).fill(false), ranOut: Array(8).fill(false), seconds: Array(8).fill(0) }, storm: { faced: { days: [BEST, BEST, BEST], figures: [[10, 10, 10, 9], [10, 10, 10, 10], [9, 10, 10, 10]], bad: false }, tries: 1, storms: 1, water: null, night: null },
  tram: { kept: { who: 'a', night: 'a' }, heard: [], tries: 0 }, rule: { water: { plates: [1], bell: true, litres: 1070, marks: { run: 'tick', safe: 'tick', trust: 'tick' } }, trams: null, traced: false, tries: 0 }, charter: { ...NOORS, looks: [], changedAfterLook: false }, day: { runs: 0, lostRuns: 0, second: null }, debrief: { answers: [], seen: false } };
const MEM = {}; const read = (k) => { try { const r = JSON.parse(localStorage.getItem(k) || '{}'); return r && typeof r === 'object' && !Array.isArray(r) ? r : {}; } catch (e) { return MEM[k] || {}; } }, write = (k, v) => { MEM[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
export const record = () => read(KEY);
export function save(part, value) { const r = record(), old = r[part]; const j = { ...(old && typeof old === 'object' ? old : {}), ...value }; if (part !== 'charter' && old && old.first !== undefined) j.first = old.first; r[part] = j; write(KEY, r); return j; }
export const played = (part) => record()[part] !== undefined;
export const ready = (part) => { const v = record()[part]; return { ...JSON.parse(JSON.stringify(READY[part] ?? {})), ...(v || {}) }; };
export function clear() { MEM[KEY] = {}; try { localStorage.removeItem(KEY); } catch (e) { /* nothing is kept */ } }
export function flag() { const f = ready('flag'); if (!FLAGS[f.colour]) f.colour = 'teal'; if (!EMBLEMS.includes(f.emblem)) f.emblem = 'dome'; return { ...f, hex: FLAGS[f.colour].hex }; }
