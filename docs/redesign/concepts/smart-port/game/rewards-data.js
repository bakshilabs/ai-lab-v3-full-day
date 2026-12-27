// What Smart Port gives when its mission is finished (PART-2-PLAN.md section 2). It is data only and loads nothing that draws, because the Passport reads
// it too. The words are PART-2-WORDS-WRITTEN.md's; the badge's title, the career sentence and the briefing are the brief's, word for word. The `creative`
// entry comes with Port Builder in stage 2 (section 12). The pictures are made by rewards/shoot.html (how: NOTES.md, "Part 2 stage 1 carried out").
export { DISCOVERIES } from '../port/discoveries.js';
export const REWARDS = {
  id: 'port',
  title: 'Lights on the Water',
  line: 'You gave a team of agents their jobs, mended what they tell each other, and chose what they should bring to a person.',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'port-coordinator', title: 'Port Coordinator',
    career: 'Logistics planners coordinate people, transport and resources to make sure goods reach the right place.',
    colour: '#1f7f86', picture: 'rewards/badge.png' },
  fact: { title: 'A Fridge That Crosses Oceans', text: 'Some shipping containers are enormous refrigerators! They keep foods such as bananas and other fruit at the right temperature during long journeys across oceans. Without this clever technology, many of these foods would spoil before they ever reached the shops.', picture: 'rewards/fact.jpg' },
  concept: 'AI helpers working together',
  briefing: 'This port has a team of AI helpers, each with a different job. They need to communicate and work together. Can you keep everything moving when things get busy?',
};
export const KEYS = ['smartport.v1', 'smartport.game.v1'];   // what a replay clears; the quiz answers are inside smartport.v1
export const NAMES = ['One machine, every job', 'Agent Jobs', 'Container Sort', 'Crane Scheduler', 'Hand-off Debugger', 'Port Rush', 'Lights on the water'];
