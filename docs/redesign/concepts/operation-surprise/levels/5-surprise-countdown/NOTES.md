# Surprise Countdown: the builder's notes (15 December 2026)

## What is built

The level is written in full from `BRIEF.md` on the shared house and the level kit: `index.html`, `core.js` (the scene, the people, the close-up window, the hall clock, the layer over the picture, the sounds), `level.js` (the three parts, the asks, the endings, the result, the record, the discoveries, the instruction pages and every `?at=` name), `level.css` and `play.mjs`. The rules of the half hour live in `house/nook.js` (`countdownRun`), and `house/nook-check.mjs` proves the brief's seven results; it prints "all proved".

How to run it: open `levels/5-surprise-countdown/index.html` through any local server (the play script serves port 8909). `?record=ready` uses the ready-made record, `?at=<name>` opens any of the brief's 29 names, and `?start=13` starts Nook's hat at 13. The play script's commands are in `../../HANDOVER.md` under "Surprise Countdown".

## What was checked, and what was not

- `node --check` passes for `core.js`, `level.js` and `play.mjs`, and `house/nook-check.mjs` proves every rule of the level.
- **No picture has been taken.** The first test picture was refused by the Mac's safety check (HANDOVER.md), and the builder did not run any browser command after that. So the level has never been opened in a browser: nothing in it has been seen, no step has been played, and no fault that only shows when the page runs has been found. The three rounds of looking and improving that the task asks for could not be done.
- The four counts (presses that only move on, "Next" presses in pages, decisions, longest wait, first action) are measured by the level and printed by the sample path, but have not been measured.

## The four questions

1. **Is the level long enough?** I cannot say yet. On paper it is about ten minutes: three minutes to get the house ready, the 72-second half hour, the endings and the result, and a second, faster run. But nobody has played it.
2. **Does it need more activities or scenes?** I cannot say until it has been seen. The brief's steps are all built; the one place I already think is thin is the Sun Room, which the camera cannot see, so the record player, the party lights and the blinds happen only in the close-up window (QUESTIONS.md, item 1).
3. **Am I proud of it?** No, not yet. I cannot be proud of a level I have not seen run once. The rules underneath it are proved, and the steps follow the brief closely, but its look and its play are untested.
4. **Am I impressed by the experience?** I cannot answer this honestly without playing it.

## What is still wrong or unknown

- Nothing has been seen in a picture, so the first run of the play script is likely to stop on a fault. The line `FAILED` and the last picture's name will say where.
- The places of the people, Pop's flight, Mr Okoro's walk into the kitchen, the lever, the rings and the bubble beside the close-up window are worked out from the house's plan numbers only, and may stand in the wrong place, behind a wall, or over something else.
- The Sun Room cannot be seen from the camera (QUESTIONS.md, item 1), and the blinds' ring may float over the kitchen.
- Several sentences are missing and use the nearest written words, which read awkwardly in places (game/NEW-WORDS.md, "Surprise Countdown"), above all the lines under an opened result picture.
- The surprise ending has no bicycle helmet for Dad to drop; Dad throws his arms out instead.
- "Dad knew" shows Juno with her hands on her hips, because the people have no folded-arms pose.
- When the ending plays, the people are not walked into the hall from the Sun Room; those who are already in the picture cheer.
- The result pictures are stills taken by the close-up window's camera during the run; with `?at=` the run is fast-forwarded, so those pictures may catch people half-way.
