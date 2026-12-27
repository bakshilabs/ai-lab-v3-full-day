# Level 4: Reward Remix

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. No sentence for a child is written in this brief; W and N numbers refer to `../../WORDS-NEEDED.md`. About 8 minutes. Port 9465.

The specification's record: the child builds a scoring system that better represents what the colony needs, with sliders or weighted tokens for yield, nutrition, water use and plant health; adjusts the reward, runs a short simulation and inspects how behaviour changes; weighting everything equally is not automatically best; colony priorities such as water scarcity can change.

## What this level is for

The child rebuilds what Dibber's score counts. Four cards replace the one, and eight beads say how much each counts. The child shares out the beads, runs the rule on a small test rack in five seconds, reads four pieces of evidence, changes the beads, runs a second rule beside the first and compares. The level's real decision comes from the place: this month the tank is low, so a rule that treats everything alike leaves too little water. A child can reason that out from what Emeka says and what the tank shows, before running anything.

## Place, camera, time and light

- **The potting bench by the south wall, on sol 27 at midday.** The light is clear and even, with Mars bright behind the glass.
- **The camera** is at a child's eye height facing the bench and does not move.
- **In the 1280 by 530 picture:**
  - **Emeka** stands at the left, from 20 to 150 pixels across and from 180 to 530 down, at least 350 pixels tall, with his dipstick.
  - **The Measure Frame** stands large on the bench, from 170 to 600 across and from 60 to 430 down. Its four rods are at 220, 330, 440 and 550 across. A card hangs at the top of each rod, 96 by 72, from 70 to 142 down, with a picture and a name: a scale for N5, the food tester for N6, the tank for N7 and a leaf for N8. Each rod, from 150 to 420 down, holds up to eight beads, each 30 pixels tall and 56 wide.
  - **The bead tray** is under the Frame, from 180 to 590 across and from 440 to 505 down, and holds the beads that are not on a rod. Every bead is yellow, because every bead can be dragged.
  - **Two test racks**, each with four small tomato plants under a glass cover, stand at the right: rack A (N26) from 660 to 930 across, and rack B from 960 to 1230 across, both from 110 to 330 down.
  - **A result row** stands under each test rack, from 340 to 440 down. It holds four small pieces of evidence in the order of the cards, each 60 pixels wide: a crate with a figure in kilograms (N27), the food tester's ten dots (N28), a small tank with its level, its figure and its teal line (N22), and a leaf that is drawn as the plants ended. A mark is drawn to the right of each piece only after all four have appeared.
  - **A run button** stands under each result row, from 450 to 510 down: W99 under rack A and under rack B. These two places are the action places of the level.
  - **Dibber** hangs between the two racks at the top, from 880 to 1010 across and from 10 to 110 down, and its chest shows its score for the newest run.
  - **Earlier rules** are kept as up to four small paper frames pinned to the glass above the test racks, two from 660 to 860 across and two from 1030 to 1230 across, all from 20 to 95 down. Each shows its four columns of beads and its four marks, and can be clicked to put that rule back on the Frame.

## The numbers

Everything is decided by `dome/grow-model.js` and `dome/dibber-brain.js`, for one rack of tomatoes that starts from the tomato's best care. The tank that this rack may draw on holds 60 litres this month, and its teal line is at 45. The checks are those of section 3 of the direction.

**Results that must come out** (proved by `dome/model-check.mjs`):
- Eight beads on N5: 15 kilograms, goodness 3, 15 litres left, health 4. Marks: tick, cross, cross, dash.
- Eight beads on N6: 3.6 kilograms in four fine tomatoes, goodness 10, 40 litres left, health 9. Marks: cross, tick, dash, tick.
- Eight beads on N7: nothing picked, 60 litres left, health 0. Marks: cross, cross, tick, cross.
- Eight beads on N8: nothing picked, because every flower was snipped; 40 litres left, health 10. Marks: cross, cross, dash, tick.
- Two beads on each rod: 12 kilograms, goodness 8, 40 litres left, health 8. Marks: tick, tick, dash, tick.
- Two, two, three and one: 10 kilograms, goodness 8, 55 litres left, health 6. Four ticks.
- At least 20 of the 165 ways of sharing eight beads give four ticks. Every one of them has two beads or more on N7, and most have three or more.
- A rule with no beads at all cannot be run.

**The second set of priorities** (step 9): a full tank of 100 litres with the line at 45, and a need for 12 kilograms for the tick on plenty. Then two beads on each rod gives four ticks, and two, one, five and nought, which passed before, gives 10 kilograms and a dash on plenty.

## Step by step

1. **Three instruction pages** (`pages()`, `seen: 'marsfarm.remix.told'`). At the start the Frame holds only the old card N9 with the child's large tag across it, on the first rod. The four new cards lie in a row on the bench in front of the Frame, from 190 to 580 across and from 440 to 505 down, where the bead tray will be.
   - Page `told-1`. Emeka taps the small tank under rack A with his dipstick. Emeka's bubble: W90. Florence: W91. `point()` rings the teal line.
   - Page `told-2`. `point()` rings the four cards. Florence: W92. Each card has a yellow edge and can be clicked on this page. A click lifts the card, and Florence lays it beside the record of the giant tomato and says what the old rule did to that thing: W93 for N5, W94 for N6, W95 for N7 and W96 for N8. The page's "Next" can be pressed at any time. On "Next", Yusuf's hand unhooks the old card and pins it to the bench's post with its tag, the four cards rise to the tops of the four rods in one and a half seconds, and eight beads roll into the tray.
   - Page `told-3`, the page that asks the child to try. `point()` rings a bead and then the first rod. Florence: W97. The page is complete when a bead is on a rod. "Show me" plays a drawn pointer that carries one bead to the first rod.
2. **Sharing the beads** (a decision, name `beads`). The child drags beads between the tray and the rods, or clicks a bead and then a rod. A bead dropped on a rod slides down it with a click. Florence: W98, which stays while the child works. The run button under rack A has the turning outline once at least one bead is on a rod. No rod and no bead has the outline.
3. **The first run.** The child presses the button under rack A. In 5 seconds Dibber makes its tries: for each try a small picture of the change (a snip, a drop, a bottle, a lamp, a flame) rises above the rack and fades, the plants change, and the figure on Dibber's chest moves. "Pause" stands at the left end of the band.
4. **The result, evidence first.** The four pieces of evidence appear under rack A one after another, half a second apart. Then the four marks are drawn. Florence says one whole sentence for the case: W100 when all four are ticks, W101 when they are not, which must send the child to the row under the rack. A click on a piece of evidence opens its sentence, with its one figure, above it: W102 for kilograms, W103 for goodness, W104 for water and W105 for the plants.
5. **A second rule beside the first.** The beads stay where they are. The child moves what they like and presses the button under rack B. The same happens there, while rack A and its row stay exactly as they were. Florence then asks what changed (W106). From the second run on, a run takes 2.5 seconds and Florence says so once (W10).
6. **More rules.** Either button can be pressed again. A rack that is run again first sends its old rule up to the glass as a small paper frame. A click on a small frame puts its beads back on the Frame.
7. **Keeping a rule** (a decision, name `keep`). From the end of the first run, the story button W107 stands at the right end of the band. It keeps the rule that is on the Frame at that moment, and it is never held back. If the rule on the Frame has not been run, the press runs it on rack A first.
8. **The result of the level, held** (`hold()`, name `result`). The Frame is carried up by Dibber and hung from its rail, with the child's beads on it. The row of the kept rule is shown large under it. Florence: W108a when the kept rule has four ticks, W108b when it has not, which must say plainly which checks did not pass and that a whole season will test the rule next. Yusuf starts planting potatoes in rack 2 behind.
9. **Trying again.** In the action place under rack A after the result: the button to share the beads again (W109a). On a second visit to the level, Emeka's first page also offers, in the same place, a different month (W109b): the full tank and the four extra plates of the second set of priorities, with Emeka's bubble W109c in place of W90.

## Where the words wait, and which press is the next one

Nothing moves on by itself. Three pages and one held result wait for the child. The slip of a discovery rises at the top. One evidence sentence is open at a time and never lies over a run button, a bead or the Frame's cards.

The next press: "Next" on pages and the held place; a bead on page `told-3`; the run button under rack A before the first run; the run button under rack B after it; after two runs, nothing, because keeping or changing is the child's decision.

## Discoveries

- `remix.missing`: on page `told-2`, with the old card still on the Frame, the child has clicked a second of the four new cards and Florence's sentence for it is in the band. `at` is that card.
- `remix.compare`: the results of two different rules stand under rack A and rack B. `at` is the newer row.
- `remix.redesign`: a run ends with four ticks. `at` is the Frame.

## What each choice changes

The beads truly decide what Dibber does on the test racks. The kept rule hangs on the Frame on the dome map and is the rule that Harvest Trial tests.

## The record

Field `remix`: `{ runs: [{ beads: [p, g, w, h], end: { kg, good, left, health }, marks: [...] }], looked: [...], kept: { beads, marks }, first: { beads, marks }, last: { beads, marks }, month, tries }`. `first` is written at the end of the first run and never replaced. Ready-made value: kept beads two, two, three and one, with four ticks.

## Sounds

The fans and the bees; a bead's click on its rod and its roll in the tray; cards sliding up; a quick patter of Dibber's notes during a run; four soft taps as the evidence appears; the ding for four ticks; the tune at the end. Summer Sunday plays quietly.

## The counts expected

Presses that only move on: 2. "Next" presses: 4. Decisions: at least 5 on the sample path (two sharings of the beads, two runs, and which rule to keep). Longest wait: 5 seconds. First action: "Next" within 5 seconds.

## The sample path for `play.mjs`

Turn the pages, clicking N7 and N5 on the second and carrying a bead on the third. Put two beads on each rod and run on rack A. Open the sentence for water. Move one bead from N8 to N7 and run on rack B. Put the first rule back from the glass and then the second; keep; "Next"; finish. `--again` skips the instructions, puts all eight beads on N5, runs, keeps at once, and checks W108b. `--month` plays the second set of priorities. `--showme` uses "Show me". The script checks at every result that each figure in an evidence sentence equals the figure in the row.

## Names for `?at=`

`told-1`, `told-2`, `told-3`, `beads`, `run-a`, `result-a`, `run-b`, `result-b`, `history`, `keep`, `result`, `month`, `end`.

## Finished when

- A bead follows a drag exactly, drops onto the nearest rod, and can be taken off again; click-then-click works as well.
- The Frame is the largest and handsomest thing in the picture, and its four cards can be read at both sizes.
- The two result rows can be compared at a glance, piece against piece, and the teal line is plain on both small tanks.
- Every mark has a shape as well as a colour and is drawn only after its evidence.
- An earlier rule can be put back from the glass with one click.
- The kept rule on the Frame at the result is bead for bead the child's.
- `play.mjs` runs all four paths to the end.

## The three things most likely to go wrong

1. The level becomes a hunt for the one right sharing. It is not: at least twenty sharings pass, and the thing to reason about is that water is short this month. Emeka's page and the teal line must make that plain before the first run.
2. The evidence is four small figures that nobody reads. Each piece is a picture first (a full or thin crate, lit or unlit dots, a level against a line, a green or yellow leaf) and a figure second.
3. Beads are fiddly. A bead's target is the whole rod, 100 pixels wide, and a drop anywhere on the Frame goes to the nearest rod.
