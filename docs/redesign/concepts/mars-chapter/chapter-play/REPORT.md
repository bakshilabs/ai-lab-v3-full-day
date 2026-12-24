# One play of the whole Mars chapter

This play was made on 24 December 2026 at 1366 by 768. All six games were played in their order, each with its own play script, in one browser profile and on one server address, so that the record that each game keeps on the device was there for the next game. Nothing in any game was repaired or changed. Movement, sound and smoothness were not judged, because this machine has no graphics card.

All paths below start at `docs/redesign/concepts/`.

- The pictures of the maps, arrivals and endings are together in `mars-chapter/chapter-play/pictures/between/between-games-sheet.jpg`.
- The people who appear in more than one game are side by side in `mars-chapter/chapter-play/pictures/between/people-sheet.jpg`.
- What the maps showed after each game, in words, is in `mars-chapter/chapter-play/pictures/between/between.log`.

## Each game

| Game | Result | Its own contact sheet |
|---|---|---|
| 13 Space Station | It passed, with no faults found by its script. | `space-station/game/pictures/play-straight-1366x768-20261224-164335/sheet.jpg` |
| 14 Mars Landing | It passed, with no faults found by its script. | `mars-landing/game/pictures/play-straight-1366x768-20261224-173051/sheet.jpg` |
| 15 Mars Base | It did not pass in one run. It stopped once in level 5 and was finished in a second run, which had no faults. | `mars-base/game/pictures/whole-1366x768-20261224T183247/sheet.jpg` and `mars-base/game/pictures/whole-1366x768-20261224T195355/sheet.jpg` |
| 16 Mars Farm | It passed, with no faults found by its script. | `mars-farm/game/pictures/play-1366x768-20261224-204235/sheet.jpg` |
| 17 Mars Signal Crisis | It passed, with no faults found by its script. | `mars-signal-crisis/game/pictures/chapter-sample-1366x768-20261224-212221/sheet.jpg` |
| 18 Mars Mayor | It passed, with no faults found by its script. | `mars-mayor/game/pictures/play-straight-1366x768-20261224T220018/sheet.jpg` |

**Where Mars Base stopped.** In Life-support Crisis, after the heat pipe was mended and the view of the base came back, the script clicked the outlined Water room once and nothing happened. The script waited seven minutes and stopped, while the room was still ringed (`mars-base/game/pictures/whole-1366x768-20261224T183247/181-stopped.jpg`). The same step worked in the second run, which went on from part 5 with the same record. The cause is not known. A child could click again, but nobody has tried whether a second click works.

## What the next game remembers

These checks passed.

- **Finished games show as finished.** After every game, the map showed a tick on each game finished so far. After Space Station the map of Earth also showed it as "Finished". After Mars Mayor all six had a tick, and Florence said that all six missions on Mars are finished.
- **The right game is marked next.** After each of the first five games, the correct next game had "Next" and the moving outline, and clicking its sign opened that game. The red disc of Mars on the map of Earth opened the map of Mars.
- **The journeys in are the ones that AGREEMENT.md gives.** They are Kestrel's trail up to Lantern, Albatross leaving Lantern, the buggy to the base, the seedling trolley through the tube, the buggy with the salad crate past the mast, and the tram from the Big Dish. The city rises on the map before the tram ride, and the last picture shows Earth as a bright point.
- **The child's own choices carry over.** The blue Garden is on Albatross in Mars Landing. The flags, the pennant and the beams on the map kept the colours chosen in games 14 to 18, and the city kept the name "Starry Home".
- **No text in square brackets was seen in any of the six games or on the maps.** A watcher read the words on every page and in the drawn labels throughout, and it found none.
- **The people match.** Zara, Tomas, Noor, Emeka, Mei, Idris and Leila have the same faces, hair and clothes from game to game, with the changes of age that AGREEMENT.md gives for Mars Mayor. Two small differences are in the list below.

## Faults and points found

None of these was repaired. The first four are about what one game leaves for another.

1. **"Replay Mission" in one game makes the other games forget that their instructions have been seen.** Pressing it in Mars Base removed twelve marks that belonged to Space Station and Mars Landing. The cause is the shared `forget()` call, which clears the marks of every game. This was read in the record of the device and has no picture.
2. **After "Replay Mission", the map shows a finished game as not finished.** Mars Base lost its tick and its building, and "Next" went back from Mars Farm to Mars Base (`mars-chapter/chapter-play/pictures/between/mbase-map-after-replay-mission.jpg`). AGREEMENT.md section 5.4 does say that the list of finished parts is cleared, so this needs a decision and may not be a fault.
3. **Mars Landing does not record where the child landed.** AGREEMENT.md section 4.6 asks for the place to be kept. A child who lands on Pale Pan would therefore not see the flag there on the map. This was found by reading `mars-landing/levels/0-opening/level.js`; the play landed on Striped Shelf, so there is no picture.
4. **Space Station's opening gives the wrong number of finished games.** Florence says that the city has finished all twelve of its jobs, but the map beside her shows thirteen ticks, because Community Planners is now on it (`space-station/game/pictures/play-straight-1366x768-20261224-164335/002-opening-map.jpg`).
5. **The game's sign looks different in some openings.** In Space Station (`003-opening-sign.jpg`), Mars Farm (`04-sign.jpg`) and Mars Mayor (`006-opening-sign.jpg`) it has a plain number and "Next" in sloping letters. In Mars Landing, Mars Signal Crisis and on the map itself it has a dark round number and a dark "Next" label. The three pictures are in the run folders named above.
6. **Florence asks for a click before there is a sign to click.** This happens while the map is still building itself in Mars Base (`02-map.jpg`), Mars Farm (`02-map.jpg`) and Mars Mayor (`002-opening-the-city-rises-1.jpg` to `005-opening-the-city-rises-4.jpg`).
7. **Noor's skin looks much lighter in Mars Mayor than in Mars Signal Crisis.** The colour written in the code is the same, so the light of each scene makes the difference (`people-sheet.jpg`, second row).
8. **Noor wears her glasses on her face in Space Station and on the cord in the later games** (`people-sheet.jpg`, first and second rows).
9. **The picture of the door in Mars Farm's ride is wholly white** above Florence's band (`mars-farm/game/pictures/play-1366x768-20261224-204235/07-door.jpg`). It looks like a white fade, and it was not measured how long it lasts.
10. **Mars Farm's last choices show two map buttons,** "Go to the map" and "Go to the Mars map" (`mars-farm/game/pictures/play-1366x768-20261224-204235/176-choices.jpg`).
11. **The haze behind the titles of games 14 to 18 shows flat slabs with dark gaps between them** (for example `mars-chapter/chapter-play/pictures/between/mfarm-next-game-opens.jpg`).
12. **The ticks are green in the openings and yellow on the maps.** On the maps they can be clicked, so the difference may be meant (compare the first and fourth columns of `between-games-sheet.jpg`).

## What was not a plain play

- **The record of Mars Base was rebuilt once.** The script of Mars Base ends by pressing "Replay Mission", which clears its finished list. A mistake in the play tool then saved that cleared record over the good one. The good record was put together again from the play's own log, with all nine parts finished, and Mars Farm was played from the start on it. The maps after Mars Base were taken again on that record.
- **Mars Mayor's script empties the device before it starts,** so it was given the record saved after Mars Signal Crisis, which holds the records of the five earlier games.
- **The games were played by their scripts and not by a person.** Mars Signal Crisis has a shorter set of pictures (79) than the others.
