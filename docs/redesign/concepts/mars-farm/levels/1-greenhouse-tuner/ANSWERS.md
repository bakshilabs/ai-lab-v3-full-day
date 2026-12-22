# Greenhouse Tuner: the director's answers on the first build

Written on 22 December 2026 by the design agent of Mars Farm, who did not build the level. It was judged from the pictures only: the two contact sheets in `pictures/play/`, the sheet of signs, the sheet of the `--again` path, the mouse sheet, and twenty pictures opened at full size at 1280 by 720 with two at 1366 by 768. No code was changed by this document. The builder carries it out and decides nothing. Where it differs from `BRIEF.md`, this document wins.

All places are given in the 1280 by 530 picture, from the top left corner, and are scaled by the width at 1366 by 768.

## 1. The proud test, answered by the director

- **Is the level long enough?** Yes. Five growings on the sample path, two crops and free trying fill the seven minutes.
- **Does it need more activities or scenes?** No. Turning everything up, finding the balance, and then seeing the same care ruin the lettuce is the whole level, and it is enough.
- **Am I proud of it?** Not yet. The play is right and the burnt rack and the bolted lettuce are strong pictures. But Florence calls a plant healthy while Yusuf's note beside it says that it is too cold; the plant that is too hot is the best-looking plant in the level; a child cannot read what a control is set to; and the care card, which Florence speaks of, is never seen.
- **Am I impressed by the experience a child will have?** Nearly. A child will understand "more is not always better" from their own hands. They will not yet be able to read their own settings back, or trust the tick.

The fifteen repairs of part 2 are one round of work. After them I expect to answer yes to all four.

## 2. Each fault, and the exact change

### 2.1 A tick and the word "healthy" beside a plant that shows a sign (the builder's point, and the main session's)

This happens whenever the care is one notch from the best (health 6): at 2, 3, 2, 2 with purple leaves, at 2, 4, 3, 2 with crisp edges, and at 2, 3, 4, 2 with curled leaves. The model's tick stays, because a level with exactly one right answer is a puzzle and this is not one. Three things change so that the tick, the picture and Florence agree.

1. **A sign that is one notch from the best is drawn small.** In `dome/plants.js`, when a sign's degree is 1 it is drawn on the lowest two tiers of leaves of a tomato only (for too much light, on the top tier only, see 2.3), and every other leaf has the healthy shape and colour. For the roots, the outer third of each root is brown and the rest is white. For the stem, the lean is 6 degrees and the stem keeps its healthy thickness. For a lettuce, the sign is on the outer ring of leaves only. At a degree of 2 or more the sign is on the whole plant, as now. The play script takes pictures of each sign at degree 1 as well as at the far end, with and without colour.
2. **Florence has a second sentence for a tick.** W34 is used only when the health is 8 and no part shows a sign. When the mark is a tick and a part shows a sign, Florence says the new W34b (`WORDS-NEEDED.md`), which does not say "healthy". Until the writer has delivered W34b, W35 is used in its place, because it is true of that picture.
3. **The next press follows the evidence.** After a tick with a sign, the turning outline stands on the first ring that has not been read, and moves to the story button when every ring has been read. After a tick with no sign it stands on the story button, as now.

**A bolted lettuce never earns the tick.** Today a lettuce with light 3 or heat 2 and the rest at its best has health 6, bolts, and would be called healthy while Yusuf's note says that it turns bitter. In `level.js` one rule decides the mark, the sentence, the discovery `tuner.balance` and whether Yusuf must set the controls: the test is good when the health is 6 or more and `signs().bolt` is false. A bolted lettuce with health 4 or more gets the dash and W35; under 4 it gets the cross and W36. The model's figures are not changed.

### 2.2 The plant that is too hot is the best-looking plant in the level

In `11-heat-high.jpg` the leaves are broad, flat and bright green and the plant is larger than the healthy one. The note says that they are curled. Change `dome/plants.js`:

- A curled leaf is rolled along its length into a tube no more than 8 pixels wide in the picture, with its tip hanging down, and its green is two steps duller than the healthy green. A plant that is too hot is never wider than the healthy plant.
- The dropped flowers in the channel stay, and are at least 10 pixels across so that they can be seen.

### 2.3 Too much light cannot be told from health (the builder's first point)

In `07-light-high.jpg` nothing brown or crisp can be seen without looking for it. The sign becomes a scorch from the top, where the lamp is:

- The plant keeps the healthy height.
- At degree 1 the top tier of leaves is shrivelled to half its length, folded upwards, and rust-brown all over (`#8a5a3a`). At degree 2 or more the top two tiers are, and every other leaf has a toothed rust-brown rim that is 30 per cent of the leaf's width on each side.
- The ring for the leaves stands on the top tier.

W28 stays true of this picture.

### 2.4 The healthy tomato looks thin (the builder's second point)

In `14-healthy-tomatoes.jpg` the leaves are slivers. A healthy leaf is turned so that its flat face is towards the camera within 35 degrees, and each one measures at least 40 pixels long and at least 18 pixels wide in the picture. The healthy plant takes the broad, flat leaf that the too-hot plant has today. After this change the healthy rack must be the best-looking thing in the level: put `healthy` beside each of the eight signs on one sheet and check it.

### 2.5 A child cannot read what a control is set to (the main session's point, confirmed)

The notch figures are about 10 pixels tall, the figure 2 is missing from the three round controls, and the setting is shown only by a small dark dot. The strips and the care cards use four small pictures (a drop, a lamp, a flame, a bottle) that appear nowhere on the panel, so a child cannot tell which strip figure belongs to which control.

- Under each control, on one line centred in its 140 pixels, stand: the same small picture that the strip uses for it, 22 pixels tall; the name, 18 pixels; and the setting as a figure, 26 pixels and bold, in the dark ink. The figure changes the moment the handle moves. Nothing is boxed.
- All five notch figures, 0 to 4, are shown on every control at 14 pixels. The round controls are made smaller if that is needed (a radius of no less than 26 pixels).
- **The heat lever at 0 lies over the word "Heat"** (`09-heat-low.jpg`). The lever's track ends at least 12 pixels above the line of the name.

### 2.6 The care card is never seen, and Florence speaks of it

W37c says that the controls are set as on the tomato care card. At rack 3 no card is in the picture. At rack 1 the card is about 80 pixels wide on the left post and Yusuf's bubble covered it in the `--again` run. Picture 15, named `care-card`, shows no card at either size.

- **At rack 1.** When the child goes on with good tomatoes, Yusuf takes the pose `hold` for half a second, and the card flies in 0.6 seconds from his hand to the test board, where it is pinned at 1045 to 1195 across and 92 to 257 down, over the strips, which fade to a quarter strength. It rests for 1.2 seconds before the camera glides. The card on the left post is removed.
- **At rack 3.** The tomato care card stays pinned on rack 3's board at the same place. The two newest lettuce strips stand under it, at 262 to 332 and 337 to 407 down. An older strip slides off the bottom of the board; it stays in the record.
- The card's title is at least 14 pixels and its figures at least 16.
- `play.mjs` takes a picture at the rest, named `care-card`, and the picture `lettuce` must show the card.

### 2.7 Florence's sentence is false during the glide

In `15-care-card.jpg` Florence says that these plants are healthy and are carrying fruit, over four lettuce seedlings. W37c replaces the sentence at the moment the glide starts.

### 2.8 The rings do not stand on the part they are about

In `12-second-try-note.jpg`, `07-light-high.jpg` and `13-feed-low.jpg` the ring for the leaves is centred on a tomato, and in `09-heat-low.jpg` on a bare stem. A ring is centred on the place where the sign of its part is drawn strongest, and the centre of a leaf ring is at least 34 pixels from the centre of any fruit. Check each of the nine sign pictures.

### 2.9 The leaf picture is on every note

The notes about roots, fruit, the stem and the spike carry the small picture of a leaf. The leaf picture stays on notes about leaves and is removed from the others; their words then start at the note's ordinary left edge.

### 2.10 The strips: no press, and no yellow outline

The figures on a strip are about 20 pixels and can be read where they stand, so bringing a strip nearer gives nothing, and it covers the fourth plant and the other strips (`13-strip-read-again.jpg`). The strips are no longer pressable, the `gt-strip` buttons and `openStrip` are removed, and the yellow outline round each strip is removed, because a strip only tells. A strip is plain paper (`#fffdf8`) on the grey board. The figures stay at 20 pixels or more and the mark at 28 or more. This also answers the main session's point: the strips are large enough at full size.

### 2.11 The grow button is the smallest button in the level

It is the level's main action, at 185 by 40, under a story button of 255 by 55. It becomes 190 by 56 with words of 20 pixels, in the action place (985 to 1175 across, 440 to 496 down).

### 2.12 Two presses of "Next" in a row that show the same picture

`20-result.jpg` and `21-end.jpg` differ only by one button. The held result and the end become one screen: the two care cards, W39a or W39b, Yusuf's W39c, the button W39d in the action place and the story button at the right end of the band, all at once, with the turning outline on the story button. There is no `hold()`. `?at=result` and `?at=end` open the same screen.

### 2.13 The bolted lettuce's leaves hide the rack

In `17-bolted.jpg` the leaves reach from 240 to 400 down and cover the root pipe. No leaf of a lettuce hangs below 345 down, so that the roots can always be read.

### 2.14 Yusuf stands still (the main session's point about his size)

His size and place stay: he is the person in the story, and the rack, the board and the band are all clear of him. But through the whole level he holds one pose. With what `dome/folk.js` already has:

- While sols pass, his head is turned to the plants (as now).
- When the mark is drawn on a strip, he takes the pose `point` towards the board for one second.
- On a tick he calls `cheer()` once. On a cross or a bolting his mood is `oh` for one second and then `calm`.
- When he sets the controls himself he takes the pose `reach`, and the four controls are seen to move to their places over one second.

### 2.15 Leave these

- **The yellow of the four handles.** They can be pressed. Leave it.
- **The story button offered beside struggling plants.** It is never held back, as the brief says. Leave it.
- **The nine pictures just over the colour check.** The spots are on Yusuf's hands and tools, as in the accepted dome pictures. Leave it, and take the check again after the leaves change.
- **Yusuf's bubble and the notes as white bubbles with tails.** They are speech, not labels. Leave them.

## 3. The eleven points of `QUESTIONS.md`

1. **The counter of sols.** It stands: "Sol 2 of 12" to "Sol 12 of 12", and it starts again at each test because each test is a new planting.
2. **The button after the lettuce.** It gets its own word, W37e (`WORDS-NEEDED.md`). Until the writer delivers it, "Next" stays. With 2.12 the counts expected become: three presses of "Next" (the pages), and three presses that only move on (to the lettuce, to the two cards, and on from the end).
3. **Yusuf and the lettuce.** He gets a bubble, W37f (`WORDS-NEEDED.md`). Until it is written he sets the controls without a bubble, in the pose `reach`, with the controls seen to move.
4. **The story button after Yusuf has set the controls.** It stands. Nothing moves on by itself, so the child presses again when they have looked.
5. **The leaves of a bolted lettuce.** On a lettuce, too much heat and too much light are shown by the spike alone. W30 and W28 are never used on a lettuce. The leaves of a lettuce carry a ring only for too little water, too little heat, too little feed or too much feed. When two signs on one part are equally far from the best, the note is for the one that comes first in the order water, light, heat, feed. The spike's note is W38a when only the heat is too high, W38b when only the light is too high, and W38 when both are (`WORDS-NEEDED.md`); until they are written, W38 is used for all three. `play.mjs --signs` adds a picture of the bolted lettuce with the leaf note open.
6. **A mark beside a plant with one sign.** Answered in 2.1.
7. **The care card on the rack.** It moves to the test board (2.6). Yusuf's bubble goes back beside his head, from 290 to 555 across.
8. **Yusuf's bubble and a note.** It stands: the bubble goes when a note opens.
9. **A strip on the test board.** Bringing a strip nearer is removed (2.10).
10. **The middle rack.** It stands.
11. **Music.** It stands. The level has its sounds, and the joined game plays the music.

The builder's last point, the fifth press of "Next", is answered in point 2 and in 2.12.

## 4. The changes in `dome/`

- **`dome/click.js`** stands. A button on the picture that loses its press would have blocked every level.
- **`dome/plants.js`** stands (the leaning lettuce, the purple leaves, the deeper teeth), and the builder of this level makes the changes of 2.1, 2.2, 2.3, 2.4 and 2.13 in it now, before any other level is built. No later builder changes `plants.js`. Afterwards the dome's own sample pictures of Greenhouse Tuner and Biggest Tomato Challenge are taken again at both sizes with the colour check, and `model-check.mjs` is run; neither may fail.
- **`dome/tools.js`** stands (the sharper care card with the figure at the end of each row).
- **`dome/grow-model.js`** is not changed.

## 5. What is proved when the round is done

One run of each of `play.mjs`, `--again`, `--signs` and `mouse.mjs` at 1280 by 720, and `play.mjs` and `mouse.mjs --careful` at 1366 by 768, with one contact sheet each. The signs sheet holds, for the tomato, each of the eight signs at degree 1 and at the far end, in colour and without, beside the healthy rack. Nothing is ticked off from an older picture.

## For every later level

1. Florence's sentence is chosen by what the picture shows, never by a figure alone. If any part shows a sign, she does not say "healthy". A bolted lettuce is never called good.
2. A mark is drawn after the evidence and never against it: where a tick stands, the picture must look good at a glance.
3. The healthy plant is always the best-looking plant on the screen. Nothing that harms a plant makes it larger, wider or greener.
4. Every setting a child chooses is shown as a figure of at least 24 pixels beside its control, and the same small picture stands for the same control on panels, strips and cards.
5. Whatever Florence or a person names must be in the picture at that moment, large enough to read.
6. Florence's sentence changes at the moment the picture stops fitting it, also during a glide of the camera.
7. Only things that can be pressed have yellow or an outline. A paper strip, a card or a counter that only tells is plain.
8. The main action's button is at least as large as any other button on the picture, 190 by 56 or more, with words of 20 pixels.
9. A ring or pointer stands on the very thing it is about.
10. A press of "Next" always changes the picture or the words. Two screens that differ by one button are one screen.
11. A person in the picture does something at each result: looks, points, cheers or is taken aback, with the poses `dome/folk.js` already has.
12. No level builder after this one changes a file in `dome/`. A fault there is reported and left.
13. Where a word is missing, the level uses a sentence already written that is true of the picture, names the missing word in its `QUESTIONS.md`, and never writes one.
