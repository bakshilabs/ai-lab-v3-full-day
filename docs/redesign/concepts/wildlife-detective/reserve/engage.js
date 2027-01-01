// What the levels of Wildlife Detective share from the engagement pieces (docs/redesign/engagement/BUILD-PLAN.md, sections 2.5 and 2.19). The pieces themselves are in ../../engage/ and are not
// changed here. The music plays in the game's page; a level played by itself has none.
//   heldBreath(sec)     a test, a trial or a run begins: everything sinks for 0.4 seconds and comes back (MU-b)
//   mood(name, much)    the level's own mood, for example 'far'; mood(null) gives it back to the stage
//   bright()            after the best result of a level: 6 seconds of the mood 'bright' (MU-c). Any other result says nothing
//   openOut(sec)        the music begins as if from a little way off and opens out to its full sound (WD-6)
//   unitAt(cam, p, view, opts)   the size of a burst, a ring or a wash at the place p = [x, y, z]
// setSpeed is called here once, so a level that uses this file does not call it again
import { THREE } from './common.js';
import { setSpeed, unitFor } from '../../engage/base.js';
import { breath, after, music } from '../../engage/breath.js';
import { SPEED } from '../../level-kit/stage.js';
setSpeed(SPEED); let turn = 0;
export { breath, after, music };
export const heldBreath = (sec = 0.4) => breath({ sec });
export const mood = (name, much) => { turn++; music(much === undefined ? { mood: name } : { mood: name, much }); };
export const bright = () => { mood('bright'); const mine = turn; after(6, () => { if (mine === turn) mood(null); }); };
// the music comes from a little way off and opens out over sec seconds, in five small steps; a later mood takes its place
export const openOut = (sec = 6) => { mood('far', 1); const mine = turn; for (let i = 1; i <= 5; i++) after(sec * i / 5, () => { if (mine === turn) music(i < 5 ? { mood: 'far', much: 1 - i / 5, sec: sec / 5 } : { mood: 'full' }); }); };
export const unitAt = (cam, p, view, opts) => unitFor(cam, new THREE.Vector3(...p), view, opts);
