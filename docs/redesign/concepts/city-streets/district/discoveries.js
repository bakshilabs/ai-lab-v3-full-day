// The discoveries of City Streets (../game/PART-2-PLAN.md, section 3; how the module works: ../../discovery/README.md). The sentences are the writer's, D-... in ../game/PART-2-WORDS-WRITTEN.md.
// level is the part's place in NAMES of ../game/rewards-data.js. The numbers add up to 100 and are never shown to a child.
export const DISCOVERIES = { game: 'city-streets', key: 'citystreets.discovery.v1', events: [
  { id: 'detective.journeys', level: 1, points: 5, kind: 'notice', why: 'You followed two people and saw where each journey went wrong.' },
  { id: 'detective.words', level: 1, points: 5, kind: 'test', why: 'You asked Florence to count two different things and compared the counts.' },
  { id: 'detective.people', level: 1, points: 10, kind: 'improve', why: 'You found where people were waiting and asked for people to be counted.' },
  { id: 'route.people', level: 2, points: 5, kind: 'notice', why: 'You found out where three people needed to go before planning a route.' },
  { id: 'route.second', level: 2, points: 5, kind: 'test', why: 'You tried a route with different stops.' },
  { id: 'route.better', level: 2, points: 10, kind: 'improve', why: 'You moved a stop, and someone who missed the bell got there on time.' },
  { id: 'street.strip', level: 3, points: 5, kind: 'notice', why: 'You looked at what two strips do before laying them.' },
  { id: 'street.florence', level: 3, points: 5, kind: 'test', why: 'You compared your own street with a street arranged for one goal.' },
  { id: 'street.revise', level: 3, points: 10, kind: 'improve', why: 'You saw what your street gave up, changed it and improved one check.' },
  { id: 'shuttle.condition', level: 4, points: 5, kind: 'test', why: 'You tested the shuttle in a situation it had not been tested in.' },
  { id: 'shuttle.set', level: 4, points: 5, kind: 'notice', why: 'You looked at what a practice set holds before choosing it.' },
  { id: 'shuttle.retest', level: 4, points: 10, kind: 'improve', why: 'You chose practice that matched the test, and tested again.' },
  { id: 'rush.gate', level: 5, points: 5, kind: 'notice', why: 'You looked at all three things that can change at the park gate.' },
  { id: 'rush.again', level: 5, points: 5, kind: 'test', why: 'You tried a different change and compared what happened.' },
  { id: 'rush.nights', level: 5, points: 10, kind: 'improve', why: 'You changed the concert night plan, and more went well than on Friday.' },
] };
