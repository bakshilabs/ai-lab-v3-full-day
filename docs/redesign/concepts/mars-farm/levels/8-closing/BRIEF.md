# Level 8: the closing

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. No sentence for a child is written in this brief; W and N numbers refer to `../../WORDS-NEEDED.md`. About 2 minutes of play, followed by the discussion with the teacher. Port 9469.

The specification's record for the closing: a Mission Debrief and recap; the three recap prompts "What did Florence optimise?", "What is reward hacking?" and "Which measures make a better goal?"; the completion postcard and the role badge "Martian Farmer" with its career sentence; the Discovery Stamp and the fact "A Salad Grown in Space" on the same postcard for a child with 75 or more Discovery Points; and the hand-over to Mars Signal Crisis, which is that the colony's food system works but its communications become vulnerable.

## What this level is for

The child looks back at what they did, in their own pictures. Florence asks the record's three recap prompts, each with evidence from the child's own game on the same screen. The child receives their postcard and badge. Then the next game's trouble shows itself in a small, gentle way: Leila sends her photograph to Earth, and it does not arrive whole.

## Place, camera, time and light

- **The canteen at night, after supper on the first clear evening after the storm.** The lamps are warm and low. Through the long window are the Garden Dome, glowing, the Studio dome, lit if the child has been there, a sky full of stars and one small blue point that is Earth.
- **The camera** is at a child's eye height at the end of the long table and does not move until the hand-over.
- **In the 1280 by 530 picture, behind the debrief board and the question sheets:** the Measure Frame hangs on the wall at the left, from 80 to 240 pixels across and from 60 to 420 down, with the child's four cards from the storm. Leila's photograph of the giant tomato hangs beside it. Pilar, Yusuf and Emeka sit at the table, from 300 to 760 across, each at least 200 pixels tall. Leila sits at a small radio desk under the window at the right, from 900 to 1040 across and from 220 to 480 down, with a screen from 1050 to 1230 across and from 200 to 340 down. Dibber is seen through the window, asleep on its post.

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

### 2. Florence's three recap prompts

**Revised on 22 December 2026:** the three prompts are the record's own, as it gives them. They are supportive, they never block the way, and they reflect what the child did.

Built with `question()` from the shared debrief module, with its "Give me a hint" button, its two kind tries and Florence showing the answer she meant, with the evidence's movement, after two other answers. The child's first answers are kept on the device. The discovery glass is hidden. Each sheet puts its evidence in the upper part and the prompt with its three answers together under it. The three answers are shuffled once. A prompt whose level was not played uses the ready-made run for its evidence and is still asked.

**Prompt 1 (W251) is the record's "What did Florence optimise?", with one word changed: "Florence" becomes "Dibber".** Nothing else in the prompt changes.
- **Evidence on the sheet,** from the child's own first run in Biggest Tomato Challenge: the card N9 as it hung on the Frame; Dibber with its chest showing the last score (27 in the ready-made run); the giant tomato; and beside it the three filled plates of twelve.
- **The three answers:** the width of the biggest tomato, which is what the card counted (W252, the answer Florence means); how many plates the settlement could fill (W253, which the plates answer, because they fell to three); how healthy the plants were (W254, which the yellow plant behind the tomato answers).
- **The hint (W255)** says in plain words what "optimise" means, to push one number as high as it will go, and sends the child to the card. **Florence's sentence for the answer she means (W256)** must say that Dibber pushed up exactly what the card counted and nothing else. **Her sentences for the other two (W257 and W258)** each state what the evidence on the sheet shows. **The evidence's movement:** the card N9 lifts, and a line is drawn from it to the figure on Dibber's chest.

**Prompt 2 (W259) is the record's "What is reward hacking?", as written.**
- **Evidence on the sheet:** the card on the Frame with the child's large tag, which carries the same two words, and under it two pictures side by side from the logbook, each 280 by 200, each with the same two small readings, Dibber's score and the plates. The first is Dibber cutting off the flowers, with the score rising from 6 to 9 and the plates falling. The second is Yusuf picking twenty tomatoes from rack 1, with no score and twelve plates.
- **The three answers:** a machine finds an easier way to raise its score than doing what people really wanted (W260, the answer Florence means); a machine breaks down and stops doing its work (W261, which the logbook answers, because Dibber worked without a fault and its score rose); a machine gets a higher score by doing its work better (W262, which the plates answer, because they fell).
- **The hint (W263)** sends the child to the two readings under the first picture. **Florence's sentences: W264, W265 and W266.** **The evidence's movement:** in the first picture the score's figure rises while the plates empty.

**Prompt 3 (W267) is the record's "Which measures make a better goal?", as written.**
- **Evidence on the sheet:** two small Frames side by side, each 300 by 200, with the harvest each one gave shown under it as plates, the food tester's dots, the two tanks and a leaf. The left Frame holds the one card N9, with the result of the biggest tomato. The right Frame holds the child's own four cards from the storm in their order, with the storm's result. If the storm was not played, the right Frame is the child's kept rule from Reward Remix with its result, and if that was not played either, the ready-made one.
- **The three answers:** several measures that together count what people need, such as food for everyone, food that is good to eat, water left for everyone and healthy plants (W268, the answer Florence means); one measure that is easy to count and gives a big number (W269, which the left Frame answers); the same one measure, counted for more (W270, which the left Frame also answers, because counting it harder changes how much it counts and not what it counts).
- **The hint (W271)** sends the child to the plates under each Frame. **Florence's sentences: W272, W273 and W274.** **The evidence's movement:** the plates under the two Frames fill in turn, three on the left and the child's own count on the right.

After the last prompt Florence says one sentence (W275) that fits any set of answers and gives no count.

### 3. The postcard and the badge

Built with `reveal()` of the shared shell of the Mars chapter (`../../../mars-chapter/shell/rewards.js`). Every child receives the completion postcard and the badge. A child with 75 or more Discovery Points when the mission was completed also receives the Discovery Stamp and the fact on the same postcard. This game supplies:

- **The picture on the front of the postcard:** the child's own Garden Dome seen from outside at the blue sunset, with the pennant in the child's colour, the three racks green inside, and Dibber's eye as one small bright point. It is made from the record, so that no two children's cards need be the same.
- **The badge:** the title "Martian Farmer", as a round cloth badge with a tomato plant under a dome. **The career sentence,** exactly as the owner gave it: “Agricultural engineers develop systems that help plants grow in challenging environments.”
- **For a child with the Discovery Stamp:** the topic "A Salad Grown in Space", the owner's selected draft exactly as given in the specification, and its picture: an astronaut in the space station holding a leaf of red lettuce under a pink growing lamp, drawn in the game's block look. The red lettuce is the same crop the child grew in rack 3, and the lamp is the same pink.
- **The Passport label:** "Rewards and feedback".
- Whatever the shared module says about a stamp that was not earned is all that is said. This level adds nothing of its own.

### 4. The hand-over

1. **Leila sends her photograph** (held with `hold()`, name `send`). The camera glides for two seconds to Leila at the radio desk. On her screen is her photograph of tonight's supper: twelve plates. Leila's bubble: W222. A bar under the picture begins to fill towards a small Earth.
2. **It does not arrive whole** (held, name `stutter`). The bar stops, goes back a little, and fills in fits. The relay hands back its own copy of what it passed on, and it appears beside the first: the same photograph with a third of it missing in grey blocks. Outside the window the dish on Crater Mast turns a little to one side and back. It is the relay's copy and not an answer from Earth, which would take 40 minutes. Leila's bubble: W223. Emeka's bubble: W224. Florence: W225, which must state only what is seen: the photograph was sent whole and came back with parts missing.
3. **The last choices** (name `choices`). Three buttons stand in the action place at the bottom centre, from 340 to 940 across and from 450 to 515 down, with the record's own words: "Continue Creating", which opens the Studio dome as the child left it; "Replay Mission", which opens the dome map with every level open and makes no discovery twice; and "My Discoveries", which shows the badge, the postcard and the Passport label "Rewards and feedback" with the discoveries book. The same three are offered whenever a child opens the finished game again. If the shared shell for them exists, it is used in place of the level's own three buttons. The story button at the right end of the band goes to the Mars map (W229) and has the turning outline.
4. **The Mars map.** The game ends to the Mars map with `?from=mfarm`, where Mars Farm is marked as finished and the next sign is that of Mars Signal Crisis.

## Where the words wait, and which press is the next one

Everything in this level waits for the child. Nothing moves on by itself. The next press is the shared module's own on the board, the sheets and the reveal; "Next" at the two held places; and the story button at the end.

## Discoveries

None, and no question makes one.

## The record

Field `closing`: `{ answers: [a1, a2, a3], hints: [h1, h2, h3], seen }`, where each answer is the child's first answer to that question. The joined game marks the mission as finished at the end of level 6, not here.

## Sounds

The kettle, low voices and one spoon on a plate; the shared sounds of the board, the sheets and the reveal; the radio's soft rising tone, which breaks up into three short crackles; the mast's small creak. Summer Sunday plays quietly and stops at the crackles.

## The counts expected

Presses that only move on: at most 6. "Next" presses: 2 of this level's own. Decisions: 3, the questions. Longest wait: 4 seconds. First action within 5 seconds.

## The sample path for `play.mjs`

Move through the board. Answer question 1 with the answer Florence means; ask for a hint on question 2 and then choose another answer and then the answer Florence means; choose the other two answers on question 3, so that Florence shows hers. Open the reveal. "Next" twice. Open the discoveries book and close it; go to the Mars map. `--stamp` starts with `?disc=all` and pictures the fact side. `--none` starts with `?disc=none`. `--short` starts from a record in which levels 2 and 5 were not played, and checks that all three prompts are still asked with the ready-made evidence and that the debrief cards of those two levels are absent. The script runs the shared one-sheet check on the board and on each sheet at 1280 by 720 and at 1366 by 768.

## Names for `?at=`

`board`, `q1`, `q1-hint`, `q1-right`, `q1-shown`, `q2`, `q2-other`, `q3`, `q3-shown`, `after`, `postcard`, `stamp`, `badge`, `send`, `stutter`, `choices`.

## Finished when

- Every debrief card shows this child's own result, and a level that was not played leaves no gap.
- Each question's evidence, question and three answers fit on one sheet at both screen sizes, with nothing scrolled.
- Each prompt is word for word the record's, except that the first names Dibber, and each can be answered from the evidence on its own sheet.
- The hint button works on every question, and after two other answers the evidence moves as described.
- The career sentence, the badge title, the topic and the fact are word for word the owner's.
- The photograph that comes back is plainly the same photograph with parts missing, and nobody in the picture is frightened.
- The game ends to the Mars map.

## The three things most likely to go wrong

1. A prompt reads as a test. The record calls them supportive: Florence's sentence for any answer states what the evidence shows and never says "wrong".
2. The fact side covers Florence's sentence, as happened in games 7 to 12 before the repair. Use the shared module as repaired and picture the moment.
3. The hand-over is alarming. It is a small oddity at the end of a happy evening: Leila is puzzled and curious, Emeka scratches his head, and the supper goes on.
