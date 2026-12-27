// What Festival Frenzy gives when its mission is finished (PART-2-PLAN.md section 2). It is data only and loads nothing that draws, because the Passport
// reads it too. The words are PART-2-WORDS-WRITTEN.md's; the badge's title and the career sentence are the brief's, word for word. The `creative` entry
// comes with the Festival Studio in stage 2 (section 12). The pictures are made by rewards/shoot.html (how: NOTES.md, "Part 2 stage 1 carried out").
export { DISCOVERIES } from '../ground/discoveries.js';
export const REWARDS = {
  id: 'fest',
  title: 'Your Emblem Over the Festival Night',
  line: 'You taught Tip, found ways out of a bubble, and checked a clip before it was passed on.',
  picture: 'rewards/postcard-kite.jpg', small: 'rewards/postcard-s.jpg', cover: 'rewards/cover-s.jpg',
  badge: { slug: 'algorithm-explorer', title: 'Algorithm Explorer',
    career: 'Recommendation system engineers design and test algorithms that suggest what people might enjoy watching, listening to or exploring next.',
    colour: '#7b52c9', picture: 'rewards/badge.png' },
  fact: { title: 'The Musical Fingerprint',
    text: 'A music recognition app can work out which song is playing. It makes a digital signature from the song’s sound and compares it with a collection of songs it already knows, to find a match. This is a little like knowing a person by their fingerprint, but with music instead.',
    picture: 'rewards/fact.jpg' },
  concept: 'Algorithmic recommendations',
  briefing: 'Have you ever wondered why a computer keeps suggesting things you might like? At Festival Frenzy, a guide machine called Tip learns from what visitors do. Discover how its suggestions shape what people see, choose and miss.',
};
// the postcard carries the emblem the child chose; the Passport's small one always shows the kite (plan, decision 10)
export const POSTCARDS = { kite: 'rewards/postcard-kite.jpg', wave: 'rewards/postcard-wave.jpg', leaf: 'rewards/postcard-leaf.jpg', drum: 'rewards/postcard-drum.jpg' };
export const KEYS = ['festival.v1', 'festival.game.v1'];   // what a replay clears; the quiz answers are inside festival.v1
export const NAMES = ['A guide that knows nobody', 'Pick the Line-up', 'For You Festival', 'The Bubble', 'Go Viral!', 'Fake Out!', 'The finale'];
