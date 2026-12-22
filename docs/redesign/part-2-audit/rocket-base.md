# Rocket Base (game 12) against the Mini-Game Design Bible, Part 2

This is a written comparison only, made on 22 December 2026 by reading the code, the briefs and the notes. No game code was changed and no play was run. The specification is `docs/briefs/mini-game-design-bible-part-2.txt`; its record for Rocket Base is lines 1765 to 1911. Paths below are relative to `docs/redesign/concepts/rocket-base/` unless they start with `docs/`.

## 1. In short

The built game has the five mini-games the specification names, with the same names, plus an opening and a closing level. Engine Fire, Shake Test, Navigation Malfunction and T-Minus 60 match the specification's core interactions closely; Abort Drill is built differently, as a board the child wires in advance and then tests with drills, rather than a fast emergency in which the child reacts. The Discovery ledger has fifteen one-time events adding up to 100, each with a trigger in the code, and the fact card unlocks at 75. Missing are the approved mission briefing, the creative "Rocket Workshop and Flight Playground", the role badge and postcard, the Passport, the approved career line, the approved fact topic and read-aloud. In the specification Florence raises the alerts and navigates; the built game gives those parts to Tick and Compass, which keeps the owner's rule. The opening already lets the child paint and badge the rocket, which is a good start for the creative workshop, but free flying and landing would be new work.

## 2. The mini-games

The game page lists seven levels in `game/game.js` lines 46 to 54: the opening, the five mini-games and the closing. Shake Test and Navigation Malfunction both open after Engine Fire and can be played in either order; Abort Drill needs both (the `needs` lists on those lines).

- **Engine Fire** is `levels/1-engine-fire/`. The child fires the engine with a lever, and twice a reading goes strange: once a sensor is wrong and the engine is healthy, once the engine really has a fault (`levels/1-engine-fire/BRIEF.md`, "What this level is for", and lines 54 to 65). The child eases back to "Low", compares paired gauges, taps a wire or asks Gus, and chooses to check or fix. This matches "start the firing sequence, monitor alerts and decide", and the escalation line about a drifting sensor or the reverse. The alerts are the console's, not Florence's.
- **Shake Test** is `levels/2-shake-test/`. The child shakes the top half of the rocket in different kinds of shake, reads paint lines on eight parts, may ask Priya to measure, and has only four braces for eight parts. This matches "increase test intensity, inspect failures and choose what to reinforce". The specification's "every fix adds small weight or cost" is built as a limited number of braces, with no cost shown, which keeps the owner's rule of no budget. Hidden weak points that appear only in one kind of shake match the escalation line.
- **Navigation Malfunction** is `levels/3-navigation-malfunction/`. The child flies an ordinary simulated flight, then throws trouble at Compass, asks three sources at a freeze, and tapes the culprit, meeting a faulty part, old information and a wrong assumption; at the end two troubles come together and a person takes over (`levels/3-navigation-malfunction/BRIEF.md` lines 7 to 60). This matches the specification closely. The difference is that Compass, not Florence, navigates, and the child does not choose "continue, recalculate or fall back" as three named options; the child points at the cause instead.
- **Abort Drill** is `levels/4-abort-drill/`. The child wires a board in advance: for each of three troubles at two moments ("On the pad, before the engines start" and "After lift-off"), a plug goes to "Carry on", "Hold the countdown", "Hand control to the pilot" or "Escape", and then drills with two test dummies show whether each plan is safe (`levels/4-abort-drill/BRIEF.md` lines 9 and 24 to 27). The specification asks for "a high-speed emergency simulation" in which the child diagnoses the failure and chooses the procedure, with less decision time closer to launch. The built level keeps the four responses, the moments and the idea that giving up the flight can be right, but the child plans calmly beforehand rather than reacting under time pressure. This is the largest difference in the game.
- **T-Minus 60**, the final challenge, is `levels/5-t-minus-60/`. The child asks five stations, starts the count, meets a high-wind warning that Tick's checklist does not cover, compares it with the Evidence Wall from the four tests, chooses "Go", "Wait" or "No-Go" and pins evidence that covers the decision (`levels/5-t-minus-60/BRIEF.md` lines 7 to 73). This matches "review the warning, compare it with test evidence and choose GO, HOLD or ABORT", judged against evidence. Two differences: there is only one final warning, so the specification's "different final warnings change whether the correct call is launch or delay" is not built; and every path ends with a launch, after waiting or the next morning (line 36).

## 3. Mission briefing

The game opens now with a title screen and "Start", then the world map, where Florence says "The whole city has built one last thing: a rocket. Its capsule is setting off by road now. Shall we ride with it?" (`levels/0-opening/level.js` line 30), then a ride with the capsule ("This is the capsule of the rocket Kestrel. Two astronauts will sit inside it.", line 32), then Captain Imani on the lawn. The child paints the rocket, chooses a patch, and launches a foam model in an ordinary test and then an unusual one, which carries the hour's idea (`levels/0-opening/BRIEF.md` lines 32 to 44).

The approved briefing (specification line 1773) is: "Your rocket is almost ready for launch! Florence can help check its systems, but you'll need to investigate anything unusual. Can you decide when it's safe to begin the adventure?" It does not say Florence is wrong, so it agrees with the owner's rules. It could join the opening as Florence's sentence when the sign pops on the world map, in place of or after the `map` sentence (`levels/0-opening/level.js` line 30), or as Florence's words on the arrival page on the lawn (brief step 4, line 35). Both places are in `levels/0-opening/level.js`; adding it means a new sentence from the writer.

## 4. Discovery Points

The game has a ledger in `base/discoveries.js` lines 11 to 58, used by the shared module `docs/redesign/concepts/discovery/discovery.js`. It holds fifteen events, three for each mini-game, worth 5, 5 and 10, which add up to 100. The module warns if a ledger does not add up to 100 (`discovery.js` line 75), awards each id only the first time (`found()`, line 165), and unlocks the fact card only when three quarters is reached and the closing has been played (lines 181 and 224). The child sees a ring that fills and a sentence beginning "You", never a number. The comment at the top of `base/discoveries.js` (lines 4 to 7) still says "NOT FINISHED", although every event now has its words; the comment is out of date.

Each event in the specification's record against the built trigger:

- Engine Fire, "inspect warning signs": matched by `engine.inspect`, clicking a gauge at a warning so that its pair stands side by side (`levels/1-engine-fire/level.js` line 235).
- Engine Fire, "test a likely cause": matched by `engine.test`, tapping a wire or asking Gus at a warning (lines 248 and 250).
- Engine Fire, "choose a safety-first action based on evidence": matched by `engine.safe`, easing back to Low, looking at two or more things and choosing the supported action (lines 330 and 395).
- Shake Test, "inspect vibration evidence": matched by `shake.inspect`, reading the paint lines of three parts after a shake of the child's own (`levels/2-shake-test/level.js` line 240).
- Shake Test, "compare two possible weaknesses": differs. `shake.compare` is opening one part whose history shows two results from two kinds of shake (line 242), which compares two tests of one part rather than two weaknesses.
- Shake Test, "improve the design or escalate a concern": matched by `shake.improve`, bracing a part that came loose and seeing it hold, or acting on Priya's measurement (lines 374 to 377). One of its routes is the first long launch shake ending with every part held, which can happen without any revision.
- Navigation Malfunction, "check more than one navigation source": matched by `nav.sources` (`levels/3-navigation-malfunction/level.js` line 213).
- Navigation Malfunction, "compare competing readings": matched by `nav.compare`, seeing one freeze where a source stood apart and one where all agreed (line 214).
- Navigation Malfunction, "identify whether the issue is data, hardware or a faulty assumption": matched by `nav.diagnose`, taping a culprit and the next flight succeeding (line 327).
- Abort Drill, "inspect trigger conditions": matched by `abort.triggers`, opening all three trouble lamps (`levels/4-abort-drill/level.js` line 239).
- Abort Drill, "test delayed versus immediate response": differs. `abort.timing` runs one trouble at both moments, before the engines start and after lift-off (line 339); this compares two moments, not a slow and a fast response.
- Abort Drill, "take the safest defensible action": matched by `abort.safest`, a full drill ending with every case safe after the child moved a plug because of a drill (line 399). Nothing asks the child to explain why speed was not the goal.
- T-Minus 60, "review unresolved risks": matched by `count.review`, asking all five stations and reading a card on the Evidence Wall (`levels/5-t-minus-60/level.js` line 321).
- T-Minus 60, "compare launch and no-go evidence": partly matched by `count.compare`, looking at both Tick's checklist and the balloon panel at the warning (line 390).
- T-Minus 60, "make and justify the final decision": matched by `count.justify`, keeping a decision with evidence pinned that covers it (line 455).

Nothing can be earned twice within the game. "Start a new game" asks for confirmation and then wipes the discoveries along with the record (`game/game.js` lines 270 to 271, which call `disc.reset()`). That starts a new attempt, which the specification allows, but it also forgets a fact card already turned over, where the specification says earned stamps are never revoked (line 101).

## 5. Debrief, questions and reward

The closing now (`levels/6-closing/BRIEF.md` lines 19 to 42) does this in order: a radio call from the capsule in orbit; Captain Imani's clipboard opens as the Mission Debrief with the shared headings "What happened", "The important trade-off" and "What you did" (`levels/6-closing/level.js` line 39); a notes page; Florence's three questions, which never block and have "Give me a hint"; the fact card if unlocked; three people with job cards; and a last radio call that points to Mars before the child returns to the world map. I did not find a teacher's question for the class in this closing by searching the code for it.

Against the specification's order (final challenge, creative exploration, debrief and recap, postcard and badge reveal with the Discovery Stamp and fact), the creative step is missing, and there is no postcard, no role badge and no Discovery Stamp. The fact card is shown on its own, which is the older form the specification replaces (line 15). There is no Passport.

The three recap prompts against the built questions (`levels/6-closing/BRIEF.md` lines 55 to 88):

- "What should an unusual reading trigger?" is partly covered by question 1, from Engine Fire, about why a new sensor could not cure the second warning: when two paired gauges agree and both are unusual, the engine itself has changed.
- "What does testing prove?" is covered by question 3, from T-Minus 60, which asks what the team knew when the high wind was beyond the tested line ("A test proves what was tested and nothing beyond it").
- "Why can No-Go be correct?" is touched by the same question 3 ("That is why stopping to find out is a real answer"), but no question asks it on its own. Question 2, from Shake Test, asks which part had to have a brace and is about measuring against a limit, which is not one of the specification's three prompts.

The fact topic differs. The approved topic is "The Rocket That Comes Back" (specification line 1909); the built card is "High winds above the launch pad" (`base/discoveries.js` lines 62 to 63).

The career line differs in form. The approved badge is "Mission Safety Lead" with "Aerospace test engineers check spacecraft systems carefully before they are used in real missions." (line 1905). The built closing shows three jobs: a rocket engineer, a test engineer and a weather forecaster (`levels/6-closing/level.js` lines 104 to 105). The test engineer's sentence is close in meaning to the approved line but is not the same words.

## 6. Creative exploration

The approved direction (line 1891) is "Rocket Workshop and Flight Playground. Customise a fictional rocket, launch it in a cartoon simulation and use joystick-style controls to fly and land safely in the creative sandbox. No required launches or realistic operational instructions. Optional: land at a target landing pad." There is no creative exploration in the built game.

Some of it can be reused. The opening already lets the child paint the rocket with one of five colours and choose a patch, which then appear on the real rocket, the foam model, a flag and the crew's sleeves (`levels/0-opening/BRIEF.md` lines 37 to 38), and the game page can already reopen the opening straight at the painting step (`game/game.js` line 47, `replay: 'at=paint'`, and line 280). The rocket model is in `base/rocket.js`, the base and pad in `base/base.js`, the sky in `base/sky.js`, and T-Minus 60 has a lift-off. The record (`base/record.js`) is browser-local and could hold a separate creative save.

My rough size is large. Painting exists, but a flight the child steers with mouse controls, a cartoon landing on a pad, safe failure and reset, and a separate autosave are all new, and nothing in the game lets the child steer a rocket today.

## 7. Access and recovery

- **Read-aloud** is missing. I found no speech or read-aloud code in any shared folder or in this game.
- **One instruction at a time** exists. Instructions come as short pages through the shared module `docs/redesign/concepts/instruct/`, with "Next", "Back", "Show me" and "Skip the instructions"; the Engine Fire brief requires that the pages wait unchanged without the mouse (`levels/1-engine-fire/BRIEF.md` line 128).
- **Hints after failed tries**: the closing questions have "Give me a hint", and T-Minus 60 gives Florence's guiding sentence when the pinned evidence does not cover the decision (`levels/5-t-minus-60/BRIEF.md` line 69). I did not check each mini-game for a hint after repeated failed clicks.
- **Undo and retry** exist at least in Engine Fire ("Fire both tests again", `levels/1-engine-fire/BRIEF.md` line 71), in Navigation Malfunction (tape can be taken off and the flight flown again), in Abort Drill (plugs can be moved and drills run again) and in T-Minus 60 (Wait and No-Go). Not checked in detail for Shake Test.
- **Replay of a finished mini-game** exists: a finished level's signboard on the base map opens it again (`game/game.js` line 280), and discoveries are not awarded twice.
- **Restart with confirmation** exists: "Start a new game" asks "Start again from the beginning?" (`game/game.js` lines 65 and 270). It forgets the fact card as well (section 4).
- The specification's three choices for a finished mission ("Continue Creating", "Replay Mission", "My Discoveries") do not exist as such; the base map has "My discoveries" and the signboards.

## 8. Disagrees with the owner's standing rules

- Line 39 says Florence "can be incomplete or wrong". The owner's rule is that Florence is never wrong; in Rocket Base the machines that can be wrong are a sensor, Tick and Compass.
- Line 1785 has the child "monitor Florence's alerts", line 1829 says "Let Florence navigate … a questionable recommendation", and line 1869 has "Florence flags one last unusual condition". The built game gives these to the console, Compass and Wen's balloon panel, which keeps the owner's rule.
- Line 1809 says "Every fix adds small weight or cost". The owner's rule is no budget or cost; the built game limits braces to four instead.
- Line 1891 asks for "joystick-style controls" in the creative flight. This is not against the owner's rules if the controls are worked by the mouse, but a real joystick or keys would be; the owner said mouse only.
- Line 131 asks that layouts work on "the supported tablet and computer formats"; the owner said laptop screens only, with iPads working as laptops do.

## 9. Questions only the owner can answer

- Should Abort Drill become a fast emergency in which the child reacts, as the specification describes, or stay as a board planned in advance and tested by drills?
- Should T-Minus 60 gain more than one final warning, so that the right call is sometimes to launch at once and sometimes to wait?
- Should the fact card change from high winds to the approved "The Rocket That Comes Back"?
- Should the three job cards be replaced by, or joined with, the approved "Mission Safety Lead" badge and the aerospace test engineer line?
- Should "Start a new game" keep a fact card that has already been turned over?
- For the Flight Playground, which mouse controls should stand in for a joystick?
