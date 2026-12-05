# Landing Pads: notes

This is step 2 of Sky Routes, built from `BRIEF.md` in this folder, on the shared town (`../../district/`) and the level kit (`../../../level-kit/`). Every word a child reads is copied from the brief, and all of them are placeholders. After the brief's build passed, Part B of `../../LOOK-AND-FEEL-UPGRADE.md` was carried out in this folder, as `../../BUILDER-RULES-FEEL.md` asks.

## How to run it

Serve `docs/redesign` and open `concepts/sky-routes/levels/2-landing-pads/index.html`. The play script does this itself on port 8823 with the pre-installed Playwright Chromium and software WebGL:

- `node play.mjs` plays the brief's sample path with real mouse drags and clicks, and saves pictures in `pictures/play/`.
- `node play.mjs --again` adds a third try (site 7 in place of site 6), shows the second try again and keeps it, with pictures in `pictures/play-again/`.
- `node play.mjs --sites 247` is the second check: the pads go to sites 2, 4 and 7, the parcels are sent once, and the result rows are printed (`pictures/sites-247/`).
- `node play.mjs --speed 0.25` plays the sample path in slow motion, so that the short moments of Part B can be caught in pictures (`pictures/moments/`).
- `node play.mjs --size 1024x768 --at "name::at=result&pads=845&tried=258,136,247::8000"` saves single pictures of later steps in `pictures/check/` and checks the fit.

For checking only, the address takes `?at=send|result|built&pads=NNN`, `?tried=NNN,NNN` and `?hold=0` (a pad held, so that the rings and names show). `?speed=2` plays everything faster.

The contact sheet of the sample path is `pictures/play/sheet.jpg`.

## The four counts

In the last run after Part B, the sample path printed `moveOn` 1, `decisions` 5, `longestWait` 9.9 seconds and `firstAction` 1 second (before Part B: 1, 5, 9.3 and 0.7); the limits are 6 or fewer, 5 or more, 12 or less and under 30. `moveOn` is 1 because the sample path ends on "Keep these pads" and the picture of `built`, and does not press the last button. The longest wait is measured from the last click that sends parcels to the result, and so includes the 5 seconds of the sending and the 4 seconds of the walk to the Depot. `--again` printed 1, 6, 9.9 and 1.4, and `--sites 247` printed 0, 3, 9.6 and 1.1. The longest wait varies by about half a second from run to run on this machine.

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

## What is still weak

- The figures are only about 15 pixels tall at the brief's camera, so their reactions (cheering, covering ears, shrugging, jumping) are hard to read.
- On the result screen the band takes nearly half the window and the model is small.
- Several Part B effects are small at this camera: the sparks, the dust rings, the rim lights and the drawn walk of the Hill Homes. They are there but do not catch the eye the way the owner's standard asks.
- The walkers at 3 times their size pass through buildings.
- The dive at the end passes very close over the hospital roof on its way to the Hill Top pad.
- The shared town's upgrade (Part A) was not in when this was built. When it comes, the level's own rim lights may double the shared pad's lights (question 15), and the way the level hides the land beyond the town for the table may need checking again.

## What I did not check

- I heard no sound.
- I did not play the click-then-click way or taking a pad back to the tray from start to end in a script.
- I did not check the level inside the joined game, or the `?next=` button.
- I did not take pictures of the camera's drift, the hover glow, or the fade-in from sky blue.
- I did not measure the frame rate.
- Two pictures of the play-through (`10` and `15`) caught Florence's box empty, at the moment her new words were fading in over 0.4 seconds. The words are there a moment later.
