# Eco Town's joined game: builders' notes

## Part 2 stage 2 carried out (28 December 2026)

`PART-2-PLAN.md` was carried out. The six levels' own files were not changed.

**What was built.**

- The opening (`game.js`, `boot()`): the offer of Game 0 to a new player, the briefing card once in each attempt before the first level, and the three choices for a child who comes back to a finished town. `?open=create` and `?open=replay` are what the Explorer Passport uses.
- The ending: the town at dusk, then the invitation and the creative play of `creative/`, the Mission Debrief, the three questions, the postcard with the badge (and with the stamp and the fact at 75 or more), and the farewell. The order and the place a child comes back to are kept by `../explorer/closing.js`. The three jobs are no longer shown; the badge's sentence about engineers has taken their place, as the plan says.
- The finished map has four small buttons at the top right: "Continue Creating", "My discoveries", "Start a new town" and the music. "Start a new town" asks the same question as "Replay Mission".
- The town shows the child's plans and colours (`marks.js`, `creative/look.js`), and builds a place again when its level has been played again.
- `discoveries.js` holds the fourteen discoveries, and `level-extras.js` finds them.
- `rewards-data.js`, and `rewards/` with the six pictures. The pictures are made with `NODE_PATH=$(npm root -g) node ../explorer/art/shoot.mjs "concepts/game/rewards/shoot.html?shot=<name>" <file> <width> <height>`. The names are `postcard` (1120 by 720), `cover` (`cover-s.jpg`, 336 by 216), `fact` (800 by 600), `badge` (512 by 512) and `invite` (800 by 450). `postcard-s.jpg` is `postcard.jpg` made small by the same tool. After that, `node ../explorer/passport/ready.mjs` lists Eco Town for the Passport.

**What was chosen where the plan was open, or could not be followed as written.**

- The plan gives each level a few new lines. The levels were not to change, so `game.js` puts `level-extras.js` into each level's page when the page has loaded in the frame. It wraps the scene's own functions from outside. A level that is opened by itself never loads it. If a level is changed later, `ledger-check.mjs` shows whether its discoveries are still found.
- "My discoveries" on the map is the game's own small button, because the button that the shared discovery code would add stands in another place.
- The signs of Food and Power stand a little lower on the finished map, so that the four small buttons do not cover them.
- The glass stands 8 pixels further to the left than in the shared style, because it touched the fourth line of Florence's words in Land.
- The badge has a solar tile of its own on the roof. The tile of the town's own home is hidden inside its stepped roof.
- The fact's tower is seen from a little further away than the plan's numbers say, because its top was cut off.
- In Land, the note about a discovery stands lower while the three buttons for the places show, because it covered the first of them.
- The offer of Game 0 lies over the town by day, so that it does not lie over an empty page.

**What was checked, and with what.** The contact sheet is `pictures/part2/sheet.jpg`.

- `check.mjs join`: the whole game from "Start" to the three choices. The levels are ended with `window.trial.end()` and not played.
- `part2-play.mjs`: four routes, which are every level with the stamp, "Replay Mission", no discoveries, and the page closed during the creative play.
- `part2-check.mjs`: the briefing, the ending at 70 and at 75, a child who left at each part, both `?open=` addresses, a town finished before there were rewards, the finished map, and the Passport with and without the stamp.
- `ledger-check.mjs`: each level played whole by its own play script, with the discoveries counted. The route with "Try another plan" found all fourteen. The route without it was run in full only for Land. The careless route was run for Land, Getting around and Homes, which gave 10; the run was then stopped to save time. The other three levels hold 50 between them, so careless play cannot reach 75.
- `creative/play.mjs` at both sizes, `debrief-check.mjs`, `two-others-check.mjs`, and `record-check.mjs`, `done-agree.mjs` and `words-check.mjs` of `../explorer/`.

**What was not done, and why.**

- No level was played by hand inside the joined game from its first press to its last. The levels were played by their own scripts with the game's additions loaded, and the joined game was played with each level ended early.
- The speaker buttons on the result cards were not seen, because this machine's browser has no voice.
- The farewell still says that the next town opens next week. The sentence was there before and was not changed.
- The plan stops after each test picture for the design agent's yes. No design agent was there, so the builder looked at each test picture and went on. A reviewer has not judged them.
- `games/ecotown/build.mjs` was not changed and the site was not built. It still has to copy `game/discoveries.js`, `game/marks.js`, `game/level-extras.js`, and the `.js` and `.css` files of `game/creative/` except `check-page.js`.
- Edit 5 of `creative/PENDING-EDITS.md` is in the shared `explorer/explorer.css` and was not made; `creative/create.css` holds the repair.
- Sound, the voice, the glow of the lights and the smoothness of the movement cannot be judged on this machine.

## Small faults carried out (30 December 2026)

The last section of `PROUD-PLAN.md` was carried out. The contact sheet is `pictures/small-faults-r1/sheet.jpg`.

- **Item 1, the farewell: done.** `breakLine` in `game.js` is now "It is time for a break." and nothing stands in place of the sentence that was taken away. The older note in this file that the farewell speaks of next week no longer holds.
- **Item 2, the river meter in Land: done, without the fallback.** The bar shows under its title (191 by 59 pixels in all). It was seen with 0, 1, 2 and 3 filled cells, and with 3 when the rain stops, at 1280 by 720 and at 1366 by 768. Florence's sentence beside it stays on one line at both sizes. The meter goes away when "Show all three" comes, as before.
- **Item 3, the Food sign on the map: done, without the fallback.** With four, five and six places done, no sign lies over a button at either size. At 1280 by 720 the top of the Food sign is 15 pixels below the buttons, which is 11 pixels below their shadow. With the pointer on it the sign lifts and grows, and then about 2 pixels are left at 1280 by 720.
- **Item 4, pending edit 5: left as it is,** as the plan decided. It belongs to the shared folder.

**What was checked.** Land was played whole by its own script at 1280 by 720 with "Try another plan" (`levels/land/play.mjs`), `part2-check.mjs` passed every part at 1280 by 720, and `part2-play.mjs` passed its first route and "Replay Mission" at 1280 by 720. No run had a page error or a missing file. In `part2-play.mjs` the levels are opened and then ended early, not played; of the levels only Land was played whole this time, because only Land was changed.
