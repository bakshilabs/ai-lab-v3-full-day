# The map of Mars: notes for builders

The map was built to `../../mars-chapter/AGREEMENT.md`, section 4. No existing file of `../` was changed. `CHANGES-NEEDED.md` holds the changes that join it to the map of Earth and to the site.

## How a game opens the map

`demo.js` is the pattern for the openings of games 14 to 18. In short:

1. `worldState3(id)` from `state3.js` gives the state.
2. `marsLook(s, renderer)` and `VIEW` give the scene its sky, sun and camera. `buildMars(s, { stands: [], marks: readMarks(), albatross: true })` builds the land.
3. `marsSigns({ s, plate, mars, state, map: false, into })` makes the signs. Its `place(w, h)` and `mars.sky(w, h)` are called whenever the picture or the sign changes size.
4. `arrive3({ s, mars, signs, state, wait: true, note, done })` plays the arrival. `titleBeat` calls `begin()`. `done` is called as the arrival begins, so that Florence's first sentence is in her band from the first second.
5. When the sign is pressed, the game takes over the camera and makes its own ride down.

Space Station opens on the map of Earth with `sky3.js`; `demo-earth.js` is its pattern. `index.html` is the map to come back to.

## Where a sign was moved, and why

The rule of section 4.4 was used: 20 pixel steps along the leader line, at most 80.

| Sign | Moved | Reason |
|---|---|---|
| Mars Farm | 60 pixels | It covered its own landmark. |
| Mars Signal Crisis | 60 pixels | It covered its own landmark when the sign carried its longest word. |
| Mars Mayor | 60 pixels | It covered its own landmark. |
| Space Station, on the map of Earth | 40 pixels up | It was 129 pixels from the tick of Impossible Inventions and 150 are asked for. |

On the map of Earth in chapter 3 two of the small ticks also stand elsewhere: Rocket Base's is at its own foot and Wildlife Detective's is further north, because the picture cut it off after the camera tipped up.

## Choices the agreement left open

- The agreement asks for a camera 50 degrees down with a field of view of 40 and also for a horizon in the top sixth. Such a camera cannot see a true horizon, so the north edge of the land stands at the top sixth and serves as the horizon.
- The land is continued past its 36 columns at both sides, so that it fills the picture.
- The model of the first Mars Farm greenhouse and the Ice Well stand where the Great Dome comes later, so the city takes their place when it rises.

## The checks

Run these from `docs/redesign/concepts` with `NODE_PATH=$(npm root -g)`, one at a time: `state3-check.mjs`, `signs-try.mjs`, `map-shots.mjs`, `demo-shots.mjs`, `earth-shots.mjs` and `far-shots.mjs`. `sheet.py` makes a contact sheet.

## The changes in CHANGES-NEEDED.md, as tried in a scratch copy

`state3-check.mjs` and `../path-check.mjs` passed. The map of Earth opened in chapter 1, chapter 2 and chapter 3 at 1280 by 720 with no page errors, the red disc opened the map of Mars, and `?from=mbase` was sent on to it.
