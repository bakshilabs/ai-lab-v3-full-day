# The closing, "Lights on the water": the builder's notes (16 December 2026)

## What is built

The level is in this folder: `index.html`, `level.js` (the steps), `scene.js` (the balcony at 21:00 and the things that move), `pics.js` (the drawings made from the record), `words.js` (every sentence, from the brief and `../../WORDS-WRITTEN.md`), `level.css`, `play.mjs` (the brief's sample path, three times) and `words-check.mjs` (the sentences for three records, without a browser).

The child clicks the canister at the brass station, reads the Mission Debrief on the flap sheet and its page of notes (both turn both ways, and every evidence card opens large), answers Florence's three questions (hint, other answers, "Go on" and "Skip the questions" all work), keeps the fact card or reads Florence's one sentence, meets the three jobs, opens the photograph of box 07 under the clock tower, clicks Beacon's lamp as Kittiwake leaves, and goes to the world map. The record field `close` is `{ seen: true, quiz: [q1, q2, q3] }`.

## How far it was seen

Only the opening step and two early versions of the lamp and end views were pictured (`pictures/t1` to `t3`) before the Mac's safety check refused the builder's picture command. After that the builder only edited code. The debrief, the notes, the questions, the card, the jobs and the photograph have never been pictured, and the three whole plays have not run. The commands are in `../../HANDOVER.md` under "The closing". `words-check.mjs` passes: every figure in the sentences is the record's own for the ready-made, the poorest and the "asked everything" records, and no poor result is praised.

## The four questions

1. **Is it long enough?** I cannot say yet. The steps are all there and the counts are made to match the brief (6 presses that only move on, 4 decisions, the longest wait 6 seconds), but no whole play has run, so I have not measured the time.
2. **Does it need more activities or scenes?** Not more; the brief's nine steps are enough for a closing. What it needs first is to be seen: the lamp and end views have to hold Beacon, Kittiwake and the blue lamps well.
3. **Am I proud of it?** Not yet. The balcony at night looks good in the one picture I have, but most of the level has not been seen, and the large dark pennants across the top left of the balcony view spoil it a little.
4. **Am I impressed by the experience?** Not yet, for the same reason: I have not seen it played.

## What is still wrong or unknown

- The lamp view and the end view have been changed in code and not seen. In the last picture the lamp's ring was below the picture.
- Finn cannot be seen in the end view (QUESTIONS 102).
- The port's pennants cross the top left of the balcony view (QUESTIONS 105).
- The board, its page of notes and the three question sheets have never been pictured, so their sizes, the one-sheet rule and words under 14 pixels are unchecked.
- The joined game's `game/play.mjs` and `game/quiz-check.mjs` must be told about the closing: its steps, its `?at=` names and the `window.port.targets` names used by `play.mjs`.
