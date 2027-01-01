// What the levels of Smart Port tell the game's music (docs/redesign/engagement/BUILD-PLAN.md, section 2.19). The music itself plays in the game's page; a level played by itself has none.
//   heldBreath(sec)      a test, a trial or a run that the child starts begins here: everything sinks for a moment and comes back (MU-b). With tune = false the level dips the music itself
//   follow(fn)           fn() is asked on every frame which mood the level wants: 'low' while the child plans, 'full' while the port runs, 'thin' in the storm, or null for the stage. Only a change is sent
//   bright(sec)          after the best result of a level: 6 seconds of the mood 'bright' (MU-c), and then what follow() asks for. Any other result says nothing of its own
//   music                the same call as in engage/breath.js, for the storm and the medicine of Port Rush
// setSpeed is called here once, so a level that uses this file does not call it again
import { setSpeed } from '../../engage/base.js';
import { breath, music } from '../../engage/breath.js';
import { SPEED } from '../../level-kit/stage.js';
setSpeed(SPEED); let told = null, until = 0, asks = () => null;
export { music };
export const heldBreath = (sec = 0.4, tune = true) => breath({ sec, music: tune });
export const follow = (fn) => { asks = fn; };
export const bright = (sec = 6) => { until = performance.now() + sec * 1000 / SPEED; };
(function step() { requestAnimationFrame(step); const want = performance.now() < until ? 'bright' : asks(); if (want !== told) { told = want; music({ mood: want }); } })();
