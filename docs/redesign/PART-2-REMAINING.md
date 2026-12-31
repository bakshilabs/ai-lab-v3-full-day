# Part 2 of the Mini-Game Design Bible: what is still not built

This page was written on 30 December 2026. It compares the owner's brief "Mini-Game Design Bible, Part 2" (`docs/briefs/mini-game-design-bible-part-2.txt`, called "the brief" below, with its line numbers) against what is built in the working copy. It is a reading of the documents and the code only. No game was played and no picture was taken for it.

**What was read.** The brief in full for its sections 1 to 7 and for games 1 and 2, and its headings, creative directions, badges, careers and fact topics for games 3 to 18. `docs/RELEASES.md` (the three Part 2 stages), `docs/redesign/FUTURE-UPDATES.md`, `docs/redesign/PART-2-SHARED-PLAN.md`, `docs/redesign/part-2-audit/SHARED-SYSTEMS.md` and `eco-town.md`, section 1 and the decisions of every game's `game/PART-2-PLAN.md`, and the directions of Community Planners and the six Mars games.

**What was checked in the code.** Every game's ledger was loaded and adds up to 100 in the brief's pattern (5, 5, 10 for five mini-games; 5, 5, 15 for Community Planners; Eco Town has its own fourteen events). All nineteen missions have a `game/rewards-data.js` with a badge, a career sentence, a fact and a briefing. All nineteen game pages call `offerStartHere`. `CREATIVE_WAITS` in `explorer/catalogue.js` is empty, and every game has a creative play folder. The four third-stage changes (Sky Routes, Rescue Crew, Rocket Base, Smart Port) are present in their level files. Every use of `explorer/speak.js` was listed (see "Read-aloud" below).

**What was not checked.** The rules of each mini-game were not compared with the code line by line; for those this page relies on each game's plan and notes. Nothing here says whether a thing works well, only whether it exists.

## Summary

The brief's shared systems are all built: Game 0, the mission briefing card, the Mission Debrief and three questions, the postcard with badge, stamp and fact, the Future Earth Explorer badge, the Explorer Passport, the three choices on a finished mission, creative play in all nineteen games, and child-started read-aloud. All eighteen numbered missions and Community Planners have their rewards and their ledger of 100.

What is left falls into four groups.

1. **Work with people, which no code can do.** The brief's child playtest (its stage 3), the measuring of real play time, and the revision of the facilitator and parent materials have not been done. Nobody has heard the read-aloud voice on a real laptop.
2. **Read-aloud on the games' own sheets.** Florence's band, the briefing, the debrief, the questions, the postcard's fact and the creative invitation can all be read aloud in every game. The games' own result sheets, clue cards and reports have speaker buttons in games 1 to 12 (not on every level), and have none at all in Community Planners and the six Mars games.
3. **Escalations and replays inside mini-games.** In games 2 to 12 the brief's mini-games are the built ones, but about twenty-five smaller things the brief lists were deliberately left out by each game's director "on recommendation": mostly second rounds, replay variations, a cost, and a separate final challenge. Each can be overruled by the owner. They are listed below.
4. **The owner's own exceptions**, which are not faults: Florence is never wrong, mouse only, and Eco Town keeps its six levels while Community Planners holds the brief's game 1.

## Not built

Sizes are rough: small is a day or less for one builder, medium is one builder for a few days with a review, large is a new level or a new model.

### Across all games

1. **The child playtest of the new flow (brief line 2849, stage 3).** Not done. The shared plan's decision 12 chose to build before it. Size: not building work; it needs the owner and a provider.
2. **Measuring the hour (lines 73 to 79, 2809 and 2839).** No real times exist for the 2, 45, 9, 2 and 2 minutes. Several plans say plainly that their game runs longer than the brief's hour (Wildlife Detective, Impossible Inventions) or that the debrief, questions and reveal take nearer four minutes than two (Community Planners, Mars Mayor). Size: not building work.
3. **Pilot measures (lines 145 and 2839).** Nothing records completion, core duration, friction or voluntary creative time, even in aggregate. Size: medium, and it needs the owner's word, because it touches what data is kept.
4. **Facilitator and parent materials (lines 143, 2851 and 2859).** The pilot guide and the parent page are not in this repository and have not been revised for the new timing, Game 0, read-aloud, the Passport, or chapters 2 and 3. Size: medium, for the writer, after a playtest.
5. **A shorter creative play after Game 0 (line 73).** Not built. The shared plan's decision 18 gives no clock and no shorter play, because the times are design targets. Size: small if wanted.
6. **The named early checks of the pilot's friction (line 2837):** the drag target of the sun (Eco Town, Power), the dog in the walking bus (Eco Town, School) and correcting the house colour (Eco Town, Homes). No plan or note records that these three were looked at. The School level does offer "Florence, please walk us there" after twenty seconds. Size: small to check; unknown to repair.
7. **A visual hint after repeated failed tries, in every level (line 131).** The question screens have "Give me a hint", and some levels have "Show me" or a timed helper. A general rule that every level gives a visual hint after repeated failed clicks was never audited or built. Size: medium for an audit of nineteen games, more for the repairs.
8. **Read-aloud on the games' own sheets in Community Planners and the six Mars games.** See "Read-aloud" below. Size: medium (seven games, each needs its director's list of sheets and a builder).
9. **Read-aloud proved on a real device.** `docs/RELEASES.md` says the speaker buttons "were proved with a pretend voice only". Whether pause truly resumes on Windows, and how names sound, is unknown. Size: small, but it needs a person with a classroom laptop.
10. **Recorded voices.** The brief asks only for child-started audio, which is met with the device's own voice. `explorer/speak.js` keeps an empty `clips` table for recordings (shared plan, decision 9). Size: large, and not asked for by the brief.
11. **Artwork on a machine with a graphics card (lines 2813 and 2855).** Every postcard, fact picture and badge of games 1 to 12 was rendered in the cloud without glow; the Mars badges and several fact pictures are drawn in code. The brief calls artwork a production task. Size: medium to render again on the MacBook.
12. **Proof-reading of the facts and a check of the research links (line 2855).** Not recorded as done. Eco Town's own fact (tall buildings of wood) was written "from memory" by its plan. Size: small, for the writer.

### Inside the games (each left out by the game's plan, on recommendation)

13. **City Streets: a final challenge of its own** (line 415, a run of the whole district under the child's goals). The Goal board after Morning Rush stands for it. Size: large.
14. **City Streets: the child places Florence's change in Morning Rush** (line 401). It builds itself. Size: small.
15. **Sky Routes: a final challenge separate from the fifth mini-game.** Thirty in the Sky is both. Size: large.
16. **Sky Routes: replay variations in Airspace Rule Builder and Emergency Priority** (weather rules, bird migration, sensor failures; later emergencies in bad weather or with a pad closed). These arrive only in Thirty in the Sky. Size: medium each.
17. **Sky Routes: random differences between runs of Fleet Control.** Only the closed pad changes. Size: small, and the plan argues against it.
18. **Robot Farm: other seasonal shifts on a replay of New Season Harvest** (line 689 onwards). One autumn evening only. Size: large.
19. **Wildlife Detective: "different runs can change one misleading clue"** in Case File. Size: medium.
20. **Power City: Battery Boss as the brief words it** (the child charges and discharges while keeping a reserve). The child decides when the big jobs happen; the jars work by themselves. The brief's own creative direction says to keep the storage mini-game unchanged. Size: large.
21. **Power City: "cost" in Grid Balancer; weekend, school-day and event shapes in Demand Detective; a different surprise on a replay of Blackout Challenge; the child explaining the trade-off.** Size: small, medium, large and small in that order.
22. **Festival Frenzy: look-alike acts in the first mini-game, a second bubble (music, food, sport) in The Bubble, posts to compare in Go Viral!, and a final challenge as a level of its own.** Size: small, medium, medium and medium.
23. **Impossible Inventions: a cost for parts in Frankenstein Builder, parts that turn, a heat test and an obstacle test in Crash Test (four of the brief's six tests are built), later rounds of Crazy Brief with a budget or a material, and a final score.** Size: medium, small, medium each, medium and small.
24. **Operation Surprise: a kitchen assistant, uneven paths and gusts in Cake Smuggler; Party Probability as a meter of its own.** Size: medium and small. Whether the result cards of Cake Smuggler set the routes' times side by side was never checked.
25. **Smart Port: the child defines what information each agent receives in Agent Jobs, and a harder second hour with more kinds of cargo.** Size: medium each.
26. **Rescue Crew: a real clock in Triage Desk and a road that closes in Resource Board.** Size: medium each.
27. **Rocket Base: the child says why speed was not the goal in Abort Drill; a first warning in T-Minus 60 that differs from child to child** (the second warning comes only on a later run). Size: medium and large.
28. **Community Planners: "heat-loss" and "housing types"** in the ledger of its first mini-game are not modelled. Size: medium.
29. **Mars Mayor: the tram rule of Resident Revolt is not the rule that is followed too literally in the next mini-game** (a new water rule is used first). Size: large, because nine rules would each need their own morning.

### Small things left over from the Part 2 work itself

30. **Pending edit 5 of `concepts/game/creative/PENDING-EDITS.md`** (a shared style rule for a canvas inside a shared sheet) still waits. Size: small.
31. **Eco Town's farewell still says "The next town opens next week".** Size: small, for the writer.
32. **Known faults of the three Part 2 releases** are the first three sections of `docs/redesign/FUTURE-UPDATES.md`. None of them is a missing part of the brief.

## Built differently from the brief

### By the owner's exceptions

1. **Florence is never wrong, incomplete or unsure.** Game 0 does not use "Sometimes I get things wrong" or "It can get things wrong"; it is built round "an AI works only from what it is told and what it can measure" (`concepts/start-here/`, shared plan section 7). In every game where the brief gives Florence a mistake, a confidence or a narrow first answer, another machine has it: Spotter, the Tracker and Buoy 3 (Wildlife Detective), Fern and Drip (Robot Farm), the Forecaster (Power City), Tip (Festival Frenzy), Popper (Impossible Inventions), Nook (Operation Surprise), Tally and Scout (Rescue Crew), Compass (Rocket Base), Beady (Mars Landing), Dibber (Mars Farm), Abacus (Mars Mayor). The names "Florence's Clue Chain", "Florence Goes Too Far" and "Build Florence 2.0" carry the machine's name.
2. **Six approved briefings are not word for word.** Games 5, 11 and 14 were rewritten by the writer because they suggest Florence may be wrong. Festival Frenzy and Impossible Inventions name Tip and Popper. Power City names the Forecaster (owner, 28 December: "You decide"). The brief calls briefing copy locked.
3. **Mouse only.** "Swipe the Line-up" is shown as "Pick the Line-up" and is played by flinging with the mouse or by two buttons. Sensor Vision in Cake Smuggler is pressed on and off, not held. Rocket Base's "joystick-style controls" are one stick on the screen held with the mouse. Nothing was tested for tablets or touch.
4. **Eco Town keeps its six levels.** The brief's game 1 (four mini-games, budget, badge "Town Designer", "The City That Drinks Rain", "My Dream Neighbourhood", label "Working with AI") is Community Planners. Eco Town therefore has rewards the brief does not give: its own badge and career sentence, a fact about tall buildings of wood, the label "Testing an AI's ideas", a ledger of fourteen events over six levels, a creative play "the town comes alive", and no final challenge.
5. **The Passport has nineteen places, not eighteen,** because Community Planners is in chapter 1. The Future Earth Explorer badge still needs the eighteen numbered missions only.
6. **No budget in the twelve older games.** Community Planners has the brief's coins, as the owner said for that game. Impossible Inventions has weight and brackets where the brief has cost.
7. **Laptop screens only.** The brief's "supported tablet and computer formats" (line 131) was not followed for tablets.

### For other reasons

8. **Names of mini-games.** City Streets shows "Plan the Bus Route", "Redesign the Street" and "The Shuttle Test"; Sky Routes shows "Sky Rules", "Make Way!" and "Thirty in the Sky"; Wildlife Detective shows "Night Cameras", "Follow Ripple", "Rain on the River", "The Whole Picture" and "The Case Board". These are the owner's earlier revised words or the built names. Rocket Base keeps "Go", "Wait" and "No-Go" for the brief's GO, HOLD and ABORT.
9. **The final challenge is not a separate piece in most games.** It is the fifth mini-game itself (Sky Routes, Robot Farm, Power City, Operation Surprise, Smart Port, Rescue Crew, Rocket Base), a part of it (Festival Frenzy, Impossible Inventions), or the Goal board (City Streets). Wildlife Detective has more than the brief: The Rescue Plan is a level the brief does not have, joined to a new three-line case report.
10. **Scores are shown without figures.** Sky Routes' flight score is five wing marks. Impossible Inventions' final score is the rosette's words. Discovery Points are never shown as a number or a word, as the brief also asks.
11. **Recap questions.** The brief gives three prompts for each game. Festival Frenzy, Impossible Inventions and Eco Town keep their own three questions, which their plans say cover the same ideas. Sky Routes, Wildlife Detective, Power City, Smart Port and Rocket Base had one or two questions replaced to match the prompts. Mars Base uses the brief's own words.
12. **Passport concept labels** are the writer's plainer versions of the brief's (for example "People watching over machines" for "Autonomy and human oversight"). The brief calls its labels suggested.
13. **Postcards.** Most are one ready-made picture for every child, rendered from the game's scene. Some are the child's own (Eco Town, Impossible Inventions' photograph, Community Planners, several Mars games), and some are in the child's colour or emblem (Power City, Festival Frenzy, Rocket Base). All keep one postcard for each mission.
14. **Creative play does not start from the child's finished mission in most games.** The brief asks that a replay preserve the earlier creative world "unless the child explicitly chooses to replace it" (line 87). Only Eco Town, City Streets and Community Planners start from the mission and so ask that question; the others are their own world, so the question never arises.
15. **Creative play, game by game, where it is narrower than the brief's direction.** Festival Studio: stands only change places with each other, and three visitors, not four. Street Studio: only the mission's stock of strips. Port Builder: a new dock beside the port, one carrier, no lorries. Light Up My Island: a new small island, not the city; it adds a hot rock station. My Robot Farm, My Nature Reserve, Surprise Party Studio and Flight Playground start from a fixed place. Drone Playground has no other craft. My Rescue Command Centre does not customise the resource pieces. Each had one review round only.
16. **Order of the ending.** It follows the brief (final challenge, creative play, debrief and questions, reveal), but several games keep a scene of their own inside it: the town at dusk (Eco Town), "Who decides?" (Sky Routes), the walk at dawn (Wildlife Detective), Nook forgetting the clues (Operation Surprise), the lanterns (Rescue Crew). In Operation Surprise the three choices show one step later, when the game is next opened.
17. **Discovery triggers.** Most ledgers map the brief's events to the built play. A few triggers are admitted to be looser than or different from the brief's wording: three in Robot Farm, three in Rescue Crew, two in Power City, Go Viral!'s three in Festival Frenzy, two in Operation Surprise, and two easy ones in City Streets.
18. **The jobs screens are gone** in all twelve older games, replaced by the one career sentence, as the brief asks. This also removed things the owner had approved earlier (three jobs with plain sentences).
19. **Who a new player is.** On Cloudflare a per-learner box in the browser, from the learner id the server already gives (`explorer/player.js`). On GitHub Pages one browser is one player. There is no "I am someone else" screen. The brief asked for this to be confirmed before coding; it was decided on recommendation.
20. **Game 0 on the map of Mars** is reached through the Passport only, not by a sign. A leader opens it with `?start-here` on any game's address.
21. **Read-aloud uses the device's own voice,** never an online voice, so the quality differs between computers and no button shows where a device has no allowed voice.

## Read-aloud: where the speaker buttons are and are not

This was checked by listing every import of `explorer/speak.js` and every call of `speaker(`, `speakable(` and `bandSpeaker(`.

**In every game and in Game 0,** through shared code:

- Florence's band (`level-kit/shell.js`, line 61, `bandSpeaker`). Every level of all nineteen games and Game 0 loads this file, directly or through `level-kit/stage.js` or the game's own shared file. The instruction pages of `instruct/instruct.js` show their words in this band, so they are read by the same button; `instruct.js` has no button of its own.
- The mission briefing card (`explorer/briefing.js`).
- The Mission Debrief board and each question sheet (`debrief/debrief.js`, lines 62 and 103).
- The back of the postcard and the creative invitation's challenge (`explorer/reveal.js` and `explorer/creative.js`, through `voice()` in `explorer/sheet.js`).

**Not anywhere:** the discovery slip (by decision), the Passport's own sheet apart from Florence's band, and the three choices.

**The games' own sheets** (result cards, clue cards, reports from a machine), which the shared plan's section 6.2 asks each director to list:

| Game | Own sheets with a speaker button | Levels or parts with none |
|---|---|---|
| Game 0 | The clue card and the offer sheet | none found |
| Eco Town | Every result card, in all six levels (`game/level-extras.js`) | none found |
| City Streets | Opening, Redesign the Street, Morning Rush | Traffic Detective, Plan the Bus Route, The Shuttle Test, Street Studio |
| Sky Routes | Levels 1 to 5 | Opening, closing |
| Robot Farm | Crop Doctor, Water Predictor, Harvest Supper, the eye card | Opening, Training Table, Weed Hunt, New Season Harvest |
| Wildlife Detective | Levels 0 and 2 to 6 | Night Cameras, The River at Dawn |
| Power City | Levels 1 to 5 | Opening, closing |
| Festival Frenzy | Levels 2 to 5 | Opening, Pick the Line-up, finale, Festival Studio |
| Impossible Inventions | Levels 2 to 5 | Opening, Crazy Brief, The Prize-Giving, Invention Workshop |
| Operation Surprise | Nook's Clue Chain, and the shared hat, slip and Sensor Vision cards used by other levels | No button of their own in levels 1, 2, 4, 5, 6 and the Party Studio |
| Smart Port | Agent Jobs, Crane Scheduler, Hand-off Debugger, Port Rush | Opening, Container Sort, closing, Port Builder |
| Rescue Crew | Levels 1 to 6 and the valley's cards | Opening, Command Centre |
| Rocket Base | Levels 0 to 6, speech bubbles included | Flight Playground |
| Community Planners | none | every level |
| Space Station | none | every level |
| Mars Landing | none | every level |
| Mars Base | none | every level |
| Mars Farm | none | every level |
| Mars Signal Crisis | none | every level |
| Mars Mayor | none | every level |

A level in the right-hand column may simply have no sheet that needs a button; only its director's list can say. For Community Planners and the six Mars games no such list was ever made: their directions were written before read-aloud existed and say to "leave room".

## Game by game, in brief

"As written" below always means with Florence never wrong.

| Game | Briefing | Mini-games | Final challenge | Creative play | Questions | Postcard, badge, stamp, fact, career | Read-aloud on own sheets |
|---|---|---|---|---|---|---|---|
| 0 Start here | Built; Florence's script changed (owner) | Four steps built as seven scenes | not applicable | not applicable | none, as the brief says | none, as the brief says | Built |
| 1 Eco Town | Own briefing, from the writer | Six levels kept (owner); the brief's four are in Community Planners | None | "The town comes alive", not the brief's | Own three, kept | Built, with its own titles and fact | Built |
| Community Planners | The brief's game 1 | As written, with coins; two ledger words not modelled | As written | My Dream Neighbourhood | The brief's | The brief's game 1 rewards | Not built |
| 2 City Streets | As written | Built; three names differ; the change builds itself in Morning Rush | The Goal board stands for it | Street Studio, narrower | As redesigned on 10 December | As written | Three of six parts |
| 3 Sky Routes | As written | Built, with stage 3's score, restricted area, market day and "Pause"; replay variations of mini-games 3 and 4 not built | Same as mini-game 5 | Drone Playground | Third replaced to match | As written | Levels 1 to 5 |
| 4 Robot Farm | As written | Built; no second season on replay | Same as mini-game 5 | My Robot Farm, from a fixed patch | Three, one for each prompt | As written | Three levels |
| 5 Wildlife Detective | Writer's version (owner) | Built; case report added; no changing clue | The Rescue Plan, not in the brief | My Nature Reserve | Third replaced to match | As written | Most levels |
| 6 Power City | Names the Forecaster | Built; Battery Boss differs; no cost; one storm | Same as mini-game 5 | Light Up My Island, a new island | Two replaced to match | As written | Levels 1 to 5 |
| 7 Festival Frenzy | Names Tip (owner) | Built; mouse, not swipe; no look-alikes, second bubble or posts | Second part of Fake Out! and the light show | Festival Studio, narrower | Own three, kept | As written | Levels 2 to 5 |
| 8 Impossible Inventions | Names Popper (owner) | Built; no cost, four tests of six, no score in figures | Inside mini-game 5 and the ride | Invention Workshop | Own three, kept | As written; postcard is the child's photograph | Levels 2 to 5 |
| 9 Operation Surprise | As written | Built; Nook for Florence; press, not hold | Same as mini-game 5; any ending completes | Surprise Party Studio | Meet the prompts | As written | Shared cards and one level |
| 10 Smart Port | As written, shown later in the opening | Built, with stage 3's running clock; no choice of information, no harder hour | Same as mini-game 5 | Port Builder, a new dock | First replaced to match | As written | Four levels |
| 11 Rescue Crew | Writer's version (owner) | Built, with stage 3's running clock; no clock in Triage Desk, no closing road | Same as mini-game 5 | My Rescue Command Centre | The brief's three | As written | Levels 1 to 6 |
| 12 Rocket Base | As written | Built, with stage 3's live drill and second warning | Same as mini-game 5 | Flight Playground | Third replaced to match | As written | Levels 0 to 6 |
| 13 Space Station | As written | As written, by its direction | As written (level 6) | Space Station Studio | By its direction | As written | Not built |
| 14 Mars Landing | Writer's version (owner) | As written; Beady for Florence | As written | Expedition Studio with album | By its direction | As written | Not built |
| 15 Mars Base | As written | As written | As written | Mars Base Studio | The brief's own words | As written | Not built |
| 16 Mars Farm | As written | As written; Dibber for Florence | As written | Greenhouse Studio | The brief's | As written | Not built |
| 17 Mars Signal Crisis | As written | As written, in real time | As written | Network Builder | The brief's | As written | Not built |
| 18 Mars Mayor | As written | As written; Abacus for Florence; the handoff into mini-game 4 differs | As written | My Mars City | The brief's | As written | Not built |

For games 13 to 18 and Community Planners, "as written" rests on each game's `DIRECTION.md` and `game/NOTES.md`, on the ledgers, the rewards data and the level folders, and not on a reading of each level's code.

## The brief's delivery sequence

- **Stage 1, the audit:** done as a written comparison (`docs/redesign/part-2-audit/`), for the twelve games that existed. "Baseline current child playtime" was not done.
- **Stage 2, the shared parts and creative play in games 1 and 2:** done and released on 28 and 29 December 2026.
- **Stage 3, the child playtest:** not done.
- **Stage 4, all games and the revised materials:** the games are done; the facilitator and parent materials are not.
