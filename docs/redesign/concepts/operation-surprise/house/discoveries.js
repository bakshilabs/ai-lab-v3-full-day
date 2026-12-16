// The ledger of Operation Surprise's discoveries (DIRECTION.md section 8), in the form docs/redesign/concepts/discovery/README.md gives. Data only.
// Fifteen events, three for each mini-game: noticing 5, testing 5, improving 10, which makes 100 in the code; the number is never shown.
// Levels: 0 the opening, 1 Cake Smuggler, 2 Guest Pass Dash, 3 Nook's Clue Chain, 4 Secret Spill!, 5 Surprise Countdown, 6 the closing.
// Each event's two sentences (why and clue) are D1 to D15 and D1c to D15c in WORDS-NEEDED.md, written by the Sonnet 5.5 writer into
// WORDS-WRITTEN.md. They come in through discovery-words.js; until they are written they are empty, and the module warns in the console.
// The fact card's text is the 52 words in the closing's brief; its title is W9, which is not written yet.
import { WORDS } from './discovery-words.js';

const ev = (id, level, kind, d) => ({ id, level, points: kind === 'improve' ? 10 : 5, kind, why: WORDS[`D${d}`] || '', clue: WORDS[`D${d}c`] || '' });

// the sealed envelope, unopened, with a postmark, a time and a doorstep drawn round it
const ENVELOPE = `<svg viewBox="0 0 160 120" aria-hidden="true"><rect x="8" y="98" width="144" height="16" rx="3" fill="#c9bba6"/><rect x="18" y="92" width="124" height="8" rx="2" fill="#b8a890"/>
<rect x="30" y="30" width="100" height="62" rx="4" fill="#fbf6ea" stroke="#c9b48e" stroke-width="2"/><path d="M30 34 L80 66 L130 34" fill="none" stroke="#c9b48e" stroke-width="2"/>
<circle cx="80" cy="66" r="8" fill="#c43a5a"/><circle cx="80" cy="66" r="4" fill="#e06a84"/>
<circle cx="112" cy="46" r="11" fill="none" stroke="#5a6fa8" stroke-width="2" stroke-dasharray="3 2"/><path d="M98 44 h28 M98 49 h28" stroke="#5a6fa8" stroke-width="1.6"/>
<rect x="44" y="8" width="72" height="16" rx="3" fill="#1f2a44"/><text x="80" y="20.5" text-anchor="middle" font-family="ui-monospace, monospace" font-size="12" fill="#9feff4">17:52</text></svg>`;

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
  card: {
    title: WORDS.W9 || '',
    text: 'A sealed letter still tells a story. Even when nobody can read the words inside a message, the time it was sent, the place it came from and the person it went to are often recorded. Put together over many days, those small facts can show a pattern in somebody\'s life.',
    pic: ENVELOPE,
  },
  // the shared module's own words, as the writer gave them (SHARED-WORDS-BACKLOG.md, items 1 to 9), copied from the other games' ledgers so that the closed
  // fact card in the closing shows written words and not the module's placeholder (a repair by the closing's builder, 16 Dec 2026)
  words: {
    glassSays: 'Your discoveries',
    myDiscoveries: 'My discoveries',
    bookTitle: 'Your discovery book',
    closeBook: 'Close the book',
    cardNotFinished: 'This card turns over when you have played the last part of the game.',
    cardNeedsMore: 'Looking closely, and playing parts again from the map, can turn this card over.',
    cardNeedsBoth: 'Play the last part of the game and keep looking closely, and this card will turn over.',
    keepCard: 'Keep the card',
    closedCard: 'There is still a card lying face down in “My discoveries”. If you play parts again from the map and look closely, it can turn over.',
  },
};
// the names of the levels for the "My discoveries" book, as the direction gives them
export const LEVEL_NAMES = ['', 'Cake Smuggler', 'Guest Pass Dash', "Nook's Clue Chain", 'Secret Spill!', 'Surprise Countdown', ''];
