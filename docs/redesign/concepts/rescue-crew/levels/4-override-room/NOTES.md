# Override Room: builder's notes

The level is built as `BRIEF.md` says, on the conventions of levels 1 to 3: `index.html`, `level.js` (the steps, the words and the record), `level.css` (the paper on the table, the lever, the results), `scene.js` (the Override Room in the shared valley and the round pictures outside) and `play.mjs` (the play script).

## How to run the play

Each run writes its pictures and `sheet.jpg` to `pictures/<run>/` and prints "no problems" or the list of problems at the end. Use a new run name each time.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/4-override-room/play.mjs --run=r7 --second
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/4-override-room/play.mjs --run=k1 --size=1366x768
```

`--second` plays the level again afterwards and checks that the instructions can be skipped. `--at=<address>[,<address>...]` takes single pictures; the addresses are listed at the top of `index.html`.

## What the play checks

The first instruction page is left alone for 30 seconds and nothing may happen. "Show me" moves the handle to "Go ahead" and back and gives no answer; dragging the handle to a notch and back gives no answer. In every result the time in the fact equals the wall clock. The sample path checks the times 15:30 (the bridge, Go ahead), 15:00 (the bridge again, Change it, link 2 named), 15:05 (the lane, Go ahead), 15:50 (Brook House, Change it), 15:25 (the lane again, Change it anyway) and 14:55 (the lane, Go ahead). The three discoveries come in the order link, question, reason, each once. Only one thing has the turning outline at a time, no forbidden word appears, the discovery slip covers no button, and the parts on the table do not overlap.

## Runs

- r1 to r4: building and repairs (59, 20, 20 and 5 problems).
- r5 (`pictures/r5/sheet.jpg`, 1280x720, with `--second`): 63 pictures and 6 problems. The list of the 6 problems scrolled out of what I kept, and the commands that would have shown it again were refused by the Mac (see `../../HANDOVER.md`). In the pictures, the two faults that r4's list named are repaired: the Snow Post card no longer lies over "Look first", and Captain Ife's bubble no longer covers her face at the summary. The record's named link on the bridge's second try is now set only when a broken link snaps, which was r4's last fault; that repair has not been seen in a printed check.
- The key screens at 1366x768 have not been taken: the command was refused by the Mac and waits in `../../HANDOVER.md`.

Counts from r4 (BUILDER-RULES section 8): five presses of a move-on button on the sample path (the brief expects four; the summary adds its own "Finish"), 21 decisions, 26 instruction pages turned, a longest wait of 6 seconds, and a first action at 32.3 seconds because the play waits 30 seconds on purpose (1.9 seconds in the second play).

## What is still wrong

1. The 6 problems of r5 are not known by name. The next run must be looked at before anything else.
2. No picture at 1366x768 has been seen.
3. The links wrap onto two or three lines. The brief wants each on one line at 16 pixels or more, which does not fit three links of about 220 pixels; the words were not shortened (QUESTIONS.md).
4. Tally's dial in the shared model looks like a clock face with hands, which sits badly beside the rule that clocks are digital. It belongs to the shared valley and was not changed.
5. The round picture opens at 340 pixels and not 420, so that it does not cover the lever.
6. Brook House's round picture has no caption, because no sentence has been written for it (NEW-WORDS.md).
7. In the summary the first slip's words were caught half drawn in one picture; it is probably the openable shine passing, but it was not checked.

## The four questions

1. **Is the level long enough?** Yes, on what the play shows. The sample path takes about two and a half minutes at the play's speed, and a child who reads the sources, asks the questions and tries a decision again will take several times as long; the real length has to be found by a child playing it.
2. **Does it need more activities or scenes?** No. Each of the three decisions plays differently (a stuck sensor, old news from a person, two old messages), each has its own round picture outside, and the summary lets the child reopen any decision.
3. **Am I proud of it?** Not yet. The Override Room itself, the lever and the results with their round pictures work and look finished, but I cannot say I am proud of a level whose last run left six problems I could not read and which has not been seen at 1366x768.
4. **Am I impressed by the experience?** Partly. Pulling the lever, watching the broken link snap and the van stop at the drift is a strong moment. The table is crowded while a source card is open, and the links that wrap onto three lines make the first look busier than the brief intends.
