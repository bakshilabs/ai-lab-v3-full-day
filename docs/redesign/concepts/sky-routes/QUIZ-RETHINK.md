# Sky Routes: Florence's three questions, thought through again

This is a design plan, written on 10 December 2026 to the standard in `docs/redesign/QUIZ-RETHINK-BRIEF.md`, after the owner approved the new Eco Town questions (`docs/redesign/concepts/game/QUIZ-RETHINK.md`) and asked for the questions in the other games to be thought through, revised and updated.

It is not code and it is not final wording. Every sentence a child reads must be written by the Sonnet 5.5 writer. Words marked "draft" only show the meaning. Florence is never wrong in any of it. The machine that only does what its rules say is the autopilot, and the machine with the broken part is Taxi 7.

Three facts for the programmer before anything else.
- The record is `skyroutes.v1`. `fleet.first` and `fleet.last` are the four counts (`close`, `finished`, `late`, `noisy`) of the child's first whole day and of the day on show at the end. `rules.gap` is 1, 5 or 20. `way` is `{ path, minutes, delayed, byHand }` for the run the child kept in Make Way!.
- A day in Thirty in the Sky is a fixed table (`levels/5-thirty-in-the-sky/model.js`, `partEvents`). The same rules always give the same day, and every day brings the same four surprises. So if a child's two days have different counts, the child changed the rules between them. Question 1 rests on this.
- The record holds only the rules the child kept, not every test the child ran. Where a question shows a gap or a path that this child did not keep, its numbers come from the game's own fixed tables and are the same for every child. Each question below says which numbers are the child's and which are the game's.

## 1. Judgment of the three questions as they are now

**Question 1 ("Thirty drones flew by themselves all day. Why did they need your rules?") does not work.** It asks about the process in the abstract. Two of its answers are not a decision: nothing in the game suggests that rules make drones take off or fly faster, so a child only has to pick the long sensible sentence, which is also first. The evidence (the two day boards) is good and is the child's own, but nothing on the boards speaks about any of the three answers. The boards are worth keeping, with a question that they can answer.

**Question 2 ("Click the rule that tells a drone exactly what to do.") does not work.** The child's own rule stands against "Drones should be careful." and "Drones should do their best.", which are two rules that never appeared in the game and that no child would choose. The two vague slips carry a question mark where the child's slip carries a measured gap, so the pictures give the answer away before the words are read, and the answer is first again. The idea inside it is worth keeping: the gap is a rule with a number, and the number mattered. The slip pictures with two drones a measured distance apart are worth keeping too.

**Question 3 ("The autopilot flies every drone. When does a person need to step in?") does not work.** It is abstract, and "Every time a drone turns." and "Never. The autopilot can decide everything." are both silly, so there is one answer left, and it is first. Its reply is also not quite true to the level: in Make Way! Taxi 7 had a broken radio and did not hear the rule; it is not that no rule covered it. The picture of the path with the stray taxi is good evidence of something the child saw, and the idea (a rule does most of the work, and a person watches for what the rule misses) is the idea of the hour. I keep the idea in Florence's reply, where the brief says the point about who did what belongs, and I keep the taxi as the small movement.

All three need replacing. The evidence of all three is kept.

## 2. Three redesigned questions

The three questions ask about things that happened in the child's own sky, and each asks for a different kind of thinking: why two days went differently (question 1), reading two counts for each of three gaps (question 2), and finding the one thing that one path did better than another (question 3). The second is the picture question; the first and third are word questions.

The point about who does what (the child decides the rules, the autopilot follows them exactly, and a person watches for what a rule misses) is no longer asked. Florence's replies carry it: "you changed the rules", "you set the gap", "the autopilot kept it", "your rule could not move Taxi 7, so you did".

### Question 1: Why did your two days go differently? (Thirty in the Sky, three word buttons)

**What it is about and why it is worth asking.** The child ran a whole day of thirty craft, changed rules, and ran it again. The two boards show different numbers. The question asks what made the difference. It is worth asking because the two tempting answers are what a child would naturally think (the second day was an easier day, or fewer craft were flying), and the evidence on the screen rules both out. What is left is the idea of the hour: the autopilot does exactly what its rules say, so the day changes only when a person changes the rules.

**Evidence at the left.** From the record, when Thirty in the Sky was played and the two days are not the same (`sameDays(fleet.first, fleet.last)` is false):
- A plain line across the top, with no outline and no box, that says both days were the same day (draft: "Both days: 30 craft, and the same four surprises."). Under it stand the four surprises with their digital clock times, each with a small picture: 10:00 market day, 12:00 strong wind, 14:00 a pad closed, 16:00 a sensor broke. These are the game's fixed facts (the brief of Thirty in the Sky, "The day in three parts").
- Under that, the two boards side by side as now, "Your first day" from `fleet.first` and "Your last day" from `fleet.last`, each with its four counts. The line "Journeys finished: {n} of 30" already carries "of 30", and the second hint points at it.
- The child's rules are not shown before the answer. They come in as the movement.

**When the two days are the same, or Thirty in the Sky was not played.** The two boards are made from the ready-made days (`READY.fleet.first` and `READY.fleet.last`: 8 close calls, 30 journeys, 3 late flights and 3 noisy moments, then 0, 30, 0 and 0), headed as an example and not as the child's (draft: "A first day" and "A last day"). Above them stand the plain words that are there now: "Your first day and your last day went the same way." or "You did not play Thirty in the Sky this time." The question's first words change to match (see below).

**Answers.** Three word buttons, each naming one thing that could make two days differ, in this order.
1. The last day brought different surprises. (The line at the top and the four clock times say that both days had the same four.)
2. A different number of craft flew. (The line at the top says 30 on both days, and both boards say "of 30".)
3. The autopilot followed different rules. (This is the answer Florence is looking for. It is the only thing that can change a day.)

The answer Florence is looking for is third, so it is not first. It does not depend on the record.

**Florence asks** what made the two days different (draft, for the child's own days: "Look at your first day and your last day. The numbers are different. What made them different?"; draft, for the example days: "Here are a first day and a last day in Sky Routes. The numbers are different. What made them different?"). The wording must not say that one day was better, because a child's last day can be the worse one.

**Florence's reply** must say that both days had thirty craft and the same four surprises, that the autopilot did exactly what the rules said on both days, and that the day changed because the child changed the rules. Then it gives one pair of the child's own numbers: the count that differs most between the two days (if two differ equally, the first of close calls, late flights, noisy moments, journeys finished). Draft: "Yes. Both days had thirty craft and the same four surprises. The autopilot did exactly what your rules said each time. You changed the rules, so the day changed. Your first day had {n} close calls, and your last day had {m}." The same form is needed for late flights, noisy moments and journeys finished. With the example days the reply leaves out "you changed the rules" and the numbers, and says only the general point (draft: "Yes. Both days had thirty craft and the same four surprises. The autopilot does exactly what its rules say, so a day changes only when somebody changes the rules."). When the child's own two days were the same, it adds the present sentence about that ("Your first day and your last day went the same way.") and nothing more.

**The hint for the button (`clue`)** tells the child to read the line above the two boards and to ask what was the same on both days. **After another answer (`hint`)** it depends on the answer clicked. After "different surprises" it points at the four clock times, which are the same for both days. After "a different number of craft" it points at "of 30" on both boards.

**Movement after the right answer.** The count that the reply names pulses on the first board and then on the last board. Then the child's four rules for surprises (lines 6 to 9 of the rule book, from `BK.bookLines`) write themselves in under "Your last day", one after another, as plain lines with their small pictures. With the example days, the ready-made record's four lines are written in. The red glass of the child's zones glows once in the town behind, as now (`ctx.zones()`), and the three drones loop, as now.

### Question 2: Which gap kept drones safe and on time? (Sky Rules, three picture cards)

**What it is about and why it is worth asking.** In Sky Rules the child set the gap between drones to 1, 5 or 20 drones long. A small gap let drones come too close. The biggest gap sounds the safest, and it is safe, but drones then wait so long for each other that flights are late. The question asks the child to read two counts for each gap and find the gap that did both things. It is worth asking because the tempting answer (the biggest gap) is sensible and the evidence rules it out, which is the game's own lesson that a rule can be too loose or too strict.

**Evidence at the left.** A plain line at the top says what is shown (draft: "One day of thirty craft, with each gap."). Under it, three columns, one for each gap, in the order 1, 5, 20. Each column has:
- the gap's words as Sky Rules has them ("1 drone long", "5 drones long", "20 drones long"), as plain words;
- a row named "Close calls" with one "!" pin for each close call, as Thirty in the Sky draws its pins, and the count in words under it ("Close calls: 4");
- a row named "Late flights" with one clock pin for each late flight, and the count in words under it ("Late flights: 6").

The numbers are the game's, not the child's: they are what the fixed table of Thirty in the Sky gives for that gap when every other rule is the ready-made good rule. They should come out as 4 close calls and 0 late flights for 1 drone long, 0 and 0 for 5 drones long, and 0 close calls and 6 late flights for 20 drones long. **No tick, dash or cross is shown, and the child's own gap is not marked,** until the answer Florence is looking for has been clicked, because either would give the answer away.

**When Sky Rules was not played.** The screen is the same, because the columns are the game's. The plain words "You did not play Sky Rules this time." stand above them, and Florence's reply leaves out the part about the child.

**Answers.** Three picture cards in the order 1, 5, 20. Each is the paper slip that the present question has: two drones of the child's colour with the measured gap between them (the present `slip(COL, gap)` with its three widths), and the gap's words on the yellow bar under it. The cards do not repeat the pins.

**The answer Florence is looking for** is every gap whose two counts are both 0. The programmer works it out from the counts and does not write the number in. In the present game it is 5 drones long, the middle card.

**Florence asks** which gap did both things (draft: "Drones must not come too close, and they must not be late. Which gap did both?").

**Florence's reply** must say what the other two gaps did, with their numbers from the columns, and then the child's own part. Draft: "Yes. With 1 drone long, drones came too close 4 times. With 20 drones long, nobody came too close, but 6 flights waited a long time. You set the gap, and the autopilot kept it for every drone." Then the child's own rule from the record, as its line of the rule book (`BK.bookLines(E)[2]`), in a frame (draft: "Your rule book says: {rule 3}"). If the child's gap is 1 or 20 the reply ends with that line and nothing more; the facts about that gap have just been said, and nothing tells the child off. If Sky Rules was not played, the reply stops before "Your rule book says".

**The hint for the button (`clue`)** tells the child to take one thing at a time: first find the gaps with no close calls, and then look at the late flights for those. **After another card (`hint`)** it is made from that gap's own counts: for 1 drone long it says that drones came too close 4 times, and for 20 drones long that 6 flights were late, and both send the child to look for the gap where both rows are empty.

**Movement after the right answer.** The ticks and crosses appear on the three columns, one column after another (a cross on the row that is not 0, a tick on a row that is 0). Then the plain words "Your rule" appear above the column of the child's own gap (`E.rules.gap`, only when Sky Rules was played). On the chosen card the two drones move apart to the gap, as the present `pulse` does, and the three drones loop, as now.

### Question 3: What did the wide path do better? (Make Way!, three word buttons)

**What it is about and why it is worth asking.** This is the trade-off from the Mission Debrief, turned into something the child can answer. For the emergency drone the child chose how wide a path the others must clear. Two paths stand side by side, and the child has to find the one thing that the wide path did better. It is worth asking because the tempting answer is always there: against the whole sky a child expects the wide path to have been faster, and it was not; it only held up fewer craft. The child has to read both numbers on both cards.

**Evidence at the left.** Two cards side by side.
- The right-hand card is always the wide path.
- The left-hand card is chosen from what this child did. If the child kept a path that is not the wide path (`way.path` is `'none'`, `'narrow'` or `'whole'`), it is that path. If the child kept the wide path, it is the whole sky.
- The card of the path the child kept uses the child's own numbers, `way.minutes` and `way.delayed`. The other card uses the game's numbers for that path with Taxi 7 sent down by hand, from the table in the brief of Make Way!: no path 14 minutes and 0 waiting; narrow path 10 minutes and 5 waiting; wide path 6 minutes and 7 waiting; the whole sky 6 minutes and 24 waiting.

Each card shows the path's name as Make Way! has it ("No path", "Narrow path", "Wide path", "The whole sky"), the picture of the urgent flight from the hospital to Old Town along that path (the present `urgentPic`), the minutes as large digital clock figures with the words under them ("6 minutes"), and the craft that had to wait as small drones with pause marks (the present `waitPic`, but drawing every one, up to 24) with the count in words under them ("24 craft waited"). The card of the path the child kept carries the plain words "Your path" above its name. There are no ticks or crosses on this screen at any time.

**When Make Way! was not played.** The two cards are the whole sky and the wide path, both from the game's numbers, under the plain words "You did not play Make Way! this time." Neither card says "Your path".

**Answers.** Three word buttons. Each names one thing the cards show, and the wording does not change with the pair of paths.
1. Fewer craft had to wait. (From the waiting drones and their count.)
2. The medicine arrived sooner. (From the clock figures.)
3. The emergency drone had a shorter way to fly. (Both pictures show the same line from the hospital to Old Town, so this is never the answer.)

**The answer Florence is looking for** is worked out from the two cards' numbers. Answer 1 is accepted when the wide path's waiting count is smaller than the left-hand card's. Answer 2 is accepted when the wide path's minutes are fewer than the left-hand card's. Both are accepted if both are so. With the whole sky on the left it is answer 1 (6 minutes each, 24 waiting against 7); with no path or the narrow path on the left it is answer 2. If the child's own numbers make neither so (a quick child who cleared the way by hand can do this), the screen shows the whole sky against the wide path from the game's numbers, without "Your path", and the reply gives the child's own run in one plain sentence.

**Florence asks** what the wide path did better than the other path, which she names (draft: "Look at {the whole sky, the narrow path or no path} and the wide path. What did the wide path do better?").

**Florence's reply** has three parts.
- The two numbers for the thing that differed, the left-hand path's first (draft: "Yes. With the whole sky, 24 craft had to wait. With the wide path, 7 did." or "Yes. With no path, the medicine took 14 minutes. With the wide path, it took 6."). When the whole sky is on the left and the minutes are equal, it may add that both were as fast (draft: "The medicine was just as fast.").
- Who did what, once (draft: "You chose the path, and the autopilot cleared it in a moment.").
- The child's own part, from the record. If the child kept the wide path: "You kept the wide path." If the child kept another path: "You kept {path}." Then, only when Make Way! was played and the path kept is not "no path", one sentence about Taxi 7. With `way.byHand` true it must say that Taxi 7's radio was broken, so the rule could not move it, and the child sent it down by hand (draft: "Taxi 7's radio was broken, so your rule could not move it. You sent it down by hand."). With `way.byHand` false it must say that the radio was broken, the rule could not move it, and the emergency drone waited for it. With no path kept there is no sentence about Taxi 7, because the taxi strays only when there is a path. In the case where the game's two cards were shown in place of the child's, the child's part is one sentence with the child's path, minutes and waiting count. If Make Way! was not played, there is no child's part.

**The hint for the button (`clue`)** tells the child to look at one thing at a time, the clocks first and then the waiting craft, and to find the one where the wide path's number is smaller. **After another answer (`hint`)** it depends on the answer clicked. After "the medicine arrived sooner" when the minutes are the same or the wide path was slower, it says that the two clocks show that, and sends the child to the waiting craft. After "fewer craft had to wait" when that is not so, it says how many waited on each card and sends the child to the clocks. After "a shorter way to fly", it says that both flights went the same way, from the hospital to Old Town.

**Movement after the right answer.** The row that differs (the clock figures or the waiting craft) pulses on the left-hand card and then on the right-hand card. Then, only on the card that says "Your path", only when that path is not "no path", a small sky taxi of the child's colour (the cab of the present `taxiPic`) appears on the pale blue band in front of the emergency drone. With `way.byHand` true it sinks straight down out of the band; with `way.byHand` false it flies on across the band and out the other side. This is the picture for the reply's sentence about Taxi 7. The three drones loop, as now.

**Note for builders (11 December 2026).** The game's numbers built into question 3 are the ones the level Make Way! itself shows a child, not the draft numbers above: no path 13 minutes and 0 waiting; narrow path 9 minutes and 5 waiting; wide path 6 minutes and 7 waiting; the whole sky 6 minutes and 24 waiting. They are the constant `WAY_GAME` in `levels/6-closing/mission-debrief.js`. On 11 December 2026 `node check.mjs` in `levels/4-make-way/`, which runs the same model (`levels/4-make-way/model.js`, `simulate`) that the level's page uses for its result, printed exactly these four pairs with Taxi 7 sent down by hand (and nobody sent down under no path). The model of Thirty in the Sky does not hold these numbers. If Make Way!'s model is tuned again, `WAY_GAME` must be checked against it.

### How the three sit together

Question 1 is the gentlest and comes first, because the bubble also holds Florence's opening words; its answer is the third button. Question 2 is the picture question; its answer is the middle card. Question 3 is the most personal; for a child who kept the wide path its answer is the first button, and for other children the second. A child who played every level sees their own two days, their own gap and their own path. A child whose rule or path was not the best is told what it did in plain facts, and nothing is said about being right or wrong in the game.

## 3. Florence's opening words, and what else changes on the question screens

Florence's opening words before question 1 (`W.qLead`) become Eco Town's sentence, as it stands: I have three questions about today. There is no score. If you are not sure, press “Give me a hint”.

The hint button itself is already in the shared code and needs nothing here. Each of the three questions gives both a `clue` (for the button) and a `hint` that is a function of the answer clicked.

Nothing else on the question screens changes: the place of the question, "Skip the questions", "Try again", "Go on", the loop of three drones as the reward, and the town turning behind stay as they are. Everything new at the left (the line of four surprises, the column words, the pins, the counts, "Your rule", "Your path", the clock figures) only tells, so none of it has a yellow fill, an outline, a pill or a box, and words over the picture are white with a thin dark edge.

## 4. What needs writing and what needs building

### For the writer (Sonnet 5.5, with `tools/text/prompt.md` and the owner's word rules)

The opening sentence is Eco Town's and is not written again. The sentences "You did not play {name} this time." and "Your first day and your last day went the same way." stay as they are. The words of the game that are quoted from the levels (the gap's three names, the four path names, "Close calls: {n}", "Late flights: {n}", the rule book's lines) stay as they are.

Question 1 (Thirty in the Sky):
1. The plain line above the boards: both days had 30 craft and the same four surprises.
2. Four short labels for the surprises beside their clock times: market day; strong wind; a pad closed; a sensor broke.
3. Two headings for the example boards: a first day; a last day.
4. The question, in two forms: for the child's own two days, and for the example days. Neither may say which day was better.
5. Three answers of the same form and length: the last day brought different surprises; a different number of craft flew; the autopilot followed different rules.
6. The reply for the child's own days: thirty craft and the same four surprises on both days; the autopilot did exactly what the rules said; the child changed the rules, so the day changed; then "Your first day had {n} {count}, and your last day had {m}." in four forms (close calls, late flights, noisy moments, journeys finished), each with its singular.
7. The reply for the example days: the same without the child's part, ending that a day changes only when somebody changes the rules.
8. The hint for the button: read the line above the boards; what was the same on both days?
9. Two hints after another answer: for "different surprises" (the four clock times are the same on both days); for "a different number of craft" ("of 30" is on both boards).

Question 2 (Sky Rules):
10. The plain line above the columns: one day of thirty craft, with each gap.
11. The two row names, if the present labels cannot serve: close calls; late flights.
12. The question: drones must not come too close and must not be late; which gap did both?
13. The reply: what 1 drone long did ({n} times too close); what 20 drones long did (nobody too close, but {m} flights waited a long time); "You set the gap, and the autopilot kept it for every drone."; and the frame "Your rule book says: {rule 3}". A form that stops before the frame, for when Sky Rules was not played.
14. The hint for the button: first find the gaps with no close calls, then look at the late flights for those.
15. Two hints after another card: for 1 drone long ({n} times too close) and for 20 drones long ({m} flights late), each ending by sending the child to the gap where both rows are empty.
16. The two plain words that appear above the child's column: your rule.

Question 3 (Make Way!):
17. The question, with the left-hand path named in three forms: the whole sky; the narrow path; no path.
18. Three answers of the same form and length: fewer craft had to wait; the medicine arrived sooner; the emergency drone had a shorter way to fly.
19. The first part of the reply, in two forms with the left-hand path named: "{n} craft had to wait" against "{m} did"; "the medicine took {n} minutes" against "it took {m}". Each needs its singular.
20. The short addition for the whole sky with equal minutes: the medicine was just as fast.
21. The sentence of who did what: the child chose the path, and the autopilot cleared it in a moment.
22. The child's part: "You kept the wide path."; "You kept {the narrow path, the whole sky, no path}."; and the one sentence for the case where the game's cards were shown, with the child's path, minutes and waiting count.
23. Two sentences about Taxi 7: its radio was broken, so the rule could not move it, and the child sent it down by hand; its radio was broken, so the rule could not move it, and the emergency drone waited for it.
24. The hint for the button: look at the clocks first and then the waiting craft, and find where the wide path's number is smaller.
25. Three hints after another answer: the clocks show the same time (or the wide path was not sooner), so look at the waiting craft; {n} waited on one card and {m} on the other, so look at the clocks; both flights went the same way, from the hospital to Old Town.
26. The plain words on the child's own card: your path. The words under the figures: "{n} minutes" and "{n} craft waited", each with its singular.

### For the programmer

The shared `debrief/debrief.js` and `debrief/debrief.css` are not changed. All the work is in the closing's own files.

In `docs/redesign/concepts/sky-routes/levels/6-closing/mission-debrief.js`:
1. `W.qLead` becomes Eco Town's opening sentence, word for word.
2. `qs(ctx)` is rewritten to give the three questions above. Each gives `clue` (a string) and `hint` (a function of the answer clicked), and `right` as a list where more than one answer can be accepted.
3. Question 1. The evidence is the line of four surprises with digital clock times, then the two boards from `dayBoard`. It uses the child's `fleet.first` and `fleet.last` only when `P.fleet` is true and `sameDays` is false; otherwise `BK.READY.fleet.first` and `BK.READY.fleet.last` under the example headings, with the present "same way" or "did not play" words above. The count named in the reply is the one with the largest difference, taken in the order close, late, noisy, finished. The movement pulses that count's line on both boards, then writes in lines 6 to 9 of `BK.bookLines(E)` (or of the ready-made record, with the example days) under the last board, and calls `ctx.zones()`.
4. Question 2. The counts for the three gaps are worked out, not written in: for each gap, the ready-made good rules with only the gap changed are run through `partEvents` of `levels/5-thirty-in-the-sky/model.js` for the three parts of the day, and the close calls and late flights are counted with `countOf`. Print the three pairs in your notes; if they are not 4 and 0, 0 and 0, 0 and 6, change nothing and report it. If importing that file into the closing is not possible, write the three pairs in as named constants beside a comment that names the table they come from, and say so in your notes. `right` is every gap whose two counts are 0. The answer cards are `slip(COL, gap)` for 1, 5 and 20 with the gap's words; the slips without a gap and the two vague rules go. The ticks and crosses and "Your rule" are in the page from the start and hidden until a class that the movement adds; "Your rule" is made only when `P.rules` is true, from `E.rules.gap`.
5. Question 3. The left-hand card is `way.path` when `P.way` is true and it is not `'wide'`, and otherwise `'whole'`. The card of the path kept takes `way.minutes` and `way.delayed`; the other takes the game's numbers, kept as one small table of constants (none 14 and 0, narrow 10 and 5, wide 6 and 7, whole 6 and 24) beside a comment naming the brief of Make Way!. Check these against the table printed in `levels/4-make-way/NOTES.md`; if they differ, use the notes' numbers and say so. `right` is worked out from the two cards as section 2 says, with the fall-back to the game's whole sky and wide path when neither answer holds. `waitPic` must draw every waiting craft up to 24 for this screen (the Mission Debrief keeps its present limit). The minutes are drawn as digital clock figures. The taxi movement uses the cab group of `taxiPic` on the card that says "Your path"; the rest of `taxiPic` is no longer used by the questions.
6. The stored answers, "skipped", `placeQuestions`, `loop` and `ask` stay as they are. `rule3` and `page` in `qs` are no longer needed for question 2's cards; remove what is unused.

In `docs/redesign/concepts/sky-routes/levels/6-closing/mission-debrief.css`:
7. Styles for the line of four surprises, the three gap columns with their pins and counts, the hidden and revealed marks and "Your rule", the two path cards with their clock figures, "Your path", the pulse of a row, and the taxi's two movements. None of these may have a yellow fill, an outline, a pill or a box, because none can be pressed. The styles of the vague slips (`.sr-fog`) and of the old question 3 picture go when nothing uses them.

In `docs/redesign/concepts/sky-routes/levels/6-closing/level.js`:
8. No change is expected; `stepQuestions` and `dctx` stay as they are. If question 3 needs `rec.way` in a form that `dctx` does not give, pass it through `dctx` and change nothing else.

In `docs/redesign/concepts/sky-routes/levels/6-closing/play.mjs` and `sentences.mjs`:
9. Bring the play script's clicks into line with the new positions of the answers (third button, middle card, first or second button), and let `sentences.mjs` print every new sentence for every variant.

Pictures to make and look at, at 1280 by 720 and 1366 by 768, one test picture first:
10. For `?record=sample`, `?record=poor`, `?record=none`, and a record that kept the whole sky with different first and last days: each question as asked, with the hint showing, after another answer, and after the right answer. Check that every word at the left can be read (nothing under 14 pixels), that 24 waiting craft fit on their card, and that nothing at the left looks pressable. No phone sizes.

Afterwards, `docs/redesign/DEBRIEF-AND-QUIZ.md` needs the table of questions under "Game 3, Sky Routes" brought into line with this plan. That is for the main session; this plan changes no other file.
