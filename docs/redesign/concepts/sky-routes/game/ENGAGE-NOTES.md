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

- The ring of dust or drops lies a little ahead of the drone. The ground straight below it is under the lower edge of the picture, so a ring there would never be seen. It stays clear of the words "Come lower".
- Nothing opens over people or over a roof. A tree drops its leaves once in each flight, with the quiet sound of leaves from the shared pieces.
- This is built in Pilot Licence only, because the plan names only that level.
- Pictured: dust on the ground, drops on the lake, and the leaves of a tree.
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
- While the mouse button is held, seeds fall every 0.3 seconds. They are the middle size of the leaves in the colour of the child's fleet, and they shine a little, because small unlit leaves could not be seen against the night.
- Pictured: steering with seeds, and doing nothing after the click.
- A person must still judge: whether 15 seconds is a good length, and how it feels to steer.

## SR-5. The end of Thirty in the Sky

- The town has three landing pads and thirty craft. "The thirty pads" was therefore taken as the thirty places where the craft land. Each place gets a slim lamp in the colour of the child's fleet. The lamps rise one group after another from the Depot outwards, each group with its note, and then sink to small lamps that stay lit.
- The camera of this picture is low, and the glass towers stand in front of the Depot. The lamps are therefore sized by their distance, and the large burst of sparks opens above the Depot, high enough to be seen over the towers.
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
