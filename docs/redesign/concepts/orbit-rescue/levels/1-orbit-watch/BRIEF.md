# Level 1: Orbit Watch

Read `../../BUILDER-RULES.md` and `../../DIRECTION.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. About 7 minutes. Port 9642.

## What this level is for

The child finds out that the station does not see objects. It sees dots, each at one moment, and somebody has to decide which dots are the same thing. Most are easy. In one crowded patch of sky three dots lie close together, and Sweep, the tracking computer, has joined one of them to the wrong track with great speed. The child joins dots by hand with a thread of light, feels which join fits, aims three precious telescope looks, and learns that a dot seen once is left alone and marked, not forced into a track.

The record: "Match object tracks across several observations and mark which tracks need another observation." "The child sees why a single dot is not enough to identify an object confidently."

## Place, camera, time and light

- **The Sky Board, early night, 20:10 on the wall clock when the level starts.** The camera stands at the height of a face about three metres from the wall and looks along it at an angle of 25 degrees, so the board runs from the near left to the far right and the great window is soft at the far right edge of the picture.
- **Priya** stands at the board's near end in the left foreground, turned three quarters to the board, at least 300 pixels from the bottom of the picture to the top of her head. She follows the thread with her eyes, leans in at the crowded patch, and winces or grins at each proving ring.
- **Sweep** stands at the lower right, its round screen towards the camera, 150 pixels across.
- **The board** shows the sky over the ridge as a chart 100 units wide and 60 high, east at the right. Faint lines mark every 10 units. It reflects the room faintly.
- **The ledge** is a strip of dark glass under the board, 60 pixels high in the picture, where evidence stands.
- **The camera never moves** in this level, except the opening glide from the room map.

## The arrangement in the picture of 1280 by 530

- Priya: 20 to 240 across, 120 to 530 down.
- The board's chart: its near edge at 250 across and its far edge at 1010, from 70 to 400 down at the near edge. Because of the angle a chart unit is about 9 pixels at the near end and 6 at the far end; every dot is drawn at least 26 pixels across and takes clicks within 44 pixels.
- The ledge: under the chart, 410 to 470 down. At its left end stand the tools: three telescope eyes (yellow rings of 56 pixels on yellow plates) and the dashed ring (one yellow plate that always holds another). In its middle stand the two step-strips of a comparison and, at the end, the result lines.
- Sweep's screen: 1040 to 1240 across, 330 to 520 down.
- The top strip is clear. The tray holds "Pause" (only while a pass sweeps), [bring the next pass], and the story button.

## The numbers, in `lookout/sky-model.js`

Each object moves in a straight line on the chart. Its place at 19:40 and its step for each 30 minutes are:

| Object | At 19:40 | Step | Echo |
|---|---|---|---|
| Beacon | (8, 40) | (14, 2) | large, steady; answers by radio |
| Compass | (90, 50) | (−12, −3) | large, steady; answers by radio |
| Postie | (10, 10) | (20, 1) | middle, steady; answers by radio |
| Moth | (15, 52) | (9, −2) | large, steady |
| Tin Drum | (20, 34) | (13, −4) | large at 19:40, small at 20:10, large at 20:40, small at 21:10: it tumbles |
| C4 | (30, 10) | (9, 6) | small, steady |
| C7 | first seen at 20:40 at (45, 20) | (3, −9) | small, steady |
| the single dot | seen only at 20:40, at (80, 12) | none | very small |

- **Passes.** The radar passes at 19:40, 20:10, 20:40 and 21:10, and the proving pass is at 21:40. Each dot carries the second at which the line of light crossed it. The telescope's looks are at 20:55 and place a dot at the object's true place at that time, with a lens mark.
- **What Sweep joins by itself.** A working satellite's dots always. Any dot that lies within 2 units of where a track's last step would put it, when no other loose dot lies within 6 units of that place. At 20:40 the crowded patch holds three dots within 6 units of each other: Tin Drum's at (46, 26), C4's at (48, 22) and C7's at (45, 20). Sweep takes them in the order it painted them, meets C7's first, and joins it to C4's track, because it is 3.6 units from C4's expected place. It shows "62%". It leaves the other two loose.
- **The thread's fit.** For a held dot and a track end, the fit is good when the new step differs from the track's last step by less than 15 per cent in length and less than 10 degrees in direction, poor otherwise. A good fit hums in tune and the ghost line is bright; a poor fit wavers and the ghost line shows its bend.
- **A proving ring** stands where a track's last two dots put its next one, 3 units in radius. A track of fewer than three dots, or a track with a dashed ring, gets no proving ring.
- **Help for a child who is stuck.** After three releases of a dot on empty board, the drawn pointer shows one join, and track ends take a release within 70 pixels.

**Results that must come out** (`model-check.mjs`): with every join right, seven of seven rings are met at 21:40. With Sweep's join left as it is, C4's ring is empty and C7 has no track, so five of seven. With the two loose dots of the crowded patch swapped, at most five of seven. A look aimed at the single dot finds nothing. A look aimed at C4's loose dot at 20:55 lands within 1 unit of C4's line and more than 5 units from Tin Drum's. At 20:40 the wrong candidate for each loose dot of the crowded patch has a poor fit. If the last does not come out with the numbers above, move C4's start by the smallest amount that makes it so.

## Step by step

1. **The pages `told-1` to `told-4`.** `told-1`: Priya says that the radar has passed twice and that every dot is one sighting (W-W1). `told-2`: a dot is clicked by the drawn pointer and its stamp opens; Florence says that a dot is where something was at one moment and nothing more (W-W2), and teaches the word "observation". `told-3`: Sweep's joins are ringed; Florence says that Sweep joins dots into tracks when they follow on in even steps, and teaches the word "track" (W-W3). `told-4`: the page to try, with "Show me": hold a loose dot, draw its thread to the end of a track and let go (W-W4). The last page's button is [bring the next pass] (W-W5).
2. **`stamps` (at any time).** A click on any dot opens its stamp beside it on the board: the time in figures, a small picture of the radar or the telescope, and the echo's size as a bar. Two stamps stay open at once, joined by a thin arrow of light with the minutes between them. The second stamp of a different pass makes `watch.stamps`.
3. **`pass-3`.** The 20:40 pass: the line of light crosses the board in 4 seconds and paints eight dots. Sweep joins the three working satellites and, with its two quick blips, joins C7's dot to C4's track and draws its bracket and "62%" there. Four dots are loose: Moth's, the two of the crowded patch, and the single dot. Florence states how many dots are loose (W-W6).
4. **`join`.** The child joins loose dots. A held dot trails the thread; every track end carries a yellow ring; a rest of 0.4 seconds on an end draws the ghost line with its step marks and puts a step-strip on the ledge. Letting go on an end joins with a pluck. Letting go anywhere else returns the dot. A join can be cut at any time: a click on a join's line shows a yellow scissors plate at its middle, and a click on the plate cuts. Sweep's joins are cut in the same way, and Sweep answers with its changing blips and redraws. Two different ends rested on with the same dot make `watch.compare`, and the two step-strips stay on the ledge.
5. **`crowd`, held, the first time a dot of the crowded patch is held.** The camera does not move; Priya leans in and says that three things passed close together here (W-W7). Florence states the facts: three dots within a hand's width, painted within two seconds of each other, and one of them joined by Sweep (W-W8). "Next".
6. **`looks`, held, when no loose dot is being held and at least Moth's dot is joined.** Priya says that the telescope can look again at three things before the next pass, and no more (W-W9). The three telescope eyes gain their rings. The child drags an eye onto any dot or track; it takes hold with a click, and can be taken off again until [take the looks] (W-W10) is pressed. This is a real decision: there are five things a look could help with and three looks.
7. **`looked`.** The dome's beam swings in the far window, and each look paints its dot with an iris that closes on it, one after another. A look at the single dot closes on nothing, and Florence states that nothing was there at 20:55 (W-W11). A look at a working satellite paints its dot exactly on its line, and Florence states that this dot is where the track said it would be (W-W12).
8. **`pass-4`.** [bring the next pass] sweeps the 21:10 pass. Sweep joins what it can. Any track whose newest dot does not follow from its join shows a kink, and Sweep, by itself, lowers its percentage on its own join to "31%" and says so with its changing blips. It does not cut its own join.
9. **`mend`.** The child cuts, joins, and drags the dashed ring onto anything that should wait for another observation. Cutting an unsupported join, or ringing its track, makes `watch.revise` (the exact rule is below). Florence states, for the thing last touched, how many dots it has and when the newest was seen (W-W13, a pattern).
10. **`prove`.** [run the proving pass] (W-W14) has the outline once no dot is being held. The proving rings appear, the 21:40 pass sweeps, and one after another, from west to east, each ring closes on its dot in the child's colour or stays empty. A flag of the child's colour rises on each track that was met.
11. **`result`.** The ledge shows three result lines, each a short name of a check with its count and then its mark (W-W15 to W-W17): tracks that met their next dot, out of seven; things left with a dashed ring, and how many of those had fewer than three dots; joins that did not hold. Florence's sentence is chosen from the record (W-W18, four cases). The tray shows [watch again] (W-W19), still, and the story button with the outline.
12. **`again`.** [watch again] starts from the 20:40 pass with the child's first result pinned small at the ledge's right end. A second play uses the same sky; from the third, the crowded patch is mirrored east to west.

## Which press is the next one

"Next" on pages and at held places. During `join` and `mend`, nothing. At `looks`, nothing until three eyes are placed or the child presses [take the looks] with fewer. [bring the next pass] and [run the proving pass] when they are due.

## Discoveries (each once only)

- `watch.stamps`: step 2, at the moment the second stamp, of a different pass from the first, opens. `at` is that dot. What stays: the two stamps and the arrow between them.
- `watch.compare`: step 4, when the second of two different track ends has been rested on with the same dot held. `at` is the dot. What stays: the two step-strips on the ledge.
- `watch.revise`: at the first moment that both are true: a join that the dots do not support (Sweep's of C7 to C4, or a wrong join of the child's own) has been cut or its track carries the dashed ring; and a dot later than 20:40 is on the board for one of the two objects concerned. `at` is the place of the cut. What stays: the redrawn track.

Take a picture of each slip at the moment it appears, with a dot in the hand where that is possible.

## What each choice changes

The flags and dashed rings stay on the Sky Board and on the table for the rest of the game. The hand-over board gains its first cards from `lookout/handover.js`. C4, confirmed or not, is the object of level 2; if the child left it without a track, level 2 begins with Priya joining it (the ready-made value).

## The record

`watch: { first, shown, joins, ringed, looks }`, where `first` and `shown` are `{ met, of: 7, ringed, ringedRightly, broken }`, `joins` is the list of joins with who made each, `ringed` the list of dashed rings and `looks` the three things looked at. Ready-made: six of seven met, the single dot ringed, Sweep's join cut after the 21:10 pass, looks at the two loose dots of the crowded patch and at the single dot.

## Raising the level here

- **Visual.** The board is seen along the wall, with Priya near, Sweep's glowing screen at the right and the window beyond; the room is reflected in the board's glass, and Priya's face is lit blue by it and warm by the lamp behind her. Dots are small lights with a soft glow, not flat discs, and a track is a line of light that brightens along its length towards its newest dot. In the far window the real dish turns in step with the sweep on the board.
- **Interactive.** The thread is the main action and it is felt continuously: it stretches, sags, bends towards an end and hums in or out of tune while the mouse moves (`DIRECTION.md`, section 16, part 2). An eye slides along a track like a bead until it is let go.
- **Effects.** The sweep that paints each dot with an opening ring; stamps whose figures tick into place; the ghost line with step marks; the pluck of a join running along the whole track as a small wave of light; a cut join springing apart; the dome's beam and the closing iris; and the proving pass, where the rings close one after another.
- **Experience.** The moment to tell a friend about is the proving pass: seven rings waiting, the line of light crossing, and each ring closing in the child's own colour, or staying empty. The music stops for it and each closing ring adds one note of a rising scale, so a full board plays a whole phrase.
- **Sound and music.** Night-watch music, thinning to its pad while a dot is held. The sweep, the dots' pings by size, the stamp, the thread's rising tone and its hum in or out of tune, the pluck, the snip, the three taps of the dashed ring, Sweep's blips, the telescope's motor and iris. Everything the hum says is also shown by the ghost line and the step-strip.

## The counts expected

`moveOn` 5, `decisions` at least 6, `nexts` 6, `firstAction` within 30 seconds of the last page, `longestWait` 8 seconds.

## The sample path for `play.mjs`

The pages with "Show me"; two stamps; the 20:40 pass; Moth's dot joined; one loose dot rested on two ends and joined to Tin Drum; looks at the other loose dot, at C7's dot and at the single dot; the 21:10 pass; Sweep's join cut; the loose dot joined to C4; C7's two dots joined; the dashed ring on the single dot; the proving pass; the story button. A second path, `--careless`, joins nothing, aims no look, and runs both passes at once.

## Names for `?at=`

`told-1` to `told-4`, `stamps`, `pass-3`, `join`, `held`, `ghost-good`, `ghost-poor`, `crowd`, `looks`, `looked`, `pass-4`, `mend`, `cut`, `prove`, `prove-mid`, `result`, `again`.

## Finished when (each with a picture at both sizes)

1. Every dot on the angled board can be clicked with the real mouse, including the three of the crowded patch, which are at least 30 pixels apart on the screen. If they are not, the camera's angle is lowered until they are, and the builder says so.
2. Priya is at her size and her face is lit from both sides.
3. A held thread with a good fit and one with a poor fit can be told apart in still pictures, without sound.
4. Sweep's bracket and its percentage are on Sweep's own join and on Sweep's screen, and nowhere else.
5. The proving pass is shown in three pictures: rings waiting, half closed, all settled.
6. The ledge's strips and result lines never cover a dot, and the top strip is clear.
7. No track end has the turning outline, and no tool has it.
8. `mouse.mjs` makes one join, one cut and one look with the real mouse, by drag and by click and click.
9. The model's results come out.

## The three things most likely to go wrong

1. The angle of the board may make the far dots too small. This arrangement was settled on paper; the builder proves it with one test picture before anything else, and lowers the angle to as little as 12 degrees if needed.
2. A child may never notice Sweep's join. The 21:10 pass makes the kink plain, Sweep lowers its own figure, and Priya looks at it; nobody says what to do.
3. The thread's hum must not be the only sign of a fit. The ghost line's bend and the step-strip carry the same fact.

## Words this level needs

W-W1 to W-W19, and the hand-over cards W-H1 and W-H2, as listed in `../../WORDS-NEEDED.md`.
