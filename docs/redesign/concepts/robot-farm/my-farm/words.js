// words.js: every word of My Robot Farm, copied without a change from ../game/PART-2-WORDS-WRITTEN.md. {name} is the robot's name.
// NEEDED holds the places that still wait for a sentence (../game/WORDS-NEEDED-STAGE-2.md); an empty place shows nothing.
export const W = {
  tabs: { plants: 'Plants', robot: 'My robot', things: 'Farm things', teach: 'Teach the robot' },
  plants: { carrot: 'Carrot', lettuce: 'Lettuce', kale: 'Kale', pumpkin: 'Pumpkin', thistle: 'Thistle', dock: 'Dock', bindweed: 'Bindweed' },
  robots: { pip: 'Pip', digby: 'Digby', fern: 'Fern', drip: 'Drip' },
  hats: { none: '', straw: 'Straw hat', woolly: 'Woolly hat', flowers: 'Flower crown' },
  things: { crate: 'Crate of tomatoes', basket: 'Basket', pumpkin: 'Pumpkin', hen: 'Hen', duck: 'Duck', hive: 'Beehive', scarecrow: 'Scarecrow', lantern: 'Lantern' },
  keep: 'Keep', pull: 'Pull', rain: 'Make it rain', sun: 'Bring the sun out', send: 'Send the robot', stop: 'Stop the robot', back: 'Put the plants back',
  sayOpen: 'This patch and this robot are your own. Your robot learns only from the plants that you tag.',
  sayTool: 'Click a glowing place to put it there.',
  sayTag: 'Click a plant to tie this tag to it. Tagged plants are your robot’s examples.',
  sayRun: '{name} is working along the rows, using the examples you gave.',
  sayRan: '{name} has finished. Click any plant to see what {name} saw.',
  eyeSaw: 'What {name} saw', eyeClosest: 'The closest example in its book',
  eyeKept: '{name} kept this plant, because its closest example was tagged “Keep”.',
  eyePulled: '{name} pulled this plant, because its closest example was tagged “Pull”.',
  eyeUnsure: 'No example was close enough, so {name} was not sure and left this plant for you.' };
export const NEEDED = { eyeTie: '' };
