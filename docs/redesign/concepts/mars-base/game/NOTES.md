# Mars Base, the joined game: notes

## How to run it

Run `export NODE_PATH=$(npm root -g)` first. Every script starts its own small server on port 9449, so only one of them runs at a time.

- `node play.mjs` plays the whole game with the mouse, from the title to "Replay Mission". `--size 1366x768` changes the size. `--from 7` begins at the seventh part with a ready-made record.
- `node field-check.mjs` changes each field of the record in turn and takes a picture of the base view before and after.
- `node toys-check.mjs` clicks every toy and every plate of the base view on its middle.
- `node quiz-check.mjs --one-sheet` runs the shared check on every form of the three questions.
- `node shot.mjs <name> ... --out pictures/<new folder>` takes single pictures.
- `PLAIN=1` before a command draws the scene without the glow, and `DRAFT=1` beside it draws it with fewer points. Both are only for proving a route. The full look of each part is in the pictures of its own folder in `../levels/`.

## What was checked

- The whole game at 1280 by 720, from the title to the three choices and "Replay Mission": no faults, `pictures/whole-1280x720-20261224T044146`.
- The whole game at 1366 by 768, the same way: no faults, `pictures/whole-1366x768-20261224T054535`.
- The studio, the closing, the map of Mars, the three choices and "Replay Mission" (`--from 7`): no faults, `pictures/whole-1280x720-20261224T042913`.
- Every field of the record changed in turn (`field-check.mjs`): no faults, `pictures/fields-1280x720-20261224T020349`.
- Every toy and every plate of the base view clicked on its middle (`toys-check.mjs`): no faults.

The part played inside the joined game is the same page as in its own folder, in a frame that fills the picture.

## The duties of section 11, one by one

1. **The base view is made from the record.** `base.js` builds it again each time it is shown. `field-check.mjs` changes each field, and the pictures show each mark: the stripe and the flag, the moved air sensor, the heat on the Bunk Room's wall, the line at the heater, the figure for Gerald's soil, the cards in the rack, the backup and the little habitat on the studio's table.
2. **Florence's words** on the base view come from the same record, through the closing's own `story.js`.
3. **Plates.** Only the plates of open parts are drawn, and one plate has the turning outline. `field-check.mjs` and `toys-check.mjs` prove it.
4. **The discovery glass** is the same in the base view and in every part, has no figure, and is hidden in the studio and on the question sheets. A discovery is made once only.
5. **A new game** begins with the title, and no part starts behind it. A child who comes back part-way lands on the base view. "Start a new game" keeps the studio's habitat.
6. **The whole play** is `play.mjs`, and `quiz-check.mjs` checks the questions. All of its 33 lines passed at both sizes.
7. **The three choices** come from the chapter's shared `mars-chapter/shell/finished.js`, so there is no `game/finished.js` of its own. The end of `play.mjs` proves that "Replay Mission" keeps the badge, the postcard and the habitat. `field-check.mjs` proves that nothing past a storm that has not been survived can be opened.

## What was repaired while the game was joined

- Nothing inside a part could be clicked, because the frame let the mouse through. It is clickable now.
- The plates moved away from under the mouse when they were pressed. They stay in their places now.
- The studio's plate stood outside the picture. The table, the plate and the little habitat were moved together.
- The second click of a double click can no longer press a button that has just replaced the first one.
- The slate with Gerald's figure was hidden behind the curtain. It hangs beside the shelf now.
- The things in the base view answer the mouse now.
- The shared discovery module opened its older separate fact card over the three choices when enough discoveries had been made. It does not open any more, because the fact stands on the back of the postcard (`../DIRECTION.md`, section 9).

## What is still weak

- One sentence is still missing, and its number shows in square brackets in the Storeroom of The Night Fault: [W300]. Fourteen places on the base view and in the parts use another true sentence until their own is written. They are in `NEW-WORDS.md`.
- The shared slip after "Replay Mission" shows its note [S1], because `../../mars-chapter/shell/words.js` still holds the note. The words are written in the `WORDS-WRITTEN.md` beside it.
- The title's picture is mostly haze with pale stripes. It belongs to the shared `world/mars/arrive3.js`.
- In the studio, the child's habitat is small in the picture while it has only a few rooms.
- Points for the design agent are in `QUESTIONS.md`.

## What was not checked

Movement at full speed, sound and music have not been judged, because this machine has no graphics card and no loudspeaker. The whole plays were drawn quickly, with fewer points and without the glow. No child has played it. No other browser was tried.
