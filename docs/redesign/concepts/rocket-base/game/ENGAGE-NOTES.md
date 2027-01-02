# The engagement round in Rocket Base

This is what was built from section 2.12 and section 2.19 of `docs/redesign/engagement/BUILD-PLAN.md`. Only files in this folder were changed. The shared pieces in `../../engage/` were used as they are. The one new sentence is W-RB-1, and it is used word for word. Points where the plan did not fit are in `QUESTIONS.md` beside this file.

## What was built

1. **RB-1, the plunger is held** (`levels/0-opening/level.js`). The child presses the plunger and holds it for one second. It sinks, the foam rocket trembles on its stand, and the launch follows with a ring of dust on the grass. A plain click does the same in 0.6 seconds. Letting go early launches nothing, and the press can be finished later.
2. **RB-2, the launch key** (`levels/5-t-minus-60/level.js`, `level.css`). At five a key appears on the desk and Wen asks the child to hold it. Holding it or clicking it keeps it down, and a low tone rises with the count. If nobody holds it at three, Wen's drawn hand does. The count never waits for it and nothing about it is recorded.
3. **RB-3, the light and then the sound** (`levels/5-t-minus-60/level.js`, `scene.js`). In the lawn view the flame and its light on the crowd grow for one second in silence. Then the roar arrives with one jolt, the gulls lift and the backs of the coats swing out.
4. **RB-4, the shake grows in three steps** (`levels/2-shake-test/level.js`, `scene.js`). The rings for looking are away while the table runs. At the strongest setting there are jolts of one, two and three pixels. After the last beat one washer spins on the floor and settles, and then the rings come back. What holds and what comes loose is decided as before.
5. **RB-5, full power is felt** (`levels/1-engine-fire/level.js`, `scene.js`). In the first burn a tone rises with the lever, the mugs on a new small shelf move at each step, and one jolt of two pixels plays when the engine lights at full power. Nothing of it plays in the later burns or while a warning is on.
6. **RB-6, each ring is a note** (`levels/3-navigation-malfunction/level.js`). Each ring that the rocket passes through plays the next note of one scale and sends sparks up inside the window's edges. A flight through every ring ends with a chord. A missed ring keeps its old lower sound.
7. **RB-7, less movement** (`levels/4-abort-drill/scene.js`, `levels/5-t-minus-60/scene.js`). The camera does not shake when less movement is asked for.
8. **The music** (`game.js` and the levels). It is at its first strength for the first two levels, at its second for the next two, and at its third from the fifth level to the end. It dips for the held breath before every test, falls to 20 per cent while the shake table or the pretend lift-off runs, and brightens for six seconds after a best result. In T-Minus 60 only a pulse plays in the last ten seconds, and the music comes back at its fullest when Kestrel has cleared the tower.

The running clocks with "Pause", the live drill and the hatch warning were not changed.

## How to prove it

`engage.mjs` beside this file plays each item with a real mouse; its first lines say how. `engage-kit.mjs` is its helper. The pictures go to `pictures/engage/`, with one contact sheet, `sheet.jpg`.

## Checks and results

All of these ran on 1 January 2027 at 1280 by 720, in the cloud copy.

- **The items, by hand, by plain click and by doing nothing.** `engage.mjs` found no fault and no page error in RB-1 to RB-6 and in the music of the levels.
- **Less movement.** RB-1 to RB-6 ran again with less movement asked for and no fault was found. The set-up-thing part of RB-1 was not repeated in that mode.
- **The same record.** In every part the record was equal to the one from an unchanged copy of this folder, for every way of playing. Wen's hand and the key leave nothing in the record.
- **Each level's own play script** passed with no errors: the opening, Engine Fire, Shake Test, Navigation Malfunction, Abort Drill, T-Minus 60 (with its `--short` waits), the closing and the playground.
- **The joined game** was played whole in three runs, one after another, each going on from the saved state of the run before: levels 0 and 1, levels 2 and 3, and levels 4 to 6 with the ending. There were no problems and no page errors. The first run was cut off by a two-hour limit while it was in level 2, and level 2 was then played again from its beginning.
- **Found and repaired on the way.** The key stayed yellow under Wen's hand when the pointer was still on it. It now turns grey.

The plunger, the key and the shake make each of those moments up to two seconds longer. In the opening's own script the smallest height of the model in flight could not be measured, because the machine was too slow to catch it in the air.

## Left for later by the plan

The flight home that the child flies, the chase camera and the ridden escape were not built.

## Not proved

Nobody has heard the sounds or the music, and nobody has seen the movement at full speed: this machine has no graphics card. The pictures were taken with the page's own clock moved on by hand.

## Review repairs

These repairs follow `docs/redesign/engagement/review/REVIEW-C.md`. Each was looked at in a new picture with the glow on.

- **Kestrel can be seen at the lift-off.** From the lawn and the beach the glow is 0.06 and not 0.32, and the pad's four floodlights stand at a twenty-fifth of their strength. The floodlights were what burnt the white paint and the tall building to plain white. Both go back when the view is the room again (`levels/5-t-minus-60/scene.js`, `floodK`).
- **Florence's band is emptied at five,** when the key appears, and "Kestrel is climbing" waits until the roar begins.
- **Wen stands out from behind the wind board for the last ten seconds.** The board fades away, her bubble points up at her and her hand comes from her side. The word "Weather" is hidden for those seconds, because her hand would lie over it. All of it is put back afterwards (`wenOut` in `levels/5-t-minus-60/level.js`).
- **The magnets are grey while the table shakes** in Shake Test, because they cannot be pressed then.
- **The opening picture shows the whole plunger,** because the camera's picture is moved up a little (`levels/0-opening/lawn.js`).

Wen's face is a little dull in her new place, because she stands outside the light of the room's lamps. It can be read. A lamp for her would be a design decision.

`engage.mjs` was run whole again after the repairs, in normal movement and with less movement, with 0 faults and 0 page errors. After the last whole run in normal movement the word "Weather" was hidden and the hand moved onto the key; those two were checked with `--only RB-2 --half` and in the whole run with less movement.
