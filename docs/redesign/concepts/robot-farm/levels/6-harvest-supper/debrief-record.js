// Which record the Mission Debrief and Florence's three questions are made from (docs/redesign/DEBRIEF-AND-QUIZ.md, section 3).
//   ?record=sample  the ready-made record of the briefs, every level played
//   ?record=poor    a record in which the child changed nothing and tried nothing twice (every first result is also the last)
//   ?record=none    no record at all: no level counts as played
//   (nothing)       the record on this device: a level counts as played only when its own field is there and well formed
// A level that was not played is shown as a dashed card, "You did not play {name} this time.", and Florence's sentences leave out their
// personal part for it. The debrief and the questions never invent something the child did not do. The ready-made values are still handed
// to the drawing code for a level not played, but nothing made from them is shown.
import { READY, has, all } from '../../farm/record.js';

const QS = new URLSearchParams(location.search);
export const MODE = ['sample', 'poor', 'none'].includes(QS.get('record')) ? QS.get('record') : 'device';
const copy = (v) => JSON.parse(JSON.stringify(v));
export const LEVELS = ['table', 'weeds', 'doctor', 'water', 'harvest'];
// the names of the five levels, as the direction names them
export const NAME = { table: 'Training Table', weeds: 'Weed Hunt', doctor: 'Crop Doctor', water: 'Water Predictor', harvest: 'New Season Harvest' };
export const notPlayed = (field) => `You did not play ${NAME[field]} this time.`;

// the child who changed nothing: a few examples, nothing added, and every first result equal to the last
const TAG = (row, col, label) => ({ row, col, label });
export const POOR = {
  emblem: 'apple',
  table: { book: [{ id: 'ripe1', label: 'Ripe' }, { id: 'green-medium', label: 'Not ripe yet' }, { id: 'brown-medium', label: 'Rotten' }], first: { right: 7, wrong: 3, asked: 2 }, last: { right: 7, wrong: 3, asked: 2 }, tries: 1,
    firstBook: [{ id: 'ripe1', label: 'Ripe' }, { id: 'green-medium', label: 'Not ripe yet' }, { id: 'brown-medium', label: 'Rotten' }], firstTries: 1 },
  weeds: { tags: [TAG(1, 0, 'Keep'), TAG(1, 1, 'Keep'), TAG(2, 0, 'Pull'), TAG(2, 4, 'Pull')], pumpkin: 'kept', first: { right: 11, cropsPulled: 4, weedsLeft: 3, asked: 0 }, last: { right: 11, cropsPulled: 4, weedsLeft: 3, asked: 0 }, tries: 1,
    // (backlog plan 9.2) the first run's tags (stage one tags only sunny plants) and what Digby got wrong with them, as farm/brain.js works it out
    firstTags: [TAG(1, 6, 'Keep'), TAG(1, 7, 'Keep'), TAG(2, 6, 'Pull'), TAG(2, 7, 'Pull')],
    firstWrong: [{ row: 3, col: 3, did: 'pull' }, { row: 3, col: 4, did: 'pull' }, { row: 3, col: 5, did: 'pull' }, { row: 4, col: 3, did: 'pull' }] },
  doctor: { acts: { A: 'treat', B: 'treat', C: 'leave', D: 'leave', E: 'leave', F: 'leave' }, added: [], first: { spread: 2, wasted: 1 }, last: { spread: 2, wasted: 1 }, tries: 1 },
  water: { saturday: [1, 3, 4, 6], uses: { weather: false, probe: false, colour: true }, sunday: [2, 3, 4], first: { well: 4, thirsty: 1, flooded: 1 }, last: { well: 4, thirsty: 1, flooded: 1 }, tries: 1 },
  harvest: { ideas: [], photos: [], first: { right: 6, thrown: 4, left: 2, rottenSent: 0 }, last: { right: 6, thrown: 4, left: 2, rottenSent: 0 }, crates: 6, tries: 1 },
  supper: { picks: [], done: false },
};

// the record to draw from, and which levels were played
export function load() {
  if (MODE === 'sample') return { rec: copy(READY), played: Object.fromEntries(LEVELS.map((f) => [f, true])) };
  if (MODE === 'poor') return { rec: copy(POOR), played: Object.fromEntries(LEVELS.map((f) => [f, true])) };
  if (MODE === 'none') return { rec: copy(READY), played: Object.fromEntries(LEVELS.map((f) => [f, false])) };
  return { rec: all(), played: Object.fromEntries(LEVELS.map((f) => [f, has(f)])) };
}
