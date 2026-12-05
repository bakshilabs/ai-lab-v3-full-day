# Questions for the director: Sky Rules (level 3)

The brief was silent on the points below, so I chose the smallest thing that works and wrote it down here. None of them changes the story, the steps, the words or the rules. Each one can be undone if the director decides otherwise.

## Choices made where the brief was silent

1. **Where the "Send" button sits.** The brief does not place it. It sits at the end of the row of the three rule cards, in the band, so that the cards and the button can be read as one line.
2. **Where the signs sit.** The brief asks that no sign covers an area cell or a face. The school, lake and aeroplane signs were placed by hand, and the herons' speech was moved to the left of the lake so that it does not cover the school sign. The pilot's speech sits to the right of the pilot. The "closed" sign was moved up, away from the title, at the result step.
3. **The slider counts as one decision per drag.** Each drag of the gap slider, or each change of the heights, counts as one decision, however far it moves.
4. **Closed squares use the locked-square sentence.** When the child presses one of the four closed squares, the level shows the brief's sentence for a locked square. The brief gives no separate sentence for closed squares.
5. **How the longest wait is measured.** `longestWait` is the longest wave, measured in real seconds at normal speed from the press of "Send" (or the next-wave button) to the moment the wave ends.
6. **The counts differ from the brief's sample numbers.** The brief says the sample path gives `moveOn` 2 and `decisions` 14. My play script gives `moveOn` 1 and `decisions` 16. `moveOn` is 1 because the script ends on the last screen without pressing the last button. `decisions` is 16 because the script's path through the three tests uses two more changes of the rule cards than the brief's count of the sample path. Both are well within the limits.

## Choices made while carrying out the owner's later instructions

7. **Two cameras.** The brief gives one camera. Following the coordinator's lesson that the town must fill the picture wherever the child watches or judges, the level uses the brief's far view while the child paints (so that every square can be reached), and moves to a closer view of the same side of the town while the flights fly and while the result is shown. The camera moves smoothly over about two seconds each way.
8. **A compact result card.** The result is a card about a third of the window high at the bottom of the screen. The rows and the buttons sit side by side, so the town keeps most of the picture.
9. **No sparks when the glass rises.** Part B suggests sparks for several moments. I left them out of the rising glass of the areas, because sparks there covered the squares the child had just painted. Sparks still appear when a square is painted and at close calls.
10. **Freeze hooks for checking.** `window.sky.freezeOn` and `window.sky.unfreeze` exist only so that the play script can stop an effect at its brightest for a picture. A child never uses them.

11a. **The size of the craft.** The coordinator asked that craft be large enough to see clearly. The brief draws drones and taxis at size 2.5, and the gap of "1 drone long" is 2 units, so larger craft would make that gap look shorter than one drone. I kept size 2.5 and moved the camera closer while the flights fly instead. If the director wants larger craft, the three gaps would need to grow with them.

11b. **Waves with a gap of 20 can take longer than 12 seconds. This needs the director.** The brief says that no wave may take longer than 12 seconds, and that if one does, only the flying speed may be raised. At the speed of 28, the second check run (`--vary`) found a wave of 12.04 seconds with a gap of 5 and one height, so I raised the speed to 29, which is the smallest raise that brings every wave with a gap of 1 or 5 under 12 seconds. The model check still says yes to every number under "What to expect". With a gap of 20, however, the brief's waits are fixed in seconds (3 seconds at every meeting, and 2 more seconds on the ground for a flight that leaves from the same place). With one height, the first wave then takes between 13.5 and 14.2 seconds, and even a speed of 60 only brings it to 12.05 seconds. I swept five sets of painted squares with every gap and height: at the speed of 29, six of the thirty sets give a wave over 12 seconds, and all six have a gap of 20 (five with one height, and one with two heights and a wall of no-fly squares, at 12.10 seconds). The sample path's longest wave is 11.76 seconds. I did not change any rule. The director could shorten the waits for a gap of 20, accept these longer waves as part of the lesson that very strict rules bring waiting, or raise the speed a great deal.

## Part B items that could not be built

11. **Lights on the pads, rotors slowing, flags lifting, the ambient sound of the town and the ground traffic.** The shared district gives no way to drive these, and I may not edit `district/`. They are left out until the district offers them.
12. **The colour of the light wave.** The wave of light at the end is a warm orange. It is close to the yellow kept for clickable things. If the director prefers, it can be made white or sky blue.

## For the director to consider (not done)

13. Several "!" pins gather around the lake and the school at the result step of the first test. They are all real events and each can be clicked, but together they look busy. Grouping pins that sit on the same square would need a decision about how a group is shown.
