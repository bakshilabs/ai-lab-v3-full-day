// Every word a child reads in the opening, "A guide that knows nobody". Each sentence is copied exactly from levels/0-opening/BRIEF.md or from
// ../../WORDS-WRITTEN.md (W1). The builder wrote none of them. The word on the world map's sign for "next", "Start", "Next", "Back" and
// "Skip the instructions" come from the shared folders (../../../world/words.js and ../../../instruct/instruct.js).
export const W = {
  game: 'Festival Frenzy',
  chapter: 'Chapter 2: Bring the City to Life',
  // the world map: the brief's sentence, then WORDS-WRITTEN.md W1
  built: 'The city is built and its lights are on. Now it is time to bring it to life.',
  w1: 'Click the Festival Frenzy sign. A balloon will fly you there.',
  // the flight: two sentences, each for half of it
  flight1: 'There is Robot Farm, and my house. I am waving!',
  flight2: 'Six towns are sending people to one meadow today.',
  skipFlight: 'Skip the flight',
  // the instruction run (two pages)
  page1: 'The festival has a new guide machine. It needs someone to look after it.',
  page2: 'This is Marlo, the stage manager, and this is Tip. Tip gives every visitor ideas for what to do.',
  // the steps
  hello: 'Click Tip to say hello.',
  jars: 'Tip has five jars: music, games, food, sport and making. They are empty, because Tip was switched on this morning and knows nobody yet.',
  emblem: 'Every festival needs an emblem. Choose one. It will fly on every flag, and the crew will stamp it on every true notice.',
  names: { kite: 'Kite', wave: 'Wave', leaf: 'Leaf', drum: 'Drum' },
  fly: 'Fly this emblem',
  gate: 'The visitors are here. Click the rope to let them in.',
  ask: 'Click each visitor to ask Tip for an idea.',
  suggests: 'Tip suggests: the Main Stage',
  same: 'Tip gave all three the same idea. It has nothing else to go on.',
  counts: ['Ines: 3 smiles.', 'Tariq: 1 smile.', 'Wren: 2 smiles.'],
  result: 'The same idea suited one of them well and the others less. Tip needs to learn what each person likes.',
  end: 'Tip learns by watching what people do. It can start with you.',
  playAgain: 'Play again',
};

// the smiles of the three visitors at the Main Stage (BRIEF.md, "The numbers behind it"): the counts under the round picture and the faces in it are
// made from this one object, so that they always agree
export const SMILES = { ines: 3, tariq: 1, wren: 2 };
export const FEEL = { 3: 'grin', 2: 'smile', 1: 'flat', 0: 'yawn' };
export const EMBLEMS = ['kite', 'wave', 'leaf', 'drum'];
