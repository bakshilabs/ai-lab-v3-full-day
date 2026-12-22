# Level 8: the closing

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first, then `../../../debrief/README.md`, `docs/redesign/DEBRIEF-AND-QUIZ.md` and `docs/redesign/QUIZ-RETHINK-BRIEF.md`. Every sentence a child reads comes from the writer's file; the numbers W209 to W262 are in `../../WORDS-NEEDED.md`. About 2 minutes, and 2 more for the class discussion. Port 9338.

## What this level is for

Part 2's order after creative exploration: the Mission Debrief and Florence's three questions, then the postcard and badge, then the teacher's discussion. The child sees what they did laid along the Chain, answers three questions by reasoning from evidence, receives the postcard and the badge Systems Architect, and is handed on to Mars Farm.

This level can always be reached, whether the child used the studio, skipped it, or left it and came back later. The base view offers it on the Common Room's floor plate as soon as the final challenge is done.

## Place, camera, time and light

Day 4, 18:30, in the Common Room. The lights are on. Through the big window the sun is setting over the plain, with the cool blue glow round it, and the cleaned power sensor glints at the edge of the solar field. The camera stands at the near side of the round table at a child's eye height and does not move until the last step.

## Who is there

All four people are at supper, 300 pixels tall, with Gerald in the middle of the table and Pip beside Kofi's chair with a tray. They are warm, lit and at ease, which is the picture the whole hour has been working towards. Each one reacts when a question is about what they saw.

## Step by step

1. **Supper.** A held sentence with Commander Noor's bubble (W209, W210): she says that this is the first supper with the lights on from beginning to end. The child presses "Next".
2. **The Mission Debrief,** made with the shared module's `board()` from the record. Kofi unrolls a paper sheet on the table. Along its top are the five pictures of the Chain. Under them are at most six cards, each a small picture with one sentence of at least 16 pixels, and each stands under the stage of the Chain where the child found that fault:
   - Sensor Hunt, under the sensor: which sensor the child named, and whether they had tested it first (W211 to W213).
   - Data Pipes, under the data: where the heat data was going and where the child sent it (W214, W215).
   - Wrong Brain, under the brain: which card the child kept in each job, and the line they set (W216 to W218).
   - Fault Chase, across the whole Chain: the order in which the child opened the stages, drawn as small figures (W219, W220).
   - Life-support Crisis, with its three marks at three stages: the response the child chose, and the time it took (W221 to W224). This is the card that carries the trade-off: the response that keeps everybody comfortable starts later.
   - The night, with one mark at the sensor: one cause, and the backup the child chose (W225, W226).
   A card for a level that was not played is left out. Nothing compares the child with Florence, because Florence suggested no plan in this game. "Turn the page" shows the longer notes, six lines (W254 to W259), and that page also offers the way on.
3. **Florence's three questions,** each on the shared one sheet, with the question at the top, the evidence at the left and the answers at the right. Florence's opening sentence is the one already written for every game. The questions are given in full below.
4. **The postcard and the badge.** When the shared reveal exists, it is called here: the postcard of the base at dusk with the cave room lit and its small line saying that a cave home is an idea for the future (W260), the badge Systems Architect beside it with the approved career sentence, one glad sentence (W250), and, with enough discovered when the final challenge was finished, the stamp and the approved fact on the same postcard. A child without the stamp sees the postcard and the badge with no empty place and no word about anything missed. Until the shared reveal exists, the level shows the badge and the career sentence on one paper card and then calls `factCard()` as the built games do. There is no jobs screen, because Part 2 approves one career sentence.
5. **The question for the class** (W251) stands on the window as white words with a dark edge, for the teacher: where did the error start?
6. **The hand-over to Mars Farm.** Part 2: "The base survives, but the colony still needs a reliable food system." Mei carries Gerald to the windowsill. The camera turns a little to look out with her. Beside the base, on the plain, stands a stack of unopened crates with a picture of a leaf on each, and the frame of a greenhouse lying flat in the dust. Mei's bubble (W252) says that Gerald will not feed four people. Florence's last sentence is W253. "Finish" returns to the chapter's map with Mars Base shown as finished.

## The three questions

Each is checked with `game/quiz-check.mjs --one-sheet`. No tick, cross or mark that would give an answer away shows before the child has answered. After two other answers Florence shows the one she meant and the evidence makes its movement. "Give me a hint" shows the first hint before answering. The first answer clicked is kept in the record.

### Question 1, a picture question, from Part 2's "What are the stages of an AI system?"

- **Why it is worth asking.** The wrong idea of the hour is that the brain comes first and does everything. This question makes the child place the brain in the middle of a chain, for a system they did not mend with these pictures in order.
- **The evidence** is Gerald's watering, as five loose picture cards scattered on the sheet: the probe in Gerald's soil, a glass pipe with a leaf in it, the small Line brain card, Keeper's window with the watering-can card, and Pip with the can. It is the same for every child.
- **What it must ask** (W227): in which order do these five work, from first to last?
- **The three answers** are three rows, each of the same five small pictures joined by arrows. The first row begins with the brain, then the sensor, the data, the decision and the action. The second row is sensor, data, brain, decision, action, and is the one Florence is looking for. The third row is sensor, brain, data, decision, action. The first row is the tempting one.
- **Florence's reply** (W228 to W230) uses the Sensor Hunt record: in the Bunk Room, Keeper's brain knew nothing about the room until a sensor had measured it, and what the sensor said was what the brain worked from. One form is for a child who tested the sensor first, one for a child who did not, and one for a record without Sensor Hunt.
- **The hints.** Before answering (W231): find the picture that touches Gerald's soil. After the first row (W232): a brain cannot work on a number that nothing has measured yet. After the third row (W233): the brain is in the Control Room, so something must carry the number to it.
- **The movement.** The five loose cards slide into the order of the second row, and a leaf travels along them.

### Question 2, a word question, from "Where can an error begin?"

- **Why it is worth asking.** The child should leave able to read the look inside a stage and say that a stage which answered rightly for what it was told is not where the error began.
- **The evidence** is one small case the child has not seen, with a picture of Pip opening the tap on a tank whose glass tube shows 8, and under it the look inside three stages, each with its two panes. The sensor: the tube at 8 went in, and 8 came out. The data: 8 went in at the sensor's end, and 2 came out at Keeper's end. The brain: 2 went in, and "the tank is nearly empty, fill it" came out. It is the same for every child.
- **What it must ask** (W234): where did this error begin?
- **The three answers** (W261) are word buttons of the same form: in the sensor; in the data pipe; in the brain. Florence is looking for the data pipe, which stands second or third and not first. The brain is the tempting answer, because it gave the order.
- **Florence's reply** (W235 to W237) says that the brain gave the right answer to what it was told, and ties it to the child's own chase: one form for a child who found the crossed pipes without changing a healthy part, one for a child who changed a healthy part first, and one for a record without Fault Chase.
- **The hints.** Before answering (W238): for each stage, compare what went in with what came out. After the sensor (W239): the tube shows 8 and the sensor said 8. After the brain (W240): 2 would mean nearly empty, so look at how the 2 got there.
- **The movement.** The data stage's two figures pulse in turn, and the pipe between them is seen running round a wrong bend.

### Question 3, a word question, from "How did you trace the cause?"

- **Why it is worth asking.** It is the turn of the whole game: three troubles at once can have three causes or one, and only the evidence inside the stages tells which.
- **The evidence** comes from the child's own record. It is two rows. The upper row is the storm afternoon: three small rooms in trouble, and under each the stage where its fault was, with its picture, taken from `crisis.repairs`. The lower row is the storm night: the same three rooms dimmed, and under each what its brain was told, taken from the night case, which is the room's own reading and "power: 0" with the star, three times. The clock of each row shows that its three troubles began in the same minute, and dust streams past both.
- **What it must ask** (W241): what showed that the night's three troubles had one cause?
- **The three answers** (W262) are word buttons of the same form and length: all three began in the same minute; all three brains were told the same thing about power; the storm was blowing outside. Florence is looking for the second. The first is tempting, and the upper row rules it out, because the afternoon's three also began together and had three causes. The upper row rules out the third in the same way.
- **Florence's reply** (W242 to W244) names what the child did in the night: one form for a child who opened two or more brains before marking the sensor, one for a child who marked other places first, and one that is used when the afternoon's record is the ready-made one.
- **The hints.** Before answering (W245): find something that is true of the night and not of the afternoon. After the first answer (W246): look at the two clocks. After the third (W247): look for the dust in both rows.
- **The movement.** In the lower row the three stars light together and a violet line draws from them to one small sensor at the side.
- **When it is left out.** If the record has no night, this question is not asked, and the sheet counts two questions.

After the last question Florence says one closing sentence that gives no count of answers (W248). "Skip the questions" leads straight to step 4.

## The arrangement of the screen at 1280 by 720

The debrief sheet and the question sheet are the shared module's, at most 1040 pixels wide and starting 16 pixels from the top. Noor and Kofi sit at the left of the table and Mei and Idris at the right, so that the head and one arm of each shows beside the sheet. The postcard stands in the middle, 560 pixels wide, with the badge to its right at 200 pixels and the career sentence beneath the badge in words of at least 18 pixels. In Florence's band, "Skip the questions" and "Give me a hint" are at the left and the yellow way on is at the right, as in every game. The round speaker button for read-aloud has its place kept beside the fact when the shared part exists.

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

Press "Next"; turn the page and back; start the questions; answer question 1 with Florence's row; use the hint on question 2, answer "in the brain", read the hint, then answer the data pipe; give two other answers to question 3; keep the postcard with `?disc=all`; go on; finish. Further paths: `--skip` skips the questions; `--none` uses `?record=none` and `?disc=none`; `--poor` uses `?record=poor`.

## Names for `?at=`

`supper`, `debrief`, `notes`, `q1`, `q2`, `q3`, `reveal`, `reveal-plain`, `class`, `window`, `end`.

## Finished when

- Every sentence on the debrief and its notes page is true of the record it was made from, for the sample, poor and empty records and for a record in which one level was played again with a different choice.
- Each debrief card stands under its own stage of the Chain.
- Every question can be answered from its own sheet, its three answers have the same form and length, Florence's answer is not first, and no mark shows before the child answers.
- `quiz-check.mjs --one-sheet` passes for every form of every question at both sizes, and no word is smaller than 14 pixels.
- The badge's title and the career sentence are exactly the approved words, and the fact is the approved draft after proofreading.
- A child without the stamp sees no empty place, no padlock and no word about a missed discovery.
- No picture shows a figure for discoveries, the word "points", a count of answers, or the words "score", "right" or "wrong".
- The four people are not hidden by any sheet, and the last picture at the window shows Mei, Gerald, the crates and the sunset together.

## The three things most likely to go wrong

1. The debrief becomes a page of small text. Keep it to the Chain and six picture cards, and put everything longer on the notes page.
2. Question 3's two rows are too small to read. Give each room 150 pixels and each stage picture 56, and let the sheet use its full width.
3. A sentence made from the record reads oddly for an unusual record. The writer supplies each case as a whole sentence; never drop a figure into a gap.
