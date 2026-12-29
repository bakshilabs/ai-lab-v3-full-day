// sample.js: one sample world of My Rescue Command Centre, for the invitation's picture (../../game/PART-2-PLAN.md, section 10) and for the checks (?world=sample).
// No child ever meets it in the game.
export const sampleWorld = () => ({ v: 1, colour: 'purple', emblem: { picture: 'star', ground: 'shield' }, boards: 2, time: 'night', snow: true,
  rooms: { call: { paint: 0, things: [{ kind: 'armchair', spot: 2 }, { kind: 'lights', spot: 4 }] }, map: { paint: 0, things: [{ kind: 'plant', spot: 3 }, { kind: 'trolley', spot: 1 }, { kind: 'pennant', spot: 4 }] }, override: { paint: 0, things: [] }, hall: { paint: 0, things: [{ kind: 'bed', spot: 2 }] }, deck: { paint: 0, things: [] } },
  machines: { tally: { paint: 0, extra: 'none', room: 'call' }, scout: { paint: 5, extra: 'hat' }, trundle: { paint: 0, extra: 'flag' }, plough: { paint: 0, extra: 'none' }, truck: { paint: 1, extra: 'lamp' }, van: { paint: 0, extra: 'none' } } });
