# Step 4: Make Way!

Read `DIRECTION.md` and `SHARED-DISTRICT-BRIEF.md` first. Build in this folder. Your port is 8825. You make no design decisions.

## The goal

An emergency drone must carry medicine across a sky with 24 other craft in it. The child decides how wide a path the others must clear for it, and helps by hand when one sky taxi does not hear the rule. The child finds that clearing too little holds up the medicine, that clearing everything holds up the whole town, and that a rule does in a moment what the child's hand can only do for one or two.

It takes about 7 minutes. It reads `colour`, `pads` and `rules`, and writes `way`. The town is built with `hour: 17, minute: 30`, the child's pads, people on, and the dusk look.

## The camera

**The sky screen.** The whole level after its first picture is seen straight down, with north at the top: eye (−3, 330, −2.9), looking at (−3, 0, −3), field of view 26. This is the control room's big screen, and it should feel like one: lay a dark blue wash over the ground (`#14213d` at 0.35) so that lights stand out; draw thin pale rings round the Sky Tower every 30 units and a thin line to the north; every craft is drawn at size 2.5 with its lights glowing and leaves a fading trail 12 units long in the fleet's colour. Windows and street lamps are lit. The child's no-fly zones show as faint red glass (`noFly` with `faint`).

The camera does not move during a run.

## The sky at 17:30

**The emergency flight** goes from `hospitalPad` to `stops.oldTown` in a straight line at height 22. The line is 99.7 units long and passes through no closed cell and no area. It is drawn on the screen as a white dashed line with a small red cross at its start and a small house at its end. The emergency drone flies at 6 units a second, so with nothing in its way it takes 16.6 seconds. Nothing may fly close to it at any height, because its box of medicine must not be shaken.

Call a place on the line by how far along it is, from 0 at the hospital to 1 at Old Town. The side of the line is given by the direction (0.361, −0.933), which points to its north side.

**The 24 other craft** fly at 3 units a second, to and fro for ever, at the heights of the child's rules (one height: 22; two heights: 18 one way and 26 the other).

- **Five crossers** fly straight across the line, each to and fro between the points 26 units to the north side and 26 units to the south side of one place on the line. Crossers 1 to 5 cross at 0.15, 0.3, 0.5, 0.7 and 0.85 of the way along. Crossers 1 and 4 are delivery drones; crossers 2, 3 and 5 are sky taxis. Crosser 3 is "Taxi 7". Each starts at such a place on its line that, with nothing waiting, it would be exactly on the emergency line at the moment the emergency drone would reach that place. Crossers 1, 3 and 5 come from the north side and crossers 2 and 4 from the south side.
- **Two neighbours** fly along beside the line, 10 units to its side, to and fro between 0.2 and 0.8 of the way along: a delivery drone on the north side that starts at 0.6, and a sky taxi on the south side that starts at 0.4.
- **Seventeen others** fly to and fro between pairs of these points, by the way `findWay` gives with the child's painted cells closed. North of the line: A, the launch point (39, −9); B (36, −45); D (−12, −48); E (−57, −33); F (6, −36); G (−36, −48); H (60, −18); I (66, −3). South of the line: J (−60, 27); K (−54, 36); L (−30, 36); M (−6, 42); N (10, 48). The pairs are A–B, A–D, A–H, A–I, B–H, B–F, D–F, D–G, E–G, E–D, F–H, G–F, B–D, J–L, K–M, L–N and J–M. Sky taxis fly A–B, B–H, E–D, J–M and L–N, and delivery drones fly the rest. The craft on the k-th pair starts 0.37 × k of the way along it, taking only the part after the decimal point. Each stops 2 seconds at each end. None of the seventeen comes within 20 units of the emergency line; if a way would, fly that pair in a straight line instead.

## The path and what the autopilot does with it

The child sets one thing: the width of the path that the others must clear. There are four widths.

| Name on the screen | The path reaches this far to each side of the line |
|---|---|
| "No path" | nothing is cleared |
| "Narrow path" | 4 units |
| "Wide path" | 15 units |
| "The whole sky" | everything |

**The band on the screen.** The path is drawn on the ground as a band of pale blue light (`#9fd8ee` at 0.35) along the line, with a bright edge on each side. In the middle of each edge is a round yellow handle, 9 units across. The child drags either handle away from the line or towards it, and the band widens or narrows on both sides at once and snaps to the four widths: at "No path" the band is only the dashed line, and at "The whole sky" the pale blue light covers the whole plot. Four yellow marks in the band of the page, with the four names, do the same by a click. A sign on the band gives the name of the width on show. It starts at "No path".

**From the moment the emergency drone takes off:**

- With a narrow or a wide path, every craft that is inside the path, or about to enter it, moves straight out sideways to 3 units outside its edge and hovers there. It goes on when the emergency drone is 20 units past the place on the line nearest to it.
- With the whole sky, every craft comes straight down to 3 units above the ground where it is, dims its lights, and waits until the emergency drone has landed.
- With no path, nobody does anything.
- A craft that hovers or waits for 1 second or more has been made to wait. It carries a small "Waiting" sign with a clock picture.
- **Taxi 7's radio is broken** (with a narrow path, a wide path or the whole sky). It does not hear the rule and flies on towards the line. When the emergency drone is 0.15 of the way along, Florence warns: `alert()` plays, Taxi 7 gets a sign "Taxi 7" and a pulsing yellow ring 18 units across, and Florence says: "Taxi 7's radio is broken. It did not hear your rule. Click it to send it down by hand."

**The emergency drone looks after itself.** It flies at 6 units a second. While any other craft is within 8 units of it, it flies at 2 units a second. While any other craft is within 6 units of it and coming nearer, it stops and hovers until that craft is moving away. It never has a close call.

**By hand.** At any moment of a run the child can click any craft. A craft that is clicked comes straight down to 3 units above the ground and waits until the emergency drone has landed, and counts as made to wait. Every craft can be clicked, not only Taxi 7; every craft's click area is at least 16 units across. This is how a child with no path, or a narrow one, can still clear the way: by hand, one at a time.

**The minutes.** The time shown is the flight's seconds, at normal speed, divided by 2.75 and rounded to the nearest whole number, as minutes. The nurse asked for 8 minutes or less.

**What to expect.** Check these by running each width with no clicks and with Taxi 7 clicked, and print them in your notes. If a number is outside its range, change only the emergency drone's slow speed (2 units a second) until it is inside, and say so.

| Path | Clicks | The flight | Others made to wait |
|---|---|---|---|
| No path | none | 13 to 16 minutes | 0 |
| Narrow path | Taxi 7 | 9 to 11 minutes | 5 |
| Wide path | Taxi 7 | 6 or 7 minutes | 7 |
| Wide path | none | 7 to 9 minutes | 6 |
| The whole sky | Taxi 7 | 6 or 7 minutes | 24 |

The wide path with Taxi 7 sent down by hand is good on everything.

## The steps

### `roof` (the first screen; the child can act at once)

**Camera.** Eye (−48, 18, −1), looking at (−57, 16.2, −9), field of view 48, at dusk. The nurse stands on the hospital roof at (−55, 15, −7) and clips a white box with a red cross under the emergency drone, which stands on the pad with its blue light flashing. Behind them the dusk sky is full of small moving lights. The Sky Tower's clock, far off, shows 17:30.

The emergency drone carries a yellow ring. The child clicks the emergency drone itself to go to the sky screen; the drone's rotors start and the camera rises straight up out of the roof in 2.5 seconds to the sky screen. There is no button for this.

**Florence.** Step title: "Make Way!". Words: "Craft in the sky this evening: 24. A man in Old Town is unwell, and the nurse is sending his medicine by emergency drone. She would like it there in 8 minutes or less." and "Click the emergency drone to get it ready."

### `path`

The sky screen, with the 24 craft flying, the dashed line and the band at "No path".

**Florence.** Step title: "Clear a path". Words: "The emergency drone will fly along the white line. It slows down or stops whenever another craft comes near." and "Drag a yellow handle to choose how wide a path the others must clear. Then send the emergency drone. While it flies, you can click any craft to send it down by hand."

When the width changes she says the fact: "Nobody will move out of the way.", "Craft on the line will move aside.", "Craft on the line and near it will move aside." or "Every craft in the sky will come down and wait."

**Button.** "Send the emergency drone" (yellow).

### `run` (17 to 45 seconds, and the child's hands are busy)

The emergency drone takes off, `urgent()` plays, and it flies. A large digital clock sign at the top of the picture counts the flight's minutes as figures, beginning "0 minutes". The band of the page shows two live counts with small pictures: "Sent down by hand: {n}" and "Waiting: {n}".

**Florence.** Step title: "The emergency flight". She says what is happening, one sentence at a time, from these: "The emergency drone has stopped. A sky taxi is crossing in front of it." (or "A drone is crossing in front of it."), "The emergency drone is flying slowly past craft that are close to its path.", "Craft are moving aside.", "Every craft in the sky is coming down.", the warning about Taxi 7 above, and, if the child clicks a craft, "You sent it down by hand."

If Taxi 7 is not clicked before it is within 6 units of the line, the emergency drone stops for it, and Florence says: "The emergency drone saw Taxi 7 and waited for it to pass."

On the first run the whole run plays at normal speed.

### `landed` and `result`

When the emergency drone reaches Old Town the camera stays. A small picture opens at the top right of the picture for 3 seconds, 320 pixels wide, showing the Old Town green from eye (44, 3, 36), looking at (36, 2.5, 27): the drone lands, and a grey-haired man at his gate takes the box and waves.

The band shows two result rows, the picture first.

| Check | Picture | Sentence and mark |
|---|---|---|
| The medicine | The minutes as large clock figures | "The medicine arrived in {n} minutes. The nurse asked for 8 minutes or less." Tick for 8 or less, dash for 9 to 11, cross for 12 or more. |
| Everyone else | 24 small craft pictures, the ones that waited filled in | None: "Nobody else had to wait." Tick. 1 to 8: "{n} of the other 24 craft had to wait for a short time." Tick. 9 to 23: "{n} of the other 24 craft had to wait." Dash. All 24: "All 24 craft had to stop. Parcels and passengers all over the town were late." Cross. |

**Florence.** Step title: "What happened". She says one sentence for each of these that is true, in this order:

- The child sent craft down by hand, other than Taxi 7: "You sent {n} craft down by hand. That works for one flight, if you are quick."
- No path: "With no rule, the emergency drone had to stop for everyone who crossed its line."
- A narrow path: "The others moved off the line, but they stayed so close that the emergency drone had to fly slowly."
- The whole sky: "The medicine was fast, but every parcel and every passenger in the town had to wait for it."
- A wide path: "The path was wide enough for the emergency drone to fly fast, and only the craft near it had to wait."
- Taxi 7 was clicked: "Taxi 7's radio was broken. The rule could not move it, so you did. A rule does most of the work, and a person watches for what the rule misses."
- Taxi 7 was not clicked: "Taxi 7's radio was broken, so the rule could not move it. The emergency drone had to wait for it."

**Buttons.** "Keep this path" (yellow) and "Try a different path".

### `end`

There is no further picture. "Keep this path" writes the record, and the band then shows Florence's last words with the last button. Step title: "Your rule for emergencies". Words: "From now on, when an emergency drone takes off, the autopilot will clear the path you chose." Buttons: "Play again", or the button of `?next=` (yellow).

## Trying again

"Try a different path" goes back to `path` with the band as the child left it and every craft back at its start. The child may do this as often as they like. From the second run on, the run plays at twice the speed, except from Florence's warning about Taxi 7 until Taxi 7 is clicked or has passed, which always plays at normal speed. Florence says once: "The flight goes by faster this time."

Under the result rows, the list "Paths you have tried" holds one button for each run, named by its path and its minutes: "No path, 14 minutes", "Wide path, 6 minutes" and so on. Pressing one shows that run's band, its result rows and Florence's sentences again without flying. "Keep this path" keeps the run on show. The list follows the rule for lists in `DIRECTION.md` section 10.

## The record

Reads `colour`, `pads` and `rules`. Writes `way` for the run on show: `path` (`'none'`, `'narrow'`, `'wide'` or `'whole'`), `minutes`, `delayed` (how many others were made to wait) and `byHand` (true when the child clicked Taxi 7).

## Counting for the lessons

Presses that only move the story on: "Keep this path" and the last button. That is 2. The click on the emergency drone and "Send the emergency drone" cause what follows and are not counted. Real decisions: each change of the width, and each craft sent down by hand. The sample path makes 5. The longest stretch in which the child has nothing to do is 12 seconds or less, because any craft can be clicked at any moment of a run; count a run as time in which the child can act. The first action is possible at once.

## The address and `window.sky`

`?at=path`, `?at=result&path=wide&hand=1` and `?tried=none,wide` open those. `window.sky` also has `craftSpot(name)`, the place on the screen of `'taxi7'`, `'crosser1'` to `'crosser5'` and `'handleNorth'`, and `run()`, the numbers of the run on show.

## The sample path for `play.mjs`

Picture of the roof. Click the emergency drone. Picture of the sky screen. Leave "No path" and press "Send the emergency drone"; pictures at 5 and 15 seconds; click crosser 4 before it reaches the line; picture. Picture of the result. Press "Try a different path". Drag the north handle to "The whole sky"; picture. Send; click Taxi 7 when it is ringed; picture at 8 seconds; picture of the result. Press "Try a different path". Drag the handle to "Wide path"; picture. Send; click Taxi 7; picture of the result with the list of three runs. Press "Keep this path"; picture of the end. With `--again`: before keeping, run "Narrow path" without clicking Taxi 7 and take a picture of its result, press "Wide path, 6 minutes" in the list, then keep.

## How you will know it is finished

- The level opens on the hospital roof with the emergency drone ready to click.
- The handles can be dragged, the band snaps to four widths, and the four marks in the band of the page do the same.
- The numbers under "What to expect" come out inside their ranges.
- Taxi 7 is ringed and can be clicked for at least 5 seconds at normal speed on every run with a path.
- Any craft can be clicked at any moment of a run, and comes down.
- The emergency drone never touches or passes through another craft.
- From straight above, the emergency drone, its line, Taxi 7's ring and the band can each be told from everything else at a glance, and no sign covers them.
- Trying again works any number of times, earlier runs can be shown again, repeats are twice as fast outside Taxi 7's moment, and no button in the list is cut.
- `play.mjs` prints `moveOn` 6 or fewer, `decisions` 5 or more, `longestWait` 12 seconds or less and `firstAction` under 30 seconds.
- Every sentence is word for word as written here; nothing is cut at 1280 by 720, 1280 by 680 and 1024 by 768; no text is under 14 pixels.
- `play.mjs` and `play.mjs --again` run through with no page error.
