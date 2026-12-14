# Level 6: the closing, "Surprise!"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. The words in quotation marks below are the words for the child's screen and are used exactly as written. A sentence named by a number (W24, W31 and so on) is written by the Sonnet 5.5 writer; what it must say is in `../../WORDS-NEEDED.md`, and the builder never writes it. Nothing on the screen says "trial" or "placeholder". This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. About 5 minutes. Port 8937.

Read also `docs/redesign/DEBRIEF-AND-QUIZ.md` (section 2 and section 5), `docs/redesign/QUIZ-RETHINK-BRIEF.md` and the README of `docs/redesign/concepts/debrief/`. The Mission Debrief and the questions are built with that shared code (`use()`, `board()` and `question()`), which you do not change.

## What this level is for

The party. The child looks back on Operation Surprise in their own pictures (the Mission Debrief), answers Florence's three questions, decides what Nook should do with today's clues now that the secret is out, and is given the fact card if it has been earned. Nothing here can go wrong, and nothing here blocks the way. The level ends by going back to the world map.

It reads the whole record. Where a field is missing it uses that level's ready-made value.

## Place, camera, time and light

- **The Sun Room at 18:10, at night.** Deep blue sky and the first stars show through the glass roof. The room is full of amber lantern light and of the child's colour: bunting, balloons, paper hats. The long table has the cake on it, with exactly the sugar flowers the child kept, and its candles lit. The old record player turns in the corner, or Nook's nearest lamp plays the music, according to the kept run of Surprise Countdown.
- **The camera** stands at the end of the table, at a child's eye height, close to the faces. It never moves, except for one slow turn of 4 seconds in step 6.
- **Round the table:** Dad in the middle behind the cake, at least 330 pixels tall, with a paper hat on. Mum beside him. Juno at the left, at least 280 pixels tall, and Teddy standing on a chair. Granny Wren, Uncle Ravi, Aunt Mabel, the cousins and Mr Okoro behind and beside them. Turbo the tortoise is under the table with a paper hat on his shell. Through the open bookcase at the back, in the library, hangs a Nook lamp, looking in.
- **The hat** is at the top right with its count beside it in plain white words, showing the number of clues Nook held when Dad asked. The round map button is at the top left. Nothing runs along the top edge of the picture and there is no meter of any kind; Florence's discovery glass stands in her band, and it is hidden while a question is open.
- If the kept ending was "Dad knew", Dad wears his paper hat at a guilty angle and Juno keeps giving him looks. If it was "a quiet surprise", whatever was missing has now been put right by the guests.

## Step by step

1. **The level opens** on Dad blowing out the candles, which takes 5 seconds, and everybody cheering. The level's name shows as plain white words for three seconds and fades. Dad, according to the kept ending: "I had no idea. Not one clue!" or "I knew. Nook told me. It is still the best party I have ever had." or "I had no idea! And I do not mind one bit about the music." His bubble stays open until the child's next press. Florence: "Operation Surprise is over. Let us look at what happened." One button at the right end, W24, opens the Mission Debrief. (The first plan called this button "Show me". Those words now belong to the instruction pages of every level, so this button has words of its own.) The first action is possible within 8 seconds.
2. **The Mission Debrief** is one board, made with `board()`. Its frame is Juno's clipboard, laid on the table in front of the cake, as wide as the picture less 48 pixels and never taller than the picture less 24 pixels. The party goes on round it and is not dimmed. The title "Mission Debrief" and the three headings are plain ink words with no fill, edge or shadow. Florence says: "Here is your mission debrief. It shows what happened, and what you did." Every evidence card can be clicked to see its picture large.
   - **"What happened"** has one card: the small picture of the child's own ending at the front door, with Nook's hat and its count drawn beside it. Its sentence is W25, made from `countdown.kept.ending` and `countdown.kept.total`.
   - **"The important trade-off"** has two cards with the word "but" between them. On the left is the child's own kept cake run, with its flowers and its clue cards; its sentence is W26. On the right is a picture from the child's own play of a thing switched off (a corked porthole from `chain.kept`, the ear or the toothbrush stand from `spill.kept`, or the main switch from `countdown.kept.set.mainOff`, in that order of preference), or, if the child never left anything switched off, the main switch standing on; its sentence is W27.
   - **"What you did"** has two cards: the six bands of the kept try of Guest Pass Dash, with the sentence W28, and the five fittings of the kept try of Nook's Clue Chain, with the sentence W29. If a level's kept result was a poor one, its sentence says plainly what was left, as in "Pop's band still works next week."
   - **The buttons.** In the action place stands "Turn the page", a still yellow button. At the right end stands "Florence's three questions", which has the turning outline.
   - **The second page,** reached with "Turn the page", holds the longer notes as plain dark sentences on the clipboard's next sheet, each beside a small picture: under "What happened", "Nobody told Nook about the party. Nook collected every one of those clues by itself." (or, when Nook told Dad, "Nobody told Nook about the party. Nook put ordinary clues together."); under "The important trade-off", "The easy way gave Nook the most to collect. The careful way cost something else." and "Switching a thing off kept the secret and stopped it helping. Letting it collect only what its job needs did both."; and under "What you did", the two tags and the dial of the kept try of Secret Spill, with the sentence W30. This page has a still yellow "Back" in the action place and the same "Florence's three questions" at the right end, so the way on is offered on both pages.
   - Florence is not set beside the child on any card, because in this game she made no suggestion of her own.
3. **Florence's three questions** are asked one at a time with `question()`, on the shared one-sheet layout: the question at the top of the sheet, the evidence at the left at its natural size, the answers at the right, and Florence's reply beside them. Before the first, the lead line on the sheet is: "I have three questions about today. There is no score. If you are not sure, press “Give me a hint”." The three are given in full under "The three questions" below. In Florence's band "Skip the questions" and "Give me a hint" stand at the left, and the yellow way on ("Next question", and "Go on" after the third) at the right. There is no "Try again", no "Pass over this one" and no button of this level's own on a question screen. After the third question Florence says: "Thank you. Those were my three questions." Nothing is counted or shown as a result.
4. **What should Nook do with today's clues?** Dad looks up at the Nook lamp in the library. Dad: "Nook, what did you find out today?" Nook's clue shelf slides out over the table with every card the child's play left on it, and Nook reads the first one aloud. Dad laughs. The two lines stay on the said slip. Florence, held until "Next": "The secret is out, so the clues have done no harm. But Nook does not need them for any job now." Then: "It is Dad's house and Dad's birthday, and he says the choice is yours." followed by W50. Two yellow buttons in the action place: "Forget today's clues" and "Keep them for now". This is a decision, and neither button has the turning outline.
   - **"Forget today's clues"**: the cards lift off the shelf, tear into small pieces in the child's colour and pink, and fall over the table as confetti, for 5 seconds. The hat on its dish empties, lifts off, and lands on the Nook lamp, which blinks happily. Nook: "Forgotten. That was a very good party."
   - **"Keep them for now"**: the shelf slides back. Nook: "I will keep them safe." Florence: "You can change your mind." The button "Forget today's clues" stays in its place, and the hat stays on its dish. Florence says nothing against the choice.
   One button at the right end, "Next", goes on in both cases.
5. **The fact card.** The level calls `factCard(DISCOVERIES, { finished: true, button })` from the shared discovery module and waits for it.
   - If the glass's rim has reached three quarters, the module lifts the card from the glass to the middle of the picture and turns it face up: the picture of a sealed envelope, unopened, with a postmark, a time and a doorstep drawn round it; the title W9; and these words, which are 52 words long: "A sealed letter still tells a story. Even when nobody can read the words inside a message, the time it was sent, the place it came from and the person it went to are often recorded. Put together over many days, those small facts can show a pattern in somebody's life." The module's button "Keep the card" is the next press and sends the card back to the glass.
   - If the rim has not reached three quarters, no card is shown. The module answers `'closed'` the first time, and Florence then says the module's own sentence about the card that is still face down in "My discoveries", once, with "Next". She does not say that the child missed or lost anything, and the level adds no sentence of its own. The "My discoveries" book on the house map shows where to look again.
   - No number, no flag and no count of discoveries is shown here or anywhere.
6. **The last moment.** The camera turns slowly, in 4 seconds, towards the Sun Room's garden door, which stands open on the blue night. Far away to the south-east, beyond the river, a ship's horn sounds twice, and a small light moves along the horizon. Teddy: "What was that?" Juno: "That is the port." The two lines stay on the said slip. Florence: "That is for another day. Thank you for helping. I will not tell anyone how you did it." Button at the right end: "Finish", or the words given by `?next`. In the joined game, "Finish" marks the game as finished and opens the world map screen with `?from=surprise`.

## The three questions

The first plan's three questions were judged against `docs/redesign/QUIZ-RETHINK-BRIEF.md` and all three failed: each asked about an idea in the abstract, none could be answered from evidence on its own screen, and each set one sensible answer beside a silly one. These three replace them. Each puts one small case on the sheet, built from this child's record, and can be answered by reasoning from what the sheet shows. No tick, cross or mark is on the evidence before the child answers. The first answer clicked is kept; after two other answers Florence shows the one she meant and the evidence makes its movement.

### Question 1, word answers: on which shelf can Nook join two clues?

- **What it is about.** The idea of the whole hour: a machine can work out something nobody told it by putting ordinary facts together, and which facts are left together matters more than how many.
- **The evidence, at the left.** Two of Nook's brass shelves, one above the other, each holding two clue marbles' cards from Nook's Clue Chain with their own sentences. One shelf holds a pair that joins; the other holds one card of that pair and the lamp's card, "The library lights were on all afternoon.", which never joins with anything. No "Nook joined two clues" card is on show.
- **Where it comes from.** From `chain.first.clues`. If exactly one pair joined in the child's first run, that pair is used. Otherwise the visitors and the paper plates are used ("Six visitors came today." and "Twenty paper plates are on the list."). When the visitors and the plates are used, the joining pair is on the bottom shelf; when the song and the calendar are used, it is on the top shelf. So the answer Florence is looking for is not always in the same place.
- **The question** is W31.
- **The three answers** are W32a (the top shelf), W32b (the bottom shelf) and W32c (neither shelf, because nobody told Nook). The third is the idea the game began with, Juno's "we just won't tell Nook", and the evidence rules it out.
- **Florence is looking for** the shelf with the joining pair.
- **Hints.** Before answering (`clue`): W33. After the other shelf: W34. After "neither": W35.
- **Florence's reply** (`yes`) is W36, made from `chain.kept`: one form when the child's kept run left Nook two clues that do not join, one when it left a pair that joined, and one when it left Nook no clues at all.
- **The evidence's movement.** The two cards on the right shelf slide together, the card "Nook joined two clues" appears between them with the bright click, and the small brass bell beside the shelf gives one ring. On the other shelf the two cards lean apart.
- **The reward.** The Nook lamp in the library blinks twice.

### Question 2, picture answers: which band fits this visit?

- **What it is about.** A permission should fit what the visit is for and should run out when the visit is over.
- **The evidence, at the left.** One visitor standing on the porch, large, with what they came for in their own words from Guest Pass Dash (for example Mr Okoro: "I have brought my ladder for the bunting. I need the garage for 20 minutes."). No band is on them, and no trail or mark is shown.
- **Where it comes from.** From `passes.first`. The visitor is the first of Trolley, Pop, Mr Okoro, Aunt Mabel, the cousins and Dot who had a fault in the child's first test (went where they did not need to go, was sent away, or held a band that still works next week). If nobody had a fault, the visitor is Trolley.
- **The question** is W37, with the visitor's name in it.
- **The three answers** are three bands, each a row with the band's picture at the left (its width, and its sand-glass) and its words at the right, W38. For Trolley, Dot, Pop and Mr Okoro they are, in this order: the thin band that lasts for always; the thin band for a short visit; the broad band for a short visit. For Aunt Mabel and the cousins they are, in this order: the thin band for a short visit; the broad band until the party; the thin band until the party. Each of the other two answers is tempting, because one thing about it is right.
- **Florence is looking for** the thin band for a short visit (the helpers) or the thin band until the party (the party guests).
- **Hints.** Before answering: W39. After a band whose length does not fit: W40. After the broad band: W41.
- **Florence's reply** is W42, made from what that visitor did in `passes.first` and in `passes.kept`, with a form for Trolley under Juno's first band when the child's own bands had no fault.
- **The evidence's movement.** The fitting band snaps round the visitor's wrist or handle, the one room it opens glows in the child's colour, the sand-glass runs out and the band turns grey.
- **The reward.** The visitor waves, and Juno ticks her clipboard.

### Question 3, word answers: what would mend this and still let the light do its job?

- **What it is about.** A thing collected for one job should stay with that job. Being true does not make it right to say, and switching the thing off stops its own job. This is a new case that the child has not mended, so it asks what was learned and not what is remembered.
- **The evidence, at the left.** The device card of Juno's bedside light, W43, in the four lines of every device card, and under it the line from the welcome box's scroll: "Juno: your light was on until midnight."
- **Where it comes from.** The case is the same for every child. Florence's reply comes from `spill.kept`.
- **The question** is W44.
- **The three answers** are W45a (leave it alone, because what the welcome voice would say is true), W45b (hang "Use it only for its job" on the light) and W45c (hang "Switch it off" on the light). The first is Nook's own argument from the first spill, "It is true. I thought he would like to know."
- **Florence is looking for** W45b.
- **Hints.** Before answering: W46. After "Switch it off": W47. After "leave it alone": W48.
- **Florence's reply** is W49, made from the tags the child kept on the ear and the toothbrush stand and from the dial: one form when both devices kept their jobs, and one when the child left a device switched off, which says so plainly and kindly.
- **The evidence's movement.** A paper tag flutters down onto the light on its card, and the scroll's line about Juno rolls itself up.
- **The reward.** Juno gives a thumbs-up, and her bedside light can be seen switching itself off through the library door.

All three questions fit every record, because each level has a ready-made value. If a field is found broken in a way that a question cannot use, that question is left out and the others are numbered "1 of 2".

## Discoveries

The closing has no discoveries. It calls `glass(DISCOVERIES, { slip: 'top' })` when it opens, hides the glass while a question is open, and calls `factCard()` in step 5. Nothing in the Mission Debrief or the questions reads or mentions discoveries.

## The instruction pages

This level teaches no new action, so it has no run of instruction pages and nothing to skip. Its words are held in other ways: the two pages of the Mission Debrief are turned by the child; each question stays until it is answered or skipped; and the two sentences in step 4 are held with `hold()`.

## The next press

W24; then "Florence's three questions" on both pages of the debrief; on a question, no answer has the outline, and after the answer "Next question" (or "Go on") has it; in step 4 "Next" and then neither of the two choices; after the choice, "Next"; on the fact card, "Keep the card"; at the end, "Finish".

## Review and recovery

"Turn the page" and "Back" move between the two pages of the debrief as often as the child likes, and every evidence card can be opened again. A question lets the child click another answer after a hint, without any button for trying again, and "Skip the questions" is always there. "Keep them for now" can be changed to "Forget today's clues" for as long as the child stays on that step, and W50 tells the child beforehand that forgetting cannot be undone. The fact card can be opened again at any time from "My discoveries". The closing can be played again from the house map, and playing it again never removes a discovery or the fact card; the first answers to the questions are written once and never replaced.

## What each choice changes

- "Forget today's clues" empties Nook's shelf on the house map and puts the party hat on Nook's hub. The clue cards in each level's own record are not changed, so the Mission Debrief and the levels still show what the child did.
- Nothing else in the closing changes anything.

## The record

Field `party`: `{ quiz: [ the first answer to each question asked, each the number of the answer clicked first or 'skipped' ], forgot: true or false }`. Ready-made value: `{ quiz: [], forgot: true }`. Whether the fact card has been shown is kept by the discovery module, not here.

## Sounds

Party music from the record player or from Nook's lamp; cheering, laughter and a party popper; the candles being blown out; a soft paper sound for each page of the clipboard; the shared question sounds (the soft note for another answer and the ding for the answer Florence meant, never a buzzer); the bright click and the small bell for question 1; Nook's three notes; the tearing and falling of confetti; the discovery module's own sound for the fact card; far away, a ship's horn; the tune at the end.

## The four counts expected

Presses that only move on: at most 6 (W24, "Florence's three questions", "Go on" after the third question, "Next" after the choice about the clues, "Keep the card" or the "Next" after Florence's sentence about the card, and "Finish"). "Next" presses in holds: 1. Decisions: 1 (what Nook does with the clues); the answers to the questions are not counted. Longest wait: 5 seconds. First action: within 8 seconds.

## The sample path for `play.mjs`

Watch the candles; open the debrief; open one evidence card and close it; turn the page and turn back; go to the questions; press "Give me a hint" on the first, click another answer and then the one Florence is looking for; answer the second with two other answers, so that Florence shows the one she meant; skip from the third; keep the clues, then forget them; keep the fact card; finish. With `--few` the script runs with `?disc=none`, to show Florence's sentence about the card that is still face down. With `--knew` it runs with a record whose kept ending is "Dad knew". With `--birthday` it runs with a record in whose first run only the song and the calendar joined, to show question 1 with the other pair. `quiz-check.mjs --one-sheet` takes the four states of each question (asked, hint, another answer, the answer Florence meant) at 1280 by 720, and question 1's four states again at 1366 by 768.

## Names for `?at=`

`candles`, `debrief`, `debrief-card`, `debrief-notes`, `quiz-1`, `quiz-1-hint`, `quiz-1-other`, `quiz-1-yes`, `quiz-2`, `quiz-2-hint`, `quiz-2-other`, `quiz-2-yes`, `quiz-3`, `quiz-3-hint`, `quiz-3-other`, `quiz-3-yes`, `thanks`, `clues-1`, `clues-2`, `forget`, `keep`, `card`, `card-closed`, `end`.

## Finished when

- Every sentence on the debrief is made from the record, and each is checked against a record with a good result, a record with poor results, and no record at all.
- The pictures on the evidence cards and in the questions are the child's own where the record has them, and are never missing or blank where it does not.
- On every question screen the question is the first thing on the sheet, the evidence is at the left with no mark on it, the answers are at the right, Florence's band keeps its height and holds no words, and nothing is cut off or scrolls at 1280 by 720 or 1366 by 768. `quiz-check.mjs --one-sheet` passes.
- There is no "Try again", no total and no count of answers anywhere, and "Skip the questions" leads straight on.
- The Mission Debrief's second page offers the way on.
- The confetti falls in front of the people without hiding any face for more than a moment, and the hat lands on Nook's lamp.
- The fact card is shown only through the shared module, with no number, flag or meter anywhere in the level.
- "Finish" opens the world map, and the game shows there as finished.
- Dad, Juno and Teddy are at the sizes given, and every face in the room can be read.
- `play.mjs` and `quiz-check.mjs` were changed in the same piece of work as the level each time a step changed.

## The three things most likely to go wrong

1. The debrief becomes a page of writing. The first page is mostly picture, with one sentence under each card; the longer notes wait on the second page, with the party still alive round the clipboard.
2. The questions feel like a test. The cases are from the child's own afternoon, Florence's voice stays warm, a hint is always one press away, and nothing is ever counted.
3. The lantern-lit night comes out dark. The room is amber and bright, the faces are the brightest things in it, and the blue night is seen only through the glass.
