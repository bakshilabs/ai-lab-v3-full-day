// The rewards of Power City (game/PART-2-PLAN.md section 2): the postcard, the badge, the fact, the briefing and what "Start a new game" clears.
// Only facts, and nothing here draws, because the Explorer Passport reads this file too. The words are the writer's (game/PART-2-WORDS-WRITTEN.md); the
// badge's title, its career sentence and the briefing are the brief's own, word for word. The creative play is ../island/ (section 8).
import { DISCOVERIES } from '../city/discoveries.js';
export { DISCOVERIES };

// the postcard is one of three ready-made pictures, in the colour of light the child chose in the opening. The picture is asked for when it is used, so
// that a colour chosen after this file was read still counts
const tail = () => { try { const c = JSON.parse(localStorage.getItem('powercity.v1') || '{}').colour; return c === 'sky' || c === 'violet' ? `-${c}` : ''; } catch (e) { return ''; } };
export const REWARDS = {
  id: 'power',
  title: 'The City Where Lights Stay On',
  line: 'You used the Forecaster’s guesses, saved light in the jars, and changed your plan when the storm came.',
  get picture() { return `rewards/postcard${tail()}.jpg`; }, get small() { return `rewards/postcard${tail()}-s.jpg`; }, cover: 'rewards/cover-s.jpg',
  badge: { slug: 'energy-engineer', title: 'Energy Engineer', career: 'Energy engineers design systems that balance electricity generation, storage and demand.', colour: '#b8683a', picture: 'rewards/badge.png' },
  fact: { title: 'The Power Beneath Your Feet', text: 'Deep under the ground there are rocks and fluids that hold natural heat. A fluid is something that can flow, such as water. In suitable places, engineers can use this heat to make electricity. This is called geothermal energy, which means energy from the heat of the Earth.', picture: 'rewards/fact.jpg' },
  // the creative play, Light Up My Island (sections 8 and 9): it asks nothing special and never starts from the finished mission
  creative: { key: 'powercity.creative.v1', invite: 'rewards/invite.jpg', line: 'A small island in the bay is all yours. Build on it and light it up as you like. Nothing here is a test.', challenge: 'You could try to keep every light on the island bright through a night with no wind.', fromMission: false },
  concept: 'Forecasts and uncertainty',
  briefing: 'The city needs electricity day and night. The Forecaster guesses what might happen, but the weather and people\'s needs can change. Can you keep the city powered?',
};
export const KEYS = ['powercity.v1'];   // what a replay clears; the list of finished levels and the first answers to the questions are inside it
export const NAMES = ['Welcome to Power City', 'Demand Detective', 'Weather Watch', 'Battery Boss', 'Grid Balancer', 'Blackout Challenge', 'Lights On'];
