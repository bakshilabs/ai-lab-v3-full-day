// Which games of chapter 3 ("Build on Mars", games 13 to 18) the maps show as finished, part-way through, and next (../../mars-chapter/AGREEMENT.md, section 4.2).
// The agreement puts this in ../state.js. That file is shared by the built games and is not changed here: CHANGES-NEEDED.md gives the exact lines, and until they
// are in, everything of chapter 3 imports from this file. It reads the device and writes nothing. It uses no page, so state3-check.mjs runs it under Node.
//   ORDER3, EVERY, chapterOf3(id), NAMES3, worldState3(here), chapter3Reached()
//   ?worlddone= and ?worldstarted= on a page's address take the place of what the device says, for checking, as in ../state.js.
import { ALL, chapterOf } from '../state.js';
export const ORDER3 = ['station', 'mland', 'mbase', 'mfarm', 'signal', 'mayor'];
export const EVERY = [...ALL, ...ORDER3];
export const chapterOf3 = (id) => (ORDER3.includes(id) ? 3 : chapterOf(id));
// the shape is the same in all six games: { done: [the numbers of the finished levels, 0 to 8], complete: true or false }
const KEY = { station: 'spacestation.game.v1', mland: 'marslanding.game.v1', mbase: 'marsbase.game.v1', mfarm: 'marsfarm.game.v1', signal: 'marssignal.game.v1', mayor: 'marsmayor.game.v1' };
// the game's number, its name and its page, as written from ../ (concepts/world/)
export const NAMES3 = {
  station: [13, 'Space Station', '../space-station/game/index.html'], mland: [14, 'Mars Landing', '../mars-landing/game/index.html'], mbase: [15, 'Mars Base', '../mars-base/game/index.html'],
  mfarm: [16, 'Mars Farm', '../mars-farm/game/index.html'], signal: [17, 'Mars Signal Crisis', '../mars-signal-crisis/game/index.html'], mayor: [18, 'Mars Mayor', '../mars-mayor/game/index.html'] };
const rec = (id) => { try { return JSON.parse(localStorage.getItem(KEY[id]) || 'null') || {}; } catch (e) { return {}; } };
const fromQuery = (name) => { try { const q = new URLSearchParams(location.search); return q.has(name) ? q.get(name).split(',').filter((id) => EVERY.includes(id)) : null; } catch (e) { return null; } };
const finished = () => fromQuery('worlddone') ?? ORDER3.filter((id) => rec(id).complete === true);
const begun = () => fromQuery('worldstarted') ?? ORDER3.filter((id) => Array.isArray(rec(id).done) && rec(id).done.length >= 1);
export function worldState3(here = null) {
  here = ORDER3.includes(here) ? here : null; const before = here ? ORDER3.slice(0, ORDER3.indexOf(here)) : [], device = finished(), dev2 = begun();
  const done = EVERY.filter((id) => id !== here && (ALL.includes(id) || before.includes(id) || device.includes(id)));
  const started = ORDER3.filter((id) => id !== here && !done.includes(id) && dev2.includes(id));
  return { done, started, here, next: here || ORDER3.find((id) => !done.includes(id)) || null, chapter: 3, towns: ORDER3, order: EVERY }; }
export const chapter3Reached = () => [...finished(), ...begun()].some((id) => ORDER3.includes(id));
