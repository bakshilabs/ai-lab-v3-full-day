# Robot Farm: the direction

This is the written direction for game 4 of the AI Lab, for children aged 8 to 12. One director made every decision here: the story, the place, the cameras, the light, the activities, the pace, the sound and the words. Builders build what is written and make no design decisions of their own. Every word that a child would read is a placeholder and is labelled as one. Nothing here is built yet, and nothing is built until the owner has seen this plan.

The owner's standard is: "The visuals and game experience need to be immersive, stunning, the best of all games so far." Sky Routes was a game of the sky, seen from high up, about many machines far away. Robot Farm is the opposite on purpose. It is a game of the ground, seen from close by, about a few machines the child can look in the eye, and about things the child holds in the hand: a tomato, a leaf, a soil probe, a camera.

## 1. The idea of the hour

A robot does not see a tomato the way a person does. It sees patches of colour and shape, and it decides what a thing is by finding the example it was given that looks most like it. So a robot knows only what its examples showed it. When the farm looks different from the examples, because of mud, shade, a new kind of fruit or a new season, the robot gets things wrong, and the way to put it right is to give it better examples, not to tell it off or to give it more of the same.

At the end of the hour the child should be able to say, in their own words: "The robot learned from the examples I gave it. It went wrong when the farm looked different from its examples. I fixed it by showing it examples of what the farm really looks like now. When the robot said it was not sure, a person looked."

The teacher's question for the class discussion is the one in the owner's brief: "Why did the robot fail when the farm looked different from its examples?"

## 2. The child's fantasy and the story

The child is the robot trainer at a family farm that feeds the growing city. The farm has just been sent four new robots. They can roll, lift, pull and pour, but they have never seen a plant. The family is busy with the summer's work and needs the robots trained by the time the autumn harvest comes. The child trains one robot at a time through one summer day, from dawn to late afternoon. Then the story jumps three months to an autumn evening, when the whole farm looks different, the robots suddenly make mistakes, and the market truck is waiting to take the harvest to the city. The child puts the robots right and the hour ends at night with a harvest supper under lanterns.

The through-line the child can feel is a book. Each robot has a picture book of examples, and every example in it was put there by the child's own hand. The book grows through the hour, it hangs on the barn wall on the farm map, and at the supper it lies open on the table.

## 3. Which machine makes the mistakes, and what Florence does

The four farm robots make the mistakes. Florence never does. Florence is the child's partner: she shows the child what a robot saw, shows which example the robot matched it to, counts honestly what happened, and suggests where to look next. Florence never says what a thing is on a robot's behalf, never gives a prediction of her own that could turn out wrong, and never says how sure she is.

The owner's brief has "Florence's confidence estimate" in Crop Doctor and "Florence's prediction" in Water Predictor. In this direction both belong to robots: Fern the plant doctor shows whether she has seen a leaf like this before, and Drip the watering robot makes the prediction. Florence helps the child check them.

The human expert is Grandad Joe. He knows every plant by eye and he gives the true name of a thing when the child needs it, so the child is never asked to know farming. The child's work is choosing the examples, not knowing the answers.

### How a robot decides (the same in every level)

This is real, not acted. One small shared piece of code, `farm/brain.js`, decides every robot's answer from the examples the child gave, so what the child chooses truly changes what happens.

- Everything a robot looks at has "what the robot sees": a short list of traits, each a plain word, such as colour, size and skin for a tomato. Conditions change what is seen before the robot decides: mud turns a plant brown, deep shade makes it dark and hides its flower, evening shadow makes red look dark.
- The difference between a thing and an example is a sum: each trait that differs adds that trait's weight. Some pairs of words are near each other and add half the weight. Each level's brief gives the traits, the weights and the near pairs.
- The robot answers with the label of the example that differs least. If two examples with different labels differ equally least, the robot says it is not sure. If even the nearest example differs by the level's limit or more, the robot says it is not sure, because it has never seen anything like this. With no examples at all the robot is not sure about everything.
- Each brief gives results that must come out (for example "a book with only ripe examples calls everything ripe"). The builder of the farm writes `farm/brain-check.mjs`, which a plain Node run uses to prove every one of them. If a result does not come out with the weights in the brief, the builder changes the weights by the smallest amount that makes all of them come out, and writes the change in `QUESTIONS.md`. That is tuning a number, not a design decision.

### How the child sees a robot's thinking (the same in every level)

- **The robot's eye.** A round window, 190 pixels across, with a dark rim, shows what the robot sees as a mosaic of 8 by 8 big coloured squares, under the mud, shade or light of the moment. It is the picture of the idea that the robot does not see a tomato. Each brief fixes where it sits so that it never covers a target.
- **The match card.** When the child clicks any thing a robot has decided about, a card opens with two pictures side by side, "What the robot saw" and "Its closest example", joined by a line, and under them the robot's answer. Florence's sentence beside it says in words why they looked alike. This card is how the child inspects mistakes, and it is the most important screen furniture in the game.
- **The lamp.** Every robot has one lamp on its head. A steady green lamp means "I have seen something like this". A slowly blinking pale blue lamp, with a question mark on the robot's face, means "I am not sure". There are no percentages and no other colours. A robot that is not sure stops and asks a person, which is right behaviour and is never counted as a mistake.
- **Wrong is shown with a red ring**, a thin one, with a small cross of a different shape from a tick. Nothing that is wrong is ever yellow.

## 4. The place: one farm, built once

The farm is built once, in `farm/`, by one builder before any level is started, and every level uses it. No level builds its own barn, robot, person, plant or sound. The gate sign says "Robot Farm".

### The scale and the grid

The farm fills the Robot Farm plot of the world map of twelve games. The plot is an oval, 28 squares from west to east and 22 squares from north to south, and each square is 6 units, as in Sky Routes, so the same kind of layout file can be used. Squares are written (column, row), counting columns from the west edge and rows from the north edge, both from 0.

Most of the plot is open fields. The places where the child works lie close together round the farmyard, so that people and robots are always near and large.

### The landmarks

- **Farm Road** runs from east to west along row 3. To the east it goes past Florence's house (Operation Surprise) to Eco Town; to the north-east a road goes up to Power City, whose towers and turbines stand small on the northern horizon. The Sky Tower of Sky Routes stands far to the north-east with tiny drones round it.
- **The farm gate and the market stall** are at (20, 3). The gate sign says "Robot Farm". The stall is where finished crates are stacked for the truck.
- **The lane** runs south from the gate to the farmyard.
- **The farmyard** is at columns 13 to 16, rows 7 to 9: cobbles, a water trough, a bench, and in the closing the long supper table.
- **The red barn** (the packing barn) is at columns 10 to 12, rows 7 to 9. Its great doors face east onto the yard. A digital clock sits in the gable over the doors and always shows the time of the level. The barn's notice board, on the wall beside the doors, is where the robots' picture books hang.
- **The robot shed** is a lean-to at (13 to 14, 6) with four charging bays, one for each robot.
- **The farmhouse** is at (17 to 18, 7 to 8), cream walls, a porch, a kitchen window that glows at dusk.
- **The hen coop and run** are at (15 to 16, 5).
- **The greenhouse** is at columns 17 to 19, rows 10 to 11: a long glass house with tomato vines and bean plants.
- **Long Field** is at columns 4 to 11, rows 11 to 15. Its rows run from east to west. A great oak stands at (5, 12) and throws deep shade over the west end. A muddy dip lies at (8 to 9, 14). A scarecrow stands at (7, 13).
- **The terraces** are at columns 14 to 19, rows 13 to 16: six raised beds stepping down a south-facing slope. The water tower with its small wind pump stands at (16, 12).
- **The orchard** is at columns 20 to 25, rows 6 to 12: apple trees in rows, with four beehives at (22, 5).
- **The pumpkin patch** is at columns 21 to 24, rows 13 to 15.
- **The goat paddock** is at (8 to 9, 6), **the duck pond** at (6 to 7, 8), and **the wildflower meadow** at columns 2 to 8, rows 4 to 6.
- **The stream** runs along the south edge and away to the south-east, towards the woods and the river of the nature reserve.
- **The compost heap** is at (19, 12), between the greenhouse and the orchard, beside the goat's favourite gap in the hedge.

### The people, by name and role

- **Nell** is the farmer. She runs the farm, wears green overalls and a straw-coloured hat, and is always carrying something. She brings the crates and sets the day's work.
- **Grandad Joe** has farmed here for fifty years. He wears a flat cap and a brown waistcoat and keeps reading glasses on a cord. He is the expert who knows what a thing really is. He is warm, a little teasing, and never cross with a robot.
- **Kit**, aged 10, and **Mina**, aged 7, are Nell's children. Kit loves the robots and has ideas, some of which do not work. Mina has planted one pumpkin of her own for the autumn fair.
- **Rosa** drives the electric market truck that takes the food to the city. She appears in the opening, in New Season Harvest and at the supper.
- Every person has a face, arms and legs, looks at what is happening, and reacts to what the child does: leaning in, pointing, laughing, wincing, cheering.

### The robots, by name and role

All four have white enamel bodies with one trim colour each, a screen for a face with two big eyes and a mouth, one lamp, and the team's emblem on the side. Their eyes follow the child's pointer whenever they are not working. None is frightening and none is clever-looking; they are eager and a little clumsy.

- **Pip** sorts and picks. Pip is small, on three wheels, with one long arm and a round camera eye. Pip's trim is coral red. Pip is the star, is in every level at least in the background, and is the robot of the opening, Training Table and New Season Harvest.
- **Digby** weeds. Digby is a low crawler on six wheels that straddles a row, with a scanner underneath and a small gentle claw. Digby's trim is teal. Weed Hunt.
- **Fern** is the plant doctor. Fern is tall and thin on a slim base, with a magnifying lens for one eye that telescopes out. Fern's trim is violet. Crop Doctor.
- **Drip** waters. Drip is a round water tank on wheels with a hose like an elephant's trunk and a clear tank in which the water level shows. Drip's trim is sky blue. Water Predictor.

### The animals

- **Biscuit** is the sheepdog. He follows the action from level to level and reacts to everything.
- **The hens**, led by a speckled hen called Pepper, wander into scenes they should not be in.
- **Clover** is the goat. She eats whatever lands on the compost heap, so she is delighted by every good fruit a robot throws away.
- **Mog** is the barn cat, usually asleep somewhere warm in the picture.
- Ducks on the pond, bees at the hives, swallows in the barn, and in autumn a few geese overhead.

### The look

The block style of the other games, with full lighting effects: soft shadows, glow, haze and depth. Robot Farm's own character is warmth, closeness and texture.

- **Materials.** Oxide-red barn boards with pale trim, cream farmhouse walls, slate-grey roofs, cobbles, weathered grey wood, glass with a soft green tint, dark crumbly soil with visible furrows, and white enamel robots that catch the light. Soil and wood must show grain or furrows, not flat colour.
- **Greens.** At least four clearly different greens in every outdoor picture: bright new leaf, deep crop green, olive hedge, and pale meadow. Far land is paler and bluer than near land. No picture may be three quarters one green.
- **Yellow.** The bright yellow of the buttons is used only for things the child can click. Nothing else on the farm uses that yellow. Straw, hats, chicks and sunflower petals are drawn in duller golds and wheat colours that cannot be mistaken for a button, and no label, sign, chip or counter that cannot be clicked has a yellow fill or the shape of a button.
- **The sun is always low.** In every outdoor picture the sun is no more than 35 degrees above the horizon, with warm light, and shadows about as long as the things that cast them. There is no flat noon. The one midday level is inside the greenhouse, where the light comes soft through glass and the vine leaves throw dappled shadows.
- **People are large.** Each brief gives the smallest height in pixels of the people and robots in its picture. Outside the farm map and the journey, nobody the story is about is ever less than 150 pixels tall at 1280 by 720.

### Seasons, weather and light through the hour

Levels 0 to 4 are one summer day. Level 5 and the closing are one autumn evening three months later. The farm has two seasons built in, `summer` and `autumn`, and the autumn farm has red, orange and brown leaves on the trees and on the ground, stubble in Long Field, ripe pumpkins, apples on the trees, woodsmoke from the farmhouse chimney and a lower, redder sun.

- 6:30, summer dawn: pink and pale gold sky, mist lying in the fields, dew, long blue shadows. The opening.
- 7:30, early morning in the barn: low sun through the open doors, shafts of light with dust in them, cool shadow inside. Training Table.
- 10:00, after a shower: washed blue sky with big white clouds whose shadows cross the field, wet shining soil, puddles. Weed Hunt.
- 12:30, in the greenhouse: bright soft light through glass, a little haze of damp air, dappled leaf shadows, bees. Crop Doctor.
- 16:30, a hot afternoon: deep gold light, long shadows down the slope, heat shimmer over the far fields, dark rain clouds standing far away. Water Predictor.
- 17:30 to 18:30, autumn evening: orange sun low through the apple trees, long shadows, turning to blue dusk with lanterns lit. New Season Harvest.
- 20:00, autumn night: deep blue sky with stars and a harvest moon, strings of warm lanterns, the lit kitchen window. The closing.

## 5. The arc of the hour and how the farm changes

The farm starts quiet and unfinished: empty crates, weeds in Long Field, a few sickly leaves in the greenhouse, dry beds, and four robots standing unsure in their shed. Each level leaves a mark that stays.

1. The opening puts the team's emblem on the barn flag and on every robot, and sends Pip out into the yard.
2. Training Table stacks sorted crates by the barn door and hangs Pip's picture book on the notice board.
3. Weed Hunt leaves Long Field in clean rows, with the child's tags still standing in it and Mina's pumpkin either fenced and growing or replanted.
4. Crop Doctor leaves the greenhouse green and full, with ribbons on the plants the child chose to watch.
5. Water Predictor leaves the terraces lush, Drip at the tower, and a small rainbow over the beds when Drip waters.
6. New Season Harvest turns the whole farm to autumn, which is the biggest change of the hour, and fills the market truck.
7. The closing lights the lanterns and sends the truck's lights away down Farm Road towards the city.

Where a child's choices went badly and were left that way, the farm shows that honestly but kindly: fewer crates, a few weeds, one brown plant, one thirsty bed. Nothing is ever ruined, and going back into a level puts it right.

## 6. The journey in from Sky Routes

The game opens on the world map of twelve games with Eco Town, City Streets and Sky Routes shown as finished. The child presses one yellow button, and the whole journey after that press takes 12 seconds. To carry on from Sky Routes, the child does not come by bus. An air taxi in the child's own fleet colour (read from the Sky Routes record, orange if there is none) lifts from the Sky Tower, flies south over Eco Town, turns west along Farm Road, passes over Florence's house, where a light is on, and comes down in the farmyard as the sun rises. The journey reuses the journey engine in `docs/redesign/concepts/city-streets/journey/` with a route file of its own, as the Sky Routes opening did. Florence's box is never empty during the ride.

## 7. The farm map as home

The joined game's home is the farm itself, seen from a high corner, looking north-east across the yard, with the barn, the fields and the orchard all in view and the people still visible as small figures going about their work. It is drawn from the real farm, not as a flat diagram, so it looks different from the map of Sky Routes.

Each level has a large painted wooden signboard standing at its own place: Training Table at the barn doors, Weed Hunt in Long Field, Crop Doctor at the greenhouse, Water Predictor at the water tower, New Season Harvest in the orchard, and Harvest Supper in the farmyard. A signboard that can be played has a yellow face and can be clicked. A signboard that is not open yet is plain wood, and when clicked it rocks and Florence says in a full sentence what has to be done first.

- After Training Table, the next three levels (Weed Hunt, Crop Doctor and Water Predictor) open together and the child chooses their order. New Season Harvest opens when all three are done, and Harvest Supper after that. Any level that has been played can be played again at any time.
- The map is built from the record every time it is shown, and each level's mark always shows that level's newest result. No level keeps its own copy of another level's work. If the child goes back into a level and changes something, the map shows the change when they return, and Florence's words on the map are made from the same record, so what she promises is always true.
- When the child returns from a level, the camera glides for about three seconds to that level's place while its mark appears (crates being stacked, rows turning clean, the greenhouse greening, the rainbow, the leaves turning), and then glides back. Nothing can be clicked during the glide and no button appears under the pointer when it ends.
- The time on the map follows how many levels are done: dawn, morning, late morning, midday, afternoon, and then the autumn evening and the night. The barn's digital clock shows it.
- The picture books on the barn notice board can be clicked on the map to see the child's own examples, page by page.

## 8. The record

Levels read and write one record in `localStorage` named `robotfarm.v1`, inside small `try` blocks, through `farm/record.js`. A level writes only its own field and replaces it when played again. If the record or a field is missing or broken, the level uses the ready-made value given in its brief and still plays by itself. Each level's field holds what the child chose, the result of the first test the child ever ran in that level (written once and never replaced, at the end of the first run, so that "first" is truly the first), and the result on show when the child went on. The fields are `emblem`, `table`, `weeds`, `doctor`, `water`, `harvest` and `supper`; each brief gives its shape. The joined game keeps its own list of finished steps under `robotfarm.game.v1`.

## 9. Sound and music

- **Recordings.** The kit's three recorded sounds are used as everywhere: the note for a press or a placement (a little higher for each further piece placed), the ding for a good result, and the short tune at the end of a level.
- **Farm sounds**, made in the browser with no sound files, in `farm/farm-sound.js`. Each robot has a voice of two or three soft notes: Pip high and quick, Digby low and round, Fern a small bell, Drip a watery bubble. There is a servo whirr for an arm, a soft pop for a picked fruit, a wooden knock for a thing dropped in a crate, a low soft wooden "bonk" for a wrong answer (never a buzzer), a rising two-note "hm?" for not sure, a camera click, a splash and patter for water, and the voices of the animals (cluck, bark, bleat, purr, quack). No sound is harsh or frightening. Sounds start only after the child's first press.
- **Ambience** for each time: the dawn chorus and a far cockerel; swallows and creaking boards in the barn; dripping, a breeze and skylarks after the shower; bees and a soft hum in the greenhouse; crickets, the wind pump's slow click and far thunder in the hot afternoon; rustling leaves, geese and a crackling fire in the autumn evening; an owl, the fire and quiet talk at night. The ambience matters more than the music on this farm and is a little louder than in the other games.
- **Music** belongs to the joined game, not to the levels, and reuses the pieces the owner chose for Eco Town, in `docs/redesign/concepts/game/music/`, until the owner chooses others. Flowerbed Fields plays on the farm map, in the opening and in New Season Harvest. Summer Park plays in Training Table and Weed Hunt. Summer Sunday, quieter, plays in Crop Doctor, Water Predictor and the closing. The eight-bit piece is not used, because it does not suit a farm. No new music file is added, and the joined game's notes must say that the owner has not chosen music for Robot Farm.

## 10. Aliveness: everything responds

The owner's rule is that everything a child sees answers the mouse with a small movement and a sound, even when it is not a button, and that such things feel like toys and never look like buttons. The farm provides this once, in `farm/alive.js`, so that every level has it without building it.

- **Robots** follow the pointer with their eyes at all times when idle. On a click a robot waves its arm and speaks its notes.
- **People** look at the pointer when it is over them and, on a click, wave or tip a hat, with a soft "hm" of two notes.
- **Animals**: hens flap and cluck, Biscuit wags and barks once, Clover bleats and takes a bite of whatever is nearest, Mog opens one eye and purrs, ducks dive, bees swirl.
- **Plants and fruit** sway or wobble under the pointer with a leafy rustle; a clicked apple on a tree drops and bounces; a clicked puddle ripples.
- **Things**: the barn door creaks, the weathervane spins, the scarecrow's hat tips, a lantern swings, the wind pump turns faster for a moment, a crate rattles, the trough splashes, a cloud puffs up.
- **Labels, counters and Florence's portrait** that cannot be clicked give a very small nod and a soft tick on hover, and keep their plain, flat, not-yellow look.

The limits: a toy never moves, hides or delays a target; nothing answers while the child is holding or dragging something; anything clickable wins over a toy at the same place; toy sounds are quieter than task sounds; and the pointer becomes a hand only over yellow things.

## 11. Buttons and the furniture of the screen

Every level uses the level kit in `docs/redesign/concepts/level-kit/` without changing it, and runs its own steps, as the City Streets and Sky Routes levels do.

- The pill at the top left says "4 Robot Farm" and the level's name. It is not yellow.
- Florence, one instruction and the controls sit in the paper band under the picture. The band always has the height of three lines of Florence's words, so the picture never changes size when her words grow.
- Florence's box is never empty. Every step has words, including repeats and waits.
- The button that moves the story on always sits in the same place, at the right end of the band. Buttons that cause something in the farm sit in their own fixed place given by the brief. No button ever appears, within half a second, in the place where the child has just pressed another.
- Things to click are yellow and at least 56 pixels across. Things in the picture that can be clicked or picked up stand on a yellow plate or carry a yellow ring. Dragging always has a click-then-click way as well, and Florence says so the first time.
- The camera never moves while the child is holding something. A held thing stays exactly under the pointer.
- Labels in the picture cannot be clicked through by mistake: they do not catch the mouse, they sit in a margin kept for them by the brief, and no label ever lies over a target, another label or the edge of a bar.
- A result is evidence first: the child sees what happened in the farm, then a sentence about it with a count of things ("9 of 12 tomatoes"), and only then a tick, a dash or a cross. There are no percentages.
- Florence's sentences that contain a count are made from the same result as the counters beside her, so they always agree. The play script checks this.
- There is no score, money, star, timer that can be failed, or way to lose. The child can always go on, and can always try again; earlier tries stay on show and repeats play at twice the speed.
- The smallest text is 14 pixels. No word is shortened to fit. Everything fits at 1280 by 720, at 1280 by 680 and at 1024 by 768.
- Every corner label says "This is a trial level. Its words are placeholders."

## 12. Every level, and why it differs from the others

- **0, the opening, "A robot that has never seen a tomato".** The farmyard at misty dawn, seen from a child's height three steps from Pip. The child holds things up to Pip's eye and chooses the team's emblem. The result is shown by Pip itself, proudly holding up the dog's red ball as a tomato. About 4 minutes.
- **1, Training Table.** Inside the barn in morning shafts of light, standing at a long table across from Pip and Grandad Joe. The activity is dragging: the child chooses which tomatoes go into Pip's book of eight pages and under which label. The test is a conveyor belt. The result is the three real crates Pip filled, with the wrong ones lifted onto a plank. About 8 minutes.
- **2, Weed Hunt.** Long Field after a shower. The activity is clicking, with no dragging at all: looking straight down through Digby's scanner, the child plants "Keep" and "Pull" tags beside plants in sun, mud and shade. The test is watched from a low camera at the end of the row as Digby comes towards the child. The result is the field itself seen from above, with pulled crops lying beside their holes and weeds still standing. About 8 minutes.
- **3, Crop Doctor.** The greenhouse at midday, very close, with one leaf as big as a hand on the screen. The activity is slow looking: a magnifying glass, turning a leaf over, rubbing mud off, and then choosing to treat, watch or leave alone. The test is three days passing in nine seconds. The result is the row of plants three days later, with disease spread or stopped. About 9 minutes.
- **4, Water Predictor.** The terraces in hot late-afternoon light, seen from the hillside along six beds. The activity is reading evidence and deciding about tomorrow: pushing in soil probes, reading a chalk diary and a forecast, and moving Drip's blue flags. The test is a night passing and Drip watering at dawn. The result is how the plants stand the next afternoon: tall, drooping or flooded. About 9 minutes.
- **5, New Season Harvest, the final challenge.** The orchard on an autumn evening turning to lantern-lit dusk, with a camera that travels along the rows beside the robots. The activity is finding the pattern in a busy scene and then taking photographs with Grandad Joe's camera to make new examples. The result is the market truck's load, beside the compost heap and the fruit left on the trees. About 11 minutes.
- **6, the closing, Harvest Supper.** The farmyard at night, at the long table, close to the faces of the family and the robots. The child looks through their own picture book, sees the first day beside the last, chooses the right new example for three small puzzles, and waves the truck off. About 5 minutes.

With about 3 minutes on the farm map between levels and 3 minutes for the teacher's question, that makes an hour.

## 13. The technical frame

- Everything is under `docs/redesign/concepts/robot-farm/`. The shared farm is in `farm/`, each level is built in the folder that holds its brief, and the joined game is in `game/`.
- `farm/` gives: `layout.js` (the plot as plain data that a Node script can read), `farm.js` (builds the farm for a season and applies the look for a time of day), `robots.js` (the four robots with faces, lamps, voices and moves), `folk.js` (the people and animals), `produce.js` (every fruit, vegetable, plant and leaf, drawn from its traits, with mud, shade and light, and the mosaic for the robot's eye), `brain.js` and `brain-check.mjs` (section 3), `eye.js` (the robot's eye window and the match card), `alive.js` (section 10), `farm-sound.js` (section 9) and `record.js` (section 8). It makes no camera, no activity and no interface.
- **The farm is checked before any level starts.** Its builder delivers seven postcards: one picture from each level's camera at that level's time and season, with the people and robots standing where the brief puts them. The postcards are judged against the owner's standard by someone other than the builder, and the farm is reworked until each one is a picture to be proud of. Only then are the level builders started. This is the lesson of Sky Routes, where the daytime town was found to be flat only after seven levels had been built on it.
- A level has `index.html`, its scripts, `play.mjs`, `mouse.mjs`, `pictures/` and `NOTES.md`. It puts `window.farm` on its page with `step`, `record()`, `counts` and what its brief lists. It honours `?speed=N`, `?at=<name>`, and `?next=<words>`, and sends `{ robotFarm: 'end', part }` and `{ robotFarm: 'next', part }` to the page that holds it, exactly as the Sky Routes levels do with their own names.
- The four counts are kept on `window.farm.counts`: `moveOn` at most 6, `decisions` at least 5 (the opening and the closing say their own), `longestWait` at most 12 seconds, and `firstAction` within 30 seconds.
- The ports are: the farm 8840, the opening 8841, Training Table 8842, Weed Hunt 8843, Crop Doctor 8844, Water Predictor 8845, New Season Harvest 8846, the closing 8847 and the joined game 8848.
- The order of work is: the farm; the postcards and their judgement; the seven levels at the same time; each level's proof by real mouse and proud test; the joined game and farm map; an independent review from contact sheets; an independent reviewer who plays the whole game with the mouse; repairs. `BUILDER-RULES.md` gives the rules.
