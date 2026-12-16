// Rocket Base: the ledger of Florence's discovery glass, for the shared module docs/redesign/concepts/discovery/ (not changed here).
// Fifteen events, three for each of the five mini-game levels, in the pattern 5 (notice), 5 (test), 10 (improve): 100 in all.
// `level` is the index in LEVELS of base/layout.js (1 Engine Fire ... 5 T-Minus 60); the opening and the closing have none.
// NOT FINISHED: what each event is awarded for, its `why` and its `clue` come from DIRECTION.md section 9 and the writer's words
// (W103 to W117), which this builder could not read again (see HANDOVER.md). Each level's builder fills in `for` from its brief, and the
// writer's sentences go into `why` and `clue`. The ids may be renamed to match the direction until the game is released, never after.
// base/discoveries-check.mjs reports what is still missing.
const ev = (level, word, kind) => ({ id: `${word}.${kind}`, level, points: kind === 'improve' ? 10 : 5, kind, for: '', why: '', clue: '' });
const LEVEL_WORDS = [];
// T-Minus 60, filled in by its level's builder from its brief ("Discoveries"), DIRECTION.md section 9 and the writer's W44 and W115 to W117
const COUNT = [
  { id: 'count.review', level: 5, points: 5, kind: 'notice', for: 'the child has asked all five stations and has opened at least one card on the Evidence Wall to read it',
    why: 'You went back to what the tests found.', clue: 'The Evidence Wall on the left can be read on launch morning.' },
  { id: 'count.compare', level: 5, points: 5, kind: 'test', for: 'at the warning, the child has looked at both Tick’s checklist and the balloon panel, at the moment the second of the two is forward',
    why: 'You compared what Tick checks with what the balloon measured.', clue: 'When the warning comes, look at more than one thing.' },
  { id: 'count.justify', level: 5, points: 10, kind: 'improve', for: 'the child has kept a decision with evidence pinned to it that covers it',
    why: 'You pinned evidence that measured the very thing your decision was about.', clue: 'Some of the evidence in the room measures the wind high up, and some of it does not.' },
];
// Abort Drill, filled in by its level's builder from its brief ("Discoveries") and the writer's W28 and W112 to W114 (ids as the brief names them)
const ABORT = [
  { id: 'abort.triggers', level: 4, points: 5, kind: 'notice', for: 'the child has clicked the third of the three trouble lamps and its card is open',
    why: 'You found out what each trouble means.', clue: 'The three lamps on the left of the board can be clicked.' },
  { id: 'abort.timing', level: 4, points: 5, kind: 'test', for: 'the child has run the same trouble at both moments and the second result is on the board',
    why: 'You ran the same trouble before the engines started and after lift-off, and saw that it needed a different plan.', clue: 'Try running one trouble at both of its moments.' },
  { id: 'abort.safest', level: 4, points: 10, kind: 'improve', for: 'a full drill has ended with 6 of 6 safe, after the child moved at least one plug because of what a drill showed',
    why: 'You changed the plan after the drill showed you something, and now every drill ends safely.', clue: 'A drill that stopped shows you which plug to move.' },
];
// Navigation Malfunction, filled in by its level's builder from its brief ("Discoveries") and the writer's W109 to W111 (ids as the brief names them)
const NAV = [
  { id: 'nav.sources', level: 3, points: 5, kind: 'notice', for: 'in one freeze, the third dot has gone up on "Where are we?"',
    why: 'You asked all three sources, not just one.', clue: 'When the simulator freezes, there are three instruments you can ask.' },
  { id: 'nav.compare', level: 3, points: 5, kind: 'test', for: 'the child has seen one freeze in which one dot stood apart and one in which all three agreed, at the moment the second is on the screen',
    why: 'You found that sensors can agree and Compass can still be wrong.', clue: 'Throw a different kind of trouble, and put the dots up again.' },
  { id: 'nav.diagnose', level: 3, points: 10, kind: 'improve', for: 'the child pointed at a culprit and the flight after it reached ring 12',
    why: 'You changed one thing, flew again, and the flight proved it.', clue: 'A flight after one change shows you whether that change was the cause.' },
];
// Shake Test, filled in by its level's builder from its brief ("Discoveries") and the writer's W106 to W108 (ids as the brief names them)
const SHAKE = [
  { id: 'shake.inspect', level: 2, points: 5, kind: 'notice', for: 'after a shake of the child’s own, the child has read the paint line of a third part',
    why: 'You looked at the evidence on the rocket itself.', clue: 'After a shake, look at the paint lines of several parts.' },
  { id: 'shake.compare', level: 2, points: 5, kind: 'test', for: 'the child has opened a part whose history shows two different results from two different shakes',
    why: 'You found that the kind of shake changes the answer.', clue: 'Look at the same part after two different shakes.' },
  { id: 'shake.improve', level: 2, points: 10, kind: 'improve', for: 'a part that came loose in one of the child’s shakes was braced and then held in a later shake; or the child measured a part that moved a little and then did what Priya’s answer supported; or the first long launch shake ended with 8 of 8 held',
    why: 'You used what the test showed to decide where a brace should go.', clue: 'What a shake or Priya’s gauge showed can help you decide where a brace goes.' },
];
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
  events: [...ENGINE, ...SHAKE, ...NAV, ...ABORT, ...COUNT, ...LEVEL_WORDS.flatMap(([level, word]) => ['notice', 'test', 'improve'].map((kind) => ev(level, word, kind)))],
  // the fact card, finished by the builder of the closing (15 Dec 2026): title W70, the 52 words of the closing's brief, and the picture of DIRECTION.md
  // section 9: below, a rocket on a pad beside a flag hanging limp in sunshine; above, far up, long streaks of cloud racing sideways with arrows through them
  card: {
    title: 'High winds above the launch pad',
    text: 'A launch can be called off on a perfectly calm, sunny day. High above the ground, rivers of fast wind can blow harder than a storm at the surface. Launch teams send up balloons to measure them. If the wind up there is too strong for the rocket, everybody waits, however good the weather looks.',
    pic: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<rect width="400" height="300" fill="#a9d4f0"/><rect width="400" height="120" fill="#3f6fb8"/><rect y="104" width="400" height="30" fill="#6e9fd6"/>
<g fill="#f4f7fb"><rect x="-10" y="26" width="190" height="12" rx="6"/><rect x="150" y="52" width="230" height="12" rx="6"/><rect x="40" y="80" width="170" height="10" rx="5"/><rect x="250" y="16" width="140" height="9" rx="4.5"/></g>
<g fill="none" stroke="#1f2a44" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M30 46 H150 M134 36 L150 46 L134 56"/><path d="M200 72 H340 M324 62 L340 72 L324 82"/><path d="M90 98 H200 M184 88 L200 98 L184 108"/></g>
<g fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M30 46 H150 M134 36 L150 46 L134 56"/><path d="M200 72 H340 M324 62 L340 72 L324 82"/><path d="M90 98 H200 M184 88 L200 98 L184 108"/></g>
<circle cx="350" cy="168" r="22" fill="#ffd66b"/><circle cx="350" cy="168" r="34" fill="#ffd66b" opacity=".25"/>
<rect y="246" width="400" height="54" fill="#7fb24a"/><rect x="96" y="236" width="140" height="18" fill="#b8bcc4" stroke="#1f2a44" stroke-width="4"/>
<rect x="150" y="150" width="32" height="86" fill="#f4f4f2" stroke="#1f2a44" stroke-width="4"/><path d="M150 150 L166 118 L182 150 Z" fill="#e2572c" stroke="#1f2a44" stroke-width="4" stroke-linejoin="round"/>
<rect x="150" y="176" width="32" height="10" fill="#1f9a96"/><path d="M150 214 L136 236 H150 Z M182 214 L196 236 H182 Z" fill="#1f9a96" stroke="#1f2a44" stroke-width="4" stroke-linejoin="round"/>
<rect x="196" y="140" width="10" height="96" fill="#e2572c" stroke="#1f2a44" stroke-width="3"/><rect x="196" y="160" width="10" height="10" fill="#f4f4f2"/><rect x="196" y="190" width="10" height="10" fill="#f4f4f2"/>
<rect x="288" y="162" width="6" height="88" fill="#d8dde6" stroke="#1f2a44" stroke-width="3"/><path d="M294 166 H306 V206 H294 Z" fill="#e2572c" stroke="#1f2a44" stroke-width="3" stroke-linejoin="round"/>
</svg>` },
  // the shared module's sentences: Rocket Base's writer's file has none, so these are the writer's sentences for the same module in Robot Farm's ledger
  // (game/NEW-WORDS.md, "The closing (level 6)")
  words: {
    glassSays: 'Your discoveries', myDiscoveries: 'My discoveries', bookTitle: 'Your discovery book', closeBook: 'Close the book',
    cardNotFinished: 'This card turns over when you have played the last part of the game.',
    cardNeedsMore: 'Looking closely, and playing parts again from the map, can turn this card over.',
    cardNeedsBoth: 'Play the last part of the game and keep looking closely, and this card will turn over.',
    keepCard: 'Keep the card',
    closedCard: 'There is still a card lying face down in “My discoveries”. If you play parts again from the map and look closely, it can turn over.',
  },
};
