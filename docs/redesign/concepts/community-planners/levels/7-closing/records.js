// The ready-made records the closing is proved with: one, two and three of ../../yard/record.js, and two unusual ones. Each door form of question 3 has its own.
import { RECORDS } from '../../yard/record.js';
const R = RECORDS.one, no = { tries: [], asked: [], kept: null, changed: false, moods: {} }, only = (d, v) => ({ ...R, doors: { d1: no, d2: no, d3: no, [d]: { ...no, ...v } } });
export const RECS = { ...RECORDS,
  none: { ...R, place: { ...R.place, walks: 0, asked: [] }, poles: { ...R.poles, saturdays: 1, asked: 0, slips: [] }, year: { ...R.year, years: 0 }, doors: { d1: no, d2: no, d3: no }, square: { ...R.square, saturdays: 0, order: [], first: null, places: ['play', null, 'garden', null], waits: null, moods: { wilf: 1, novak: 2, amir: 1, halima: 2, tovi: 1 } } },
  quick: { ...R, doors: { d1: { ...no, tries: ['wall'], kept: 'wall' }, d2: { ...no, tries: ['left'], kept: 'left' }, d3: { ...no, tries: ['play'], kept: 'play' } } },
  door1: only('d1', { tries: ['wall', 'hedge'], kept: 'hedge' }), door2: only('d2', { tries: ['left', 'zigzag'], kept: 'zigzag' }), door2twins: only('d2', { tries: ['right', 'far'], kept: 'far' }), door3: only('d3', { tries: ['bench', 'rack'], kept: 'rack' }), door3marta: only('d3', { tries: ['play', 'store'], kept: 'store' }), door3halima: only('d3', { tries: ['window', 'store'], kept: 'store' }) };
