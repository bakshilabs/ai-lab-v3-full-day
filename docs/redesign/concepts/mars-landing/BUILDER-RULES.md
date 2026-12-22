# Rules for every builder of Mars Landing

**`../mars-chapter/AGREEMENT.md` wins wherever this file differs from it.** It is the agreement of the six Mars games of 22 December 2026: one cast, one geography, the journeys between games, the map of Mars, the shared shell (the postcard, badge and stamp reveal, the three choices on a finished mission, the creative-play frame, attempts, clocks and gauges), the record keys and the ports. The names, places and ports in this file were changed that day to match it.

Mars Landing is game 14 of the AI Lab for children aged 8 to 12, designed mainly for children of 10 and 11. One director made every design decision: the story, the place, the look, the cameras, the rules and the numbers. Builders build exactly what is written. These rules follow those of Rocket Base and `docs/redesign/GAMES-7-12-UPDATE.md`, and take in the faults that games 7 to 12 ended with (`docs/redesign/FUTURE-UPDATES.md`). They were revised on 22 December 2026 to `docs/redesign/MARS-REVISION-BRIEF.md`: this game follows its record in the specification as written, so it has real time, fuel and confidence in figures, and tries that fail. Where an older shared document says "no timer", "no failing" or "no figures", this file and the briefs win for this game. Section 10 says what is built first and in what order, and section 11 says what to do where a shared part does not exist yet.

Look and feel are part of the first build, not a later upgrade. This is the game in which a child first stands on another world.

## 1. Read first

Read, in this order: `DIRECTION.md`; your own `levels/<your part>/BRIEF.md`; `WORDS-WRITTEN.md` once the writer has made it; `basin/README.md` once the basin exists; `docs/redesign/GAMES-7-12-UPDATE.md`; the last section of `docs/redesign/CLICKABLE-AND-CLUTTER.md`; `../level-kit/README.md`; and the README of each shared module your part uses: `../instruct/` and `../discovery/` for every part, `../world/` for the opening, the closing and the joined game, and `../debrief/` for the closing.

## 2. What you may and may not decide

1. Build your part in your own folder, exactly as your brief says.
2. **You write no words for a child.** Every sentence, label and name comes from the writer's file under the number your brief gives. A name in square brackets in a brief is a working name for a button, not its label. Where the writer's words have not arrived, leave the place empty, list the number in `NEW-WORDS.md` in the game's `game` folder, and carry on. Where you need a sentence that no number covers, list it there with its place and what it must say. Never fill a gap yourself, and never join pieces of sentences in code.
3. Where the brief is silent, or a number does not come out, choose the smallest thing that keeps you moving, write it in `QUESTIONS.md` in your folder with what you did, and carry on. If pride in the work would need a change to the story, the steps or the rules, write that in `QUESTIONS.md` and report it; do not do it.
4. Do not edit `basin/`, the shared modules, `DIRECTION.md`, any brief or any other part's folder. If the basin has a fault that blocks you, work round it in your own folder, write it in `QUESTIONS.md` and report it.
5. Build no ground, lander, person, machine, instrument screen, sound or model of your own. They come from `basin/`. Every outcome comes from the model files in `basin/`. Every discovery is one of the fifteen in `basin/discoveries.js` and is made with the shared module's `found()`.

## 3. The owner's rules

- **Florence is never wrong, never incomplete and never unsure.** This is the one rule kept against the record. Nothing on any screen says how confident Florence is. A mistake, a training, a confidence figure and a recommendation belong to Beady, to Ping, to the height gauge or to Petrel's landing guide. Florence reports what they show and what has and has not been checked.
- **The record is followed as written.** Clocks move and can run out. A drop, a plan, an approach, a descent and a set-down can each fail, and each is then tried again. Fuel, height, distance, slope, rock counts, the seconds of a window and Beady's confidence are shown in figures. Build these exactly as the briefs give them and soften none of them.
- **Discovery Points** are the record's ledger of fifteen one-time events worth 5, 5 and 10. The child sees the shared module's meter without figures and its slips, and never a number of points. There is no other score, no stars, no coins and no speed bonus.
- **"Pause"** stands at the left of the band's buttons whenever a clock is moving; it stops everything and dims the picture.
- **A slow player can always finish.** After two failed tries at the same thing, the third opens one piece of evidence by itself, as each brief says, and never as more words.
- Mouse only, on laptop and computer screens of 1280 by 720 and 1366 by 768. Nothing is built, tested or adjusted for phones or for touch. Clocks show the time in figures.
- Plain British English in full sentences. Words are never cut, covered or shortened to fit: make the button, sign or bubble larger, or let it wrap. The smallest text is 14 pixels, and a figure that must be read while something moves is at least 22 pixels high at 1280 by 720.
- The child can try again without limit, in the way each brief says. Earlier tries stay on show, the failed ones with their cross. What is only watched plays at twice the speed on a repeat; a window for deciding is never shortened.
- **Yellow means clickable.** Yellow fill, a dark edge and a hard shadow are for things that can be pressed and nothing else. Only the most likely next press has the turning outline, and your brief names it for each step; where a brief says "nothing", nothing has it. No glow, halo or sparkle. A thing that only tells has no pill, box, outline or shadow. Words on the picture are white with a thin dark edge. A button that cannot be used yet is not shown. The one golden thing that is not a button is the Discovery Stamp of the closing, which the record asks for and the closing's brief describes.
- **One round map button** in the top left corner of a part, and nothing else along the top except the figures a brief puts at the top right.
- **Instructions are pages** with "Next" and "Back", and every clock is stopped while they show. Once a part is live, Florence's sentences appear and stay without a "Next", as each brief says.
- **A notice never covers something that can be pressed, or a figure.** Picture every slip, bubble and card at the moment it appears.
- **Everything responds** to the pointer through `basin/alive.js`; what is only alive never looks like a button.
- Nothing says "trial" or "placeholder". No model names in any file. No outside service is called for words.

## 4. Rules that belong to this game

1. **Mars is never yellow.** The ground, the sky, the dust, the sunset, every flame and every lamp keep to the colours of section 4 of the direction. No colour in the picture has a hue between 35 and 70 degrees with a saturation above 40 per cent unless it can be pressed. Check each of your pictures by eye beside a yellow button, and with a script that samples the picture area and reports any such colour outside the pressable things.
2. **Failure is real and nobody is hurt.** A Bouncer bounces and rolls far from its flag. A called-off descent takes Petrel back up on its climb engines, whole. A feeler strikes a rock and Petrel climbs. There is no crash, fire, explosion, siren, red wash or frightened face, and every failure is followed by the evidence the child did not have and by another go.
3. **A warning is three things together:** the red-orange triangle beside the thing that disagrees, two soft notes, and the crew's faces turning. Never colour alone, never yellow.
4. **Beady's confidence is a figure and three lamps together.** The figure is in per cent, from 50 to 99, and comes from the model. The three teal-white lamps are bands of it (three from 95, two from 75, one from 60) and are never shown without it or at odds with it. A figure that changes counts to its new value so that the change is seen.
5. **Dust is pale, flat and never blank.** In the thickest dust the horizon or the nearest ground, every face and every word can still be made out. Picture the dustiest moment of your part and check each.
6. **Evidence before marks.** A tick, dash or cross appears at least half a second after the evidence it belongs to, and never beside a sentence that states an aim. A cross is used for a failed try and is never colour alone.
7. **Practice looks like practice.** The practice landing of part 2, and parts 5 and 6 when they are opened again after the landing, are drawn with thin teal edges, and the real Petrel never is. A descent flown again after being called off is real and is not drawn as practice.
8. **Machines move believably.** Petrel never passes through the ground or its own wing; a Bouncer's bounces get lower; the feelers touch before the feet; Dawdle's wheels turn at the speed it drives; no ring, line or label slides without a cause.
9. **The quiet matters.** Where a brief gives a number of seconds of quiet or of slow movement, keep it; it cannot be skipped by clicking.
10. **The numbers are the models'.** Every fuel figure, second, distance and confidence figure on the screen comes from a model file in `basin/`, and `model-check.mjs` reproduces every table in the briefs. If a number in a brief does not come out, stop and report; do not adjust either.

## 5. The rules of feel

1. **People are close.** Meet the head sizes your brief gives, at both screen sizes. If a face cannot be read, the picture is not finished.
2. **The picture has depth.** Near things are sharp and warm; far ground is paler and pinker; outdoors there is always a horizon.
3. **The camera never moves while the child holds or drags anything**, and is still whenever anything can be pressed, except where the creative exploration's brief says otherwise. A held thing stays exactly under the pointer. Every drag also works as a click and then a click.
4. **Labels never cover targets**, another label, a bubble or a face. One bubble and one card are open at a time.
5. **Nothing appears under a pointer that is being pressed.** The button that moves the story on is the last one at the right of the band. No new button appears within half a second at the place of the one just pressed.
6. **The picture keeps its size.** Florence's band always has room for three lines.
7. **Florence's band is never empty**, in any step, wait, ride, cut or repeat. Check the first second of every ride and every fade.
8. **Florence's words and the picture always agree.** Make each result one object, and make every sentence, row, ring and mark from that one object, using the writer's whole sentence for each case.
9. **A click on the middle of a thing chooses that thing**, and a click that misses gets a kind sentence from Florence.
10. **The first result is recorded once**, when the part first ends, and is never replaced.
11. **Positions are shares of the picture.** Use the shares your brief gives and prove them at 1280 by 720 and at 1366 by 768. A `point()` ring stays wholly on the screen at both.

## 6. Rendering and checking

- The cloud machine has no graphics card and draws one or two pictures a second, without glow or soft shadows. That is the machine and not the game. Take single pictures of single page loads with `?at=`, one browser at a time. Run a part's whole play only where your message says so, and the whole game's play only when the main session asks.
- Never stop a run and delete its pictures. A new run goes to a new pictures folder.
- Check every module with `node --input-type=module --check < file`.
- A timing miss on a slow page is played once more unchanged and both are recorded. Never loosen a check to hide a real fault.

## 7. Two scripts, and what each proves

- `play.mjs` plays your part by its `?at=` names and its sample paths and saves a picture of every step. It proves that every step exists and that the record is written as the brief says. It is part of the part: when the part gains or loses a step, the script and the game's `game/play.mjs` change in the same piece of work.
- `mouse.mjs` plays the sample path with real mouse moves, presses, drags and clicks at the places where a child would click, at both screen sizes. It proves that nothing is covered, that every drag also works as two clicks, and that the turning outline is where the brief says.

## 8. Before you report

Make one contact sheet for each screen size. Look at every picture yourself, at full size where the sheet shows anything doubtful. Check your brief's "Finished when" list line by line and report each line as done, not done or not checked, with the picture that proves it. Say what you did not check. List every word number still empty.

## 9. The proud test

Answer the four questions honestly: is the part long enough; does it need more activities or scenes; are you proud of it; are you impressed by the experience. Your yes is a first filter only. A design agent who did not build the game judges the proud test from the contact sheets and writes `game/PROUD-PLAN.md`, and you carry that plan out without design decisions of your own.

## 10. What is built first, and the order after that

**The first builder builds the shared place, `basin/`, and nothing else.** It has these duties:

1. Build `basin/` exactly as sections 4, 11, 12 and 14 of the direction say, with a `README.md` that tells a level builder how to use each file.
2. Write the six model files from the tables in the briefs and `model-check.mjs`, which reproduces every table under Node. `beady-model.js` must give the same answers as `reference/beady-model.mjs`, and `descent-model.js` the same as `reference/descent-model.mjs`.
3. Write `discoveries.js` with the fifteen events, their values of 5, 5 and 10, and the writer's thirty sentences, and `discoveries-check.mjs`, which proves that the values add up to 100.
4. Deliver the colour check of rule 4.1 as a script that any level builder can run on a picture.
5. Deliver these **sample pictures, each at 1280 by 720 and at 1366 by 768**, with the people standing where each brief puts them and Florence's band under each (the band may hold no words yet):
   1. The chart room at 06:10 from the opening's camera, with Mars in the window, the crew and Beady showing 99.
   2. The practice corner at 07:00 from Terrain Trainer's camera, with the shelf, the trays, card t3 beside card e1, and Beady's confidence glass.
   3. The chart table at 08:30 from Landing Zone Scout's camera, with the whole basin, the four rings, the four flags in their holder and Beady's pick.
   4. The same table with Striped Shelf close up and the [Slope] sheet open.
   5. The console at 10:15 from Sensor Fusion's camera, at moment 1, with the three screens, the decision line and its seconds.
   6. Petrel's cabin at 12:40 in clear air at 6,000 metres, from Dust Storm's camera.
   7. The same cabin at 1,500 metres in the thickest dust, with Beady's screen and Ping's screen.
   8. Final Descent at gate 3 below the haze, with the long shadows, both instrument screens, the fuel, the height and a window's seconds in the band.
   9. Final Descent called off: Petrel rising on its climb engines.
   10. Touchdown in the engine dust from the low camera, with the two cards and the fuel.
   11. The crew on the ground after the landing, with the flag, in clear light.
   12. Dawdle in the expedition country at sunset, with at least three things on the skyline.
   13. The closing at 18:30 with the blue glow and the three faces.
   14. The Landing Chart with every sign and a full day's marks.
   15. One picture of each of the four mission colours on Petrel, a Bouncer, Dawdle, a flag and a shoulder patch, each beside a yellow button.
6. Run the colour check on all of them and deliver its output.

**No level is started until someone other than the first builder has judged the sample pictures** against the four points of section 14 of the direction.

**The order of the levels after that.** Builders take the levels in this order; levels in one group may be built at the same time by different builders, and a group is not started until the group before it has passed its "Finished when" lists.

1. Terrain Trainer and Landing Zone Scout. They prove Beady, the confidence glass, the chart table and the flags, which everything later uses.
2. Final Descent. It is the hardest level and proves the live clock, the fuel, the windows and the call-off. Its fullest band must fit before anything else copies its furniture.
3. Sensor Fusion and Dust Storm, which reuse the live clock and "Pause" that Final Descent proved.
4. Touchdown, which needs Final Descent's fuel and Petrel's low-camera pictures.
5. Mars Expedition Studio.
6. The opening and the closing, which need the finished look of everything else and the shared parts of section 11.
7. The joined game and the Landing Chart.

## 11. Where a shared part does not exist yet

Do not wait for any of these, and do not build more than is written here.

| The shared part | What the builder does |
|---|---|
| The map of Mars for chapter 3 | It is built first by the map builder in `../world/mars/` (agreement, section 4). Build no stand-in and no `game/standin-world.js`. Use `titleBeat()`, `worldState('mland')` and the arrival of `world/mars/arrive3.js`; "Finish" and the chart's round world button go to `../../world/mars/index.html?from=mland`. |
| The postcard reveal, the role badge and the Discovery Stamp | Call `reveal()` of `../mars-chapter/shell/rewards.js` (agreement, section 5.2) with what step 5 of `levels/8-closing/BRIEF.md` hands it. Build no `reveal-standin.js`. It stores under `marslanding.rewards.v1`. |
| The Explorer Passport | Nothing. Build no Passport and no link to one. |
| The frame for "Continue Creating", "Replay Mission" and "My Discoveries" | Call `finishedChoices()` of `../mars-chapter/shell/finished.js` over the Landing Chart when the mission is complete (agreement, section 5.3). The Studio calls `creativeFrame()` with the key `marslanding.creative.v1`. |
| Read-aloud | Nothing. Build no speaker button and leave no empty place for one. |
| Points that belong to one attempt, and rewards that are never taken away | Use `gameRecord()`, `stampEarned()` and `newAttempt()` of `../mars-chapter/shell/attempt.js` (agreement, section 5.4), with the shared discovery module as it stands. `marslanding.rewards.v1` is never cleared. |
| Clocks, the fuel figure, Beady's confidence, "Pause" and the sounds of a failed try | Take them from `../mars-chapter/shell/figures.js` and follow section 6 of the agreement. Build none of your own. |
| The far models of other games' things (Albatross, Lantern) and the child's marks | Take Albatross and Lantern from `../mars-chapter/shell/far.js`, and call `mark('mland', …)` and `marks()` of `shell/marks.js` as section 16 of the direction says. |
| A shared part that has not been delivered when you reach it | Take your next duty and come back. Do not build a stand-in. |
| Anything else shared that a brief names and you cannot find | Stop that step, write it in `QUESTIONS.md` and report. Do not invent it. |

No stand-in for a shared part is built in this game.

## 11a. The builder of the joined game has eight more duties

1. Build `game/` with the Landing Chart of section 7 of the direction and the nine parts in order.
2. Keep the list of finished parts under `marslanding.game.v1` in the shape the shared world module reads, with the id `mland`.
3. Show every mark of section 5 of the direction on the chart from the record, the failed tries too, and picture the chart after each part for both landing places.
4. Write core completion at the end of Touchdown, and make the closing reachable from the chart whether or not the creative exploration was opened.
5. Keep `marslanding.creative.v1` and `marslanding.rewards.v1` untouched by "Replay Mission" and by "Start a new game".
6. Put the one round world button at the top left of the chart, which goes to the map of Mars, and put the ordinary small buttons in the row at the top right.
7. Write `game/play.mjs` with a straight route, a careless route in which every kind of try fails once, and a route that goes back into parts from the chart, and keep it up with every part.
8. Run the release check of section 7 of `docs/redesign/BACKLOG-4-6-SHARED-PLAN.md` when the main session asks.

## 12. What you never do

You never write or reword a sentence for a child. You never change the story, the steps, the rules, the numbers or the look. You never make a clock kinder, a fuel cost smaller or a failure softer than the brief gives it. You never commit, push, release or deploy. You never stop a process you did not start or delete a picture folder. You never work on the owner's MacBook unless your message says so. You never use yellow for something that cannot be pressed.
