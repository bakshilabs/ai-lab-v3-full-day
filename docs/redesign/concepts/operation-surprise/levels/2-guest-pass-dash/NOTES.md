# Guest Pass Dash: builder's notes

## What was built

The level is `index.html` with `level.js` (the steps), `core.js` (the scene, the visitors, the doors, the hall clock, the glow, the close-up window and small helpers), `passes.js` (the rules), `walk.js` (the rules turned into paths through the house and a timetable for the 12-second afternoon), `level.css`, `passes-check.mjs` (a Node run that proves the brief's "results that must come out" over every one of the 531,441 sets of bands) and `play.mjs` (the sample path from the brief, the key screens by `?at=`, and small checks).

The last whole play at 1280 by 720 passed with no page errors: `pictures/run-20261215-024801-sample/sheet.jpg`. The key screens at 1366 by 768: `pictures/run-20261215-024542-at/sheet.jpg`. In the last play, Florence's counts equalled the sentences under the portraits on both tries, all three discoveries were found, "Skip the instructions" showed and worked on a second visit, and the record was written.

One shared file was changed: `house/nook.js`. The house builder left the two clue cards of this level without words and left `passesClues` as a first model (HANDOVER item 2, QUESTIONS item 6). The cards now carry the brief's words, and `passesClues` gives `trolley-map` for Trolley and `drone-photos` for Pop whenever their band opens the whole ground floor or more, whatever its length, as the brief's rules say. `house/nook-check.mjs` still proves its table.

## The four questions, answered honestly

1. **Is the level long enough?** Yes, roughly. A first play along the sample path, with two tries, takes about seven minutes, which is what the brief asks for. A child who gives every visitor the fitting band at the first try will finish in about four minutes.
2. **Does it need more activities or scenes?** No new activities. The brief's steps are all there. What it needs is more clarity in the ones it has (see below), not more of them.
3. **Am I proud of it?** Not yet fully. The rules, the trails, Tuesday night, the result with its evidence and the second try work well and read clearly. But the visitors on the porch are far smaller than the brief asks (about 45 pixels, not 170), their overlays crowd each other, and the end scene does not yet show the guests in the Sun Room well.
4. **Am I impressed by the experience?** Partly. Watching six trails appear and then lighting one at a time is satisfying, and the night picture is a good surprise. The porch is the weak part: it is busy and small.

## What is still wrong

- **People are small.** The brief asks for 170 pixels on the porch and 90 inside; with the whole ground floor in the 524-pixel-high picture, the visitors are about 45 to 55 pixels tall even though they are drawn 1.7 times larger with heads 1.5 times larger. The close-up window carries the faces. This is the house's own question 5.
- **The porch is crowded.** Five visitors, their rings, the picture of the room each needs and the band each wears all sit in a small space at the bottom of the picture. Nothing covers a press target, but it is busy.
- **The end scene.** The guests stand in the Sun Room at the top of the picture, small, behind its glass walls; the close-up window then shows them through the glass and the picture is muddled. Juno's list is drawn small at the right so that it does not cover the Sun Room.
- **The hall clock** is partly hidden by the hall's hanging lamp in some frames; its figures can be read.
- **The length chips** open well above the visitor's head, over the middle of the house, so that they never cover the band tray or another visitor; they are not "beside" the visitor as the brief says.
- **The record's `first` and `kept`** also hold a copy of the bands (`bands`), which the brief's record does not list. It is harmless but not exact. The command that would have removed it was refused by the permission check and was not tried again; it is in `../../HANDOVER.md` under "Guest Pass Dash".
- **Florence's box is empty** after the child's first press on the porch, because her held sentence clears on the next press, as the brief says; it looks bare.
- **Portraits** in the result are pictures taken by the close-up camera on the porch; Pop's and the cousins' are less clear than the others.
- Words that the writer still has to supply are listed in `../../game/NEW-WORDS.md` under "Guest Pass Dash".

## Handover pass, 15 December 2026

A helper played the level twice and took the key screens once.

- **The sample path passes** with no page errors. The first run (`pictures/run-20261215-210441-sample/`) passed as it was. Florence's box was empty after the first press on the porch, so the visitors' sentence after the trolley is now said in the box and not held (`level.js`, in `afterTrolley`). The second run passed too: `pictures/run-20261215-210714-sample/sheet.jpg`. Counts: presses that only move on 1, pages 6, decisions 37, longest wait 12 seconds, first action at 8.6 seconds. Florence's counts equalled the sentences on both tries, all three discoveries were found, and "Skip the instructions" worked.
- **The key screens at 1366 by 768** gave no page errors: `pictures/run-20261215-210927-at/sheet.jpg`.
- The handed-over edit that would remove `bands` from the record was not run: it is a change to code that the Mac's safety check had refused, not a play or picture command.

Still wrong: at `?at=length` Florence's box is empty; at `?at=end` no last button and no list show; the porch is crowded, the rings overlap each other and people are small (as above); the record's `first` and `kept` still hold `bands`.
