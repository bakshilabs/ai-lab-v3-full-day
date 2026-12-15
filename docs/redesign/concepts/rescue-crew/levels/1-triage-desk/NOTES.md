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
