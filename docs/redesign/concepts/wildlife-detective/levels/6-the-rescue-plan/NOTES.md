# The Rescue Plan: builder's notes

The level is built from `BRIEF.md` on the shared reserve and the level kit, in `index.html`, `level.js`, `level.css` and `pics.js`. It plays from start to end with a real mouse at 1280 by 720, 1366 by 768, 1920 by 1080 and 1024 by 768, inside a frame as the joined game will hold it, with no errors on the page.

## How it plays

It is sunset on the angler's jetty. The ranger, two volunteers, the family and the angler are in the picture, and a digital sign shows the day in amber figures. The child chooses one of three plans on cards in the paper band; the plan from the child's pinned theory comes first and carries the pin.

- **Moving the mink or blocking the Old Pipe.** A round picture shows the job for three seconds: the mink running into the ranger's carrying box, or the crew digging out the orange mud. Then "See the river in three weeks" passes 21 days in eight seconds of day and night. The carpet grows. The result shows the dark underwater camera, too little oxygen and the angler's empty net, each with a dash, and Florence says what happened. The child can open the case board or try another plan. The mink stays away and the pipe stays capped on later tries.
- **Clearing the carpet weed.** The camera rises to a high view of the pool with three yellow bars, each named beside it. The child clicks one and a work boat draws the floating barrier out in the child's colour, and the camera comes back down. Six yellow loops sit on six rafts of weed; the child drags each one to "The heap" on the bank (or clicks a raft and then the heap). Each raft leaves clear water, a ring and a fish that jumps, and the heap grows. After three rafts the ranger offers to let the crew finish. Three weeks then pass: the pool clears, the water comes alive on Day 6, the lilies open on Day 11, a new patch grows at the Reedbeds on Day 12 unless the barrier is below the pool, the otter crosses on Day 15 and the kingfisher lands at the end.
- **Spotter and the proofs.** The underwater camera card shows "Spotter: Brown trout" and how sure it is. The child agrees, or opens the field guide first. Agreeing brings the oxygen tube and the buoy, and the new patch if there is one, each with its mark after the picture. The child can move the barrier and see again (as often as they like; repeats run twice as fast) or keep the plan. Keeping it ends the level: the angler casts, the ranger speaks and the family waves, and the last button sends the frame message.
- Earlier tries stay as small pictures in the band and can be opened again.

A careful play with the script takes about 47 seconds of machine time, most of it the eight-second weeks and the animations. A child reading, looking and dragging will take, by my estimate, four to six minutes for one careful path, and seven to ten minutes with a wrong plan first.

## What the level writes

The level writes one part, `rescue`, into the record `wildlife.v1` on the device. Its fields are: `tries`, a list of every try, each with `plan` (`mink`, `pipe` or `weed`), `barrier` (`above`, `brook`, `below` or null), `clear` (true when the pool came back to life) and `patch` (true when a new patch grew at the Reedbeds); `kept`, which is `{ plan, barrier }` once the child presses "Keep this" and null before; `barrier`, the place of the barrier now; `rafts`, how many rafts have been pulled; `crewFinished`; `clear` and `patch` for the try on show; and `guideFirst`, `guideOpened` and `agreed`, about the Spotter step. When the level is held in a frame it sends `{ wildlife: 'end', part: '6-the-rescue-plan' }` when the angler casts and `{ wildlife: 'next', part: '6-the-rescue-plan' }` when the last button is pressed.

## Scripts and pictures

- `shot.mjs <step> ...` takes single pictures of steps (opened with `?ready&at=<step>`, and waiting for that step by name) into `pictures/shots/`.
- `play.mjs` plays the whole level with a real mouse inside a frame: `--mode=careful` (the default), `--mode=again` (the pipe first, the case board, another plan, the brook barrier, see again below, an earlier try opened) or `--mode=careless` (clicks on the sky, the mink first, the heap clicked with nothing chosen, a raft dropped in the water, a raft clicked then the heap, the crew finishing). `--size=1024x768` and so on sets the window. It prints the record, the counts, the choices, the frame messages and any errors.
- `sheet.mjs <folder> ...` makes contact sheets 2400 pixels wide, `pictures/sheet-<folder>.jpg`.

The sheets are of the careful play at all four sizes, the try-again play and the careless play at 1280 by 720 and at 1024 by 768. Every run ended with the frame messages `end` and `next` and no errors.

## The proud test (one round of repairs after the first whole plays)

1. **Is it long enough?** Yes for a final challenge, with a reservation: the clearing path is rich, but the mink and pipe paths are short (a three-second job and the weeks).
2. **Does it need more activities or scenes?** No new ones within the brief. The jobs for the mink and the pipe could be fuller scenes than a round picture, but the brief keeps them short on purpose, so that the wrong plan costs time.
3. **Am I proud of it?** Mostly. The raking, the three weeks and the proofs are what I hoped for. I am not proud of the round picture of the pipe job, which still does not show the pipe itself clearly, or of the plan card picture of the pipe.
4. **Am I impressed by the experience?** In the pictures, yes for the clearing path. I have not seen its movement or heard its sound, because the plays here only take still pictures.

## Still weak

- The pipe pictures (the plan card and the round picture of the job) show the crew and the orange mud but not the pipe and its cap clearly.
- The round picture of the mink job is dark; the box and the mink read, the ranger is only legs.
- At 1024 by 768 the third plan card wraps to a second row, and the proof cards cover the sign and the ranger's face while they are shown.
- Movement, frame rate and sound have not been judged.
