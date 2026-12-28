// What Eco Town gives when its mission is finished (PART-2-PLAN.md, section 3.1). It is data only and loads nothing that draws, because the Passport reads it too.
// The words are the writer's (creative/words-part2.js, copied from PART-2-WORDS-WRITTEN.md); the briefing is explorer/WORDS-WRITTEN.md's. The pictures are made by rewards/shoot.html (NOTES.md says how).
import { word } from '../explorer/words.js';
import { text } from './creative/words-part2.js';
export { DISCOVERIES } from './discoveries.js';
export const REWARDS = {
  id: 'eco', title: text('R-title'), line: text('R-line'),
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'eco-town-planner', title: text('R-badge-title'), career: text('R-career'), colour: '#2e9b5a', picture: 'rewards/badge.png' },
  fact: { title: text('R-fact-title'), text: text('R-fact'), picture: 'rewards/fact.jpg' },
  concept: text('W-concept-eco'), briefing: word('W-brief-eco'),
  creative: { key: 'ecogame.creative.v1', invite: 'rewards/invite.jpg', line: text('R-invite'), challenge: text('R-challenge'), fromMission: true },
};
export const KEYS = ['eco-town-game-1', 'eco-town-record-1', 'eco-town-quiz-1'];   // what "Replay Mission" clears besides ecogame.v1 and the ledger
export const NAMES = ['Land', 'Getting around', 'Homes', 'Food', 'Power', 'School'];
