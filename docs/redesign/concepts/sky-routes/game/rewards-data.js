// What Sky Routes gives when its mission is finished (PART-2-PLAN.md section 2). It is data only and loads nothing that draws, because the Passport reads
// it too. The words are PART-2-WORDS-WRITTEN.md's; the badge's title, the career sentence and the briefing are the brief's, word for word. The `creative`
// entry is the Drone Playground's (section 8). The pictures are made by rewards/shoot.html (how: NOTES.md, "Part 2 stage 1 carried out").
export { DISCOVERIES } from '../district/discoveries.js';
export const REWARDS = {
  id: 'sky',
  title: 'A Sky Full of Careful Lights',
  line: 'You wrote the rules for the sky, watched thirty craft follow them, and stepped in when a rule was missing.',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'drone-mission-commander', title: 'Drone Mission Commander',
    career: 'Drone engineers design and test flying machines to help them operate safely.',
    colour: '#1f6fb5', picture: 'rewards/badge.png' },
  fact: { title: 'Flying Lifesavers', text: 'In some parts of the world, drones help to deliver medicines and vaccines to places that are hard to reach by road. They can carry important supplies across mountains and water. This helps people to get healthcare, even when it is difficult to travel there in the usual way.', picture: 'rewards/fact.jpg' },
  concept: 'People watching over machines',
  briefing: 'Your delivery drones need to share the sky! They can fly on their own, but they still need rules and someone ready to help when things go wrong.',
  creative: { key: 'skyroutes.creative.v1', invite: 'rewards/invite.jpg', line: 'The whole sky is yours now. Fly anywhere, dress your drone, put pads where you like and carry gifts. Nothing here is a test.', challenge: null, fromMission: false },
};
export const KEYS = ['skyroutes.v1', 'skyroutes.game.v1', 'skyroutes.newest.v1'];   // what a replay clears; the quiz answers are inside skyroutes.v1
export const NAMES = ['Welcome to Sky Routes', 'Pilot Licence', 'Landing Pads', 'Sky Rules', 'Make Way!', 'Thirty in the Sky', 'Your Rule Book'];
