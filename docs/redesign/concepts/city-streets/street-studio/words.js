// words.js: every word that the Street Studio shows. The C- and R- words are copied word for word from ../game/PART-2-WORDS-WRITTEN.md, and OLD holds words that
// "Redesign the Street" already shows (../redesign-the-street/part.js). words-check.mjs compares both with their sources and fails while one is missing or different.
// word(id) gives '' and an error in the console for a word that is not here, so that a child never sees an id or a stand-in.
export const WRITTEN = {
  'C-tab-lanes': 'Lanes', 'C-tab-crossing': 'Crossing and bus stop', 'C-tab-extras': 'Decorations',
  'C-tool-crossing': 'Crossing', 'C-tool-shelter': 'Bus shelter',
  'C-deco-bench': 'Bench', 'C-deco-tub': 'Flower tub', 'C-deco-lamp': 'Street lamp', 'C-deco-tree': 'Young tree', 'C-deco-stand': 'Bicycle stand', 'C-deco-bunting': 'Bunting',
  'C-walk': 'Walk to school', 'C-walk-back': 'Back to building', 'C-sign-school': 'School',
  'C-say-open': 'You can change anything on your street. The traffic and the people will use it just as it is.',
  'C-say-tool': 'Click a glowing place to put it there.',
  'C-say-walk': 'Two children are walking to school along your street.',
  'C-say-arrive': 'They are at school. You can carry on building.',
  'R-invite': 'Cross Street is yours now. Change it and decorate it as you like. Nothing here is tested.',
  'R-challenge': 'Here is an idea to try. Can you design a street where a child can get to school safely?',
};
export const IDS = Object.keys(WRITTEN);
export const word = (id) => { const t = WRITTEN[id]; if (typeof t !== 'string' || !t.trim()) { console.error(`street-studio/words.js: the word ${id} is not written yet`); return ''; } return t; };
// already shown by Redesign the Street: the names of the six strips, the short names on their pictures, "n left", the sentence about the bus stop and the names of the three colours
export const OLD = {
  name: { cars: 'Car lane', bus: 'Bus lane', bikes: 'Cycle lane', walking: 'Pavement', trees: 'Trees', parking: 'Parking' },
  short: { cars: 'CAR', bus: 'BUS', bikes: 'BIKE', walking: 'WALK', trees: 'TREE', parking: 'PARK' },
  hintNoStop: 'The bus lane is not next to a pavement, so the bus has nowhere to stop.', colours: ['Blue', 'Yellow', 'Red'],
};
export const left = (n) => (n === 1 ? '1 left' : `${n} left`);
