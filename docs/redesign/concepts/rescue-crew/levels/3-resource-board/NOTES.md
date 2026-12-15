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

## Handover pass (15 Dec 2026)

The level has now been seen and played. Runs: `--run=a1 --at=...` (single pictures, `pictures/a1/sheet.jpg`), `--run=p1` (whole play, `pictures/p1/sheet.jpg`), then after repairs `--run=p1b` (`pictures/p1b/sheet.jpg`) and `--run=p3 --second` (`pictures/p3/sheet.jpg`, the last contact sheet). There were no page errors in any run. No whole play passes yet.

What was seen and repaired, in `level.js`:

1. The line "As it stands, …" under the model was covered by the pieces' turn-over tabs. The line now stands 36 pixels under the docks instead of 44, and each tab sits 38 pixels right and 24 pixels up from its piece instead of 36 and 30. In p1b the line is whole.
2. On the result, 3 Pine Row's flag and time ran under the pavilion's waiting figure. Flags now stand 40 pixels right of their place and waiting figures 40 pixels left, instead of 54 and 58.

And in `play.mjs`: after "Try the hour again" and at the start of the second hour the script now waits 0.8 seconds for the pieces to be drawn on their docks before it reads where they are. That did not cure the fault below.

What is still wrong:

1. **Scout cannot be moved off the farm after "Try the hour again".** On every run, the drag of Scout from the farm's dock to 3 Pine Row does not lift it (in `pictures/p1b/16-place.jpg`, taken half-way through the drag, nothing is held), while the plough, the truck, Trundle and the van move from their docks as they should. So the tick plan is never made: the record shows Scout still at the farm, `board.underside` is never awarded, 3 Pine Row waits in the first hour, and the second hour then gives a dash instead of the brief's tick. The cause was not found by reading the code. The tick-first run (`--run=p2 --tickfirst`), which would show whether Scout can be lifted from the tray at all, was refused by the Mac.
2. With `--second`, the script expects a tick in the second hour although the second play does not make the tick plan first, so that check cannot pass on the second play as the script is written.
3. "Show me" took longer than the script's 9.5 seconds once (p1b), so the check found the plough still held; in p1 and p3 it passed.
4. While each hour runs, nobody speaks: the band holds only "Pause" and no sentence. The brief gives no sentence for that moment.
5. The longest wait counted is about 20 seconds, against 9 in the brief, and the first action about 32 seconds because the script leaves the first page alone for 30 seconds.
6. The tower clock at the top of the picture is cut by the top edge ("12:00" shows only its lower half).
7. Tally stands at the right end of the table, and its dial (drawn in the shared `valley/machines.js`) is a cream face with figures round the edge and one hand, which reads as a round clock with hands. It is in the shared valley, which this pass may not change.
8. When the result has three buttons in the band ("Try the hour again", "Compare two plans", "On to the second hour"), the band grows and the picture becomes shorter (`pictures/p1/23-compare.jpg`), against the rule that the picture keeps its size.
9. The underside paper of a turned piece covers the docks and the line under the model while it is open (`pictures/a1/underside.jpg`).
10. The need cards cover the crew's bodies below their faces; the faces stay clear.
11. Items 2 to 8 of "What is still wrong, or not known" above still stand; item 1 is answered by the pictures above.
12. The key screens at 1366 by 768 (`--run=k1`) were refused by the Mac and have not been taken.
