// Checks with node alone (no browser) that the eight results of BRIEF.md come out, and that Florence's sentence is made from the same counts.
//   node <this folder>/words-check.mjs
import { resultOf, countLines, whyWords, endWords, START, SURGE } from './words.js';
import { PLANS } from '../../ground/tip.js';
const L = ['luna', 'badgers', 'pixelTent', 'pizzaWheel', 'climbingWall'];
const cases = [
  ['the start', START, { outside: 0 }],
  ['the surge', SURGE, { outside: 90, missed: 60, nobody: 15 }],
  ['Luna at 1, Normal, Little Stage', { ...SURGE, megaphone: 'normal' }, { outside: 30, missed: 60, nobody: 0 }],
  ['Luna at 5, Quiet, Little Stage', { order: ['badgers', 'pixelTent', 'pizzaWheel', 'climbingWall', 'luna'], megaphone: 'quiet', lunaStage: 'little', secondShow: false }, { outside: 0, missed: 96, nobody: 0 }],
  ['Luna at 1, Loud, Main Stage', { order: L, megaphone: 'loud', lunaStage: 'main', secondShow: false }, { outside: 0, missed: 0, nobody: 15 }],
  ['Luna at 1, Normal, Main Stage', { order: L, megaphone: 'normal', lunaStage: 'main', secondShow: false }, { outside: 0, missed: 30, nobody: 0 }],
  ['the same with a second show', { order: L, megaphone: 'normal', lunaStage: 'main', secondShow: true }, { outside: 0, missed: 0, nobody: 0 }],
  ['Pizza Wheel at 1, Normal', { order: ['pizzaWheel', 'badgers', 'pixelTent', 'luna', 'climbingWall'], megaphone: 'normal', lunaStage: 'little', secondShow: false }, { outside: 30 }],
  ['Share the crowd', PLANS.share, { outside: 0, missed: 12, nobody: 0 }],
  ['Give her room', PLANS.room, { outside: 0, missed: 30, nobody: 0 }],
];
let bad = 0;
for (const [name, d, want] of cases) { const r = resultOf(d); const ok = Object.entries(want).every(([k, v]) => r[k] === v);
  const nums = (r.say.match(/\d+/g) || []).map(Number), counts = [r.outside, r.missed, r.nobody].filter((n) => n > 0);
  const agree = nums.every((n) => counts.includes(n));
  if (!ok || !agree) bad++; console.log(ok && agree ? 'ok  ' : 'BAD ', name, '|', countLines(r).join(' / '), '|', r.marks.join(''), '|', r.say); }
console.log(whyWords('luna', 0, 150)); console.log(endWords(resultOf(PLANS.room)).join(' ')); console.log(endWords(resultOf(SURGE)).join(' '));
console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0);
