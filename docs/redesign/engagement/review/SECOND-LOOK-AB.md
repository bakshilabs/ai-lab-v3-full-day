# Second look at the ten games of reviews A and B

This second look was written on 2 January 2027 by a reviewer who built none of this work. I read the "Review repairs" section of each game's notes, looked at the new contact sheets, and opened about sixty pictures at a larger size. I read code only where a picture needed explaining. I ran no play and changed no code.

Eight of the ten games are ready as far as pictures can show. Festival Frenzy and Impossible Inventions have one small fault each. Pictures cannot show sound, smooth movement or the feel of a pull, so a person must still judge those, and each game still needs its whole play on the built site.

Unless a folder is named, the pictures are in `pictures/engage/` of the game or of the level. "Older" means that the fault was there before this round.

## Start Here: ready

The three cards now show the outline of a photograph on their backs (`SH-7-a.jpg` and `SH-7-calm.jpg`), so the screen no longer looks empty. The yellow card is the one to press. The repair caused no new fault.

The small copy of `SH-7-calm` on the contact sheet is out of date and shows blank cards. The picture itself is right.

## Eco Town: ready

The "Click" sentences are in every picture that I opened, and Food shows its new sentence after the click on the barrel (`ET-7-water-20.jpg`). The teal beads on a new path can be seen (`ET-4-joined-b.jpg`). Land lights by itself in the dark town (`ET-10-alone-land-d.jpg`). The change is modest, but it can be seen.

**The black card pictures in `recap.jpg` of Getting around come from the picture script and not from the game.** While the script moves its clock forward, `go()` in `docs/redesign/concepts/game/engage-lib.mjs` switches off every drawing call, including the one that clears the canvas. The level takes each postcard by copying the canvas just after it has been drawn (`takeNow()` in `levels/getting-around/place.js`). In the script nothing has been drawn at that moment, so the copy is black. In a normal play the cards are right, as `game/pictures/part2-stage-b/1280/2-getting-around/35-recap.jpg` shows, and the repairs did not touch `place.js`. The game needs no change. If a clean picture is wanted, the script should let drawing go on for the second after "Take the postcard" is clicked. The next whole play on the built site will confirm it.

These points may go out as they are:

- The yellow handle of the bell rope is still lost against its yellow panel (`ET-8-rope-a.jpg`).
- The part of a wall that is filled is still hard to tell from the yellow mark (`ET-6-rub-2.jpg`).

## Community Planners: ready

The streamers now start at the two posts, stay in the picture, and are clear of the map button, the faces and the words (`CP-5-b.jpg`). The repair caused no new fault.

## City Streets: ready

The strip in the hand has its yellow card, its dark edge and the right letters (`CS-4-carry-b.jpg`). The streamers stand against the sky on both sides of the board of goals and do not touch it (`CS-2-open-b.jpg` and `CS-2-open-c.jpg`). The sentence about the lever is there, and the band empties when the shuttle stops.

One small point may go out. In `CS-3-notyet-d.jpg` the last word of "Stopped 2 metres past the stop line" lies over the cupboard beside the shuttle's roof. It can still be read. Another 30 pixels to the left would clear it.

## Sky Routes: ready

- **The words "Come lower" are clear** in every picture of the low flight (`SR-2-tree-b.jpg`, `SR-2-lake-b.jpg` and `SR-2-ground-a.jpg` to `SR-2-ground-c.jpg`).
- **Dust still shows at the landing.** The landing ring is made by a different function and is not limited by height. It can be seen in `SR-3-heavy-b.jpg`, and the gentle landing has its bright cream lights as well (`SR-3-gentle-b.jpg`).
- **The dust of the low flight over land is not proved.** The three pictures named `SR-2-ground` show none, because the drone is too high in them. The drops over the lake and a few leaves do show. This may go out, because the landing carries the effect. The builder should take one picture over grass at a height of about 4 units. If no ring shows there either, the effect over land is lost, and the notes should say so.
- **The town lighting outwards from the Depot reads.** The town is dark in `SR-5-breath.jpg`, the tower lights first in `SR-5-a.jpg`, and then the blocks behind it and the buildings at the right follow in `SR-5-c.jpg` and `SR-5-d.jpg`. The orange poles are gone. It is much better than before, although the left side of the picture stays dark.
- "Play again" has no turning outline during the flight (`SR-4-a.jpg`), and it has one when the drone has gone.

One older fault deserves a repair soon, because the lights now carry the end of the day. **The large windows are filled with black specks, like a television without a signal** (`SR-5-c.jpg`, `SR-5-d.jpg`, `SR-4-a.jpg` and `SR-4-b.jpg`). The same specks are in `levels/5-thirty-in-the-sky/pictures/play/20-end.jpg`, which is older, so the repairs did not cause them. The probable cause is in `district/bake.js`: each point of a window works out for itself whether the window is lit, from a number that differs very slightly across the window. The change is to add `k = floor(k * 512.0 + 0.5) / 512.0;` just before the line that begins `float h = fract(sin(dot(k`. Every point of a window should then agree. It may change which windows are lit. One picture should prove it, and a person should look at the windows on a computer with a graphics card, where the specks may be weaker.

## Robot Farm: ready

The carried tomato is large and in front of everything from the crate to the page (`rf1-in-the-hand.jpg`, `rf1-over-the-page.jpg` and `rf1-lands-a.jpg`). It covers the word "Ripe" only while it is over that heading, which is what a thing in the hand does. The old reading and its buttons are gone while the probe goes into the next bed (`rf7-dry-half.jpg` to `rf7-dry-in-d.jpg`). The light over the crates is now plain to see, and Grandad Joe's hand is clear of his face (`rf3-all-right-1.jpg` and `rf3-all-right-2.jpg`). The repairs caused no new fault.

## Wildlife Detective: ready

Florence now asks for the weed, and her band empties when the weed is off (`wd2-pull.jpg` and `wd2-slap-a.jpg`). Ripple is large enough, swims side on with her head up, and has rings of light round her (`wd6-day21.jpg`). There is no small copy of the scene in `wd6-home3-calm.jpg`. The three trout at the riffle can be seen (`wd4-riffle.jpg`).

One point may go out: the lamp still gives almost no light at the Fork (`wd4-fork-moved.jpg`).

## Power City: ready

The clock stays at 23:00 while the places go dark and then shows 23:24, so it only goes forward (`PC-1-a.jpg` to `PC-1-d.jpg`). The handle on the tap has its arrow and its dark edge, and it no longer looks like the balls of light (`PC-3-b.jpg` and `PC-3-d.jpg`). It is clear of the sentence and of the gauge. Only the lanterns that did not match have dashes (`PC-7-result.jpg`).

These points may go out:

- The bead on the line passes behind the dog in `PC-6-b.jpg`.
- In `PC-7-start.jpg` the clock in the street shows 9:38 while the clock in the band shows 9:37. Both should be set from the same value in the same step.
- The discovery card still covers Amara in `PC-7-result.jpg`, which is older.

## Festival Frenzy: not ready, one small fault

The four faults of the first review are gone. The signs and the pole are out of the way while an act is held (`FF-2-lean-gentle.jpg` and `FF-1-near-more.jpg`). No raised arm covers a face (`FF-3-click-4-done-c.jpg` and `FF-3-click-4-done-d.jpg`). The stamp lands on the corner of the notice and covers no word (`FF-4-hold-d.jpg` and `FF-4-hold-e.jpg`).

### To be repaired

1. **The sentence about the switches must not stay through all three presses (`FF-3-click-1-c.jpg`, `FF-3-click-2-b.jpg` and `FF-3-click-2-c.jpg`).** It says that the drones are waiting behind the stage, but the first switch sends them up, and the child can see them in the sky. Florence is then saying something that is not true. "Click Marlo's box three times" is also wrong when one or two presses are left. The change is to empty Florence's band at the first switch, in the line `if (n === 0)` of `throwSwitch()` in `levels/6-finale/level.js`. No new words are needed. The box already shows which switches are done, and its turning outline returns for each switch that is left. The pictures `FF-3-click-1-c.jpg` and `FF-3-click-2-c.jpg` should be taken again.

### Weak, but may go out

- **The nearest lanterns are still too white.** In `FF-3-click-2-c.jpg` and `FF-3-click-5-end.jpg` every second large lantern is a flat white disc, while the ones between are a good warm yellow. They cover no face and no word, so this does not stop a release. In `soften()` in `levels/6-finale/level.js`, changing 0.67 to 0.45 should give the white ones their colour again. It is one value and is best changed together with the repair above.
- Cream sparks from the stamp cross letters on the cream notice for a moment, so that parts of words vanish (`FF-4-hold-d.jpg`). Sparks in the red of the stamp would not do this.
- The words "More like this" touch the act's hair (`FF-2-lean-gentle.jpg`). They would be clear about 20 pixels higher.

## Impossible Inventions: not ready, one small fault

The egg can now be followed through the air, and no card hides it (`3-egg-5.jpg`, `3-egg-8.jpg` and `3-egg-9.jpg`). The rosette is there, the clipboard is gone, the streamers are large and come from both sides, and the discovery card waits (`4-prize-a.jpg` to `4-prize-d.jpg` and `4-after.jpg`).

### To be repaired

1. **The rosette hides the name of the child's invention, and its ribbon is cut by the edge of the picture (`4-prize-b.jpg` and `4-after.jpg`).** `4-light-5.jpg` shows the board with "The Sausage Lift" on it. One moment later, when the invention wins, its name is gone. The cut ribbon looks like a mistake. This must be repaired, because it is the greatest moment of the game and the change is one line. In `levels/5-inventor-showdown/level.js`, in the line that sets the place of `rosetteEl`, use `x + 135` and `y - 25` in place of `x` and `y` for a picture 1280 pixels wide. The rosette then hangs at the right-hand end of the board, the whole name can be read, and both ends of the ribbon are in the picture. The size stays 150 pixels. At other widths the 135 should grow or shrink with the width of the picture. `4-prize-b.jpg` and `4-after.jpg` must be taken again at 1280 by 720 and at 1366 by 768. They should show that the rosette touches neither Nan Dot nor the speech bubble. If it touches the bubble, the bubble should move up by 20 pixels.

### Weak, but may go out

- The title "Crash Test" still lies over the first result card (`2-rain-running.jpg`), which is older. It would be clear if the title went away when the first card arrives.
- The cord still hangs at the edge of the picture (`6-cord-down.jpg`), but its outline is whole.
- The judges' board that the builder found hidden can stay hidden. The prize is clear without it.

## Result

| Game | Result | Left to repair before release |
|---|---|---|
| Start Here | Ready | Nothing |
| Eco Town | Ready | Nothing. The black card pictures come from the script. |
| Community Planners | Ready | Nothing |
| City Streets | Ready | Nothing |
| Sky Routes | Ready | Nothing. The specks in the windows are older and should be repaired soon. |
| Robot Farm | Ready | Nothing |
| Wildlife Detective | Ready | Nothing |
| Power City | Ready | Nothing |
| Festival Frenzy | Not ready | Empty the band at the first switch. |
| Impossible Inventions | Not ready | Move the rosette off the invention's name and keep its ribbon in the picture. |
