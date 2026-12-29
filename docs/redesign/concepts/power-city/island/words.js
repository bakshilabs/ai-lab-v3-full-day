// words.js: every word of the island. They are the writer's, copied from ../game/PART-2-WORDS-WRITTEN.md ("The island") and, for the four winds and the storm,
// from Weather Watch (../levels/2-weather-watch/). Nothing is written here. NEEDED holds what has no words yet; ../game/WORDS-NEEDED-STAGE-2.md lists it.
export const W = {
  tabs: { places: 'Homes and places', lights: 'Lights', power: 'Power', sky: 'Sky' },
  tools: { house: 'House', school: 'School', park: 'Park', street: 'Street', lamps: 'Street lamps', lanterns: 'Lanterns', wheel: 'Big Wheel', turbine: 'Wind turbine', terrace: 'Sun terrace', jars: 'Jar house', hotrock: 'Hot rock station', remove: 'Take away' },
  where: {
    house: 'A house can go on any glowing square of meadow or shore. Click one.',
    school: 'A school can go on any glowing square of meadow or shore. Click one.',
    park: 'A park can go on any glowing square of meadow or shore. Click one.',
    street: 'A street can go on any glowing square of meadow or shore. Click one.',
    lamps: 'Street lamps can go on any glowing square of meadow or shore. Click one.',
    lanterns: 'Lanterns can go on any glowing square of meadow or shore. Click one.',
    wheel: 'The Big Wheel can go on any glowing square of meadow or shore. Click one.',
    turbine: 'A wind turbine goes where the wind blows hardest, on the hill or by the sea.',
    terrace: 'A sun terrace needs open ground in the sun, so not the wood and not the windy hill.',
    jars: 'A jar house saves spare light for later. It can go on meadow or shore.',
    hotrock: 'The ground is hot under the spring, so the hot rock station can only go there. It makes power day and night.',
    remove: 'Click a thing to take it away.',
  },
  day: 'Day', night: 'Night', clouds: ['Clear sky', 'Some cloud', 'Thick cloud'], winds: ['No wind', 'A breeze', 'A strong wind', 'A storm'],
  visit: 'Stand on the jetty', back: 'Back to building',
  open: 'This island is your own. Put things on it, change the sky, and see where the light goes.',
  spare: 'The island is making more light than it is using, so the jars are filling.',
  pour: 'The island is using more light than it is making, so the jars are giving light back.',
  low: 'The jars are empty, so the lights are low until the sun or the wind comes back.',
  storm: 'In a storm the turbines stop turning, to keep themselves safe. More wind does not always mean more power.',
};
// the additions of the review of 29 December 2026 ("Stage 2 review additions" in the writer's file). A sentence that is empty is never shown: the opening sentence stands
export const NEEDED = {
  lowAny: 'There is no saved light left, so the lights are low. The island is using more than it is making.',
  full: 'The jars are full, and the island is making more light than it is using.',
  noJars: 'The island has light to spare, and there is no jar to save it in.',
  even: 'The island is making just as much light as it is using, so no jar is filling or emptying.',
  whereHouse: 'A house can go on any glowing square of meadow or shore. Click one, or click a house to change the colour of its roof.',
  colours: { mint: 'Mint green', sky: 'Sky blue', violet: 'Purple', rose: 'Pink' },
};
