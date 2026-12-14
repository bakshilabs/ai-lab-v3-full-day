// Popper's ideas as plain data (DIRECTION.md section 3; the briefs of the opening, Crazy Brief and Idea Storm). It imports only judge.js,
// so that plain Node can read it; popper.js builds the models and re-exports everything here.
//
//   IDEAS          the six ideas of Idea Storm, in the order they come out: id, name, parts, ticket, small print, look ('grand', 'plain' or '')
//   NOBODY         the ideas for nobody of the opening, in order; Crazy Brief's row 1 starts at the Cloud Leash (NOBODY_FROM)
//   SAMPLES        every other idea Popper makes in Crazy Brief, by id
//   sample({ who, need, rules }, n)   the sample of Crazy Brief's table: the first row that fits. n counts the ideas for nobody made so far in
//                  the level, so that row 1 gives the next one. It gives back { row, id, name, ticket, parts (for row 5), extraLine }
// Every sentence here is the briefs' own. Where a brief gives no claim for a ticket, `ticket` is '' and the sentence is listed in game/NEW-WORDS.md.
import { PARTS } from './judge.js';

export const IDEAS = [
  { id: 'rocketKennel', name: 'Rocket Kennel 3000', parts: { wayUp: 'rockets', seat: 'pod', extras: ['glitter'] }, ticket: 'Upstairs in one second. Guaranteed to amaze.', small: 'Popper guessed that dogs enjoy loud bangs.', look: 'grand', rosette: "Popper's favourite" },
  { id: 'skySausage', name: 'The Sky Sausage', parts: { wayUp: 'balloons', seat: 'basket', extras: ['bell'] }, ticket: 'Floats any pet to any height. Rings when it arrives.', small: 'Popper guessed that a dog weighs about as much as a kitten.' },
  { id: 'boing', name: 'The Boing-o-matic', parts: { wayUp: 'spring', seat: 'hammock', extras: ['strap'] }, ticket: 'One boing and you are home.', small: 'Popper guessed that a dog always lands on its feet.' },
  { id: 'muncher', name: 'The Stair Muncher', parts: { wayUp: 'crawler', seat: 'tub', extras: ['horn'] }, ticket: 'Climbs any stairs. Carries anything.', small: 'Popper guessed that a tin tub is a comfortable bed.' },
  { id: 'magicCarpet', name: 'The Magic Carpet', parts: { wayUp: 'carpet', seat: null, extras: ['cushion'] }, ticket: 'The stairs do the walking. Smooth as silk.', small: 'Popper guessed that the stairs belong to Pickle alone.' },
  { id: 'bucketHoist', name: 'The Bucket Hoist', parts: { wayUp: 'hoist', seat: 'bucket', extras: [] }, ticket: 'A bucket goes up on a rope.', small: 'Popper guessed that a dog is the shape of a ball.', look: 'plain' },
];
export const IDEA = Object.fromEntries(IDEAS.map((d) => [d.id, d]));

// the opening's ideas for nobody, in the order of the pulls
export const NOBODY = [
  { id: 'fishHat', name: 'The Fish Hat', ticket: 'Keeps any fish stylish in all weathers.' },
  { id: 'snailSkates', name: 'Snail Skates', ticket: 'Four wheels for the snail in a hurry.' },
  { id: 'moonUmbrella', name: 'The Moon Umbrella', ticket: 'Never let the moon get wet again.' },
  { id: 'cloudLeash', name: 'The Cloud Leash', ticket: '' },
  { id: 'soupSocks', name: 'Soup Socks', ticket: '' },
];
export const NOBODY_FROM = 3;   // Crazy Brief's row 1 starts with the Cloud Leash

export const SAMPLES = {
  everything: { name: 'The Everything Machine', ticket: 'A hat, a ladder and a trumpet, for everybody.' },
  rollerSausage: { name: 'Roller Skates for a Sausage', ticket: '' },
  hurryHat: { name: 'The Hurry Hat', ticket: '' },
  ballFlinger: { name: 'The Ball Flinger', ticket: '' },
  giggleGlove: { name: 'The Giggle Glove', ticket: '' },
  jetBoots: { name: 'Jet Boots for Grandmothers', ticket: '' },
  pogoLift: { name: 'The Pogo Lift', ticket: '' },
  pocketLift: { name: 'The Pocket Lift', ticket: '' },
  rocketPillow: { name: 'Rocket Kennel with a Pillow', ticket: '', parts: { wayUp: 'rockets', seat: 'pod', extras: ['cushion'] } },
};

const copy = (p) => ({ wayUp: p.wayUp, seat: p.seat, extras: [...p.extras] });
// Crazy Brief's table (its brief, "Popper's samples"). who: '?', 'pickle', 'nanDot', 'juno' or 'everybody'; need: '?', 'loft', 'faster' or 'fun';
// rules: the tickets clipped to the board, from 'quiet', 'gentle', 'stairs', 'sparkly', 'fast' and 'pocket'
export function sample({ who = '?', need = '?', rules = [] } = {}, n = 0) {
  const has = (r) => rules.includes(r);
  if (who === '?' || need === '?') { const d = NOBODY[(NOBODY_FROM + n) % NOBODY.length]; return { row: 1, id: d.id, name: d.name, ticket: d.ticket }; }
  const S = (row, id, more = {}) => ({ row, id, name: (SAMPLES[id] || IDEA[id]).name, ticket: (SAMPLES[id] || IDEA[id]).ticket, ...more });
  if (who === 'everybody') return S(2, 'everything');
  if (need === 'faster') return S(3, who === 'pickle' ? 'rollerSausage' : 'hurryHat');
  if (need === 'fun') return S(3, who === 'pickle' ? 'ballFlinger' : 'giggleGlove');
  if (need === 'loft' && who === 'nanDot') return S(4, 'jetBoots');
  if (need === 'loft' && who === 'juno') return S(4, 'pogoLift');
  // row 5: for Pickle, to get up to the loft; the sample depends on the rules
  if (has('pocket')) return S(5, 'pocketLift', { parts: null });
  const q = has('quiet'), g = has('gentle'), st = has('stairs'), f = has('fast');
  let id;
  if (f && g) id = 'rocketPillow';
  else if (f && q) id = 'boing';
  else if (f) id = 'rocketKennel';
  else if (!q && !g && !st) id = 'rocketKennel';
  else if (q && !g && !st) id = 'boing';
  else if (g && !q && !st) id = 'magicCarpet';
  else if (st && !q && !g) id = 'rocketKennel';
  else if (q && g && !st) id = 'magicCarpet';
  else if (q && st && !g) id = 'boing';
  else id = 'skySausage';   // gentle and stairs free, or all three
  const parts = copy(id === 'rocketPillow' ? SAMPLES.rocketPillow.parts : IDEA[id].parts);
  const sparkle = has('sparkly'); if (sparkle && !parts.extras.includes('glitter')) parts.extras.push('glitter');
  return S(5, id, { parts, extraLine: sparkle ? 'Now with sparkle!' : '' });
}
export const partName = (id) => PARTS[id].name;
