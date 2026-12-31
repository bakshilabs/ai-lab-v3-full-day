# Notes for future updates

The owner asked on 17 December 2026 for notes to be saved about updates that can be made later. This page lists them in one place. It is a list of possibilities and known faults, not a plan: nothing here is done until the owner asks for it. The full record behind each point is in the file named beside it.

## After the repairs of 30 December 2026 (not released)

The small faults that the three releases of 28, 29 and 30 December 2026 had left open were repaired in the working copy on 30 December 2026. This section replaces the three lists of those releases and names only what is still open. It takes no account of the older sections below. What was repaired is in each game's `game/NOTES.md`, under "Small faults carried out (30 December 2026)", and in the first section of `docs/RELEASES.md`.

**A person is needed.** These points hold for every game.

- The pace of the clocks and films, the sound, the bell, the read-aloud voice, the glow and how smoothly things move have not been judged by a person. The speaker buttons were proved with a pretend voice only.
- Nobody has opened a game on the live Cloudflare site with a join code.
- When this work is released, the reward pictures that were taken again (the invitations of Festival Frenzy and Operation Surprise, and the postcard of Wildlife Detective) must be sent to Cloudflare's store again.

**The shared parts**

- On the chapter 2 map the larger sign of the next town covers most of City Streets' tick when Festival Frenzy is next, and it touches Sky Routes' tick and Rocket Base's round mark when Impossible Inventions is next. The smaller signs did the same before. This needs a design decision.
- When a child arrives on the map from Rocket Base, the one sign that shows passes partly under the round Passport button while the map rises. This needs a design decision.
- Rocket Base's farewell draws unfinished towns pale, although the shared plan says that the world stays fully lit there. A design agent should say which is right.
- Eco Town's pending edit 5 (`game/creative/PENDING-EDITS.md`) is not done. It only tidies the code, and nothing is wrong on the screen.

**Each game**

- **Eco Town:** nothing from the three lists is open apart from pending edit 5.
- **City Streets:** no fault is open. The clock tower stays left of the middle on the postcard by decision. The joined half of the script `journey/play.mjs` is out of date and was not repaired, because `game/play.mjs` covers the same path.
- **Sky Routes:** at 1280 by 720 the label "Your first flight" still has to stand in the air over the Depot, where it can be read. The thin line of the Depot's market sign runs behind houses and trees at its end. The ring round a clicked aircraft in Thirty in the Sky stays large by decision, because the nearest aircraft are larger than the limit was.
- **Robot Farm:** in My Robot Farm the wet soil south of the mud makes a dark strip with two straight sides, which needs a design decision. Weed Hunt lifts its ground in the same way as My Robot Farm did, so the same dark band may show there. Nobody has looked.
- **Wildlife Detective:** in My Nature Reserve a hazel hides more than half of the owl from the first camera place, and the owl is seen from behind there. This needs a design decision. The black blotches on the water under software 3D were left, and a person must look at the water once on a computer with a graphics card. The level's own script for Rain on the River makes no picture and was not repaired. `quiz-check.mjs` still says that question 1 shows a mark before the answer, and this was not looked into.
- **Power City:** nothing from the three lists is open.
- **Festival Frenzy:** the stands at the Pizza Wheel and the Noodle Cart have no watchers, because a pole stands in the only place planned for them. The discovery message in Fake Out! stays where it is by decision.
- **Impossible Inventions:** at the start of the Prize-Giving the level's title covers part of the words "is over" in Ms Fizz's bubble for the first seconds. This was found during the repairs and needs a design decision. In the workshop the tower's ladder crosses part of two machines, the crawler with the basket and the carpet with the bucket. The balloon bunch and the spring are still narrower than 300 pixels in the close look, although every machine now fills most of the height.
- **Operation Surprise:** no fault is open. A person should judge whether the horn of the record player moves pleasantly. The studio's play script looks too late for the card that opens after the shout, so it can report a fault that is not there.
- **Smart Port:** the levels' own checks still name small overlaps in Hand-off Debugger and Crane Scheduler. They were left by decision.
- **Rescue Crew:** the vehicle bays in Crisis Command still have no clock that can be read, because both planned places failed. A test picture showed a clear place above Bo's hat, and a design agent should decide on it. In My Rescue Command Centre the first floor place of the Call Room stays partly hidden by decision. In The Big Snow part of Tally's dial is behind the briefing card.
- **Rocket Base:** in T-Minus 60 a row of five decision cards ends 9 pixels past the right edge of the Evidence Wall. In Navigation Malfunction a second click on an opened card does not close it, and the opened wind map stands a little behind the panel with the three switches. Each of these needs a design decision. The pad camera's picture still cuts a small piece off both round windows, and the ring round Tick's checklist still lies over the lamp beside "Weather".
- **Mars Farm, Mars Base and Space Station:** no fault from the three lists is open. Mars Farm's own closing level keeps its own sentence beside the three choices, because the level waits for its own button.

## Work done on 21 December 2026 (in the working copy, not released)

The owner said "All" to the three kinds of work in these notes. The sections below still describe the games as they are on the live sites. This section says what has been repaired in the working copy since, and what is still open there. Each game's own account is the section "Round 4: small faults" in its `game/NOTES.md`.

**The shared parts.** The fact card and its shade now stop above Florence's band, and this was seen in whole plays of Smart Port, Impossible Inventions and Rocket Base with Florence's sentence beside the card. In games 7 to 12 Florence's sentence is in her band from the start of the arrival on the world map, and the arrival takes at most four seconds. Still open: Florence asks for a click on the destination's sign up to four seconds before the sign appears; Robot Farm, Wildlife Detective and Power City still have an empty band until their ticks finish.

**The start page.** It is built for twelve games in two chapters, with twelve pictures in the strip (`docs/redesign/START-PAGE-TWELVE-PLAN.md`). Still open: the status words on the cards and the yellow "Next" look pressable but are not; with card 1 in the middle the top of the Eco Town island is cut by the screen.

**Festival Frenzy.** Round 4 of the plan is carried out and the whole game passed a play. Still open: Bo's face in the last result of Fake Out! is sometimes crossed by an arm or another climber; the rings of Tip's shout have been seen only as still pictures.

**Impossible Inventions.** All six small faults are repaired, and Florence has a sentence during both rides. Still open: "is setting off" stays in the band for the whole first ride; single pictures of The Prize-Giving taken with `?at=photo` or `?at=end` can start very close up.

**Operation Surprise.** Juno's button, the bakery's van, the night map and the Sun Room's sentences are repaired, and the joined game passed a play. Still open: the ending where only the music is missing has not been seen; "Dad has his mouth wide open" is a little strong for the picture; a close-up of Juno at 17:52 never shows because its line is inside a comment; balloons on sticks are still in the room in the ending without balloons; level 5's own plays need longer waits on a slow machine.

**Smart Port.** The Port Board and box 07 can be clicked, the grey picture and the dawn haze are repaired, and the booms are open in Port Rush. Still open: in Hand-off Debugger the tag and hooks can be used before the three agents have spoken; the name "Container Sort" covers another board at 1366 by 768 when the pointer rests on it; the Rumble panel covers a spanner; the large card lies over the result strip in Port Rush.

**Rescue Crew.** The signboards carry their names, Resource Board's note is clear, and Crisis Command's result is in full sentences. Still open: a fourth try in Crisis Command would not fit above Florence's band; Search Drone's chimney and the good-night faces need a new camera; the plough in the ride and the need cards in question 2 need a design decision.

**Rocket Base.** The balloon reading, the opening's ring and bubble, the closing's band and trail, Gus's bubble and Tomas's eyes are repaired, and the whole game passed a play. Still open: the balloon reading lies over the top 20 pixels of "Go", "Wait" and "No-Go"; Tick's checklist still covers the window's ring; Gus at the stand is hidden below the shoulders; the lean in the look upward is a camera decision; "Firing 1" in Engine Fire has a yellow bar although it only tells.

## Things only a person can judge

Every play of games 7 to 12 was made in the cloud, on a machine without a graphics card that draws one or two pictures a second. So nobody has yet judged these things in any of the six new games:

- How smoothly things move, and whether the timing of each scene feels right at full speed.
- The sounds and the music.
- Glow, soft shadows and the other lighting effects.

The owner, or a child, needs to play each game once on a laptop to judge them.

## Faults in the parts that all games share

These sit in the shared code, so a repair changes every game that uses it, including the games already live. Each repair should be followed by a check of all twelve games.

1. **The fact card covers Florence's sentence.** After the three questions, the fact card is centred over the whole page and cuts off the end of Florence's sentence in her band. It is in the shared discovery module (`docs/redesign/concepts/discovery/`). Seen in Smart Port, Impossible Inventions and Rocket Base.
2. **Florence's band is empty while the world map arrives.** Each time a chapter 2 game begins, Florence says nothing and no button shows until every finished town's tick has popped in, which takes about nine seconds once ten towns are finished. It is in `docs/redesign/concepts/world/arrive.js`. Whether Florence should say something during that time is a design decision, and the sentence would need the writer.
3. **Title screens show plain white blocks in the cloud.** This is probably the machine and not the game, but it should be looked at once on a real laptop.

## Festival Frenzy (game 7)

The record is in `docs/redesign/concepts/festival-frenzy/QUESTIONS.md` (items 118 to 126) and in `docs/redesign/GAMES-7-12-FINAL-CHECKS.md`.

- In Go Viral!, a discovery slip can lie over the third held plan for a few seconds, because both sit in the bottom left corner (item 126).
- At the end of Go Viral!, only three of the five places show their count of people.
- Marlo and Tip are now small figures on the Lookout, and Tip's megaphone is no longer seen swinging up. Rings spreading over the ground from the Lookout could show the shout; this has not been designed.
- The Big Wheel and the Kite Workshop are partly behind the controls on the left in Go Viral!.
- A sign in Fake Out! is cut to "The fi" at the right edge of one picture.
- In For You Festival, a result block touches the "Walk with Wren" button, and "3 in 4 new" reaches the right edge in one picture.
- The last picture of the hour: a pole, the signpost and the Big Board stand between Crumbs and the odd light, and the light is small and easy to miss (item 125).
- Not done from round 2: The Bubble's labels and ring, two far banners, Go Viral!'s two plans as two pages, Florence on the flight, the kite's tail, and Bo in Fake Out!'s round picture.
- The careless route did not try the round map button inside a level.

## Impossible Inventions (game 8)

The record is in `docs/redesign/concepts/impossible-inventions/game/NOTES.md` and `QUESTIONS.md`.

- In The Prize-Giving, the lantern ignores a click that comes while the scene is still busy, so a child may need to click it a second time. One whole play in the cloud stopped there and passed when it was played again.
- At 1280 by 720, the print in the top right corner of the last picture covers the top of Gus's hat.
- Pickle is seen side-on and small on the ride in Inventor Showdown.
- The "Try" tabs lie over Nan Dot's glasses.
- Florence's band is empty during the rides up the tower.
- The tests in Crash Test and the first ride in Inventor Showdown ran longer than the play script allows on the cloud machine. The films themselves keep to their written times, so this should disappear on a real laptop, but it has not been confirmed there.

## Operation Surprise (game 9)

The record is in `docs/redesign/concepts/operation-surprise/game/QUESTIONS.md` and `game/PROUD-PLAN.md` ("Round 3").

- After the party, the house map at night still says "Nook has 0 clues. Nook tells Dad at 12." The second sentence makes no sense once Dad is home. The party level hides these words, but the map shows them again.
- One result sentence, also shown in the Mission Debrief, ends "and Nook tells at 12" and leaves out "Dad".
- In the ending where Dad knew, Florence's sentence speaks of Juno's hands on her hips and Dad's grin about three and a half seconds before they happen, and the table hides Juno's hips. Dad's speech bubble also lies over half of Pia's face.
- While everybody hides, the slip of what was said covers the round window, so the child cannot see the Sun Room in it at that moment.
- The Sun Room is arranged a little differently in the ending than at the party in the next level (the cake at the end of the table, a cloth to the floor, the chairs away).
- Missing music in the quiet ending can be heard but not seen.
- Cake Smuggler still does not end at the cabinet, because the cabinet in the shared house is a solid block.
- The ride between rooms is unchanged; the reviewer's question about it was never answered.
- The level's own play script takes its `--at` pictures at 1280 by 720 although its header says 1366 by 768, and takes them too early on a slow machine.

## Smart Port (game 10)

The record is in `docs/redesign/concepts/smart-port/QUESTIONS.md` (items 125 to 132).

- **The Port Board and box 07 cannot be clicked on the map** (item 130). The Port Board is nearly edge-on from the map's camera and stands behind a ship, and box 07 lies under a level's name board. Neither is needed to finish the game. A repair means changing the map camera, the places of three name boards, or where the close looks are. The careless route of the play script fails on this every time.
- In Hand-off Debugger, three whole plays have caught an all-dark picture with an empty band just after "Keep this change". It may be a real dark moment and not only the slow machine, and should be watched on a real laptop.
- In Port Rush, the middle picture of the first shift's card, "What Lofty did", was still an empty grey box in the last whole play, although the repair was proved in a single picture.
- In Hand-off Debugger, Florence's band stays empty for about three seconds at the start of the plug step (item 131).
- The large result card in Port Rush covers the right column of the switch board while it is open.
- In Port Rush's working view, a crane's boom still crosses the picture as two pale slabs.
- The spyglass shows faces for Bo only.
- The map at dawn is hazy.
- Three questions from the reviewer were never answered: the high views, the hour running over, and the music.

## Rescue Crew (game 11)

The record is in `docs/redesign/concepts/rescue-crew/QUESTIONS.md` ("Proud test, round 2") and `game/NOTES.md`.

- Crisis Command's result line reads "On time: 10 of 12. Late: 1. A crew sent where it was not needed: 1." It uses colons and counts, and could be rewritten by the writer as a sentence.
- On the valley map, the signboards are blank yellow boards with white names above them, and the names are not shown during the glides.
- The faces at the good-night scene are smaller than planned.
- In Resource Board, a bubble lies over "As it stands".
- In Search Drone, a chimney is outside the picture at one moment.
- Round 2 items 8 and 12 were not done.

## Rocket Base (game 12)

The record is in `docs/redesign/concepts/rocket-base/QUESTIONS.md` and `game/PROUD-PLAN.md` ("Round 3").

- In the room view of the lift-off, the flame is small, because Kestrel is small in the window.
- At 1366 by 768, the view looking up shows Kestrel leaning strongly to the left and cut by the top left corner.
- The top of the closing's white trail bends over like a hook, and the "rising" picture is pale because the fade has begun.
- Florence's sentence about the white trail stays in her band over the world map and the night sky that follow.
- In the opening, a dashed ring round Kestrel's model runs through Imani's speech bubble and the title.
- In T-Minus 60, the opened balloon reading covers the ring round the window, so a child who clicks the window needs a second click.
- Gus is hidden below the shoulders in one scene, his bubble lies over his face in another, and Tomas's eyes are not seen.
- Two play scripts are out of date and should be brought into line with the game: the careless route of `game/play.mjs` looks for the words "comes first" although the game says "both come first", and `levels/5-t-minus-60/play.mjs --again` clicks the covered window ring.

## Games 1 to 6

- **Sky Routes:** the "Send parcels here" sign probably slips about five pixels when the pointer is over it. The repair would be one line in `docs/redesign/concepts/sky-routes/levels/2-landing-pads/index.html` (`.plate.send { transform-origin: 0 0; }`).
- **Robot Farm:** levels 4 to 6 were never played on the built site, and some routes were not run again after the last repairs.
- **Eco Town, City Streets and Sky Routes** have not been played whole since the changes to the shared world map.
- **Discoveries for games 1 to 3** (Florence's discovery glass and the fact card) were to be decided after the next playtest.
- The other known faults of the live games are listed in `docs/RELEASES.md`.

## Larger pieces of work that are waiting

- **The welcome film** was removed on 8 December 2026 and is to be rebuilt once all the games are built. The proposed lines are in `docs/redesign/WELCOME-FILM-WORDS-PROPOSAL.md`.
- **The start page's opening sentence, the curriculum and the six-week plan** were written for six games and have not been changed for twelve.
- **Chapter 3, on Mars (games 13 to 18)**, is described in the briefs (`docs/briefs/`) and has not been planned.
- **The words in the games** that the design agents wrote as placeholders stay until the owner asks for them to be rewritten.
- **Testing by touch:** the backlog of 12 December asked for it, the owner has said mouse only, and the question was never answered in so many words.
- **Music:** all twelve games reuse the four pieces the owner chose for Eco Town; the owner has said more pieces may come.
