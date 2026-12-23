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
