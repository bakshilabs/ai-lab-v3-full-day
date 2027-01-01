// What the music does round a film (docs/redesign/engagement/BUILD-PLAN.md, MU-b, MU-c and the line of this game). The music plays in the game's own page; a level only says what it needs.
//   await before()     the breath before a film: everything sinks for 0.4 seconds, and then the music stays low under the film
//   after()            the film is over and the music goes back to where the game has it
//   lift()             after the best result of a level: bright for 6 seconds, and then back
//   party(on)          the good Saturday of level 5: as full as the closing of the game, which is stage 3 of game/music.js, without touching the game's own stage
import { breath, music, after as later } from '../../engage/breath.js';
let off = null; const still = () => { off?.(); off = null; };
export const before = async () => { still(); await breath({ sec: 0.4 }); music({ mood: 'low' }); };
export const after = () => { still(); music({ mood: null }); };
export const lift = () => { still(); music({ mood: 'bright' }); off = later(6, () => { off = null; music({ mood: null }); }); };
export const party = (on) => { still(); music({ mood: on ? 'bright' : null }); for (const layer of ['shaker', 'bells']) music({ layer, on: on ? true : null }); };
