// Every word the shared shell of the Mars chapter shows, in one place. Each is a working word until the writer's words are in (NEW-WORDS.md lists them).
// The three choices are the owner's own words (Part 2) and are never changed. A sentence that is not written yet stands in square brackets, so that it is
// plainly a gap. Every call of the shell also takes `words: { … }` with any of these keys, for a game whose own WORDS-WRITTEN.md gives the word.
export const WORDS = {
  // figures.js
  sol: 'Sol',                                          // before the number of the day: "Sol 3"
  second: 'second', seconds: 'seconds',                // after a figure that shows seconds only
  pause: 'Pause', carryOn: 'Carry on',                 // the button that stops the clocks, and the same button while they are stopped
  // rewards.js
  goOn: 'Go on',                                       // the band's button while the stamp is still to come
  keep: 'Keep the postcard',                           // the band's button that leaves the reveal
  turn: 'Turn the postcard over', turnBack: 'Turn it back',
  // finished.js
  create: 'Continue Creating', replay: 'Replay Mission', discoveries: 'My Discoveries',   // the owner's words: not to be changed
  toMap: 'Go to the map',
  replayAsk: '[S1: asks once whether to play the mission again, and says that the postcard, the badge and the creative world are kept]',
  replayYes: 'Yes, play it again', replayNo: 'No, go back',
  book: 'My discoveries',                              // the discovery module's own words for its book
  backToChoices: 'Back',
  // creative.js
  undo: 'Undo', reset: 'Start again', leave: 'I have finished',
  resetAsk: '[S2: asks once whether to clear everything made here and start again]',
  resetYes: 'Yes, start again', resetNo: 'No, keep it',
};
export const wordsWith = (own) => ({ ...WORDS, ...(own || {}) });
