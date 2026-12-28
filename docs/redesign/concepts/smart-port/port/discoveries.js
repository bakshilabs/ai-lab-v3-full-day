// discoveries.js: Smart Port's ledger for the shared discovery module (docs/redesign/concepts/discovery/; DIRECTION.md section 8).
// It is data only. Fifteen events, three for each of the five mini-games, in the order of the levels: the noticing and the testing event carry 5
// and the improving event carries 10, so the fifteen add up to 100. The counting is never shown to the child. The opening and the closing award nothing.
// The level numbers are the indexes of the joined game's LEVELS list: 0 the opening, 1 Agent Jobs, 2 Container Sort, 3 Crane Scheduler,
// 4 Hand-off Debugger, 5 Port Rush, 6 the closing.
// Every `why` is the sentence of the slip and of the book. Those of jobs.inspect, cranes.bottleneck and rush.inspect are the writer's of
// game/PART-2-WORDS-WRITTEN.md (27 Dec 2026). The clues and the old fact card are gone: the fact is on the back of the postcard (game/rewards-data.js).
export const DISCOVERIES = {
  game: 'smart-port',
  key: 'smartport.discovery.v1',
  events: [
    // Agent Jobs
    { id: 'jobs.inspect', level: 1, points: 5, kind: 'notice', why: 'You found out what each agent, and Marla, can see and do.' },
    { id: 'jobs.compare', level: 1, points: 5, kind: 'test', why: 'You tried two teams and saw which one moved more boxes.' },
    { id: 'jobs.boundary', level: 1, points: 10, kind: 'improve', why: 'You gave the one decision no machine could take to a person.' },
    // Container Sort
    { id: 'sort.inspect', level: 2, points: 5, kind: 'notice', why: 'You looked at the box itself, and not only at its paper.' },
    { id: 'sort.test', level: 2, points: 5, kind: 'test', why: 'You checked the slip against where it came from.' },
    { id: 'sort.correct', level: 2, points: 10, kind: 'improve', why: 'You put the slip right, and the agents further on did the right thing with it.' },
    // Crane Scheduler
    { id: 'cranes.inspect', level: 3, points: 5, kind: 'notice', why: 'You found the three things that are true for every agent.' },
    { id: 'cranes.compare', level: 3, points: 5, kind: 'test', why: 'You planned the six hours two ways and can see what changed.' },
    { id: 'cranes.bottleneck', level: 3, points: 10, kind: 'improve', why: 'You saw what the tide needed, and planned so every ship left on time.' },
    // Hand-off Debugger
    { id: 'handoff.trace', level: 4, points: 5, kind: 'notice', why: 'You followed the message all the way back to the ship.' },
    { id: 'handoff.test', level: 4, points: 5, kind: 'test', why: 'You tested one hand-off by itself and saw what the message left out.' },
    { id: 'handoff.repair', level: 4, points: 10, kind: 'improve', why: 'You changed the message, not the agents, and three boxes went through the fog to the right place.' },
    // Port Rush
    { id: 'rush.inspect', level: 5, points: 5, kind: 'notice', why: 'You looked at what two different agents were told during the shift.' },
    { id: 'rush.compare', level: 5, points: 5, kind: 'test', why: 'You ran the evening two ways and saw what each way cost.' },
    { id: 'rush.coordinate', level: 5, points: 10, kind: 'improve', why: 'You ran a shift in which the team did the work and the decisions that mattered came to a person.' },
  ],
  // the book's own words (PROUD-PLAN item 4): the block the writer wrote for Festival Frenzy's ledger, reused exactly as written
  words: {
    glassSays: 'Your discoveries', myDiscoveries: 'My discoveries', bookTitle: 'Your discovery book', closeBook: 'Close the book',
  },
};

// the shared instruction pages' own words, passed to pages() and hold() as `words`; these are the working words of the briefs
export const INSTRUCT_WORDS = { next: 'Next', back: 'Back', showMe: 'Show me', skip: 'Skip the instructions' };
