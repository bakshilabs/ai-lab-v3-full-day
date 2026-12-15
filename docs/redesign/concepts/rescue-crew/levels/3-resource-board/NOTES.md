# Resource Board: the builder's notes

Written on 15 December 2026 by the builder of this level. The most important thing first: **this level has not yet been seen in a single picture.** The Mac's safety check refused the builder's second render, and the builder then edited code only, as the rules ask. The commands that are waiting are in `../../HANDOVER.md` under "Resource Board". Everything below about how the level looks is what the code is meant to do, not what has been seen.

## The files

- `index.html` loads the shared styles and `level.js`.
- `scene.js` builds the Map Room on the shared valley at 12:00 with the valley's own Map Room camera, places the crew, Tally and Maple, hides the Snow Table's own tiny houses and grooves, and sets the level's small model buildings in one row on the white land (the school hall at the front right corner, hidden in the first hour). It paints the five pieces, the waiting figure and the six places once as small pictures, and takes the round pictures of the real places in the valley.
- `level.js` is the level: the pieces, docks, cards, shelf, slip, the two hours, the results, the comparison, the record and the step addresses.
- `level.css` is the look of everything over the picture.
- `play.mjs` plays the sample path. How to run it is at the top of the file and in `../../HANDOVER.md`.

## How to play it by hand

Open `levels/3-resource-board/index.html` from a server rooted at `docs/redesign` (the play script serves one on port 8911). `?at=<step>` opens one step: `table-1`, `table-2`, `table-3`, `underside`, `tally`, `tally-look`, `place`, `ready`, `hour1`, `result1`, `mark1`, `picture`, `compare`, `again`, `told`, `hour2-page`, `hour2`, `result2`, `mark2`, `end`. `?speed=N` plays faster, for checking only.

## What the play script checks

At every picture: at most one thing has the turning outline; no forbidden word (points, score, trial, placeholder, lens, solution, smoke); the discovery slip covers no button; no need card overlaps a dock, a piece, a flag, a waiting figure or another card. Along the way: the first instruction page is left alone for 30 seconds and its words must not change; "Show me" must leave nothing placed; "Pause" is held for ten seconds and the clock and the pieces must not move; Tally's plan must give the pavilion and the farm waiting and a dash; the tick plan must leave only the farm waiting; the second hour with the truck at the farm and the medic van at the school hall must give a tick; the three discoveries must come in the order underside, waited, compare, each with a picture of its slip. `--tickfirst` plays the tick plan first and checks that `board.waited` is awarded; `--second` plays again and checks that "Skip the instructions" is offered.

## The four counts expected

Presses that only move on: 3, not the brief's 2. They are "On to the second hour", "Finish" after the second hour, and the last button. The brief's own table puts "Finish" after the second hour's mark, so the level has it; the director may want "Finish" not counted, or the end to follow the mark without it. Decisions on the sample path: 13 by the code (turning Scout over, "Go ahead", "Start the hour", "Try the hour again", five placings, "Start the hour", two placings, "Start the hour"). Longest wait: the first hour, 9 seconds, plus the ten seconds of "Pause" in the play script. First action: the first "Next" can be pressed as soon as the page shows. None of these has been measured, because nothing has run.

## Where `pages()` and `hold()` are used

- `pages()`, run `rescuecrew.board.table`: Captain Ife's two pages (in her bubble, with `point()` on the five places and then the tray, and then on the waiting shelf) and Florence's `tryIt` page with "Show me".
- `pages()`, run `rescuecrew.board.hour2`: Florence's page for the second hour, with `point()` on the charging stand, then the school hall's card, then the waiting shelf.
- `hold()`: Florence's result sentence after each hour; "Let us go back to noon…" (and its second-hour form); Captain Ife's sentence at "told", in her bubble; the closing paragraph.
- Not held: each person's sentence when a piece slides back, Florence's sentence for "Look first", "You can start the hour now, or place more pieces first." and Tally's new recommendation before "Play again".

## What is still wrong, or not known

1. **Nothing has been seen.** The layout was worked out by calculation from the valley's camera and the known size of the Snow Table, not from a picture. The most likely faults: the need cards may cover the lower part of the crew's faces (they stand above the buildings, between about 175 and 280 pixels down); the row of places may not sit where the white land is; the docks, the line under the model and the tray are close together at the front of the table (about 382, 426 and 476 pixels down); the school hall at the front right may sit off the land.
2. **The model is shallower than the brief asks.** The valley's Map Room camera shows the land about 150 pixels deep, not 360. A higher camera would show more of the table but push the crew's faces to the top edge. This is a question of direction, not something the builder changed.
3. **The round pictures** are aimed at the valley's places by their positions in `valley/layout.js` and have never been looked at. 3 Pine Row's picture looks at the middle of Pine Row, not at Mr Ade's own door.
4. **The waiting figure does not look at a watch.** The valley's people have no arm a level can move, so the figure sits with its head bent.
5. **"Show me"** carries the plough with a drawn pointer; whether the piece follows the drawn pointer smoothly or jumps depends on how often the shared `ghost()` asks for its place, which has not been seen.
6. **Words:** several sentences are made from the brief's patterns or borrowed from a piece's underside; they are listed in `../../game/NEW-WORDS.md` under "Resource Board".
7. **Not written:** the `mouse.mjs` that `BUILDER-RULES.md` asks for (the task asked for `play.mjs` only), and the joined game's `game/play.mjs`, which does not exist yet.
8. **The valley map's bench sign** "Waited longest today" belongs to the joined game's map; this level writes `waitedLongest` to the record for it.

## The four questions

1. **Is it long enough?** On paper, yes. The sample path has three instruction pages, a slip, two runs of the first hour, a comparison, Captain Ife's words, a page for the second hour, a run of the second hour and the end, which should take about eight minutes, as the brief asks. It has not been timed.
2. **Does it need more activities or scenes?** No. It has the brief's activities: turning pieces over, Tally's slip with three answers, placing by drag or by click, two hours, round pictures, the comparison and the second hour with its new place. Adding more would go beyond the brief.
3. **Am I proud of it?** No, not yet. I cannot be proud of a level I have not seen once. The logic follows the brief closely and the shared day's results come out as the brief says they must, but whether the Snow Table is "a picture to be proud of", whether the cards stay clear of the faces and the docks, and whether a held piece sits exactly under the pointer can only be judged from pictures.
4. **Am I impressed by the experience?** I cannot say. The design in the brief is a good one, and the code carries all of it, but an experience is judged by playing it, and nobody has.
