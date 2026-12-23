# The closing: notes

## How to run it

Run `export NODE_PATH=$(npm root -g)` first. Each script starts its own small server on port 9448, so only one of them runs at a time.

- `node play.mjs` plays the closing with the ready-made record. `--none` uses an empty record, `--poor` the poor record, and `--skip` skips the questions. `--size 1366x768` changes the size. `--short` shortens the 30-second waits.
- `node mouse.mjs --careful` and `node mouse.mjs --careless` use only the mouse.
- `node quiz-check.mjs --one-sheet` runs the shared check of the three questions.
- `node shot.mjs <name> ... --out pictures/<new folder>` takes one picture of each `?at=` name of the brief.
- `PLAIN=1` before a command draws the scene without the glow and the soft darkening, and `DRAFT=1` beside it draws it with fewer points. Both are only for proving a route.

Each run writes to a new folder in `pictures/`, with its `sheet.jpg` and its `log.txt`.

## What was checked

Every run in this list reached the end with "No faults." and no page error. The folders are in `pictures/`.


`postcard.jpg` is the ready-made picture of the postcard, 1120 by 720. The postcard that a child gets is painted from the child's own base.

## The counts, from the sample path

## "Finished when", point by point

1. **The debrief** is made from the record. The sample, poor and empty records were played.
2. **The cards** stand under their stages. The two chapters that cover several stages stand below.
3. **The questions** use the record's own sentences, and Florence's answer is not first.
4. **The stamp** lands only for a record that has earned it, and it does not flash.
5. **The shared check of the questions**: see the list above.
6. **The badge, the career sentence and the fact** are the written words.
7. **Without the stamp** nothing is said and no empty place is shown.
8. **No count** of discoveries or answers is shown.
9. **The last picture** shows Mei, Gerald, the crates, the frame of the greenhouse and the sunset together. While the child reads the debrief, three of the four people stand partly behind the board (`QUESTIONS.md`, point 1).

## What is still weak

- The debrief board fills almost the whole picture.
- In the third question the board has fifteen small tiles.
- The band repeats the first card's sentence during the debrief (W312 and W313).

## The proud test

- **Is it long enough?** Yes.
- **Does it need more activities or scenes?** No.
- **Am I proud of it?** Yes. The postcard of the child's own base and the last look out of the window are good endings.
- **Am I impressed by the experience a child will have?** Yes, although the debrief is the part with the most reading.

## For the builder of the joined game

- The level posts `{ marsBase: 'end', part: 'closing' }` to its parent at the end.
- `?corner=1` shows the map button.

## What was not checked

Movement at full speed, sound and music have not been judged, because this machine has no graphics card and no loudspeaker. No child has played it. No other browser was tried.
