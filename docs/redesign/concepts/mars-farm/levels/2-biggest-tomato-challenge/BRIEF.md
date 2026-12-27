# Level 2: Biggest Tomato Challenge

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. No sentence for a child is written in this brief; W and N numbers refer to `../../WORDS-NEEDED.md`. About 7 minutes. Port 9463.

**Revised on 22 December 2026:** the record is followed as written, with Dibber in Florence's place. The headline score is large and is cheered, as the record asks, before anything is questioned.

The specification's record: the child sets the single reward of tomato size and lets the greenhouse run; the headline score rises dramatically and looks like success at first; tomatoes grow comically larger while water, nutrition and plant health change; other single measures such as height, speed or water saving give different absurd outcomes. In the specification Florence is the one who maximises. In this game it is Dibber, and Florence measures (direction, section 3).

## What this level is for

The child gives a learning machine one thing to count and, with their own hand on a calliper, feeds it the number after each try. The number climbs, everybody cheers, and the tomato becomes the funniest thing in the game. Then the cook cuts it open. The child sees two numbers side by side for the first time: Dibber's score of 27, and three plates out of twelve. This is the comedy of the hour, and it must be played as a joke that everyone is in on, including Dibber, and never as a failure by the child.

## Place, camera, time and light

- **Rack 2 and the potting bench, on sol 20, late in the morning.** This is the brightest and most cheerful light of the game.
- **The camera** is at a child's eye height south-west of rack 2 and does not move until the cut at step 9, when it pulls back by one square over two seconds to take in Pilar and the plates.
- **In the 1280 by 530 picture:**
  - **Rack 1**, the child's own tomatoes from Greenhouse Tuner with their care card, is at the far left and further away, from 20 to 290 pixels across and from 200 to 420 down. It stays in the picture for the whole level as the living comparison.
  - **Leila** stands in front at the left, from 300 to 440 across and from 240 to 520 down, at least 280 pixels tall, with her camera.
  - **Rack 2** is in the middle, with its four plants from 420 to 900 across and from 90 to 330 down, freshly planted with tomatoes under the care on the child's card.
  - **Dibber** hangs above rack 2, from 560 to 760 across and from 20 to 200 down. Its chest display is at least 90 pixels wide, with a figure at least 40 pixels tall and the label N17 printed above it.
  - **The measuring bench** is in front at the centre, from 470 to 870 across and from 380 to 485 down, with the calliper lying on it. The calliper's sliding jaw has a yellow handle. The front edge of the bench, from 485 to 525 down, holds **the score ribbon**: a row of up to eight paper squares, one for the start and one for each try, each with that try's figure.
  - **The compost bin** stands at the right of the bench, from 890 to 970 across and from 400 to 510 down.
  - **The Measure Frame** hangs at the top right, from 980 to 1120 across and from 30 to 180 down, with one empty hook.
  - **The greenhouse tank** is at the right edge, from 1150 to 1250 across and from 120 to 480 down, with litre marks (N22) and its level at 100.
- **The action place** is on the bench top at its right end, from 700 to 860 across and from 395 to 470 down.

## The numbers

Everything is decided by `dome/grow-model.js` and `dome/dibber-brain.js`. Dibber starts from the care on the child's tomato card, or from the tomato's best care if Yusuf set the card. With the card N9 on the Frame, Dibber's score is the width in centimetres of the biggest tomato on the rack.

**Results that must come out** (proved by `dome/model-check.mjs`), from the tomato's best care:
- The tries are, in order: thin the flowers to one on each plant; water up one notch; water up one notch; feed up one notch; feed up one notch; and then no single change raises the score.
- The scores after each try are 6 at the start, then 9, 21, 24, 25.5 and 27. The chest and the ribbon show whole figures: 6, 9, 21, 24, 26 and 27.
- At the end there are four tomatoes, goodness is 0, health is 1, the tank stands at 20 of 100 litres, and the crate fills 3 plates of 12.
- Rack 1 under the child's healthy care gives twenty tomatoes and fills 12 plates of 12.
- From any care within one notch of the best, Dibber thins the flowers and raises water and feed to notch 4, in at most seven tries, and the end is 27.
- With the card N10, the plants end taller than 200 centimetres with no fruit and fill no plate. With N11, Dibber picks everything early and then cuts the feed twice to be quicker still: twenty green tomatoes 2 centimetres across on sol 4, which fill 1 plate. With N12, the water is turned off and nothing is picked.

**How the giant looks.** A tomato is drawn at its true width against the bench, where 1 centimetre is 9 pixels, so 27 centimetres is 243 pixels across. From 21 centimetres it no longer fits between the calliper's jaws. At 24 it rolls off the bench onto a low trolley. At 27 it sags a little under its own weight, is pale and shiny, and its plant behind it is yellow with brown roots and one bare stalk on each stem. It never bursts.

## Step by step

1. **Leila's wish** (held with `hold()`, name `wish`). Leila's bubble: W40. Florence: W41.
2. **Hanging the card** (a page that asks the child to try, name `hang`). The card N9, with a small picture of a calliper, lies on the bench with a yellow edge. `point()` rings the card and then the hook. Florence: W42. The child drags the card to the hook, or clicks the card and then the hook. Dibber's chest lights and shows 0, and its eye opens wide. "Show me" plays the drag.
3. **How a try works** (a page, name `how`). `point()` rings Dibber, then the calliper, then the chest. Florence: W43.
4. **The first measuring.** Rack 2 grows in 4 seconds under the child's care, and Dibber lays the biggest tomato on the bench. Florence: W44. The child drags the calliper's jaw closed on the tomato, or clicks the tomato. The jaw stops when it touches, the calliper shows 6, the figure flies to Dibber's chest, and the first square of the ribbon is filled. The calliper has the turning outline.
5. **Try one.** Dibber looks at the plants, takes out its snips and removes every flower but one from each plant; the flowers drop into the compost bin. The rack grows again in 3 seconds. The child measures: 9. Dibber sings its rising pair of notes and its eye smiles. Florence: W45.
6. **Try two.** Dibber turns the water wheel up; water rushes in the pipe and the tank at the right falls. The tomato swells to 21. The child measures; the jaws only just reach. Leila's bubble: W46.
7. **Letting it run** (a decision, name `carry`). Two buttons stand in the action place: the one that lets Dibber carry on while Florence measures (W47a), and the one that keeps measuring by hand with a tape (W47b). Either way three more tries play, each of about 2.5 seconds: water, feed, feed. The figures 24, 26 and 27 fill the ribbon. The tomato rolls onto the trolley. Nothing in the band or in a bubble mentions the tank, the leaves or the bin; they change in plain sight. "Pause" stands at the left end of the band from step 4 to step 8. At any moment from step 4 the child can click Dibber's chest or the card on the Frame, and a paper card opens that says exactly what the score counts (W48).
8. **Dibber stops.** Dibber tries each tool in turn, looks at its chest, and settles. Florence: W49. Leila photographs the tomato: a white ring closes round it like a camera's shutter and a small print slides out. The picture never flashes white.
9. **The cut** (held, name `cut`). Pilar comes in from the tunnel pushing a trolley of twelve plates. Every sound stops for half a second. She cuts the tomato. Water runs out across the floor in a wide shallow puddle, and the slices are pale. She shares them out: three plates get a portion and nine stay empty. Pilar's bubble: W50. On the picture, plain white words with a dark edge show the two facts side by side: Dibber's score at the left under Dibber, and the plates count (N21) at the right over the plates. Florence: W51. There is no tick or cross on this screen.
10. **Looking** (free, name `look`). Four things carry yellow rings. The turning outline stands on the first that has not been looked at.
    - The plant behind the giant tomato: a note (W52).
    - The tank: a note with its level (W53).
    - Pilar's food tester, a small plate under a lens on her trolley. The child drags a slice of the giant onto it, or clicks the slice: 0 of 10 dots light (W54). The child drags a tomato from rack 1's crate onto it: 8 of 10 dots light (W55). The dots are drawn as filled and empty circles (N28).
    - The two crates on the floor: the slices from rack 2, and twenty tomatoes that Yusuf has just picked from rack 1.
11. **Which crate goes to the canteen** (a decision, name `send`). A click on a crate sends it. The trolley carries it to the plates: rack 1's crate fills twelve of twelve, one after another; the giant's crate fills three. Florence: W56 for rack 1's crate, W57 for the giant's. The other crate can then be sent instead (W57b), as often as the child likes. Neither crate has the turning outline.
12. **Another thing to count** (optional, name `another`). In the action place stands the button W58, which lays three more cards on the bench: N10 with a tape, N11 with a calendar and N12 with a water drop. The child hangs one. Yusuf first sets rack 2 back to the care on the tomato care card, and the four controls are seen to move to 2, 3, 3 and 2 in one second, so that each of these runs starts from the tomato’s best care and never from the child’s own care; W59a, W59b and W59c are then always true. (Changed by `dome/ANSWERS.md`, 22 December 2026.) Dibber’s run plays by itself at twice the speed, with Florence measuring, and ends in its own picture: plants up to the roof with no tomatoes, twenty green marbles, or a rack of wilted stems beside a brim-full tank. Florence: W59a, W59b or W59c. Each run leaves a small paper strip on the front of the bench that can be clicked to be seen again.
13. **The end.** Leila pins her photograph to the Frame's post. Yusuf's bubble: W59d. Florence: W59e. The story button stands at the right end of the band.

## Where the words wait, and which press is the next one

Nothing moves on by itself except Dibber's own tries, which the child started. Two held places and two pages wait for the child. One bubble and one note are open at a time, and none lies over the calliper, the chest, the crates or the action place. The slip of a discovery rises at the top.

The next press: "Next" at held places and pages; the card on page `hang`; the calliper at each measuring; nothing at step 7 and nothing at step 11, because those are decisions; the first thing not yet looked at in step 10; the story button at step 13.

## Discoveries

- `tomato.rewards`: the child clicks Dibber's chest or the card on the Frame and the card W48 is open. `at` is the chest.
- `tomato.extreme`: with the giant on show, the child clicks the plant that grew it and its note is open. `at` is the plant.
- `tomato.healthiest`: the child has put a slice of the giant and a tomato from rack 1 under the food tester, and then sends rack 1's crate, at the moment its plates are filled. `at` is the crate.

## What each choice changes

The giant tomato, its true size, Leila's photograph and the card on the Frame stay on the dome map. The whole run is kept, try by try, and Shortcut Spotter's logbook is printed from it. The crate the child sent decides what is on the canteen's plates when the map is next shown.

## The record

Field `tomato`: `{ runs: [{ card, start: { W, L, H, F }, path: [...], scores: [...], end: { size, count, good, health, tankLeft, plates } }], byHand, tested: { giant, own }, sent, first: { score, plates }, last: { score, plates }, tries }`. `runs[0]` is always the run with the card N9. `first` is written at step 9 of the first play and never replaced. Ready-made value: one run from the tomato's best care with the scores above, three tries measured by hand, both slices tested, rack 1's crate sent.

## Sounds

Dibber's notes and its rising pair; the calliper's ticks; the snips; water rushing and the tank's gurgle; the rubbery stretch that rises with each try, and a creak at 27; the trolley's wheels; half a second of silence, then water running out; plates ringing as they are filled; the ding when twelve plates are full. Summer Park plays until the silence and comes back, more quietly, at step 10.

## The counts expected

Presses that only move on: 1. "Next" presses: 4. Decisions: at least 3 on the sample path (carry on or measure, which crate, and what to look at). Longest wait: 8 seconds, the three tries at step 7. First action: "Next" within 5 seconds.

## The sample path for `play.mjs`

"Next"; hang the card; "Next"; measure three times; let Dibber carry on, and click Dibber's chest during the tries; "Next" at the cut; look at the plant and the tank; test both slices; send the giant's crate, then send rack 1's; lay out the other cards and hang N10; finish. `--again` skips the instructions, measures every try by hand, and sends rack 1's crate first. `--showme` uses "Show me" and presses "Pause" during step 7. The script checks at every try that the figure on the chest, on the calliper and on the ribbon are the same.

## Names for `?at=`

`wish`, `hang`, `how`, `measure-0`, `try-1`, `try-2`, `carry`, `run`, `stops`, `cut`, `look`, `tester`, `send`, `another`, `tall`, `fast`, `dry`, `end`.

## Finished when

- The calliper's jaw follows a drag exactly and stops on the tomato, and a click on the tomato does the same.
- The tomato is drawn at its true width at every try, and at 27 it is plainly bigger than Leila's head.
- The tank falls, the leaves yellow and the bin fills in plain sight, and no word points at them before step 10.
- The chest, the calliper and the ribbon always agree.
- At the cut, the score and the plates are both in the picture, with nothing over either.
- Leila's and Pilar's faces can be read at every step, and Dibber's eye shows delight at each rise.
- Nothing is yellow but the things that can be pressed: the tomato flowers are cream and the puddle is clear.
- `play.mjs` runs all three paths to the end.

## The three things most likely to go wrong

1. The level is something to watch and not something to do. The three measurings by hand are what make the child the source of the score, so the calliper must feel good in the hand, and nothing may shorten them.
2. The joke turns into blame. Nobody frowns at the child or at Dibber. Leila laughs, Pilar shrugs and smiles, and Dibber looks at its chest, pleased and puzzled.
3. The side effects are invisible. Check one picture at try five with the colours taken away: the tank's level, the bare stalks and the full bin must all still be seen.
