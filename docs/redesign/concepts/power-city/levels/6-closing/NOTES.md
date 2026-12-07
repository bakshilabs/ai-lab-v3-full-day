# Lights On (Power City, level 6, the closing): builder's notes

The level is built from `BRIEF.md` on the shared city (`../../city/`) and the level kit, without changing either. Every word on the screen is the brief's placeholder; the few the brief does not give are listed in `QUESTIONS.md`. Sound cannot be heard in the container where the level was tested, so only the number of sounds that started was checked.

## Files

- `index.html` plays the whole level alone. In the joined game it is opened with `?next=<button words>` and it then sends `{powerCity:'end', part:'6-closing', level:6}` when the world map opens and `{powerCity:'next', ...}` when the last button is clicked. Played alone, the last button starts the level again.
- `level.js` is the level: the roof, the ribbon, the three reasons, the lantern, the turn, the five towns, the job cards and the world map.
- `shift.js` reads the record `powercity.v1`: the child's colour (the opening), level 3's kept plan (the cold evening: the jars from 17:00 to 18:00, real and guessed) and level 5's kept night (whether the stadium waited at 23:00, the jars really there at 1:00, whether the Old Engine was used). Anything missing falls back to the brief's sample path. Level 3's sums are copied into it so that the level can be played alone.
- `towns.js` builds the five towns of the east view and their round-picture cameras.
- `level.css` holds the rings, names, round pictures, the counter, the job cards and the chapter's title.
- `play.mjs` plays the level with real mouse moves and clicks at pixel positions and saves pictures to `pictures/play/`. It never calls the level's functions; it only reads `window.pc` to learn where things are and what happened. Modes: `test`, `map`, `sample`, `empty`, `careless`, `sizes`, `toys`, `sheet`. It starts and stops its own server on port 8837.
- `pictures/play/sheet.jpg` is the contact sheet.

The record gains `done: [..., 6]` when the world map opens. The level writes nothing else.

## What the child does

1. On the Grid Hall's roof at 19:15 the Forecaster prints the shift's ribbon (2.6 seconds), and Amara and the older child hold it out along the rail. The pale dashed line is the guess and the bright line, in the child's colour, is what really happened. They part in three places, each with a yellow ring.
2. Each ring opens a round picture above the ribbon that moves for 3 seconds, with the brief's sentence under it and a dotted thread down to its place on the ribbon: the Jar Hall with the jars falling and the guessed jars drawn pale, the stadium in the rain under its floodlights (they go off at the end if the kept night asked the stadium to wait), and the gauge reading 10 beside the real jars. After the third, Florence says the summary sentence.
3. Amara's lantern gets a yellow ring. Clicked, the keeper's lantern rises to the beacon behind the camera, the beacon doubles in brightness, a ring of light spreads over the city, the kit's jingle plays and the family cheer.
4. The camera turns to the east in 4 seconds and steps back to the corner of the roof. Five towns stand across the evening in the brief's order, each with a 72-pixel yellow ring and its name. A click sends beads along the town's light line for 3 seconds; then the town's lights come on, its beacon glows, it answers (the Sky Tower's drones rise, the clock tower's bus lights up, Eco Town's family home lights floor by floor, the ranger station's lamp and the otter's water brighten, the robot at the red barn waves), and a round picture of it opens large for 3 seconds and then stays small. The counter reads "Towns alight: n of 6".
5. When the fifth town is lit, all six beacons pulse together and a wave of light crosses the land.
6. Three job cards appear in the band; they are not buttons. A yellow button says "See the world map".
7. The world map shows the six towns of chapter 1 lit in the child's colour with light lines from Power City, Festival Frenzy twinkling, and the chapter's sentence. A yellow button says "Back to the city map".

It looks and plays unlike the other levels: it is the only one on the roof at dusk, the only one with a held ribbon and round pictures drawn fresh from the city, the only one that turns to look outward at other towns, and the only one that ends on the world map.

## Checks by a real mouse (1280 by 720 unless said)

- **The four counts on the careful path.** Presses that only move the story on: 3 (take the lantern, see the world map, back to the city map). Choices of order: 8 (the three places on the ribbon in any order, and the five towns in any order). Longest wait: 6.8 seconds, while the lantern rises (1.8 seconds), the beacon answers (1 second) and the camera turns (the brief's 4 seconds); the picture moves the whole time. First action: the rings are clickable 3.2 seconds after the level opens; the careful player read the first sentence for 4 seconds and clicked at 8.2 seconds, the careless one at 3.5 seconds.
- **How long it takes.** A careful play took 78 seconds to the last click, about a minute and a half with the reading the script does not do.
- **The filled record and the empty one.** With a hand-filled record (violet; level 3's evening falling from 8 to 2 jars against a guess of 4; level 5's night with the stadium waiting and 3 jars at 1:00) the ribbon, the evening picture and the gauge picture use those numbers and everything is violet. With an empty record the level uses mint and the brief's sample path (the evening from 9 to 1 against a guess of 3, 5 jars at 1:00) and plays to the end.
- **Careless play.** Clicking everywhere before the ribbon was out, the same ring several times, the lantern while pictures were still opening, and all five towns within a second: nothing broke, every town lit, and the level reached the world map with the same counts.
- **Sizes.** 1280 by 680, 1024 by 768 and 1600 by 900: no ring, name or picture is cut at an edge, no face is covered by a ring, a name, a round picture or the band (one exception: for about a fifth of a second during the turn the older child's face passes under the edge of the band), and the five towns are each at least 200 pixels wide at 1024 by 768. At 1024 the round pictures shrink to keep clear of Amara's face and the family's faces, and long town names wrap onto two lines.
- **Yellow.** Nothing that cannot be clicked has a yellow fill or a yellow edge, at the ribbon, the lantern or the job cards. Each ring loses its yellow (it disappears) as soon as it is clicked.
- **Toys.** 25 things that are not buttons were pointed at and clicked: Amara, each of the family, the Forecaster, the ribbon, stars in both views, Florence, a round picture, a dark town, a lit town, a town's name, the counter, a small town picture, a job card, a map name and the chapter's title. Each one moved and started a sound.
- **Page errors:** none in any run.

## The proud test

**Round 1 (first build).** The first contact sheet showed many faults: in the east view the family was so close that their faces were cut by the edges and the five towns were tiny, Sky Routes was off the picture and a town's name ran into the next town's ring; the three reason pictures stayed on screen after the turn and over the world map; the world map was cut off by the camera's far limit; the job cards were squeezed so that Florence's words ran out of the band; the river reserve's round picture showed only the inside of a hill. My answers were no to all four questions.

**Round 2 (rework).** The east view was rebuilt (QUESTIONS.md 1, 2 and 4): the camera steps back to the corner of the roof, the towns fill the left two thirds and the family stands at the right; the rings sit on the towns and the names under them; the pictures are cleared at the turn and at the map; the map's camera reaches the whole world; the band puts Florence's words above the job cards; the round pictures keep clear of faces at every size; the stars were moved to where they can be seen; and the camera turns through the north so that it never flies into the beacon's glare. The answers then:

1. **Is it long enough?** Yes for a closing. It takes about a minute and a half and ends the chapter; it is not meant to be a full level of play.
2. **Does it need more activities or scenes?** No. It has three: reading the shift, lighting the towns, and the world map. Each looks different, and adding more would slow the ending.
3. **Am I proud of it?** Mostly yes. The ribbon with the three moving pictures drawn from the child's own shift, and the five towns answering one by one in the child's colour, are the best parts. I am less proud of the moment the lantern rises: it happens behind the camera, so the child sees the family cheer and the ring of light spread but not the beacon itself.
4. **Am I impressed by the experience?** Yes, by the east view and the world map; less by the first picture, where Amara's own lantern glows very brightly at the bottom left.

A third round was not needed for faults the pictures show; what is left is listed below and in `QUESTIONS.md`.

## Still weak

- The lantern's flight to the beacon is behind the camera; the child sees its effect (the family cheering, the ring of light) rather than the flight.
- Amara's lantern in the shared city glows very brightly in the first view.
- The wave of light across the land when the sixth town is lit is faint in the pictures.
- A thin dotted line shows in the sky of the east view; I believe it comes from the shared city's sky (QUESTIONS.md 11).
- The longest wait is 6.8 seconds, longer than the 4 seconds the other levels aim for, because the brief fixes the lantern's rise and the 4-second turn.
- The town models are blocky stand-ins built for this level; they are not the real towns of games 1 to 5.
- Sound and smooth movement cannot be judged here; the owner has to play it.
