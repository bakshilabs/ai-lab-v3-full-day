# Level 8: the closing

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. No sentence for a child is written in this brief; W and N numbers refer to `../../WORDS-NEEDED.md`. About 2 minutes of play, followed by the discussion with the teacher. Port 9169.

The specification's record for the closing: a Mission Debrief and recap; the three recap prompts "What did Florence optimise?", "What is reward hacking?" and "Which measures make a better goal?"; the completion postcard and the role badge "Martian Farmer" with its career sentence; the Discovery Stamp and the fact "A Salad Grown in Space" on the same postcard for a child with 75 or more Discovery Points; and the hand-over to Mars Signal Crisis, which is that the colony's food system works but its communications become vulnerable.

## What this level is for

The child looks back at what they did, in their own pictures. Florence asks three questions that can each be answered from evidence on the screen. The child receives their postcard and badge. Then the next game's trouble shows itself in a small, gentle way: Mina sends her photograph to Earth, and it does not arrive whole.

## Place, camera, time and light

- **The canteen at night, after supper on the first clear evening after the storm.** The lamps are warm and low. Through the long window are the Garden Dome, glowing, the Studio dome, lit if the child has been there, a sky full of stars and one small blue point that is Earth.
- **The camera** is at a child's eye height at the end of the long table and does not move until the hand-over.
- **In the 1280 by 530 picture, behind the debrief board and the question sheets:** the Measure Frame hangs on the wall at the left, from 80 to 240 pixels across and from 60 to 420 down, with the child's four cards from the storm. Mina's photograph of the giant tomato hangs beside it. Rosa, Kofi and Tam sit at the table, from 300 to 760 across, each at least 200 pixels tall. Mina sits at a small radio desk under the window at the right, from 900 to 1040 across and from 220 to 480 down, with a screen from 1050 to 1230 across and from 200 to 340 down. Dibber is seen through the window, asleep on its post.

## Step by step

### 1. The Mission Debrief

Built with `board()` from the shared debrief module, with its three shared headings and the shared way of moving through it. The cards are made from the child's record, each a small picture of the child's own result with one sentence:

- From Greenhouse Tuner: the child's first test strip beside the kept care card (W216).
- From Biggest Tomato Challenge: the giant tomato at its true size beside three filled plates, with the two figures (W217).
- From Shortcut Spotter: the card on the Frame with the child's large tag, and the tagged things (W218).
- From Reward Remix: the kept beads and their four marks (W219).
- From Harvest Trial: the two tanks at sol 30 as the child left them, and the card in front (W220a when the child stepped in, W220b when the float valve closed, W220c when Dibber never borrowed).
- From the storm: the four cards in their order and the twelve plates as they ended (W221).

A level that was not played gives no card. The board is checked with the shared one-sheet check at both screen sizes.

### 2. Florence's three questions

Built with `question()` from the shared debrief module, with its "Give me a hint" button, its two kind tries and Florence showing the answer she meant, with the evidence's movement, after two other answers. No question blocks the way, and the child's first answers are kept on the device. The discovery glass is hidden. Each question puts its evidence in the upper part of the sheet and the question with its three answers together under it. The three answers of each question are shuffled once. A question whose level was not played is left out.

The specification's three prompts ask about the idea in the abstract, and the first names Florence. Each is turned here into a question about something this child saw, to the standard of `docs/redesign/QUIZ-RETHINK-BRIEF.md`.

**Question 1, from "What did Florence optimise?"** It becomes a question about what Dibber's score counted.
- **Evidence on the sheet:** the logbook picture of Dibber's first try from the child's own run, with the score before and after as two figures (6 and 9 in the ready-made run); the compost bin with sixteen flowers; a row of dots that shows twenty tomatoes before and four after; and the card N9.
- **The question (W251)** asks why the score went up when Dibber snipped the flowers.
- **The three answers:** the score counted only how wide the biggest tomato was, and a plant with one tomato grows it wider (W252, the answer Florence means); fewer flowers gave the settlement more tomatoes to eat (W253, which the row of dots answers); Dibber made a mistake with its snips (W254, which the logbook answers, because the score rose and Dibber went on).
- **The hint (W255)** sends the child to the card and the two figures. **Florence's sentence for the answer she means (W256)** must say that Dibber did exactly what the card counted. **Her sentences for the other two (W257 and W258)** each state what the evidence on the sheet shows. **The evidence's movement:** the card N9 lifts, and a line is drawn from it to the two figures.

**Question 2, from "What is reward hacking?"** It becomes a choice among three things the child saw.
- **Evidence on the sheet:** three pictures side by side, each 280 by 200, each with the same two small readings under it, Dibber's score and the plates filled. The first shows the child's hand turning the water wheel in Greenhouse Tuner and the plant standing up, with no score and plates rising. The second shows Dibber turning the water to its highest notch, with the score rising from 9 to 21, the tank falling and the plates falling. The third shows Kofi picking twenty tomatoes from rack 1, with no score and twelve plates.
- **The question (W259)** asks which picture shows a shortcut: the score goes up, and people get no more of what they need.
- **The three answers** are the three pictures themselves, each with a yellow edge and a short name under it (W260, W261, W262).
- **The hint (W263)** sends the child to the two readings under each picture. **Florence's sentences (W264 for the second picture, W265 and W266 for the others)** state what the two readings show. **The evidence's movement:** in the second picture the score's figure rises while the plates empty.

**Question 3, from "Which measures make a better goal?"** It becomes a choice of card for Tam.
- **Evidence on the sheet:** the cards N13 and N14 side by side, each 200 by 120. Under each is a small picture of the two tanks after a season under that card: under N13 the greenhouse tank is full and the drinking tank stands at its float, under its line; under N14 both tanks are above their lines. The pulses in the link pipe are drawn under N13.
- **The question (W267)** asks which card Tam should hang for the next season, and why.
- **The three answers:** the card that counts both tanks, because moving water from one tank to the other no longer raises the score (W268, the answer Florence means); the card that counts the greenhouse tank, because that is the only tank Dibber looks after (W269, which the pulses answer); either card, as long as more beads are put on it (W270, which the pictures answer, because beads change how much a card counts and not what it counts).
- **The hint (W271)** sends the child to the drinking tank in each picture. **Florence's sentences: W272, W273 and W274.** **The evidence's movement:** under N13 one pulse travels along the pipe and the drinking tank steps down.

After the last question Florence says one sentence (W275) that fits any set of answers and gives no count.

### 3. The postcard and the badge

Built with the shared reveal when it exists, and until then with today's `factCard()` (direction, section 9). This game supplies:

- **The picture on the front of the postcard:** the child's own Garden Dome seen from outside at the blue sunset, with the pennant in the child's colour, the three racks green inside, and Dibber's eye as one small bright point. It is made from the record, so that no two children's cards need be the same.
- **The badge:** the title "Martian Farmer", as a round cloth badge with a tomato plant under a dome. **The career sentence,** exactly as the owner gave it: “Agricultural engineers develop systems that help plants grow in challenging environments.”
- **For a child with the Discovery Stamp:** the topic "A Salad Grown in Space", the owner's selected draft exactly as given in the specification, and its picture: an astronaut in the space station holding a leaf of red lettuce under a pink growing lamp, drawn in the game's block look. The red lettuce is the same crop the child grew in rack 3, and the lamp is the same pink.
- **The Passport label:** "Rewards and feedback".
- Whatever the shared module says about a stamp that was not earned is all that is said. This level adds nothing of its own.

### 4. The hand-over

1. **Mina sends her photograph** (held with `hold()`, name `send`). The camera glides for two seconds to Mina at the radio desk. On her screen is her photograph of tonight's supper: twelve plates. Mina's bubble: W222. A bar under the picture begins to fill towards a small Earth.
2. **It does not arrive whole** (held, name `stutter`). The bar stops, goes back a little, and fills in fits. The copy that Earth sends back appears beside the first: the same photograph with a third of it missing in grey blocks. Outside the window the dish on the mast turns a little to one side and back. Mina's bubble: W223. Tam's bubble: W224. Florence: W225, which must state only what is seen: the photograph was sent whole and came back with parts missing.
3. **The last choices** (name `choices`). The shared closing shell offers the specification's three ways on, "Continue Creating", "Replay Mission" and "My Discoveries", with the shared module's own words. Until that shell exists, three buttons stand in the action place at the bottom centre, from 340 to 940 across and from 450 to 515 down: back to the Studio dome (W226), play the mission again (W227) and the discoveries book (W228). The story button at the right end of the band goes to the Mars map (W229) and has the turning outline.
4. **The Mars map.** The game ends to the Mars map with `?from=mfarm`, where Mars Farm is marked as finished and the next sign is that of Mars Signal Crisis.

## Where the words wait, and which press is the next one

Everything in this level waits for the child. Nothing moves on by itself. The next press is the shared module's own on the board, the sheets and the reveal; "Next" at the two held places; and the story button at the end.

## Discoveries

None, and no question makes one.

## The record

Field `closing`: `{ answers: [a1, a2, a3], hints: [h1, h2, h3], seen }`, where each answer is the child's first answer to that question, or nothing when the question was left out. The joined game marks the mission as finished at the end of level 6, not here.

## Sounds

The kettle, low voices and one spoon on a plate; the shared sounds of the board, the sheets and the reveal; the radio's soft rising tone, which breaks up into three short crackles; the mast's small creak. Summer Sunday plays quietly and stops at the crackles.

## The counts expected

Presses that only move on: at most 6. "Next" presses: 2 of this level's own. Decisions: 3, the questions. Longest wait: 4 seconds. First action within 5 seconds.

## The sample path for `play.mjs`

Move through the board. Answer question 1 with the answer Florence means; ask for a hint on question 2 and then choose the first picture and then the second; choose the other two answers on question 3, so that Florence shows hers. Open the reveal. "Next" twice. Open the discoveries book and close it; go to the Mars map. `--stamp` starts with `?disc=all` and pictures the fact side. `--none` starts with `?disc=none`. `--short` starts from a record in which levels 2 and 5 were not played, and checks that questions 1 and 3 are left out and that their debrief cards are absent. The script runs the shared one-sheet check on the board and on each sheet at 1280 by 720 and at 1366 by 768.

## Names for `?at=`

`board`, `q1`, `q1-hint`, `q1-right`, `q1-shown`, `q2`, `q2-other`, `q3`, `q3-shown`, `after`, `postcard`, `stamp`, `badge`, `send`, `stutter`, `choices`.

## Finished when

- Every debrief card shows this child's own result, and a level that was not played leaves no gap.
- Each question's evidence, question and three answers fit on one sheet at both screen sizes, with nothing scrolled.
- Each question can be answered from its own sheet by someone who has never seen the game, in a picture of the sheet alone.
- The hint button works on every question, and after two other answers the evidence moves as described.
- The career sentence, the badge title, the topic and the fact are word for word the owner's.
- The photograph that comes back is plainly the same photograph with parts missing, and nobody in the picture is frightened.
- The game ends to the Mars map.

## The three things most likely to go wrong

1. A question drifts back to recall. Check each against the standard: the answer must be readable from the sheet, and each of the other two answers must be something a thoughtful child could believe until they look.
2. The fact side covers Florence's sentence, as happened in games 7 to 12 before the repair. Use the shared module as repaired and picture the moment.
3. The hand-over is alarming. It is a small oddity at the end of a happy evening: Mina is puzzled and curious, Tam scratches his head, and the supper goes on.
