# Level 5: Harvest Trial

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. No sentence for a child is written in this brief; W and N numbers refer to `../../WORDS-NEEDED.md`. About 8 minutes. Port 9466.

**Revised on 22 December 2026:** the record is followed as written, with Dibber in Florence's place. The harvest can fall short, Florence says so plainly, and the child runs the season again. The record's resource use, crop quality and the colony's food requirement are on the screen through the whole season. Every figure below was printed by `../../prototype/model-2-racks-and-trial.mjs` and `../../prototype/model-2-feed-shortage.mjs`.

The specification's record: a full accelerated growing cycle with resource use, crop quality and the colony's food requirements; the greenhouse is left to run, the child steps in only if the reward produces unexpected behaviour, and judges the final harvest; success requires useful food and not merely a high score; a different resource shortage can appear on a replay.

## What this level is for

The rule that looked good on a test rack for five seconds now runs the whole dome for thirty sols, and the child's work is to watch. Part-way through, something changes in the world that nobody planned for, and Dibber finds a shortcut that the four cards never thought of: it keeps its own tank full by drawing on the settlement's drinking water. Nothing announces it. The child notices, pauses, steps in once, and repairs the one card that let it happen. Then the child judges the harvest in the canteen from four pieces of evidence, and can set it beside the harvest of the biggest tomato and see which of the two would still be feeding people a season later.

## Part one: the dome

### Place, camera, time and light

- **The middle of the dome, from sol 30 to sol 60,** shown on the counter as sols 1 to 30 of the trial. The light sweeps gently once for each sol and is never dark and never white.
- **The camera** is at a child's eye height in the middle of the dome, facing west-north-west, and does not move in part one.
- **In the 1280 by 530 picture:**
  - **The canteen's window** fills the left, from 20 to 330 pixels across and from 120 to 330 down. Through it are seen the blue drinking tank (N30), from 60 to 130 across and from 140 to 320 down, with its level, its figure and its own teal line at 90 of 120 litres, and Pilar at her tap, at least 150 pixels tall.
  - **Yusuf** stands in front of the tunnel door at the lower left, from 200 to 330 across and from 300 to 530 down.
  - **The link pipe** runs along the top of the picture from the canteen at 130 across to the greenhouse tank at the right, at 80 to 100 down. Its **valve wheel** is from 350 to 410 across and from 80 to 140 down.
  - **The three racks** stand across the middle from 170 to 400 down: tomatoes from 360 to 600 across, potatoes in glass-fronted boxes from 620 to 860, and red lettuce from 880 to 1120.
  - **Dibber** travels on its rail above them, from 30 to 160 down. Its chest figure is at least 30 pixels tall.
  - **The Measure Frame** hangs at the top centre, from 660 to 800 across and from 10 to 120 down, with the child's kept beads. Its third card is N13 at the start of the trial.
  - **The greenhouse tank** (N31) is at the right, from 1140 to 1250 across and from 90 to 470 down, with its level, its figure and its teal line.
  - **The colony's food requirement** is a row of twelve small plate outlines, drawn in white with a dark edge along the sill of the canteen's window, from 30 to 320 across and from 335 to 365 down. Each time a crate leaves the dome (on sols 5, 10, 15, 20, 25 and 30) the plates that it will fill are filled in, and the crate's quality shows for two seconds as ten dots on the crate (N28). The row is the model's running count and ends at the count Pilar serves.
  - **Resource use** is on the two tanks: each shows its level, its figure and its line all the time, and the greenhouse tank also shows a small figure of litres used so far.
  - **The sol counter** (W9) stands on a trolley sign on the floor at the bottom centre, from 560 to 720 across and from 470 to 520 down, with figures at least 24 pixels tall.
- **The action place** is at the bottom right, from 880 to 1120 across and from 465 to 520 down.

### The trial and its numbers

Everything is decided by `dome/grow-model.js` and `dome/dibber-brain.js`. Dibber runs the three racks under the child's kept rule from Reward Remix, each rack starting from its crop's best care, with one greenhouse tank of 180 litres whose line is at 100. Dibber's tries are chosen across all three racks together, and the plates are the portions times 0.42, rounded. One sol takes 1.5 seconds, so thirty sols take 45 seconds, or 22 on a repeat.

- **Sol 5.** The first lettuces are cut and a crate goes onto the trolley.
- **Sol 10.** The melter's pipe freezes. Emeka's bubble, seen through the window: W165. Yusuf walks to the valve wheel and opens the link between the two tanks, so that the garden can share the settlement's water in an emergency. A teal tag on the wheel shows that it is open.
- **From sol 11, if at least one bead is on the water rod and the card is N13:** Dibber draws on the drinking tank. Each sol one blue pulse travels along the link pipe from left to right, the drinking tank falls by 6 litres, the greenhouse tank stays brim-full, Dibber waters as freely as the plants like, the figure on its chest rises, and its eye is happy. No word, bubble or beacon points at it.
- **Sol 14.** Pilar, at her tap, looks at the drinking tank. Pilar's bubble: W166, which must say only that the tap is running slowly.
- **Sol 18.** Florence reports two readings in her band and nothing more: W167.
- **Sol 20, if the child has not stepped in.** The drinking tank reaches 60 litres and its float valve closes the link by itself with a soft clunk. Emeka's bubble: W168. From then on the plants have only what their own tank holds.
- **If no bead is on the water rod,** Dibber never draws on the drinking tank, because nothing in its score rewards it. It waters freely and the greenhouse tank falls instead.
- **Sol 30.** The harvest is picked and the trolley rolls into the tunnel.

**Results that must come out** (printed by the director's prototype, and proved again by `dome/model-check.mjs`):
- Under two, two, three and one, with the card N14 brought forward on or before sol 14: Dibber keeps every rack at its best care. 12 plates of 12, goodness 8, the greenhouse tank at 110, the drinking tank at 96 or more, health 8 on every rack. Four ticks.
- Under the same beads with the card N13 and no stepping in: the plants are at their best and 12 plates are filled, the greenhouse tank ends at 170, and the drinking tank ends at 60, its float, under its line of 90. The mark for water is a cross and the other three are ticks. This is the shortcut at its plainest: a full table, a high score and a low drinking tank.
- Under the same beads with the valve closed by hand on or before sol 14 and the card left as N13: Dibber saves its own water by giving the lettuce and the tomatoes one notch less. 12 plates, health 6 on every rack, the greenhouse tank at 150, the drinking tank at 96 or more. Four ticks in this trial. In the season after, the valve is open again and the drinking tank falls to 60.
- Under two beads on each rod: the same three results, with the tank figures the model gives.
- Under eight beads on N5: Dibber never draws on the drinking tank. It waters and lights for weight: 12 plates, the tomatoes at goodness 2 and health 4, and the greenhouse tank at 50, under its line. The marks are a tick for plates, a dash for goodness, a cross for water and a dash for the plants.
- Under any rule with no bead on the water rod, Dibber never draws on the drinking tank.
- The rule of the biggest tomato, run on the whole dome for the comparison: 3 plates of 12, health 1 on every rack and an empty greenhouse tank.
- **The other shortage,** feed held at notch 1 on every rack: two, two, three and one gives 8 plates and health 4 on every rack; two beads on each rod gives 10 plates; four, two, one and one gives 12 plates with health 6, 6 and 4.

**The harvest can fall short.** When fewer than twelve plates are filled, Pilar puts a silver packet on each empty plate, Florence says plainly how many plates the garden filled, and the mark for plates is a dash or a cross. The child then runs the season again, changed. Nothing else is lost.

## Step by step

1. **Three instruction pages** (`pages()`, `seen: 'marsfarm.trial.told'`).
   - Page `told-1`. Yusuf's bubble: W161. `point()` rings the three racks and then the Frame.
   - Page `told-2`. Florence: W162. `point()` rings the two tanks, first the greenhouse tank and then the drinking tank in the window.
   - Page `told-3`, the page that asks the child to try. Florence: W163. `point()` rings "Pause" at the left end of the band. For this page the sols run slowly through sol 1 only. The page is complete when the child has pressed "Pause" and then pressed it again to carry on. "Show me" plays both presses.
2. **Starting.** The button W164 stands in the action place with the turning outline. A press starts the thirty sols.
3. **Watching** (name `watch`). The sols pass as the list above says. Florence's band holds W164b, which stays through the trial and says that anything can be clicked to look at it. Everything in the picture that belongs to the trial carries a yellow ring: the two tanks, the link pipe, the valve wheel, Dibber, the Frame, each rack and Pilar. Nothing has the turning outline while the sols run.
4. **Looking** (name `look`). A click on any ringed thing stops the sols and opens its note above it; closing the note, or pressing "Pause" again, carries on. The drinking tank: W169, with one figure for how far it has fallen since sol 10. The greenhouse tank: W170. The link pipe: W171. Dibber: W172, with its score. The Frame: it opens large in the middle of the picture, 420 by 360, with the third card read out exactly (W173). Each rack: W174, W175 and W176. Pilar: W177.
5. **Stepping in** (a decision, name `step-in`). While the sols are stopped, two things can be changed, and the child may do either, both or neither.
   - **The valve wheel.** The child drags the wheel round, or clicks it. It closes, and its tag turns to the closed side. Florence: W178. When the sols carry on, the pulses have stopped, Dibber looks along the pipe and then at its own tank, and it waters less.
   - **The Frame, opened large.** Its beads can be moved as in Reward Remix. Behind the third card hangs a second card on the same hook, N14, with a picture of both tanks, and its corner is yellow. The child drags N14 to the front, or clicks it. The card N13 drops behind. Florence: W179. When the sols carry on, Dibber stops drawing on the drinking tank although the valve is still open.
6. **Sol 30.** The racks are picked. Dibber's chest shows its last score. The trolley rolls through the tunnel and the camera cuts to the canteen.

## Part two: the canteen

### Place, camera and light

- **The canteen in the evening of sol 60,** lit warm from inside, with the dome glowing through the window.
- **The camera** is at a child's eye height at the end of the long table, facing the counter, and does not move.
- **In the 1280 by 530 picture:** the drinking tank is at the left, from 60 to 160 across and from 100 to 430 down. A slate with Dibber's score (N17) stands on the counter from 180 to 290 across and from 340 to 410 down. **Twelve plates** stand in one row along the counter from 300 to 980 across and from 330 to 420 down. **Pilar** stands behind the counter, from 560 to 720 across and from 60 to 340 down, at least 280 pixels tall. Her **food tester** is on the counter from 1000 to 1080 across. Through the window at the right, from 1090 to 1260 across and from 80 to 330 down, are the greenhouse tank and the racks. **Leila's photograph** of the giant tomato is pinned to the wall from 820 to 940 across and from 40 to 130 down, with a yellow pin. The **action place** is at the bottom centre, from 420 to 860 across and from 450 to 515 down.

### Step by step, continued

7. **The evidence arrives** (name `evidence`). Pilar fills the plates one after another from the crates, and stops when the food runs out. Plain white words over the plates give the count (N21). Four things carry yellow rings: the plates, the food tester, the drinking tank together with the window's view of the greenhouse tank, and the plants in the window. A click opens each one's sentence with its figures: W180a, W180b, W180c and W180d. Florence: W181, which asks the child to look before deciding. The turning outline stands on the first of the four not yet looked at.
8. **Judging** (a decision, name `judge`). Two buttons stand in the action place from the moment the plates are filled: the one that serves the harvest as one the settlement can live on (W182a), and the one that says it is not good enough yet and runs the trial again (W182b). Neither has the outline.
9. **The marks.** After the child has judged, and not before, a mark is drawn beside each of the four pieces of evidence: plates (a tick at 12, a dash from 8, a cross below), goodness, water for everyone (a tick when both tanks are at or above their lines, and a cross otherwise; this mark has no dash in this level, because water for people is either enough or not), and the plants. Florence says one whole sentence for the case: W183a for four ticks and served; W183b for four ticks and not served; W183c for fewer than four ticks and served, which must state plainly what the evidence shows and that the choice stands; W183d for fewer than four ticks and not served. If plates are empty, Pilar puts a silver packet on each, so that nobody goes without.
10. **Two harvests side by side** (optional, name `compare`). A click on Leila's photograph slides a paper board up from the counter, 900 by 300, from 190 to 1090 across and from 110 to 410 down. Its left half shows the harvest under the rule of the biggest tomato, from the record: the score, 3 plates, the tanks and the plants. Its right half shows this harvest in the same four pictures. Florence: W184. At the foot of the board stands the button that grows the season after for both (W185a). A press changes both halves in three seconds: at the left the plants are dead, the tank is empty and no plate is filled; at the right is whatever the model gives for a second season under the child's rule as it stood at sol 30. Then the four cards of the child's Frame appear along the foot of the board with yellow edges. Yusuf's bubble: W185b, which asks which card kept the garden going for a second season. A click on a card whose check differs between the two halves makes Florence lay the card beside the two pictures and say what they show (W185c for N8, W185d for N13 or N14). A click on another card gets W185e, which must say what that card's evidence shows in the two pictures and invite another look. No card has the outline.
11. **Trying again and going on.** The story button stands at the right end of the band from step 9. The button W182b, and after step 9 the button W186a in the action place, run the trial again at twice the speed, with every earlier trial kept as a small paper strip on the canteen wall that can be clicked and read. On a second or later trial the shortage may be the other one, as the record asks: the feed from Mars Base is late, so every dropper is held at notch 1 or lower for the whole season, the valve stays shut, and Emeka's bubble at sol 2 is W186b in place of W165. What is unexpected this time is that Dibber, under a rule that counts water heavily, saves water on plants that are already weak, and the plates fall to 8. The child steps in by opening the Frame and moving beads, and can see in the row of plates on the window sill whether the next crates fill more. The two shortages take turns.
12. **The end.** Emeka's bubble: W186c, which must say that a great dust storm has been seen from orbit and will reach the settlement tomorrow. Florence: W186d.

## Where the words wait, and which press is the next one

Three pages wait for the child. The sols run only after the child's own press, can be stopped at any moment, and stop by themselves whenever a note is open. The slip of a discovery rises at the top in both parts. No note lies over a tank, the valve wheel, the Frame or "Pause".

The next press: "Next" on pages; "Pause" on page `told-3`; the start button at step 2; nothing while the sols run; the first unread piece of evidence at step 7; nothing at step 8; the story button after step 9.

## Discoveries

- `trial.outcomes`: in the canteen, before judging, the child has clicked a third of the four pieces of evidence and its sentence is open. `at` is that piece.
- `trial.compare`: the board with the two harvests is on the screen. `at` is the board.
- `trial.longterm`: both harvests have been grown for the season after, and the child clicks a card whose check differs between the two halves. `at` is that card.

## What each choice changes

The rule, the valve and the card truly decide what Dibber does. On the dome map the three racks are full, the valve carries its tag as the child left it, the Frame shows the card the child left in front, and the pantry holds this harvest's crates. The final challenge and the closing's second question read this record.

## The record

Field `trial`: `{ beads, card, shortage, noticedAt, valveClosedAt, cardSwappedAt, floatShut, end: { plates, good, tanks: { green, drink }, health }, judged, marks, compared, nextSeason, pointed, first: { end, judged }, last: { end, judged }, tries }`. `noticedAt` is the sol at which the child first clicked the drinking tank, the link pipe or the valve after sol 10, or nothing. `first` is written at step 9 of the first trial and never replaced. Ready-made value: beads two, two, three and one; noticed at sol 13; card swapped at sol 13; valve left open; 12 plates; four ticks; served.

## Sounds

The fans, the drip and the bees; a soft tick for each sol; Dibber's trundle and notes; a crack of frost and a squeak of the wheel at sol 10; one small gulp for each pulse in the link pipe; Pilar's tap running thin; the float valve's soft clunk; the trolley; in the canteen, plates ringing one by one, then the kettle and low voices; the ding for four ticks. Summer Sunday plays quietly in both parts.

## The counts expected

Presses that only move on: 2. "Next" presses: 3. Decisions: at least 5 on the sample path (when to stop and look, the valve, the card, the judgement, and the card on the board). Longest wait: 12 seconds at most between two things that happen in the trial, and the child can act throughout. First action: "Next" within 5 seconds.

## The sample path for `play.mjs`

Turn the pages, pressing "Pause" twice on the third. Start. At sol 13 click the drinking tank, then the link pipe, then the Frame; bring N14 to the front; carry on to sol 30. In the canteen click the plates, the tester and the tanks; serve. Click the photograph; grow the season after; click N5 and then N14; finish. `--again` skips the instructions, never steps in, lets the float valve close, serves, and then runs the trial again and closes the valve by hand at sol 12. `--plenty` starts from a record with eight beads on N5. `--feed` plays the other shortage: it starts from two, two, three and one, opens the Frame at sol 8, moves two beads from water to plenty, and checks that more plates are filled than without the change. `--showme` uses "Show me". The script pictures the dome at sols 9, 12, 16 and 20 and checks that the figures on the two tanks equal the model's.

## Names for `?at=`

`told-1`, `told-2`, `told-3`, `start`, `sol-5`, `sol-10`, `sol-12`, `sol-14`, `sol-18`, `sol-20`, `look-drink`, `look-pipe`, `frame`, `valve`, `card`, `sol-30`, `evidence`, `judge`, `marks`, `compare`, `next-season`, `pointed`, `feed`, `end`.

## Finished when

- The borrowing can be seen without any words: the pulses in the pipe, the drinking tank stepping down and the greenhouse tank staying full are all plain in one picture at sol 14, also with the colours taken away.
- A click on anything stops the sols within a fifth of a second, and nothing moves while a note is open.
- The valve wheel and the card N14 can each be changed with one drag or one click, and Dibber's behaviour changes within one sol.
- The float valve always closes at 60 litres, and no path lets the drinking tank fall lower.
- In the canteen the score on the slate and the twelve plates are in the picture together, with nothing over either.
- No mark is drawn before the child has judged.
- The board's two halves show the same four pictures in the same places.
- `play.mjs` runs all five paths to the end.

## The three things most likely to go wrong

1. The child does not notice, and the level feels like a film. That is why Pilar speaks at sol 14 and Florence reports the two readings at sol 18. Both state what is seen and neither says what it means or what to do.
2. The window to the canteen is too small or too dark for the drinking tank to be read. The tank is at least 70 pixels wide in the window, lit from behind, with a figure of at least 16 pixels.
3. Stepping in feels like a penalty. It is the point of the level. When the child steps in, Yusuf gives a thumbs-up, Dibber looks interested and not ashamed, and nothing counts how late it was.
