// words.js: every word of Port Builder, copied without a change from ../../game/PART-2-WORDS-WRITTEN.md. The names of the four colours are heard by a screen
// reader and never shown.
export const W = {
  tools: { berth: 'Berth', crane: 'Crane', road: 'Road', bay: 'Storage bay', remove: 'Take away', lamp: 'Lamp', mast: 'Flag mast', tree: 'Tree', bench: 'Bench', hut: 'Hut' },
  colours: ['Red', 'Blue-green', 'Purple', 'Dark blue'], day: 'Day', night: 'Night', look: 'Look around', back: 'Back to building', next: 'Next place',
  say: { open: 'Choose a piece and click a yellow square to put it there. The ships, cranes and carrier will use your dock just as it is.',
    berth: 'A ship comes to every berth. A berth goes on the edge of the water.',
    crane: 'A crane lifts boxes from a ship at a berth close by, and sets them down at its foot.',
    road: 'The carrier drives only on roads. A road beside a crane or storage bay lets it reach them. Join your roads to the gate.',
    bay: 'A storage bay holds six boxes until the carrier takes them to the gate. It needs a road beside it.',
    remove: 'Click a piece to lift it out.',
    deco: 'This makes the dock your own, and it can go on any free square.',
    noneLeft: 'All of these pieces are on the dock already. Take one away, and you can put it somewhere else.',
    noRoom: 'There is no free place for this piece just now. A ship needs a long stretch of quay to itself. Take a berth away to make room.',
    look: { sea: 'This is your dock, seen from out on the water, facing the land.',
      gate: 'This is your dock, seen from the land, looking out to the water.',
      quay: 'This is your dock, seen from the quay.' } } };
