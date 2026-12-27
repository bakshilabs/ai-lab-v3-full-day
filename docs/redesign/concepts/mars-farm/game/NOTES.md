# Mars Farm, the joined game: the builder's notes

## How to run it

- Serve `docs/redesign/` and open `concepts/mars-farm/game/`. A new game opens the opening; a game part-way through opens the dome map. `?map=N` shows the map as when the first N parts are done and keeps nothing on the device. `?speed=N` plays faster.
- `NODE_PATH=$(npm root -g) node shot.mjs map=1 map=9` takes pictures of the map. `node join.mjs` goes from the map into each part and back with the part's own map button. `node play.mjs` plays the whole game, and `--from N --state <run>/state-<N-1>.json` goes on from part N. Add `--size 1366x768` for the other laptop.

## What was checked (23 December 2026)

- **The whole joined game, from its title to the map of Mars, with the mouse** (`play.mjs`, which plays every part by its own sample path inside the game's frame). At 1280 by 720 it was played once without a fault: `pictures/play-1280x720-20261223-190506/`. At 1366 by 768 (`pictures/play-1366x768-20261223-202408/`) it also reached the map of Mars, but the script stopped once in Reward Remix: a bead that had been dragged was seen in its new place only after the script had stopped waiting for it, and the next click was lost. That part was played again from the same saved state without a fault (`pictures/play-1366x768-20261223-215219/`). The cause was not found; the machine was very full, and slowness is the likely one.
- `join.mjs` at both sizes: each of the nine parts opens from its sign and its map button leads back.
- The map with 1, 5 and 9 parts done, at both sizes.
- `pictures/side-by-side-20261223-1280.jpg` shows the pictures that the review asked to see side by side.
- The map of Mars at the end reports two missing files and shows [MM1] and [MM3]. It belongs to another builder. The script notes this and does not count it.

## Round 2 carried out (24 December 2026)

Every change of sections 3 and 4 of the "Round 2" part of `PROUD-PLAN.md` is made.

- **The Studio.** Florence says one sentence about Dibber's rule, that of the card that was hung or moved last. "kilograms" stands under each basket's figure and "litres" under the tank's figure. No grown crop is wider than 150 pixels in the near row or 110 in the far row; the plan gives no figure for the middle row, and 130 is used there. Crops in the side columns are drawn wider than those in the middle, so each grown crop is measured where it stands and made narrower across until it fits, and its height stays. `play.mjs --sizes` measures all seven crops in every row.
- **Florence's band.** The play scripts now report a fault for any sentence in the band that is smaller than 22 pixels. None was found.
- **Reward Remix.** The food tile is 84 pixels wide and the other three 62. The script already waited longer than 8 seconds for a dragged bead, so it was not changed. The sample path was played three times one after another at 1366 by 768 without a fault, so the level was not changed. Plays of another game were running on the machine at the same time.
- **Shortcut Spotter.** The four tags are whole and in front of the logbook.
- **Harvest Trial.** The slate stands 20 pixels lower. There the counter cut off its figure, so the slate was also brought to the counter's front edge, at the same size on the picture.
- **The closing.** Leila is hidden while the board or a question is open, and she is back at the step `after`.

The whole joined game was then played twice from its title to the map of Mars without a fault: `pictures/play-1280x720-20261224-111424/` and `pictures/play-1366x768-20261224-114656/`.

Not done: nothing of the plan is left out. One thing was seen and left alone, because Round 2 does not name it: in Reward Remix the tag on the old card reads only "Reward", because its lower half is hidden.

## The dome map

- The two domes' ribs are drawn at 60 per cent of their thickness and the planted racks at 1.5 times their size, on the map only (`../levels/shared/outside.js`).
- The far plain is painted `#995f53` on the map only, because the map's light turned the shared ground's `#b5553a` into `#d54c28`. With that paint the plain is seen as `#b5553a`.
- The small yellow button with the picture of the Frame shows its name under the pointer.
- The Studio opens straight after The Storm Season, and its own sign opens it again from the map.

## What was not checked

- Movement, sound and glow have not been judged by a person, and the speed on a real laptop has not been measured.


## The chapter repair plan: the marks of instructions already seen (24 December 2026)

"Replay Mission" now clears this game's marks only (`../../mars-chapter/chapter-play/REPAIR-PLAN.md`, point 2). `runKey` of `mars-chapter/shell/attempt.js` puts the game's prefix before each mark. These calls were changed.

- `levels/shared/kit.js`: `seen: AT ? null : seen` became `seen: AT ? null : runKey('marsfarm', seen)`.
- `levels/1-greenhouse-tuner/level.js`: `seen: AT ? null : 'marsfarm.tuner.told'` became `seen: AT ? null : runKey('marsfarm', 'marsfarm.tuner.told')`.


## Other changes of the chapter repair plan (24 December 2026)

- The small button of the three choices says "Open the dome map". In the closing that button used to go to the map of Mars, like the button beside it. It now goes to the dome's own map, through the new message `dome` that `game.js` understands.
- The white sheet at the door of the dome stood at full strength for longer than 0.4 seconds. It now rises to 0.7 in 0.3 seconds, falls in 0.3 seconds, and is the pale green-white `#eef7ea`.

## Part 2 shared parts

The shared parts of Part 2 (`docs/redesign/PART-2-SHARED-PLAN.md`) were joined into Mars Farm on 27 December 2026. Every sentence comes from the writers' files unchanged, and `mars-chapter/shell/part2-check.mjs` compares them word for word.

- **Rewards.** `game/rewards-data.js` holds the postcard, badge, stamp fact, career sentence, briefing and invitation in one object, `REWARDS`, with `DISCOVERIES` and `NAMES`. It loads nothing in 3D, because the Passport reads it. The pictures are in `game/rewards/`.
- **Opening.** The shared briefing card replaced the game's own briefing page, once in each attempt.
- **Creative play.** Greenhouse Studio opens with the shared invitation, which carries the optional challenge, and then gives its own tools.
- **Ending.** The debrief, the questions, the reveal and the farewell go through `ending()`, so that a child who leaves part-way comes back to the same part.
- **How the game opens.** The page waits for `playerReady`, then `howToOpen()` chooses between the title, the map, the rest of the ending, the three choices, the creative play (`?open=create`) and the question about a replay (`?open=replay`). A new player is offered "Start here" once.
- **A finished mission.** The three choices, "My Discoveries" and "Replay Mission" are the shared ones. The Future Earth Explorer badge comes by itself in the reveal of the last of the eighteen missions.
- **Whole play at 1280 by 720.** The sheet is `game/pictures/part2-1280x720-20261227-121907/sheet.jpg`. It had no faults.
- **At 1366 by 768.** Only the ending, the three choices, "My Discoveries" and the start of the creative play were played, without a fault. The whole game was not played at that size.
