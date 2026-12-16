# Festival Frenzy: the joined game

This folder joins the seven levels of Festival Frenzy (game 7) into one game, in the way that `power-city/game` and `impossible-inventions/game` do it. It was built on 16 December 2026 on the MacBook, in `AI-Lab/games-7-12`.

## What exists

- `index.html`, `game.css` and `game.js` are the game. Open `game/index.html` in a browser served from `docs/redesign`.
- A new game opens the opening level ("A guide that knows nobody") at once. The opening itself shows the game's title screen with its one "Start" button, the shared world map of chapter 2 with the Festival Frenzy sign, and the balloon flight, so the joined game does not draw a title screen of its own.
- When a level ends, the game shows its own map: the festival ground seen from the basket of the tied balloon (the ground's postcard camera `home`), at the hour of the furthest level finished, with the Lookout's digital clock showing that hour. Each level has a tall banner at its own place, drawn by the ground (`ground.banners`), with the level's name above it in white words with a thin dark edge. A finished banner is yellow with the child's emblem and can be played again; the next banner is yellow and has the turning outline; a banner that is not open yet is cream, flaps when clicked, and Florence says which level comes first.
- After each level the camera glides to that level's place and back, with a chime, and the home view shows the marks of the child's work (listed in `QUESTIONS.md`, item 112).
- The round map button at the top left opens the shared world map (`../../world/index.html?from=fest`). At the top right are "My discoveries" (the shared discovery glass and the fact card), "Start a new game" (it asks first, then clears the game's record, its discoveries, the instruction pages already seen and the flight already seen, and opens the title screen) and the music switch.
- Music: the home view and the opening and Pick the Line-up play Summer Park, For You Festival and The Bubble play Flowerbed Fields, Go Viral! plays the eight-bit piece, and Fake Out! and the finale play Summer Sunday. The owner has not chosen pieces for this game.
- The record is kept on the device in the ground's own keys (`festival.v1`, `festival.game.v1`, `festival.discovery.v1`). The list of finished steps holds both the name and the number of each level (see `QUESTIONS.md`, item 109), so that the world map shows Festival Frenzy as finished after the finale.
- The finale holds the Mission Debrief and Florence's three questions; its last button, "To the world map", goes to the shared world map. `?stay` keeps the game on the home view instead, for tests.
- Checks in the address: `?step=<n>` opens level n with the levels before it made ready, `?map=<n>` shows the home view as if levels 0 to n were finished (with `&keep` it shows the record as it is), and `?finale=1` opens the finale from the home view for a leader.

## Changes in the levels

No level file was changed. Each level already ends with `festivalFrenzy: 'end'` or `'next'` messages, and the joined game names each level's last button with `?next=` ("Go on", and "To the world map" for the finale).

## The play script

`play.mjs` plays the joined game with a real mouse at 1280 by 720 (or `--size 1366x768`). It reuses each level's own sample path from that level's `play.mjs`, run inside the game's frame, and checks the home view after every level: names that touch each other or the buttons, more than one turning outline, forbidden words, words under 14 pixels, banners outside the picture and an empty band. It writes every picture to `pictures/<run>/` and a contact sheet `pictures/<run>/sheet.jpg`.

```
NODE_PATH=/Users/arpan.bakshi/Documents/AI-Lab/tools/shim/node_modules node /Users/arpan.bakshi/Documents/AI-Lab/games-7-12/docs/redesign/concepts/festival-frenzy/game/play.mjs --run <new folder> --from 0 --to 6
```

Other flags: `--back` (opens Pick the Line-up again from its banner and uses "Skip the instructions"), `--careless` (clicks a banner that is not open, says no to "Start a new game", double-clicks a banner), `--questions` (the finale with "Skip the questions"), `--closings` (the finale with no discoveries, then "My discoveries" and "Start a new game"). A run with `--from` greater than 0 starts from the record saved after the level before it (`pictures/state-after-<n>.json`).

## What was played

The joined game was built by two builders on 16 December 2026; the first was interrupted while its whole play was running, and the second continued from its files without starting again.

- Shorter runs by the first builder: `pictures/t1/` (the opening), `t2/` (Pick the Line-up; it ended in `failed.jpg`, which the first builder then repaired), `t3/` (For You Festival and The Bubble) and `t4/` (Go Viral!, Fake Out! and the finale, ending on the world map).
- One whole play straight through at 1280 by 720, `pictures/whole-1/`, started by the first builder and finished on its own. Its contact sheet is `pictures/whole-1/sheet.jpg`. It went through all seven levels in order from the title screen with its "Start" button, came back to the home view after each of levels 0 to 5 with the glide and the level's mark, opened the finale from its banner, went through the Mission Debrief, Florence's three questions (with a hint and a wrong answer first), the fact card, the jobs and the class question, and its last button "To the world map" opened the shared world map, which shows Festival Frenzy with "Finished". The run has no `failed.jpg` and no `stopped-` picture, so no level's own path stopped and the game always came back to the home view.
- **What is not known:** the whole play printed its list of problems and its count of page errors only to its own output, which the second builder was not allowed to read (the Mac's safety check refused it), and the second builder's own whole play, which keeps that output in a file, was refused as well. So "no page errors" has not been shown for the whole play. The commands are in `../HANDOVER.md` under "The joined game". The plays at 1366 by 768 and with `--back`, `--careless`, `--questions` and `--closings` have not been run.

## What is still wrong

- **The For You Festival banner is almost hidden** behind the corner of the balloon's basket and the edge of Florence's band, at the bottom right of the home view. Its name can be read and the play's click found the visible part of the cloth, but a child sees only a strip of it when it is the next banner.
- **At dusk and at night (after Go Viral! and Fake Out!) the banners are dark** and the next banner far away at the Main Stage is small, so the turning outline of the next banner is hard to see in the pictures. Florence's band says which banner is next.
- On the shared world map the signs of Impossible Inventions and Rocket Base overlap each other, and the sign of Operation Surprise is cut by the sign of Rescue Crew. This is the shared world map's own layout and was not changed here.
- These three were not repaired, because no picture could be made after a change to check it; the second builder changed no code.
- The words still missing are listed in `NEW-WORDS.md`, and the choices made where the direction was silent are items 109 to 117 of `../QUESTIONS.md`.
