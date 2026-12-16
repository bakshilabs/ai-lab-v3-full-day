# Operation Surprise, the joined game

These notes say what the joined game is, what was played, and what is still wrong (16 December 2026).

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

## What was played

- `play.mjs --test` (the house map as when the opening and Cake Smuggler are done, at 1280 by 720) ran three times. The last picture, `pictures/run-20261216-030635-test/001-test-map.jpg`, shows the six tags apart from one another, Cake Smuggler ticked, Guest Pass Dash with the turning outline, Surprise Countdown and Surprise! locked, Juno's list with one tick, the hat on the hub with its count, the buttons at the top, and Florence's W4 in her band. It reported no page error; its one remaining complaint (a tag within eight pixels of Nook's words) was a margin in the check, which now counts only real overlaps.
- `play.mjs --from 0 --to 0` ran once and stopped on the opening's fault above. When it was run again after the repair, the Mac's safety check refused it, so the whole play has not been run. The refused command and every command still waiting are in HANDOVER.md under "The joined game".

## What is still wrong or not known

- The whole play has not been run, so nothing after the opening's first second has been seen inside the game: not the opening, not any level in the frame, not the glide back to the map, not the world map after "Finish", and not 1366 by 768.
- The opening and Surprise Countdown have never been seen in a browser beyond the opening's title and devices step (`levels/0-opening/pictures/joined-probe-1/`). Their runs are the most likely to stop.
- Cake Smuggler is played by its tubes route, because its garden route still stops at the pond.
- The house is drawn quite small at the map camera given in `house/layout.js`, so the six tags crowd above it at 1280 by 720.
- Nothing has been heard: the music and sounds cannot be judged in these runs.
- The open questions of the joined game are in QUESTIONS.md and the missing words in NEW-WORDS.md, both under "The joined game".
