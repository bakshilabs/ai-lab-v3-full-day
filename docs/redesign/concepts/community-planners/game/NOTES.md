# Community Planners: the joined game

Open `index.html`. It joins the opening, the five levels, the dream neighbourhood and the closing, and it changes none of them. Each one opens from its own folder in a frame that fills the page.

## The order

A child who has never played begins with the title and the opening, and the opening goes straight into level 1. After levels 1 to 4 the child comes back to the game's own map. After level 5 the child goes on to the dream neighbourhood or to the photograph, whichever was chosen at the end of that level. After the dream neighbourhood comes the closing with the Mission Debrief, the three questions and the rewards, and then the world map. A child who comes back part-way opens on the game's own map, and a child who has finished the mission opens on the three choices.

## The files

| File | What it holds |
|---|---|
| `game.js` | The order, the map's buttons, the frame, the messages from the levels and the music. |
| `map.js` | The picture of the neighbourhood, made from the record each time the map is shown, and which signs are open. |
| `finished.js` | The sheet with "Continue Creating", "Replay Mission" and "My Discoveries". |
| `map-words.js` | The words of the map and of the three choices, each unchanged from `../WORDS-WRITTEN.md`. |
| `run.mjs`, `shot.mjs`, `play.mjs`, `proofs-map.mjs` | The check scripts. |

`ledger.js`, `reward.js`, `my-discoveries.js`, `photo.js`, `words.js`, `proofs.mjs` and `quiz-check.mjs` were made with the closing and are used as they were.

## The map

The picture is the view from the deck of the Planning Hut. Before level 1 it is the grey yard with the waiting neighbours; then the painted plan, the built and lived-in streets, the year's upgrades, the fixes at the three doors, the Square, and the dream neighbourhood when the child has made one. The light changes with it, and after the closing it is evening. A level that has not come up yet has no sign, so nothing on the map refuses a press. The next level's sign has the turning outline, and a finished level's sign has a small tick. The name of a level shows while the pointer is on its sign.

During the mission the band has three small buttons in one row: "My Discoveries", "Back to the world map" and the music button. When the mission is finished, "Replay Mission" and "See the arrival again" stand there too.

The dream neighbourhood is drawn on the map only while it belongs to the plan that the record holds. After "Replay Mission" the map begins again with the grey yard, and the dream neighbourhood is still there when its level is opened.

## What is kept on the device

`../yard/record.js` keeps everything and no name is ever asked. This page writes only step 6, when the child has put at least one thing into the dream neighbourhood. "Replay Mission" clears the record, the finished steps, the discoveries and the answers, and keeps the badge, the postcard, the stamp and the dream neighbourhood.

## Music

The pieces are the owner's four from Eco Town: "Summer Sunday" in levels 1 and 6, "Flowerbed Fields" in level 3, on the map, in the opening and in the closing, "Summer Park" in levels 2 and 5, and "8 bit music on medium" in level 4. The music starts with the first press and has a button on the map.

## Words for the address, for checking

| Address | What it does |
|---|---|
| `?map=3` | The map as after level 3, with a ready-made record. Nothing is kept. |
| `&rec=two` or `&rec=three` | Another ready-made record. |
| `?map=6&dream` | The sentence for a child who has made a dream neighbourhood. |
| `?map=7&choices` | The three choices. |
| `?speed=` and `?fx=` | Handed on to the levels. |

## What the shared world map needs

The town must be added in `docs/redesign/concepts/world/`, which was not changed from here.

- **Id** `plan`, **name** "Community Planners". The words for its sign and its card (M8) are in Part D of `../WORDS-WRITTEN.md`.
- **Order:** straight after `eco` and before `roads`, without giving the other games new numbers.
- **Place on the board of true squares:** the middle at `[19.5, 7.5]` with radii `[4, 2.8]`. A lane leaves the Port Road at `[19.5, 11.5]` and runs north to `[19.5, 9.5]`. The proof that it fits is in `../yard/pictures/proof/`.
- **Landmark:** the Old Bus in teal and cream, the Planning Hut on its deck with a flag, and four tall poles with coloured cloth between them.
- **Finished** when the list in `planners.game.v1` on the device holds 7.
- **Page:** `../community-planners/game/index.html`.
- **Coming from this game:** the closing and the map open `../../world/index.html?from=plan`. Until the town exists, the world map does not know that word and opens as it does for a child who comes from nowhere.
- **The opening's first step on the world map (W1)** is not played yet, because the town is not there. Point 2 of `../levels/0-opening/QUESTIONS.md` says who adds it.

## What was checked

The plays use only the mouse. Each level is played inside the game by the steps of its own `play.mjs`, read when the play runs. A whole play takes hours on the shared machine, so it was played in pieces, each beginning with what the piece before it had kept on the device. Folders are in `pictures/`.

| Play | Contact sheets | Result |
|---|---|---|
| Straight, 1280 by 720 | `play-careful-1280-a1/sheet-from-0.jpg`, `-3`, `-6` | One fault: Florence's longest sentence on the map was cut beside "Go to the photograph". The small buttons were made narrower, and `shots-a2-1280` shows the sentence whole. |
| Straight, 1366 by 768 | `play-careful-1366-a1/sheet-from-0.jpg`, `-2`, `-6` | No faults. |
| Careless, 1280 by 720 | `play-careless-1280-a1/sheet-from-0.jpg`, `-3`, and `play-careless-1280-a2/sheet-from-7.jpg` | No faults in the game. The careless steps of the closing belong to one thin record, so `play.mjs` has its own. |

The other proofs are in `proofs-map-1280-a1`, `proofs-map-1280-a2` and `proofs-map-1366-a2`. The map changes with each field of the record. Every sign opens its level and every level's round map button comes back. Every kind of thing on the map can be clicked at its middle and the map stands. A stamp from a first attempt stays after a second attempt with one discovery, and the discoveries of two attempts are not added together. The pictures of the map and of the three choices are in `shots-a2-1280` and `shots-a2-1366`.

The careless child finished with four discoveries and without the stamp, not with none, because the careless paths of levels 3 and 4 still lift two cards and ask a neighbour. Four of the twelve discoveries are therefore earned by every child who finishes, and the design reviewer accepted this. The dream neighbourhood was played by a short path here; its own long path is played in its own folder. Movement, sound and glow were not judged by a person.

The question sheets were measured with `quiz-check.mjs --one-sheet` after the ramps had changed (`quiz-joined1`).
