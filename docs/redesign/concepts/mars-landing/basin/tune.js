// What the parts of Mars Landing tell the game's music (docs/redesign/engagement/BUILD-PLAN.md, section 2.19 and the game's own line in it). The music itself plays in the game's page;
// a part played by itself has none. Nothing here waits, and nothing here tells the child anything.
//   home(mood, much)   the mood this part comes back to: 'low' in the practice parts, 'thin' and then 'alone' in Dust Storm, 'alone' in Final Descent, 'full' from the flag on
//   heldBreath(sec)    a test, a trial or a run begins: everything sinks for 0.4 seconds and comes back (MU-b)
//   bright()           after the best result of a part: 6 seconds of the mood 'bright', and then home again (MU-c). Any other result says nothing
//   pulse(on)          the slow beat under Final Descent
//   piece(name)        asks the game's page for the piece that belongs to this moment (game/game.js)
//   calm(sec)          after a great moment the turning outline waits three seconds; every button is there and works
//   setSpeed is called here once, so a part that uses this file does not call it again
import { setSpeed } from '../../engage/base.js';
import { breath, after, music } from '../../engage/breath.js';
import { SPEED } from '../../level-kit/stage.js';
setSpeed(SPEED); let turn = 0, base = { mood: null }, still = null;
export { after };
export const home = (mood, much = 1, sec = 1.2) => { turn++; base = { mood, much, sec: sec / SPEED }; music(base); };
export const heldBreath = (sec = 0.4) => { breath({ sec }); };
export const bright = () => { const mine = ++turn; music({ mood: 'bright' }); after(6, () => { if (mine === turn) music(base); }); };
export const pulse = (on) => music({ layer: 'pulse', on });
export const piece = (part, name) => { try { parent.postMessage({ marsLanding: 'music', part, piece: name }, '*'); } catch (e) { /* alone */ } };
export const calm = (sec = 3) => { document.body.dataset.mlCalm = ''; if (still) still(); still = after(sec, () => { still = null; delete document.body.dataset.mlCalm; }); };
