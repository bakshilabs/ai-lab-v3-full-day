// What the levels of Space Station tell the game's music (docs/redesign/engagement/BUILD-PLAN.md, section 2.19 and the game's own line in it). The music itself plays in the game's page; a level played by itself has none.
//   heldBreath()   a test, a trial or a run begins: everything sinks for 0.4 seconds and comes back (MU-b). Nothing waits for it
//   bright()       after the best result of a level: 6 seconds of the mood 'bright' (MU-c). Any other result says nothing
//   full()         from the lit Garden on, the piece plays full; before it the whole station is low (game/game.js, stage 1)
//   silent(sec)    down to silence, and it comes back after sec seconds: the spacewalk's first handle and the docking's hush
//   calm()         after a great moment the turning outline waits three seconds; every button is there and works
//   setSpeed is called here once, so a level that uses this file does not call it again
import { setSpeed } from '../../engage/base.js';
import { breath, after, music } from '../../engage/breath.js';
import { SPEED } from '../../level-kit/stage.js';
setSpeed(SPEED); let turn = 0, base = null, still = null;
export { music, after };
export const heldBreath = (sec = 0.4) => { breath({ sec }); };
const mood = (name) => { turn++; music({ mood: name }); };
export const full = () => { base = 'full'; mood(base); };
export const bright = () => { mood('bright'); const mine = turn; after(6, () => { if (mine === turn) mood(base); }); };
export const silent = (sec = 2) => { music({ dip: 0, sec: 0.4 / SPEED }); after(sec, () => music({ rise: 0.8 / SPEED })); };
export const calm = (sec = 3) => { document.body.dataset.stCalm = ''; if (still) still(); still = after(sec, () => { still = null; delete document.body.dataset.stCalm; }); };
