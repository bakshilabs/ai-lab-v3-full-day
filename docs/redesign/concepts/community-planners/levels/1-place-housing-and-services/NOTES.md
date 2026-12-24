# Level 1, Place Housing and Services: notes

## How to run it

Serve `docs/redesign` and open `concepts/community-planners/levels/1-place-housing-and-services/index.html`. `?at=<name>` opens one moment alone (the names are at the foot of `level.js`), `?speed=<n>` plays faster, `?rec=one|two|three` gives the painted plan another record, and `?fx=on` keeps the lighting effects in software drawing.

- `node shot.mjs [names] [--size 1366x768] [--name words]` takes single pictures.
- `node play.mjs [--careless | --own] [--size 1366x768] [--short] [--name words]` plays the level with the mouse.
- `node mouse.mjs [--size 1366x768] [--name words]` proves the hand.

All need `NODE_PATH=$(npm root -g)`. They use port 9401 and run one at a time. Every run writes a new folder in `pictures/`, with `log.txt` and a contact sheet `sheet.jpg`.

## The files

`level.js` is the order of the level, the hand, Florence and the photographs. `hut-table.js` is this level's own hut: the yard's hut with the changes of `ANSWERS.md`. `table.js` is everything that lies on the table: pieces, coins, trails, ghosts, flags and the film. `outside.js` is the painting crew and the twelve families. `figures.js` draws the small neighbours. `words.js` holds the writer's words with their numbers. `run.mjs` and `hand.mjs` are shared by the check scripts.

## The designer's answers, carried out (`ANSWERS.md`)

| Point | What was done | Figure that came out |
|---|---|---|
| 1 | Every piece, the Old Bus, the lorry, the walls and the ghosts are smaller, in the middle of the plot, and the cards are higher. | 0.75. The cards end at 163 down, and Marta's at 147, above the heads of the twins. The first test passes at 0.75. The second fails at 0.75 and at 0.68, so 0.75 stays (see below). |
| 2 | Each trail has its owner's colour, a dark edge and its own side of the path. The pointer on a neighbour, a home or a row picks one trail out. | Line 4 pixels, edge 1.5, dots 21 pixels in row 4 and 17 in row 1, shapes 12 to 13. |
| 3 | Left. | |
| 4 | Not happy is a head tipped by 6 degrees, low shoulders, arms folded low and a mouth turned down. The twins stand lower and further apart, and a glad arm goes straight up. | |
| 5 | The clock is further right and a little smaller, so that the photographs do not cover it. Tovi's hand stays left of 950. | 40 pixels, not 50. The hand reaches about 910. |
| 6 | Tags with coins in one row, on the front of the base. | Tags 21 pixels tall, coins 16. |
| 7 | The tin has a dark wooden strip with the small stone wall and the words on it. | Words 14 pixels. |
| 8 | The standing piece rocks, the wooden knock sounds and Greta says W273. | 6 degrees, 0.3 seconds. |
| 9 | The ghosts that go together rise together. | 6 pixels, arrows 2 and 4. |
| 10 | Greta says W274 for a drop on the road. | |
| 11 | No cork board, a plain wall, one row of earlier walks, and two large photographs beside the ghosts. | 222 by 170, neighbours 38 by 40, coins 18, letters 14 and 16. |
| 12 | The titles are W275. | |
| 13 | Marks of 18 pixels in their own column and neighbours of 28. | With the longest rows the list would have ended at 575, so it is 20 pixels wider. |
| 14 | Left. | |
| 15 | The whole figure opens the card, and the tabs hop. | Tabs 30 by 26. |
| 16 | "Clear the table" stands on the tray. One row of three buttons, with one outline at most by the rule. | |
| 17 | Two buttons of the same size, both still. | 212 pixels each. |
| 18 | No sentence about coins in the band. | W30 takes two lines. W31 takes four, not three. |
| 19 | Six buttons with names, and "Back". | 84 by 76, from 716 to 1260. |
| 20 | W277 stands in the band during a walk. | |
| 21 | The band holds no sentence while a bubble of Greta's is open. | |
| 22 | Only Wilf's home has the outline on the page to try. | |
| 23 | Left. | |
| 24 | Larger small people with flags, larger loaves that rise one at a time, a larger shutter and a "z" that breaks. | People 50 pixels in row 4 and 45 in row 1, loaves 17 or more, a flag 23 pixels wide in row 4 and 18 in row 1, a shutter of two leaves, each 19 in row 4 and 16 in row 1, so at least 32 when it is closed. |
| 25 | Left. | |
| 26 | Larger signboards, and flags on four of them. | 48 pixels. |
| 27 | Left. | |

**The second test of point 1.** With pieces in rows 3 and 4 the roofs of row 3 begin at about 266 down at 0.75 and 274 down at 0.68, and the path between rows 2 and 3 lies at 314 to 318 down. The path can be seen between the homes, but no strip of it can be seen above the roofs at either size. A home of two floors would have to be about a third of that height. The pictures are `pictures/shots-a2-1280/test-front.jpg` and `test-front-small-0.68.jpg`.

**The rule for the turning outline.** On the page to try it is Wilf's home. While pieces are being placed there is none. When everything is placed and the plan has changed since the last walk, it is "Watch a morning walk". After a walk it is "Ask Florence" when somebody is not happy and Florence has not been asked in this visit, or "Keep this plan" when nobody is not happy, and otherwise none.

**In `yard/`** two things changed. `pieces.js` has `OWNERS` and `ownerFlag()` at its end, and nothing in that file uses them by itself. `discoveries.js` has the new clue of W43, and `discoveries-check.mjs` passes. The table looked the same before and after the flags moved (`pictures/shots-before-flags-1280/`, `pictures/shots-after-flags-1280/`).

## The final plays

| Play | 1280 by 720 | 1366 by 768 |
|---|---|---|
| Careful | `pictures/play-careful-1280-f1/`, 34 pictures | `pictures/play-careful-1366-f3/`, 34 pictures |
| Careless, short | `pictures/play-careless-1280-f1/`, 24 pictures | `pictures/play-careless-1366-f2/`, 24 pictures |
| `--own`, short | `pictures/play-own-1280-f2/`, 17 pictures | `pictures/play-own-1366-f2/`, 17 pictures |
| Mouse | `pictures/mouse-1280-f1/`, 18 pictures | `pictures/mouse-1366-f2/`, 18 pictures |

Every play in this table reached the last step with no faults and no page errors, and each folder holds `sheet.jpg`. One line was added to `level.js` after the mouse play at 1280 and while the careful play at 1280 was running: the level now remembers across a reload that Florence has been asked. The other plays had it. The folders `play-own-1280-f1/` and `play-careful-1366-f2/` were cut short and prove nothing.

## What is still weak

- A tall piece still hides what stands in the row behind it, and a walking neighbour goes out of sight behind it for a moment. The flag above the head can mostly still be seen.
- The counter with Amir's loaves is hidden when a home stands in front of the shop. The loaves are seen when they rise.
- W31 takes four lines in the band. It fits, but three lines cannot hold it beside two buttons in letters of 20 pixels.
- The tin is taller in the picture than it was, and it covers more of the plot A4.
- Nobody has judged movement, sound or how the drag feels: this computer draws only one or two pictures a second. The level has not been played inside the joined game.

## Two small things after the design agent accepted the level

- **"Keep this plan" looks paler in the first result.** It is not drawn paler. The pointer is still resting where "Watch a morning walk" was pressed, and the kit makes any button under the pointer paler and lifts it a little. With the pointer elsewhere the three buttons are the same yellow. The picture is `pictures/shots-keep-yellow-1280/result.jpg`.
- **"Carry on" (W283)** now stands on the button while a film is held.

## The proud plan of the joined game (24 December 2026)

The paper of results is in letters of 16 pixels with 20 pixels between lines, and is 350 pixels wide from 925. At its old place, 254 down, its last lines were cut off at the edge of the picture, so it begins 92 down, under the photographs of the earlier walks. With the longest sentence for each neighbour it ends at 464.
