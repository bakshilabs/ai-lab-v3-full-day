// discoveries.js: Eco Town's ledger for ../discovery/ (PART-2-PLAN.md, section 4): fourteen discoveries that add up to 100. The child never sees a figure.
// Every `why` is the writer's, copied word for word from PART-2-WORDS-WRITTEN.md; ledger-check.mjs --words compares them. Where each one is awarded is in level-extras.js
const e = (id, level, points, kind, why) => ({ id, level, points, kind, why });
export const DISCOVERIES = { game: 'eco-town', key: 'ecogame.discovery.v1', events: [
  e('land.look', 0, 5, 'notice', 'You looked closely at all three places after the storm.'),
  e('land.dry', 0, 10, 'improve', 'You placed your homes so that the river did not reach any of them.'),
  e('around.postcards', 1, 5, 'notice', 'You compared the postcards of two mornings.'),
  e('around.redraw', 1, 10, 'improve', 'You changed your paths after you saw how far people had to walk.'),
  e('homes.peek', 2, 5, 'notice', 'You looked inside two homes on the cold night.'),
  e('homes.other', 2, 5, 'test', 'You tried a second home in the street and compared the two.'),
  e('homes.keep', 2, 10, 'improve', 'You kept a home that did well on both checks.'),
  e('food.stalls', 3, 5, 'notice', 'You looked at what reached two of the stalls.'),
  e('food.keep', 3, 10, 'improve', 'You kept a plan that did well on both checks.'),
  e('power.nights', 4, 5, 'notice', 'You watched the night in all three neighbourhoods.'),
  e('power.other', 4, 5, 'test', 'You tried a second plan for the power and compared the two.'),
  e('power.keep', 4, 10, 'improve', 'You kept a plan that did well on every check.'),
  e('school.bells', 5, 5, 'test', 'You rang each school’s bell and saw how many children walked.'),
  e('school.keep', 5, 10, 'improve', 'You kept the school that the most children could walk to.'),
] };
