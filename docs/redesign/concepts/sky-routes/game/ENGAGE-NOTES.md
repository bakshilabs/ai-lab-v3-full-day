# The engagement round of Sky Routes

This is what was built from `docs/redesign/engagement/BUILD-PLAN.md`, sections 2.3 and 2.19, on 31 December 2026. The shared pieces come from `docs/redesign/concepts/engage/` and were not changed. No sentence that a child reads or hears was written or changed.

Each item is proved by an `engage.mjs` beside the level's own `play.mjs`. These scripts share `game/engage-kit.mjs`. They hold the page's clock and move it on by hand, so that a flight is the same on every run and three pictures can be exactly 0.15 seconds apart. Run them with `--old <folder>` to serve an unchanged copy of the game, and with `--calm` to ask for less movement. The pictures are in each level's `pictures/engage/`, and one contact sheet of them is `game/pictures/engage/sheet.jpg`.

## SR-1. The drone has weight

- The drone now leans into its flight, and its box swings underneath it. The sums are in `drone-playground/weight.js`, and both Pilot Licence and the Drone Playground use them.
- The speed changes evenly over half a second. A flight still begins at the full speed of 7, so that the route and the length of a flight stay as they were.
- The box does not swing when the device asks for less movement.
- Pictured: two moments in a turn, and the drone rearing up as it brakes.
- A person must still judge: whether the lean and the swing feel right in the hand, because no picture shows it.

## SR-2. The town feels the rotors

- The ring of dust or drops lies a little ahead of the drone. The ground straight below it is under the lower edge of the picture, so a ring there would never be seen. It stays clear of the words "Come lower": the edge nearest to the camera is tested, and the ring is left out when no place passes.
- Nothing opens over people or over a roof. A tree drops its leaves once in each flight, with the quiet sound of leaves from the shared pieces.
- This is built in Pilot Licence only, because the plan names only that level.
- Pictured: drops on the lake, and the leaves of a tree.
- A person must still judge: the rhythm of the rings during a long low flight, and the sound of the leaves.

## SR-3. Two kinds of landing

- A gentle landing lights three circles of small cream lights, one after another, from the outside to the middle. The feet settle by 4 per cent and the medium chord plays.
- A heavy landing has the thud, one bounce of 10 per cent, and a hop of the box. No light comes on. The two bounces of the shared drone were replaced by this one.
- The chime that belongs to Granny's answer stays where it was. On the Depot's roof the same three circles are used.
- Pictured: both landings.
- A person must still judge: the chord, the thud, and the chime that follows the chord after a gentle landing.

## SR-4. The last flight is the child's

- After the click the drone rises for 1.2 seconds and then flies towards the pointer, with the flight of SR-1. The picture's camera stands still, so the pointer shows the place to fly to, and not a turn to the left or right.
- It leaves by itself after 15 seconds, or after 4 seconds in which the pointer has not moved. The button that ends the farewell is there from the first click, as before, so nobody has to wait.
- While the mouse button is held, seeds fall every 0.3 seconds. They are the large size of the leaves in the colour of the child's fleet, and they shine a little, because small unlit leaves could not be seen against the night.
- Pictured: steering with seeds, and doing nothing after the click.
- A person must still judge: whether 15 seconds is a good length, and how it feels to steer.

## SR-5. The end of Thirty in the Sky

- The town has three landing pads and no thirty pads. The review decided what answers the wave: the lit windows and street lamps of the town and the three real pads light in order from the Depot outwards, in twelve steps with their notes. The thirty slim lamps of the first version are gone. The large burst of sparks opens above the Depot, high enough to be seen over the towers.
- The old chime at this moment was removed, because the wave ends in a large chord.
- The next button can be pressed all the time. Its turning outline waits until 3 seconds after the wave.
- A person must still judge: the notes and the chord, and whether the light falling by 12 per cent is felt.

## The music

- `game/game.js` now says how full the music is when a level opens and when it closes, and never while a level is played. The opening is not counted as a finished level. In the opening the music sounds far off until the child's first press inside it.
- Every test, trial and run begins with a short breath. In Landing Pads that is the first pad of a test, in Sky Rules the press that starts the test, and in Thirty in the Sky each part of the day.
- The bright music of 6 seconds plays after the best result only, at the same place in the code as the happiest sound. `district/tune.js` holds this for all the levels. A flight in Pilot Licence counts here as its level's end, because that is where its happiest sound plays.
- While the child flies in Pilot Licence the music is thin. In Make Way the emergency flight has the pulse alone over the piece at a fifth of its loudness, until the drone touches down.
- The end of Thirty in the Sky and the whole ending are at the fullest stage. The postcard begins with a dip of half a second.
- `node game/play.mjs --music` prints every change and the loudness that was measured then.
- A person must still judge: every one of these changes by ear.
- In Make Way the shaker of the fuller music is also silent during the emergency flight, so that the pulse is heard alone.
- At the fullest stage the music is already bright, so the 6 bright seconds after a best result change nothing that can be heard in Thirty in the Sky or in a level that is played again late in the game.

## What was checked

- Pilot Licence was flown twice along the same two routes, in the unchanged copy and in the new one. The report and the record say the same after both: the same close calls, the same places disturbed, the same landings and the same wings.
- The farewell was played in two ways, by steering and by doing nothing. Both end by themselves and write the same record.
- Every `engage.mjs` was also run with less movement asked for. The box then hangs still and the bursts are small.
- The levels' own play scripts for Pilot Licence, Thirty in the Sky and the farewell passed, and so did the flights of the Drone Playground.
- The whole game was played at 1280 by 720 with `node game/play.mjs --no-glow --music`. It had no page errors, no cut words and no covered signs.
- The bounce of a heavy landing and the settling of the feet are too small and short to be seen in the still pictures.

## Review repairs (1 and 2 January 2027)

These repairs were asked for by the independent review in `docs/redesign/engagement/review/REVIEW-A.md`.

- No speck of a ring crosses the words "Come lower". `engage.mjs` in Pilot Licence now counts the blocks that stand on those words at every step of the flight. Testing the nearest edge alone was not enough, because the drone flies on over the ring while it is open. The place of the ring at the end of its 0.6 seconds is therefore tested too, and an open ring is taken away if a climb or a turn would carry it down to the words. So there are no rings when the drone is higher than about 6 units, and the pictures named `SR-2-ground` now show none. Pictures: `SR-2-tree-b.jpg`, `SR-2-tree-c.jpg` and `SR-2-lake-c.jpg`.
- The next button in the farewell can be pressed during the flight but has no turning outline until the drone has flown away. Pictures: `SR-4-a.jpg` to `SR-4-c.jpg`.
- From the click on the drone until it flies away, Florence says the writer's sentence W-R-SR-1. The band is then empty until her farewell.
- The falling seeds are one size larger. The drone's way was not changed, because the review does not say how near it should come.
- The orange poles in Thirty in the Sky are gone. The windows, the street lamps and the three pads light from the Depot outwards. `district/bake.js` has one new value for this, and it changes nothing anywhere else. Pictures: `SR-5-a.jpg` to `SR-5-d.jpg`.
- The large burst of sparks above the Depot was not changed.
- Second look (2 January 2027, `SECOND-LOOK-AB.md`), the dust over land: a flight over grass at 4 units does open rings of dust. They are small, and the parcel hides part of each ring. Nothing was changed. Pictures: `SR-2-dust1-c.jpg` and `SR-2-dust2-b.jpg` in Pilot Licence, made by `engage.mjs --only dust`.
- Second look, the windows: one line in `district/bake.js` rounds the number that decides whether a window is lit, so that every point of a window agrees. The black specks are gone (`SR-5-d.jpg`, `SR-4-steer-18.jpg`). Some windows and roof lights that were dark are now lit, and the other way round: in the farewell the lowest window of the building at the left is now dark. A dashed line one pixel high is left along the lower edge of one large window and of that dark window. Nothing else in the pictures changed. A person should look at the windows on a computer with a graphics card.
