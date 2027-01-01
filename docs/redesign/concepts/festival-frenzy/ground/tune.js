// What the levels of Festival Frenzy tell the game's music (docs/redesign/engagement/BUILD-PLAN.md, section 2.19). The music itself plays in the game's page; a level played by itself has none.
//   heldBreath(sec)      a test or a run that the child starts begins here: everything sinks for a moment and comes back (MU-b)
//   bright()             after the best result of a level: 6 seconds of the mood 'bright' (MU-c). Any other result says nothing
//   music                the same call as in engage/breath.js, for the finale's switches
// setSpeed is called here once, so a level that uses this file does not call it again
import { setSpeed } from '../../engage/base.js';
import { breath, after, music } from '../../engage/breath.js';
import { SPEED } from '../../level-kit/stage.js';
setSpeed(SPEED); let turn = 0;
export { music };
export const heldBreath = (sec = 0.4) => breath({ sec });
export const mood = (name) => { turn++; music({ mood: name }); };
export const bright = () => { mood('bright'); const mine = turn; after(6, () => { if (mine === turn) mood(null); }); };
