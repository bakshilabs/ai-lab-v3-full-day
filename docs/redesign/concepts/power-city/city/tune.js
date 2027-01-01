// What the levels of Power City tell the game's music (docs/redesign/engagement/BUILD-PLAN.md, section 2.19). The music itself plays in the game's page; a level played by itself has none.
//   heldBreath()       a test, a trial or a run begins: everything sinks for 0.4 seconds and comes back (MU-b)
//   mood(name, much)   the level's own mood, for example 'full'; mood(null) gives it back to the stage
//   layer(name, on)    one of the parts made beside the piece; layer(name, null) gives it back to the stage
//   bright()           after the best result of a level: 6 seconds of the mood 'bright' (MU-c). Any other result says nothing
//   tellMusic(what)    anything else, for example { dip: 0, sec: 2 } and { rise: 1 }
// setSpeed is called here once, so a level that uses this file does not call it again. A level that divides its own times by SPEED does not do so for the shared pieces.
import { setSpeed } from '../../engage/base.js';
import { breath, after, music } from '../../engage/breath.js';
import { SPEED } from '../../level-kit/stage.js';
setSpeed(SPEED); let turn = 0;
export const tellMusic = music;
export const heldBreath = (sec = 0.4) => breath({ sec });
export const mood = (name, much) => { turn++; music(much === undefined ? { mood: name } : { mood: name, much }); };
export const layer = (name, on) => music({ layer: name, on });
export const bright = () => { mood('bright'); const mine = turn; after(6, () => { if (mine === turn) mood(null); }); };
