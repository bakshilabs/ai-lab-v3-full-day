// word(id): the words of Game 0. They come from ../explorer/words.js. The two sentences of the proud plan are kept here, word for word from ../explorer/WORDS-WRITTEN.md, until the edits of
// PENDING-EDITS.md bring them into that file, which then wins. A word that is missing shows nothing and is an error on the page.
import { WORDS, word as shared } from '../explorer/words.js';
const MORE = {
  'W-sh-clue-f': 'That is a clue. Gran has just told us something that nobody had told me before, and now we can use it.',
  'W-sh-chosen': 'You, a person, chose where the swing should go, and now the family is enjoying the park.',
  'W-SH-1': 'If you like, click the two small pictures to see the other two places before you click “Next”.',   // ../../engagement/WORDS-WRITTEN.md
};
export const word = (id) => WORDS[id] || MORE[id] || shared(id);
