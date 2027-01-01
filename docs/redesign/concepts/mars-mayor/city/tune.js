// What the levels of Mars Mayor tell the game's music (docs/redesign/engagement/BUILD-PLAN.md, section 2.19 and the game's own line in it). The music itself plays in the game's page; a level played by itself has none.
//   heldBreath(sec, dim)   a test, a trial or a run begins: everything sinks for 0.4 seconds and comes back (MU-b). Nothing waits for it
//   bright()               after the best result of a level: 6 seconds of the mood 'bright' (MU-c). Any other result says nothing
//   desk(), away()         the mayor's desk is the mood 'low'; away from it the game's own stage counts again
//   thin(on)               the storm of City Crisis: the mood 'thin' with the layer 'pulse'
//   silent(sec)            down to silence, and it comes back after sec seconds. silent(0) stays until awake(): Abacus before it wakes
//   calm()                 after a great moment the turning outline waits three seconds; every button is there and works
//   awake()                 Abacus is awake: the piece comes back full (stage 3)
//   hear(name, options)    a sound of the shared pieces, beside the city's own sfx()
//   setSpeed is called here once, so a level that uses this file does not call it again
import { setSpeed } from '../../engage/base.js';
import { breath, after, music } from '../../engage/breath.js';
import { SPEED } from '../../level-kit/stage.js';
export { sfx as hear, chord, scale } from '../../engage/sound.js'; export { reduced, unitFor } from '../../engage/base.js'; export { breath, after, music };
setSpeed(SPEED); let turn = 0, base = null, still = null;
export const heldBreath = (sec = 0.4, dim) => { breath({ sec, dim }); };
const mood = (name) => { turn++; music({ mood: name }); }, rest = (name) => { if (base === name) return; base = name; mood(base); };
export const desk = () => rest('low'), away = () => rest(null);
export const bright = () => { mood('bright'); const mine = turn; after(6, () => { if (mine === turn) mood(base); }); };
export const thin = (on = true) => { rest(on ? 'thin' : null); music({ layer: 'pulse', on: on ? true : null }); };
export const silent = (sec = 2) => { music({ dip: 0, sec: 0.4 / SPEED }); if (sec) after(sec, () => music({ rise: 0.8 / SPEED })); };
export const awake = () => { music({ rise: 0.8 / SPEED }); music({ stage: 3 }); };
export const calm = (sec = 3) => { document.body.dataset.mmCalm = ''; if (still) still(); still = after(sec, () => { still = null; delete document.body.dataset.mmCalm; }); };
if (!document.querySelector('style[data-mm-tune]')) { const s = document.createElement('style'); s.dataset.mmTune = ''; s.textContent = 'body[data-mm-calm] [data-press="next"]::before{display:none!important}body[data-mm-calm] [data-press="next"]{animation:none!important}'; document.head.append(s); }
