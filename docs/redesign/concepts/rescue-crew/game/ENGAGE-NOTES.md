# The engagement round in Rescue Crew

This carries out section 2.11 of `docs/redesign/engagement/BUILD-PLAN.md` and the music rules of section 2.19. The places where the plan did not fit are in `QUESTIONS.md` beside this file. No shared file was changed. One new sentence was added, which is the writer's own W-RC-1.

## What was built

- **RC-1, the lights of the valley** (`levels/5-crisis-command/level.js` and `scene.js`). When the camera reaches the watch tower, the music falls silent and the light dims for 0.8 seconds. Then one great yellow switch on a desk is the next press, and Florence says the writer's sentence. If the child does not press it, it is thrown by itself after 6 seconds. The camera flies out over the valley in one second. The road lamps and then the twelve places light in one wave, each with its note, ending in a large chord as the music returns full. A place that stays dark is a quiet gap. The lit windows and the light in front of them are 40 per cent larger and warmer. No ring shows during the wave or for 3 seconds after it.
- **RC-2, the meeting at Heron Hut** (`levels/2-search-drone/level.js`). The camera stands at the height of a child. Time runs at half speed for 0.8 seconds as Maple leaps, and the laugh and the tune wait until the children have reached her. The address `?family=above` shows the old view.
- **RC-3, going lower** (the same file). While Scout goes down, a ring of snow runs outwards along the ground every 0.4 seconds, wider each time, and the trees near the point sway by 5 degrees. The last part of the way down is clear and still.
- **RC-4, the plough** (`levels/0-the-big-snow/level.js` and `valley/machines.js`). Snow leaves the blade every 0.3 seconds. While the mouse is held, the blade goes down by 0.1 with a clunk and the bursts are larger.
- **RC-5, the links** (`levels/4-override-room/level.js`). A link that is rightly named trembles with a creak, its chain breaks with a few sparks, and its card swings. A sound link bows its chain and pulls it straight with a chord.
- **RC-6, the vehicles** (`levels/5-crisis-command/`). A stamped slip opens a small window at the top of the picture. The garage door rolls up in 0.4 seconds, its light falls on the snow, and the vehicle drives past in one second. Slips that are stamped quickly follow one another 0.5 seconds apart.
- **RC-7, the trees** (`valley/alive.js`, `valley/valley.js` and `game/game.js`). A clicked tree drops its snow and stays green until the map is shown again. Every fifth tree sends up one bird, once. This holds wherever the shared valley's toys can be clicked.
- **RC-8, the crew photograph** (`levels/7-command-centre/`). The white flash is gone. The light of the place rises and falls for 0.2 seconds, and the photograph comes up out of its own paper in 1.2 seconds.
- **RC-9.** Every burst, wave, chord, breath and slow moment comes from `concepts/engage/`, used unchanged.
- **The music** (`valley/tune.js`, `valley/valley-sound.js`, `game/game.js` and the levels). The music is far away until the child's first press in the opening, low for the first level, full from two finished levels, and bright from four and in the ending. It dips for a moment before each result and before the reward, and it is bright when a level's check is a tick. The night of the big snow plays in the mood "far". The sound of snow lies under the valley, the tower, the yard and the wood. In Crisis Command and in Lanterns on the Hill a large chord stands where the recorded tune stood.
- **Helpers for the proofs.** `window.rescue` and `window.game` have a few more things that a script may read. None of them writes anything, except `sendThree()` in Crisis Command, which only the proof calls.

## The checks

The proof script is `engage.mjs`, with `engage-kit.mjs`. It uses a real mouse at 1280 by 720, and the page's clock is moved on by hand.

- **Every part, in normal movement:** every check passes, with no page errors.
- **Every part, with less movement asked for (`--calm`):** 0 faults and no page errors.
- **The unchanged copy of the game (`--old`):** the eight records that the script prints are the same in the unchanged game, in the new game and in the new game with less movement. They cover Crisis Command's whole evening and its result, the low look by holding and by the button, the time and the steps at the family's meeting, the decision in the Override Room, a stamped slip with the place of every vehicle, and the station of My Rescue Command Centre.
- **By hand, by a plain click and by doing nothing:** the switch (RC-1) gives the same record when it is clicked and when it throws itself. Holding and "Go lower" (RC-3) give the same place, battery and time; letting go too soon and doing nothing change nothing. The ride (RC-4) lasts 12 seconds whether the mouse is held or not. Naming nothing (RC-5) changes nothing. RC-2, RC-6, RC-7 and RC-8 have one way only.
- **The running clock of Crisis Command:** the level's own clock proof (`play.mjs --clock`) reports no problems. "Pause" holds the clock in the station and in a room, and a quarter passes by itself.
- **The whole joined game at 1280 by 720** (`game/play.mjs --run engage-w1`): played from the title to the world map in 292 minutes on a busy machine, with 311 pictures, no page errors and no missing files. It plays levels 0 to 5 by their own scripts. It found one problem: in the Override Room the broken card came to rest lower than before and lay over the result's stamp. That was repaired, and the level's own play (`--run=engage-r1`) then reported no problems. The whole game was not played again after that repair.
- **My Rescue Command Centre's own play:** 0 problems.
- **After the whole play** two lines were changed: the repair of the broken card, and the great switch, which now leaves the tower after it has been thrown, because a yellow thing that cannot be pressed would mislead. The RC-1 checks were run again after the second change, in normal movement, and passed, and the evening's end was pictured. The level's clock proof and the whole game were not run again after it.

The contact sheet is `pictures/engage/sheet.jpg`. The whole play's sheet is `pictures/engage-w1/sheet.jpg`.

## What is unproved

- Nobody has judged the view of RC-2, which the plan asks an independent design agent to do before it is kept.
- No person has heard the sounds or the music, or seen the movement at full speed. The pictures show steps of a movement only.
- The pictures of RC-8 are not exactly 0.4 seconds apart, because the photograph's fading follows the real time and not the script's clock.
- The music's stage on the map was read by the proof and is right after none to five finished levels. Its dips and its far opening were not checked by a script.
- In RC-1, 11 of the 12 places lit in the evening that was played. An evening with every place dark or every place lit was not pictured.
- Only 1280 by 720 was played.
- Speed on a classroom computer was not measured. While the garage window is open, the scene is drawn twice for each frame for about two seconds.

## Review repairs

These repairs follow `docs/redesign/engagement/review/REVIEW-C.md`. Each was looked at in a new picture with the glow on.

- **Scout's meeting with the family is kept at a child's eye height.** The picture buttons, the battery, the caption and the decision buttons are hidden while the camera is low, the one tree in front of the family is hidden, Maple leaps to 0.3 and not 0.55, and she lands beside Tobi. The tree comes back after the camera has risen. `?family=above` still gives the old view (`levels/2-search-drone/level.js`).
- **A vehicle leaves when the quarter passes,** and not when the slip is stamped, so that the picture agrees with Florence's sentence. Several vehicles leave half a second apart (`levels/5-crisis-command/level.js`).
- **The camera no longer falls through the tower.** The light dips, the camera stands outside the tower, and it glides to the valley.
- **Florence says W-R-RC-1** when the great switch is thrown.
- **Smaller things:** the telescope is a dark brown brass and not yellow, the blown snow in Search Drone is pale blue, and the ring that fills stays round the ring of the place and does not follow the pointer.

Left as they are, because the review gives no exact change: the plough's own snow, the hidden chain, the bird and the gentle wave.

`engage.mjs` was run whole again after the repairs, in normal movement and with less movement, with 0 faults and 0 page errors. The script now presses the quarter before it looks for a vehicle.
