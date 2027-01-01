// What the levels of Robot Farm share for the engagement round (docs/redesign/engagement/BUILD-PLAN.md, sections 2.4 and 2.19). The pieces themselves are in ../../engage/ and are not changed.
// setSpeed is called here once, so a level that uses this file does not call it again.
//   heldBreath(sec)   a test, a trial or a run begins: sound and music sink for a moment and come back (MU-b)
//   mood(name)        the level's own mood of the music, for example 'low'; mood(null) gives it back to the stage. The music plays in the game's page; a level played by itself has none
//   bright()          after the best result of a level: 6 seconds of the mood 'bright', then back to the stage (MU-c). Any other result says nothing
import { setSpeed } from '../../engage/base.js';
import { breath, after, music } from '../../engage/breath.js';
import { SPEED } from '../../level-kit/stage.js';
setSpeed(SPEED); let turn = 0;
export const heldBreath = (sec = 0.4) => breath({ sec });
export const mood = (name) => { turn++; music({ mood: name }); };
export const bright = () => { mood('bright'); const mine = turn; after(6, () => { if (mine === turn) mood(null); }); };
// for the mouse scripts only: what has happened, in order, so that a picture can be taken at the right moment
export const seen = []; export const mark = (name, more = {}) => { seen.push({ name, t: Math.round(performance.now()), ...more }); };
if (typeof window !== 'undefined') window.engageSeen = seen;
