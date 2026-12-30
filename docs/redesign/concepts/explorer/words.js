// words.js: every word of the shared Explorer code, in one place (docs/redesign/PART-2-SHARED-PLAN.md, section 11).
//   WORDS          the words by their keys. The first group came with the Mars shell and is already written. The others go by their ids in section 11
//   word(id)       the text of one id. A word that is not written yet gives '' and an error in the console: a child never sees an id, a bracket or a stand-in
//   wordsWith(own) WORDS with a game's own words put over them, as in the Mars shell
//   MISSING        the ids that have no text yet
// The writer's words go into words-written.js, never into this file. words-check.mjs fails while MISSING holds anything.
import { WRITTEN } from './words-written.js';

const KEPT = {   // already written, from ../mars-chapter/shell/words.js
  goOn: 'Go on', keep: 'Keep the postcard', turn: 'Turn the postcard over', turnBack: 'Turn it back',
  create: 'Continue Creating', replay: 'Replay Mission', discoveries: 'My Discoveries',              // the owner's words: not to be changed
  toMap: 'Go to the map', book: 'My discoveries', backToChoices: 'Back',
  replayAsk: 'Do you want to play the whole mission again from the beginning? Your badge, your postcard and the things you have created will be kept.', replayYes: 'Yes, play it again', replayNo: 'No, go back',
  undo: 'Undo', reset: 'Start again', leave: 'I have finished', resetAsk: 'Do you want to clear everything you have made here and start again?', resetYes: 'Yes, start again', resetNo: 'No, keep it',
};
const BRIEF = {  // word for word from the brief (docs/briefs/mini-game-design-bible-part-2.txt). The writer may put a plainer one in words-written.js, which wins
  'W-explorer-title': 'Future Earth Explorer', 'W-starthere-name': 'Start here',
  'W-concept-plan': 'Working with AI', 'W-concept-roads': 'Choosing the right goal', 'W-concept-sky': 'Autonomy and human oversight', 'W-concept-robot': 'Learning from examples',
  'W-concept-wild': 'Checking evidence', 'W-concept-power': 'Forecasts and uncertainty', 'W-concept-fest': 'Algorithmic recommendations', 'W-concept-inv': 'Testing and improving ideas',
  'W-concept-surp': 'Privacy and consent', 'W-concept-port': 'AI agents working together', 'W-concept-resc': 'Human oversight', 'W-concept-rock': 'Safety testing',
  'W-concept-station': 'People and machines working together', 'W-concept-mland': 'Adapting to new information', 'W-concept-mbase': 'How AI systems work',
  'W-concept-mfarm': 'Rewards and feedback', 'W-concept-signal': 'Verifying information', 'W-concept-mayor': 'Responsible AI',
};
// every other id of section 11. What each must say, and how long it may be, is in that section
export const IDS = [
  'W-explorer-line', 'W-explorer-title', 'W-found-list', 'W-create-start', 'W-create-leave', 'W-world-ask', 'W-world-keep', 'W-world-new',
  'W-passport-name', 'W-passport-say', 'W-passport-say-none', 'W-passport-close', 'W-passport-back',
  'W-concept-eco', ...Object.keys(BRIEF).filter((k) => k.startsWith('W-concept-')),
  'W-choices-say', 'W-brief-go', 'W-brief-wild', 'W-brief-rescue', 'W-brief-mland', 'W-brief-eco', 'W-speak-read', 'W-speak-pause', 'W-speak-on',
  'W-starthere-name', 'W-sh-hello', 'W-sh-next', 'W-sh-build', 'W-sh-skip', 'W-sh-go', 'W-sh-ask-1', 'W-sh-ask-go', 'W-sh-why', 'W-sh-clue', 'W-sh-clue-f', 'W-sh-chosen', 'W-sh-ask-2', 'W-sh-opt-shade', 'W-sh-opt-sun', 'W-sh-opt-gate',
  'W-sh-again', 'W-sh-predict', 'W-sh-right', 'W-sh-decide', 'W-sh-card-bench', 'W-sh-card-room', 'W-sh-close-1', 'W-sh-close-2', 'W-sh-close-3', 'W-sh-bye', 'W-sh-offer', 'W-sh-offer-yes', 'W-sh-offer-no', 'W-sh-card', 'W-sh-replay-plain',
];
const real = (t) => typeof t === 'string' && t.trim() !== '';
export const WORDS = { ...KEPT };
for (const id of IDS) WORDS[id] = real(WRITTEN[id]) ? WRITTEN[id] : BRIEF[id] || '';
export const MISSING = IDS.filter((id) => !real(WORDS[id]));
export const word = (id) => { const t = WORDS[id]; if (!real(t)) console.error(`explorer/words.js: the word ${id} is not written yet`); return t || ''; };
export const wordsWith = (own) => ({ ...WORDS, ...(own || {}) });
