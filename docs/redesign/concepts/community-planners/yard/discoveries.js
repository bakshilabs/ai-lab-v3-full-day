// Community Planners: the ledger of Florence's discovery glass, for the shared module ../../discovery/ (DIRECTION.md section 9). Part 2 gives each of the four mini-games 5, 5 and 15.
// The opening, the final challenge, the creative level and the closing earn nothing. There is no fact card: this game never calls factCard(), book() or refresh().
// `level` is the level's number. `for` says what earns it (for builders only). `why` and `clue` are the writer's sentences.
// The writer's sentences, word for word (WORDS-WRITTEN.md, W42 to W44, W70 to W72, W100 to W102, W155 to W157 and M9): [title, why, clue]
const WORDS = {
  'place.needs': ["Needs first", "You found out what two neighbours needed before you put a piece down.", "Think about what you could find out before you place your first piece."],
  'place.compare': ["Two plans side by side", "You looked at a second plan and compared it with the one on the table.", "The pictures on the cork board can show you more than one plan."],
  'place.improve': ["A better morning", "You changed your plan and made a morning better for a neighbour, without making it worse for anyone.", "After a walk, see whether a change could help somebody."],
  'poles.both': ["Homes and grass", "You checked the list on the gate and the sign on the bird post, to find out about homes and grass.", "There are two paper signs in the yard that are worth opening."],
  'poles.mix': ["A different mix", "You tried a different mix of homes and green space, and watched another Saturday.", "Try a Saturday with the blocks set out in a different way."],
  'poles.weak': ["Helping who did worst", "You helped a group that had done worst, and nobody was left not happy.", "After a Saturday, see who did worst and whether you can help them."],
  'year.look': ["Looking before choosing", "You looked at what an upgrade would change, and how many coins it takes, before you chose.", "Lift a card before you pin one, and see what it can tell you."],
  'year.other': ["Two ways to help", "You compared the forecasts for two different ways of helping with the same thing.", "There are two cards for each thing that needs help."],
  'year.need': ["Watching it work", "You chose something that needed help, built an upgrade for it and watched what happened.", "At the start of a season, click something in the street that needs help."],
  'door.look': ["Asking before building", "You watched a problem happen and asked a neighbour about it before you built anything.", "Before you build at a door, watch what happens and find out who else it matters to."],
  'door.other': ["A second fix", "You built a second, different fix at a door to see what would happen.", "A door can be tried in more than one way."],
  'door.earlier': ["Using what you found out", "You used what you found out from a neighbour to choose a fix that left nobody not happy.", "What a neighbour tells you can help you at the door."],
};
const e = (id, level, points, kind, item, what) => ({ id, level, points, kind, item, for: what, title: WORDS[id][0], why: WORDS[id][1], clue: WORDS[id][2] });
export const DISCOVERIES = { game: 'Community Planners', key: 'planners.discovery.v1', events: [
  e('place.needs', 1, 5, 'notice', 'W42', 'at the moment the first piece of round 1 or round 2 is dropped on a plot, at least two different neighbours\' cards have been opened in this visit'),
  e('place.compare', 1, 5, 'test', 'W43', 'the first click on a photograph on the cork board that shows a plan other than the one on the table'),
  e('place.improve', 1, 15, 'improve', 'W44', 'the first walk, after an earlier walk in this visit, in which at least one neighbour is better and nobody is worse'),
  e('poles.both', 2, 5, 'notice', 'W70', 'the first moment at which both the list on the gate and the bird post\'s sign have been opened in this visit'),
  e('poles.mix', 2, 5, 'test', 'W71', 'the first Saturday whose number of frames or of floors differs from an earlier Saturday\'s in this visit'),
  e('poles.weak', 2, 15, 'improve', 'W72', 'the first Saturday in which a group that had the lowest state on the Saturday before is better, and no group is not happy'),
  e('year.look', 3, 5, 'notice', 'W100', 'the first forecast sheet opened in this visit before any card has been pinned'),
  e('year.other', 3, 5, 'test', 'W101', 'the first moment at which the forecast sheets of both cards for one need have been opened in this visit'),
  e('year.need', 3, 15, 'improve', 'W102', 'the first season\'s film that plays to its end in which the upgrade built helps the need the child clicked at the start of that season'),
  e('door.look', 4, 5, 'notice', 'W155', 'the first door at which, before anything has been built there, "See it happen" has been watched to its end and at least one touched neighbour has been asked'),
  e('door.other', 4, 5, 'test', 'W156', 'the first time a second, different fix is built at a door in this visit'),
  e('door.earlier', 4, 15, 'improve', 'W157', 'the first door kept with nobody not happy, by something other than the quick fix as first drawn, after a touched neighbour\'s card was put on Florence\'s slip or the built quick fix was changed by dragging after that neighbour\'s reaction was seen'),
] };
