// What Rocket Base gives when its mission is finished (PART-2-PLAN.md section 2). It is data only and loads nothing that draws, because the Explorer Passport
// reads it too. The words are PART-2-WORDS-WRITTEN.md's; the badge's title, the career sentence and the briefing are the brief's, word for word. The
// `creative` entry is the Flight Playground's (../levels/7-rocket-playground/). The pictures are made by rewards/make.mjs.
export { DISCOVERIES } from '../base/discoveries.js';
export const REWARDS = {
  id: 'rock',
  title: 'The Morning Kestrel Flew',
  line: 'You tested Kestrel in four ways, and then you made the launch decision from the evidence.',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'mission-safety-lead', title: 'Mission Safety Lead', career: 'Aerospace test engineers check spacecraft systems carefully before they are used in real missions.',
    colour: '#e2572c', picture: 'rewards/badge.png' },
  fact: { title: 'The Rocket That Comes Back',
    text: 'For many years, rockets were built to be used only once. Today, engineers have built rocket boosters that can come back and land after a launch. This means they can fly again on later missions, instead of a brand new booster being built every time.', picture: 'rewards/fact.jpg' },
  concept: 'Safety testing',
  creative: { key: 'rocketbase.creative.v1', invite: 'rewards/invite.jpg', line: 'This foam rocket is yours to build and fly on the beach. Nothing here is tested.',
    challenge: 'Here’s an idea: bring your rocket down so that it stands on the landing pad.', fromMission: false },
  briefing: 'Your rocket is almost ready for launch! Florence can help check its systems, but you\'ll need to investigate anything unusual. Can you decide when it\'s safe to begin the adventure?',
};
// what a replay clears; the answers to Florence's three questions are inside rocketbase.v1
export const KEYS = ['rocketbase.v1', 'rocketbase.game.v1', 'rocketbase.ride.seen'];
// the names of the parts, for "My discoveries" and the Passport's book: LEVEL_NAMES of ../base/layout.js
export const NAMES = ['The opening', 'Engine Fire', 'Shake Test', 'Navigation Malfunction', 'Abort Drill', 'T-Minus 60', 'The closing'];
// the postcard in each of the five colours, and where the colour of the rocket the child last launched is kept: { colour }. It is never in KEYS
export const POSTCARDS = { coral: 'rewards/postcard.jpg', teal: 'rewards/postcard-teal.jpg', violet: 'rewards/postcard-violet.jpg', sky: 'rewards/postcard-sky.jpg', leaf: 'rewards/postcard-leaf.jpg' };
export const POSTCARD_KEY = 'rocketbase.postcard.v1';
