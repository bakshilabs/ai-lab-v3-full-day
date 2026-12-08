# Rain on the River: builder's notes (7 Dec 2026)

This is level 3 of Wildlife Detective, built from `BRIEF.md` on the shared reserve (`../../reserve/`, which was not changed) and the level kit. Every word a child reads is a placeholder, and the corner label says so. Florence is never wrong: the wrong answer comes from Buoy 3's sensor, which is wrapped in weed.

## What is in the folder

- `index.html`, `level.js`, `level.css` and `props.js` make up the level. `props.js` holds the things only this level needs: the test bench, the three testers, the test stand, the river rack with its six slots, the crate of bottles, the curtain of drops off the awning and the picture of the buoys on the lab's screen.
- `play.mjs` plays the sample path with real mouse presses. `--again` adds the "Take more samples" path, and `--size=WxH` sets the window. It also loads the level in a frame and checks that the messages `{wildlife:'end'}` and `{wildlife:'next'}` arrive.
- `mouse.mjs` plays three times: carefully at 1280 by 720 using two clicks instead of drags, carefully at 1024 by 768 using drags and the "Take more samples" path, and carelessly (pressing in the wrong places, double presses and early presses). It saves a picture at every press and release and checks for words smaller than 14 px or cut off.
- `shot.mjs` renders single steps by address (for example `?at=bank&p=S4`), and `sheet.mjs` makes contact sheets.
- `probe.html`, `probe.js`, `probe.mjs`, `where.mjs` and `where2.mjs` were building tools for finding places and camera positions. They are not part of the level and can be deleted.
- The contact sheets are `pictures/sheet.jpg` (all pictures, 56) and `pictures/play/sheet.jpg` (the 38 steps of one play with the "Take more samples" path).

## The four counts (from `play.mjs`, speed 1)

- Moving on without a decision ("Back to the lab", "Go on", "See the whole rack" and similar): 4 presses on the sample path including the reserve map button, and 5 with the "Take more samples" path.
- Decisions (where to sample, which check to make on Buoy 3, which answer to trust, where to sample again): 12 on the sample path and 15 with the "Take more samples" path.
- The longest wait with nothing to do is 3.2 seconds (the glide from a bank back to the lab deck).
- The first action is possible about 4.1 seconds after the level opens (after the 1.3 second look at the buoys' screen and the 1.6 second glide to the deck).
- The script plays the path with instant decisions in 193 seconds. With reading and thinking time, I estimate a careful child takes about 6 to 7 minutes, against the 7 minutes in the brief. I did not time a real child.

## What I checked

- The whole level from start to end with real mouse presses at 1280 by 720, at 1280 by 680 and at 1024 by 768, with both drags and two clicks, and a careless play. All three mouse plays reached the end with no page errors, and the script found no words under 14 px and none cut off.
- The record `wildlife.v1` is written at each step, including the samples, the water readings, the untested places, Buoy 3's checks and which answer the child trusted. The messages `end` and `next` arrive in a frame.
- Florence's speech box keeps at least 300 px at 1024 by 768 (pictures `shot/deck-1024x768.jpg` and `shot/result-1024x768.jpg`).
- Yellow fill is only on things that can be clicked: the buttons, the dipper handle, the bottle and Buoy 3's plate when it can be dragged. The guess plates on the buoys and the band names are white or violet, not yellow.
- I looked at every picture on both contact sheets and at the main steps at full size.

## What I did not check

- Sound. The beeps and the reserve's rain and river sounds are called, but I cannot hear them here.
- Smooth movement. The renders use a software graphics path on the Mac's browser tool; I saw single frames, not motion at full speed on a classroom computer.
- The level inside the joined Wildlife Detective game and the reserve map after it. I only checked that the messages leave the level.
- Reading by a real child, and whether the placeholder words are clear enough.

## What is still weak

- The river scientist is too large and blocky at the left of the bench and rack views. His face is cut by the frame, and in the result picture his speech box covers the first tube's temperature chip ("14°" shows as "4°"). He reads as a big block rather than a person helping the child.
- The buoys' screen is only seen in the short opening. In the rack view, "Ask Buoy 3 again" blinks Buoy 3's plate over the rack, but the screen itself cannot be seen redrawing.
- The rack view is busy. The six slot names, the three band names, the temperature chips, the guess plates and Florence's speech all share one picture. Every word is readable, but the eye does not know where to start.
- The painted band words on the oxygen tube's backing ("Too little for fish") are partly hidden behind the tubes. The white plates at the right repeat them clearly, so nothing is lost, but the painted ones look untidy.
- The banks look alike. S1, S2 and S5 are all green banks in grey rain. Only S6 (sand) and S3 (Buoy 3 from the canoe) look different.
- The lift of Buoy 3 out of the water is the best moment in the level, but the weed on the sensor is small at 1280 by 720 (`play/26-lifted-weed`).
- The lab's digital clock reading 12:30, asked for in the brief, is not shown in any view.

## The proud test

Round 1 (after the first full build):
- Long enough? No. The first play took about 4 minutes of child time, because the bench step was one drag.
- More activities or scenes? Yes, they were needed. I made the bench three separate testers (oxygen, clearness, strips), each with its own drag, and added the canoe view for the second sample and the lift.
- Proud? No. The deck view was cramped inside the cabin and the testers hid the rack.
- Impressed by the experience? No.

Round 2 (after moving the bench, raising the rack on a shelf, and adding the canoe and the opening on the screen):
- Long enough? Yes. 12 decisions and about 6 to 7 minutes (`play/` steps 01 to 31).
- More activities or scenes? No more are needed. The child samples from five banks, tests at the bench, checks Buoy 3 three ways and chooses whom to trust (`play/22-disagree` to `play/30-trust-mine`).
- Proud? Not yet. The screen showed as a smear of tilted words in the bench views, the check buttons stayed on screen during the second sample, and the speech box was cut at 1024 wide.
- Impressed by the experience? Partly. The lift of Buoy 3 works (`play/25-canoe`, `play/26-lifted-weed`).

Round 3 (after the repairs above):
- Long enough? Yes (`play/31-result`, and with the "Take more samples" path `play/38-again-result`).
- More activities or scenes? No.
- Proud? Mostly yes. The deck with its rings (`shot/deck-1280x720.jpg`), the rain on the river and the lift of the buoy are good. I am not proud of the scientist's blocky face in the rack views, which is listed above as still weak, and three rounds were the limit.
- Impressed by the experience? Yes for the flow: one clear thing to do at each step, the buoy's wrong answer is found by the child's own samples, and Florence stays right throughout (`play/27-reads-poor`, `shot/result-1280x720.jpg`).

## Repairs of 7 Dec 2026

A builder sent by the main session made these repairs. The before-and-after sheet is `pictures/repairs/sheet.jpg`, made by `repair-sheet.mjs` from `pictures/repairs/before/` and `pictures/repairs/after/`. Pictures were taken at 1024 by 768, 1280 by 720, 1366 by 768 and 1920 by 1080 (`pictures/shot/`).

- **Repaired:** the scientist is drawn at 0.7 of his size and stands just past the end of the bench. In the rack, buoy and result views his head and face are whole at every size. In the bench view at 1920 by 1080 the left post of the rack still hides part of his face.
- **Repaired:** in the bench view the tester labels "Oxygen" and "Clearness" now stand below their rings, because "Oxygen" used to cover the scientist's face.
- **Repaired:** the scientist's speech box on the result sits to the left of the first tube's "14°" chip, and is moved clear of any slot name or guess plate it would cover.
- **Repaired:** the rack view is calmer. The slot names are smaller plates with a thinner border and no shadow, so they no longer touch. Kingfisher Pool's name is ringed in the child's colour once it has been tested, which shows where to look first. The other buoys' plates are paler and smaller, so Buoy 3 stands out.
- **Added:** the lab's digital clock shows 12:30 at the top left of the rack views.
- **Added:** the weed on Buoy 3's sensor is drawn at one and a half times its size once the buoy is lifted. In the sheet, the difference from the picture before is small at 1280 by 720.
- **Checks run:** `mouse.mjs` reached the end in all three plays (careful at 1280 by 720, careful at 1024 by 768, and careless), with no errors and nothing too small or cut. `play.mjs` reached the end with no errors.

### Still weak after these repairs

- At 1366 by 768 the clock touches the top of the scientist's speech box on the result, and the speech box covers the start of the painted words "Plenty for fish" on the rack's backing.
- The weed on the lifted buoy reads as a green clump, and the top of the buoy is cut by the top of the picture.
- The scientist is still the same blocky figure; he is smaller and whole, not redrawn.
- Sound and smooth movement cannot be judged in this setting.
