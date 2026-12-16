# Smart Port, the joined game: notes

These notes were written on 16 December 2026 by the second builder of the joined game. The first builder was stopped part-way (it had built `game.js`, `game.css`, `index.html`, `play.mjs` and `shot.mjs`, and played the runs `w0` to `w4` and the map pictures `m1` to `m8`, but had written no notes); the second builder continued from its work.

## What exists

The joined game is in this folder and opens with `index.html`. It is built the way Power City's joined game is built, and follows `../DIRECTION.md`, `../BUILDER-RULES.md` and `docs/redesign/GAMES-7-12-UPDATE.md`.

- **A new game** opens the opening level by itself, at its title screen with one "Start" button. The opening then shows the shared world map of twelve towns and the ride into the port; the page shows no controls of its own until the port appears.
- **The port map** is the game's own map of its levels: the shared port seen from a high corner over the sea, at the light of how far the child has got (dawn, early morning, bright morning, cloud shadows, fog, sunset, night). Each level has an enamel board on posts at its own place in the port. A board that can be played is yellow, a played board has a green tick, and a board that is not open yet is grey and rattles when clicked while Florence says which level comes first. Only the next board carries the turning outline and shows its name all the time; the others show their number until the pointer is on them. Container Sort and Crane Scheduler open together after Agent Jobs, and the child may choose the order.
- **Marks of the child's work** appear on the map when the child comes back from a level: the camera glides for about three seconds to that level's place, a chime plays and the mark grows in. The marks are drawn from the record (the house flag, the agents at their posts, the lorries, the yard, where the cranes stand and the Port Board's rows, the brass collar on the tube, a crooked box if one swung in the wind, Kittiwake at her berth until the closing sends her out).
- **The round button at the top left** is a globe on the port map, which goes to the shared world map (`../../world/index.html?from=port`), and the round map button inside a level, which comes back to the port map.
- **At the top right of the port map** are "My discoveries" (the shared discovery book from `../../discovery/`, with the fact card "The box that fits everywhere"), "Start a new game" (shown only when something has been played, and asked again with "Yes, start a new game" and "No, keep my game") and the music switch.
- **Music** uses the four pieces the owner chose for Eco Town, as listed in `game.js` and `../QUESTIONS.md` item 120; Hand-off Debugger has none because of its fog.
- **The record on the device** is the levels' own `smartport.v1` and the game's list of finished levels, `smartport.game.v1`, which the world map reads. Nothing names the child.
- **The closing** holds the Mission Debrief and Florence's three questions (shared code from `../../debrief/`), the fact card, the jobs and the photograph; its last press goes to the world map, where Smart Port shows as finished.

Changes this builder made: in `game.js`, the point the play script uses for a close look must now lie on the thing itself, inside the picture, and outside every board as it is with its name showing (before this, the click on the Port Board opened the opening). In `play.mjs`, the careless play goes back to the map if a close-look click opens a level, also tries box 07's close look, and the levels' 90-second waits get 240 seconds inside the joined play. No level was changed by this builder. The first builder filled in the card's title in `../port/discoveries.js` (`../QUESTIONS.md` item 111).

## What was played

- **Run `w5`** (whole game, `--back --careless`, 1280 by 720): it stopped in Agent Jobs, because the third trial hour took longer than the level's 90-second wait on the busy Mac. No page errors.
- **Run `w6`** (whole game, `--back --careless`, 1280 by 720, 12.9 minutes): every level from the opening to the closing was played from its board along its own sample path, each one came back to the port map and was counted as played, the closing's last press reached the world map with Smart Port finished, the opening and Agent Jobs and Crane Scheduler were opened again from the map and left by the round map button, and the careless child's locked board, "Start a new game" answered "No", a double click on a board and the round map button in the middle of a level all behaved. **0 page errors.** The contact sheet is `pictures/w6/sheet.jpg`. Four map checks found boards touching (see below), and the close look of the Port Board failed.
- **Run `w7c`** (the careless play alone): after the repair of the close-look point, the play found no point of the Port Board that a click can reach on the map. 0 page errors.
- After that the Mac's safety check refused two commands (the new board places and the next careless play). They are in `../HANDOVER.md` under "The joined game, second builder", with the runs that were still waiting. The whole play at 1366 by 768 has not been run.

## Repairs and plays in the cloud copy (16 December 2026, third builder)

These were made in the cloud checkout, where the picture is drawn in software at one or two pictures a second, so a play takes about eight times as long as on the Mac. Nothing a child reads was written or changed.

What was changed:

- **The boards on the port map no longer touch.** In `game.js` (the list `LEVELS` near the top), the opening's board stands lower (its `up` from 3.4 to 2.6), Container Sort's board stands higher (its `up` from 5.4 to 7.2), and Hand-off Debugger's board stands further east beside the tally hut and a little higher (from `tallyHut.x + 4.6`, `up: 3.6` to `tallyHut.x + 8.0`, `up: 4.2`). The earlier builder's proposal (5.4 to 6.4 and 4.6 to 6.4) was tried first; it still left the opening's board and Container Sort's touching and Hand-off Debugger's board five pixels from Container Sort's, so the places were taken a little further. The map pictures `pictures/c3/` (every state from `map=0` to `map=5`, 1280 by 720) and `pictures/c4/` (`map=0`, `map=1`, `map=3`, 1366 by 768) report no board touching another board, a button or Florence's band. Every board still stands at its own part of the port.
- **`window.game.ready`** in `game.js` is true once the map accepts presses (the map ignores presses for 600 milliseconds after it settles), and `play.mjs`'s `mapReady()` waits for it, as was done for Impossible Inventions. Nothing the child sees changed.
- **`play.mjs`**: pictures may take three minutes before they count as failed (a picture of the lit port took more than 60 seconds on the busy machine and stopped run `cw1`); on the careless route Florence's sentence about a board that is not open is read before the slow picture is taken, because she holds it for 3.5 seconds; on the back route the "Skip the instructions" button is pressed as the levels' own scripts press it (the one that is visible, with `force`), because Crane Scheduler has a second, hidden one.
- **The levels' own `play.mjs` files** (all six levels before the closing) wait after "Show me" until the drawn pointer of the demonstration has gone before the child's own try. The demonstration runs on timers, which a slow machine stretches; in run `cw1` Agent Jobs' own try was made while the demonstration was still running and the tag did not land, and in `cw2` Crane Scheduler's crane rings were not there yet.
- **The closing (`../levels/6-closing/level.css`)**: the rule that sized each card's picture on the Mission Debrief also made the two small faces inside Lofty's slip 130 pixels tall, which pushed the slip's words down over the card's own sentence; the rule now sizes only the card's own picture (`.dq-pic > svg`). The words "Mission Debrief" moved 50 pixels to the right, clear of the round map button. On a question screen the discovery glass lay over "Skip the questions"; it is now hidden while a question is open, as in Festival Frenzy's finale.

What was played (1280 by 720, 0 page errors in every run):

- **The whole game** in three runs that follow one another through the saved records: `cw1` (the opening, passed; it then stopped in Agent Jobs on a slow picture), `cw2` (Agent Jobs to Hand-off Debugger, all passed; it was stopped part-way into Port Rush by its own two-hour limit), `cw3` (Port Rush and the closing to the world map, "no problems", Smart Port shown as finished). The joined game found nothing of its own in any of them: every level opened from its board, came back to the map and was counted, and every map check passed (no overlaps, one turning outline, no yellow on a locked board, Florence's box never empty). Agent Jobs took 32 minutes here and its trial hours about 100 seconds each. One contact sheet of the three runs together is `pictures/sheet-whole-play-cw1-to-cw3.jpg`.
- **The back route** (`cb2`): the opening again from its board (from the ride, with "Skip the ride"), Agent Jobs and Crane Scheduler again with "Skip the instructions", each left by the round map button; every board stayed open. Passed.
- **The careless route** (`cc1`, from the state after Container Sort): the locked board's sentence, "Start a new game" answered "No", the double click on a board and the round map button in the middle of a level all behaved. It still fails on one point that needs the director: no point of the Port Board can be clicked on the map (`../QUESTIONS.md` item 123), and box 07's close look cannot be reached either.
- **The questions route** (`cq1`) and **the closings route** (`ccl1`): both reached the world map; "Give me a hint", two other answers, "Skip the questions", the closing with no discoveries, "My discoveries" and "Start a new game" (the record emptied, the title again) all worked. These two ran before the discovery glass was hidden on question screens; that repair was seen in a single picture of question 1 only.

## What is still wrong

Updated on 16 December 2026 after the cloud plays above.

1. **The Mission Debrief does not fit above Florence's band** at 1280 by 720 (`pictures/cw3/L6/02-debrief.jpg`): the sheet runs to 694 pixels and the band starts at 530, so the bottom of "What happened" and "What you did" are cut off. The words no longer lie on each other. Even with every card's picture shrunk from 132 to 84 pixels the sheet would still end near 646, because the "What you did" column holds two cards and a note; making it fit needs a decision (smaller pictures, a different arrangement, or part of it on the page of notes), so it is left for the director.
2. **The Port Board and box 07 cannot be clicked on the map** (`../QUESTIONS.md` item 123): the careless route finds no point of either that a click reaches. A decision about the map's camera or the boards' places.
3. **The closing's photograph step**: Finn's bubble "Your box got there." lies over the top left corner of the photograph (`pictures/cw3/L6/16-photo.jpg`). The closing's own check also reports that the canister "leaves the picture" in the lamp, flash and end steps; it is not seen there, so it seems only to be measured while hidden.
4. **The levels' own checks** still find what they found before: Marla 214 and Finn 152 pixels tall in the opening's first page (the brief asks for 300 and 220), frames over boxes in Container Sort, four things in Crane Scheduler, a panel over a spanner and a hook under Finn's bubble in Hand-off Debugger, and a card leaving the picture in Port Rush's second large card. See `report.json` in `pictures/cw1`, `cw2` and `cw3`.
5. **The opening's world map step** shows Florence's band empty while the world map appears (`pictures/cw1/L0/02-map-arriving.jpg`); it fills on the next picture.
6. **The shared world map** shows chapter 2's town signs on top of one another (not this game's folder).
7. **Agent Jobs' third trial hour is long** (`../QUESTIONS.md` item 124), and the marks in item 119 are not built. The sentences the game borrowed are listed in `NEW-WORDS.md`; no new sentence was found missing in these plays.
8. Not played in the cloud: the whole game at 1366 by 768 (only the map pictures were taken at that size), and the questions and closings routes after the glass repair.

## How to play it again

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/game/play.mjs --run=<new folder> [--from N --to M] [--back] [--careless] [--questions] [--closings] [--size 1366x768]
```

In the cloud copy: `NODE_PATH=$(npm root -g) node <full path>/play.mjs ...`, run in the background with a limit of well over two hours, or in parts with `--from` and `--to`; the routes alone run with `--from=7 --back`, `--from=7 --careless`, `--questions` and `--closings`.

Every run writes to a new folder in `pictures/`, with a contact sheet `sheet.jpg` and `report.json`. A run that does not start at 0 carries the device's memory from `pictures/state-after-<N-1>.json`, which the last whole play wrote.
