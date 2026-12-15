// Rocket Base: the ledger of Florence's discovery glass, for the shared module docs/redesign/concepts/discovery/ (not changed here).
// Fifteen events, three for each of the five mini-game levels, in the pattern 5 (notice), 5 (test), 10 (improve): 100 in all.
// `level` is the index in LEVELS of base/layout.js (1 Engine Fire ... 5 T-Minus 60); the opening and the closing have none.
// NOT FINISHED: what each event is awarded for, its `why` and its `clue` come from DIRECTION.md section 9 and the writer's words
// (W103 to W117), which this builder could not read again (see HANDOVER.md). Each level's builder fills in `for` from its brief, and the
// writer's sentences go into `why` and `clue`. The ids may be renamed to match the direction until the game is released, never after.
// base/discoveries-check.mjs reports what is still missing.
const ev = (level, word, kind) => ({ id: `${word}.${kind}`, level, points: kind === 'improve' ? 10 : 5, kind, for: '', why: '', clue: '' });
const LEVEL_WORDS = [[2, 'shake'], [3, 'nav'], [4, 'abort'], [5, 'count']];
// Engine Fire, filled in by its level's builder from DIRECTION.md section 9, the brief and the writer's W103 to W105 (ids as the direction names them)
const ENGINE = [
  { id: 'engine.inspect', level: 1, points: 5, kind: 'notice', for: 'at a warning, the child clicked a gauge and its pair stands side by side',
    why: 'You compared two sensors that measure the same thing.', clue: 'When a warning comes, look at the two gauges of one pair.' },
  { id: 'engine.test', level: 1, points: 5, kind: 'test', for: 'at a warning and before choosing an action, the child tapped a wire in the junction box or asked Gus, and what it showed is on the screen',
    why: 'You tested where the reading came from.', clue: 'In the bunker there are other things you can try before you decide, besides the gauges.' },
  { id: 'engine.safe', level: 1, points: 10, kind: 'improve', for: 'at a warning the child eased back to Low, looked at two or more things and chose the action the evidence supported, at the moment its result shows',
    why: 'You eased back, looked, and then decided.', clue: 'The “Low” notch on the lever gives you time to look before you decide.' },
];
export const DISCOVERIES = {
  game: 'rocket-base',
  key: 'rocketbase.discovery.v1',
  events: [...ENGINE, ...LEVEL_WORDS.flatMap(([level, word]) => ['notice', 'test', 'improve'].map((kind) => ev(level, word, kind)))],
  card: { title: '', text: '', pic: '' },   // the fact card: title W70 and text from the writer; the picture is drawn when the words are known
};
