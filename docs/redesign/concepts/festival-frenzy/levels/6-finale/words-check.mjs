// Prints what the finale says for four records (the ready-made one, a record in which every level went badly, only The Bubble, and an empty one),
// under plain Node, and checks the rules of the brief that can be checked without a browser: the questions asked, "What you did" true and only for
// levels played, and the two notices of question 3 always alike in their number of cards and of people who set off.
//   node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/levels/6-finale/words-check.mjs
import { facts, deeds, didCards, asked, leadFor, q1Yes, q2Yes, notices, READY, STEPS, inesHour, TIP_WREN, TIP_TARIQ, chose, keptPhrase, planCounts, countLines, NOT_PROOF, PROOF } from './words.js';
import { A } from '../../ground/layout.js';
import { fake } from '../../ground/tip.js';
let pass = 0, fail = 0; const check = (name, ok, got) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `  (got ${JSON.stringify(got)})`}`); };
export const BAD = {
  emblem: 'drum',
  lineup: { actions: [{ act: 'pixelTent', kind: 'games', did: 'not' }, { act: 'pizzaWheel', kind: 'food', did: 'not' }, { act: 'drumCircle', kind: 'music', did: 'more' }], jars: { music: 2, games: 0, food: 0, sport: 0, making: 0 } },
  routes: { wren: { route: TIP_WREN, first: { smiles: 4 }, last: { smiles: 4 } }, ines: { route: ['pizzaWheel', 'mainStage', 'noodleCart', 'drumCircle'], last: { smiles: 9, sat: 3 } }, tariq: {} },
  bubble: { wheel: 0, windows: [], first: { smiles: 9, found: null }, last: { smiles: 9, found: null }, tries: [{ wheel: 0, windows: [], smiles: 9, found: null }] },
  viral: { order: ['badgers', 'pixelTent', 'pizzaWheel', 'luna', 'climbingWall'], megaphone: 'loud', lunaStage: 'little', secondShow: false, askedFlorence: false, first: { outside: 90, missed: 60, nobody: 15 }, last: { outside: 90, missed: 60, nobody: 15 }, tries: [{}] },
  fake: { notice: { says: 'not true', cards: ['watched', 'friends'] }, first: { setOff: 40, believed: 32 }, last: { setOff: 40, believed: 32 }, tries: [{ checks: 0, cards: ['watched', 'friends'], says: 'not true', setOff: 40, believed: 32 }] },
};
export const BUBBLE_ONLY = { emblem: 'leaf', bubble: { wheel: 1, windows: ['music'], first: { smiles: 9, found: null }, last: { smiles: 12, found: null }, tries: [] } };
const runs = [['ready-made', READY, STEPS], ['every level badly', BAD, STEPS], ['only The Bubble', BUBBLE_ONLY, []], ['empty', {}, []]];
for (const [name, rec, steps] of runs) { const F = facts(rec, steps), d = deeds(F), q = asked(F); console.log(`\n== ${name}: played ${[...F.played].join(', ') || 'nothing'}`);
  for (const [id, t] of Object.entries(d)) console.log(`   ${id}: ${t}`); console.log('   What you did:', didCards(F).map((c) => c.text).join(' | ') || '(the empty card)');
  console.log('   questions:', q.join(', ') || 'none', q.length ? `| lead: ${leadFor(q.length)}` : '');
  if (q.includes('wren')) console.log('   q1:', q1Yes(F)); if (q.includes('ines')) console.log('   q2:', q2Yes(F)); const N = notices(F); if (N) console.log('   q3:', N.ask, '|', N.yes, '| mine', N.mine.cards.join('+'), N.mine.setOff, N.mine.believed, '| other', N.other.cards.join('+'), N.other.setOff, N.other.believed);
  console.log('   trade-off:', chose(F.bubble.wheel), '| kept', keptPhrase(F.bubble.windows), '| looks: ines bench', F.routes.inesBench, 'wren pot', F.routes.wrenMaking, 'bo helmet', F.bubble.climbing && F.has('bubble'), 'luna front', F.viral.lunaMain);
  check(`${name}: no deed for a level not played`, Object.keys(d).every((id) => F.has(id)), Object.keys(d));
  check(`${name}: a question only for a level played`, (!q.includes('wren') || F.has('routes')) && (!q.includes('ines') || F.has('bubble')) && (!q.includes('notices') || F.has('fake')), q); }
const R = facts(READY, STEPS), B = facts(BAD, STEPS), O = facts(BUBBLE_ONLY, []), E = facts({}, []);
check('ready-made: three questions', asked(R).length === 3, asked(R)); check('only The Bubble: one question', asked(O).join() === 'ines', asked(O)); check('empty: no question', asked(E).length === 0, asked(E));
check('ready-made: What you did is The Bubble and Fake Out!', didCards(R).map((c) => c.id).join() === 'bubble,fake', didCards(R));
check('bad: What you did says the bubble is closed and the notice had no proof', didCards(B).map((c) => c.text).join(' | ') === 'Bo’s bubble is still closed. | Your notice had no proof from a source, and 32 people still believed the clip.', didCards(B));
check('the brief\'s examples come out word for word', deeds(R).bubble === 'You opened a window in Bo’s bubble, and he found the Climbing Wall.' && deeds(R).fake === 'You posted a notice with proof from 2 sources, and all but 10 people turned back.' && deeds(R).lineup === 'You taught Tip with 17 actions.' && deeds(R).routes === 'You changed Wren’s route, and her smiles went from 4 to 11.' && deeds(R).viral === 'You changed the Big Board 4 times, and in the end nobody was outside the ropes.', deeds(R));
check('Tip\'s first routes are the brief\'s', TIP_WREN.join() === 'pixelTent,mazeOfMirrors,giantChess,robotRace' && TIP_TARIQ.join() === 'goalWall,climbingWall,skippingSquare,hoopLane', [TIP_WREN, TIP_TARIQ]);
check('Ines: 18 with music, 9 with sport', inesHour('music').smiles === 18 && inesHour('sport').smiles === 9, [inesHour('music').smiles, inesHour('sport').smiles]);
// question 3: every notice a child can post that says the clip is not true and holds at least one card
const ALL = [...NOT_PROOF, 'began', ...PROOF]; let bad = 0, n = 0;
const sets = []; const rec2 = (pre, k) => { if (pre.length && pre.length <= 3) sets.push(pre); if (pre.length === 3) return; for (let i = k; i < ALL.length; i++) rec2([...pre, ALL[i]], i + 1); }; rec2([], 0);
for (const cards of sets) for (const checks of [0, 1, 2, 3, 6]) { const r = fake({ checksBeforePause: checks, cards, says: 'not true' }); const F = facts({ fake: { notice: { says: 'not true', cards }, last: { setOff: r.setOff, believed: r.believed } } }, []); const N = notices(F); n++;
  if (!N || N.mine.cards.length !== N.other.cards.length || N.mine.setOff !== N.other.setOff || N.mine.believed === N.other.believed) bad++; }
check(`question 3: the two notices alike in cards and in people who set off, and different in who believed, for all ${n} notices`, bad === 0, bad);
const P = planCounts(); console.log('\nFlorence\'s plans:', countLines(P.share).join(' / '), '||', countLines(P.room).join(' / '));
console.log(`\n${pass} passed, ${fail} failed`); if (fail) process.exitCode = 1;
