# City Streets: Florence's three questions, thought through again

This is a design plan, written on 10 December 2026 after the owner approved Eco Town's new questions ("these are good") and said: "yes, think through, revise, and update the questions in the other games". It follows `docs/redesign/QUIZ-RETHINK-BRIEF.md` and takes `docs/redesign/concepts/game/QUIZ-RETHINK.md` as its model.

It is not code and it is not final wording. Every sentence a child reads must be written by the Sonnet 5.5 writer. Sentences marked "draft" only show the meaning.

Three facts for the programmer and the writer before anything else.

- Traffic Detective's numbers are fixed in the game and are the same for every child: 14 cars, 1 bus and 1 van make 16 vehicles; 45 people in all, of whom 17 are in the 14 cars, 20 are on the bus and 1 is in the van (`traffic-detective/things.js`, `drawPlan`, and `part.js`, `COUNTED`).
- The record `citystreets.v1` holds from the opening only `goal`, which is the goal the child chose for Florence to start with. It does not hold which goals the child tried or what each one did to the street. Question 1 below needs that, so the opening must write one new entry (section 4).
- In the Shuttle Test the record's `untested` always holds `fog`, `snow` and `ice`, followed by any mixed tests the child never ran.

## 1. Judgment of the three questions as they are now

**Question 1 ("What was missing from a goal like that?") does not work.** It asks about goals in the abstract, and two of its answers are not a decision: "It had too many words" is silly, and "It was too hard for Florence to follow" hints that Florence could fail, which the owner has ruled out. The evidence is three goal cards, which show nothing about who was left out, so the child cannot reason from the screen. It also goes wrong for many children: the record's goal is the one the child chose at the end of the opening, which for a thoughtful child is "People cross safely", and Florence then tells that child their goal left people out.

**Question 2 ("Click the count that showed how the street worked for everyone") has a good idea and wrong evidence.** The word "everyone" in the question gives away "Count the people", so there is nothing to decide. The evidence is five people in a row, which does not speak about counting at all, and the bus is shown and described with forty people when Traffic Detective told the child twenty. The three answer pictures (ten cars, four cars with a bus and a van, thirty people) do not match the game's numbers either. The idea is worth keeping: a bus is one vehicle and many people.

**Question 3 ("Why was that not enough to say it was ready?") has good evidence and weak answers.** The child's own test tiles are exactly the right thing to look at. But "One test is always wrong" is silly and "The shuttle was too slow" is about nothing the tiles show, so only one answer is possible. The question is also about the abstract idea of being "ready" and not about something the tiles can settle. The evidence stays; the question and the answers change.

All three are replaced. Question 2 keeps its idea and question 3 keeps its evidence.

## 2. Three redesigned questions

Each question now asks about one thing the child saw happen, and each asks for a different kind of thinking: why something happened (question 1), counting what is really there (question 2), and telling "not tested" apart from "passed" and from "did not pass" (question 3). Question 1 and question 3 are word questions and question 2 is the picture question.

The point about who did what is carried by Florence's replies ("I did exactly what the goal said", "I counted exactly what you asked", "your tests showed"). Where a machine falls short it is the shuttle, never Florence.

### Question 1: Why were the people on foot still waiting? (The town opens, three word buttons)

**What it is about and why it is worth asking.** In the opening the child gave Florence one goal at a time and watched the same five minutes, 8:00 to 8:05, on the same street. Under a goal that names only cars or only the bus, people on foot were still waiting at 8:05. Under "People cross safely" they crossed. The question asks why they waited. It is worth asking because the two tempting answers (too many cars, too little time) sound right and are ruled out by the child's own rows: the cars and the five minutes were the same every time, and only the goal changed. This is the lesson of the whole game: Florence works towards exactly the goal she is given, so whoever the goal does not name is not looked after.

**Evidence at the left.** The opening's own results, one row for each goal the child tried, in the order tried, from the new record entry `goals.results` (section 4). Each row has the goal's card, small (`cardPic`), and three plain statements as the opening's tally gave them: how many cars got through, what the bus did ("Across at 8:01, on time", "Across at 8:04, late" or "Still waiting at 8:05", from `busMin`), and how many people crossed on foot and how many were still waiting. Above the rows, plain words say that every row is the same street from 8:00 to 8:05 (draft: "The same street, from 8:00 to 8:05, three times."; the number follows the number of rows). There are no ticks or crosses in this evidence, so nothing needs hiding. The rows are plain words on the poster with no outline, pill or yellow.

Two rows matter, and the programmer finds them from the record.
- The **waiting row** is a tried goal, other than `crossing`, under which `waiting` is above 0. If both `cars` and `bus` qualify, it is `cars`.
- The **crossing row** is a tried goal under which fewer people were still waiting than in the waiting row. If `crossing` was tried and qualifies, it is `crossing`.

**When the record cannot be used.** If the opening was not played, if the record has `goal` but no `goals` (a child who played before this change), or if no waiting row and crossing row can be found, the rows are made from the sample record's `goals`, which the programmer takes from one real play of the opening with all three goals tried. If the opening was not played, the present sentence "You did not play The town opens this time." stands above the rows as plain words. Florence's reply then leaves out the part about the child, except that a record with `goal` alone may still name the goal the child chose.

**Florence asks** why the people on foot were still waiting under the goal of the waiting row, which she names (draft: "When my goal was “Cars go faster”, people on foot were still waiting at 8:05. Why?").

**Answers.** Three word buttons, each giving one reason. The wording is the same whichever goal is in the waiting row.
1. Because there were too many cars on the street. (Tempting. The rows rule it out: the street had the same cars every time, and in the crossing row the people crossed.)
2. Because five minutes was too short a time. (Tempting. The rows rule it out: every row is the same five minutes.)
3. Because the goal said nothing about people on foot. (The answer Florence is looking for.)

The buttons stand in this order, so the answer Florence is looking for is third. It is always answer 3; the programmer need not work it out, because the waiting row is chosen so that it is true.

**Florence's reply** must say that she did exactly what the goal said, that the goal named only cars (or only the bus), and that on the same street in the same five minutes the goal of the crossing row let the people cross, with that row's number (draft: "Yes. I did exactly what the goal said, and it named only cars. With “People cross safely”, on the same street, 4 people crossed."). Then it uses the record's `goal` and looks ahead, because the child chooses the town's goals straight after the questions (draft: "You chose “{goal}” for me to start with. After my questions you can give the town more than one goal."). The last part is the same whichever goal the child chose, and it never says the child's goal was a poor one. With no `goal` in the record, the sentence about the child's choice is left out and the sentence that looks ahead stays.

**The hint for the button (`clue`)** sends the child to the crossing row: the cars and the five minutes were the same there, so what was different? **After "too many cars"** the hint says the street had the same cars every time and points at what the people on foot did in the crossing row. **After "five minutes"** it says every row is the same five minutes, 8:00 to 8:05, and points at the same place.

**Movement after the right answer.** The goal card of the waiting row and then the goal card of the crossing row hop once, and then the words about people on foot in those two rows are underlined one after the other. The lamp on the Goal frame turns green and the family on the bus clap, as now.

### Question 2: Which carried the most people? (Traffic Detective, three picture cards)

**What it is about and why it is worth asking.** In Traffic Detective, Florence's map first showed 14 cars, and then 16 vehicles, and the bus was "one vehicle, the same as one car". Only when the child asked for people did the map show that the one bus carried 20 people and the 14 cars carried 17. The question puts the cars, the bus and the van in front of the child with the people visible inside them and asks which carried the most people. It is worth asking because the tempting answer is the big number, 14 cars, and the child rules it out by looking at who is really inside. That is the idea of the present question 2, turned into something the child works out and is not told.

**Evidence at the left.** One picture of the vehicles at 8 o'clock, drawn as Traffic Detective draws them: the 14 grey cars in two rows of seven, the teal bus, and the van. Every vehicle shows the people inside it as small heads in its windows: 11 cars with one head and 3 cars with two heads (17 in all; the programmer fixes which three cars), the bus with two rows of ten windows and one head in each (20), and the van with one head. Under each group, plain words give the count of vehicles only: "14 cars", "1 bus", "1 van". **The numbers of people are not shown** until the answer Florence is looking for has been clicked. The heads must be large enough to count at 1280 by 720; if they are not, the evidence is made larger, not the heads fewer.

This evidence is the same for every child, because the numbers are fixed in the game. When Traffic Detective was not played, the same picture shows under the plain words "You did not play Traffic Detective this time."

**Florence asks** which of the three carried the most people (draft: "At 8:00 there were 14 cars, 1 bus and 1 van. Which carried the most people?").

**Answers.** Three picture cards: the bus, the cars and the van, each drawn without people (one bus; a small group of cars; one van), with its words on the yellow bar.
1. The 1 bus. (The answer Florence is looking for: 20 people.)
2. The 14 cars. (Tempting, because 14 is the largest number on the screen. The heads rule it out: 17 people.)
3. The 1 van. (One person. It is the plain third option, and it is ruled out at a glance, but it is not silly: it is one of the three things Florence counted.)

The cards stand in this order, so the answer Florence is looking for is first here, third in question 1 and second in question 3.

**Florence's reply** gives the two numbers (the one bus carried 20 people and the 14 cars carried 17) and says that when she counts vehicles the bus counts as one, the same as one car. Then it uses `detective.asked`.
- If `asked` holds `people`: the child asked her to count the people, and that is how the map showed it (draft: "You asked me to count the people, and then my map showed all 20.").
- If `asked` does not hold `people`: she names the last word the child asked for and says she counted exactly that, so the map did not show the people on the bus (draft: "You asked me to count the vehicles. I counted exactly that, so my map showed the bus as one."). This says what Florence did and does not tell the child off.
- If Traffic Detective was not played: no part about the child.

**The hint for the button (`clue`)** tells the child not to count the vehicles but to count the heads in the windows. **After "The 14 cars"** the hint says that there are 14 cars but most carry one person, and sends the child to count the heads on the bus. **After "The 1 van"** it says the van has one person in it and sends the child to look for the windows that are all full.

**Movement after the right answer.** The small people step out of the bus, then out of the cars, then out of the van, and stand in rows under their vehicles, and the numbers 20, 17 and 1 appear beside the rows as plain words. This reuses the present movement (`cs-tiny`, `cs-out`), with twenty people in the bus and not forty. Then the lamp and the family, as now.

### Question 3: What do the tests tell us about fog? (The Shuttle Test, three word buttons)

**What it is about and why it is worth asking.** The child tested the self-driving shuttle and put a label on it with three groups: passed, did not pass, and not tested. Fog is always in the third group. The question asks what the child's tests tell us about the shuttle in fog. It is worth asking because both tempting answers are natural: "it passed so many tests, it will be fine" and "fog is hard, it will fail". The tiles rule out both, because fog is in neither of those groups. The child learns that "not tested" is a third thing, different from both, and that is why one passed test, or nine, does not prove the shuttle is ready everywhere. This keeps the point of the present question 3.

**Evidence at the left.** The child's test tiles in their three groups, as now (`testsPic(sh, 40)` from `shuttle.passed`, `shuttle.notPassed` and `shuttle.untested`; the "Did not pass" group is left out when it is empty, as now). One addition: the tiles must carry their names in words under the pictures, taken from the Shuttle Test's own names ("Clear road", "Rain", "Roadworks", "Cyclist", "Dog", "School crossing", "Darkness", "Fog", "Snow", "Ice", and the mixed names such as "Dog in the dark"), because the question names fog and a child must be able to find it. When there are 12 tiles or fewer, every tile is named. When there are more, every tile in "Not tested" is named and the other tiles are named only if they fit without shrinking the words under 14 pixels. The three group headings stay visible; they are the evidence, not marks that give the answer away, because the child still has to reason from "not tested" to "we do not know".

**When the Shuttle Test was not played.** The tiles are made from the sample record, under the plain words "You did not play The Shuttle Test this time." Florence's reply leaves out the child's numbers.

**Florence asks** what the tests tell us about the shuttle on a foggy morning (draft: "Tomorrow morning is foggy. What do your tests tell us about the shuttle in fog?").

**Answers.** Three word buttons of the same form. The wording does not change with the record.
1. It will drive safely in fog, because it passed other tests. (Tempting. Ruled out: fog is not among the tiles under "Passed".)
2. We do not know yet, because fog has not been tested. (The answer Florence is looking for.)
3. It will not drive safely in fog, because it did not pass in fog. (Tempting for a child who thinks fog must be hard. Ruled out: fog is not under "Did not pass" either.)

The buttons stand in this order.

**Florence's reply** says that fog is under "Not tested", and then uses the record: how many tests the shuttle passed, how many it did not pass if there are any, and that none of them was in fog. It ends with the point that each new situation needs its own test, and with Florence's part (draft: "Yes. Fog is under “Not tested”. The shuttle passed {n} of your tests{, and did not pass {k}}, and none of them was in fog. Each new situation needs its own test. I can only report what the tests showed."). Variants: `notPassed` empty (no middle part); `passed` holds one test ("one of your tests" is wrong for a single test, so the writer gives a singular form); not played (the first sentence, the sentence about each new situation, and Florence's part only).

**The hint for the button (`clue`)** tells the child to find the fog tile and see which group it is in. **After "It will drive safely"** the hint says that a pass in the rain tells us about rain, and asks whether fog is among the tiles the shuttle passed. **After "It will not drive safely"** it asks the child to look under "Did not pass" and see whether fog is there; when the record has no "Did not pass" group, it says instead that nobody has seen the shuttle in fog, and asks which group the fog tile is in.

**Movement after the right answer.** The fog tile tips forward once, and then the other tiles under "Not tested" tip one after another (the present `cs-tip`, starting with fog). Then the lamp and the family, as now.

### How the three sit together

The questions follow the order of the game: the opening, Traffic Detective, the Shuttle Test. Question 1 is a "why" with the child's own rows, question 2 is a picture to count, and question 3 is the child's own label. A child who chose "Cars go faster" to start with, asked Florence to count only cars, or left tests not passed is told what happened and what Florence did, and nothing is said about the child being right or wrong in the game. Route Race, Street Builder and Morning Rush are not asked about; they are on the Mission Debrief, which does not change.

## 3. Florence's opening words and the rest of the question screens

**The opening words** before question 1 should be Eco Town's sentence as it stands: I have three questions about today. There is no score. If you are not sure, press “Give me a hint”. The present City Streets sentence ("... I will give you a hint.") is replaced by it.

**What else must change on the question screens.**
- The hint button is already in the shared code and needs nothing from this game except a `clue` for each question and a `hint` that depends on the answer clicked.
- The Goal frame with the child's goal card still hangs over the evidence on every question (`questionCase`). It stays; on question 1 it is the child's own goal beside the rows, which helps.
- Question 1 gains more words in the band than before (the opening words and the question together). The programmer checks in pictures that the band, the hint button and "Skip the questions" fit at 1280 by 720 and 1366 by 768, and makes room or lets words wrap; no words are shortened.
- Nothing in the new evidence may have a yellow fill, an outline, a pill or a box, because none of it can be pressed: the rows of question 1, the vehicle counts and people counts of question 2, and the tile names of question 3 are plain words.
- The Mission Debrief, the lamp, the family's clap, "Skip the questions" and what is stored (`quiz`, the answer clicked first) stay as they are.

## 4. What needs writing and what needs building

### For the writer (Sonnet 5.5, with `tools/text/prompt.md` and the owner's word rules)

Shared:
1. Nothing new. Florence's opening words are Eco Town's sentence, already written.

Question 1 (the opening):
2. The plain words above the rows: this is the same street from 8:00 to 8:05, each time. Forms for two rows and for three rows.
3. The three statements in a row, if the opening's own are not used as they stand: "{n} cars got through", the bus ("Across at {time}, on time", "Across at {time}, late", "Still waiting at 8:05"), and "{n} crossed on foot, {m} still waiting" (with forms for 0 and 1).
4. The question: when my goal was “{goal of the waiting row}”, people on foot were still waiting at 8:05; why? Two forms, for "Cars go faster" and for "The bus arrives on time".
5. Three answers, same form and length: because there were too many cars on the street; because five minutes was too short a time; because the goal said nothing about people on foot.
6. The reply, first part: I did exactly what the goal said, and it named only cars (form for the bus: only the bus); with “{goal of the crossing row}”, on the same street, {n} people crossed. Forms for one person and for several.
7. The reply, second part: you chose “{goal}” for me to start with; after my questions you can give the town more than one goal. A form without the child's choice.
8. The hint for the button: look at the row for “{goal of the crossing row}”; the cars and the five minutes were the same there, so what was different?
9. The hint after "too many cars": the street had the same cars every time; look at what the people on foot did under “{goal of the crossing row}”.
10. The hint after "five minutes": every row is the same five minutes; look at what the people on foot did under “{goal of the crossing row}”.

Question 2 (Traffic Detective):
11. The question: at 8:00 there were 14 cars, 1 bus and 1 van; which carried the most people?
12. The words on the three cards: the 1 bus; the 14 cars; the 1 van.
13. The words under the three groups in the evidence: "14 cars", "1 bus", "1 van"; and after the answer, the people counts beside the rows (20 people, 17 people, 1 person).
14. The reply, first part: the one bus carried 20 people and the 14 cars carried 17; when I count vehicles, the bus counts as one, the same as one car.
15. The reply, second part, three variants: you asked me to count the people, and then my map showed all 20; you asked me to count the {cars or vehicles}, I counted exactly that, so my map showed the bus as one (for cars: so my map did not show the bus at all); nothing, when the part was not played.
16. The hint for the button: do not count the vehicles; count the heads in the windows.
17. The hint after "The 14 cars": there are 14 cars, but most carry one person; count the heads on the bus.
18. The hint after "The 1 van": the van has one person in it; look for the windows that are all full.

Question 3 (the Shuttle Test):
19. The question: tomorrow morning is foggy; what do your tests tell us about the shuttle in fog?
20. Three answers, same form and length: it will drive safely in fog, because it passed other tests; we do not know yet, because fog has not been tested; it will not drive safely in fog, because it did not pass in fog.
21. The reply: fog is under “Not tested”; the shuttle passed {n} of your tests{, and did not pass {k}}, and none of them was in fog; each new situation needs its own test; I can only report what the tests showed. Variants: one test passed; none not passed; not played.
22. The hint for the button: find the fog tile; which group is it in?
23. The hint after "It will drive safely": a pass in the rain tells us about rain; is fog among the tiles the shuttle passed?
24. The hint after "It will not drive safely", two variants: look under “Did not pass”, is fog there?; and, when there is no such group, nobody has seen the shuttle in fog, so which group is the fog tile in?
25. The names under the tiles are the Shuttle Test's own names and need no writing; the writer only checks "Fog", "Snow" and "Ice".

The sentences "You did not play {part} this time." stay as they are.

### For the programmer

The programmer may not change `docs/redesign/concepts/debrief/debrief.js` or `debrief.css`, and makes no design decision. Where something here cannot be built as written, the programmer stops and reports.

In `docs/redesign/concepts/city-streets/opening-and-recap/opening.js`:
1. In `finish()`, the record is written with one more entry beside `goal`: `goals: { tried: [...G.tried], results: { <goal id>: { cars, busMin, crossed, waiting } } }`, from `G.tried` and `G.results`, for each goal tried. Nothing else in the opening changes, and the opening plays the same if the record cannot be written.
2. Before building question 1, play the opening once with all three goals and note the results. Check two things and report them: whether the results are the same on every play, and whether people on foot are still waiting under "Cars go faster" and fewer are waiting under "People cross safely". If the second is not so, stop and report, because question 1 rests on it.

In `docs/redesign/concepts/city-streets/opening-and-recap/shelter-poster.js`:
3. `facts(rec)` gains `goals`: the tried list and the results, kept only when each result has whole numbers for `cars`, `crossed` and `waiting` and `busMin` is a number or null; otherwise null.
4. `SAMPLE` and `POOR` gain `goals` with the real results from step 2 (`SAMPLE`: all three tried; `POOR`: two tried, `cars` first).
5. `questions(D)` is rewritten to give the three questions above. Each gives `ask`, `kind`, `evidence` with `pic` and `move`, `answers`, `right`, `yes`, `clue`, and `hint` as a function of the answer clicked.
6. Question 1: a new picture of the rows (goal card, three statements, the plain words above). The waiting row and the crossing row are found as described; when they cannot be, the rows come from `SAMPLE.goals` and the reply leaves out the child's part (but may still name `D.goal`). `right` is 2.
7. Question 2: a new picture of the 14 cars, the bus and the van with heads in the windows (17, 20 and 1), vehicle counts under the groups, and people counts present but hidden until the class that the movement adds. The present `fivePic` and `countPics` are replaced; `FIG`, `figure`, `FIVE` and `FIVE_NAMES` are removed if nothing else uses them. The three answer cards are the bus, the cars and the van without people. `right` is 0. The reply's second part comes from `D.detective.asked` (holds `people`; else its last word; else nothing).
8. Question 3: `testsPic` gains a form with names under the tiles, with a map of names copied from `shuttle-test/game.js` (`SIT` and `mixName`) plus "Fog", "Snow" and "Ice", and the rule for more than 12 tiles. The movement tips the fog tile first. `right` is 1. The reply's numbers come from `D.shuttle.passed.length` and `D.shuttle.notPassed.length`; the hint after answer 3 depends on whether `notPassed` is empty.
9. The header comment's line "EVERY SENTENCE BELOW IS A PLACEHOLDER from the plan" is brought into line with where the new words come from.

In `docs/redesign/concepts/city-streets/opening-and-recap/closing.js`:
10. `DQ.lead` becomes Eco Town's sentence, word for word.
11. Nothing else changes: the order of the closing, `questionCase`, the lamp, the clap, `quiz` and `keepQuiz` stay.

In the closing's style sheet for the debrief (the file that holds the `cs-` classes):
12. The rows of question 1, the heads and hidden counts of question 2, the tile names of question 3, and the underline and hop of the movements. None has a yellow fill, an outline, a pill or a box. The styles of `cs-five`, `cs-people`, `cs-who` and `cs-count` go if nothing uses them.

Pictures to make and look at, at 1280 by 720 and 1366 by 768:
13. For `?record=sample`, `?record=poor` and `?record=none`, and for a record that has `goal` but no `goals`: each of the three questions as asked, with the hint showing, after each other answer, and after the right answer. For question 3, also a record with every mixed test run (many tiles), to check the names.

Afterwards, `docs/redesign/DEBRIEF-AND-QUIZ.md` needs its City Streets table of questions brought into line with this plan, and a note that the opening now writes `goals`. That is for the main session; this plan changes no other file.
