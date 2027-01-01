// What the parts of City Streets share in the engagement round (../../../engagement/BUILD-PLAN.md, section 2.19 for the music). game.js keeps the mood that belongs to how far the town is;
// a part only says when its own best moment comes.
import { SPEED } from '../../level-kit/stage.js';
import { setSpeed } from '../../engage/base.js'; import { music, after, breath } from '../../engage/breath.js';
setSpeed(SPEED);   // a page opened with ?speed= plays every shared piece at that speed too
// each test, trial or run of the child's begins with a short breath: the sound and the music sink, and come back as it starts. Nothing waits for it
export { music };
export const trial = () => { breath({ sec: 0.4 }); };
// the level's best result: bright for six seconds, and then back to the mood of the game (game.js hears { mood: null } and gives its own mood again)
export const bright = () => { music({ mood: 'bright' }); after(6, () => music({ mood: null })); };
// after a wave or a large burst the rings in the picture and the turning outline wait three seconds (../../engage/GATE.md, rule 14). Every button can be pressed all the time; only the marks wait (click.css, click.js)
let off = null; export const restRings = (sec = 3) => { const c = document.documentElement.classList; c.add('cs-rest'); if (off) off(); off = after(sec, () => { c.remove('cs-rest'); off = null; }); };
