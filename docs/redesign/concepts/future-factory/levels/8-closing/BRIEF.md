# Level 8: the closing

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-CL1 and so on) and come from the writer. Names in square brackets are working names of buttons. About 2 to 3 minutes. The tenth port of the game's block.

## What this level is for

The day is over. The team stands at the Learning Shelf by the open door, at nightfall, and looks back along the things the day left on it. Florence asks her three questions, each beside a piece of the child's own evidence. The child receives the postcard and the badge, and the Works' lamps come on along the eaves.

The record: "Use the shared debrief format: what happened, an important trade-off where relevant, what the child did and a comparison with Florence only where meaningful. The following three prompts are supportive and non-blocking."

## Place, camera, time and light

- **Nightfall at the door.** The roller door is up. Outside, the yard is deep blue and the eaves lamps are coming on. Inside, the hall glows warm, and the machines are settling: Stacker's strip dims to a thin line, Twist folds to its rest, Iris's ring goes out lamp by lamp, Gobble gives a last chew, and Bolt is on the Learning Shelf's end.
- The camera stands inside the door looking at the Learning Shelf, which runs along the wall from 260 to 1240 across at the height of a child's chest, with a row of small warm lamps over it. **Marit, Teo and Hana** stand to its left, from the knees up, at least 280 pixels tall, turned towards the shelf, with mugs.
- For the last picture the camera turns in 3 seconds to look out of the door: the yard, the street, the tree, the lit eaves, and far down the street the last small points of coloured light.

## Raising the level

- **Visual.** A quiet, warm, finished picture after the brightest one: lamp light on brick and plywood, deep blue outside, and every object on the shelf lit by its own small lamp and throwing a soft shadow. The shelf's things are the real things, drawn from the record by `works/shelf.js`: the two floor plans, the good clip and the drooped one, the two lamps from Iris's batch, the traced lamp with the ring gauge, the shift strips, the photograph of the riders.
- **Interactive.** The Mission Debrief is not a board of cards: the child clicks a thing on the shelf, and Teo lifts it down and holds it in the lamp light, turning it, while its tag is read. The drooped print's strings swing. The lamp that Iris flagged for nothing can be tilted once more, and its glint slides away once more.
- **Effects.** Each thing gives its own small show when it is lifted down: the floor plan's footprints walk once across it; the good clip's layers run with light; the traced lamp shows its ring under the gauge; the photograph's six lights blink. At the reveal, the postcard is the shared one. At the very end the eaves lamps come on in a row along the building, left to right, and the round sign lights in the child's colour.
- **The moment to remember:** the child's own worst print, kept on a shelf with a lamp over it like a prize.
- **Sound.** The hall settling, machine by machine; the street at night through the door; each thing's own small sound from its level as it is lifted down; the eaves lamps as a soft run of clicks. The celebration piece plays very quietly under the debrief and the questions, and lifts for the reveal.

## The order of the ending

The closing is run by `closing({ id: 'factory', D, steps: { creative, debrief, questions, reveal, farewell } })` of the shared Explorer code, which keeps the stage reached, so that a child who leaves and comes back goes on from where they were. The creative step is Factory Studio's invitation and is skipped at a press. The steps below are `debrief`, `questions`, `reveal` and `farewell`.

## Step by step

1. **`shelf`, the page `told-1`.** Marit's bubble: the Works keeps what it learnt from (W-CL1). Florence's sentence, there from the first moment, asks the child to click anything on the shelf (W-CL2).
2. **`debrief`.** Built with `board()` of the shared debrief module, drawn as the shelf. The board's title, "Mission Debrief", stands over the shelf as white words. The three headings stand under three stretches of the shelf, as small plywood signs that cannot be pressed: "What happened", "The important trade-off" and "What you did". Each thing on the shelf carries a small yellow ring, because it can be clicked; the one not yet looked at furthest to the left has the turning outline. The things and their tags, each tag one sentence chosen from the record:
   - Under "What happened": the two floor plans (W-SH1 and W-SH2), the good clip and the worst print (W-SH3 and W-SH4), the photograph of the riders (W-SH10).
   - Under "The important trade-off": the two lamps from Iris's batch, the one flagged for nothing and the one missed, which together are the trade-off between false alarms and misses (W-SH5 and W-SH6), and the two shift strips, which are the trade-off between speed, waste and checks (W-SH9).
   - Under "What you did": the traced lamp with the ring gauge and the two verification batches (W-SH7 or W-SH8), and one card that is the comparison the record allows: what Iris said of lamp 4 in the Dusk Order and how it was found (W-CL3, three cases by `order.act3`). The comparison is with Iris. Florence is not compared with the child.
   The child may look at as many or as few as they like. "Turn the page" (the shared word) shows the longer notes, one line for each mini-game from the record (W-CL4, five lines, each in the cases its level's record can hold), and the way on, [Florence's questions] (W-CL5).
3. **`questions`.** Built with `question()` of the shared debrief module on its one-sheet layout, over the dimmed hall with the shelf still lit. Each question is the record's prompt, word for word, beside the child's own evidence, with three answers by the writer. "Give me a hint" and "Skip the questions" stand at the left of the band.
   - **Question 1: "What jobs can a collaborative robot help with?"** The evidence is the child's kept cell as a small live picture: the pad, the six flags, and the kept run's strip with its measures. The three answers must each be something a child could believe after playing (W-CL6): the jobs that are the same every time, such as picking, pressing and fastening; every job in the cell, so that the person can do something else; only the heavy jobs. The evidence answers it: the flags on the picking, pressing and fastening show Twist, and the strap and the deciding show Teo. Hint (W-CL7): look at which flags show Teo, and why. When Florence shows the answer she meant, the picture plays Twist's stop sign at the strap, from the model's result 2.
   - **Question 2: "Why does an AI camera need checking?"** The evidence is batch 1's row of twelve from Quality Vision with what Iris did, what the people did and what the try-out found. The three answers (W-CL8): because it can flag a lamp that is fine and pass a lamp that has a fault; because it is slower than a person; because it gets every dark lamp wrong. The evidence answers it with counts. Hint (W-CL9): count the lamps where Iris's mark and the try-out's mark do not agree. When Florence shows the answer, the two kinds of lamp in the row pulse in turn.
   - **Question 3: "How did you find and verify the cause of a defect?"** The evidence is the child's trace from Fix the Line: the ring gauge on two lamps, the control changed, and the two rows of eight. The three answers (W-CL10): by checking each station with its gauge, changing one thing and running a new batch; by changing every station a little so that one of them would work; by making the camera stricter so that it caught every faulty lamp. Hint (W-CL11): look at what the second row of eight shows that one lamp could not. When Florence shows the answer, the second row lights lamp by lamp.
   After each answer Florence says one sentence that states what the evidence shows (W-CL12, one for each question, each in the cases "the answer she meant" and "another answer"). Nothing is counted. The first answers are kept in `debrief`.
4. **`reveal`.** `reveal({ ...REWARDS, stamped: m.stamped(), onDone })` of the shared Explorer code: the postcard with its celebratory line (W-CL13), the badge "Future Factory Engineer" with the record's career sentence, and for a child who holds the stamp, the stamp and the record's fact on the same postcard. Nothing says that anything was missed.
5. **`farewell`.** The camera turns to the door. The eaves lamps come on. The team waves from the doorway, in the lower left, at least 200 pixels tall. Florence's last sentence (W-CL15). The facilitator's question (W-CL14) is on the leader's materials and not on this screen. The story button is "Finish", the shared word.

## Which press is the next one

At `shelf`, "Next". In the debrief, the leftmost thing not yet looked at; once three have been looked at, "Turn the page". On a question, nothing, because the answers are a decision; after an answer, "Next question". At the reveal, the shared code's own button. At `farewell`, "Finish".

## Discoveries

None.

## The arrangement in the picture of 1280 by 524

- The team is at 20 to 250 across and 120 to 524 down. The shelf runs from 260 to 1240 across at 250 to 330 down, with ten places 96 pixels apart, each thing at least 70 pixels across on a ring of 80. The three signs stand under the shelf at 350 down.
- A thing lifted down is held by Teo at 420 to 820 across and 90 to 240 down, at least 260 pixels across, and its tag opens as a paper tag beside it at 840 to 1240 across and 90 to 240 down, with its speaker button. The tag stops above the shelf, and the shelf's other things can still be clicked.
- The top strip is clear. The swing screen is not used in this level.
- The question sheet is the shared one and stops above Florence's band.

## The record

`debrief: { looked: [ … ], answers: [ a, b, c ] }`, the first answers only. The rewards are kept by the shared code under `futurefactory.rewards.v1`.

## The counts expected

`moveOn` 6, `decisions` 3 (the answers), `nexts` 3 that wait for the child (the page, the way to the questions, and "Finish"), `firstAction` within 30 seconds, `longestWait` 12 seconds.

## The sample path for `play.mjs`

The page; the worst print; the lamp flagged for nothing, tilted; the traced lamp; "Turn the page"; [Florence's questions]; question 1, the answer she meant; question 2, another answer, a hint, the answer she meant; question 3, two other answers, and Florence shows hers; the reveal with the stamp; the farewell; "Finish". `--no-stamp` plays with a ledger under 75. `--careless` looks at nothing, skips the questions and clicks through the reveal.

## Names for `?at=`

`shelf`, `told-1`, `debrief`, `held-print`, `held-lamp`, `held-traced`, `page`, `q1`, `q1-shown`, `q2`, `q2-hint`, `q3`, `q3-shown`, `reveal`, `reveal-stamp`, `farewell`, `farewell-lamps`.

## Finished when (each with a picture at both sizes)

1. The shelf shows the child's own things from the record, proved by changing each level's field in turn and taking the picture again.
2. The three faces are at their size and can be read.
3. A thing held by Teo is at least 260 pixels across, and its tag never covers another thing's ring.
4. The three headings do not look pressable; the things do.
5. Each question's evidence is on its own sheet with the question, and each question can be answered from that evidence alone.
6. The three prompts are the record's, letter for letter.
7. The postcard shows the child's colour and emblem, at 74 and at 75 of the ledger, with and without the stamp.
8. The last picture, taken at both sizes before the level is built, has the doorway in the middle, the eaves lamps lit, and nothing cut by a corner.
9. Florence's band is never empty.

## The three things most likely to go wrong

1. The record gives 2 minutes for the debrief, the questions and the reveal. Only three places wait for the child besides the answers. If it runs long in a test with children, the presentation is shortened and not the questions.
2. A shelf of ten small things may read as clutter. Each has its own lamp, and nothing else on that wall is lit.
3. The second answer of question 2 and the third of question 3 must be believable and not silly, by the standard the owner set for questions on 10 December 2026. The writer is told so.
