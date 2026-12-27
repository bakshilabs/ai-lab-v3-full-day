# Level 1: Greenhouse Tuner

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. No sentence for a child is written in this brief; W and N numbers refer to `../../WORDS-NEEDED.md`. About 7 minutes. Port 9462.

The specification's record: the child learns what healthy Mars crops need before handing control over; adjusts water, light, heat and nutrients by hand and observes the plants; overusing one thing can improve one visible trait while harming another; different crops have different needs.

## What this level is for

The child grows tomatoes with their own hands on four controls and finds out that a healthy plant is a balance and not a maximum. Then the same care is given to red lettuce, and it fails, because a different crop needs a different balance. The child ends the level knowing, from their own tests, what "a good harvest" really looks like. Everything later in the hour is measured against the tomatoes the child grows here.

## Place, camera, time and light

- **Close on rack 1, on sol 2, a bright morning.** The lamp bar is on, with its rim of magenta. Mars is pale and soft behind the glass.
- **The camera** is side-on to the rack at a child's eye height. It does not move during part one. Between part one and part two it glides for two seconds to rack 3, to the same framing.
- **In the 1280 by 530 picture:**
  - The four plants stand in a row from 360 to 960 pixels across, 150 pixels apart, rising from the channel at 330 down to as high as 70. A grown plant is at least 240 pixels tall.
  - The clear root pipe runs under them from 340 to 380 down, and the roots in it are at least 30 pixels deep so that their colour can be read.
  - The lamp bar runs from 340 to 980 across at 40 to 60 down.
  - **The control panel** is the front of the rack, from 395 to 515 down. It holds four controls, each 140 pixels wide, starting at 370, 520, 670 and 820 across: a wheel valve for water (N1), a dimmer for light (N2), a lever for heat (N3) and a dropper bottle for feed (N4). Each control shows five notch dots numbered 0 to 4 and has a yellow handle. Its name is printed on the panel under it, with no pill or box.
  - **The action place** is at the right end of the panel, from 985 to 1175 across and from 430 to 505 down. It holds the button that grows ten sols (W20).
  - **The test board** is on a post at the right, from 990 to 1260 across and from 90 to 400 down. It holds up to four paper strips, each 260 by 70, newest at the top. A strip shows a small picture of the plant as it ended, the four notch numbers, and Yusuf's mark. A strip can be clicked to be read again.
  - **The sol counter** (W9) is at the top of that post, from 1100 to 1250 across and from 20 to 70 down.
  - **Yusuf** stands at the left, from 40 to 300 across, at least 380 pixels tall, turned towards the plants.

## The plants and their numbers

Everything is decided by `dome/grow-model.js`, with thinning, early picking and the raised lamp all at 0. The tomato's best care is water 2, light 3, heat 3 and feed 2. The lettuce's is water 3, light 2, heat 1 and feed 1. Both crops start with every control at notch 1.

**The signs.** `dome/plants.js` draws each sign as a shape as well as a colour, and a plant can show several at once. Each belongs to one part of the plant, and a click on that part after a test opens Yusuf's note for the sign that is furthest from the best on that part.

- Water too low: the leaves hang limp (W24). Water too high: the roots in the pipe are brown, and the fruit is larger, pale and shiny (W25 on the roots, W26 on the fruit, which must say that the fruit is bigger and the roots are suffering).
- Light too low: the stem is long and thin and leans towards the lamp (W27). Light too high: the edges of the leaves are brown and crisp (W28).
- Heat too low: the leaves are tinted purple and small (W29). Heat too high: the leaves are curled and dropped flowers lie in the channel (W30).
- Feed too low: the leaves are pale between their veins (W31). Feed too high: the leaves are dark with burnt tips (W32).
- A part with nothing wrong: W33.
- For lettuce, heat too high or light too high makes the plant bolt: a tall spike with small flowers shoots up from the middle (W38 on the spike).

**A touch on a control answers at once.** Before any growing, moving a control gives a small true answer within a quarter of a second: water runs faster or slower in the pipe, the lamp brightens or dims, warm air shimmers more or less above the heater, and drops fall faster or slower from the bottle. The plants themselves change only by growing.

**Growing.** The button W20 runs ten sols in 8 seconds (4 on a repeat). The light sweeps gently once for each sol, the sol counter counts, and the plants change smoothly from seedlings to the state the model gives. "Pause" stands at the left end of the band while sols pass.

**Results that must come out** (proved by `dome/model-check.mjs`):
- Tomatoes at water 2, light 3, heat 3 and feed 2 end with health 8, twenty tomatoes 6 centimetres across, and no sign of anything wrong.
- Tomatoes with every control at 4 end with health 0 and show brown roots, crisp edges, curled leaves and burnt tips.
- Tomatoes with every control at 1 end with health 0 and show limp leaves, a thin stem, purple leaves and pale leaves.
- Tomatoes at water 4 and the rest at their best show larger fruit than at water 2, and brown roots.
- Lettuce grown with the tomato's best care bolts, and lettuce at water 3, light 2, heat 1 and feed 1 does not.
- Any care within one notch of the best in total gives health 6, which earns Yusuf's tick.

## Step by step

### Part one: tomatoes

1. **Three instruction pages** (`pages()`, `seen: 'marsfarm.tuner.told'`).
   - Page `told-1`. Yusuf's bubble: W21. `point()` rings the four controls one after another. Florence: W22.
   - Page `told-2`. `point()` rings the button W20 and then the sol counter. Florence: W23.
   - Page `told-3`, the page that asks the child to try. `point()` rings the water wheel. Florence: W23b. The page is complete when the wheel stands on a different notch. "Show me" plays a drawn pointer that drags the wheel from notch 1 to notch 2.
2. **The child's care** (a decision each time). The child sets the four controls as they like, by dragging a handle or clicking a notch. Florence: W23c, which stays until the grow button is pressed. The grow button has the turning outline once any control has moved.
3. **A test.** The child presses W20. The plants grow for ten sols.
4. **The result, evidence first.** The plants stand as they ended. Then a paper strip slides onto the test board. Then Yusuf's mark is drawn on it: a tick for health 6 or more, a dash for 4 or 5, a cross below. Florence says one whole sentence for the case: W34 for a tick, W35 for a dash, W36 for a cross. W35 and W36 must tell the child to click a part of the plant to read it.
5. **Reading the plant.** Every part of a plant that shows a sign carries a yellow ring: the leaves, the stem, the roots and the fruit. A click opens Yusuf's note above that part, and it closes when another opens. The turning outline stands on the first part that has not been read.
6. **Trying again.** The controls stay where the child left them. The child changes what they like and presses W20 again; the plants start again as seedlings. Earlier strips stay on the board. From the second test on, the run takes 4 seconds and Florence says so once (W10).
7. **Going on.** After the first test, the story button at the right end of the band offers the way on to the lettuce (W37a). It is never held back. If the tomatoes on show have health under 6 when the child goes on, Yusuf sets the controls to the tomato's best, the plants are grown once more in 4 seconds, and Yusuf's bubble says plainly that he has set them (W37b). When the tomatoes on show are healthy, Yusuf writes the child's four numbers on the care card (N23) and clips it to the rack.

### Part two: red lettuce

8. **The same care.** The camera glides to rack 3, where four lettuce seedlings stand. The controls show the numbers on the tomato's care card. Florence: W37c. The grow button has the outline.
9. **The lettuce bolts.** Ten sols pass. The lettuces shoot up thin spikes with small flowers. Yusuf's bubble: W37d. The strip gets a cross or a dash, as the model says.
10. **Reading and retuning,** exactly as in steps 5 and 6.
11. **The result of the level, held** (`hold()`, name `result`). The two care cards stand side by side on the test board, large, with their different numbers, above the two racks seen together. Florence: W39a when both crops are healthy, W39b when Yusuf set one or both. Yusuf's bubble: W39c. There is no mark on this screen.
12. **The end.** In the action place: the button to tune both crops again (W39d). At the right end of the band: the story button.

## Where the words wait, and which press is the next one

Nothing moves on by itself. Three pages, one held result and every instruction wait for the child. The only words that pass with the picture are none: during growing, Florence's sentence W23c or W35 stays. The slip of a discovery rises at the top (`slip: 'top'`). No note lies over a control, the grow button or the test board.

The next press: "Next" on pages and the held place; the water wheel on page `told-3`; the grow button once a control has moved; after a result, the first unread part of the plant; after a tick, the story button. While the child is setting the controls, no control has the outline, because which control to move is the child's decision.

## Discoveries

- `tuner.inspect`: after a test of the child's own, a second part of a plant has been clicked and its note is open. `at` is that part.
- `tuner.test`: a second test ends in which at least one control differed from the first, and both strips are on the board. `at` is the newer strip.
- `tuner.balance`: a test ends with health 6 or more, for either crop. `at` is the rack.

## What each choice changes

The controls truly decide what grows, every time. On the dome map, rack 1 holds the child's tomatoes with the care card, and rack 3 holds lettuce. Biggest Tomato Challenge starts Dibber from the tomato care card.

## The record

Field `tuner`: `{ tomato: { tests: [{ W, L, H, F, health, kg }], kept: { W, L, H, F }, byKofi }, lettuce: { tests, kept, byKofi }, first: { health }, last: { health }, tries }`. `first` is written when the first tomato test ends and is never replaced. Ready-made value: tomato kept at 2, 3, 3, 2 and lettuce at 3, 2, 1, 1, neither set by Yusuf.

## Sounds

Fans, the drip and the bees; the wheel's squeak, the dimmer's hum, the lever's click and the bottle's plink; a soft rising shimmer while sols pass; a rustle as leaves change; the ding for a tick; the tune at the end. Flowerbed Fields plays.

## The counts expected

Presses that only move on: 2. "Next" presses: 4. Decisions: at least 5 on the sample path (the care before each of five tests). Longest wait: 8 seconds, the first growing. First action: "Next" within 5 seconds.

## The sample path for `play.mjs`

Turn three pages, moving the wheel on the third. Set every control to 4 and grow; read the roots and the leaves; set water 2, light 3, heat 2, feed 2 and grow; read the leaves; set heat 3 and grow; go on to the lettuce; grow with the tomato's care; read the spike; set water 3, light 2, heat 1, feed 1 and grow; "Next"; finish. `--again` skips the instructions, goes on after one poor test of each crop, and checks that Yusuf's numbers are on both cards. `--showme` uses "Show me" and presses "Pause" in the middle of a growing.

## Names for `?at=`

`told-1`, `told-2`, `told-3`, `set`, `grow`, `result-1`, `read`, `healthy`, `lettuce`, `bolt`, `lettuce-healthy`, `result`, `end`.

## Finished when

- A handle follows a drag exactly and snaps to the nearest notch; each notch can also be clicked; and the small true answer comes within a quarter of a second.
- Each of the eight signs and the bolting can be told apart with the colours taken away, in a picture of each.
- A healthy tomato plant is plainly the best-looking thing the child has seen so far: tall, deep green, with five red tomatoes.
- A note never covers a control, the grow button or the board, and Yusuf is never hidden.
- The care cards show the child's own numbers.
- "Pause" stops the sols within a fifth of a second.
- `play.mjs` runs all three paths to the end.

## The three things most likely to go wrong

1. The signs are too small to read. A leaf is at least 40 pixels long, and each sign changes the outline of the leaf, not only its colour.
2. The child cannot tell which control a sign points to. Every note names one control and one direction, and never more.
3. The level feels like a puzzle with one answer. It is not: any care within one notch of the best earns the tick, and Yusuf praises the plant and not the numbers.
