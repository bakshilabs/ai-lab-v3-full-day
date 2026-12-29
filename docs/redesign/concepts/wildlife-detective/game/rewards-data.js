// What Wildlife Detective gives when its mission is finished (PART-2-PLAN.md section 2). It is data only and loads nothing that draws, because the Passport reads
// it too. The words are PART-2-WORDS-WRITTEN.md's; the badge's title and the career sentence are the brief's, word for word, and the briefing is the writer's
// W-brief-wild. The
// `creative` entry is My Nature Reserve (../my-reserve/). The pictures are made by rewards/shoot.html (NOTES.md, "Part 2 stage 1 carried out").
import { word } from '../../explorer/words.js';
import { word as reserveWord } from '../my-reserve/words.js';
export { DISCOVERIES } from '../reserve/discoveries.js';
export const REWARDS = {
  id: 'wild',
  title: 'The River Comes Back to Life',
  line: 'You checked what the machines said against what you could see, and you found out why the river went quiet.',
  picture: 'rewards/postcard.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'wildlife-investigator', title: 'Wildlife Investigator',
    career: 'Ecologists investigate wildlife and use different kinds of evidence to understand the natural world.',
    colour: '#2f6650', picture: 'rewards/badge.png' },
  fact: { title: 'The Invisible Animal Detective', text: 'Animals leave tiny traces of themselves in water, including their DNA. Scientists can test a sample of river water to find out which animals may have been there, without seeing a single one. This is called environmental DNA, or eDNA.', picture: 'rewards/fact.jpg' },
  concept: 'Checking evidence',
  briefing: word('W-brief-wild'),
  creative: { key: 'wildlife.creative.v1', invite: 'rewards/invite.jpg', line: reserveWord('R-invite'), challenge: reserveWord('R-challenge'), fromMission: false },
};
export const KEYS = ['wildlife.v1', 'wildlife.game.v1', 'wildlife.findpics.v1'];   // what a replay clears; the quiz answers are inside wildlife.v1
export const NAMES = ['The Quiet River', 'Night Cameras', 'Follow Ripple', 'Rain on the River', 'The Whole Picture', 'The Case Board', 'The Rescue Plan', 'The River at Dawn'];
