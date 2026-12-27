// discoveries.js: Sky Routes' ledger for the shared discovery module (docs/redesign/concepts/discovery/; game/PART-2-PLAN.md, section 3).
// It is data only. Fifteen events, three for each of the five mini-games, in the order of the levels. The noticing and the testing event carry 5 and
// the improving event carries 10, so the fifteen add up to 100. The counting is never shown to the child. The opening and the closing award nothing.
// The level numbers are the indexes of the joined game's LEVELS list: 1 Pilot Licence, 2 Landing Pads, 3 Sky Rules, 4 Make Way!, 5 Thirty in the Sky.
// Every `why` is the writer's sentence of game/PART-2-WORDS-WRITTEN.md (27 Dec 2026), whose id is D- and the event's id.
export const DISCOVERIES = {
  game: 'sky-routes',
  key: 'skyroutes.discovery.v1',
  events: [
    // Pilot Licence
    { id: 'pilot.route', level: 1, points: 5, kind: 'notice', why: 'You looked at what was on your route before you took off.' },
    { id: 'pilot.safer', level: 1, points: 5, kind: 'test', why: 'You slowed down or changed height when another drone came near.' },
    { id: 'pilot.adjust', level: 1, points: 10, kind: 'improve', why: 'You flew with more care, and less went wrong on that flight.' },
    // Landing Pads
    { id: 'pads.people', level: 2, points: 5, kind: 'notice', why: 'You asked two people what a landing pad near them would mean.' },
    { id: 'pads.compare', level: 2, points: 5, kind: 'test', why: 'You tried a pad in two places and compared the walks.' },
    { id: 'pads.needs', level: 2, points: 10, kind: 'improve', why: 'You chose places that were quiet and safe, not only the nearest.' },
    // Sky Rules
    { id: 'rules.look', level: 3, points: 5, kind: 'notice', why: 'You looked at a pin to see what a rule had let happen.' },
    { id: 'rules.test', level: 3, points: 5, kind: 'test', why: 'You tested the sky with a different set of rules.' },
    { id: 'rules.revise', level: 3, points: 10, kind: 'improve', why: 'You changed a rule after the test, and the next test went better.' },
    // Make Way!
    { id: 'way.check', level: 4, points: 5, kind: 'notice', why: 'You checked what two path widths would do before sending the drone.' },
    { id: 'way.compare', level: 4, points: 5, kind: 'test', why: 'You tried a different path and compared what happened.' },
    { id: 'way.byhand', level: 4, points: 10, kind: 'improve', why: 'You sent Taxi 7 down by hand when the rule could not reach it.' },
    // Thirty in the Sky
    { id: 'fleet.status', level: 5, points: 5, kind: 'notice', why: 'You looked closely at what happened to one craft in the fleet.' },
    { id: 'fleet.rule', level: 5, points: 5, kind: 'test', why: 'You changed a rule and ran the sky again to see what happened.' },
    { id: 'fleet.calm', level: 5, points: 10, kind: 'improve', why: 'You gave the autopilot a rule for a surprise, and it went calmly.' },
  ],
  // the book's own words: the block the writer wrote for the other games' ledgers, exactly as written
  words: { glassSays: 'Your discoveries', myDiscoveries: 'My discoveries', bookTitle: 'Your discovery book', closeBook: 'Close the book' },
};
