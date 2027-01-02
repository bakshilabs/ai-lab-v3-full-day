# The engagement round of Operation Surprise

This is what was built from `docs/redesign/engagement/BUILD-PLAN.md`, sections 2.9 and 2.19, on 1 January 2027. The shared pieces come from `docs/redesign/concepts/engage/` and were not changed. The only new sentence is W-OS-1, copied from `docs/redesign/engagement/WORDS-WRITTEN.md`.

`engage.mjs` beside this file shows every item and uses `engage-kit.mjs`. The script holds the page's clock and moves it on by hand, so that each run is the same. `--only OS-3` runs one item, `--old <folder>` serves an unchanged copy of the game for the record from before, `--calm` asks for less movement, and `--sheet` makes the contact sheet again. The contact sheet is `pictures/engage/sheet.jpg`.

## OS-1. The child holds the hush and lets it go

- It is in Surprise Countdown, in the ending in which the family is hidden. When the dark begins, the whole picture is the next press, with the turning outline round it, and Florence says W-OS-1.
- While the child holds the button the family stays down. A paper hat rises over the edge of the table, and after about a second and a half it wobbles and squeaks once. The lamp comes on by itself after 3 seconds. The family rises when the child lets go after that, or when 4 seconds are over.
- If the child lets go before the lamp, a hush is heard, and the shout comes when it always came, 2.1 seconds after the dark. A plain click and doing nothing also give that time.

## OS-2. The room explodes with joy

- When the family rises, the lanterns come on one after another from the middle outwards in 0.6 seconds, the popper sounds twice, and two large bursts of confetti in the party's colour go up, one in front of Dad's dark doorway and one between Leo and the cake.
- The confetti is left out of the round picture of Dad, because it fell across his face there.
- The still picture that the level keeps of the shout is taken 0.35 seconds later than before, so that the lanterns are lit in it. The waits after it are shorter by the same time.

## OS-3. A lost flower is seen to go, and a near miss is felt

- In Cake Smuggler one sugar flower leaves the box in an arc, bounces once and lies on the ground, and Juno reaches for it. `loseFlower()` counts as before, and the new movement is called after the count.
- The first time in a way that the child passes a danger safely, a small burst lands at Juno's heel and her shoulders drop once. These dangers are Blink, each sprinkler, Munch, each crossing stone and each glass door.

## OS-4. The marbles meet and fuse

- In Nook's Clue Chain two marbles that meet circle each other twice in 0.5 seconds. A clink and a burst of sparks follow, and the joined marble rolls on. The marbles land in Nook's pan in the same order as before, for every mixture of open tubes.

## OS-5. Sensor Vision sweeps through the house

- `house/vision.js` does this for the whole game. The machines in the picture wake one after another from the eye button outwards, each with its ring, its shape and its thread. Switching off runs the same way back. The first use in a visit takes 0.9 seconds and every later use 0.4 seconds.
- On the picture of the whole house in Cake Smuggler, where the machines are shown by the level's own rings, every machine inside the picture takes part.

## OS-6. The thread is plucked

- In Secret Spill! the thread bends towards the pointer by up to 6 pixels, plays one note for each tenth of its length, and springs back. When a knot is clicked, a bead of light runs along the thread before the view glides.

## The music

- `house/tune.js` holds the calls that the levels share. `game.js` says how full the music is: stage 0 in the opening until the first press, then stage 1, stage 2 once two levels after the opening are finished, and stage 3 once four are finished and in the ending. The reveal of the postcard begins with a dip.
- Every test that the child starts begins with a held breath of 0.4 seconds, and the bright mood of 6 seconds follows only a level's best result.
- In Cake Smuggler the music is thin while Juno stands still, has a pulse while she walks, and sinks to 15 per cent while Blink's camera points close to her.
- In Surprise Countdown the music is silent in the dark and comes back at its fullest at the shout.
- The last of two closing tunes at the farewell was replaced by a large chord, because the rules for builders allow one such tune within ten seconds.

## With less movement asked for

The thread does not bend, the lost flower lies on the ground at once, Juno's shoulders do not move, the marbles fuse without circling, and Sensor Vision fades instead of sweeping. The results and the records are the same.

## What was checked

All of this ran in the cloud copy on ports 7500 to 7508, on a machine without a graphics card that was shared with other builders.

| Check | Result |
|---|---|
| OS-1, five ways: nothing, hold to the lamp, hold to the end, let go early, a plain click | Passed, in normal and in reduced movement. The shout comes after 2.1 seconds for nothing, early and click, after about 4 seconds for the lamp, and by itself after 4.6 seconds for the whole hold. The ending and the record are the same in all of them and in the unchanged copy. |
| OS-2 | In every picture the faces, Dad's round picture and the word are free of confetti. |
| OS-3, garden, held and clicked; tubes; kitchen | Passed. The flowers and the choices are the same as in the unchanged copy, also for the whole garden from the same moment. |
| OS-4 | Passed. The result is the same, and the landing order is the same for all 14 mixtures in which two marbles can meet. |
| OS-5 | Passed. All 33 machines answer, one after another, within 0.9 seconds the first time and 0.4 seconds later. In reduced movement they answer together. |
| OS-6 | Passed. The thread bends by 6 pixels at most and not at all in reduced movement, and comes to rest. |
| Music | The stage is right on the house map after every level and in the opening before and after the first press. |

The levels' own play scripts at 1280 by 720:

| Level | Result |
|---|---|
| 0, the opening | Played to its end and a second time. One fault is counted: the camera's turn in the ride is measured at 75 degrees a second and may be 40. It is measured between two pictures that are a second or more apart on this machine, and the ride was not changed. |
| 1, Cake Smuggler | Passed. |
| 2, Guest Pass Dash | Passed. |
| 3, Nook's Clue Chain | Played to its end with the right results. One fault is counted: the script's limits for the longest wait and the first press, which this machine cannot meet, and a count of two presses where the script presses one. |
| 4, Secret Spill! | The same: the right results, and only the two time limits missed. |
| 5, Surprise Countdown | Passed at normal speed, and with `--idle` and `--twelve`. At double speed it failed once, because the house's question to Mr Okoro was over before the slow mouse arrived. |
| 6, the closing | Played to "Finish". The script then stops, because "Finish" opens the page again while the script is still reading it. |
| 7, the party studio | Passed with no problems. |

To run on other ports and on a slow machine, `--port` was added to the scripts of levels 0, 3, 4, 5 and 6, and away from the Mac their waits are longer. Nothing that they expect was changed.

**The joined game at 1280 by 720, at double speed.** It was played in four runs, because one command may run for two hours at most here and each level took between 15 and 45 minutes. The device's record was carried from run to run. The first run played the opening and levels 1, 2 and 3 and was cut off at the start of level 4. The second played level 4. The third played level 5, the party and the closing as far as the clues, and was cut off there. The last played the ending again from a kept Surprise Countdown: the party, the debrief, the three questions, the clues, the postcard with its stamp, the farewell, the world map, and the game opened again with its choices. No run found a problem apart from the two cuts. The pictures are in `pictures/engage-whole/`.

## What is unproved

- Nobody has heard any of it: the notes, the squeak, the hush, the poppers, and the music's changes. The checks show only that each one is asked for at the right moment.
- Nobody has judged how the movements feel, or whether they are smooth on a classroom computer. The pictures were taken with the clock held.
- The bursts in Nook's Clue Chain are drawn by the browser's own animations. The proof script makes them follow the held clock so that they can be pictured.
- The game was not played on the built site, and not at 1366 by 768.
- A change to the start of Sensor Vision's wave, so that the nearest machine answers sooner, was made after most of the levels' plays. OS-5 was run again after it in normal movement, and so were the joined levels 4 and 5 and the ending.

## Review repairs

These repairs follow `docs/redesign/engagement/review/REVIEW-C.md`. Each was looked at in a new picture with the glow on.

- **The sugar flower no longer crosses Juno's face.** It leaves from the top corner of the box that is furthest from her head, and its arc stays below her chin, in the garden and in the kitchen (`levels/1-cake-smuggler/feel.js`).
- **A lamp can be seen in the Sun Room.** A small lamp hangs above the table. It is dark before the surprise and lights with the room, so that Florence's sentence W-OS-1 stays true. It is clear of the faces and of "SURPRISE!" (`levels/5-surprise-countdown/level.js`).
- **The light rises to its full strength,** and the confetti is in the colours of the party and not in yellow.

Left as they are, because the review gives no exact change: the large party hat, the lanterns outside the picture, the bend of the thread, the flower's place in the tubes and the pod, and the white words on the cream wall. No music was added.

`engage.mjs` was run whole again after the repairs, in normal movement and with less movement. There were no page errors. With less movement the two music checks after levels 4 and 5 failed at first, because the script clicked a gift tag and opened a level. The script now clicks an empty part of the garden, and the music part passes in both ways.
