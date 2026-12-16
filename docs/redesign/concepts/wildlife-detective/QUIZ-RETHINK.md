# Wildlife Detective: Florence's three questions, thought through again

This is a design plan, written on 10 December 2026 after the owner approved Eco Town's new questions and said: "yes, think through, revise, and update the questions in the other games". It follows `docs/redesign/QUIZ-RETHINK-BRIEF.md` and uses `docs/redesign/concepts/game/QUIZ-RETHINK.md` as its model.

It is not code and it is not final wording. Every sentence a child reads must be written by the Sonnet 5.5 writer. Words marked "draft" only show the meaning.

Two facts for the programmer before anything else. The record is `wildlife.v1`, and the questions are made in `levels/7-the-river-at-dawn/closing-debrief.js`, function `askQuestions`. In this game Florence is never mistaken; every mistake in these questions belongs to Spotter or to Buoy 3.

## 1. Judgment of the three questions as they are now

**Question 1 ("Does 'very sure' mean that it is true?") does not work, although its idea is the heart of the game.** Two of its answers are silly: no child who has just played will click "Yes. Very sure always means true." or "No. Machines are always wrong." The three answers are also of different kinds (one yes and two noes), so the form gives the answer away. It asks about a rule in the abstract, and the evidence beside it (one slip and one branch) is not needed to answer. The idea and the evidence are worth keeping, in a form where the child has to read them.

**Question 2 ("Click the card that gives the strongest reason to believe something") does not work.** It asks about believing "something", which is nothing this child saw. The answer can be found by counting the things on each card without thinking about the river at all, because one card has three things and the others have one. The evidence at the left (the child's ring and threads) says nothing that helps to choose between the cards. The idea (several kinds of evidence that agree) is worth keeping, tied to the real places of the reserve.

**Question 3 ("Buoy 3 said one thing and your water sample said another. What is the best thing to do?") is the nearest to working, and still needs changing.** Its situation is concrete and comes from the child's own record. But "Believe the machine, because it is a machine." and "Throw both away and stop." are silly, and the right answer ("Check again, and find out why they differ.") hides the real lesson of that level, which is that some ways of checking again are not checks at all. The situation and the evidence stay; the decision changes.

All three are replaced. Each new question keeps the idea of the old one.

## 2. Three redesigned questions

The three questions ask about three things the child saw happen on the river, and each asks for a different kind of thinking: reading two things about each of Spotter's guesses (question 1), putting four kinds of evidence together for each of three places (question 2), and telling a real check from one that only repeats (question 3). In each, every answer is something the evidence on the screen speaks about.

The point about who did what is carried by Florence's replies ("Spotter lit all five lamps", "you went to look", "your ring", "your sample"), so that no question has to ask it.

### Question 1: Where was Spotter very sure and mistaken? (Night Cameras, three picture cards)

**What it is about and why it is worth asking.** In the Hide the child saw that Spotter writes a name on each photograph and lights lamps to show how sure it is. Spotter was very sure and right, very sure and mistaken, and not sure and mistaken. The question asks the child to find the photograph where Spotter was very sure and was mistaken. To do so the child must read two separate things on each photograph: how many lamps are lit, and whether the name matches what was really there. It is worth asking because the child then sees for themselves, from three photographs side by side, that the lamps and the truth are two different things. Florence does not have to state it as a rule first.

**Evidence at the left.** Three prints side by side, as they hung on the cork wall of the Hide. They are photographs 1, 2 and 3 of Night Cameras, and their facts are the same for every child (they are also in `rec.cameras.photos`, entries with `n` 1, 2 and 3: `camera`, `spotter`, `lamps`).
- Print 1: Otter Holt camera, 22:14. Spotter's slip: "Otter", five lamps, "Very sure". What was really there: an otter.
- Print 2: Footbridge camera, 23:40. Spotter's slip: "Otter", two lamps, "Not sure". What was really there: a mink.
- Print 3: Kingfisher Pool underwater camera, 01:05. Spotter's slip: "Pike", five lamps, "Very sure". What was really there: a branch.

Each print has three parts from top to bottom: a small drawn picture of the photograph with the camera's name and the time in figures; Spotter's slip in violet with a dotted edge, made with the present `sureHTML(lamps)` so that the lamps and their words are exactly as in the game; and one plain line, with no outline, that says what was really there (draft: "Really there: a branch"), with a small drawn picture of it (the present `branchPic` serves for the branch). The pictures are drawn in the same simple way as the present pictures of this file. The level must not load the photograph maker of Night Cameras for this.

**No tick, cross or dash shows on any print** until the answer Florence is looking for has been clicked.

From the child's record, one small thing is added where it is true: a print whose place the child visited at dawn (`photos[n].visited`, or for the pike the present `pikeVisited`) carries the plain words that the child went to look (draft: "You went to look."), in the child's colour, under its line. Print 1 has no place to visit and never carries it.

**When Night Cameras was not played** (`rec.cameras` is missing). The same three prints are shown, because their facts are fixed, under the plain words "You did not play Night Cameras this time." No print carries "You went to look."

**Answers.** Three picture cards at the right, one for each print, in the same order as the prints: the drawn photograph, large, with the camera's short name and the time on the yellow bar under it (draft: "Otter Holt, 22:14", "Footbridge, 23:40", "Kingfisher Pool, 01:05"). The cards do not repeat the slips or the truths.
1. Otter Holt, 22:14. (Spotter was very sure here, and it was right. This is the tempting card for a child who looks only at the lamps.)
2. Footbridge, 23:40. (Spotter was mistaken here, but it lit two lamps and said "Not sure". This is the tempting card for a child who looks only for a mistake.)
3. Kingfisher Pool, 01:05. (Very sure, and mistaken. This is the answer Florence is looking for.)

**The answer Florence is looking for** is card 3. The programmer may write this in, because the three photographs are fixed facts of the game.

**Florence asks** the child to click the photograph where Spotter was very sure and was mistaken (draft: "Here are three of Spotter's guesses. Click the one where Spotter was very sure, and was mistaken.").

**Florence's reply** says that Spotter lit all five lamps for the pike and it was a branch, and that Spotter lit five lamps for the otter too and was right, so the lamps show how sure Spotter is and not whether Spotter is right. Then it uses the record, in one of three forms.
- The child went to the jetty at dawn (`pikeVisited`): the child went to look, and the ranger lifted a branch out of the water.
- The child did not go, but pinned "a branch" for photograph 3 (`photos[n=3].answer` is `else` and `choice` is `branch`): the child checked the photograph and pinned "A branch" on it.
- Neither, or Night Cameras was not played: nothing is added.

(Draft: "Yes. Spotter lit all five lamps, and it was a branch. Spotter lit five lamps for the otter too, and that time it was right. The lamps show how sure Spotter is. They do not show whether Spotter is right. You went to look, and the ranger lifted the branch out of the water.")

**The hint for the button (`clue`)** tells the child that there are two things to look for on each photograph: how many lamps Spotter lit, and what was really there.

**The hints after another card (`hint`)** depend on the card.
- After Otter Holt: Spotter lit five lamps here, and it really was an otter. The child should look for five lamps and something different really there.
- After Footbridge: Spotter was mistaken here, but it lit only two lamps, so it was not sure. The child should look for a mistake with five lamps.

**Movement after the right answer.** The five lamps of the pike's slip blink one after another, and then its line "Really there: a branch" hops once. Then a mark appears on each print in turn: a tick on print 1 and a cross on prints 2 and 3, each with its shape as well as its colour. The trout rises in the scene, as now (`moves.q1`).

### Question 2: Where did all four kinds of evidence show trouble? (the whole reserve, three word buttons)

**What it is about and why it is worth asking.** In The Whole Picture the child laid four kinds of evidence over the land and pulled a ring round the trouble. A ring round the Old Pipe lit one thread, because the orange stain there is striking and nothing else agrees with it. A ring round Kingfisher Pool lit all four. The question asks the child to do that work once more from a small table: look at what each kind of evidence said in each of three places, and find the place where all four agree. It is worth asking because the tempting answer is a real one. The orange stain is the ugliest thing on the river, and Spotter labelled it "Pollution. Quite sure." The other three kinds of evidence at the same place rule it out.

**Evidence at the left.** A table of three columns and four rows, in the manner of Eco Town's question 2. The columns are three places, each headed by a small drawn picture and its name: the Old Pipe, Kingfisher Pool and the Upper Riffle. The rows are the four kinds of evidence, each with the small picture that its switch had in The Whole Picture (the present `KIND` pictures serve) and a short plain name: what the cameras saw, where Ripple went, what the water said, and the picture from the air. Each of the twelve cells holds a small drawn picture and a caption of two to five words that says what that kind of evidence showed in that place. The meanings of the captions are these.

| | The Old Pipe | Kingfisher Pool | The Upper Riffle |
|---|---|---|---|
| The cameras | There is no camera here. | No animals were seen. | Many fish were seen. |
| Ripple | Ripple still swims here. | Ripple left this place. | Ripple fishes here now. |
| The water | The water is clean. | There is too little oxygen. | There is plenty of oxygen. |
| From the air | There is an orange stain. | A green carpet lies on the water. | The water is clear. |

Where these come from. Most cells are fixed facts of the reserve, the same for every child, taken from the briefs of levels 1 to 4. Three cells come from the child's record.
- The water at the Old Pipe: the caption above if `rec.water.sampled` holds `S2` (Below the Old Pipe), and otherwise the words "Not tested", as the game itself says.
- The water at the Upper Riffle: the caption above if `rec.water.sampled` holds `S1`, and otherwise "Not tested".
- The water at Kingfisher Pool: always the caption above. Where the child sampled it (`S4` in `sampled`), its small picture is the child's tube in the child's colour.

**No cell carries a mark, a glow or a colour that says "trouble"** before the answer. The captions are plain words. The pictures are small and equally quiet in every cell. The child's ring and its threads (the present `ringPic`) are not shown before the answer, because lit threads would give it away.

**When levels were not played.** The table shows the same facts. If `rec.picture` is missing, the plain words "You did not play The Whole Picture this time." stand above the table. If `rec.water` is missing, the two water cells that depend on it say "Not tested".

**One cell for the programmer to verify.** "Ripple still swims here" for the Old Pipe must be checked against Ripple's true way in Follow Ripple and The Whole Picture (the Old Pipe is just below the Footbridge, between the pool and the Upper Riffle). If her way does not pass the pipe, the cell says instead that Ripple did not leave this place, which is what the thread rule of The Whole Picture says, and the writer is asked for that caption.

**Answers.** Three word buttons, each naming one place, in the order of the columns.
1. At the Old Pipe. (One kind of evidence shows trouble here, and it is the most striking. This is the tempting answer.)
2. At Kingfisher Pool. (All four kinds show trouble. This is the answer Florence is looking for.)
3. At the Upper Riffle. (No kind shows trouble. This is where the animals went, so a child who reads "many fish" and "Ripple fishes here" as the important things may click it.)

**The answer Florence is looking for** is answer 2. It is a fixed fact of the reserve and may be written in.

**Florence asks** in which place all four kinds of evidence showed trouble (draft: "Look at what each kind of evidence said in these three places. Where did all four show trouble?").

**Florence's reply** says that at Kingfisher Pool the cameras, Ripple, the water and the picture from the air all showed trouble, and that at the Old Pipe only the picture from the air did. Then it uses the record of The Whole Picture.
- If `rec.picture.ring` is there: where the child's ring lay and how many of the four kinds it held (`ring.place`, and `lit` as a word). (Draft: "Your ring lay round {place} and held {four} of the four kinds.") The place is given as the record gives it, whatever it is, and nothing more is said about it.
- If the child tested the water below the Old Pipe (`S2` in `sampled`): the child's own sample showed that the water there is clean. This part comes before the part about the ring.
- If neither is in the record, nothing is added.

(Draft: "Yes. At Kingfisher Pool the cameras, Ripple, the water and the picture from the air all showed trouble. At the Old Pipe only the picture from the air did, and your own sample showed clean water there. Your ring lay round Kingfisher Pool and held four of the four kinds.")

**The hint for the button (`clue`)** tells the child to take one place at a time and go down its column: what did the cameras say, then Ripple, then the water, then the picture from the air?

**The hints after another answer (`hint`)** depend on the answer.
- After the Old Pipe: the stain is orange, and that is one kind of evidence. The child should look at what the water said there (or, where it was not tested, at what Ripple did there), and then look for the place where all four agree.
- After the Upper Riffle: there are many fish there and plenty of oxygen, so that place is well. The child should look for the place where every row shows trouble.

**Movement after the right answer.** The four cells of the Kingfisher Pool column pulse one after another, from the top. Then the child's ring with its lit threads (the present `ringPic`, from `rec.picture.threads`) appears under the table and hops once; if `rec.picture` is missing it does not appear. The kingfisher dives in the scene, as now (`moves.q2`).

### Question 3: Which check told us nothing new? (Rain on the River, three word buttons)

**What it is about and why it is worth asking.** In Rain on the River, Buoy 3 said that the oxygen was good and the child's own sample said that there was too little. The game offered three ways to check: ask Buoy 3 again, take a second sample beside it, or lift it out and look. The question asks which of the three told us nothing new. It is worth asking because it is the lesson of that level in a form the child can reason about: a check is a different piece of evidence, and asking the same machine again is not one. The tempting answer is the second sample, because it too gave the same answer a second time. The difference is that it was new water from the pool, and that is what the child has to see.

**Evidence at the left.** At the top, the disagreement, as now: Buoy 3's violet slip with its dotted edge ("Buoy 3: Oxygen good.") and beside it the child's tube ("Your sample: Too little oxygen for fish.", or "A sample:" where `rec.water.sampled` is empty or missing, as the present code does). Under it, three small panels side by side, one for each check, in the order the game offered them. Each has a drawn picture and one plain caption that says what that check gave.
- Asking Buoy 3 again: Buoy 3's screen with "Good" written again under its first "Good". Where the child asked more than once (`rec.water.buoy3.askedAgain` is a number), up to three further "Good"s are drawn, one for each time. Its caption says that Buoy 3 said "Good" again.
- A second sample beside Buoy 3: two tubes side by side, both low. Its caption says that the second sample also showed too little oxygen.
- Lifting Buoy 3 out: the buoy out of the water with a green ball of weed round its sensor (the present drawing of the lifted buoy in `buoyPic` serves). Its caption says that weed was wrapped round its sensor.

Under each panel that this child did, the plain words that the child did it (draft: "You did this."), in the child's colour, with no outline: under the first where `askedAgain` is above 0, under the second where `secondSample` is true, under the third where `lifted` is true. The outcomes of all three are shown to every child, because they are fixed facts of the game, and Florence can vouch for them.

No tick or cross shows on any panel before the answer.

**When Rain on the River was not played** (`rec.water` is missing). The same panels, without "You did this.", under the plain words "You did not play Rain on the River this time."

**Answers.** Three word buttons, one for each panel, in the same order and the same form.
1. Asking Buoy 3 again. (The same machine gave the same answer. This is the answer Florence is looking for.)
2. Taking a second sample. (It gave the same answer as the first sample, which makes it tempting. But it was new water, so now two samples agree.)
3. Lifting Buoy 3 out to look. (This showed why Buoy 3 was mistaken.)

**The answer Florence is looking for** is answer 1. It may be written in.

**Florence asks** which of the three checks told us nothing new (draft: "Buoy 3 said the oxygen was good. Your sample said there was too little. Here are three ways to check. Which one told us nothing new?").

**Florence's reply** says that Buoy 3 was the same machine, asked the same thing, so it gave the same answer, and that a real check is a different piece of evidence. Then it uses the record, with each part only where it is true, in this order.
- `askedAgain` above 0: the child asked Buoy 3 again, and it said "Good" each time. (With the number as a word where it is above 1.)
- `secondSample`: the child took a second sample, and it agreed with the first.
- `lifted`: the child lifted Buoy 3 out, and the weed round its sensor showed why it was mistaken.
- If the child did neither of the last two, or the level was not played: one general sentence that a second sample, or a look at the buoy itself, is a different piece of evidence.

(Draft: "Yes. Buoy 3 is the same machine, so it gave the same answer. A real check is a different piece of evidence. You lifted Buoy 3 out, and the weed round its sensor showed why it was mistaken.")

**The hint for the button (`clue`)** asks the child to look at each of the three and ask whether it gave something we did not have before.

**The hints after another answer (`hint`)** depend on the answer.
- After the second sample: it was new water from the pool, and it agreed with the first sample, so now two samples say the same. The child should look for the check that only asked the same thing again.
- After lifting Buoy 3 out: it showed weed round the sensor, which nobody had seen before. The child should look for the check that showed nothing we did not already have.

**Movement after the right answer.** The repeated "Good"s on the first panel blink one after another, and the first panel sinks back a little (it becomes paler); then the tubes of the second panel and the weed of the third hop once in turn. Ripple rolls in the scene, as now (`moves.q3`).

### How the three sit together

Question 1 is the picture question and comes first, with Florence's opening words; its three prints are the clearest picture of the game's main idea. Question 2 asks for the most reading and stands in the middle. Question 3 is the most personal, because its panels show what this child did about Buoy 3. The answers Florence is looking for stand third, second and first. A child who agreed with the pike, ringed the Old Pipe or only asked Buoy 3 again is told what the evidence showed and what they did, and nothing is said about being right or wrong in the game.

## 3. Florence's opening words, and what else changes on the question screens

Florence's opening words before question 1 become Eco Town's sentence, as it stands: I have three questions about today. There is no score. If you are not sure, press “Give me a hint”. It replaces `WORDS.lead` in `closing-debrief.js`.

The hint button itself is already built into the shared code and needs nothing. Each of the three questions above gives both a `clue` (for the button) and a `hint` that depends on the answer clicked.

Three other things change on these screens.
- The caption of the child's notebook evidence under the branch in question 1 (`pageEvidence`) is no longer shown, because the new evidence is the three prints.
- Nothing that only tells may have a yellow fill, an outline, a pill or a box: this holds for the lines "Really there", "You went to look.", "You did this.", "Not tested", the captions of the table and the names of its rows and columns. Spotter's and Buoy 3's slips keep their violet dotted edge, because that edge is the game's sign for a machine's guess. The marks of question 1 have a shape as well as a colour.
- The clocks on the prints of question 1 show the time in figures (22:14, 23:40, 01:05).

The Mission Debrief, "Skip the questions", Florence's thanks and the three small movements in the scene stay as they are.

## 4. What needs writing and what needs building

### For the writer (Sonnet 5.5, with `tools/text/prompt.md` and the owner's word rules)

The opening words are Eco Town's and need no writing. The sentences "You did not play {level} this time." stay as they are. Spotter's and Buoy 3's own words ("Otter", "Pike", "Very sure", "Not sure", "Oxygen good") stay exactly as in the game. Say "mistaken" of a machine, never of the child, and never say or hint that Florence could be mistaken.

Question 1 (three of Spotter's guesses):
1. The question: click the photograph where Spotter was very sure and was mistaken.
2. The line under each print that says what was really there, in three forms: an otter, a mink, a branch.
3. The small words for a print whose place the child visited at dawn: the child went to look.
4. The three names on the answer cards: the camera's short name and the time in figures (Otter Holt, 22:14; Footbridge, 23:40; Kingfisher Pool, 01:05).
5. The reply: Spotter lit all five lamps and it was a branch; it lit five for the otter too and was right; the lamps show how sure Spotter is, not whether it is right.
6. Two endings of the reply: the child went to look and the ranger lifted the branch out of the water; the child checked the photograph and pinned "A branch" on it. (The third form has no ending.)
7. The hint for the button: two things to look for on each photograph, how many lamps Spotter lit and what was really there.
8. Two hints after another card: for Otter Holt (five lamps, and it really was an otter; look for five lamps and something different really there); for the Footbridge (mistaken, but only two lamps, so not sure; look for a mistake with five lamps).

Question 2 (three places, four kinds of evidence):
9. The question: where did all four kinds of evidence show trouble.
10. The four short names of the rows: what the cameras saw, where Ripple went, what the water said, the picture from the air. (Use the names of the four switches in The Whole Picture where they are short enough.)
11. The twelve captions of the table, each of two to five words, with the meanings given in the table of section 2; the caption "Not tested"; and the other caption for Ripple at the Old Pipe (Ripple did not leave this place), in case the programmer finds that it is needed.
12. Three answers of the same form: at the Old Pipe; at Kingfisher Pool; at the Upper Riffle.
13. The reply: at Kingfisher Pool the cameras, Ripple, the water and the picture from the air all showed trouble; at the Old Pipe only the picture from the air did.
14. Two parts added to the reply from the record: the child's own sample showed clean water at the Old Pipe; the child's ring lay round {place} and held {number as a word} of the four kinds.
15. The hint for the button: take one place at a time and go down its column.
16. Three hints after another answer: for the Old Pipe where its water was tested (the stain is one kind of evidence; look at what the water said there; look for the place where all four agree); for the Old Pipe where its water was not tested (the stain is one kind of evidence; look at what Ripple did there; look for the place where all four agree); for the Upper Riffle (many fish and plenty of oxygen, so that place is well; look for the place where every row shows trouble).

Question 3 (three ways to check Buoy 3):
17. The question: Buoy 3 said good, the sample said too little, here are three ways to check, which one told us nothing new. In two forms: "your sample" and "a sample".
18. The three captions of the panels: Buoy 3 said "Good" again; the second sample also showed too little oxygen; weed was wrapped round its sensor.
19. The small words under a panel that the child did: the child did this.
20. Three answers of the same form: asking Buoy 3 again; taking a second sample; lifting Buoy 3 out to look.
21. The reply: the same machine gave the same answer; a real check is a different piece of evidence.
22. Four parts added to the reply: the child asked Buoy 3 again and it said "Good" each time (one form for once, one for {number as a word} times); the child took a second sample and it agreed with the first; the child lifted Buoy 3 out and the weed round its sensor showed why it was mistaken; and, where the child did neither of the last two, that a second sample or a look at the buoy itself is a different piece of evidence.
23. The hint for the button: look at each of the three and ask whether it gave something we did not have before.
24. Two hints after another answer: for the second sample (new water from the pool, and it agreed, so now two samples say the same; look for the check that only asked the same thing again); for lifting the buoy (it showed weed that nobody had seen before; look for the check that showed nothing new).

### For the programmer (an Opus builder; no design decisions; `debrief/debrief.js` and `debrief/debrief.css` are not changed)

In `docs/redesign/concepts/wildlife-detective/levels/7-the-river-at-dawn/closing-debrief.js`:
1. `WORDS.lead` becomes Eco Town's sentence, word for word, with its curly quotation marks.
2. `askQuestions` is rewritten to give the three questions of section 2, with the writer's sentences. Each call of `question()` gives `clue` (a string) and `hint` (a function of the answer clicked), and keeps `cls`, `reward` and the `from` parameter (`?at=q2`, `?at=q3`) as now. The kinds are `pictures`, `words`, `words`; the `right` values are 2, 1 and 0.
3. `facts(rec)` gains what the new questions read: for photographs 1 to 3 whether each was visited; for photograph 3 its `answer` and `choice`; whether `S1`, `S2` and `S4` are in `rec.water.sampled`; `rec.picture.ring.place`; `rec.water.buoy3.askedAgain` as a number (treat `true` as 1 and anything missing as 0), `secondSample` and `lifted`. Every read must be safe when the part is missing.
4. Question 1: three new small drawn pictures (an otter on a bank with a fish; a blurred long animal beside a banded measuring stick; a long dark shape in dim water), each with the camera's name and the time in figures in a corner; three small drawn pictures of what was really there (an otter, a mink, and the present `branchPic`). A new print made of the picture, the slip from `sureHTML(lamps)` and the plain line. The marks (tick, cross, cross) are in the page from the start and hidden, and the movement shows them one print after another. The answer cards hold the picture and the name only.
5. Question 2: the table of three columns and four rows, made from a fixed list of cells with the three record-dependent water cells as section 2 describes. Reuse the `KIND` pictures for the rows. Before building, check Ripple's true way against the Old Pipe (see "One cell for the programmer to verify") and use the caption that is true. `ringPic` is no longer part of the evidence before the answer; it is added under the table by the movement, and only when `rec.picture` is there.
6. Question 3: the slip and the tube at the top as now (`buoyPic` may be split into its parts), and three new panels under them. The number of extra "Good"s on the first panel follows `askedAgain`, with at most three.
7. The reply of each question is put together from its fixed part and the parts that the record makes true, in the order given in section 2. Numbers are given as words with the present `NUMW`.
8. `pageEvidence` is no longer used by question 1. The parameter may stay in the call from `level.js` so that `level.js` need not change; if it is removed, it is removed in both files.
9. `ONE_PHOTO`, `ONE_SENSOR`, `THREE_KINDS` and anything else that only the old questions used are taken out. `showDebrief` and everything it uses stay untouched.
10. The comments at the top of the file are brought up to date: the sentences are the writer's, and the plan is this file.

In the style sheet that holds this level's `wd-` rules (the same folder):
11. Rules for the prints, the hidden and shown marks, the table and its cells, the three panels and the paler first panel after the answer. Nothing that only tells has a yellow fill, an outline, a pill, a box or a shadow. The slips keep their violet dotted edge.
12. Words come before space: if a caption does not fit its cell, the cell grows or the words wrap; no caption is shortened by the programmer.

Pictures to make and look at, at 1280 by 720 and at 1366 by 768:
13. For a record in which everything was played (jetty visited, `S1` and `S2` sampled, ring round the pool, buoy asked twice and lifted), for a record with nothing played, and for a record in which the jetty was not visited, `S2` was not sampled, the ring lies round the Old Pipe and the buoy was only asked again and sampled a second time: each of the three questions as asked, with the hint from the button showing, after each other answer, and after the right answer. Check in them that every caption of the table can be read, that no mark shows before the answer in question 1, and that the three answer buttons and the hint button fit beside Florence's bubble.

For the main session afterwards: the Wildlife Detective table of questions in `docs/redesign/DEBRIEF-AND-QUIZ.md` (line 181 onwards) needs bringing into line with this plan, and the play script of this level, if it clicks answers by their place, needs the new places (third, second, first). The stored first answers are numbers of buttons, so an answer stored by the old questions does not mean the same as one stored by the new; nothing in the game reads them back, so nothing needs repairing.

## 5. Questions 1 and 3 replaced (12 December 2026, backlog plan section 11)

The sections above stay as the record of the 10 December questions. On 12 December 2026 the games 4 to 6 improvement backlog asked for questions about learning and not recall. Following `game/BACKLOG-PLAN.md` section 11, which the owner left to Claude ("You decide"), the builder changed the questions in `levels/7-the-river-at-dawn/closing-debrief.js` as follows.

- Question 1 now asks "Which of these was seen, and not guessed?". It shows three cards: Spotter's slip about the pike, the Tracker's guess that Ripple would swim to Kingfisher Pool, and one thing the child saw. That third card comes from the record, and the first of these that the record holds is used: the branch lifted at dawn, the mink seen at dawn, the child's own bottle from the pool, and otherwise the ranger's pole pushed through the green carpet. The third card is the answer Florence is looking for.
- Question 2 is kept. Where a cell of its table matches one of the findings, the cell now uses the finding's own words (words Q8).
- Question 3 now asks "What can this photograph really tell us about the fish?". It shows the dark photograph from the pool's camera beside the bright one from the Upper Riffle. The answer Florence is looking for is the third, which says that the photograph is too dark to tell us about any fish. Her reply names the child's own pool sample if there is one, and the scientist's sample otherwise.
- The question about Buoy 3 is retired. Its idea, that asking the same machine again is not a new check, is now said in Rain on the River when the child asks Buoy 3 again (word W4).
- Every sentence is the writer's, from `game/WORDS-BACKLOG.md` items Q1 to Q13. The Mission Debrief's "What happened" and "What you did" now carry the sentences of item Q14, each said only when the record holds it.
- The first answers are still kept on the device in the record's `dawn.quiz`, with the first answer to question 1 first and the first answer to question 3 last. In question 1 the answer Florence is looking for is number 2 (the third card). In question 3 it is also number 2 (the third answer), where in the retired question it was number 0.
