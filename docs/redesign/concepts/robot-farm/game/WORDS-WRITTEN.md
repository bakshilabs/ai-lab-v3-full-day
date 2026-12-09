# Words written for Robot Farm

Written on 9 December 2026 by the writer. Builders put these in exactly as they stand, and make more room if a piece does not fit. They must not shorten any of them.

## 1. Weed Hunt, the three place labels (proud plan item H2)

Where: `levels/2-weed-hunt/level.js`, in the `W` table, the key `place`.

Present text: `place: { shade: '', mud: '', sun: '' }` (empty, so nothing shows).

My text:

```js
place: { shade: 'In the oak’s shade', mud: 'In the wet mud', sun: 'In the hot sun' },
```

The three labels, as the child reads them:

- shade (columns 0 to 2): In the oak’s shade
- mud (columns 3 to 5): In the wet mud
- sun (columns 6 to 8): In the hot sun

Reasoning: each label says where the plant stands and names the thing that matters for Digby. The farm's data calls the sun columns dry and warm, so "hot sun" and "wet mud" are the plainest opposites. The curly apostrophe is used as the house rules ask; the level's own code uses straight quotes in other strings, so a builder may need to write it as `"In the oak’s shade"` inside double quotes. "In the oak’s shade" is four words, and each label is short enough for 170 pixels at 16 pixels; if one wraps, let it wrap.

## 2. Harvest Supper, the two trade-off cards about Crop Doctor (proud plan item U2)

Where: `levels/6-harvest-supper/book.js`, the function `tradeoff`, the `text` of the two cards (`id: 'wasted'` and `id: 'spread'`) and the small helper phrases above them (`wasted`, `spread`, `end`). The word "but" between the cards is still the `W.but` in `level.js` and stays.

Present text (with example numbers, 3 wasted and 2 spread):

- first card: `Treating every plant wastes treatment. The first time, 3 were wasted,` (ends on a comma)
- second card: `but treating too few lets the illness spread. The first time, it spread to 2 plants. At the end: 1 and 2.` (starts with "but" and ends with bare numbers)

My text. Each card is whole by itself, neither begins nor ends with "but", and the numbers say what they count.

First card, written as a template:

`Treating every plant can waste treatment. The first time, {WASTED}.`

where `{WASTED}` is:

- 0: `no doses were wasted`
- 1: `1 dose was wasted`
- k of 2 or more: `k doses were wasted`

Example with 3: "Treating every plant can waste treatment. The first time, 3 doses were wasted."

Second card, written as a template:

`Treating too few plants can let the illness spread. The first time, {SPREAD}. {END}`

where `{SPREAD}` is:

- 0: `it spread to no plants`
- 1: `it spread to 1 plant`
- k of 2 or more: `it spread to k plants`

and `{END}` is:

- when the first try and the last try gave the same spread and the same waste: `At the end, it was the same.`
- otherwise: `At the end, {SPREAD_END} and {WASTED_END}.` where `{SPREAD_END}` uses the same wording as `{SPREAD}` for the last try and `{WASTED_END}` uses the same wording as `{WASTED}` for the last try.

Example with 2 spread at first, then 1 spread and 2 doses wasted at the end: "Treating too few plants can let the illness spread. The first time, it spread to 2 plants. At the end, it spread to 1 plant and 2 doses were wasted."

Example when the end was the same as the start: "Treating too few plants can let the illness spread. The first time, it spread to 2 plants. At the end, it was the same."

In code, the builder can write this as:

```js
const wasted = (k) => (k === 0 ? 'no doses were wasted' : k === 1 ? '1 dose was wasted' : `${k} doses were wasted`);
const spread = (k) => (k === 0 ? 'it spread to no plants' : k === 1 ? 'it spread to 1 plant' : `it spread to ${k} plants`);
const end = f.spread === l.spread && f.wasted === l.wasted ? 'At the end, it was the same.' : `At the end, ${spread(l.spread)} and ${wasted(l.wasted)}.`;
return [{ id: 'wasted', n: f.wasted, text: `Treating every plant can waste treatment. The first time, ${wasted(f.wasted)}.` },
  { id: 'spread', n: f.spread, text: `Treating too few plants can let the illness spread. The first time, ${spread(f.spread)}. ${end}` }];
```

Reasoning: I wrote "can waste" and "can let the illness spread" because the game's own records show a child who treated every plant and wasted none, and a plan that sounds like a law would then contradict the number beside it. The plan asked for "doses", so I used "doses", but the game's other words on screen say "treatment", so a builder should check that the word "dose" already appears in Crop Doctor; if it does not, use "treatments" in the same places ("no treatments were wasted", "1 treatment was wasted"). The old second card said "At the end: 1 and 2." with no names for the numbers, which is the main fault this replaces. The whole enlarged text (`whole` in `level.js`) joins the two cards with a space and now reads as four plain sentences.

The card is 215 pixels wide at 15 pixels. The longest case (the second card when the end differs) is about 140 characters and needs five or six lines at that width, which is more than the four lines the plan expected. The clearest wording is the longer one, so the card needs more room: make it taller, or let the two cards stand a little wider.

## 3. The opening's first sentence

Not written. The plan says it is needed only if the owner chooses to change the first screen (question 1 for the owner), and the owner has not answered. When the owner decides, ask the writer again.
