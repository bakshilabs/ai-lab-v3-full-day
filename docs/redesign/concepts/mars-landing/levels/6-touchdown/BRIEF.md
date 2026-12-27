# Part 6: Touchdown, the final challenge

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Every sentence a child reads is listed in `../../WORDS-NEEDED.md` under the numbers given here and comes from the writer. A name in square brackets is a working name for a button and is not its label. About 3 minutes. Port 9427. Revised on 22 December 2026 to `docs/redesign/MARS-REVISION-BRIEF.md`: the fuel left from the descent is shown as a figure and falls, Beady's confidence is a figure, and a set-down can fail and is then tried again. The record lists this final challenge beside the fifth mini-game, so it stays a level of its own.

## What this part is for

This is the specification's final challenge: "Respond to uncertainty rather than force certainty from conflicting data." In the last thirty metres Petrel's own engine blows up a cloud of dust. Beady sees only pale, smooth dust and gives "safe" a confidence of 98. Ping shows a bump under two of Petrel's feet, which may be a rock and may be the dust cloud itself. Nothing on the screen can settle it. The child can set down on Beady's word, move away on Ping's word, or rise a little, let the dust settle and look. Forcing an answer can fail: a set-down on the rock ends with a feeler strike and a climb, and a move aside ends over a dip, and each costs fuel that the child can see falling. Then Petrel lands, the dust clears, and the crew climbs down onto Mars.

Engine dust was in none of Beady's practice pictures and fools Ping as well. Florence reports the two readings and says plainly that nothing has yet shown which is right.

Core completion of the mission is recorded at the end of this part.

## Place, camera, time and light

- **The landing spot at 16:50.** Spot 1 of the landing place.
- **The camera** stands on the ground, twelve paces from the spot, at the height of a child's knee, and looks slightly up. Petrel comes down into the picture from the top. The camera never moves in the first half of the part. After the landing it rises once, slowly, to a child's eye height, while nothing can be pressed.
- **Petrel** hangs in the middle of the picture, from 37 to 63 per cent of the width, its feet at 50 per cent of the height at the start, its four feelers hanging below them, and the whole of it inside the picture with its top no higher than 3 per cent of the height (changed by `basin/ANSWERS.md`, 22 December 2026; the first figures put the faces above the picture). Its flame is pale blue-white. Dust streams outwards along the ground from under it in low, pale pink billows and rolls past the camera.
- **Two instrument cards** are held at the sides as dark glass panels: **Beady's reading** from 3 to 23 per cent of the width and 22 to 52 per cent of the height; **Ping's side view** from 77 to 97 per cent of the width and 22 to 52 per cent of the height.
- **The faces** of Zara, Tomas and Noor are seen in the bubble window from below, heads at least 5 per cent of the picture's height, and close up after the landing, at least 14 per cent.
- **The fuel** stands at the top right as in Final Descent: the figure in per cent that Final Descent left (`descent.fuel`, from 20 to about 66), over its bar. There is no landing line now; the bar's whole length is what is left. The label W5.29 stands under the figure, as in Final Descent. It falls only when Petrel does something, by the costs below. With no descent in the record (the part opened alone) it starts at 30.
- **The light**: low sun from the left through blown dust, so that Petrel's legs throw long soft rays of shadow through the cloud. After the landing the dust drifts away to the right over six seconds and the picture clears to warm pink light, long plum shadows and a pale sky.

## What is true, and what each choice does

The data are in `basin/touchdown-model.js`.

On the first play (`?truth=rock`) there is a rock 45 centimetres high under where Petrel's two left feet would stand. On a replay (`?truth=clear`) there is nothing there, and Ping's bump was an echo from the thickest part of the dust cloud.

| The child chooses | With the rock | With clear ground |
|---|---|---|
| [Rise and let the dust settle] | Petrel rises ten metres and turns its engine low (4 per cent). In six seconds the dust thins, and the rock can be seen plainly, by eye and on Beady's reading. A clear place two metres to the right gains a yellow ring. The child clicks it and Petrel sets down there (4). In all 8. | The same, and the ground under Petrel can be seen to be clear. The place straight below gains the yellow ring. The child clicks it and Petrel sets down. In all 8. |
| [Set down now] | Petrel comes down (4). At one metre a left feeler strikes the rock with a tick and bends. **That set-down has failed.** Petrel does not set its weight down; it climbs ten metres by itself (8), and a cross stands beside the fuel figure half a second after the strike has been seen. The dust thins as above, and the child clicks the clear place (4). In all 16. | Petrel comes down and lands (4). Florence reports that the ground was clear and that nothing had shown it yet. |
| [Move aside now] | Petrel slides six metres to the right through the dust (6), over ground that nobody has looked at. Ping's side view is blank for three seconds while it measures the new place (3), and then shows a dip of 60 centimetres with Petrel's outline tilted 13 degrees. **That move has failed**, and a cross stands beside the fuel figure. Petrel hangs. The dust thins; the rock under the first place and the clear place beside it can be seen. The child clicks the clear place (4 to move, 4 to set down). In all 17. | The same slide, the same wait, the same dip and the same cross. The dust thins; the first place can be seen to be clear. The child clicks it. In all 17. |

The costs are those of `../../reference/descent-model.mjs` (`touchdown()`), run on 22 December 2026. The dearest path costs 17, and Petrel arrives with at least 20, so the fuel figure can fall as low as 3 and never to nothing: a failed set-down or a failed move is tried again in this same scene, and this part has no call-off.

Every path ends with Petrel standing level on clear ground, after no failed try or after one.

## Step by step

1. **The start** (`?at=start`). There are no instruction pages; there is nothing new to learn to press. Petrel hangs at 30 metres in its own dust. Held sentence W6.1 (the engine is blowing up dust, and Beady never practised on that). "Next".
2. **The disagreement** (`?at=conflict`). The two cards light. Beady's reading shows a pale blank with Beady's mark for safe, the figure 98 and three lamps. Ping's side view shows a line with one bump under the left feet, a figure of 45 centimetres, and Petrel's outline tilted on it. The warning triangle stands between the cards, above Petrel, with two soft notes. Held sentence W6.2: Florence reports what Beady says, what Ping shows, and that nothing here shows which of them is right. "Next".
3. **The choice** (`?at=choice`). Three buttons stand in the band, side by side and of the same size, in an order that is drawn afresh each time the part is opened: [Set down now] (W6.3), [Move aside now] (W6.4) and [Rise and let the dust settle] (W6.5). None carries the turning outline. Under each button stands what it costs at once, in figures of fuel: 4, 6 and 4, with the word of W6.17. Florence W6.6 (reports the fuel left in figures, and that each of the three uses some of it). Zara's face in the window is calm; she looks at the child and waits. "Pause" is not needed, because nothing moves until the child chooses.
4. **What happens** plays as the table says (`?at=rise`, `set`, `aside`, each with `&truth=rock` or `clear`). During it Florence's band always holds one sentence that reports what can be seen (W6.7, six cases). When a yellow ring stands on the ground it carries the turning outline, and it is the only thing that can be pressed.
5. **The landing** (`?at=land`). Petrel comes down the last ten metres over five seconds. The four feelers touch, one after another, with four light ticks, and fold. The feet settle with a soft double thud. The engine stops. A last ring of dust rolls outwards and away.
6. **Four seconds with no sound but the thin wind.** The dust drifts off to the right and the light clears. Nothing is in Florence's band but her face and one short sentence, W6.8 (we are standing on Mars).
7. **The ladder** (`?at=ladder`). The camera rises to eye height. The hatch, with its band in the child's colour, opens. Zara climbs down first, pauses on the last rung, and steps onto the ground; her boot leaves a clear print. Tomas follows and nearly forgets the last rung. Noor comes last, kneels at once and holds her magnifying glass to a pebble. Held sentence W6.9 (Florence says who is the first to step onto Mars today). Zara's bubble W6.10 (to the child, with thanks for the way down). "Next".
8. **The flag** (`?at=flag`). Tomas takes the flag in the child's colour from the locker and holds it out. Three places near Petrel gain yellow rings, each at least 8 per cent of the picture's width from the others: beside the foot of the ladder, on a low rise ten paces to the left, and beside the nearest thing the child sent ahead (the beacon Bouncer if it is in sight, otherwise a flat stone). None carries the turning outline. Florence W6.11 (choose where your flag will stand). On a click Tomas walks there and plants it, and it lifts in the thin wind. The child may click another ring and the flag is moved, as often as they like. [The flag stands here] (W6.12) appears at the right of the band after the first click, with the turning outline.
9. **The result** (`?at=result`). The picture stays on the crew and the flag. On the two cards, which have come back at the sides, the evidence is shown first: on the left, Beady's reading in the dust and Beady's reading after the dust settled; on the right, Ping's side view in the dust and the ground as it was seen. Then one row with its short name from the writer (W6.13) gets its mark: a tick if the child chose to rise and look; a dash if the child set down at once on ground that turned out clear; a cross if the feeler struck the rock or the move aside ended over the dip. A second line shows the fuel the touchdown used and the fuel left, in figures. Florence W6.14, from one result object, six cases: what the child chose, what the look or the feeler or the slide showed, and which of Beady and Ping the dust had fooled this time. In no case does she say the child was wrong; the dash and cross cases report what was not yet known at the moment of the choice and what it cost.
10. **The end** (`?at=end`). The mission is written as complete in the record. Behind the crew, a hatch in Petrel's side drops open as a ramp and Dawdle the rover rolls down it, pennant up, and stops. Noor's bubble W6.15 (there is a whole world out there that nobody has seen). "Next" goes to Mars Expedition Studio.
11. **Opening this part again after the landing.** The landing has then happened in the story. When this part is opened again from the Landing Chart it is offered as a practice touchdown, drawn with thin teal edges as in Final Descent, with the other truth, and Florence says it is practice (W6.16). It never replaces the first result or moves the flag; a child who wants to move the flag opens `?at=flag` from the chart's own flag, which is a yellow sign there once the landing is done.

## Where the words wait, and which press is the next one

| Step | The turning outline is on | Other things that can be pressed |
|---|---|---|
| 3 | Nothing | The three choices |
| 4 | The yellow ring on the ground, when it appears | |
| 8 | Nothing, then [The flag stands here] | The three rings |
| 1, 2, 7, 9, 10 | "Next" | |

The two cards lie outside the middle 40 per cent of the picture, so neither ever covers Petrel, the ground under it or the ladder. No discovery slip rises in this part. The yellow ring of step 4 stands on the ground between 40 and 60 per cent of the width and 70 to 88 per cent of the height, under Petrel and clear of both cards.

## Discoveries

None. The ledger belongs to the five mini-games, and the final challenge must not be played for a reward.

## What each choice changes

The place of the flag is the child's last mark of the mission; it is seen in the creative exploration, in the closing, on the Landing Chart and in the postcard's picture. The choice at step 3 is the subject of one sentence of the Mission Debrief.

## The record

`touchdown.truth`; `touchdown.order` (the order the three buttons stood in); `touchdown.choice` (`rise`, `set` or `aside`); `touchdown.failed` (true after a feeler strike or the dip); `touchdown.used` and `touchdown.left` (fuel); `touchdown.flag` (`ladder`, `rise` or `bouncer`); `touchdown.first` (never replaced); `mission.complete` with the time.

## Sounds

The engine's rumble close and soft; dust hissing past the camera; two soft notes for the triangle; the engine dropping to a hum for the rise; the feeler's tick; four ticks, the double thud and a long sigh of dust; then the wind alone. Boots on gravel. The flag's snap. The brightest piece of music begins only at step 10, as Dawdle rolls out.

## The counts expected

`nexts` 6, `decisions` 3 (the choice, the ring, the flag), `moveOn` 2, `longestWait` 10 seconds (the landing and the quiet, which is one continuous picture).

## The sample path for `play.mjs`

"Next" twice; [Rise and let the dust settle]; the ring; the landing; "Next"; the rise for the flag, then the ladder for the flag; [The flag stands here]; "Next" twice. With `--set`: [Set down now]. With `--aside`: [Move aside now]. With `--again`: the practice touchdown with `truth=clear` and [Set down now].

## Names for `?at=`

`start`, `conflict`, `choice`, `rise`, `set`, `aside`, `ring`, `land`, `quiet`, `ladder`, `flag`, `result`, `end`. `?truth=rock` or `clear`, `?aim=A` or `C`, `?practice`.

## Finished when

- `model-check.mjs` reproduces all six cells of the table with their costs (8, 8, 16, 4, 17, 17) and proves that each ends with Petrel level on clear ground and more than nothing in the tank from a start of 20.
- The fuel figure falls by exactly each cost as each thing happens, and the cross after a failed try comes half a second after its evidence.
- The three choices are the same size, stand in a drawn order, and none has the turning outline.
- In the dust, Petrel, its feelers, the two cards, the faces and every word can be made out; the picture is pale and never blank, and nothing in the dust reads as yellow.
- The feeler touching the rock can be seen in a close strip of five pictures: it touches, bends, and Petrel rises without its foot coming down.
- The four quiet seconds are there, with Florence's one sentence and nothing else changing in the band.
- Zara's bootprint is in the picture after she steps down, and the three flag rings are pictured for both landing places with and without a Bouncer in sight.
- All six result sentences are pictured, and none blames.
- `mission.complete` is in the record before the creative exploration opens, and is there even if the child leaves at step 10.
- The play script runs all four paths to the end.

## The three things most likely to go wrong

1. The dust cloud hides the very thing the child needs to see afterwards. When the dust thins, the rock and the clear place must both be in the open between Petrel's legs and the camera, at least 4 per cent of the picture's width each.
2. The landing is hurried. From the click on the ring to "Next" on the ladder is at least twenty-five seconds, and none of it can be skipped by clicking, except with `?speed`.
3. The low camera shows mostly Petrel's underside and no faces. The bubble window is on the side of Petrel that faces the camera, and Zara leans to look down through it.
