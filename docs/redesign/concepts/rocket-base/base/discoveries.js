// Rocket Base: the ledger of Florence's discovery glass, for the shared module docs/redesign/concepts/discovery/ (not changed here).
// Fifteen events, three for each of the five mini-game levels, in the pattern 5 (notice), 5 (test), 10 (improve): 100 in all.
// `level` is the index in LEVELS of base/layout.js (1 Engine Fire ... 5 T-Minus 60); the opening and the closing have none.
// NOT FINISHED: what each event is awarded for, its `why` and its `clue` come from DIRECTION.md section 9 and the writer's words
// (W103 to W117), which this builder could not read again (see HANDOVER.md). Each level's builder fills in `for` from its brief, and the
// writer's sentences go into `why` and `clue`. The ids may be renamed to match the direction until the game is released, never after.
// base/discoveries-check.mjs reports what is still missing.
const ev = (level, word, kind) => ({ id: `${word}.${kind}`, level, points: kind === 'improve' ? 10 : 5, kind, for: '', why: '', clue: '' });
const LEVEL_WORDS = [[1, 'engine'], [2, 'shake'], [3, 'nav'], [4, 'abort'], [5, 'count']];
export const DISCOVERIES = {
  game: 'rocket-base',
  key: 'rocketbase.discovery.v1',
  events: LEVEL_WORDS.flatMap(([level, word]) => ['notice', 'test', 'improve'].map((kind) => ev(level, word, kind))),
  card: { title: '', text: '', pic: '' },   // the fact card: title W70 and text from the writer; the picture is drawn when the words are known
};
