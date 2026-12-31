# Level 6: Dawn Watch (the final challenge)

Read `../../BUILDER-RULES.md` and `../../DIRECTION.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md`. Names in square brackets are working names. About 7 and a half minutes. Port 9647.

## What this level is for

This is the high point of the hour. A silent satellite that nobody has listed, the Sleeper, turns up near Beacon's path in the last hours of the night, with the storm an hour from Tern Island and Nan waiting for the 05:45 picture to decide whether the first ferry sails. The child uses everything once, in order and against the clock: tells the reliable track from the one Sweep made in a hurry, aims the one look the cloud allows, sends Pip in safely, and decides what to do about Beacon and what becomes of the Sleeper. Then the day shift arrives and the child hands over the board: what was measured, what is still uncertain, and what should be done first.

The record: "Protect a working satellite during a changing orbital scenario. Identify which tracks are reliable, use a safe inspection plan and choose a responsible action for an inactive object. The child must explain what remains uncertain and why shared space needs long-term care."

This level has no instruction pages of its own after the first. Every action in it was taught in levels 1 to 5, and each still has its "Show me" on a small still yellow button [show me again] in the tray.

## Place, camera, time and light

The whole room and the sky, from 04:10 to 06:00, with the clock running. The camera moves with purpose between four places, always by a glide of two seconds and never while the child holds anything.

1. **The Sky Board**, as in level 1, with Priya, for the tracks.
2. **The Orbit Table**, as in level 2 but with all three people round it and the great window behind them, for the band, the look, Beacon and the Sleeper's plan.
3. **In orbit at Pip's shoulder**, as in level 3, for the inspection, and once more for the pass.
4. **The hand-over board** by the door, with the door open on the dawn, for the hand-over.

The light is the level's clock as much as the figures are. At 04:10 the window is deep blue with rain streaming. At 04:40 a gap opens in the cloud for ten minutes and stars show through it. By 05:20 the window's lower edge is rose. At 05:45 the rain is thinning. By 06:00 the sky is rose, pale copper and clear pale blue, the lamps have been turned down one by one, and the first sunlight lies along the ridge.

## The arrangement in the picture of 1280 by 530

Each place is arranged as in its own level's brief, with these additions.

- **The clock** stands in figures wherever the camera is: on the ledge's right end at the board, on the rim glass at the table, in the plan glass in orbit. Beside it, at the table and the board, the telephone's small screen shows Nan at the harbour and an empty frame marked 05:45.
- **At the table**, the looking glass stays folded until the pass. The one telescope eye lies on its yellow plate on the near rim at 160 across. The plan pieces of level 4, without the Toolbox if it is on Moth, lie on the rim from 420 to 700 across. Pip's model on the table carries a yellow round plate with a claw on it, [take hold], 56 pixels, shown only when the grip ring's photograph is clear and Pip is beside the Sleeper.
- **The tray** holds "Pause", [show me again], and one still yellow button that names the next place: [to the table], [send Pip], [back to the table]. None of them ever has the turning outline, because when to move on is the child's decision. The story button appears only at the hand-over.
- **The hand-over board** is arranged under its own heading below.

## The numbers, in `lookout/dawn-model.js`

It uses the rules of `sky-model.js`, `approach-model.js` and `inspect-model.js` with its own data.

- **The clock.** One minute of the night is 3 seconds. The clock runs from 04:10 without waiting and stops only for "Pause", at the three held places, and at the hand-over.
- **The dots.** The board shows the passes of 03:10, 03:40 and 04:10. The Sleeper has three large dots in even steps. A small thing has two small dots, at 03:40 and 04:10, close to the Sleeper's line. Sweep has joined all five into one track with two kinks, heading for Beacon's lane, and shows "71%".
- **The band for the pass at 05:40**, the Sleeper and Beacon. The true pass is at 3 kilometres, inside Beacon's ring.

| What is known | The band at the pass |
|---|---|
| Sweep's five-dot track left as it is | between 0 and 60 km |
| The Sleeper's own three dots | between 0 and 24 km |
| After the telescope's look at 04:45 | between 1 and 7 km, or between 0 and 30 if the five-dot track was left |
| With Pip beside the Sleeper, from the moment it arrives | between 2 and a half and 3 and a half km |

- **The one look.** The cloud's gap is from 04:40 to 04:50 and the Sleeper is above the ridge from 04:35 to 04:55. The eye takes its look at 04:45 if it is on the Sleeper's path by then.
- **Pip.** Pip can be sent from 04:30. It takes five minutes of the clock to arrive. The Sleeper turns once every 60 seconds; a loose aerial reaches 22 metres from its middle; the keep-out ring is 30 metres. The loops, distances, pace, steadying and photographs are as in level 3. Three parts are needed: the grip ring (on the end), the tank's gauge and the aerial's root. They show that the grip ring is whole, that the tank is a quarter full, and that the aerial is snapped at its root, which is why the Sleeper never answers. At 20 metres Pip backs away within 60 seconds, and that costs eight minutes of the clock.
- **Taking hold.** With a clear photograph of the grip ring, Pip beside the Sleeper and the pace matched, [take hold] lets Pip grip the ring and hold the Sleeper back a little. It must be pressed by 05:25. The pass then comes at 14 kilometres.
- **Lifting Beacon's lane.** A lift before 05:10 with the band drawn in by a look or by Pip stops Beacon's work for 10 minutes. A lift before 05:10 with no drawn-in band stops it for 20. A lift from 05:10 stops it for 30. After any lift the pass comes at 15 kilometres or more. Beacon cannot send a picture while its work is stopped.
- **Doing neither.** The pass comes at 3 kilometres. Nothing touches. Beacon stops by its own rule from 05:40 to 06:20.
- **The 05:45 picture** is sent on time if Beacon is working at 05:45. If Beacon's work stops over 05:45 and starts again before 06:00, the picture is late by that much. Otherwise it is missed, Priya telephones the harbour at 05:46, and Nan holds the ferry. Tern Island is warned in every case.
- **The Sleeper's plan.** The Eye, or the Tug with its rope led to the Yard, the low gate or the high lane. No ten-year run is made here. A Tug clears the lane; the Yard keeps the tank's gas and the body's parts; the other two lose them; the Eye leaves the Sleeper where it is.

**Results that must come out** (`model-check.mjs`): the best night (both of Sweep's joins cut, the look at 04:45, Pip in at 50 metres, the grip ring clear by 05:20, [take hold], nothing lifted) gives a pass at 14 kilometres and the picture at 05:45. An early lift on the band of 1 to 7 gives a pass of 15 or more and the picture at 05:45. A lift at 05:20 gives the picture late by 5 minutes. Doing nothing gives a pass at 3 kilometres and the picture missed. Going in at 20 metres makes [take hold] impossible before 05:25. The true pass lies inside every band in the table.

## Step by step

1. **`call`, one page.** At the room map the telephone rings twice. Nan, in the small picture, says that the storm will reach the island at about six and asks for a picture at 05:45, to decide about the first ferry (W-F1). Mateo says Beacon will send it (W-F2). The radar's line crosses the board and paints three dots near Beacon's lane. The camera glides to the board. "Next" starts the clock at 04:10.
2. **`tracks`.** Sweep's five-dot track with its two kinks and its "71%" is on the board. The child can click stamps, cut joins, join the two small dots to each other, and put a dashed ring on anything, exactly as in level 1. Florence states, for the thing last touched, how many dots it has and when (W-F3, a pattern). Priya's face says a great deal and her mouth says nothing. [to the table] (W-F4) stands in the tray.
3. **`gap`.** At 04:40, wherever the camera is, the cloud opens and Florence's band states that the cloud has a gap until 04:50 (W-F5).
4. **`band`.** At the table the Sleeper's band hangs across Beacon's lane with the gap's two figures on the rim glass. The child may drag the knob, pull the edges, aim the eye and lift Beacon's lane, as in level 2. If the eye is on the Sleeper's bright stretch by 04:45, the beam swings through the gap in the cloud and the band pinches. [send Pip] (W-F6) stands in the tray from 04:30.
5. **`cross`, held, the first time the band on the table has been drawn in by the look.** The looking glass unfolds and shows the Sleeper's bar lying across the edge of Beacon's ring, half in and half out. Florence states the two figures and that the ring is at 5 kilometres (W-F7). Mateo says that he can lift Beacon now for ten minutes, or wait to know more (W-F8). "Next". Nothing has the outline.
6. **`pip`.** The dive. The far view, the choice of loop and distance, the flight in, the pace and the photographs are as in level 3, with three frames in the strip. The moment Pip arrives, a point of light lands on the Sleeper's path on the small plan glass and the band there pinches to its narrowest. Florence states the new figures (W-F9). With the grip ring clear and the pace matched, [take hold] shows on Pip.
7. **`hold`.** If [take hold] is pressed by 05:25, Pip's two arms close on the ring, its jets breathe steadily, and the Sleeper's turning slows to a stop. Ingrid, in her window, raises both fists. [back to the table] (W-F10).
8. **`plan`.** At the table the child may lift Beacon's lane, and carries a plan piece to the Sleeper and leads the rope, as in level 4. Both are the child's decisions and neither has the outline. If nothing has been put on the Sleeper by 05:35, nothing is, and the result says so.
9. **`pass`, held, at 05:38.** The clock stops. Florence states where things stand in one sentence chosen by the record (W-F11, four cases: Pip is holding the Sleeper; Beacon has been lifted; neither, with the band drawn in; neither, with the band wide). "Next". The dive: the music falls to one held note, and at 05:40 the Sleeper passes Beacon with the gap ruler drawn between them and its figure counting down and up. The ring glows teal or red-orange. If Pip is holding the Sleeper, Pip is in the picture with its band of the child's colour.
10. **`picture`.** The camera rises to the table. At 05:45 a line of light runs from Beacon down to Tern Island on the globe, the telephone's empty frame fills with the storm picture, a great white spiral, and Nan lifts her telephone; out on the sea the ferry's lights stay in the harbour. Or the frame stays empty, Priya lifts the telephone at 05:46, and Nan nods and holds the ferry; a late picture arrives at its time. The full theme opens, or stays low.
11. **`dawn`.** The camera pulls slowly back from the window as the sky turns rose and the rain stops. The door opens: the day shift's lead, seen only as a shadow and a raised hand in the doorway, has arrived. The clock stops at 06:00. The camera glides to the hand-over board.
12. **`handover`** (below).
13. **`result`.** After the hand-over, four lines stand on the board's lower edge, each a short name of a check with its count and then its mark (W-F17 to W-F20): the track (Sweep's joins cut or not); the nearest pass to Beacon in kilometres; the 05:45 picture (on time, late by so many minutes, or missed); and the Sleeper (cleared and its parts kept, cleared, or still in the lane). Florence's sentence is chosen from the record (W-F21, five cases). The mission is recorded as complete here, with `mission('orbit').complete(D)`. The tray shows [the dawn again] (W-F22), still, and the story button with the outline.
14. **`again`.** [the dawn again] starts at `call` with the first result pinned small on the board. A repeat's clock runs at 2 seconds a minute.

## The hand-over

The board fills the picture's middle, from 250 to 1030 across and 40 to 480 down, seen a little from the left, with the open door and the dawn at the right and Priya beside it at the left, at least 280 pixels tall. The heading is the child's flag. Under it are two columns with their headings (W-F12): what was measured, and what is still uncertain. Five cards lie on a shelf under the board, each a small picture made from the child's own night with a few words (W-H10 to W-H14) and a small count of its observations:

1. Where Beacon is: it reports its own place every minute.
2. The Sleeper's path for the next day: Pip was beside it, or it was seen from the ground four times, or three.
3. What is in the Sleeper's tank: a clear photograph, or none.
4. The small thing near the Sleeper: seen twice.
5. Where the flecks from Moth's panel have gone: they cannot be seen from the ground.

The child carries each card to a column. Any card can be moved again. When a card is pinned, Florence states its evidence in one sentence and nothing else (W-F13, one for each card and each case of the record). No card ever gets a tick or a cross. When all five are pinned, three larger cards rise from the shelf: what the day shift should do first (W-F14): look for the small thing again; begin the Sleeper's plan; or tell the Garland's team what is in the lane. Any one of them is a good answer, and the one the child pins goes to the top of the board beside the flag. The story button [hand over] (W-F15) then has the outline. Priya signs the board under the child's flag (W-F16, her bubble).

This is how the child explains what remains uncertain and why shared space needs long-term care, as the record asks, with nothing typed.

## Which press is the next one

"Next" at the three held places. Everything else is the child's decision and has no outline, until [hand over].

## Discoveries

None. The ledger's fifteen events all belong to the five mini-games.

## What each choice changes

The Sleeper is where the child sent it on the table. The hand-over board is the Mission Debrief's board in the closing. The dawn stays in the window. `mark` of completion is made at step 13.

## The record

`dawn: { first, shown, handover }`, where `first` and `shown` are `{ joinsCut, looked, pip: { distance, backedAway, clear, held }, lifted, liftAt, pass, picture, sleeper: { piece, to } }` and `handover` is `{ columns, doFirst }`. Ready-made: both joins cut, looked, Pip at 50 metres with three clear photographs and holding, nothing lifted, pass at 14, picture on time, the Sleeper to the Yard; Beacon, the path and the tank under measured, the small thing and the flecks under uncertain; do first, look for the small thing again.

## Raising the level here

- **Visual.** The whole range of the game in one level: the blue board in the dark, the glowing table with three faces, hard sunlight in orbit, and a dawn that arrives while the child works. Rain streams on the window and then thins; the gap in the cloud is a real hole with stars in it and the telescope's beam going through it; the lamps go down one by one; at the hand-over the open door throws a long bar of rose light across the floor and the board, and dust turns in it.
- **Interactive.** Every action is one the child already owns, on the thing itself: the thread and the cut, the knob, the eye, the lane, Pip's bead, the shutter, the rope. The new one is [take hold]: Pip's arms close as the button is pressed, and the Sleeper's turning visibly slows over three seconds while the child watches. At the hand-over a card is carried to the board and pinned with a pin of the child's colour.
- **Effects.** Sweep's kinked track; the beam through the cloud; the pinch, twice, the second time from Pip itself; the bar lying across the ring's edge in the looking glass; Pip's hold; the pass with the gap ruler; the line of light from Beacon to the island and the storm picture filling its frame; the dawn.
- **Experience.** The moment to tell a friend about is 05:45: the picture reaching the island and Nan lifting the telephone. The level's shape is a climb with one breath held at the top: the music builds from 04:10, falls to a single note for the pass, and opens only when the picture arrives. Whatever the child did, the dawn comes and the island is warned; how it went is plain in the room.
- **Sound and music.** The full theme with drums, strings and a horn, from the telephone's ring. The clock's tick. Rain, heavy at 05:00 and gone by 05:50. Every sound of levels 1, 2, 3 and 4 in its place. For the pass: the room's sound closes, one held note, the low tone that rises as the gap closes. For the picture: twelve quick rising notes as the line of light runs down, the harbour's gulls on the telephone, and the celebration. At the hand-over: birds outside, a pin's soft tap for each card.

## The counts expected

`moveOn` 5, `decisions` at least 10, `nexts` 3, `firstAction` within 20 seconds of the clock starting, `longestWait` 12 seconds.

## The sample path for `play.mjs`

"Next"; two cuts; the two small dots joined and ringed; [to the table]; the eye on the bright stretch; the pinch; "Next" at `cross`; [send Pip]; [over the end] at 50 metres; the pace matched; three clear photographs; [take hold]; [back to the table]; the Tug on the Sleeper to the Yard; "Next" at `pass`; the pass; the picture; the dawn; five cards pinned; one first job; [hand over]; the result; the story button. A second path, `--careless`, cuts nothing, aims nothing, sends Pip in at 20 metres, puts nothing on the Sleeper, pins every card under the first column and hands over. A third, `--lift`, lifts Beacon at 04:50 after the look and never sends Pip.

## Names for `?at=`

`call`, `tracks`, `tracks-cut`, `gap`, `band`, `band-pinched`, `cross`, `pip-far`, `pip-near`, `pip-arrives`, `take-hold`, `hold`, `plan`, `pass-held`, `pass`, `pass-inside`, `picture`, `picture-missed`, `dawn`, `handover`, `handover-pinned`, `do-first`, `result`, `again`.

## Finished when (each with a picture at both sizes)

1. The clock's figures are on the screen in every place and are never covered.
2. The window at 04:10, 04:45, 05:20 and 06:00 shows four different skies, and the gap in the cloud can be seen.
3. The bar across the ring's edge in the looking glass reads as half in and half out.
4. The pass is shown with the gap ruler for 14 kilometres and for 3, and nothing touches in either.
5. The storm picture's arrival and its absence are both shown, with Nan's face readable in the small picture, at least 60 pixels across.
6. The hand-over board with five cards pinned and one first job can be read whole, its words are complete, and the dawn in the doorway does not wash it out.
7. No card on the board has a tick or a cross.
8. Nothing in the level but "Next" and [hand over] ever has the turning outline.
9. All three paths of `play.mjs` reach the result, and the careless path's island is still warned.
10. `mouse.mjs` plays the careless path with clicks during every glide and every dive.
11. The model's results come out.

## The three things most likely to go wrong

1. The level asks a lot in a short time. The clock gives each part about a minute, every part can be left undone, and the night still ends. If a first play shows a child of 8 cannot keep up, the builder slows the clock to 3.5 seconds a minute and says so.
2. Four camera places and two dives are many moves. Each is one eased glide, none starts while anything is held, and the child chooses when to go, except the pass.
3. The dawn's rose light must not be taken for yellow, and must not wash out the board. The builder lays a yellow button on the dawn picture to prove the difference.

## Words this level needs

W-F1 to W-F22 and W-H10 to W-H14, as listed in `../../WORDS-NEEDED.md`.
