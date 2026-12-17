// The discovery ledger of Rescue Crew (DIRECTION.md section 9), for the shared module docs/redesign/concepts/discovery/, used as it is.
// Fifteen events, three for each mini-game in the order of the levels (1 Triage Desk, 2 Search Drone, 3 Resource Board, 4 Override Room,
// 5 Crisis Command): one notice worth 5, one test worth 5 and one improve worth 10. The ids, levels, kinds and points are the briefs'.
// The `why` and `clue` sentences and the fact card's title and text are written by the Sonnet 5.5 writer (WORDS-NEEDED.md, W50 to W81). They
// are not written yet, so each is empty here and `words` names the sentence that goes in; the module warns about the empty sentences until
// they are filled in (QUESTIONS.md). Nothing in the game reads the total.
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
  W65: 'Some cards have question marks, and Sam can ring people back.',
  W66: 'A card can be held up against a card that is already hanging.',
  W67: 'Find out more about the quietest reports before the crew leaves.',
  W68: 'Scout was very sure at two of its marks, and the camera picture from low down shows what is really there.',
  W69: 'Something by the car park can be seen only in the camera picture.',
  W70: 'Before the team goes anywhere, look for the things that only a person would notice.',
  W71: 'Every piece has something written on its underside.',
  W72: 'Once an hour has run, two plans can be looked at side by side.',
  W73: 'Look at who is on the waiting shelf after an hour, and at what each helper can do.',
  W74: 'Every link has a source, and the times and the readings on a source are worth reading.',
  W75: 'Open a link first, and then use the one question on it.',
  W76: 'When you change a plan, you have to name the link that cannot be trusted.',
  W77: 'At 16:15, something new stands on the Snow Table.',
  W78: 'Read everything on the desk in the Call Room at 16:00 before you answer.',
  W79: 'Some plans only need to go ahead, some need a look, and some need changing, and what lies in the room shows which.',
  W80: 'What Heat Cameras See',
  W81: 'A rescue drone’s heat camera sees warmth, not light. That means it can find a warm person in complete darkness. Warm animals, running engines and steaming compost glow in it too, so they can look like people. That is why rescue crews always check what the camera has found before they decide.',
};
const E = (id, level, points, kind, why, clue) => ({ id, level, points, kind, why: WW[why] || '', clue: WW[clue] || '', words: { why, clue } });
export const DISCOVERIES = {
  game: 'rescue-crew',
  key: 'rescuecrew.discovery.v1',
  // 16 Dec 2026 (builder of Lanterns on the Hill, finishing an open item that touches the closing): the module's shared words, copied word for word
  // from docs/redesign/SHARED-WORDS-BACKLOG.md items 1 to 9, so that the book, the fact card and Florence's sentence at the good night show no placeholder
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
  events: [
    E('triage.ask', 1, 5, 'notice', 'W50', 'W65'),
    E('triage.sidebyside', 1, 5, 'test', 'W51', 'W66'),
    E('triage.need', 1, 10, 'improve', 'W52', 'W67'),
    E('search.verysure', 2, 5, 'notice', 'W53', 'W68'),
    E('search.twoways', 2, 5, 'test', 'W54', 'W69'),
    E('search.human', 2, 10, 'improve', 'W55', 'W70'),
    E('board.underside', 3, 5, 'notice', 'W56', 'W71'),
    E('board.compare', 3, 5, 'test', 'W57', 'W72'),
    E('board.waited', 3, 10, 'improve', 'W58', 'W73'),
    E('override.link', 4, 5, 'notice', 'W59', 'W74'),
    E('override.question', 4, 5, 'test', 'W60', 'W75'),
    E('override.reason', 4, 10, 'improve', 'W61', 'W76'),
    E('command.changed', 5, 5, 'notice', 'W62', 'W77'),
    E('command.note', 5, 5, 'test', 'W63', 'W78'),
    E('command.evening', 5, 10, 'improve', 'W64', 'W79'),
  ],
  // the fact card, about heat cameras (the closing's brief, step 5): Juno at night with her tablet showing a heat picture of two bright shapes,
  // and Scout's lamp in the dark showing what they are, a person waving and a deer. Title W80 and text W81 are the writer's.
  card: { title: WW.W80, text: WW.W81, words: { title: 'W80', text: 'W81' }, pic: cardPicture() },
};

function cardPicture() {
  // a picture in the game's block style, 4 to 3: deep blue night, snow, firs, Juno with her tablet, Scout above with its lamp
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" role="img" aria-hidden="true">
  <defs><radialGradient id="rcHeat1" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d8"/><stop offset=".45" stop-color="#ffb040"/><stop offset="1" stop-color="#ff7020" stop-opacity="0"/></radialGradient>
  <linearGradient id="rcSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1748"/><stop offset="1" stop-color="#3a4c90"/></linearGradient>
  <linearGradient id="rcBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4d0" stop-opacity=".75"/><stop offset="1" stop-color="#fff4d0" stop-opacity=".08"/></linearGradient></defs>
  <rect width="400" height="300" fill="url(#rcSky)"/>
  <g fill="#ffffff">${[[30, 30], [80, 60], [140, 22], [210, 48], [262, 18], [330, 40], [372, 70], [110, 90], [300, 96]].map(([x, y]) => `<rect x="${x}" y="${y}" width="3" height="3"/>`).join('')}</g>
  <circle cx="345" cy="38" r="14" fill="#f4f0ff"/>
  <path d="M0 220 L70 196 L150 214 L240 192 L320 210 L400 196 L400 300 L0 300 Z" fill="#dfe6ff"/>
  ${[[24, 200], [58, 186], [300, 196], [356, 184]].map(([x, y]) => `<g transform="translate(${x} ${y})"><rect x="-4" y="20" width="8" height="12" fill="#3a2a20"/><rect x="-20" y="8" width="40" height="14" fill="#244e3e"/><rect x="-14" y="-6" width="28" height="14" fill="#244e3e"/><rect x="-8" y="-18" width="16" height="12" fill="#244e3e"/><rect x="-14" y="-6" width="28" height="4" fill="#f3f6fc"/><rect x="-20" y="8" width="40" height="4" fill="#f3f6fc"/></g>`).join('')}
  <path d="M232 70 L196 214 L300 214 L262 70 Z" fill="url(#rcBeam)"/>
  <g transform="translate(247 62)"><rect x="-34" y="-6" width="68" height="10" fill="#f4f6fa"/><rect x="-34" y="-2" width="68" height="3" fill="#1fa39a"/><rect x="-46" y="-12" width="22" height="4" fill="#c8ccd4"/><rect x="24" y="-12" width="22" height="4" fill="#c8ccd4"/><rect x="-6" y="4" width="12" height="7" fill="#fff4d0"/></g>
  <g transform="translate(226 186)"><rect x="-6" y="16" width="5" height="16" fill="#2a3048"/><rect x="2" y="16" width="5" height="16" fill="#2a3048"/><rect x="-9" y="-4" width="19" height="22" fill="#c84a3a"/><rect x="-6" y="-16" width="13" height="13" fill="#7d5238"/><rect x="9" y="-20" width="5" height="16" fill="#c84a3a"/><rect x="11" y="-24" width="4" height="5" fill="#7d5238"/></g>
  <g transform="translate(276 196)"><rect x="-18" y="-6" width="34" height="14" fill="#8a5a36"/><rect x="12" y="-18" width="10" height="16" fill="#8a5a36"/><rect x="-16" y="8" width="4" height="14" fill="#5a3a22"/><rect x="-6" y="8" width="4" height="14" fill="#5a3a22"/><rect x="6" y="8" width="4" height="14" fill="#5a3a22"/><rect x="12" y="8" width="4" height="14" fill="#5a3a22"/><rect x="14" y="-26" width="3" height="9" fill="#5a3a22"/><rect x="19" y="-26" width="3" height="9" fill="#5a3a22"/></g>
  <g transform="translate(92 196)"><rect x="-12" y="30" width="9" height="34" fill="#2a3048"/><rect x="3" y="30" width="9" height="34" fill="#2a3048"/><rect x="-16" y="-10" width="32" height="44" fill="#3d78d8"/><rect x="-16" y="-10" width="32" height="7" fill="#1fa39a"/><rect x="-11" y="-36" width="22" height="24" fill="#d9a679"/><rect x="-13" y="-42" width="26" height="10" fill="#2a1d14"/><rect x="-5" y="-27" width="3" height="4" fill="#1d2233"/><rect x="4" y="-27" width="3" height="4" fill="#1d2233"/>
    <rect x="10" y="-2" width="62" height="44" rx="3" fill="#1d2233"/><rect x="14" y="2" width="54" height="36" fill="#1c2a6a"/><circle cx="32" cy="20" r="11" fill="url(#rcHeat1)"/><ellipse cx="54" cy="24" rx="13" ry="8" fill="url(#rcHeat1)"/><rect x="16" y="14" width="8" height="12" fill="#e9b07a"/></g>
</svg>`;
}
