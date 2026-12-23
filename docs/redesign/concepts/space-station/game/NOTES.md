# Space Station, the joined game: the builder's notes

## The files

`index.html` is the page, `game.css` its look and `game.js` the station map, the plates and the frame that a level plays in. The levels stay whole pages of their own and speak to the game by messages. `play.mjs` plays the whole game with the mouse alone, and `shot.mjs` takes pictures of the station map at every stage. The port is 9410 for the play and 9411 for the pictures.

## How it works

The game opens straight into the opening. After each level the station map is shown from outside, and the next plate has the turning outline. A plate that is not open yet is white, and Florence says what comes first. Any finished level can be played again. When all nine parts are finished, a return to the game shows the three choices.

## The proof that the station map changes from the record

`shot.mjs` draws the map from ready-made records after no level, after one level, and so on to all nine (the folders `pictures/map*`). The Garden is on the station only after Station Expansion Day, and it wears the child's colour. The whole play shows the same from a real record: Kestrel at the front, the crates on the rack, the new white panel, Swift with its wings open, the jar in the Lab window, the Garden and the Studio's rooms. Florence's first sentence on the map names the newest of these.

## Faults found by playing the joined game, and repaired

1. No level could be clicked inside the game, because the frame inherited "no pointer" from the shared kit's layer. The frame now takes the pointer.
2. The Mission Debrief's board lay under the round map button. It now begins to the right of it.
3. The level's title lay on the speech bubble at the start of Docking Duel. Bubbles now wait until the title has gone, in every level.
4. A finished game opened with the discovery book's separate fact card on top of the three choices. The fact stands on the back of the postcard in this game, so the separate card is no longer dealt.
5. In Spacewalk Fix, Bobbin's yellow ring and a part of its body hid the figure that it had measured. The figure can now be read inside the ring.
6. In Crew Combo, the words "minutes" and "Night" lay on each other when the strip ran over several orbits. They have a row of their own then.
7. In Station Expansion Day, the first day's strip was cut off at the top after a second day. It now stands to the left of the other papers.

## What the play script does that a child does not

This machine draws about one picture a second. Docking Duel and Crew Combo run on a clock, so the script loads the joined game again at half speed or slower for these two, and at full speed for all the others. The record on the device carries over each time.

## The plays

| Run | Folder in `pictures/` |
|---|---|
| The whole game, unbroken, 1280 by 720 | `play-straight-1280x720-20261223-134819` |
| The whole game, unbroken, 1366 by 768 | `play-straight-1366x768-20261223-064142` |
| Careless, from the title to the postcard | `play-careless-1280x720-20261223-103611` (its script then looked for a button that is only there with the stamp) |
| Careless, the closing again to the world map | the later `play-careless-1280x720` folder |
| A finished game: the three choices, "My Discoveries", every level opened from the map and closed by its round button, and Mystery Sample played again | the last `play-back-1280x720` folder |

Two earlier folders named `play-straight-1280x720` hold plays that stopped at a fault of the script, and they went on from the saved record in the next folder. Each folder has its own `sheet.jpg` and `log.txt`.

## Not checked

Smooth movement, sound and music have not been judged by a person. The length with a real child has not been measured.
