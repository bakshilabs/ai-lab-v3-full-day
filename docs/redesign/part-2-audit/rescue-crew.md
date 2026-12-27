# Rescue Crew (game 11) against the Mini-Game Design Bible, Part 2

This is a written comparison only, made on 22 December 2026 by reading the code, the briefs and the notes. No game code was changed and no play was run. The specification is `docs/briefs/mini-game-design-bible-part-2.txt`; its record for Rescue Crew is lines 1617 to 1763. Paths below are relative to `docs/redesign/concepts/rescue-crew/` unless they start with `docs/`.

## 1. In short

The built game has exactly the five mini-games the specification names, in the same order and with the same names, and their interactions match the specification closely. It also has an opening level and a closing level that the specification does not list as mini-games. The Discovery ledger is complete: fifteen one-time events adding up to 100, each with a trigger in the code, and the fact card unlocks at 75. What is missing is everything new in Part 2: the approved mission briefing, the creative exploration, the role badge and postcard, the Passport, the approved career line, the approved fact topic and read-aloud. The approved briefing and several mini-game descriptions put Florence in the place of a machine that can be wrong; the built game gives that part to Tally and Scout, which keeps the owner's rule, so those lines are listed in section 8 and not counted as faults. The three closing questions already cover the specification's three recap topics.

## 2. The mini-games

The game page lists seven levels in `game/game.js` lines 43 to 51: the opening "The Big Snow", the five mini-games, and the closing "Lanterns on the Hill". The levels open one after another (`game/game.js` line 79), so the closing is reached only after the final challenge.

- **Triage Desk** is `levels/1-triage-desk/`. The specification asks the child to set urgency, request clarification or send an incident for immediate action. The built level does this: the child answers six telephones and sensor lamps, hangs need cards on three rails named "Now", "Soon" and "Can wait", and can have Sam ring people back to fill in what a report left out (`levels/1-triage-desk/BRIEF.md` lines 9 to 29). Priorities are judged by the same three windows on every card, which matches "transparent priorities". The difference is that the reports do not arrive under time pressure: I found no timer in the brief. A quiet, damaged-looking sensor report is present (incident D, line 28), but reports do not visibly conflict with each other as the escalation line asks.
- **Search Drone** is `levels/2-search-drone/`. The child flies Scout by holding the mouse button, looks low at each mark in a heat picture and a camera picture, and decides where to send the sled team, which matches "fly, inspect detections and confirm before committing resources". A wasted trip to the scarecrows shows the cost of a false positive, and footprints and what two sledgers say show human evidence. The specification has Florence highlighting the detections; the built level has Scout, a drone, do it and say how sure it is, which keeps the owner's rule. Snow showers lower Scout's sureness in the wood, in place of the specification's smoke and rain.
- **Resource Board** is `levels/3-resource-board/`. The child drags five helper pieces onto a model of the valley, runs an hour, sees who is left on a "Still waiting" shelf, compares two plans side by side, and plays a second hour with new needs (`levels/3-resource-board/BRIEF.md` lines 53 to 74). This matches the specification's draggable tokens, travel, and reallocation. The escalation differs: in the second hour Trundle must charge and a new place appears, but I did not find a road closing.
- **Override Room** is `levels/4-override-room/`. The child weighs three of Tally's recommendations one at a time, opens the reports they rest on, may ask one question, and moves a lever to "Go ahead", "Look first" or "Change it". This matches "approve, check or override" and "ask one follow-up question". The second decision is one where Tally is right, so changing it out of habit fails, which matches the escalation line. The recommendation comes from Tally, not Florence.
- **Crisis Command**, the final challenge, is `levels/5-crisis-command/`. Twelve of Tally's recommendations arrive in four rooms of an open-fronted station over a dusk hour; the child moves between rooms and gives each one of the three answers. This matches "switch between incidents, approve routine actions and intervene where justified". The brief says seven are sound, two need a look and three are wrong (`levels/5-crisis-command/BRIEF.md`, "What this level is for").

## 3. Mission briefing

The game opens now with a title screen and a "Start" button, then the world map, where Florence says "Snow is on its way to the valley by the river. Beacon Station has asked for you." (`levels/0-the-big-snow/level.js` line 43), then a ride in the snowplough, and then Captain Ife in the watch tower: "Good morning, Commander. Today you are in charge." (line 47). The opening then teaches the whole idea with Tally's three slips and the telescope ("Being very sure is not the same as being right", line 63).

The approved briefing (specification line 1625) is: "Your rescue team needs to help people, and Florence can suggest a plan. But some reports may be incomplete or misleading. Can you work out when to trust her and when to check again?" Its first two sentences could join the opening as Florence's sentence when the Rescue Crew sign pops on the world map (`levels/0-the-big-snow/level.js` line 43, the `map` key). Its last sentence asks when to trust Florence, which the owner's rule does not allow; in this game the machine to be checked is Tally. The briefing therefore cannot go in word for word without the owner's answer (section 9).

## 4. Discovery Points

The game has a ledger in `valley/discoveries.js` lines 43 to 79, used by the shared module `docs/redesign/concepts/discovery/discovery.js`. It holds fifteen events, three for each mini-game, worth 5, 5 and 10, which add up to 100. The module warns if a ledger does not add up to 100 (`discovery.js` line 75), awards each id only the first time (`found()`, line 165), and unlocks the fact card only when three quarters is reached and the closing has been played (line 181 and line 224). The child sees a ring that fills and a sentence beginning "You", never a number.

Each event in the specification's record against the built trigger:

- Triage Desk, "inspect available information before ranking cases": matched by `triage.ask`, the first ring-back that fills a question mark (`levels/1-triage-desk/level.js` line 241).
- Triage Desk, "compare two urgent cases": matched by `triage.sidebyside`, holding one card against another and choosing (line 291).
- Triage Desk, "prioritise transparently using need and risk": matched by `triage.need`, both quiet urgent places on "Now" after ringing them back (line 339).
- Search Drone, "check drone evidence and confidence": matched by `search.verysure`, a low camera photograph at a mark Scout was very sure about (`levels/2-search-drone/level.js` line 344).
- Search Drone, "compare an automated route with an alternative": matched by `search.twoways`, the "Compare the two ways" lines (line 315).
- Search Drone, "override or redirect where human evidence indicates the system is wrong": matched by `search.human`, sending the team straight to the family on evidence (line 394).
- Resource Board, "inspect which resources are scarce": differs a little. `board.underside` is turning a piece over to read what that helper can do (`levels/3-resource-board/level.js` line 300), which is about what each resource can do rather than which is scarce.
- Resource Board, "compare two allocation plans": matched by `board.compare` (line 441).
- Resource Board, "revise after seeing who is unintentionally unsupported": matched by `board.waited` (line 387). It is also awarded when the first plan already leaves nobody waiting (brief line 83), which is wider than the specification's "revise".
- Override Room, "identify the recommendation's assumption": matched by `override.link`, opening a weak report under Tally's plan (`levels/4-override-room/level.js` line 285).
- Override Room, "test its likely consequence": differs. `override.question` is asking the one question about a report already opened (line 349); it tests the report rather than the consequence.
- Override Room, "override with a clear, evidence-led explanation": matched by `override.reason`, changing the plan and naming the weak report (line 362).
- Crisis Command, "inspect the evolving situation": matched by `command.changed`, clicking the new barrier before answering slip g (`levels/5-crisis-command/level.js` line 274).
- Crisis Command, "compare competing priorities": differs. `command.note` compares what Tally wrote on a card with what a person said (line 275), which is comparing sources rather than priorities.
- Crisis Command, "coordinate a defensible response that records decisions and uncertainty": partly matched by `command.evening`, an evening with at least ten slips on time and no crew sent wrongly (line 401). Nothing records the child's uncertainty.

Nothing can be earned twice within the game. "Start a new game" asks for confirmation and then wipes the discoveries along with everything else (`game/game.js` lines 323 to 326, which call `disc.reset()`). That starts a new attempt, as the specification allows, but it also forgets a fact card already turned over, where the specification says earned stamps are never revoked (line 101).

## 5. Debrief, questions and reward

The closing now (`levels/6-lanterns-on-the-hill/BRIEF.md` lines 22 to 39) does this in order: the people the child helped arrive with lanterns; the Day Book opens as the Mission Debrief with the shared headings "What happened", "The important trade-off" and "What you did" (`level.js` line 37); a page of longer notes; Florence's three questions, which never block and have "Give me a hint"; the fact card if unlocked; a banner with the teacher's question for the class; three job signs; and good night, after which the child goes to the world map.

Against the specification's order (final challenge, creative exploration, debrief and recap, postcard and badge reveal with the Discovery Stamp and fact), the creative step is missing, and there is no postcard, no role badge and no Discovery Stamp. The fact card is shown on its own, which is the older form the specification replaces (line 15). There is no Passport.

The three recap prompts against the built questions (`level.js` lines 57 to 70):

- "Does confidence equal certainty?" is covered by question 1, about what Scout's "Very sure" turned out to mean at two marks.
- "How does triage work?" is covered by question 2, which report came from the place that could wait least.
- "When should a recommendation be overridden?" is covered by question 3, what told Tally's sound plan from the unsound one.

The fact topic differs. The approved topic is "The Rescue Robot" (specification line 1761); the built card is "What Heat Cameras See" (`valley/discoveries.js` lines 39 to 40 and 78).

The career line differs. The approved badge is "Rescue Coordinator" with "Emergency planners coordinate teams, information and resources to help people during emergencies." (line 1757). The built closing shows three other jobs: an emergency call handler, a search and rescue volunteer and a community nurse (`levels/6-lanterns-on-the-hill/level.js` lines 49 to 51).

## 6. Creative exploration

The approved direction (line 1743) is "My Rescue Command Centre (design only). Customise the existing command centre, not a new vehicle-focused base. Rearrange or personalise the familiar Triage Desk, Search Drone monitoring area, Resource Board, Override Room and Crisis Command displays where supported; choose team colours, predefined emblem elements, furnishings and visual theme. Customise the appearance of the existing rescue drones and robots (and familiar resource tokens where feasible)." There is no creative exploration in the built game.

Much can be reused. The opening already lets the child choose one of five crew colours and one of three emblems, which then appear on the flag, the vehicles and the scarves (`levels/0-the-big-snow/BRIEF.md` lines 23 to 24), and the colour is kept in the record and used across the valley (`game/game.js` lines 252 and 275). Crisis Command already shows the whole station open like a doll's house with the four rooms, and the Call Room, Map Room, Override Room and drone deck each exist as a furnished scene. The machines Tally, Scout and Trundle and the resource pieces are built in `valley/machines.js` and the station in `valley/station.js`. The game's record (`valley/record.js`) is browser-local and could hold a separate creative save.

My rough size is medium. The scenes, the colour and emblem choice and the models exist; what is new is a way to place and swap furnishings, an undo and reset, a separate autosave and an entry from the valley map.

## 7. Access and recovery

- **Read-aloud** is missing. I found no speech or read-aloud code in any shared folder or in this game.
- **One instruction at a time** exists. Instructions come as short pages through the shared module `docs/redesign/concepts/instruct/`, with "Next", "Back", "Show me" and "Skip the instructions", and words change only when the child presses something.
- **Hints after failed tries** exist in places. For example, Juno mentions the footprints once if the child has flown twice without seeing them (`levels/2-search-drone/BRIEF.md` line 57), and a click on nothing in the watch tower gets a sentence pointing to a flag. The closing questions have "Give me a hint". I did not check every level for this.
- **Undo and retry** exist in each mini-game: "Try the morning again" in Triage Desk, "Try the hour again" and "Compare two plans" in Resource Board, "Decide this one again" in Override Room, with the first try kept in small beside the later one.
- **Replay of a finished mini-game** exists: any finished level's signboard on the valley map opens it again (`game/game.js` lines 330 to 333), and discoveries are not awarded twice.
- **Restart with confirmation** exists: "Start a new game" asks "Start again from the beginning?" (`game/game.js` lines 62 and 323). It forgets the fact card as well (section 4).
- The specification's three choices for a finished mission ("Continue Creating", "Replay Mission", "My Discoveries") do not exist as such; the valley map has "My discoveries" and the signboards.

## 8. Disagrees with the owner's standing rules

- Line 39 says Florence "can be incomplete or wrong". The owner's rule is that Florence is never wrong; in Rescue Crew the machine that can be wrong is Tally (and Scout).
- Line 1625, the approved briefing, asks "Can you work out when to trust her and when to check again?", where "her" is Florence.
- Line 1657 has Florence highlighting possible people in Search Drone; the built game gives this to Scout.
- Line 1689 says "Florence makes a confident recommendation that new evidence challenges", and line 1701 puts "Florence's recommendation" in the Override Room; the built game gives these to Tally.
- Lines 1625 to 1735 speak of confidence in the AI's recommendations throughout. The owner's rule says nothing may show how sure Florence is; the built game shows how sure Tally and Scout are, which the rule allows.
- Line 131 asks that layouts work on "the supported tablet and computer formats"; the owner said laptop screens only, with iPads working as laptops do.
- The specification's word "Discovery Points" (lines 89 to 115) is not shown to the child; the built game shows no points or numbers, which keeps the owner's rule.

## 9. Questions only the owner can answer

- May the approved briefing be changed so that the one to check is Tally and not Florence, or should it be left out of this game?
- Should the fact card change from heat cameras to the approved "The Rescue Robot"?
- Should the three job signs be replaced by, or joined with, the approved "Rescue Coordinator" badge and the emergency planner line?
- Should "Start a new game" keep a fact card that has already been turned over, as the specification asks?
- Should Triage Desk gain time pressure, and Resource Board a road closing, as the specification's escalation lines describe?
