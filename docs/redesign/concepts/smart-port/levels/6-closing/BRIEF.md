# Level 6: the closing, "Lights on the water"

**Changed on 29 December 2026 (Part 2, stage 3).** Section 7.4 of `../../game/PART-2-PLAN.md` replaces the question about the cold box that nobody plugged in. The three questions are now the three teams, the three messages and the three evenings, in that order.

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first, and then `../../../debrief/README.md` and `../../../discovery/README.md`. The words in quotation marks below are the working words for the child's screen. Use them exactly as written until the Sonnet 5.5 writer's words arrive, write none of your own, and show no note anywhere that says "trial" or "placeholder". This brief was revised on 14 December 2026 to agree with `docs/redesign/GAMES-7-12-UPDATE.md`; its Mission Debrief, its three questions and its fact card were redesigned then. About 5 minutes. Port 9107.

## What this level is for

The child looks back over the shift and sees it as one piece. The closing holds the Mission Debrief, Florence's three questions and the fact card. It ends with the child's own box arriving in the city, one last small thing to do with the hand, and the way back to the world map.

Everything here is made from the record. If a part of the record is missing, the closing still plays by itself, and it never invents something the child did not do. No discovery is made in this level.

The Mission Debrief and the questions are made with `board()` and `question()` from `../../../debrief/debrief.js`, after one call of `use()` with the kit's `says`, `setTray`, `btn` and sounds. The fact card is shown with `factCard()` from `../../../discovery/discovery.js`. The closing dresses these with its own style sheet and changes neither shared file. It places nothing inside the question sheet, because `debrief.css` lays the sheet out.

## Place, time and light

The balcony at the top of the control tower at 21:00. Deep blue night with stars. Below, the whole port is lit in warm white and peach: the cranes outlined in small lamps, the rows of boxes in pools of light, the green lamps of the Cold Row, the message tube with canister lights sliding along it. The lighthouse beam turns slowly over the water, which is full of long reflections. Kittiwake lies at the Middle berth with every lamp lit and steam at her funnel. Across the river the hospital's windows are lit. It is blue and readable everywhere: no part of the picture is black.

## The camera

On the balcony, close. Marla leans on the rail at the left with her mug, at least 320 pixels tall, and Finn sits on the rail's lower bar beside her wrapped in a blanket, at least 240 pixels tall. Anchor the cat is asleep on a coil of rope. The mast rises at the right edge with the child's house flag at its top and a short string of signal pennants below it, which are scenery and count nothing. A small brass tube station stands on the balcony rail in the middle, where canisters arrive. Beyond the rail, the lit port fills the upper two thirds of the picture. The four agents can be seen at their posts as small lit figures, and Atlas at the Port Board, and each is shown large in a row of five round portraits, 110 pixels across, along the bottom of the picture, with their eyes following the pointer. The portraits are toys: they have no yellow and no edge that looks like a button.

The round map button stands at the top left, as in every level, with the words that say where it goes under the pointer (sentence 81 in `WORDS-NEEDED.md`, the same in every level). The discovery glass stands in Florence's band; the shared question code hides the band's words while a question is open.

## Step by step

1. **The level opens.** Marla: "A good shift. The port is running by itself." Florence: "The day is done. Let us look at what happened. Click the canister." A canister with a yellow cap arrives at the station with a whistle. It is the next press and has the turning outline. Both sentences stay until the child clicks it. The first action is possible within 5 seconds. Address: `open`.
2. **The Mission Debrief.** A large sheet of the Port Board's own flaps swings up in front of the rail. It is the shared board, as wide as the picture less 48 pixels and never taller than the picture less 24 pixels, with the night and the faces still in view round it and never dimmed. The closing passes a `frame` that draws the flap sheet's rail and hinges round the paper. The board is described under "The Mission Debrief" below. Florence says in her band: "Here is your mission debrief. It shows what happened, and what you did." Two buttons stand in the band: "Turn the page", small and still, at the left, and "Florence's three questions" at the right end, which is the next press. Address: `debrief`.
3. **The page of notes.** "Turn the page" turns the flap sheet with a clatter to the page of longer notes, described below. That page offers a small still button at the left that turns the sheet back (sentence 80 in `WORDS-NEEDED.md`), and the same way on, "Florence's three questions", at the right end. Address: `notes`.
4. **Florence's three questions.** The flap sheet folds away and the three questions come one at a time on the shared question sheet. They are described under "Florence's three questions" below. Addresses: `q1`, `q2`, `q3`.
5. **The fact card.** After the third question, or after "Skip the questions", the closing calls `await factCard(DISCOVERIES, { finished: true, button })`. What follows depends on what it gives back, and is described under "The fact card" below. Address: `card`.
6. **Three jobs.** Three small portraits rise along the rail, with no plate under them, and under each a full sentence in plain white words with a dark edge: "A harbour master decides which ship comes in, and when."; "A crane driver lifts the boxes between the ship and the quay."; "A lorry driver takes the boxes on to the shops and the hospital." Florence: "These are real jobs in a real port. People do them alongside the machines." A click on a portrait makes it wave, as a toy. The yellow button "Next" at the right end is the next press. Address: `jobs`.
7. **The photograph.** One more canister arrives, with a yellow cap, and it is the next press. Florence: "This one has come all the way down the tube from the city." The child opens it. A photograph slides out, 420 pixels wide: box 07, with the child's flag, standing open under the clock tower of City Streets, whose digital clock shows "20:45", with children holding the kites, wheeling the bicycles or playing the drums that the child chose in the opening, and Priya beside her lorry. Finn: "Your box got there." The photograph stays until the child clicks anywhere else, and the canister can be opened again. Address: `photo`.
8. **The last thing.** Kittiwake sounds her horn and begins to move away from the berth. Florence: "Kittiwake is leaving on the tide. Beacon will see her out. Click Beacon's lamp to say goodnight." Beacon's lamp, down at the harbour mouth, stands in a yellow ring at least 70 pixels across, and it is the next press. The child clicks it. The lamp flashes three times in the colour of the child's house flag, Kittiwake answers with one long note, and she slides out past the mast and the lighthouse with all her lamps reflected in the water. This is a decision in the sense that the child causes it. The child may click the lamp again as often as they like, and the lighthouse answers each time. Address: `lamp`.
9. **The end.** Across the river, on a roof beside the hospital, a small blue lamp begins to turn, and far inland another answers it. Finn looks that way. Florence: "Goodnight, Smart Port. Something is stirring across the river, but that is for another day." One yellow button at the right end, the next press, takes the child to the world map (sentence 79 in `WORDS-NEEDED.md`; until it is written the button carries the words given by `?next`). In the joined game the press opens `../../world/index.html?from=port`, where Smart Port now shows as finished. Address: `end`.

## The Mission Debrief

The board's title is "Mission Debrief", and its three headings, always in this order, are "What happened", "The important trade-off" and "What you did". The title and the headings are plain ink words on the paper. Under each heading stand two evidence cards. An evidence card is a picture at least 180 pixels wide, made from the child's own record, with one sentence under it of at least 16 pixels; it can be clicked, and a click shows the picture 520 pixels wide with its sentence. Every figure comes from the record's `last` result for that level. A card whose level has no record is the shared empty card, with a dashed edge and the sentence "You did not play {name of the level} this time."

**"What happened".**
- Card 1 is the lit port with the hospital boat's wake, from `rush.last`. Working sentence: "The team asked you 4 things. The medicine reached the hospital at 19:05."
- Card 2 is the collared tube, or the tube with the cloth tied round it when the kept change did not give three of three, from `handoff`. Working sentence: "Your box 07 was lost in the fog. You added 2 lines to one message and 3 of 3 boxes got through."
- Where a result was poor, each sentence has a form that says so plainly and kindly (sentences 45 and 46 in `WORDS-NEEDED.md`).

**"The important trade-off".** Two cards side by side with the word "but" between them, and Florence's note across the column.
- Card 1 is a picture of the boxes moved in the kept shift of Port Rush, from `rush.last.moved`, with one sentence that gives that count out of 30 (sentence 33).
- Card 2 is a picture of what that shift protected or gave up, from `rush.last`, with one sentence in three forms: the medicine was in time and nothing went wrong (sentence 34); the medicine was late or something went wrong, naming each thing (sentence 35); nothing went wrong but every question was asked, with the number of times the port waited (sentence 36).
- The note across the column is Florence's, in the matching form. When nothing went wrong and the medicine was in time: "In the rush your port moved 24 of 30 boxes. The agents alone would have moved 25. You gave up 1 box so that the medicine was in time and nobody lifted in a dangerous wind. The quickest port is not always the best port." When the kept shift had things go wrong: "In the rush your port moved 25 of 30 boxes, but the medicine was late and a box swung in the wind. The agents were quick. Some things matter more than quick." When every question was asked: "In the rush nothing went wrong, but the port waited for you 8 times and moved 20 of 30 boxes. A person who decides everything slows the team down, just as Atlas did." Every figure is the child's own.

**"What you did".**
- Card 1 is the message from Lofty to Tally as the child left it, with the lines the child stamped in violet ink, from `handoff.lines`. Its sentence names the lines the child added (sentence 39), with a form for a child who added none (sentence 40).
- Card 2 is the board of six switches as the child set it, from `rush.switches`. Its sentence names the kinds of thing the child set to "Ask me first" (sentence 37), with a form for a child who set none (sentence 38).
- The note across the column is Florence's: "This is what you did today. The agents lifted, carried and loaded. You gave them their jobs, mended their message and chose what they had to ask."

**The page of notes**, reached with "Turn the page", holds the longer notes: three more pictures in a row, each 200 pixels wide, each with its sentence, and under them three plain lines.
- Agent Jobs, a picture of the team at their posts, from `flag.last` and `jobs.last`: "Atlas alone moved 2 of 12 boxes. Your team moved 6 of 6 in one hour."
- Container Sort, a picture of the rows, from `sort.last`: "11 of 11 boxes went on in good order, after you put 3 slips right."
- Crane Scheduler, the child's strip, from `cranes`: "With one plan on the Port Board, 3 of 3 ships sailed on time."
- Each of the three has a kind, plain form for a poor result, for example "Northern Star missed the tide." (sentences 47 to 49).
- A click on one of these pictures shows it large with the same level's `first` result beside it, under the plain headings "Your first try" and "What you kept".
- The three lines, each with a small picture, say: the house flag the child chose and what is in box 07 (sentence 41); the owner the child gave to the job of deciding about a box that cannot be read (sentence 42); and the slips the child stamped, by box number (sentence 43), with a form for a child who stamped none (sentence 44).

No sentence on either page praises a result that was poor, and none blames the child.

## Florence's three questions

### The judgment of the three questions the plan had (14 December 2026)

The standard is `docs/redesign/QUIZ-RETHINK-BRIEF.md`. None of the three met it, so all three are replaced. What was good in each is kept.

1. **"Why did the team do better?"** failed. It set Atlas's 2 of 12 boxes in a toy of 45 seconds against the team's 6 of 6 in a trial hour, which are not the same test, and the picture beside it gave the child nothing to reason from. One answer was sensible, one ("The team had more lorries.") was silly, and the tempting one ("The new agents are cleverer than Atlas.") could not be ruled out by anything on the screen. It asked about teams in the abstract. Its idea, that a job needs an owner who fits it, is kept in the new second question.
2. **"Your box was left on pad 3 in the fog. What had gone wrong?"** failed on its evidence and its answers, although its idea is the heart of the game. The picture of the box did not show any message, so the answer could only be remembered. The answer Florence wanted stood first and was twice as long as the others, and "Rumble stopped the lorry." is true and beside the point. The new first question keeps the idea and puts the three messages themselves on the screen.
3. **"Which of these should the agents bring to a person?"** failed on its evidence. The board of switches as the child set it shows only what the child chose, so it either gives the answer away or says nothing, and nothing on the screen showed what happens when the agents settle a thing alone. Its idea is kept in the new third question, which shows three whole evenings and what each cost.

### What is the same for all three

- Before the first question, the lead-in on the sheet is the sentence the owner approved for Eco Town, used as it stands: "I have three questions about today. There is no score. If you are not sure, press “Give me a hint”."
- The sheet is the shared one: "Question 1 of 3" in small soft words, the question, the evidence on the left at its natural size, the answers on the right, and Florence's reply under the answers. In Florence's band, "Skip the questions" and "Give me a hint" stand at the left, and the yellow way on ("Next question", and after the third "Go on") stands at the right.
- There is no "Try again" button. After another answer that answer turns to pale paper, Florence's hint for it shows, and the other answers stay yellow and can be pressed. After two other answers Florence says "Here is the one I meant." and the evidence moves to show why. A quiet "Go on" always leads on. Nothing blocks, nothing is counted and nothing tells the child off.
- A reply is at most 60 words and a hint at most 30, so that the sheet fits at 1280 by 720.
- All three questions are asked in every play. Their evidence is the port's own scenes and the port's own numbers, which can always be shown, so no question has to be left out. Where the child's own part of the record is missing, Florence's reply leaves out its personal part and the evidence's movement leaves out the child's own mark. The questions are therefore numbered "1 of 3", "2 of 3" and "3 of 3".
- The answer clicked first, or `'skipped'`, is written to `close.quiz`. Nothing reads it.
- After the third question Florence says: "Thank you. Those were my three questions."

### Question 1: which message left something out (picture answers)

- **What it is about, and why it is worth asking.** Box 07 was left on pad 3 although every agent did its own job. The child reads the three messages that passed along the tube and finds the one that did not tell the next agent what it needed. This is the central idea of the game: a team can go wrong between its members.
- **The evidence, at the left.** The three pads in the fog by Finn's lantern: pad 1 with the wet square where a box stood, pad 2 with box 09, and pad 3 with box 07 carrying the child's house flag and the picture of its contents, and Tally in pale see-through blue lifting a box from pad 1. The scene is the port's own, from step 3 of Hand-off Debugger. The flag and the contents come from `flag.flag` and `flag.inside`, or the ready-made values when that field is missing.
- **The question** must ask which of the three messages left out something the next agent needed (sentence 50).
- **The three answers** are rows, each with a picture on the left and words on the right. The picture is the message as a small slip with its own words, exactly as in the level: "Box 08 to Long Stay. Box 07 to the lorry at 16:00. Box 09 is cold."; "A box is on the quay."; and "Box 07 is in row B, place 4, for the lorry at 16:00." The words are the name of the hand-off: "Beacon to Lofty", "Lofty to Tally" and "Tally to Rumble". They stand in the order of the tube.
- **The answer Florence is looking for** is always the second, "Lofty to Tally" (`right: 1`). The tempting answer is "Tally to Rumble", because it is the message that turned out untrue; the evidence rules it out, because it names a box, a place and a time, and so leaves nothing out. "Beacon to Lofty" is ruled out in the same way: it names every box and where each goes.
- **Florence's reply** must say that every agent did its own job and that the gap was in what Lofty passed on, and then the child's own part, from `handoff.lines` and `handoff.last`: when the child stamped the number and the pad, that the child added which box and which pad and Tally went straight to each box (sentence 51); when the child stamped the number without the pad, that the child added which box and Tally found each one by looking at the pads in turn (sentence 52); when the message the child kept has no number, that the message still does not say which box, with the child's own count of boxes that reached the right place, and that it can be mended from the port map (sentence 53); and with no record, the first part alone (sentence 54).
- **The hint before answering** (`clue`) must tell the child to read each message and ask whether the next agent could tell from it which box was meant and where it stood (sentence 55).
- **The hint after "Beacon to Lofty"** must point at how much that message names (sentence 56). **The hint after "Tally to Rumble"** must say that this message names a box, a place and a time, and ask what Tally had been told before writing it (sentence 57).
- **The movement of the evidence** after the answer: the slip of "Lofty to Tally" gains the lines the child stamped, in violet ink, and the pale blue Tally walks to pad 3 instead. When the kept message has no number, or there is no record, the slip shows its two empty lines with a teal edge and Tally stays where it is.

### Question 2: why nobody plugged in the cold box (word answers)

- **What it is about, and why it is worth asking.** The cold box on pad 2 went warm because a job was on nobody's hook. The child has to resist blaming one of the two agents, and the evidence on the screen is what rules the blame out. This is the second half of the game's idea: a job that two agents each think the other is doing has no owner.
- **The evidence, at the left.** Pad 2 by Finn's lantern: box 09, its plug lying on the ground, its plug lamp dark; Lofty's bubble, "Tally plugs in the cold boxes."; Tally's bubble, "The pad has a plug. Lofty sets the box down beside it."; the job tag lying on the wet stone, "Plug in a cold box while it waits on the pad."; and one free hook on each of the two agents. The scene is the port's own, from step 10 of Hand-off Debugger.
- **The question** must ask why the cold box on pad 2 was never plugged in (sentence 58).
- **The three answers** are word buttons of the same form and about the same length. The first must mean that Lofty did not do a job that was Lofty's (sentence 59). The second must mean that Tally did not do a job that was Tally's (sentence 60). The third must mean that the job was on nobody's hook, so each left it to the other (sentence 61).
- **The answer Florence is looking for** is always the third (`right: 2`). The first two are tempting, because each agent was beside the box; the evidence rules both out, because the tag lies on the stone and hangs on neither hook, and each agent's bubble points at the other.
- **Florence's reply** must say that neither agent was lazy and that a job with no owner is not done, and then the child's own part, from `handoff.plug`: that the child hung the tag on Lofty's hook and Lofty plugged in every cold box from then on (sentence 62), or the same for Tally (sentence 63), or, with no record, the first part alone (sentence 64).
- **The hint before answering** must tell the child to look at where the job tag is (sentence 65).
- **The hint after the first answer** must ask on whose hook the tag for this job hangs (sentence 66). **The hint after the second answer** must ask what each of the two agents says about whose job it is (sentence 67).
- **The movement of the evidence** after the answer: the tag rises from the stone and hangs on the hook the child chose, and the plug lamp turns green. With no record, the tag rises and stays between the two hooks, and the lamp stays dark.

### Question 3: which evening for the city (word answers)

- **What it is about, and why it is worth asking.** The lesson of the final challenge is that the quickest port is not the best port, and that a port which asks a person about everything is Atlas's trouble over again. The child sets three whole evenings side by side and chooses, and each of the two other answers is tempting for a reason the evidence speaks about.
- **The evidence, at the left.** Three evenings one under another, each headed by a small picture of the board of six switches set that way, and each with the same four lines: when the medicine reached the hospital and when it was needed; how many things went wrong; how many of the 30 boxes moved; and how many times the port waited for a person. The first evening has every switch on "Agents decide". The second has switches 3, 4, 5 and 6 on "Ask me first", with the answers of the second result that must come out in the Port Rush brief. The third has every switch on "Ask me first", with those answers and "yes" to the rest. The figures are worked out by `port/sim.js` when the question opens and are never typed in; with the numbers in the Port Rush brief they are 25 boxes, 20:10, two things and no waits; 24 boxes, 19:05, nothing and 4 waits; and 20 boxes, 19:05, nothing and 8 waits. The four lines use the same words as the result of Port Rush. No tick, dash or cross shows until the child has answered.
- **The question** must ask which of the three evenings is the best one for the city (sentence 68).
- **The three answers** are word buttons of the same form and length, in the order of the evidence. Each names one evening by what the agents had to ask: nothing (sentence 69), the four things that matter (sentence 70), and everything (sentence 71).
- **The answer Florence is looking for** is always the second (`right: 1`). The first is tempting because it has the largest number of boxes; the evidence rules it out with the medicine's time and the two things that went wrong. The third is tempting because nothing went wrong; the evidence rules it out, because the second evening was just as safe, moved more boxes and waited half as often.
- **Florence's reply** must say that the agents did the work and a person took the few decisions that weigh one need against another, and then the child's own part, from `rush.last`: when the kept shift had the medicine in time, nothing wrong and no more than 5 questions, that this is how the child ran the evening, with the child's own figures (sentence 72); when the medicine was late or something went wrong, what happened in the kept shift, said kindly, and that the board can be set again from the port map (sentence 73); when nothing went wrong but 6 or more questions were asked, that the child's evening was safe and the port waited that many times (sentence 74); and with no record, the first part alone (sentence 75).
- **The hint before answering** must tell the child to read all four lines for each evening and not only the largest number (sentence 76).
- **The hint after the first answer** must point at the medicine's time beside the time it was needed, and at what went wrong (sentence 77). **The hint after the third answer** must ask the child to set that evening beside the second: what is the same, and what did the extra questions cost (sentence 78).
- **The movement of the evidence** after the answer: the marks for "The medicine was in time" and "Nothing went wrong" appear beside those lines for all three evenings, and the child's own kept shift appears as a fourth, smaller row under them with the child's house flag beside it. If the kept shift is the same as one of the three, the flag stands beside that row instead. With no record, only the marks appear.

### What the builder checks

`quiz-check.mjs --one-sheet` in the joined game's folder runs the shared check: the four states of each question (asked, hint, another answer, the answer Florence meant) at 1280 by 720, and question 1's four states again at 1366 by 768. It passes when the question is the first thing on the sheet, nothing on the sheet is cut off or scrolls, the band has the same height in all four states and holds no words, and no word is under 14 pixels. `?record=sample`, `?record=poor` and `?record=none` open the closing with the ready-made record, a record in which every level's `last` result is its poorest, and no record.

## The fact card

The card is the shared one, 520 pixels wide. Its picture is a drawing of one coral box in three places, on a ship, on a train and on a lorry, with an arrow from each to the next. Its text, 56 working words: "A shipping container is a steel box made to the same size all over the world. Because every box is the same shape, a crane can lift it straight from a ship on to a train or a lorry, and nobody has to unpack it. One big ship can carry more than twenty thousand of them." Its title, of three to six words, is still to be written (sentence 32 in `WORDS-NEEDED.md`). The picture, the title and the text are the `card` of the ledger in `port/discoveries.js`.

- The card turns face up when two things are both true: the rim of Florence's discovery glass has reached three quarters, and this closing has been played. The closing only calls `factCard()`; the module decides.
- **When it gives back `'shown'`**, the card has lifted from the glass to the middle of the picture and turned face up, the child has pressed "Keep the card", and the card has gone back to the glass. Marla and Finn lean in to look while it shows.
- **When it gives back `'closed'`**, the rim has not reached three quarters. Nothing is shown. Florence says the module's own sentence, once, held with `hold()` and "Next": a card is still face down in "My discoveries", and playing parts again from the port map and looking closely can turn it over. Nothing says that the child missed or lost anything, and nothing else on the screen suggests that something is missing.
- **When it gives back `'none'`**, the closing goes straight on.
- The child never sees a number, the word "points" or a count of discoveries here or anywhere. There is no canister for the card and no line of pennants that fills.

## The next press, step by step

The first canister; "Florence's three questions" on the board and on the page of notes; on a question nothing until it is answered, because the three answers are a free choice, and then "Next question" or "Go on"; "Keep the card", which the module marks itself; "Next" under the three jobs; the photograph's canister; Beacon's lamp; the last button.

## Review and recovery

The two pages of the debrief turn both ways, and every evidence card can be opened as often as the child likes. Every question leaves its other answers pressable and offers "Give me a hint", "Go on" and "Skip the questions". The photograph can be opened again, and Beacon's lamp can be clicked again. The fact card lives in the "My discoveries" book afterwards. Nothing in the closing can be lost.

## What each choice changes

- Nothing in the closing changes the port. Everything shown is the child's own shift.
- On the port map after the closing: the lighthouse beam turns, Kittiwake has gone, and the map is in its night.

## The record

Field `close`: `{ seen: true, quiz: [q1, q2, q3] }`. Each entry of `quiz` is the number of the answer clicked first, or `'skipped'`. Nothing reads it, and nothing is recorded as right or wrong. The discovery module keeps for itself whether the fact card has been shown.

## Sounds

Summer Sunday, quietly, from the joined game. Water against the wall, a far engine, Anchor's purr; the tube's whistle and "pock" for each canister; the flap sheet's clatter for the board and for each turn of the page; the shared soft note and ding of the questions; the discovery module's own sound for the card; a paper sound for the photograph; Kittiwake's horn, long and low; three soft bell notes for Beacon's flashes; the tune at the very end.

## The counts expected

Presses that only move on: 6 (the first canister, "Florence's three questions", "Keep the card" when there is a card or "Next" on Florence's one sentence when the card is still face down, "Next" under the jobs, the photograph's canister and the last button). "Next question" and "Go on" belong to the questions and are counted with them. Decisions: 4 (three answers and Beacon's lamp). Longest wait: 6 seconds, which is Kittiwake leaving. First action: within 5 seconds.

## The sample path for `play.mjs`

Run it three times, with `?record=sample`, `?record=poor` and `?record=none`, and with the discoveries set by `?disc=all`, `?disc=none` and `?disc=75`. In each: open the canister; click two evidence cards; turn the page, click one picture there and turn the sheet back; go on to the questions. In the first run, answer question 1 with "Tally to Rumble" and then "Lofty to Tally", press "Give me a hint" on question 2 before answering it as Florence meant, and give two other answers on question 3 so that Florence shows the one she meant. In the second run, answer all three as Florence meant. In the third run, press "Skip the questions" on question 2. Then keep the fact card where there is one, or read Florence's one sentence where there is not; go on from the jobs; open the photograph twice; click Beacon's lamp twice; and end. The play script is written with the level and changed whenever a step changes, and the builder of the joined game is told so that `game/play.mjs` and `game/quiz-check.mjs` change with it.

## Names for `?at=`

`open`, `debrief`, `notes`, `q1`, `q2`, `q3`, `card`, `closed` (Florence's sentence when the card is still face down), `jobs`, `photo`, `lamp`, `end`.

## Finished when

- The night is blue, rich and readable, with reflections on the water, and is a picture to be proud of.
- Every figure on the board and on the page of notes equals the record, for the ready-made record, the poorest record and no record. No sentence praises a result that was poor.
- Each of the three questions can be answered from what is on its own sheet, shows no mark before the answer, and passes the one-sheet check in all four states.
- Florence's replies use the child's own record and never state something untrue about what the child did, for all three records.
- Another answer never blocks: the hint, the other answers, "Go on" and "Skip the questions" all work, and the level can be finished without answering anything. There is no "Try again" button.
- No number, no word "points" and no count of discoveries shows anywhere, and with the card still face down nothing looks broken or locked.
- The photograph shows the child's own flag and the child's own contents.
- Nothing that only tells has a plate, a pill or a box; the three jobs and the five portraits have no yellow and do not look like buttons; and at each step only the thing named above has the turning outline.
- The last button opens the world map, and Smart Port shows there as finished.
- Marla and Finn are at the sizes given, and react to the board, each answer, the card and the photograph.

## The three things most likely to go wrong

1. The closing becomes five screens of reading. Keep each card to its picture and one sentence, keep the night and the faces in view round the sheet, and let every screen be left with one press.
2. A sentence made from a poor record reads as praise or as blame. Every variant comes from the result object, the poorest-record run is read with care, and the tone is that of a kind colleague.
3. Yellow creeps on to things that cannot be pressed: lamps on the water, the lighthouse beam, stars, the portraits. All of the port's lights are warm white and peach, and the beam is white.
