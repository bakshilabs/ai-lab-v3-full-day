# "Replay Mission" from the Passport, and the outline in Sky Routes (28 December 2026)

The source was served and played with the mouse at 1280 by 720 from hand-set finished records. The built site was not made again. The pictures are on `sheet.jpg`.

## Fault 1: "Replay Mission"

A game that does this correctly (Robot Farm is the nearest pattern) shows its finished map and asks the shared question over it. These five games now do the same, with one branch at the end of each `game.js`:

- `wildlife-detective/game/game.js`
- `power-city/game/game.js`
- `smart-port/game/game.js`
- `rescue-crew/game/game.js`
- `rocket-base/game/game.js`

For each of the five, "Replay Mission" was pressed in the Passport. The question opened. "No, go back" left the map ready to use. "Yes, play it again" began the second attempt and kept the badge, the postcard and the stamp. In Power City the new attempt begins at its title, as "Start a new game" on its map already did.

By reading the code, these twelve already answered `?open=replay` and were not changed: Community Planners, Sky Routes, Robot Farm, Festival Frenzy, Impossible Inventions, Operation Surprise and the six Mars games. Sky Routes, Festival Frenzy and Mars Base were also pressed from the Passport, and the question opened in each.

Eco Town and City Streets have no shared ending and were left unchanged. They ignore `?open=replay`, but the Passport cannot send a child there: neither is in `explorer/rewards-ready.js`, so its place in the Passport cannot be pressed, even when the game is finished. When either is joined, its game must answer `?open=replay` before it is added to that list.

## "Continue Creating"

The change already made in `explorer/passport.js` is right. Every game in `CREATIVE_WAITS` has `creativeMade` false. Of the pages seen, the seven games without creative play offered only "Replay Mission", and Mars Base, which has creative play, offered both. Sky Routes and Operation Surprise, the only two of those ten games that show the three choices, hide the button there. Nothing else offers it.

## Fault 2: "Keep the postcard" in Sky Routes

`sky-routes/press/press.js`, `clips()`: under the pointer the button grows, and the test then missed its 10 free pixels by less than one. It now asks for 9 while the pointer is on a button, which is the width of the outline itself. Buttons without the pointer on them are tested as before. The outline stays at 1280 by 720 and at 1366 by 768, also when the pointer was already there after "Go on".

## The games' own checks (`part2-check.mjs`)

Wildlife Detective, Smart Port, Rescue Crew, Rocket Base (at 1280 by 720) and Sky Routes: no problems. Power City: one problem, which is not from this work. The check says that the briefing's changed sentence ("The city needs electricity day and night...") is not in the writer's or the brief's words that it compares with.

## Not repaired

- A wider button than "Keep the postcard" at the right edge in Sky Routes may still lose its outline under the pointer, because there the outline really would be cut. "Florence's three questions" on the Mission Debrief is one the release check named; it was not looked at again.
- Reloading the page while its address still says `?open=replay` asks the question again, as in the games that already did this.
- The Power City word check named above.
