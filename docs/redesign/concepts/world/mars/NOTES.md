# The map of Mars: notes for builders

The map was built to `../../mars-chapter/AGREEMENT.md`, section 4. `ANSWERS.md` holds the design agent's answers, which were carried out on 22 December 2026. `CHANGES-NEEDED.md` says which changes to the shared files are made and which wait.

## How a game opens the map

`demo.js` is the pattern for the openings of games 14 to 18. In short:

1. `worldState3(id)` from `state3.js` gives the state.
2. `marsLook(s, renderer)` and `VIEW` give the scene its sky, sun and camera. `buildMars(s, { stands: [], marks: readMarks(), albatross: true })` builds the land.
3. `marsSigns({ s, plate, mars, state, map: false, into })` makes the signs. Its `place(w, h)` and `mars.sky(w, h)` are called whenever the picture or the sign changes size.
4. `titleView({ s, mars, state })` from `title3.js` gives the title its own low camera on the game's landmark, and hands back the function that puts the whole map back. It is passed to `arrive3` as `title`.
5. `arrive3({ s, mars, signs, state, wait: true, title, note, done, popped })` plays the arrival. `titleBeat` calls `begin()`. A sheet of dust covers the change from the title's camera to the map in 0.3 seconds. `done` is called as the arrival begins, so that Florence's first sentence is in her band from the first second. `popped` is called once, when the game's sign pops, and shows the sentence that asks for the click.
6. When the sign is pressed, the game takes over the camera and makes its own ride down.

Space Station opens on the map of Earth with `sky3.js`; `demo-earth.js` is its pattern. `index.html` is the map to come back to.

## Where a sign was moved, and why

The rule of section 4.4 was used: 20 pixel steps along the leader line, at most 80.

| Sign | Moved | Reason |
|---|---|---|
| Mars Farm | Not moved | Its place is the one in `ANSWERS.md`, on Signal Ridge. |
| Mars Signal Crisis | 60 pixels | It covered its own landmark when the sign carried its longest word. |
| Mars Mayor | 60 pixels, and 80 in its own opening | It covered its own landmark. In the opening the tall flag of the city stands below the board. |
| Space Station, on the map of Earth | 40 pixels up | It was too near the tick of Impossible Inventions. The test is now 60 pixels of clear picture below it. |

On the map of Earth in chapter 3 two of the small ticks also stand elsewhere: Rocket Base's is at its own foot and Wildlife Detective's is further north, because the picture cut it off after the camera tipped up.

## Figures settled by the tests of ANSWERS.md

- The camera of the map of Earth tips by 2.5 degrees. At 3 degrees Wildlife Detective had 7 pixels left above Florence's band, and 12 are asked for.
- Space Station's line on the map of Mars ends 96 pixels from the Earth's middle and its tick stands 44 pixels further out, because Lantern reaches 84 pixels to each side (the chapter repair plan, point 8.2).
- Lantern's oval lies 8 pixels lower than the Earth's middle, because its solar wings left the top of the picture.

## Choices the agreement left open

- The agreement asks for a camera 50 degrees down with a field of view of 40 and also for a horizon in the top sixth. Such a camera cannot see a true horizon, so the north edge of the land stands at the top sixth and serves as the horizon.
- The land is continued past its 36 columns at both sides, so that it fills the picture.
- The model of the first Mars Farm greenhouse and the Ice Well stand where the Great Dome comes later, so the city takes their place when it rises.

## The checks

Run these from `docs/redesign/concepts` with `NODE_PATH=$(npm root -g)`, one at a time: `state3-check.mjs`, `signs-try.mjs`, `map-shots.mjs`, `demo-shots.mjs`, `earth-shots.mjs`, `lantern-check.mjs` and `far-shots.mjs`. `sheet.py` makes a contact sheet.

## The changes in CHANGES-NEEDED.md, as tried in a scratch copy

`state3-check.mjs` and `../path-check.mjs` passed. The map of Earth opened in chapter 1, chapter 2 and chapter 3 at 1280 by 720 with no page errors, the red disc opened the map of Mars, and `?from=mbase` was sent on to it.

## Repairs of 23 December 2026

- `words3.js` now holds the four written texts of `WORDS-WRITTEN.md`, word for word. No text is missing.
- The turning outline and the word for next were given to Space Station when only a later game had its record on the laptop. `worldState3(null, { from })` now counts the games before `?from=` as finished, as each game's own opening does; the game named in `?from=` is finished only when its own record says so. `state3-check.mjs` checks this for all six games.
- The map has no missing file. The two "404" lines in Mars Farm's play logs come from the play script (`mars-farm/levels/shared/hand.mjs`, `H.light`): it asks for `../../../level-kit/stage.js`, which is right in a level's folder and wrong at this map's address, once before and once after each picture.
- The pictures are in `pictures/repair-23-dec/`, with the contact sheet `pictures/repair-23-dec.jpg`. The script is `scratch-repair/look.mjs`.
