# Sky Routes, level 6: Your Rule Book (the closing)

This folder holds the closing level of Sky Routes, built from `BRIEF.md` and `../../DIRECTION.md`. All its words are the brief's words, and they are labelled on the page as placeholders.

## How to run it

Serve `docs/redesign/` and open `concepts/sky-routes/levels/6-closing/index.html`. The level reads the record `skyroutes.v1` from the browser's storage, as the earlier levels write it. For testing, `?record=sample` uses the ready-made record of DIRECTION.md (with a sample path for the first flight, see QUESTIONS.md, point 1), and `?record=poor` uses a second record in which every choice is different. `?at=book`, `?at=who` and `?at=jobs` open a later step directly, and `?next=<words>` gives the last button the joined game's words when the level is shown inside a frame.

`node play.mjs` plays the brief's sample path and saves its pictures in `pictures/play/`; `node play.mjs --compare` saves the same screens for both records in `pictures/compare/`; `node play.mjs --frame` checks the last screen inside a frame; and `node play.mjs --at "name::query::ms"` saves single pictures in `pictures/check/`, with `--size 1280x680` or `--size 1024x768` for the other sizes. It uses port 8827 and the pre-installed Playwright Chromium with software WebGL. `node sentences.mjs` prints every sentence the level can make from the record.

## What was checked

The full sample path ran from start to end with no page error, and every picture was looked at. The contact sheet is `pictures/play/sheet.jpg`.

The four counts were moveOn 3, decisions 5, longestWait 6 seconds and firstAction 0 seconds (the night screen needs no action before its button). The record written at the end was `{"whoDecides":["people","people","people","people","autopilot"],"done":true}`.

The two records were compared side by side in `pictures/compare/sheet.jpg`. With the sample record the town is orange, with three pads, five squares of red glass, two heights, the glowing line of the first flight and six rings. With the poor record the town is purple, with three other pads, no glass, one height, no line, and four rings, because there is no zone and no first flight to mark. The rule books differ in colour, in all nine lines and in both boards, and on the last screen the drone has the child's colour and stands on a pad only when the child put one on the Hill Top green.

Fit was checked at 1280 by 720, 1280 by 680 and 1024 by 768 for the night, both rule books, the cards and the last screen (`pictures/check/`, sheet `pictures/check/sizes-sheet.jpg`). The smallest text on show is 14 pixels everywhere, nothing is cut, and the rule book sits between the pills and the band at every size.

Inside a frame, the last button is the joined game's own ("Play again" does not show), the message `{skyRoutes: 'end', part: '6-closing'}` is sent when the drone has gone, and `{skyRoutes: 'next', part: '6-closing'}` is sent when the last button is pressed.

## What was not checked

The level was not played by a person, and nobody but the builder has looked at the pictures. It was not opened inside the real joined game, which does not exist yet, and it was not tested with records written by the real earlier levels, which are being built at the same time. Click-then-click placing of cards was written but not played by `play.mjs`, which drags. Sound was not listened to. The speed on a classroom computer was not measured; on this machine, with software WebGL, the page was ready in about 5 seconds.

## What is weak

- The faint red glass of the no-fly squares is not faint at night. With the glow, the five squares of the sample read as bright red blocks, the brightest things in the town (QUESTIONS.md, point 15). It needs a change in the shared district.
- The town is small in the frame. The brief's circling camera, at a radius of 150 and a height of 95, keeps the whole town in view but leaves a lot of dark land around it.
- From the circling camera the drones read mostly as small white crosses; the child's colour shows chiefly in their trails and on the line.
- An open sign can cover other rings nearby, and the zone's sign can partly cover the plate "Your first flight", until another ring is clicked.
- The rule book's lines are at the 14-pixel minimum at all three sizes, because the nine lines and two boards only just fit above the band.
- On the last screen the family is seen from behind, as the brief asks, and at night they read as dark shapes; their wave is hard to see.
- With a gap of 1, the brief's sentence reads "1 drones' length" (QUESTIONS.md, point 17).

## Decisions the brief did not cover

These are all written out in `QUESTIONS.md`. In short: a sample path for the first flight was added to the sample record; the poor record's colour, licence and days were chosen; painted squares are rebuilt from `fleet.rules` when needed; "the meadow" is lowercased inside a sentence; where the rings go and how they are drawn; the heights of taxis 27 and 28; the clouds are hidden; on the last screen the craft are drawn at size 1, the drones that would land on the family are left out, one tree is hidden and the line of the first flight is hidden; who stands where in the family and where the drone stands; how the far barns and windmill look; the pictures beside the four counts and the drone badge; when the message "end" is sent; how the rule book is sized and Florence's box widened; `--compare` and `--frame` instead of `--again`; and the night look of the faint glass.
