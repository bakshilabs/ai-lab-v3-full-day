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

## The town on the shared world map

The town was added on 24 December 2026. "Round 2 and the world map" at the end of this file says how. The closing and the map open `../../world/index.html?from=plan`, and the world map then begins low over this town.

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

## Proud plan carried out (24 December 2026)

`PROUD-PLAN.md` was carried out in its own order.

1. **The code in square brackets.** The writer's sentence W296.d1.tovi stands in level 4. No other sentence in the code of the levels, of `game/` or of `yard/` is a number in square brackets.
2. **The faces in level 4.** The yellow tabs are 20 pixels and hang below the faces. The faces stand 10 pixels higher and not 6, up to 4 pixels further left, and the words above the three faces at door 3 12 pixels higher, because with 6 pixels the tabs still touched the border of the card.
3. **Question 3** has the writer's new second and third answers, and new replies to them, at each of the three doors (`quiz-proud1`, no faults at either size).
4. **The large card of the Mission Debrief** carries the whole sentence for a trade-off and has a round close button, and the band is pale and cannot be pressed meanwhile. A trade-off card is 560 pixels wide, so that its three lines fit.
5. **The map's band** has three small buttons in one row during the mission and five when it is finished. Point 4 of `QUESTIONS.md` says how the two sentences of the plan about "See the arrival again" were read.
6. **The shared world map** was left alone.
7. **Florence's proposal in level 2.** The child's frames are at 30 per cent, every block of her plan has a pale teal fill, and the lines behind a nearer block are left out. The rings stay, because they can be dragged.
8. **The small things.** The results in levels 1 and 5 are in larger type; the paper in level 1 begins 92 pixels down, because at its old place the larger type was cut off. The sheet of the three choices is 200 pixels high. The discovery slip is a plain paper with a pin in this game (`../yard/yard.css`), and stands 8 pixels from the top so that three lines are never cut; the shared folder was not changed, so other games keep their slip. "Start my dream neighbourhood again" asks first (W210, "No, keep it" keeps everything).

The whole game was then played straight through again, in three pieces for each size.

| Play | Contact sheets | Result |
|---|---|---|
| 1280 by 720 | `play-careful-1280-b1/sheet-from-0.jpg`, `-3`, `-6` | No faults and no page errors. Florence's long sentence before the photograph is whole (`from-6-01-map-before-the-photograph.jpg`). |
| 1366 by 768 | `play-careful-1366-b1/sheet-from-0.jpg`, `-3`, `-6` | No faults and no page errors. |

The slip was moved to 8 pixels from the top after levels 1 to 5 had been played at 1280, so level 3, which has the longest slips, was played again by itself (`../levels/3-choose-city-upgrades/pictures/play-careful-1280-slip1`). The words above the faces at door 3 were moved after the plays, because the turning outline ran over them; the pictures are in `../levels/4-resident-challenges/pictures/shots-proud3-1280` and `-1366`. The careless path was not played again.

## Round 2 and the world map (24 December 2026)

The reviewer's round 2 left two things to do: to put the town on the shared world map by the ten steps at the end of `PROUD-PLAN.md`, and to play the whole game once more with it.

**The town.** It stands east of the river at the place the plan gives, with its lane, and its landmark is the Old Bus in front of four poles with coloured cloth and the Planning Hut on its deck. It has no number. Its sign has the plan's own place and height, 26, which did not have to be changed: `signs-check.mjs` found no sign touching another in eleven states at both sizes. The shared files are described in `../../world/README.md`, under "The town without a number".

**One step was carried out in another way.** Step 4 asks for `ORDER` in `world/state.js` to hold the new town. Power City's opening gives every town in `ORDER` a sign from its own table of six places, and would stop with an error at a seventh. The new order is therefore a new list, `CHAPTER1`, which every shared file now reads, and `ORDER` still holds the six numbered games. What a child sees is what step 4 asks for.

**The opening's step on the world map** did not exist, although step 9 says that the game would find the town by itself. It was built from `../levels/0-opening/BRIEF.md`, step 2, with the writer's sentence W1. The title now stands over the shared clouds, as in the other games. Point 2 of `../levels/0-opening/QUESTIONS.md` gives the details.

**The end.** "Back to the world map" opens the world map low over this town, and its sign says "Finished". A child who has not finished Eco Town on the same device then sees "Next" on Eco Town.

| What | Where | Result |
|---|---|---|
| The world map in its four states, as City Streets opens it (before and after), the City Streets journey, and chapters 2 and 3 | `../../world/pictures/community-planners/town-1/sheet.jpg` | Nothing else moved. |
| Straight, 1280 by 720, from the title to the world map | `play-careful-1280-w1/sheet-from-0.jpg`, `-3`, `-6` | No faults and no page errors. |
| Careless, 1280 by 720 | `play-careless-1280-w1/sheet-from-0.jpg`, `-3`, `-6` | No faults and no page errors. |

The openings of the other chapter 1 and chapter 2 games and of Space Station were each opened once on their map, with no page errors. "Skip the ride" on the opening's world map was pressed once by itself and leads to the yard. Movement, sound and glow were not judged by a person.

**Still open.** The map in the Sky Routes opening gives every town a small sign, so Community Planners has one there too, with an empty round mark in front of its name. The site's build file does not copy this game yet, so the two must be released together, or the sign on the world map would lead to a missing page.

## Part 2 shared parts

The shared parts of Part 2 (`docs/redesign/PART-2-SHARED-PLAN.md`) were joined into Community Planners on 27 December 2026. Every sentence comes from the writers' files unchanged, and `mars-chapter/shell/part2-check.mjs` compares them word for word.

- **Rewards.** `game/rewards-data.js` holds the postcard, badge, stamp fact, career sentence, briefing and invitation in one object, `REWARDS`, with `DISCOVERIES` and `NAMES`. It loads nothing in 3D, because the Passport reads it. The pictures are in `game/rewards/`.
- **Opening.** The shared briefing card replaced the sheet on the wall of the hut. Florence's sentence W11 still stands in her band beneath it.
- **Creative play.** My Dream Neighbourhood opens with the shared invitation in each visit, with the idea of the note on the deck as its optional challenge. The note is still on the deck.
- **Ending.** The mission is complete at the end of the Square, and the stamp is settled then. The photograph, the debrief, the questions, the reveal and the goodbye go through `ending()`. `reward.js`, `finished.js` and `my-discoveries.js` are now short calls to the shared `reveal()`, `finishedChoices()` and `myDiscoveries()`. The postcard is still a photograph of the child's own neighbourhood. The Passport shows the ready-made one in `game/rewards/`.
- **No longer used.** `game/reward.css`, `game/my-discoveries.css`, `game/my-discoveries.html`, `game/ledger.js` and the pictures of the old reward in `game/proofs.mjs` belong to the old stand-ins. They were left in place because nothing was to be deleted.
- **How the game opens.** The page waits for `playerReady`, then `howToOpen()` chooses between the title, the map, the rest of the ending, the three choices, the creative play (`?open=create`) and the question about a replay (`?open=replay`). A new player is offered "Start here" once.
- **A finished mission.** The three choices, "My Discoveries" and "Replay Mission" are the shared ones. The Future Earth Explorer badge comes by itself in the reveal of the last of the eighteen missions.
- **Whole play at 1280 by 720.** The sheet is `game/pictures/part2-careful-1280-whole-2/sheet.jpg`. Its only two reports came from the old check of the opening, which looked for Florence's sentence while the briefing card was up. The check now reads the card, and the opening was played again without a fault.
- **At 1366 by 768.** Only the ending, the three choices, "My Discoveries" and the start of the creative play were played, without a fault. The whole game was not played at that size.

## Engagement round

The items are CP-1 to CP-8 and the lines for the music in `docs/redesign/engagement/BUILD-PLAN.md`. Where the plan met different code is written in `ENGAGE-NOTES.md`. Every picture is on `pictures/engage/sheet.jpg`, and the script of each level is `engage.mjs` in its folder. The records after playing by drag, by click and by doing nothing are the same as before the round in levels 1, 2, 4 and 5.

| Item | What was pictured or checked | What a person must judge |
|---|---|---|
| CP-1, pieces with weight | The piece lifts and leans in the hand, comes down, is squashed a little, sends up dust, and two coins cross to the plot. The record is the same by drag, by click and with no piece moved. | Whether the landing feels heavy, and how the landing and the coins sound. |
| CP-2, floors that snap | A floor rises into place, leaves again, and the tall frame sways. The frames drawn are the floors of the plan, also after quick moves up and down. | The clack, and whether the movement is quick enough at full speed. |
| CP-3, "Hold to build faster" | The button before and while it is held, and the building that goes on. The film ends by itself when the button is not touched, and the button is gone afterwards. | The sound of hammer and saw while it is held. The speed could only be measured on a slow page. |
| CP-4, wall, ramp and bins | Each of the three under the hand, with its own sound at every half unit in the log. | The three sounds. |
| CP-5, the Saturday of the Square | The wave, the party with both arms raised and streamers, and a Saturday without the party. | Whether the party is big enough, and its music. |
| CP-6, the clash | The ball in slow flight, the heads that follow it, the landing with leaves, and Halima's face. | Whether the slow flight reads well in movement, and the thud. |
| CP-7, the three choices | The whole play: a finished mission opens with the three choices. | Nothing more. |
| CP-8, less movement | One picture or more of CP-1 to CP-6 with less movement asked for. | Nothing more. |
| Music | The whole play logs the piece, the stage, the mood and each dip. The opening begins at stage 0 and goes to 1. The music dips before each film and becomes bright after the best result. | How all of it sounds. |

`hand.mjs` and `play.mjs` of the levels needed no change for the new timing. `play.mjs` of the joined game now also logs the music.

**The whole play at 1280 by 720 was made in three pieces.** The first run (`pictures/part2-careful-1280-engage-1/`) went from the title to the three choices and was then stopped by a time limit of two hours. The end was played again from a copy of the kept record as it stood before level 7 (`...-engage-1-end/`), to the last line and without a fault. Levels 0 to 2 were played again in `...-engage-2/`. Two faults were logged, each in one run and not in the other, and both look like the timing of the check on a slow page: two foot rings at once in level 2 in the first run, and an empty band for a moment before the briefing card in the opening in the second run. The files of the opening were not changed in this round. The files `from-2-...`, `sheet-from-2.jpg` and `sheet-from-7.jpg` in `...-engage-1/` come from attempts that began from a finished record and show nothing useful.

The own plays of levels 1 to 5 (`play.mjs --short`) passed without a fault.
