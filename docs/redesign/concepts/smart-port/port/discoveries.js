// discoveries.js: Smart Port's ledger for the shared discovery module (docs/redesign/concepts/discovery/; DIRECTION.md section 8).
// It is data only. Fifteen events, three for each of the five mini-games, in the order of the levels: the noticing and the testing event carry 5
// and the improving event carries 10, so the fifteen add up to 100. The counting is never shown to the child. The opening and the closing award nothing.
// The level numbers are the indexes of the joined game's LEVELS list: 0 the opening, 1 Agent Jobs, 2 Container Sort, 3 Crane Scheduler,
// 4 Hand-off Debugger, 5 Port Rush, 6 the closing.
// Every `why` is the working words of the level's brief. Where WORDS-NEEDED.md says a `why`, a `clue` or the card's title is still to be
// written (sentences 9 to 12, 14 to 20, 22 to 24, 27 to 30 and 32), the word is an empty string: the module warns about each one in the console,
// and the game is not offered for release while any word is empty (BUILDER-RULES.md section 10.4).
export const DISCOVERIES = {
  game: 'smart-port',
  key: 'smartport.discovery.v1',
  events: [
    // Agent Jobs
    { id: 'jobs.inspect', level: 1, points: 5, kind: 'notice', why: 'You found out what each agent can see, and that showed you which jobs fit.', clue: 'Each agent can show you what it can see.' },                                               // why: sentence 9; clue: sentence 10
    { id: 'jobs.compare', level: 1, points: 5, kind: 'test', why: 'You tried two teams and saw which one moved more boxes.', clue: 'You can try a second team and set it beside the first.' },   // clue: sentence 11
    { id: 'jobs.boundary', level: 1, points: 10, kind: 'improve', why: 'You gave the one decision no machine could take to a person.', clue: 'One of the nine jobs is about a box that nobody can read, so who could find out what is inside it?' },   // clue: sentence 12
    // Container Sort
    { id: 'sort.inspect', level: 2, points: 5, kind: 'notice', why: 'You looked at the box itself, and not only at its paper.', clue: 'A box has more sides than the one it shows you first.' },   // clue: sentence 14 (WORDS-WRITTEN.md; filled in by the builder of the joined game)
    { id: 'sort.test', level: 2, points: 5, kind: 'test', why: 'You checked the slip against where it came from.', clue: 'The ship keeps a list of its own, and you can ask it for that list.' },   // clue: sentence 15
    { id: 'sort.correct', level: 2, points: 10, kind: 'improve', why: 'You put the slip right, and the agents further on did the right thing with it.', clue: 'A slip can be changed with a stamp, and the lorries will show you whether the change was right.' },   // clue: sentence 16
    // Crane Scheduler
    { id: 'cranes.inspect', level: 3, points: 5, kind: 'notice', why: 'You found the three things that are true for every agent.', clue: 'Some things on the quay will tell you something when you click them.' },
    { id: 'cranes.compare', level: 3, points: 5, kind: 'test', why: 'You planned the six hours two ways and can see what changed.', clue: 'You can plan the six hours a second time and set the two plans one above the other.' },
    { id: 'cranes.bottleneck', level: 3, points: 10, kind: 'improve', why: 'You made one plan with which every ship sailed on time.', clue: 'The deep ship cannot wait for the tide, so how many cranes does it need in the first hours?' },
    // Hand-off Debugger
    { id: 'handoff.trace', level: 4, points: 5, kind: 'notice', why: 'You followed the message all the way back to the ship.', clue: 'The tube goes on past the cranes, and every agent along it keeps a canister.' },
    { id: 'handoff.test', level: 4, points: 5, kind: 'test', why: 'You tested one hand-off by itself and saw what the message left out.', clue: 'You can send a test box across one hand-off at a time.' },
    { id: 'handoff.repair', level: 4, points: 10, kind: 'improve', why: 'You changed the message, not the agents, and three boxes went through the fog to the right place.', clue: 'There are agents to change and messages to change, so which change gets three boxes through?' },
    // Port Rush
    { id: 'rush.inspect', level: 5, points: 5, kind: 'notice', why: 'You looked at what an agent was told before you judged what it did.', clue: 'Every canister in the rack can be opened.' },   // clue: sentence 28
    { id: 'rush.compare', level: 5, points: 5, kind: 'test', why: 'You ran the evening two ways and saw what each way cost.', clue: 'You can run the shift again with the switches set another way.' },   // clue: sentence 29
    { id: 'rush.coordinate', level: 5, points: 10, kind: 'improve', why: 'You ran a shift in which the team did the work and the decisions that mattered came to a person.', clue: 'The hospital needs the medicine by 19:15, so which things should the agents bring to a person?' },                                            // why: sentence 27; clue: sentence 30
  ],
  card: {
    title: 'The box that fits everywhere',   // sentence 32, from WORDS-WRITTEN.md (filled in by the closing's builder, 16 Dec 2026)
    text: 'A shipping container is a steel box made to the same size all over the world. Because every box is the same shape, a crane can lift it straight from a ship on to a train or a lorry, and nobody has to unpack it. One big ship can carry more than twenty thousand of them.',
    // one coral box in three places, on a ship, on a train and on a lorry, with an arrow from each to the next; block style, no words
    pic: `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<rect width="400" height="300" fill="#bfe1f2"/><rect y="182" width="400" height="118" fill="#9fc9a0"/><rect y="236" width="400" height="64" fill="#c9c3b4"/>
<rect x="0" y="150" width="128" height="50" fill="#2f78b8"/><rect x="0" y="176" width="128" height="24" fill="#1f5a8f"/>
<polygon points="8,150 118,150 128,182 0,182" fill="#2b6aa6"/><rect x="18" y="140" width="96" height="12" fill="#f4efe6"/><rect x="92" y="114" width="20" height="26" fill="#f4efe6"/><rect x="96" y="104" width="12" height="12" fill="#ef7a52"/>
<rect x="24" y="110" width="62" height="30" fill="#ef6f55" stroke="#1f2a44" stroke-width="4"/><rect x="28" y="114" width="6" height="22" fill="#d9573e"/><rect x="40" y="114" width="6" height="22" fill="#d9573e"/><rect x="52" y="114" width="6" height="22" fill="#d9573e"/><rect x="64" y="114" width="6" height="22" fill="#d9573e"/><rect x="76" y="114" width="6" height="22" fill="#d9573e"/>
<rect x="150" y="214" width="110" height="8" fill="#6b6f78"/><rect x="150" y="222" width="110" height="10" fill="#3a3f4a"/><circle cx="166" cy="236" r="8" fill="#2a2d33"/><circle cx="244" cy="236" r="8" fill="#2a2d33"/>
<rect x="168" y="182" width="62" height="30" fill="#ef6f55" stroke="#1f2a44" stroke-width="4"/><rect x="172" y="186" width="6" height="22" fill="#d9573e"/><rect x="184" y="186" width="6" height="22" fill="#d9573e"/><rect x="196" y="186" width="6" height="22" fill="#d9573e"/><rect x="208" y="186" width="6" height="22" fill="#d9573e"/><rect x="220" y="186" width="6" height="22" fill="#d9573e"/>
<rect x="290" y="216" width="80" height="10" fill="#3a3f4a"/><rect x="360" y="190" width="32" height="34" fill="#f4efe6" stroke="#1f2a44" stroke-width="4"/><rect x="368" y="196" width="18" height="12" fill="#9fd3ee"/><circle cx="306" cy="232" r="9" fill="#2a2d33"/><circle cx="374" cy="232" r="9" fill="#2a2d33"/>
<rect x="292" y="184" width="62" height="30" fill="#ef6f55" stroke="#1f2a44" stroke-width="4"/><rect x="296" y="188" width="6" height="22" fill="#d9573e"/><rect x="308" y="188" width="6" height="22" fill="#d9573e"/><rect x="320" y="188" width="6" height="22" fill="#d9573e"/><rect x="332" y="188" width="6" height="22" fill="#d9573e"/><rect x="344" y="188" width="6" height="22" fill="#d9573e"/>
<path d="M96 88 Q150 40 196 160" fill="none" stroke="#1f2a44" stroke-width="6"/><polygon points="186,152 206,166 202,142" fill="#1f2a44"/>
<path d="M230 150 Q272 110 312 164" fill="none" stroke="#1f2a44" stroke-width="6"/><polygon points="302,156 322,170 318,146" fill="#1f2a44"/>
<rect x="320" y="30" width="44" height="44" fill="#ffcfae"/>
</svg>` },
  // the book's own words (PROUD-PLAN item 4): the block the writer wrote for Festival Frenzy's ledger, reused exactly as written
  words: {
    glassSays: 'Your discoveries', myDiscoveries: 'My discoveries', bookTitle: 'Your discovery book', closeBook: 'Close the book',
    cardNotFinished: 'This card turns over when you have played the last part of the game.',
    cardNeedsMore: 'Looking closely, and playing parts again from the map, can turn this card over.',
    cardNeedsBoth: 'Play the last part of the game and keep looking closely, and this card will turn over.',
    keepCard: 'Keep the card',
    closedCard: 'There is still a card lying face down in “My discoveries”. If you play parts again from the map and look closely, it can turn over.',
  },
};

// the shared instruction pages' own words, passed to pages() and hold() as `words`; these are the working words of the briefs
export const INSTRUCT_WORDS = { next: 'Next', back: 'Back', showMe: 'Show me', skip: 'Skip the instructions' };
