// Chapter 3's state now lives in ../state.js (the change in CHANGES-NEEDED.md has been made). This file only keeps the names that the map of Mars uses.
export { ORDER3, EVERY, chapterOf as chapterOf3, chapter3Reached } from '../state.js';
import { worldState } from '../state.js';
export const worldState3 = (here = null) => worldState(here, { chapter: 3 });
// the game's number, its name and its page, as written from ../ (concepts/world/)
export const NAMES3 = {
  station: [13, 'Space Station', '../space-station/game/index.html'], mland: [14, 'Mars Landing', '../mars-landing/game/index.html'], mbase: [15, 'Mars Base', '../mars-base/game/index.html'],
  mfarm: [16, 'Mars Farm', '../mars-farm/game/index.html'], signal: [17, 'Mars Signal Crisis', '../mars-signal-crisis/game/index.html'], mayor: [18, 'Mars Mayor', '../mars-mayor/game/index.html'] };
