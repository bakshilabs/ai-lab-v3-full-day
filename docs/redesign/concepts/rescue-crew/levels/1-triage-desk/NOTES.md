# Triage Desk: the builder's notes

The level is built from `BRIEF.md` on the shared valley (`../../valley/`), the level kit, the instruction pages, the discovery glass and the pressable look. The files are `index.html`, `level.js` (the steps, the words, dragging, the record and the discoveries), `scene.js` (the 3D picture: where the six things stand, the two views, the plough and the truck, and the round pictures of the six places), `level.css` and `play.mjs`. `probe.mjs` is a small check that the builder used to find why "Send the crew out" did not answer a click.

## How the level was checked

The whole sample path was played at 1280 by 720 with `play.mjs` (run `r4`, contact sheet `pictures/r4/sheet.jpg`): all six calls, Tally's slip and its source, three ring-backs with "Show me", hanging the cards in Tally's order, the test with "Pause" and "Carry on", the round picture of 3 Pine Row, "Try the morning again", the side-by-side swap, the second test, showing the first try again, and the end. The three discoveries came in the brief's order (`triage.ask`, `triage.sidebyside`, `triage.need`), there was never more than one next press, and no forbidden word appeared. After that, three things were changed (the step under the telephones, the place of the round pictures and the mark, and how the longest wait is counted) and checked in single pictures (`pictures/t5/`). Run `r5` played the first morning again up to the ring-backs on the second play, where the play script itself was wrong; the script was then repaired, but the Mac's check refused the next whole play (see `../../HANDOVER.md`, "Triage Desk"). The key screens at 1366 by 768 have not been taken.

## The four questions

**Is it long enough?** Mostly yes. The first play of the sample path took about 90 seconds of script time, which is about six to eight minutes for a child who reads each report and thinks about the hooks. Two mornings are the natural length.

**Does it need more activities or scenes?** No new activity is needed; the brief's steps are all there. The scene would gain most from better ringing things (see below) and from seeing the plough and the truck on the road during the test, which is hard to see behind Maple at the glass.

**Am I proud of it?** Not yet. The flow, the cards, the rails and the result read clearly, but the six ringing things on the desk do not look like telephones and lamps from the seat, and the whole play after the last changes has not been seen.

**Am I impressed by the experience?** Partly. Answering, ringing back and hanging the cards feel like real desk work, and the round pictures with their times make the morning's consequence plain. The opening picture is weaker than the rest.

## What is still wrong

1. The radio and the two sensor lamps near the seat look like dark boxes with brown domes, and the three telephones on the step are small and partly hidden by their plates. They are the shared station's models, sized to about 104 pixels.
2. The whole play after the last round of changes, the second play with "Skip the instructions", and the key screens at 1366 by 768 have not been run, because the Mac refused the command.
3. During the test the plough and the truck are hard to see; Maple fills the middle of the glass.
4. On the sample path's second morning, ringing back B and D does nothing, because their answers were learned on the first morning (question 1 in `../../QUESTIONS.md`).
5. Some sentences are made by the builder from the brief's examples (listed in `../../game/NEW-WORDS.md`) and need the writer.
6. Brook House's blankets cannot be shown; the shared people have no blanket.
7. A ringing telephone jiggles by the same amount whatever its size; the change that would scale it was refused and left out.

## Handover pass (15 Dec 2026)

The handed-over whole play was run as it stood (`--run=r7 --second`) and passed with no problems, but its pictures showed three faults, which were repaired:

1. Dragging a token or a card selected the words on the cards, which then showed a blue highlight. `level.css` now sets `user-select: none` on the layer over the picture.
2. Three of the six round pictures were flat or dark (Brook House showed a bare wall, the tree a dark blue patch, the barn a flat green wall), because their cameras were written as plain heights and ended below the valley's ground. `scene.js` (`snap`) now keeps the eye at least 1.5 above the ground and the look-point at least 0.6 above it. Brook House now shows a resident with the thermometer, and the tree shows Bo by the logs. The barn roof (place F) still shows only a flat wall: its camera is above the ground but looks straight at a wall, and choosing a new camera is a decision for the director.
3. On the first play the token dropped on Mr Finch's card was never rung (the record held only C and F), because the play script dragged while "Show me" was still playing. `play.mjs` now waits until the drawn pointer has finished. The level itself was not changed for this.

After the repairs, `--run=r8 --second` showed one new fault caused by a trial move of the result layout (the discovery slip covered the round pictures); that move was taken back. `--run=r9 --second` then passed with no problems: the record holds A, C and F, the three discoveries come in the brief's order, and the counts are 2 move-on presses, 15 decisions, a longest wait of 8.7 seconds and a first action at 7.3 seconds on the first play (3.5 on the second). Contact sheet: `pictures/r9/sheet.jpg`.

The key screens at 1366 by 768 were taken once (`--run=k1366`, `pictures/k1366/sheet.jpg`). In that run "mark" and "end" caught the morning still running, and the other screens caught the level's name still showing over Tally's slip, because the script waited only 9 and 3.2 seconds. `play.mjs` now waits 17 and 4.5 seconds, but the Mac refused the run that would show it (`--run=k1366b`), so the mark and the end at 1366 by 768 have still not been seen.

Still wrong after this pass:

- On the result screen at 1280 by 720 the "Now we know" cards cover the lower part of the two fact papers (in `pictures/r7/22-mark.jpg` the second line of the Brook House paper is hidden). There is not enough height for the round pictures, the mark, the papers and the cards one under another; moving the round pictures up puts them under the discovery slip. How to lay these out is a decision for the director.
- The barn's round picture (see 2 above).
- While two cards stand side by side, the band still shows the last "Nothing happens there" sentence; the brief gives no sentence for that moment.
- Tally's dial on the shared machine (`valley/machines.js`) is a cream face with figures round the edge and one hand, and at a glance it reads as a clock with hands. It is drawn in the shared valley, which this pass may not change.
- Items 1, 3, 4, 5, 6 and 7 of the list above still stand.
