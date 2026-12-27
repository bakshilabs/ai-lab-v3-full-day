// creative.js: moved to ../../explorer/creative.js. This file passes the Mars games' calls on, with the words that the shell has always had on the button that leaves.
import { creativeFrame as frame } from '../../explorer/creative.js'; import { WORDS } from './words.js';
export const creativeFrame = (o) => frame({ ...o, words: { leave: WORDS.leave, ...(o.words || {}) } });
export { invite, askReplaceWorld, hasWorld } from '../../explorer/creative.js';
