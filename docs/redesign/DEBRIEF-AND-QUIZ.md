# The Mission Debrief and Florence's three questions, for games 1 to 6

This is a plan, written on 7 December 2026 after the owner said: "have a mission debrief and recap quiz added to all games including the completed ones." Nothing in it is built yet. It is written so that a builder can add both parts to a game without making a design decision. Where a builder cannot build something as written, the builder builds the nearest thing and says so in the game's `NOTES.md`.

The source is `docs/briefs/game-design-documentation-2026-12-07.txt`. The owner's rules in `CLAUDE.md` come before that document. In particular, the document says that Florence "can be incomplete or wrong". The owner has said twice that Florence is never wrong, so this plan keeps her reliable. Where a question needs a mistake, the mistake belongs to another machine (the shuttle, the farm robots, Spotter, a buoy, the Forecaster, a gauge).

Every sentence in quotation marks in this plan is a placeholder. A builder uses it word for word, and each game keeps its line that says its words are placeholders. None of these words is final text for children.

## 1. What the games have now

- **Eco Town** (`concepts/game/`) ends with the town at dusk and then three jobs. It has no debrief and no quiz. It remembers only which levels are done. Each level knows the child's words, the plan kept and whether a second plan was tried (`S` in `level-kit/flow.js`), but it does not tell the game.
- **City Streets** (`concepts/city-streets/opening-and-recap/closing.js`) has no quiz, although the owner's decisions allowed one. Its closing is: the ride home (three looks, of which the second and third already tell the child what they did), the Goal board, the goals on the bridge, and a line for the leader. The record `citystreets.v1` holds `goal`, `route`, `street`, `shuttle`, `rush` and `districtGoals`. Traffic Detective writes nothing.
- **Sky Routes** (`concepts/sky-routes/levels/6-closing/`) is: the town at night, the rule book, the five "Who decides?" cards, and the jobs with the drone sent on. The rule book is already most of a debrief. There is no quiz. The record `skyroutes.v1` holds `colour`, `licence`, `pads`, `rules`, `way`, `fleet` and `whoDecides`.
- **Robot Farm, Wildlife Detective and Power City** are being built on another machine. Their closing briefs already have a look back at the child's work. Robot Farm has three small puzzles in place of a quiz, and none of the three has the document's three questions.

## 2. The shared form

### What is the same in every game

1. **The order.** The game's own closing picture comes first, then the Mission Debrief, then Florence's three questions, then the game's own farewell (jobs, the way on to the next game, the question for the class). Section 4 gives the exact place in each game.
2. **The Mission Debrief is one board with three headings, always in this order:** "What happened", "The important trade-off" and "What you did". The title above them is "Mission Debrief". When a game has no trade-off for this child, that heading and its space are left out and the other two take the room. In games 1 to 6 every game has one.
3. **Under each heading are one or two evidence cards.** An evidence card is a picture made from the child's own record, with one sentence under it. The picture is at least 180 pixels wide. Under "The important trade-off" there are always two cards side by side with the word "but" between them.
4. **An evidence card can be clicked.** It has a white face, an ink edge 3 pixels wide in yellow, and a small yellow tab with a magnifying glass at its top right corner. Under the pointer it lifts 4 pixels and the kit's soft note plays. A click shows the picture 520 pixels wide with its sentence; a click anywhere closes it.
5. **The headings and the title are plain ink words on the paper.** They have no fill, no edge and no shadow, so that they do not look like buttons.
6. **Florence says, in her band:** "Here is your mission debrief. It shows what happened, and what you did." One yellow button stands at the right end of the band: "Florence's three questions".
7. **The three questions come one at a time, each on its own screen.** The picture shows the evidence for that question, large, at the left. The question is in Florence's band, in letters of at least 20 pixels. Three answers stand in a column at the right of the picture. Plain ink words above the answers say "Question 1 of 3" (then 2 and 3); these words show the place only and never a result.
8. **There are two kinds of answer,** and each game uses each kind at least once.
   - **Words:** three yellow buttons, each with one full sentence of at least 16 pixels that wraps inside the button, and each at least 64 pixels tall.
   - **Pictures:** three picture cards, each at least 200 pixels wide, with a yellow frame 6 pixels wide and a yellow bar under the picture that holds its words. The child clicks a card.
9. **Before the first question Florence says:** "I have three questions about today. There is no score. If you are not sure, I will give you a hint."
   *Note added on 10 December 2026:* Eco Town's three questions, its opening words and the new "Give me a hint" button in the shared `question()` have been rethought and built as planned in `concepts/game/QUIZ-RETHINK.md`, with the words in `concepts/game/QUIZ-WORDS.md`; where this section differs, that plan is the newer one.
10. **After the answer Florence was looking for:** the kit's ding plays, the chosen answer gets a teal edge and rises, the evidence plays its small movement for up to 3 seconds (section 4 names it), and Florence says the sentence given for that question, which uses the child's own record. One yellow button: "Next question" (after the third: "Go on").
11. **After another answer:** the kit's soft note plays. There is no cross, no red and no buzz. The answer that was clicked turns pale cream with a dashed ink edge and can no longer be clicked. The evidence card glows teal for 2 seconds. Florence gives the hint. Two buttons stand in the band: "Try again" (yellow) and "Go on" (white with an ink edge, the kit's quiet button). "Go on" leads to the next question and shows nothing more.
12. **After a second other answer:** Florence says "Here is the one I meant." The remaining answer rises with the teal edge, and Florence says the sentence for the right answer without its first word "Yes." Then "Next question".
13. **A quiet button "Skip the questions"** stands at the left end of the band on every question screen and leads straight to the farewell.
14. **After the third question Florence says:** "Thank you. Those were my three questions." Nothing is counted, added up or shown as a result, on this screen or any other.
15. **What is kept.** The game writes `quiz` to its own record on the device: for each question, the answer clicked first, or `'skipped'`. Nothing reads it and nothing is sent anywhere.

### What belongs to each game

Each game draws the board as a thing of its own place, lays it over its own closing scene, and gives the right answer its own small reward. The scene stays in view round the board with a margin of at least 24 pixels and is never dimmed.

| Game | The board is | The scene behind | Reward for the answer Florence was looking for |
|---|---|---|---|
| Eco Town | the town notice board, a paper sheet on two wooden posts with a small roof | the finished town at dusk | the windows of the place that the question is about flash once |
| City Streets | a poster in the glass case of a bus shelter, with a teal top rail | Cross Street in the evening, from the stopped bus | the lamp on the Goal frame turns green and the family on the bus clap |
| Sky Routes | the rule book page that the closing already has | the town at night, still turning | three drones of the child's colour loop once over the page |
| Robot Farm | the picture book on the supper table | the supper table and the faces | the robot's lamp turns green and the family clap, as its brief says |
| Wildlife Detective | a spread of the child's notebook | Kingfisher Pool at dawn | the animal that the evidence is about does its small move |
| Power City | the Forecaster's ribbon and two cards pegged under it | the roof of the Grid Hall at 19:00 | the beacon gives one ring of light |

### Sizes

The board is as wide as the picture less 48 pixels, to a limit of 1100 pixels, and never taller than the picture less 24 pixels. Its three headings stand side by side as three columns. Every word is at least 14 pixels; the sentence under a card is at least 16 pixels. Everything must fit, with no scrolling and nothing cut, at 1280 by 720, 1366 by 768, 1920 by 1080 and 1024 by 768. Where words do not fit, the builder makes the board, the card or the button larger or lets the words wrap; the builder never shortens the words. Nothing is designed for a phone.

### One shared piece of code

The builder of Eco Town first writes `docs/redesign/concepts/debrief/debrief.js` and `debrief.css`. They give two things and nothing else: `board({ title, frame, columns })`, which lays the three columns of cards over the picture, and `question({ number, evidence, ask, kind, answers, right, yes, hint, reward })`, which runs items 7 to 13 above and resolves with the answer clicked first. They use the tokens in `docs/redesign/ui/tokens.css` and the kit's buttons, band and sounds, and they change no file of the kit. Every other game uses this file for the questions. City Streets, Wildlife Detective and Power City also use it for the board. Sky Routes and Robot Farm keep their own page for the debrief and take the three headings, their order and the card form from this plan.

## 3. When the record is missing, or the child skipped or changed something

1. **A level played again.** The record always holds the newest choice, and the debrief shows that one. Where a record holds a first result and a last result, the card says both.
2. **A level not played, or a record that the browser would not keep.** The card for it is an empty card with a dashed ink edge and the sentence "You did not play {name of the level} this time." Florence's sentence after a right answer then leaves out its personal part, which is the part printed in curly brackets in section 4. The debrief and the questions never invent something that the child did not do.
3. **Opened by itself for checking.** `?record=sample` uses the ready-made record of the game, `?record=poor` uses a record in which the child changed nothing and tried nothing twice, and `?record=none` uses no record at all. `?at=debrief`, `?at=q1`, `?at=q2` and `?at=q3` open those screens.
4. **Skipping.** "Skip the questions" and "Go on" always work at once. The farewell is the same whatever the child answered or skipped.

## 4. The six games

In the tables, "entry" means the field of the game's record that fills the card. In Florence's sentences, the part in curly brackets is made from the record.

### Game 1, Eco Town

**Where it comes.** In `concepts/game/game.js`, `ending()` shows the town at dusk as now. Its button "Next" opens the debrief, then the questions, then the jobs as now.

**The record must be made first.** One more small addition to `level-kit/flow.js`, described in the kit's README beside the first one. `S` gains `tried` (the numbers of the plans shown in the town, in order) and `asks` (how often "Ask again" was pressed). The message `{ ecoTownLevel: 'end' }` gains `record`: the sentence as the child filled it, the three plans (name, lines and icon), the result rows of each plan (check, evidence, text and mark), `pick`, `tried` and `asks`. `game.js` keeps it for the level being played under `eco-town-record-1` and in memory, replaces it when the level is played again, and empties it with "Start a new town". No level's own file changes.

**The debrief.**

| Heading | Card | Entry | Picture | Sentence |
|---|---|---|---|---|
| What happened | 1 | `pick` of all six levels | the six tags of the plans kept, in two rows of three, each with its place's name | "You planned six places, and every one is now part of Eco Town." |
| What happened | 2 | the result rows of the plans kept | the tag and rows of the first plan kept, in the game's order, that has a row which is not good; if there is none, the tag and rows of the School plan kept | "{Place}: {text of that row}" or, if every row of every plan kept is good, "In every place, your plan did well on every check." |
| The important trade-off | 1 and 2 | the Food level's rows for "Community gardens in the town" and "A big farm far away" | each plan's tag with its two rows, "Short journey" and "Food all year" | under the first, "The gardens were close, but they had little food in winter."; under the second, "The big farm had food all year, but its food came a long way." Under both, across the column: "Florence suggested both. You kept {name of the Food plan kept}." |
| What you did | 1 | the sentence of the first level with `asks` above 0; otherwise Land's | the sentence on a paper strip with the child's words in bold | "You asked Florence with your own words." or, with `asks` above 0, "In {place} you asked Florence again with different words." |
| What you did | 2 | the first level whose `tried` has two or more plans | the two plan tags with an arrow from the first to the one kept | "In {place} you tried {first plan} and then kept {plan kept}." or, if no level has one, the six tags and "You tested Florence's plans in every place before you chose." |

**Worked example.** The sample child kept the far hill, paths through a park, the timber home with a lot of insulation, the indoor farm, sun and wind with a battery, and the school between the town and the farms. In Getting around the child first used the winding loop and then kept the paths through a park. The board reads: "You planned six places, and every one is now part of Eco Town." "In every place, your plan did well on every check." The two Food cards, and "Florence suggested both. You kept An indoor farm in the town." "You asked Florence with your own words." "In Getting around you tried One winding loop and then kept Paths through a park."

**The three questions.**

| | Question 1: How did Florence help? | Question 2: Which town needs conflicted? | Question 3: How did you improve a suggestion? |
|---|---|---|---|
| Evidence | Land's sentence strip and the three tags of Florence's plans for the land | the three Food result cards, as the child saw them after the test | card 2 of "What you did" |
| Florence asks | "Look at your sentence and my three plans. How did I help you plan the land?" | "The town needed a short journey for its food, and food all year. Click a plan where one went well and the other did not." | "What did you do to end up with a good plan?" |
| Kind and answers | Words. "You suggested plans. I tested them and chose." (the one Florence is looking for) "You chose the plan for me." "You built the town without me." | Pictures: the three Food cards. Both the gardens and the big farm are accepted. | Words. "I looked at what the test showed, and then I chose or changed the plan." (the one) "I took the first plan without looking." "I asked Florence to choose." |
| Florence after it | "Yes. You asked, I suggested three plans, and you tested them. {You chose} {name of the Land plan kept}." | "Yes. {The gardens were close, but had little food in winter.} or {The big farm had food all year, but its food came a long way.} Those two needs pulled against each other. {You kept} {Food plan kept}." | With a second plan tried: "Yes. {In} {place} {you tried} {first plan}{, saw what changed, and kept} {plan kept}." With only `asks` above 0: "Yes. {In} {place} {you asked me again, and my plans changed.}" With neither: "Yes. You tested my plans in every place before you chose. Next time, press 'Try another plan' to compare two plans in the town." |
| Hint | "Look at who did what. Who pressed the test button, and who chose?" | "The indoor farm did well on both checks. Look for a card where one check went well and the other did not." | "Think about the test. What did you look at before you chose?" |
| Movement | the three tags hop in turn | the two rows of the chosen card pulse in turn | the arrow between the two tags draws itself again |

### Game 2, City Streets

*Note added on 10 December 2026:* this game's three questions were thought through again and rebuilt as planned in `concepts/city-streets/QUIZ-RETHINK.md`, with the words in `concepts/city-streets/QUIZ-WORDS.md`; where the questions described below differ, that plan is the newer one.

**What must change to match the document.** The closing has no quiz and no debrief by name. The second look of the ride home ("The street you laid out") stays as it is. The third look ("What you did today") is replaced by the Mission Debrief, shown on the shelter poster while the bus stands at the stop. The three questions follow. Then the Goal board, the bridge and the leader's line follow as now, so the child chooses the town's goals after the questions. Traffic Detective must write one new entry, `detective: { asked: [...] }`, the things the child asked Florence to count (`'cars'`, `'vehicles'`, `'people'`), in order.

**The debrief.**

| Heading | Card | Entry | Picture | Sentence |
|---|---|---|---|---|
| What happened | 1 | `street` | the six spaces as six coloured bands with their names | the closing's own sentence, "This is Cross Street as you laid it out: ..." |
| What happened | 2 | `shuttle` | the test tiles in three groups: passed, not passed, not yet tested | the closing's own sentence, "The shuttle passed {n} of your tests. {m} situations are still untested." |
| The important trade-off | 1 | `route.stops` | the route as a line with its stops | "Your bus route has {n} stops. More stops reach more people," |
| The important trade-off | 2 | `route.servesFarHomes` | the far homes, with or without a bus stop | "and each stop makes the ride longer. Your route {reaches} or {does not reach} the far homes." |
| What you did | 1 | `goal` | the goal card | "This morning you gave Florence one goal: {goal}." |
| What you did | 2 | `rush` | the picture of the change kept | "In the morning rush you made one change: {rush.change}." and, where `rush.concert` has entries, "When the concert came, you changed the plan again." |

**Worked example**, from the ready-made record: "This is Cross Street as you laid it out: one lane for cars, one bus lane, one cycle lane, one row of trees and two spaces for walking." "The shuttle passed three of your tests. One situation is still untested." "Your bus route has five stops. More stops reach more people," "and each stop makes the ride longer. Your route reaches the far homes." "This morning you gave Florence one goal: {the words of the crossing goal}." "In the morning rush you made one change: an extra bus in the morning. When the concert came, you changed the plan again." If the change was tried and taken back, the record already says so in `rush.change` and the card shows it as written.

**The three questions.**

| | Question 1: What makes a goal incomplete? | Question 2: Whose data mattered? | Question 3: Why does one passed test not prove the shuttle is ready? |
|---|---|---|---|
| Evidence | the child's goal card, with the other two goal cards beside it, smaller | the five people from Traffic Detective in a row | the child's test tiles in their three groups |
| Florence asks | "This morning you gave me one goal: {goal}. What was missing from a goal like that?" | "In Traffic Detective I could count cars, vehicles or people. Click the count that showed how the street worked for everyone." | "The shuttle passed on a clear road. Why was that not enough to say it was ready?" |
| Kind and answers | Words. "It looked at only one group of people." (the one) "It was too hard for Florence to follow." "It had too many words." | Pictures: "Count the cars", "Count the vehicles", "Count the people" (the one), each drawn as Traffic Detective draws them. | Words. "It had only been tested in one kind of situation." (the one) "The shuttle was too slow." "One test is always wrong." |
| Florence after it | "Yes. I worked towards {goal} exactly as you asked. The people that the goal did not mention were left out until you added them." | "Yes. A bus is one vehicle, but it carries many people. Counting people shows everyone's journey. {You asked me to count people.}" (the last sentence only when `detective.asked` has `'people'`) | "Yes. {The shuttle passed} {n} {of your tests, and} {m} {situations are still untested.} Each new situation needs its own test." |
| Hint | "I followed the goal exactly. Think about who the goal did not mention." | "A bus is one vehicle with forty people in it. Which count sees all forty?" | "Look at your tiles. Does a pass on a clear road tell you about the dark, or about a dog?" |
| Movement | the two smaller goal cards slide in beside the child's | forty small people step out of the bus in the picture | the untested tiles tip forward once |

### Game 3, Sky Routes

*Note added on 10 December 2026:* this game's three questions were thought through again and rebuilt as planned in `concepts/sky-routes/QUIZ-RETHINK.md`, with the words in `concepts/sky-routes/QUIZ-WORDS.md`; where the questions described below differ, that plan is the newer one.

**Where it comes.** The steps of the closing become: `night`, `who`, `book`, the three questions, `jobs`. "Who decides?" moves in front of the rule book and is otherwise unchanged, so that the debrief and the questions stand together. The record gains `quiz`.

**The debrief is the rule book, with these changes.** A plain line "Mission Debrief" stands above its title. The page has the three headings in the shared order. Under "What happened" are the two boards that are now at the foot, "Your first day" and "Your last day". Under "The important trade-off" are two cards made from `way`: "For the emergency, the others cleared {a narrow path, a wide path or the whole sky}. The urgent flight took {minutes} minutes," and "but {delayed} other drones had to wait." With `way.path` as `'none'` they read "For the emergency, nobody moved aside. No other drone had to wait," and "but the urgent flight took {minutes} minutes." Under "What you did" are the nine numbered rules as now. If the page would be taller than the picture, the page widens to 900 pixels and the nine rules stand in two columns. The two boards and the two cards are evidence cards and can be clicked; the nine rules cannot, and have no yellow. The question for the class stays in the band as now.

**Worked example**, from the ready-made record: the two boards with their four counts; "For the emergency, the others cleared a wide path. The urgent flight took 6 minutes," "but 7 other drones had to wait."; then the nine rules. With `?record=poor` the trade-off reads "For the emergency, nobody moved aside. No other drone had to wait," "but the urgent flight took {minutes} minutes."; four rules read "no rule yet", as now. If Thirty in the Sky was not played, both boards are empty cards with "You did not play Thirty in the Sky this time."

**The three questions.**

| | Question 1: Why does autonomy need boundaries? | Question 2: What makes a rule useful? | Question 3: When should a person step in? |
|---|---|---|---|
| Evidence | the two boards, "Your first day" and "Your last day" | the child's rule book, open at the rules | the hospital roof and the child's path, with the stray taxi |
| Florence asks | "Thirty drones flew by themselves all day. Why did they need your rules?" | "Click the rule that tells a drone exactly what to do." | "The autopilot flies every drone. When does a person need to step in?" |
| Kind and answers | Words. "The rules told them where not to fly and how far apart to stay." (the one) "Without rules the drones could not take off." "The rules made the drones fly faster." | Pictures: three paper slips. "Drones keep a gap of {gap} drones' length." (the child's own rule 3, the one) "Drones should be careful." "Drones should do their best." | Words. "When something happens that no rule covers." (the one) "Every time a drone turns." "Never. The autopilot can decide everything." |
| Florence after it | "Yes. The autopilot flew every drone, inside the rules you gave it. {Your first day had} {n} {close calls, and your last day had} {m}." If the two are equal: "{Both days had} {n} {close calls.}" | "Yes. That is your own rule. It says exactly how big the gap is, so the autopilot can follow it and you can test it." | With `way.byHand` true: "Yes. {In Make Way! a taxi strayed, no rule covered it, and you guided it yourself.}" Otherwise: "Yes. In Make Way! a taxi strayed and no rule covered it. That is a moment for a person." |
| Hint | "The autopilot chooses each turn. Who told it where it must not fly?" | "A drone cannot measure 'careful'. Which rule gives it something it can measure?" | "Think of the stray taxi. Did any of your rules cover it?" |
| Movement | the red glass of the child's zones glows once in the town behind | two drones on the slip move apart to the child's gap | the taxi is guided back on to its path |

### Game 4, Robot Farm (what the Harvest Supper must add)

*Note added on 10 December 2026:* this game's three questions were thought through again and rebuilt as planned in `concepts/robot-farm/QUIZ-RETHINK.md`, with the words in `concepts/robot-farm/QUIZ-WORDS.md`; where the questions described below differ, that plan is the newer one.

**Where it comes.** Steps 2 and 3 of the brief are the debrief, and step 4 becomes Florence's three questions in place of the three puzzles. Steps 5 to 7 are unchanged.

**The debrief.** The book keeps its pages. Three plain headings are added. "What you did" stands over the four robots' pages of step 2. "What happened" stands over "The first time" and "Now" of step 3. Between them, on the same spread as step 3, "The important trade-off" has two cards from `doctor`: "Treating every plant wastes treatment. The first time, {first.wasted} were wasted," and "but treating too few lets the illness spread. The first time, it spread to {first.spread} plants. At the end: {last.spread} and {last.wasted}." Worked example, from the ready-made record: "… The first time, 1 was wasted," "but … it spread to 2 plants. At the end: 0 and 0." Where the first and last results are the same, the cards say so plainly, as the brief already does for step 3.

**The three questions** keep the staging of the brief's step 4: Grandad Joe deals three photographs on to the table, the robot's trouble is in the thought-picture, the family clap, and "Skip this one" is replaced by the shared "Skip the questions". The brief's "choose again" becomes the shared items 11 and 12. `supper.picks` is kept as the shared `quiz`.

| | Question 1: Why do varied examples matter? | Question 2: What is a false positive? | Question 3: When should the robot ask for help? |
|---|---|---|---|
| Evidence | the brief's "Winter" puzzle, exactly as written, with Pip's page of the book open beside it | the child's first field from Weed Hunt (`weeds.first`) | Pip before an apple that matches nothing in the book, in Pip's asking pose |
| Florence asks | as the brief's "Winter" puzzle | "Digby pulls what it thinks is a weed. Click the picture where Digby said 'weed' and was wrong." | "Pip meets an apple that looks like nothing in its book. What should Pip do?" |
| Kind and answers | Pictures, as the brief: the snowy cabbage (the one), the summer cabbage, the snowman | Pictures: "A crop that Digby pulled" (the one), "A weed that Digby pulled", "A weed that Digby left in the ground" | Words. "Stop and ask a person." (the one) "Guess and carry on." "Throw it away to be safe." |
| Florence after it | "Yes. Digby needs to see what is new. {You did the same for Pip: Pip sorted} {table.first.right} {of 12 the first time, and} {table.last.right} {of 12 with more kinds of examples.}" | "Yes. Digby said 'weed', but it was a crop. That is called a false positive. {The first time, Digby pulled} {weeds.first.cropsPulled} {crops.}" With none pulled: "{Your tags kept Digby from doing that.}" | "Yes. When nothing in the book matches, asking is the safe thing to do. {The first time, Pip asked about} {table.first.asked} {tomatoes.}" (only when that number is above 0) |
| Hint | the brief's two hints | For the weed pulled: "Digby was right about that one. Look for where Digby said 'weed' and was wrong." For the weed left: "Digby missed that weed, which is a different mistake. Look for where Digby said 'weed' and was wrong." | "A guess could send a bad apple to the city. Who on the farm knows apples?" |

The brief's "New hens" and "Night" puzzles are left out.

### Game 5, Wildlife Detective (what The River at Dawn must add)

*Note added on 10 December 2026:* this game's three questions were thought through again and rebuilt as planned in `concepts/wildlife-detective/QUIZ-RETHINK.md`, with the words in `concepts/wildlife-detective/QUIZ-WORDS.md`; where the questions described below differ, that plan is the newer one.

**Where it comes.** After the four greetings, the notebook opens first at a new spread, the Mission Debrief. Then the brief's page of three slips and their evidence follows as written (steps 5 and 6). Then the three questions, then step 7.

**The debrief.**

| Heading | Card | Entry | Sentence |
|---|---|---|---|
| What happened | 1 | `quiet` (the opening) and the animals greeted | "{Four} things were missing. {All four} are back." |
| What happened | 2 | the plan kept in The Rescue Plan and whether the pool is clear | "The crew cleared the carpet weed, and Kingfisher Pool is full of sky again." |
| The important trade-off | 1 and 2 | Night Cameras: the photograph that Spotter called "Pike. Very sure." and whether its place was visited | "Spotter was very sure, and that was quick," and "but going to look took longer and showed a branch." If the place was not visited: "but nobody went to look that time, and the pike was a branch." |
| What you did | 1 | the plans tried in The Rescue Plan, in order | "You chose to clear the carpet weed." or "You tried {first plan} first. The river lost three weeks, and you looked at the case again." |
| What you did | 2 | the theory pinned on the case board | the picture of the child's board and "You pinned this theory: {theory}." |

Worked example: a child who went to look at dawn and first moved the mink reads "Four things were missing. All four are back." "The crew cleared the carpet weed, and Kingfisher Pool is full of sky again." "Spotter was very sure, and that was quick," "but going to look took longer and showed a branch." "You tried Move the mink away first. The river lost three weeks, and you looked at the case again." "You pinned this theory: {theory}."

**The three questions.**

| | Question 1: Is being sure the same as proof? | Question 2: Why use several sources? | Question 3: What should happen when evidence disagrees? |
|---|---|---|---|
| Evidence | the slip "Spotter: Pike. Very sure." with the child's evidence beside it | the child's ring and lit threads from The Whole Picture | Buoy 3 as the child left it, beside the child's own sample |
| Florence asks | "Spotter said 'Pike. Very sure.' Does 'very sure' mean that it is true?" | "Click the card that gives the strongest reason to believe something." | "Buoy 3 said one thing and your water sample said another. What is the best thing to do?" |
| Kind and answers | Words. "No. It is still a guess until someone checks." (the one) "Yes. Very sure always means true." "No. Machines are always wrong." | Pictures: "One photograph", "One sensor reading", "A photograph, a water test and tracks that agree" (the one) | Words. "Check again, and find out why they differ." (the one) "Believe the machine, because it is a machine." "Throw both away and stop." |
| Florence after it | "Yes. Spotter was very sure, and the pike was a branch. {You went to look, and that is how you found out.}" | "Yes. When different kinds of evidence agree, the answer is stronger. {You joined} {n} {threads in The Whole Picture.}" | "Yes. Checking again shows which one to trust. {You took a second sample.}" or "{You lifted Buoy 3 out to look at it.}" as the record says |
| Hint | "Look at the slip, and at what was really in the water." | "One piece of evidence can be mistaken by itself. Which card has more than one kind?" | "Neither one is right just because it is louder. How could you find out which to trust?" |

### Game 6, Power City (what "Lights On" must add)

*Note added on 10 December 2026:* this game's three questions were thought through again and rebuilt as planned in `concepts/power-city/QUIZ-RETHINK.md`, with the words in `concepts/power-city/QUIZ-WORDS.md`; where the questions described below differ, that plan is the newer one.

**Where it comes.** Steps 1 and 2 of the brief (the ribbon and its three reasons) are "What happened". When all three rings are open, two pairs of cards are pegged under the ribbon with their headings, and the button "Florence's three questions" appears. The three questions come before step 3, so the keeper's lantern is given after them. Steps 3 to 5 are unchanged.

**The debrief.**

| Heading | Card | Entry | Sentence |
|---|---|---|---|
| What happened | the ribbon and its three rings | as the brief | as the brief |
| The important trade-off | 1 and 2 | the kept try of `night`: what waited, the dark parts and whether the Old Engine ran | "You kept the lights on by making {what waited} wait," and "but {the Old Engine ran in} {n} {parts of the night and made pollution}." If it never ran: "and the Old Engine never ran." With the word "and" between the cards in that case. |
| What you did | 1 | the kept plan of `battery` | "In the Jar Hall you saved spare power for the evening. {wasted} jars were wasted." |
| What you did | 2 | the number of tries in `night` | "You tried the storm night {n} times and kept this one." or "You kept your first try of the storm night." |

Worked example: a child whose glasshouse lamps waited and whose Old Engine never ran reads "You kept the lights on by making the glasshouse lamps wait," "and the Old Engine never ran." "In the Jar Hall you saved spare power for the evening. 1 jar was wasted." "You tried the storm night 2 times and kept this one."

**The three questions.**

| | Question 1: Why are forecasts uncertain? | Question 2: What does a battery do? | Question 3: What changed when the forecast failed? |
|---|---|---|---|
| Evidence | the ribbon with its three rings | the child's Jar Hall day from `battery`, playing in a round picture | the five small pictures of the kept night |
| Florence asks | "The Forecaster's guess and the real night parted three times. Why can a good guess still turn out differently?" | "The Jar Hall is the city's battery. Click the picture that shows what it does." | "At 1 o'clock the gauge stuck, and the plan no longer fitted. What did you do?" |
| Kind and answers | Words. "The weather, people and machines can do something new." (the one) "The Forecaster did not try." "Guesses are always wrong." | Pictures: "It saves spare power and gives it back later." (the one) "It makes new power by itself." "It makes the wind blow." | Words. "I looked at the real jars and changed the plan." (the one) "I kept the old plan and waited." "I switched the whole city off." |
| Florence after it | "Yes. The evening was colder, the match went on late, and lightning made a gauge stick. The guess was a good guess, and you stayed ready." | "Yes. The jars fill when the sun and wind give more than the city needs, and empty when it needs more. {On your day,} {wasted} {jars were wasted.}" | "Yes. You looked at what was really there and chose what could wait: {what waited}." |
| Hint | "Click the three rings on your ribbon again. What changed each time?" | "Watch your jars again. When did they fill, and when did they empty?" | "The gauge said 10. What did the real jars show?" |

## 5. The rules to keep

1. Florence is never wrong, never unsure and never corrected. A mistake belongs to another machine. Florence's hint is kind, says nothing about the child, and never uses "wrong", "no" or "incorrect".
2. There is no score, star, badge, budget, timer, percentage or number of right answers, anywhere, and no summary of the answers. "Question 2 of 3" shows the place only.
3. Yellow fill is on clickable things only: the answer buttons, the frames of the picture answers, the edge and tab of evidence cards, and the buttons in the band. Titles, headings, "Question 1 of 3", the word "but" and the nine rules of the rule book have no yellow and do not look like buttons. Warm light in a scene is orange, amber or cream, never button yellow.
4. Everything the child sees answers the pointer with a small movement and a sound, including the board's frame, the headings and the things in the scene behind. Things that are only alive move like toys and do not look like buttons.
5. Every word is at least 14 pixels on all four screen sizes. Clear words come before the space they sit in.
6. The mouse does everything. Nothing is typed, nothing is dragged that cannot also be clicked, and nothing needs the keyboard.
7. Laptop and computer screens only: 1280 by 720, 1366 by 768, 1920 by 1080 and 1024 by 768. Nothing is made for phones.
8. Plain British English in full sentences. "Check", not "lens". "Plan", not "solution". "Pollution", never "smoke". Clocks show figures.
9. The questions never block. "Skip the questions" and "Go on" are always there, and the game's ending is the same for every child.
10. Nothing leaves the device, and no name is asked for.
11. The longest wait without something to do is 3 seconds. The debrief and the three questions together take about 3 minutes.

## 6. What each builder must check in pictures

The builder plays the closing with the mouse and takes these pictures, then looks at a contact sheet of them and at any picture that the sheet puts in doubt.

1. The debrief and each of the three questions at all four screen sizes, with nothing cut, nothing under Florence's band and no word under 14 pixels.
2. The debrief with `?record=sample`, `?record=poor` and `?record=none`. Every sentence must read as a full sentence in each, and no card may claim something that the record does not hold.
3. The debrief after one level has been played again with a different choice. The board must show the new choice.
4. Each question in four states: as asked; after the answer Florence was looking for; after another answer, with the hint and both buttons; and after a second other answer.
5. One picture of an evidence card enlarged, and one of a card under the pointer.
6. A picture of the board beside a real yellow button, to prove that no heading, title or label looks clickable and that nothing clickable lacks yellow.
7. "Skip the questions" pressed on question 1, and "Go on" pressed after a hint: both must reach the next screen at once.
8. A search of the pictures and the page for any count, tick, cross, star or the words "score", "right" or "wrong".
9. The whole joined game played to its end once more with no page error, because the closing's steps have moved.

The builder reports what was checked and what was not. The builder cannot judge smooth movement or sound in the cloud; the owner has to play it.

## 7. Questions for the owner

1. **Should the Discovery Points meter and the fact cards come to games 1 to 6?** My recommendation is to add the fact card and not the meter for now. The meter is a kind of score, and you ruled out Evidence Points for City Streets, so it needs your word. The fact card is a short true discovery and harms nothing; without a meter it would be shown after the three questions to every child who finishes.
2. **Eco Town has no step in which the child improves Florence's suggestion**, because you removed "add to your sentence and ask again". I have read the third question as "Try another plan" and "Ask again". My recommendation is to keep it that way.
3. **Eco Town in the document has four mini-games; the built game has six levels.** My recommendation is that the debrief and questions follow the game as built.
4. **In Sky Routes the child would sort five "Who decides?" cards and then answer three questions.** My recommendation is to keep both, with the cards moved in front of the rule book, and to judge by playing whether the ending is too long.
5. **In Robot Farm two of the three puzzles ("New hens" and "Night") would be dropped** so that the three questions match the document. My recommendation is to drop them.
6. **Wildlife Detective's closing grows from about 4 minutes to about 7.** My recommendation is to accept that and to shorten the greetings only if playing shows the need.
7. **Who writes the final words?** Everything here is a labelled placeholder. My recommendation is that the placeholders go into the builds as they are, labelled, and that the final words are written the way you choose for each game.
8. **May the first answers be kept on the device for a leader's page later?** My recommendation is yes, on the device only, never shown to the child and never added up.
9. **Eco Town and City Streets are live.** My recommendation is to release their new closings only after you have played them.
