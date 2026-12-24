# Level 4, Resident Challenges: notes

## How to run it

Serve `docs/redesign` and open `concepts/community-planners/levels/4-resident-challenges/index.html`. The names for `?at=` are written in `shot.mjs`; most are `<door>-<step>`, for example `d2-zigzag`.

- `node shot.mjs <names> --name <words> --size 1280x720` takes one picture for each name.
- `node play.mjs` plays the careful path with the mouse. `--by-hand`, `--careless`, `--no-compost` and `--all` play the other paths. `--size 1366x768`, `--short` and `--port` also work.
- `node mouse.mjs` proves the hand.

All of them need `NODE_PATH=$(npm root -g)`. Each run writes to a new folder in `pictures/`.

## The files

`level.js` holds the steps, the slip, the cards and the record. `doors.js` holds the three doors as places, with their films, ghosts, rings and visits; it puts together pieces of `yard/` and changes none of them. `pics.js` draws the cards, faces and papers. `words.js` holds the words from `WORDS-WRITTEN.md`. `outside.js` is the end on the map, and the three doors for a child who comes back.

## The rules that are built here

**The turning outline.** At most one thing has it. It is on "See it happen"; on the first tabbed face of the neighbour's own card, until somebody has been asked; on "Back to the door"; on "Ask Florence" once another card is on the slip; on "Build it" only while a single card is on the table; on "Keep it" only when nobody is unhappy; and on "Next". When three cards are on the table, a quick fix and two revised ones, nothing has it. "Try another way" and "Keep it" are the same size.

**The band.** While anybody speaks in a bubble the band holds no sentence.

**The first card remembers its changed form.** After the wall has been given a gateway, the first card shows the gateway; the same is true of the ramp's other side and of the place of the bins.

**The third door stands as the kept year left it.** The bins, the bin shed or compost corner, the bus stop and the bike shelter come from the record. The rack is offered only when the kept year built the shed or the compost corner.

**The record.** The field `doors` is saved when the third door has been kept. Until then the field `doorsDraft` keeps every step, so a child who leaves by the map button comes back to the same moment. A finished level opens on the map with the three doors to choose from, and `?door=d2` opens one of them at once.

**Messages to the joined game.** `{ planners: 'map' }` is sent by the map button, and `{ planners: 'end' }` at the end, both with `part: 'doors'`.

## What was checked on 23 December 2026

Each play uses only the mouse, compares every mark on the result paper with the model, and checks that nothing lies over a card, a bubble, a photograph or a button. The contact sheet of each run is `sheet.jpg` in its folder in `pictures/`.

| Path | 1280 by 720 | 1366 by 768 |
|---|---|---|
| Careful, and back from the map | `play-careful-1280-final` (with the real waits of 30 seconds), `play-careful-1280-final2` | `play-careful-1366-final2` |
| By hand | `play-by-hand-1280-final` | `play-by-hand-1366-final` |
| Careless | `play-careless-1280-final` | `play-careless-1366-final` |
| A year without the compost corner | `play-no-compost-1280-final` | `play-no-compost-1366-final` |
| Every fix, and a repeat at double speed | `play-all-1280-final` | `play-all-1366-final` |
| The hand | `mouse-1280-final` | `mouse-1366-final` |

`shots-films-1280` holds still pictures from the films, because on this slow machine a play seldom catches the middle of one. In `play-careful-1280-final`, `play-by-hand-1280-final` and `play-no-compost-1280-final` some neighbours' cards still show the moved bins where they now show a window, a bench or a play corner. Movement and sound were not judged by a person.

## The design agent's answers carried out (23 December 2026)

- **The result paper has a row for every neighbour on Florence's slip.** A neighbour for whom nothing changed has a calm figure, a tick and the sentence of W296, and the row carries `data-when="still"`.
- **The ghosts are stronger.** They are white, at least half as strong as the finished thing, and a dashed line of four pixels stands round their place on the ground.
- **The faces on a card are 38 pixels** and the yellow tab on each is 24 pixels. A tab hops once every eight seconds while its neighbour has not been asked. At the third door the three tabs cover the lower right corner of each face.
- **The headings over the cards are white words with a thin dark edge** and have no box.
- **W288 to W295 stand where the numbers N1 to N8 stood.**
- **`stepsSet` in `yard/sets.js` was given this level's two ramps.** The pictures are in `yard/pictures/ramps-1/`, and the closing's question about the second door was pictured again in `levels/7-closing/pictures/shots-ramps1-1280/`.

The test pictures are in `pictures/shots-fixes-1-1280/`. The plays made afterwards carry the name `j1`.

The careful and careless paths were played at 1280 by 720 and at 1366 by 768 with no fault (`play-careful-1280-j1`, `play-careless-1280-j1`, `play-careful-1366-j1`, `play-careless-1366-j1`).

## The proud plan of the joined game (24 December 2026)

- The yellow tab on each face is 20 pixels and hangs 12 pixels below the face, so that the eyes and the mouth are clear of it. The faces stand 10 pixels higher and up to 4 pixels further left than they did, and the green words above the three faces of door 3 12 pixels higher (so that the turning outline round the first face does not run over them), because with the 6 pixels of the plan the tabs still touched the yellow border of the card. The pictures are in `pictures/shots-proud2-1280/` and `pictures/shots-proud1-1366/` (the second was made with the 6 pixels).
- W296.d1.tovi stands in the result paper.
