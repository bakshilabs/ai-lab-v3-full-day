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

## Repair pass (15 Dec 2026, later)

Runs in this pass: `--run=p4` (the sample play, with a new diagnostic in `play.mjs`), `--run=p5 --second`, and the key screens `--run=k1 --size=1366x768 --at=...` exactly as handed over. The Mac refused two commands: a separate probe script run from `/tmp/rb-probe/probe.mjs` (its third run), and `play.mjs --run=p4b` (the sample play after adding one more diagnostic). No whole play passes yet.

**Scout and the farm's dock: what was found, and what was not.**

1. `play.mjs` now says what lay under the pointer whenever a press does not lift a piece (it changes no check). In p4 and p5, at the press on Scout on the farm's dock after "Try the hour again", the topmost thing under the pointer was Scout's own piece (then the farm's dock, then the picture); the step was "place"; no piece was held; the slip, the bubble, the round picture and the instruction pages were all closed; no piece was moving; and Scout stood on the farm's dock as a docked piece. By the code, `pieceDown` would lift Scout in that state.
2. `level.js` now records, in `ST.lastDown`, each press that reaches a piece (it changes nothing the child sees). In p5 the last press recorded before the failing one was the earlier press at "Turn Scout over" during the opening. So **the press on Scout on the farm's dock never reached Scout's own handler at all**, although Scout was the topmost thing at that point a moment later. Nothing in the level, the valley, the kit, `pressable`, `discovery` or `instruct` stops a press, except `instruct.js` while instruction pages show, and none were showing. The cause is therefore still not found, and nothing in the level was changed to repair it.
3. A second, related fault was found. **The turn-over tab of a piece in the tray cannot be pressed**: although the tab is drawn on top of its piece (z-index 7 against 6), the page reports the piece, not the tab, as the thing under the pointer at the tab's centre (seen with the probe script). So at "Turn Scout over" the press picks Scout up instead (`ST.lastDown` shows it at step "table"), and the click that follows puts it straight back in the tray. Scout is never turned over, so `board.underside` cannot be awarded on the sample path even when Scout is moved later. This also is not yet understood or repaired.
4. The next useful step is the refused run, `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/rescue-crew/levels/3-resource-board/play.mjs --run=p4b`, which prints `lastDown` at the failing press, or a probe in the browser that lists every listener a press passes through.

**The second-play expectation was corrected** (`play.mjs`). The brief says the second hour gives a tick "after the tick plan above"; the second play keeps Tally's plan for the first hour (the brief asks only that it press "Skip the instructions"), so the pavilion and the farm wait. By the brief's own rule for the mark ("a dash if one is" still waiting), the truck to the farm and the medic van to the school hall then leave the pavilion waiting, which is a dash. The second play now checks for exactly that (a dash, with only the pavilion waiting) instead of a tick; the first play still checks for the tick. In p5 the second play gave that dash with only the pavilion waiting.

**Results of p4 and p5 (first play):** Scout stays on the farm, so the "tick plan" leaves 3 Pine Row and the farm waiting (a dash), `board.underside` is not awarded, the second hour leaves 3 Pine Row waiting (a dash), and the discoveries come as `board.waited`, `board.compare`. There were no page errors. The last contact sheet of a whole play is `pictures/p5/sheet.jpg`.

**Key screens at 1366 by 768** (`pictures/k1/sheet.jpg`, no problems reported by the script). Seen there and not judged here: the tower clock is cut at the top; from the first result on, the camera stands closer to the crew than on the placing screens; at the results the facts at the upper left run close to the "Still waiting" words; at the mark of the first hour both "Try the hour again" and "On to the second hour" look as if they carry an outline, which should be checked against the one-turning-outline rule.

## The two click faults found and repaired (15 Dec 2026, later still)

Runs in this pass: `--run=d1` (the sample play with a new event log, before the repair), then after the repair `--run=p6`, `--run=p6b` and `--run=p7 --second`. The Mac refused no command. **The sample play and the second play now pass with no problems** (`pictures/p6b/sheet.jpg` and `pictures/p7/sheet.jpg`, the last contact sheet).

**The cause of both faults was one and the same.** Every thing over the picture (pieces, tabs, docks, flags, waiting figures, cards and the rest) stood at left 0, top 0 and was moved to its place by its `transform`. The shared `pressable.css` gives every pressable thing under the pointer `translate: 0 -4px; scale: 1.06`. The `scale` property is applied outside the `transform`, about the element's own centre at the top left corner of the picture, so it multiplied the whole translation: a hovered thing jumped by 6% of its distance from the picture's left and top edges, away from the pointer. The event log of d1 shows it. At the tab of Scout in the tray, the tab's box was at 823, 432 at rest and at 871, 453 while hovered, so the point under the pointer was left to the piece (or, a moment later, to the picture). On the farm's dock Scout stands at about x 926, so it jumped about 55 pixels to the right as soon as the pointer reached it, and the press landed on the farm's dock (`pointerdown` target `button.rb-dock`); a moment later the hover had ended, Scout was back, and the page again reported Scout as the topmost thing, which is why the earlier diagnostics were misleading. The other pieces lie further left, where the jump is smaller than half a piece, so they were still under the pointer and lifted.

**The repair** is in `setXY` in `level.js`: it now places each thing by its `left` and `top`, and the `transform` only centres it on its point (or stands it on it). The hover of `pressable.css` now grows the thing in place, as the shared file intends; nothing moves at rest, and the pictures are the same as before. The comment at the top of `level.css` says the same. No shared file was changed.

**A third, smaller point** in the script: "Show me" ran 0.8 seconds past the script's 9.5-second wait, so the script's press on Scout's tab came while the demonstration was still running, and a turn made then counts as part of the demonstration (`ST.demo`), so `board.underside` was not awarded although the tab now worked (p6). `play.mjs` now waits until the demonstration has ended before pressing the tab; no check was changed or removed. Whether a child's own turn during "Show me" should count is a question for the design agent, not changed here.

**Results.** First play (p6b and the first half of p7): Tally's plan gives a dash with the pavilion and the farm waiting; after "Try the hour again" Scout lifts from the farm's dock and the tick plan leaves only the farm waiting (a tick); the second hour gives a tick; the discoveries come as `board.underside`, `board.waited`, `board.compare`. Second play (p7): "Skip the instructions" is offered, Tally's plan is kept, and the second hour gives the expected dash with only the pavilion waiting; each discovery is held once. No page errors.

**Diagnostics left in place** (they change no check): `ST.lastDown` in `level.js`; in `play.mjs` an event log of every press (`window.__ev`), a `why()` print when a press does not lift a piece, and a print before and after the press on Scout's tab. Items 4 to 12 of the handover pass and the observations on the key screens above still stand.
