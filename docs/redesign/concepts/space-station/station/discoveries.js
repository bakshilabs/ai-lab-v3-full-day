// The fifteen discoveries of Space Station, for the shared module docs/redesign/concepts/discovery/ (DIRECTION.md section 9). The points live here and in code only, and never on a screen.
//   import { DISCOVERIES, MADE } from '../../station/discoveries.js'; import { found } from '../../../discovery/discovery.js';
//   if (MADE['cargo.look'](L)) found(DISCOVERIES, 'cargo.look', { at })
// MADE holds, for each event, the exact condition from the ledger as a plain test of what the level has seen so far (L). Each level's builder keeps an L with the fields named beside its events.
// The sentences W-D1 to W-D30 are copied word for word from WORDS-WRITTEN.md.
import { fact } from './rewards-art.js';
const SAYS = {
  'cargo.look': ["You looked at how a crate was moving before you reached for it.", "Try clicking a crate while it is still drifting free and the claw is well away."],
  'cargo.modes': ["You caught a crate by hand, and you let Reach repeat a catch.", "There are two ways to work the arm."],
  'cargo.choose': ["You saw Reach miss the strap crate, caught it yourself and let Reach repeat on steady crates.", "One crate in the row is not like the others, and the arm can be worked in two ways."],
  'walk.limits': ["You found out what Bobbin does and does not do when its diagram does not fit.", "When Bobbin stops, try clicking on it."],
  'walk.support': ["You tried a second way for Bobbin to help.", "Bobbin has three kinds of help for you to try."],
  'walk.roles': ["You gave the sharp panel to Bobbin to hold and the bar to Zara.", "Look closely at the edge of the panel before you decide who holds it."],
  'dock.align': ["You looked closely at where the craft was really aimed.", "Try clicking the mark left at the middle of the port, or Autodock’s square bracket."],
  'dock.compare': ["You put the two flight paths side by side.", "Fly the trainer both ways, and then compare them."],
  'dock.takeover': ["You saw that Autodock was aiming at the wrong thing, and you took over.", "Watch what Autodock’s square bracket is round."],
  'sample.evidence': ["You tested the mystery sample twice before you chose a drawer.", "The tools under the clear box can tell you more."],
  'sample.check': ["You gave the same test to the mystery sample and to a crystal, and the results did not match.", "Give a jar that the Sorter is sure of the same test as the mystery sample."],
  'sample.escalate': ["You gave the mystery sample a drawer of its own and a question for the scientists.", "The Sorter has only five drawers. Does this sample belong in any of them?"],
  'crew.strengths': ["You looked at what each kind of teammate had done all week.", "There is a picture at the start of each of the three lanes."],
  'crew.compare': ["You ran two different plans and compared them.", "Change your plan, run it again and look at both results."],
  'crew.combined': ["You gave each teammate the jobs that suit it, and all six jobs were done in one orbit.", "Every lane can be used, and each job card has something on its back."] };
const ev = (level, id, points, kind) => ({ id, level, points, kind, why: SAYS[id][0], clue: SAYS[id][1] });
export const DISCOVERIES = { game: 'space-station', key: 'spacestation.discovery.v1', events: [
  ev(1, 'cargo.look', 5, 'notice'), ev(1, 'cargo.modes', 5, 'test'), ev(1, 'cargo.choose', 10, 'improve'),
  ev(2, 'walk.limits', 5, 'notice'), ev(2, 'walk.support', 5, 'test'), ev(2, 'walk.roles', 10, 'improve'),
  ev(3, 'dock.align', 5, 'notice'), ev(3, 'dock.compare', 5, 'test'), ev(3, 'dock.takeover', 10, 'improve'),
  ev(4, 'sample.evidence', 5, 'notice'), ev(4, 'sample.check', 5, 'test'), ev(4, 'sample.escalate', 10, 'improve'),
  ev(5, 'crew.strengths', 5, 'notice'), ev(5, 'crew.compare', 5, 'test'), ev(5, 'crew.combined', 10, 'improve')], card: { title: fact.title, text: fact.text, pic: fact.picture } };
const two = (a) => new Set(a || []).size >= 2;
export const MADE = {
  // L.looked: a drifting crate was clicked and its path is drawn;  L.caught: [{ by: 'hand' | 'repeat', strap }];  L.strapMisses: Reach's repeat missed the strap crate;  L.racked
  'cargo.look': (L) => !!L.looked, 'cargo.modes': (L) => ['hand', 'repeat'].every((b) => (L.caught || []).some((c) => c.by === b)),
  'cargo.choose': (L) => { const c = L.caught || [], i = c.findIndex((q) => q.strap && q.by === 'hand'); return L.racked >= 12 && i >= 0 && c[i].afterMiss === true && c.filter((q) => q.by === 'repeat').length >= 3; },
  // L.boltStopped, L.bobbinCard;  L.helpSeen: the kinds of help whose results have been shown;  L.free: { hold, bar };  L.edgeSeen;  L.otherStopped: another pairing was seen to stop
  'walk.limits': (L) => !!(L.boltStopped && L.bobbinCard), 'walk.support': (L) => two(L.helpSeen), 'walk.roles': (L) => !!(L.free && L.free.hold === 'bobbin' && L.free.bar === 'zara' && (L.edgeSeen || L.otherStopped)),
  // L.printOpened, L.aimOpened;  L.pathsShown: the two paths are drawn side by side;  L.tookOver: { bracketOn };  L.latched
  'dock.align': (L) => !!(L.printOpened || L.aimOpened), 'dock.compare': (L) => !!(L.pathsShown && L.pathsShown.hand && L.pathsShown.guided), 'dock.takeover': (L) => !!(L.tookOver && L.tookOver.bracketOn === 'blanket' && L.latched),
  // L.card: { unknown: { tool: result }, chosen: { tool: result } };  L.inDrawer: the unknown is in a drawer now;  L.sixth: the sixth drawer is made and its label is fixed
  'sample.evidence': (L) => Object.keys((L.card || {}).unknown || {}).length >= 2 && !L.inDrawer, 'sample.check': (L) => { const c = L.card || {}; return Object.keys(c.unknown || {}).some((t) => c.chosen && c.chosen[t] && c.chosen[t] !== c.unknown[t]); }, 'sample.escalate': (L) => !!L.sixth,
  // L.columns: the columns of the Crew Board that were opened;  L.strips: the plans rehearsed, as text;  L.finished: jobs finished inside one orbit in the rehearsal that has just ended
  'crew.strengths': (L) => new Set(L.columns || []).size >= 3, 'crew.compare': (L) => two(L.strips), 'crew.combined': (L) => L.finished === 6 };
