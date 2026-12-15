# Search Drone: builder's notes (15 Dec 2026)

## The four questions

**Is it long enough?** Yes, for one level of the hour. The sample play takes about eight minutes with two tries: three opening pages, the slip with its three answers, flying Scout to the marks, going low, photographs in two pictures, sending the sled team, the family scene, the result map with its stops and facts, and a second try. A child who explores every mark will take longer.

**Does it need more activities or scenes?** Not more, but two scenes need finishing. The family scene's framing was poor in the last picture I saw, and my last change to it has not been seen in a picture. The opening shows the rescue team only briefly.

**Am I proud of it?** Not yet fully. I am proud of the flying, going low by holding the mouse, the two pictures and the result map with the team's tracks. I am not proud of the family scene until its new framing has been seen and is good.

**Am I impressed by the experience?** Mostly yes. The choice between Scout's order and the footprints is clear and the second try shows the difference plainly (11:00 with one wasted trip against 10:35 with none). The arrival at the family is the weakest moment.

## What is still wrong

1. The family scene: in the last picture (`pictures/a3/family.jpg`) the hut roof filled the upper left, trees filled the right and the people were small. The camera and the family's places were changed afterwards, but the Mac's check refused the picture command, so the change is unseen. The commands waiting are in `../../HANDOVER.md`.
2. The full play after the last camera changes, the `--second` play and the key screens at 1366x768 have not been run, for the same reason. The last full play (p5, 1280x720) showed no problems.
3. Mark 4's ring is drawn over a building near the car park in the opening view.
4. The opening only briefly shows the rescue team.
5. Several sentences are made from the brief's patterns until the writer supplies them (`../../game/NEW-WORDS.md`), and marks 2 and 5 have no "look closer" sentence.
6. `sourceCard` is imported in `level.js` but no longer used.

## Handover pass (15 Dec 2026)

Nothing in this level was played or changed in this pass. The Mac's safety check refused the first two handed-over commands, exactly as written in `../../HANDOVER.md` (`--run=a4 --at=family` and `--run=p6`), and they were not reworded or retried. The family scene's new framing, the full play after the last camera changes, the `--second` play and the key screens at 1366 by 768 are therefore still unseen, and the list above still stands. The last full play that ran is still p5 (`pictures/p5/sheet.jpg`).

## Repair pass (15 Dec 2026, later)

Since the pass above, `--run=p6` was run (it passed) and `--run=p7 --second` was run (it failed on the second play with "FAILED no target answer:look": the step stayed "slip" after the script clicked Scout's slip).

**Cause.** On the second play "Skip the instructions" brings the slip in at once, and the slip prints itself in for 1.2 seconds (`level.css`, `sd-print`, a `clip-path` that uncovers it from the top down). The part of the slip that is not yet uncovered does not take clicks, so a click on the middle of a slip that is still printing goes to the picture underneath and is lost. The script clicked about a third of a second after the slip appeared (`pictures/p7/40-slip.jpg` shows it half printed). A child who clicks quickly would lose the click in the same way, so the fault was in the level, not the script.

**Repair** (`level.js`, beside the slip): while the step is "slip", a click anywhere inside the slip's box opens it, even where the slip has not yet printed. The look and the print-in are unchanged, and the play script was not changed.

**Plays after the repair.** `--run=p8 --second` passes with no problems (54 pictures, `pictures/p8/sheet.jpg`); both plays end with a tick, the three discoveries come once each, and the second play offers "Skip the instructions" on both runs of instruction pages. The key screens at 1366 by 768 were taken as handed over (`--run=k1 --size=1366x768 --at=fly,low-1,low-3,low-4,result,mark,end`), with no problems (`pictures/k1/sheet.jpg`).

**Seen in the pictures and still open** (for the director or the writer, not repaired here): the play prints "nobody is speaking" at several low looks (the band is empty while Scout is low); the result's fact reads "The sled team made 0 trips that were not needed." when no trip was wasted (the sentence for 0 is listed in `../../game/NEW-WORDS.md`); at 1366 by 768 the marks' signs and the line "The sled team went only where it was needed" are white words over white snow near the top of the picture and are hard to read. Items 3 to 6 of "What is still wrong" above still stand; items 1 and 2 are answered by p8 and k1 in that the family scene's new framing has now been pictured (`pictures/p8/21-family.jpg`) and the plays have run; whether the framing is good is for the director to judge.
