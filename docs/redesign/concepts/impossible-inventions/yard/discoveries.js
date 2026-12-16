// The discovery ledger of Impossible Inventions (DIRECTION.md section 9; the shared module is ../../discovery/, used unchanged). Data only.
// Fifteen discoveries, three in each of the five mini-games (5 for noticing, 5 for testing, 10 for improving), which add up to 100 in code.
// `level` is the number of the level: 1 Crazy Brief, 2 Idea Storm, 3 Frankenstein Builder, 4 Crash Test, 5 Inventor Showdown. The opening (0) and
// the closing (6) have none. The ids never change.
// The `why` and `clue` sentences and the card's title are written by the writer (WORDS-NEEDED.md, items 46 to 76) and are not written yet: they are
// empty here and listed in ../game/NEW-WORDS.md. The card's text is the closing brief's own. The module's own words are the shared final words of
// docs/redesign/SHARED-WORDS-BACKLOG.md, part 1, as every game passes them.
const NOTE = `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect width="400" height="300" fill="#f2e6cc"/><rect y="226" width="400" height="74" fill="#c9a274"/><rect y="226" width="400" height="8" fill="#8a6a48"/>
  <rect x="70" y="120" width="260" height="110" fill="#26355e"/><rect x="78" y="128" width="244" height="98" fill="#fbf8f0"/><rect x="198" y="124" width="4" height="106" fill="#1d2747"/>
  <g fill="#c9c0ae"><rect x="96" y="148" width="88" height="6"/><rect x="96" y="164" width="80" height="6"/><rect x="96" y="180" width="88" height="6"/><rect x="96" y="196" width="60" height="6"/>
  <rect x="216" y="148" width="88" height="6"/><rect x="216" y="164" width="84" height="6"/><rect x="216" y="180" width="70" height="6"/></g>
  <rect x="226" y="58" width="78" height="78" fill="#f6b3a3" transform="rotate(-14 265 97)"/><rect x="226" y="58" width="78" height="14" fill="#e99a88" transform="rotate(-14 265 97)"/>
  <rect x="238" y="98" width="46" height="18" fill="#e99a88" transform="rotate(-14 265 97)"/>
  <rect x="112" y="40" width="26" height="26" fill="#ef6a55"/><rect x="146" y="28" width="18" height="18" fill="#1f8f8a"/><rect x="330" y="40" width="14" height="14" fill="#c0703f"/>
</svg>`;
const E = (id, level, points, kind) => ({ id, level, points, kind, why: '', clue: '' });
export const DISCOVERIES = {
  game: 'impossible-inventions',
  key: 'inventions.discovery.v1',
  events: [
    // Crazy Brief: the writer's words, WORDS-WRITTEN.md items 47 to 52 (filled in by the builder of Crazy Brief, 14 December 2026)
    { ...E('brief.need', 1, 5, 'notice'), why: 'You looked closely at Pickle and worked out who needs help and what he needs.', clue: 'Look closely at who is stuck at the foot of the stairs before you set the reels.' },
    { ...E('brief.compare', 1, 5, 'test'), why: 'You changed the rules, pulled the lever again and saw Popper’s idea change.', clue: 'Pull the lever with one set of rules, and again with another. Then look at the two ideas side by side.' },
    { ...E('brief.solvable', 1, 10, 'improve'), why: 'You wrote a brief whose rules came from what Pickle and his neighbours need.', clue: 'Some rules are only other people’s wishes. Look at the things with rings before you choose your rules.' },
    // Idea Storm and Frankenstein Builder: the writer's words, WORDS-WRITTEN.md "Proud test, round 1", Part 3 item A (items 53 to 64), copied word for word
    { ...E('storm.assume', 2, 5, 'notice'), why: 'You read Popper’s small print and found the guesses behind his ideas.', clue: 'Every idea has a flap on its ticket. Lift the flaps on more of Popper’s ideas.' },
    { ...E('storm.combine', 2, 5, 'test'), why: 'You kept parts from more than one of Popper’s ideas.', clue: 'Before the rail is full, look at the parts of more than one idea.' },
    { ...E('storm.reject', 2, 10, 'improve'), why: 'You found the rule that an idea breaks, and then you threw that idea out.', clue: 'Point to the part that breaks a rule on your brief, and then throw the idea out.' },
    { ...E('build.inspect', 3, 5, 'notice'), why: 'You looked at how two parts get on with one another.', clue: 'Look for the small round tags that appear where parts join.' },
    { ...E('build.test', 3, 5, 'test'), why: 'You tried your invention on the chalkboard before anything real was built.', clue: 'Put a way up and a seat on the stand. Then pull the cord by the chalkboard.' },
    { ...E('build.revise', 3, 10, 'improve'), why: 'You built an invention with nothing in its way on the chalkboard, by choosing which parts to keep and which to change.', clue: 'Find the chalk line with a cross. Change the part that line is about, and then pull the cord again.' },
    // Crash Test: the writer's words, WORDS-WRITTEN.md items 65 to 70 (filled in by the builder of Crash Test, 15 December 2026)
    { ...E('crash.inspect', 4, 5, 'notice'), why: 'You watched a failure again slowly and found the part that failed.', clue: 'Watch a failed test again slowly, and look for the moment the trouble starts.' },
    { ...E('crash.test', 4, 5, 'test'), why: 'You tested your invention in four different ways.', clue: 'There are four controls on the desk, and each one tries something different.' },
    { ...E('crash.improve', 4, 10, 'improve'), why: 'You changed one part after a failure, and then the same test passed.', clue: 'After a failed test, change one part and run that test again.' },
    { ...E('show.brief', 5, 5, 'notice'), why: 'You set a request beside your brief before you decided.', clue: 'Each request card has a button that sets the request beside your brief.' },
    { ...E('show.alt', 5, 5, 'test'), why: 'You tried a request on the real tower and saw what happened.', clue: 'You can try a request on the tower before you decide.' },
    { ...E('show.defend', 5, 10, 'improve'), why: 'You kept an invention that does what its brief says, and you answered each request you turned down with a rule or a photograph.', clue: 'Tie every request you turned down to the rule or the photograph that truly answers it.' },
  ],
  card: {
    // the title and the words as written (WORDS-WRITTEN.md item 46; filled in by the builder of The Prize-Giving, 15 December 2026)
    title: 'The glue that failed',
    text: 'A scientist once tried to make a very strong glue. It came out weak. It stuck, but it peeled off again easily. That looked like a failure. Years later, someone used it to make paper bookmarks that stayed in place and came off cleanly. The failed glue became the sticky note.',
    pic: NOTE,
  },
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
export default DISCOVERIES;
