# Operation Surprise, the joined game

These notes say what the joined game is, what was played, and what is still wrong (16 December 2026; the repairs and plays in the cloud copy are in the sections from "The repairs of 16 December 2026" on).

## What exists

The joined game is `index.html`, `game.js` and `game.css` in this folder. It follows sections 6 to 9 of DIRECTION.md and section 10 of BUILDER-RULES.md.

- **The beginning.** On a device that has not played, the game opens the opening level, "We just won’t tell Nook", which shows the title screen with one "Start" button, the world map of chapter 2 and the ride to the house itself. The round map button is hidden over the title, the world map and the ride. Once the opening has been played, the game opens on the house map.
- **The house map.** The shared house (`../house/`) seen from the front garden at the map's hour, opened like a doll's house, with the people of the record in it. It has six gift tags, one for each of levels 1 to 6, each tied to its place by a ribbon in the party colour. A tag that can be opened has a yellow face; a tag that cannot be opened yet is plain brown card and swings when clicked, while Florence says which job comes first (W6, W7 or W8). A played tag has a tick. Only the next tag to play has the turning outline. Florence says W4, or W5 when Nook holds enough clues to tell Dad, and then the tag of the level that gave Nook the most clues gives one small swing.
- **The marks of the levels on the map.** Bunting, balloons and plates, lanterns, the cake on the Sun Room table, the guests in the Sun Room, the candles and Dad and Mum, the digital clock in the hall, Nook's clue shelf and Nook's hat on the hub with its count. Clicking the hub looks through Nook's clue cards one by one. Juno's party list on the left ticks its five lines as the levels are done.
- **Toys.** The things in the house answer the mouse as toys (the house's own `alive.js`); a click on an empty place shows a pale ring with a soft sound.
- **The buttons on the map.** The round globe at the top left goes to the world map (`../../world/index.html?from=surp`). The row at the top right has "My discoveries" (the shared discovery book, with the fact card), "Start a new game" and the music switch.
- **The levels.** Each level opens in a frame that fills the page, from its own folder, as it is. Levels 1 to 5 are given W3 for their last button, which brings the child back to the house map; the round map button over a level does the same at any time. When a level ends, its tag is marked played, the camera glides to the new mark on the map, and then the tags come back. The party's "Finish" goes to the world map. The Mission Debrief and the three questions are inside the party level.
- **Music and sound.** The shared music (`../../game/music.js`) starts at the first press; each level has a piece (QUESTIONS.md, "The joined game", item 7). The house map has its morning sounds.
- **The record on the device.** The levels keep their record in `opsurprise.v1`; the game keeps the list of finished levels in `opsurprise.game.v1`, which the world map reads. "Start a new game" clears both, the discoveries and this game's seen instruction pages, and starts the opening again.
- **Addresses for checking.** `?map=N` shows the house map as when levels 0 to N are done, `?step=N` opens level N with a ready-made record (add `&keep` to keep the device's record), `?stay` keeps the page from going to the world map after "Finish", and `?speed`, `?fx` and `?disc` are passed on to the levels.
- **The play script.** `play.mjs` plays the game with the real mouse, each level by its own sample path, with the flags `--from`, `--to`, `--back`, `--careless`, `--questions`, `--closings`, `--size` and `--test` (its first lines say what each does).

## What was repaired in the levels

- `levels/0-opening/level.js`: `HLOOK`, `lookK` and `skyK` were declared after the world map's sun used them, so the opening stopped as soon as it loaded. The one line that declares them now stands before the world map is built. Nothing else in the opening was changed.

## What was repaired in the game during the test pictures

- The page's state (`busy`, `playing`, `heard` and others) was declared after the pressable watcher read it, which threw an error on every frame. It is now declared first.
- The gift tags overlapped one another at the top of the house. Their places are now searched over a wider range, Nook's count beside the hat is kept clear, and the search runs again once the camera has settled.

## The repairs of 16 December 2026 (cloud copy), after the first plays on the MacBook

The main session played the joined game one level at a time on the MacBook. The opening stopped at its title, Guest Pass Dash stopped with no "Open the front door", Surprise Countdown did not open (levels 2 and 3 were not marked done because two runs wrote the same record at once), and the map after Secret Spill! reported a tag touching the hat. These are the causes and the repairs.

- **The opening stopped at its title.** The play script waited for `window.ready` in every level's frame, but only levels 1 to 6 set it (in their `core.js`); the opening has no `core.js`. `levelPage()` in `play.mjs` now waits for the opening's first step (`window.surprise.step`) and for `window.ready` in the other levels. The press of "Start" was never the fault.
- **The waits followed the wall clock.** The level kit moves a level's clock at most a tenth of a second for each picture drawn, so where pictures are drawn slowly the levels run slower than the wall clock, and Cake Smuggler's tubes ran past the script's time limit. `sec()` in `play.mjs` now waits on the level's own clock (counted in the frame as `window.__gc`), and every other time limit is six times longer away from the Mac (`SLOW`; on the Mac it stays 1). Surprise Countdown's loop that answers the house's asks also lasted only four minutes of the wall clock, so here it never answered anything; it now lasts as long as the half hour does. Away from the Mac the browser is started with SwiftShader, as BUILDER-RULES.md section 5 says.
- **Guest Pass Dash.** A visitor's ring shows while the visitor is still walking up the path. The script now gives each band only when the visitor stands still, and then checks that this visitor wears the band and the length it was given, so a band that lands on the wrong visitor is reported as a problem. The fault did not appear again in two plays here.
- **Tags overlapping on the house map.** The search for the tags' places tried too few places, so on a crowded map two tags (Guest Pass Dash and Nook's Clue Chain after level 2) stayed touching. `unclutter()` in `game.js` now tries places in smaller steps and, where two tags still touch, tries every pair of their free places together. `window.game.tagBoxes` and `window.game.keepBoxes` give the boxes it used.
- **The turning outline on the next tag was a small square.** The tag's hole was drawn with `::before`, which the shared turning outline needs. The hole is now its own element (`<i class="hole">`, in `game.css` and `styleTags()` in `game.js`), so the next tag carries the whole turning outline.
- **Surprise Countdown** (`levels/5-surprise-countdown/`): Nook's main switch covered Peep's ring and the hall clock; it now stands further left and a little higher, still beside the hub (`level.js`, the two `over()` lines of the lever). The two counts under the result pictures covered the pictures and the timetable; the row and the counts now sit higher (`level.css`, `.sc-row` and `.sc-counts`).
- **Surprise!** (`levels/6-surprise/`): the said slip covered the first two clue cards on Nook's shelf. The shelf now starts to the right of the widest said slip, and its cards are 166 pixels wide so that four still fit in a row (`level.css`, `.os6-shelfout` and `.os6-shelfcards .os6-clue`).
- **Two checks in the script.** The question screens say "There is no score.", which the forbidden-word check read as a score; that one sentence is now left out of the check, as in Impossible Inventions. After "Finish" the script loaded the game again but kept counting maps from the earlier page, so it would have waited for ever; it now counts from 0 on the new page.

## What was played (cloud copy, 1280 by 720, pictures drawn by SwiftShader)

- Each part alone first: the opening; Cake Smuggler with Guest Pass Dash; Nook's Clue Chain with Secret Spill!; Surprise Countdown; and Surprise Countdown with Surprise! and the world map. Surprise Countdown was played in a browser for the first time and ran to its end: the house asked about the last guest, the lights, Teddy and hiding, and the counts agreed (10 clues, the quiet surprise).
- **The whole play, `play.mjs --from 0 --to 6`, passed with no problems** in 86 minutes: from the title through the world map, the ride, all six levels, the Mission Debrief and the three questions, "Finish", the world map with Operation Surprise finished, and the house map afterwards with every tag ticked. Its contact sheet is `pictures/run-20261216-174423-straight-0-6/sheet.jpg`.
- The other routes were run once each afterwards, and each passed with no problems: `--back` (Cake Smuggler left half-way by the map button keeps its tick, Nook's Clue Chain and Surprise! opened again from the map; `pictures/run-20261216-191148-back/`), `--careless` (locked tags give W6, five quick presses open one frame, empty clicks, the hub and the music switch; `pictures/run-20261216-192018-careless/`), `--questions` (the three questions with the hint, another answer first and two other answers, each sheet measured by the shared one-sheet check with nothing wrong; `pictures/run-20261216-192448-questions/`) and `--closings` (the card face down, "Finish" asking for the world map, the world map with Operation Surprise finished, "My discoveries", and "Start a new game" clearing the record and showing the title; `pictures/run-20261216-194147-closings/`).
- **Found by the careless route and repaired afterwards:** Cake Smuggler's tag stood over Nook's hub, so a click on the hub went to the tag and the clue cards could not be looked through. The hub's place is now kept clear of tags (`unclutter()` in `game.js`). A single picture of the map at `?map=1` showed the hub then answering with Peep's card, and the maps after levels 2, 4 and 6 (from the whole play's records) showed no tag touching anything. The whole play was not run again after this repair.

## What is still wrong or not known

- **Surprise Countdown.** While the house asks about the last guest, its three band choices stand over the music, hall speaker and power meter rings. "Lights down. Everyone hide!" stands over most of Nook's main switch for the few seconds it shows. The music, hall speaker and power meter rings touch each other by a few pixels. In the sample path the last guest is given the Sun Room band and the timetable then shows a dash for "Last guest"; whether that is the intended result was not judged. The close-up window shows a plain wall while the child sets the house.
- **Secret Spill!** In the dial step a card stands over part of the hall clock, and at the top right a small sign ("Ask the person first") sits close to the hat's words.
- **The clue card opened from Nook's hub on the map** stands to the right of the hub and can cover the Cake Smuggler and Surprise! tags while it is open; where it should stand is a design choice and was left.
- The house map is crowded at 1280 by 720: six tags, the hat and its words share the top half of the picture, as before.
- Nothing was played at 1366 by 768, nothing was heard, and smooth movement cannot be judged at one or two pictures a second.
- Cake Smuggler is still played by its tubes route, because its garden route stops at the pond (the level's own NOTES.md).
- The open questions of the joined game are in QUESTIONS.md and the missing words in NEW-WORDS.md, both under "The joined game"; nothing was added to either.

## Round 1 carried out (proud test, 16 December 2026, cloud copy)

The builder carried out `PROUD-PLAN.md` in order, the must items first. Pictures are in `pictures/r1-after/` (after), `pictures/r1-before/`
(before) and `pictures/r1-work/` (probes). Points that could not be built as written are explained in `QUESTIONS.md`; words still needed are in
`NEW-WORDS.md`. On 16 December 2026 the owner said yes to the plan's first three questions in Part 5 (the close picture of "SURPRISE!", the final
challenge's camera turning to the Sun Room, and the map's light through the day).

Done:
- 1d, in part: the clue cards are 150 pixels wide in rows across the top. With seven or more cards the second row reaches Dad's face (`QUESTIONS.md`).
- 1e: Juno's clipboard is below her chin. 1f: the hat's words are hidden at the party.
- 2c, Florence's part only: Florence says the writer's sentence as each job is done. The change in the main picture waits for item 2a.
- 2e and 2g: the rings stay on the screen and clear of the clock and the switch; the band choices and the hide button stand in a column at the right (`r1-after/5-told-1.jpg`, whole play `057` to `059`).
- 2f: the close-up window shows Juno while the child sets the house. 2h: the list, the timetable and Florence's sentence come from one result (whole play `061`, `062`).
- 3a, in part: Sensor Vision is off at the result and the end, and the Sun Room camera shows both faces (`r1-after/1-result-2.jpg`, `1-end-2.jpg`); the cabinet is not whole on the result.
- 3c, without Granny Wren: the close-up window shows the Sun Room at Guest Pass Dash's end (whole play `033`).
- 4a, in part (the house is about 580 pixels wide); 4b (smaller tags); 4c (the map's light follows the clock: `r1-after/map-light/sheet.jpg`); 4e (the list has words).
- 5c, 5d, 5e, 6 (the garden way is played: whole play `022` to `024`), 7a (the hat shows its clues at each level's start), 7b (the writer's sentence about the bell, `r1-after/3-result-bell.jpg`).
- 9a, 9b, 9c (the scroll moved 82 pixels, not 60, so that the clock is whole: `r1-after/4-dial-2.jpg`), 9d (`r1-after/4-told-1.jpg`), 9f without the pixel check.
- 11a, 11b and 12 (`r1-after/3-end.jpg`), and the writer's words P1 (on the map's list only) and P2 to P8.

Not changed, with the reason in `QUESTIONS.md`: 11c (already right), 11d (the edge is dark on a dark sky), 9e (the round shapes are not heads),
1a, 2a, 2d, 2i, 2j, 4d, 8 and 10. Left for a machine with a graphics card: checks 1 and 2, 1b, 1c, 2b, 3b, 5a, 5b. The ride is left as it is
(question 6 of Part 5 is not answered and depends on check 2).

The whole play at 1280 by 720 passed with no problems. It was run in two parts because a command here may run for at most two hours:
`pictures/run-20261216-211049-straight-0-6/` played levels 0 to 5 and level 6 as far as the clue shelf, and
`pictures/run-20261216-230745-straight-6-6/` played level 6 to the world map. The contact sheet of both is `pictures/r1-whole-play-sheet.jpg`
(A is the first part, B the second). Cake Smuggler's Sun Room camera and the map's light were changed after the first part had passed those
places; the single pictures named above show them.

## Round 2 carried out (proud test, 17 December 2026, cloud copy)

This round carried out the section "Round 2" at the end of `PROUD-PLAN.md`. Before item 1 began, the files of levels 5 and 6 were copied aside so
that putting them back would be exact. The working pictures are in `pictures/r2-work/` and the pictures that prove each item are in
`pictures/r2-after/`.

**Item 1, Surprise Countdown seen from the east (must): stopped, and the level was put back as it was.** The first test picture passed the plan's
first two conditions: at the ready step the front door, the hub, the cake and the record player all stood inside the picture and above Florence's
band, and the people in the Sun Room were 93 to 110 pixels tall. Within the plan's limits the eye was lowered from 10 to 9, so that the balloons and
the top rail of the Sun Room's east wall no longer hid the guests' faces. The meter's first place was hidden by the stairs, so the plan's second place
in the library was used. Every ring then cleared every other ring, the clock and the lever by at least 12 pixels (condition 3). The close camera in the
Sun Room, however, failed condition 6 at every setting inside the plan's limits. Five settings were tried (`pictures/r2-work/c0` to `c4`, each with a
picture at "SURPRISE!" and one at the end). The cake stands almost in line between the camera and Teddy, so Teddy is half hidden in every one. The
bunting and the lanterns hang across the heads. With the field of view at 46 degrees or less the top edge cuts heads (Juno's head top falls 8 to 26
pixels above the picture, Ravi's 41); with 48 to 50 degrees the faces fall below 90 pixels (Teddy 88, Granny 81, Leo 79, Mabel 84, Mr Okoro 84).
Mabel's and Mr Okoro's heads overlap, and so do Ravi's and Leo's. At the plan's own values the backs of the nearer chairs fill the lower middle of
the picture. At best about two family faces met the condition, where five are needed. Condition 7 (a wait of at most 12 seconds) cannot be measured
on this machine, because the walks run about ten times slower than on a machine with a graphics card. The level's files were put back and `git diff`
shows no change in level 5; the changed files of the attempt are kept outside the repository in the helper's scratch folder (`item1-attempt/`).
Two things seen in the attempt are for the design agent: in the section view a large bare grey plinth fills the middle front, and the hub's pole
rises into empty sky once the upper floor is hidden.

**Item 2a, the cheer (must): passes.** A warm lamp over the table lights the cake and the cloth at the cheer. With the fall-off of light the plan
did not state set to 2 (the usual value), the cake's middle tier stayed too dark even at the top of the allowed brightness (red 151 at 3.0). With a
fall-off of 1, at brightness 2.2, the middle tier measures red 175 and the cloth red 198, and no face is burnt out (`pictures/r2-after/6-cheer.jpg`).
The fall-off of 1 is the builder's choice and is listed in `QUESTIONS.md`.

**Item 2b, the clue cards on the table (must): passes.** The cards lie on the table in two rows, the second row standing on its bottom line, with
the card under the pointer coming to the front. With seven cards and with sixteen cards every card lies between 318 and 524 pixels down and every
face is clear (`pictures/r2-after/6-cards-7.jpg`, `6-cards-16.jpg`). With sixteen cards the top of the title of "Pop, the balloon drone" is covered
by about 9 pixels and "Nook" is slightly overlapped; every word can still be read.

**Item 2c, the last picture (must): passes.** Teddy and Juno stand at the two sides of the open garden door, turned three-quarters towards the
camera; Leo moves to the table's north side, behind the camera; the balloons and bunting east of 29.6 are hidden; the door's leaf stands open against
the wall. At the plan's values Teddy's face was 72 pixels across, so within the limits the eye was moved 0.6 towards Teddy (0.56 east and 0.22
north) and the field of view set to 40. Teddy's face is then 91 pixels and Juno's 125 to 128, both with eyes and mouth; the ship's light, with its
glow about 54 pixels across, travels in the opening between them; stars show (`pictures/r2-after/6-last-horn.jpg` and `6-last-juno.jpg`). When
they speak they look at each other, so at Juno's line her face is turned partly away. A potted plant at the right edge, nearer than they are, covers
about a sixteenth of the picture; it is neither a head, a hand nor a balloon, so it does not fail the condition, but the design agent may want to
look at it.

**Item 3, Cake Smuggler ends at the cabinet (should): stopped, and put back.** With the plan's camera the cabinet's open door hides its inside, and
the old cold cabinet is built as one solid block with no inside, so the cake box cannot be seen in it whatever the door does. Juno's face is also half
covered by the back of a Sun Room chair. Showing the box would need the house itself to change, which this builder may not touch. The test picture
is `pictures/r2-work/1-end-a.jpg`, and the attempt is kept in the helper's scratch folder (`item3-attempt/`).

**Item 4, Guest Pass Dash's band keeps one row (should): done.** While bands are given the three plates sit on the picture along the bottom
centre, and Florence's band keeps one row with "Start again" and "Open the front door". To keep the porch clear the plates are about 60 pixels tall
(the band picture is drawn smaller and the words stay on one line), and they span about x 322 to 958, a little wider than the plan's 373 to 907,
because "The whole house and garden" needs one line (`pictures/r2-after/2-bands.jpg`). The level's own play passed with no page errors, dragging and
clicking bands from the new place (`levels/2-guest-pass-dash/pictures/run-20261217-003151-sample/sheet.jpg`).

**Item 5, three small marks (should): done for levels 1 to 4.** Juno's list at the end of Cake Smuggler, Guest Pass Dash, Nook's Clue Chain and
Secret Spill! now carries the same five labels as the list on the house map beside its pictures, and the 18:00 clock picture is gone; the sheet is
wider to hold the words. Surprise Countdown has no such five-line list at its end (its list is the half hour's own jobs), so nothing was changed
there. The dash in Nook's Clue Chain is now the plain dash with no square and no edge. It is hard to see where it falls over Granny's green sleeve and
hand (`pictures/r2-work/3-result-bell.jpg`, `crop-3-dash.jpg`). The slip part of item 5 belonged to item 1 and was not done.

**Item 6, Juno's face on the garden walk (should): passes.** On the lawn Juno's head turns towards the camera as far as a head turns, and her eyes
and mouth show (`pictures/r2-after/1-garden-lawn.jpg`).

**The whole play.** The joined game was played once at 1280 by 720, levels 0 to 6, in one run of 80 minutes with no problems:
`pictures/run-20261217-005513-straight-0-6/`, whose contact sheet is also kept as `pictures/r2-whole-play-sheet.jpg`. The proof pictures of this
round have their own sheet, `pictures/r2-after/sheet.jpg`. No new words were needed: the list labels are the house map's own.

## Round 3 carried out (proud test, 17 December 2026, cloud copy)

This round carried out parts 3 and 4 of the section "Round 3" at the end of `PROUD-PLAN.md`, for the ending of Surprise Countdown only. The design
agent had proved the ending behind `?sunend`. The builder's pictures are in `pictures/r3-built/`, with a contact sheet `pictures/r3-built/sheet.jpg`.
Copies of `level.js` and `level.css` as they were before round 3 are kept outside the repository in the main session's scratch folder (`r3-os/`).

**Item 1, the new ending is the level's own: done.** `SUNEND` is always true; the old body of `ending()` and the old branch of `keep()` were removed,
and the Sun Room ending now carries the name `ending()`. `?at=ending-surprise`, `ending-knew` and `ending-quiet`, with no other switch, give pictures
that match the design agent's (`r3-built/5-ending-surprise.jpg`, `5-ending-knew.jpg`, `5-ending-quiet.jpg` against `r3-after/`). The one difference
is Florence's band, which now holds the writer's sentence for each ending (below).

**Item 2, the faces: passes.** In the surprise picture at 1280 by 720 `window.surprise.sun.faces()` gives Juno 126, Pia 110, Leo 108, Ravi 104,
Mr Okoro 101, Teddy 99, Granny Wren 99 and Aunt Mabel 90, the same as the proof, and no face is crossed by a hand, a balloon, the bunting, the word,
the hat or the close-up window.

**Item 3, the hiding: passes, with slow walks.** Pictures at 1, 5 and 9 seconds after Juno's button (`r3-built/5-hide-done-1.jpg` to `-3.jpg`) and
at 1, 9, 17 and 25 seconds (`5-hide-long-1.jpg` to `-4.jpg`). At 1 second one person is still walking in the hall. At 5 seconds the front of the
house is empty except that Uncle Ravi is still tiptoeing through the sitting room behind Juno's list, and at 9 seconds he is still there; on this
machine walks run several times too slowly. By 17 seconds (the key has turned and Dad and Mum come in) nobody else is in the front of the house.
In normal play the said slip of Dad's question covers the close-up window during the hiding, so the window cannot be seen; with the slip hidden for
checking only (`5-hide-window-check.jpg`) the window shows the Sun Room with the cake and the people.

**Item 4, the dim moment: passes** (`5-sun-hid.jpg`: only Teddy's hair and eyes above the table, no word).

**Item 5, nobody hidden: passes** (`5-sun-caught.jpg` matches the proof).

**Item 6, the result, the last step and "again": passes.** `5-result.jpg` shows the front of the house with Juno's list, the timetable, Sensor
Vision and the hat's words back, Juno in the close-up window, and the Sun Room picture as the fourth small picture. `5-end.jpg` matches the proof;
the discovery slip at the top left covers only bunting and the edge of Dad's back. `5-again.jpg` shows the house ready to be set again with the
people back in their rooms (the chairs and the cloth are in the Sun Room, which is not in this picture; `sunView(false)` puts them back).

**Item 7, 1366 by 768: passes** (`5-sun-shout-1366.jpg`, all eight faces whole, 98 to 138 pixels).

**Item 8, the longest wait: cannot be measured here.** The sample path measured `longestWait` 17.4 seconds and the `?at=` endings about 20, because
walks and waits run several times too slowly without a graphics card. It must be measured on a machine with one.

**Florence's three sentences.** From the shout until "Next", Florence's band now holds `flSunSurprise`, `flSunKnew` or `flSunQuiet`, exactly as
written in `WORDS-WRITTEN.md` ("Proud test, round 3: the Sun Room ending"). As the plan says, they appear at the moment of the shout; in the ending
where Dad knew, the sentence therefore speaks of Juno's hands on her hips and Dad's grin about 3.6 seconds before those happen.

**Part 4.** The level's `play.mjs` now checks that every ending is in the Sun Room and, at the sample path's second run, that every face is at least
90 pixels; `game/play.mjs` takes a picture when "Next" shows (`5-ending-next`) and checks that the ending is in the Sun Room. The steps and pictures
keep their names. The sample path passed with no page errors (two runs, both surprises; "Pause" changed nothing; "Change the house and run it again"
led to a second run that ended in the Sun Room; "Skip the instructions" works): `levels/5-surprise-countdown/pictures/run-20261217-091448-sample/`.
`--idle` failed first only because its half hour did not reach 17:46 within 3 minutes; the wait was made 10 minutes and it then passed, a quiet
ending in the Sun Room (`run-20261217-094433-idle/`). `--off` passed, a quiet ending with nobody hidden and the key at 17:52
(`run-20261217-095953-off/`); its picture as the Sun Room opens caught the shout that follows the caught pose 1.4 seconds later, so the caught pose
in a real play is shown only by the code path and by `?at=sun-caught`. `BRIEF.md`, the first lines of `level.js` and `core.js` and the level's
`NOTES.md` were brought up to date, and `node --input-type=module --check` passes for both files.

**The whole play.** The joined game was played once at 1280 by 720, levels 0 to 6, in 64 minutes with no problems:
`pictures/run-20261217-100930-straight-0-6/`, contact sheet also kept as `pictures/r3-whole-play-sheet.jpg`. Surprise Countdown ended in the Sun
Room (a quiet ending, Nook held 7, the counts agree).

**For the design agent to look at.** On this slow machine one picture (`5-hide-long-4.jpg`) caught the moment of the shout with "SURPRISE!" already
up while the family was still below the table in the 0.35-second spring; on a fast machine this lasts only a few frames. While the Sun Room picture
shows in the ending where Dad knew, the picture is first entered through the dark without Dad having said anything in the hall, as the plan says.

## Round 4: small faults carried out (21 December 2026, cloud copy)

An Opus builder carried out "Round 4: small faults" of `PROUD-PLAN.md`, with no design decisions of its own.

**The address switch is gone.** Every repair that was behind `?r4` is now the pages' own behaviour, and `grep -n "r4\|R4"` over `levels/5-surprise-countdown/level.js`, `levels/0-opening/level.js` and `game/game.js` finds nothing. In level 5, Juno's button "Lights down. Everyone hide!" is given `position: absolute` itself and stands at the right under the hat's words; the said slip after Dad's question stands beside the round window (`{ beside: true }`); Dad's bubble in the Sun Room is placed 84 pixels up from the bottom of the picture (`dadSpot` keeps only its first number); at the shout Florence's band takes `sunSay(res)`, and when Dad owns up it takes `SAY_SUN.knew`. In level 0 the van of the ride is shown (`v.visible = true`). In the joined game the hub's hat is told `home(true)` once the party is done.

**The writer's words.** `SAY_SUN.knewShout`, `SAY_SUN.knew`, `SAY_SUN.quietMusic`, `SAY_SUN.quietCaught`, the three forms of `SAY.w25` in level 6, `SAY.flQuiet` in level 5 and `W.ride2` in level 0 were copied word for word from `WORDS-WRITTEN.md`, "Round 4: small faults". The rule for the quiet ending is the four lines of the plan (`sunSay`).

**The play scripts.** `open()` in the play scripts of levels 1, 2, 3, 4 and 6 now opens the page and then sets its size; one `--at` picture of each with `--size 1366x768` is 1366 by 768.

**Checked in pictures, 1280 by 720 and 1366 by 768.** Juno's button is at 941 to 1264 across and 150 to 206 down at 1280 by 720, and at 1027 to 1350 across at 1366 by 768, exactly as the plan's proof. The said slip is at 248 to 668 across and 88 to 192 down, and the window is whole. In the ending where Dad knew, Dad's first line is at 426 down (1280) and 474 down (1366), his second at 415 and 463, all on the cloth and clear of Pia's chin; the band holds `knewShout` from the shout and `knew` when "Next" shows. The quiet ending in which nobody hid (Juno's button never pressed, every other job done) shows `quietCaught`; `?at=ending-quiet`, `--idle` and the main switch pulled all show the old `quiet` sentence, because the last guest (and with the switch off, the balloons) is missing. No path of the play scripts reaches "only the music missing", so `quietMusic` has been read in the code but not seen in a picture. The house map after the party (`?map=6`) reads "Nook has 0 clues." with no clash at both sizes, and `?map=5` still reads both sentences, as does the hat in Nook's Clue Chain. The van is drawn in six of the ride's pictures and stands outside the porch steps' pictures.

**What did not pass on this machine.** Three other browsers were running at the same time, and the page's clock ran many times too slowly. Level 0's own play failed twice in the same place: it presses the map's sign 0.4 seconds after the arrival and the press is not taken, because the shared `world/arrive.js` was changed on 21 December (in chapter 2 Florence's sentence now comes at the start of the arrival, and the destination's sign pops only at the end); a press 8 seconds later starts the ride. Level 5's sample path failed twice waiting 60 seconds for the lights ask to close, and `--idle` and `--off` failed twice each waiting 240 seconds for the end; a separate probe without those time limits showed both routes reaching their endings after about 13 minutes with no page errors. The details are in the builder's report.

## Part 2 stage 1 carried out (27 December 2026, cloud copy)

An Opus builder carried out stage 1 of `PART-2-PLAN.md` ("rewards and ending"), with no design decisions and no words of its own. The creative play (stage 2) is not built, and the button "Continue Creating" is out of sight until it is.

**What the game has now.** An offer of Game 0 before a first title; the mission briefing card over the porch; the mission is complete at the end of Surprise Countdown, whose last button then says "Go on"; the ending in the brief's order (candles and Mission Debrief, three questions with the clue choice, the reveal, the farewell at the garden door, the world map); the postcard, the badge with its career sentence, and at 75 or more of the 100 the Discovery Stamp and the fact on the back of the postcard; the three choices when a finished game is opened; "My discoveries" and "Start a new game" with its question on the house map; read-aloud on the reveal, the briefing, the device and clue cards, the said slip and Juno's list. The old fact card, its envelope and its words are gone from the game.

**Where things are.** `rewards-data.js` holds the postcard, badge and fact; `rewards/` holds the pictures and `rewards/make.mjs`, which takes them again. In `game.js`, `ending()` runs the shared `closing()`, `begin()` decides what opens, `nightMap()` is the picture behind the reveal, the choices, "My Discoveries" and the replay question. The party level plays one piece of the ending with `?seg=debrief`, `?seg=debrief&from=questions`, `?seg=debrief&from=clues` and `?seg=farewell`, and tells the page `debriefed` and `asked`. The opening begins on the porch with `?journey=off` and writes the record.

**Small choices the plan does not name.**
- If the child leaves Surprise Countdown by the round map button after its half hour is kept and before pressing "Go on", the ending begins at once, as it would the next time the game is opened.
- The question of "Start a new game" stands over the ordinary house map, and not the night map, while the mission has never been completed, so that the party is not shown before the child has reached it.
- An attempt after the first that was left in the opening comes back on the porch, without the title and the ride.
- Behind the offer of Game 0 the house map's buttons and Juno's list are out of sight.
- In the postcard the camera's angle is 42 degrees (the plan gives 40, and allows up to 44), the row of lanterns stands behind the people so that four of them show, and Pia and Leo stand 0.14 higher so that their faces are whole.

**The scripts.** `play.mjs` now plays the new order (`--from 0 --to 5`), and has `--ending` (the ending alone) and a new `--closings`; the game's sample path now also asks three visitors, lights two trails, opens three device cards and opens two result pictures, as the levels' own sample paths do. The discoveries it earns are kept in `pictures/earned.json`. `part2-check.mjs` proves checks 1 to 8, 10 and 11 of the plan at both sizes. The party's `play.mjs` has `--seg-debrief`, `--from-questions`, `--from-clues` and `--seg-farewell` (with `--keep` and `--skip`), and the opening's has `--replay`.

**Checked in the cloud copy.** The game was played at 1280 by 720 in several runs that hand the device's memory on, and not in one sitting: the opening (`run-20261227-101036-straight-0-0`), levels 1 to 5 with the ending (`run-20261227-101741-straight-1-5`), then Guest Pass Dash again (`run-20261227-112208-straight-2-2`) and Surprise Countdown with the ending again (`run-20261227-113554-straight-5-5`), because the first sample path had earned only 65 of the 100 and so no stamp. The second time it earned exactly 75, with the stamp and the turned postcard. The ending alone passed at 1366 by 768, and `--closings` and `--careless` passed. `part2-check.mjs` passed every check at both sizes; its check 5 first failed at 1280 by 720 through a fault in the script, which was repaired and run again. `explorer/done-agree.mjs` and `house/nook-check.mjs` pass. The contact sheet is `pictures/part2-stage1/sheet.jpg`.

**Not proved or still open.** `count.cards` and `pass.needs` were not earned in those runs; both are now (next paragraph). The opening's own play still reports one problem, the camera turning 75 degrees a second in the ride against a limit of 40; it was measured at one or two pictures a second and nothing in the ride was changed; that limit is left alone on purpose. Leaving during the farewell brings the three choices, as the shared code decides, and not the farewell again. Behind the briefing card Juno is mostly hidden and the van is only partly seen, although the plan's test picture T4 asks for both beside or below the card. The party's whole route by its own script was not run again; its four pieces were.

**The three open points closed (27 December 2026, later).** `pass.needs` was a fault in the game and not in the script. A visitor's yellow ring goes down a little while it is pressed, so a press near the ring's upper edge ended on the visitor behind it; the browser then gave the click to the layer that holds both, and the visitor said nothing. Pop was lost this way, so only two of the three visitors were counted. `levels/2-guest-pass-dash/level.js` now takes such a press as a click on that visitor. The plan's rule (a third visitor asked) is unchanged. Played again in the game, `pass.needs` was earned (`run-20261227-144322-straight-2-2`), and the corrected script earned `count.cards` (`run-20261227-150154-straight-5-5`); neither run had a problem.

The own play scripts of levels 1 to 5 were run once more, one browser at a time. Guest Pass Dash, played before and after the repair, passed. Cake Smuggler and Surprise Countdown first stopped because their scripts wait too short a time for a machine that draws one or two pictures a second; the waits are longer now, off the Mac only, and both passed. Nook's Clue Chain and Secret Spill! played to the end with no page errors, but each still reports one problem, its count check: the longest wait and the first action come later than the script allows. Each level's `NOTES.md` recorded the same result before stage 1, and those limits were left alone. The opening's limit on how fast the camera may turn was also left alone.

## Part 2 stage 2 carried out (28 December 2026)

**What is built.** The Surprise Party Studio is a new folder, `levels/7-party-studio/`. The site build must copy it with the other levels. `core.js` holds the room, the people, the sounds and the kept world, `level.js` holds the tools, the helpers, Nook's hat and the shout, and `play.mjs` plays all of it with the mouse. It changes no other level and no shared file. The game page (`game.js`) opens it after Surprise Countdown as the first step of the ending, from "Continue Creating", and from the Explorer Passport by `?open=create`. It has no tag on the house map and never goes into the list of finished levels. `rewards/invite.jpg` is made from the studio's own room by `rewards/make.mjs invite.jpg`. The id `surp` is out of `CREATIVE_WAITS`. The two discoveries that spoke of comparing (section 3 of the plan) now need two ways with different numbers of clues, or two visitors with bands of different widths; `--discovery` in the play scripts of levels 1 and 2 shows both cases.

**What was chosen where the plan was open, or where a test picture did not pass.**

- The six lanterns hang nearer to each other, 0.55 lower than in Surprise Countdown and a little smaller. At their own places only three were in the picture, one of them under "Start again". They are a deeper orange with dark hoops, so that they do not look like yellow things that can be pressed.
- The room keeps a low light when no lantern hangs, so that the faces can always be seen. Each lantern adds light.
- Balloon places 1, 4, 6, 8 and 9 stand 0.6 to the side. The seventh place could not be moved clear of the cake, so it has no ring; there are nine places.
- The rings of the two strings of bunting stand along each string and not at its middle, because the middles cross each other in front of the faces.
- Pia and Leo stand 0.14 higher, as in the postcard, so that their whole faces show.
- Test T3 did not pass with a rail 220 pixels wide: the five helpers needed 540 pixels of height and there are 444. The helpers' panel is 284 pixels wide, which stops just before Granny Wren's face. The other two rails are as planned.
- The ten sugar flowers sit on the side of the cake that is seen from the doorway. In the house they go all round it, so some clicks on the ring would have shown nothing.
- Florence says nothing while everybody hides, because the tools that her sentence speaks of are out of sight then.
- A child who closes the page during the creative play of the ending comes back at the debrief, as the shared `closing()` does in every game. The studio is then behind "Continue Creating".
- The word "SURPRISE!" is not read aloud by a button, and the shout can be pressed as often as the child likes.
- The shared `folk.headTop()` gives a point above the head for the large heads (it counts the head's scale twice). It was not changed; the studio works out the place itself.

**What is not done.** The two small buttons of the blinds have drawings and no words, because no document gives them (`WORDS-NEEDED-STAGE-2.md`). Nobody has judged the tune, the cheer or the smoothness of the shout.

**What was checked.** One browser at a time, in the cloud copy. `levels/7-party-studio/play.mjs` passed with every tool, the helpers, the shouts, "Start again", leaving, the Passport and the replay question, in one run at 1366 by 768 and in two runs at 1280 by 720. In `part2-check.mjs` all 48 checks passed at 1366 by 768. At 1280 by 720 checks 4 to 11 passed in one run and checks 1 to 3 in the run before it, which was stopped to correct check 4. `play.mjs --ending` went from the studio through the debrief, the questions, the reveal and the farewell to the world map, and opened again on "Continue Creating". The two `--discovery` routes, `house/nook-check.mjs` and `explorer/done-agree.mjs` passed. Levels 0 to 5 were not played whole again, so `pictures/earned.json` is from the last whole play. The contact sheet is `pictures/part2-stage2/sheet.jpg`.

## Part 2 stage 2 review carried out (29 December 2026)

An Opus builder carried out the section "Part 2 stage 2: Surprise Party Studio" of `PROUD-PLAN.md`, with no design decisions and no words of its own. The new sentences and labels are copied from "Stage 2 review additions" in `PART-2-WORDS-WRITTEN.md`. Only `levels/7-party-studio/` and one line of `game/part2-check.mjs` were changed.

1. **The Helpers tab: done.** There are five large buttons with one open at a time, and no paper box. With the tallest helper open the rail ends well above the band at both sizes, and no button is within 12 pixels of a face, so none of the fallback sizes was needed.
2. **The tick on what is chosen: done, with one difference.** On the two buttons of the blinds the tick stands at the right, because the plan puts the drawing in the place of the tick. The dark bar along the foot of an open tab and of the tool in the hand joins the button's dark edge, so it looks like a thicker lower edge.
3. **The words of the blinds: done.** Each label takes two lines.
4. **Florence's sentence for each tab and tool: done.**
5. **The clue card and the cake: done.** A card that flew to the hat closes after 4 seconds, and the card of the shout flies when the tools are back. A card that the child opened from the hat closes at the next click anywhere; before, only a click on a tab or a tool closed it.
6. **Each balloon and hat keeps its colour: done.** Two small choices were made. "Undo" leaves the ticked colour of the balloons and hats as it is, because choosing it was no step; undoing "Start again" brings everything back. A ticked colour is kept on the device with the child's next change. `rewards/invite.jpg` was not made again; it still has cream balloons, which the studio no longer has.
7. **The name over the head and the hop: done.** With a paper hat, the name stands above the tip of the hat. For somebody in the back row it then lies over the bunting.
8. **The blinds and the record: done as built.** The blinds are inside the picture: the closed cloth covers the glass roof along the top. The record player is not seen, because the dark side of the bookcase stands in front of it; its record turns, and nothing else was added.
9. **The small button beside a hat: done.**
10. **The sounds and "Undo" for the helper buttons: done.**
11. **`play.mjs`: done.** It proves everything the plan lists. Check 9 of `part2-check.mjs` now expects the balloons and hats of an older saved world to come back in the colour of their kind.
12. **The pictures: done differently.** They are in `pictures/part2-stage2-r1/`, the folder named in the builder's task, with `1366/`, `1280/`, `moments/` and the contact sheet `sheet.jpg`. The open cards and the confetti pass too quickly for the play script on this machine, so they were taken in a slowed run and are in `moments/`. In these the card has closed, but the time was not exactly five seconds.

**Checked.** `play.mjs` passed with 0 problems and no page errors at 1280 by 720 and at 1366 by 768. `part2-check.mjs --only 9` passed at 1366 by 768; its other checks were not run again. In one picture (`1366/11-...`) "Undo", "Start again" and Nook's hat are missing. The same moment at 1280 by 720 and again at 1366 by 768 shows them, so this looks like a fault of that one picture, but its cause was not found. A `part2-check` run that was started by mistake was stopped and left three pictures in `pictures/part2-check-20261229T023401/`. Sound, the smoothness of the hop and of the blinds, and the studio inside the whole ending were not judged.

## Small faults carried out (30 December 2026)

An Opus builder carried out the section "Small faults: repair plan (30 December 2026)" of `PROUD-PLAN.md`, with no design decisions and no words of its own. No shared file was changed.

1. **The record player in the Surprise Party Studio: done with the first values.** The bookcase is not drawn in the studio, and the record player stands at half size on the table's east end, right of the cake. Every ring of every tool is whole, and the ten balloons are free of it, so no fallback was needed. The horn's scale reads 1 with Nook's speakers and changes from moment to moment with the record player chosen. Whether that movement looks right needs a person.
2. **The invitation picture: done.** `rewards/invite.jpg` was taken again, 800 by 450. Every balloon is violet and the eight faces are whole. The picture's wider view cuts the record player at the right edge, which the plan allows. A release must send the `rewards` folder to Cloudflare's KV again.
3. **The gift tags on the house map: done.** The computed `text-shadow` of all six tags is `none`, by day and at night, for played, open and locked tags.
4. **The finished map's sentence: done.** W4b is copied word for word from `PART-2-WORDS-WRITTEN.md`. W4 stays while a job waits, and W5 still comes first when Nook holds 12 clues.

**Two changes to `play.mjs` only.** In Nook's Clue Chain the script now waits longer for the clue cards on the rail on a slow machine; it had given up after four seconds. Behind the three choices it now expects Florence's new shared sentence ("You have finished this mission. Now you can choose what to do next."), which another builder added to `explorer/` the same day; before, it expected an empty band.

**Checked, with no page errors in any run.** `part2-check.mjs` passed all 96 checks at both sizes. The game was played whole at 1280 by 720 in joined parts: the opening and level 1, then levels 2, 3, 4, and 5 with the ending. Several parts were run again because the machine ran out of memory and closed the browser. The last part reported one problem, the old expectation of an empty band named above, and was not run again after the script was corrected; `play.mjs --closings`, which checks the same three choices, then passed. The studio's `play.mjs` was run at both sizes, and part 3 once more at both. It passed everything except its line "the card opens": after the shout in all four runs, and once also after a choice. The card stays about four seconds and the script looks too late on this busy machine. A separate check that recorded the page itself saw the hall speaker's card open after the shout and close 4.3 seconds later, and the clue count is right.

Pictures: `pictures/small-faults-r1/`, with the contact sheet `sheet.jpg`.

## The engagement round (1 January 2027)

What was built and checked is in `ENGAGE-NOTES.md`, and the open points are at the end of `QUESTIONS.md`.
