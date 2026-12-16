// The words of Fake Out! (levels/5-fake-out/BRIEF.md and ../../WORDS-WRITTEN.md, exactly as written), and the sentences the brief gives only as
// examples, made from the result in the same pattern. Every form that is not word for word in the brief is listed in ../../game/NEW-WORDS.md.
// This file has no picture in it, so that the sentences and the results can be checked with node (words-check.mjs).
import { fake, CARDS, walk, hour, BO, VISITORS, tipRoute, WHEEL } from '../../ground/tip.js';

export const W = {
  // proud plan item 9: Florence's band on the last result (WORDS-WRITTEN.md, P4-1)
  lastSum: 'Tip counted the watching, so it pushed the clip. Proof from a source is what gave people a reason to turn back.',
  // WORDS-WRITTEN.md P5-1 (proud test, round 2): Florence's band on the last result after the rule "Pause it and ask the crew to check"
  lastSumPause: 'Tip waited for the crew to check the second clip, so nobody set off. Checking first is what kept people from walking to a stage for no reason.',
  // the instruction pages and the sentences of part one
  page1: 'A clip says there is a secret show at the Boathouse Stage. It has been watched 9,400 times, so Tip is boosting it.',
  page2: 'I have not checked it, and nobody else has.',
  page3: 'Tip counts watching. Tip cannot check whether a thing is true.',
  checks: 'How can we find out? Five things here can be checked. Each has a yellow ring.',
  noticeTry: 'Put up to three cards on the notice to show people why. Drag a card to a slot, or click the card and then the slot.',
  paused: 'Paused. That is not the same as saying it is untrue. If it turns out to be true, you can let Tip boost it again.',
  pause: 'Pause Tip\'s boost while we check', unpause: 'Let Tip boost it again',
  stopHere: 'Stop here', close: 'Close', backPlaza: 'Back to the plaza',
  odd: 'Odd',
  oddSay: 'Well spotted. Clip-making machines often get small things wrong. Odd things are a good reason to check. They are not proof, and a better clip would have none.',
  tariq: 'Everyone was sharing it, so I thought it must be true.',
  teen: 'It had thousands of views!',
  dad: 'It looked so real. I did not think to ask.',
  began: 'The clip began here, on a page that joined twenty minutes before it posted. Compare its stamp with Pia\'s badge.',
  marlo: 'A secret show? No. The Comet Kids are playing in another city tonight. The Boathouse Stage is closed. The only show at half past nine is our finale.',
  camera: 'This is the Boathouse Stage now. Nothing is set up.',
  kindWatched: 'That tells us people watched it. It does not tell us whether it is true.',
  kindFriends: 'That tells us people shared it. Sharing it does not make it true.',
  kindProof: 'That is proof from a source: someone or something that would really know.',
  missDrop: 'That did not land on a slot. Drop it on one of the three slots, or click the card and then a slot.',
  notTrue: 'This clip is not true', isTrue: 'This clip is true',
  saysTrue: 'The notice can say that. First look at what your proof cards say.',
  post: 'Stamp it and post it',
  noProof: 'There is no proof from a source on the notice yet. You can post it now, or check something first.',
  clear: 'Clear the notice',                                  // W13
  notice: 'Notice from the festival crew', posted: 'Notices you have posted', notTrueStrip: 'Not true',
  again: 'Take the notice down and try again',
  againSay: 'The clip is back, as if nobody had checked it. This time things will move twice as fast.',
  toRules: 'Go on to Tip\'s rules',
  // the things in the festival that carry words
  watched: 'Watched 9,400 times', pageName: 'Festival Frenzy News', pageName2: 'Festival Frenzy Crew',
  caption: 'SECRET SHOW! The Comet Kids. Boathouse Stage, 21:30. Tell everyone!', banner: 'Bothouse Stage',
  sourcePage: 'Festival Frenzy News. Joined today at 20:41. Posts: 1.',
  progLines: ['21:30, Main Stage: the finale, a show of lights.', 'Boathouse Stage: closed this year.'],
  programmeSign: 'Programme', closedSign: 'Closed this year', finaleSign: 'The finale, 21:30',
  stream: (n) => `Set off for the Boathouse: ${n}`,
  believed: (n) => `Still believed it after your notice: ${n}`,
  // part two
  rules: 'Tip\'s rules', row1: 'Something new', row2: 'The Big Board', row3: 'When a clip is spreading fast',
  boostNow: 'Boost it straight away', checkFirst: 'Pause it and ask the crew to check', whatNow: 'What Tip does now',
  row1Say: 'You made this rule for Bo. To change it, play The Bubble again.',
  row2Say: 'You made this rule for the Big Board. To change it, play Go Viral! again.',   // made in the pattern of row1Say (NEW-WORDS.md)
  rulesSay: 'Tip already has two rules that you made. It needs one more. What should Tip do the next time a clip spreads fast?',
  runHour: 'Run the last hour of the festival',
  stampsSay: 'This page calls itself the crew, and its stamp looks almost right. Click the stamp that is really the crew\'s.',
  stampRight: 'Yes. The crew\'s stamp has your emblem. The other is a copy with a different one. A name is easy to copy, so check the mark that is hard to copy.',
  stampWrong: 'Look at the emblem in the middle of each. You chose the crew\'s emblem at the gate this afternoon.',
  changeRule: 'Change the rule and run the hour again', twice: 'This time things will move twice as fast.',
  finish: 'Finish', playAgain: 'Play again',
  endLast: 'It is nearly half past nine. The real finale is starting.',
  megaWord: { loud: 'Loud', normal: 'Normal', quiet: 'Quiet' },
};

// the seven evidence cards (BRIEF.md "The evidence cards"), in the order the tray shows them
export const CARD_WORDS = {
  watched: 'Watched 9,400 times.',
  friends: 'My friends shared it.',
  odd: 'Odd things in the clip.',
  began: 'Where it began: a page that joined today, and its stamp is not the crew\'s.',
  programme: 'The programme: the Boathouse Stage is closed this year.',
  radio: 'Marlo, on the radio: there is no secret show.',
  camera: 'The Lookout camera: the Boathouse Stage is dark and roped off.',
};
export const CARD_ORDER = ['watched', 'friends', 'odd', 'began', 'programme', 'radio', 'camera'];
export const isProof = (c) => !!(CARDS[c] && CARDS[c].proof);
// what Florence says the first time each card lands (step 9)
export const kindWords = (c) => (c === 'watched' ? W.kindWatched : c === 'friends' ? W.kindFriends : c === 'odd' ? W.oddSay : W.kindProof);
// the five checks and the card each gives
export const CHECKS = ['clip', 'thread', 'radio', 'camera', 'programme'];

// step 5: Florence's sentence about the two stamps, with the right emblems (the brief's example: wave and leaf)
export const stampWords = (mine, other) => `The crew's stamp has your emblem, the ${mine}. This one has a ${other}. This page is not the crew's.`;
export const EMBLEM_ORDER = ['kite', 'wave', 'leaf', 'drum'];
export const otherEmblem = (e) => EMBLEM_ORDER[(EMBLEM_ORDER.indexOf(e) + 1) % 4];

// ---- the result of a notice: one object, from which every sentence, counter, lantern and mark is made ----------------------------------------------
// checks: how many checks were made while Tip was boosting the clip; cards: the names on the notice; says: 'not true' or 'true'
const NUM = ['no', 'one', 'two', 'three'];
export function noticeResult({ checks = 0, cards = [], says = 'not true' }) {
  const r = fake({ checksBeforePause: checks, cards, says }), { setOff, believed, proof } = r;
  const markOff = setOff === 40 ? 'g' : setOff <= 80 ? 'f' : 'p', markBel = believed <= 10 ? 'g' : believed <= 20 ? 'f' : 'p';
  return { setOff, believed, proof, says, cards: cards.slice(), marks: [markOff, markBel], say: resultWords(setOff, believed, proof, cards, says), lines: [W.stream(setOff), W.believed(believed)] }; }
// step 12: the brief's three examples, and the same pattern for the other cases (listed in NEW-WORDS.md)
export function resultWords(S, B, p, cards, says) {
  const first = S === 40 ? `${S} people set off.` : `${S} people set off, because Tip went on boosting the clip while you checked.`;
  if (says === 'true') return `${first} Your notice said the clip was true. ${B} still believed it and walked to the Boathouse Stage.`;
  if (p >= 2) return S === 40 ? `${first} Your notice had proof from ${NUM[p]} sources, and all but ${B} turned back.` : `${first} All but ${B} turned back.`;
  if (p === 1) return `${first} Your notice had proof from one source. ${B} still believed the clip.`;
  if (cards.length === 1 && cards[0] === 'watched') return `${first} Your notice said how many had watched, which gave them no reason to change their minds. ${B} still believed the clip.`;
  return `${first} Your notice had no proof from a source, which gave them no reason to change their minds. ${B} still believed the clip.`; }

// ---- part two: the last hour, made from the record of the earlier levels -------------------------------------------------------------------------------
const R19 = ['pizzaWheel', 'noodleCart', 'ukuleleTree', 'iceLollyLab'], R21 = ['potteryWheel', 'badgeBench', 'ukuleleTree', 'noodleCart'];
// the ready-made routes of For You Festival (its BRIEF.md "The record"): Ines on the 19-cell route, Tariq on Tip's route, Wren on the 21-cell route
export function usefulOf(routes) { const ready = { ines: R19, tariq: tipRoute(VISITORS.tariq.jars), wren: R21 }; let s = 0;
  for (const v of ['ines', 'tariq', 'wren']) { const f = routes && routes[v]; const route = f && Array.isArray(f.route) && f.route.length === 4 ? f.route : ready[v];
    s += f && f.last && typeof f.last.smiles === 'number' ? f.last.smiles : walk(route, v).smiles; }
  return s; }
// Bo's hour from the wheel and windows the child kept in The Bubble (ready-made: wheel 2, the sport window)
export function variedOf(bubble) { const wheel = bubble && Number.isInteger(bubble.wheel) ? bubble.wheel : 2, windows = bubble && Array.isArray(bubble.windows) ? bubble.windows : ['sport'];
  const h = hour(BO.jars, BO.liking, { wheel, windows }); return { wheel, windows, kinds: h.kinds, found: h.found, triedNew: h.triedNew, wheelWords: WHEEL[wheel] }; }
export const MEGA_OK = ['loud', 'normal', 'quiet'];
export function lastHour({ routes, bubble, viral, rule3 }) { const useful = usefulOf(routes), v = variedOf(bubble), secondSetOff = rule3 === 'boost' ? 60 : 0;
  const lines = [`Useful: Ines, Tariq and Wren got ${useful} of 36 smiles on their routes.`,
    v.found ? `Varied: Bo's hour had ${v.kinds} kinds of thing, and he found something new.` : v.triedNew ? `Varied: Bo's hour had ${v.kinds} kinds of thing, and he tried something new.` : `Varied: Bo's hour had ${v.kinds} kinds of thing, and nothing new.`,
    secondSetOff === 0 ? 'Trustworthy: nobody set off for the second clip.' : 'Trustworthy: 60 people set off for the second clip before it was checked.'];
  const marks = [useful >= 30 ? 'g' : useful >= 21 ? 'f' : 'p', v.found ? 'g' : v.triedNew ? 'f' : 'p', secondSetOff === 0 ? 'g' : 'p'];
  const mega = viral && MEGA_OK.includes(viral.megaphone) ? viral.megaphone : 'normal', crowdOk = !(viral && viral.last && viral.last.outside > 0);
  return { useful, varied: v, secondSetOff, lines, marks, mega, crowdOk, say: rule3 === 'boost' ? [W.lastSum] : [W.lastSumPause] }; }
// proud plan item 9: one summing-up sentence in the band, the three lines staying under the pictures. The writer's sentence says that Tip pushed the
// clip, which is true only when the child's rule was "Boost it straight away"; after "Pause it" the band keeps the three lines (QUESTIONS.md)
// step 19: Florence's last words, made from the kept results (the brief's two examples)
export function endWords(last) { const good = last && last.believed <= 10 && last.says !== 'true';
  return [good ? 'The clip was watched thousands of times and it was not true. You checked where it came from before it went any further.' : 'The clip was not true, and many people still believed it. You can come back and post a notice with more proof.', W.endLast]; }

// the ready-made record (BRIEF.md "The record")
export const READY = { pausedAfter: 0, checks: ['programme', 'radio'], notice: { says: 'not true', cards: ['programme', 'radio'] }, first: { setOff: 40, believed: 10 }, last: { setOff: 40, believed: 10 },
  tries: [{ checks: 0, cards: ['programme', 'radio'], says: 'not true', setOff: 40, believed: 10 }], rule3: 'check', lastHour: { useful: null, varied: null, secondSetOff: 0 } };
