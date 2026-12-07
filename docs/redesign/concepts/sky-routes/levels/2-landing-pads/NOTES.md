# Landing Pads: notes

This is step 2 of Sky Routes, built from `BRIEF.md` in this folder, on the shared town (`../../district/`) and the level kit (`../../../level-kit/`). Every word a child reads is copied from the brief, and all of them are placeholders. After the brief's build passed, Part B of `../../LOOK-AND-FEEL-UPGRADE.md` was carried out in this folder, as `../../BUILDER-RULES-FEEL.md` asks.

## How to run it

Serve `docs/redesign` and open `concepts/sky-routes/levels/2-landing-pads/index.html`. The play script does this itself on port 8823 with the pre-installed Playwright Chromium and software WebGL:

- `node play.mjs` plays the brief's sample path with real mouse drags and clicks, and saves pictures in `pictures/play/`.
- `node play.mjs --again` adds a third try (site 7 in place of site 6), shows the second try again and keeps it, with pictures in `pictures/play-again/`.
- `node play.mjs --sites 247` (or `--sites 568`) is the second check: the pads go to those three sites, the parcels are sent once, and the result rows are printed (`pictures/sites-247/`).
- `node play.mjs --speed 0.25` plays the sample path in slow motion, so that the short moments of Part B can be caught in pictures (`pictures/moments/`).
- `node play.mjs --size 1024x768 --at "name::at=result&pads=845&tried=258,136,247::8000"` saves single pictures of later steps in `pictures/check/` and checks the fit.

For checking only, the address takes `?at=send|result|built&pads=NNN`, `?tried=NNN,NNN` and `?hold=0` (a pad held, so that the rings and names show). `?speed=2` plays everything faster.

- `node proof.mjs` makes the proof pictures for the repairs after the played review, at 1280 by 720, in `pictures/review-repairs/`. Every press, move, release and click in it is a real mouse action at a pixel position; it asks the page only where things are and whether any sign covers what it must not. It draws a small arrow where the mouse is, because a screenshot does not show the pointer.
- `node proof2.mjs` makes the proof pictures for the second round of repairs in `pictures/review-repairs-2/` (`--size 1024x768 --only A` for another size). Each drag aims once before the press, then presses, moves in steps and releases, and the script reports whether the camera moved between the press and the release.

The contact sheets are listed below, under "The contact sheets".

## The four counts

In the run after the third round of repairs for the played review (7 December 2026), the sample path printed `moveOn` 1, `decisions` 5, `longestWait` 9.5 seconds and `firstAction` 1.4 seconds, and `--again` printed 1, 6, 9.5 and 1.3. Before that, after the second round (6 December 2026), the sample path printed 1, 5, 9.4 and 1.2. The limits are 6 or fewer, 5 or more, 12 or less and under 30, so all four are within them. In the second round `--again` printed 1, 6, 9.7 and 1.5, the slow-motion run printed 1, 5, 9.3 and 1.2; `--sites 247` printed 0, 3, 9.8 and 1.5; and `--sites 568` printed 0, 3, 9.6 and 1.3. The time a low view is held for a picture (a check-only hold, see `QUESTIONS.md` item 34) is not counted in the longest wait. Every run ended with no page error, and the fit check found nothing cut or small at 1280 by 720, 1280 by 680 and 1024 by 768.

## The brief's "finished" checklist

- The level opens with the pads ready to drag, and there is no screen with only words and a button. Checked in `01-opening`.
- A pad can be dragged, dropped, moved and taken back, and the click-then-click way works. Dragging, dropping and moving were played by the script with real mouse moves. Taking a pad back to the tray and the click-then-click way were written and tried in pictures with `?hold=0`, but no script plays them from start to finish.
- All eight rings can be seen and reached, and no name sign covers another site or a face. Checked in `04-second-pad-held` and `pictures/check/test-names.jpg`, and at 1024 by 768 and 1280 by 680. Pads on the school and Market Hall roofs hang over the roof edges (question 3).
- The walks on the signs match the table and change at once. The script prints the signs after each set of drags, and they match the brief's table for sites 1, 5, 8, then 1, 6, 3, then 1, 7, 3, and for 2, 4, 7. The number rolls to its new value in 0.3 seconds.
- Sites 2, 4, 5 and 8 each show their own event and sentence; sites 1, 3 and 6 give three ticks; the result differs when the pads differ. The sample path gives three crosses for 1, 5, 8 and three ticks for 1, 6, 3; `--again` gives a dash for the walk with 1, 7, 3; `--sites 247` gives a cross for the walk (Hill Homes and Lakeside Homes), a cross for quiet (the school) and a cross for the safe sky (the aeroplane). The events were seen in pictures: herons (`08`), loud by Old Town's windows (`10`), the school and the aeroplane (`pictures/sites-247/`).
- Marks are shapes as well as colours, and each comes after its picture and sentence. The marks are the kit's tick, dash and cross, and in each row the picture shows first, then the sentence, then the mark (`11-rows-arriving`).
- Trying again works any number of times, earlier tries can be shown again, repeats are twice as fast, and no button in the list is cut. Checked with `--again` and with four tries in `pictures/check/`. The second sending took about 7.5 seconds of real time on this machine, with stops for pictures.
- The pads in `built` and in the record are the ones on show. After showing the second try again and keeping it, the record holds `pads: [1, 6, 3]` and `built` shows them.
- The counts are within their limits (above).
- Every sentence is word for word as in the brief; nothing is cut at the three sizes; no text is under 14 pixels. The fit check found nothing cut or small at 1280 by 720, 1280 by 680 and 1024 by 768, on the opening, the result with four tries and `built`. The kit's own trial label shrinks to 11 pixels in small windows (question 13).
- `play.mjs` and `play.mjs --again` run through with no page error.

## Part B: the look and feel

Each line of Part B's checklist, with the picture for it. The pictures in `pictures/moments/` come from the slow-motion run; the others from the normal run.

- **A camera move half-way, and no step change is a cut.** The dive into the model is caught half-way in `pictures/moments/18-built-dive.jpg`, passing low over the hospital. Every change of step inside the table view keeps the camera and fades the band's words in over 0.4 seconds. Not shown in a picture: the camera's slow drift of half a degree, which stops while a pad is held.
- **A press shows the swell and the ring of sparks.** `pictures/moments/02-press-swell-sparks.jpg` shows the pressed pad swelled and glowing; the eight sparks are small at this camera and hard to see.
- **A drag, a drop, and a wrong drop.** `04-second-pad-held` shows the pad lifted and tilted, its shadow, and the glowing rings with their names. Within 9 units of a free site the pad is pulled on to it. A drop lands with a soft knock, a ring of dust and the note. `13-wrong-drop-springs-back` catches the pad on its way back along a curve; at this size the curve is hard to see in one picture.
- **A close call.** There is none in this level.
- **A good result.** `16-good-wave` (in both runs) catches the wave of warm orange light running out from the Sky Tower over the model; the groups it passes jump and wave, and the playground children raise their arms.
- **Result rows.** `11-rows-arriving` shows the first rows whole and the last still to come.
- **A landing.** `06-landing-dust-lights` shows the first drones down on the Hill Top pad. The dust ring and the running rim lights are small at this camera. Not done: the rotors slowing and the shadow closing up, because the shared drone gives no way to slow its rotors.
- **The first picture fades in from sky blue, and no picture is white or blank.** The page behind everything is sky blue and fades out over 0.4 seconds after the first picture is drawn. No picture of the play-through is white or blank. I did not take a picture of the fade itself.
- **The moments of wonder of Landing Pads.** (1) The model lit like a model: the board darkens towards its rim and the floor is lighter in a pool round the board (every table picture, for example `01-opening`). (2) A pad set down starts its rim lights, and the walk of its neighbourhood draws itself as a dotted line that one walker follows (`03-first-pad-walk-draws`; the Hill Homes walk is very short, so the line is hard to see there). (3) Neighbours who get a short walk jump and wave; the herons, if disturbed, rise and circle the lake (`08-herons-disturbed`, with the speech sign, the red tint round the edge and the camera's lean). (4) At "Your pads are built" the camera dives into the model, the table's rim falls away, the dark floor fades into the sky, and the land beyond the town rises into place (`pictures/moments/18-built-dive.jpg` and `19-built-sky-opens.jpg`, ending in `20-built-end.jpg`).
- **The four counts** are the same as before the upgrade (above).
- **Sounds.** No sound was heard by a person. The level calls the kit's notes, the shared `thud`, `whoosh`, `alert`, `bell`, `flap` and `hum`, and its own notes for the marks, but the pictures cannot test them. The shared town has no `ambience` yet, so the air layer is missing, and there is no music in the level on its own.

## Decisions the brief did not cover

They are listed with what I did in `QUESTIONS.md`, numbers 1 to 17. In short: the board's size and place; the camera's window moved down and its angle widened to fit the band; the large pads left at the brief's size; the groups moved a little so that no figure stands on a pad; the site names, group signs, speech signs and Depot sign placed by hand, the last two on the floor with lines; which groups walk to the Depot; sending by click in `send`; Florence's words when a pad goes back to the tray; walkers climbing to roof pads; and, for Part B, the level's own rim lights, the drawn walk on placing and the shape of the wave of light.

## The repairs after the independent review (6 December 2026)

The reviewer ranked this level the weakest of Sky Routes: a small model on a flat blue background with no room and no people. I carried out every repair in `../../DIRECTOR-AFTER-REVIEW.md`, and each is listed with its details in `QUESTIONS.md`, items 27 to 35. The shared town's round of day light and no-fly glass, recorded in the district README at 01:09 on 6 December, is in every picture below.

- **The room at the top of the Sky Tower.** The model now stands on a wooden table in a warm room with a light wall, a large window on to the sky and the town, and warm light from the left. Three people stand behind the table: the grandmother, a friend and a crew member. They react: the nearer grown-up points to a place when a pad is set down, they cover their ears or look worried when a pad disturbs someone, they shrug at a result with crosses and cheer at one with all ticks. Pictures: `pictures/play/01-opening.jpg`, `05-three-placed.jpg` and `19-result-second-try.jpg`.
- **The model at about 70 per cent of the width.** The camera is lower and closer, and the board fills about 70 per cent of the window at 1280 by 720 (`01-opening.jpg`).
- **Two-second low views when a place's drones land.** When a pad is sent, the camera glides down to the people of that place for about two seconds while the first drone lands and they react, and then glides back to the table. Pictures: `06-close-landing-dust-lights-held.jpg` (Hill Top), `08-close-herons-fly-up-held.jpg` (the lake), `10-close-old-town-ears-held.jpg` (Old Town), `16-close-lakeside-again-held.jpg`, and the eight places in `pictures/check/sheet-low-views.jpg`. The figures are about 100 to 175 pixels tall in these views.
- **At most four signs.** Never more than four signs show at once, in the order speech, "Send parcels here", site names, then the walk signs that have just changed or are under the mouse, then the Depot sign.
- **The three checks as small flags on the table.** On the result, three small flags pop up one after another at the front of the table, each with its name and the tick, dash or cross as a shape. They are hidden on every other step (`13-result-first-try.jpg` and `19-result-second-try.jpg`).
- **The corner label.** It now reads "This is a trial level. Its words are placeholders."
- **The four identical pictures of the closing flight.** The flight was fine; each picture takes 4 to 8 seconds on this machine and the flight takes 3.2 seconds, so all four were taken after it had ended. The play script now holds the flight at three points for the pictures (`20-built-rise-held.jpg`, `21-built-over-the-roofs-held.jpg`, `22-built-dive-down-held.jpg`) and then lets it end (`23-built-end.jpg`). The last two look alike because 0.85 of the way is close to the end.
- **Repairs found in the pictures.** Overlapping "Send parcels here" signs now step sideways; signs can no longer be selected as blue text by a drag; the flags no longer stay after "Move the pads and try again"; the walk card no longer cuts "12 minutes" at 1024 by 768; and a race in the check-only hold that stopped the `--sites` runs is repaired.

## Round 3: the director's decisions on the two reservations (6 December 2026)

The director accepted both reservations of round 2 and decided how to repair them. Each is listed with its details in `QUESTIONS.md`, items 36 to 39.

- **The people.** Nobody stands behind the middle of the model any more. The crew member stands at the left end of the table and the grandmother and her friend at the right end, turned three quarters towards the model and seen from about the waist up, with heads about 75 to 85 pixels wide. The table is now at their waist height. Pictures: every table picture on `pictures/play/sheet.jpg`, for example `01-opening.jpg` and `19-result-second-try.jpg`.
- **The window.** It shows a soft blue sky with far hills, three soft clouds that drift, and now and then two small drones passing far off. The green patterned fields and roofs are gone, and the room's browns and creams are a step quieter, so the model is the brightest and most colourful thing. The warm light from the left stays.
- **The camera.** A little higher and nearer; the model is larger in the picture, and the flags on the result stay inside it.
- **Question 15.** Only the pad's own lights run; the level's halos are dropped.
- **The band** at 26 to 28 per cent was accepted by the director, and no words changed.

## The repairs after the played review (6 December 2026)

The independent reviewer who played the joined game found three faults in this level (REVIEW-played.md, faults 1, 3 and 13). The repairs are described in `QUESTIONS.md` items 40 to 43, and the proof pictures are in `pictures/review-repairs/` with the sheet `pictures/review-repairs/sheet.jpg`. In short:

- The closing camera searches for a clear view round the first pad. The six sites that can come first in a set of three were each pictured at the end (two of them, sets 8-3-2 and the reviewer's 3-2-4, by playing the whole level with the mouse), and none has a tree or building in front of the camera.
- The held pad stays under the pointer (2 to 3 pixels away in every proof picture) and comes forward in front of a building that would hide it. The ring it would land on swells and turns paler. Names stand beside their rings and never on a ring, on the held pad or on another name. The Hill Top green ring shows through the hospital. A missed drop or a missed click makes Florence say how to place a pad, and the opening says that a click on a pad and then on a ring also works. These words are placeholders.
- On the result a speech sign moves back across the floor until it covers no flag and no other speech sign, and a "Send parcels here" sign stands beside its own pad without covering any pad or another sign.
- Proof pictures 01 to 14 were taken after the last change. Pictures 15 to 25 were taken one change earlier, before speech signs were also kept off each other on the result; that change touches only the speech signs on the floor, and the check found no overlap in those pictures.
- A check in the page (`window.sky.clashes()`) looks for every such overlap; it found none in any proof picture, nor on four results at each of the three window sizes.

## The second round of repairs after the played review (6 December 2026)

The independent reviewer played again ("Second play, after repairs" in REVIEW-played.md, items 3 and 13). The repairs are described in `QUESTIONS.md` item 44, and the proof pictures are in `pictures/review-repairs-2/` with the sheet `pictures/review-repairs-2/sheet.jpg` (made by `proof2.mjs`). In short:

- The camera holds completely still from the press on a pad until it is let go, and from a click that picks a pad up until a ring is clicked. It no longer leans in after a pad is set down either. Every drag in `proof2.mjs` is made as a person makes it: the target is looked at once before the press and never again, then the mouse is pressed, moved in steps with pauses, and released. The camera's position, turn and angle are compared at the press, at every step and just before the release.
- Every free ring's name shows while a pad is held. A name stands right beside its ring when there is room; otherwise it stands further out, joined to its ring by a thin dark line. A name always stands over the board or the table, and never across another name's line. The check in the page (`window.sky.clashes()`) now also reports a name that is missing or that is not over the board or the table.
- A click on a placed pad picks it up, and a click on a ring then moves it. The parcels are sent with the "Send parcels here" buttons, which are hidden while a pad is held and never stand on any pad. `play.mjs` and `proof.mjs` now send by those buttons. A button keeps its place while that place stays clear, so it does not move away as the pointer comes to it, and a walk sign that would lie on a button waits out of sight. The proofs found one more fault, now repaired: in the first frame after a sending, a button that came back into sight was drawn far from its pad (on this slow machine for half a second), so the next click missed it; such a button now waits that one frame out of sight.

## The third round of repairs after the played review (7 December 2026)

The independent reviewer played a third time ("Third play" in REVIEW-played.md, new faults 4 and 6). The repairs are described in `QUESTIONS.md` item 45, and the proof pictures are in `pictures/review-repairs-3/` (made by `proof3.mjs`, at 1280 by 720 and in the folders `1024x768/` and `1280x680/`). Every ring name is joined to its ring by a line, the rings are larger and have a dark edge, and the "Send parcels here" buttons keep clear of speech bubbles. `proof3.mjs` is `proof2.mjs` with two additions: the first pad is placed by a click on the pad and a click on the middle of its ring, and after each sending the page is checked twice a second for six seconds for a button on a speech bubble or a pad. The page's own check (`window.sky.clashes()`) now also reports a name without a line and a button on a speech bubble. On 7 December port 8823 was in use by another piece of work, so these runs used `PORT=8824` (both `play.mjs` and `proof3.mjs` read `PORT`).

## The contact sheets

- `pictures/play/sheet.jpg`: the sample path, all 23 pictures.
- `pictures/play-again/sheet.jpg`: the path with a third try and the second try shown again and kept.
- `pictures/sites-sheet.jpg`: the two second checks, sites 2, 4 and 7, and sites 5, 6 and 8, each giving three crosses for different reasons.
- `pictures/moments/sheet.jpg`: the slow-motion run.
- `pictures/check/sheet-fit.jpg`: the opening, two results and the end at 1024 by 768, 1280 by 680 and 1280 by 720.
- `pictures/check/sheet-low-views.jpg`: the low view of each of the eight places.
- `pictures/review-repairs/sheet.jpg`: the proofs of the repairs after the played review.
- `pictures/review-repairs-2/sheet.jpg`: the proofs of the second round of repairs (the still camera, all the names with their lines, the send buttons and moving a placed pad by clicks), at 1280 by 720, with parts of it at 1024 by 768 and 1280 by 680 in folders of their own.

## The proud test, round 3 (after the director's decisions)

1. **Is the level long enough?** Yes, as in round 2: three pads to place, a low view at each sending, the result on flags and in the band, as many tries as the child likes, and the flight over the roofs (`pictures/play/sheet.jpg`).
2. **Does it need more activities or scenes?** No.
3. **Am I proud of my work?** Yes. The two reservations of round 2 are repaired: the people now stand at the ends of the table as people, not as large faces over the model, and the window shows a real sky with far hills, drifting clouds and passing drones. The model is the hero of every table picture (`01-opening.jpg`, `19-result-second-try.jpg`).
4. **Am I impressed by the experience a child will have?** Yes. The table scene now reads as a planning room high above the town, with a family and a crew member round a model that the child changes, and each sending goes down among the people of the town. What I could not judge is how it feels in motion and with sound.

## The proud test, round 2 (after the independent review)

1. **Is the level long enough?** Yes. The child places three pads, sends the parcels and sees a low view at each place, reads the result on the table and in the band, moves the pads and tries again as often as they like, and ends with the flight over the roofs. The sample path takes 5 decisions and the path with a third try takes 6 (`pictures/play/sheet.jpg`).
2. **Does it need more activities or scenes?** No. The low views add a scene to every sending without adding a step, and adding activities would be a change to the steps, which is not mine to make.
3. **Am I proud of my work?** Yes, with two reservations. The level is now a scene in a room with people, warm light and a model that fills the window, and each sending visits real people in the town (`06`, `08` and `10` on the sheet). The reservations: the people behind the table show mostly their heads and shoulders, because the table hides their bodies, so they read as large faces peering over the model rather than as people doing something; and the window behind them is a painted picture rather than the real town.
4. **Am I impressed by the experience a child will have?** Mostly. The low views and the cheer at the good result are the strongest moments. It is held back by the band, which takes about 26 per cent of the window at 1280 by 720 with one try and about 28 per cent on the result, above the 25 per cent the direction hopes for, and by the figures on the table, which are still small until the camera goes down to them.

I cannot honestly give a plain yes to questions 3 and 4 while those points stand, and the changes that would remove them (moving the people round the table, a real window view, shorter words in the band) are decisions of story, look or words, which are in `QUESTIONS.md` for the director.

## What is still weak

- At 1024 by 768 the grandmother and her friend are cut by the right edge of the picture.
- When a pad is held over the Hill Top green, the hospital hides the ring under it; the name "Hill Top green" and the pad itself show where it will land. The held pad, seen from the table, is thin and edge-on when it is far back on the hill. Because the camera no longer leans in, the rings at the back of the table stay small while a pad is held, and the names of the back rings often need a line.
- In the table view the pads are small, so a "Send parcels here" sign that stands to the side of its pad can be read as belonging to a neighbouring pad.
- The people's reactions (pointing, covering ears, shrugging, cheering) last 1.4 to 2.4 seconds, and the pictures on this machine take 4 to 8 seconds each, so no picture of this round catches one.
- The low view of the Hill Top stays higher than the others, because the hospital and trees close it in.
- The figures on the model itself are still small in the table view; their reactions read only in the low views.
- The window's sky is painted, not rendered from the shared town's sky.

## What I did not check

- I heard no sound, so I did not check the sounds of the room, the drones or the cheer.
- I did not see the low views move: on this machine they can be pictured only when held, so their smoothness and their two-second length were not seen by eye.
- I played the click-then-click way from the tray and for a placed pad, but not taking a pad back to the tray by clicks.
- I did not check the level inside the joined game, or the `?next=` button.
- I did not measure the frame rate.
- I did not catch the passing drones in the window or the drift of its clouds in a picture; both were written and run with no page error, but not seen.
