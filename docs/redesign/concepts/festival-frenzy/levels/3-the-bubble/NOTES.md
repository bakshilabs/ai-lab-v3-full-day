# The Bubble: the builder's notes

## What is here

- `index.html` opens the level. `level.js` is the level, `level.css` its look, `scene.js` the place (the camera inside the bubble, the soap film with its windows, where the attractions, Bo, Wren, Tip and the Tip post stand, and the camera for each visit of Bo's hour), and `words.js` the words, with the sentences that the brief gives only as examples made from the hour.
- `play.mjs` plays the level whole with the mouse along the brief's sample path and makes a contact sheet; with `--at` it takes single steps (`page-1`, `bubble`, `outside`, `window`, `wheel-try`, `wheel`, `hour`, `result`, `why`, `again`, `earlier`, `end`), and with `--look` Bo at one place of his hour. Every run writes to a new folder under `pictures/`.
- `words-check.mjs` runs with node alone. It passes: the seven results in the brief (9, 18 with the Climbing Wall, 15, 15, 17, 11, 8 and 9 smiles), eight game tents in a row, the brief's example sentences word for word, and the counts agree in all 44 hours it tries.
- The record field is `bubble`, as the brief says.
- The ground's discovery ledger had empty sentences for `bubble.outside`, `bubble.test` and `bubble.widen`. They are now filled from WORDS-WRITTEN.md (W61 to W63 and W76 to W78), as the builders of levels 1 and 2 did for theirs. This is the only change outside the level's folder, apart from the game's notes (`QUESTIONS.md` items 43 to 56 and `game/NEW-WORDS.md`).

## How the level goes

1. The picture opens inside the bubble at 18:00. Bo drops a token into the Pixel Tent's slot and sighs. The instruction page shows Florence's first sentence, with a ring that moves between Tip's games jar and the film.
2. A click on one of the four pale places outside ripples the film and opens a card beside it: a clear picture of the place in colour, Florence's sentence made from Bo's jars, and "Open a window here".
3. A window, 130 pixels across, pops open in the film with the place's sound, and a paper tag with the kind's sign and name. The first time, the wheel page shows with "Show me" and a try on the real wheel. A click on an open window gives "Close this window". A third window gets Florence's "Two windows are enough..." sentence.
4. The wooden wheel turns by dragging round or by clicking a notch, and the bubble swells a little with each notch. "Put the bubble back" closes every window and turns the wheel back.
5. "Give Bo his next hour" plays the hour in 10 seconds (5 on a repeat, after the fair-test page): eight visits with a soft wipe, Bo always at the same place on the screen with his face showing his feeling, a token dropping into the rail at each visit, and his words in a bubble at a third game tent in a row, at a new thing he loves and at a new thing he does not like.
6. Back in the bubble, the eight tokens are on the rail and Florence's sentence comes first; the two lines appear, and their marks follow a moment later. Marbles fly from the tokens into Tip's jars, and Florence names a jar that gets its first marbles.
7. A click on a token opens the why card beside Bo's face with Florence's sentence.
8. Each try is kept at the lower left under "Bubbles you have tried"; a click shows it again, and "Use this bubble" sets the windows and the wheel to it.
9. "Finish" moves the camera back and up outside the bubble, Bo walks to the new thing he loved (or back to the Pixel Tent), Wren walks to him if a window is open, and Florence's closing sentences are said. "Play again" (or the words of `?next`) is at the right.

## What was checked

- Every module passes the syntax check, and `words-check.mjs` passes.
- The whole level was played with the mouse at 1280 by 720 (`pictures/play-4/sheet.jpg`, 28 pictures, no errors), including a second opening with "Skip the instructions". The instruction page's words were the same after 30 seconds (`pictures/play-3`). The key steps were taken at 1366 by 768 (`pictures/at-1366-2/sheet.jpg`), and Bo at eight places of his hour (`pictures/look-2/sheet.jpg`).
- The sample path gave 9 smiles with nothing changed, 8 with the music and making windows at "3 in 4 new" (with Bo's "This is not for me."), and 18 with the Climbing Wall for the sport window at "2 in 4 new". The record held all three tries, the first result and the kept one; the three discoveries were made.
- The four counts for that play: 6 decisions, 6 instruction pages read, 1 move on, the first action 1.3 seconds after the instruction page and the longest wait 11.1 seconds (the hour itself).
- Three rounds of improvement were made from the pictures: the composition was rebuilt so that the four outside places show between Bo and Tip; the tries list moved off the Pottery Wheel's ring; place cards no longer cover the other rings; the wheel's practice no longer clashes with "Show me"; Bo faces the camera in his hour and stands at the right so the name signs show; the Fruit Kebab Bar no longer stands in front of the Little Stage; the result lines no longer touch the rail's name; the why card no longer covers Bo's face; and the end camera no longer looks through a tent roof.

## What is still wrong or weak

- The Giant Chess sign is cut at the left edge ("Giant Ches"), and the Pixel Tent is mostly hidden behind Bo, so the inside is less "bright and busy" than the brief asks.
- The pale places outside are hard to recognise until they are clicked: they are small, pale and partly behind chess pieces and poles. Each ring is at least 96 pixels across, but the thing inside it is not always plain.
- The Pottery Wheel's window opens partly off the left edge of the picture.
- During the instruction pages, "Give Bo his next hour", the wheel and the rings are on the screen and look pressable, though nothing answers until the page is closed.
- In the closing picture the film is still pale enough that Bo and Wren are hard to pick out inside it, and the bottom edge shows the top of one nearby stall.
- The why card covers part of Tip's jars and the Little Stage and Pizza Wheel rings while it is open.
- Sound and smooth movement cannot be judged from pictures; they have not been heard or seen moving.
- The single-step pictures (`--at`) share one browser, so later steps show tries kept from earlier steps; this affects only the pictures, not the level.

## The four questions

1. **Is the level long enough?** Yes, just. A first play along the sample path takes about six to seven minutes, which is close to the brief's seven. A child who tests three or four bubbles and opens the why cards will reach it.
2. **Does it need more activities or scenes?** No new activity is needed: looking out, opening windows, turning the wheel, testing and comparing tries are all there and each is different in the hand. The hour scenes are the weakest part; they would be stronger if each visit had more movement than Bo's reaction.
3. **Am I proud of it?** Not fully. The film, the windows with their rainbow rims, the wheel and the result with evidence before marks work well, and the play has no errors. But the inside of the bubble is crowded and the outside places are not plain enough at a glance, which is the heart of the idea.
4. **Am I impressed by the experience?** Partly. Opening a window and seeing the colour come through is a good moment, and seeing 8 smiles beside 18 makes the lesson plain. The first picture does not yet make a child want to look outside as much as it should.

## The handover pass (15 December 2026)

`HANDOVER.md` held no command for this level, because its builder had already played it. To check it against the ground as it is now, the same play script was run again on the MacBook with new run names. Nothing in the level was changed.

- The whole play, `pictures/play-5/sheet.jpg` (28 pictures), passed with no errors. The counts were the same as before: 1 move on, 6 decisions, 6 pages, the longest wait 11.1 seconds and the first action 1.5 seconds after the page. The hours gave 9 smiles with nothing changed, 8 with the music and making windows at "3 in 4 new", and 18 with the Climbing Wall for the sport window at "2 in 4 new". The record held the three tries, and the three discoveries were made. The page's words were the same after 30 seconds, and "Skip the instructions" worked.
- The key steps at 1366 by 768 are `pictures/at-1366-3/sheet.jpg`, with no errors.

What is still wrong, for the design agent, besides the list above: in the first picture of Bo's hour (`play-5/03-hour-closed.jpg`) Bo stands at the right edge with his back to the camera, so his face cannot be seen at that visit.

## The engagement round (1 January 2027)

The wheel is turned with the shared `turn` (FF-6), and Bo's first new love in an hour has its own moment (FF-7). The whole account is in `../../game/ENGAGE-NOTES.md`. The play script takes `--port=N`, waits up to five minutes for a slow page, and takes `--no-glow` for a machine without a graphics card.
