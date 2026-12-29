// Rocket Base: the ledger of Florence's discovery glass, for the shared module docs/redesign/concepts/discovery/ (not changed here).
// Fifteen discoveries, three for each of the five mini-game levels, in the pattern 5 (notice), 5 (test), 10 (improve): 100 in all (game/PART-2-PLAN.md section 3).
// `level` is the index in LEVELS of base/layout.js (1 Engine Fire ... 5 T-Minus 60); the opening and the closing have none. `for` says what each one is
// awarded for, and `why` is the writer's sentence that the child reads. An id never changes. base/discoveries-check.mjs proves the sums.
// T-Minus 60, filled in by its level's builder from its brief ("Discoveries"), DIRECTION.md section 9 and the writer's W44 and W115 to W117
const HATCH_MARK = 'rocketbase.compare.hatch'; let hatchMark = false;
export function markCompare(hatch) { hatchMark = !!hatch; try { if (hatch) localStorage.setItem(HATCH_MARK, '1'); else localStorage.removeItem(HATCH_MARK); } catch (e) { /* the device keeps nothing */ } }
function comparedHatch() { try { return localStorage.getItem(HATCH_MARK) === '1'; } catch (e) { return hatchMark; } }
const COUNT = [
  { id: 'count.review', level: 5, points: 5, kind: 'notice', for: 'the child has asked all five stations and has opened at least one card on the Evidence Wall to read it',
    why: 'You went back to what the tests found.' },
  { id: 'count.compare', level: 5, points: 5, kind: 'test', for: 'at the warning, the child has looked at both Tick’s checklist and the balloon panel, at the moment the second of the two is forward; on a run with the hatch warning, at both Tick’s checklist and one of the three things that show the hatch',
    // the sentence follows the warning it was earned on: levels/5-t-minus-60/level.js sets the mark just before the award
    get why() { return comparedHatch() ? 'You compared what Tick checks with another way of seeing the hatch.' : 'You compared what Tick checks with what the balloon measured.'; } },
  { id: 'count.justify', level: 5, points: 10, kind: 'improve', for: 'the child has kept a decision with evidence pinned to it that covers it',
    why: 'You pinned evidence that measured the very thing your decision was about.' },
];
// Abort Drill, filled in by its level's builder from its brief ("Discoveries") and the writer's W28 and W112 to W114 (ids as the brief names them)
const ABORT = [
  { id: 'abort.triggers', level: 4, points: 5, kind: 'notice', for: 'the child has clicked the third of the three trouble lamps and its card is open',
    why: 'You found out what each trouble means.' },
  { id: 'abort.timing', level: 4, points: 5, kind: 'test', for: 'in the live drill, one alarm has one result answered by the child’s hand and one answered by the board when the clock ran out, at the moment the second is shown',
    why: 'You answered an alarm yourself, and let your board answer that alarm too.' },
  { id: 'abort.safest', level: 4, points: 10, kind: 'improve', for: 'a full drill has ended with 6 of 6 safe, after the child moved at least one plug because of what a drill showed',
    why: 'You changed the plan after the drill showed you something, and now every drill ends safely.' },
];
// Navigation Malfunction, filled in by its level's builder from its brief ("Discoveries") and the writer's W109 to W111 (ids as the brief names them)
const NAV = [
  { id: 'nav.sources', level: 3, points: 5, kind: 'notice', for: 'in one freeze, the third dot has gone up on "Where are we?"',
    why: 'You asked all three sources, not just one.' },
  { id: 'nav.compare', level: 3, points: 5, kind: 'test', for: 'the child has seen one freeze in which one dot stood apart and one in which all three agreed, at the moment the second is on the screen',
    why: 'You found that sensors can agree and Compass can still be wrong.' },
  { id: 'nav.diagnose', level: 3, points: 10, kind: 'improve', for: 'the child pointed at a culprit and the flight after it reached ring 12',
    why: 'You changed one thing, flew again, and the flight proved it.' },
];
// Shake Test, filled in by its level's builder from its brief ("Discoveries") and the writer's W106 to W108 (ids as the brief names them)
const SHAKE = [
  { id: 'shake.inspect', level: 2, points: 5, kind: 'notice', for: 'after a shake of the child’s own, the child has read the paint line of a third part',
    why: 'You looked at the evidence on the rocket itself.' },
  { id: 'shake.compare', level: 2, points: 5, kind: 'test', for: 'the child has asked Priya to measure a second, different part that moved a little, and her answer for it is on the screen',
    why: 'You had two parts measured, and compared each one with its own limit.' },
  { id: 'shake.improve', level: 2, points: 10, kind: 'improve', for: 'a part that came loose in one of the child’s shakes was braced and then held in a later shake, or the child measured a part that moved a little and then did what Priya’s answer supported',
    why: 'You used what the test showed to decide where a brace should go.' },
];
// Engine Fire, filled in by its level's builder from DIRECTION.md section 9, the brief and the writer's W103 to W105 (ids as the direction names them)
const ENGINE = [
  { id: 'engine.inspect', level: 1, points: 5, kind: 'notice', for: 'at a warning, the child clicked a gauge and its pair stands side by side',
    why: 'You compared two sensors that measure the same thing.' },
  { id: 'engine.test', level: 1, points: 5, kind: 'test', for: 'at a warning and before choosing an action, the child tapped a wire in the junction box or asked Gus, and what it showed is on the screen',
    why: 'You tested where the reading came from.' },
  { id: 'engine.safe', level: 1, points: 10, kind: 'improve', for: 'at a warning the child eased back to Low, looked at two or more things and chose the action the evidence supported, at the moment its result shows',
    why: 'You eased back, looked, and then decided.' },
];
export const DISCOVERIES = {
  game: 'rocket-base',
  key: 'rocketbase.discovery.v1',
  events: [...ENGINE, ...SHAKE, ...NAV, ...ABORT, ...COUNT],
  // the shared module's sentences: Rocket Base's writer's file has none, so these are the writer's sentences for the same module in Robot Farm's ledger
  // (game/NEW-WORDS.md, "The closing (level 6)")
  words: {
    glassSays: 'Your discoveries', myDiscoveries: 'My discoveries', bookTitle: 'Your discovery book', closeBook: 'Close the book',
  },
};
