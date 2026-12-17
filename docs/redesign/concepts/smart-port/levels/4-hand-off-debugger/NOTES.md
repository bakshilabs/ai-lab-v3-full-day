# Hand-off Debugger: builder's notes (15 December 2026)

## How to run it

Open `index.html` through a local web server from the repository root. `?at=` jumps to a moment for pictures: `told1`, `told2`, `told3`, `gate`, `hut`, `crane`, `pads`, `mast`, `tests`, `test`, `mend`, `message`, `through`, `result`, `again`, `plug`, `end`.

The play script plays the brief's sample path, checks the counts, the one turning outline, the overlaps, the pages that must stay still for 30 seconds, the record, and a second play with the skip. Each run writes to a new folder under `pictures/` with a contact sheet `sheet.jpg`.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/levels/4-hand-off-debugger/play.mjs --out=whole1 --size=1280x720
```

Options: `--out`, `--size`, `--at` (a list of moments, pictures only), `--speed` (default 2), `--still` (seconds a page must stay the same, default 30), `--eval`.

## What the level does

1. Finn and Marla stand at the gate; Rumble has stopped and asked. Three pages, the third a try page on Rumble's canister cap.
2. The child walks back along the tube, stop by stop (gate, hut, crane foot, mast), opening each agent's canister. Each card shows what the agent was told, a pale replay of what it did, and what it passed on.
3. At the crane foot the child sends Finn to look at the three pads and finds box 07 on pad 3.
4. The child clicks brass collars on the tube to test one hand-off at a time; the "Lofty to Tally" test shows the message leaves out which box and which pad.
5. The child mends: a spanner on an agent offers that agent's switch, a spanner on the Lofty to Tally collar offers the message slip with four stamps. Then "Send three boxes through the fog".
6. The test of three boxes runs (about 10 seconds, 5 on a repeat). The result gives the evidence first (boxes, the gate in the spyglass), then the three white lines, Florence's sentence and the mark. "Change it again" keeps the earlier tries as buttons; "Keep this change" moves on.
7. The plug: a cold box is warm because Lofty and Tally each think plugging in is the other's job. The child gives the tag to one of them (dragged or clicked); giving it to Marla is answered by "I cannot stand on the quay all day." A short proof plays.
8. The end: box 07 goes on to Priya's lorry, the lorry leaves, and the last button.

## Pictures

Key screens were pictured five times with `--at` (`pictures/stops1`, `stops2`, `steps3`, `steps4`, `steps5`). The last contact sheet that shows most screens is `pictures/steps4/sheet.jpg`; `pictures/steps5/sheet.jpg` shows the result and the plug after the next repairs. The whole play at 1280 by 720 and the key screens at 1366 by 768 were refused by the safety check and have not been run; the commands are in the game's `HANDOVER.md`.

## The four questions

**Is it long enough?** Probably yes, but I cannot say for certain. The brief's path has eight parts with walking, four cards, the pads, tests, mending, a test that can be repeated, and the plug, which should fill its time. I have not timed it, because the whole play has not run.

**Does it need more activities or scenes?** No. It already has more kinds of action than the other levels of the port. What it needs is the whole play and a careful look at it, not more parts.

**Am I proud of it?** Not yet. The parts I have seen are readable and the cards work well, but I have not seen the whole level play through, and the last repairs to the plug picture and the pad words are unseen. I would not call it finished until the whole play has run cleanly and I have looked at every picture.

**Am I impressed by the experience?** Partly. Walking back along the tube with the spyglass showing each agent's face, and the replay on each card, feel like detective work. The crane-foot and plug pictures stand among the yard's box stacks and feel cramped, and the test of three boxes is seen from high up, so Tally's guess is small on the screen.

## What is still wrong or unseen

- The whole play and the 1366 by 768 pictures have not run (refused; see `HANDOVER.md`).
- The plug picture after its last repair has not been seen; two yard boxes stand at its sides and may still hide Marla or Tally.
- The pad words' new rule (a word that would touch the one before goes one line lower) has not been seen.
- In the picture after "Change it again", the tray is crowded: "Change it again" sits above two earlier-try buttons of three lines each, with "Keep this change" below.
- The gate in the spyglass now shows the barrier and a stopped box, but it is small; the dashed teal ring is round the whole spyglass.
- Tally and Beacon are small in the main picture (about 35 to 50 pixels at the mast); the spyglass carries their faces.
- The clock at the gate was moved back; it has not been seen since.
- Several sentences are the nearest written ones (`game/NEW-WORDS.md`, "Hand-off Debugger").
- The shared place was changed in one way: the three empty `clue`s of this level in `port/discoveries.js` were filled with written sentences 22 to 24, which finishes something left unfinished.
