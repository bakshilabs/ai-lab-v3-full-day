# Level 2: Close-Approach Predictor

Read `../../BUILDER-RULES.md` and `../../DIRECTION.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. About 8 minutes. Port 9643.

**This level holds the game's signature interaction: the time rail and the band.** It is the first thing built after the shared place, and it is judged against the Mars games before any other level is built (`BUILDER-RULES.md`, section 1).

## What this level is for

The child takes hold of time. Dragging a knob along the rim of the Orbit Table sends everything in the sky forward and back, and the child sees that Beacon's path is a line, because Beacon says where it is, while the path of the small object C4 is a band that widens the further ahead it is drawn. The child pulls the band's two edges apart and finds that the same data allow a pass far away or a pass very near. Then the child aims one look at the path, and the band draws in. The child learns to look before moving anything, twice: once where the look shows that nothing needed moving, and once where it shows that something does.

The record: "Scrub a simplified 3D orbital timeline and watch two tracked paths move. Compare a prediction range, not just a single line, and test how a new observation changes the estimated closest approach." "Predicted paths shift as new data arrives."

## Place, camera, time and light

- **The Orbit Table at deep night, 22:00.** The camera is at the height of a face on the near side of the table and looks across it and a little down, at about 20 degrees, so that the globe is in the middle of the picture and the near rim crosses the bottom.
- **Mateo** stands on the far side, seen from the chest up above the table, his face at least 100 pixels across, lit sea-blue from below and copper from a lamp behind. Beacon and Compass are his. He watches the knob, follows the models with his eyes, breathes out at a clear pass and grips the rim at a near one.
- **The table** shows the globe, the three lanes as faint wire rings, and every model. Beacon is a bright model with its lamp and a solid thin line for its path. C4 is a pale bead with a band.
- **The looking glass** is a round lens 200 pixels across on a jointed steel arm at the right of the rim. It shows the meeting place from straight above at a large scale: Beacon in the middle with its teal safety ring of 5 kilometres, and the other object as a soft bar that lies along the whole of its range.
- **The rim glass** is the dark strip in the rim to the left of the time rail, where figures stand.
- **The camera does not move** while the child holds anything. It makes the dive at each pass.

## The arrangement in the picture of 1280 by 530

- The table's glass is an ellipse from 140 to 1140 across and 150 to 470 down. The globe is at 640 across, 300 down, 150 pixels across.
- Mateo: 470 to 810 across, 20 to 200 down.
- The time rail curves along the near rim from 330 to 950 across at about 490 down. Its yellow knob is 56 pixels across. At each end stands a small still yellow arrow button of 44 pixels that moves the knob by five minutes. The time at the knob stands above it in figures on the rim's own small glass.
- The rim glass: 60 to 310 across, 440 to 520 down.
- The looking glass: 1010 to 1230 across, 190 to 410 down. It is empty and folded back to the right edge until the child first sets a pin.
- The telescope's eye waits on its yellow plate on the rim at 1010 across, 480 down.
- The top strip is clear. The tray holds "Pause" (while time runs by itself), [set the pin], [let the night run], and the story button.

## The numbers, in `lookout/approach-model.js`

- **The rail** runs from 22:00 to 02:00 in notches of five minutes. The knob follows the pointer with a lag of 0.08 seconds and coasts for up to two notches when let go.
- **A band's half-width** at a moment is the minutes since the newest observation of that object, times a factor that falls with each good observation. The model gives the gap at the pass as a nearest and a furthest figure.
- **Where a look can be aimed.** The eye takes hold only on the stretch of a path where the object is above the ridge, which is drawn brighter. A look takes effect at the moment of the path where the eye was placed, so the child reaches it by letting time run or by dragging the knob past it.

**Approach 1: C4 and Beacon.** The true pass is at 00:45 at 14 kilometres.

| What Sweep has | Sweep's best line | The band at the pass | Closest at |
|---|---|---|---|
| Newest observation 21:40 | 20 km | between 1 and 39 km | 00:42 |
| After a look at 22:10 to 22:30 | 13 km | between 11 and 16 km | 00:45 |
| After a look at 23:40 to 00:00, or Sweep's own radar at 23:50 | 14 km | between 13 and 15 km | 00:45 |

**Approach 2: Tin Drum and Compass.** The true pass is at 01:30 at 2 kilometres. Tin Drum tumbles, so the radar's echoes are poor and its newest good observation is old.

| What Sweep has | Sweep's best line | The band at the pass | Closest at |
|---|---|---|---|
| Newest observation 21:10 | 9 km | between half a kilometre and 18 km | 01:26 |
| After a look at 22:40 to 23:00 or 00:20 to 00:40 | 2 km | between 1 and 3 km | 01:30 |
| Sweep's own radar at 01:10 | 2 km | between 1 and 3 km | 01:30 |

- **Lifting a lane.** A working satellite's ring is dragged up one notch. An early lift, at least 30 minutes before the pass, is one notch: the satellite stops its work for 10 minutes and its gas falls from 10 to 9. A late lift, less than 30 minutes before, is two notches made in a hurry: 30 minutes without work and gas from 10 to 6. A lift made before any look or radar has drawn the band in is always one notch, with 20 minutes without work and gas from 10 to 8, because Mateo moves further to be sure.
- **The passes that result.** Approach 1: no lift, 14 kilometres; any lift, 34. Approach 2: no lift, 2 kilometres, inside the ring, and Compass then stops its work for 40 minutes by its own rule; an early lift, 12 kilometres; a late lift, 8.
- **Help for a child who is stuck.** If the pin is set more than 15 minutes from the closest moment three times, the gap figure on the rim glass gains a small arrow that shows whether the gap is closing or opening at the knob.

**Results that must come out** (`model-check.mjs`): every figure in the two tables; the band is never narrower at a later moment than at an earlier one unless an observation lies between them; the true pass lies inside every band; Sweep's best line in approach 2 is outside the ring while the true pass is inside it; nothing ever comes nearer than 2 kilometres.

## Step by step

1. **The pages `told-1` to `told-4`.** `told-1`: Mateo, in a bubble, says that the table shows where everything is now and can show where it will be (W-P1). `told-2`: the page to try, with "Show me": drag the knob along the rail and watch the sky move (W-P2). `told-3`: Florence states the two shapes: Beacon's path is a line because Beacon reports its own place, and C4's is a band because it is worked out from sightings, and she teaches the word "range" (W-P3). `told-4`: Mateo says that C4 will come by Beacon tonight and asks how near (W-P4). The last page's button is [take the knob] (W-P5).
2. **`scrub`.** The child drags time freely. Every model moves, tails follow, the globe's night turns, the band breathes. The rim glass shows the gap between Beacon and C4 at the knob's moment as two figures, the nearest and the furthest it could be, with the words for kilometres (W-P6). Sweep's own screen, seen small at the left edge of the table, shows only its best line as one figure.
3. **`band`.** A click on the band at any moment after 23:00 opens its range on the rim glass: how wide the band is at the knob, and how long before the knob's moment the newest observation was made, as a time in figures (W-P7). This makes `predict.range`. The two edges of the band gain yellow handles at their far ends.
4. **`edges`.** Pulling a handle, or clicking it, sends a ghost of C4 along that edge to the pass, and the looking glass unfolds to show where that ghost passes Beacon. When both edges have been run, both ghosts stay in the looking glass, one far outside the ring and one inside it. This makes `predict.edges`.
5. **`pin`.** The child puts the knob where the gap looks smallest and presses [set the pin] (W-P8). A pin with the child's flag stands on the rail. If it is within 5 minutes of Sweep's closest moment, the looking glass shows the bar across the ring at that moment. If not, Florence states which way the gap is still changing at the pin (W-P9), and the child sets it again.
6. **`decide`, held.** Mateo says that he can lift Beacon out of the way now, or leave it, and that Beacon sends Tern Island a picture every hour (W-P10). Florence states the range once more, and that the telescope can see C4 where its path is bright (W-P11). "Next". Then three things can be done and none has the outline: drag the eye onto the bright stretch of C4's path; drag Beacon's ring up a notch; or press [let the night run] (W-P12).
7. **`look`.** The eye takes hold on the bright stretch. The child drags the knob to that moment, or presses [let the night run]; when time reaches it, the dome's beam swings in the window, a point of light lands on the path, and the band pinches. The old band stays for three seconds as a pale ghost. The old pin turns pale. The child sets the pin again, which makes `predict.update`, and step 6's three things are offered once more, with the eye now spent.
8. **`run`.** With [let the night run], or after a lift, time runs by itself to five minutes before the pass, a quarter of a second for each five minutes, with "Pause". If nothing was looked at, Sweep's own radar pinches the band on the way, at the time in the table, and the run holds there once for Mateo's sentence (W-P13).
9. **`pass`.** The dive: the camera sinks through the glass to the meeting place. The two objects pass each other in six seconds, slowed, with the gap ruler drawn between them and its figure counting down to the nearest moment and up again. The safety ring glows teal or red-orange. The camera rises back to the table.
10. **`result-1`.** Three lines stand on the rim glass, each a short name of a check with its count and then its mark (W-P14 to W-P16): the nearest pass in kilometres against the ring; Beacon's minutes without work and pictures missed; and how long before the pass the team knew the gap to within 5 kilometres. Florence's sentence is chosen from the record (W-P17, four cases). [the next one] (W-P18) has the outline.
11. **`second`, held.** Mateo says that Tin Drum will pass Compass at half past one, and points at Sweep's screen, which shows a best line of 9 kilometres (W-P19). Florence states that the newest good observation of Tin Drum is from 21:10 (W-P20). "Next". The child plays steps 2 to 9 again with no pages. If the band has not been drawn in by 01:10, Sweep's radar does it, the run holds, Mateo says that there are 20 minutes (W-P21), and the lift and [let the night run] are offered once more.
12. **`result`.** Both approaches stand side by side on the rim glass with their three lines each. Florence's sentence is chosen from the record (W-P22, four cases). The tray shows [predict again] (W-P23), still, and the story button with the outline.
13. **`again`.** [predict again] offers approach 1 or approach 2, with the first results pinned small. From the third play the true passes are 3 and 12 kilometres, the other way round, so that the answer cannot be remembered.

## Which press is the next one

"Next" on pages and at held places. During `scrub`, `band` and `edges`, nothing, until the child has moved the knob past 00:00, when [set the pin] gains the outline. At `decide`, nothing. After a pinch, [set the pin]. At the results, the way on.

## Discoveries (each once only)

- `predict.range`: step 3, at the click on the band with the knob later than 23:00. `at` is the band under the pointer. What stays: the width and the observation's age on the rim glass.
- `predict.edges`: step 4, when the second edge's ghost reaches the pass. `at` is the looking glass. What stays: both ghosts in the glass.
- `predict.update`: step 7, when the pin is set again after a pinch that followed a look the child aimed. `at` is the new pin. What stays: the pale old pin beside the new one, and the two bands pinned under the Sky Board.

## What each choice changes

The child's two bands, before and after, are pinned on the strip under the Sky Board. Beacon's and Compass's gas, as left here, is what they have in levels 5 and 6. The hand-over board gains two cards (W-H3 and W-H4).

## The record

`predict: { first, shown, pins }`, where `first` and `shown` are `{ a1: { looked, lookAt, lifted, liftAt, pass, paused, knew }, a2: { the same } }`. Ready-made: approach 1 looked at 22:20, not lifted, pass at 14, no pause, known 145 minutes before; approach 2 not looked, lifted late at 01:12, pass at 8, 30 minutes paused, known 20 minutes before.

## Raising the level here

- **Visual.** The table is the brightest thing in a dark warm room. The globe is lit from within, its light ripples on the ceiling and on Mateo's face, the glass reflects the lamps, and the near rim's timber is soft in the foreground. The lanes are fine wires that catch the light. The band is the most beautiful thing in the game: a ribbon of rose light with a fine grain flowing forward along it, hanging in the glass. In the dive the same band hangs in real space over the real Earth, with the Sun on the satellites.
- **Interactive.** The knob has weight and coasts. Everything answers continuously while it moves: the models and their tails, the day and night on the globe, the band's breathing, the gap's two figures, the table's hum. The band's handles send a ghost that the child can pull back and forth along the edge. The eye slides off a dark stretch and takes hold on a bright one. A lane resists and gives in clicks.
- **Effects.** Tails; the band and the pinch with its pale ghost; the beam from the dome; the two ghosts in the looking glass; the pin with the child's flag; the dive; the gap ruler; the ring's glow; a paused satellite's lamp dimming and its picture to the island marked as late on the telephone's small screen.
- **Experience.** The moment to tell a friend about is the first dive: leaning over the table, sinking through the glass, and being in orbit with the band hanging ahead and the object coming along it. The second is quieter and belongs to the lesson: Sweep's single line said 9 kilometres, and the look said 2.
- **Sound and music.** Night-watch music, down to its pad while the knob is held and silent for the dive. The table's singing hum that slides with the knob, the notch clicks, the band's breath opening, the inward rush and bell of the pinch, the wooden knock of the pin, the ratchet of the lane, the gap in the background when a satellite stops its work and its return, and in the dive the closed-down sound of orbit with one low tone that rises as the gap closes and falls as it opens. Each of these has its picture: the figures count, the lamp dims, the ruler shows the gap.

## The counts expected

`moveOn` 6, `decisions` at least 6, `nexts` 7, `firstAction` within 30 seconds of the last page, `longestWait` 10 seconds (a run).

## The sample path for `play.mjs`

The pages with "Show me"; a scrub to 01:00 and back; a click on the band at 00:30; both edges; a pin at 00:40; the eye on the bright stretch at 22:20; the pinch; the pin at 00:45; [let the night run]; the pass; the next one; a scrub; a pin; [let the night run]; the hold at 01:10; a late lift; the pass; the result; the story button. A second path, `--careless`, lifts Beacon at once, then lets the second night run to the end without a lift.

## Names for `?at=`

`told-1` to `told-4`, `scrub`, `scrub-late`, `band`, `edges`, `edges-both`, `pin`, `pin-off`, `decide`, `look`, `pinch`, `repin`, `lift`, `run`, `pass`, `pass-near`, `result-1`, `second`, `hold-0110`, `result`, `again`.

## Finished when (each with a picture at both sizes)

1. The band reads as a band and not as a thick line: at 22:30 and at 00:30 its widths differ by at least four times on the screen.
2. Beacon's line and C4's band can be told apart in a still picture.
3. Mateo's face is at its size and nothing covers it; the looking glass covers neither Mateo nor the globe.
4. The pinch is shown in three pictures: before, with the pale ghost, and settled.
5. The two ghosts in the looking glass stand on either side of the ring's edge.
6. In the dive the gap ruler and its figure can be read, and the ring is drawn at its true size.
7. The figures stand on the rim glass in dark-glass style, and no white figure is drawn across the table.
8. The knob can be dragged, the rail can be clicked, and the arrows step it, all with the real mouse (`mouse.mjs`), and the camera never moves while the knob is held.
9. The model's results come out.

## The three things most likely to go wrong

1. Nearness in a three-dimensional table is hard to read from the side. The looking glass and the gap's figures carry it. If, in the first test picture, a child could not tell from the table alone that the two paths cross, the lanes are tilted by up to 10 degrees towards the camera, and the builder says so.
2. On the cloud machine the picture is drawn once or twice a second. The knob, the models and the band move by the model's clock, and a play script waits for states, not for pictures.
3. The dive is two scales of one scene. If the builder cannot make one scene serve both, the dive is a cross-fade between two scenes with the same Earth, the same band and the same camera path, and the builder says so before level 3 is started.

## Words this level needs

W-P1 to W-P23, and the hand-over cards W-H3 and W-H4, as listed in `../../WORDS-NEEDED.md`.
