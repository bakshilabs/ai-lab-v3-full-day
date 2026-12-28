// discoveries.js: Robot Farm's ledger for the shared discovery module (docs/redesign/concepts/discovery/; BACKLOG-PLAN.md section 8).
// Fifteen events, three for each of the five mini-game levels (5 notice, 5 test, 10 improve), adding up to 100. The opening and the Harvest Supper
// award nothing. Every `why` is the writer's words, copied from game/WORDS-BACKLOG.md items 51 to 65. (27 Dec 2026, PART-2-PLAN.md section 3) The
// clues and the fact card are gone: the discovery stamp and its fact stand on the postcard now (game/rewards-data.js).
// The module's own words are passed in `words`, copied from docs/redesign/SHARED-WORDS-BACKLOG.md items 1 to 9, so that this game shows the
// writer's words whether or not the shared module has taken them in yet.
// The level numbers are the indexes of game/game.js's LEVELS list: 0 the opening, 1 Training Table ... 6 the Harvest Supper.
export const DISCOVERIES = {
  game: 'robot-farm',
  key: 'robotfarm.discovery.v1',
  events: [
    { id: 'table.why', level: 1, points: 5, kind: 'notice', why: 'You saw which page Pip thought a tomato matched.' },
    { id: 'table.missing', level: 1, points: 5, kind: 'test', why: 'You gave Pip a new kind of example and tested it.' },
    { id: 'table.lopsided', level: 1, points: 10, kind: 'improve', why: 'You changed Kit’s book so Pip stopped using colour.' },
    { id: 'weeds.why', level: 2, points: 5, kind: 'notice', why: 'You looked at what Digby saw in a plant.' },
    { id: 'weeds.shade', level: 2, points: 5, kind: 'test', why: 'You tested whether Digby knows a plant in shade.' },
    { id: 'weeds.mud', level: 2, points: 10, kind: 'improve', why: 'You taught Digby to keep crops that are muddy.' },
    { id: 'doctor.look', level: 3, points: 5, kind: 'notice', why: 'You looked closely and found what the marks were.' },
    { id: 'doctor.compare', level: 3, points: 5, kind: 'test', why: 'You compared a leaf with more than one cause.' },
    { id: 'doctor.revise', level: 3, points: 10, kind: 'improve', why: 'You changed your mind after seeing what happened.' },
    { id: 'water.soil', level: 4, points: 5, kind: 'notice', why: 'You looked at the soil before you decided.' },
    { id: 'water.compare', level: 4, points: 5, kind: 'test', why: 'You compared what Drip guessed with what happened.' },
    { id: 'water.rain', level: 4, points: 10, kind: 'improve', why: 'You changed the plan when the weather changed.' },
    { id: 'harvest.why', level: 5, points: 5, kind: 'notice', why: 'You looked at why Pip threw a good apple away.' },
    { id: 'harvest.test', level: 5, points: 5, kind: 'test', why: 'You tested an idea in the new season.' },
    { id: 'harvest.update', level: 5, points: 10, kind: 'improve', why: 'You gave Pip what it needed for the new season.' },
  ],
  words: {
    glassSays: 'Your discoveries', myDiscoveries: 'My discoveries', bookTitle: 'Your discovery book', closeBook: 'Close the book',
  },
};

// the writer's words for the shared instruction pages (SHARED-WORDS-BACKLOG.md items 11 to 14), passed to pages() and hold() as `words`
export const INSTRUCT_WORDS = { next: 'Next', back: 'Back', showMe: 'Show me', skip: 'Skip the instructions' };
