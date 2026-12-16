// The words of For You Festival (levels/2-for-you-festival/BRIEF.md and ../../WORDS-WRITTEN.md, exactly as written), and the sentences the brief gives
// only as examples, made from the results in the same pattern. Every pattern that is not word for word in the brief is listed in ../../game/NEW-WORDS.md.
// This file has no picture in it, so that the sentences can be checked with node (words-check.mjs).
import { A, KINDS } from '../../ground/layout.js';
import { VISITORS, why as whyOf, walk } from '../../ground/tip.js';

export const NAME = { ines: 'Ines', tariq: 'Tariq', wren: 'Wren' };
const HE = { ines: 'she', tariq: 'he', wren: 'she' }, HIS = { ines: 'her', tariq: 'his', wren: 'her' }, HIM = { ines: 'her', tariq: 'him', wren: 'her' };

export const W = {
  // proud plan item 7: Wren, in the last picture, as Bo runs to the door of the Pixel Tent (WORDS-WRITTEN.md, P4-2)
  wrenEnd: 'Look, Bo is going back to the Pixel Tent. That is the fifth time today!',
  page1: 'This is the festival Tip would give you. Now here are three visitors, and each is different.',
  meet: 'Click each visitor to hear what they hope for at the festival.',                                   // W5
  hope: { ines: 'I love good food and a good tune. I am not as quick as I was.', tariq: 'Is there football? I will run there.', wren: 'This morning I went where Bo wanted to go. Now it is my turn. I like making things.' },
  marlo: 'I usually send everybody round my Top Four. They are the four busiest places.',
  testMarlo: 'Let us test Marlo\'s idea first. Press the button to send all three round the Top Four.',
  sendTop: 'Send all three round the Top Four',
  watch: 'Watch their faces at each stop.',
  topNone: 'The same route was not the best for any of them.',
  askTip: 'Ask Tip for a route for each of them',
  tipMade: 'Tip made three routes from three sets of jars. Click a stop on a card to see why Tip chose it. Click a visitor\'s button to walk their route.',
  compare: 'Same festival, different jars, different routes.',
  walkWith: (v) => `Walk with ${NAME[v]}`,
  twice: 'This walk will go twice as fast.',
  drag: 'You can change any stop. Drag a place from the model onto a numbered slot. Or click the place, then click the slot.',
  missed: 'That did not land on a slot. Drop it on one of the four numbered slots, or click the place and then the slot.',
  learn: 'Let Tip learn from this walk', showNew: 'Show Tip\'s new route', useNew: 'Use Tip\'s new route', keep: 'Keep my route',
  back: 'Back to Tip’s route',                                                                              // W6
  walks: 'Walks so far', smiles: 'Smiles', walked: 'Walked', kinds: 'Kinds of thing',
  finish: 'Finish', playAgain: 'Play again', next: 'Next',
  bo: 'But look at Bo. Tip keeps sending him to the same place.',
  allTen: 'Three people had three different festivals, and each got at least 10 smiles.',
  right: 'That was just right for me.',
};
const marbles = (n) => `${n} marble${n === 1 ? '' : 's'}`;
const list = (a) => a.length <= 1 ? (a[0] || '') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const nameOf = (id) => A[id].name;

// step 4: "Ines got 3 smiles of 12 and had to sit down. Tariq got 8 of 12. Wren got 7 of 12. The same route was not the best for any of them."
export function topFourWords(res) { const parts = ['ines', 'tariq', 'wren'].map((v, i) => { const r = res[v]; return `${NAME[v]} got ${r.smiles}${i === 0 ? ' smiles' : ''} of ${r.of}${r.sat !== null ? ' and had to sit down' : ''}.`; });
  return [`${parts.join(' ')} ${W.topNone}`]; }

// step 6, the why card: "Ines's food jar has 5 marbles and her music jar has 4. So Tip picked food and music in turn. Tip does not count how far it is to walk."
// or "Wren's games jar has 6 marbles. They are from this morning, when she followed Bo."
export function whyWords(v, jars) { const f = whyOf(jars).forYou, N = `${NAME[v]}'s`;
  if (!f.length) return `${N} jars are empty.`;
  if (f.length === 1) { const k = f[0], first = `${N} ${k} jar has ${marbles(jars[k])}.`;
    if (v === 'wren' && k === 'games' && jars.games === VISITORS.wren.jars.games) return `${first} They are from this morning, when she followed Bo.`;
    return `${first} So Tip picked only ${k}. Tip does not count how far it is to walk.`; }
  const [a, b, ...more] = f; const tail = more.length ? ` and ${list(more.map((k) => `${HIS[v]} ${k} jar has ${jars[k]}`))}` : '';
  return `${N} ${a} jar has ${marbles(jars[a])} and ${HIS[v]} ${b} jar has ${jars[b]}${tail}. So Tip picked ${list(f)} in turn. Tip does not count how far it is to walk.`; }

// step 7, the one true sentence during a walk: "This is a long way for Ines." or "Wren is looking at the Pottery Wheel as she goes by."
// passes(id) says whether the route goes by that attraction without stopping there
export function walkWords(v, route, passes) { const r = walk(route, v); if (r.sat !== null) return `This is a long way for ${NAME[v]}.`;
  const wish = wishFor(v, route); if (r.smiles <= 9 && wish && passes(wish)) return `${NAME[v]} is looking at ${nameOf(wish)} as ${HE[v]} goes by.`;
  return W.watch; }

// the first attraction, in the fixed order, of the visitor's most-liked kind that is not on the route (kinds in the order the brief lists their liking)
export function wishFor(v, route) { const L = VISITORS[v].liking, best = Math.max(...Object.values(L));
  for (const k of Object.keys(L)) { if (L[k] !== best) continue; const id = Object.keys(A).find((x) => A[x].kind === k && !route.includes(x)); if (id) return id; } return null; }

// step 9, what the visitor says after a walk
export function sayAfter(v, route) { const r = walk(route, v);
  if (r.sat !== null) return `I never got to ${nameOf(route[r.sat])}. My feet gave up.`;
  if (r.smiles <= 9) { const w = wishFor(v, route); if (w) return `I wish I had seen ${nameOf(w)}.`; }
  return W.right; }

// step 8, the three lines under a card, and their marks: g a tick, f a dash, p a cross; Kinds of thing has no mark
export function resultLines(v, route) { const r = walk(route, v);
  return [{ text: `${W.smiles}: ${r.smiles} of ${r.of}`, mark: r.smiles >= 10 ? 'g' : r.smiles >= 7 ? 'f' : 'p' },
    { text: `${W.walked}: ${r.walked} cells${r.sat !== null ? ', then had to sit down' : ''}`, mark: r.sat === null ? 'g' : 'p' },
    { text: `${W.kinds}: ${r.kinds} of ${KINDS.length}`, mark: null }]; }

// step 11, Florence after "Let Tip learn from this walk": "Tip learned that Wren likes making, because she smiled at the Pottery Wheel. It could not learn
// that before, because it had never sent her there." or "Wren did not enjoy the games, so Tip took marbles out. But Tip still knows nothing about making,
// because she has not been there."
export function learnWords(v, before, after, faces) { const fb = whyOf(before).forYou, fa = whyOf(after).forYou, gained = fa.filter((k) => !fb.includes(k) && (after[k] || 0) > (before[k] || 0));
  const smiledAt = (k) => { const f = faces.find((x) => x && x.kind === k && x.smiles >= 2); return f ? nameOf(f.id) : null; };
  if (gained.length) { const k = gained[0], at = smiledAt(k);
    return `Tip learned that ${NAME[v]} likes ${k}, because ${HE[v]} smiled at ${at || 'it'}. It could not learn that before, because it had never sent ${HIM[v]} there.`; }
  const fell = KINDS.filter((k) => (after[k] || 0) < (before[k] || 0)), rose = KINDS.filter((k) => (after[k] || 0) > (before[k] || 0));
  const L = VISITORS[v].liking, best = Math.max(...Object.values(L)), unknown = Object.keys(L).find((k) => L[k] === best && !(after[k] > 0));
  const still = unknown ? ` But Tip still knows nothing about ${unknown}, because ${HE[v]} has not been there.` : '';
  if (fell.length) return `${NAME[v]} did not enjoy the ${list(fell)}, so Tip took marbles out.${still}`;
  if (rose.length) { const k = rose[0], at = smiledAt(k); return `Tip learned that ${NAME[v]} likes ${k}, because ${HE[v]} smiled at ${at || 'it'}.${still}`; }
  return `${cap(NAME[v])}'s jars did not change.${still}`; }

// step 13: "Three people had three different festivals, and each got at least 10 smiles." or "Each of them has a route now. Ines still has to sit down
// before the end. You can come back and change it." Then "But look at Bo. Tip keeps sending him to the same place."
export function endWords(last) { const vs = ['ines', 'tariq', 'wren'];
  if (vs.every((v) => last[v] && last[v].smiles >= 10 && last[v].sat === null)) return [W.allTen, W.bo];
  const sat = vs.filter((v) => last[v] && last[v].sat !== null).map((v) => NAME[v]);
  const mid = sat.length ? ` ${list(sat)} still ${sat.length === 1 ? 'has' : 'have'} to sit down before the end.` : '';
  return [`Each of them has a route now.${mid} You can come back and change it.`, W.bo]; }
