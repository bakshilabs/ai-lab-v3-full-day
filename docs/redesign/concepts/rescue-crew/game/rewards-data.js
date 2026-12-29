// What Rescue Crew gives when its mission is finished (PART-2-PLAN.md section 2). It is data only and loads nothing that draws, because the Passport reads
// it too. The words are PART-2-WORDS-WRITTEN.md's; the badge's title and the career sentence are the brief's, word for word, and the briefing is the
// writer's in ../../explorer/words-written.js. The `creative` entry is My Rescue Command Centre (section 8). The pictures are made by
// rewards/shoot.html (how: NOTES.md, "Part 2 stage 1 carried out").
import { word } from '../../explorer/words.js';
export { DISCOVERIES } from '../valley/discoveries.js';
export const REWARDS = {
  id: 'resc',
  title: 'The Night Everyone Was Reached',
  line: 'You led the station for a whole day, checked where the machines’ reports came from, and chose when to go ahead, look first or change the plan.',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'rescue-coordinator', title: 'Rescue Coordinator',
    career: 'Emergency planners coordinate teams, information and resources to help people during emergencies.',
    colour: '#d65a48', picture: 'rewards/badge.png' },
  fact: { title: 'The Rescue Robot', text: 'Some rescue robots are made to travel through damaged buildings and rubble. Their cameras send pictures back to the rescue team. This helps people to look into dangerous places without having to go inside straight away.', picture: 'rewards/fact.jpg' },
  concept: word('W-concept-resc'),   // the writer's label, as the Passport and "My discoveries" show it
  creative: { key: 'rescuecrew.creative.v1', invite: 'rewards/invite.jpg', line: 'Beacon Station is yours now, to paint, furnish and decorate as you like. Nothing here is tested, and nobody needs rescuing.', challenge: null, fromMission: false },
  briefing: word('W-brief-rescue'),
};
export const KEYS = ['rescuecrew.v1', 'rescuecrew.game.v1', 'rescuecrew.opening.ride'];   // what a replay clears; the quiz answers are inside rescuecrew.v1
export const NAMES = ['The Big Snow', 'Triage Desk', 'Search Drone', 'Resource Board', 'Override Room', 'Crisis Command', 'Lanterns on the Hill'];
