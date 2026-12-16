# Level 6, the closing: Lanterns on the Hill

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first, and the `README.md` of `docs/redesign/concepts/debrief/` and of `docs/redesign/concepts/discovery/`. This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`. The words in quotation marks below are the plan's working words for the child's screen and are used exactly as written until the Sonnet 5.5 writer's words replace them; a place marked with a number such as (W16) takes its sentence from `../../WORDS-NEEDED.md` once it is written. Nothing on the screen says "trial" or "placeholder". About 5 minutes. Port 8917.

## What this level is for

It ends the day warmly, among the people the child helped. It holds the four closing parts that the owner's document of 7 December 2026 asks for: the Mission Debrief, which here is the station's Day Book; Florence's questions, which never block and are built from what the child did; the fact card, if enough has been discovered; and the teacher's question for the class. It then points, in one small moment, to the next game.

Nothing in this level is urgent, and that is how it differs from every other.

## Place, camera, time and light

- **The station yard at 18:00.** The snow has stopped. The sky is deep blue and full of stars, with a moon that makes the snow glow; the picture is blue and easy to read, never black. A brazier burns in the middle of the yard. The station's windows are warm, and the beacon turns slowly above in the crew's colour. Down the hill, a line of lanterns is climbing the road.
- **The camera** stands in the yard at the height of a child, close to the brazier, looking across it at the station's open door. It moves only in the glides named below.
- **Round the brazier**, all at least 280 pixels tall with the fire on their faces: Captain Ife and Sam on the left, Bo, Juno, Nurse Lin and Kofi on the right. Tally stands by the door with a small lantern hung on its dial. Scout sits on a post. Trundle is by the wall. Maple lies in front of the fire.
- **The Day Book** lies on an upturned crate in the lower middle of the picture, large, closed, with the crew's emblem on its cover, on a yellow plate.
- **Florence's discovery glass** stands in her band, as in every level (`glass(DISCOVERIES, { slip: 'top' })`). It is hidden on the question screens (`{ show: false }`) and brought back after them. Nothing else in the yard shows discoveries.
- **The clock** is the tower's digital clock, seen above the station roof.

## Step by step

1. **The lanterns arrive.** The level opens live. In 6 seconds the line of lanterns comes into the yard, and the people the child helped take their places behind the crew, each with a lantern: Mr Ade with his small machine on a sledge pulled by Mrs Kaur; Dot and Albert from Brook House in blankets; Grandma Bea with Tobi and Lila; Pop Harris and Eli with a hen under Pop's arm; Mo, Farmer Wyn, Mrs Bell, Mrs Pell, Jas, Ravi and Pia; and, last and a little apart, Mr Finch with a flask. Each one waves when the pointer is over them; they are toys and have no yellow. Captain Ife, in her bubble, held until the child presses "Next": "They wanted to come up and see who was in charge today." Florence: "Everyone you helped today is here. The station's Day Book is on the crate. Click it to open it." The Day Book is the next press. The first action is possible within 6 seconds.
2. **The Mission Debrief.** The book opens as one sheet, built with `board()` from the shared debrief code and dressed as the open Day Book (`frame`), with the faces round the fire still in view above it and a margin of at least 24 pixels round it. Its title is "Mission Debrief". It has the three headings in the shared order, as plain ink words, each with its evidence cards. Every card is a picture made from the record with one sentence under it, carries the yellow rim and tab, and shows large when clicked while the person it concerns steps forward and waves.
   - **"What happened".** Card 1 is the morning: the picture of Mr Ade's window and Brook House's lounge at the times the crew reached them, from `triage.last`, with one line, for example: "8:20. The crew reached Mr Ade first." Card 2 is the evening: the valley at night with its windows, from `command.last`, with one line, for example: "17:00. Twelve plans from Tally: 12 went as they should."
   - **"The important trade-off".** Two cards with the word "but" between them, both made from `board`. Card 1 is the Snow Table at 1:00 with its time flags, and its sentence says how many places were helped in the first hour (W14). Card 2 is the waiting shelf at 1:00, and its sentence says who waited and why that was the child's choice, or what was done for them (W15). The note across the column is Florence's: "Nobody could have helped everyone at once. Choosing who waits is part of being in charge."
   - **"What you did".** Card 1 shows the pictures of the three answers with the child's slips stacked under each, from the `daybook`, with one line, for example: "You let 9 of the machines' plans go ahead, looked first at 4, and changed 5." Card 2 shows a snapped link, from `override`, with one line, for example: "When you changed a plan, you named the link that was broken 2 times."
   - A level that was not played gives the shared empty card with a dashed edge and the shared sentence that the level was not played this time, and no card claims anything the record does not hold.
   - Florence, in her band, says the shared sentence that introduces the debrief. Two buttons stand in the band: at the left, the small still yellow button that turns to the page of notes (W85); at the right end, the next press, "Florence has three questions" (moving on).
3. **The page of notes.** The button (W85) shows the Day Book's second page, which holds the longer notes and can be left out by a child who goes straight on.
   - On the left are the day's lines by the clock, one for each of the five parts, each made from that level's last result, for example: "8:20. The crew reached Mr Ade first." "10:35. The sled team found Grandma Bea's family at Heron Hut." "12:00. Four places were helped, and the farm waited." "14:50. Scout carried the medicine box over the river." "17:00. Twelve plans from Tally: 12 went as they should." Where a level's first result differs from its last, a smaller line under it says so, for example: "The first time, the crew reached Mr Ade sixth." Under them, one sentence made from Crisis Command: "In the evening you looked first 2 times. Each look took a quarter of an hour, and one of them saved the crew a trip to a snowman." or, when it is so, "In the evening you did not look first at anything. The crew made 2 trips that were not needed."
   - On the right are three plain columns under the pictures of the three answers, "Go ahead", "Look first" and "Change it", with one small slip for every answer of that kind the child gave to a machine today, taken from the `daybook`, and the line: "You asked Sam to ring back 3 callers." Captain Ife signs the page with a flourish. Beside her signature is an empty ring with the words "The commander's mark", and the crew's emblem as a wooden stamp on a yellow plate beside the book. The child clicks the stamp and then the ring, or drags it; the emblem is stamped in the crew's colour with the kit's note. This is a decision, and it is not needed to go on. Florence: "Tally and Scout did a great deal today. Every decision in this book is yours."
   - The band holds the button that turns back to the first page (W86) at the left, and the same way on at the right end, "Florence has three questions", which is the next press.
4. **Florence's questions.** The book closes and the glass is hidden. The questions are asked with `question()` from the shared debrief code, on the shared one sheet, which this level dresses as a loose page of the Day Book (`cls`) and does not place. The section "Florence's three questions" below gives each one. Before the first, the sheet carries the lead-in that Eco Town already uses: "I have three questions about today. There is no score. If you are not sure, press “Give me a hint”." A question whose level is missing from the record is left out, and `of` is the number really asked. Each first answer is a decision and is kept in `closing.quiz`. There is no "Try again". The reward for the answer Florence was looking for is the ding, a patter of mittens from the people behind, and the person the question is about lifting their lantern. After the last question, or after "Skip the questions", the glass comes back.
5. **The fact card.** The level calls `factCard(DISCOVERIES, { finished: true, button })`. If the card is unlocked and has not been shown, it lifts from the glass, turns face up in the middle of the picture, and the module's "Keep the card" is the next press. If it gives back `'closed'`, nothing is shown now, and Florence says the module's one sentence about the card that is still face down at the good night (step 8), once. If it gives back `'none'`, the level simply goes on. Florence names no level and no number, and nothing else is held back.
   - **The card's subject.** A fact card must not repeat one of Florence's questions, and question 2 is about who comes first. The card is therefore about heat cameras, as question 6 of `QUESTIONS-FOR-OWNER.md` recommended, and not about triage. Its title (W80) and its text of 40 to 60 words (W81) are written by the writer, who also confirms the fact. The text must say that a rescue drone's heat camera sees warmth and not light, so it can find a warm person in complete darkness; that warm animals, engines and compost glow in it as well; and that crews therefore always check what the camera has found.
   - **The card's picture**, 4 to 3, in the block style: Juno at night holding her tablet, whose heat picture shows two bright shapes on deep blue, and beyond her, in the lamp of Scout, the two things themselves: a person waving and a deer.
6. **The teacher's question.** The camera glides back in two seconds to take in the whole yard. A banner unrolls across the station's front with large words, at least 34 pixels: "Who should be responsible for an important decision when an AI recommendation is involved?" Florence: "This question is for your whole class. Talk about it with your teacher." Under the banner, at least 18 pixels: "Think of Tally. Who was in charge today, and why?" The banner is cloth in the scene and has no yellow. It stays until the child presses the button at the right end, "Say good night" (moving on), which is the next press.
7. **Three jobs.** Three small wooden signs stand in the snow in front of three people, each with a plain sentence: before Sam, "An emergency call handler answers the telephone when someone needs help, and finds out what is really happening."; before Juno, "A search and rescue volunteer goes out in all weathers to find people and bring them home."; before Nurse Lin, "A community nurse visits people in their homes and makes sure they are well." Each sign nods when the pointer is over it. They are toys: not buttons, not yellow, and with no outline.
8. **Good night.** Everyone lifts their lantern. Mr Finch, last, lifts his flask an inch. Then Maple stands, ears up, and looks north-east. Far away, beyond the roofs of the towns, one small white light climbs slowly up a tall thin tower and stops at the top. Captain Ife, held until "Next": "That is the rocket stand. They are testing something up there tomorrow. They will want someone who knows when to look first." Florence: "Good night, Commander. The valley is warm tonight." If `factCard()` gave back `'closed'`, Florence then says the module's sentence about the face-down card, held until "Next". The tower clock turns to 18:05. The button at the right end is the next press. In the joined game it takes the child to the world map (W2, or the words given by `?next`); opened alone, it says "Play again".

## Florence's three questions

These replace the three questions first planned, which failed the standard of `docs/redesign/QUIZ-RETHINK-BRIEF.md`: each asked about an idea in the abstract, showed no evidence, and set one sensible answer beside two that no child would choose. Each new question is about something this child saw, shows its evidence on the sheet, and has three answers of the same form. The writer writes every sentence; what each must say is given here and numbered in `WORDS-NEEDED.md`. A reply is at most 60 words and a hint at most 30.

### Question 1: what did "Very sure" turn out to mean? (Search Drone; three word buttons)

- **What it is about.** Scout was "Very sure" at two marks. At one it was not right (three scarecrows) and at the other it was right (two sledgers). The tempting lessons are that "very sure" means right, and, for a child who saw only the scarecrows, that "very sure" means wrong. The evidence rules out both.
- **Asked when** the record has `search`. Otherwise it is left out.
- **Evidence on the left.** Two cards side by side. Each has Scout's sign as it stood in the wood, on pale blue paper with a dotted edge: "3 people. Very sure." for the allotments and "2 people. Very sure." for Sledging Hill, each with three lamps lit. Under each sign is the photograph of what was there, with its white border: the child's own low camera photograph where `search.photographs` holds that mark, or the photograph the sled team's trip brought back where `search.trips` holds it. Where the child neither looked nor sent the team, the valley's own picture of the place is shown on plain paper, without the white border, with one line saying that the child did not look there and this is what was there (W26). No tick or cross is on either card.
- **Florence asks** what the two photographs show about Scout's "Very sure" (W16).
- **The three answers**, in this order, each a sentence of the same form about the two marks: that "Very sure" was right at both marks (W17); that it was right at one mark and not right at the other (W18), which is the answer Florence is looking for (`right: 1`); and that it was not right at either mark (W19).
- **"Give me a hint"** (`clue`, W20) must tell the child to look at each photograph and ask whether there are people in it.
- **After another answer** (`hint`): after the first answer, the hint points at the allotments' photograph and asks who is wearing the coats (W21); after the third, it points at the hill's photograph and the two people waving (W22).
- **Florence's reply** must say that Scout marked both places and was very sure both times, that it was right on the hill and not right at the allotments, and that "very sure" says how sure a machine is and not whether it is right. It then ends from the record, in one of three forms: the child looked low at the allotments before sending anyone, so the team was saved a trip (W23); the sled team went to the allotments unseen and the trip took 20 minutes (W24); or the child went straight to other marks and never needed the allotments (W25).
- **The evidence moves:** the three lamps on each sign blink once in turn, the scarecrow's hat tips, and the two sledgers wave. The reward is Jas and Ravi lifting their lanterns.

### Question 2: which report came from the place that could wait least? (Triage Desk; three picture answers in rows)

- **What it is about.** Three places, three reports. One report was the loudest, one came from the place with the most people, and one was two words long. The need cards show that the quiet one could wait least. Both other answers are tempting, and the need cards rule each out by a different window.
- **Asked when** the record has `triage`. Otherwise it is left out.
- **Evidence on the left.** The three need cards as they stand once everything is known, each with its place's picture and name and its three windows in words: Mr Finch's drive (1 person; not getting worse; can wait: yes), the school bus at the Ford (9 people; not getting worse; can wait: yes) and 3 Pine Row (1 person; getting worse; can wait: not for long). A window that the child learned by ringing back (`triage.rungBack`) carries small words saying that Sam rang back (W87), and a window the child learned only after the crew left carries the small words "Now we know", which are already in the plan. The cards are in the order the reports came in.
- **Florence asks** which of the three reports came from the place that could wait least (W27).
- **The three answers** are rows, each with the report on its own kind of paper on the left and words on the right that name who or what sent it: Mr Finch's cream note with his portrait and his words "URGENT! URGENT! My car is completely stuck in my drive!" (the words on the right, W28); Mo's cream note with his portrait and "School bus stuck in a drift at the Ford. Eight children and me." (W29); and the sensor's pale blue slip, "Power cut. 3 Pine Row." (W30), which is the answer Florence is looking for (`right: 2`).
- **"Give me a hint"** (`clue`, W31) must tell the child to find, on the need cards, the place that is getting worse.
- **After another answer** (`hint`): after Mr Finch's note, the hint points at his card's last window (W32); after the bus's note, it points at the bus's card and says that many people can still be safe to wait (W33).
- **Florence's reply** must say that the lamp said only two words and nobody had told the station who lived there, that Tally put the loudest report first, and that a crew goes first to those who cannot wait safely. It then ends from the record, in one of three forms: the child's first order already had 3 Pine Row on the "Now" rail (`triage.first`), and the crew fitted the battery at the time in the record (W34); the first time a neighbour got there first, and the child then tried the morning again and reached Mr Ade in good time (`first` and `last` differ) (W35); or a neighbour got there first, with the time, said as a plain fact and with no blame (W36).
- **The evidence moves:** on the card of 3 Pine Row the windows "Is it getting worse?" and "Can they wait safely?" are underlined one after the other, and the sensor's slip gives its one dull blink. The reward is Mr Ade lifting his lantern.

### Question 3: Tally was very sure twice. What told the two apart? (Override Room; three word buttons)

- **What it is about.** At the bridge Tally was very sure and its plan was not sound; at Mill Lane Tally was very sure and its plan was sound. A person disagreed with Tally both times. So neither the lamps nor the disagreement told the two apart: the reports under each plan did. This is the question that stops a child leaving with "always change it" or "people beat machines".
- **Asked when** the record has `override`. Otherwise it is left out.
- **Evidence on the left.** Two columns, headed by the plain names "Bridge Road" and "Mill Lane". Each column holds, from the top: Tally's slip in one line with its three lamps; the one link that mattered with its source (for the bridge, Snow Post 4's four readings of 2 centimetres beside Snow Post 3's rising ones; for the lane, Bo's plough log with the time the tree was cleared, from `triage.last` or 9:40); the person's note with its time (Mrs Pell at 14:25; Mr Finch at 14:40, with his answer that he saw the tree at about 8 o'clock); and a photograph with a white border of what was really there (the drift as high as the fence; the open lane with its pile of logs), each with one line saying what it shows (W48 and W49). The stamp-shaped picture of the answer the child first gave to each decision (`override.first`) stands at the foot of its column. No tick or cross shows until the child has answered.
- **Florence asks** what told the sound plan from the one that was not sound, when Tally was very sure both times (W37).
- **The three answers**, in this order, each naming one thing that might have told them apart: how many lamps Tally had lit (W38); what the reports under each plan were worth, one stuck and one newer than the person's news (W39), which is the answer Florence is looking for (`right: 1`); and whether a person disagreed with Tally (W40).
- **"Give me a hint"** (`clue`, W41) must tell the child to look for something that is different in the two columns, because whatever is the same in both cannot tell them apart.
- **After another answer** (`hint`): after the lamps, the hint points at the two slips and asks the child to count the lamps on each (W42); after the disagreement, it points at Mrs Pell's note and Mr Finch's note and says that a person spoke up both times (W43).
- **Florence's reply** must say that Snow Post 4 was stuck and Tally believed it, that Bo had cleared the tree after Mr Finch saw it, and that the reports under a plan are what a commander looks at. It then ends from the record of the child's first two answers, in one of four forms: changed at the bridge and let go ahead at Mill Lane (W44); let go ahead at both (W45); changed at both (W46); let go ahead at the bridge and changed at Mill Lane (W47). Each form states what happened as plain facts from the record, with its times, and none blames the child.
- **The evidence moves:** Post 4's four equal readings pulse together, then the time on Bo's log and the time in Mr Finch's answer are underlined one after the other, and the marks for the child's two first answers appear. The reward is Mrs Pell and Bo lifting their lanterns.

### How the three sit together

Question 1 is about what a machine's sureness does not tell, question 2 about who comes first, and question 3 about what a commander looks at before changing or keeping a machine's plan. One has picture answers and two have word answers. The answer Florence is looking for is second, third and second. Florence's replies carry who did what, so no question asks "who was in charge".

## What each choice changes

- Every picture, sentence, column and question in steps 2 to 4 is made from the record, so each child's closing shows their own day. Opened alone for checking, the level takes `?record=sample` (the ready-made values of the other briefs), `?record=poor` (a day in which the child changed nothing and tried nothing twice) and `?record=none` (empty cards and no questions).
- On the valley map, after the closing, it is night: lanterns stand in the yard, the beacon turns in the crew's colour, every window is warm, and the far white light stands on the rocket tower. The Day Book on its stand opens to the Mission Debrief and its page of notes. The fact card, once it has been shown, lives in the "My discoveries" book.

## The record

Field `closing`: `{ stamped: true | false, quiz: [ for each question asked, its number and the answer clicked first, or 'skipped' ], done: true }`. Nothing in this game reads `quiz`; it is kept on the device only and no name is asked. Whether the fact card has been shown is kept by the discovery module, not here.

## Sounds

The brazier, footsteps in snow, a tune hummed far off without words, the soft clink of lanterns; a page turn; the stamp's thump with the kit's note; the kit's ding and a patter of mittens for the answer Florence was looking for; the kit's soft note for another; the discovery module's own tune when the card turns over; Maple's one woof; the tune at the very end.

## The four counts expected

Presses that only move on: 5 ("Florence has three questions", "Next question" twice or "Go on", "Keep the card", "Say good night" and the last button, with the questions' own buttons counted as one). Presses on held sentences are counted apart. Decisions: at least 5 on the sample path (one card opened, the stamp and three answers). Longest wait: 6 seconds. First action: within 6 seconds.

## The sample path for `play.mjs`

With `?record=sample` and `?disc=75`: open the Day Book; open one card large and close it; press the button to the page of notes (W85), stamp the commander's mark, and press the button that turns back (W86); go to the questions. Question 1: press "Give me a hint", choose the first answer, read the hint, then choose the second. Question 2: choose the third row. Question 3: choose the first answer and then the third, so that Florence shows the answer she meant. Keep the fact card; read the banner; say good night; press the last button. Run again with `?disc=none` to show no card and Florence's one sentence at the good night; with "Skip the questions" on question 1; with `?record=poor`; and with a record that has no `triage`, to show two questions and "Question 1 of 2".

## Instruction pages and held sentences

This level has no instruction run, because nothing in it needs teaching.

- **Held with "Next":** Captain Ife's sentence in step 1; Captain Ife's sentence about the rocket stand and Florence's sentence about the face-down card in step 8.
- **Stays until the child's next action:** Florence's sentences in steps 1, 2, 3 and 6. On the question sheet nothing is in the band but buttons, and nothing changes until the child presses.

## The next press and the address of each step

| Address | What it shows | The one next press |
|---|---|---|
| `arrive` | the lanterns in the yard, Captain Ife's held sentence | "Next" |
| `book` | the Day Book closed on the crate | the Day Book |
| `debrief` | the Mission Debrief sheet | "Florence has three questions" |
| `debrief-card` | one evidence card shown large | none |
| `notes` | the page of notes | "Florence has three questions" |
| `stamp` | the commander's mark stamped | "Florence has three questions" |
| `q1`, `q2`, `q3` | each question as asked | none; the answers are equal choices |
| `q1-hint`, `q2-hint`, `q3-hint` | each with the hint showing | none |
| `q1-other`, `q2-other`, `q3-other` | each after another answer | none ("Go on" is quiet) |
| `q1-yes`, `q2-yes`, `q3-yes` | each after the answer Florence was looking for | "Next question", or "Go on" after the last |
| `card` | the fact card face up | "Keep the card" |
| `question` | the banner | "Say good night" |
| `jobs` | the three signs | none |
| `end` | the good night | the last button |
| `end-closed` | the good night with Florence's sentence about the face-down card | "Next" |

## Review and recovery

- Every evidence card can be opened as often as the child likes, the two pages of the book can be turned back and forth, and the stamp can be lifted and stamped again.
- A question never blocks: after another answer the other answers stay pressable, "Give me a hint" can be pressed at any time, after two other answers Florence shows the answer she meant, and "Skip the questions" always goes on. Nothing tells the child off and nothing is counted.
- After the closing, the Day Book on the valley map opens the same sheet again, made from the newest record, so a child who plays a level again sees the debrief change.

## The play script

`play.mjs` is written with this level and changed in the same piece of work whenever a step, a page or a button changes, together with the joined game's `game/play.mjs` and `game/quiz-check.mjs`. It checks that every sentence in the debrief agrees with the record it was made from, that the three columns on the page of notes hold exactly the answers in the `daybook`, and that no picture shows a tick, a cross or a count of right answers on a question sheet before the child has answered.

## Finished when

- The yard is a picture to be proud of: blue snow, firelight on faces, lanterns, stars, and nobody hidden behind the book, a card or a banner.
- Every sentence in the Day Book is made from the record, reads as a complete sentence for every outcome a child can have, and agrees with the pictures beside it. Check it with the record of each "result that must come out" in the other briefs.
- The three columns on the page of notes hold exactly the answers in the `daybook`, and the sentence under them has the same three numbers.
- Each question shows the evidence and the reply that fit the record, is left out when its level is missing, and never blocks the child. `game/quiz-check.mjs --one-sheet` passes for every state of every question at 1280 by 720, and for question 1 at 1366 by 768.
- On every question sheet the question is at the top, the evidence is on the left at a size at which its smallest word is at least 14 pixels, the answers are on the right, Florence's reply is beside them, and the band holds only buttons, with "Skip the questions" and "Give me a hint" on the left and the way on at the right. There is no "Try again".
- The fact card has between 40 and 60 words and turns face up only when three quarters of the glass's rim is filled; with less, nothing is shown but Florence's one sentence, once. No picture shows a number of discoveries or the word "points".
- The Mission Debrief has the three headings in the shared order, its page of notes is reached with its own button (W85), and both pages offer the way on.
- The headings, the banner, the job signs and "Question 1 of 3" have no yellow, pill, box or outline. At most one thing has the turning outline in every picture.
- No button appears where the child has just pressed another.

## The three things most likely to go wrong

1. The closing becomes a long read. Keep the debrief sheet to cards with one line each, leave the longer notes on their own page, let the people step forward as their picture is clicked, and keep Florence's words short.
2. A sentence made from the record reads oddly for an unusual day, for example a child who changed nothing. Write out and check the sentence for none, one and many in every place a count appears.
3. A crowd of twenty people hides the action or looks like a wall. Stand the crew in front and large, the visitors behind and a little smaller in two loose rows, and keep the middle of the picture, over the crate, clear.
