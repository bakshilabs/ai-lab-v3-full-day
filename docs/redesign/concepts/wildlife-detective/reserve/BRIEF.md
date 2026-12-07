# The shared reserve: brief for its builder

You build Riverbend Reserve once, in this folder, for every level and for the reserve map. Read `../DIRECTION.md` sections 2, 3, 7 and 8 first; they are the design, and this brief only adds what the builder needs. Model your work on `../../sky-routes/district/` (read its `README.md`), which did the same job for Sky Routes, and use the level kit without changing it. You build the place and give positions. You make no camera, no activity and no interface.

## What to build

- **`layout.js`**, plain data with no three.js, so that a Node script can read it: the grid of 32 by 24 squares of 6 units with `toWorld` and `toSquare`; the centre line and width of the river and of Alder Brook at every row; `kindAt(c, r)` for every square (meadow, wood, wet wood, reeds, marsh, dune, sand, water, pool, path, boardwalk); every named place of the direction with its square, a point to stand at, and a point to look at; the six cameras, four buoys and six sampling points; the outline of the carpet of weed at three sizes (`weeks: 1`, `3` and `5`, of which 5 is today) and at two later sizes for the final challenge (`grown`, which covers the whole pool and reaches the Reedbeds, and `patch`, a small new patch at the Reedbeds); and the canoe's waterway from the Otter Holt to the Fork, the pool's edge, the Footbridge and the Upper Riffle as lists of points.
- **`reserve.js`**, which builds the land from the data and gives `reserveLook(name)`, `applyLook` and `buildReserve(scene, options)`. The looks are the nine named in the direction. The options are: `weed` (`'today'`, `'grown'`, `'patch'`, `'none'`, or a number of weeks), `mist` (a list of cleared places, or `'all'`, or `'none'`), `life` (`'quiet'` for the story's present, with life only on the upper river, or `'full'` for the closing) and `people` (which people stand where).
- **`water.js`**: moving water with reflections and with its own character in each place, rings (`ring(x, z, size)`) for rises, rain and clicks, the carpet of weed as a separate surface that can be shrunk raft by raft, and underwater views for cameras C1 and C4 (clear and bright with stones at C1; dark green under the carpet at C4, and clear once the weed is `'none'`).
- **`flora.js`**: alder, willow, oak (and the one great Lookout Oak with its platform), reeds, long grass with flowers, ferns, water lilies with white flowers. Reeds and grass bend to a point given to them (`bendFrom(x, z)`).
- **`animals.js`**: every animal named in the direction as a maker that returns a group with `look(x, z)` (turn the head), `idle()` and `act()` (its own action when clicked) and, for those that move, `goTo`. Each takes `large: true` for high cameras and the map (two and a half times the size). The otter also has `swim`, `dive`, `catchFish` and `withCubs`. The trout shoal takes a number and a place.
- **`people.js`**: the ranger, the angler, the river scientist, the two volunteers and a maker for the family from the kit's `familyGroup`, each with `look`, `wave`, `point`, `nod` and `sit`, and each with a face that can smile or look thoughtful.
- **`machines.js`**: the camera on its post with its banded measuring stick, the underwater camera, the buoy (with `fouled: true`, which wraps its sensor in a ball of weed that shows only when the buoy is lifted), Ripple's tag as a small light on her back, the survey drone, the canoe, the flat-bottomed boat of the journey, the floating barrier, the weed rake and the dipper pole with its bottle. It also gives the five lamps of "how sure" as a small HTML piece, `sure(n)`, with the words "Not sure", "Quite sure" and "Very sure", and the colours `GUESS` (the violet of machine guesses) and `MINE` (the child's four colours).
- **`weather.js`**: mist that drifts and can be cleared round a place over two seconds, rain with rings and drips from roofs, shafts of light through cloud, stars, the moon, glow-worm lights, dew that glints, and the sky dome for each look.
- **`reserve-sound.js`**: the ambiences and small voices of direction section 7, made with Web Audio and no files, each quieter than the kit's ding, none starting before the first press. `ambience(look, place)` must make Kingfisher Pool nearly silent while the weed is there.
- **`alive.js`**: one helper, `alive(stage, things)`, that gives every animal, person, tree, reed bed and stretch of water its answer to the pointer as direction section 8 describes, so that every level gets aliveness by one call and no level writes its own. It must never move the camera and never use yellow.
- **`demo.html`**, a look sample with no words, and **`shoot.mjs`**, which saves these sample pictures at 1280 by 720: the map view in each of the nine looks; one low view at each named place in the look of the level that uses it; each animal close up; each person close up; the two underwater views; the carpet at each size; and the mist half cleared.
- **`check.mjs`**, which prints the grid and checks that every named place is on land or water as it should be, that no two named places are closer than two squares, and that the river is unbroken from row 0 to the sea.
- **`README.md`**, which says what each file gives and how a level uses it.

## Rules of the look

- Nothing in the reserve is yellow, in any look. Check every sample picture for it: light is peach, rose or amber.
- Violet and the child's four colours are not used by anything in the reserve.
- The reserve must reach the horizon in every direction: Eco Town's roofs and turbines to the north, Robot Farm's fields beyond the western fence, hills to the east, the sea to the south.
- From the map camera the whole river from the Ranger Station to the sea must read as one winding line of light.
- The carpet of weed must look flat, still and wrong beside living water, and from high above in the `after-rain` look it must be possible to mistake it for a lawn until one notices the river running into it.
- Kingfisher Pool in the `quiet` life has no rings and no birds. The Upper Riffle is full of both.

## The three things most likely to go wrong

1. The reserve looks like a park, not a wild place. Break every straight line, vary the heights of trees and banks, let reeds and roots cross the water's edge, and fill the middle distance.
2. Water that is merely blue. The water must take its colour from each look's sky and carry reflections; test it in the `night`, `rain` and `sunset` looks before anything else.
3. Animals too small or too alike to tell apart. Put the otter and the mink side by side at the same distance in a sample picture, and the water vole beside a rat, and make sure a child could tell them apart by size, face and tail.

## Finished means

Every sample picture exists and has been looked at; `check.mjs` passes; a test page with only `buildReserve` and `alive` runs at the three sizes with no page error; the `README.md` is written; and your `NOTES.md` lists what is still weak. Port 8870. Do not commit.
