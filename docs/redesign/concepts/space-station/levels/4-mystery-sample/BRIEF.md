# Level 4: Mystery Sample

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-L1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 7 minutes. Port 9405.

## What this level is for

The Sorter puts six jars of samples into the right drawers in six seconds, which no person could do. The seventh jar holds something it has never been shown, and it reaches for the nearest of its five drawers all the same. The child tests the sample with a magnet, water and a lamp, finds that it fits none of the five kinds, and either forces it into a drawer and sees what that costs, or makes a new drawer and sends a new question to the scientists on Earth. The child finds out that a machine is quick with what it knows, and that something truly new has to be handed to a person.

Part 2: "Investigate specimen outside known categories", "Unknown inputs require escalation". The machine that classifies is the Sorter, not Florence, as section 3 of the direction says. Nothing on the screen says how sure Florence is. The record's "pattern matches and confidence" are the Sorter's: its screen shows its counts, such as "3 of 4", and its confidence as a percentage.

## Place, camera, time and light

- **The Lab**, in its own bright, even, slightly green light, with daylight and the turning Earth in the round window at the back.
- **The camera** floats at bench height, close, and never moves.
- **Noor** is at the left of the bench, the right way up for this level, with her feet hooked under a rail and her glasses floating on their cord. She is at least 300 pixels from the bottom of the picture to the top of her head.
- **The Sorter** stands on the bench beside her: a machine the size of a bread bin with a tray, a round lamp for an eye, a small screen and five drawers, each with a picture label: a seed, a crystal, iron grit, moss and a glass bead.
- **The sealed clear box** takes the middle of the bench. Inside it floats a clear bulb, at least 140 pixels across, that holds whichever sample is being tested. The box has two glove ports, and Noor's hands work inside it.
- **Seven jars** hang in a row on a strap above the box: six with printed labels and one whose label is torn.

## The arrangement in the picture of 1280 by 524

- Noor takes the left from 20 to 260 across. The Sorter is from 280 to 480 across and 130 to 400 down.
- The sealed box is from 500 to 920 across and 170 to 430 down. The row of jars is above it from 500 to 920 across and 100 to 160 down; each jar's click area is 60 pixels wide.
- The four tools stand on yellow plates in a row under the box from 500 to 920 across and 440 to 510 down: the magnifier, the magnet, the water and the lamp. Each plate is at least 90 pixels wide with a picture and its name.
- The evidence column on the right, from 950 across and 100 to 504 down, holds the test card: seven rows, one for each jar, and four columns, one for each test. A cell is empty until that jar has had that test. Nothing in the column can be pressed.
- The tray in Florence's band holds the three drawer buttons in a fixed place, [crystal drawer], [iron grit drawer] and [new drawer], each with its picture, and the story button at the right end.

## The numbers, in `station/sample-model.js`

Each kind has four features that can be seen and three test results.

| | Seen with the magnifier | Magnet | Water | Lamp |
|---|---|---|---|---|
| Seed | oval, dull, brown, small | does not stick | swells | no change |
| Crystal | angular, shiny, white, small | does not stick | dissolves | glints |
| Iron grit | angular, dull, dark grey, small | sticks | no change | no change |
| Moss | soft, dull, green, larger | does not stick | soaks it up | leans towards it |
| Glass bead | round, shiny, clear, small | does not stick | no change | glints |
| The unknown sample | angular, shiny, grey-green, small | sticks | gives off small bubbles | glints |

- **The Sorter** uses only what it can see. For each jar it counts how many of the four seen features match each of its five kinds and puts the jar in the drawer with the highest count. For the six labelled jars (a seed, two crystals, iron grit, moss and a glass bead) the count is 4 of 4. For the unknown sample its counts are crystal 3 of 4, iron grit 2 of 4, glass bead 2 of 4, seed 1 of 4 and moss 0 of 4, and it chooses the crystal drawer. It has no way to choose none.
- **In water**, which is a floating blob inside the bulb, the unknown sample gives off small bubbles that cling to it like a raspberry. No other kind does this.
- **A test** takes 2 seconds to play and fills one cell of the test card with a small picture and one or two words.
- **The crystal drawer's next step** is that Noor puts each of its samples in water to grow larger crystals. The two crystals dissolve. The unknown sample does not; it bubbles.
- **The iron grit drawer's next step** is that Noor hangs its samples on a magnet board under the lamp to count them. The grit stays dull. The unknown sample glints.
- **Other unknown samples for a second play** are generated from combinations of the familiar properties, as the record asks. `makeUnknown(n)` takes the four seen features of one kind, swaps one of them for another kind's when n is odd, and takes its magnet, water and lamp results from three kinds chosen in turn; it keeps a combination only if the sample differs from every one of the five kinds on at least one test. The first six that pass, in the fixed order of the table, are the six samples of [another sample]. The first two are one that looks exactly like moss (4 of 4, 99 per cent) and sticks to the magnet, and one that looks exactly like a glass bead (4 of 4, 99 per cent) and swells in water, which shows the child that a confident machine can still be looking at something new.

**Results that must come out** (`model-check.mjs`): the six labelled jars go to their own drawers with 4 of 4; the unknown sample's counts are as given; for every kind there is at least one test on which the unknown sample differs from it; bubbles belong to the unknown sample alone.

## Step by step

1. **The pages `told-1` to `told-3`.** `told-1`: Noor, the box of samples from Swift, and the Sorter, which has been shown five kinds (W-L1), with Noor's bubble. `told-2`: the sealed box, and that a sample nobody knows stays inside it (W-L2). `told-3` is the page to try: click a jar to put it in the box, then click a tool (W-L3), with "Show me", which tests a crystal with the lamp. The last page's button is [sort the jars] (W-L4).
2. **`sort`.** The Sorter takes the six labelled jars one a second. For each, its screen shows "4 of 4" beside one kind's picture and the drawer opens and closes with a tap. Florence states the count and the time (W-L5).
3. **`seventh`, held.** The Sorter looks at the torn-label jar. Its screen shows all five kinds with their counts as five short rows of small squares with the figures beside them, and the crystal drawer slides open. Noor puts a hand on the drawer and says, in a bubble, to wait a moment (W-L6). Florence states the fact that the Sorter gave every other jar 4 of 4 and gives this one 3 of 4 at most (W-L7). "Next".
4. **`free`.** The unknown sample floats in the bulb. The four tools and the seven jars can be pressed, and the three drawer buttons stand in the tray. Nothing has the outline, because testing first or choosing a drawer at once is the decision. Florence's sentence says what can be done (W-L8).
5. **`test`.** The child clicks a tool, or drags it to the bulb, and the test plays on whichever jar is in the box: the magnifier opens a round close view with the four seen features as four small pictures; the magnet swings in on an arm and the sample jumps to it or stays; a blob of water closes round the sample; the lamp warms it for two seconds. The cell fills. Florence states what the cell shows and, once a second cell in the same column is filled, whether the two are the same (W-L9, chosen by the test and the result). A click on another jar brings it into the box in under a second, so that the same test can be made on it.
6. **`crystal`.** On [crystal drawer], the Sorter files the jar. Noor takes the drawer's three samples and puts each in water. Two dissolve and one bubbles. Noor says that crystals do not do that (W-L10). Florence states what happened to the three (W-L11), held. The sample comes back to the bulb, the water cell of its row fills if it was empty, and step 4 returns with a small picture of this try pinned at the top of the evidence column, and with the losses that the section on the record below gives.
7. **`grit`.** On [iron grit drawer], Noor hangs the drawer's samples on the magnet board under the lamp. One stays dull and one glints. Noor says that grit does not glint (W-L12). Florence states it (W-L13), held. The sample comes back, the lamp cell fills, and step 4 returns with this try pinned.
8. **`new`.** On [new drawer], Noor clips a sixth drawer to the Sorter. Four picture stickers show on yellow plates above it: bubbles, a spiral, a star and a small comet. The child clicks one, and Noor fixes it to the drawer, which makes `sample.escalate`. Florence says that Noor will ask the scientists on Earth, and that the child chooses what to ask (W-L14).
9. **`ask`.** Three question cards show in the evidence column's place, over the test card, each a yellow card with one sentence (W-L15 to W-L17): one asks which of the two nearest kinds the sample is; one says what the sample did in the tests and asks what it could be; one asks whether the Sorter is broken. None has the outline. A click selects a card, which lifts; [send it] then shows with the outline (W-L18). The test card slides back when the question has gone, and a small picture of a dish aerial turns.
10. **`done`.** Noor stands the jar in the Lab window. The test card is whole in the evidence column. Three result lines show, each a short name of a check with its count and its mark (W-L19 to W-L21): labelled jars sorted by the Sorter, tests made on the unknown sample before any drawer was chosen, and where the unknown sample is now. Florence's sentence is chosen from the record (W-L22, three cases). The reply from Earth is not shown here; it arrives in the closing. The tray shows [another sample], still, and [go on] with the outline.

## Which press is the next one

Named in each step. At steps 4, 5 and 9 nothing has the outline until the child has chosen.

## Discoveries (each once only)

- `sample.evidence`: when the second cell of the unknown sample's row fills while the sample is in no drawer. `at` is the test card.
- `sample.check`: when one column holds a result for the unknown sample and a different result for a crystal. `at` is that column.
- `sample.escalate`: step 8. `at` is the sixth drawer.

## What each choice changes

The sixth drawer with the child's sticker stays on the Sorter, and the jar stands in the Lab window, where it can be seen from outside on the station map. The question the child sent decides the reply in the closing. The Crew Board gains one card under the robot (six jars in six seconds) and one under the astronaut (Noor and the new drawer), from `station/board.js` (W-B7 and W-B8).

## How the child tries again

Every test can be made on every jar as often as the child likes, and a wrong drawer always gives the sample back. [another sample] plays from step 3 with one of the two other unknown samples, as Part 2's replay asks, and the first result stays pinned.

## The record

`sample: { first, shown }`, each `{ testsBefore, cells: [...], drawers: [...], sticker, question }`. Ready-made: three tests before any drawer, the crystal drawer tried once, then the new drawer with the bubbles sticker and the second question.

## Sounds

Summer Sunday, quietly. The Sorter's printer chatter and the tap of a drawer; a click and a small ring when the magnet catches; a soft gulp as the water closes; a rising fizz for the bubbles, light and pretty; the lamp's quiet hum.

## The counts expected

`moveOn` 4, `decisions` at least 5, `nexts` 5, `firstAction` within 30 seconds of the last page, `longestWait` at most 12 seconds.

## The sample path for `play.mjs`

The pages with "Show me"; the sort; the seventh jar; the magnifier and the magnet on the unknown sample; the magnet on a crystal; [crystal drawer] and its consequence; the lamp; [new drawer]; the bubbles sticker; the second question; [send it]; [go on]. A second path, `--careless`, chooses [iron grit drawer] at once, then [crystal drawer], then [new drawer] with no test of its own.

## Names for `?at=`

`told-1` to `told-3`, `sort`, `seventh`, `free`, `test-look`, `test-magnet`, `test-water`, `test-lamp`, `crystal`, `grit`, `new`, `ask`, `done`.

## Finished when (each with a picture at both sizes)

1. Noor is at her size, and her hands are inside the box's gloves whenever a sample is handled.
2. The Sorter's five counts for the seventh jar can be read as figures with their squares.
3. Each of the 24 cells of the first six rows and the unknown sample's row fills with the picture the table gives.
4. The bubbles can be seen clinging to the sample in the water.
5. The test card and the question cards never lie over a jar, a tool or the box.
6. The three drawer buttons never have the turning outline.
7. Both wrong drawers give the sample back with its evidence.
8. `mouse.mjs` makes every test by click and by drag with the real mouse.

## The three things most likely to go wrong

1. The level could become reading. Each test must be a small event in the box that a child wants to see, and the words in a cell are one or two.
2. The seven jars are small. Give each a full 60-pixel click area and a clear lift under the pointer.
3. A child may press [new drawer] at once, with no tests. That is allowed, and the level then ends quickly; the result line about tests says "0 of 4" plainly, and nothing scolds.

## Confidence, and what is lost by choosing too quickly (Part 2's record)

The record shows "pattern matches and confidence" and says that "choosing the closest known label too quickly loses information". These are in the level as follows, and they win over anything above that disagrees.

- **The Sorter's confidence.** Beside each kind's count the Sorter's screen shows a percentage with its word (W-L26), from one fixed table in `station/sample-model.js`: 4 of 4 is 99 per cent, 3 of 4 is 61 per cent, 2 of 4 is 34 per cent, 1 of 4 is 12 per cent and 0 of 4 is 2 per cent. For each of the six labelled jars it shows one row, "4 of 4" and "99%". For the seventh jar it shows all five rows: crystal 3 of 4 and 61 per cent, iron grit and glass bead 2 of 4 and 34 per cent each, seed 1 of 4 and 12 per cent, moss 0 of 4 and 2 per cent. Florence's sentence at `seventh` (W-L7) states these as the Sorter's figures.
- **What filing in a known drawer loses.** When the child presses [crystal drawer] or [iron grit drawer], the Sorter prints that kind's label and sticks it over the jar's torn one, and the sample's own row on the test card folds into that kind's row with a paper sound, so that every result the child had found for it is gone from the card. Then the drawer's next step uses the sample as that kind would be used, and half of it is used up: the bulb shows it at half its size when it comes back. Its row on the test card is back, empty, and the pinned picture of the try shows how many results were lost, as a figure. Florence states what was lost (W-L27), held with "Next".
- **A second known drawer** halves the sample again, to a quarter. After that the two known-drawer buttons go flat and plain, Noor says in a bubble that there is only just enough left for one more look (W-L29), and only [new drawer] can be pressed. The sample is never used up entirely.
- **At `done`** a fourth result line gives the number of test results lost and how much of the sample is left, as "all of it", "half of it" or "a quarter of it" (W-L28), with a tick, a dash or a cross.
- **The word "escalation"** is explained once, by Noor, at `new` (W-L30), because the closing's second prompt uses it.

**More results that must come out** (`model-check.mjs`): the confidence table gives the figures above for all seven jars; each of the six generated samples differs from every kind on at least one test; a sample filed twice is at a quarter and can still be given every test.

**More names for `?at=`:** `seventh-confidence`, `lost`, `half`, `quarter`.

**Also finished when:** the five rows of the Sorter's screen show their counts and percentages readably at both sizes; the row folding away is seen in three pictures; the half-size and quarter-size samples can still be seen clearly in the bulb.

## Words this level needs

- **W-L1.** Page `told-1`, with Noor's bubble. It must name Noor, say that Swift brought a box of samples, and say that the Sorter has been shown five kinds and puts each jar in its drawer.
- **W-L2.** Page `told-2`. It must say that samples are handled inside the sealed clear box, and that a thing nobody knows always stays inside it.
- **W-L3.** Page `told-3`, the page to try. It must ask the child to click a jar and then a tool.
- **W-L4.** The button [sort the jars].
- **W-L5.** Florence at `sort`. It must say that the Sorter placed six jars in six seconds and that each matched its kind in 4 of 4 ways.
- **W-L6.** Noor's bubble at `seventh`. It must ask to wait a moment, because she has not seen this one before.
- **W-L7.** Florence at `seventh`, held. It must state that every other jar was 4 of 4, that this one is 3 of 4 for crystal and less for the rest, that the Sorter's own confidence is 61 per cent where it was 99, and that the Sorter has only five drawers. The figures are the Sorter's; Florence reads them out and is sure of what they are.
- **W-L8.** Florence at `free`. It must say that the child can test the sample with the four tools, test any other jar the same way, or choose a drawer.
- **W-L9.** Florence after a test: one sentence for each of the sixteen results that the unknown sample and the crystal can give, and one pattern for "the same as" and "different from" another jar in that column. The writer may give these as a small table of whole sentences.
- **W-L10.** Noor's bubble at `crystal`. It must say that crystals do not do that.
- **W-L11.** Florence at `crystal`, held. It must say that two samples dissolved and one gave off bubbles and did not dissolve.
- **W-L12.** Noor's bubble at `grit`. It must say that iron grit does not glint.
- **W-L13.** Florence at `grit`, held. It must say that one sample stayed dull under the lamp and one glinted.
- **W-L14.** Florence at `new`. It must say that this sample has a drawer of its own, that Noor will ask the scientists on Earth, and that the child chooses the question.
- **W-L15 to W-L17.** Three question cards of the same length: which of crystal and iron grit it is; that it sticks to a magnet, gives off bubbles in water and glints, and what it could be; whether the Sorter is broken.
- **W-L18.** The button [send it].
- **W-L19 to W-L21.** Three result lines, each a short name of a check with a place for its count: labelled jars sorted, tests made before a drawer was chosen, and where the unknown sample is now.
- **W-L22.** Florence at `done`, three cases: tested first and made a new drawer; tried a known drawer first; made a new drawer with no tests. Each must say only what happened.
- **W-L23.** The words in the cells of the test card: one or two words for each different result in the table above (sticks, does not stick, swells, dissolves, soaks it up, bubbles, no change, glints, leans towards it), and one or two words for each seen feature.
- **W-L24.** The names of the five kinds on the drawers, the four tools on their plates and the three drawer buttons.
- **W-L25.** The button [another sample].
- **W-B7 and W-B8.** Two cards for the Crew Board, in the cases of the record: what the Sorter did with six jars, and what happened with the seventh.
- **W-L26.** The Sorter's word for its confidence, to stand beside a percentage on its screen.
- **W-L27.** Florence after a known drawer, held, two cases (crystal, iron grit). Each must state that the jar now carries that kind's label, that a number of test results are gone from the card, and that half of the sample has been used.
- **W-L28.** The fourth result line: test results lost, and how much of the sample is left, with the three phrases "all of it", "half of it" and "a quarter of it".
- **W-L29.** Noor's bubble when a quarter is left. It must say that there is only just enough for one more look.
- **W-L30.** Noor's bubble at `new`. It must use the word "escalation" once and say what it means here: when a machine meets something it does not know, the question is handed up to a person who can find out.
