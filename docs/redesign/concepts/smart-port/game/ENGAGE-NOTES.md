# The engagement round of Smart Port

This is what was built from `docs/redesign/engagement/BUILD-PLAN.md`, sections 2.10 and 2.19, on 1 January 2027. The shared pieces come from `docs/redesign/concepts/engage/` and were not changed. No sentence that a child reads or hears was written or changed. Nothing from section 4 of the plan was built.

Every item is proved by `engage.mjs` beside this file, which uses `engage-kit.mjs`. The script holds the page's clock and moves it on by hand, so that pictures can be exactly 0.15 seconds apart on a slow machine. `--only SP-3` runs one item, `--old <folder>` plays an unchanged copy of the game, `--calm` asks for less movement, and `--sheet` only makes the contact sheet. The contact sheet is `pictures/engage/sheet.jpg`; the pictures are not kept in the repository.

## SP-1. The levers are thrown and the wagon goes

- In Container Sort a row lever can be pulled down by hand. It drops with a clunk at the end of its way. Let go too early, it springs back and no box leaves.
- Small cream sparks fly up in front of the turntable, the box is lifted and comes down on its wagon, and the picture jolts by two pixels. Then the wagon rolls. From the fourth box on the roll takes 2 seconds and not 3.
- A plain click pulls the lever over by itself in a quarter of a second and does the same.
- A lever that may not be used, such as the Cold Row for a box without a fridge, goes down and springs back up, and Florence says what she said before.

## SP-2. The box has weight

- A box that is turned quickly goes on turning by its own weight and comes to rest on a side within half a second, with a creak. A slow turn rests on the nearest side.
- Only the turning that the child's hand does is counted, so the lesson page and the discovery ask for as much turning as before.
- The arrows still turn the box by a quarter.

## SP-3. The medicine arrives

- In Port Rush everything is held for 0.6 seconds when the boat reaches the steps. The round picture then grows from 220 to about 400 pixels and shows the hospital for its 4.5 seconds.
- On time, the windows light from left to right along the ground floor and then along the upper floor, each with a note, and a chord ends it. Late, all the windows light together and calmly with a small chord, and nothing suggests harm.
- The circle makes room when an agent's note opens under it. It never covers a canister, a flag, a note, the clock, the wind figure or a button.
- An agent's own decision in the same minutes no longer takes the picture away from the hospital. See `QUESTIONS.md`, item 3.

## SP-4. The storm arrives

- While the wind is over the safe limit of 40, pale drops are blown across the window every half second, the lamps on the quay sway by 4 degrees, and a gust is heard every two seconds. There is no lightning.
- The storm stops while the port is paused, while a question waits and while a card is open.

## SP-5. The beam follows the hand

- In the opening, Atlas's beam follows the pointer over the quay until the first click, and again whenever Atlas has nothing to do at the lit place. It is paler close to the camera, so that it does not hide Finn and Marla. It changes nothing in the result: the clock still starts with the first click on a ring, and Atlas still works only at the four ringed places.
- At the goodnight, Beacon's light follows the pointer over the sea. Kittiwake and Sea Otter each answer once with a lamp of their own and a note. When both have answered, the three flashes and the ending come by themselves one second later. A click on the lamp does this at once, and a child who does nothing finds the lamp waiting, as before.

## The music

- `game.js` says how full the music is when the port map or a level opens. The opening does not count as a finished level, and in the opening of a new game the music is far off until the first press.
- `port/tune.js` holds what the levels ask for. Every trial or run that the child starts begins with a breath of 0.4 seconds. The music is low while the child plans and full while the port runs. After a level's best result it is bright for 6 seconds.
- The storm is thin with a pulse under it. The medicine makes the music silent, and on time it comes back bright.
- The harbour is heard on the port map. The ending is at the fullest stage, and the postcard begins with a dip of half a second.
- `node game/play.mjs --music` prints every change.

## What was checked

- **Each item, by hand and by plain click,** in normal and in reduced movement: every check passed, with no page errors. Doing nothing was tried for the levers and for the goodnight, and the game waits as before.
- **The records:** the same actions in the unchanged copy gave the same records for Container Sort, for Port Rush with the medicine on time and late, for the opening toy and for the closing.
- **The music on the map** is at stage 1 after the opening and Agent Jobs, at stage 2 after the next two levels, and at stage 3 after that, and the harbour is switched on.
- **The levels' own play scripts** each ran to the end at 1280 by 720 with no page errors. They still list what they listed before this round: the sizes of Marla and Finn in the opening, and overlaps in Container Sort, Crane Scheduler, Hand-off Debugger and Port Rush. The closing's script also said that the first action came after 76 seconds, which is the slowness of the machine.
- **The whole joined game** was played in one piece at 1280 by 720, from the title to the map of the whole world, in 92 minutes on this slow machine: no problems, no page errors and no missing files. All 100 discovery points were reached. The pictures are in `pictures/engage-whole`.
- In the late medicine with normal movement, the script once marked the circle as too small (304 pixels), because its limit was made for the on-time case. The limit was corrected to 290 for the late case, and the run with less movement then passed; the normal run was not repeated.

To get through the plays on a machine without a graphics card, the plays were made without the glow, in fewer points (`--dpr=0.4`), faster (`--speed`), without the waits of 30 seconds on a standing page (`--still=0`), and without drawing the round picture of Agent Jobs (`--no-glass`; see `QUESTIONS.md`, item 13). The play scripts of the levels got `--port` and `--dpr` and longer limits of time for this; nothing that they check was changed.

## What a person must still judge

- Nobody has heard any of this: the clunk, the creak, the notes of the windows and of the ships, the gusts, the harbour and every change of the music need an ear.
- Nobody has felt the lever or the weight of the box in the hand.
- The jolt of the wagon, the held breaths, the sway of the lamps and the speed at which the beam follows the pointer are too short or too small for still pictures.
- The speed above which a box goes on by its own weight, half a turn in a second, was not tried by a person.

## Review repairs

These repairs follow `docs/redesign/engagement/review/REVIEW-C.md`. Each was looked at in a new picture with the glow on.

- **The hospital can be read.** In Port Rush its sign stands above the windows on a board of its own, and the wall and the sign are lit from the moment the round picture opens. All eight windows begin dark and light from left to right, the ground floor first (`levels/5-port-rush/scene.js`).
- **Florence's band is emptied when the medicine arrives.** The next true event of the run may still put its own sentence there about a second later.
- **The lighthouse's beam fades to nothing along its length** and has no end disc. In the last picture of the game it is turned out to sea and its second half is drawn in (`port/port.js`, `levels/6-closing/`).
- **The storm is long thin streaks of rain** across the whole window.
- **The knob of a lever in Container Sort stands in front of its coloured line.**

Left as they are, because the review gives no exact change: Atlas's own beam and the ships' lamps.

`engage.mjs` was run whole again after the repairs, in normal movement and with less movement, with 0 faults and 0 page errors.
