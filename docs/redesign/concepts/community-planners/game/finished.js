// Community Planners: the three choices on a finished mission are the shared ones (../../explorer/finished.js). This file only gives them what is this game's own.
//   threeChoices({ into, rewards, onCreate, onReplay, onMap });   askAgain({ into, onReplay })  the same question from the game's map: a promise of true or false
import { finishedChoices, askReplay } from '../../explorer/finished.js';
import { DISCOVERIES } from '../yard/discoveries.js';
import { KEYS, CLEARED, replay } from '../yard/record.js';
import { forget } from '../../instruct/instruct.js';
import { NAMES } from './rewards-data.js';
import { W258 } from './map-words.js';
const own = (o) => ({ id: 'plan', D: DISCOVERIES, names: NAMES, keys: CLEARED.map((k) => KEYS[k]), ...o, words: { ...(o.words || {}), 'W-choices-say': W258 }, onReplay() { replay(); forget(); o.onReplay(); } });   // replay() also empties what the page itself remembers
export const threeChoices = (o) => finishedChoices(own(o));
export const askAgain = (o) => askReplay(own(o));
