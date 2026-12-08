# Power City, the joined game: notes

These notes were written on 7 December 2026. Every word a child sees in the game is a labelled placeholder taken from the direction or from the level briefs, and the few sentences the direction does not give are listed in `QUESTIONS.md`.

## What was built

The joined game is in this folder and opens with `index.html`. It is modelled on Robot Farm's joined game and follows `../DIRECTION.md` sections 5 to 9.

- **The order.** A child with no record starts with the opening, which fills the whole page. Its last button, "Go to the city map", opens the city map. The map holds one plate for each of the seven parts, standing on a copper post at the place where the part is played. A part's plate is yellow when it can be opened, yellow with a green tick when it has been played, and grey with a small lock when it cannot be opened yet. Demand Detective and Weather Watch open after the opening, Battery Boss after both of them, then Grid Balancer, Blackout Challenge and the closing in turn. A locked plate rocks when it is clicked, and Florence says in a full sentence which parts open it; her words go back after three seconds.
- **Inside a part.** Each part plays in a frame under a bar that holds the "City map" button and the music button. The game passes `?next=Back to the city map` (the opening gets "Go to the city map"), so the part's own last button brings the child back. The game listens for the parts' messages `{ powerCity: 'end' | 'next', part, level }`; Demand Detective and Weather Watch send no `level`, so the game finds the part from `part`.
- **The record.** The game reads and writes `powercity.v1`, the same record the parts write. The map's plates come from `done`. Nothing else is stored by the game.
- **The map changes with the child's work.** When the child comes back from a part, the map waits half a second, plays a chime, and lights the districts that part brought to life one after another over about 1.6 seconds, while that part's mark grows in over about 2 seconds. The marks are drawn from the record: two strings of lanterns across Lantern Street in the child's colour with the three flags of Demand Detective, the four sky cards on the mast line from Weather Watch, digital time signs on the tram depot, the water tower and the glasshouses from Battery Boss, a brass balance with a ribbon whose wobble follows how steady the kept evening was from Grid Balancer, ribbons on the places that waited from Blackout Challenge, and light lines with moving beads out to the five other towns after the closing. The Old Engine runs on the map until Battery Boss, and its pollution goes once the child's plans no longer need it.
- **Going back.** Every played plate can be opened again. Leaving a part half-way with "City map" changes neither the record nor the map.
- **Music.** The parts play no music themselves. The game plays the four pieces the owner chose for Eco Town, placed as the direction asks: eight-bit music on the map and in the opening, Summer Sunday in Demand Detective and the closing, Flowerbed Fields in Weather Watch, Summer Park quietly in Battery Boss, eight-bit music in Grid Balancer, nothing in Blackout Challenge during the storm, and Flowerbed Fields softly from first light in Blackout Challenge, as its brief asks. The game watches Blackout Challenge's step to know when first light comes. The music button turns the music off and on for the whole game.
- **The corner of the map** has "Music on" or "Music off", "Start a new game" (which asks first, with "Yes, start again" and "No, keep my game"), and "AI Lab start page".

## Repairs made in the parts and in the shared city

These are repairs only. No design was changed.

1. **The opening (`levels/0-opening/level.js`).** Once everything was lit, the beads of light ran so bright in the close view of Canal Square that they turned white and the child's colour was lost. The beads are now drawn a little less bright in that level only, and they show the chosen colour. Amara now stands a little nearer the camera and is drawn a little larger, so that she reaches about 200 pixels as her brief asks, and her lantern is drawn smaller and less bright so that it no longer covers her coat. I saw the colour repair in a picture of the square with everything lit; I did not see the new Amara in a full play, because the last runs were refused (see below).
2. **The closing, Amara's lantern (`levels/6-closing/level.js`).** Her lantern glared white at the bottom left of the first view. It is now drawn smaller and its glass less bright. A picture of the debrief shows the glow much smaller; it is still a warm patch at the bottom left.
3. **The closing, the dotted line in the sky (`city/sky.js`).** The thin dotted vertical line in the sky of the towns view came from the shared city's sky. Straight opposite the sun, the sky's sums could fall a hair below zero just before a power was taken, which gave no number on some pixels, and those pixels drew white. The value is now kept between 0 and 1 first. A picture of the towns view shows the line gone. Because this is the shared city's sky, the same repair reaches every part, which can only remove the same fault elsewhere.
4. **Blackout Challenge, the stadium (`levels/5-blackout-challenge/level.js`).** Clicking the stadium before its ring appeared made no sound. It now answers with a click and two soft tones whenever its ring is not showing. I have not heard it and have not seen it in a play.

## Part 2: the Mission Debrief and Florence's three questions

They are in the closing (`levels/6-closing/debrief-pc.js` and `debrief-pc.css`), built on the shared `../../debrief/debrief.js` and `debrief.css`, which are used unchanged.

- **Where.** They come where the plan puts them: after the three reasons on the ribbon and before the keeper's lantern. The keeper's lantern, the turn to the east, the five towns, the jobs and the world map follow unchanged.
- **The board** is Power City's own: a length of the Forecaster's ribbon paper, with its hour ticks along the top edge, pegged with five wooden pegs to a copper line over the roof at 19:00. The line and the pegs are only alive. The scene stays in view round it and is not dimmed. Its three headings are "What happened" (the ribbon with its three rings), "The important trade-off" (what waited in the night, then "but" or "and", then the Old Engine) and "What you did" (the Jar Hall's day with the jars wasted, then the tries of the storm night). Each sentence is the plan's, made from the record; a part that was not played gives the dashed card "You did not play ... this time."
- **The three questions** are the plan's: why forecasts are uncertain (words), what a battery does (pictures), and what changed when the forecast failed (words). The reward for the answer Florence was looking for is one ring of light from the beacon with a chime. "Skip the questions" stands in the band on every question screen. There is no score anywhere.
- **What is kept.** The answers clicked first, or `'skipped'`, are written as `quiz` in `powercity.v1` on the device. Nothing reads them and nothing is sent anywhere. No name is asked.
- **For checking only,** the closing opened by itself takes `?record=sample`, `?record=poor` or `?record=none`, and `?at=debrief`, `?at=q1`, `?at=q2` or `?at=q3`.

I looked at two pictures at 1280 by 720: the debrief with the sample record, and question 2 as asked. Both fit, with nothing under Florence's band and no word under 14 pixels.

## How it was checked, and what was not checked

- **`play.mjs`** plays the whole game with the real mouse (it reads positions and then moves, presses and releases the mouse; it never calls the game's functions). It runs one part a time and carries the device memory on in `pictures/state.json`. It also has `--back` (going back into the opening, leaving Battery Boss half-way, and Demand Detective again), `--careless`, `--records` (a full record, a record with a level skipped and an empty record at the four sizes) and `--sizes`. It writes contact sheets at most about 2,300 pixels wide into `pictures/`. `shot.mjs` takes single pictures, and `probe.mjs` finds which object draws a part of the picture.
- **What was run.** The opening was played inside the game twice with no fault and no page error: 66 seconds with the return to the map, and the arrival on the map took 2.5 seconds. The map was checked earlier in single pictures with a full record and with the opening only.
- **What was not run.** The Mac's safety check refused the later runs of the play script and of the probe, twice in a row, after I had added the debrief and repaired the stadium. I stopped rather than look for a way round it. So these have **not** been checked: the whole game from start to end in one play, levels 1 to 6 inside the frame, the careless play, going back into finished levels, the three records, the four screen sizes, and the debrief and questions inside a full play. The contact sheets do not exist yet for those runs. The commands to run them, one after another, are:
  `NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/repo/docs/redesign/concepts/power-city/game/play.mjs --from 0 --to 0`, then the same with `--from 1 --to 1` and so on up to `--from 6 --to 6`, then `--back`, `--careless`, `--records` and `--sizes`. Each run starts its own web server on port 8838 and stops it at the end.
- **Never checked here:** sound, music and how smooth the movement feels. The owner has to play it.

## Repairs of 7 December 2026, evening (second builder)

- **Grid Balancer stopped inside the game.** The level itself was fine. The play script waited for "Keep my steadiest evening" after the second evening, but the level's director had since made the parade evening part of the path, so that button appears only after a third evening. `play.mjs` now presses "Try the parade evening", plays it as the level's own script does, and then keeps the steadiest evening. Pictures 041 to 048 in `pictures/play/` are from the failed run and are replaced when the game is played again from the opening.
- **The map's camera** is lower and slanted, and the plates keep clear of the marks of the child's work (`QUESTIONS.md`, 1 and 1a).
- **Florence on the map after Battery Boss** no longer says "0 jars" when the plan ends empty (`QUESTIONS.md`, 1b).
- **The opening's last sentence** says the jars are nearly empty, which agrees with the counter (`QUESTIONS.md`, 1c).
- **Amara in Battery Boss** was still cut by the right edge at this point; she was repaired later on 7 Dec 2026 (`QUESTIONS.md`, 1d).
- **Blackout Challenge stopped inside the game** after first light. The game's script kept looking for rings in both windows after the level had already opened its result by itself, and a ring vanished while the script was measuring it. The script now does what the level's own sample does (the glasshouses, then the Big Wheel), and looks for more rings only while the level is still at first light. A measurement of something that vanishes now gives up after 3 seconds instead of 30.

Later the same evening, four more repairs:
- **Florence's first question ran past the bottom of the window inside the game (the closing's fault).** While the questions show, her box now takes all the width that "Skip the questions" leaves and the band is 176 pixels tall on every question (`levels/6-closing/debrief-pc.css`). Seen fitting at 1280 by 720 in `pictures/play/115-closing-question-1.jpg`; not seen at 1024 by 768.
- **The records run stopped (the script's fault).** It clicked plates 2 and 4 as "locked", but with the record it uses they are open. It now clicks plates 5 and 6.
- **The careless run stopped (the game's fault, in what it tells the script).** The hidden bar has its own "Music on" button, which replaced the map's visible one in `window.game.targets()`. A hidden button no longer replaces a visible one. The careless run then passed.
- **Plates touching marks (the game's fault).** Touching a button, face, jar, mark or another plate now costs far more than standing higher or further off, and each plate starts where it touches nothing. Demand Detective no longer touches the lantern strings. At 1280 by 720 with the full record, the opening's plate still touches the padded box round the glasshouses' time sign by a few pixels; the sign itself stays in view.

The main session ran parts 0 to 4 after these repairs with no problems. The opening's sentence now agrees with the counter, Grid Balancer reaches its end with the parade evening, and the map after Grid Balancer keeps its plates clear of the time signs and the beacon. Part 5 with the repaired script has not been run yet.

## What can be pressed, and less clutter (7 Dec 2026)

The owner's standard in `docs/CLICKABLE-AND-CLUTTER.md` is carried out in the game and in all seven parts. What changed for each kind of thing is in `../CLICK-AUDIT.md`. In short:
- The top bar is gone. The title shows for three seconds, and the small controls are in one round button at the top left. The play script opens that button with the mouse when it needs City map, Music on/off or Start a new game.
- Everything that can be pressed has the shared waiting effects, with one thing marked "next". The open plates on the map, the opening's tram and its signs have 3D lures.
- Told-only words have no boxes.
- Amara in Battery Boss is repaired (`QUESTIONS.md`, 1d). The Jar Hall's clock no longer throws an error now and then.
- The 1280 by 720 clash between the opening's plate and the glasshouses' time sign is gone, because played plates are now compact.

After these changes the game was played whole with the mouse, part by part, with no page errors. The careless, going-back, records and sizes runs also passed. Florence's first question was seen fitting at 1024 by 768 (`pictures/click/sizes/question-1-1024x768.jpg`).

## How long a careful play takes

By the parts' own estimates, a careful play of the whole game takes about 50 minutes: about 3 minutes for the opening, 7 to 9 minutes for each of the five levels, and about 6 minutes for the closing with the debrief and the three questions. The opening alone took 66 seconds of script time with the map, which is quicker than a child.
