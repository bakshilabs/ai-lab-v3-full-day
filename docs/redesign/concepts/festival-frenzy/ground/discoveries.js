// The ledger of Festival Frenzy's fifteen discoveries (DIRECTION.md section 7, "The fifteen discoveries"), for the shared module in
// docs/redesign/concepts/discovery/. Three for each of the five middle levels, worth 5, 5 and 10, which add up to 100. The opening and the finale have none.
// The level numbers are those of the game's list of levels: 0 the opening, 1 Pick the Line-up, 2 For You Festival, 3 The Bubble, 4 Go Viral!,
// 5 Fake Out!, 6 the finale.
//
// The sentence on the slip (why) and the clue in the book (clue) of each event are written by the Sonnet writer (WORDS-NEEDED.md, W55 to W84), and
// the fact card's title is W40. Until those words arrive these fields are empty, and the shared module says so in the browser's console; nothing on
// the screen says "placeholder". The fact card's text is the finale brief's own text, word for word.
export const DISCOVERIES = {
  game: 'festival-frenzy',
  key: 'festival.discovery.v1',
  events: [
    { id: 'lineup.pattern', level: 1, points: 5, kind: 'notice', why: 'You looked at why Tip chose the line, and saw that the fullest jar decides it.', clue: 'Look closely at Tip’s jars, or at the line in the wings, while Tip is choosing.' },
    { id: 'lineup.fardoor', level: 1, points: 5, kind: 'test', why: 'You called in an act that Tip had not picked, to see it for yourself.', clue: 'Somebody is waiting behind the far door.' },
    { id: 'lineup.changed', level: 1, points: 10, kind: 'improve', why: 'You did something different, and the kinds of act in Tip’s line changed.', clue: 'The line follows the jars, so try teaching Tip in a different way.' },
    { id: 'routes.why', level: 2, points: 5, kind: 'notice', why: 'You looked at why Tip chose a stop on a route.', clue: 'Look closely at a stop on one of Tip’s route cards.' },
    { id: 'routes.compare', level: 2, points: 5, kind: 'test', why: 'You put two visitors’ jars side by side and saw how they differ.', clue: 'Each visitor’s wristband shows something. Try looking at more than one.' },
    { id: 'routes.learn', level: 2, points: 10, kind: 'improve', why: 'You showed a visitor something Tip would not have picked, and Tip learned from the walk.', clue: 'Tip can only learn about a place once somebody has been there.' },
    { id: 'bubble.outside', level: 3, points: 5, kind: 'notice', why: 'You looked at a place that Bo is never shown.', clue: 'Look at the pale places outside the bubble.' },
    { id: 'bubble.test', level: 3, points: 5, kind: 'test', why: 'You let something new into Bo’s hour and tested it.', clue: 'Open a window, turn the wheel and see what Bo’s hour is like.' },
    { id: 'bubble.widen', level: 3, points: 10, kind: 'improve', why: 'You found a bubble that gave Bo plenty of smiles and a new favourite.', clue: 'There is a setting that suits Bo better. Keep testing.' },
    { id: 'viral.why', level: 4, points: 5, kind: 'notice', why: 'You looked at why Tip put an act at the top of the Big Board.', clue: 'Look closely at a slat on the Big Board.' },
    { id: 'viral.megaphone', level: 4, points: 5, kind: 'test', why: 'You tested how loudly Tip shouts, and saw two different crowds.', clue: 'Hold one plan, change how loudly Tip shouts, then hold another.' },
    { id: 'viral.revise', level: 4, points: 10, kind: 'improve', why: 'You found a plan with nobody outside the ropes and somebody watching every act.', clue: 'There is a plan that is fair to the fans and to the other acts. Keep testing.' },
    { id: 'fake.cues', level: 5, points: 5, kind: 'notice', why: 'You found something odd in the clip when it played slowly.', clue: 'Play the clip slowly and look hard.' },
    { id: 'fake.sources', level: 5, points: 5, kind: 'test', why: 'You collected proof from two different sources.', clue: 'More than one person or place would know whether the show is real.' },
    { id: 'fake.notice', level: 5, points: 10, kind: 'improve', why: 'You posted a notice with proof from two sources that said the clip was not true.', clue: 'A notice works best with proof from more than one source.' },
  ],
  card: {
    title: 'Machines count how long you look',
    text: 'Real suggestion machines notice very small things. They can count how long you stop on a picture or a film, even if you never click it. A pause of a second or two is enough to tell them that something caught your eye. So what you look at teaches them, as well as what you choose.',
    // a hand above a small screen that shows a film, a tiny digital stopwatch reading two seconds, and one marble dropping into a jar (4 to 3)
    pic: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="400" height="300" fill="#dcecf2"/><rect y="228" width="400" height="72" fill="#6fae4a"/>
  <rect x="60" y="96" width="170" height="122" rx="10" fill="#2a2f3c"/><rect x="72" y="108" width="146" height="90" fill="#7b52c9"/><rect x="72" y="150" width="146" height="48" fill="#14a3a0"/>
  <path d="M132 134 L132 172 L164 153 Z" fill="#fbf6ec"/><rect x="84" y="186" width="70" height="6" fill="#fbf6ec" opacity="0.7"/>
  <rect x="122" y="30" width="44" height="58" rx="8" fill="#d9a679"/><rect x="112" y="60" width="18" height="34" rx="6" fill="#d9a679"/><rect x="122" y="84" width="44" height="22" fill="#3f78b5"/>
  <rect x="246" y="48" width="74" height="40" rx="6" fill="#121826"/><text x="283" y="76" font-family="ui-monospace, Menlo, monospace" font-size="20" font-weight="700" fill="#7ff0e0" text-anchor="middle">00:02</text><rect x="276" y="38" width="14" height="10" fill="#121826"/>
  <rect x="300" y="130" width="40" height="92" rx="6" fill="#dff4f4" stroke="#9fc8cc" stroke-width="3"/><circle cx="320" cy="206" r="9" fill="#f0705a"/><circle cx="320" cy="188" r="9" fill="#f0705a"/><circle cx="320" cy="112" r="9" fill="#f0705a"/>
  <path d="M320 96 L320 84" stroke="#f0705a" stroke-width="3" stroke-dasharray="3 4"/>
</svg>`,
  },
  // the shared module's sentences: this game's writer's file has none, so these are the writer's sentences for the same module in Robot Farm's ledger,
  // as Rocket Base's ledger also uses them
  words: {
    glassSays: 'Your discoveries', myDiscoveries: 'My discoveries', bookTitle: 'Your discovery book', closeBook: 'Close the book',
    cardNotFinished: 'This card turns over when you have played the last part of the game.',
    cardNeedsMore: 'Looking closely, and playing parts again from the map, can turn this card over.',
    cardNeedsBoth: 'Play the last part of the game and keep looking closely, and this card will turn over.',
    keepCard: 'Keep the card',
    closedCard: 'There is still a card lying face down in “My discoveries”. If you play parts again from the map and look closely, it can turn over.',
  },
};
