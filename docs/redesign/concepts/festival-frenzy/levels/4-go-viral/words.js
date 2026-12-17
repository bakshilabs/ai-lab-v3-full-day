// The words of Go Viral! (levels/4-go-viral/BRIEF.md and ../../WORDS-WRITTEN.md, exactly as written), and the sentences the brief gives only as
// examples, made from the result in the same pattern. Every form that is not word for word in the brief is listed in ../../game/NEW-WORDS.md.
// This file has no picture in it, so that the sentences and the results can be checked with node (words-check.mjs).
import { viral, BOARD_START, stageOf } from '../../ground/tip.js';

export const W = {
  page1: 'Luna Loop has started to sing, and people love her. Watch the Big Board, and watch where the crowd walks.',
  watchBtn: 'Watch what happens',
  beat1: 'She is climbing the board because people are watching her.',
  beat2: 'Now she is top, so Tip shouts about her to everybody.',
  beat3: 'People are going because she is top. That keeps her top.',
  marlo: 'Her stage holds sixty! And nobody is at the Skipping Square!',
  clickTop: 'Click the top slat to see why Tip put her there.',
  loop: ['More people watch', 'Higher on the board', 'Tip shouts louder'],
  desk1: 'You can change the order of the board, how loudly Tip shouts, and where and when Luna Loop sings.',
  deskTry: 'Drag a slat up or down. Or click a slat, then click the place you want it.',
  ask: 'Ask Florence for two plans',
  plans: 'Here are two plans. In Share the crowd, Tip speaks quietly and Luna Loop sings twice. In Give her room, she moves to the Main Stage. Each gives something up. Test them, and mix them if you like.',
  tryShare: 'Try: Share the crowd', tryRoom: 'Try: Give her room',
  hold: 'Hold this plan and count',
  counting: 'Let us give this plan a little time and count.',
  twice: 'This count will go twice as fast.',
  held: 'Plans you have held',
  finish: 'Finish', playAgain: 'Play again',
  pause: 'Pause',                                // W9
  carryOn: 'Carry on',                           // W10
  paused: 'The crowd is waiting. Take your time, and you can still change the desk. Press “Carry on” and the crowd will walk again.',   // W11
  putBack: 'Put the desk back',                  // W12
  scale: 'Each small figure stands for ten visitors.',
  full: 'Full',
  lever: ['Loud', 'Normal', 'Quiet'],
  moveLuna: 'Move Luna Loop to the Main Stage',
  second: 'Add a second Luna Loop show',
  secondSlip: 'Second show',
  clip: 'A new clip has just appeared on the Buzz Wall. Lots of people are watching it.',
};
export const MEGA = ['loud', 'normal', 'quiet'];
export const NAME = { luna: 'Luna Loop', badgers: 'Brass Badgers', pixelTent: 'Pixel Tent', pizzaWheel: 'Pizza Wheel', climbingWall: 'Climbing Wall' };
export const KIND_OF = { luna: 'music', badgers: 'music', pixelTent: 'games', pizzaWheel: 'food', climbingWall: 'sport' };
const PLACE_NAME = { littleStage: 'Little Stage', mainStage: 'Main Stage' };
// the place line on a slat: only the two acts have a stage that can change; the other three are places themselves
export const placeOf = (p, lunaStage) => { const at = stageOf(p, lunaStage); return PLACE_NAME[at] || ''; };
const WHO = { luna: 'her', badgers: 'them', pixelTent: 'it', pizzaWheel: 'it', climbingWall: 'it' };

// the counts and the result of a desk: one object, from which every sentence, counter and mark is made
export function resultOf(d) { const v = viral({ order: d.order, megaphone: d.megaphone, lunaStage: d.lunaStage, secondShow: d.secondShow });
  const mk = (n, three) => (three ? (n === 0 ? 'g' : 'p') : n === 0 ? 'g' : n <= 30 ? 'f' : 'p');
  return { v, outside: v.outside, missed: v.missed, nobody: v.nobody, marks: [mk(v.outside), mk(v.missed), mk(v.nobody, true)], say: resultWords(v) }; }

// the three counts, as plain words (the brief's own examples: "Outside the ropes: 90", "Fans who missed Luna Loop: 60", "Places with nobody watching: 15 of 15")
export const countLines = (c) => [`Outside the ropes: ${c.outside}`, `Fans who missed Luna Loop: ${c.missed}`, `Places with nobody watching: ${c.nobody} of 15`];
// the counter beside a roped space ("150 here, room for 60")
export const counterWords = (n, room) => `${n} here, room for ${room}`;

// step 8: Florence's sentence made from the result (the brief's example: "Nobody is outside the ropes. 30 fans missed Luna Loop. Every place has someone watching.")
export function resultWords(v) {
  const a = v.outside === 0 ? 'Nobody is outside the ropes.' : `${v.outside} people are outside the ropes.`;
  const b = v.missed === 0 ? 'No fan missed Luna Loop.' : v.missed === 1 ? '1 fan missed Luna Loop.' : `${v.missed} fans missed Luna Loop.`;
  const c = v.nobody === 0 ? 'Every place has someone watching.' : `${v.nobody} places have nobody watching.`;
  return `${a} ${b} ${c}`; }

// step 4: the why card of a slat (the brief's example: "Luna Loop is number 1 because 150 people watched her this hour. Tip counts how many watch. It does
// not count how much room there is, or who is left with nobody.")
export function whyWords(place, i, n) { return `${NAME[place]} ${place === 'badgers' ? 'are' : 'is'} number ${i + 1} because ${n} people watched ${WHO[place]} this hour. Tip counts how many watch. It does not count how much room there is, or who is left with nobody.`; }

// step 10: Florence's last sentence, made from the kept result
export function endWords(r) { if (!r) return ['The board sends people where it points.', W.clip];
  if (r.outside === 0 && r.nobody === 0) return ['The board sends people where it points. With your plan, nobody was squashed and every act had someone watching.', W.clip];
  if (r.outside > 0) { const full = r.v.places.filter((p) => p.outside > 0), luna = full.find((p) => p.place === 'luna');
    const who = luna ? 'Luna Loop’s stage is' : `The ${NAME[full[0].place]} is`;
    return [`${who} still too full. You can come back and change the plan.`, W.clip]; }
  return ['The board sends people where it points.', W.clip]; }

export const START = { order: BOARD_START.slice(), megaphone: 'normal', lunaStage: 'little', secondShow: false };
export const SURGE = { order: ['luna', 'badgers', 'pixelTent', 'pizzaWheel', 'climbingWall'], megaphone: 'loud', lunaStage: 'little', secondShow: false };
