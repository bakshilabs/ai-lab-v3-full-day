# Level 6, the closing: The Prize-Giving

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words in quotation marks below are the words for the child's screen and are used exactly as written, unless `../../WORDS-WRITTEN.md` gives newer ones. A place marked "words needed" has no sentence yet: it is listed in `../../WORDS-NEEDED.md`, and you leave it empty until the writer's sentence is in `WORDS-WRITTEN.md`. Nothing on the screen says "trial" or "placeholder". About 7 minutes. Port 8887.

This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. The Mission Debrief is now the shared board, Florence's three questions were judged against `docs/redesign/QUIZ-RETHINK-BRIEF.md` and replaced, the Spark Tube is gone and the fact card comes from the shared discovery module, and the game ends on the world map.

## What this level is for

It ends the story warmly and then gives the owner's closing parts: the Mission Debrief, Florence's questions and the fact card. Everything shown is made from what this child actually did. Nothing is scored and nothing can be failed.

## Place, time and light

The Round and the fair stage at 20:30. The sky is deep blue with stars, and it is never black: the brick, the faces and the bunting can all be read. Strings of warm white lanterns hang across the Round. The windows of the tower are lit, the invention on the tower has two small lanterns on it, and far away to the right the rocket stands floodlit. Popper stands at the left of the stage, glowing white from inside. The tower clock shows 20:30.

## The two views

- **The stage view.** The camera stands in the Round at a child's eye height, close to the front of the stage, looking north-east. On the stage, from left to right, are Juno, Ms Fizz and Gus, each at least 300 pixels tall. Nan Dot stands in front of the stage at the bottom right, at least 260 pixels tall, with Pickle at her feet, at least 150 pixels long. Three large paper lanterns hang in a row across the top of the stage, each about 150 pixels across; they are scenery and toys, in warm white, and are not pressed. The tower is behind the stage at the right, with the invention, the loft window and the clock in view.
- **The corner, the band and the labels.** The round map button is at the top left. The level's title, "The Prize-Giving", shows for three seconds with `showTitle()`. Florence's discovery glass stands in her band (`glass(DISCOVERIES)`), except while one of her questions is open. No discovery is made here, so no slip rises.
- **The tower view at night.** The tower view of the Showdown, in blue night light with the lanterns lit.

## Step by step

Each step says what kind each sentence is (section 12 of the direction) and names the one next press. The name in brackets is the step's `?at=` address.

1. **The level opens in the stage view (`open`).** The inventors of the fair stand about with their rosettes; the Soup Twins' says "Soupiest" and Juno's says "Fastest". The child's rosette, with its words from the Showdown, is pinned to the name board of the invention, which Ms Fizz holds up. Ms Fizz, in a speech bubble that stays: "Inventors, the fair is over. And somebody here is ready for bed." Pickle yawns. Florence's standing sentence: "One last ride. Click the lantern on your invention to send Pickle up to bed." The lantern on the invention, on the tower behind, has a yellow ring at least 70 pixels across and is the next press. The first press is possible within 5 seconds.
2. **The bedtime ride, 6 seconds (`bed`).** The camera goes to the tower view at night. If Pickle rode in the Showdown, he rides now, by lantern light, trots in through the loft door, and the loft window lights up with his outline in it. If only Tin Pickle could ride, Tin Pickle goes up with a lantern on his back, and Gus carries Pickle up the stairs on a cushion; Nan Dot says, as a remark: "Just for tonight, mind." and Florence says, as a held sentence with "Next": "The invention is not ready for Pickle yet. It is still yours, and you can go back and change it whenever you like." The camera returns to the stage view. Then, in both cases, a held sentence with "Next": "Let us look back over the day."
3. **The Mission Debrief (`debrief`, `debrief.2`).** It is built with `board()` from `../../../debrief/`, in the shared form of `docs/redesign/DEBRIEF-AND-QUIZ.md`. The board is dressed as a long paper banner hung from the three lanterns, with the stage and the faces in view round it and never dimmed. Its title is "Mission Debrief" and its three headings are plain ink words. Every evidence card is a picture made from the record with one sentence under it, and can be clicked to see it large. Florence says the shared sentence: "Here is your mission debrief. It shows what happened, and what you did."
   - **"What happened."** Two cards. The first is the picture of Rocket Kennel 3000 with the plain label "Popper's favourite" and the sentence "Popper made 6 ideas in 6 seconds." The second is the child's invention under its own name, with "Pickle rode it." or "Only Tin Pickle could ride it." from the Showdown's last ride.
   - **"The important trade-off."** Two cards with the word "but" between them. The first shows Juno and Ms Fizz with "Juno wanted it fast." and "Ms Fizz wanted it grand." The second shows Pickle with "Pickle needed it quiet and gentle." Under the two cards, one sentence made from the invention as it ended: "You could not have all three. You chose quiet and gentle." or "You chose fast." or "You chose grand."
   - **"What you did."** Two cards, each with a small picture from the child's own day. They are chosen from the record of what the child did, and never from the discoveries, in this order of preference: (a) the child changed a part after a failed test in the Crash Dome, or the invention ended with the umbrella: "You found a problem that was on nobody's brief: the rain."; (b) the child threw out an idea that carried a true stamp, by name and rule: "You threw out Rocket Kennel 3000 because it broke your rule: quiet."; (c) a ribbon the child tied stayed tied, by name: "You answered Juno with your brief."; (d) a plain fact from the record: "You named your invention the Sausage Lift." A card never claims something the record does not hold. For a level that was not played, the shared empty card and its sentence are used.
   - **The second page**, reached with "Turn the page", holds the longer notes on paper: the sentences made from the record ("Popper made 6 ideas in 6 seconds. You kept 7 parts from 4 of them and threw out 3 ideas. In the Crash Dome, the Sausage Lift failed 1 test, and you made 1 change. At the tower, Pickle rode it up to the loft.") and any third line of "What you did". The child can turn back.
   - **The way on** is on both pages: the button "Florence's three questions" at the right end of the band, which is the next press (moving on). When fewer than three questions fit this child's record, the button carries its second form (words needed, item 12 of `WORDS-NEEDED.md`).
4. **Florence's questions (`q1`, `q2`, `q3`).** They are asked with `question()` from `../../../debrief/`, on the shared one sheet, as the section "Florence's questions" below gives them. The sheet is dressed as a page of the fair's programme pegged to the lantern string (`cls`). After the last question Florence says the shared closing line, in the form that fits the number of questions asked (words needed, item 15).
5. **The fact card (`card`).** The level calls `factCard(DISCOVERIES, { finished: true, ... })` from the shared discovery module. If the card is unlocked it lifts from the glass, turns face up and fills the middle of the picture with its picture, its title and its words, and "Keep the card" is the next press. If the module answers `'closed'`, nothing is shown here and Florence says the module's one sentence about the card that is still face down, as a held sentence with "Next", before the photograph. There is no tube, no notch and no number, and Florence never says what the child did not find.
   - The card's words, which are 51 words long: "A scientist once tried to make a very strong glue. It came out weak: it stuck, but it peeled off again easily. That looked like a failure. Years later, someone used it to make paper bookmarks that stayed in place and came off cleanly. The failed glue became the sticky note." The picture, in the block style and 4 to 3, shows a small square note being peeled from a book. The card's title is needed (item 46 of `WORDS-NEEDED.md`). The card, its title and its picture go into `yard/discoveries.js`.
6. **The fair photograph (`photo`).** Everybody gathers in front of the stage: Nan Dot, Juno, Ms Fizz, Gus, Mr Bao with Mango on his shoulder, and Popper, with the invention's name board in the middle. Gus's camera stands on a tripod in the foreground with a yellow button on top, which is the next press. Florence's standing sentence: "Click the camera." The click gives a soft flash, and the picture becomes a photograph with a white border and the name of the invention under it in the child's colour, with the maker's mark. The photograph hangs on the door of the child's shed on the yard map.
7. **Good night (`end`).** Juno leans in and passes the child a sealed envelope, in a speech bubble that stays: "For later. Do not open it near Florence." Florence's standing sentence: "Good night, inventor. Popper made the ideas. You made the invention." One button at the right end, the next press. Inside the joined game it carries the words given by `?next` and takes the child to the world map screen, where Impossible Inventions now shows as finished (its words are needed, item 16). When the level is opened by itself it says "Go to the yard map".

## Florence's questions

The first plan's three questions were judged on 14 December 2026 against `docs/redesign/QUIZ-RETHINK-BRIEF.md`.

- **"Why did the rules on your brief help?" failed.** It asked about the process in the abstract. Of its answers, "They made Popper work faster" and "They made every idea a good one" are not things a child who played would choose, so there was no decision, and the two samples above it were not needed to answer.
- **"What did the tests in the Crash Dome show you?" failed.** It asked for a general statement, its two other answers were plainly untrue, and the photograph did not help the child choose. Its idea, that the rain was on nobody's mind, is kept.
- **"Which feedback should matter most?" failed.** It asked for a principle, and "the loudest person" and "most impressive" are answers no child picks. Its idea, going back to who the invention is for, is kept.

The three questions below replace them. Each is about something this child saw, can be answered from the evidence on its own sheet, and has three answers of the same form that the evidence speaks about. A question whose evidence is not in this child's record is left out, the sheet's small line counts the questions really asked (`of`), and a question is never invented. With `?record=none` no question is asked. Florence's words for each question are needed and are listed in `WORDS-NEEDED.md`; the notes below say what each must say. Every reply is at most 60 words and every hint at most 30.

### Question 1: which rule does Popper's idea break? (from Crazy Brief; three word buttons)

- **Why it is worth asking.** The child wrote rules, and Popper's idea still broke one, or broke one the child had not written. Judging a machine's idea against the rules, by looking at what it is made of, is the first half of the hour.
- **Asked when** `brief.samples` holds at least one sample made by row 5 of the table. The newest such sample is used.
- **The evidence, on the left.** That sample as a moving picture from `yard/parts.js`: the model on its small stairs with the toy Pickle, doing its one move again and again, with the name of each part beside it in small plain words, and Popper's ticket with the idea's name and claim. Beside it, the brief card as it was at that pull (`rules`). The three fact tags are not shown, because they would give the answer away.
- **The answers.** Three word buttons, always in this order, with the tickets' own words and small drawings: "It must be quiet.", "It must be gentle. No bumps." and "It must leave the stairs free."
- **The answer Florence is looking for** is every rule that `yard/judge.js` says the sample's parts break: for Rocket Kennel 3000 quiet and gentle (either is accepted), for the Boing-o-matic gentle, for the Magic Carpet stairs free, for the Sky Sausage quiet. So the answer is not always the first button.
- **Florence asks** (item 17): Popper made this idea from the child's brief; look at its parts; which of these rules would it break?
- **The hint before answering** (item 18) sends the child to look at each part in turn and to think what it would do to Pickle and to the stairs. **The hint after another answer** is one of three, by the rule clicked (items 19 to 21): it says that this idea keeps that rule, names the part that shows it (from `judge.js`), and sends the child to another part.
- **Florence's reply** (items 22 to 25) names the part that breaks the rule and what it does (from `judge.js`), and then ends in one of three ways from the record: the rule was on the child's brief at that pull, so Popper read the rule and still did not keep it, and the child judged the ideas in the tent; the rule was not on the brief then and is on it now, so Popper could not know, and the child added the rule later; or the rule was never on the brief, so Popper could not know. When the sample breaks two rules, a fourth form names both.
- **After the answer** the three fact tags drop under the model one after another, the broken one last, and on the stage Popper rings its bell once.

### Question 2: where was the rain written down? (from Crash Test; three word buttons)

- **Why it is worth asking.** A test showed something that was on nobody's brief and in nobody's mind. The child works that out by reading what was written before the test, which is the fact card's idea turned into something to check.
- **Asked when** `crash.firstRain` is in the record. If the rain test was never run, the question is left out.
- **The evidence, on the left.** Three papers side by side: the child's brief card as it is now; the chalkboard's boxed line from the workshop, "Not tested yet: bumps, noise and wriggling. Chalk cannot tell us those."; and the photograph of the child's own first rain test, made from `crash.firstRain` with the seat failing in its own way, with the caption "He got soaked."
- **The answers** (items 27 to 29), three word buttons of the same form, in this order: on the brief card; on the chalkboard's list of things not tested yet; nowhere, because the rain test was the first to show it. The chalkboard is the tempting one, because it is a list of things nobody had tried; reading it shows that rain is not on it.
- **The answer Florence is looking for** is the third.
- **Florence asks** (item 26): the rain soaked Tin Pickle in the Crash Dome; before that test, where was rain written down?
- **The hint before answering** (item 30) sends the child to read the card and the chalk line and to look for rain. **The hints after another answer** (items 31 and 32): after the brief card, read each rule on the card and ask whether one is about rain; after the chalkboard, read the three things the chalk listed.
- **Florence's reply** (items 33 and 34) says that nobody had thought of rain, not Nan Dot, not Popper and not the brief, and that the child's test showed it. It ends from the record: the invention ended with the umbrella, so the rain now runs off; or it ended without the umbrella, and the child can still go back.
- **After the answer** rain falls across the photograph for two seconds, the brief card and the chalk line each get a teal underline, and on the stage Gus rings his small bell.

### Question 3: whose change breaks no rule? (from the Showdown; three picture answers)

- **Why it is worth asking.** Three people wanted three things. The child checks each request against the brief and finds the one that fits what the invention is for. This is the Showdown's lesson as a decision, with the crosses of "Check it against my brief" hidden.
- **Asked when** `showdown.rounds` holds a round in which all three people name a change and, by `yard/judge.js`, exactly one of the three changes breaks no rule on the brief of that round. The newest such round is used. Otherwise the question is left out. In every round that fits, the change that breaks no rule is Nan Dot's, because her requests are about what Pickle needs; the builder's check script says how many of the ready-made records give this question.
- **The evidence, on the left.** The brief card of that round, with its line "For: Pickle the dog" and its rules, and under it the invention as it was in that round.
- **The answers.** Three picture answers as rows, in the order Juno, Ms Fizz, Nan Dot: on the left the person's face and the part they ask for, doing its one trick (the rockets puff, the horn honks with rings of sound, the low step stands still), and on the right the person's own request in the words of the Showdown's brief.
- **Florence asks** (item 35): three people asked for a change; which change could be made without breaking a rule on the brief?
- **The hint before answering** (item 36) says to take one change at a time and to ask whether it would be loud, bumpy or on the stairs. **The hint after another answer** is the Showdown's own check sentence for that change, made by the same code, for example "The horn would break 1 of your rules: quiet."
- **Florence's reply** (items 37 to 39) says that the brief says who the invention is for, and that this told the child whose request to follow. It ends from the record: the child kept that change; the child tried it and took it off; or the child did not try it.
- **After the answer** the small crosses of the check appear beside the rules that the other two changes would break, and on the stage Pickle wags and Nan Dot nods.

### What holds for all three

- Before the first question the sheet's lead-in is Eco Town's sentence, which may be used as it stands when three questions are asked: "I have three questions about today. There is no score. If you are not sure, press “Give me a hint”." When two or one are asked, its other forms are used (items 13 and 14).
- "Skip the questions" and "Give me a hint" are on the left of Florence's band and "Next question" or "Go on" on the right. There is no "Try again". After two other answers Florence shows the answer she meant and the evidence moves as above.
- Nothing is counted or shown as a result. The answer clicked first, or `'skipped'`, is written to `closing.quiz`. Nothing reads it.
- The level has `quiz.js` (the questions and their evidence), `debrief-record.js` (the ready-made records: `sample`, `poor`, and one for each case of each reply) and `quiz-check.mjs`. `quiz-check.mjs --one-sheet` pictures every state of every question (asked, hint, another answer, two other answers, the answer Florence meant) at 1280 by 720, and question 1 again at 1366 by 768, and confirms with `yard/judge.js` that the answer marked as the one Florence is looking for is the one the rules give.

## Review and recovery

- Every evidence card on the board can be opened large and closed again, the board's two pages can be turned both ways, and both pages offer the way on.
- A question can be answered again after a hint, and any question can be skipped. Nothing here can go badly.
- If the invention was not ready for Pickle, Florence says that the child can go back, and after the closing the yard map still opens every level. Playing a level again and then the closing again shows the newest result on the board and in the questions.
- If the fact card is still face down, the "My discoveries" book on the yard map shows where to look again, without the answers.

## What each choice changes

- The bedtime ride, the board and the evidence of the questions are all made from the record, so no two children see the same closing.
- On the yard map after the closing: the lanterns are lit, the loft window is lit, and the rosette is on the shed door beside the fair photograph. The fact card, once unlocked, lives in the "My discoveries" book.

## Discoveries

None are made here, and no answer to a question is ever a discovery. This level calls `factCard()` and nothing else from the discovery module besides `glass()`. The "My discoveries" book does not list this level.

## The record

Field `closing`: `{ quiz: [ for each question asked, the answer clicked first or 'skipped' ], photograph }`. Whether the fact card has been shown is kept by the discovery module, not here. The level reads every other field. If a field is missing, the level uses that level's ready-made value, so that it plays by itself.

## Sounds

Crickets, quiet talk and a far tune from the festival; the soft tick of the winch in the night and Pickle's one small bark at the top; paper unrolling; a gentle chime for a fitting answer and a soft two-note "hm" for a hint, never a buzzer; a small fanfare on a toy trumpet for the fact card, played softly and passed to the discovery module as its `card` sound; the click and the soft "pff" of the camera's flash; the kit's short tune at the end.

## The four counts expected

Presses that only move on: 4 ("Florence's three questions", "Keep the card" when the card is shown, the camera, and the last button); "Next question" and "Go on" belong to the questions and are not counted. Presses on held sentences: 1, or 2 when only Tin Pickle could ride, or one more when the card is still face down. Decisions: up to 3, the answers. Longest wait: 6 seconds, the bedtime ride. First press: within 5 seconds.

## The sample path for `play.mjs`

With the ready-made record and `?disc=all`: send Pickle up to bed; press "Next"; open one evidence card large and close it; turn the page and turn back; press "Florence's three questions"; on question 1 press "Give me a hint", then the second answer, then the first; on question 2 press the first answer and then the second, so that Florence shows the answer she meant; skip from question 3; keep the fact card; take the photograph; press the last button. With `--again`: a record in which only Tin Pickle could ride, the rain test was never run and no round of the Showdown fits, with `?disc=none`, to see Gus carry Pickle up, one question only, no card, and Florence's one sentence about the card that is face down.

The play script is written with the level and kept up with it, as section 6 of the rules says, and the joined game's `game/play.mjs` presses these same buttons.

## Names for `?at=`

`open`, `bed`, `debrief`, `debrief.2`, `q1`, `q2`, `q3`, `card`, `photo`, `end`, together with `?record=sample`, `?record=poor` and `?record=none`, and the discovery module's `?disc=none`, `?disc=75` and `?disc=all`. Every step can be opened alone.

## Finished when

- The night is blue and every face, the brick of the tower and the bunting can be read; nothing important is black.
- Every sentence on the board and its second page is made from the record and is true for the ready-made record, for a record with the worst outcomes, and for a record with fields missing. No card and no sentence reads the discoveries.
- Each question passes `quiz-check.mjs --one-sheet` in every state: the question is the first thing on the sheet, the evidence is on the left at its natural size, the answers are on the right, Florence's reply stands beside them, nothing is cut off or scrolls, Florence's band keeps its height and holds no words, and there is no "Try again".
- Each question is left out when its evidence is not in the record, the sheet then counts the questions really asked, and the lead-in and the closing line take the form that fits.
- The evidence of each question shows nothing that gives the answer away before the child has answered: no fact tags in question 1 and no crosses in question 3.
- The fact card appears when the discovery module says it is unlocked and not otherwise, its words are between 40 and 60 words long, and nothing on the screen shows a number, a meter or the word "points".
- The board, the sheet and the card never cover the face of a person who is speaking, and every word on them is at least 14 pixels.
- At every step exactly one thing has the turning outline, or none while the child is choosing an answer. Nothing glows. Nothing on the screen is button yellow except things that can be clicked; the lanterns' light is warm white.
- The last button, inside the joined game, takes the child to the world map screen, and Impossible Inventions shows there as finished.

## The three things most likely to go wrong

1. The night is too dark, or the lanterns are drawn in button yellow. Light the scene blue from above and warm white from the lanterns, and keep yellow for the rings and plates.
2. The debrief reads like a report. Keep each card to one sentence under a large picture from the child's own day, put the longer notes on the second page, and never show a line that the record cannot back.
3. The questions feel like a test, or the moving model of question 1 is too small to read on the sheet. The people on the stage react warmly to the answer Florence was looking for, a hint is kind, the skip button is always there, nothing is counted, and the model's one move and the names of its parts must be plain in an evidence panel 400 pixels wide.
