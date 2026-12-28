// The ledger of Festival Frenzy's fifteen discoveries (DIRECTION.md section 7, "The fifteen discoveries"), for the shared module in
// docs/redesign/concepts/discovery/. Three for each of the five middle levels, worth 5, 5 and 10, which add up to 100. The opening and the finale have none.
// The level numbers are those of the game's list of levels: 0 the opening, 1 Pick the Line-up, 2 For You Festival, 3 The Bubble, 4 Go Viral!,
// 5 Fake Out!, 6 the finale.
//
// The sentence on the slip and in the book (why) of each event is the Sonnet writer's (../WORDS-WRITTEN.md, W55 to W84). The fact stands on the back of
// the postcard (../game/rewards-data.js).
export const DISCOVERIES = {
  game: 'festival-frenzy',
  key: 'festival.discovery.v1',
  events: [
    { id: 'lineup.pattern', level: 1, points: 5, kind: 'notice', why: 'You looked at why Tip chose the line, and saw that the fullest jar decides it.' },
    { id: 'lineup.fardoor', level: 1, points: 5, kind: 'test', why: 'You called in an act that Tip had not picked, to see it for yourself.' },
    { id: 'lineup.changed', level: 1, points: 10, kind: 'improve', why: 'You did something different, and the kinds of act in Tip’s line changed.' },
    { id: 'routes.why', level: 2, points: 5, kind: 'notice', why: 'You looked at why Tip chose a stop on a route.' },
    { id: 'routes.compare', level: 2, points: 5, kind: 'test', why: 'You put two visitors’ jars side by side and saw how they differ.' },
    { id: 'routes.learn', level: 2, points: 10, kind: 'improve', why: 'You showed a visitor something Tip would not have picked, and Tip learned from the walk.' },
    { id: 'bubble.outside', level: 3, points: 5, kind: 'notice', why: 'You looked at a place that Bo is never shown.' },
    { id: 'bubble.test', level: 3, points: 5, kind: 'test', why: 'You let something new into Bo’s hour and tested it.' },
    { id: 'bubble.widen', level: 3, points: 10, kind: 'improve', why: 'You found a bubble that gave Bo plenty of smiles and a new favourite.' },
    { id: 'viral.why', level: 4, points: 5, kind: 'notice', why: 'You looked at why Tip put an act at the top of the Big Board.' },
    { id: 'viral.megaphone', level: 4, points: 5, kind: 'test', why: 'You tested how loudly Tip shouts, and saw two different crowds.' },
    { id: 'viral.revise', level: 4, points: 10, kind: 'improve', why: 'You found a plan with nobody outside the ropes and somebody watching every act.' },
    { id: 'fake.cues', level: 5, points: 5, kind: 'notice', why: 'You found something odd in the clip when it played slowly.' },
    { id: 'fake.sources', level: 5, points: 5, kind: 'test', why: 'You collected proof from two different sources.' },
    { id: 'fake.notice', level: 5, points: 10, kind: 'improve', why: 'You posted a notice with proof from two sources that said the clip was not true.' },
  ],
  // the shared module's sentences: this game's writer's file has none, so these are the writer's sentences for the same module in Robot Farm's ledger,
  // as Rocket Base's ledger also uses them
  words: {
    glassSays: 'Your discoveries', myDiscoveries: 'My discoveries', bookTitle: 'Your discovery book', closeBook: 'Close the book',
  },
};
