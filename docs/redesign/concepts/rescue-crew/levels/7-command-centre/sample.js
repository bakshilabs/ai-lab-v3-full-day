// sample.js: one sample world of My Rescue Command Centre, for the invitation's picture (../../game/PART-2-PLAN.md, section 10, and ../../game/PROUD-PLAN.md,
// "Part 2 stage 2", item 7) and for the checks (?world=sample). No child ever meets it in the game.
const t = (kind, spot) => ({ kind, spot });
export const sampleWorld = () => ({ v: 1, colour: 'purple', emblem: { picture: 'star', ground: 'shield' }, boards: 2, time: 'dusk', snow: true,
  rooms: { call: { paint: 2, things: [t('armchair', 2), t('rug', 3), t('lights', 4)] }, map: { paint: 1, things: [t('trolley', 1), t('plant', 3), t('lamp', 0), t('pennant', 4)] }, override: { paint: 4, things: [t('shelf', 1)] }, hall: { paint: 3, things: [t('bed', 2)] }, deck: { paint: 0, things: [t('radio', 1)] } },
  machines: { tally: { paint: 3, extra: 'hat', room: 'call' }, scout: { paint: 5, extra: 'hat' }, trundle: { paint: 4, extra: 'flag' }, plough: { paint: 4, extra: 'lamp' }, truck: { paint: 1, extra: 'lamp' }, van: { paint: 3, extra: 'flag' } } });
