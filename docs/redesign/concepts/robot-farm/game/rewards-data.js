// What Robot Farm gives when its mission is finished (PART-2-PLAN.md section 2). It is data only and loads nothing that draws, because the Passport reads
// it too. The words are PART-2-WORDS-WRITTEN.md's; the badge's title, the career sentence and the briefing are the brief's, word for word. The pictures are made by rewards/shoot.html (how: NOTES.md, "Part 2 stage 1 carried out").
export { DISCOVERIES } from '../farm/discoveries.js';
export const REWARDS = {
  id: 'robot',
  title: 'The Robot That Learned From You',
  line: 'You chose and changed the examples your robots learned from, and then you tested them when the season changed.',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'robot-trainer', title: 'Robot Trainer',
    career: 'Robotics engineers teach and test robots so they can work in different situations.',
    colour: '#2e8b57', picture: 'rewards/badge.png' },
  fact: { title: 'The Strawberry-Picking Robot', text: 'Scientists have built a robot with soft fingers that can pick delicate strawberries. It uses cameras and AI to find the fruit. It handles each strawberry very gently, so that it does not get squashed. This matters because strawberries are soft and can easily be damaged.', picture: 'rewards/fact.jpg' },
  concept: 'Learning from examples',
  creative: { key: 'robotfarm.creative.v1', invite: 'rewards/invite.jpg',
    line: 'Nell has given you a patch of Long Field and your own robot. Plant, dress and teach as you like. Nothing here is a test.',
    challenge: 'Here is an idea to try. Make a tricky patch for your robot to learn from.' },
  briefing: 'Meet your new farm robot! It learns from the examples you show it, but unfamiliar crops might confuse it. Can you teach it to become a brilliant farming companion?',
};
export const KEYS = ['robotfarm.v1', 'robotfarm.game.v1'];   // what a replay clears; the quiz answers are inside robotfarm.v1
export const NAMES = ['A robot that has never seen a tomato', 'Training Table', 'Weed Hunt', 'Crop Doctor', 'Water Predictor', 'New Season Harvest', 'Harvest Supper'];
