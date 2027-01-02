# The engagement round of Robot Farm

This is what was built from `docs/redesign/engagement/BUILD-PLAN.md`, sections 2.4 and 2.19, on 1 January 2027. The shared pieces come from `docs/redesign/concepts/engage/` and were not changed. No sentence that a child reads or hears was written or changed, apart from the giant weed's one sentence, which comes from `docs/redesign/engagement/WORDS-WRITTEN.md`.

`game/engage.mjs` proves the items with a real mouse at 1280 by 720. It holds the page's clock and moves it on by hand. Run it with `--only table,weeds,doctor,probe,music`, with `--calm` to ask for less movement, with `--old <folder>` to play an unchanged copy, and with `--sheet` to make the contact sheet `game/pictures/engage/sheet.jpg`. What the levels share is in `farm/engage.js`.

## RF-1. The tomato in the hand

- The held tomato lags a little behind the pointer, leaves a soft shadow on the table, and lands on its page with a small squash and a sound.
- The held tomato now always stays in front of the crate, the headings and Pip. Before this round it went behind them for most of the drag and could not be seen. The unchanged copy showed the same fault.
- A tomato that is let go over nothing goes back to the crate, as before.
- A person must still judge how the lag and the landing feel in the hand.

## RF-2. Pip's thought

- A small white dot of light arches from the tomato to the example in the book that Pip used. It runs for the first four tomatoes and for every wrong one.
- The plan did not leave time for it between two tomatoes, so it overlaps the last 0.4 seconds of the ride. The whole test is 1.7 seconds longer than before.

## RF-3. Every tomato right

- After a result of 12 out of 12 the crates light up one after another and end in a chord. The chord replaces the old chime.
- The wave comes after the crates tilt and before the signs are finished, because the signs cover the crates.

## RF-4. Digby's pull

- Digby tugs, the plant comes out with a pop, and a little soil flies. The run is 1.4 seconds longer than before, and the result is the same.

## RF-5. The giant weed

- After "Finish" one giant weed stands in the field. The child pulls it out by dragging upwards or by one click. If the child does nothing for 8 seconds, Digby pulls it out. The saved record is the same each way.
- The weed has its own camera before the last scene. The level therefore reaches its end a little later than it did.
- Kit takes a step to the side, and Kit's speech bubble is on the far side from the weed, so that neither covers the weed nor its turning outline.

## RF-6. Mud off the leaf

- The child can rub the mud off. When seven tenths of it is gone the rest goes by itself. The button "Wipe the leaf" still does all of it, and it finishes a leaf that is half rubbed. Florence says the same sentence each way.

## RF-7. The soil probe

- After a bed is clicked the child can push the probe in, by dragging downwards or by one click. After 3 seconds Nell pushes it. A press somewhere else also makes Nell push it at once.
- Dry soil crumbles and throws a few blocks of soil. Damp soil gives one squelch. The pull has no damp material of its own in the shared pieces, so the squelch is a recorded sound at half its loudness.
- Looking at one bed took 5.8 seconds before. It now takes 6 to 7 seconds by hand.

## The music

- `game/game.js` says how full the music is when a level opens and closes. The opening sounds far off until the first press. The stages are 1 with one finished level, 2 with three and 3 with four.
- Every test begins with a short breath: the sorting, Digby's rows, the three days in Crop Doctor, the night in Water Predictor, the harvest rows, and the postcard at the supper, where it lasts half a second.
- The bright 6 seconds play after the best result of a level only. Harvest Supper and the opening have no test, so they have none.
- Birds can be heard on the farm map by day. They stop inside a level and in the evening.
- A person must still judge all of this by ear. No check listened to it.

## What was not built

- The hose, the lanterns and the field on the map are in the plan's list "Left for later", so they were not built. Section 4 of the plan holds nothing back for this game.

## The play scripts

- The play scripts of the levels accept `PORT`, `PLAY_PICS` (another folder for the pictures) and `FAST=1` (the 3D picture is drawn only while a picture is taken, `farm/fast.mjs`).
- Weed Hunt's play script was out of date. It now clicks the leaves of the second row, waits for the choices, measures a button by its words, checks only the numbers that Florence says, and pulls the giant weed.
- Water Predictor's play script waits longer, because this machine is slow.
- Water Predictor's play script also presses "Next" on Sunday, where Florence's sentence waits for it. Its expected result for Monday is older than the present rules of the level, in which the child decides every flag. The level gives the same Monday result as it did on 29 December (3 of 6 beds are well), so the script's complaint about it is not a fault of this round.
- Harvest Supper's play script must be run with `--record big`. Its first record is empty, and the level now says "You did not play" for an empty record.
- These scripts also complain about long waits. On this machine, shared with other builders, the waits are long because every step is slow.

## What was checked

- `engage.mjs` at 1280 by 720 in normal and in less movement: every part passed with no page errors. The results, Florence's sentences and the saved records of Training Table, Weed Hunt, Water Predictor and Crop Doctor are the same as in the unchanged copy. The records of Water Predictor and Crop Doctor are empty at the places where the script starts, so only the sentences and the list of probed beds were compared there.
- The music was read by its numbers in the joined game: the stages, the bright mood after Crop Doctor's three days, and the birds. The dip was seen as an event sent by the levels, but not in the numbers of the joined game.
- The levels' own play scripts and one whole play of the joined game at 1280 by 720 ran with no page errors.
- The joined play was run with the 3D picture drawn only for pictures (`FAST=1`), at one or two frames a second. Nobody has seen these movements run smoothly.

## Review repairs

These repairs answer `docs/redesign/engagement/review/REVIEW-B.md`, section 1. No sentence was changed.

- The carried tomato (RF-1) is drawn in front of the headings, the crate and Pip until it has landed on the page, and it is at least 62 pixels wide on the way.
- The reading and the buttons of the last bed (RF-7) close at the start of `probe(i)`, before the camera moves.
- The child pushes the probe by hand into the first three beds of each day. Nell pushes it at once into the other beds.
- The wave of light over the crates (RF-3) is stronger. Each thing shines in its own colour, so a red tomato stays red. Grandad Joe lifts his cap from the side.
- Light for the first four crops and for the wrong ones, and the giant weed's own camera, stay as the review recommends.
- Left as they are, because the review gives no exact change: the white dot on Pip's white body, the title and the count in the picture of the giant weed, the "?" mark over the word "Sick", and the result card over two crate signs.
