# Level 8: the closing

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first, then `../../../debrief/README.md`, `docs/redesign/DEBRIEF-AND-QUIZ.md` and `docs/redesign/QUIZ-RETHINK-BRIEF.md`. Every sentence a child reads comes from the writer's file; the numbers W209 to W262 and W281 to W290 are in `../../WORDS-NEEDED.md`. About 2 minutes, and 2 more for the class discussion. Port 9448.

## What this level is for

This brief was revised on 22 December 2026 to `docs/redesign/MARS-REVISION-BRIEF.md`. The three questions are now the record's three recap prompts in the record's own words, each answered from the child's own play, and the postcard, the badge and the stamp are shown by the shared shell of the Mars chapter.

Part 2's order after creative exploration: the Mission Debrief and Florence's three questions, then the postcard and badge, then the teacher's discussion. The child sees what they did laid along the Chain, answers the record's three recap prompts from their own play, receives the postcard and the badge Systems Architect, and is handed on to Mars Farm.

This level can always be reached, whether the child used the studio, skipped it, or left it and came back later. The base view offers it on the Common Room's floor plate as soon as the final challenge is done.

## Place, camera, time and light

Sol 4, 18:30, in the Common Room. The lights are on. Through the big window the sun is setting over the plain, with the cool blue glow round it, and the cleaned power sensor glints at the edge of the solar field. The camera stands at the near side of the round table at a child's eye height and does not move until the last step.

## Who is there

All four people are at supper, 300 pixels tall, with Gerald in the middle of the table and Scoot beside Emeka's chair with a tray. They are warm, lit and at ease, which is the picture the whole hour has been working towards. Each one reacts when a question is about what they saw.

## Step by step

1. **Supper.** A held sentence with Commander Noor's bubble (W209, W210): she says that this is the first supper with the lights on from beginning to end. The child presses "Next".
2. **The Mission Debrief,** made with the shared module's `board()` from the record. Emeka unrolls a paper sheet on the table. Along its top are the five pictures of the Chain. Under them are at most six cards, each a small picture with one sentence of at least 16 pixels, and each stands under the stage of the Chain where the child found that fault:
   - Sensor Hunt, under the sensor: which sensor the child named, and whether they had tested it first (W211 to W213).
   - Data Pipes, under the data: where the heat data was going and where the child sent it (W214, W215).
   - Wrong Brain, under the brain: which card the child kept in each job, and the line they set (W216 to W218).
   - Fault Chase, across the whole Chain: the order in which the child opened the stages, drawn as small figures (W219, W220).
   - Life-support Crisis, with its three marks at three stages: the response the child chose, the time the storm took, the lowest figure a gauge reached and whether a storm was lost first (W221 to W224, W281). This is the card that carries the trade-off: the response that makes the gauges fall more slowly starts later and makes every repair slower.
   - The night, with one mark at the sensor: one cause, the backup the child chose, and whether a night was lost first (W225, W226, W282).
   A card for a level that was not played is left out. Nothing compares the child with Florence, because Florence suggested no plan in this game. "Turn the page" shows the longer notes, six lines (W254 to W259), and that page also offers the way on.
3. **Florence's three questions,** each on the shared one sheet, with the question at the top, the evidence at the left and the answers at the right. Florence's opening sentence is the one already written for every game. The questions are given in full below.
4. **The postcard and the badge.** The reveal is `reveal()` of the shared shell (`../../../mars-chapter/shell/rewards.js`), as section 3 of `BUILDER-RULES.md` says. First the postcard of the base at dusk with the cave room lit stands in the middle with its small line saying that a cave home is an idea for the future (W260), the badge Systems Architect beside it with the approved career sentence, and one glad sentence (W250). Then, if the child had 75 or more Discovery Points when the final challenge was finished, the Discovery Stamp lands on the top right corner of the same postcard in 1.2 seconds, and "Turn the postcard over" shows the approved fact, "A Home Inside a Cave", on its back. "Skip" is offered during the stamp's landing. A child without the stamp sees the postcard and the badge with no empty place and no word about anything missed. `factCard()` is not called. There is no jobs screen, because Part 2 approves one career sentence.
5. **The question for the class** (W251) stands on the window as white words with a dark edge, for the teacher: where did the error start?
6. **The hand-over to Mars Farm.** Part 2: "The base survives, but the colony still needs a reliable food system." Mei carries Gerald to the windowsill. The camera turns a little to look out with her. Beside the base, on the plain, stands a stack of unopened crates with a picture of a leaf on each, and the frame of a greenhouse lying flat in the dust. Mei's bubble (W252) says that Gerald will not feed four people. Florence's last sentence is W253. "Finish" returns to the chapter's map with Mars Base shown as finished, or to the base view if no map of Mars exists yet.

## The three questions

The three questions are the record's three recap prompts, and each question's sentence is the record's own, used exactly: "What are the stages of an AI system?", "Where can an error begin?" and "How did you trace the cause?". They are supportive and never block: the child may skip them, any answer leads on, and nothing is counted. Each is shown on the shared one sheet with the question at the top, evidence from the child's own play at the left and three answers at the right. Each is checked with `game/quiz-check.mjs --one-sheet`. No tick, cross or mark shows before the child has answered. After two other answers Florence shows the one she meant and the evidence makes its movement. "Give me a hint" shows the first hint before answering. The first answer clicked is kept in the record.

### Question 1: "What are the stages of an AI system?" (W227, the record's words exactly)

- **The evidence** is the child's own first repair. A small picture of the Bunk Room stands at the top left, with the child's stripe on the wall, and under it lie five loose picture cards of that room's heat line: the heat sensor on the wall, a glass pipe with a triangle in it, the Line brain card, Keeper's window with the heater card, and the heater. For a record without Sensor Hunt the same cards are shown without the stripe.
- **The three answers** are three rows, each of the same five small pictures joined by arrows. The first row begins with the brain, then the sensor, the data, the decision and the action. The second row is sensor, data, brain, decision, action, and is the one Florence is looking for. The third row is sensor, brain, data, decision, action.
- **Florence's reply** (W228 to W230) names the five stages in order and ties them to the child's own morning: Keeper's brain knew nothing about the Bunk Room until a sensor had measured it. One form is for a child who tested the sensor first, one for a child who did not, and one for a record without Sensor Hunt.
- **The hints.** Before answering (W231): find the picture that touches the room itself. After the first row (W232): a brain cannot work on a number that nothing has measured yet. After the third row (W233): the brain is in the Control Room, so something must carry the number to it.
- **The movement.** The five loose cards slide into the order of the second row, and a triangle travels along them.

### Question 2: "Where can an error begin?" (W234, the record's words exactly)

- **The evidence** is the Chain drawn across the sheet with the child's own finds under its stages, taken from the record: under the sensor, the Bunk Room's stuck sensor; under the data, the crossed or turned pipe the child mended; under the brain, the card the child took out of a job in Wrong Brain. A stage for which the record has no find shows its plain picture. For the sample record three stages carry a find.
- **The three answers** (W261) are word buttons of the same form and length: only in the brain; only in a sensor; at any stage of the chain. Florence is looking for the third, which stands second or third and not first. "Only in the brain" is the idea the hour set out to change.
- **Florence's reply** (W235 to W237) says that the child found errors that began at more than one stage, and names them from the record: one form for a record with finds at three stages, one for a record with finds at one or two, and one for a record with none, which uses the night's sensor.
- **The hints.** Before answering (W238): look under each stage for what you found there. After "only in the brain" (W239): look at what you found under the sensor. After "only in a sensor" (W240): look at what you found under the pipe.
- **The movement.** Each find lights in turn from left to right, with its own red-orange triangle.

### Question 3: "How did you trace the cause?" (W241, the record's words exactly)

- **The evidence** comes from the child's own night. The board of the final challenge is drawn small, with the tiles the child opened numbered in the order they were opened, the violet line as far as the child followed it, and the places the child marked, in order, from `night.opened` and `night.marks`. Beside it stand the power sensor's 0 and the battery tube's 7.
- **The three answers** (W262) are word buttons of the same form and length: I changed parts until something worked; I looked at what each stage was told and followed it back; I started with the room that looked worst. Florence is looking for the second.
- **Florence's reply** (W242 to W244) says what the record shows the child did and why following the evidence back found the one cause: one form for a child who opened two or more brains and marked the sensor first, one for a child who marked other places first or lost a night first, which says kindly that the second way found it, and one that is used when the night's record is the ready-made one.
- **The hints.** Before answering (W245): look at the numbers on the tiles and where they lead. After the first answer (W246): look at what happened each time a healthy part was changed. After the third (W247): all three rooms looked the same that night.
- **The movement.** A violet star runs from the three brains along the line to the sensor, and the 0 and the 7 pulse in turn.
- **When it is left out.** If the record has no night, this question is not asked, and the sheet counts two questions.

After the last question Florence says one closing sentence that gives no count of answers (W248). "Skip the questions" leads straight to step 4.

## The arrangement of the screen at 1280 by 720

The debrief sheet and the question sheet are the shared module's, at most 1040 pixels wide and starting 16 pixels from the top. Noor and Emeka sit at the left of the table and Mei and Idris at the right, so that the head and one arm of each shows beside the sheet. The postcard stands in the middle, 560 pixels wide, with the badge to its right at 200 pixels and the career sentence beneath the badge in words of at least 18 pixels. In Florence's band, "Skip the questions" and "Give me a hint" are at the left and the yellow way on is at the right, as in every game. The round speaker button for read-aloud has its place kept beside the fact when the shared part exists.

## Where the words wait, and which press is the next one

Nothing here moves on by itself. The next press is "Next" at supper; "Florence's three questions" on the debrief and on its notes page; none of the three answers; "Next question" or "Go on" after an answer; "Keep the postcard" on the reveal; "Go on" at the class question; "Finish" at the end. No discovery is made here, and the glass is hidden on the question sheets.

## How the child tries again

A question stays open after another answer, so the child simply chooses again; there is no "Try again" button. The notes page turns back. The whole closing can be opened again from the base view, and the debrief then shows the newest result of every level that has been played again.

## The record

Field `debrief`: `{ notesRead, quiz: [ { question, first } ... ], seen: true }`, where `first` is the number of the answer clicked first or `'skipped'`. For checking: `?record=sample` uses every ready-made value; `?record=poor` uses the poor values named in the briefs; `?record=none` has only the opening, shows a debrief with no cards and Florence's one sentence for that case (W249), and asks questions 1 and 2 only.

## Sounds

The full chord of the base, supper's clink and murmur, a page turning, the shared module's notes for answers and never a buzzer, the postcard's soft landing, and at the window a single held note as the sun goes down. The calm music returns for the last step.

## The counts expected

Presses that only move on: at most 6. "Next" presses: 1. Decisions: up to 3. Longest wait: 6 seconds. First action within 8 seconds.

## The sample path for `play.mjs`

Press "Next"; turn the page and back; start the questions; answer question 1 with Florence's row; use the hint on question 2, answer "only in the brain", read the hint, then answer "at any stage of the chain"; give two other answers to question 3; keep the postcard with `?disc=all`, watch the stamp land and turn the postcard over; go on; finish. Further paths: `--skip` skips the questions; `--none` uses `?record=none` and `?disc=none`; `--poor` uses `?record=poor`.

## Names for `?at=`

`supper`, `debrief`, `notes`, `q1`, `q2`, `q3`, `reveal`, `reveal-stamp`, `reveal-back`, `reveal-plain`, `class`, `window`, `end`.

## Finished when

- Every sentence on the debrief and its notes page is true of the record it was made from, for the sample, poor and empty records and for a record in which one level was played again with a different choice.
- Each debrief card stands under its own stage of the Chain.
- Each question's sentence is exactly the record's, its evidence is made from the child's own record, its three answers have the same form and length, Florence's answer is not first, and no mark shows before the child answers.
- The stamp lands only for a record with 75 or more Discovery Points at the end of the final challenge, in copper-coloured ink that is not the button yellow, and it does not flash.
- `quiz-check.mjs --one-sheet` passes for every form of every question at both sizes, and no word is smaller than 14 pixels.
- The badge's title and the career sentence are exactly the approved words, and the fact is the approved draft after proofreading.
- A child without the stamp sees no empty place, no padlock and no word about a missed discovery.
- No picture shows a figure for Discovery Points or a count of answers. The meter for discoveries has no figure, as Part 2 says. The times and gauge figures on the debrief are facts of the play and stand without a mark.
- The four people are not hidden by any sheet, and the last picture at the window shows Mei, Gerald, the crates and the sunset together.

## The three things most likely to go wrong

1. The debrief becomes a page of small text. Keep it to the Chain and six picture cards, and put everything longer on the notes page.
2. Question 3's small board is too small to read. Give each tile 56 pixels and each number 18, and let the sheet use its full width.
3. A sentence made from the record reads oddly for an unusual record. The writer supplies each case as a whole sentence; never drop a figure into a gap.
