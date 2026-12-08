# Wildlife Detective: the joined game

This folder joins the eight levels of game 5 into one game. It was built on 7 December 2026 by a builder who made no design decisions of its own; where the direction was silent, the choice taken is written in `QUESTIONS.md`.

## What is built

- `index.html`, `game.js` and `game.css` make the whole game. Open it on port 8829 (for example `http://localhost:8829/docs/redesign/concepts/wildlife-detective/game/index.html`).
- The game opens on the opening level, The Quiet River, which carries the journey from City Streets. After that the child sees the reserve map.
- The reserve map is the shared reserve (`../reserve/`) seen from the west, with the camera at (-58, 66, -6) looking at (-10, 0, -7) and a field of view of 44 degrees. On the map there is one plate on a post for each level:
  - an open plate is yellow and nods gently;
  - a finished plate is white with a green tick and gains a yellow outline under the mouse;
  - a locked plate is grey with a lock and no shadow, and clicking it makes it rock while Florence says which level to play first.
- Each level plays inside a frame that fills the page. There is no bar above it: "Reserve map" and the music button are in one round corner button at the top left, which opens a small menu. The menu closes after five seconds, on a second press of the round button, or on any press elsewhere, including a press inside the level. The game listens for `{wildlife: 'end' | 'next', part}` from the level.
- The record is `wildlife.v1`, kept on the device, and the order of finished levels is `wildlife.game.v1`. A level that is left half-way gets its part of the record put back as it was, so leaving never spoils the record. The exception is The Rescue Plan, which keeps a first try that went wrong when nothing had been kept before, because level 7 needs to know that a plan was tried.
- Level 7 (The River at Dawn) opens only once the pool has been cleared in The Rescue Plan, as the direction says.
- Florence's sentences on the map are the brief's sentences, chosen by how far the child has got. They are placeholders.
- What the child did shows on the map: the mist clears place by place, a pennant in the child's colour, a halo and a small picture card at each camera, Ripple's path and the guessed path, glowing tubes at the sampled water points, the ring and threads from The Whole Picture, a theory flag at the Ranger Station, the barrier where the child kept it, and the weed as it now is. Returning to the map shows the map as it was for one second and then lets the new marks grow in.
- The ranger, the angler and the scientist speak a short line under the mouse.
- The corner number on every level is 5, and the words "end of the trial level" never appear inside the game.
- On the map the small controls are folded into the same round corner button at the top left: the music button, "Start a new game" (which asks first, with "No, keep my game" as the default) and "AI Lab start page". The opening of a new game has no corner button, as before.
- What can be pressed and less clutter (7 Dec 2026, `../CLICK-AUDIT.md`): the open plate has the shared waiting effects and a ring and beam at the foot of its post; a finished plate is smaller and "quiet" (a soft glow only, no hop, shine or sparkles); a locked plate has no box and shows its name only under the pointer. Inside each level the top bar is gone, and the level's title shows for about three seconds when it opens and then fades for good. A level's white quiet buttons ("Skip the questions", "Paddle again") are quiet too, so that only the way forward is marked as the next press. The game-wide files are `../reserve/click.css` and `../reserve/click.js`; the pictures are in `pictures/click/`.
- Music uses `../../game/music.js` as the other games do: Flowerbed Fields quietly on the map and in the opening, Summer Sunday in The River at Dawn, and none inside the other levels, which have their own sounds. The owner has not chosen music for this game.

## Addresses for checking

- `?step=N` opens level N directly with a full sample record of the levels before it (add `&keep` to keep the record on the device).
- `?map=N` shows the map as it is after level N.
- `?journey=off` skips the journey in the opening.
- `?lspeed=N` sets the speed of the levels' own animations.
- `?cam=x,y,z,ax,ay,az,fov` overrides the map camera.

## How to check it

Run each command as one plain command on the Mac, one at a time:

`NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/repo/docs/redesign/concepts/wildlife-detective/game/play.mjs --from 0 --to 0`

The options are `--from N --to N` (one level per run, carried on through `pictures/state.json`), `--back`, `--rescue-again`, `--careless`, `--records full|nowater|norescue|empty`, `--sizes` and `--sheet`. Every run checks that words are at least 14 pixels, that nothing is cut or off the window, that nothing yellow is unclickable and that the corner number is 5. Pictures go into `pictures/`.

## Results so far (7 December 2026)

Passed with real mouse plays at 1280x720: every level in order from the map and back, going back into the opening, Night Cameras and Follow Ripple, and playing The Rescue Plan again with a different barrier. Also passed: the four record plays (full, no water sample, no Rescue Plan, empty) through the debrief and the three questions, the careless play, and the map and debrief at 1280x720, 1366x768, 1920x1080 and 1024x768. The contact sheets are `pictures/sheet-play.jpg`, `sheet-back.jpg`, `sheet-records.jpg`, `sheet-sizes.jpg` and `sheet-careless.jpg`. The in-order play was last run before the plates were given a little more room to move and before the narrow-screen plate size, so its pictures show the earlier placing.
