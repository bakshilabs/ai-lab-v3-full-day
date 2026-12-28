// The rewards of Space Station (docs/redesign/PART-2-SHARED-PLAN.md, section 9.1): what the reveal, "My Discoveries", the Passport, the briefing card and the invitation show. Every sentence is the brief's or the
// writer's, copied from ../WORDS-WRITTEN.md; part2-check.mjs in ../../mars-chapter/shell/ compares them. It loads nothing that draws in 3D, because the Passport on the map of Earth reads it too.
import { badge, fact, postcardPicture } from '../station/rewards-art.js';
import { ready, record } from '../station/record.js';
import { marks } from '../../mars-chapter/shell/marks.js';
export { DISCOVERIES } from '../station/discoveries.js';
// the postcard shows the child's own Garden. Its colour and emblem are in the record of the mission, and stay in the marks on the map of Mars while a replay has not chosen them again
const garden = () => { const own = record().garden, m = marks().station; return own || (m && m.colour ? m : ready('garden')); };
export const REWARDS = { id: 'station', title: 'Sixteen Sunrises', line: "Well done, Commander. The Garden is on the station, and your team put it there.", get picture() { return postcardPicture(garden()) || 'rewards/postcard.jpg'; }, small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg', badge, fact, concept: 'People and machines working together',
  briefing: "Astronauts, robots and Florence all have important jobs on the space station. They each have different strengths. Can you create a team that works brilliantly together?",
  creative: { key: 'spacestation.studio.v1', invite: 'rewards/invite.jpg', line: "The mission is done, and now the station is yours to build on, colour, furnish and fill for as long as you like.", challenge: 'A station needs somewhere to work, somewhere to explore and somewhere to rest.', fromMission: false } };
// the names of the parts by their number in the ledger, for the headings of the book
export const NAMES = [null, 'Cargo Catch', 'Spacewalk Fix', 'Docking Duel', 'Mystery Sample', 'Crew Combo'];
