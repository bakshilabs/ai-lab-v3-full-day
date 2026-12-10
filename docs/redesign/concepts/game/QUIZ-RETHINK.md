# Eco Town: Florence's three questions, thought through again

This is a design plan, written on 10 December 2026 after the owner played Eco Town and said: "the quiz has an issue, it says 'if you are not sure i will give you a hint' but then you can't really ask Florence. also, 2 of the 3 questions were nonsense and need to be thought through again."

It is not code and it is not final wording. Every sentence a child reads must be written by the Sonnet 5.5 writer. Words in brackets marked "draft" only show the meaning.

One fact for the programmer before anything else: in the record, the marks are `g` (tick), `f` (dash) and `p` (cross).

## 1. Judgment of the three questions as they are now

**Question 1 ("How did I help you plan the land?") does not work.** It asks about the process in the abstract, and two of its answers ("You chose the plan for me." and "You built the town without me.") are plainly silly, so there is nothing to decide. The answers are also written as the child speaking to Florence, so "you" and "I" change places between the question and the buttons, which is hard to follow. The evidence (the sentence and three plan tags) shows nothing about who tested or who chose, and the hint speaks of a test button that is not on the screen.

**Question 2 ("Click a plan where one went well and the other did not") has a good idea badly put.** The sentence does not say one what, or the other what, so a child cannot parse it. The evidence at the left already shows a tick or a cross beside every row, so the child only has to spot a cross, and the answer cards at the right repeat the same evidence a second time. It also asks the child to click a plan that was not the best one, straight after a game in which the aim was to find the plan that was good on every check, and two of its three cards are accepted.

**Question 3 ("What did you do to end up with a good plan?") does not work.** Again two answers are silly: no child will click "I took the first plan without looking." The evidence (two tags and an arrow, or the six tags) does not help with the answer. The question also assumes that the child's plan was good, and for a child who never tried a second plan the accepted answer ("I chose or changed the plan") is muddled.

All three need replacing. The idea inside question 2 (two needs that pull against each other) is worth keeping, in a clearer form, as the new question 3.

## 2. Three redesigned questions

The three questions now ask about things the child saw happen in their own town, and each asks for a different kind of thinking: why something happened (question 1), reading all the evidence for a plan (question 2), and finding the one difference between two plans (question 3). In each question, every answer is something the evidence on the screen speaks about, so the child can reason their way to the answer and can also reason their way out of the other two.

The point about Florence's part (she suggests, the child tests and decides) is no longer a question. It is carried by Florence's replies, which say "I suggested" and "your test showed".

### Question 1: Why did the homes on the hill stay dry? (Land, three word buttons)

**What it is about and why it is worth asking.** In Land the child pressed "Make it rain" and watched the river rise on three pieces of land. Two of them were far from the river, and only one of those two stayed dry. The question asks the child to work out what really keeps homes safe. It is worth asking because the tempting answer ("far from the river") is sensible and is shown to be wrong by the child's own test. This is the habit the whole game teaches: look at what the test showed, not at what sounds right.

**Evidence at the left.** The three Land plans side by side, as the child saw them after the test, from `recs[0].plans` and `recs[0].rows`. Each card has the plan's picture and its two lines ("Beside the river, On a raised bank", "The far meadow, Low and flat", "The far hill, High up"), the Flood evidence picture, the row's sentence ("The river wore away the bank under these homes.", "The water reached these homes.", "These homes stayed dry.") and its mark. The marks may show here, because the question is why and not which. The two lines of each plan must be large and easy to read, because the answer rests on them.

**When Land was not played.** The same three cards are made from `SAMPLE[0]`, with the present sentence "You did not play Land this time." as plain words above them. Florence's reply leaves out the part about the child.

**Answers.** Three word buttons, each naming one way of keeping homes safe from the river. Each comes from the lines of one Land plan.
1. Building far from the river. (This is what the far meadow and the far hill share. The meadow shows that it is not enough.)
2. Building high up. (This is the second line of the far hill. It is the answer Florence is looking for.)
3. Building on a raised bank. (This is the second line of the plan beside the river. The river wore the bank away.)

The order of the three buttons should be as above, so that the answer Florence is looking for is not first.

**Florence asks** which of these kept the homes safe when the river rose (draft: "You made it rain, and the river rose. Which of these kept homes dry?").

**Florence's reply** must say that the far meadow was far away as well, but it was low and the water reached it, so it was the height that mattered. Then it uses the record: the words the child put in the sentence (`recs[0].sentence`, the `word`) and the plan kept (draft: "Yes. The far meadow was far away too, but it is low, and the water reached it. You asked for land that is {word}, and you kept {name of the Land plan kept}."). If the plan kept has a row that is not a tick, the reply ends with that row's own sentence from the record and nothing more. It never tells the child off.

**The hint** points the child at the far meadow: it is far from the river, so what happened to it? After a click on another answer, the hint depends on the answer clicked. After "far from the river" it points at the far meadow and what the water did there. After "a raised bank" it points at the homes beside the river and what the river did to their bank.

**Movement after the right answer.** The second lines of the meadow and the hill ("Low and flat", then "High up") are underlined one after the other, and the hill's card hops once. The windows of the Land homes flash once in the town, as now.

**One thing for the programmer to check.** These answers are written for Land's three plans. If "Ask again" in Land can ever give plans other than these three, the question must use the record only when its three plan names match those in `SAMPLE[0]`, and otherwise show the sample cards without the part about the child.

### Question 2: Which plan did both things? (Getting around, three picture cards)

**What it is about and why it is worth asking.** The streets had two needs: people should reach the shops on foot, and there should be space for nature. One plan did the first only, one did the second only, and one did both. The question asks the child to read two pieces of evidence for each plan and find the plan that passes both checks. This is the central skill of the game, and here the child has to do it from the evidence itself, without ticks and crosses to copy.

**Evidence at the left.** At the top, the child's own sentence on its paper strip (`recs[1].sentence`, with the child's words in bold), because it states the two needs. Under it, three columns, one for each plan in `recs[1].plans`: the plan's picture and two lines, and then for each row in `recs[1].rows[i]` the check's name, its evidence bar, and the bar's caption in plain words. The caption is already in the record as the bar's `aria-label` ("10 of 10 homes walked", "2 of 10 old trees stayed"); the programmer shows it as visible words under the bar, because a child cannot tell from the bar alone what is being counted. **The marks and the row sentences are not shown** until the answer Florence is looking for has been clicked.

**When Getting around was not played.** The three columns are made from `SAMPLE[1]`. The strip shows "You did not play Getting around this time." and, under it, only the first fixed part of the sample sentence ("Plan the streets so people can reach the shops on foot and leave space for nature."), without any chosen words.

**Answers.** Three picture cards, one for each plan: the plan's picture, large, with the plan's name on the yellow bar under it. The cards do not repeat the bars. If the programmer can line each card up with its column or row of evidence, so much the better; if not, the plan's picture and name on both sides are enough to match them.

**The answer Florence is looking for** is every plan whose rows are all `g`. In the present game that is one plan ("Paths through a park"). The programmer works it out from the record and does not write the number in.

**Florence asks** which plan did both things the town needed (draft: "The town wanted people to walk to the shops, and it wanted to keep its old trees. Which plan did both?").

**Florence's reply** says what happened in that plan, using its two row sentences from the record, and then says what the child kept (draft: "Yes. {row sentence 1} {row sentence 2} I suggested all three plans, and your test showed which one did both. You kept it."). If the child kept a different plan, the last part is "You kept {name of the plan kept}." followed by the sentence of that plan's row that is not a tick. If the child tried a second plan here (`tried` holds two plans), the reply may say so (draft: "You tried {first plan} first, and then kept {plan kept}.").

**The hint** tells the child to take one need at a time: first find the plans where all ten old trees stayed, then look at the walking in those. After a click on another card, the hint is made from that plan's own record: it gives the sentence of the row that is not a tick (for the grid, "Most of the old trees were cut down.") and asks the child to look for the plan where both bars are full.

**Movement after the right answer.** The ticks, dashes and crosses appear on all three columns, one column after another, and the two bars of the chosen plan pulse in turn. The windows along the streets flash once, as the reward does now.

### Question 3: What did the indoor farm do better? (Food, three word buttons)

**What it is about and why it is worth asking.** This is the trade-off from the Mission Debrief, turned into something the child can answer. Two Food plans stand side by side, and they differ in exactly one result. The child has to find that one difference. It is worth asking because it shows why a plan needs more than one check: two plans can look equally good on one check and be quite different on another.

**Evidence at the left.** Two Food cards side by side, from `recs[3]`.
- The right-hand card is always the plan that is good on every check (all rows `g`; in the present game "An indoor farm in the town").
- The left-hand card is chosen from what this child did. If the child kept a plan that is not good on every check, it is that plan. Otherwise, if the child tried another Food plan and did not keep it (the plan that `otherTried` gives in `notice-board.js`), it is that plan. Otherwise it is "Community gardens in the town" (plan 0).

Each card shows the plan's picture and two lines, and for each row the check's name and its evidence picture, large: the journey picture for "Short journey", and the sun with its bar and the snowflake with its bar for "Food all year". **The marks and the row sentences are not shown** until the answer Florence is looking for has been clicked. A small plain label, with no outline, sits beside the sun ("summer") and the snowflake ("winter"), because the third answer depends on telling them apart.

**When Food was not played.** The cards are the gardens and the indoor farm from `SAMPLE[3]`, under the plain words "You did not play Food this time."

**Answers.** Three word buttons. Each names one thing the evidence shows, and the wording does not change with the pair of plans.
1. The indoor farm had food in winter as well. (From the snowflake bar of "Food all year".)
2. The indoor farm's food had a shorter journey to the market. (From the "Short journey" picture.)
3. The indoor farm grew more food in summer. (From the sun bar of "Food all year". The sun bar is full for every plan, so this is never the answer.)

**The answer Florence is looking for** is worked out from the record: it is the check on which the left-hand plan's mark is not `g`. With the gardens on the left it is answer 1, because both journeys were short and only winter differed. With the big farm on the left it is answer 2, because both had food all year and only the journey differed. If a left-hand plan ever fails both checks, both answers are accepted.

**Florence asks** what the indoor farm did better than the other plan, which she names (draft: "Look at {left-hand plan} and the indoor farm. What did the indoor farm do better?").

**Florence's reply** gives the two row sentences for that check from the record, the left-hand plan's first and then the indoor farm's, and then the child's own part. There are three forms of the last part: the child kept the indoor farm without trying another ("You kept the indoor farm."); the child tried the left-hand plan first ("You tried {left-hand plan} first, and then kept the indoor farm."); the child kept the left-hand plan ("You kept {left-hand plan}." and no more). The reply should also carry Florence's part once (draft: "I suggested both plans, and your test showed the difference.").

**The hint** tells the child to look at one row at a time and find the row where the two pictures are different. After a click on another answer, the hint says that this was the same for both plans (for the summer answer: both were full in summer; for the journey answer with the gardens: both journeys were short) and sends the child to the other pictures.

**Movement after the right answer.** The row that differs pulses on the left-hand card and then on the right-hand card, and then the marks appear on both cards. The windows of the Food place flash once, as now.

### How the three sit together

Question 1 is the gentlest and comes first, because the bubble also holds Florence's opening words. Question 2 is the picture question and question 3 is the most personal. A child who played all six levels sees their own sentence, their own plans and their own choice in all three. A child who kept a plan with a dash or a cross is told what the test showed for it, in the level's own sentence, and nothing is said about being right or wrong in the game.

## 3. The hint

**The repair: a button that asks Florence for a hint before answering.** This is the obvious choice and I recommend it. The promise then becomes true in the simplest way a child can see.

- **Where it sits.** In Florence's band, directly to the right of her speech bubble, because the child is speaking to her. "Skip the questions" moves to the right-hand end of the band, so the two white buttons are not side by side. At 1280 pixels wide the bubble, the hint button and the skip button fit in one row; the programmer checks this in pictures at 1280 by 720 and 1366 by 768, and lets the button's words wrap if they must.
- **How it looks.** It is a quiet button: white with an ink edge, like "Skip the questions", with a small light-bulb picture before its words (draft: "Give me a hint"). It is quieter than the three yellow answers and has no turning outline and no waiting effects, because the answers are the likely next press.
- **What happens when it is pressed.** The soft note plays. Florence's bubble shows the hint in place of the question, and the evidence glows teal for two seconds, as it does after another answer. The three answers stay as they are and can be clicked at once. Nothing is disabled and nothing is counted.
- **Whether it stays.** It stays, and its words change to bring the question back (draft: "Show the question again"). Pressing it again shows the question and turns the button back into the hint button. The child can go to and fro as often as they like. The button is not shown once the question is settled, and not while Florence is already giving a hint after another answer (the present "Try again" and "Go on" stand there instead).
- **What is stored.** Nothing new. The answer clicked first is stored as now, whether or not a hint was asked for.

**Which hint the button shows.** A question may now give two hints: `clue`, for the button, and `hint`, for after another answer. The shared code chooses in this order.
1. If the question gives `clue`, the button shows it.
2. If it gives no `clue` and its `hint` is one string, the button shows that string. Most questions in the six games are like this, so they work with no change.
3. If it gives no `clue` and its `hint` is a function of the answer clicked, the shared code asks the function for the hint of each answer that Florence is not looking for. If they are all the same sentence, the button shows it. If they differ, the button shows one shared general sentence that sends the child to the evidence (draft: "Look closely at the picture on the left. The answer is in it."), and the evidence glows. The game should be given a `clue` of its own when its words are next written.

The three Eco Town questions above each have both: a `clue` (the hint described first under each question) and a `hint` that depends on the answer clicked.

**Florence's opening words** should name the button, so that the promise and the button match (draft: "I have three questions about today. There is no score. If you are not sure, press 'Give me a hint'."). The five other games may keep the present sentence, because with the button it is now true.

## 4. What needs writing and what needs building

### For the writer (Sonnet 5.5, with `tools/text/prompt.md` and the owner's word rules)

Shared by all six games:
1. The words on the hint button (draft: "Give me a hint").
2. The words on the same button when the hint is showing (draft: "Show the question again").
3. The general sentence for a game without a hint of its own for the button (draft: "Look closely at the picture on the left. The answer is in it.").
4. Florence's opening words before question 1 in Eco Town, naming the button.

Question 1 (Land):
5. The question: which of these kept homes dry when the river rose.
6. Three answers: building far from the river; building high up; building on a raised bank.
7. The reply: the far meadow was far too, but low, and the water reached it; then "{word}" and "{plan kept}" from the record. A shorter form for when Land was not played.
8. The hint for the button: look at the far meadow, which is far from the river.
9. Two hints after another answer: one for "far from the river" (the meadow), one for "a raised bank" (the bank that was worn away).

Question 2 (Getting around):
10. The question: which plan did both things the town needed, naming both.
11. The frame of the reply round the record's row sentences: "I suggested all three, and your test showed which did both", and the endings "You kept it.", "You kept {plan}." and "You tried {first plan} first, and then kept {plan kept}."
12. The hint for the button: take the trees first, then the walking.
13. The frame of the hint after another card: "{that plan's sentence}. Look for the plan where both bars are full."

Question 3 (Food):
14. The question: what did the indoor farm do better than {left-hand plan}.
15. Three answers: food in winter as well; a shorter journey to the market; more food in summer.
16. The frame of the reply round the two row sentences, with "I suggested both plans, and your test showed the difference", and its three endings.
17. The hint for the button: look at one row at a time and find the row where the pictures differ.
18. The hints after another answer: "that was the same for both" for summer, for the journey (gardens on the left) and for winter (big farm on the left).
19. The two small labels "summer" and "winter".

The sentences "You did not play {place} this time." stay as they are.

### For the programmer

In `docs/redesign/concepts/debrief/debrief.js` (shared by all six games; nothing a game passes now may stop working):
1. `question()` takes one new optional entry, `clue` (a string).
2. `WORDS` gains the two labels of the hint button and the general sentence, so that a game can give its own.
3. In `asking()`, the tray holds the hint button first and "Skip the questions" last. The hint button is made with `mkBtn(E, …, 'quiet', …)`, carries `data-press="off"` like the skip button, and has a class of its own for the light-bulb.
4. Pressing it plays the note, says the hint in the band (chosen in the order given in section 3), makes the evidence glow for two seconds, and swaps the button's words; pressing it again says the question. `first`, `others` and the value the promise resolves with are untouched.
5. The button is left out of the tray in the settled state and in the state after another answer.
6. `debrief.css`: the look of the hint button, and the band's row with three items at 1280 and 1366 pixels wide.

In `docs/redesign/concepts/game/notice-board.js`:
7. `questions(recs, names)` is rewritten to give the three questions above. `GETTING_AROUND = 1` is added beside `LAND` and `FOOD`.
8. A new form of the result card for the evidence: check name, evidence picture, the caption taken from the evidence's `aria-label` where it has one, and the mark and sentence present but hidden until the class that the movement adds. The present `card()` stays for the Mission Debrief.
9. The answers Florence is looking for are worked out from the marks in the record (question 2: plans whose rows are all `g`; question 3: the check where the left-hand plan is not `g`), never written in as numbers. If the record of a level has no plan that is good on every check, the question uses `SAMPLE` for that level.
10. Question 1 uses the record only when its plan names match `SAMPLE[0]`; check first whether "Ask again" in Land can change the plans.
11. Question 2's answer cards hold the plan's picture and name only. The movement reveals the marks column by column.
12. Question 3 picks its left-hand card as described (the plan kept if it is not the all-good one, else `otherTried`, else plan 0).
13. Each question gives `clue` as well as `hint`, and `place` for the flash of windows (Land, Getting around, Food).
14. The game's style sheet for the debrief gains the hidden and revealed marks, the underline under a plan's line, and the labels beside the sun and the snowflake. None of these may have a yellow fill, an outline or a pill shape, because none can be pressed.
15. Pictures to make and look at, at 1280 by 720 and 1366 by 768, for the sample record, a record with nothing played, and a record in which the child kept the gardens or the big farm: each question as asked, with the hint showing, after another answer, and after the right answer.

Afterwards, `docs/redesign/DEBRIEF-AND-QUIZ.md` needs its section 2 (items 9, 11 and 13) and the Eco Town table of questions brought into line with this plan. That is for the main session; this plan changes no other file.
