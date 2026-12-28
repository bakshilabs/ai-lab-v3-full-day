// The discovery ledger of Rescue Crew (DIRECTION.md section 9), for the shared module docs/redesign/concepts/discovery/, used as it is.
// Fifteen events, three for each mini-game in the order of the levels (1 Triage Desk, 2 Search Drone, 3 Resource Board, 4 Override Room,
// 5 Crisis Command): one notice worth 5, one test worth 5 and one improve worth 10. The ids, levels, kinds and points are the briefs'.
// The `why` sentences are the writer's (W50 to W64). Part 2 (PART-2-PLAN.md section 3) took the clues and the old fact card out: the shared
// module shows neither, and the fact now comes on the postcard (../game/rewards-data.js). The fifteen events add up to 100. Nothing on the screen shows a total.
// 15 Dec 2026 (builder of Triage Desk, finishing the valley's open item): the writer's sentences from ../WORDS-WRITTEN.md, copied word for word
const WW = {
  W50: 'You asked about a report and found out what it had not said.',
  W51: 'You compared two places window by window before you chose which came first.',
  W52: 'You found out who could not wait and sent the crew to them first.',
  W53: 'You looked closely at a mark Scout was very sure about and saw what was really there.',
  W54: 'You compared Scout’s order with where the footprints led.',
  W55: 'You used what people saw, and what you saw yourself, to send the team straight to the family.',
  W56: 'You found out what a helper can do before you sent it.',
  W57: 'You put two plans side by side and saw who waited in each.',
  W58: 'You made a plan that reached the people who would otherwise have waited.',
  W59: 'You looked at where one of Tally’s reports came from and found that it was stuck or old.',
  W60: 'You asked a question that tested a report you had looked at.',
  W61: 'You changed Tally’s plan and named the report that was not right.',
  W62: 'You noticed that something had changed since Tally’s news came in.',
  W63: 'You compared what Tally had written on a card with what a person had said.',
  W64: 'You gave each of Tally’s plans the answer it needed.',
};
const E = (id, level, points, kind, why) => ({ id, level, points, kind, why: WW[why] || '', words: { why } });
export const DISCOVERIES = {
  game: 'rescue-crew',
  key: 'rescuecrew.discovery.v1',
  // 16 Dec 2026 (builder of Lanterns on the Hill, finishing an open item that touches the closing): the module's shared words, copied word for word
  // from docs/redesign/SHARED-WORDS-BACKLOG.md items 1 to 4, so that the book shows no placeholder
  words: {
    glassSays: 'Your discoveries',
    myDiscoveries: 'My discoveries',
    bookTitle: 'Your discovery book',
    closeBook: 'Close the book',
  },
  events: [
    E('triage.ask', 1, 5, 'notice', 'W50'),
    E('triage.sidebyside', 1, 5, 'test', 'W51'),
    E('triage.need', 1, 10, 'improve', 'W52'),
    E('search.verysure', 2, 5, 'notice', 'W53'),
    E('search.twoways', 2, 5, 'test', 'W54'),
    E('search.human', 2, 10, 'improve', 'W55'),
    E('board.underside', 3, 5, 'notice', 'W56'),
    E('board.compare', 3, 5, 'test', 'W57'),
    E('board.waited', 3, 10, 'improve', 'W58'),
    E('override.link', 4, 5, 'notice', 'W59'),
    E('override.question', 4, 5, 'test', 'W60'),
    E('override.reason', 4, 10, 'improve', 'W61'),
    E('command.changed', 5, 5, 'notice', 'W62'),
    E('command.note', 5, 5, 'test', 'W63'),
    E('command.evening', 5, 10, 'improve', 'W64'),
  ],
};
