# Level 3: Robot Inspection Mission

Read `../../BUILDER-RULES.md` and `../../DIRECTION.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. About 7 minutes. Port 9644.

## What this level is for

Nobody can decide what to do with an old satellite from a dot. Somebody has to go and look, and going near a tumbling thing is the risky part. The child sends Pip, the inspection craft, to Moth. The child chooses how Pip comes in, how far away it stays, and then does the one skilful thing: turning Pip's pace until it goes round Moth exactly as fast as Moth turns, so that Moth seems to stand still and the camera can take a clear photograph. Rushing gives smeared pictures. Going too close brings Moth's bent wing sweeping past, and Pip backs away by itself. The five photographs the child brings home are the report of the next level.

The record: "Direct a cartoon inspection craft to approach a fictional inactive satellite, match its slow movement and capture clear images of its condition. Choose from prebuilt approach patterns and a simple stabilisation aid." "Rushing the approach makes the image less useful and can create a simulated near miss."

## Place, camera, time and light

- **In orbit, over the day side of the Earth, in white sunlight.** The level begins at Pip's cradle in the room for one page, and then makes the dive.
- **The far view**, for choosing: the camera is 200 metres from Moth. Moth is 160 pixels across in the middle of the picture, turning once every 40 seconds, its bent wing plain to see. Pip waits in the near foreground at the lower left, 130 pixels across, seen from behind.
- **The near view**, for the work: the camera rides 3 metres behind and a little above Pip, so Pip is always in the lower middle of the picture, 130 pixels across, and Moth is ahead of it. At 50 metres Moth is 300 pixels across. The Earth fills the lower half behind them and the stars the upper half, and both swing slowly past as Pip goes round, while Pip and everything the child controls stay where they are on the screen.
- **Ingrid** is on the radio, in a round window at the lower left that shows her at her bench in the room, lamp-lit, her face at least 90 pixels across. She watches, flinches at a near pass and holds up each photograph as it arrives.
- **Pip** wears the band of the child's colour. Its eye is seen from behind as a rim of light when it widens.

## The arrangement in the picture of 1280 by 530

- Moth, near view: within 480 to 900 across and 60 to 340 down. The camera frame, four white corner brackets, is 360 by 240 pixels round its middle, with a yellow shutter plate of 72 pixels at the frame's lower right corner.
- Pip: 500 to 700 across, 320 to 440 down. The pace arc is a half ring over Pip, 110 pixels in radius, with one yellow bead of 56 pixels on it and a small still yellow arrow plate of 44 pixels at each end.
- The film strip: five empty frames of 120 by 72 pixels in a row on a strip of dark glass, from 320 to 980 across and 450 to 525 down. Each frame has a small drawing of the part it is for.
- The plan glass: a round dark glass at the right, 1040 to 1240 across and 110 to 310 down. It shows Moth from above as a small shape, the circle its bent wing sweeps at 25 metres, the dashed keep-out ring at 30 metres, Pip's loop and Pip as a dot. Under it, from 320 to 420 down, stand the three figures: Pip's distance in metres, its gas out of 20 as a gauge, and a stopwatch.
- Ingrid's window: 20 to 210 across, 320 to 510 down.
- The top strip is clear. The tray holds "Pause", the still button [steady hold], [bring Pip back] and the story button.

## The numbers, in `lookout/inspect-model.js`

- **Moth** turns once every 40 seconds about its long axis. Its bent wing's tip reaches 25 metres from its middle. The keep-out ring is 30 metres.
- **Five parts must be photographed**: (1) the bent wing's hinge, (2) the cracked panel, (3) the tank's gauge and valve, (4) the camera window, (5) the grip ring on the back end. Parts 1 to 4 lie round the body, a quarter turn apart. Part 5 is on the end.
- **Three patterns**, drawn in the far view as three loops of light, each with a yellow bead:
  - [straight past]: one straight pass in 10 seconds. Pip cannot match Moth's turning on a straight line. It passes parts 1, 2 and 3.
  - [round the middle]: a circle in the plane of Moth's turning. It can reach parts 1 to 4 and never part 5.
  - [over the end]: a loop over Moth's back end. It can reach parts 3 and 5.
- **Three distances**, set by sliding Pip's bead along a rail that points at Moth, with a notch at each: 80, 50 and 20 metres. The rail crosses the dashed keep-out ring between the second and third notch, and the bead resists there: it must be pulled 30 pixels further than the notch before it gives.
- **Pace.** On a loop, Pip's pace runs from 0 to 2 turns of the loop for each turn of Moth, in steps of 0.05. At 1.00 Pip stays over one part. At any other pace Moth slides past the frame, faster the further the pace is from 1. The child travels from part to part by setting the pace a little off, and stops over a part by matching it.
- **Steady.** After any change of pace Pip needs 3 seconds to settle; three small brackets round the frame shake and come to rest. With [steady hold] on, Pip settles in 1 second and the match is a little more forgiving, but Pip travels between parts at half the speed.
- **A photograph is clear** when the pace is within 0.10 of 1.00 (0.15 with [steady hold]), Pip is settled, and the part is inside the frame. At 80 metres parts 2 and 3 are too small to be clear; parts 1, 4 and 5 can be. At 50 metres every part can be. A photograph that is not clear is kept, smeared in the direction of the slide, and can be taken again.
- **The near pass.** At 20 metres the wing's tip passes within 5 metres of Pip within 40 seconds of arriving, whatever the pace. Pip's own rule then acts: it backs away to 80 metres, shows the octagon, and stays there until the child sends it in again. A photograph taken at 20 metres before that is large and counts as clear if the pace is matched.
- **Gas.** Pip has 20 puffs. Flying in costs 3. Each change of pace costs 1 for every 0.25. Backing away costs 5. At 0 Pip goes home to fill up, which takes 20 seconds on the stopwatch, and comes back with 20.
- **Help for a child who is stuck.** After three photographs in a row that are not clear, the drawn pointer turns the pace bead to the match once, and a thin tick is drawn on the arc at 1.00.

**Results that must come out** (`model-check.mjs`): [round the middle] at 50 metres gives four clear photographs for 9 puffs or fewer; adding [over the end] at 50 metres gives the fifth for 5 more; [straight past] gives no clear photograph of parts 2 and 3 at any distance; at 80 metres parts 2 and 3 are never clear; at 20 metres Pip always backs away within 40 seconds; nothing ever comes nearer to Pip than 5 metres.

## Step by step

1. **The pages `told-1` to `told-4`.** `told-1`, in the room at Pip's cradle: Ingrid says that Pip is up there already and that Moth has not answered a call for four years (W-I1). The dive follows. `told-2`, in the far view: Florence states that Moth turns once every 40 seconds and that nothing has been near it since it went quiet (W-I2). `told-3`: the page to try, with "Show me": click a loop, slide Pip's bead to a distance (W-I3). `told-4`: a click on Moth or on the dashed ring shows what is known about it (W-I4). The last page's button is [plan the approach] (W-I5).
2. **`looked` (in the far view, at any time).** A click on Moth opens, on the plan glass, its turning time and the reach of its bent wing, with the wing's circle drawn. A click on the dashed ring gives its 30 metres and one sentence of why it is there (W-I6). The second of the two makes `inspect.look`.
3. **`choose`.** The child clicks a loop's bead and slides the distance bead. Neither has the outline. The plan glass draws the chosen loop and distance at once. [send Pip in] (W-I7) stands in the tray, still.
4. **`in`.** Pip flies in for 5 seconds with long breaths of its jets, and the camera settles behind it. On [straight past] the pass simply runs: the child can only press the shutter as parts go by.
5. **`pace`, the page to try, the first time on a loop, with "Show me".** Turn the bead on the arc until Moth stands still in the frame (W-I8). As the pace nears the match, Moth slides more slowly, two tones come into tune, and at the match Pip's eye widens.
6. **`shoot`.** The shutter plate, or a click inside the frame, takes a photograph: a white flash, and the picture flies to its frame in the strip and develops there, clear or smeared. Ingrid holds it up. Florence states what the photograph shows, or that the part is not clear in the picture (W-I9, a pattern for each part and each case). The child sets the pace a little off to travel to the next part and matches again.
7. **`near`, held, if Pip backs away.** Rings of red-orange open from the wing's tip, Pip's long breath carries it back, the octagon shows. Florence states that the wing's tip came within 5 metres and that Pip moved away by its own rule (W-I10). Ingrid breathes out (W-I11). "Next". The child sends Pip in again from the far view.
8. **`back`.** [bring Pip back] returns to the far view at any time, to choose another loop or distance. The photographs stay in the strip. Photographs from a second approach that differs in pattern, distance or steadying make `inspect.alt`. A clear photograph of a part that was smeared or missing, after a changed approach, makes `inspect.revise` (the exact rule is below).
9. **`home`.** With five photographs in the strip, clear or not, the story button [take them home] (W-I12) shows, still; it gains the outline when all five are clear. The child may go home with fewer than five clear.
10. **`result`.** The camera rises back into the room. The five photographs hang in a row over Ingrid's bench. Three lines stand on a sheet on her bench (W-I13 to W-I15): clear photographs out of five; the nearest Pip came, in metres, against the 30 of the ring; and Pip's gas at the end. Florence's sentence is chosen from the record (W-I16, four cases). The tray shows [inspect again] (W-I17), still, and the story button with the outline.
11. **`again`.** [inspect again] keeps the first strip pinned small above the new one. A second play uses Moth; from the third, Moth turns once every 30 seconds.

## Which press is the next one

"Next" on pages and at held places. At `choose`, nothing until a loop and a distance are set, then [send Pip in]. While Pip works, nothing. At `home`, [take them home] only when five are clear.

## Discoveries (each once only)

- `inspect.look`: step 2, at the second of the two clicks, before the first [send Pip in]. `at` is the thing clicked. What stays: the wing's circle and the ring's figure on the plan glass.
- `inspect.alt`: when the first photograph of a second approach that differs from the first in pattern, distance or steadying lands in the strip. `at` is that frame. What stays: a small mark of the pattern on each frame.
- `inspect.revise`: when, after a smeared photograph or after Pip has backed away, the child has changed the pattern, the distance, the steadying or the pace, and a clear photograph lands of a part that was not clear before, with no backing away since the change. `at` is that frame.

## What each choice changes

The five photographs hang over Ingrid's bench for the rest of the game, clear or smeared. They are the report of level 4: a part without a clear photograph is a blank line there until Pip is sent for it. The hand-over board gains one card (W-H5).

## The record

`inspect: { first, shown, photos, approaches }`, where `first` and `shown` are `{ clear, nearest, backedAway, gas, seconds }` and `photos` is five entries of `{ clear, pattern, distance }`. Ready-made: four clear, the tank's gauge smeared, nearest 50 metres, never backed away, 6 puffs left.

## Raising the level here

- **Visual.** This is the game's one long stay in the real sky. Hard white sunlight, deep-blue shadows, the Earth's cloud and sea sliding past below with a thin bright rim of air, stars above. Moth is a made thing with a history: quilted silver blanket torn at one corner, panel lines, a faded mission patch, the bent wing throwing a moving shadow across its own body, paint lifting from the cracked panel and drifting off as flecks that glitter. Pip's white body mirrors the Earth's blue. As the level ends, the Sun sets behind the Earth's rim and Moth goes dark against the city lights.
- **Interactive.** The pace bead is the main action and it is felt the whole time: Moth's slide slows as the bead nears the match, the brackets steady, the tones come into tune. The distance bead resists at the keep-out ring. Travelling from part to part is done with the same bead, by letting Moth slide and catching it again.
- **Effects.** Pip's jets as puffs of ice crystals that drift and sparkle; the three steadying brackets; the shutter's flash and the photograph developing in the strip, smeared along the true direction of the slide; the wing's sweep drawn for a moment as an arc of light when it passes; the near pass with its rings and Pip's retreat; flecks leaving the cracked panel each time it turns into the Sun.
- **Experience.** The moment to tell a friend about is the match: the whole sky is swinging past, the child turns the bead, and Moth stops, hangs still, and the bent wing and the cracked panel fill the frame. The camera's one purposeful move is the dive at the start and the rise at the end.
- **Sound and music.** The orbit music: no beat, a slow pad and far bells. Everything is heard through Pip's radio, narrow and close: the jets' breaths, longer for longer moves; the three slowing ticks of steadying; the two beating tones of the pace, in tune at the match; the shutter and wind-on; the paper slide and small bell of a clear photograph or the soft smudge of a smeared one; the quick rising ticks and three falling notes of a near pass; Ingrid's voice sounds of two notes. The match is also shown by Moth standing still and by Pip's eye, so the level can be played in a noisy room.

## The counts expected

`moveOn` 5, `decisions` at least 6, `nexts` 6, `firstAction` within 30 seconds of the last page, `longestWait` 6 seconds.

## The sample path for `play.mjs`

The pages with "Show me"; clicks on Moth and on the ring; [straight past] at 50 metres with two smeared photographs; [bring Pip back]; [round the middle] at 50 metres; the pace matched; four clear photographs; [bring Pip back]; [over the end] at 50 metres; the fifth; [take them home]; the story button. A second path, `--careless`, goes in at 20 metres twice and goes home with what it has.

## Names for `?at=`

`told-1` to `told-4`, `far`, `looked`, `choose`, `in`, `pace`, `pace-off`, `pace-match`, `shoot`, `clear`, `smeared`, `near`, `back`, `end-loop`, `home`, `result`, `again`.

## Finished when (each with a picture at both sizes)

1. Moth at 50 metres is at least 280 pixels across and its five parts can each be told from the others.
2. Pip is at its size, wears the child's colour, and is never covered by the pace arc's bead.
3. A matched pace and an unmatched one can be told apart in two still pictures taken half a second apart: Moth has moved in one pair and not in the other.
4. A clear and a smeared photograph of the same part can be told apart in the strip at a glance.
5. The near pass is shown in three pictures: the wing coming, the rings, Pip at 80 metres with the octagon. Nothing touches in any of them.
6. The plan glass, the strip and Ingrid's window cover neither Moth nor Pip.
7. The loops' beads in the far view are at least 80 pixels apart and none has the turning outline.
8. `mouse.mjs` matches the pace with the real mouse, by dragging the bead and by the arrow plates, and takes one clear photograph.
9. The model's results come out.

## The three things most likely to go wrong

1. Matching may be too hard with a laptop's touchpad. The 0.10 and the steps of 0.05 are a first setting; the builder tests with the real mouse and tunes them, and says so.
2. The background swings while the controls stay still. If that is unpleasant in the first test, the swing of the Earth and stars is slowed to half its true rate, and Moth's own slide is left as it is.
3. A smeared photograph is made from the picture on the screen. If the cloud machine cannot blur a live picture, the builder renders each part once, clear, and smears that still.

## Words this level needs

W-I1 to W-I17, and the hand-over card W-H5, as listed in `../../WORDS-NEEDED.md`.
