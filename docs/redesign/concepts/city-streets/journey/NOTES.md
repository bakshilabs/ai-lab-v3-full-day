# The journey from Eco Town to City Streets: notes

## What this is

The owner said on 1 December 2026 that City Streets starts very abruptly, and asked for a look at the world map and a little travel from Eco Town. This folder is that short scene. It is a prelude and not an eighth part of the game. Every word on it is a placeholder, and the page says so.

The scene opens high above the world of twelve games, with north at the top. Eco Town is in full colour with a tick and the word "Finished". The family stands in Eco Town as a large piece on a yellow base, like a piece on a board. City Streets has a yellow sign, and the other ten towns are pale. The child presses one button, "Set off for City Streets". The camera comes down in a wide curve to the family at the bus stop on Eco Town's village green, and the family hops on to the top deck of the open-top bus. The bus drives north beside the river while neighbours wave, turns right on to the bridge, and stops with the clock tower ahead showing 8:00. On the bridge the blue sky turns into the sand haze of car town. The last picture is the first picture of the opening part.

The journey takes 20.1 seconds after the press: 4.2 seconds down from the map, 0.9 seconds to hop on, 14 seconds on the bus and 1 second at the end. There is no score, no timer, no way to fail and no skip.

## The files

- `index.html` is the page and `journey.css` is the look of the signs on the map.
- `world.js` builds the map from the same data as `docs/redesign/world-12/index.html`, in squares of six units, which is the scale of the shared district. It takes the list of finished towns.
- `journey.js` is the engine: the map, the press, the way down, the ride along a path, the change of look, the arrival and the hand-over. It knows nothing about any one town.
- `eco-to-streets.js` is the route for this game: the start town, the destination, the path of the bus, the scenery beside Eco Town's road, the shared district, the camera of the ride and the placeholder words.
- `play.mjs` plays the journey and the joined game and saves the pictures. `dev-shoot.mjs` takes single pictures while building, and `sheet.py` makes a contact sheet.

A later game needs a route file of its own, with its own start town, destination, path and scenery. The map and the engine can be used as they are. The scenery beside the road has to be made for each pair of towns.

## How it joins the game

`game/game.js` shows this page in a frame after "Start", "Yes, start a new game" or "Play again from the start", and before part 1. The bar names the journey and does not count it, and the seven squares still show part 1 as the next part. When the bus arrives, the page sends `{ cityStreets: 'end', part: 'journey' }`, and 1.3 seconds later `{ cityStreets: 'next', part: 'journey' }`. The game then opens the opening part underneath, and keeps the last picture of the journey on top until the opening has loaded, so the page never goes blank. "Carry on" and `?step=N` never show the journey. `?journey=off` on the game's address leaves it out, for checking only. The page honours `?speed=` and does not read or write the `citystreets.v1` record.

Opened by itself, the page ends with "Play again".

## How to run it

Serve `docs/redesign` and open `concepts/city-streets/journey/index.html`. `index.html?at=12` shows the scene as it is 12 seconds after the press and holds it there.

`node play.mjs` uses port 8819 and stops its own server. It plays the journey by itself and holds it at eleven moments, then plays the joined game from "Start" through the journey into the first screen of part 1, and checks `?step=2`, "Carry on" and `?journey=off`. It saves seventeen pictures in `pictures/play/` and prints every page error. `node play.mjs alone` and `node play.mjs game` run one half each. `python3 sheet.py pictures/play` makes the contact sheet.

## How the last picture matches the opening

The last view uses the opening's own camera, time, bus position and family pose, and the district's own car town look. This file also repeats what the opening adds to Cross Street before its first picture: the queues at 8:00, the parked cars, the van at the shops, the people on the pavements, the school bell tower, and the lamps the opening leaves out. These are copied from `opening-and-recap/opening.js`. If the opening's first picture changes, the copy in `eco-to-streets.js` must be changed to match.

The district lays a great sheet of ground on each side of its river, far hills, and a river that runs on for ever. On a world map those would cover the sea and the other towns. This page puts them out of sight after the district is built and lays the map's own squares. The district's files are not changed.

## The one round of improvements

The critique is in `CRITIQUE.md`. In answer to it, the whole map is now in the picture with smaller signs that do not cover each other, and the family's piece is larger. The camera stays on the family's faces for the first half of the ride and swings behind the bus more quickly and more closely. The homes beside the road have colour, balconies with flowers and a corner café with people at its tables. A row of tall trees on a lawn closes Eco Town's northern edge at the corner. The pictures of the first build are in `pictures/play-first/`.

## What is still weak

- The child presses one button and then watches. That is what was asked for, but it is not play.
- The map is small in the picture, because the picture above Florence's band is very wide and the map is nearly square. The signs are small for the same reason.
- Eco Town is green here and salmon pink on the owner's map. I chose green so that the green town can be seen to give way to the grey one.
- The towns that are not yet reached are pale, and close to the road the ground of Festival Frenzy still looks washed out behind the trees.
- The family hops on to the top deck in one jump. Nobody uses the door.
- The family has their backs to the camera for the last four seconds, as in the opening.
- Sound is only the kit's note and ding. There is no engine and no bell.
- The first picture of the opening shows a small sign, "Red light for everyone", which the journey's last picture does not have. It comes from the opening, where the line that should hide it is inside a comment. I did not change the opening.
- The bus has no driver.

## What I did not check

- I did not play it with a real mouse in a real browser, and I did not hear the sound. Everything was checked through `play.mjs` and single pictures, at 1280 by 720 only.
- The recording machine draws in software, so I have not seen the journey move at its real speed. The timing is worked out from the clock and not from the number of pictures drawn, so it should take twenty seconds on a classroom computer, but nobody has watched it do so.
- I did not try it inside a published page or on the live site, and I did not run the site build.
- I did not run the whole game's own `game/play.mjs`. It presses "Start" and then waits for part 1, so it now needs either `?journey=off` on its address or one more press, "Set off for City Streets", inside the journey's frame.

## The owner's four questions

**Is it long enough?** Yes. It is twenty seconds after one press, which is as long as a scene with nothing to decide should be.

**Does it need more activities or scenes?** No. If anything were added, I would let the child choose which neighbour to wave to, but I would not add it before the owner has seen this version move.

**Am I proud of it?** I am proud of the flight from the map down to the family, of the family's faces on the bus with Eco Town behind them, and of the hand-over, which is the same picture on both sides of the cut. I am less proud of the map as a picture: it is correct and readable, but small and pale.

**Am I impressed by the experience?** The moment on the bridge, when the blue sky goes and the grey street fills the picture, does what the owner asked for and I think a child will feel it. The rest is pleasant. I have only seen it in still pictures, so this answer is a judgement and not an observation.
