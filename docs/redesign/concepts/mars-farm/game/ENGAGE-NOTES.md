# Mars Farm: the engagement round

This file says what was built from `docs/redesign/engagement/BUILD-PLAN.md`, sections 2.16 and 2.19, how it was checked and what nobody has proved yet. Points for a design agent are in `QUESTIONS.md`, from number 4 on.

## What was built

- **MF-1, the dials.** While a dial is turned, the width of the stream, the lamp, the warm air over the heater and the drops of feed follow the handle between two settings, and one held tone rises and falls with it (`levels/1-greenhouse-tuner/level.js` and `scene.js`). The setting that is kept is the whole step, as before.
- **MF-2, the growing.** At each sol the four plants take their step one after another. Each step goes 6 per cent too far and settles. A plant that is healthy at that sol plays the next note of one scale. A healthy rack ends on a medium chord, and a sick rack stops short. The growing takes as long as before, and "Pause" holds it.
- **MF-3, the giant tomato.** A breath of 0.6 seconds comes before the tomato falls open, and then drops of water fly over the front edge of the trolley (`levels/2-biggest-tomato-challenge/level.js`).
- **MF-4, the plants.** A plant under the pointer sways from its foot, with the rustle of the shared piece in place of the old tick. A second click within four seconds moves it further and frees a few leaves. Only that plant moves (`dome/alive.js` and `dome/plants.js`).
- **MF-5, the beads.** A bead slides down its rod, lands with the shared landing and bounces once by 15 per cent of its height. Each bead of a rod plays one step higher than the last (`levels/4-reward-remix/level.js`).
- **MF-6, the wall of dust.** The plates and the packets tremble by one pixel for a second before the wall comes. A little dust then strikes the window every 0.4 seconds, eight times. The lamps sway by 4 degrees, but they hang above the picture and cannot be seen. This adds one second (`levels/6-storm-season/level.js`).
- **MF-7, the Studio.** A pot lands with a ring of soil of radius 0.4, and its plant grows out of it in 0.3 seconds, a little too far, and settles. A decoration only lands. The plant's own note is unchanged (`levels/7-greenhouse-studio/level.js`).
- **MF-8, less movement.** The new work goes through the shared pieces. The overshoot of a growing plant, the bounce of a bead, the sprouting, the trembling and the sway of the lamps are this game's own movements, and they ask the shared pieces whether less movement is wanted.
- **Music.** `dome/tune.js` holds what every part says to the music. The game's page sets how full the music is: far away behind the title until "Start", then quiet, fuller after two finished levels and fullest after four, in the Studio and in the closing. Every run that the child starts begins with a dip of 0.4 seconds. The best result of a part makes the music bright for 6 seconds. The growing plays over the piece at 40 per cent. The storm asks for the mood "far". The reward begins with a dip of 0.5 seconds, and the game's own two-note chime before the reward is gone, so that only the reward's own sound plays.

The play scripts now use the ports 7570 to 7579, because those were given to this round. `--port` chooses another.

## How to see it

`NODE_PATH=$(npm root -g) node engage.mjs` plays every item and writes `pictures/engage/sheet.jpg`. `--calm` asks for less movement, `--old <folder>` plays an unchanged copy, and `--only MF-5` plays one item.

## The checks and their results

Everything was run on 1 January 2027 at 1280 by 720, in a browser without a graphics card and on a very busy machine.

- **`engage.mjs`, ordinary movement:** MF-1 to MF-7 and the music passed with no faults and no page errors.
- **`engage.mjs --calm`, less movement:** no faults and no page errors, and the records are the same.
- **The records.** For MF-1, MF-2 (a healthy and a sick rack), MF-3, MF-5, MF-6 and MF-7 the saved record is identical to that of an unchanged copy of the game, by hand and by plain click. Doing nothing leaves the record unchanged, which was tried for MF-1 and MF-5.
- **The growing** took 7.9 seconds in the new game and in the unchanged copy.
- **`dome/model-check.mjs`** passed all 71 points, and **`dome/discoveries-check.mjs`** passed.
- **The play script of every part, 0 to 8:** no faults. The Harvest Trial first gave one fault, because the script stepped in two sols late on the busy machine. The same fault stands in an older log, and a second run had no faults. The closing notes two missing files of the shared map of Mars, which are not this game's.
- **The mouse scripts of parts 1 to 8:** no faults. The Studio's script first stopped at once, because it still looked for the card that the shared invitation replaced on 27 December 2026. The script was brought up to date, the game was not changed for it, and the next run had no faults. In the Reward Remix 12 of 13 toys moved. The one that stood still, `frame-5`, stood still in the older logs too.
- **The mouse script of the opening:** one fault is left. This script was also out of date, because the shared briefing card now comes after the ride, and it was brought up to date. It now plays to the end, and then it says that Florence's box was empty once: at the title, before "Start". The unchanged copy gives the same fault at the same place, so this round did not cause it, and it was left alone.
- **The whole game** was played from the opening to the map of Mars with no faults, in two runs. A restart of the machine ended the first run after the opening and the Greenhouse Tuner, and the second run carried its saved record on through the other parts.

## What nobody has proved

- No person has heard the sounds or the music. Only the order, the pitch and the time of the sounds were checked.
- No person has judged whether the movement is smooth.
- The game was not played at 1366 by 768 after this round.
- The whole game was not played in one unbroken run.
- The lamps' sway in the Storm Season was not seen, because the lamps hang above the picture.

## Review repairs

These repairs were made on 2 January 2027 from `docs/redesign/engagement/review/REVIEW-D.md`. Each has a new picture in `pictures/engage/` or a new check in `engage.mjs`.

- **The sentence before the storm (MF-6).** Florence's sentence about Dibber and the cards is said as soon as the run begins, so it already stands in the band while the picture trembles. No word was changed.
- **The lamps of Storm Season.** Their sway is taken out, because nobody can see it. In the same place a comment of the engagement round had switched off the six lamps by mistake, so the whole scene had been darker than in the released game. The lamps shine again as they did there.
- **The dust at the window (MF-6)** is larger and paler, so that it can be seen against the wall of dust.
- **One note for each sol (MF-2).** The growing now plays ten notes, one for each sol in which the rack is healthy, and no longer one for each plant.
- **The plant in the Studio (MF-7)** begins to grow in the moment in which its pot lands, together with the ring of soil.
- **Left as they were:** the drops of the tomato, the sway of the notice board and the steps of the dials. The review gives no exact change for them, or says that they may stay.
- **Checks.** All parts of `engage.mjs` passed afterwards at 1280 by 720, in the normal mode and with less movement, with no faults and no page errors. Sound and smooth movement cannot be judged from pictures.
