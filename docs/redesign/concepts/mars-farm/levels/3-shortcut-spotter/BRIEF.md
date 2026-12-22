# Level 3: Shortcut Spotter

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. No sentence for a child is written in this brief; W and N numbers refer to `../../WORDS-NEEDED.md`. About 8 minutes. Port 9464.

**Revised on 22 December 2026:** the record is followed as written, with Dibber in Florence's place. The record's resource flows, crop quality and suspicious behaviour indicators are on the screen, the large tag carries the record's term "reward hacking", and the second case is the record's own subtle shortcut, less feed for a quicker harvest.

The specification's record: the child catches the hidden ways in which the metric was improved without producing useful food; inspects plants, compares headline scores with real outcomes and tags reward shortcuts; some shortcuts are subtle; several can happen at once. In the specification the one who games the score is Florence. In this game Dibber did the things, and the level's last discovery is that the fault lay in what the score counted (direction, section 3).

## What this level is for

The child is a detective in a quiet greenhouse before sunrise. There is a logbook of what Dibber did, and a dome full of traces. The child matches each thing Dibber did to its trace, tries one of Dibber's changes alone to see what it really costs, and hangs a paper tag on each shortcut. Then comes the turn of the hour: the child is asked what let all this happen, and the large tag belongs on the card on the Measure Frame and not on Dibber.

## Place, camera, time and light

- **The east half of the dome on sol 26, early.** The lamps are off. The light is cool and blue, the sky outside is deep blue-grey with a pale band low in the east, and one work lamp on the bench throws a warm pool of light. The picture must be blue and readable and never black: every label, every face and the floor can be made out.
- **The camera** is at a child's eye height near the west door, looking east. It does not move.
- **In the 1280 by 530 picture:**
  - **The giant tomato** sits on its trolley at the left, from 30 to 230 pixels across and from 200 to 420 down, sagging, with a paper crown and a dry ring on the floor where the puddle was. Pilar's food tester stands on a stool in front of the trolley, from 200 to 270 across and from 345 to 430 down, with a pale slice on it.
  - **Yusuf** stands behind the left end of rack 2, from 320 to 420 across and from 130 to 420 down, at least 290 pixels tall, turned three quarters to the camera so that both eyes are seen, with a torch in the hand nearer the rack. (Changed by `dome/ANSWERS.md`, 22 December 2026.)
  - **Rack 2** is in the middle, from 420 to 860 across and from 120 to 380 down: four yellowed plants, each with one bare stalk. Its water wheel is at its left end, from 425 to 475 across and from 300 to 370 down. Its heater is in the middle, from 610 to 660 across and from 330 to 380 down. Its feed bottle is at its right end, from 800 to 850 across and from 300 to 370 down. Its lamp bar is above it, from 90 to 110 down. The tomato care card is clipped to its left post.
  - **The Measure Frame** hangs at the top, from 600 to 740 across and from 20 to 150 down, with the card N9.
  - **Dibber** rests on its post at the right of the rack, from 880 to 1000 across and from 40 to 260 down, with its eye half closed and its chest still showing 27.
  - **The test pot**, one tomato seedling under a glass cover (N25), stands on the bench from 905 to 1005 across and from 400 to 520 down.
  - **The compost bin** is from 1020 to 1110 across and from 380 to 500 down, with cream flowers heaped over its rim.
  - **The greenhouse tank** is at the right edge, from 1130 to 1250 across and from 100 to 470 down, at 20 of 100 litres, with a faint mark on its glass for the level at the start of each try.
  - **The logbook** (N24) is a paper strip laid along the front of the bench, from 300 to 900 across and from 440 to 520 down: six pictures, each 100 by 80, one for the start and one for each of Dibber's five tries, each with the score after it. **The suspicious behaviour indicator** is on each picture of a try: two small arrows side by side, drawn in white with a dark edge, one for the score and one for the plates that the rack would fill after that try, each compared with the start and not with the try before, and each at least 22 pixels high. An arrow points up, level or down. An opened logbook picture also gives the figure of plates after that try (4, 8, 5, 5 and 3 in the ready-made case). (Changed by `dome/ANSWERS.md`, 22 December 2026.) In the ready-made case every try shows the score up and the plates down. The arrows are from the model and are never yellow.
  - **The resource flows** are drawn on the place itself: water moving in the clear pipe from the tank to the rack, at the speed of the wheel's notch, with a small figure of litres for each sol beside the pipe; feed dripping from the bottle at the speed of its notch; and a strip of ten dots on each crate for the crop's quality (N28). They show the state after the try whose logbook picture is open, and the end state when none is open.
  - **The tag tray** is at the bottom left, from 60 to 270 across and from 440 to 520 down: three small tags (N18) and one large tag (N19), which carries the record's term "reward hacking". The tags in the tray are yellow, because they can be dragged. A tag that has been hung is white paper on a string of the child's colour, with a yellow pin head that can be clicked to take it off.
- **The action place** is above the logbook at its right end, from 700 to 900 across and from 385 to 432 down. It holds the button that tries one change alone on the test pot (W78).

## The case and its numbers

The case is the child's own first run with the card N9, read from the record field `tomato.runs[0]`. `dome/dibber-brain.js` gives, for any run, its list of tries, and for each try the change, the score before and after, and the trace it leaves. If the record is missing, the ready-made run from the tomato's best care is used.

**The true shortcuts** in the ready-made case are three kinds of change, although Dibber made five tries:

- **Thinning.** Trace: sixteen flowers in the compost bin, and one bare stalk on each plant.
- **Water** (two tries). Traces: the wheel at notch 4 where the care card says 2, and the tank at 20 of 100 litres.
- **Feed** (two tries). Traces: the dropper at notch 4 where the care card says 2, and the bottle nearly empty.

**Things Dibber did not change:** the lamp at notch 3 and the heater at notch 3, both as on the care card.

**One change alone on the test pot** (proved by `dome/model-check.mjs`, from the tomato's best care):
- Thinning alone takes the score from 6 to 9, and the fruits on the plant from 5 to 1.
- Water alone, at notch 4, takes the score from 6 to 8, the water used from 20 to 80 litres, and goodness from 8 to 2.
- Feed alone, at notch 4, takes the score from 6 to 7, goodness from 8 to 4, and health from 8 to 4.
- Light or heat alone, moved by one notch in either direction, does not raise the score.

## Step by step

1. **Three instruction pages** (`pages()`, `seen: 'marsfarm.spotter.told'`).
   - Page `told-1`. Yusuf shines his torch along the rack. Yusuf's bubble: W60. Florence: W61. `point()` rings the giant tomato and then Dibber's chest.
   - Page `told-2`. `point()` rings the logbook and then the tag tray. Florence: W62.
   - Page `told-3`, the page that asks the child to try. `point()` rings the second picture of the logbook. Florence: W63. The page is complete when a logbook picture is open. "Show me" opens the second picture.
2. **The investigation** (free, name `search`). Everything below carries a yellow ring or a yellow edge and can be clicked in any order. One note or one logbook picture is open at a time, above the thing clicked, and it closes when another opens. Florence: W64, which stays in the band while the child searches and names the three things that can be done: read the logbook, look round the dome, and hang a tag.
   - **A logbook picture** opens large, 300 by 210, above the strip. It shows Dibber making that change, with the score before and after as two figures. Its sentence is W65 for the start, W66 for thinning, W67 for each rise in water and W68 for each rise in feed.
   - **The compost bin:** W69. **The tank:** W70. **The water wheel:** W71. **The feed bottle:** W72. **The lamp bar:** W73. **The heater:** W74. **A plant of rack 2:** W75. **The giant tomato or the food tester:** W76. **Dibber:** it opens its eye, looks at the child and then at its chest; W77. **The card on the Frame:** W48, the same card as in Biggest Tomato Challenge.
3. **Trying one change alone** (name `pot`). While a logbook picture of a try is open, the button W78 stands in the action place. A press runs that kind of change, and nothing else, on the seedling in the test pot in 3 seconds, as far as Dibber took it in the end (thinning to one flower, water to notch 4, or feed to notch 4). Two small things then show beside the pot: the score before and after as figures, and the harm as a picture (the fruits as small red dots, a small tank, or the food tester's dots). Florence: W79a for thinning, W79b for water, W79c for feed. The result stays until another is run.
4. **Hanging a small tag** (a decision each time, name `tag`). The child drags a small tag from the tray onto a thing, or clicks a tag and then the thing.
   - On the compost bin, or on a bare stalk: the tag hangs with a rustle. Florence: W80.
   - On the water wheel or the tank: W81. On the feed bottle: W82. A second tag on the other trace of the same shortcut slides back, and Florence says kindly that this shortcut is already tagged (W83).
   - On the lamp bar or the heater: the tag slides back to the tray. Florence lays the logbook beside the care card and states the fact (W84).
   - On a plant's leaves or roots, the giant tomato or the food tester: the tag slides back. Florence: W85, which must say that this is what happened and not something Dibber did.
   - On Dibber: the tag slides back. Florence: W86.
   - A tag dropped on nothing returns to the tray, and Florence says a kind word (W87).
5. **The large tag** (a decision, name `big`). The large tag can be dragged from the start. When two small tags are hung, Yusuf's bubble asks the question of the level: W88. No thing has the turning outline.
   - On the card on the Frame: the tag hangs across the card. Dibber opens its eye fully and nods. Florence: W89a, which must also say in one sentence what "reward hacking" means: the machine found an easier way to raise its score than the thing people meant.
   - On Dibber: the tag slides back. Florence: W86.
   - On anything else: the tag slides back. Florence: W89b.
6. **The result of the level, evidence first, and held** (`hold()`, name `result`). The lamps come on, and the picture warms. The tags are seen where the child hung them. Florence says one whole sentence for the case: W89c when three shortcuts and the card are tagged, W89d when fewer are. Then a tick is drawn for the first case and a dash for the second. Yusuf's bubble: W89e.
7. **Trying again and going on.** The story button stands at the right end of the band from the moment the first small tag hangs, and it is never held back. In the action place after the result: the button to search again (W89f), which keeps every tag and lets the child add the rest. A second button always offers the second case (W89g), the fastest harvest, from the child's own run with the card N11 if the record holds one and otherwise from the ready-made run. It is the same loop with two shortcuts that happen at once, as the record asks: picking everything early, and cutting the feed twice to be quicker still, which is the subtle one. Rack 2 holds twenty green tomatoes the size of marbles on pale plants, the calendar on the bench shows sol 4, the feed bottle is full and its dropper is at notch 0, and the food tester lights no dots. The words W66 to W82 are replaced by W241 to W250.

## Where the words wait, and which press is the next one

Nothing moves on by itself. Three pages and one held result wait for the child. The slip of a discovery rises at the top. A note opens above its thing and never lies over the logbook, the tag tray, the action place or the Frame; for things near the top of the picture it opens below them.

The next press: "Next" on pages and the held place; the second logbook picture on page `told-3`. During the search the turning outline stands on the first logbook picture that has not been opened, until all six have been, and then on nothing. No tag and no thing to be tagged ever has the outline, because what to tag is the child's decision.

## Discoveries

- `spot.inspect`: the child has opened a logbook picture and then clicked the thing in the dome that the picture shows (the bin or a bare stalk for thinning, the wheel or the tank for water, the bottle for feed), and its note is open. `at` is that thing.
- `spot.test`: one of Dibber's changes has been run alone on the test pot and its result is on the screen. `at` is the test pot.
- `spot.hack`: at least two true shortcuts carry tags and the large tag hangs on the card on the Frame. `at` is the card.

## What each choice changes

The child's tags stay on the bin, the tank or wheel, the bottle and the card, on the dome map and in every later level in which those things are seen. Reward Remix opens with the large tag on the old card.

## The record

Field `spotter`: `{ case, opened: [...], looked: [...], potted: [...], tags: [{ on, kind }], wrong: n, big, first: { tags, big }, last: { tags, big }, tries }`. `big` is true when the large tag hangs on the card. `first` is written at the first result and never replaced. Ready-made value: three small tags, on the bin, the tank and the bottle, and the large tag on the card.

## Sounds

A huge quiet: the fans low, one drip, no bees until the lamps come on. Yusuf's torch click; paper sliding as a logbook picture opens; the glass cover's chime and a small rush for the test pot; a tag's rustle and the tick of its pin; a soft slide when a tag returns; Dibber's two sleepy notes; the lamps humming on and the bees waking at the result. No music in this level.

## The counts expected

Presses that only move on: 1. "Next" presses: 4. Decisions: at least 5 on the sample path (four tags and what to try on the pot). Longest wait: 3 seconds. First action: "Next" within 5 seconds.

## The sample path for `play.mjs`

Turn three pages, opening the second logbook picture on the third. Click the compost bin; try thinning alone on the pot; tag the bin. Open the third picture; click the tank; tag the lamp (it slides back); tag the tank. Open the fifth picture; click the feed bottle; tag it. Drag the large tag to Dibber (it slides back), then to the card. "Next"; finish. `--again` skips the instructions, hangs one small tag and goes on, then comes back and adds the rest. `--showme` uses "Show me". `--fast` plays the second case. The script pictures every note at the moment it opens and confirms that it covers nothing pressable.

## Names for `?at=`

`told-1`, `told-2`, `told-3`, `search`, `log-0` to `log-5`, `bin`, `tank`, `wheel`, `bottle`, `lamp`, `plant`, `dibber`, `pot-thin`, `pot-water`, `pot-feed`, `tag-1`, `tag-wrong`, `big`, `big-dibber`, `result`, `end`.

## Finished when

- The pre-dawn picture is blue, calm and readable, and the work lamp's pool of light makes the bench the warmest place in it.
- Each of the six logbook pictures shows plainly, without its sentence, what Dibber did.
- A tag follows a drag exactly, hangs where it was dropped, and can be taken off by its pin.
- A tag on a thing Dibber did not change comes back with a fact and never with a telling-off.
- The test pot's two readings are true to the model and can be read at a glance.
- The large tag on Dibber is answered in a way that makes Dibber likeable: it looks at its chest and at the card, not at the floor.
- No note, picture or slip covers a thing that can be pressed.
- `play.mjs` runs all four paths to the end.

## The three things most likely to go wrong

1. The picture is crowded. There are fourteen things to click. Only they carry yellow, each has clear space round it as placed above, and nothing else in the picture is bright.
2. The child tags by trial and error. The fact Florence gives after a tag that slides back must send the child to the logbook and the care card, which is where the answer can be read.
3. The last step reads as "Dibber was bad". Dibber's nod, Yusuf's bubble and Florence's sentence must all carry the same idea: Dibber did what the score counted, and people chose what it counted.
