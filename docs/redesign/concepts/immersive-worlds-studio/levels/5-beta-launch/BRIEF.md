# Level 5: Beta Launch

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 6 minutes. Port 9626.

## What this level is for

Tunde walks the world the way its makers meant it to be walked, and it works perfectly. Then five visitors go in together, and their trails on the floor look nothing like his: they queue, some give up, they miss a new thing nobody explained, and two of them wave at a decoration. The child runs the test backwards and forwards with a handle, carries each visitor's note to the place it is about, changes one thing there, and runs the test again to see whether it truly got better.

The record: "Run the experience with a small group of simulated visitors. Watch where they pause, misunderstand an object or miss a key activity. Review the feedback board, change one design feature and run the test again." "A creator cannot assume that an experience works just because it works for the person who built it."

## Place, camera, time and light

- **The Gallery in the late afternoon.** The camera stands on the iron walkway at the east end of the hall, 5 units above the floor, looking west down the whole Stage to the Gate and the tall doors beyond, through which low golden light comes. The beams of the skylights are long and amber and lie almost along the hall. The world glows more strongly as the daylight weakens.
- **In the foreground:** the Gallery's iron rail runs across the bottom of the picture, and set into its top is a brass slot with the replay handle. At the left Marisol leans on the rail, seen from the waist up, at least 280 pixels tall, pointing down at things. At the right a line is strung between two posts of the Gallery, and the visitors' notes hang on it with wooden pegs.
- **The Stage** fills the middle of the picture, seen from above and behind the Way Out. People on it are small, 48 to 70 pixels tall; this is one of the two wide views of the game. A round lens on a stalk on the rail, the Gallery glass, shows whoever the pointer is nearest to, large, in a circle 150 pixels across at the upper left of the Stage, so that faces are still seen.
- The camera does not move in this level.

## What is alive before the child does anything

The amber beams and their dust. The world's glow and movement. Marisol taps the rail. Tunde, small, stretches at the Gate like a runner. The five visitors wait outside the Gate, jostling. The notes' pegs swing on the empty line. Biscuit is asleep in a corner with one lamp blinking.

## The arrangement in the picture of 1280 by 524

- Marisol: 10 to 200 across, 210 to 524 down.
- The Stage: 230 to 930 across, 95 to 420 down, the Way Out nearest and the Gate farthest.
- The Gallery glass: a circle from 240 to 390 across and 100 to 250 down. It only shows; it cannot be pressed.
- The rail: 0 to 1280 across, 440 to 524 down. The brass slot runs from 300 to 900 across at 470 down, and the replay handle is a yellow knob 64 pixels across on it. A small digital clock of the run, in seconds, stands as white figures above the handle (W-BL20).
- The line of notes: 965 to 1265 across, 105 to 250 down, five notes each 54 pixels wide and 70 tall with a small portrait and a yellow edge. Under it, from 265 to 500, the run strip: one row for each run, with its three figures.
- The tray: "Pause" during a run, [send Tunde], [open the Gate], [run it again], and the story button at the right end.

## The numbers, in `studio/crowd-model.js`

- **The five** are Lena, Grandpa Emrys, Jun, Hamza and Ottilie. They enter 3 seconds apart, in that order, and each walks the child's own layout by the rules of `visitor-model.js`. Hamza weighs things as Jun does and Ottilie as Grandpa Emrys does, and Ottilie's pace is 1.0. Each uses the stops in the ways fitted in level 4.
- **A stop holds one visitor at a time, for 6 seconds.** A visitor who arrives while it is in use waits beside it. A visitor who has waited 8 seconds walks on without using it.
- **Tunde's surprise.** Overnight Tunde has added one new thing with no lamp, no sign and no picture of how to use it, on the first free square beside the path after the Gate (in the Rainforest it is a thunder drum). Nobody uses it. Lena hits it as she passes, the wrong way, and nothing happens; the others slow, look and walk on. Each of these is a question mark.
- **The decoration.** The tall piece of scenery nearest to the path is taken for a stop by Jun and by Hamza, who each stand and wave at it for 4 seconds. Each is a question mark.
- **Tunde's own walk** uses every stop, the surprise included, in 20 seconds, with no wait.

**The changes.** At a place where a note is pinned, three ghosts of changes stand. Only one change is tried in a run.

| Place | Ghost 1 | Ghost 2 | Ghost 3 |
|---|---|---|---|
| A stop with a queue | A second one beside it: it holds two at a time. | Something to watch while waiting: visitors wait up to 16 seconds. | Bigger and brighter: it holds one for 9 seconds. |
| Tunde's surprise | A picture of how to use it: everybody uses it, for 4 seconds. | A lamp: everybody stops at it; Lena still hits it the wrong way. | Bigger and brighter: everybody stops for 3 seconds and nobody uses it. |
| The decoration | Dimmer: nobody waves at it. | Moved two squares back from the path: nobody waves at it. | Bigger and brighter: all five wave at it. |

**The three figures of a run:** visitors who used the star stop, out of 5; seconds of waiting, added up over the five; and question marks.

**Results that must come out** (`model-check.mjs`), for the ready-made world and for both floor plans as first laid with a lamp at each stop: in the first run at least two visitors give up at a stop, nobody uses the surprise, and there are at least 7 question marks; a second one beside the queued stop at least halves the seconds of waiting; something to watch lowers the number who give up and raises the seconds of waiting; a picture at the surprise takes its question marks to none; bigger and brighter makes at least one of the three figures worse at every place; and no run lasts longer than 45 seconds at normal speed.

## Step by step

1. **Page `told-1`.** Marisol's bubble (W-BL1) says that a beta test is a first group of real visitors before opening, and that Tunde will first walk it the way the studio meant. [send Tunde] (W-BL2) has the outline.
2. **`tunde`.** Tunde jogs the route at twice the speed, 10 seconds. He uses every stop; his ribbon is teal and clean; he bows at the Way Out. Marisol claps slowly.
3. **Page `told-2`.** Florence (W-BL3) says that five visitors will now go in together. [open the Gate] (W-BL4) has the outline.
4. **`run-1`.** The five go in. Each has a ribbon of their own colour (never yellow). A waiting pool widens under anybody who stands. Question marks of light stand where a thing was not understood. A visitor who gives up at a stop leaves a short broken end on their ribbon. The Gallery glass shows whoever the pointer is nearest to. As each visitor leaves by the Way Out, their note flutters up and pegs itself on the line. The run takes 30 to 45 seconds; "Pause" is in the tray. When it ends, Tunde's teal ribbon and the five lie together on the floor, and the first row joins the run strip.
5. **`handle`, the page to try.** Florence (W-BL5) asks the child to slide the handle. "Show me". The handle runs the whole test under the child's hand: pushed left it runs backwards, the visitors walk backwards, the ribbons draw back into the Gate and the pools shrink; pushed right it runs forward again. The clock above it counts with it. The handle can be used at any time from now on.
6. **`notes`.** Florence (W-BL6) says that each note is one visitor's own words, and asks the child to carry a note to the place it is about. A click on a note turns it to be read, large, in the visitor's own words (W-BL7 to W-BL11, by case from the run), with the speaker button. As a note is dragged out over the Stage, its writer's ribbon brightens and the others dim, the Gallery glass shows its writer, and when the note is within 60 pixels of that writer's largest pool or of one of their question marks, that place pulses. Dropped there, the note pins itself to the place on a thin stalk of light. The first note pinned makes `beta.traces`. Dropped anywhere else, the note flutters back to the line and Florence states that its writer did not stop there (W-BL12).
7. **`change`.** At a pinned place three ghosts stand, pale and see-through, each turning slowly, each on a yellow ring. The pointer resting on a ghost shows its name (W-BL13). A click on one makes it solid with the materialise effect and the other two fade. A click on a ghost at another pinned place makes that one solid and returns the first to a ghost, because one run tests one change. No ghost has the outline. [run it again] (W-BL14) has the outline once a change is solid.
8. **`run-n`.** The five go in again at twice the speed. A new row joins the run strip under the first, with a small picture of the change at its left. Where a figure is better than the first run's, a small arrow points the good way beside it; where it is worse, the other way; marks follow the figures. Florence states the three figures beside the first run's (W-BL15). On the row stands a small still yellow button, [keep this change] (W-BL16).
9. **Trying another.** The child may choose another ghost, at the same place or another, and run again. When two runs with two different changes stand under the first row, `beta.compare` is made. The strip keeps the first row and the three newest.
10. **`kept`.** [keep this change] leaves that change in the world for good; up to three may be kept, each tried on top of the ones kept before. When a kept change's run shows more visitors using the star stop, or fewer seconds of waiting, than the first run, `beta.verify` is made, the five wave up at the Gallery and Marisol turns to the camera with both hands up.
11. **`result`.** After the first kept change, [ready for Opening Day] (W-BL17) stands in the tray with the outline. Florence's sentence is chosen from the record (W-BL18, four cases).

## Which press is the next one

[send Tunde]; [open the Gate]; the handle at `handle`; nothing while notes are carried and ghosts are chosen; [run it again] when a change is solid; [ready for Opening Day] after a change is kept.

## Effects and sounds, by event

| Event | Seen | Heard |
|---|---|---|
| Tunde's walk | One clean teal ribbon | Quick light steps; the working tune with its pulse |
| The five go in | Five ribbons, pools, question marks, broken ends | Mixed steps and wheels; a soft deepening pulse under anybody who waits; the low strings |
| A visitor gives up | The ribbon's end breaks; they look back once | Two falling notes |
| The handle is slid | The whole test runs under the hand, forwards or backwards | A soft ratchet; steps forwards or backwards; the music bends down in pitch for a moment when pulled back |
| A note arrives | It flutters up from the Way Out and pegs itself | Paper and a peg's click |
| A note is carried | Its writer's ribbon brightens; the right place pulses | Paper flutter; a clear chime over the writer's ribbon |
| A note is pinned | The stalk of light; three ghosts rise | A pin's tap; three soft glass notes |
| A ghost is made solid | The materialise effect, short | The short run of glass notes |
| A run is better | The good arrows; the pools smaller | The kit's ding |
| A run is worse | The other arrows; larger pools | Nod's bending note, borrowed, once |

## The moment a child would tell a friend about

Pulling the handle back and watching five people walk backwards out of your world while their trails roll up behind them.

## Discoveries (each once only)

- `beta.traces`: step 6. `at` is the pinned note.
- `beta.compare`: step 9. `at` is the run strip.
- `beta.verify`: step 10. `at` is the kept change.

## What each choice changes

Every kept change stays in the world on the Stage. Tunde's surprise stays, as the child left it. The five notes are pinned to the Feedback Wall, each with the place it was about (`studio/wall.js`).

## The record

`beta: { pinned, kept, runs, first, shown }`, where `runs` is the list of rows `{ change, star, waiting, questions }` and `first` and `shown` are rows. Ready-made: the notes of Grandpa Emrys and Lena pinned; a second one beside the first stop kept, then a picture at the surprise kept; first run 3 of 5, 34 seconds and 9 question marks; shown run 5 of 5, 8 seconds and 2.

## The counts expected

`moveOn` 5, `decisions` at least 5, `nexts` 0 beyond the two pages, `firstAction` within 30 seconds, `longestWait` at most 12 seconds apart from the first run, which has "Pause" and the Gallery glass to look through.

## The sample path for `play.mjs`

[send Tunde]; [open the Gate]; the handle to the left end and back; Grandpa Emrys's note read and carried to his pool; bigger and brighter; [run it again]; a second one beside it; [run it again]; [keep this change]; Lena's note to the surprise; a picture; [run it again]; [keep this change]; [ready for Opening Day]; the story button. A second path, `--careless`, drops every note on the wrong place, slides the handle during a run, keeps bigger and brighter, and goes on.

## Names for `?at=`

`told-1`, `tunde`, `told-2`, `run-1`, `run-1-end`, `handle`, `notes`, `note-open`, `carried`, `pinned`, `change`, `run-n`, `compared`, `kept`, `result`.

## Finished when (each with a picture at both sizes)

1. The Gallery view at rest: amber light along the hall, the world glowing, the rail and Marisol near, the Gate far, and haze between.
2. The end of the first run with Tunde's ribbon and the five lying together, each ribbon told from the others by more than colour (each has its own small shape repeated along it).
3. The handle at a quarter, a half and three quarters of the run, with the clock's figures and the ribbons at those lengths.
4. A note mid-carry with its writer's ribbon bright and the right place pulsing, and the Gallery glass showing a face at 150 pixels.
5. Three ghosts at a place, and one made solid.
6. Three rows on the run strip with their figures, arrows and marks, the figures before the marks.
7. No note, ghost or pinned place lies under the rail, the Gallery glass, the run strip or the top strip, in the hub and in the trail.
8. `mouse.mjs` slides the handle, carries a note and clicks a ghost with the real mouse.
9. The model's results come out.

## The three things most likely to go wrong

1. People at 48 pixels may not read as people. The Gallery glass must work from the first moment, and the builder pictures it over the smallest visitor.
2. A pinned place at the far end of the Stage, by the Gate, is small, and three ghosts there may overlap. Ghosts stand in a fan above the place, each at least 60 pixels from the next on the screen, whatever the distance.
3. Running time backwards needs the model to be a recording, not a live run. A run is computed once, whole, and the handle only reads it.
