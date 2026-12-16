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

## The repairs of 16 December 2026 (cloud copy), after the first plays on the MacBook

The main session played the joined game one level at a time on the MacBook. The opening stopped at its title, Guest Pass Dash stopped with no "Open the front door", Surprise Countdown did not open (levels 2 and 3 were not marked done because two runs wrote the same record at once), and the map after Secret Spill! reported a tag touching the hat. These are the causes and the repairs.

- **The opening stopped at its title.** The play script waited for `window.ready` in every level's frame, but only levels 1 to 6 set it (in their `core.js`); the opening has no `core.js`. `levelPage()` in `play.mjs` now waits for the opening's first step (`window.surprise.step`) and for `window.ready` in the other levels. The press of "Start" was never the fault.
- **The waits followed the wall clock.** The level kit moves a level's clock at most a tenth of a second for each picture drawn, so where pictures are drawn slowly the levels run slower than the wall clock, and Cake Smuggler's tubes ran past the script's time limit. `sec()` in `play.mjs` now waits on the level's own clock (counted in the frame as `window.__gc`), and every other time limit is six times longer away from the Mac (`SLOW`; on the Mac it stays 1). Surprise Countdown's loop that answers the house's asks also lasted only four minutes of the wall clock, so here it never answered anything; it now lasts as long as the half hour does. Away from the Mac the browser is started with SwiftShader, as BUILDER-RULES.md section 5 says.
- **Guest Pass Dash.** A visitor's ring shows while the visitor is still walking up the path. The script now gives each band only when the visitor stands still, and then checks that this visitor wears the band and the length it was given, so a band that lands on the wrong visitor is reported as a problem. The fault did not appear again in two plays here.
- **Tags overlapping on the house map.** The search for the tags' places tried too few places, so on a crowded map two tags (Guest Pass Dash and Nook's Clue Chain after level 2) stayed touching. `unclutter()` in `game.js` now tries places in smaller steps and, where two tags still touch, tries every pair of their free places together. `window.game.tagBoxes` and `window.game.keepBoxes` give the boxes it used.
- **The turning outline on the next tag was a small square.** The tag's hole was drawn with `::before`, which the shared turning outline needs. The hole is now its own element (`<i class="hole">`, in `game.css` and `styleTags()` in `game.js`), so the next tag carries the whole turning outline.
- **Surprise Countdown** (`levels/5-surprise-countdown/`): Nook's main switch covered Peep's ring and the hall clock; it now stands further left and a little higher, still beside the hub (`level.js`, the two `over()` lines of the lever). The two counts under the result pictures covered the pictures and the timetable; the row and the counts now sit higher (`level.css`, `.sc-row` and `.sc-counts`).
- **Surprise!** (`levels/6-surprise/`): the said slip covered the first two clue cards on Nook's shelf. The shelf now starts to the right of the widest said slip, and its cards are 166 pixels wide so that four still fit in a row (`level.css`, `.os6-shelfout` and `.os6-shelfcards .os6-clue`).
- **Two checks in the script.** The question screens say "There is no score.", which the forbidden-word check read as a score; that one sentence is now left out of the check, as in Impossible Inventions. After "Finish" the script loaded the game again but kept counting maps from the earlier page, so it would have waited for ever; it now counts from 0 on the new page.

## What was played (cloud copy, 1280 by 720, pictures drawn by SwiftShader)

- Each part alone first: the opening; Cake Smuggler with Guest Pass Dash; Nook's Clue Chain with Secret Spill!; Surprise Countdown; and Surprise Countdown with Surprise! and the world map. Surprise Countdown was played in a browser for the first time and ran to its end: the house asked about the last guest, the lights, Teddy and hiding, and the counts agreed (10 clues, the quiet surprise).
- **The whole play, `play.mjs --from 0 --to 6`, passed with no problems** in 86 minutes: from the title through the world map, the ride, all six levels, the Mission Debrief and the three questions, "Finish", the world map with Operation Surprise finished, and the house map afterwards with every tag ticked. Its contact sheet is `pictures/run-20261216-174423-straight-0-6/sheet.jpg`.
@@ROUTES@@

## What is still wrong or not known

- **Surprise Countdown.** While the house asks about the last guest, its three band choices stand over the music, hall speaker and power meter rings. "Lights down. Everyone hide!" stands over most of Nook's main switch for the few seconds it shows. The music, hall speaker and power meter rings touch each other by a few pixels. In the sample path the last guest is given the Sun Room band and the timetable then shows a dash for "Last guest"; whether that is the intended result was not judged. The close-up window shows a plain wall while the child sets the house.
- **Secret Spill!** In the dial step a card stands over part of the hall clock, and at the top right a small sign ("Ask the person first") sits close to the hat's words.
- The house map is crowded at 1280 by 720: six tags, the hat and its words share the top half of the picture, as before.
- Nothing was played at 1366 by 768, nothing was heard, and smooth movement cannot be judged at one or two pictures a second.
- Cake Smuggler is still played by its tubes route, because its garden route stops at the pond (the level's own NOTES.md).
- The open questions of the joined game are in QUESTIONS.md and the missing words in NEW-WORDS.md, both under "The joined game"; nothing was added to either.
