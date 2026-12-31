# Eco Town: releases

Each build carries a version, the commit it was built from and the date. They show at the foot of the game's menu. Feedback should quote them. The version number is in `games/ecotown/package.json`.

## Small faults repaired after the three Part 2 releases (30 December 2026; released 31 December 2026)

Released to both sites on 31 December 2026 after fifteen changed games (Eco Town, City Streets, Sky Routes, Robot Farm, Wildlife Detective, Power City, Festival Frenzy, Impossible Inventions, Operation Surprise, Smart Port, Rescue Crew, Rocket Base, Space Station, Mars Base and Mars Farm) each passed a whole play on the built site in the cloud copy at 1280 by 720, with the ending again at 1366 by 768, and the main session had looked at each contact sheet (`game/pictures/small-faults-site/sheet.jpg` in each game). Glow was off and the browser drew in software, so movement, sound and glow were not judged. Mars Base was played in two parts, and its postcard was not seen with the stamp. Small things seen and left: in Sky Routes the marks for late flights in question 2 wrap to a second line and the "Make Way!" sign runs a few pixels off the left edge of the last night map at 1366 by 768; in Rocket Base a row of cards covers the last lines of two cards on the result screen of T-Minus 60; in Operation Surprise the cake box is hard to see against the garden wall.

The small faults that the releases of 28, 29 and 30 December 2026 had left open were repaired in the working copy. For each game and for the shared parts a design agent that did not build it wrote a plan ("Small faults: repair plan (30 December 2026)" in `PROUD-PLAN.md`), and a builder carried it out ("Small faults carried out (30 December 2026)" in `NOTES.md`). None of this is on the live sites. What is still open is the first section of `docs/redesign/FUTURE-UPDATES.md`.

- **The shared parts:** Florence now says a sentence in her band while the three choices and the replay question are up. The words under the Passport's round button on the maps are larger and have a full dark edge. The speaker button is called "Pause the reading" while it reads, and it keeps its picture of a loudspeaker, so that it cannot be taken for a game's own "Pause". The sign of the next town is larger and its words no longer run together. While the map rises, only the sign of the town the child comes from shows.
- **Eco Town:** the farewell no longer says that the next town opens next week. The river meter in Land shows its bar during the rain. The Food sign no longer lies under a button on the map.
- **City Streets:** the journey says "You have finished Eco Town" only when Eco Town is finished on that device.
- **Sky Routes:** "Your first flight" can be read on the night map, the flight report no longer hides the aeroplanes' way in, the third question's answers take two lines, and the Depot's market sign is clear of the aeroplane. In the Drone Playground "Take off" no longer stops the sky halfway, and the landing column is in the picture. "Florence's three questions" keeps its turning outline under the pointer.
- **Robot Farm:** the shaded soil in My Robot Farm is lighter and its dark band is gone, the card for a tie shows both examples, and the briefing card no longer hides the faces of Pip and Nell.
- **Wildlife Detective:** in My Nature Reserve the owl sits on a low stump where every camera place but one shows it whole, the kingfisher comes to a second place by day, and the night photograph shows the owl. Question 3 no longer shows lamps on Buoy 3, the postcard's kingfisher stands nearer the middle, and the row of temperatures shows only the newest mark for each place.
- **Power City:** the third light is called "Purple" everywhere, and the check script accepts the briefing that names the Forecaster.
- **Festival Frenzy:** watchers stand at the stand on the Big Board in Festival Studio, the kind sign beside a hovered name stands on a cream disc, and the shoe marks fit on the visitors' cards.
- **Impossible Inventions:** the close look in the Invention Workshop shows the whole machine, large and in the middle, and the white words at the top of Idea Storm can be read.
- **Operation Surprise:** the record player can be seen in the Surprise Party Studio, the invitation picture shows violet balloons only, the gift tags on the house map are clear, and the finished map has a sentence of its own.
- **Smart Port:** the two buttons in Hand-off Debugger stand clear of the result cards, Florence's sentence about the pause comes back after an hour is worked while paused, and Port Builder has one sentence for each view.
- **Rescue Crew:** in Override Room every tick or cross stands with its label. In Crisis Command the Map Room has a clock, and the two sentences after a closed slip wait for "Next". The sentence under the trade-off cards no longer crosses the fold of the book, a floor place in the Call Room moved into view, Captain Ife's face is clear of the briefing card, and the cards in Resource Board no longer lie on each other.
- **Rocket Base:** the pad camera shows the hatch larger, "All six games finished" shows only when it is true, an opened card in Navigation Malfunction grows at once, the small "No-Go" card stays on one line, the ring round Tick's checklist no longer cuts "Tested to here", and the mark under the rocket can be seen over grass.
- **Mars games:** Space Station uses the shared words for keeping the postcard and for the replay question. Mars Base's closing question has a shade behind it. In Mars Farm the first storm card stands beside the map button.

**What was checked after the repairs (30 and 31 December 2026, in the cloud copy).**

- `node build.mjs` finished with 1517 files in the nineteen games, and 19 of 19 missions are ready for the Passport.
- All 639 unit tests pass, and `explorer/done-agree.mjs --strict` found 0 disagreements in 20 records.
- Power City's levels 2 to 6 were played at 1280 by 720 from its own files, which finishes the whole play that its builder could not finish. Every level ended with 0 problems and 0 page errors. Level 5, Blackout Challenge, stopped in its first try, because a press on "Ask the Forecaster again" had no effect and the script presses it only once. The button could still be pressed in the picture. The second try passed.
- On the built site, the first pages of the twelve games and of Space Station, Mars Base and Mars Farm were opened at 1280 by 720 and pressed through to the first screen where the child has something to do. All fifteen reached it with 0 page errors and no missing files. The only failed request was Eco Town's `/api/heartbeat`, an address that only the live Worker answers. This was a short check and not a whole play, so none of the games has been played whole on the built site since the repairs.

## Part 2, third stage: the brief's own changes inside Sky Routes, Rescue Crew, Rocket Base and Smart Port (30 December 2026)

Released to both sites on 30 December 2026 by pull request 37 (`main` at `f60c0f83`). On the live GitHub Pages site the four games' first pages opened in a browser with no page errors and no missing files; on Cloudflare the deploy finished and the four addresses answer, but nobody has opened a game there with a join code. It is the last stage of "Carry out the remainder of the brief" (owner, 27 December 2026), released under "Release it when you are ready". The plans of the other eight of games 1 to 12 name no such changes.

- **Sky Routes:** Pilot Licence has the aeroplanes' way in (a place drones keep out of), a fourth ring and five wings as the flight score; Landing Pads has a market day, when the Depot is full; Thirty in the Sky has "Pause"; the third question is new (when a person needs to step in).
- **Rescue Crew:** in Crisis Command the station clock now runs by itself, with "Pause" and "Carry on", a warning before a quarter of an hour ends, and a sentence when a slip closes without an answer. The sheets have speaker buttons.
- **Rocket Base:** Abort Drill ends with a live drill of three alarms, each with less time; T-Minus 60 has a second warning (a hatch sensor) on which "Go" can be the right decision; the third question is new; the sheets have speaker buttons.
- **Smart Port:** Crane Scheduler has a clock that works the hour by itself, with "Pause" and "Carry on" ("Go back one hour" is gone); the first question is new (why a team of specialists); the sheets have speaker buttons.
- **How it was made and checked:** an Opus builder built each game's changes from the writer's sentences, an independent Fable design agent judged them from pictures ("Part 2 stage 3" in each `game/PROUD-PLAN.md`), and a builder carried the repairs out. Each of the four games then passed a whole play on the built site at 1280 by 720, with the ending at 1366 by 768, with no page errors and no missing files; the plays were in joined parts and mostly without glow. Contact sheets are `game/pictures/part2-stage3-site/sheet.jpg` in each game. Unit tests: 639 pass. Nobody has judged the pace of the new clocks, the sound, the voice or the movement.
- **Known small faults** are in the first section of `docs/redesign/FUTURE-UPDATES.md`.

## Part 2, second stage: creative play in games 1 to 12, and Eco Town's and City Streets' postcards (29 December 2026)

Released to both sites on 29 December 2026 by pull request 36 (`main` at `7bae5116`). It is the second stage of "Carry out the remainder of the brief" (owner, 27 December 2026), released under "Release it when you are ready". On the live GitHub Pages site eight changed pages were opened in a browser with no page errors; on Cloudflare the deploy finished and the new addresses answer, but nobody has opened a game there with a join code.

- **Eco Town and City Streets** now have the mission briefing card, the completion postcard, the role badge with its career sentence, the Discovery Stamp with a fact, and the three choices "Continue Creating", "Replay Mission" and "My Discoveries". Eco Town's six levels are unchanged.
- **Every one of games 1 to 12 has its creative play**, opened by "Continue Creating" and from the Explorer Passport: Eco Town (the town comes alive), City Streets (Street Studio), Sky Routes (Drone Playground), Robot Farm (My Farm), Wildlife Detective (My Reserve), Power City (Light Up My Island), Festival Frenzy (Festival Studio), Impossible Inventions (Invention Workshop), Operation Surprise (Surprise Party Studio), Smart Port (Port Builder), Rescue Crew (My Rescue Command Centre) and Rocket Base (Flight Playground). Nothing in creative play is a test, and Florence is never wrong in it.
- **The replay question** ("Do you want to play the whole mission again?") now hides the three choices behind it, in every game.
- **Repairs found by the plays:** in Impossible Inventions' Crash Test a child could lose the "Next" button for good by pressing a test control too early; in Operation Surprise's Surprise Countdown Nook's words were cut off in one small result picture.

**How it was made.** For each game an Opus builder built the creative play from the game's `PART-2-PLAN.md`, a Fable design agent that did not build it judged it from pictures ("Part 2 stage 2" in each `game/PROUD-PLAN.md`), the writer supplied the words (`game/PART-2-WORDS-WRITTEN.md`) and a builder carried the plan out once ("Part 2 stage 2 review carried out" in `game/NOTES.md`). One round only.

**What was checked.** Each of the twelve games was played on the built site at 1280 by 720 from its first screen to the map, with the ending and creative play again at 1366 by 768, with no page errors; one contact sheet for each game is in `game/pictures/part2-stage-b/sheet.jpg`. On this slow machine most games were played in joined parts on one device record, not in one sitting, and often with the glow off. Power City's island could not open on the first build because `game/rewards/station.js` was not copied; `build.mjs` was corrected and the island then opened on the built site, but Power City's whole play had run on a copy with that file added. The Crash Test and Surprise Countdown repairs were opened on the rebuilt site without a new whole play. 639 unit tests pass and `explorer/done-agree.mjs --strict` passes.

**On Cloudflare** the reward pictures of Eco Town and City Streets also come from Workers KV.

**Not in this stage.** The brief's own mini-games, where they differ from the built ones, are not started.

**Known faults.** These are listed in `docs/redesign/FUTURE-UPDATES.md`, first section. Movement, sound and glow have not been judged by a person.

## Part 2, first stage: Game 0, the Explorer Passport and each game's postcard and badge (28 December 2026)

The owner said on 27 December 2026 "Carry out the remainder of the brief" and "Release it when you are ready". This is the first stage of that work, complete in itself.

- **Game 0, "Start here"**, is a five-minute introduction to Florence. It opens from the world map, and each game offers it once to a new child.
- **The Explorer Passport** opens from the world map, the map of Mars and the start page. It shows each finished mission with its postcard and badge.
- **Games 3 to 12** (Sky Routes to Rocket Base) each have a mission briefing card, a completion postcard, a role badge with one career sentence, and a Discovery Stamp with a fact on the back of the postcard for a child with 75 or more discoveries. The old jobs screens and separate fact cards are gone. A finished game offers "Replay Mission" and "My discoveries".
- **The six Mars games and Community Planners** use the shared briefing card, reveal, three choices and read-aloud.
- **Read-aloud** is started by the child with a speaker button.
- **Power City's briefing** names the Forecaster as the one who guesses (owner, 28 December 2026: "You decide").
- **Wildlife Detective** has the "Case file" and a new third question. **Sky Routes** opens with a title screen.

**What was checked.** Every changed game was played whole on the built site at 1280 by 720 with no page errors and no missing files (`docs/redesign/part-2-join/release-check/`, three reports and a contact sheet for each game). Nine faults found by those plays were repaired afterwards (`release-check/repairs/` and `release-check/replay/`); the repaired places were pictured from the source, and no game was played whole again after them. 639 unit tests pass.

**On Cloudflare** the reward pictures of games 3 to 12 are served from Workers KV, like the Mars games, to keep the Worker script under its size limit.

**Not in this stage.** Eco Town and City Streets have no postcard or badge yet and show as empty places in the Passport. The creative play of games 1 to 12 is not built, so "Continue Creating" is offered only in the Mars games and Community Planners. The brief's own mini-games, where they differ from the built ones, are not started.

**Known faults.** Wildlife Detective's water shows black blotches on a machine without a graphics card; nobody has seen it on a real one. In Rescue Crew's Override Room a sentence saying "in time" can stand beside a cross, because the mark is for using the evidence and its label is not shown; this needs a design decision. Whole plays at 1366 by 768 were run only for endings. Smaller faults are listed in the three reports.

## Community Planners and the six Mars games join the site (27 December 2026)

Released to both sites on 27 December 2026 by pull request 34 (`main` at `177d3d8a`). The owner said on 27 December 2026: "Prepare and release without my review".

- **Community Planners** is a new game that follows Eco Town. It has no part number. The changed world map that shows it went live with it.
- **Chapter 3, "Build on Mars"**, is parts 13 to 18: Space Station, Mars Landing, Mars Base, Mars Farm, Mars Signal Crisis and Mars Mayor, with the map of Mars.
- **The start page** shows nineteen games in three chapters (`docs/redesign/START-PAGE-NINETEEN-PLAN.md`; words in `docs/redesign/START-PAGE-WORDS-PARTS-13-18-AND-PLANNERS.md`).
- **The held work of 21 December** went live with it: the start page for twelve games, the two repairs in the shared code, and the small faults of games 7 to 12.
- **Cloudflare.** The seven new games and the Mars chapter's shared files are served from Workers KV and not from inside the Worker script, which would have been too big with them (12.0 MB compressed against 7.8 MB now). `worker/deploy.mjs` uploads those folders (`KV_GAMES`) and `worker/router.js` serves them (`KV_GAME`) with the same session rule and headers as the other games. The router also lets through the start page's pictures in `img/home/tiles/twelve/` and `tiles/nineteen/`. A later game that is added to the site must be added to both lists, or the script grows again.

What was checked. The site builds and no published file differs from its source. All 638 unit tests pass. On the built site, served locally, each of the seven new games passed a whole play at 1280 by 720, and the start page, all nineteen cards and both maps passed their checks; the record is `docs/redesign/RELEASE-CHECK-NINETEEN.md`. After the deploy, on the live Cloudflare site the start page answers and says nineteen games, every picture of the strip loads, `/assets/x.js` answers 403 and `/admin` redirects to Cloudflare Access.

Still open:

- Nobody has opened a new game on the live Cloudflare site with a join code. Without a code every game address shows the join page, so the serving of the seven games from Workers KV has been proved only by tests against a pretend store. The owner, or anyone with a code, should open one Mars game and Community Planners there.
- Movement, sound and glow have not been judged by a person in any of the seven games.
- On the Community Planners card of the start page, the island's front corner and two turbine tips run off the screen, as on Eco Town's card.
- The known small faults of the Mars chapter are in `docs/redesign/concepts/mars-chapter/chapter-play/REPAIRS-DONE.md`.
- This release also carries new shared files for the remainder of Part 2 (`concepts/explorer/`, `concepts/start-here/`, `concepts/game/creative/`, `concepts/city-streets/street-studio/`). No game uses them yet.

## Games 7 to 12 join the site as parts 7 to 12 (prepared 17 December 2026)

Released to both sites on 17 December 2026 by pull request 33 (`main` at `e5e867ed`). The GitHub Pages workflow finished with success and the Cloudflare Worker `ecotown-future` was deployed from the same files. After the release the live GitHub Pages start page and each of the six new games were opened in a browser at 1280 by 720, with no page errors and no missing files; on Cloudflare the start page showed the new opening sentence and the six game addresses answered. No new game has been played whole on the live sites.

The owner said on 17 December 2026: "can we save notes for future updates that can be made and get everything pushed to cloudflare and github, and get the new games added to the cloudflare landing page." This release puts the six games of chapter 2, "Bring the City to Life", on both sites, after the six games of chapter 1.

- The start page has twelve cards. After Power City come Festival Frenzy (part 7, id `festival`), Impossible Inventions (part 8, `inventions`), Operation Surprise (part 9, `surprise`), Smart Port (part 10, `port`), Rescue Crew (part 11, `rescue`) and Rocket Base (part 12, `rocket`) in `games/ecotown/game/js/series.js`. Each card opens `eco-town/concepts/<game>/game/index.html`. Their icon, blurb, "how" lines, talk questions and jobs were written by the Sonnet 5.5 writer (`docs/redesign/START-PAGE-WORDS-PARTS-7-12.md`) and were copied in without change.
- A card shows "✓ Done" when its game's closing level (level 6) has ended on this device, and "▶ Carry on" when at least one of its levels has ended. Each game's own record is read: `festival.game.v1`, `inventions.game.v1`, `opsurprise.game.v1`, `smartport.game.v1`, `rescuecrew.game.v1` and `rocketbase.game.v1`. These are the same tests the world map uses (`docs/redesign/concepts/world/state.js`).
- `games/ecotown/build.mjs` copies each game as games 4 to 6 are copied: its `game` folder, its shared place (`ground`, `yard`, `house`, `port`, `valley`, `base`) and every level folder. Pictures, notes, plans, demonstration pages, scripts and hidden backup files are left out. The shared folders they also load (the level kit, the pressable effects, the debrief, the discoveries, the instructions, the world files, the music and City Streets' journey and district) were already published.
- The island behind the start page has a camera view for parts 1 to 6 only. While a chapter 2 card is in the middle of the screen, the island keeps Power City's view (`js/home/hub.js`), so no missing picture is asked for.
- The new games need a join code like every other page, because the Worker lets only the start page and its own files through without one. Nothing under `games/ecotown/worker/` was changed.

What was checked. The unit tests pass (632 of 633; the one failure is the timing test "predict is fast" on a busy machine). On the built site, served locally, the start page showed all twelve cards in order at 1280 by 720 and at 1366 by 768, every card inside the window, with no page errors and no missing files. `games/ecotown/game/tools/done-ticks.mjs` passed for all twelve cards: none is Done with nothing stored, all twelve show "✓ Done" when every game is finished, and parts 2 to 12 show "▶ Carry on" when every game is part-way. For each of the six new games, its card on the start page opened the game, the opening level's title screen showed "Start", and a click on Start began the opening. The map was then opened by the game's own `?map=0` address (the opening counted as played, because playing each opening to its end was not part of this check), and a click on the first mini-game's sign on the map opened that level. There were no page errors and no missing files in any of the six games. The world map inside the games already opens the chapter 2 games at their built addresses (`docs/redesign/concepts/world/state.js`), so nothing there was changed. Each game had already passed its whole plays in the cloud copy before this release (`docs/redesign/GAMES-7-12-FINAL-CHECKS.md`), but Impossible Inventions, Smart Port and Rescue Crew were repaired after their checks and have not been played whole since.

Still open:

- Movement, sound and the turning outline round the next button have not been judged by a person in any of the six games. The cloud machine has no graphics card, so nobody has seen these games move at full speed or heard them.
- The start page's opening sentence still names only the first six games, and nothing on the page says where chapter 2 begins. Both are listed for the writer in `docs/redesign/START-PAGE-WORDS-PARTS-7-12.md` under "Still needed".
- The picture strip on the start page still shows only pictures of Eco Town's levels.
- In Impossible Inventions, Smart Port and Rocket Base, the fact card after the three questions covers Florence's band, so her sentence is cut off ("Thank you. Those were my thre…").
- Florence's band is empty while the world map's ticks pop in.
- In Smart Port, the Port Board and box 07 cannot be clicked on the port map. The discovery slip covers a result line in Agent Jobs, Florence's band grows very tall in Agent Jobs and Crane Scheduler, a picture on a card in Port Rush is an empty grey box, and the sentences under the Mission Debrief's cards touch the cards' edges.
- In Operation Surprise, the night map after the party still says "Nook has 0 clues. Nook tells Dad at 12.", one result sentence says "Nook tells at 12" without "Dad", and in one ending Florence speaks of Juno's hands on her hips while the table hides them.
- In Rocket Base, the dashed ring round Kestrel in the opening runs through a speech bubble and the title, Kestrel leans strongly left and is cut off in the third view of the lift-off at 1366 by 768, and Florence's sentence about the white trail stays while the world map and the night sky show.
- In Impossible Inventions, Juno's speech bubble covers the third rule on the brief card in Frankenstein Builder, and Juno stands behind the name board at the end.
- In Rescue Crew, a close-up's caption lies over a result card in Triage Desk, white words over bright snow are faint in Search Drone, and a slip hides "On time: 12 of 12." in Crisis Command.
- In Festival Frenzy, Ines's result block sits against the "Walk with Wren" button, and the label "3 in 4 new" reaches the right edge in The Bubble.
- The title screens show large plain white clouds in the cloud copy; this is probably the missing graphics card.
- Two play scripts are out of date: Rocket Base's careless route and T-Minus 60's `--again`. These are faults of the scripts, not of the games.
- Each game's `QUESTIONS.md` holds what its builders could not decide. The full list of what the final checks saw is in `docs/redesign/GAMES-7-12-FINAL-CHECKS.md`.

## The improvement backlog for games 4 to 6 (released 16 December 2026)

The owner supplied the improvement backlog for Robot Farm, Wildlife Detective and Power City on 12 December and said "You decide" to the plans' recommendations. This release carries those plans out (`docs/redesign/BACKLOG-4-6-SHARED-PLAN.md` and `BACKLOG-PLAN.md` in each game's `game` folder).

- Shared by the games: each of the three games begins with a title screen and one "Start" button; the world map shows earlier games as finished, opens all six towns and holds the "AI Lab start page" button; the one round map button is the same in every game; instructions are pages the child moves through with "Next" and "Back"; the child collects "discoveries" in "Florence's discovery glass", with a fact card, and never sees points or a number.
- Robot Farm: Training Table gains the peppers, the muddy crops stay, and the fact card comes inside Harvest Supper after the three questions.
- Wildlife Detective: the "Case file", reasons on the Case Board, findings that count for two ideas, and a new question in place of the Buoy 3 question.
- Power City: the Old Engine burns oil, questions 2 and 3 are new, "Jars wasted" is gone, and Grid Balancer has "Pause".
- Three faults found by the release check and repaired in Robot Farm: the fact card in Harvest Supper had no styles, so "Keep the card" ran off the window; the three-line "Send Fern down the next row" button in Crop Doctor sat partly under Florence's band; and at 1024 by 768 "Next" and Florence in Weed Hunt went two pixels past the bottom of the window (on screens 1100 pixels wide or less the band may now grow, so the picture there is about 15 pixels shorter).

What was checked. Every route of the release check in section 7 of the shared plan passed on the built site for all three games, with no problems counted: the straight play, the careless play, the questions, the closings, the records, the mistakes, the other choices and the screen sizes, at 1280 by 720 and at 1366 by 768. The plays ran in the cloud copy, where the picture is drawn slowly; all the other failures on the way were the play scripts looking before the slow page had answered, and they were repaired by waiting, not by removing checks. Claude looked at the contact sheets. The unit tests pass (632). The start page, the world map and the first screen of each of the six games open on the built site with no page errors.

Still open:

- Some Robot Farm routes (careless, questions, extras, closings, mistakes 1 and 2) passed before the Crop Doctor and Weed Hunt repairs and were not run a second time; the routes run after the repairs passed.
- Harvest Supper's book sometimes needed a second click to turn in the screen-size route on the slow cloud machine. It may be the slow machine; it is worth one look by a person.
- Wildlife Detective: the "My detective notebook" label is a pill although it only tells, and the summary box has an outline and a shadow; the yellow "Day 1/13/21" boards and the yellow "Clear the weed" card on the rescue result may not be pressable. These are points for a design agent.
- Sky Routes: the "Send parcels here" sign in Landing Pads probably slides about five pixels sideways under the pointer. A read of the code found no pressable thing in Power City or Sky Routes that jumps away from the pointer.
- Eco Town, City Streets and Sky Routes were not played whole again for this release; only their first screens were opened.
- Movement and sound in all the games still need a person to play.

## The remaining issues of the questions work, solved (released 11 December 2026)

The owner said "solve the issues", meaning the points still listed as open after the release above.

- Wildlife Detective: the title that the play found still showing in Follow Ripple was not a fault in the game. The title behaves there as in every other level; the play's check counted ten seconds from when the page began to load, and Follow Ripple loads more slowly because it draws five postcard pictures first. The check now counts from when the title is first seen. Follow Ripple then passed its play on the built site on the MacBook with no problems.
- Sky Routes: the taxi on the "Your path" card is a little smaller and appears further along, with a clear gap of 8.6 pixels from the emergency drone and without touching the house. With the whole sky it fades out where it is and no longer passes over the house.
- City Streets: on the question screens the child's goal card in the "Goal" frame is a plain picture with its name, with no yellow.
- Power City: when the Old Engine made one jar, Florence now says "the Old Engine made one more jar of light" (written by the Sonnet 5.5 writer).
- Eco Town was played again on the MacBook: Land, Getting around, Homes, Food and School each ran to the end with their own play scripts, and the joined game on the built site went from the start page through all six levels to the ending and the first question. The Power level's play script stopped at a press; a builder found that the script pressed before the play break's places existed (a child can place turbines), repaired the script, and ran the whole level with it in the cloud copy at double speed.
- The closings of Power City and City Streets passed again on the built site after these changes.

Still open:

- City Streets: the goal card on the Mission Debrief board itself is still the yellow card. The plain card was tried there and covered the "Bus stop" sign and a card's magnifier, so it was put back; it needs a design agent.
- Sky Routes: with the whole sky the taxi now fades where it is, because the band has no room for it to fly on. Sky Routes was not played whole again after the taxi change; only the question screen was pictured.
- Eco Town: the repaired Power play script has not finished a run on the MacBook, which went to sleep during it. The Power level's own page, opened outside the game, still ends with the words "This is the end of the trial level".
- Movement and sound in all the games still need a person to play.

## Open items of the five games' questions, resolved (released 11 December 2026)

The owner said "resolve open items". Opus builders closed the items listed under the release of 10 December, in the cloud copy, and the whole plays were run on the MacBook in a new separate folder, `AI-Lab/quiz-play` (the working branch, built there).

- City Streets: the goal cards pictured in question 1's rows are plain pictures with their names under them, with no yellow fill, box or edge. The joined game's ready-made record now carries the goals the opening writes.
- Sky Routes: question 3 was pictured for a child who did not play Make Way!, and every sentence on it is true for that child. The taxi's movement after the answer is in a series of pictures (`levels/6-closing/pictures/quiz-taxi/`). The numbers for the paths are confirmed as the level's own, and `QUIZ-RETHINK.md` has a note saying so.
- Robot Farm: every record's pictures were taken again, so question 2's window shows brown in all of them. Question 3's fourth reply (a red apple in the shadow given another label) was pictured and fits.
- Wildlife Detective: all six sets of pictures were taken again.
- Power City: the label "It made 1 jar." sits beside the Old Engine. After two other answers in question 3 the Jar Hall lights with the true number.
- All six games: when a child gives two other answers and Florence shows the one she meant, the evidence's movement (a hidden tick, a second window, a lit hall) now plays, as it does after the answer itself. This is in the shared question code and was confirmed in a picture of Eco Town's question 2 (`concepts/game/pictures/quiz-rethink/two-others-q2.jpg`).
- Whole plays on the built site on the MacBook, each with no page errors and no problems at its closing questions: City Streets (17 pictures, 10.6 minutes at three times the speed), Sky Routes, Robot Farm, Wildlife Detective and Power City (its first answers kept were 2, 1, 1 as its script expects).

Still open:

- Wildlife Detective: the whole play's own check found, in Follow Ripple at the holt, that the level's title was still on show after ten seconds. This is not from the questions work; nothing was changed for it.
- Sky Routes: where the taxi first appears its rotors touch the emergency drone's, and with the whole sky it passes over the house while fading. City Streets: the child's goal card on the poster (a toy, not a button) still has a yellow ring. These are design points for a design agent and were left as they are.
- Power City: when the Old Engine made one jar, Florence says "the last 1 jar". The words are the writer's and were not changed.
- Eco Town was not played whole again; only its question 2 was opened for the shared repair.
- Movement and sound in all the games still need a person to play.

## The three questions of games 2 to 6, thought through again (released 10 December 2026)

The owner said of Eco Town's new questions "these are good", and then "yes, think through, revise, and update the questions in the other games". For each of City Streets, Sky Routes, Robot Farm, Wildlife Detective and Power City a Fable design agent judged the three questions and wrote a plan (`QUIZ-RETHINK.md` in the game's folder), a Sonnet 5.5 writer wrote the sentences (`QUIZ-WORDS.md`), and an Opus builder built them in the cloud copy. Every question can now be answered from the evidence on its own screen, and its answers are a real decision.

- City Streets asks why people on foot were still waiting under the goal "Cars go faster", which of the cars, the bus and the van carried the most people, and what the tests tell us about the shuttle in fog. The opening now keeps which goals the child tried and what happened.
- Sky Routes asks what made the first day and the last day different, which gap between drones was both safe and on time, and what the wide path did better in Make Way!.
- Robot Farm asks which tomato ended up in the wrong crate (the one Pip was sure about), which tagged plant the muddy lettuce looked most like to Digby, and why Pip threw away the red apples in the shadow.
- Wildlife Detective asks where Spotter was very sure and mistaken, where all four kinds of evidence showed trouble, and which check told us nothing new.
- Power City asks what was the same about the two parts of the day that filled fewer jars than the Forecaster's best guess, where most of the evening's light came from, and what had really happened when the gauge said 10.
- Checked with a `quiz-check.mjs` in each game, at 1280 by 720 and 1366 by 768, with the hint showing, after each other answer and after the answer Florence is looking for: City Streets 144 pictures, Sky Routes 112, Robot Farm 72, Wildlife Detective 72 and Power City 104, with nothing cut off or overlapping and no page errors. The main session looked at a contact sheet of each game. The contact sheets are in each game's `pictures/quiz-rethink/` folder.
- In Robot Farm's second question the window "What Digby saw" was first built green, against Florence's words; it now shows what Digby's brain sees, which is brown.

Still open:

- No game was played whole on the built site after this change, and the play scripts that were changed to press the new answers were not run. Only the question screens were opened and pictured.
- City Streets: the goal cards pictured in question 1's rows have a yellow fill although they cannot be pressed.
- Sky Routes: the sentence for a child who did not play Make Way! was checked only by reading the code; the taxi's movement after the answer is in no picture. The numbers for the paths come from the level's own model and differ a little from the plan's.
- Robot Farm: the pictures of question 2 for a child with no record and with a mixed record still show the window as first built; only the sample record was pictured again.
- Wildlife Detective: in five sets of pictures the marks after the answer show their earlier position. Power City: the label "It made 1 jar." sits a little away from its jar, and after two other answers the Jar Hall stays dark.
- This work was done in the cloud copy. The MacBook's copy of games 4 to 6 (`AI-Lab/site-check`) does not have it until it takes the working branch.

## Eco Town's three questions, the hint button and the postcards (released 10 December 2026)

The owner played Eco Town and said that Florence promises a hint that cannot be asked for, that two of the three questions were nonsense, and that many clicks on the postcards made the screen go dark.

- Getting around: each click on a postcard used to add another dark layer over the picture. Now only one large postcard shows, however often a postcard is clicked.
- The three questions were thought through again by a Fable design agent (`docs/redesign/concepts/game/QUIZ-RETHINK.md`), written by a Sonnet 5.5 writer (`QUIZ-WORDS.md`) and built by an Opus builder. They now ask about what the child saw happen: what kept the homes dry in Land, which plan did both things in Getting around (the ticks stay hidden until the child answers), and what the indoor farm did better in Food. Florence's replies use the child's own words and choices.
- Every question screen has a "Give me a hint" button beside Florence. It shows the hint in place of the question and changes to "Show the question again". The button is in the shared question code, so it is in all six games. It was seen in pictures in Eco Town, City Streets, Sky Routes and Wildlife Detective; Robot Farm and Power City were not pictured.
- Checked with `docs/redesign/concepts/game/quiz-check.mjs`: 80 screens at 1280 by 720 and 1366 by 768 with nothing cut off or overlapping; the contact sheets are in `docs/redesign/concepts/game/pictures/quiz-rethink/`. The 632 unit tests pass.

Still open: the questions of the five other games have not been thought through again; the old `debrief-check.mjs play` mode assumes the old first question; the whole of Eco Town was not played again on the built site after this change.

## Closing the open items of the repairs (released 9 December 2026)

The owner said "close open items". A Fable design agent wrote what to do for each item that the repairs had left open (the last sections of the two `PROUD-PLAN.md` files and `docs/redesign/START-PAGE-STARTED-STATE.md`), and Opus builders carried it out on the MacBook by editing code only; the main session ran their picture commands.

- Robot Farm: the Harvest Supper sign stands on a tall post at the east end of the supper table with its name on two lines, so it no longer stands over Fern's and Nell's paths and both walk on the map. The turning outline of "Back to the farm map" at the end of New Season Harvest is 19 pixels inside the window at both screen sizes.
- Wildlife Detective, the boat ride: the deer stands on the south bank, clear of the lamp post, and is 129 pixels tall. The dragonfly is smaller than before, flies ahead of the boat clear of the frog, the lily pad and the ducks, and darts when clicked. The brightness rule was changed by the design agent to a mean of at least 85 with at most 25 per cent dark, and the pictures meet it (88.6, 93.9 and 101.7).
- Wildlife Detective, toys: every toy has been measured answering a real click (it starts once with one sound within a tenth of a second, moves, and comes back to rest), with a script in each level (`toyshot.mjs`). The lifted branch at the jetty now dips and drops water when clicked.
- Start page: parts 2 to 6 show "Carry on" once the child has begun that game (`gamesStarted` in `js/series.js`).
- Wildlife Detective passed a whole play on the built site on the MacBook. Robot Farm passed levels 0 to 3 there; the Mac's safety check refused the play of level 4, and the same play in the cloud copy was too slow to finish Water Predictor, so levels 4 to 6 have not been played on the built site since this change. Those levels were checked only in the source copy: the closing check played New Season Harvest to its end and measured the maps at both screen sizes with no problems. Asked whether to release without that play, the owner said "ok".

Still open:

- Robot Farm: at the smaller screen size (1280 by 720) the Training Table sign stands by the barn's corner, 166 to 183 pixels from its planned place (the plan allows 90), because its opened name would otherwise lie over the new Harvest Supper sign. The main session accepted this from the picture.
- Wildlife Detective: the dragonfly is 104 pixels wide at one point of the ride, against the 110 the plan asks. The one reed blade at the corner of the heap's frame in The Rescue Plan was accepted by the design agent as it is. The kingfisher's post only just meets its toy rule.
- Movement and sound in all the games still need a person to play.

## Repairs of the known faults of the 9 December release (released 9 December 2026)

The owner said "repair the known faults". A Fable design agent wrote the repairs for Wildlife Detective (the last section of its `PROUD-PLAN.md`), and Opus builders carried them out on the MacBook by editing code only; the main session ran their picture commands. Each game then passed a whole play, and a whole play on the built site.

- Wildlife Detective, Night Cameras: the field guide's labels are placed in the page's own pixels and placed again whenever the page changes size, so no label lies on a drawing, a measuring stick or another label on any of the five pages. The ranger stands whole at the desk in the Hide and fades out in the two close views.
- Wildlife Detective, The Rescue Plan: the bright day's sun is turned away, so pure white is 0.02 per cent of the picture at most (the limit is 2 per cent). The ranger's face shows while the weeks pass, the volunteers stay out of the good result, and the reeds in front of the heap are cleared.
- Wildlife Detective, The Quiet River: on the boat ride the deer is 120 pixels tall, the frog 47 on a pad 118 wide, and the ducks 64 and 59 long. The way is brighter and the landing picture is unchanged.
- Wildlife Detective, smaller points: the last map holds its bar only on the way back from The River at Dawn, and the Case Board's weighing takes about six seconds however many cards there are. Toy responses were added to the lab panel and clock, the canoe, the ride's reeds, lily pad and dragonfly, and the kingfisher's post and the lilies of The Rescue Plan.
- Robot Farm: the farm goes about its work on the map (Digby, Drip, Pip and the hens move), the diary in Water Predictor grows under the pointer, and the opening world map is warm instead of grey.
- Start page: the cards of parts 2 to 6 show "Done" once the child has finished that game. The start page now reads each game's own record on the device (`gamesDone` in `js/series.js`); `tools/done-ticks.mjs` checks it on the built site.

Known faults:

- Robot Farm: Fern and Nell stand still on the map before the supper, because the Harvest Supper sign stands over their paths (`QUESTIONS.md` points 34 and 39). The turning outline of "Back to the farm map" at the end of New Season Harvest touches the window's edge.
- Wildlife Detective: on the boat ride the deer and frog pictures are a little under the planned brightness (means 88 and 94 against 100), the lamp post at the bow hides part of the deer, and the large dragonfly lies across the frog and the ducks. One reed blade still touches the corner of the heap's frame in The Rescue Plan. The lifted branch at the jetty was not built.
- The toy responses have not been seen working, because a still picture cannot show them. Movement and sound in all three games still need a person to play.
- Parts 2 to 6 show "Not started yet" on the start page until they are finished; there is no "Carry on" for a game part-way through.
- The Mac's safety check refused three picture commands during this work, so the final raking pictures of The Rescue Plan were not retaken; the earlier ones from the same code and the whole play stand as the proof.

## Robot Farm, Wildlife Detective and Power City after two rounds of the proud test (released 9 December 2026)

The owner said "for the next iteration, run the games through two iterations of the proud test, and then publish them again" and "when all you planned work is complete, push to github and cloudflare".

- A Fable design agent that did not build the games judged each one from its pictures, twice, and wrote a plan for the builders (`PROUD-PLAN.md` in each game's `game` folder). Opus builders carried the plans out on the owner's MacBook, and a Sonnet 5.5 agent wrote the new words (`WORDS-WRITTEN.md` in the same folders).
- Robot Farm: the changes of both rounds, new words for the places in Weed Hunt and for the two cards of the Mission Debrief, and a repair so that playing again keeps the first answers to Florence's three questions.
- Power City: the changes of both rounds, new words for counting the glowing jars in Blackout Challenge and for the Old Engine's card in the Mission Debrief.
- Wildlife Detective: the raking in The Rescue Plan is seen from the water with the crew and the bank in view, and the pool has the three weeks' picture to itself. The reserve map is never dark, keeps one camera and shows the wildlife coming back. The Case Board's cards have names and do not pile up. The lab's wall is lit. The drone's rise in The Whole Picture passes cleanly through the oak. The marks on the photograph in The Quiet River are yellow rings.
- Before the release each of the three games was played whole on the built site on the MacBook, with no fault, page error or missing file, and the main session looked at the three contact sheets (`game/pictures/built-site-r2/` for Robot Farm and Power City and `game/pictures/built-site-r2b/` for Wildlife Detective, on the MacBook copy `AI-Lab/site-check`). All 630 unit tests passed.

Known faults in this release:

- Wildlife Detective: the labels in the Night Cameras field guide are as they were before this round, so some still sit on the drawings. A repair was tried, failed and was undone.
- Wildlife Detective: the changes to the boat ride in The Quiet River were seen only in the whole play, not in close test pictures. The sun's glare in the three weeks' picture is about 3.2 per cent pure white against the 2 per cent the plan asked for. The ranger in the Hide is still cut by the left edge.
- Wildlife Detective: the last item of round 2, small responses from things that are not buttons, was not done.
- Robot Farm: three items of round 2 were not done (the farm at work on the map, the diary under the pointer and the grey opening picture).
- Nobody has judged movement or sound in these changes; that needs a person playing.
- Each game's `game/QUESTIONS.md` lists the points the builders could not decide and left as they were.

## Robot Farm, Wildlife Detective and Power City as parts 4 to 6, and no welcome film (released 8 December 2026)

The owner said "release parts 4 to 6 as soon as their plays pass". All six parts of the start page now open a game.

- Robot Farm is part 4, Wildlife Detective is part 5 and Power City is part 6. They were built on the owner's MacBook and carry the owner's revision (the turning outline, white words with a dark edge, the round map button, no placeholder note), the Mission Debrief and Florence's three questions.
- The start page has new words for parts 4 to 6 and a new opening sentence that names the six games. A Sonnet 5.5 agent wrote them (`docs/redesign/START-PAGE-WORDS-PARTS-4-6.md`).
- The welcome film is removed for now. The start page no longer offers it and the site no longer publishes it.
- Before the release, every level of the three games was played on the built site on the MacBook, at normal speed and again with longer waiting limits, with no fault, page error or missing file. The built start page showed six cards, none marked "Coming soon", and cards 4, 5 and 6 opened their games. The contact sheets are in each game's `game/pictures/built-site/` folder on the MacBook copy `AI-Lab/site-check`.

Known faults in this release:

- Parts 2 to 6 never show "Done" on the start page, because the games do not write to the start page's record.
- Each of the three new games opens by saying that the game before it is finished (for example "Your drones are flying safely over Sky Routes"), even for a child who has not played it.
- With the welcome card gone, the first screen of the start page has nothing to press; the six cards are further down. The Eco Town card has a small yellow "Next" label that is not itself a button.
- Robot Farm's Training Table had a timing fault on a very slow machine, which was repaired. The plays cannot prove that no other level has the same kind of fault on a slow or stuttering computer.
- Wildlife Detective, The Whole Picture: on the result screen one label runs into another and "Not tested" is partly covered by the round icons. Its played signs on the map are white with a tick although they can still be pressed.
- Power City, Blackout Challenge: "Differences found: 0 of 2" breaks onto two lines.
- Robot Farm: the "Pip's eye" panel is an empty dark square when Training Table and New Season Harvest open.
- The old guide at `play.html?welcome=1` can still be reached by typing its address.

## The owner's revision after playing: turning outline, white words, map button (released 8 December 2026)

The owner played the release below and asked for four changes, which are now in Eco Town, City Streets and Sky Routes.

- The yellow glow and the sparkles round waiting buttons are gone. The one most likely next press has a thin band of colour that travels round its edge, and every other pressable thing stays still. Where several equal choices are offered, none is marked.
- Words that stand on the picture are white with a thin dark edge.
- Inside a level the corner holds one round map button, and there is no drop-down list. "Start a new game", "AI Lab start page" and the music button are small yellow buttons on each game's map screen.
- The "trial level, placeholder words" note is shown nowhere.

Each game was played whole on the built site before the release, with no page errors and no missing files.

Known small faults in this release:

- In the opening of Sky Routes, only "Orange" of the four colour choices has the turning outline. Equal choices should have none.
- The last screen of City Streets shows both the round map button and a "Back to the start screen" button, which do the same thing.
- In Morning Rush, "Start Monday morning" has a plain outline instead of the turning one, and the clock sits just under the map button.
- The "late" time sign in City Streets is white instead of red; it still says in words how many minutes late.
- On Eco Town's snowy Food screen the white words over pale snow are the hardest to read.
- The browser tab titles still say "(trial, placeholder words)".
- The three small faults of 7 December below still stand.

Not checked: sound and smooth movement, which cannot be judged in the cloud, and the Cloudflare site's game pages after the deploy, which sit behind the join code.

## What can be pressed stands out, and less clutter, in games 1 to 3 (8 December 2026)

The owner said "yes, release games 1 to 3 to both sites" on 8 December 2026. The standard is `docs/redesign/CLICKABLE-AND-CLUTTER.md`, and each game's `CLICK-AUDIT.md` records what changed screen by screen.

- **Pressable things.** In Eco Town, City Streets and Sky Routes every button and tappable sign glows, shines, hops and sparkles while it waits, the likeliest next press most strongly, and pressable things in the 3D pictures carry a pulsing yellow ring. The shared effects are `docs/redesign/concepts/pressable/`; Eco Town and City Streets use them through `level-kit/press.css`, City Streets adds `city-streets/game/click.js` and `click.css`, and Sky Routes has `sky-routes/press/`. The build copies all of these.
- **Less clutter.** The top bar no longer shows all the time: where the child is sits inside a small corner button, and each screen's title shows for about three seconds and leaves. Things that only tell (names, labels, counters, "done" marks) have lost their outlines, pills, boxes and shadows.
- **"Skip the questions"** is a small calm button in all three games, and a tappable sign keeps its place under the pointer (shared `debrief/` and `level-kit/press.css`).
- **Checked on a local copy of the built site (8 December 2026).** City Streets was played whole with the mouse (about 38 minutes). Sky Routes was played through all seven levels, the debrief and the three questions; its replays at the end were cut off when the container restarted. Eco Town's script went from Start through all six levels to the debrief by jumping to each level's end, and a second run answered the three questions; the level activities were played by the builder before the build. There were no page errors and no missing files, and all 630 unit tests passed. Only 1280 by 720 was checked on the built site.
- **Known issues.** The "trial level, placeholder words" note is hard to read over dark scenes. In Sky Routes the map's locked place names are only just readable and "Market day" runs off the left edge in Thirty in the Sky's street view. In City Streets a few yellow things that cannot be pressed remain (the stop-line flags in Shuttle Test, the edges of the goal cards in the opening), "Question 1 of 3" sits on a white pill, and at 1024 by 768 the debrief overlaps the band beneath it. The three small faults of the release of 7 December are still there.

## Sky Routes, the third game, and the Mission Debrief in three games (released 7 December 2026)

Released on 7 December 2026 by pull request 21 (merge commit `eba73d6`): merged into `main`, published to GitHub Pages by `ecotown-pages.yml`, and deployed to the Cloudflare site from `main`. Before the release each of the three games was played whole on the built site with no page errors (pictures of those plays were looked at by the main session). Known small faults that went live: the word "but" is read twice on the trade-off cards of the Sky Routes and City Streets debriefs; the Sky Routes journey map always says City Streets is finished; in Eco Town the third question's evidence arrow points the wrong way round. The owner's rule of the same day on pressable things and clutter is not in this release.

- **Sky Routes is part 3 on the start page.** It is the drone town of the owner's world map: an opening with a first flight, five jobs (Pilot Licence, Landing Pads, Sky Rules, Make Way! and Thirty in the Sky) and Your Rule Book, joined into one game whose home is the town map. The game is `docs/redesign/concepts/sky-routes/game/`, its town is `docs/redesign/concepts/sky-routes/district/`, and each level stays in its own folder under `docs/redesign/concepts/sky-routes/levels/`, opened in a frame. `games/ecotown/build.mjs` copies the files that play to `eco-town/concepts/sky-routes/` with the same filter as City Streets, so the storyboards, notes, pictures, demo pages and check scripts are left out. Sky Routes also uses the level kit, City Streets' district, alive and journey files, and the shared Mission Debrief, all of which the build already copies.
- **The start page.** The card for part 3 is now Sky Routes, keeps the id `drone`, and opens `eco-town/concepts/sky-routes/game/index.html` (`games/ecotown/game/js/series.js`). It is no longer "Coming soon". Robots, the film studio and the power control room, parts 4 to 6, still show "Coming soon". Like every other page of the site, the game sits behind the join code. The town map has an "AI Lab start page" button, which was checked on a local copy of the built site and goes back to the start page.
- **Music.** Sky Routes plays two of the four pieces the owner chose for Eco Town (Flowerbed Fields and Summer Sunday) through the same player as Eco Town and City Streets. They are the files in `eco-town/concepts/game/music/`, which the Worker already serves from KV, so the Worker needed no change.
- **The Mission Debrief and Florence's three questions** are added to Eco Town, City Streets and Sky Routes, as the owner asked on 7 December 2026. The shared code is `docs/redesign/concepts/debrief/`, and the build now copies it, with the Eco Town game's own `records.js`, `notice-board.js` and `notice-board.css`. The questions never block the game. The child's first answers are kept in that game's own record on the device; no name is asked, and nothing is sent to the server.
- **Words.** Every word in Sky Routes is a design agent's placeholder, and each screen says so. The words on the Sky Routes start page card were written by Claude as a placeholder, modelled on the City Streets card.
- **Checked on a local copy of the built site (7 December 2026).** The start page showed three open parts; clicking the Sky Routes card with the mouse opened the game, its opening loaded, and "Set off for Sky Routes" started the ride; the map and every level opened with no page errors and no missing files; Eco Town and City Streets still opened, and their Start buttons opened Land and the City Streets journey. 630 unit tests passed. The whole of Sky Routes was not played from start to finish on the built site in this check.
- **Known issues.** The Sky Routes card never shows a tick when the game is finished, as with City Streets, because the start page does not read the game's record. If a device still holds a save from the old drone module marked as finished, the card would show "Done" for it. The start page's opening sentence, the welcome film, the old game's discussion questions and the jobs for part 3 still describe the old drone module. Sky Routes has not been played by the owner, and its sound and smooth movement could not be judged in a cloud session.

## City Streets: a journey, clearer words, room for the words, and testing again (2 December 2026)

This release follows the owner's play of City Streets on 1 December 2026.

- **A journey opens the game.** After "Start" the child sees the world map of twelve games and rides a bus from Eco Town to the clock tower of City Streets, which takes about twenty seconds. The scene is in `docs/redesign/concepts/city-streets/journey/` and is written so that later games can reuse it. "Carry on" skips it.
- **Clearer words.** A Sonnet 5.5 agent revised the words of City Streets at the owner's request. Every change is listed, before and after, in `docs/redesign/concepts/city-streets/TEXT-REVISION.md`. The counting cable is gone from Traffic Detective: Florence simply counts the cars. The Shuttle Test says "stop line".
- **Room for the words.** Wherever words were cut, covered or too small, the sign, tile, card or bubble was made larger or moved; no word was shortened. The before-and-after pictures are `docs/redesign/concepts/city-streets/text-review/faults-after.jpg` and `faults-after2.jpg`. On a screen 1024 wide, the "Change the street" button in Redesign the Street can now be seen, where before the game could not continue.
- **Morning Rush lets the child test again.** "Try a different change" on the two Mondays screen and "Try different settings" on the two nights screen may be used as often as the child likes. Earlier tries stay listed and can be shown again, and a repeat run plays at double speed.
- **Live.** Merged into `main` (pull request 20, commit `cb12b45`), deployed to `ecotown-future.deltaops.workers.dev` and published to `bakshilabs.github.io/ai-lab-v3-full-day` with `ecotown-pages.yml` on 2 December 2026. On the GitHub site, pressing "Start" was checked and opens the journey with no errors. The Cloudflare site sits behind a join code, so only the upload of its 94 files was confirmed.
- **Known issues.** The new Morning Rush buttons were checked by a script, not by hand with a mouse. At 1024 wide the Morning Rush board covers the small corner clock. The known issues of 30 November below still stand.

## City Streets, the second game (30 November 2026; live on both sites)

City Streets is the second game on the start page. It is the six playable parts of the redesign joined into one game of seven steps: the district opens, Traffic Detective, Build the Bus Network, Redesign the Street, the Shuttle Test, Morning Rush with the concert, and the district's own goals.

- **Live.** Merged into `main` (pull request 19), deployed to `ecotown-future.deltaops.workers.dev`, and published to `bakshilabs.github.io/ai-lab-v3-full-day` with `ecotown-pages.yml`. Before going live the whole game was played from start to finish in one unbroken run with no errors. On the GitHub version the first part was opened in a browser with no missing files, and the part inside its frame could save its record. The Cloudflare version asks for a join code first, so it was checked only as far as the code page and the start page.
- **Where it is.** The game is `docs/redesign/concepts/city-streets/game/`, and each part stays in its own folder beside it. `games/ecotown/build.mjs` copies the files that play (31 files) to `eco-town/concepts/city-streets/`, so they use the same kit and the same rules of the site as Eco Town. The start page's card for part 2 opens `eco-town/concepts/city-streets/game/index.html`.
- **The order of parts on the start page** is now Eco Town, City Streets, drones, robots, the film studio and the power control room. The last four still show "Coming soon". City Streets keeps the id `roads`.
- **Words.** Every word in the game is a design agent's placeholder, and each screen says so. The words on the start page card were written by Claude as a placeholder.
- **Known issues.** The City Streets card never shows a tick when the game is finished, because the game does not yet tell the start page. The start page's opening sentence and the welcome film still describe the old order of parts. There is no background music in City Streets. Going back to the start screen in the middle of a part loses the child's place in that part.

## Club leaders sign in with their email address to test the game (25 November 2026)

The owner asked for a sign-in for club leaders who want to test the game: the leader types their email address, receives a six-digit code by email, and types it in to finish signing in. The owner chose Cloudflare Access to send the codes, so the sign-in page and the email come from Cloudflare, cost nothing and need no domain of our own. Anyone with an email address may sign in.

- The sign-in address is `https://ecotown-future.deltaops.workers.dev/tester`. It is guarded by a second Cloudflare Access app, "Eco Town testers" (id `ce58d76b-edc5-4162-86d5-9ae4dacccc89`), whose policy lets in everyone who confirms their email address with Cloudflare's one-time code. The code lasts ten minutes and works once. A sign-in lasts 30 days in Cloudflare (the app's session length).
- After Cloudflare lets the leader in, the Worker checks Cloudflare's signed token for that app (`TESTER_AUD` in `worker/router.js`) and reads the email address. The first time, it makes the leader a small test organisation of their own, named "Tester" and their address, which lasts 30 days and holds 15 learners (10 until the owner raised it to 15 the same day; organisations made before that keep 10 unless changed on `/admin`), with one group and a join code (`TESTER` and `testerLogin` in `worker/codes.js`). Every time, it logs them in as that organisation's leader and, on that device, as a learner in the group. The page they see has two buttons, "Play the game" and "Open the leader page", and shows their group code so that children can join the test group on other devices.
- The words on that page and the link on the leader page are placeholders written by Claude, as the owner allowed for this sign-in; the owner asked the same day for the "Placeholder words" label to be removed from the page, so it no longer shows, and OpenAI may rewrite them when the account has credits again.
- On `/admin` the test organisations appear in the list like any other. The admin can extend, switch off or delete one there. Deleting one frees the address, so the next sign-in makes a new organisation.
- The leader's email address is stored (in the organisation's name and in the directory). No child's details are stored.
- Cloudflare's free Zero Trust plan counts every person who signs in through Access as one of 50 seats. Seats can be freed in the Cloudflare dashboard (Zero Trust, Team and Resources, Users, Remove users), or automatically after a month without a sign-in (Zero Trust, Settings, Admin controls, Remove inactive users from seats).

## Codes with a limit on how many play at the same time (25 November 2026)

The owner asked for two codes of their own choosing, each allowing 40 children to play at the same time.
- **The limit.** A group (one join code) may now have a limit "at the same time" (`atOnce` in `worker/codes.js`; 0 means no limit). When that many learners on the code are playing, a new learner is refused, and so is a learner coming back after a break. A learner counts as playing if the server has heard from them in the last three minutes (`ACTIVE_FOR`). A learner who is playing keeps their place, also when they move to a new device with their badge. Logging out frees a place at once; closing the page frees it after three minutes. The organisation's seats (all learners ever) still apply, so an organisation for such codes needs plenty of seats.
- **Who sets it.** Only the admin, on `/admin`: a field "At the same time" when adding a group, a "Change limit" button, and the column "Active now / limit". A leader's new group has no limit and cannot set one.
- **Chosen codes** may now also look like `40-WORD` (a number first). Children may type them in any case, with a space or a dash.
- **The new game checks in.** `docs/redesign/concepts/game/game.js` tells the server once a minute that the child is still playing (on the live site only).
- **The message** a child sees when a code is at its limit is, for now, the existing "This group is full. Tell your leader." OpenAI was asked for a line of its own but the account has no credits (25 Nov 2026).
- **Not stored in this repository:** the codes themselves. The repository is public, so the owner creates them on `/admin`.

## Background music on the start page (25 November 2026)

The owner asked for background music on the landing page and left the choice to Claude: Flowerbed Fields, one of the owner's four pieces and the music of Land, the first level. It starts at the visitor's first click or key (a browser allows no sound before that), fades in quietly and loops. A "Music on / Music off" button sits in the top right corner (shorter words on narrow phones) and shares its remembered choice with the game's own music button. The file is `home-music/flowerbed-fields.mp3`, open to everyone like the start page (`js/home/music.js`).

## Background music for each level (25 November 2026)

The owner chose four pieces: Flowerbed Fields (Zane Little Music), Summer Sunday (celestialghost8) and Summer Park (Scribe), all public domain from OpenGameArt, and "8 bit music on medium" by moodmode (Pixabay, free to use), which the owner uploaded. The owner asked for different music in each level and to reuse two pieces for now: Land and Power play Flowerbed Fields, Getting around and School play Summer Park, Homes plays Summer Sunday and Food plays the 8-bit piece. The music loops quietly while a level is open, fades in and out, and stops in the town. A "Music on / Music off" button in the game's top bar turns it off; the choice is remembered on the device. The music files are served from KV with a join code (`docs/redesign/concepts/game/music.js`, `music/`).

## Real sounds in the new Eco Town game (25 November 2026)

The owner uploaded four of Kenney's free sound packs (public domain, CC0). The shared level kit (`docs/redesign/concepts/level-kit/sound.js`) now plays recordings from them instead of plain computer tones: a recorded note for taps and parts going in (played at each level's own pitches, so the levels' little tunes stay tunes), a ding for the end of a step, and a short steel-drum tune the first time a level ends. Long hums and buzzes that a level chose stay as they were. The sounds were chosen by measuring them (length, pitch, whether a tune rises), because nobody in the session can hear them. Land's own rain, river and thunder are unchanged. There is no background music yet.

## The start page shows the newer 3D island (25 November 2026, later)

The owner prefers the newer island: stepped roofs like the main game's homes, hard-edged shadows and solar tiles (made on 18 November). `js/home/island.js` is that version again. The fourteen still pictures shown while the live island loads (`img/home/<shot>-wide.webp` and `-tall.webp`) were rendered again from the newer island by `game/tools/stills.mjs` (page `tests/visual/stills.html`); before that, the first picture on loading still showed the old roofs.

## The start page's 3D island put back as it was (25 November 2026)

The owner asked to keep the start page's 3D island unchanged. The release of the new game had also taken live some island changes from 18 November that were only on the working branch (stepped roofs, hard-edged shadows, solar tiles). `js/home/island.js` is back to the version that was live before 25 November. Only two hooks for the test page `tests/visual/walk.html` were kept, and they change nothing that the start page shows.

## The start page for the new Eco Town game (25 November 2026, later the same day)

Asked by the owner: the Eco Town card's words, a way back from the game to the start page, a new welcome film, the ribbon of pictures from the new game, and parts 2 to 6 shown as coming soon.
- **Eco Town card.** New words describing the new game (placeholders; no OpenAI for this build). They no longer say Florence is sometimes wrong.
- **Way back.** The new game's town page has an "AI Lab start page" button when it runs on the site.
- **Welcome film.** `welcome.html` plays `videos/welcome/eco-town-welcome.mp4` (82 seconds, 1920 x 1080, with captions), made by `voice/welcome-film.py` from the levels' own recordings and Florence's recorded voice (Kokoro, `af_bella`). Its words are placeholders. The welcome card opens it, and starting the film marks the welcome as watched. The old welcome in `play.html?welcome=1` is no longer linked.
- **Ribbon.** Twelve still pictures from the six levels (`img/home/tiles/`) replace the old game's eight build films.
- **Coming soon.** Drones, robots, self-driving cars, the film studio and the power control room show "Coming soon" and cannot be opened from the start page. They are still in the site.

## The new Eco Town game on the live site (25 November 2026)

The owner asked for the new Eco Town game (the six levels of the redesign, `docs/redesign/concepts/`) to replace the old Eco Town part on `ecotown-future.deltaops.workers.dev`. Owner's decisions (25 Nov 2026): keep the live start page with its latest updates; archive the old Eco Town game; keep the old join codes; no OpenAI words for this build.
- `build.mjs` copies the game and its six levels into `dist/eco-town/`, keeping their folders. Its start page is `eco-town/concepts/game/index.html`. Its words are the design agents' labelled placeholders, and each screen says so.
- The start page's Eco Town card and the welcome's start button open the new game (`partHref` in `js/series.js`). The card's tick follows the new game's levels on this device.
- The old Eco Town game is archived: it is still in `play.html?part=town`, because the other five parts run in `play.html`, but nothing links to it.
- The new game needs a join code like every other page. Its files may be framed by the site itself (`X-Frame-Options: SAMEORIGIN`, `frame-ancestors 'self'`), because it opens each level in a frame; every other page still refuses every frame.
- `main` now also holds the branch the live site was built from (`claude/jolly-goldberg-e9txp9`: the landing page open to everyone, the sharper town).
- Checked: 625 unit tests, including a new server test; the built start page is the same as the live one; on this machine the Eco Town card opens the new game and Start opens Land with no errors. Not checked: the whole game played through by hand on the live site.

## 3.1.0 (in progress, not deployed)

Started 15 November 2026 from the copy of Eco Town v3.0. **This build has not been deployed anywhere and has not been played by children.** Checked by 295 unit tests, a full play-through of all six missions in both age routes in a headless browser, and a joint browser test of the game with the new server run on this machine.

### Fixed
- **Pass and fail.** One module (`js/game/criteria.js`) decides whether a target is met.
  - A target the player wrote counts. Asking for a 10-minute walk and getting 15 is now "partly right", with no first-time star and a choice to write the instruction again. It used to pass as "no problem".
  - A town-meeting choice that breaks a limit can be changed. Keeping it ends the mission as "one limit is broken", with the limit named and the third star withheld.
  - Carbon is compared to one decimal: 160.4 t no longer passes a 160 t limit. "Below 50" no longer accepts 50.
  - The homes mission counts only families in homes that do not flood. The school mission needs homes to measure.
  - A challenge passed below the bronze score has no medal. The report agrees with the goals.
  - A town that was complete and slips says so.
- **Wording.** "No problem shows up here" is now "This check found nothing wrong. It only tests one thing".

### New
- **Groups and learners.** An organisation has groups; a group has one join code; each child who types it becomes a separate learner with a made-up badge ("Heron 47"). No names or emails. Seats are counted per organisation.
- **A leader's page** behind a leader code: the organisation's groups and join codes, and for each learner the step they are on, missions done, and flags for "needs help", "a limit is missed" and "finished".
- **Saving.** The town is saved when the page is hidden or closed. A refresh during a mission offers to go back into it. Each learner on a shared browser has their own saved things. A copy of the progress goes to the server; it never holds anything the child typed. A new device gets the town back with the join code and badge.
- **Next step.** The bar under the next step says what its numbers are ("12 of 40 families", "180 t · 160 or less"). The stars chip shows stars earned. The mission reward card says where the missions and the town each stand.
- **Recaps.** "You practised…" after each mission and on a new **Finish session** card (Menu), built from what the child did.
- **Pause and talk.** Two skippable cards for led sessions, after the second and the fourth mission.
- **Careful replies.** Text that suggests a child needs help, holds personal details or asks for something unsuitable gets a fixed reply and, where it fits, points to a trusted adult. The words are never repeated back.
- **Leader's run sheet** for one hour (`game/leader.html`).
- **Version label** in the menu.

### New: Eco Town of the future (first versions)
Three afternoon modules, each one playable loop, opened from Menu → Town of the future or by `?module=<id>`. Built against `docs/MODULES.md`. **None has been played by a person.**
- **Drone delivery** (`drone`): fly one delivery by hand through the child's own town; write the drone's steps from tiles on a map; watch it fly them; compare the two flights. Ages 13–17 deliver two parcels. Leaves a drone flying its route in the town.
- **Robot training** (`robots`): show a recycling robot examples; test it on a tray kept apart; see what it "had not been shown yet"; add examples; test again; watch it sort in the town. The sorting is real: it depends on which examples were shown.
- **Roads for self-driving cars** (`roads`): redesign a close-up street with drop-off points, waiting bays and crossings; run the morning for real numbers; choose what the freed car-park land becomes; ride along it. Leaves a small model of the street in the town.
- **Take-home page** (Menu → Take-home page, and on the Finish session card): a map of the town, what was made in each module, "I practised" lines, one question to ask at home, a line for a handwritten name. One A4 page. Nothing on it is sent anywhere.

### Removed
- The lockout after ten wrong codes (at the user's request).
- The unused admin test key.

### Known issues and things not done
- **Modules:** no sound in any of them. Touch was not tried on a real tablet. Large text and resuming a half-played module were not run in a browser. What each leaves in the town is small at the usual zoom. The roads module's figures for freed land (4 homes, 250 m² of play space, vegetables for 3 families, 10 spaces a plot) are plausible estimates, not sourced. A child who presses "Back to my town" before the end keeps nothing from that visit beyond the module's own saved progress.
- **Modules do not change the town's numbers.** What they leave in the town is scenery.
- **Not deployed.** The deploy script is switched off and still names the original worker and stores.
- **Load:** only local runs of the server logic (`docs/LOAD.md`). Nothing is known about the live site.
- **A refresh during a mission** returns to the start of that mission, not to the same step.
- **The 70 t limit on homes' materials** is the homes mission's limit, not a town goal. As a town goal it made four challenge towns impossible.
- **Badge take-over:** a child who knows another child's badge and the group's code can open that child's town on another device. The first device is then told it has been replaced.
- **Leader codes and join codes** have no limit on wrong guesses.
- **Voices:** the new lines (partly right, recaps, pause cards, careful replies) have no recordings; the device's own voice reads them.
- **Buttons that reload the page** (challenge towns, another island) still do not say where they lead.
- **Not checked:** the admin page in a browser; large text, read-aloud, reduced motion and keyboard play through a whole mission; phones; a screen reader.
- **The run sheet's timings** have not been tried with a group.
- **Instructions the game misreads** ("parser issues" in the review): the cases are in a document not yet received.
