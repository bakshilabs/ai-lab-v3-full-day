# Notes: Sky Rules (level 3 of Sky Routes)

This level is built from `BRIEF.md` in this folder, on the shared town in `../../district/` and the kit in `../../../level-kit/`. All the words on screen are the brief's words, and they are placeholders, as the corner label says. Choices that the brief did not make are in `QUESTIONS.md`.

## What is in this folder

- `index.html` is the page, with the band's styles.
- `level.js` is the level: the town, the painting of no-fly squares, the gap slider, the two heights, the three waves of flights, the pins, the result card, the list of earlier tests and the end.
- `model.js` works out every test without drawing anything: the ways round the painted squares, the meetings, the waits, the close calls, the late flights and the result rows. `check-model.mjs` checks the numbers under "What to expect" in the brief.
- `play.mjs` plays the level in the pre-installed Chromium, with real mouse presses, moves and drags, and saves a picture of each step.
- `sheet.mjs` makes a contact sheet of one folder of pictures.

## How to run the checks

Each command is run from this folder, one at a time, because they all use port 8824.

- `node check-model.mjs` prints the numbers of each test and says yes or no to every line of "What to expect".
- `node play.mjs` plays the sample path and saves `pictures/play/`.
- `node play.mjs --again` plays the sample path, shows earlier tests again and presses a square that cannot be painted (`pictures/play-again/`).
- `node play.mjs --vary` is the second check: from the kept rules, it changes one rule at a time with the mouse and says whether each result differs from the sample rules (`pictures/vary/`).
- `node play.mjs --feel` takes the pictures of Part B at a slowed speed (`pictures/feel/`).
- `node play.mjs --size 1024x768 --at "name::at=result&paint=4.7&gap=1&heights=1::4000"` takes single pictures with a check of the fit (`pictures/check/`).
- `node sheet.mjs pictures/play 4` makes `pictures/play/sheet.jpg`, and the same for the other folders.

## The four counts and the results

The sample path (`node play.mjs`, run again on 6 December 2026 after the review round) prints `moveOn` 1, `decisions` 16, `longestWait` 10 seconds and `firstAction` about 2 seconds, so all four are within the brief's limits (6 or fewer, 5 or more, 12 or less, and under 30). `moveOn` is 1 rather than the brief's 2 because the script stops on the last screen without pressing its last button. `--again` prints the same counts. `--vary` prints `moveOn` 0, `decisions` 15 and `longestWait` 12 seconds (its test with everyone at one height and a gap of 5, which the model gives as 11.76 seconds), and 4 of its 4 changed rules give a different result from the sample rules. `--feel` prints `decisions` 9 and `longestWait` 9.8 seconds. None of the runs had a page error, and `node check-model.mjs` ends with "every check: yes". The fit check found nothing cut or too small at the build step, the result and the end at 1280 by 720, 1280 by 680 and 1024 by 768.

The three tests of the sample path give these marks: the first test gives a cross, a cross and a tick (the lake and the aeroplanes flown over, 4 close calls, all on time); the second gives a tick, a tick and a cross (4 of 8 on time, with a gap of 20); and the third gives three ticks. The record saved at the end is `{"colour":"orange","pads":[1,3,6],"rules":{"painted":[[10,3],[11,3],[4,7],[10,7],[11,7]],"zones":{"school":true,"lake":true,"planes":true},"extra":0,"gap":5,"heights":2}}`.

The second check (`--vary`) starts from the kept rules and changes one rule at a time with the mouse: it rubs out two squares of the aeroplanes' way in, sets the gap back to 1, puts everyone at one height, and paints a wall of no-fly squares across the middle of the town. All 4 of the 4 changed sets of rules gave a different result from the sample rules: a cross for the aeroplanes, 2 close calls, 5 of 8 on time with two head-on meetings, and longer ways round with different wave lengths.

`node check-model.mjs` says yes to every line of "What to expect". The flying speed is now 29 units a second instead of 28, because the second check found a wave of 12.04 seconds at 28 (see `QUESTIONS.md`, item 11b, which also explains why waves with a gap of 20 can still be longer than 12 seconds).

## The brief's checklist

- **The level opens ready to paint.** Yes: `play/01-opening.jpg`; the first press is possible at once.
- **Painting by click and drag works, and closed squares say why.** Yes: `play/03-school-painted.jpg` is a click, the second rules in `play/09-second-rules.jpg` were painted with a drag, and `play-again/` holds a press on a square that cannot be painted, with its sign.
- **The areas can be found at a glance, and no sign covers an area square or a face.** Yes, with one exception that needs the director: the heron picture sign stands under the step title in the painting view (`QUESTIONS.md`, item 2a). Every other sign was measured clear of every other sign at all three sizes.
- **The numbers come out as written.** Yes: `node check-model.mjs` says yes to every line.
- **Changing any rule changes the result.** Yes: 4 of 4 in `--vary` (`pictures/vary/`).
- **Every event leaves a pin that can be clicked.** Yes: close calls, waits, head-on meetings and flights over an area each leave a pin; `play/08-pin-open.jpg` shows one opened.
- **No wave is longer than 12 seconds.** Yes on the sample path and the second check. No for some rules with a gap of 20, which needs the director (`QUESTIONS.md`, item 11b).
- **Trying again works without limit, and repeats are twice as fast.** Yes: three tests in a row, with earlier tests shown again in `play-again/`; a repeat run is played at double speed.
- **The counts are within their limits.** Yes, as above.
- **Everything fits at the three sizes with no text under 14 pixels.** Yes: `pictures/check/` holds the build, result and end steps at 1280 by 720, 1024 by 768 and 1280 by 680, and the fit check printed "nothing cut or small" for each.
- **The words are exact.** Yes, as far as I could check by reading them against the brief.
- **`play.mjs` and `play.mjs --again` run with no page error.** Yes, and so do `--vary` and `--feel`.

## Part B's checklist

Each line has a picture in `pictures/feel/` (sheet: `pictures/feel/sheet.jpg`). The pictures are taken at three tenths of normal speed, and the short effects are frozen for a moment while each picture is taken; the freeze exists only for the play script.

- [x] **A camera move caught half-way, and no change of step is a cut.** `06-camera-move-into-the-test.jpg`, `14-camera-move-back-to-the-cards.jpg` and `16-camera-move-into-the-test.jpg` show the glide between the painting view and the close view.
- [x] **A press on a thing in the town shows the swell and the ring of sparks.** `03-press-sparks-and-glass-rising.jpg`.
- [ ] **A drag with tilt, shadow and glowing places, a drop with a dust ring, and a wrong drop springing back.** This level has nothing that is dragged and dropped into the town; the only drag is the gap slider's knob in the band. The glowing places of a drag are the yellow outline of the square under the pointer.
- [x] **A close call with the white ring and the camera's lean.** `07-moment-close.jpg`.
- [x] **A good result with the wave of light across the town.** `19-light-wave-from-the-sky-tower.jpg` (the wave is now white and pale blue).
- [x] **Result rows with the first row whole and the next arriving.** `12-result-rows-arriving.jpg`, then `13-result-rows-all-in.jpg`.
- [ ] **A landing with its dust ring and the pad's lights running.** The dust ring is in `10-moment-landing.jpg` and `17-moment-landing.jpg`. The pad's lights do not run, because the shared town gives pads no lights to drive, and I may not change it.
- [x] **The first picture fades in from sky blue, and no picture is white or blank.** `01-fade-in-held-at-sky-blue.jpg` and `02-fade-in-half-way.jpg`; the page behind everything is sky blue.
- [x] **Each moment of wonder is caught in one picture.** The glass of the heights shimmering: `05-heights-shimmer.jpg`. Each flight's ribbon of light: `08-moment-dance.jpg` and `17-moment-landing.jpg`. The head-on half-turn, like a dance step: `08-moment-dance.jpg`. The eight ribbons hanging over the town at the end: `20-end-ribbons-hanging.jpg`. The painted glass rising with a line of light: `03-press-sparks-and-glass-rising.jpg` and `04-glass-risen.jpg`. A place disturbed, with the red tint round the edge: `11-moment-area.jpg`. Added after the review: the low view of the ranger when a flight first crosses the lake, `09-moment-cut.jpg`, and a painted cell pulsing as a flight is turned away beside it, `18-moment-turned.jpg`.
- [x] **The four counts are the same as before, within the limits.** Yes; see above.
- [x] **The notes say which sounds were heard by a person.** None were; see "Sounds".

Not built, because the shared town gives no way to drive them: the pad's rim lights, rotors slowing on landing, flags lifting in the wave of light, the ambient sound, and the school bell on the hour.

## Sounds

No sound in this level was heard by a person. The sounds are the kit's and the district's (`whoosh`, `thud`, the chimes and the hums), and the play script only checks that the page runs without error while they are called. Ambient sound, the school bell on the hour and the music do not exist yet in the district.

## What is still weak

- The heron picture sign is under the step title in the painting view (`QUESTIONS.md`, item 2a).
- With a gap of 20 and one height, the first wave takes 13.5 to 14 seconds (`QUESTIONS.md`, item 11b).
- The landings at the Lakeside stop (behind the Sky Tower) and at the West stop (below the picture in the close view) cannot be seen, so their dust rings are lost. The camera is the director's and stays as it is.
- In the second test, the "Waiting" signs of flights held on the same roof stand in a column, one above the other, and the number signs of craft parked side by side touch each other.
- In the low view of the lake, a sky taxi on its way to the Lakeside stop can pass very close to the camera and cover part of the right side of the picture for a moment (`feel/09-moment-cut.jpg`).
- In the low view of the school, a tree covers the right quarter of the picture.
- The town's light is still a little hazy compared with `district/pictures/high-12.jpg`. The shared town's builder is changing the day light and the glass; this level has not yet been run against that round, because its README did not yet record it.
- At 1024 by 768 the band is 282 pixels high while painting and 274 pixels at the result, a little over a third of the window. At 1280 by 720 both are within a third (237 and 238 pixels).
- No sound has been heard by a person.

## What I did not check

- I did not hear any sound.
- I did not play the level in the joined game, only on its own page.
- I did not test a touch screen; the level is played with a mouse.
- I checked that the words match the brief by reading them, not with a script.
- I checked the second check with four changed sets of rules and the model with thirty, not every possible set of squares.
- I did not check the frame rate on a classroom computer; the pictures are made with software drawing, which is much slower.

## The proud test, round 1

I looked at `pictures/play/sheet.jpg` and `pictures/feel/sheet.jpg` as a child of 8 to 12 would, and compared them with the owner's standard that the pictures and the experience should be immersive, stunning and the best of all the games so far.

1. **Is the level long enough?** Yes. A child sends one sky taxi with no rules, paints no-fly squares, sets the gap and the heights, sends three tests of eight flights, reads each result, opens pins, shows earlier tests again and keeps the rules. The play sheet shows twenty steps, from `01-opening.jpg` to `20-end-later.jpg`.
2. **Does it need more activities or scenes?** No. The three rule cards and the three tests give the child enough to try and compare, and adding a step would be a design decision that is not mine.
3. **Are you proud of your work?** Not yet. Three moments of truth cannot be seen in their own pictures. The white ring of the close call is invisible in `feel/07-moment-close.jpg`, because the picture was taken when the ring was only about 2 units across. The dust ring of a landing cannot be seen in `feel/09-moment-landing.jpg` or `feel/16-moment-landing.jpg`, for the same reason. In `feel/10-moment-area.jpg`, Florence's box is empty, because the picture froze her new sentence at the very start of its fade-in.
4. **Are you impressed by the experience a child will have?** Not yet. The town is now rich and full of life since the shared town's upgrade arrived (`play/01-opening.jpg`), and the ribbons hanging at the end are good (`feel/18-end-ribbons-hanging.jpg`). But the close call, which is the moment the child learns most from, is not yet clear enough.

What stands in the way, and the repairs for round 2: the close-call ring is made larger (it opens to 14 units instead of 9) and faces the camera so that the red glass never hides it, and the Part B pictures are taken later in each moment (1.1 seconds into a close call, 0.8 seconds into a landing and 0.7 seconds into a flight over an area), so that each effect is caught at a size a child would see and Florence's sentence has faded in.

## The proud test, round 2

The repairs of round 1 were made: the close-call ring is larger and faces the camera (`feel/07-moment-close.jpg`), and Florence's sentence is whole in each frozen picture (`feel/11-moment-area.jpg`). Then the director's three points arrived, so I answered again only after them.

1. **Is the level long enough?** Yes, as in round 1 (`play/sheet.jpg`, twenty steps).
2. **Does it need more activities or scenes?** No.
3. **Am I proud of it?** Not yet. The haze greyed the colours, the glass was thick and pink, the band had many lines and small buttons, and the craft were small.
4. **Am I impressed by the experience?** Not yet, for the same reasons.

## The proud test, round 3 (the director's three points)

Round 3 cut the haze to a quarter on this level's camera, made the glass clear with crisp red edges, put the three rules on one control desk with large picture buttons and a lamp on the chosen setting, made "Send the first 3 flights" the largest button, made the result rows larger with their pictures first, and drew the craft 1.6 times larger. Then the independent review arrived and asked for more of the same, so the answers are given after round 4.

## The proud test, round 4 (the review and the director after the review)

What changed: the glass is two thirds as high and half as dense with a bright top rim; the pins are pushed at least 50 pixels apart and show one pin's words at a time; the place signs are hidden while the result's pins are on show; the craft are the shared town's large craft with a light in the fleet's colour and a short glowing trail; the camera glides for two seconds to the teacher or the ranger when a flight first crosses the school or the lake; the band has two rows; and the wave of light of a good result is white and pale blue. The words and the steps are the same, and the four counts are in their limits. After the shared town's review round landed, the level's glass was matched to it: the shared glass is now 20 high, so the level no longer shrinks it a second time, and the faint red floor square of the shared glass is kept instead of being painted solid red. An empty speech bubble that showed for a moment between Florence's sentences during a test is now hidden. Last, on the coordinator's three points: the craft use the shared town's new daytime light (a small spot of the fleet colour and a thin trail with no glow), and nothing in the level adds a glow of its own; a painted square now has a bright thick red rim on the ground, which shows through any building standing in it, and a light red hatch on its floor, and it still swells and settles when painted, so painted squares are plain to tell from the two "Always closed" boxes; and a flight's number sign is moved off a place sign during a test, as the result's pins already were. The sample and again runs were taken after these changes: `moveOn` 1, `decisions` 16, `longestWait` 10 seconds and `firstAction` about 2 seconds, with no page errors.

1. **Is the level long enough?** Yes. The play sheet (`pictures/play/sheet.jpg`) still shows twenty steps, and the two low views add two short scenes among the people (`feel/09-moment-cut.jpg`, `check/r4-low-school.jpg`).
2. **Does it need more activities or scenes?** No. Adding one would be a design decision, and the level already gives the child three rules to try and as many tests as they like.
3. **Am I proud of it?** Yes, with the limits listed under "What is still weak". I am proud of the painting view, where the desk reads as one clear set of controls and the town fills the picture (`check/r4-build.jpg`); of the low view of the teacher before the school with its bell (`check/r4-low-school.jpg`); of the clear red glass over the real town at the result (`feel/19-light-wave-from-the-sky-tower.jpg`); and of the result card, which is one line of Florence's words over three rows that can be read at a glance (`play/07-result-first-test.jpg`).
4. **Am I impressed by the experience?** Yes. A child paints glass on a living town, watches large lit craft draw ribbons across it, is taken down among the people when a flight disturbs them, and then sees on one compact card what their rules did (`feel/sheet.jpg`). It is not yet as rich as it could be, for the reasons under "What is still weak", above all the haze and the landings that happen out of sight; those wait on the shared town and the director's camera.

## Repairs after the played review (6 Dec 2026)

These are repairs only, made for faults 4 and 14 of `REVIEW-played.md`. They are proved by `prove.mjs`, which moves and presses the real mouse at pixel positions at 1280x720 (no test hooks) with a record that has a pad on the school roof. Its pictures and contact sheet are in `pictures/prove/`.

- No card, note or label lies on another. Each frame, after the stage has placed every sign, the place names, the "Always closed" signs, the gap's words, Florence's notes and the "must be able to land" sign are each moved the shortest way clear of the picture signs, the title band and everything placed before them. In the build step they are also kept off the squares of the school, the lake and the aeroplanes' way in. The flights' numbers and then the pins follow, and an open pin's words are moved clear of everything. All 13 pictures report no overlaps.
- Heron Lake is easy to paint. The camera now looks at the town from the south and a little higher, so the lake's two squares are about 25 by 53 pixels each at 1280x720 (before, about 14 by 53 at 1280x680), and no sign covers them. A drag across the lake paints both squares. The band under the town now keeps its height while the child paints, so the town no longer jumps under the pointer when Florence's words change (this had made a press land on the square behind the one under the pointer).
- "Always closed" and the school with a pad each have one plain sentence, labelled in the code as placeholder words added after the played review: "No drone may fly over these tall towers." and "No drone may fly over the runway." under each closed sign, and "One of your landing pads is on the school roof, so the school cannot be closed to drones." in Florence's words when a pad is there (and the same for the lake and the aeroplanes' way in).
- On the results, "Kept away" is no longer overprinted by its icons, and the row names are 16 pixels.
- Second played review: the two drones that show the gap, with their label ("1 drone long" and so on), now hang in the sky over the hills on the left instead of over Heron Lake, so the label is never over the lake's squares at any gap. `prove.mjs` logs this for every picture, including a gap of 20. The pin words now say "for 1 second" when the wait is one second.
