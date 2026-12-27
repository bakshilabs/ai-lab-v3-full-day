// Chapter 3's state now lives in ../state.js (the change in CHANGES-NEEDED.md has been made). This file only keeps the names that the map of Mars uses.
export { ORDER3, EVERY, chapterOf as chapterOf3, chapter3Reached } from '../state.js';
import { worldState, ORDER3 as O } from '../state.js';
// from: on the map screen, the game the child has just come from (?from=<id>). The games before it count as finished, as they do in that game's own opening, because the child may
// have played them on another laptop. That game itself is finished only when its own record says so, so `next` is then the game after it, and until then it is that game.
export const worldState3 = (here = null, { from = null } = {}) => { const st = worldState(here, { chapter: 3 }), before = here || !from ? [] : O.slice(0, Math.max(0, O.indexOf(from))); if (!before.length) return st;
  const done = st.order.filter((id) => st.done.includes(id) || before.includes(id)); return { ...st, done, started: st.started.filter((id) => !done.includes(id)), next: O.find((id) => !done.includes(id)) || null }; };
// the game's number, its name and its page, as written from ../ (concepts/world/)
export const NAMES3 = {
  station: [13, 'Space Station', '../space-station/game/index.html'], mland: [14, 'Mars Landing', '../mars-landing/game/index.html'], mbase: [15, 'Mars Base', '../mars-base/game/index.html'],
  mfarm: [16, 'Mars Farm', '../mars-farm/game/index.html'], signal: [17, 'Mars Signal Crisis', '../mars-signal-crisis/game/index.html'], mayor: [18, 'Mars Mayor', '../mars-mayor/game/index.html'] };
