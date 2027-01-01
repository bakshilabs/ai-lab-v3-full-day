// What the levels of Mars Base tell the game's music (docs/redesign/engagement/BUILD-PLAN.md, section 2.19 and the game's own line in it). The music itself plays in the game's page; a level played by itself has none.
//   low()            the mood of the rooms, from the first picture of a level on
//   storm(n)         Life-support Crisis: the mood 'thin' with the layer 'pulse'. Each of the n systems that are mended takes a third of the thinness away
//   silent(sec)      the quiet after the storm: down to silence in sec seconds.  full() the rooms' wave brings the piece back, and it plays full
//   heldBreath()     a test, a trial or a run begins: everything sinks for 0.4 seconds and comes back (MU-b). Nothing waits for it
//   dipIn(sec)       the reward begins (MU-d): down, and up again after sec seconds
//   bright()         after the best result of a level: 6 seconds of the mood 'bright' (MU-c). Any other result says nothing
//   calm()           after a wave the turning outline waits three seconds; every button is there and works
//   setSpeed is called here once, so a level that uses this file does not call it again
import { setSpeed } from '../../engage/base.js';
import { breath, after, music } from '../../engage/breath.js';
import { SPEED } from '../../level-kit/stage.js';
setSpeed(SPEED); let turn = 0, base = { mood: 'low' }, still = null;
export { music, after };
const mood = (what) => { turn++; music(what); };
export const low = () => { base = { mood: 'low' }; mood(base); music({ layer: 'pulse', on: false }); };
export const storm = (mended) => { base = mended < 3 ? { mood: 'thin', much: (3 - mended) / 3 } : { mood: 'full' }; mood(base); music({ layer: 'pulse', on: mended < 3 }); };
export const silent = (sec = 1.5) => music({ dip: 0, sec: sec / SPEED });
export const full = (sec = 0.8) => { base = { mood: 'full' }; mood(base); music({ layer: 'pulse', on: false }); music({ rise: sec / SPEED }); };
export const heldBreath = (sec = 0.4) => { breath({ sec }); };
export const dipIn = (sec = 0.5) => { music({ dip: 0.35, sec: 0.4 / SPEED }); after(sec, () => music({ rise: 0.8 / SPEED })); };
export const bright = () => { mood({ mood: 'bright' }); const mine = turn; after(6, () => { if (mine === turn) mood(base); }); };
export const calm = (sec = 3) => { document.body.dataset.mbCalm = ''; if (still) still(); still = after(sec, () => { still = null; delete document.body.dataset.mbCalm; }); };
