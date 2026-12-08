# Proposed new words for the welcome film scenes (draft, not applied)

The scenes live in `SCENES` in `games/ecotown/game/js/series.js`. Each `say` line has a recorded voice, so nothing below can be used until the lines are recorded again. The scene count stays at nine. The ids stay the same (drone, robots, roads, film, power), but the order of the scenes follows the six games: Eco Town, City Streets, Sky Routes, Robot Farm, Wildlife Detective, Power City. That means the scene with id `roads` moves up to come before `drone`. The icon and view of each scene would stay with its id.

These lines were drafted by a Sonnet 5.5 agent on 8 December 2026, under the owner's writing rule of that day. They are a proposal and are not in the game.

## Scenes that need a change in order or wording

| Place | Before | After |
|---|---|---|
| Scene 3, id `town` | Title: Part 1: Eco Town. Say: First, build your own town. Florence makes plans. You check them with evidence before you trust them. | Title: Part 1: Eco Town. Say: First, plan your own town. Florence suggests plans, you test them in the town, and then you choose the best one. |
| Scene 4, id `roads` (was scene 6) | Title: Part 4: Self-driving cars. Say: Then work on self-driving cars. Give them sensors, teach them, set their rules, test them, plan a fleet and redesign the street. | Title: Part 2: City Streets. Say: Next, help a busy street get moving. Plan a bus route, lay out a street and test a self-driving shuttle. |
| Scene 5, id `drone` (was scene 4) | Title: Part 2: Drones at work. Say: Next, put drones to work. Check them, fly them, deliver, map a farm, inspect a turbine, and search for someone lost. | Title: Part 3: Sky Routes. Say: Then plan the sky over a busy town. Earn a pilot licence, choose landing pads and fly thirty drones. |
| Scene 6, id `robots` (was scene 5) | Title: Part 3: Robots at work. Say: Then put robots to work. Choose their sensors, program an arm, write safety rules, teach them, and design a rescue robot. | Title: Part 4: Robot Farm. Say: Then train robots on a farm. Teach them with examples, and put them right when autumn comes. |
| Scene 7, id `film` | Title: Part 5: Town film studio. Say: Then make a film of the town. Plan the shots, direct Florence, edit, add captions, and check what is real. | Title: Part 5: Wildlife Detective. Say: Then find out why the river has gone quiet. Look at what the camera, the tracker and the buoys say, and check it with your own evidence. |
| Scene 8, id `power` | Title: Part 6: Power control room. Say: Last, run the power control room. Keep the lights on, plan for the weather, and get through a storm night. | Title: Part 6: Power City. Say: Last, keep a future city lit. Plan with a forecast, and then get through a storm night. |

## Scene that needs a different change

| Place | Before | After |
|---|---|---|
| Scene 2, id `florence` | This is Florence, your AI helper. She is clever and works fast, but she is not always right. | This is Florence, your AI helper. She is clever, she works fast, and she suggests plans for you to test. |

The owner's rule of 30 November 2026 says Florence is never described as wrong or unsure, so the second sentence in the old line no longer fits any of the six games.

## Scenes that can stay as they are

- Scene 1, `hello`: "Welcome to the AI Lab. Today you will plan a town, then work with the machines of its future." Still true.
- Scene 9, `page`: "At the end you can take home a page that shows what you made. Ready? Now let us see how to get around." Still true.

## Notes for whoever applies this

- The title of each part scene also has to match its card on the start page (`PARTS` in `series.js`).
- The scene with id `roads` would sit in the list before `drone`, so the array order changes as well as the words.
- Scene lengths are about the same as the old lines, so the recorded timing of each scene should stay close.
