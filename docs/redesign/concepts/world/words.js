// Every word that the shared world files show to a child. They are WORKING WORDS from the plan (docs/redesign/BACKLOG-4-6-SHARED-PLAN.md), not final:
// the Sonnet writer replaces each one, and NEW-WORDS.md says where each appears and what it must say. Change the words here and nowhere else.
export const WORDS = {
  start: 'Start',                         // the title beat's one large button (section 2.4)
  done: 'Finished', started: 'Carry on', next: 'Next',   // the words on a town's sign: the openings' existing "Finished" and "Next", and the start page's "Carry on"
  world: ['This is the whole world. The bright towns are finished. Click a town\'s sign to go there.'],          // Florence on the world map screen (section 3.4)
  worldAll: ['All the towns are finished. Click any town’s sign to visit it again.'],                         // the same, when all seven are finished (worldAll.plan in ../community-planners/WORDS-WRITTEN.md)
  worldAll2: null,                        // chapter 2: the same, when all twelve are finished. NOT WRITTEN YET (NEW-WORDS.md); until it is, the world map shows `world`
  home: 'AI Lab start page',              // the words beside the round house button, under the pointer (section 3.3)
  musicOn: 'Music on', musicOff: 'Music off',   // the music button on the world map screen (the games' existing words)
};
