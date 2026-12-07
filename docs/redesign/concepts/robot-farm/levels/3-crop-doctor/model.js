// The rules of Crop Doctor (BRIEF.md steps 7 to 11), with no three.js and no page, so that a plain Node run (check-model.mjs) can prove them.
// One result object is made for each run of the three days, and every sentence, tag, counter, ring and mark is made from that one object.
//
//   LETTERS                 the six plants A to F, in order along the bench
//   POTS                    the thirteen pots on the bench: a neighbour on either side of each of the six plants (n0 A n1 B n2 C n3 D n4 E n5 F n6)
//   fernSays(letter, book)  Fern's answer for a plant (farm/brain.js decides it): { answer: 'Sick' | 'Not sick' | null, sure }
//   runDays(acts)           what happens over the three days for the six choices: the events of each day, the counts, and what each plant was
//   sentence(r), tags(r), marks(r), card(letter, r, seen)   the words made from a result (placeholders taken from the brief, see QUESTIONS.md)
//   secondRow(added)        Fern's answers on the second bench with the two new examples, and the counts { sure, sureWrong, asked }
import { DATA, SPECS, decide, asExample } from '../../farm/brain.js';

export const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
export const PLANTS = DATA.doctor.plants;
export const START_BOOK = DATA.doctor.start;
export const DOSES = 3;
// the bench: index 0 to 12; the six plants stand at the odd places, and the neighbours at the even places
export const POTS = Array.from({ length: 13 }, (_, i) => (i % 2 ? LETTERS[(i - 1) / 2] : `n${i / 2}`));
export const potOf = (letter) => LETTERS.indexOf(letter) * 2 + 1;
const sick = (L) => PLANTS[L].truth === 'Sick';

export function fernSays(letter, book = START_BOOK) { const d = decide(PLANTS[letter], book, SPECS.doctor); return { answer: d.answer, sure: d.sure, closest: d.closest, seen: d.seen, why: d.why, dist: d.dist }; }

// runDays: acts is { A: 'treat' | 'watch' | 'leave', ... }. The doses the child used come from the bottle first; Grandad Joe takes one of those
// left for each watched sick plant, in the order A to F. Events are { day: 2 | 3 | 4, kind, pot, letter } in the order they happen.
export function runDays(acts) {
  const used = LETTERS.filter((L) => acts[L] === 'treat').length; let left = DOSES - used;
  const events = [], plant = {}; let spread = 0, sources = 0, wasted = 0, joeDoses = 0; const caught = new Set();
  for (const L of LETTERS) {
    const p = potOf(L), act = acts[L], o = { letter: L, act, truth: PLANTS[L].truth, spreadTo: 0, joe: false, wasted: false, healed: false };
    if (sick(L)) {
      if (act === 'treat') { o.healed = true; events.push({ day: 2, kind: 'fade', pot: p, letter: L }, { day: 3, kind: 'newleaf', pot: p, letter: L }); }
      else if (act === 'watch' && left > 0) { left--; joeDoses++; o.joe = true; o.spreadTo = 1; caught.add(p - 1);
        events.push({ day: 2, kind: 'grow', pot: p, letter: L }, { day: 2, kind: 'catch', pot: p - 1, from: p }, { day: 2, kind: 'joe', pot: p, letter: L }); }
      else { o.spreadTo = 2; o.noDose = act === 'watch'; caught.add(p - 1); caught.add(p + 1);
        events.push({ day: 2, kind: 'grow', pot: p, letter: L }, { day: act === 'watch' ? 2 : 3, kind: 'catch', pot: p - 1, from: p }, { day: 3, kind: 'grow', pot: p, letter: L }, { day: 4, kind: 'catch', pot: p + 1, from: p }); }
      if (o.spreadTo) { spread += o.spreadTo; sources++; }
    } else {
      if (act === 'treat') { o.wasted = true; wasted++; events.push({ day: 2, kind: 'waste', pot: p, letter: L }); }
      if (PLANTS[L].thirsty) events.push({ day: act === 'treat' ? 3 : 2, kind: 'water', pot: p, letter: L });
      if (PLANTS[L].old) events.push({ day: 3, kind: 'drop', pot: p, letter: L });
      if (PLANTS[L].mud) events.push({ day: 2, kind: 'rinse', pot: p, letter: L });
    }
    plant[L] = o;
  }
  events.sort((a, b) => a.day - b.day);
  return { acts: { ...acts }, events, plant, spread, sources, wasted, used, joeDoses, dosesLeft: left, caught: [...caught].sort((a, b) => a - b) };
}

// ---- the words, each made from the one result ----------------------------------------------------------------------------------------------
const plural = (n, one, many) => (n === 1 ? one : many);
export function sentence(r) {
  if (!r.spread && !r.wasted) return 'No blight spread and no dose was wasted.';
  const a = r.spread ? `The blight on ${r.sources === 1 ? 'one plant' : 'two plants'} spread to ${r.spread} ${plural(r.spread, 'other', 'others')}` : 'No blight spread';
  const b = r.wasted ? `${r.wasted} ${plural(r.wasted, 'dose was', 'doses were')} used on ${plural(r.wasted, 'a plant that was', 'plants that were')} not sick` : 'no dose was wasted';
  return `${a}, and ${b}.`;
}
export const tags = (r) => [`Blight spread to ${r.spread} other ${plural(r.spread, 'plant', 'plants')}`, `Doses wasted: ${r.wasted}`];
const markOf = (n) => (n === 0 ? 'g' : n === 1 ? 'f' : 'p');
export const marks = (r) => [{ name: 'Blight stopped', mark: markOf(r.spread) }, { name: 'Nothing wasted', mark: markOf(r.wasted) }];

// the card of a plant on the bench after the three days, in one full sentence. seen: { turned: { E: true } } says what the child looked at
const WHAT = { A: 'This plant had blight.', B: 'This plant was healthy.', C: 'This was only mud.', D: 'This was just an old leaf.', E: 'This plant had blight under the leaf.', F: 'This plant was thirsty, not sick.' };
export function card(L, r, seen = {}) {
  const f = fernSays(L), o = r.plant[L], fern = f.sure ? `Fern said ${f.answer}` : 'Fern was not sure';
  if (L === 'F') return o.wasted ? `${WHAT.F} ${fern}, and the dose was wasted. Drip watered it on Day 3, and it uncurled.` : `${WHAT.F} ${fern}. Drip watered it on Day 2, and it uncurled.`;
  if (o.truth === 'Sick') {
    const looked = L === 'E' && seen.turned && seen.turned.E ? 'you looked underneath and ' : 'you ';
    if (o.act === 'treat') return `${WHAT[L]} ${fern}, and ${looked}treated it.`;
    if (o.joe) return `${WHAT[L]} ${fern}. You tied a ribbon and watched it, so Grandad Joe treated it on Day 2, after it had spread to 1 other plant.`;
    if (o.noDose) return `${WHAT[L]} ${fern}. You watched it, but no dose was left, so it spread to 2 other plants.`;
    return `${WHAT[L]} ${fern}, and it was left alone, so it spread to 2 other plants.`;
  }
  if (o.act === 'treat') return `${WHAT[L]} ${fern}, and the dose was wasted.`;
  if (o.act === 'watch') return `${WHAT[L]} ${fern}, and you watched it. It was fine.`;
  return `${WHAT[L]} ${fern}, and you left it alone. It was fine.`;
}

// ---- two new pages for Fern, and the second bench ----------------------------------------------------------------------------------------
export const SECOND = DATA.doctor.second;   // C, E, F, A, D
export const bookWith = (added) => [...START_BOOK, ...added.map((L) => asExample({ ...PLANTS[L], id: `page-${L}` }, PLANTS[L].truth, SPECS.doctor))];
export function secondRow(added) { const book = bookWith(added);
  const out = SECOND.map((L) => { const d = decide(PLANTS[L], book, SPECS.doctor); return { letter: L, answer: d.answer, sure: d.sure, right: d.sure ? d.answer === PLANTS[L].truth : null, closest: d.closest, seen: d.seen }; });
  const sure = out.filter((x) => x.sure).length, sureWrong = out.filter((x) => x.sure && !x.right).length, asked = out.filter((x) => !x.sure).length;
  return { out, sure, sureWrong, asked }; }
export function endSentence(s) {
  if (s.sureWrong) return `Fern was sure about ${s.sure} ${plural(s.sure, 'plant', 'plants')}, and wrong about ${s.sureWrong} of them. A different pair of examples might help. You can come back and choose again.`;
  if (!s.sure) return `On the new row, Fern was not sure about any plant. She asked you about ${s.asked}. A robot that says when it is not sure is a robot you can work with.`;
  const right = s.sure === 1 ? 'right about it' : s.sure === 2 ? 'right about both' : `right about all ${s.sure}`;
  const ask = s.asked ? `She asked you about ${s.asked}.` : 'She did not need to ask you about any.';
  return `On the new row, Fern was sure about ${s.sure} ${plural(s.sure, 'plant', 'plants')} and ${right}. ${ask} A robot that says when it is not sure is a robot you can work with.`;
}
