// What the child gets at the end of Impossible Inventions, as data only (docs/redesign/PART-2-SHARED-PLAN.md, sections 1.3 and 1.5; game/PART-2-PLAN.md, section 2).
// Used by the game page, the Explorer Passport and ../../explorer/passport/ready.mjs, so this file loads nothing that draws. The words are the writer's
// (game/PART-2-WORDS-WRITTEN.md, copied unchanged). The pictures are made by rewards/shoot.html; the creative play is ../levels/7-invention-workshop/.
import { DISCOVERIES } from '../yard/discoveries.js';
export { DISCOVERIES };
export const REWARDS = {
  id: 'inv',
  title: 'An Invention Made for Pickle',
  line: 'You wrote the brief, chose from Popper’s ideas, built, tested and changed your invention, and answered people who wanted something else.',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'inventor', title: 'Inventor', career: 'Product designers turn creative ideas into prototypes, test them and improve their designs.', colour: '#ef6a55', picture: 'rewards/badge.png' },
  fact: { title: 'The Wallpaper Nobody Wanted', text: 'Bubble Wrap was first made by two inventors who wanted to make an unusual, bumpy wallpaper. Their wallpaper was not a success, but they discovered that the material was useful for protecting things in parcels. Sometimes an invention that fails at one job can become a success at a different one!', picture: 'rewards/fact.jpg' },
  concept: 'Testing and improving ideas',
  briefing: 'Today you’re an inventor! Popper, the fair’s idea machine, has some wonderfully unusual ideas, but an impressive invention isn’t always a useful one. Can you build, test and improve your creation?',
  creative: { key: 'inventions.creative.v1', invite: 'rewards/invite.jpg', line: 'The shed and every part of the fair are yours now. Build anything, useful or ridiculous. Nothing here is tested for a prize.', challenge: 'Here’s an idea: use only three parts to make a machine that keeps Tin Pickle dry in the rain.', fromMission: false },
};
// the reveal's line for a child whose record does not show a change to the invention and an answer to every request (R-line-plain); game.js chooses by lineFor()
export const LINE_PLAIN = 'You wrote a brief, chose one of Popper’s ideas, built an invention and showed it at the fair.';
// rec is the record of ../yard/record.js. Changed: a part changed on the chalkboard, in the Crash Dome or in the Showdown. Answered: the Showdown was finished and no request was left unanswered
export function lineFor(rec) { const list = (v) => (Array.isArray(v) ? v : []), b = (rec && rec.build) || {}, s = (rec && rec.showdown) || {}, parts = (q) => (q ? JSON.stringify([q.wayUp, q.seat, q.extras]) : '');
  const changed = list(rec && rec.crash && rec.crash.changes).length > 0 || list(s.tries).some((t) => t && t.kept) || (!!b.first && !!b.last && parts(b.first) !== parts(b.last)), answered = s.done === true && list(s.unanswered).length === 0;
  return changed && answered ? REWARDS.line : LINE_PLAIN; }
// what a replay clears, besides what the shared record clears by itself. POSTCARD_KEY (the child's own photograph) and the creative play's key are never in it
export const KEYS = ['inventions.v1', 'inventions.game.v1'];
export const POSTCARD_KEY = 'inventions.postcard.v1';
// the names of the parts, for the book of discoveries: the number of a level is its place in the list
export const NAMES = ['A hat for a fish', 'Crazy Brief', 'Idea Storm', 'Frankenstein Builder', 'Crash Test', 'Inventor Showdown', 'The Prize-Giving'];
