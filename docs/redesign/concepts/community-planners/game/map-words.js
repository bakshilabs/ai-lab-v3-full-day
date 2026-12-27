// Community Planners, the game's own map and the three choices: every sentence word for word from ../WORDS-WRITTEN.md (M1 to M7, M10, W258, W259, A6, A7 and Part B). Nothing is worded here.
import { GAMES } from './words.js';
export const M = [
  'The neighbours are here with their boxes. Click the sign on the hut door to start planning First Street.',
  'Your plan is painted on the ground. Click the sign up in the Top Yard to make room for more families.',
  'Your neighbourhood is built and people have moved in. Click the sign by the calendar to choose the first upgrades.',
  'Your upgrades are standing in the street. Click the sign by the door to help the neighbours.',
  'Your fixes are in place at the three doors. Click the sign by the Old Bus to plan the Square.',
  'Your Square is ready. Click the sign by the paint cart to make the neighbourhood your own.',
  'Your own touches are all around the neighbourhood. Click “Go to the photograph” when you are ready.',
];   // M[0] is M1, after the opening; M[n] is after level n
export const M10 = 'Your mission is finished, and your neighbourhood is here to visit whenever you like.';
export const W258 = 'Your neighbourhood is still here. You can make it your own, play the mission again or look at what you found.';
export const W259 = ['Do you want to start the mission again from the beginning? Your badge, postcard and dream neighbourhood will be kept.', 'Yes, start again', 'No, not now'];
// the names of the levels, as each level's own title gives them
export const NAMES = [...GAMES, 'The Square', 'My Dream Neighbourhood'];
export const B = { create: 'Continue Creating', replay: 'Replay Mission', found: 'My Discoveries', arrival: 'See the arrival again', world: 'Back to the world map', photo: 'Go to the photograph', mine: 'To my neighbourhood', on: 'Music on', off: 'Music off' };   // the two music labels are the ones of the other games' maps
