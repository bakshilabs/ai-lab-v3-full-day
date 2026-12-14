// discoveries.js: Robot Farm's ledger for the shared discovery module (docs/redesign/concepts/discovery/; BACKLOG-PLAN.md section 8).
// Fifteen events, three for each of the five mini-game levels (5 notice, 5 test, 10 improve), adding up to 100. The opening and the Harvest Supper
// award nothing. Every `why` and `clue`, and the fact card's title and text, are the writer's words, copied from game/WORDS-BACKLOG.md items 51 to 67.
// The module's own words are passed in `words`, copied from docs/redesign/SHARED-WORDS-BACKLOG.md items 1 to 9, so that this game shows the
// writer's words whether or not the shared module has taken them in yet.
// The level numbers are the indexes of game/game.js's LEVELS list: 0 the opening, 1 Training Table ... 6 the Harvest Supper.
export const DISCOVERIES = {
  game: 'robot-farm',
  key: 'robotfarm.discovery.v1',
  events: [
    { id: 'table.why', level: 1, points: 5, kind: 'notice', why: 'You saw which page Pip thought a tomato matched.', clue: 'Click a tomato with a ring after the belt stops.' },
    { id: 'table.missing', level: 1, points: 5, kind: 'test', why: 'You gave Pip a new kind of example and tested it.', clue: 'Try a page Pip has never seen, then run the belt.' },
    { id: 'table.lopsided', level: 1, points: 10, kind: 'improve', why: 'You changed Kit’s book so Pip stopped using colour.', clue: 'Look at what the pages under one heading share.' },
    { id: 'weeds.why', level: 2, points: 5, kind: 'notice', why: 'You looked at what Digby saw in a plant.', clue: 'Click a plant in a ring after Digby has worked.' },
    { id: 'weeds.shade', level: 2, points: 5, kind: 'test', why: 'You tested whether Digby knows a plant in shade.', clue: 'Tag a plant in the oak’s shade, then send Digby.' },
    { id: 'weeds.mud', level: 2, points: 10, kind: 'improve', why: 'You taught Digby to keep crops that are muddy.', clue: 'Look at the wet mud, then change a tag there.' },
    { id: 'doctor.look', level: 3, points: 5, kind: 'notice', why: 'You looked closely and found what the marks were.', clue: 'Use the magnifying glass, then wipe or turn a leaf.' },
    { id: 'doctor.compare', level: 3, points: 5, kind: 'test', why: 'You compared a leaf with more than one cause.', clue: 'When Fern is not sure, look at more than one card.' },
    { id: 'doctor.revise', level: 3, points: 10, kind: 'improve', why: 'You changed your mind after seeing what happened.', clue: 'After three days, press “Change what you did”.' },
    { id: 'water.soil', level: 4, points: 5, kind: 'notice', why: 'You looked at the soil before you decided.', clue: 'Click a bed to push in the soil probe.' },
    { id: 'water.compare', level: 4, points: 5, kind: 'test', why: 'You compared what Drip guessed with what happened.', clue: 'After a day, click a bed that came out badly.' },
    { id: 'water.rain', level: 4, points: 10, kind: 'improve', why: 'You changed the plan when the weather changed.', clue: 'Look at the beds under the cloud, and change a flag.' },
    { id: 'harvest.why', level: 5, points: 5, kind: 'notice', why: 'You looked at why Pip threw a good apple away.', clue: 'Click an apple with a ring after the harvest.' },
    { id: 'harvest.test', level: 5, points: 5, kind: 'test', why: 'You tested an idea in the new season.', clue: 'Choose an idea, then run the harvest again.' },
    { id: 'harvest.update', level: 5, points: 10, kind: 'improve', why: 'You gave Pip what it needed for the new season.', clue: 'Look at the apples Pip got wrong, then choose again.' },
  ],
  card: {
    title: 'Thirsty Plants Have Warmer Leaves',
    text: 'A plant cools its leaves by letting a little water escape through tiny holes. When the plant is short of water, it closes the holes, and its leaves get a little warmer. This happens before the leaves droop, and a special camera can see it, so farmers can find thirsty plants early.',
    // a tomato plant in a raised bed, one leaf drawn warmer in colour than the others, and a small digital thermometer beside it; no words
    pic: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<rect width="400" height="300" fill="#bfe3f2"/><rect y="196" width="400" height="104" fill="#7fb24a"/>
<rect x="60" y="200" width="220" height="62" fill="#8a5a32"/><rect x="60" y="200" width="220" height="14" fill="#a8703f"/><rect x="72" y="214" width="196" height="40" fill="#5a3a22"/>
<rect x="166" y="92" width="10" height="122" fill="#3f7a2e"/>
<rect x="112" y="112" width="58" height="26" fill="#4f9a36"/><rect x="176" y="98" width="62" height="26" fill="#4f9a36"/>
<rect x="104" y="150" width="64" height="26" fill="#62ab3e"/><rect x="176" y="140" width="60" height="26" fill="#ef7a32"/><rect x="186" y="146" width="40" height="14" fill="#f6a43e"/>
<rect x="120" y="180" width="48" height="22" fill="#4f9a36"/><rect x="176" y="176" width="52" height="22" fill="#62ab3e"/>
<rect x="138" y="126" width="18" height="18" fill="#d8402c"/><rect x="196" y="120" width="16" height="16" fill="#d8402c"/><rect x="130" y="166" width="16" height="16" fill="#e0563a"/>
<rect x="300" y="110" width="44" height="120" fill="#e9edf2" stroke="#1f2a44" stroke-width="5"/><rect x="308" y="122" width="28" height="30" fill="#1d2530"/>
<rect x="312" y="128" width="20" height="5" fill="#ff9d3a"/><rect x="312" y="138" width="14" height="5" fill="#ff9d3a"/>
<rect x="314" y="164" width="16" height="52" fill="#fff" stroke="#1f2a44" stroke-width="3"/><rect x="317" y="180" width="10" height="34" fill="#ef7a32"/>
<rect x="290" y="226" width="64" height="10" fill="#1f2a44"/>
<rect x="240" y="150" width="56" height="4" fill="#1f2a44" opacity=".55"/>
</svg>` },
  words: {
    glassSays: 'Your discoveries', myDiscoveries: 'My discoveries', bookTitle: 'Your discovery book', closeBook: 'Close the book',
    cardNotFinished: 'This card turns over when you have played the last part of the game.',
    cardNeedsMore: 'Looking closely, and playing parts again from the map, can turn this card over.',
    cardNeedsBoth: 'Play the last part of the game and keep looking closely, and this card will turn over.',
    keepCard: 'Keep the card',
    closedCard: 'There is still a card lying face down in “My discoveries”. If you play parts again from the map and look closely, it can turn over.',
  },
};

// the writer's words for the shared instruction pages (SHARED-WORDS-BACKLOG.md items 11 to 14), passed to pages() and hold() as `words`
export const INSTRUCT_WORDS = { next: 'Next', back: 'Back', showMe: 'Show me', skip: 'Skip the instructions' };
