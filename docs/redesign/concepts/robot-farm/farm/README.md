# The shared farm of Robot Farm

This folder holds the one farm that every level of Robot Farm is built on, as `DIRECTION.md` sections 4, 7, 8 and 13 and `BUILDER-RULES.md` sections 9 and 10 describe. It makes no camera of its own for a level, no activity and no interface. How a level builder uses it is written in `NOTES.md`, and the choices made where the direction was silent are in `QUESTIONS.md`.

## The files

- `layout.js` is the plot as plain data: the squares, the landmarks, the height of the ground, the terraces and beds, the weed patch and the far places. A Node script can read it.
- `farm.js` builds the farm for a season (summer or autumn) and puts the light of a time of day on it. It also gives the market truck and a crate.
- `sky.js` holds the light of the eight times the levels use (6:30, 7:30, 10:00, 12:30, 16:30, 17:30, 18:20 and 20:00) and draws the sky, the clouds, the moon and the stars.
- `mats.js` holds the materials and the textures drawn on canvases, and the small building blocks.
- `folk.js` holds the five people and the animals; `robots.js` holds the four robots; `produce.js` holds every fruit, vegetable, plant and leaf and the robot's mosaic of each.
- `brain.js` decides every robot answer in the game, and `brain-check.mjs` proves that it gives every result the briefs require.
- `eye.js` is the robot's eye window and the match card; `alive.js` makes everything answer the mouse; `farm-sound.js` makes every sound in the browser; `record.js` keeps the child's results.
- `demo.html`, `demo.js` and `shoot.mjs` make the seven postcards in `pictures/samples/`.

## The proof of the robots' answers

`node brain-check.mjs`, run by plain Node in this folder, checks every "result that must come out" in the seven briefs. On 7 December 2026 every one came out. One weight was changed to make a result come out: in Training Table, the nearness of the colours brown and purple was lowered from 2 to 1, because with 2 the good book could not sort a purple tomato (see `QUESTIONS.md`).

Level 0, the opening:
- With the tomato labelled "Tomato", the second tomato, the red apple and the ball are all called "Tomato". Yes.
- With the tomato labelled "Tomato", Pip is not sure about the green tomato. Yes.
- With the tomato labelled "Not a tomato", the second tomato, the red apple and the ball are all called "Not a tomato", and Pip is not sure about the green tomato. Yes.
- With no examples at all, Pip is not sure about everything. Yes.

Level 1, Training Table:
- The sample first book sorts 8 of 12 rightly, calls both mouldy red tomatoes ripe and sends both half-ripe tomatoes to Grandad Joe. Yes.
- A book with no rotten example never answers "Rotten". Yes, over 7,098 books.
- The good book sorts all 12 rightly. Yes.
- Any book with a brown wrinkled example and no purple one puts every ripe purple tomato in "Rotten". Yes, over 26,292 books.
- With a ripe purple example and the rotten purple example added, the second belt is sorted at least 7 of 8. Yes for the four sample books, and for every one of 30,162 possible books the fewest right was 8 of 8.

Level 2, Weed Hunt:
- With tags on the six sunny plants only, every sunny plant is right, the muddy carrots, lettuce and kale are pulled, the shaded thistles and bindweed are left, Mina's pumpkin is pulled, and 11 of 18 are right. Yes.
- The sample twelve tags treat no plant wrongly and Digby asks about no more than three (16 right, 0 wrong, 2 asked). Yes.
- With no brown example, Digby is not sure about the dock. Yes, over 4,095 sets of tags.

Level 3, Crop Doctor:
- Plants A to F give Sick, Not sick, Sick, not sure, not sure and not sure, as the brief says. Yes.
- With C added as Not sick and E as Sick, the second row comes out as the brief says, and Fern is sure about 3 (all right) and asks about 2. Yes.

Level 4, Water Predictor:
- On Saturday Drip predicts water for beds 1 to 4 and is not sure about 5 and 6. Yes.
- On Sunday, each of the seven ways of choosing what Drip uses gives the result the brief names, and after the rain is announced each gives the result the brief names. Yes, all fourteen.

Level 5, New Season Harvest:
- With the August book, Pip gets 6 of 12 right, throws the two shadowed red apples and the two russets on the heap, and leaves the two greenings. Yes.
- Adding the six pages of the summer crate changes none of those mistakes. Yes.
- With the rule "Brown apples are fine", the russets and both rotten apples go to the truck and the other mistakes stay. Yes.
- One photograph each of a russet, a red apple in shadow and a greening gives 12 of 12. Yes.
- Adding only russets gives 8 of 12. Yes; the two shadowed red apples then become "not sure" rather than being thrown away (see `QUESTIONS.md`).

## The postcards

`NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node shoot.mjs` saves the seven pictures in `pictures/samples/`, measures the pictures drawn each second at each camera, writes the measured sizes of the people and robots to `pictures/samples/measures.json`, and makes `pictures/samples/sheet.jpg`. It uses port 8810. Every camera drew 60 pictures each second on the Mac's own graphics, which is the most the screen shows.
