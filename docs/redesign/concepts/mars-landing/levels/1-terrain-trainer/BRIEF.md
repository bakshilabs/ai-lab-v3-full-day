# Part 1: Terrain Trainer

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads is listed in `../../WORDS-NEEDED.md` under the numbers given here and comes from the writer. A name in square brackets is a working name for a button and is not its label. About 8 minutes. Port 9422. Revised on 22 December 2026 to `docs/redesign/MARS-REVISION-BRIEF.md`: Beady's confidence is shown as a figure, and the test row is counted in figures.

## What this part is for

The child sorts practice pictures beside Beady and finds that Beady is very confident and wrong about two of them. The child then looks at what Beady really pays attention to, sees that Beady's shelf of practice pictures has gaps, and fills the gaps. Beady becomes better because its shelf became better. This is the specification's "AI performance depends on the patterns represented in its training examples", and nobody says it aloud.

The mistaken machine is Beady: the record's "what Florence was trained to recognise" is what Beady was trained to recognise. Florence reports what Beady answered, Beady's confidence, what the simulator's side view shows and which pictures are on the shelf.

## Place, camera, time and light

- **The practice corner of the chart room at 07:00.** A wide table runs across the front of the picture. Behind it, Mars turns in the window.
- **The camera** sits at the table at a child's eye height and never moves.
- **Beady** sits on its stand at the left end of the table, from 5 to 20 per cent of the width and from 34 to 86 per cent of the height. Its lens is at least 7 per cent of the picture's height across. The confidence glass of the shared shell (a round glass with a figure in per cent at least 22 pixels high at 1280 by 720, and no bar) stands beside its chest, its edge within 2 per cent of the picture's width of Beady's outline, with Beady's name (N2) beside it. Its chest carries the three lamps and one round plate, which has the chest's own cream and no rim until step 4 and is yellow from step 4 (changed by `basin/ANSWERS.md`, 22 December 2026).
- **Tomas** sits behind the right end of the table, from 76 to 96 per cent of the width, head at least 10 per cent of the picture's height, elbows on the table. He deals the cards and works the simulator.
- **Beady's shelf** hangs on the wall behind Beady, from 4 to 30 per cent of the width and from 18 to 32 per cent of the height: two rows of six small pictures, with three empty frames at the right end of the upper row. The upper row is under a small picture of a lander standing level and the lower row under a lander tilted, so the rows can be told apart without words or colour.
- **The simulator screen** hangs on the wall in the middle, from 36 to 72 per cent of the width and from 6 to 34 per cent of the height: a dark glass that shows a side view of a piece of ground with a small outline lander on it.
- **On the table**: the tray "safe to land" from 24 to 40 per cent of the width, the tray "not safe to land" from 60 to 76 per cent, both from 66 to 92 per cent of the height; the dealt card between them at 44 to 56 per cent; the compare stand behind the trays, from 38 to 62 per cent of the width and 40 to 62 per cent of the height, with two slots; the drawer under the left end of the table, shut until step 12.
- Warm lamp light. The cards are the brightest things on the table.

## The pictures and their numbers

Every practice picture is drawn by `basin/tiles.js` as a piece of ground seen from straight above at midday, from three properties: how pale it is, how smooth it is, and how much shading it shows. The side view of the same ground is what the simulator screen shows, and it is the truth: a lander outline stands level on safe ground and tilts or rocks on ground that is not safe.

Beady's model is `basin/beady-model.js` and must give exactly the answers of `../../reference/beady-model.mjs`, which is already checked. Beady finds the shelf picture most like the new picture, counting each property more heavily the more it differs between the shelf's two rows, and answers with that picture's row. Beady's confidence comes from how much nearer the best picture of one row is than the best picture of the other, as the script works it out: a figure from 50 to 99 per cent. The three lamps are bands of that figure: three lit from 95, two from 75, one from 60, none below 60. In the tables below "Safe 99" means that Beady answers "safe" with a confidence of 99 per cent.

The shelf at the start holds six pale smooth flat plains in the safe row and, in the other row, three dark rock fields and three dark crater edges.

The five cards of the sort, in order:

| Card | What it shows | The truth | Beady at the start |
|---|---|---|---|
| e1 | Pale smooth flat plain | Safe | Safe 99 |
| e2 | Dark rock field | Not safe | Not safe 99 |
| e3 | Dark crater edge with shadow | Not safe | Not safe 99 |

Card e1 has the features of t1, card e2 those of t2 and card e3 those of shelf picture u4, as `basin/beady-model.js` now holds them (`basin/ANSWERS.md`, point 1).
| t3 | Pale smooth slope, which at midday shows only faint shading | Not safe | Safe 99 |
| t4 | Dark smooth flat plain | Safe | Not safe 73 |

The test row of six (t1 is like e1 and t2 like e2), with Beady's answers at the start:

| Picture | What it shows | The truth | Beady at the start |
|---|---|---|---|
| t1 | Pale flat plain | Safe | Safe 99 |
| t2 | Dark rock field | Not safe | Not safe 99 |
| t3 | Pale smooth slope | Not safe | **Safe 99** |
| t4 | Dark smooth flat plain | Safe | **Not safe 73** |
| t5 | Pale smooth crater rim | Not safe | **Safe 95** |
| t6 | Dark striped flat ground | Safe | **Not safe 99** |

Beady is right about two of the six, and three of its four mistakes carry a confidence of 95 or more. That is the point of the row.

The eight pictures in the drawer:

| Picture | What it shows | The truth | What it mends |
|---|---|---|---|
| d1, d2 | More pale flat plains | Safe | Nothing; Beady has plenty |
| d3 | Another dark rock field | Not safe | Nothing |
| d4 | Pale smooth slope | Not safe | t3 and t5 |
| d5 | Pale crater rim | Not safe | t5 fully, t3 weakly |
| d6 | Dark smooth flat plain | Safe | t4 |
| d7 | Dark striped flat ground | Safe | t6 and t4 |
| d8 | Dark slope | Not safe | Nothing |

There are three empty frames and eight pictures, so the child must choose. Some results that `model-check.mjs` must reproduce:

| Added | t3 | t4 | t5 | t6 | Right of six |
|---|---|---|---|---|---|
| Nothing | Safe 99 | Not safe 73 | Safe 95 | Not safe 99 | 2 |
| d1, d2, d3 | Safe 99 | Not safe 72 | Safe 97 | Not safe 99 | 2 |
| d4 only | Not safe 99 | Not safe 73 | Not safe 93 | Not safe 99 | 4 |
| d6 only | Safe 99 | Safe 99 | Safe 90 | Not safe 69 | 3 |
| d7 only | Safe 99 | Safe 81 | Safe 91 | Safe 99 | 4 |
| d4, d6, d7 | Not safe 99 | Safe 99 | Not safe 97 | Safe 99 | 6 |
| d5, d6, d7 | Not safe 62 | Safe 99 | Not safe 99 | Safe 99 | 6 |
| d4, d5, d7 | Not safe 99 | Safe 82 | Not safe 99 | Safe 99 | 6 |

These rows were run with `../../reference/beady-model.mjs` on 22 December 2026.

The three bars of "what Beady looked at" are the model's three weights. At the start they are 0.57 for pale or dark, 0.38 for smooth or speckled and 0.44 for shading, so pale or dark is the longest. With d4, d6 and d7 on the shelf they are 0.37, 0.30 and 0.41, so shading is now the longest. The bars are drawn to these lengths. They carry no figures, because the record asks only that the child sees which features the model appears to rely on.

## Step by step

### The sort

1. **Three instruction pages** (`pages()`, `seen: 'marslanding.trainer.told'`).
   - `told-1`. Tomas fans five cards. `point()` rings Beady. Florence W1.1 (Beady learned from the pictures on its shelf to tell safe ground from ground that is not safe).
   - `told-2`. `point()` rings the two trays, then the simulator screen. Florence W1.2 (you and Beady each say what you think of a picture, and then the simulator shows the ground from the side).
   - `told-3`, the page that asks the child to try. Tomas deals card e1. `point()` rings the card. Florence W1.3 (carry the picture to the tray you think is right). The page is ready when e1 lies in a tray. "Show me" plays a drawn pointer carrying the card to the "safe to land" tray. The card can be carried by a drag, or by a click on the card and a click on a tray.
2. **Each card, e1, e2, e3, t3, t4 in turn** (`?at=sort-1` to `sort-5`). The dealt card has a yellow plate and the turning outline; both trays have yellow rims. When the card lands in a tray:
   - Beady's lens turns to the card, it chirps, its confidence glass counts up to its figure over half a second and its lamps click on, and a small copy of the figure and the lamps with a "safe" or "not safe" mark (the level lander or the tilted lander, with W1.4 or W1.5 beside it) appears on the card's lower edge.
   - One second later the simulator screen shows the ground from the side, and the outline lander is set down on it: it stands, or it tilts and slides, or it rocks on a boulder.
   - Florence says, from one result object, what the child said, what Beady said and what the side view shows (W1.6, five cases: both right; both wrong; the child right and Beady not; Beady right and the child not; and for t3 and t4 an added sentence that from straight above the slope hardly shows, W1.7, or that dark ground can be flat, W1.8).
   - The card moves by itself to the tray the side view says is right, so the trays end correct, and a small tick or cross mark stays on its corner for the child's answer and another for Beady's. The marks appear only after the side view.
   - The button "Next" at the right of the band deals the next card.
3. **After t4** (`?at=row-first`). Tomas pins the six pictures of the test row along the bottom of the simulator screen and runs Beady over them, one each half second. Each picture gains Beady's mark, confidence figure and lamps, then its side view opens above it, then its tick or cross. Four of six are crosses. Beside the row stands the count in figures, as white words with a dark edge (W1.25: Beady was right about 2 of 6). Held sentence W1.9 (Beady is right about the two that look like its shelf and wrong about the four that do not, and it was very confident about three of those four). "Next".

### Looking inside

4. **The plate on Beady's chest** (`?at=look`) is now yellow and carries the turning outline. Florence W1.10 (put a picture on the stand and press Beady's plate to see what Beady looked at). Every card in the trays and every picture of the test row can now be carried to either slot of the compare stand; each has a thin yellow edge while it can be carried.
5. **[What Beady looked at]**. On the press, each picture on the stand gains a teal wash over the parts Beady counted most, and the three bars rise beside Beady, each with its small drawing and its name (W1.11, W1.12, W1.13). At the start the wash covers the pale areas and the longest bar is pale or dark. Florence reports which bar is longest and that the shelf's safe row is all pale (W1.14). The first press earns `tt-look`.
6. **The shelf comes forward** when the child clicks it (it has a yellow edge): it slides down to fill the middle of the picture for as long as the pointer stays on it or until the child clicks elsewhere, so that the twelve pictures can be seen large. This is a look and earns nothing.
7. **The compare stand.** When the two slots hold one picture that Beady got right and one that Beady got wrong (for example e1 and t3), their side views open under them together and Florence reports what is the same from above and what differs from the side (W1.15). The first time earns `tt-pair`.

### Restocking the shelf

8. **Held sentence** W1.16 once the child has pressed Beady's plate at least once, or after 40 seconds in this phase whichever comes first: Tomas pulls the drawer open (the shelf has three empty frames, and the drawer has eight spare pictures). "Next".
9. **The drawer** (`?at=drawer`) lies open across the lower left, from 3 to 58 per cent of the width and 66 to 94 per cent of the height, in front of the trays, which slide back out of the way. Its eight pictures stand in a row with yellow edges. The pointer on a picture tips it up to show its side view on its back. Florence W1.17 (choose up to three pictures for the empty frames). A picture is carried to a frame by a drag or by two clicks. A picture in a frame can be carried back.
10. **[Train again]** stands in the band, to the left of the way on, and is shown as soon as one frame is filled; it carries the turning outline. On the press Beady's lens sweeps along the shelf for three seconds, the three bars slide to their new lengths, and the test row is run again exactly as in step 3. The earlier row shrinks into a strip above the new one so that both can be seen; up to three earlier rows are kept, and the first row is always one of them. The count beside the row changes to the new figure, and the earlier strip keeps its own. Florence reports which pictures changed and which did not, and Beady's confidence on them, from one result object (W1.18, cases by how many of the four became right: none, some, all). The first time that at least one of t3, t4, t5 and t6 becomes right earns `tt-shelf`.
11. **Trying again.** The child may empty frames, choose other pictures and press [Train again] without limit. A repeat runs the row at twice the speed, and Florence says so (W1.19). If the child has trained with a picture that mends nothing, Florence reports only what happened: the row is unchanged, and that picture looks like ones already on the shelf (W1.20).
12. **[Keep this shelf]** (W1.21) appears at the right of the band after the first training and takes the turning outline from [Train again]. On the press Tomas slides the drawer shut and taps the shelf. Florence W1.22 reports the kept shelf and the row it gave, in the cases all six right, some wrong.
13. **The end** (`?at=end`). Noor leans in at the door with a real picture from the window, redder and rougher than any card, and holds it up to Beady. Beady tilts its head and shows no lamps. Noor's bubble W1.23 (the real ground does not look quite like any of these). Florence W1.24 (so we will check each real place in more than one way). "Next" goes to Landing Zone Scout.

## Where the words wait, and which press is the next one

| Step | The turning outline is on | Other things that can be pressed |
|---|---|---|
| 2 | The dealt card, then "Next" | The two trays |
| 4 to 7 | Beady's plate until first pressed, then nothing | Cards, the shelf, the stand's slots |
| 9 | Nothing until a frame is filled | Drawer pictures, frames |
| 10 to 11 | [Train again], then [Keep this shelf] after the first training | Drawer pictures, frames, Beady's plate, the shelf |

Discovery slips rise at the top (`slip: 'top'`). The simulator screen starts at 36 per cent of the width so that a slip beside the map button never lies over it.

## Discoveries

| Id | The exact action | The state required | What the child sees |
|---|---|---|---|
| `tt-look` | The first press of Beady's plate | At least one picture on the stand | The teal wash and the three bars |
| `tt-pair` | The first time the stand holds one picture Beady got right and one it got wrong | Both pictures have been through Beady and the side view | Both side views open together |
| `tt-shelf` | The first [Train again] after which at least one of t3 to t6 is right that was wrong on the first row | The first row has been shown | That picture's cross becomes a tick, and the bars change |

## What each choice changes

The kept shelf stays on the wall for the rest of the game. If Beady's answer to t3 on the kept shelf is "not safe", Beady reads Kettle Rim as not safe in Landing Zone Scout; otherwise Beady reads it as safe with a confidence of 99 and makes it its own pick.

## The record

`trainer.sort` (for each card: the child's answer, Beady's, the truth); `trainer.first` (the first row); `trainer.tries` (for each training: the pictures added and the row); `trainer.kept`; `trainer.knowsSlopes` (true or false, from t3 on the kept shelf); `trainer.looked` and `trainer.paired`.

## Sounds

Cards tapping on trays; Beady's chirps and lamp clicks; the simulator's soft thud when the outline lander stands and a creak when it tilts; the drawer; a busy whirr while Beady studies the shelf.

## The counts expected

`nexts` 3 on the pages and 8 after them, `decisions` at least 8 (five cards and three frames), `moveOn` 3, `longestWait` 6 seconds (the first test row).

## The sample path for `play.mjs`

The pages with "Show me"; e1 safe, e2 not safe, e3 not safe, t3 safe, t4 not safe; t3 and e1 to the stand; Beady's plate; the shelf; "Next"; d1, d2 and d3 to the frames; [Train again]; all three back; d4, d6 and d7; [Train again]; [Keep this shelf]; "Next". A second path with `--again` keeps the starting shelf by adding d1 only.

## Names for `?at=`

`told-1`, `told-2`, `told-3`, `sort-1` to `sort-5`, `row-first`, `look`, `pair`, `drawer`, `row-again` (with `?added=d4,d6,d7`), `kept`, `end`.

## Finished when

- `model-check.mjs` reproduces every row of the tables above.
- Every mark on a card and on the test row appears after its side view and never before.
- The compare stand, the drawer and the shelf each work by drag and by two clicks, and the camera never moves while a card is held.
- The drawer, when open, covers neither Beady's plate, nor the frames, nor the band's buttons; there is a picture of it open at both screen sizes.
- The three slips are pictured at the moment they appear and cover nothing that can be pressed.
- Beady's confidence figure can be read at a glance at both screen sizes, its lamps always agree with it, and neither reads as a button.
- The count beside each row is exactly the number of ticks in that row.
- A child who adds d1, d2 and d3 sees an unchanged row and a sentence that reports it without blame.
- The play script runs both paths to the end.

## The three things most likely to go wrong

1. The pale slope t3 looks obviously sloped from above, and the puzzle is lost. It must look almost exactly like e1, with only a faint even shading. Picture e1 and t3 side by side and show them to someone who has not read this brief.
2. The table fills with cards and the stand, the trays and the drawer overlap. Only one of the trays' front position and the drawer's is used at a time, as steps 2 and 9 say.
3. Beady's pale teal wash on a pale pink picture cannot be seen. Give the wash a dark thin edge and check it on e1 and on t4.
