// The discovery ledger of Impossible Inventions (DIRECTION.md section 9; the shared module is ../../discovery/, used unchanged). Data only.
// Fifteen discoveries, three in each of the five mini-games (5 for noticing, 5 for testing, 10 for improving), which add up to 100 in code.
// `level` is the number of the level: 1 Crazy Brief, 2 Idea Storm, 3 Frankenstein Builder, 4 Crash Test, 5 Inventor Showdown. The opening (0) and
// the closing (6) have none. The ids never change.
// Every `why` is the writer's (WORDS-WRITTEN.md; build.revise and crash.test from ../game/PART-2-WORDS-WRITTEN.md, 27 December 2026). There is no card and no clue:
// the fact is on the back of the postcard (../../explorer/reveal.js). The module's own words are the shared final words of docs/redesign/SHARED-WORDS-BACKLOG.md, part 1.
const E = (id, level, points, kind) => ({ id, level, points, kind, why: '' });
export const DISCOVERIES = {
  game: 'impossible-inventions',
  key: 'inventions.discovery.v1',
  events: [
    // Crazy Brief: the writer's words, WORDS-WRITTEN.md items 47 to 52 (filled in by the builder of Crazy Brief, 14 December 2026)
    { ...E('brief.need', 1, 5, 'notice'), why: 'You looked closely at Pickle and worked out who needs help and what he needs.' },
    { ...E('brief.compare', 1, 5, 'test'), why: 'You changed the rules, pulled the lever again and saw Popper’s idea change.' },
    { ...E('brief.solvable', 1, 10, 'improve'), why: 'You wrote a brief whose rules came from what Pickle and his neighbours need.' },
    // Idea Storm and Frankenstein Builder: the writer's words, WORDS-WRITTEN.md "Proud test, round 1", Part 3 item A (items 53 to 64), copied word for word
    { ...E('storm.assume', 2, 5, 'notice'), why: 'You read Popper’s small print and found the guesses behind his ideas.' },
    { ...E('storm.combine', 2, 5, 'test'), why: 'You kept parts from more than one of Popper’s ideas.' },
    { ...E('storm.reject', 2, 10, 'improve'), why: 'You found the rule that an idea breaks, and then you threw that idea out.' },
    { ...E('build.inspect', 3, 5, 'notice'), why: 'You looked at how two parts get on with one another.' },
    { ...E('build.test', 3, 5, 'test'), why: 'You tried your invention on the chalkboard before anything real was built.' },
    { ...E('build.revise', 3, 10, 'improve'), why: 'You fixed a problem that the chalkboard or weight dial showed, by changing a part.' },
    // Crash Test: the writer's words, WORDS-WRITTEN.md items 65 to 70 (filled in by the builder of Crash Test, 15 December 2026)
    { ...E('crash.inspect', 4, 5, 'notice'), why: 'You watched a failure again slowly and found the part that failed.' },
    { ...E('crash.test', 4, 5, 'test'), why: 'You tested your invention in a second, different way.' },
    { ...E('crash.improve', 4, 10, 'improve'), why: 'You changed one part after a failure, and then the same test passed.' },
    { ...E('show.brief', 5, 5, 'notice'), why: 'You set a request beside your brief before you decided.' },
    { ...E('show.alt', 5, 5, 'test'), why: 'You tried a request on the real tower and saw what happened.' },
    { ...E('show.defend', 5, 10, 'improve'), why: 'You kept an invention that does what its brief says, and you answered each request you turned down with a rule or a photograph.' },
  ],
  words: {
    glassSays: 'Your discoveries',
    myDiscoveries: 'My discoveries',
    bookTitle: 'Your discovery book',
    closeBook: 'Close the book',
  },
};
export default DISCOVERIES;
