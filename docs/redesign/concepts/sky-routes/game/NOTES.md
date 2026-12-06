# Sky Routes, the joined game: notes

## What is built

The joined game is the town map of Sky Routes, built from `game/BRIEF.md`. It is in `index.html`, `game.js` and `game.css` in this folder, and it loads the seven parts from `../levels/` as they are, each in a frame. Nothing in `levels/`, `district/` or `level-kit/` was changed.

- **A new game** opens on the opening (the whole page, with no bar). When the race ends, the button "Back to the town map" takes the child to the map, and from then on the map is the child's home between levels.
- **The map** is the shared town itself (`district/`), seen from the brief's camera, with its soft shadows, haze and glow. The light follows the brief's times: morning after the opening, later in the day as more levels are played, and night when Thirty in the Sky has been played. The camera sways gently.
- **The signs.** Each level has a round sign on a post with its picture and, beneath it, its name on a paper strip. An open sign that has not been played has a glowing yellow rim and nods; a played sign has a rim of the fleet's colour and a tick; a sign that is not open yet is grey with a padlock, and when clicked it says why for 3 seconds. Clicking an open or played sign glides the camera towards it for one second and opens the level under a narrow bar ("Town map", the number 3, Sky Routes, the level's name and "The words are placeholders."). The signs are placed so that none covers another sign, a built pad, a face or the buttons at the top; see `QUESTIONS.md`, question 1, for how far they moved from the brief.
- **The child's marks**, read again from the record `skyroutes.v1` every time the map shows: the pads on the chosen sites with a glowing ring in the fleet's colour; the red glass over the no-fly squares; the line of the first flight with its label; the path from the hospital as a band of pale blue light of the chosen width, or a pale blue edge round the town for "the whole sky", or only the dashed line for "no path"; and the fleet, eight craft at first and thirty when Thirty in the Sky has been played, flying between the Depot and the pads around the red glass.
- **Arrival of new marks.** When the child comes back from a level, the map first shows the town as it was, then after a moment a chime plays and what the level changed arrives over two seconds: pads drop into place, the glass rises, the line draws itself, the band unrolls, the new craft appear, and the light moves on to the new time of day.
- **The five people** stand at their places at three times their size. Resting the pointer on one opens their speech sign, with no click.
- **Florence** speaks in the band under the map, with the brief's words for each state of the game.
- **Two quiet buttons** at the top right: "Start a new game" (it asks first) and "AI Lab start page".
- **Music** starts after the child's first press, on the map or in a level: Flowerbed Fields on the map and in steps 0 to 3 and 6, Summer Sunday in steps 4 and 5. The owner has not chosen music for Sky Routes; these are reused from the Eco Town game without change, and the loudness cannot be lowered (`QUESTIONS.md`, question 4).
- **Addresses for checking:** `?step=N` opens level N with everything before it played and the ready-made record; `?map=N` opens the map with levels 0 to N played; `&part=` is passed to the level; `?journey=off` leaves out the bus ride of the opening.

The record passes from level to level when the game is served from one place: every level reads and writes `skyroutes.v1` in the browser's local storage of the same address, and the play-through printed the record growing after every level (the pads, the licence, the rules, the path, the fleet, and finally who decides and done).

## How to run it

Serve `docs/redesign` and open `concepts/sky-routes/game/index.html`. To play the whole game with the sample paths and make the pictures:

    cd docs/redesign/concepts/sky-routes/game
    node play.mjs                      # the whole game, about 25 minutes on this machine
    node play.mjs --from 6 --to 7      # part of it, with the ready-made record before it
    node play.mjs --size 1024x768      # another window

It uses port 8860 and the pre-installed Playwright Chromium. The contact sheet is `pictures/play/sheet.jpg`.

## The four counts of the whole game (last full play-through, run 6)

Added up over the map and the seven levels: 11 presses that only move on (moveOn), 58 real decisions, a longest wait of 10.5 seconds (in Thirty in the Sky), and a first action possible after at most 1.6 seconds in any level (on the map it is possible at once). On the map itself every click is a choice of what to play, so the map adds no moveOn and 6 decisions. Each level's own counts, as moveOn, decisions, longest wait and first action, were: the opening 1, 4, 7.8 s, 1.5 s; Landing Pads 1, 5, 9.4 s, 1.5 s; Pilot Licence 2, 12, 10.2 s, 1.5 s; Sky Rules 1, 16, 8.7 s, 1.2 s; Make Way! 1, 5, 2.6 s, 1.6 s; Thirty in the Sky 2, 5, 10.5 s, 1.5 s; Your Rule Book 3, 5, 6 s, 0 s. The run had no page errors and took 24 minutes on this machine.

The game was also played at other window sizes: from Thirty in the Sky to the end at 1024 by 768 (`pictures/play-1024x768-6-7/sheet.jpg`) and Landing Pads at 1280 by 680 (`pictures/play-1280x680-2-2/sheet.jpg`), with no page errors, no words cut and no sign covering anything.

## What I checked

- The whole game was played from the opening to the end in the brief's order, with the sample path of every level's own play script, with no page errors. Landing Pads was then played again from the map with pads 1, 3 and 7, and the record and the map showed the pad moved to site 7.
- In a `?map=0` game the locked sign of Make Way! was clicked and said "First play Sky Rules.", and the nurse's speech sign opened when the pointer rested on her.
- Every map picture was checked by the script for signs covering a pad, a face, another sign or the buttons, and for words cut, past the window or under 14 pixels on the game's own page. I looked at the map pictures at full size at 1280 by 720 and the day map at 1024 by 768.
- Each level's last screen inside the game shows "Back to the town map" and not "Play again".

## What I did not check

- Sound and music: there is no sound in this container, so I have not heard whether the music starts, changes between levels or is too loud.
- Smooth movement: the software renderer here draws a few frames a second, so the sway, the arrival of marks and the glide to a sign were judged only from still pictures.
- The "AI Lab start page" button on the live site.
- Every level's own words inside the game: each level checks its own words with its own script; this script checks only the game's own page.
- Other builders were reworking the levels while I ran the game, so a level may have changed after my last run.

## What is still weak

- The night map is dark and the lower third of the picture is open land, so the town and its marks are small at the top of the picture (`QUESTIONS.md`, question 10).
- The line of the first flight is thin and much of it is behind the signs (`QUESTIONS.md`, questions 11 and 12).
- The signs had to move away from the brief's places, and they are placed again each time the map shows, so a sign can stand in a slightly different place after a level changes what is on the town.
- The level's own top row (its chip and name) shows under the game's bar, so the number 3 and the level's name appear twice while a level is played.
- When the pointer rests on the nurse or the grandmother, her speech sign covers part of the Make Way! sign until the pointer moves on, because they stand right beside it (`QUESTIONS.md`, question 14).
- At night the Sky Tower's turning beam looks like a pale tube lying across the town from this height (`QUESTIONS.md`, question 13).

## The proud test, round 1

I answered these looking at the contact sheet of the fifth full play-through (`pictures/play/sheet.jpg` as it was then), as a child of 8 to 12 would see it, against the owner's standard that the game should be immersive, stunning and the best so far.

1. **Is it long enough?** Yes. The map is the child's home between the levels, not a level of its own; it takes a few seconds each visit and leads into seven parts that together run from the opening race to the rule book (pictures 01 to 21).
2. **Does it need more activities or scenes?** No. Every map visit has one clear thing to do, a yellow sign, and every return shows what the child changed arriving on the town (pictures 06, 09, 12, 15 and 18). More on the map would be a design decision and would slow the child down.
3. **Am I proud of my work?** Not yet. I am proud of the day map: the warm town, the signs that cover nothing, the child's pads, red glass and first flight glowing on it (pictures 06 and 12). Two things stood in the way. When the pointer rested on the nurse, her speech sign lay under the words of the locked sign and was cut off (picture 27), and I could repair that. The night map is dark, the town and its marks sit in the top half with empty dark land below, and the Sky Tower's turning beam looks like a pale tube from this height (picture 18); these come from the brief's camera and night look and from the shared town, so they are not mine to change, and they are in `QUESTIONS.md` (questions 10 and 13).
4. **Am I impressed by the experience a child will have?** Partly. The day map is beautiful and the arrivals make every return feel earned, but the last map of the game, at night, is the weakest picture of the map, and I could not check the sway, the arrival animation or the music in this container.

**Repaired for round 2.** A person's speech sign now stands where it covers least of the signs, above the head, below the feet or to one side, with its tail always touching the person (`game.js`, `placeSpeech`). The play script now rests the pointer on the nurse in a fresh page, so the locked sign's words, which the script keeps for a minute only to photograph them, no longer lie over her speech. I checked the nurse, the teacher and the grandmother with test pictures before playing the whole game again.

## The proud test, round 2

I answered again from the contact sheet of the sixth full play-through (`pictures/play/sheet.jpg`), made after the repair above.

1. **Is it long enough?** Yes, for the same reason as in round 1 (pictures 01 to 21).
2. **Does it need more activities or scenes?** No. The map's one job is to send the child into the next part and to show what they changed, and it does both (pictures 06, 09, 12, 15 and 18).
3. **Am I proud of my work?** Of the part that is mine, yes: the day map with the child's pads, glass and first flight glowing on it and no sign covering anything (pictures 06 and 12), the reopened Landing Pads moving the pad to site 7 on the map (picture 24), and now a speech sign that is whole and readable (picture 27). I am still not proud of the night map (picture 18), but what stands in its way is the brief's camera and night look and the shared town's beam, which I may not change; I have written them in `QUESTIONS.md` (questions 10 and 13) instead of making a design decision.
4. **Am I impressed by the experience a child will have?** Not a plain yes. The journey from the morning town to the evening is a real reward, but the last map of the game is dark and half empty, and I could not watch the movement or hear the music here.

I stopped after this round, because every remaining reason needs a decision from the director, not more building from me.
