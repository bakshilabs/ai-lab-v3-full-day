# The engagement round in Eco Town (31 December 2026)

This file records how items ET-1 to ET-12 and the music of `docs/redesign/engagement/BUILD-PLAN.md` (sections 2.1 and 2.19) were carried out, and where the plan did not fit the real code. Nothing here has been released, and no sentence that a child reads was written or changed.

## Where the new code is

- `../levels/land/beats.js` is shared by the six levels and the map. It holds the breath before a test, the bursts, the answers of the scenery and the bright music after a level's best result. It stands in the Land folder because the site's build copies every `.js` file of the level folders, but only named files of `trial/` and `game/`.
- `engage-lib.mjs` in this folder, and `engage.mjs` in this folder, in `../trial/` and in each level's folder, are the proofs. They use the real mouse on a page whose clock is moved by the script. `node engage.mjs` plays the new version, `node engage.mjs calm` plays it with reduced motion, and `ORIG=<folder of an unchanged copy> node engage.mjs` plays the version before the change.

## Where the plan did not fit the code

- **ET-2.** The dimming lowers the level's two lights by 8 per cent. Every test now begins 0.6 seconds later than before.
- **ET-3.** The bed of rain is added to the level's own rain. The rings of the rain drops are drawn larger when the camera is far away. The groan of the bank adds half a second before the first piece of earth falls. The last shake of the town's own storm may be left out, because the shared shake plays at most once in two seconds.
- **ET-4.** The falling stone has its own few lines of code and does not use `land()`, because the board draws every stone again each time a stone is added. The scale begins lower than usual, because a path can have eleven stones. The family starts to walk 0.8 seconds later, after the bead of light has reached its gate.
- **ET-5.** A figure's arms cannot be moved after it is made. For 1.2 seconds a second figure with both arms up stands in the place of each member of the family who is standing inside. In a room that has its walls in one click, the knock or the clack sounds once for each layer and not once for each wall.
- **ET-6.** The pointer rubs only the nearest wall that still waits, because the line of sight can cross two walls at once. The yellow mark of the waiting wall stays in front of the filled cells until the wall is full.
- **ET-7.** In the gardens the water now waits up to four seconds after the click on the barrel, as the plan asks. A child who does nothing therefore waits four seconds longer than before. One bed is one picking in this level, so a sweep picks each bed it crosses, and the harvest is counted as before. The big farm has no water and no fruit to pick by hand, so nothing was added there.
- **ET-8.** Before this round, letting the bell rope go early rang the bell all the same, because the page took the release for a click. Now the rope springs back and the bell waits, as the plan asks. A plain click pulls the rope down by itself in 0.4 seconds and then rings the bell.
- **ET-9.** The rise takes four steps of 0.3 seconds, and the last tenth of a second is stillness. The blocks of the ring of dust are 1.6 times the usual size, because the camera is far away.
- **ET-10.** Florence's band is empty and there is no button until the town is lit, because her sentence says that every window is lit. Only the closing picture after the sixth level begins dark. "See the finished town" on the map still opens with the lights on. Getting around and Power have only small lamps, so their change is small.
- **ET-11.** The scenery answers through one listener, which gives way to everything that can be pressed and to the toys that each level already had. The pines of Power keep their own answer, in which the cap of snow jumps. The four trees in the square of Food had a toy answer of their own, and it was replaced by the shared one. Near water, trees, hedges, reeds and flags answer. Far-off trees that are drawn as loose blocks in Food do not.
- **Music.** The bright mood is sent after the first town of a level if the chosen plan is good on every check, and not after "Try another plan". The map itself has no music, as before, so the stage set there is heard from the next level on. There is also no music in the ending, so stage 3 and the dip before the postcard are set but cannot be heard at present.

## Engagement round: what is pictured, and what a person must judge

The pictures are in `pictures/engage/` in this folder, in `../trial/` and in each level's folder, and their names begin with the item. One sheet of them is `pictures/engage/sheet.jpg`.

A person must still judge these things, because the cloud machine has no loudspeaker and draws very slowly.

- How every sound and every change of the music sounds, and whether the layers of the walking bus stay in time with the piece.
- How heavy the bell rope feels near the end, and whether a child understands that it must be pulled to the end.
- Whether a child discovers that a wall can be rubbed, that the beds can be rubbed and swept, and that the windows light under the pointer. No sentence tells the child, and the plan asks for none.
- Whether the four seconds of waiting after the barrel, and the six seconds in the dark town, feel too long for a child who does nothing.
- Whether the falling stone in Getting around can be seen at all. The camera looks down from high above, and in the pictures a stone that falls 0.3 units hardly moves.
- The sway of the trees and the smoothness of all movement.

## What was run at the end

Each level's `engage.mjs` and the game's passed, in normal motion and with reduced motion. The results, the town's sentence and the record of each level were the same before and after the change. Each level's own `play.mjs` passed at 1280 by 720 without a repair, and so did `check.mjs join 1280 720` on the whole game. That check jumps from the opening of each level to its end, so the levels' own scripts are the proof of what lies between. The routes "again", "careless" and "sandbox" of `check.mjs` were not run.

## Review repairs (1 and 2 January 2027)

These repairs were asked for by the independent review in `docs/redesign/engagement/review/REVIEW-A.md`.

- Every "Tap" sentence in Land, Getting around, Homes, Food and Power is now the writer's "Click" sentence from `WORDS-TAP-TO-CLICK.md`, and the copies in each level's `CUT` list were changed in the same way. Pictures: `ET-3-home-b.jpg`, `ET-6-rub-2.jpg`, `ET-7-pick-20.jpg` and `ET-8-battery-b.jpg`.
- Food shows the writer's new sentence (W-R-ET-1) as soon as the rain barrel has been clicked. Picture: `ET-7-water-20.jpg`.
- The bead that runs along a new path is dark teal, `#0f8f86`. Picture: `ET-4-joined-b.jpg`.
- The rings of rain on the river are pale blue-white. Picture: `ET-3-storm-c.jpg`.
- The patches of light that the evening windows throw on the ground are cream in place of pale yellow. Picture: `ET-10-hand-3-d.jpg`.
- In the dark town the first place, Land, lights by itself after one second if the child has lit nothing. The rest of the town still waits until six seconds have passed. Pictures: `ET-10-alone-land-a.jpg` to `ET-10-alone-land-d.jpg`.
- Left as they are, because the review gives no exact change or only asks a question: the yellow mark behind the insulation in Homes, the white blocks that cross a place's name for a second while it rises, the small change of Getting around and Power at dusk, and the yellow panel behind the bell rope in School.
- The small pictures on the three cards are black in `recap.jpg` of Getting around. The script holds the page's clock there. In the level's own play pictures the cards are right.
- `engage-lib.mjs` reads `ENGAGE_PORT`, so that two runs can take place at the same time.
