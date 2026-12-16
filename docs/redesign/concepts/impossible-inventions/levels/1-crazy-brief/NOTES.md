# Crazy Brief: the builder's notes (15 December 2026)

## What is built

The level is `index.html`, `level.js`, `scene.js` and `level.css`, on the shared yard and the level kit, with its play script `play.mjs`. Every step of the brief is built, with an address for each (`?at=open`, `open.1` to `open.3`, `look`, `nobody`, `rocket`, `rules.1`, `rules.2`, `rules`, `clash`, `pocket`, `three`, `ready`, `card`, `end`). The table of samples comes from `yard/popper.js` and the fact tags from `yard/judge.js`. The three discoveries are awarded once each, with the writer's words (items 47 to 52, which the first builder of this level put into `yard/discoveries.js`). The record `brief` is written as the brief says.

The last whole play that could be pictured is `pictures/b2/sheet.jpg` (1280 by 720). It passed every automatic check (one next press, no forbidden words, no slip over a press, Florence never silent), awarded the three discoveries and wrote the record. Looking at it showed these faults, which were then worked on:

- Popper was cut by the left edge, and the "Before" sample's ticket and tags ran off the left edge and under Florence's band.
- The six tickets hung over Pickle, and Juno and Ms Fizz were cut by the right edge. Mr Bao's door was in the middle and not at the top right.
- The rings of the vet's card and the soup machine overlapped, so the play's click on the vet's card opened the soup machine.
- While Nan Dot read the card, Florence's band still said "The brief holds three rules. Take one off to make room."
- After the third pull Florence's four sentences ran out of her band.

The camera, the places, the board's height, the size of the samples, the tickets' width and Florence's text size were changed, rings now push apart where they would touch, the card step keeps the right sentence, and the play script now checks that each click on a ring reaches the thing meant. **None of the layout changes has been seen in a picture**, because the Mac's safety check refused the builder's next picture command (see `../../HANDOVER.md`). The checks at 1366 by 768 were not made for the same reason.

## The four questions

**Is it long enough?** Probably yes, close to the brief's 8 minutes for a child who reads, looks at the seven things and tries a few briefs. The play script's straight path takes about 75 seconds of clicking, and a child reads every sentence and watches every scene.

**Does it need more activities or scenes?** No. Seven things to look at, two reels, six tickets, the lever and the comparison on the shelf are already as much as the picture can hold; the brief's own warning is that the picture is too full.

**Am I proud of it?** Not yet. The play and its logic work, but I have not seen the new layout, and the last picture I saw was crowded and cut off at both edges.

**Am I impressed by the experience?** Not yet, for the same reason. The look of the yard is rich, but the board, the tickets and the shelf compete for the left half of the picture.

## What is still wrong or unchecked

- The new layout is unseen at both sizes. It may still have Popper or the samples cut off, the tickets over Nan Dot, or the board's text too tight; see the list in `../../HANDOVER.md`.
- Ten of Popper's tickets have no claim yet (`../../game/NEW-WORDS.md`, items 1 to 10), so those samples show only their name.
- The "pocket", "sparkle" and second-play paths (`--again`, `--return`) were not played in this session.
- The brief's "no instruction page changes by itself in 30 seconds" check (`--still`) was not run in this session.

## Handover pass (15 December 2026)

The handed-over probe `t4` and play `b3` were run. `b3` reported no problems, but its pictures showed Florence's words running out of her band, the samples' tags running under the band, the tickets on top of each other, Popper cut at the left edge, Ms Fizz cut at the right edge and Pickle cut by the band. These were repaired without changing the design: the camera looks a little lower (`CAM.at` y 2.6 to 2.2), four characters stand a little further in (`PLACE` in `scene.js`), the sample boards are smaller (`SAMPLE_K` 0.42 to 0.58 of the board, `SHELF_H` 0.98 to 1.22), Florence's band uses 17px words, the tickets hang one below another by their real heights, starting below the discovery slip, and anything hidden in the overlay layer really is hidden (the sample cards stayed on screen after Popper was wheeled away). Round `b4` found the discovery slip over the top ticket and Pickle behind the trolley; both were repaired. Round `b5` played to the end with no problems (`pictures/b5/sheet.jpg`). The key screens at 1366 by 768 were taken as `k1` and, after the hidden-cards repair, again as `k2` with no problems (`pictures/k2/sheet.jpg`).

The Mac's safety check refused the careless play (`--run=a1 --again`, in a form with a filter on its output) and the handed-over return play (`--run=r2 --return`), so the "pocket", "sparkle" and second-play paths have still not been played.

Still wrong, seen in the pictures and left for the designer: Nan Dot's legs are cut by the band; Popper stands partly behind the brick toy stairs of the larger samples; a stray painted letter "e" shows behind the "For:" reel; the first press comes at about 3 seconds.

## Second handover pass (15 December 2026)

The two plays that had been refused were run exactly as HANDOVER.md gives them, and both now ran. The careless play `a1 --again` played the whole path with the "pocket" rule (Florence says it cannot be met) and the "sparkle" rule, and ended with the record, the samples and the three discoveries right and no problems (`pictures/a1/sheet.jpg`). The return play `r2 --return` played the level twice; the second play offered "Skip the instructions" on both runs of instruction pages, awarded no discovery twice, and reported no problems (`pictures/r2/sheet.jpg`). Nothing needed repair. Seen in the pictures and left for the designer: the level's title still shows faintly in the first pictures after "Skip the instructions"; the items under "Still wrong" above still stand.
