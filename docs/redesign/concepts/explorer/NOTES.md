# Notes on the shared parts for explorers

## Small faults carried out (30 December 2026)

This section carries out the last section of `PROUD-PLAN.md`, "Small faults: repair plan (30 December 2026)". The pictures are in `pictures/small-faults-r1/`, and `sheet.jpg` there shows all of them with the item named under each one. All pictures were taken at 1280 by 720 and at 1366 by 768, except the three enlarged pictures of the read-aloud button, which do not depend on the screen size. No page errors were counted in any of the picture runs.

1. **The band after the reveal: done.** `finished.js` now puts "You have finished this mission. Now you can choose what to do next." in Florence's band and empties the tray, and it gives the band back when the child leaves for the map. It was seen in Eco Town, Smart Port and Mars Farm. One exception: in Mars Farm's own closing level the game keeps its own sentence (W225) and its button "Go to the Mars map" beside the three choices, because the level waits for that button. The line that puts them back is in `mars-farm/levels/8-closing/level.js`. The shared sentence shows there when the finished game is opened again.
2. **The large name on the maps: done** with the first values, in `passport.css`. It was seen on the chapter 1 map, the chapter 2 map and the map of Mars.
3. **The read-aloud button while it reads: done** with the first value, in `speak.js`. The button is now called "Pause the reading". It was seen in Rescue Crew, Sky Routes and Smart Port, where the port's own "Pause" stands on the same screen.
4. **Rocket Base's farewell: done, but not by this builder.** The Rocket Base builder had already made the change in `rocket-base/levels/6-closing/`. It was checked here: with one finished game the words "All six games finished" do not show, and with all six they do. That builder also draws the unfinished towns pale, while the plan says that the world stays fully lit on any record.
5. **The next town's sign: done** with the first values, in `world/signs2.js` and `world/world.css` (class `wnext`). It was seen in the openings of Festival Frenzy, Impossible Inventions and Rocket Base. The signs of City Streets and Space Station did not change. One line of the proof is not met: Festival Frenzy's sign covers most of City Streets' tick, and Impossible Inventions' sign touches the tick of Sky Routes and the round mark of Rocket Base. The old, smaller signs did this too.
6. **The signs while the map rises: done** in `world/world-map.js`. While the map rises only the sign of the town the child comes from shows, and the others come when it rests. It was seen from Impossible Inventions, Rocket Base and Wildlife Detective. When the child comes from Rocket Base, that one sign passes partly under the round Passport button during the rise.
7. **Shared wording in Space Station: done.** The game's own words for "Keep my postcard" and for the replay question were removed, so the shared words show, the same as in Mars Landing.
8. **Mars Base's question for the class: done** with the shade behind the question, in `mars-base/levels/8-closing/`.
9. **The posts of the hook frame in Mars Farm: done** with the first value (135 became 165 in three places) in `mars-farm/levels/6-storm-season/level.js`. The first card stands beside the map button and the post is clear of Pilar's face.
10. **The Passport's chapter 1 page: checked, no change needed.** Eco Town and City Streets show their own pictures, pale before the game is finished, and with a badge and a tick afterwards. No picture is missing.

### Plays

All plays were at 1280 by 720.

- `explorer/words-check.mjs` and `explorer/record-check.mjs` pass, and so does `explorer/speak/browser-check.mjs`, the check of the read-aloud button in a browser.
- The changed levels were played alone: Storm Season, Mars Farm's closing, Mars Base's closing and Space Station's closing. The openings of Festival Frenzy, Impossible Inventions and Rocket Base were played as well, because their signs changed.
- Mars Farm was played whole in joined parts (0, 1 to 4, 5 to 7, and 8).
- Space Station was played whole in joined parts (0 to 2, 3, 4 to 5, and 6 to 8).
- Mars Base was played whole in one run, and its last two parts and the finished choices were also played in a run of their own.
- No page error came from a game. Several runs were stopped when the browser page crashed while many other plays were using the machine's memory; each stopped part was played again from its saved record. While the machine was that busy, two cards fell back to the table in two plays of Storm Season. Two later plays, one of them on a quiet machine, had no such fault.
- The other games that use the shared files were not played whole again.
