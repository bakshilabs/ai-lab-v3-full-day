# The closing: notes

## How to run it

Serve `docs/redesign` and open `concepts/community-planners/levels/7-closing/index.html`. `?at=<name>` opens one step alone (the names are in `BRIEF.md`), and `?rec=one|two|three|none|quick|door1|door2|door2twins|door3|door3marta|door3halima` gives it a ready-made record. Nothing is saved when one of these two is given. `?stamp=1` or `0` and `?q=hint|other|yes|shown` choose the state of the reward and of a question.

- `node shot.mjs [names] [--size 1366x768] [--name words]` takes single pictures.
- `node play.mjs [--careless] [--size 1366x768] [--short] [--name words]` plays the closing with the mouse. The careful play has a full record and the stamp. The careless play has a thin record, two questions and no stamp.
- `node check-story.mjs` checks what the closing says about nine different records, without a browser.
- `node ../../game/quiz-check.mjs --one-sheet` measures every form of every question, and `node ../../game/proofs.mjs` proves the postcard, the badge, the stamp and "My Discoveries".

All need `NODE_PATH=$(npm root -g)`. Every run writes a new folder in `pictures/`, with a contact sheet `sheet.jpg`.

## The files

`story.js` works out from the record what the closing may say, and draws nothing. `pics.js` draws every picture, once each. `level.js` is the order. `words.js` holds the writer's words. `records.js` and `seed.mjs` are only for checking. In `../../game/`, `photo.js` is the photograph, `reward.js` the postcard, badge and stamp, `ledger.js` says whether the stamp is earned, and `my-discoveries.js` is the sheet that the joined game opens.

## The rule for the turning outline

It is always the one story button: "Take the photograph", "Next", "Back to the world map" or "Close". "Turn the page", "Back" and "Turn the card over" stay still. While a question is open nothing has the outline, and after an answer the shared module gives it to its own way on.

## Choices made where the brief left room

- The school's clock shows the same time as the clock tower in the photograph and at the goodbye. The shared school is always made at 08:50, so its figures are changed in `game/photo.js`.
- A child with a dream neighbourhood sees that neighbourhood, with its own lamps, at the goodbye. It is drawn by level 6's `draw.js`.
- A press in the first third of a second after a new screen is not taken, so that a double click never skips a page.
- The first press of "Next" during the reward shows everything at once, and the next press goes on.
- The enlarged card of the debrief gets its own copy of the picture, because the shared module's copy of a canvas is empty.
- In "My Discoveries" the card is drawn at 0.72 of its size, so its words are made larger on the card. Nothing is read below 14 pixels.

## The plays

| Play | 1280 by 720 | 1366 by 768 |
|---|---|---|
| Careful, with the stamp | `pictures/play-careful-1280-a3/` | `pictures/play-careful-1366-a2/` |
| Careless, two questions, no stamp | `pictures/play-careless-1280-a2/` | `pictures/play-careless-1366-a2/` |

The questions are in `../../game/pictures/quiz-a2/` and `quiz-twins/` and the proofs of the reward and of "My Discoveries" in `../../game/pictures/proofs-1280-a4/` and `../../game/pictures/proofs-1366-a4/`. In the careful play the child makes seven decisions and is moved on by a button six times. The whole careful play at 1280 took 1,011 seconds in the check browser, but most of that was the slow drawing and six waits of 30 seconds, so it says little about a child's time.

## Weak points

- Movement, sound and glow have not been judged, because the check browser draws about one picture a second without a graphics card.
- On the first page of the debrief the lower right part of the paper is empty, because the trade-off has two cards and "What happened" has three.
- The list in "My Discoveries" is small, at 14 pixels, because all twelve sentences must fit beside the postcard.

## The four questions of the proud test, answered by the builder

1. **Is it long enough?** Yes. It has the photograph, two pages, up to three questions, the reward and the goodbye.
2. **Does it need more activities or scenes?** No.
3. **Am I proud of it?** Mostly. The two photographs side by side, the child's own plans inside the questions and the goodbye at dusk are the best parts. The debrief page is the plainest.
4. **Am I impressed by the experience?** Not known until somebody has played it with a graphics card and with sound.

## The proud plan of the joined game (24 December 2026)

- A trade-off card shown large carries the whole sentence, made from the words of the two cards. It is 560 pixels wide instead of 600, so that three lines fit under the picture. Every large card has a round yellow close button, and "Turn the page" and "Next" are pale and cannot be pressed until the card is closed. A click anywhere else still closes it. Pictures: `pictures/card-large-p2-1280/`.
- Question 3 has the writer's new second and third answers and replies at the three doors.
