# Nook's Clue Chain: the builder's notes

## What the level is (15 December 2026)

The level is built in this folder as its brief describes, on the shared house and the level kit: `index.html`, `level.js` (the steps), `core.js` (the hall at 15:00, the people, the stage, the sounds), `machine.js` (the clue machine drawn over the hall: five portholes, five tubes, two chambers, the pan, the bell and the rail), `scenes.js` (the five small porthole scenes, working and going wrong) and `level.css`. `play.mjs` plays it with the mouse and takes pictures.

The house's clue machine rules (`chainRun` in `house/nook.js`, the brief's ready-made record in `house/record.js`, and their proofs in `house/nook-check.mjs`) were finished by this level's builder; `nook-check.mjs` printed "all proved".

## How far it has been seen

Only one picture has been taken: the result screen at 1280 by 720 (`pictures/run-20261215-044006-test/01-result.jpg`), with no page errors. It showed the machine working and the counts agreeing, and it showed things overlapping at the foot of the picture and a funnel sentence lying over a chamber. The builder then moved the chambers, the lights loop, the rail, the jar, the mark and the porthole plates. The next picture command was refused by the Mac's safety check, so none of those changes, and none of the sample path, the corked run or the 1366 by 768 screens, has been seen. The commands are in `HANDOVER.md` under "Nook's Clue Chain".

## The four questions

1. **Is it long enough?** By its parts it should be: a first run of about nine seconds, working backwards through at least three marbles, three instruction pages, fitting by hand, and at least two tests of about nine seconds and four and a half seconds, with looking closer after each. It has not been played whole, so the builder cannot say how many minutes it takes.
2. **Does it need more activities or scenes?** Every step of the brief is built. Until the level has been played and seen, the builder cannot say whether anything more is needed, and adding any would be a design decision that belongs to the director.
3. **Am I proud of it?** Not yet. The one picture seen had real faults of layout, and the repairs to them have not been seen. The builder would not call the level finished before the sample path has been played and looked at.
4. **Am I impressed by the experience?** The builder cannot say: the marbles rolling and joining, the bell, the split marbles and the end walk have not been seen moving.

## What is still wrong or unchecked

- Nothing after the first test picture has been seen (see above). In particular: whether the moved chambers and tubes can be followed by eye, whether the funnel sentences under the tube tops now clear the chambers, whether the rail, the jar, the "funnels left" words, the jobs sign and the mark are clear of each other, and whether the device card, Nook's bubble and a discovery slip cover nothing pressable.
- Drag and click-then-click have been checked only by reading the code. On the third instruction page the whole stage now takes presses (it is marked `data-instruct-try`), so that the tube tops answer while the child practises.
- The end, where Teddy and Granny Wren walk to the library door, uses places guessed from the house plan.
- The run's timing was shortened to keep the longest wait near nine seconds; the play script prints the measured wait.
- Four device cards have no "Its job" and "It collected" lines yet (`game/NEW-WORDS.md`).
- The house hat's words ("Nook has 2 clues. Nook tells Dad at 12.") and the teal shapes above the portholes come from the house; the builder did not change them.

## Handover pass, 15 December 2026

A helper played the level three times, played the corked run twice and took the key screens once.

- **The sample path plays from start to end with no page errors, but its count check prints false.** The first run stopped because the script looked for `rail-chain-plates`, which the level names `rail-list`; the script was corrected. The jobs sign was then hidden by a repair of the helper's and was put right. In the last run (`pictures/run-20261215-211729-sample/sheet.jpg`) every step passed; Florence's counts agreed on both tries; the longest wait was 8.6 seconds and the first action came at 8.7 seconds; the discoveries `chain.trace`, `chain.pan` and `chain.quiet` were found; and "Skip the instructions" worked on both sets of pages. The check fails only on presses that only move on (1, where 2 is expected), because the script reads the counts before the last button, which only reloads. The check was not changed.
- **Florence's box was empty** after held sentences; it now falls back to the step's standing sentence (`core.js`, `setFloor`, set at fitting, at each result and after the bell). The jar's words now sit on one line clear of the jar, and the jobs sign sits to the right, clear of the rail.
- **The corked run (`--corks`)** first stopped because a comment in the script had swallowed the loop that drags the corks; the loop was put back on its own line. It then passed with no page errors: `pictures/run-20261215-212107-corks/sheet.jpg`.
- **The key screens at 1366 by 768** gave no page errors: `pictures/run-20261215-212146-at/sheet.jpg`.
- The handed-over test pictures and the handed-over edit (item 1) were not run separately; the whole plays cover them.

Still wrong: on the result, a discovery slip at the top left covers the tops of portholes 1 and 2; the teal half-circles above the portholes are cut off at the top of the picture; at the end the portholes turn into plain teal discs; the jobs sign touches the edge of the pan.
