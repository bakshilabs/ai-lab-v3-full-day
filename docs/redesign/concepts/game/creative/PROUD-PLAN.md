# Eco Town's creative play and postcard: the proud test and the one round of changes

Written by an independent design reviewer who did not design or build this. It was judged from `sheet.jpg`, `sheet-1366.jpg`, `sheet-looks.jpg`, seven pictures of the play at full size, one postcard at full size, `NOTES.md`, `PENDING-EDITS.md`, sections 7 and 8.1 of `../PART-2-PLAN.md` and the code of `create.js`, `world.js`, `spots.js` and `create.css`. No game file was changed and nothing was run for this part: every figure below is worked out on paper and has a test picture that the builder must make.

This is one round. The builder carries out the changes in order and makes no design decisions of its own. Where a test picture fails, the builder reports it with the picture and changes only what the change itself allows.

## The four answers

1. **Is it long enough for about nine minutes of free making?** Nearly. A child finds six of the seven visitors in about two minutes, and after that the town stops answering: only the first five trees get a bird, the first four flower beds get butterflies and the first four benches get a neighbour, so the tenth tree does nothing. With change 5 it is long enough.
2. **Does it need more or fewer things to do?** The eight things are the right number. It needs the town to go on answering (change 5) and one more reason to turn day into evening (change 7). Nothing should be taken away.
3. **Am I proud of it?** Yes, once changes 1 to 4 are made. The town in the evening seen from down among the family (picture 15) is the best picture in either creative play, and the child's own roofs and plans show in it.
4. **Am I impressed by the experience?** Yes by the evening and the visitors. Less by three things: the game's brightest signal sits on the button that leaves, the chosen thing does not show, and the frog and the ducks are cut in half by Florence's band when the child goes down into the town.

## The plan's stops for a yes

The stops were not taken, so the answers are given here. The sample world from above: yes. The band with nine buttons and the leave button on one row at both sizes: yes. The postcard with the camera `eye [2.5, 6, 29]`, `at [-0.8, 3.4, -2]`, `fov 41`: yes; in all three sets of looks the family's faces are whole, all six places show and the upper right corner is sky. The places moved in `NOTES.md`: yes.

## Answers to the builder's five points

- **The turning outline on "I've finished for now" from the start:** a fault. See change 1.
- **`A3`, `A5` and `A8` are small targets:** a fault. See change 3.
- **No pulsing ring on the free places:** right as built. Up to 47 rings would be noise, and the yellow squares with their dark dashes are plain enough.
- **An animal's sentence clears when that animal leaves:** right as built. Florence must not say that an owl is out when it is day.
- **The stops for a yes:** answered above.

## The changes, most important first

### 1. The turning outline leads to the two best moments and never to the way out (`create.js`)

- Line 55: after `f.leaveButton.classList.add('create-leave')` add `f.leaveButton.classList.remove('next')`, and keep it removed for the whole visit. The button stays yellow and raised.
- In `draw()` (line 54), set the class `next` like this, with two new flags that are false at the start of each visit: the light button `lamp` has `next` while `w.things.length >= 6` and the child has not yet pressed the light button in this visit; the view button `look` has `next` while the light button has been pressed in this visit and the view button has not. At every other time nothing in the creative play has `next`.
- `play.mjs` checks: nothing has the outline at the start; after the sixth thing only the light button has it; after pressing the light button only the view button has it; after pressing that, nothing has it.

### 2. Going down into the town must show the river whole (`world.js`, line 15)

In pictures 15 and 16 the frog, the ducks and the water lilies are cut by the band. Change `DOWN` from `at: [0, 3.1, -1]` to `at: [0, 1.7, -1]`; the eye and the field of view stay.

Test picture: the sample world down in the town, by day and in the evening, at 1280 by 720 and 1366 by 768. It passes when the frog, both ducks and every lily are whole above the band and the school's flag is inside the picture and not under a button. If it fails, the builder may set that one figure anywhere from 1.4 to 2.2 and reports the value; nothing else.

### 3. Take away the three places that hide behind trees (`spots.js`)

Remove `A3`, `A5` and `A8` from `SPOTS2` (filter them out after the `.map`). Row A then has nine places and the whole play has 50, with 44 on the ground. `sound()` in `create.js` already drops a thing at a place that does not exist. The sample world does not use them. Correct "53" and "47" wherever they stand in comments, `NOTES.md` and the checks of `play.mjs`. The rabbit's rule needs no change, because `beside` is worked out from the places that remain; `A4` then has no neighbour on its left, which is right.

### 4. The chosen thing must show at a glance (`create.css`, line 5)

In pictures 02 and 09 the chosen button differs only by a missing shadow. Change `#tray.create-tray .tok.mini.on { box-shadow: 0 0 0 var(--ui-ink); }` to `#tray.create-tray .tok.mini.on, #tray.create-tray .tok.mini.on:hover { box-shadow: inset 0 0 0 4px var(--ui-ink); transform: translateY(5px); }`.

Test picture: "Flower bed" chosen at both sizes. It passes when the chosen button can be named after one second.

### 5. The town goes on answering (`world.js`, line 45, in `visitorsOf`)

- Birds: `woods.slice(0, 5)` becomes `woods.slice(0, 12)`.
- Butterflies: `of('flowers').slice(0, 4)` becomes `of('flowers').slice(0, 8)`.
- Neighbours: `of('bench').slice(0, 4)` becomes `of('bench').slice(0, 8)`.

The bird's colour and the neighbour's shirt already come from the place's number, so they vary. Nothing else changes: still one rabbit, one frog, one pair of ducks and one owl, and Florence's sentence still comes only the first time each kind arrives in a visit.

### 6. "Take back" shows what it can take, and Florence says how

- `world.js`, `showMarks` (line 67): when `kind` is `'back'`, show the yellow mark of every place that holds a thing and hide the marks of the free places. `create.js`, in `choose` and in `go`: call `W.marks('back')` where it now calls `W.marks(null)` for the tool `back` while the view is from above.
- `create.js`: while "Take back" is chosen, Florence's band holds the new sentence `R-take-how`. When another thing is chosen, or the view goes down into the town, the band goes back to what it held before.
- Test picture: the sample world with "Take back" chosen. It passes when every placed thing has a yellow mark under it and no free place has one.

### 7. Fireflies by the water in the evening (`world.js`), only after changes 1 to 6 are done and pass

- A new visitor `fireflies`: in the evening (`w.light === 1`), over each of the first three water lilies. In `visitorsOf` add `if (w.light === 1) lily.slice(0, 3).forEach(([at]) => out.push(['fireflies', at]));`.
- Its shape: three small blocks 0.14 across, colour `#f6ff8a`, with the glowing material that the owl's eyes use (`GL(hot('#f6ff8a', 2.4))`), no shadow. They move as the butterflies do, in a ring of radius 0.8 at heights from 0.6 to 1.4 over the lily, each a third of a turn apart, one turn in 6 seconds, and each fades between full size and 0.4 of its size once every 1.5 seconds.
- Its sound in `NOTE`: `beep(1400, 0.04, 'sine')`. A click makes them scatter 0.5 outwards and come back in 0.6 seconds, as a toy, with no lure and no yellow.
- Florence's sentence the first time in a visit: `R-visit-firefly`. As for the owl, the sentence gives way to the first sentence when it is day again.
- The sample world already has three lilies, so it needs no change. Add one close picture, `fireflies-close`, to `play.mjs` after the owl's.

### 8. The pictures and the sheets

Run the play at 1280 by 720 and at 1366 by 768 again, make `sheet.jpg` and `sheet-1366.jpg` again, and make the three postcards again only to confirm that they have not changed (nothing above touches `photo.js`).

## Looked at and left as it is

- The row of four small yellow buttons at the top right and the round map button: each can be pressed and each looks it.
- The quiet rings round the six places: they can be clicked to change colour.
- The view from above keeps the frog and the ducks whole at both sizes, close to the bottom edge. It stays.
- The animals drawn larger than life: right, they must be seen from above.
- The question about the two worlds and the question of "Start again": clear.

## What was and was not checked

- Checked from pictures: both sheets, the three sets of looks by day and in the evening, one postcard at full size, and pictures 02, 09, 13, 15, 16 and 21 at full size.
- Not checked: nothing was run. The figure of change 2 is worked out from the camera's angles and must be proved by its test picture. Movement, sound and the glow were not judged.

## Words needed

For the Sonnet writer, with the house rules in `tools/text/prompt.md` and the owner's word rules. Both go into `../PART-2-WORDS-WRITTEN.md` and reach `words-part2.js` through `make-words.mjs`.

| Id | Where it stands | What it must say | Limit |
|---|---|---|---|
| `R-take-how` | Florence's band, on one line, while "Take back" is chosen | That a click on one of the things the child has put in the town takes it away again. It is an instruction, in Florence's voice, and judges nothing. It must use the words "take" or "take back" so that it matches the button. | One sentence, at most 70 characters |
| `R-visit-firefly` | Florence's band, on one line, the first time in a visit that fireflies come | That it is evening and fireflies have come out by the water lilies, and one true thing about why (real fireflies glow at dusk and live in damp places near water). It follows the pattern of the other `R-visit-` sentences, most of all `R-visit-owl`. It must be true of real fireflies, because Florence is never wrong; the writer checks the fact. | One or two short sentences, at most 85 characters in all |
