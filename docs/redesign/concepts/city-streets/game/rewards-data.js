// The rewards of City Streets (PART-2-PLAN.md, section 2; ../../explorer/REWARDS.md). The badge's title, the career sentence and the briefing are the brief's; the other sentences are the writer's (PART-2-WORDS-WRITTEN.md).
export { DISCOVERIES } from '../district/discoveries.js';
export const REWARDS = {
  id: 'roads',
  title: 'Streets That Work for Everyone',
  line: 'You found out what different people needed on these streets, and then you chose goals for the whole town.',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'transport-planner', title: 'Transport Planner', career: 'Transport planners design roads and travel networks that help different people get around.', colour: '#16a3a3', picture: 'rewards/badge.png' },
  fact: { title: 'The Phantom Traffic Jam', text: 'Did you know that traffic jams can appear even when there hasn’t been an accident? When one driver brakes, the driver behind may brake a little harder. This creates a wave of slowing cars that travels backwards along the road, even while the cars themselves move forwards.', picture: 'rewards/fact.jpg' },
  concept: 'Choosing the right goal',
  briefing: 'The streets are getting busy! Florence can suggest faster journeys, but helping one person might make life harder for someone else. Can you create streets that work for everyone?',
  creative: { key: 'citystreets.creative.v1', invite: 'rewards/invite.jpg', line: 'Cross Street is yours now. Change it and decorate it as you like. Nothing here is tested.', challenge: 'Here is an idea to try. Can you design a street where a child can get to school safely?', fromMission: true },
};
export const KEYS = ['citystreets.v1', 'citystreets.game.v1'];   // what a replay clears; the answers to Florence's questions are inside citystreets.v1
export const NAMES = ['The town opens', 'Traffic Detective', 'Plan the Bus Route', 'Redesign the Street', 'The Shuttle Test', 'Morning Rush', 'The town’s own goals'];
