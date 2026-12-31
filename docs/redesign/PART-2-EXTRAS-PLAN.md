# Part 2 of the brief: the extras the directors left out, and a plan for them

This plan was written on 31 December 2026 by the design agent "plan-extras". It is a plan only. No game code was changed and no browser was run for it, because three helpers were playing the games on the same machine.

The owner asked for the extras of Part 2 that the directors left out to be taken up game by game, starting with the small ones. They are items 5 to 7 and 11 to 23 under "Not built" in `docs/redesign/PART-2-REMAINING.md`. The task also named the Party Probability meter of Operation Surprise, which is item 24 there, so item 24 is included too. Items 25 to 29 (Smart Port, Rescue Crew, Rocket Base, Community Planners and Mars Mayor) were not asked for and are not in this plan.

"The brief" below is `docs/briefs/mini-game-design-bible-part-2.txt`, quoted with its line numbers. Paths that begin with a folder name are under `docs/redesign/concepts/`.

**The owner's rules that win over the brief.** Florence is never wrong, incomplete or unsure. The games are played with a mouse. The twelve older games have no budget and no coins. The live Eco Town keeps its six levels. The owner also said of the Homes trial that a prediction step and a closing reflection are too complex for this age group, and of every game that things which only tell must not add clutter.

**What I read and what I did not.** I read the brief's lines for every extra. I read the level code for Game 0's ending, the shared creative frame, Eco Town's Power, School and Homes levels, City Streets' Morning Rush, Festival Frenzy's Pick the Line-up and Tip's rules, Impossible Inventions' Frankenstein Builder and Inventor Showdown, Operation Surprise's Cake Smuggler, and Power City's Demand Detective, Grid Balancer and Blackout Challenge. For Sky Routes, Robot Farm, Wildlife Detective, Battery Boss, The Bubble, Go Viral!, Crash Test and Crazy Brief I read the game's `PART-2-PLAN.md` and searched the level code, and did not read each level through. Nothing here was seen in a picture.

**Three things I found that differ from the comparison in `PART-2-REMAINING.md`.**

1. Demand Detective already has the brief's day shapes. Its four day cards are a Monday and a Thursday (school days), a Sunday, and the Saturday of the Lantern Parade (`power-city/levels/1-demand-detective/level.js`, lines 27 to 32), and the child compares them when choosing two for the Forecaster. Grid Balancer also has a second evening with a parade.
2. Several extras called small are not small when they are built honestly. Placing Florence's change in Morning Rush, and look-alike acts in Pick the Line-up, each need a real choice with two different results, which means new sums, new pictures and new sentences. A click that decides nothing is not worth building, and the Morning Rush builder took exactly such a click out.
3. Cake Smuggler's result cards do not show the routes' times. The comparison said this "was never checked". Each card shows the flowers and the clue cards only (`operation-surprise/levels/1-cake-smuggler/level.js`, line 120). This is a real small gap and it is in batch 1.

## 1. Every extra

There are 33 extras. I recommend building 6 now, building 9 later and leaving 18 out.

### Across all games

**E1. A shorter creative play after Game 0 (item 5).**
The brief says (line 73): "For a first-time player taking Game 0, temporarily reduce creative exploration from 9 to approximately 4 minutes and preserve the 45-minute core. ... These are design targets, not enforced countdowns."
What is built: nothing. The creative frame has no clock at all (`explorer/creative.js`), by decision 18 of the shared plan.
Size: small. Conflict with a rule: none.
Recommendation: build now, in the only form that keeps "no countdown". On the day a child has just finished Game 0, Florence adds one sentence to the invitation of the first creative play, saying that there is time for a short play today and that the world is saved for another day. Nothing is timed and nothing is taken away.

**E2. The drag target of the sun in Eco Town's Power level (item 6).**
The brief says (line 2837): "Check the reported confusing drag target, walking-bus dog target and house-colour correction as part of the early acceptance pass."
What is built: the sun has a dotted path, a yellow mark to drag it to, and the sentence "Drag the sun to the yellow mark." A drag may begin anywhere within 80 pixels of the sun, it follows the path however loosely the mouse moves, and it finishes by itself at 86 hundredths of the way (`levels/power/level.js`, lines 315 to 317). No note records that anyone looked at it after the pilot's report. One thing may still confuse: the mark is a yellow square, and in these games yellow means "click me", but a click on the mark does nothing.
Size: small to check. Conflict: a repair would change a level of the live Eco Town, which this week's common rules forbid without the main session's word.
Recommendation: build now as a check in pictures (batch 1). The repair is written in batch 1b and waits for that word.

**E3. The dog in Eco Town's walking bus (item 6).**
The brief: the same line.
What is built: at a stop with a puppy, a yellow square with a bobbing arrow stands at the puppy, Florence says to click the puppy, and one hit box 2.6 units wide and 2.2 high takes the click (`levels/school/bus.js`, lines 57 and 58). After twenty seconds without a click the button "Florence, please walk us there" appears.
Size: small to check. Conflict: as E2.
Recommendation: build now as a check in pictures. A repair, if needed, is in batch 1b.

**E4. Correcting the house colour in Eco Town's Homes level (item 6).**
The brief: the same line.
What is built: the roof's colours are offered only while the roof is the next part, and the door's colours only at the door step (`trial/trial.js`, line 327). Once the roof is down, its colour cannot be changed. This is very likely the fault the pilot reported, and it is still there.
Size: small. Conflict: as E2.
Recommendation: build now as a check in pictures, and I expect the repair in batch 1b to be needed.

**E5. A visual hint after repeated failed tries (item 7).**
The brief says (line 131): "After repeated unsuccessful interaction, provide a contextual visual hint rather than more text."
What is built: the questions have "Give me a hint", some levels have "Show me" or a timed helper, and the one next press always has the turning outline. No shared code notices clicks that land on nothing (`pressable/pressable.js` and `level-kit/stage.js` have none).
Size: medium. Conflict: none.
Recommendation: build later, in batch 2, as one shared part: after three clicks in ten seconds that land on nothing that can be pressed, the thing with the turning outline hops once and a drawn pointer glides to it. It needs a short design with test pictures first, because a click on a three.js picture cannot tell the shared code whether the level accepted it.

**E6. Artwork rendered on a machine with a graphics card (item 11).**
The brief says (line 2855): "Complete the postcard illustrations and consistent framing, golden stamp animation, eighteen role badge illustrations".
What is built: every postcard, fact picture and badge of games 1 to 12 was rendered in the cloud without glow.
Size: medium. Conflict: none.
Recommendation: build later, in batch 4. It needs the owner's MacBook to be awake, and it is rendering work and not design.

**E7. Proof-reading the facts and checking the research links (item 12).**
The brief says (line 2855): "Proofread the selected fact drafts and check the linked research; do not reopen the approved topics or badge names."
What is built: the nineteen facts stand in each game's `game/rewards-data.js`. No record says that they were proof-read or that a source was opened. Eco Town's own fact was written from memory.
Size: small. Conflict: none.
Recommendation: build now. It is a job for the writer and one helper, with no builder (section 3.4).

### City Streets

**E8. A final challenge of its own (item 13).**
The brief says (line 415): "Run the live district simulation and judge whether it works for people, not merely a headline metric."
What is built: Morning Rush runs the whole district live, the child judges four outcomes and changes the plan, and the Goal board follows. That is the brief's sentence already; the brief's own Morning Rush record (line 393) has the same objective.
Size: large. Conflict: none.
Recommendation: leave out. A separate level would be a second Morning Rush.

**E9. The child places Florence's change in Morning Rush (item 14).**
The brief says (line 401): "ask Florence for one change that helps a chosen goal, place that change and run the morning again."
What is built: each of Florence's eight changes has one fixed place and builds itself in a wide view (`city-streets/morning-rush/model.js`, `spot`). The builder took out a "Put it here" click because it decided nothing, and wrote that the level would be better if the child could place the change in one of two places with different results.
Size: medium when built with a real choice; a small build would be a false click. Conflict: none.
Recommendation: build later, in batch 3: two places for each change where a place truly matters (the crossing, the slower street, the extra bus), each with its own result in the sums.

### Sky Routes

**E10. A final challenge separate from the fifth mini-game (item 15).**
The brief says (line 565): "Manage a busy fleet using robust constraints and human intervention rather than individual control of every drone."
What is built: Thirty in the Sky is exactly this.
Size: large. Conflict: none.
Recommendation: leave out. A sixth level would be a second whole day of thirty craft.

**E11. Replay variations in Airspace Rule Builder (item 16).**
The brief says (line 511): "Bird migration, airport restrictions, bad weather and sensor failures appear."
What is built: the aeroplanes' way in is in Sky Rules; the wind and the broken sensor arrive in Thirty in the Sky, where the child gives each a rule.
Size: medium. Conflict: none.
Recommendation: leave out. The child already meets each of these once, in the level where a rule for it has a visible effect.

**E12. Later emergencies in Emergency Priority (item 16).**
The brief says (line 533): "Later emergencies happen during weather or landing-pad closures."
What is built: Make Way! has one emergency on a calm evening. Thirty in the Sky has the emergency flight on the same day as the wind and the closed pad.
Size: medium. Conflict: none.
Recommendation: leave out, for the same reason as E11.

**E13. Random differences between runs of Fleet Control (item 17).**
The brief says (line 555): "Random closures, weather and demand spikes make each run slightly different."
What is built: the closed pad changes in turn from run to run and everything else is the same.
Size: small. Conflict: none with a rule, but it works against the level's lesson.
Recommendation: leave out. The child changes one rule and runs the day again to see what that rule did. If the day also changed by chance, the child could not tell the rule's effect from luck. The closed pad already makes each run a little different.

### Robot Farm

**E14. Other seasonal shifts on a replay of New Season Harvest (item 18).**
The brief says (line 703): "Different seasonal shifts can appear on replay."
What is built: one autumn evening only.
Size: large. Conflict: none.
Recommendation: build later, in batch 4. A second season (for example a misty spring morning with pale young crops) would give a replay something new to find, which is worth having, but it is a new set of pictures, examples and sentences and needs a director's plan.

### Wildlife Detective

**E15. A misleading clue that changes between runs (item 19).**
The brief says (line 851): "Different runs can change one misleading clue."
What is built: the Case Board has the same findings every time.
Size: medium. Conflict: none; the misleading clue belongs to Spotter, the Tracker or Buoy 3 and never to Florence.
Recommendation: build later, in batch 3: on a replay of the mission one weak finding is swapped for another weak finding from a second machine, with its own card and reason.

### Power City

**E16. Battery Boss as the brief words it (item 20).**
The brief says (line 951): "Charge during surplus and discharge during shortages while preserving reserve capacity."
What is built: the child decides when the big jobs happen and the jars fill and empty by themselves.
Size: large. Conflict: the brief speaks against itself here, because its creative direction says (line 1013) "Keep the existing forecast, storage, balancing and blackout mini-games unchanged."
Recommendation: leave out.

**E17. Cost in Grid Balancer (item 21).**
The brief says (line 975): "Blackouts, waste, cost and emissions move together."
What is built: the hours the balance was level and the hours the plants had their lamps.
Size: small. Conflict: yes. A cost is money, and the twelve older games have no budget or coins.
Recommendation: leave out. I looked for a form without money and found none that is not already in the game: what the city gives up is shown as places that wait and as the Old Engine's pollution.

**E18. Weekend, school-day and event shapes in Demand Detective (item 21).**
The brief says (line 911): "Weekends, school days and events create different shapes."
What is built: this is built. The child compares a Monday, a Thursday, a Sunday and the Saturday of the Lantern Parade, each with its own shape.
Size: nothing to build.
Recommendation: leave out, because it is there. `PART-2-REMAINING.md` should say so.

**E19. A different surprise on a replay of Blackout Challenge (item 21).**
The brief says (line 999): "Different surprise events can be used on replay."
What is built: one storm. "Try the night again" replays the same storm, which is right, because the child is testing a different plan against the same night.
Size: large. Conflict: none.
Recommendation: build later, in batch 4, and only for a replay of the whole mission, never for "Try the night again". A second night (for example a turbine stopped for repair, reported by the Forecaster) needs its own sums and pictures.

**E20. The child explains the key trade-off in Blackout Challenge (item 21).**
The brief says (line 1005): "10 recover the grid through a considered sequence and explain the key trade-off."
What is built: the level's result states what the night cost, and the Mission Debrief shows "The important trade-off" made from the child's own night. A question that asked the child about the trade-off was built on 12 December and taken out on 28 December to make room for the brief's own three prompts.
Size: small. Conflict: yes, in spirit. It would be a fourth question, and the owner has said that a closing reflection is too complex.
Recommendation: leave out.

### Festival Frenzy

**E21. Look-alike acts in the first mini-game (item 22).**
The brief says (line 1061): "Similar-looking choices test whether the system overgeneralises from a few early actions."
What is built: twenty acts, each plainly of one kind. Tip counts kinds only, and the level's proofs ("results that must come out") rest on that.
Size: medium, not small. It needs at least one act that looks like one kind and belongs to another, a new rule in Tip, a new card that says why Tip chose it, new sentences, and the level's proofs run again. Conflict: none; Tip is the machine that over-generalises.
Recommendation: build later, in batch 2, from a short design with test pictures. The ground already has a good pair to start from: the Pizza Wheel's cook spinning dough and Hoop Lane's hoop spinner both spin a ring overhead.

**E22. A second bubble in The Bubble (item 22).**
The brief says (line 1105): "Different bubbles form around gaming, music, food or sport."
What is built: Bo's bubble, and Ines's food bubble inside one of Florence's questions.
Size: medium. Conflict: none.
Recommendation: build later, in batch 3, as a second visitor on a replay of the level.

**E23. Posts to compare in Go Viral! (item 22).**
The brief's ledger for Go Viral! asks the child to compare reliable and unreliable posts, while its record of the mini-game (lines 1113 to 1131) is about ranking and crowds and has no posts.
What is built: no posts; the child compares two crowds made by two strengths of Tip's megaphone. Comparing posts is what the child does in Fake Out!.
Size: medium. Conflict: none.
Recommendation: leave out. The brief's own record of the mini-game does not ask for posts, and adding them would make Go Viral! a second Fake Out!.

**E24. A final challenge as a level of its own (item 22).**
The brief says (line 1159): "Keep recommendations useful, varied and trustworthy as popularity shifts crowds."
What is built: the second part of Fake Out! and the light show of the finale.
Size: medium. Conflict: none.
Recommendation: leave out. Go Viral! and Fake Out! together are this sentence.

### Impossible Inventions

**E25. A cost for parts in Frankenstein Builder (item 23).**
The brief says (line 1251): "Components have weight, cost, power and compatibility limits."
What is built: weight, three brackets and tags that say how two parts get on. The child cannot carry every attractive part.
Size: medium. Conflict: yes, a cost is a budget.
Recommendation: leave out. Weight and brackets make the brief's point without money.

**E26. Parts that turn (item 23).**
The brief says (line 1249): "Drag components together, rotate and connect them".
What is built: parts snap into their places. A click on a fitted part sends it back to the pegboard.
Size: small as decoration, medium if the way a part faces changes the test. Conflict: none.
Recommendation: leave out of the mission. A turn that changes nothing is a click without a decision, and a turn that changes the test is a new set of sums for sixteen parts. If the owner wants turning, the right place is the Invention Workshop, as a personal mark.

**E27. A heat test in Crash Test (item 23).**
The brief says (line 1269): "A dramatic test chamber with drop, shake, soak, heat, overload and obstacle options."
What is built: four tests (the weigh-in, the ride, the wriggle and the rain).
Size: medium. Conflict: none.
Recommendation: leave out. Nothing in a lift for a dog is heated, so the test would have nothing to find.

**E28. An obstacle test in Crash Test (item 23).**
The brief: the same line.
What is built: none.
Size: medium. Conflict: none.
Recommendation: build later, in batch 3. A lift to a loft does meet things in its way (the loft's beam, the washing line), so this test could find a real weakness. It needs a new short film, new facts in the judge and new sentences.

**E29. Later rounds of Crazy Brief with a budget or a material (item 23).**
The brief says (line 1209): "Later rounds add budget, material or environmental constraints."
What is built: one brief, which the whole game then follows.
Size: medium. Conflict: the budget form conflicts; a material form does not.
Recommendation: leave out. A second brief would have nothing after it to build or test, because the other four levels follow the first one.

**E30. A final score in Inventor Showdown (item 23).**
The brief says (line 1295): "the final score rewards fit to the original purpose rather than universal approval."
What is built: the judges' board fills line by line, each line a small picture, its words and its mark, one line for the user, one for the need and one for each rule of the brief; then the rosette. That is a final score that rewards fit to the brief, without a figure.
Size: small. Conflict: a score in figures conflicts with the owner's rule of no scores in the older games.
Recommendation: leave out, because it is there in the right form.

### Operation Surprise

**E31. A kitchen assistant, uneven paths and gusts in Cake Smuggler (item 24).**
The brief lists them among the obstacles of the kitchen and the garden (lines 1363 and 1375).
What is built: each route has four or five obstacles of its own already.
Size: medium. Conflict: none.
Recommendation: leave out. The level takes about nine minutes now, and more obstacles would add time without a new idea.

**E32. Party Probability as a meter of its own (item 24).**
The brief says (line 1353): "Three meters matter: Cake Condition, Party Readiness and Florence's Party Probability."
What is built: Nook's party hat, whose stripes fill with clue cards, under the words "Nook tells Dad at 12". The ten sugar flowers are Cake Condition and Juno's list is Party Readiness. So all three meters exist, each as a thing in the house.
Size: small. Conflict: a second meter for the same count is clutter, which the owner asked to remove.
Recommendation: leave out.

**E33. The routes' times on Cake Smuggler's result cards (item 24, the part "never checked").**
The brief says (line 1395): "The child can complete all three routes and compare Cake Condition, completion time and Florence's final Party Probability."
What is built: the house clock runs during a route, but the small result cards show only the flowers and the clue cards, and a run does not keep its time.
Size: small. Conflict: none. The level's own brief says the time is "never marked, scored or compared as better or worse", and this keeps that: the time is shown plainly, with no mark and no colour.
Recommendation: build now.

## 2. The order of work

**Batch 1: every small extra that conflicts with no rule.** One builder and one helper, about two days.

- E1, the shorter creative play after Game 0 (one sentence in the invitation).
- E33, the routes' times on Cake Smuggler's result cards.
- E2, E3 and E4, the three friction checks in Eco Town, as a check in pictures with no change to code.
- E7, proof-reading the nineteen facts and checking their sources (the writer and a helper).

**Batch 1b: the Eco Town repairs that the check calls for.** They are written in section 3.5. They change three levels of the live Eco Town, so they start only when the main session says that a friction repair is allowed there.

**Batch 2: medium, each from a short design with test pictures.**

- E5, the shared visual hint after three clicks on nothing, then an audit of the nineteen games.
- E21, look-alike acts in Pick the Line-up.

**Batch 3: medium, inside one game each.**

- E9, placing Florence's change in Morning Rush with two places and two results.
- E15, the changing weak finding in the Case Board.
- E22, a second visitor's bubble in The Bubble.
- E28, the obstacle test in Crash Test.

**Batch 4: large, each needs a director's plan, and one needs the MacBook.**

- E14, a second season in New Season Harvest.
- E19, a second night in Blackout Challenge, for a replay of the mission.
- E6, the artwork rendered again on the MacBook.

**Left out (18):** E8, E10, E11, E12, E13, E16, E17, E18, E20, E23, E24, E25, E26, E27, E29, E30, E31 and E32. Four of them are left out because they are already built in substance (E8, E18, E30, E32).

## 3. Batch 1: the builder's plans

Rules for the whole batch. The builder makes no design decision; where a figure fails its test picture and the plan gives no limit, the builder stops and reports. The builder writes no sentence a child reads: each new sentence has an id in section 4, and until the writer's text arrives its place stays empty and the id is logged in the console. Yellow fill stays only on things that can be pressed, and the next press keeps the turning outline (`docs/redesign/CLICKABLE-AND-CLUTTER.md`). Pictures are taken at 1280 by 720 and 1366 by 768. One browser runs at a time.

### 3.1 E1: Florence's extra sentence on a Game 0 day

**Files.** `start-here/level.js`, `explorer/creative.js`, `explorer/words.js`, `explorer/words-written.js`. No game's own file changes.

**What the child does and sees.**

1. The child finishes Game 0 by pressing its last button. (A child who skips Game 0 gets nothing new.)
2. The child plays the mission as now.
3. When the first creative invitation of that visit opens, Florence's band holds the game's own sentence as now, and after it the new sentence `W-create-short`. The band's speaker button reads both, because it reads whatever the band holds; nothing is added for read-aloud.
4. The picture, the optional challenge and the yellow button "Start creating" with its turning outline are exactly as now. The child presses it and plays for as long as they like. Nothing is timed.
5. Any later invitation in the same visit, in this game or another, has the one sentence as now.

**The changes, step by step.**

1. In `start-here/level.js`, in `leave(how)`, when `how` is `'done'`, write the mark `explorer.short` with the value `'1'` to `sessionStorage`, inside a `try`, before the page goes on. Write nothing for `'skipped'`.
2. In `explorer/words.js`, add `'W-create-short'` to `IDS`, after `'W-create-leave'`. Do this in the same change that puts the writer's sentence into `explorer/words-written.js`, because `words-check.mjs` fails while an id has no text.
3. In `explorer/creative.js`, in `invite(o)`: read the mark once when the function is called (inside a `try`; a failure reads as no mark). If the mark is `'1'` and `W['W-create-short']` is not empty, call `says([o.line, W['W-create-short']])` in place of `says(o.line ? [o.line] : [])`. In the `start` button's handler, remove the mark from `sessionStorage`. The mark is removed on the press and not when the sheet shows, so that a page loaded again before the press still shows the sentence.
4. Nothing else in `creativeFrame`, `invite` or `askReplaceWorld` changes.

**How it is proved.** The builder writes `explorer/short-check.mjs`, in the manner of `explorer/player-browser-check.mjs`, which does the following and saves five pictures to `explorer/pictures/short-creative/`.

1. Opens `start-here/index.html?nogo`, plays to the last button and presses it; checks that `sessionStorage` holds the mark. Opens it again in a new context, presses "skip", and checks that there is no mark.
2. With the mark set, opens Robot Farm's creative play as `robot-farm/game/creative-play.mjs` does, and takes the invitation at both sizes. The pictures must show two sentences in Florence's band, both whole, the speaker button in the band, and the yellow button not covered. If the band is too low for both sentences at 1280 by 720, the band grows (clear words come before space); the builder does not shorten or drop a sentence.
3. Presses "Start creating", leaves, opens the invitation of Power City's creative play in the same tab, and takes it: one sentence only.
4. Opens Robot Farm's invitation in a new context without the mark: one sentence only, the same as a picture from before the change.

**What must not change.** No clock, countdown, counter or timed nudge. The leave button, undo, "Start again", saving and the question about two worlds. Any game's own creative play. The Mars games' older calls.

### 3.2 E33: each route's time on Cake Smuggler's result cards

**Files.** `operation-surprise/levels/1-cake-smuggler/level.js` and `level.css`. Nothing in `house/`, `routes.js` or `core.js` changes.

**What the child does and sees.** Nothing new to do. Each small result card, which now shows a flower with a figure and an eye with a figure, gains a third pair: a small drawing of a clock with a digital face and, beside it, the minutes that way took, as a figure followed by the writer's word `CS-mins` (for example the figure 8 and the word for minutes). The card looks the same in every other way. No mark, no colour and no order says that one time is better than another.

**The changes, step by step.**

1. In `arrival()`, where `entry` is made (line 147), add `mins: Math.round(S.mins)`. The kitchen then gives 8, the garden 14 and the tubes a figure from 3 to 6, as the level's brief says.
2. In `runCard(run)`, after the two present spans, add a third span of the same class `n`, only when `run.mins` is a number: a small picture `CLOCK` and then `${run.mins} ${W_MINS}`. `CLOCK` is a new constant beside `FLOWER` and `EYE`: an SVG 26 by 18, a dark rounded box (`#1f2a44`, corner 4) with two pale blocks and a colon between them (`#fff6c8`), so that it reads as a digital clock and never as a face with hands. `W_MINS` is the writer's word `CS-mins`; while it is missing the span shows the figure alone.
3. A run saved before this change has no `mins`. Its card shows the two present pairs only. Nothing is guessed.
4. In the three sample records for `?at=` (lines 277, 278 and 287), add `mins: 8` to each kitchen run and `mins: 14` to each garden run, so that the test screens show the new pair.
5. In `level.css`, no change is expected. If the card at the "keep" step (22 pixels) is wider than a third of the picture at 1280 by 720 with three cards in the row, reduce the row's gap from 22 to 14 pixels and nothing else; if it still does not fit, stop and report.
6. The card's `aria-label` stays the route's name.

**How it is proved.** `node play.mjs --at choose-again,result-differ,keep` at both sizes, and one whole run with `--route tubes`. The pictures must show: on the choosing screen, a card by each tried signpost with three pairs, not covering the signpost's words or a ringed device; on the "keep" step, two or three cards in a row with nothing cut off and the yellow fill only on the cards, which can be pressed; after the tubes, a figure between 3 and 6. `node play.mjs --discovery` must give the same two answers as before.

**What must not change.** The level's brief's rule that time is never marked, scored or compared as better or worse: no tick, no "fastest", no colour. Florence's sentences, including "The ways you have tried keep their cards. You can compare them." The discovery `cake.ways` and its trigger. The record's shape apart from the one new field. Nook's hat and the two present pairs.

### 3.3 E2, E3 and E4: the three friction checks in Eco Town

This is a check by a helper. No file under `levels/` or `trial/` is changed. Each check is played with real mouse moves (`page.mouse`), not by calling the level's own functions, at 1280 by 720.

**E2, the sun (Power, the play break, the "day" phase).** Serve `docs/redesign` and open `concepts/levels/power/index.html`; reach the play break with the plan "the sun and the wind together" and "save the spare power in a battery". The helper records, with a picture each:

1. The first moment the sun can be dragged. Pass: the sun and the yellow mark are both whole in the picture, each at least 48 pixels across, and neither is behind the band or a panel.
2. A straight drag from the sun to the mark. Pass: the day moves on.
3. A loose drag that ends 60 pixels above the mark. Pass: the day moves on.
4. A drag let go half way. Pass: the sun glides back and "Drag the sun to the yellow mark." is still in the band.
5. Three clicks on the yellow mark without dragging. Record what happens. If nothing happens and nothing new shows, that is the fault "the mark looks pressable and is not", and repair R1 applies.

**E3, the puppy (School, the walking bus).** Open `concepts/levels/school/index.html` and play to the first stop with a puppy. The helper records:

1. The stop as it first shows. Pass: the puppy, its yellow square and its arrow are whole in the picture, no walker or sign covers them, and the square is at least 56 pixels across.
2. One click on the puppy's body, one on its head and one on the arrow, each in a fresh play. Pass: each sends the puppy back.
3. One click on the friend standing at the gate beside the puppy. Record what happens. If the bus moves on as if the puppy had been clicked, or nothing at all answers, note it; repair R2 applies only if a click on the puppy itself fails in step 2.
4. Twenty-five seconds without a click. Pass: "Florence, please walk us there" has appeared.

**E4, the house colour (Homes, the play break).** Open `concepts/trial/index.html` and build the timber home with a lot of insulation. The helper records:

1. The roof step. Pass: the roof's colours show, and a click on a second colour changes the roof before it is lowered.
2. The step after the roof is down. Record whether the roof's colours still show. If they do not, the roof's colour can no longer be corrected, and repair R3 applies.
3. The door step. Record whether a click on a second colour changes the door before the door is placed, and whether any colour can be changed after it is placed.

**What the helper sends back.** One contact sheet, and for each numbered step "pass" or what was seen. The design agent, not the helper, decides from it whether a repair applies.

### 3.4 E7: proof-reading the facts and checking the sources

No builder. One helper and the writer.

1. The helper lists, from every `game/rewards-data.js` (nineteen missions), the fact as the game shows it, and beside it the brief's draft and its "Editorial source" line where the brief gives one (Eco Town's and Community Planners' facts are named in their own plans). It marks every difference between the game's words and the brief's draft.
2. The writer reads the nineteen facts for spelling, British English, clear words for ages 8 to 12, and for any claim stronger than the brief's draft. The writer changes words only where there is a fault, and lists each change as before and after. Topics and badge names are not reopened.
3. For the sources, a helper with web access opens each named source and writes one line: found and agrees, found and differs (with the difference), or not found. Eco Town's fact about tall buildings of wood has no source in the brief, so the helper finds one dependable source for it or reports that it could not.
4. A builder then copies the writer's changed sentences, unchanged, into the `rewards-data.js` files. No picture changes unless a fact's length changes by more than ten words, in which case the back of that postcard is pictured again at both sizes.

The result is one file, `docs/redesign/FACTS-PROOF-READ.md`, written by the helper from the writer's list and the source lines.

### 3.5 Batch 1b: the three repairs, if the check calls for them and the main session allows them

**R1, the sun's mark answers a click (`levels/power/level.js`).** When the child clicks within 60 pixels of the yellow mark's centre during the "day" phase, without having pressed on the sun, the sun travels to the mark by itself in 0.8 seconds along its path and the day moves on, exactly as if it had been dragged. In code: in the play break, beside `s.dragStart`, add a handler for a press that `dragStart` refused; if `phase === 'day'`, not `busy`, not `asking`, `step < 5`, and the press is within 60 pixels of `scr(mark)`, run `tw(0.8, (k) => TR[step](k * 0.86))` and then call `go(step + 1, 0.86)`, the same call the drag makes. If `go` cannot be called this way without a second change, stop and report. The sentence "Drag the sun to the yellow mark." stays true and stays. Proof: the three clicks of step 5 above now move the day on; steps 1 to 4 still pass.

**R2, the puppy's hit box (`levels/school/bus.js`, line 58).** Only if a click on the puppy failed. For a stop whose kind is `'dog'` or `'bag'`, widen the hit box from 2.6 by 2.2 by 2.6 to 3.4 by 3.0 by 3.4. Nothing else. Proof: step 2 above passes.

**R3, both colours stay within reach (`trial/trial.js`, `s.onChange`, line 327).** From the roof step until the home is finished, the roof's colours stay in the band, and from the door step the door's colours too, so that either can be changed with one click at any later step. In code: keep two flags, `roofReached` (set when `o.part === 'rcover'` is first seen) and `doorReached` (set when `o.P === 'door'` is first seen), cleared when a new build starts; push the roof's swatches whenever `roofReached` and the door's whenever `doorReached`. `s.setRoofC` and `s.setDoor` already repaint at once. The swatches are small still yellow-edged buttons as now and never take the turning outline from the part that goes in next. Proof: pictures of the step after the roof (roof colours present, a click changes the lowered roof), and of the band at 1280 by 720 with the part button, both rows and "Parts in place" all whole; if they do not fit in one row, the band grows by one row and nothing is made smaller.

No repair needs a new sentence.

## 4. Sentences needed from the writer, and questions for the owner

### 4.1 Sentences for batch 1

1. **`W-create-short`.** It stands in Florence's band on the creative invitation, after the game's own sentence, only on the day a child has just finished Game 0. Florence says it. It must say that today there is time for a short play here, and that what the child makes is saved and can be gone on with another day from the map. It must not name a number of minutes, must not hurry the child or say "quickly", and must not say that anything is locked or lost. At most 24 words. It is read aloud by the band's speaker button, so it must sound natural after any game's invitation sentence.
2. **`CS-mins`.** It stands on each small result card of Cake Smuggler, after a figure from 3 to 14. Nobody says it; it is a plain label. It must be the unit of time in full ("minutes" is the brief's own word), one word, and must read correctly after every figure from 3 to 14.
3. **The nineteen facts (E7).** They stand on the back of each postcard and are read aloud by the speaker button there. The writer proof-reads them as section 3.4 says and lists every change as before and after. No new sentence is asked for.

### 4.2 Questions only the owner can answer, for the later batches

1. **The three Eco Town repairs (batch 1b).** May the Power, School and Homes levels of the live Eco Town be repaired in these three small ways, although the standing word is that its levels are not changed?
2. **Is a sentence enough for the shorter creative play (E1)?** The plan gives Florence one sentence and no clock, because the brief says its times are not countdowns. If you would rather have a gentle reminder after about four minutes on that first day, it can be added, but it would be the only timed thing in any creative play.
3. **Scores and costs.** I have left out the cost in Grid Balancer, the cost of parts and the budget round in Impossible Inventions, and a final score in figures, because the older games have no budget and no scores. Does that still stand for these, or do you want any of them in a form with figures?
4. **Random differences in Thirty in the Sky (E13).** I recommend leaving the day the same from run to run, so that a changed rule is seen to cause a changed day. Do you agree?
5. **Placing Florence's change in Morning Rush (E9).** A real choice of place needs new results for each place. Is that worth a medium build, or should the change go on building itself?
6. **Look-alike acts (E21).** Tip would put an act in the line because it looks like one the child liked, and the child would see Tip's reason. Is it acceptable that this changes what the level now proves (a queue of one kind only)?
7. **Second versions for a replay (E14, E15, E19 and E22).** A second season in Robot Farm, a changing weak finding in Wildlife Detective, a second night in Power City and a second bubble in Festival Frenzy are all for a child who plays a mission again. They are the largest pieces left. Which of them, if any, do you want before the child playtest?
8. **Turning parts (E26).** Do you want parts to turn in the Invention Workshop as a personal mark, although turning would change nothing in the mission?
9. **The obstacle test (E28).** Is a fifth test in Crash Test wanted, given that the level already asks for four?
10. **The artwork (E6).** May the postcards, fact pictures and badges of games 1 to 12 be rendered again on the MacBook when it is next awake?
11. **Items 25 to 29** of the comparison (Smart Port, Rescue Crew, Rocket Base, Community Planners and Mars Mayor) were outside this request. Should they be planned in the same way?
