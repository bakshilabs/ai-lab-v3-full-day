// What the levels of Impossible Inventions tell the game's music (docs/redesign/engagement/BUILD-PLAN.md, section 2.19). The music itself plays in the game's page; a level played by itself has none.
//   heldBreath()  a test, a trial or a run begins: everything sinks for 0.4 seconds and comes back (MU-b)
//   bright()      after the best result of a level: 6 seconds of the mood 'bright' (MU-c). Any other result says nothing
//   setSpeed is called here once, so a level that uses this file does not call it again
import { setSpeed } from '../../engage/base.js';
import { breath, after, music } from '../../engage/breath.js';
import { SPEED } from '../../level-kit/stage.js';
setSpeed(SPEED); let turn = 0;
export { music, breath, after };
export const heldBreath = (sec = 0.4) => breath({ sec });
export const bright = () => { const mine = ++turn; music({ mood: 'bright' }); after(6, () => { if (mine === turn) music({ mood: null }); }); };
