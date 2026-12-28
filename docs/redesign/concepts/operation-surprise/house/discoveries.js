// The ledger of Operation Surprise's discoveries (DIRECTION.md section 8), in the form docs/redesign/concepts/discovery/README.md gives. Data only.
// Fifteen events, three for each mini-game: noticing 5, testing 5, improving 10, which makes 100 in the code; the number is never shown.
// Levels: 0 the opening, 1 Cake Smuggler, 2 Guest Pass Dash, 3 Nook's Clue Chain, 4 Secret Spill!, 5 Surprise Countdown, 6 the closing.
// Each event's sentence (why) is D1 to D15 in WORDS-WRITTEN.md and comes in through discovery-words.js. The clue lines D1c to D15c stay in that
// file and are no longer read, and the old fact card has gone: the fact stands on the postcard (game/rewards-data.js; PART-2-PLAN.md, section 3).
import { WORDS } from './discovery-words.js';

const ev = (id, level, kind, d) => ({ id, level, points: kind === 'improve' ? 10 : 5, kind, why: WORDS[`D${d}`] || '' });

export const DISCOVERIES = {
  game: 'operation-surprise',
  key: 'opsurprise.discovery.v1',
  events: [
    ev('cake.eyes', 1, 'notice', 1), ev('cake.ways', 1, 'test', 2), ev('cake.careful', 1, 'improve', 3),
    ev('pass.needs', 2, 'notice', 4), ev('pass.trails', 2, 'test', 5), ev('pass.fits', 2, 'improve', 6),
    ev('chain.trace', 3, 'notice', 7), ev('chain.pan', 3, 'test', 8), ev('chain.quiet', 3, 'improve', 9),
    ev('spill.both', 4, 'notice', 10), ev('spill.tags', 4, 'test', 11), ev('spill.job', 4, 'improve', 12),
    ev('count.cards', 5, 'notice', 13), ev('count.other', 5, 'test', 14), ev('count.surprise', 5, 'improve', 15),
  ],
  // the shared module's own words, as the writer gave them (SHARED-WORDS-BACKLOG.md)
  words: {
    glassSays: 'Your discoveries',
    myDiscoveries: 'My discoveries',
    bookTitle: 'Your discovery book',
    closeBook: 'Close the book',
  },
};
// the names of the levels for the "My discoveries" book, as the direction gives them
export const LEVEL_NAMES = ['', 'Cake Smuggler', 'Guest Pass Dash', "Nook's Clue Chain", 'Secret Spill!', 'Surprise Countdown', ''];
