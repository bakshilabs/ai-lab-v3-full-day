# Power City: the direction

Power City is game 6 of the AI Lab, for children aged 8 to 12, and the last game of chapter 1, "Build the Future City". This document is the whole direction of the game. One director made every decision of story, place, camera, light, activity, numbers and words, and builders build each level from the written direction without making design decisions of their own. Nothing has been built, and nothing is built until the owner has seen this plan.

If you are a builder, read this document, then `BUILDER-RULES.md`, then the brief of your own level in `levels/<n>-<name>/BRIEF.md`. Where a brief does not settle something, do the plainest thing that fits the rest, write it in `QUESTIONS.md` in your own folder, and carry on. Do not improve, extend or reword anything.

Every word that a child would read in this plan is a placeholder written by the director, and the game labels its words as placeholders.

## 1. The idea of the hour

The idea is prediction. A forecast is a careful guess about tomorrow, made by a machine from the patterns in days that have already happened. A good forecast is very useful, because it lets people get ready before tomorrow arrives. It can still turn out differently, so people plan with something kept back, keep looking at the real day, and change the plan when the real day is not the guessed day.

At the end the child should be able to say, in their own words: "A forecast is a good guess made from patterns. I use it to get ready. I keep something in reserve, and I change my plan when the real day turns out differently." The child should also be able to name at least one reason why a real day differs from the guess. The game shows three reasons, and each one happens in front of the child: the weather changed, people did something new, and a part broke.

The child never hears the words "probability", "model", "data" or "uncertainty". The child plays them.

## 2. The child's fantasy and the story

The child is the new grid keeper of Power City, the person who keeps the whole future city alive with light for one day and one night.

The family from the earlier games arrives by tram at dusk. Power City is the first real city of the chapter: tall, close and made of sandstone, copper and glass. It has sun terraces and wind turbines, and a great battery in a hall with a glass front. What it does not have is anyone who plans ahead. Every evening the keepers switch things on and hope, and when there is not enough, the Old Engine at the edge of the city starts up and makes pollution. So the city is dim and patchy when the child first sees it.

Amara, the city's head keeper, gives the child one shift: from this evening until tomorrow night. In that shift the child learns how the city uses power (level 1), how the weather makes it (level 2), how to store it (level 3), how to keep the two sides level through an evening (level 4), and then gets the city through a storm night in which the forecast turns out wrong (level 5). On the evening after the storm, the child switches on the lights of all six towns of the chapter.

The through-line is one picture that every level repeats: **the guess is pale and the real thing is bright.** Whatever the Forecaster guesses is drawn pale, paper-white and a little see-through. Whatever really happened is drawn solid, in the child's own colour. In every level the child sees the bright real thing arrive beside the pale guess, and the gap between them is the lesson.

## 3. Which machine guesses, how it can be off, and what Florence does

**Florence is never wrong.** She never forecasts anything. She tells the child what the Forecaster says, sets up every test, and reports exactly what really happened. Her words always keep the two apart: "The Forecaster's best guess is..." and "The real day was...".

**The Forecaster** is the other machine. It is a tall brass cabinet on a small cart, with one round glass eye that glows, a horn, a tray on its front and a slot that prints a paper ribbon. It has no face and no voice; it hums, ticks and prints. Amara wheels it to wherever the child is working, so the child always sees which machine is doing the guessing. Everything it prints is pale.

The Forecaster is honest about how sure it is, and it shows this in one way only, which is the same in every level: a guess that it is sure about stands still and has a crisp edge, and a guess that it is **not sure** about sways gently and has a soft wide band round it, with the words "not sure" beside it. A band shows "it could be anywhere in here". There are no percentages anywhere in the game.

The real day differs from the guess in these ways, and never in any other:

1. **The Forecaster was given the wrong days to learn from** (level 1). It learned from a Sunday and guessed a school day badly. The child mends this by giving it days that are like tomorrow.
2. **The weather changed** (levels 2, 3, 4 and 5). Cloud came early, an evening was colder, a gust did not come, or a wind grew into a storm, and in a storm the turbines stop to keep themselves safe.
3. **People did something new** (level 5). A match at the stadium went on late, so the floodlights stayed on.
4. **A part broke** (level 5). Lightning made the battery gauge on the wall stick at "10 jars". Florence notices that the gauge does not fit what happened before, and helps the child check it by going to look at the jars themselves.

When the real thing lands inside the Forecaster's "not sure" band, Florence says so plainly: the guess was useful and honest, and the day still differed. The game never says the Forecaster is bad. It says that a guess is a guess.

## 4. The place: one city, built once

Every level uses the one shared city in `city/`, built first by one builder from this section. No level builds a city of its own. The module is thin, like the Sky Routes town in `../sky-routes/district/`: it builds the place, the people, the beads of light and the sounds, and gives positions. It makes no camera, no activity and no interface.

### The scale and the grid

One square is 6 units. East is +x and south is +z. The grid is 28 columns (0 to 27, west to east) by 22 rows (0 to 21, north to south). The middle of the square in column `c` and row `r` is at x = (c − 14) × 6 and z = (r − 11) × 6. A person is 2 units tall, a floor is 3 units, a tram is 3 units high and 9 long. The plot is the oval of the world map: a square is in the plot when ((c + 0.5 − 14) ÷ 14)² + ((r + 0.5 − 11) ÷ 10.5)² is less than 1. Beyond the plot the land runs on to the horizon as pale fields, with the neighbours small in the distance: Eco Town's valley to the east, the Sky Tower of Sky Routes to the north-east, and the red barn of Robot Farm to the south.

### The landmarks

Each line gives the name in the code, what it is, its squares as columns and rows, and its height in units.

- `gridHall`: the Grid Hall, the keepers' building, of sandstone with a copper stepped roof. It stands on the north bank of the canal at columns 15 to 16, rows 9 to 10, and is 30 high. A large digital clock on its south face shows the time of the level. A wide balcony faces south at height 12. A beacon on its roof shines in the child's colour. The Watch Room, a room of glass and copper, is at the very top, under the beacon.
- `canal`: the Mirror Canal, still dark water that reflects every light. It runs along row 11 from column 4 to column 23. Power Road crosses it on the Copper Bridge at column 14.
- `canalSquare`: the paved square on the south bank, columns 15 to 17, rows 12 to 13, with trees in tubs, benches and a fountain.
- `jarHall`: the Jar Hall, which is the city's battery. It stands at columns 18 to 20, rows 9 to 10, and is 14 high. Its whole south wall is glass, and behind it stand ten great glass jars in a row, each 9 high, which fill with glowing light. The whole city can read the battery from the square, as it reads a clock.
- `bigWheel`: the Big Wheel, an observation wheel with a ring of lights, at column 18, rows 12 to 13, 16 high.
- `glasshouses`: three long glasshouses where food grows under rose-pink lamps, at columns 20 to 24, rows 12 to 13, 5 high.
- `ecoRoad` and `lanternStreet`: one street along row 14. East of Power Road it is Eco Road and leaves the plot towards Eco Town. West of Power Road it is Lantern Street, as far as column 7. The tram line runs along the whole of it.
- `powerRoad`: column 14, rows 3 to 20, leaving the plot to the south towards Robot Farm. `skyRoad`: row 3, from column 14 east out of the plot towards Sky Routes.
- `lanternQuarter`: the homes, at columns 8 to 12, rows 13 and 15 to 18: sandstone apartment houses three and four floors high (9 to 12 units) with many windows and balconies. On the north side of Lantern Street, from west to east, stand the school (columns 9 to 10, row 13, 7 high, with a bell and a playground behind), a tall apartment house (column 11, row 13), and the bakery with homes above it (column 12, row 13). The tram stop is on the street in front of the apartment house.
- `neonRow`: shops with bright signs along both sides of Power Road, columns 13 and 15, rows 15 to 18, 6 high.
- `tramDepot`: the shed where the trams charge, at columns 19 to 20, rows 15 to 16, 6 high, with three trams.
- `hospital`: columns 10 to 11, rows 8 to 9, 15 high, white, with soft white light and a white sign.
- `waterTower`: the water tower and its pump house, at column 22, row 15, 18 high.
- `stadium`: columns 19 to 22, rows 5 to 7, 8 high, with four floodlight masts 16 high.
- `windyRidge`: a long ridge on the west edge, columns 2 to 5, rows 5 to 15, in three steps 4, 8 and 12 high, with six wind turbines on top, 22 high, and the weather mast and the engineer's hut at column 4, row 12.
- `sunTerraces`: stepped terraces of solar panels on the south-east foot of the ridge, columns 5 to 8, rows 15 to 18, in steps 2, 4 and 6 high.
- `engineHouse`: the Old Engine, a dark brick engine house with one tall chimney 16 high, at columns 23 to 24, rows 16 to 17.
- Everything else in the plot is small parks, trees, yards and low workshops.

### The beads of light

Power is never drawn as wires that anyone could touch. It is drawn as **beads of light** that travel along raised light lines, 5 units above the ground on slim copper posts, from the ridge, the terraces, the Jar Hall and the Old Engine to the Grid Hall, and from the Grid Hall to every district. Beads from the sun and wind and from the jars are in the child's colour. Beads from the Old Engine are dull grey-brown. More power is more beads, closer together. A line with no beads is plainly empty.

### Counting

Power is counted in **jars of light**, because the child can see jars. In each part of a day the sun and wind fill some jars and the city empties some. The Jar Hall holds 10. All numbers in the game are whole numbers from 0 to 10. The words "watt", "kilowatt" and "energy" are not used.

### The people, by name and role

- **Amara**, the head keeper. She wears a copper-coloured coat and carries a lantern. She is the child's guide in the story and stands close to the camera in most levels.
- **Kit**, the wind engineer on Windy Ridge, in an orange jacket and a woolly hat, with her dog Volt.
- **Jonas**, the baker on Lantern Street, whose oven light is the first light of every day.
- **Ms Rivera**, the teacher at the school.
- **Tilly**, the tram driver.
- **Nurse Bao**, at the hospital.
- **Nell**, who grows the food in the glasshouses.
- **Coach Dara**, at the stadium.
- **The family** from the earlier games: two grown-ups, the older child and the younger child. They arrive with the child and are seen in the opening, at the Big Wheel in level 4, at a window in level 5 and on the roof in the closing.

People are built with the kit's `fig`, with faces, arms and legs, and they are always doing something. In every level at least two people stand in the front third of the picture, at least 120 pixels tall at 1280 by 720, facing the camera or in side view.

### The look

Power City must look like no other game so far. Robot Farm is warm, close and rural. Wildlife Detective is wild water and mist. Sky Routes is a bright town under a big sky. Power City is a tall, close city of light: deep blue evenings, glowing windows, reflections in dark water, and streams of bright beads overhead.

- **Materials.** Honey sandstone walls with visible courses, copper roofs in steps (green where old, bright where new), dark teal glass, pale paving, black iron lamp posts, and still water that mirrors everything above it.
- **Light that means something.** Window light is a warm orange-amber (`#ffb469`). The glasshouses glow rose-pink, and nothing else in the city is pink. The hospital is white. The child's colour (mint green, sky blue or violet) is the brightest thing in every picture: the beads, the jars and the beacon. The Old Engine's pollution is a flat grey-brown cloud, and it must always look worse than everything else.
- **Yellow.** The yellow of the interface (`--ui-sun`) is kept for things the child can click. Nothing else in a picture is that yellow: lamps and windows are orange-amber and the sun is drawn pale gold-white.
- **Effects.** Use everything the kit offers and more: glow on every light, soft shadows, haze that catches the light of the city, reflections in the canal and in wet paving, light shafts in the Jar Hall, rain and lightning in level 5. The classrooms have fast computers and nothing is held back.
- **Daylight.** Daytime pictures use a low warm sun (about 30 degrees up), long soft shadows and at least three different greens, with the far land paler and bluer. There is no flat noon anywhere.
- **Night.** Night is deep blue, never black. Roofs, trees and water can always be told apart, and at least half the windows are lit when the city has power.

### The light of each level

- The opening: dusk, 18:30 to 19:00, an orange band low in the west under deep blue.
- Level 1: the picture follows the hour that the child drags to, through a whole day; it starts at 06:00 in pink early light.
- Level 2: a breezy morning, 10:00, with racing cloud shadows, and then a whole day passing.
- Level 3: indoors in the Jar Hall at 15:00, with shafts of afternoon sun through the glass wall.
- Level 4: 17:00 to 23:00, golden hour sinking through blue hour to night.
- Level 5: 21:00 to 06:00, a storm night with rain and lightning, ending in the first grey-pink light.
- The closing: blue hour the next evening, 19:00, clear after the storm, with the first stars.

## 5. The arc of the hour and how the city changes

The city begins dim and ends brilliant, and every level adds light. This is the game's version of City Streets growing greener. The city map (section 7) always shows the city in blue evening light, because that is when a city of light can be read, and each finished level changes it:

- After the opening, the city is half lit and patchy, the jars in the Jar Hall are nearly empty, the Old Engine sends up pollution, and the beacon on the Grid Hall shines in the child's colour.
- Level 1 lights the whole Lantern Quarter and hangs the child's string of lanterns across Lantern Street, with the Forecaster's pale string beside it.
- Level 2 lights the six turbines and the sun terraces in the child's colour, and hangs the child's four sky cards on the weather mast.
- Level 3 fills the Jar Hall to the level the child's plan ended with, puts a small digital time sign on the tram depot, the water tower and the glasshouses showing when the child's plan runs each big job, and thins or stops the Old Engine's pollution according to the child's own result.
- Level 4 lights Canal Square, the Big Wheel and Neon Row, sets the great balance on the Grid Hall glowing, and draws the child's steadiest trace as a ribbon of light round the balcony.
- Level 5 lights everything that was still dark, washes the sky clear, ties a small ribbon on each place that the child asked to wait, and puts out the Old Engine for good if the child's night never needed it.
- The closing sends light lines out over the land to the other five towns.

When the child plays a level again and keeps a different choice, the map shows the newest choice, always.

## 6. The journey in from Wildlife Detective

The game opens on the world map of twelve games, reusing the journey module in `../city-streets/journey/` as the earlier games did. Wildlife Detective ends on the river bank at a bright dawn. The journey starts there: the reserve's plot shows as finished, and a small glowing tram waits at the reserve's North Gate. The child clicks the tram. It runs north through Eco Town, turns west over the river bridge and along the road into Power City's plot, while the map's light moves from morning to dusk and the windows of each town it passes come on. The journey lasts about 25 seconds, Florence speaks throughout so her box is never empty, and it can be skipped after the first time. It ends inside the tram as it comes over the last rise, which is where the opening begins.

## 7. The city map as home

Between levels the child is on the city map, which is the shared city itself seen from a low, close, slanted camera to the south-east, in blue evening light, drifting very slowly. It is built in `game/` after the levels, in the way of `../sky-routes/game/`, and loads each level in a frame.

- Each level has a plate at least 64 pixels high on a thin post at its own place: the opening on Canal Square, Demand Detective on Lantern Street, Weather Watch at the sun terraces, Battery Boss at the Jar Hall, Grid Balancer on the Copper Bridge in front of the Grid Hall, Blackout Challenge at the north end of Windy Ridge beside the turbines, and the closing on the Grid Hall's roof beside the beacon. The map's camera keeps the roof and the beacon inside the picture.
- A plate for a level that can be played is filled yellow, whether it is new or already played, because both can be clicked. A new one nods and a played one carries a tick. A plate for a level that is not yet open is grey with a small lock, is not yellow, and says why in a full sentence for 3 seconds when clicked.
- After the opening, Demand Detective and Weather Watch are both open, in either order, because the city's use and the weather's supply are two halves of one question. Battery Boss opens when both are played. Grid Balancer opens after Battery Boss, Blackout Challenge after Grid Balancer, and the closing after Blackout Challenge. Any played level can be played again at any time.
- When the child returns from a level, the map first shows the city as it was. After half a second a chime plays and the new light arrives over two seconds, district by district. The child's newest choice always shows.
- No plate touches another plate, a face, the Jar Hall's jars or the buttons at the top. Names stand beside things, never on them.
- Florence always has a sentence on the map that says what has just changed and what is open now.

## 8. The record

Every level reads and writes one record in the browser's local storage, called `powercity.v1`. Each level writes only its own part: `colour` (the opening), `demand` (level 1: the three flags, the two days kept and whether the guess fitted), `weather` (level 2: the four counts the child chose on each day played), `battery` (level 3: the block of each of the three jobs, and the jars wasted and made by the Old Engine in the kept plan), `balance` (level 4: the traces of every run and which one was kept), `night` (level 5: what waited in each part, whether the jars ran out, whether the first tram was on time, and the strip of every try), and `done` (the list of finished levels). A level that needs an earlier part and does not find it uses the values given in its brief, so that every level can be built and tested alone.

## 9. Sound and music

- **Recordings.** The kit's three recordings (`ding`, `jingle`, `note` in `../level-kit/sounds/`) are used as in the other games: `note` for a small success or a thing placed, `ding` for a result arriving, `jingle` for a level kept.
- **The city's own sounds** are made in the browser with no sound files, in `city/city-sound.js`, in the way of `../sky-routes/district/sky-sound.js`. Nothing sounds before the child's first press, and everything is soft. The city needs: a low evening hum that grows fuller as more of the city is lit; a tram bell and the roll of a tram; the tinkle of beads, faster when there are more; a single rising tone for the jars, whose pitch follows how full they are, so that the battery can be heard; the slow whoosh of turbines; the cough and chug of the Old Engine; wind, rain and thunder for level 5; a click and a warm hum when a light comes on; and a falling sigh when lights go out.
- **Music** belongs to the joined game and uses the owner's four pieces until the owner chooses others. "8 bit music on medium" plays quietly on the city map, in the opening and in level 4. Summer Sunday plays in level 1. Flowerbed Fields plays in level 2. Summer Park plays very quietly in level 3. Level 5 has no music at all during the storm, only the weather; Flowerbed Fields comes in softly when the wind returns. Summer Sunday plays in the closing. The four pieces are sunny, and a city at night would be better served by calm evening music, which is a question for the owner.

## 10. Aliveness: everything answers the mouse

Everything the child can see answers the pointer, whether or not it is a button (owner, 7 December 2026). These answers never change the game, never count as a decision, never move the camera and are never yellow.

- A window brightens under the pointer, and when clicked its light goes off and on again with a click, and sometimes a person inside waves.
- A person turns to the pointer and smiles, and waves when clicked. Volt the dog wags and barks once.
- A tram rings its bell. A street lamp flickers brighter. A shop sign runs through its colours. The Big Wheel turns a little faster for a moment.
- A turbine spins faster for a moment with a whoosh. A solar panel glints. A jar chimes at a pitch that matches how full it is. A bead that is clicked bursts into a small spark and re-forms.
- Canal water rings with a soft plink and the reflections wobble. A tree in a tub shivers. A pigeon takes off and lands again. A cloud puffs up. The Old Engine coughs.
- The Forecaster's eye turns to follow the pointer, and when clicked it ticks and prints a short blank strip.
- Furniture of the screen answers too: a card lifts and tilts, a lantern swings, a paper ribbon curls.

## 11. Buttons and the furniture of the screen

- The picture is on top and the paper band is underneath, as the kit gives them. Florence, one sentence of instruction and the tools of the level sit in the band, so that nothing covers the scene. The picture never changes size when Florence's words grow: the band is tall enough for her longest sentences in that level from the start.
- Anything the child can click to choose, place or go on is filled yellow, and it is the only yellow in the picture. Titles, counters, chips and labels are never yellow and never look like buttons.
- A target in the scene is a filled yellow ring or plate at least 56 pixels across. Its name stands beside it, never on it and never on the thing being dragged.
- Every drag can also be done as two clicks, and Florence says so. A dragged thing stays under the pointer, snaps to the nearest target within 60 pixels, and returns gently if dropped elsewhere, with a sentence from Florence.
- The camera never moves while the child is dragging or while a live activity is running.
- Nothing ever appears under a pointer that is being pressed, and no new button appears where the last button was until half a second has passed.
- Florence's box is never empty. Florence's words, every counter and every mark in the picture always describe the same run. When a run starts again, the old counters and marks are cleared before she speaks.
- Every clock is digital. The smallest text is 14 pixels. Words are never cut or shortened; the sign or button is made larger.
- The top-left chip names the game and the level ("6 Power City, Battery Boss"). The corner label says "This is a trial level. Its words are placeholders."
- There is no score, no stars, no money, no timer and no way to fail. The child can try again without limit, earlier tries stay on show, and repeats play at double speed.

## 12. Every level, and why it differs from the others

- **Step 0, the opening, "Welcome to Power City" (4 minutes with the journey), folder `levels/0-opening`.** At dusk on Canal Square, at a child's height among the family, the child chooses the colour of their light and switches the city on district by district by hand, until the jars run low and the Old Engine starts. It is the only level in which the child lights the city by hand with no plan, and its result is the Jar Hall itself, nearly empty.
- **Step 1, Demand Detective (7 minutes), folder `levels/1-demand-detective`.** On Lantern Street, facing a row of house fronts like a picture book, the child drags the hour of the day and the street replays yesterday. The child pins flags on the three busiest times, finds who causes each, and chooses which past days the Forecaster learns from. It is the only level in which the child moves time by hand, and its result is two strings of lanterns across the street, a pale guessed string and a bright real one.
- **Step 2, Weather Watch (7 minutes), folder `levels/2-weather-watch`.** On Windy Ridge on a breezy morning, beside Kit and her dog, the child becomes the weather: dragging the sun, a cloud and the wind to see what the terraces and turbines make. Then the child says how many jars tomorrow's sky will fill. It is the only level in which the child plays with the sky itself, and its result is four sky cards on the mast's line, each with three small racks of jars: the child's, the Forecaster's and the real day's.
- **Step 3, Battery Boss (8 minutes), folder `levels/3-battery-boss`.** Inside the Jar Hall in afternoon light, looking up along the ten great jars, the child hangs three big jobs under the eight windows of the day and so decides when the city's largest uses happen. It is the only indoor level and the only calm puzzle with no clock running, and its result is the eight tide tubes under the windows, with a spill of sparks where light was wasted and a grey puff where the Old Engine had to help.
- **Step 4, Grid Balancer (8 minutes), folder `levels/4-grid-balancer`.** On the Grid Hall's balcony from golden hour into night, beside a great brass balance, the child keeps the city's two sides level, live, by working the jar tap and asking three things to wait. The child plays first without the Forecaster's ribbon and then with it. It is the only live level, and its result is the line that the balance's own pen drew on a paper roll, wobbly or steady.
- **Step 5, Blackout Challenge, the final challenge (11 minutes), folder `levels/5-blackout-challenge`.** In the glass Watch Room at the top of the Grid Hall, looking out over the whole city through a storm night, the child finds what is different from the guess by laying the pale guessed city over the real one, decides what waits, catches a stuck gauge by going to look, and brings the city back at first light. It is the only level in a storm, the only one in which the forecast breaks, and its result is a strip of five small pictures of the child's own night.
- **Step 6, the closing, "Lights On" (5 minutes), folder `levels/6-closing`.** On the roof of the Grid Hall the next evening, with the family and Amara, the child lays the whole shift's guess over what really happened, opens the three places where they differed, and then sends the evening's light to each of the six towns of the chapter. It is the only level that looks out over the whole world, and its result is the six towns alight.

The five mini-games differ in what the hand does: dragging time (1), pushing the weather about and setting levels (2), hanging three pieces on eight hooks (3), quick clicks on a live scene (4), and looking, comparing and choosing under pressure (5).

## 13. Minutes

The journey and the opening take 4 minutes, Demand Detective 7, Weather Watch 7, Battery Boss 8, Grid Balancer 8, Blackout Challenge 11 and the closing 5. That is 50 minutes. About 4 minutes go on the city map between levels, and 6 minutes are left for the teacher's question: "Why can a useful prediction still turn out to be wrong?"

The brief gives five mini-games and then a final challenge of one whole difficult day. In this direction the Blackout Challenge is the final challenge, grown to 11 minutes and covering a whole night, because a sixth long level would not fit the hour.

## 14. The chapter's ending

The closing is the end of chapter 1, so it looks back over all six towns. From the roof of the Grid Hall the camera turns slowly over the land, and light lines run out from Power City to Eco Town's valley, the clock tower of City Streets, the Sky Tower of Sky Routes, the red barn of Robot Farm and the Ranger Station of the reserve. The child sends the evening's light to each one in turn, and each answers with its own small sign of life. The last picture is the world map with all six towns of chapter 1 alight and the words "Chapter 1 is complete. You built the future city." Beyond them, the lands of chapter 2, "Bring the City to Life", wait in the dusk, and the nearest one, Festival Frenzy, shows a first few coloured lights.

## 15. The technical frame

- Each level is a folder with its own `index.html`, built on `../level-kit/` and on `city/`, neither of which a level builder changes. Three.js and the kit are used as in Sky Routes.
- The sizes are 1280 by 720, 1280 by 680 and 1024 by 768, and every screen fits all three.
- Every level tells the page that holds it when it ends, as in Sky Routes, with the message name `powerCity`, and honours `?next=<words>`.
- Ports for local serving: the city 8860, the levels 8861 to 8867 in order (the opening is 8861), and the joined game 8868.
- Each level meets the four counts: at most 6 presses that only move the story on, at least 5 real decisions, no wait longer than 12 seconds, and the child's first action within 30 seconds. The opening and the closing must meet the first, third and fourth.

## 16. What a builder must not do

A builder must not show Florence guessing or being wrong, must not show a score, a timer, money or a fail screen, must not show a percentage, must not draw a wire, socket or switch within anyone's reach, must not show anyone in danger (the hospital always has its own small battery, and nobody is ever stuck on the Big Wheel or in a tram), must not use the interface yellow for anything that cannot be clicked, and must not let the Old Engine look attractive.
