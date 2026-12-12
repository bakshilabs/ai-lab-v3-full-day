// Wildlife Detective: the discovery ledger (BACKLOG-PLAN.md section 2, in the form of the shared plan's section 1.1). Five mini-games carry 20 each;
// the opening, The Rescue Plan and The River at Dawn carry none. The `why` and `clue` sentences are the writer's D1 to D30, the fact card's title
// and text D31 and D32 (WORDS-BACKLOG.md), and `words` are the shared words of SHARED-WORDS-BACKLOG.md part 1. `level` is the index in LEVELS.
const ev = (id, level, points, kind, why, clue) => ({ id, level, points, kind, why, clue });
// the fact card's picture: a sample bottle of river water with small pale shapes of an otter, a trout and a heron rising from it, in the block style
const PIC = `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<rect width="480" height="300" fill="#dff1f7"/><rect y="226" width="480" height="74" fill="#9fc98a"/><rect y="226" width="480" height="10" fill="#86b873"/>
<rect x="196" y="104" width="88" height="140" rx="10" fill="#e8f4f6" stroke="#5f7d86" stroke-width="5"/><rect x="202" y="150" width="76" height="88" rx="6" fill="#7fb7bf"/>
<rect x="202" y="150" width="76" height="12" fill="#9fcfd4"/><rect x="214" y="86" width="52" height="24" rx="4" fill="#3a4a5a"/><rect x="212" y="160" width="10" height="66" fill="#ffffff" opacity="0.5"/>
<g fill="#ffffff" opacity="0.78"><rect x="118" y="58" width="58" height="18" rx="6"/><rect x="104" y="52" width="20" height="18" rx="5"/><rect x="170" y="66" width="26" height="8" rx="3"/><rect x="128" y="74" width="8" height="10"/><rect x="156" y="74" width="8" height="10"/></g>
<g fill="#ffffff" opacity="0.72"><rect x="222" y="30" width="44" height="14" rx="5"/><rect x="262" y="32" width="12" height="10"/><rect x="214" y="28" width="10" height="18"/><rect x="240" y="24" width="10" height="6"/></g>
<g fill="#ffffff" opacity="0.78"><rect x="318" y="62" width="40" height="22" rx="7"/><rect x="350" y="34" width="8" height="34"/><rect x="352" y="28" width="18" height="10" rx="3"/><rect x="368" y="31" width="18" height="4"/><rect x="330" y="84" width="4" height="26"/><rect x="342" y="84" width="4" height="26"/></g>
<g fill="#16a3a3" opacity="0.5"><circle cx="232" cy="134" r="4"/><circle cx="250" cy="118" r="3"/><circle cx="244" cy="96" r="2.5"/><circle cx="196" cy="90" r="3"/><circle cx="292" cy="92" r="3"/></g></svg>`;

export const DISCOVERIES = {
  game: 'wildlife-detective',
  key: 'wildlife.discovery.v1',
  events: [
    ev('cameras.guide', 1, 5, 'notice', 'You rested the pointer on a marked part of the field guide and found the same part in the photograph.', 'Open a photograph and its field guide, then rest the pointer on the marked parts.'),
    ev('cameras.look', 1, 5, 'test', 'You went to a camera’s place at dawn to see for yourself what its photograph showed.', 'Check a photograph by going to the place where its camera stands.'),
    ev('cameras.repin', 1, 10, 'improve', 'You pinned a different answer from Spotter’s because of what you checked, and your answer was true.', 'Check a photograph first, and then decide again whether Spotter’s answer is right.'),
    ev('ripple.signs', 2, 5, 'notice', 'You looked closely at the signs on the water and the bank, and they showed where Ripple went tonight.', 'Look for ripples on the water and wet prints on the bank.'),
    ev('ripple.compare', 2, 5, 'test', 'You looked at the Tracker’s guess and at the signs before you chose a way.', 'Before you choose a way, look at both the Tracker’s guess and the signs.'),
    ev('ripple.revise', 2, 10, 'improve', 'You trusted what you saw tonight more than the Tracker’s guess from earlier nights.', 'When a guess does not match what you find, try a different way.'),
    ev('water.two', 3, 5, 'notice', 'You put one bottle of water on two testers, so one sample answered two questions.', 'Take one bottle to more than one tester before you fetch the next bottle.'),
    ev('water.compare', 3, 5, 'test', 'You tested Kingfisher Pool and a place above it, so you could compare the two readings.', 'A reading means more beside another one, so test more than one place.'),
    ev('water.buoy', 3, 10, 'improve', 'You settled what Buoy 3 said with a new kind of check, and not by asking the same buoy again.', 'When Buoy 3 and your samples disagree, look for a check that is new.'),
    ev('picture.layers', 4, 5, 'notice', 'You switched on two kinds of evidence together and saw where they lie over each other.', 'Switch on more than one kind of evidence, and look at where they meet.'),
    ev('picture.low', 4, 5, 'test', 'You flew down to look closely at one patch and checked Spotter’s name for it.', 'Fly down to a patch of ground to look at it from close by.'),
    ev('picture.ring', 4, 10, 'improve', 'You made a ring that held every kind of evidence without drawing it round everything.', 'Move and size the ring, and watch which of the four threads light up.'),
    ev('board.weigh', 5, 5, 'notice', 'You gave each theory a fair hearing by pinning cards under more than one of them.', 'Pin cards under more than one theory before you weigh the board.'),
    ev('board.stamp', 5, 5, 'test', 'You answered a machine’s answer with a card that shows why it cannot be trusted.', 'Stamp one machine’s answer, and then click a card that shows why.'),
    ev('board.case', 5, 10, 'improve', 'You pinned your case on the theory that your own board held highest.', 'Weigh your board and see which theory stands highest before you pin.'),
  ],
  card: {
    title: 'Clues in a bottle of water',
    text: 'Every animal that swims, drinks or wades in a river leaves tiny traces behind, such as bits of skin and hair. Scientists can take a bottle of river water and find these traces in it. They use the traces to tell which animals live in the river, even when nobody has seen them.',
    pic: PIC,
  },
  // the shared words (SHARED-WORDS-BACKLOG.md part 1, items 1 to 9)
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
