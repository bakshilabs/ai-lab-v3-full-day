// Wildlife Detective: the discovery ledger (PART-2-PLAN.md section 3). Five mini-games carry 20 each, in three findings of 5, 5 and 10; the opening, The Rescue
// Plan and The River at Dawn carry none. The `why` sentences are the writer's (WORDS-BACKLOG.md and, for the five new ids, PART-2-WORDS-WRITTEN.md), and
// `words` are the shared words of SHARED-WORDS-BACKLOG.md part 1. `level` is the index in LEVELS. The fact is on the postcard (game/rewards-data.js).
// Five older ids (cameras.guide, cameras.look, water.buoy, picture.low, picture.ring) may still stand in a child's stored ledger; they are not counted.
// `board.case` is given when the child presents a theory the board holds highest and at most one slip of the case report was sent back (stage 2).
const ev = (id, level, points, kind, why) => ({ id, level, points, kind, why });

export const DISCOVERIES = {
  game: 'wildlife-detective',
  key: 'wildlife.discovery.v1',
  events: [
    ev('cameras.clues', 1, 5, 'notice', 'You looked at two different parts of the animal in one photograph.'),
    ev('cameras.species', 1, 5, 'test', 'You checked a photograph and then looked at which other animals it could be.'),
    ev('cameras.repin', 1, 10, 'improve', 'You pinned a different answer from Spotter’s because of what you checked, and your answer was true.'),
    ev('ripple.signs', 2, 5, 'notice', 'You looked closely at the signs on the water and the bank, and they showed where Ripple went tonight.'),
    ev('ripple.compare', 2, 5, 'test', 'You looked at the Tracker’s guess and at the signs before you chose a way.'),
    ev('ripple.revise', 2, 10, 'improve', 'You trusted what you saw tonight more than the Tracker’s guess from earlier nights.'),
    ev('water.two', 3, 5, 'notice', 'You put one bottle of water on two testers, so one sample answered two questions.'),
    ev('water.compare', 3, 5, 'test', 'You tested Kingfisher Pool and a place above it, so you could compare the two readings.'),
    ev('water.habitat', 3, 10, 'improve', 'You tested the pool and the river above, then trusted the water over Buoy 3.'),
    ev('picture.layers', 4, 5, 'notice', 'You switched on two kinds of evidence together and saw where they lie over each other.'),
    ev('picture.agree', 4, 5, 'test', 'You found the place where all four kinds of evidence say the same thing.'),
    ev('picture.gap', 4, 10, 'improve', 'You went to look at the patch Spotter was least sure about, before drawing your ring.'),
    ev('board.weigh', 5, 5, 'notice', 'You gave each theory a fair hearing by pinning cards under more than one of them.'),
    ev('board.stamp', 5, 5, 'test', 'You answered a machine’s answer with a card that shows why it cannot be trusted.'),
    ev('board.case', 5, 10, 'improve', 'You sorted what was seen, what you worked out and what nobody knows yet.'),
  ],
  words: {
    glassSays: 'Your discoveries',
    myDiscoveries: 'My discoveries',
    bookTitle: 'Your discovery book',
    closeBook: 'Close the book',
  },
};
