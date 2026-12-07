# Level 4: Water Predictor

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every word in quotation marks below is a placeholder for the child's screen and is used exactly as written. About 9 minutes. Port 8845.

## What this level is for

The same kind of learning that sorts tomatoes can also predict: Drip the watering robot guesses which beds will need water tomorrow from what happened on days like today. The child finds out that a prediction is only as good as the information the robot learns from, and that the right information is the kind that has something to do with the answer.

In the owner's brief this prediction is Florence's. Here it is Drip's, because Florence is never wrong. Florence helps the child check Drip's prediction against the evidence.

## Place, camera, time and light

- **The terraces at 16:30 on the hot summer afternoon.** Six raised beds step down the south-facing slope. The light is deep gold from the west, every bed and plant throws a long shadow down the slope, the far fields shimmer, and tall dark rain clouds stand far away to the south-west. The water tower with its small wind pump stands at the top.
- **The camera** stands on the hillside at the east side of the beds, a little above a child's head height, looking west along and slightly down the terraces, so that the six beds lie across the picture in two lines of three, beds 1 to 3 on the upper terrace and beds 4 to 6 on the lower, each bed at least 300 pixels wide. It does not move during play, except for the two-second look at each bed given below.
- **Drip** stands at the top left by the water tower, at least 260 pixels tall, with the water in its clear tank shown as four blue bands, one for each bed it can water. **Nell** stands at the right with a soil probe over her shoulder, at least 300 pixels tall. **Kit** sits on the wall of the upper terrace. Biscuit lies in the shade of the tower, panting.
- **Each bed** has a wooden frame painted in a colour (bed 1 blue, bed 2 red, bed 3 blue, bed 4 green, bed 5 red, bed 6 green), a painted name board, and a soil probe standing beside it. Bed 1 is beans, bed 2 cabbages, bed 3 leeks, bed 4 strawberries, bed 5 lettuces under a new white shade net, and bed 6 new seedlings in pale sandy soil. A pipe runs beside bed 2, and there is a puddle under a dripping joint.
- **Drip's diary** is a chalk board leaning on the water tower at the top middle of the picture. **The forecast** is a small digital sign on the tower, which also shows the time, 16:30. **The robot's eye** is not used in this level; in its place, at the top right, is the open page of the diary that Drip is matching.

## The evidence

- **A soil probe** is a stick with five marks. When the child clicks a bed, the camera leans towards it for two seconds while the probe is pushed in and drawn out, and a blue band on the stick shows how damp the soil is, from 0 marks to 5. The reading stays on the stick, and a plain label beside it says it in words: "Very dry", "Dry", "Damp" or "Soaked". A bed needs water when its reading is 2 or less.
- **Readings on Saturday, the first day:** bed 1 is 1 (dry), bed 2 is 5 (soaked, because the pipe leaked), bed 3 is 2 (dry), bed 4 is 1 (dry), bed 5 is 4 (damp, under the net), bed 6 is 0 (very dry, and the seedlings droop).
- **Readings on Sunday, the second day:** bed 1 is 4 (damp), bed 2 is 2 (dry), bed 3 is 1 (dry), bed 4 is 2 (dry), bed 5 is 3 (damp), bed 6 is 1 (dry).
- **The diary at the start** has five days chalked on it, with a sun or a cloud and six boxes each: Monday hot, beds 1 to 4 watered and all needed it; Tuesday cloudy, none needed; Wednesday hot, beds 1 to 4; Thursday cloudy, none; Friday hot, beds 1 to 4. Beds 5 and 6 are new this week and their boxes are empty.

## How Drip predicts

On the first day Drip learns from the weather and the bed only, with weights weather 3 and bed 3, and is not sure when the nearest diary day differs by 3 or more. So on a hot day Drip predicts water for beds 1, 2, 3 and 4, and is not sure about beds 5 and 6, which it has never watered.

On the second day Drip learns from Saturday's page, which now holds for each bed its soil reading, its frame colour, the weather, and whether it truly needed water (beds 1, 3, 4 and 6 did; beds 2 and 5 did not). The child chooses which of three kinds of information Drip uses. Weights: soil 3 (very dry and dry count as the same word, "dry"), weather 3, frame colour 1. Drip is not sure when the nearest differs by 3 or more or when different answers are equally near.

**Results that must come out on the second day, before the rain is announced:**
- With the soil probe on (with or without the others), Drip predicts water for beds 2, 3, 4 and 6 and none for beds 1 and 5, which is right.
- With only the weather on, Drip is not sure about every bed, because the weather is the same for all of them.
- With only the frame colour on, Drip predicts water for the blue and green beds (1, 3, 4 and 6) and none for the red beds (2 and 5), which is wrong for beds 1 and 2.
- After the rain is announced for beds 5 and 6: with the weather on, Drip is not sure about beds 5 and 6; with the weather off, Drip keeps its prediction for them.

## Step by step

### Saturday

1. **The level opens live.** Four blue flags already stand in beds 1, 2, 3 and 4, and pale blue question flags in beds 5 and 6. Drip's lamp is green and its trunk points at the flags. Florence: "Drip has guessed which beds will need water tomorrow. Drip's tank has enough for four beds. Is Drip right? Click a bed to push in the soil probe." Every bed is on a yellow plate. The first action is possible within 4 seconds.
2. **Probing.** The child clicks beds in any order. Probing is evidence and is not counted as a decision. Nell says a few words at the beds that are unusual, in a bubble by her head: at bed 2, "That pipe leaked all night."; at bed 5, "The new net keeps the sun off."; at bed 6, "Sandy soil dries fast. And those are only seedlings."
3. **Asking Drip why.** A click on any of Drip's flags opens the match card, with the diary page at the top right lit: "Drip's closest day: Friday. It was hot, and this bed needed water." For a question flag: "Drip has never watered this bed, so Drip is not sure." Florence, after the first probe that disagrees with a flag: "The probe says this bed is soaked, but Drip wants to water it. Drip only knows the weather. It cannot feel the soil."
4. **Choosing the beds.** Once a bed has been probed, a click on it also gives two yellow buttons beside its name board: "Water this bed tomorrow" and "Do not water it". Each change is a decision. Blue flags move as the child chooses, and Drip's tank bands show how many are spoken for. If a fifth bed is chosen, Drip shakes its tank and Florence says: "Drip's tank has water for four beds. Take a flag away from another bed first." A plain label on the tank says "Water for 4 beds. 4 chosen."
5. **The test.** The yellow button "Let tomorrow come" is on the forecast sign on the tower, from the start. Florence, if beds are still unprobed when it is pressed: "You have not checked every bed. You can still check them, or press again to go on." A second press goes on. Then, in 10 seconds: the sun sets, stars wheel over, the sign's time runs through the night in figures, dawn comes, Drip rolls along the terraces and waters each flagged bed with an arc of water and a small rainbow, the day heats up, and the time reaches 16:30 on Sunday.
6. **The result, evidence first.** The plants show it. A bed that needed water and got it stands tall and glossy. A bed that needed water and got none droops, and its soil is cracked. A soaked bed that was watered stands in a puddle with floppy leaves. A damp bed left alone is well. Beds that went wrong have a thin red ring round the name board. Three plain signs then stand at the foot of the slope: "Beds that are well: 4 of 6", "Thirsty beds: 1", "Flooded beds: 1". Florence's sentence is made from the same counts. Marks last, one for "No bed thirsty" and one for "No water wasted". "Change the flags" in the action place returns to Saturday with the flags as they were, and the night then passes at twice the speed; earlier tries are listed as buttons with a small picture of the beds. At the right end: "Help Drip learn" (moving on). The first result is written to the record once.

### What should Drip learn from?

7. **The page for Saturday is chalked into the diary** with a two-second flourish, now with a soil reading and the frame colour for every bed. Three things lie on the wall by Drip, each on a yellow plate: a small weather vane labelled "The weather", a soil probe labelled "The soil probe", and a paint pot labelled "The colour of the bed's frame". Florence: "Drip can learn from more than the weather. Which of these should Drip use? Click one to hang it on Drip, and click it again to take it off." Kit, in a bubble: "The blue beds and the green beds needed water. The red ones did not. Maybe it is the colour!" Each change is a decision. At least one must be on. Each time something is hung on or taken off, Drip's flags for Sunday re-plant themselves at once in the beds, so the child sees what each kind of information makes Drip predict. A click on a flag opens the match card as before, for example: "Drip's closest bed on Saturday: bed 5. It was red, and it did not need water." or "The weather is the same for every bed, so the weather alone cannot tell Drip which bed is dry."

### Sunday

8. **The child checks Drip's new prediction** with the probes, as on Saturday, and may move flags. Florence, when the probe is on and a probed bed agrees: "Drip is using the soil probe now, and Drip's guess matches what you found." When the child has probed at least two beds or moved a flag, the forecast sign flashes and changes, and thunder rumbles far off: "Rain this evening on the lower beds." The rain clouds have come closer and stand over beds 5 and 6. Florence: "The forecast has changed. Heavy rain is coming to beds 5 and 6, and it will soak them. Drip's diary has no rainy day in it." With the weather on, Drip's lamp blinks pale blue and question flags stand in beds 5 and 6. With the weather off, Drip's flags do not change, and Florence adds: "Drip is not using the weather, so Drip has not noticed the rain."
9. **The child decides beds 5 and 6** and anything else, then presses "Let tomorrow come". In 10 seconds: dusk, rain falling on the two lower beds with a patter, night, dawn, Drip watering the flagged beds, and the afternoon.
10. **The result**, as in step 6, with one more outcome: a bed that was rained on and also watered stands in a puddle. If water was left in the tank, a fourth sign says "Water saved in the tank: enough for 1 bed". "Change the flags" and "Change what Drip learns from" are both in the action place, one above the other; earlier tries are listed. At the right end: "Finish" (moving on).
11. **The end.** Drip rolls back to the tower and refills with a gurgle. Nell hangs the soil probe on Drip's side if the child chose it. Florence's sentence is made from the record, for example: "Drip now learns from the soil probe and the weather. It can guess tomorrow's watering, and it asks when the weather is new." or "Drip is learning from the colour of the beds, which has nothing to do with water. You can come back and change that at any time." Button at the right end: "Play again", or the words given by `?next`.

## What each choice changes

- The flags decide how every bed looks the next afternoon. The information the child hangs on Drip decides Drip's Sunday prediction, through `farm/brain.js`.
- On the farm map: each of the six beds is lush, drooping or puddled as in the last Sunday result; Drip stands at the tower with whatever the child hung on it; a small rainbow shows over the terraces when Drip waters, about once a minute.

## The record

Field `water`: `{ saturday: [bed numbers watered], uses: { weather, probe, colour }, sunday: [bed numbers watered], first: { well, thirsty, flooded }, last: { well, thirsty, flooded, saved }, tries }`. Ready-made value: `saturday: [1, 3, 4, 6]`, `uses: { weather: true, probe: true, colour: false }`, `sunday: [2, 3, 4]`, `first` as `{ well: 4, thirsty: 1, flooded: 1 }`, `last` as `{ well: 6, thirsty: 0, flooded: 0, saved: 1 }`.

## Sounds

Crickets, the wind pump's slow click, far thunder; a soft "shuck" for the probe going in and a rising or falling note for a damp or dry reading; Drip's bubbling notes; a flag's flap; the night as four soft descending notes; water arcs and patter; rain; a dry creak for a drooping bed and a squelch for a flooded one; the ding and the tune.

## The four counts expected

Presses that only move on: 3 ("Help Drip learn", "Finish" and the last button). Decisions: at least 6 on the sample path. Longest wait: 10 seconds. First action: within 4 seconds.

## The sample path for `play.mjs`

Probe beds 1 and 3 only and let tomorrow come with Drip's flags; look at the result; change the flags after probing every bed, to beds 1, 3, 4 and 6; run again; help Drip learn; hang the paint pot only and open a match card; then hang the probe and the weather and take off the paint pot; probe two beds; wait for the rain; choose no water for beds 5 and 6; let tomorrow come; finish.

## Names for `?at=`

`saturday`, `result1`, `learn`, `sunday`, `rain`, `result2`, `end`.

## Finished when

- Each bed is at least 300 pixels wide and a child can see at a glance, without reading, which beds are well, which droop and which are flooded.
- The two buttons beside a bed never cover another bed's probe, flag or name board, and the camera's lean towards a bed never happens while a button is under the pointer.
- The forecast sign shows the time and the forecast in figures and words that can be read at all three sizes.
- Drip's flags change at once, and rightly, for each of the seven ways of hanging things on Drip.
- Florence's counts equal the signs on every try, on both days, including the water saved.
- The night never takes longer than 10 seconds.

## The three things most likely to go wrong

1. It turns into a worksheet of readings. The readings must stay physical: a stick pushed into soil, chalk on a board, flags in beds, water in a tank, plants that stand or droop. No table of numbers appears anywhere.
2. The seven combinations of information give flags that the builder has not checked, or Florence's words describe a different combination from the one on Drip. Make her words from the same state as the flags and prove all seven in `brain-check.mjs`.
3. The rain announcement arrives while the child is in the middle of a click. Change the sign only when no button is open, and never move a flag that is under the pointer.
