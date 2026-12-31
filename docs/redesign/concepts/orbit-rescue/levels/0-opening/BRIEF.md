# Level 0: the opening

Read `../../BUILDER-RULES.md` and `../../DIRECTION.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. The ride and the briefing take about 2 minutes, and the level's own scene about 2 and a half. Port 9641.

## What this level is for

The child arrives wanting the job. In the first minutes the child sees that the sky is full of moving things, chooses the flag that will mark their work all night, and does the smallest version of the whole game with their own hand: seeing a point of light move, and finding that one sighting becomes one dot with a time on it.

## Place, camera, time and light

Dusk, 19:40. Three places in one continuous move.

1. **The ride** (`DIRECTION.md`, section 6): the camera is inside the shuttle at the driver's shoulder, looking up the road through the windscreen. The dish is ahead on the ridge, plum and rose sky above it, and three bright points cross the sky on thin arcs.
2. **The door.** The camera stands just inside the door at the height of a face. The Orbit Table glows in the middle distance. Priya (left, by the Sky Board), Mateo (behind the table) and Ingrid (right, by Pip's cradle) turn to look. Each is at least 170 pixels tall and Mateo's face is at least 90 pixels across.
3. **The window.** For the three catches the camera glides in two seconds to stand beside Priya at the great window, with her shoulder soft in the left foreground, the dish outside at the right, and the sky filling the picture from 60 to 420 pixels down.

## The arrangement in the picture of 1280 by 530

- At the door: the three people stand between 180 and 1100 across. The flag pole stands on the table's near rim at 640 across. The colour and emblem choices appear on the rim glass, from 380 to 900 across and 380 to 500 down, as six round yellow plates of 64 pixels for colours and, after a colour is chosen, six for emblems.
- At the window: the sky is the play area, from 260 to 1240 across and 60 to 420 down. Priya is at the left from 20 to 250 across. Sweep's round screen is seen small at the lower right, from 1040 to 1240 across and 400 to 520 down, and shows each caught point arriving as a dot. Nothing pressable is in the top strip.

## Step by step

1. **`title`.** The cover picture, alive, with "Start".
2. **`ride`.** Twelve seconds, with W-O1 in the band throughout. "Skip the ride" for a child who has seen it.
3. **`door`.** The door opens. The room's sound and the night-watch music's first notes come in. The three people look up; Mateo raises a hand.
4. **`brief`.** The shared briefing card with the record's briefing (W-O2, the owner's words, unchanged).
5. **The pages `told-1` to `told-3`.** `told-1`: Priya, in a bubble, says who the three of them are in one sentence each of plain words (W-O3). `told-2`: Mateo points to the telephone's small picture of Nan and the harbour, and says that Beacon sends Tern Island a storm picture every hour and that a storm is coming (W-O4). `told-3`: Ingrid holds out a bare flag pole and says that the shift's engineer flies their own flag (W-O5).
6. **`flag`.** Six colours on the rim glass: teal, rose, indigo, leaf green, sea blue and plum. None is yellow, orange or red-orange. A click on one runs that colour up the pole at once; the child can change it as often as they like. Then six emblems: a star with four points, a comet, a ring, a wave, a feather and a key. The flag flies the emblem at once. [this is my flag] (W-O6) stands in the tray, still, and gains the turning outline when both are chosen. This is the level's one decision and it is the child's personal mark.
7. **`window`, page `told-4`.** The camera glides to the window. Priya says that some of the lights out there are not stars, and that the ones that move are things people put up (W-O7). The page to try, with "Show me": click a light that is moving (W-O8).
8. **`catch`.** Forty stars drift very slowly together from left to right. Three points cross them, one at a time, each on a different arc and at a different pace: Beacon (bright, steady, 9 seconds to cross), Compass (dimmer, 7 seconds) and Postie (low and quick, 5 seconds). A click within 40 pixels of a moving point catches it: a ring of the child's colour closes on it, the dish outside turns to face it, a beam of the sweep reaches up, and the point's place arrives on Sweep's small screen as a dot with its time in figures. A click on a star makes the star twinkle and Florence says once that this one is keeping its place among the others (W-O9). A point that leaves the sky comes round again after 4 seconds. After three misses on one point, the drawn pointer shows the catch once and the catching distance widens to 70 pixels.
9. **`named`, held.** With three dots on Sweep's screen, Mateo names them (W-O10): they are the station's three working satellites, and each answers by radio. On the table, three pale beads light up as Beacon, Compass and Postie. Florence says that everything else on the table is still a bead, because nobody has yet said what it is (W-O11). "Next".
10. **`end`.** The camera pulls back to the door view. The flag flies on the rim. The story button [start the watch] (W-O12) has the outline.

## Which press is the next one

"Start"; "Next" on pages; nothing during `flag` until both are chosen, then [this is my flag]; nothing while a point is free; "Next" at `named`; [start the watch].

## Discoveries

None.

## What each choice changes

`flag: { colour, emblem }`. Ready-made: teal and the star. The flag is drawn from then on by `lookout/things.js` wherever section 2 of the direction says.

## Raising the level here

- **Visual.** The ride is the game's first proof of depth: the windscreen's edge and the driver's shoulder soft and near, the road and the dish sharp, the sky behind with stars coming out as the shuttle climbs. Inside, the first sight of the table is a glow that lights the three faces from below, with dust in the lamp cones and the window's dusk behind. Take the door picture as the sample scene of the game (`BUILDER-RULES.md`, section 1).
- **Interactive.** A caught point is answered by the real dish outside turning to it, which the child sees through the window while the pointer is still on the point.
- **Effects.** The ring of the child's colour that closes on a point; the dish's beam; the dot painted on Sweep's screen with its time ticking into place; the flag running up the pole and catching the air from the door.
- **Experience.** The moment to remember is the door opening on the glowing table. The camera's three places are joined by glides, never by cuts.
- **Sound and music.** The shuttle's electric whine and tyres on wet road, the wind as the door opens and its closing down as the door shuts, the arrival music giving way to the room. Each caught point has the dot's ping, lower for Beacon and higher for Postie. The flag has a soft snap of cloth.

## The counts expected

`moveOn` 4, `decisions` 1, `nexts` 6, `firstAction` within 30 seconds of `flag`, `longestWait` 12 seconds (the ride).

## The sample path for `play.mjs`

"Start"; the ride; the card; four pages; rose and the comet, then teal and the star; [this is my flag]; "Show me"; one click on a star; three catches with one miss; "Next"; [start the watch]. A second path, `--careless`, clicks during the ride and the glide, clicks ten stars, and presses the story button the moment it appears.

## Names for `?at=`

`title`, `ride`, `door`, `brief`, `told-1` to `told-3`, `flag`, `flag-chosen`, `window`, `told-4`, `catch`, `caught-1`, `named`, `end`.

## Finished when (each with a picture at both sizes)

1. The title is alive: two pictures a second apart differ in the dish, the points of light and the shuttle.
2. At the door, three faces can be read and the table lights them from below.
3. The six colour plates and six emblem plates are whole, and none is near the yellow of a button in its own colour: the builder lays a yellow button beside them in one picture.
4. A moving point can be told from a star in a single still picture by its short tail.
5. A caught point shows the ring, the dish turned to it and the dot with its time on Sweep's screen.
6. Florence's band is never empty, from the title's first moment.
7. `mouse.mjs` catches three points with the real mouse.

## The three things most likely to go wrong

1. On the cloud machine the picture is drawn once or twice a second, so a crossing point may jump. The points move by the model's clock and a click is tested against where the model says the point is.
2. The flag's colours may read as buttons. Keep the plates yellow with a disc of the colour inside, and the flag itself free of yellow.
3. The briefing card must not open over a moving camera. Wait for the door view to be still.

## Words this level needs

W-O1 to W-O12, as listed in `../../WORDS-NEEDED.md`.
