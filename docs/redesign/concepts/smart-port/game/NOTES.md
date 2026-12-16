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

## What is still wrong

1. **Two pairs of boards touch on the port map** when the next board shows its name: the opening's board and Container Sort's (after Agent Jobs), and Container Sort's and Hand-off Debugger's (after Crane Scheduler). The repair is written in `../HANDOVER.md` and has not been made.
2. **The Port Board cannot be clicked on the map** (`../QUESTIONS.md` item 123). It needs a decision by the director about the map's camera or the places of boards 0 and 1. Box 07's close look has not been played.
3. **The Mission Debrief in the closing does not fit the picture** at 1280 by 720 (`pictures/w6/L6/02-debrief.jpg`): the board runs below the top of Florence's band, the bottom cards are cut off, and in the "What you did" column the sentence about Lofty's message lies on top of the small picture's own words. The closing's own checks report the same ("board leaves the picture", "can overlaps photo"). This is a fault of the closing level, not of the joining, and was not repaired here.
4. **The levels' own checks** in `w6` still find what they found by themselves: Marla and Finn smaller than the brief asks in the opening, frames over boxes in Container Sort, white lines on top of each other in Crane Scheduler, a panel over a spanner and a hook under Finn's bubble in Hand-off Debugger, a card leaving the picture in Port Rush. See `pictures/w6/report.json`, `levelFindings`.
5. **The shared world map** (`../../world/`, not this game's folder) shows the town signs of chapter 2 on top of one another at 1280 by 720 ("Impossible Inventions" under "Rocket Base", "Smart Port" under "Rescue Crew"; `pictures/w6/019-world-world-map.jpg`). This builder did not change the shared folder.
6. **Agent Jobs' third trial hour is long**: about 80 seconds at speed 2 when the level is played by itself, and more inside the game on a busy Mac (`../QUESTIONS.md` item 124).
7. The marks listed in `../QUESTIONS.md` item 119 are not built, and the sentences the game borrowed are listed in `NEW-WORDS.md`.

## How to play it again

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/smart-port/game/play.mjs --run=<new folder> [--from N --to M] [--back] [--careless] [--questions] [--closings] [--size 1366x768]
```

Every run writes to a new folder in `pictures/`, with a contact sheet `sheet.jpg` and `report.json`. A run that does not start at 0 carries the device's memory from `pictures/state-after-<N-1>.json`, which the last whole play wrote.
