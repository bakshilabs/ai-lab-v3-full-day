# Sky Routes, the joined game: notes

## What is built

The joined game is the town map of Sky Routes, built from `game/BRIEF.md`. It is in `index.html`, `game.js` and `game.css` in this folder, and it loads the seven parts from `../levels/` as they are, each in a frame. Nothing in `levels/`, `district/` or `level-kit/` was changed.

- **A new game** opens on the opening (the whole page, with no bar). When the race ends, the button "Back to the town map" takes the child to the map, and from then on the map is the child's home between levels.
- **The map** is the shared town itself (`district/`), with its soft shadows, haze and glow. Since the director's answers it is seen from a lower, closer camera, so the town fills the picture at every time of day, with only a thin band of hills and sky at the top, and the camera drifts very slowly from side to side. The light follows the brief's times: morning after the opening, later in the day as more levels are played, and night when Thirty in the Sky has been played. At dusk and at night the no-fly glass fades to its red outline, the Sky Tower's beam is hidden on the map only, the craft lights are kept small, and the child's pads, path and first flight are the brightest things.
- **The signs.** Each level has a plate at least 64 pixels high, with its picture and its name at 18 pixels, standing on a thin post over its own place in the town. A plate is yellow and nods for a job that is open, white with a tick for one that is done, and grey with a small lock for one not yet open; a locked plate says why for 3 seconds when clicked. Where two would touch, a sign is nudged (its post made taller or shorter, or moved a little to the side), so that no sign touches another, a built pad, a face or the buttons at the top, and each leaves as much of the first flight's ribbon showing as it can. Thirty in the Sky now stands on Tower Square at the foot of the Sky Tower, because the tower's top is out of the closer camera's picture. Clicking an open or played sign glides the camera towards it for one second and opens the level under a bar of 40 pixels that holds only the "Town map" button, because the level shows its own chip, name and placeholder note.
- **The child's marks**, read again from the record `skyroutes.v1` every time the map shows: the pads on the chosen sites with a glowing ring in the fleet's colour; the red glass over the no-fly squares; the first flight as a thick glowing ribbon in the fleet's colour over the roofs, with points that do not move trimmed out, and its label "Your first flight" where nothing covers it; the path from the hospital as a band of pale blue light of the chosen width, or a pale blue edge round the town for "the whole sky", or only the dashed line for "no path"; and the fleet, eight craft at first and thirty when Thirty in the Sky has been played, flying between the Depot and the pads around the red glass.
- **Arrival of new marks.** When the child comes back from a level, the map first shows the town as it was, then after a moment a chime plays and what the level changed arrives over two seconds: pads drop into place with a ring of light spreading round each, the glass rises, the ribbon draws itself, the band unrolls, the new craft arrive at twice their size and settle while a ring spreads from the Depot, and the light moves on to the new time of day.
- **The five people** stand at three times their size. They were moved from the brief's places so that they stand clear of the signs (the director's answer to question 14): the nurse in front of the hospital, the teacher at the school gate, the ranger on the lake's near shore, the pilot by the meadow, and the grandmother at the taxi stop below her hill. Resting the pointer on one opens their speech sign, with no click.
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

## The four counts of the whole game (last full play-through, run 8, after the director's rework)

Added up over the map and the seven levels: 11 presses that only move on (moveOn), 58 real decisions, a longest wait of 10.4 seconds (in Thirty in the Sky), and a first action possible after at most 1.6 seconds in any level (on the map it is possible at once). On the map itself every click is a choice of what to play, so the map adds no moveOn and 6 decisions. Each level's own counts, as moveOn, decisions, longest wait and first action, were: the opening 1, 4, 8.1 s, 1.4 s; Landing Pads 1, 5, 9.6 s, 1.4 s; Pilot Licence 2, 12, 10.2 s, 1.4 s; Sky Rules 1, 16, 8.5 s, 1.24 s; Make Way! 1, 5, 2.7 s, 1.5 s; Thirty in the Sky 2, 5, 10.4 s, 1.6 s; Your Rule Book 3, 5, 6 s, 0 s. The run had no page errors, every word on the game's own page was whole and 14 pixels or more, no sign covered anything, and it took 25 minutes on this machine. The levels had all changed since run 6, and this run used them as they now are.

After the rework the day map (`?map=2`) and the night map (`?map=6`) were also pictured at 1024 by 768, and both fill the picture with no sign touching another. The earlier full runs at 1024 by 768 and 1280 by 680 (`pictures/play-1024x768-6-7/`, `pictures/play-1280x680-2-2/`) were made before the rework and were not run again.

## What I checked

- The whole game was played from the opening to the end in the brief's order, with the sample path of every level's own play script, with no page errors. Landing Pads was then played again from the map with pads 1, 3 and 7, and the record held 1, 3 and 7; the map did not move the pad, because Thirty in the Sky's copy of the pads is used once it has been played (question 15). The arrivals were held half-way and pictured after each level (pictures 03, 07, 11, 15, 19 and 23).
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

- The signs still stand mostly in the top half of the picture, over the middle and back of the town, because that is where their places are; they cover parts of the ribbon of the first flight, although they are now nudged to leave as much of it showing as they can, and its label always finds a free place (pictures 27 and 30).
- Some people stand nearer a sign than a sign's width, measured on the screen: at 1280 by 720 the ranger is about 30 pixels from the Pilot Licence sign, because she must stand by the lake for her words, and the nurse and the teacher are a little under a sign's width from the Make Way! sign. The game reports this in `window.game.near`.
- Sound, the slow drift of the camera and the smoothness of the arrivals could not be checked in this container.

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

I stopped after this round, because every remaining reason needed a decision from the director, not more building from me.

## The director's rework (rounds 3 and 4)

The director answered questions 10 to 14 and asked for the map to become as beautiful as the levels. I built the six answers as they were written. The camera is lower and closer (eye at 64 high and about 100 away), so the town fills the picture with a thin band of hills and sky at the top, and it drifts 4 degrees each way over 90 seconds. At dusk and at night the glass fades to its outline, the Sky Tower's beam is hidden on the map only, craft lights are a third of their size, and the child's pads, path and first flight glow brightest. The signs are plates of at least 64 pixels with their picture and name at 18 pixels, yellow, white with a tick, or grey with a lock, on thin posts over their places, nudged so that no two touch. The people were moved instead of the signs. The first flight is a thick glowing ribbon in the fleet's colour with its label where nothing covers it. The bar above a level holds only "Town map". The arrival of every mark now has a held half-way picture in the play script.

**Round 3.** Run 7 showed two faults. The label of the first flight found no free place on the finished map, and the signs covered most of the ribbon. The arrivals of the pads and the fleet were also too faint to catch (picture 03 of that run). I repaired these for round 4. The label now searches the whole line at four heights and keeps a small gap from every sign. Each sign is nudged, at a small cost, away from covering the ribbon. A ring of light in the fleet's colour now spreads round each landing pad and from the Depot while a mark arrives, widest half-way. New craft arrive at twice their size and settle to it.

## The proud test, round 4

I answered from the contact sheet of run 8 (`pictures/play/sheet.jpg`), made after the repairs above.

1. **Is it long enough?** Yes. The map is the home between seven parts that run from the opening race to the rule book, and every visit is short and leads on (pictures 03 to 33).
2. **Does it need more activities or scenes?** No. Each visit has one clear thing to do, a yellow sign, and every return shows the child's change arriving: pads with their rings (picture 07), the ribbon drawing (picture 11), the glass rising (picture 15), the band unrolling (picture 19) and the fleet arriving large (pictures 03 and 23).
3. **Am I proud of my work?** Yes. The town now fills the picture at every time of day, the signs are large, clear and spread out, and the night maps (pictures 20, 24 and 27) are clear, with the child's pads, path and first flight the brightest things in them and the label of the first flight in a free place (picture 30). What still falls short is listed under "What is still weak": the people standing a little near some signs, and the signs covering parts of the ribbon.
4. **Am I impressed by the experience a child will have?** Yes, from what I can see in pictures. The journey from the bright morning town to the glowing night town with the child's own marks on it is a real reward. I could not watch the movement or hear the sound, so the owner should play it.

I stopped after this round, because every answer is yes and the remaining weak points are small or need a decision from the director (question 15).

## Repairs after the independent reviewer's play (faults 2, 17 and 18, and play 3)

- **The map always shows the newest choice** (the director's answer to question 15). Each time a level ends, the game notes whether it changed the child's own pads, rules or path or Thirty in the Sky's copies of them (`skyroutes.newest.v1`), and the map reads whichever is newer. With no note, the copies are used where there are any, as before. A new game, `?map=N` and `?step=N` clear the note. Proof: in a `?map=5` game, Landing Pads, Sky Rules and Make Way! were each opened again from their signs, a different choice was written to the record from inside the level's frame as the level writes it, and the level's "next" was sent. The pads moved from 1, 3 and 6 to 2, 5 and 8; the glass over the lake and the airfield went, leaving only the school's; and the wide band became the dashed line alone (`pictures/repairs/01` to `06`, and `cmp-rules.jpg`, `cmp-way.jpg`). These were not real plays of the levels, because their builders are repairing them now. The full run will replay Landing Pads for real and print whether the map shows the newest pads.
- **Florence's words before Thirty in the Sky** now say "Click the sign at the Sky Tower."
- **A locked sign** now makes Florence say which job opens it, for example "First play Sky Rules." (`pictures/repairs/07-locked-sign-florence.jpg`). The small plate under the sign that said the same words was removed, because it covered the sign beside it and said the same thing twice.
- **The label "Your first flight"** is always drawn in front of the signs, so it can never slide under one while the camera drifts. It still looks for a free place first (`pictures/repairs/08-first-flight-label-night.jpg`).
- **The world map's two overlapping names** are not in this folder. The journey of the opening (`levels/0-opening/journey/streets-to-sky.js`) imports the world from `city-streets/journey/world.js`, where "Wildlife Detective" and "Operation Surprise" are placed.

## The full rerun after every level's repairs (run 9, 6 December 2026)

I played the whole joined game again at 1280x720 with `play.mjs`, after all seven level builders had finished their repairs. The play script needed no changes for the repaired levels. Across the whole game it counted 11 times the child moved on, 58 decisions, a longest wait of 10.5 seconds (in Thirty in the Sky, which now runs each part of the day for 10 seconds) and a first action after 1.9 seconds at most. There were no page errors, every word on the game's own page was whole and at least 14 px, and no sign covered anything. The whole run took 27 minutes on this machine, and the contact sheet is `pictures/play/sheet.jpg`.

After Thirty in the Sky and the Rule Book, the script played three levels again for real, each with a different choice. It played Landing Pads with pads 1, 3 and 7 instead of 1, 6 and 3, Sky Rules with only one painted square and no lake or planes area instead of all three areas, and Make Way! keeping "no rule" instead of the wide path. After each, the map showed the new choice. The record and the newest-choice note agreed each time, and the pictures before and after each replay are in `pictures/repairs/run9-replay-pads.jpg`, `run9-replay-rules.jpg` and `run9-replay-way.jpg`. The moved pad and the missing lit path are easy to see; the smaller glass area after Sky Rules is real but hard to see at night.

In the Rule Book, the first day and the last day differ as they should. The first day had 8 close calls, 3 late parcels and 3 noisy flights. The last day had none of each, and 30 parcels were finished on both days.

## The full rerun after the second round of level repairs (run 10, 7 December 2026)

Landing Pads now picks up a placed pad when it is clicked, so `play.mjs` sends the parcels with each pad's "Send parcels here" button (found with the level's `window.sky.sendPx`). Pilot Licence's buttons after a landing moved, but the script presses them by their words, so it needed no change. The whole game at 1280x720 counted 11 times moving on, 58 decisions, a longest wait of 11.1 seconds (Thirty in the Sky) and a latest first action of 3.8 seconds (the opening). There were no page errors, and every word was whole and at least 14 px. The three replays again put the newest choice on the map (pictures `pictures/repairs/run10-replay-pads.jpg`, `run10-replay-rules.jpg` and `run10-replay-way.jpg`). The Rule Book's first day had 8 close calls, 3 late parcels and 3 noisy flights, and its last day had none of each. The run took 35 minutes for the seven levels and about 6 more for the replays.

## Repairs after the third played review (7 December 2026)

These two repairs concern the town map, from `../REVIEW-played.md`, "Third play".

**The label "Your first flight" never lies on a sign (new fault 1).** Until now the label's place was worked out once, at the camera's middle position, but the camera drifts, the signs nod and arrivals move things. Now every picture checks the label against the signs, the corner buttons and the pills at the top as they stand on the screen, with a margin of 8 pixels (`guardLabel()` in `game.js`). While it is clear, it stays. When it is not, it first slides along its own line, and then it may stand up to about 75 pixels beside the line, as near to it as it can. Only if no clear place exists at all is it hidden until one appears, so a sign always wins.

I proved it with `proof4.mjs` (in my scratchpad), at 1280 by 720, 1024 by 768 and 1280 by 680. For each size it opened the map after levels 1 to 6 with a real flown path, and made three checks at each of four positions of the camera's drift. The drift was moved with a time offset on the animation clock. Of the 216 checks, the label was shown in all 216 and touched no sign or button in any of them, and there were no page errors. At 1024 by 768 the line runs almost entirely behind the signs, so the label stands just beside the start of the yellow line, under Make Way! (`pictures/repairs-3/1024x768-map3-flown-path.jpg`). With Thirty in the Sky as the open yellow sign, a real mouse moved to the middle of that sign at each size found the sign itself under the pointer, not the label (`pictures/repairs-3/<size>-map4-flown-path.jpg`).

**A music button on the town map (the review's point 7, and the coordinator's repair 2).** The map's corner now has a third button, in the same white look as "Start a new game" and "AI Lab start page". It says "Music on" or "Music off", the same words as the bar above a level, and it changes the same setting. Real mouse clicks at its pixel position at all three sizes turned it from "Music on" to "Music off" and back, and the game's music setting changed with it. At 1280 by 720, music switched off on the map was still off in the bar inside Thirty in the Sky and on the map after "Town map" (`pictures/repairs-3/1280x720-map-after-level-music-off.jpg`).

Not checked: a live arrival on the map while the label is moving, and the sound itself.

## The Mission Debrief and Florence's three questions (7 December 2026)

The closing level now ends with the Mission Debrief and Florence's three questions (`../levels/6-closing/NOTES.md` says how). `play.mjs` plays the new order, and `debrief-play.mjs` checks the debrief and the questions inside the game with real mouse clicks, with the sample, poor and empty records, a record with Make Way! skipped, a record with Make Way! played again, and at the four screen sizes. Its pictures and contact sheet are in `pictures/debrief/`.

## Part 2 stage 1 carried out

Stage 1 of `PART-2-PLAN.md`, "rewards and ending", was built on 27 December 2026 from the shared parts in `docs/redesign/concepts/explorer/`. Where the notes above speak of the jobs band, of "No, keep my game" or of "Your Rule Book" as a job, this section takes their place.

**What the game now has**

- **Data and pictures.** `../district/discoveries.js` holds the fifteen discoveries, which add up to 100. `rewards-data.js` holds the postcard's words, the badge, the fact, the briefing, the keys that a replay clears and the names of the levels. The pictures in `rewards/` are made by `rewards/shoot.html` with `../../explorer/art/shoot.mjs` (`?fx=on&shot=postcard`, `cover`, `fact` or `badge`).
- **The start.** The offer of the introduction, the title over the town at 9:00, the bus ride, and the briefing card over the Depot roof, once in each attempt.
- **The discoveries.** Levels 1 to 5 award them, and the discovery glass stands in the band of levels 0 to 5 and of the town map. Pilot Licence has "Look at the route". Landing Pads has four people to ask.
- **The ending.** The end of Thirty in the Sky completes the attempt. After "Go on" on the night map come the night town and the rule book, the three questions, the postcard and the badge (with the stamp and the fact at 75 or more), the farewell and the three choices, with "Continue Creating" out of sight. A child who leaves comes back at the part that was reached. `../levels/6-closing/` takes `?seg=debrief` and `?seg=farewell`, and the jobs band is gone.
- **The map's buttons** are "My discoveries" (when there are any), "Start a new game" and the music. "Start a new game" uses the shared question, and what was earned stays.
- **Read-aloud** is on the briefing, the flight report, the licence card, the result rows, the day board and the turned postcard. The rule book is drawn by the shared `board()`, which brings its own button.

**Not as written, or decided where the plan is silent**

1. "Look at the route" is not offered on "Fly again, with wind and birds", because that flight has no step before the take-off.
2. In Landing Pads the teacher, the pilot and the ranger are the figures that already stood there. Only the baker was added.
3. The postcard's camera moved 2 units and its aim was turned, because the Glass Towers cut the clock. For the fact picture one farm was built in the picture script, because none of the land's farms stands beside the river far from a bridge.
4. The signs are out of sight during the ending, and not only unpressable. "Your Rule Book" stays hidden for an attempt that was left during the farewell.
5. After "Skip the questions" Florence's band holds only "Go on".
6. The glass is smaller in the bands of Sky Rules, in the results of Landing Pads and Make Way!, and beside the rule board of Thirty in the Sky, where it lay over words or a button. In Sky Rules the first row's name moves 24 pixels beside the speaker button, not 44, because with 44 it ran into its sentence.
7. With six signs and three small buttons the search for clear places needed more starts, so it may now try 400 and not 40.
8. If a new attempt has nothing played and the child leaves the three choices for the town map, the opening begins, because every sign would be locked.
9. Each discovery is worth 5 or 10, so "74 found" is checked with 70.

**Left for later stages:** the Drone Playground with "Continue Creating" and its invitation, the new parts of the mini-games, and the new third question.

**Scripts.** `play.mjs` plays the new order and writes `state-after-5.json` beside its pictures; `--from 7` plays the ending alone. `part2-check.mjs` holds the named checks 1 to 7, 9 and 10 and the check of the words. `careless.mjs`, `debrief-play.mjs` and the levels' own scripts follow the new order (`../levels/6-closing/play.mjs --seg` plays the two pieces; its `--feel` run was already out of date and was not repaired).

**What was played**, in the cloud copy

- **The whole game at 1280 by 720** (`play.mjs`): 0 page errors, and it ended with 90 found. Three times the label "Your first flight" had no free place on the finished map. The search in `unclutter()` now goes on until the label has a clear place as well as the signs, and the label may stand a little farther from its line. The finished map with three sets of pads, and the map after three levels, were then opened at both sizes without a notice. The whole game was not played again after that repair.
- **The ending alone at 1366 by 768** (`play.mjs --from 7 --size 1366x768`): 0 page errors and no problems.
- **`part2-check.mjs`**: over its runs every named check has passed at 1280 by 720 or at 1366 by 768, and all but two at both. Check 7 found a fault, now repaired: a child whose old record held the old closing too went past the ending. The two were faults of the script itself, now repaired. Check 4's look at the new attempt's opening has passed at 1280 by 720 only. Leaving during the farewell has passed at 1366 by 768 only; the script had expected the farewell again, where section 9.4 gives the three choices.
- **The careless play, `debrief-play.mjs` (all its sizes) and the closing's `--seg`**: 0 page errors and no problems.
- **The scripts of levels 0 to 5**, once each: 0 page errors, and each level earned the discoveries that section 11 asks for. Thirty in the Sky's script calls "Back to the sky" and "Keep this day" cut, because it measures the turning outline too. In the pictures both are whole.

The contact sheet of the changed parts is `pictures/part2-stage1/sheet.jpg`. Sound, the read-aloud voice, smooth movement and glow could not be judged here.

## Part 2 stage 2 carried out

**What was built.** The Drone Playground of section 8 of `PART-2-PLAN.md` stands in `../drone-playground/`: `playground.js` (the place, the tools, the flight, saving), `flight.js` (Pilot Licence's flight, with its numbers unchanged), `things.js` (tails, tops, trails, gifts, the five rings), `words.js`, `playground.css`, and `shot.js`, which poses the invitation's picture. It keeps its own world under `skyroutes.creative.v1` and changes nothing else on the device.

**How it is joined.** `game.js` has the `creative` part of the ending, before the Mission Debrief. "Continue Creating", `?open=create` and the new sign "Drone Playground" on the finished town map open the same page. `rewards-data.js` has the `creative` entry, `rewards/invite.jpg` is its picture, and `'sky'` is gone from `CREATIVE_WAITS`. A child who leaves the creative part of the ending by the round map button sees the map with "Go on", and the ending goes on at the Mission Debrief, also when the game is opened again.

**What was chosen where the plan was open, or where a picture showed a fault**

- Three of the twelve places moved by up to 3 units, because a tree or a wall stood there: Kite Park (−13.8, 19.8), Tower Square (4.5, −21) and the fields (−15, −48). The south green is as planned. The waiting person stands 3 units from the middle of the pad, clear of its rim, and gifts and people moved a little at the pads where something was in the way.
- The view of the pads has its eye at (−22, 110, 80), looks at (−10, 0, 6) and has a field of view of 38. The plan's numbers left the south green out of the picture, and the glass towers hid the fields.
- The five rings are out of sight in the view of the pads, where they looked like more rings to press.
- "Landing pad" is already chosen when its tab opens. A press on a pad lifts it out, and a pad can be carried to another place.
- The view on the ground turns by an angle measured for each pad, so that nothing stands before the eye. The drone stands turned, so that its tail and top show.
- The band is 210 pixels high the whole time, with Florence's sentence on top. Her sentence stays, so that the band is never empty.
- While the drone comes down, the sentence about landing stays in the band. In the plan it shows once, for six seconds.
- The names of the round buttons of "My drone" show under the pointer only. The three skies always show their names.
- The way out has the shared words "I’ve finished for now". A child who leaves in the middle of a flight keeps everything that was made.
- "Undo" and coming back put the drone on the Depot's roof. "Undo" goes back as far as the start of the visit.
- The first world has the fleet's colour and the child's own three pads.
- The invitation's picture is posed on Lakeside green, a little away from pad 6, because homes hid that pad.
- The map plays the same music in the playground as on the town map.

**Repaired on the way.** "Undo" in the view of the pads threw the child back to the Depot. It now stays in that view. The two-line sentence in the air and at the invitation has room in the band.

**Scripts.** `../drone-playground/play.mjs` plays it from a finished game with the real mouse, and `drive.mjs` beside it holds the steps that `play.mjs`, `careless.mjs` and `part2-check.mjs` here also use. `part2-check.mjs` has a new check 8 and follows the new order. The pictures were taken with the town held still for a moment during a flight.

**What was played**, in the cloud copy, each time in a new folder under `pictures/part2-stage2/`

- `../drone-playground/play.mjs` at 1280 by 720 (`play-1280-final`) and at 1366 by 768 (`play-1366`): every check passed, with 0 page errors and no missing file. It enters from the finished game, from the sign and from the Explorer Passport, uses every tool, delivers two gifts, leaves in the middle of a flight, comes back and finds the same world.
- `part2-check.mjs` at 1280 by 720 (`check`): 0 problems. It was not run again at 1366 by 768.
- The ending alone (`play.mjs --from 7`, `ending`) at 1280 by 720: 0 page errors, and it ends with "Continue Creating" among the three choices.
- `careless.mjs` (`careless`): 0 page errors. `explorer/done-agree.mjs` passes.

After the play at 1366 by 768, four small things changed: the sentence that stays while the drone comes down, trail bits that are out of sight close to the eye, the width of the gift buttons in a window under 1340 pixels, and a longer wait in `drive.mjs`. The first three were seen at 1280 by 720 only.

**Not done, and why.** The whole game from its first level was not played again, because no level changed. A replay never asks whether to start from the new mission's world, as the plan says. Smooth movement, sound and glow could not be judged on this machine. No word was missing, so there is no `WORDS-NEEDED-STAGE-2.md`.

**For the main session.** `games/ecotown/build.mjs` must copy `concepts/sky-routes/drone-playground/`, and the game page must be released together with it.

The contact sheet is `pictures/part2-stage2/sheet.jpg`.

## Part 2 stage 2 review carried out

This carries out the section "Part 2 stage 2: Drone Playground" of `PROUD-PLAN.md`. All changes are in `../drone-playground/` (`playground.js`, `things.js`, `words.js` and `play.mjs`).

1. **The handing over from close by: done.** The camera glides to the ground view at the touch, and the person takes the box one second after it. In the morning (cake, place 1), at sunset (kite, place 5) and at night (lantern, place 9) the drone, the person and the gift are all in the picture 0.4 seconds after the gift appears, and the drone is 230 to 245 pixels wide at 1366 by 768. No number in `EYE_TURN` changed.
2. **The pink hoop: done, but its last test is not met.** The hoop stands at (3, 26, −6). The nearest thing to it is the clock tower's balcony, 3.7 units away, so it is clear. The drone no longer grazes the clock. The clock tower's head still passes at the side of the picture and fills up to about a third of the width for about one second before the hoop when flying west, and just after it when flying east. The hoop is 12 units to the side of the tower, and at that distance the head is always wider than a sixth of the picture for a moment. The other place in the plan, z −32, is 14 units from the tower and was not flown; it would have nearly the same fault. The two straight test flights were pictured at dusk (16:50), because of the sky fault named below; the night flight of the whole play was at 20:00. A larger distance is a design decision.
3. **The pad's beam: done.** It sinks while the drone stands on the pad, and the other beams stand.
4. **The waiting person's light: done, with `K` = 12.** At 6 the night picture was clear, but the ranger's green top at sunset was still close to the dark behind it.
5. **Florence's sentence in the pads view: done,** with the writer's `P-say-pads-move`. "Undo" and "Start again" in that view set the sentence too. When the child leaves the view, the 7 seconds end at once, so that the sentence is never said away from the pads.
6. **The free places: done.**
7. **People and gifts in the view of the pads: done, at 1.8.** At 2.2 the neighbour at Tower Square covered the middle of the pad. At 1.8 the neighbour there still covers part of the "H", but the middle can be seen. A person who goes home from a pad goes back to the usual size.
8. **The bubbles: done.** The widest is 37 pixels at 1366 by 768 and 34 at 1280 by 720.
9. **The column on the near ring: done as written, but its test is met only when the pad lies ahead.** When the drone comes near a pad that lies beside or behind it, as in picture 18 of the whole play, the column is outside the picture while the sentence shows. The same happens for the last seconds of the sentence after the drone has flown past. The column also stays while the drone comes down, because the ring stays.
10. **The mark on a hoop: done.**

**What was played**, in the cloud copy, into `pictures/part2-stage2-r1/`: `play.mjs` at 1366 by 768 (`play-1366`) and at 1280 by 720 (`play-1280`). Every check passed at both sizes, with 0 page errors and no missing file. `items-1366` and `items-1280` hold the test pictures of the single items. `play.mjs` has one new check, for the sentence with eight pads. The contact sheet is `pictures/part2-stage2-r1/sheet.jpg`. `part2-check.mjs` was not run again.

**Seen on the way and not changed.** If the child presses "Take off" within about a second of choosing a sky, the sky stops halfway and the clock shows a time in between, such as 16:50 (`setSky` in `playground.js` stops when `flow` changes). The saved sky is right. The sparks of a delivery are large, see-through squares now that the camera is close. Movement, sound and glow could not be judged here.

## Part 2 stage 3 carried out

This carries out stage 3 of `PART-2-PLAN.md` (sections 5.1, 5.2, 5.3 and 7.5). Every sentence is the writer's, unchanged, from `PART-2-WORDS-WRITTEN.md`. No word was missing.

**F. Pilot Licence (`../levels/1-pilot-licence/`).** The aeroplanes' way in over the meadow is the two squares of Sky Rules, up to 30 units high. Six orange and white marker boards stand at its two ends. The route has a fourth ring with `F-haz-planes`. A flight through the way in counts once in each flight: the warning note, Florence's sentence, and an orange sign with an aeroplane for 3 seconds. The report has a row of five wings and a row about the way in. The licence card shows the wings of the flight on show, and the record's `licence` holds `wings` and `planes`.

- The marker boards are small from the air and cannot be seen in the picture from inside the way in.

**G. Landing Pads (`../levels/2-landing-pads/`).** "Plan again for market day" stands to the left of the last button. A press goes back to the table with the pads where they are. Twelve parcel boxes stand on the Depot's roof under `L-market-sign`, and the Depot's sign changes. `walks`, `results` and `resultSay` in `model.js` take a flag `market`. An earlier try of an ordinary day keeps its own walks when it is shown again, and the pile goes away while it is on show. "Keep these pads" writes `padsMarket: true` when the kept try was made on market day.

- The step opens with "Send parcels here" on the three pads, as after a moved pad, because the pads already stand. The child can move a pad first.
- The two signs of the Depot show beside the usual four signs on market day, except while a pad is held.

All 56 choices on market day, from `model.js`. No choice has three ticks. Sites 1, 3 and 7 are the best, with a dash and two ticks. Three more choices are quiet and safe but have a cross for the walk: 1, 3, 6; 1, 6, 7; and 3, 6, 7.

| Sites | Hill Homes | West Homes | Lakeside Homes | Old Town | Short walk | Quiet | Safe sky |
|---|---|---|---|---|---|---|---|
| 1, 2, 3 | 1 | 1 | 18 | 13 | cross | cross | tick |
| 1, 2, 4 | 1 | 1 | 18 | 2 | cross | cross | cross |
| 1, 2, 5 | 1 | 1 | 1 | 13 | cross | cross | cross |
| 1, 2, 6 | 1 | 1 | 2 | 13 | cross | cross | tick |
| 1, 2, 7 | 1 | 1 | 6 | 2 | dash | cross | tick |
| 1, 2, 8 | 1 | 1 | 18 | 1 | cross | cross | tick |
| 1, 3, 4 | 1 | 2 | 18 | 2 | cross | tick | cross |
| 1, 3, 5 | 1 | 2 | 1 | 13 | cross | tick | cross |
| 1, 3, 6 | 1 | 2 | 2 | 13 | cross | tick | tick |
| 1, 3, 7 | 1 | 2 | 6 | 2 | dash | tick | tick |
| 1, 3, 8 | 1 | 2 | 18 | 1 | cross | cross | tick |
| 1, 4, 5 | 1 | 22 | 1 | 2 | cross | tick | cross |
| 1, 4, 6 | 1 | 22 | 2 | 2 | cross | tick | cross |
| 1, 4, 7 | 1 | 22 | 6 | 2 | cross | tick | cross |
| 1, 4, 8 | 1 | 22 | 18 | 1 | cross | cross | cross |
| 1, 5, 6 | 1 | 22 | 1 | 13 | cross | tick | cross |
| 1, 5, 7 | 1 | 22 | 1 | 2 | cross | tick | cross |
| 1, 5, 8 | 1 | 22 | 1 | 1 | cross | cross | cross |
| 1, 6, 7 | 1 | 22 | 2 | 2 | cross | tick | tick |
| 1, 6, 8 | 1 | 22 | 2 | 1 | cross | cross | tick |
| 1, 7, 8 | 1 | 22 | 6 | 1 | cross | cross | tick |
| 2, 3, 4 | 22 | 1 | 18 | 2 | cross | cross | cross |
| 2, 3, 5 | 22 | 1 | 1 | 13 | cross | cross | cross |
| 2, 3, 6 | 22 | 1 | 2 | 13 | cross | cross | tick |
| 2, 3, 7 | 22 | 1 | 6 | 2 | cross | cross | tick |
| 2, 3, 8 | 22 | 1 | 18 | 1 | cross | cross | tick |
| 2, 4, 5 | 22 | 1 | 1 | 2 | cross | cross | cross |
| 2, 4, 6 | 22 | 1 | 2 | 2 | cross | cross | cross |
| 2, 4, 7 | 22 | 1 | 6 | 2 | cross | cross | cross |
| 2, 4, 8 | 22 | 1 | 18 | 1 | cross | cross | cross |
| 2, 5, 6 | 22 | 1 | 1 | 13 | cross | cross | cross |
| 2, 5, 7 | 22 | 1 | 1 | 2 | cross | cross | cross |
| 2, 5, 8 | 22 | 1 | 1 | 1 | cross | cross | cross |
| 2, 6, 7 | 22 | 1 | 2 | 2 | cross | cross | tick |
| 2, 6, 8 | 22 | 1 | 2 | 1 | cross | cross | tick |
| 2, 7, 8 | 22 | 1 | 6 | 1 | cross | cross | tick |
| 3, 4, 5 | 22 | 2 | 1 | 2 | cross | tick | cross |
| 3, 4, 6 | 22 | 2 | 2 | 2 | cross | tick | cross |
| 3, 4, 7 | 22 | 2 | 6 | 2 | cross | tick | cross |
| 3, 4, 8 | 22 | 2 | 18 | 1 | cross | cross | cross |
| 3, 5, 6 | 22 | 2 | 1 | 13 | cross | tick | cross |
| 3, 5, 7 | 22 | 2 | 1 | 2 | cross | tick | cross |
| 3, 5, 8 | 22 | 2 | 1 | 1 | cross | cross | cross |
| 3, 6, 7 | 22 | 2 | 2 | 2 | cross | tick | tick |
| 3, 6, 8 | 22 | 2 | 2 | 1 | cross | cross | tick |
| 3, 7, 8 | 22 | 2 | 6 | 1 | cross | cross | tick |
| 4, 5, 6 | 22 | 22 | 1 | 2 | cross | tick | cross |
| 4, 5, 7 | 22 | 22 | 1 | 2 | cross | tick | cross |
| 4, 5, 8 | 22 | 22 | 1 | 1 | cross | cross | cross |
| 4, 6, 7 | 22 | 22 | 2 | 2 | cross | tick | cross |
| 4, 6, 8 | 22 | 22 | 2 | 1 | cross | cross | cross |
| 4, 7, 8 | 22 | 22 | 6 | 1 | cross | cross | cross |
| 5, 6, 7 | 22 | 22 | 1 | 2 | cross | tick | cross |
| 5, 6, 8 | 22 | 22 | 1 | 1 | cross | cross | cross |
| 5, 7, 8 | 22 | 22 | 1 | 1 | cross | cross | cross |
| 6, 7, 8 | 22 | 22 | 2 | 1 | cross | cross | tick |

**H. Thirty in the Sky (`../levels/5-thirty-in-the-sky/`).** "Pause", "Carry on" and the signs over the craft are built as the plan says. The part's clock now runs on its own count of time, so it can stop. The state of a craft comes from the same places and rules that move it. The time paused is taken off the counted wait, and the "Pause" button does not count as something to do, so the wait is still measured as before.

- When the child pauses during the short view from the street, the picture goes to the usual view of the town, because from the street almost no craft can be seen or clicked. It goes back when the child carries on. The plan does not speak of this.
- Only one sign is open at a time, a craft's or a pin's. Both close at "Carry on".
- Cars, walkers and birds go on moving while the sky is still.

**I. The third question (`../levels/6-closing/`).** The two cards, the mark "This was your game", the movement, the three replies, the clue and the hints are built. The minutes are the ones that `node ../levels/4-make-way/check.mjs` prints for the wide path: **8 minutes** (22.25 seconds, 6 craft waiting) when nobody clicks Taxi 7, and **6 minutes** (16.63 seconds, 7 craft waiting) when Taxi 7 is sent down. The first answer is always the one Florence is looking for. `wayRight()` and the old words are gone, and `WAY_GAME` stays.

- The craft that moved aside are drawn with `waitPic()` in a row at the top of each card. That is why the left card has six and the right card has seven.
- `../levels/6-closing/taxi-check.mjs` measures the old third question's taxi and no longer applies.
- `quiz-check.mjs` takes `--out`, `--port` and `--from 2`.

**Scripts.** The play scripts of the three levels take `--out <folder>`. New runs are `--planes` in Pilot Licence, `--market` in Landing Pads and `--pause` in Thirty in the Sky. Landing Pads also takes `--port`.

**Checks (29 December 2026, in the cloud copy, on a slow shared machine).** The pictures are in `pictures/part2-stage3/`, and `sheet.jpg` there shows every change.

- The new runs of the three levels passed at 1280x720 and 1366x768, and each level's ordinary play with `--again` passed at 1280x720. There was no page error. Thirty in the Sky's script still calls "Back to the sky", "Keep this day" and "Carry on" cut, because it measures the turning outline too. In the pictures they are whole.
- While the day is paused, the clock, every craft and the streaks of wind moved by nothing, and the smallest place to click on a craft was 63 pixels.
- `quiz-check.mjs` passed with every record at both sizes: 50 screens, no fault.
- The whole game was played with `play.mjs` at 1280x720 through the whole ending. The run was stopped by its time limit of two hours while it was playing parts again from the map, so that last piece was run once more with `--from 8` and passed.
- That play showed "Plan again for market day" above "Back to the town map" and not beside it. The two buttons now stand in one row, and the run with `--from 8` shows it.
- `part2-check.mjs` found 0 problems, with the memory this play left. The ending passed at 1366x768.
- The longest wait in Thirty in the Sky was 12.1 seconds in the whole play. Its script at double speed with `--again` printed 96.1 seconds. The cause was not looked for: it may be the slow machine or the count itself.

**Not judged:** the movement, the sound and the glow, because this machine shows about one picture a second.

## Part 2 stage 3 review carried out

This carries out the last section of `PROUD-PLAN.md`, "Part 2 stage 3" (29 December 2026). The two new sentences are the writer's, unchanged. The pictures are in `pictures/part2-stage3-r1/`, and `sheet.jpg` there shows every change at both sizes.

1. **The aeroplanes' way in can be seen in the air.** Done with the plan's numbers. The frame is seen from the route view and from inside the way in. On the report it cannot be seen at either size, because the report card lies over that part of the town. No fallback fits this, so it was left.
2. **The report shows which rows cost a wing.** Done. The pale wings at the ends of the rows add up to the pale wings in the first row with one, two and three wings given up. No sentence wraps to three lines.
3. **Market day looks like market day.** Done at 1.7 times the size. The pile hides no ring and no label.
4. **One sign for the Depot.** Done. The sign moves up only for an overlap of more than 4 pixels. Without that it jumped up and down by 81 pixels, because the empty edge of the plate just touches a speech button and the picture sways by less than a pixel. No fallback was needed. The word "minutes" lies over the small white aeroplane on the board.
5. **The clicked craft has a ring.** Done with the fallback radius of 2.4. With 3.4 the ring was about 370 pixels wide in the picture, and with 2.4 it is about 260, which is still more than the 140 the plan asks for. The pin behind the sign turns pale and lets clicks through.
6. **The pause mark.** Done in the middle, 18 pixels under the top. At 1280 by 720 in the afternoon its foot touches the top of a yellow pin. It is clear of "Strong wind", of the discovery's note and of the clock.
7. **The row of craft is the same on both cards, with its line.** Done, and `quiz-check.mjs` now checks both. The row did not need to be smaller.
8. **The second answer.** The writer's sentence is in, but it takes three lines at both sizes and the plan asks for two at most. It is whole and nothing overlaps, and the plan gives no fallback, so it was left.
9. **The script no longer calls whole buttons cut.** Done. The outline is not an element of its own but the button's `::before`, so the button's words are measured against the button's own box. The script also prints the longest wait beside each picture.
10. **The long wait.** Nothing was changed. `play.mjs --again` at normal speed measured a longest wait of 10.7 seconds, in the first afternoon. The 96.1 seconds did not come back. The earlier run was at double speed, and other builders' browsers were running on the machine during this one.

**Checks (29 December 2026, in the cloud copy, on a slow shared machine).** There was no page error in any run.

- `--planes`, `--market` and `--pause` passed at 1280 by 720 and 1366 by 768. Pilot Licence with `--again` passed at both sizes, and Landing Pads' ordinary play and Thirty in the Sky with `--again` passed at 1280 by 720.
- `quiz-check.mjs --from 2` passed with all seven records at both sizes: 58 screens, no fault.
- The whole game was played once with `play.mjs` at 1280 by 720, through the ending and the levels played again from the map, and passed. The folders whose names end in `b` hold the final state of Landing Pads and of the pause. The folders of the same names without `b`, and `first/` and `q3-first/`, are earlier tries.

**Not judged:** the movement, the sound and the turning outline, because this machine shows about one picture a second.

## Small faults carried out (30 December 2026)

This carries out the last section of `PROUD-PLAN.md`, "Small faults: repair plan (30 December 2026)". No sentence was written or changed. No shared folder was changed. The pictures are in `pictures/small-faults-r1/`, and `sheet.jpg` there shows every item at both sizes.

1. **"Your first flight" on the night map.** Done with the plan's numbers, and the fallback was not needed. Every letter is read in all 24 crops (`1-label-crops-three-times.jpg`), and the label touches no sign and no button. At 1366 by 768 the label finds a place outside the air over the Depot and the pads. At 1280 by 720 there is no such place, so it stands in that air, and `window.game.why` now says so. The Drone Playground's play accepts that one reason. `play.mjs` still prints it as a problem.
2. **The flight report.** Done. The card stands on the left after a flight through the aeroplanes' way in, and the whole frame is seen. It stands on the right after another flight. The place where the flight landed is seen.
3. **The ring round the clicked craft.** Left as it is, as the plan says.
4. **The third question.** Done with 575 pixels and 12.8. Every answer takes two lines. The baseline of the line over the craft was also moved from 11 to 12, because the larger line stood about one pixel above its picture in `quiz-check.mjs`.
5. **The Depot's market day sign.** Done with a number that is not in the plan. With `[68, -0.6, 27]` the last line lay on the "Safe sky" flag. Moving the third number to 24 was not enough. The plan's last fallback, `[62, -0.6, 27]` with 280 pixels, did not save a line, and the sign jumped up over the aeroplane at 1280 by 720. So the sign is at `[68, -0.6, 23]`, 250 pixels wide, and hangs 8 pixels higher (`translate(0, -8px)` instead of `4px`). It is clear of the aeroplane and the flag at both sizes. The thin line runs towards the sign, but the houses and trees hide its last part.
6. **"Take off" straight after choosing a sky.** Done. The hour reaches 20 after "Night" and 10 after "Morning".
7. **The column of light over the near ring.** Done. At 12 units above the pad the column is seen with the pad 5 units to one side and with the pad ahead. The drone was put in its place by the proof script and not flown there. The fallback was not needed.
8. **"Florence's three questions".** Done. The button ends 20.8 pixels from the edge at both sizes and has the turning outline with the pointer on it.
9. **"Send parcels here".** Nothing was changed. The corner moves less than 2 pixels sideways but about 4.5 pixels down under the pointer, apart from its nod. The rule in the plan was tried and made no difference, because `level.js` places the sign by its own corner in every picture, so it was taken out again.

`play.mjs` had a fault of its own: `--from 4` opened a map where Sky Rules was still locked. That is repaired. It also has `--no-glow`, which leaves the glow out.

**Checks (30 December 2026, in the cloud copy).** The final run of every check had no page error.

- `--planes` and `--market` passed at both sizes. `quiz-check.mjs --from 2` measured all seven records at both sizes. The record "sample" was run again after the last change to item 4, and it had no fault.
- The whole game was played with `play.mjs` at 1280 by 720 in eight parts (`game-part-1` to `game-part-8`), without the glow, and every part passed. The parts did not share one record: each began from the ready-made record for its place in the game. The machine ran out of memory while other builders' browsers ran, so several runs were stopped by the system and started again.
- The Drone Playground's own play passed whole at 1280 by 720.
- `part2-check.mjs` found 0 problems, run in pieces for the same reason, with the memory of the play of 29 December.

**Not judged:** the movement, the sound and the glow.
