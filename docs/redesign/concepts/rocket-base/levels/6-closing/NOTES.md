# The closing (level 6): notes

## The proud test, round 1 (16 December 2026)

**Is it long enough?** Yes, for a closing. The sample path takes about eight to ten minutes for a child who reads everything: the radio call, the clipboard, both pages of the Mission Debrief with cards that open large, three questions with their evidence moving, the fact card, three real jobs, the second call from Kestrel and the rise to the world and to Mars.

**Does it need more activities or scenes?** No. The brief sets every step, and the level has them all. The one place that feels thin is the rise in step 8, because the world of twelve games is drawn too pale (see below).

**Am I proud of it?** Mostly yes. The terrace at sunrise with the empty scorched pad, the white trail and the whole crew, the round window into the capsule, the clipboard with its clamp and stamp, and the questions whose evidence moves when Florence shows the answer she meant all work well in the pictures. I am not proud of the world view in step 8 yet, and two small changes to it were refused before they could be made.

**Am I impressed by the experience?** Yes, by the debrief and the questions; less so by the end of step 8, for the reasons below.

## What is still wrong

1. **The world of twelve games in step 8 is very pale.** The haze of the map's look is too thick at this height. A change that thins it was refused (HANDOVER.md, "The closing (level 6)") and was not made.
2. **Florence's band keeps "That is Kestrel, calling again from space." during the rise, the world and space.** A change that empties it was refused at the same time and was not made.
3. **The call from Kestrel now waits for the title to go,** but this change has not been seen in a picture, because the play after it was refused.
4. **The fail-safe path, the path with two questions and the second visit have not been played.** The commands are in HANDOVER.md.
5. **Flop and Flump sit at about 263 pixels tall,** below the brief's "at least 300" for each person.
6. **The radio is small,** and stands on the far rail between Priya and Wen; it was made larger (2.4 times) after the last picture of the terrace and has not been seen at that size.
7. **The edge of the world's sea is a straight line** at the right of the world view.
8. **The world map's "finished" state for Rocket Base** depends on the joined game, which does not yet exist for Rocket Base.

## Pictures

- Every step alone, 1280 by 720: `pictures/play-ats-1280x720-20261216-041749/sheet.jpg`
- Every step alone, 1366 by 768: `pictures/play-ats-1366x768-20261216-042256/sheet.jpg`
- The sample path whole, 1280 by 720: `pictures/play-sample-1280x720-20261216-041938/sheet.jpg`
- The poor record's path, 1280 by 720: `pictures/play-poor-1280x720-20261216-042407/sheet.jpg`

## Round 3 of the proud test (17 December 2026)

The closing now draws its own steep white trail from the pad beside the tower (`uptrail` 220, 900, 40, 1.6, the default) and hides the base's leaning trail, which from the terrace looked like an arch coming down; `?uptrail=0` brings the arch back for checking. The look upward ends at a turn of -26 degrees, a tilt of 50 degrees and a lift of 3.5 (`upv`). `play.mjs` now takes the picture "rising" 1.5 seconds after "mars", so that it shows the look upward and not the fade. Pictures: `pictures/look-20261217-090925/r3b-upq-05.jpg`, `pictures/look-20261217-090957/r3b-upq-1.jpg`, and the sample path `pictures/play-sample-1280x720-20261217-095707/sheet.jpg`.
