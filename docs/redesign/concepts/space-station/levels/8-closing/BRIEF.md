# Level 8: the closing, "Another sunrise"

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` (W-CL1 and so on) and come from the writer. Names in square brackets are working names of buttons. Planned at 2 to 3 minutes against the record's 2 minutes for debrief, recap and reveal; only the debrief, the reveal and the class question wait for the child. Port 9409.

## What this level is for

The child sees what the week added up to. The reply about the unknown sample comes from Earth. The Mission Debrief is read from the Crew Board. Florence asks the record's three recap prompts, in the record's own words, each beside a piece of the child's own evidence. The child receives the postcard and the badge of Station Commander, and the stamp with its fact if it was earned. Then the crew look out towards a small red light, and the game hands on to Mars Landing.

Part 2's order is kept: debrief and recap, then the postcard and achievement, then the teacher's question. The closing can be reached from the station map whether or not the Studio was opened.

## Place, camera, time and light

- **The Dome at sunrise.** The camera is inside, close to the three astronauts, who float together at the great window with their backs half turned to it. Each is at least 220 pixels tall. Bobbin hovers at a shoulder, and the knitted kestrel floats between them.
- **Through the window**, the Earth's rim is a thin bright blue line, and the Sun comes over it during step 1, pink and then white, and floods the faces. To the left, through a side pane, the Garden glows green and pink in the child's colour.
- **The camera** stays still until the last step, when it turns once, for 4 seconds, from the faces to the window.

## The arrangement in the picture of 1280 by 524

- The three people take the picture from 200 to 900 across. The window is behind them from edge to edge.
- Bubbles open above the speaker, never in the top strip and never in the evidence column.
- The Mission Debrief's board and the question sheet are the shared modules' own layouts and cover the picture down to Florence's band; they must stop above the band, which a fault of the earlier games did not.
- The tray in Florence's band holds the story button at the right end, and on question screens "Give me a hint" and "Skip the questions" at the left end.

## Step by step

1. **`sunrise`.** The Sun rises, which takes 5 seconds and does not wait. The music and the hum fall away for two seconds. Florence says that the Sun is rising again, and that up here it rises about sixteen times in every day (W-CL1). The scene goes on by itself to step 2.
2. **`reply`.** A message from Earth arrives, and Noor reads it aloud in a bubble. It depends on the question the child sent (W-CL2 to W-CL4): to the question that named what the sample did, the scientists say that they have never seen it either, thank the crew for the tests, and ask for the sample to be kept safe in its own drawer; to the question that asked which of two kinds it is, they say that it is neither and ask what else was seen, and Noor sends the test card; to the question about the Sorter, they say that the Sorter is working and has only ever been shown five kinds. In every case Florence states where the sample is now (W-CL5), and the story button [see the debrief] has the outline. Nobody says what the sample is. It is still unknown, and the story says so gladly.
3. **`debrief`.** The Mission Debrief, made with `board()`. The board is the Crew Board. Under "What happened": a picture of Lantern with the Garden fitted, with one sentence from the record of Station Expansion Day (W-CL6, cases by the orbit and the number of stops); and a picture of the cargo rack with its tags, with one sentence from the record of Cargo Catch (W-CL7). Under "The important trade-off": a picture of Zara at the hose, by lamp or in daylight, with one sentence that says what the child chose and what it meant for Zara and for the day (W-CL8, four cases), with no judgement. Under "What you did": the child's rehearsal strip with one sentence (W-CL9), and the sixth drawer with its sticker with one sentence (W-CL10). Each card can be clicked to be seen large. "Turn the page" shows one line for each mini-game from the record (W-CL11, five lines in the cases of the record), and that page also has the way on.
4. **`q1`, `q2`, `q3`.** Florence's questions, below.
5. **`reveal`.** The postcard, large, with the badge "Station Commander" beside it and the approved career sentence under the badge, and one line of celebration (W-CL12). Every child receives the postcard and the badge. If the mission was completed with at least 75 of the ledger's 100 Discovery Points, the Discovery Stamp lands on the same postcard with a soft thump and the fact "Sixteen Sunrises" appears on it; if not, the postcard is whole as it is, with no empty place and no word about anything missed. No figure for points is shown. One yellow button keeps it (W-CL31). This step calls `reveal()` of the shared shell (`../../../mars-chapter/shell/rewards.js`, agreement section 5.2), which gives the layout, the two stages and the stamp's look.
6. **`class`, held.** A plain sheet with the teacher's question for the class (W-CL14), for the two minutes of discussion. "Next".
7. **`red`.** Zara points past the edge of the Earth, and says in a bubble that the small red light is where they are going (W-CL15). Noor says that the Garden is ready to feed them on the way (W-CL16). Florence's sentence hands on (W-CL17). The camera turns for 4 seconds from the faces to the window: the bright rim of the Earth below, the dark sky, and the small steady red point, which the last second holds in the middle of the picture. The story button [finish] returns to the world map screen.

## The three questions

They are made with `question()` on the shared one-sheet layout: the prompt at the top, the evidence on the left at its natural size, three answers on the right, and Florence's reply beside them. **The three prompts are the record's and are shown word for word; the writer does not reword them.** All three are always asked, in this order, because the station map's order means that every level has been played before the closing opens. Each has three answers written by the writer, which are all true-sounding kinds of work or reasons, so that choosing is a real decision, and the answer Florence is looking for can be found from the evidence on the same screen. The order of the answers is fixed and is given here.

### Prompt 1: "What is automation good at?"

- **The evidence** is the child's catch strip from Cargo Catch, drawn large: each crate of part two with whether its turn was steady, who caught it and any collisions, and under it the two rows of figures, by hand and Reach's repeat, with precision, seconds a crate and collisions. With the ready-made record, the repeat's row reads 0 centimetres, 4 seconds and 0 collisions on the eight steady crates, and the strap crate shows Reach's two misses.
- **The answers** (W-CL19), in this order: jobs where something strange has turned up; jobs that are the same every time and have to be exact; jobs where somebody has to decide what is kind. These are the three kinds of work of the final challenge. Florence is looking for the second.
- **After two other answers**, Florence shows the second, and on the strip the eight steady crates' marks pulse one after another, and then the strap crate's two misses pulse.
- **Florence's reply** to each answer states what the strip shows (W-CL20, three replies).

### Prompt 2: "What needs escalation?"

- **The evidence** is the Sorter's screen for the seventh jar, with its five counts and percentages, beside the screen for one labelled jar ("4 of 4", "99%"), and under them the unknown sample's row of the child's test card, with a small line saying that Noor finished the row where the child's own tests left gaps (W-CL21), shown only if there were gaps.
- **The answers** (W-CL23), in this order: something that fits none of the kinds a machine has been shown; something that a machine sorts with all four features matching; something that a machine can sort in a second. Florence is looking for the first.
- **After two other answers**, Florence shows the first, and on the evidence the "3 of 4" and "61%" pulse, and then the bubbles cell of the test row pulses.
- **Florence's reply** to each (W-CL22, three replies) states what the screens and the row show.

### Prompt 3: "Why use a team of people and machines?"

- **The evidence** is two strips, one above the other. The upper is a ready-made rehearsal strip, plainly headed as a plan with five jobs on the robots' lane (W-CL24): the crates and the jars are finished by 30:00, the path and the latch show stop signs, the odd jar's bar is hatched, the robots' lane is idle from 31:00 to 90:00, and the astronauts' lane is idle all orbit. The lower is the child's own day from Station Expansion Day, headed to say so (W-CL25), with its stops, its waits and the time the Garden was bolted on.
- **The answers** (W-CL27), in this order: because machines are too slow to work alone; because there were too few robots for the jobs; because each is good at jobs the others cannot do. Florence is looking for the third. The upper strip shows the robots idle for an hour beside three jobs they could not do.
- **After two other answers**, Florence shows the third, and on the upper strip the idle hour of the robots' lane pulses and then the two stop signs and the hatching pulse, and on the lower strip one job from each lane pulses in turn.
- **Florence's reply** to each (W-CL28, three replies) states what the strips show.

### What is the same for all three

"Question 1 of 3" is plain words. There is no "Try again". "Give me a hint" (W-CL29, one hint for each prompt, which says where on the evidence to look and never gives the answer) and "Skip the questions" stand at the left of the band, and "Next question" or "Go on" at the right. Nothing is counted or marked. The child's first answers are kept in `debrief` in the record; nothing reads them and nothing is sent anywhere. Every state is checked with the game's `quiz-check.mjs --one-sheet`.

## Which press is the next one

"Next" at each held place; "Turn the page" and then the way on at the debrief; no answer ever has the outline; the shared modules' own buttons in the reveal; [finish] at the end.

## Discoveries

None can be made here. The glass shows in the band except on the question screens.

## What each choice changes

Nothing new. The closing reads the record and shows it.

## How the child tries again

The closing can be played again from the station map. The questions can then be answered again; the first answers stay in the record.

## The record

`debrief: { answers: [first answer to each question asked], seen: true }`.

## Sounds

Summer Sunday, quietly, from step 3. The two-second quiet at the sunrise. The short tune at the reveal. At the last turn of the camera, the music thins to one held note and the fans' hum.

## The counts expected

`moveOn` 5, `decisions` 3 (the prompts), `nexts` 2, `longestWait` at most 12 seconds.

## The sample path for `play.mjs`

The sunrise; the reply to the second question card; the debrief, one card opened large, the page turned; prompt 1 answered with the second answer; prompt 2 answered with the second and then the third, so that Florence shows hers; prompt 3 with a hint and then the third answer; the reveal with the stamp (`?disc=all`) and, in a second run, without it (`?disc=none`); the class question; the red light; [finish].

## Names for `?at=`

`sunrise`, `reply-a`, `reply-b`, `reply-c`, `debrief`, `debrief-page`, `q1`, `q1-shown`, `q2`, `q2-shown`, `q3`, `q3-shown`, `reveal`, `reveal-stamp`, `class`, `red`, `up`.

## Finished when (each with a picture at both sizes)

1. The three faces are at their size in sunrise light, and the Garden's glow is in the child's colour.
2. Each of the three replies from Earth shows with Noor's bubble clear of the top strip.
3. The debrief's cards are made from the record, proved with two different records, and the board stops above Florence's band.
4. Each question's evidence is whole and readable at its natural size at 1280 by 720, and the answers are beside it and not under it.
5. Each question's "shown" state moves the evidence as written.
6. With an empty record every prompt still shows whole evidence from the ready-made values, and all three are asked.
7. The reveal with the stamp and without it, with no empty place in the second.
8. The last picture holds the red point in the middle, with the Earth's rim below, at both sizes, and it is not cut by a corner.

## The three things most likely to go wrong

1. The evidence of prompt 2 is two screens and a row, and may crowd the left of the sheet at 1280 by 720. If a figure cannot be read at 14 pixels, the labelled jar's screen is drawn at half size, and the builder says so.
2. The closing is all reading if it is built carelessly. The faces, the sunrise and the reply from Earth must carry it, and each held place has one short sentence.
3. The last turn of the camera failed in Rocket Base at the larger size, where the rocket leant and was cut by a corner. Take the last picture at both sizes before anything else is built.

## Words this level needs

- **W-CL1.** Florence at `sunrise`, held. One or two sentences: the Sun is rising again, and on the station it rises about sixteen times in every day, because the station goes round the Earth that often. It must be true whatever the child chose, so it gives no count of today's sunrises.
- **W-CL2 to W-CL4.** The message from Earth, read by Noor, one for each question card of Mystery Sample, as described in step 2. None may say what the sample is.
- **W-CL5.** Florence after the message. It must say where the sample is now and that it is still not known what it is.
- **W-CL6.** Debrief card, the Garden: cases by the orbit in which it was bolted on (first, second, third) and whether any job stopped.
- **W-CL7.** Debrief card, the cargo rack: cases as W-C16.
- **W-CL8.** Debrief card, the hose: four cases, as W-E19, each saying what was chosen and what it meant, with no judgement.
- **W-CL9.** Debrief card, the rehearsal: cases by the number of jobs finished.
- **W-CL10.** Debrief card, the sixth drawer: cases by whether a known drawer was tried first.
- **W-CL11.** The turned page: one line for each of the five mini-games, in the cases of the record.
- **W-CL12.** The line of celebration at the reveal, for every child.
- **W-CL13.** The badge title and the career sentence are approved and are used word for word: "Station Commander" and "Human–robot systems designers develop technology that helps people and robots work together." The fact's text is Part 2's selected draft, proofread and not changed in substance.
- **W-CL14.** The teacher's question for the class: which job was easiest for the astronaut, which was easiest for the robot or Florence, and where did putting them together work better than either alone?
- **W-CL15.** Zara's bubble. It must say that the small red light is where they are going.
- **W-CL16.** Noor's bubble. It must say that the Garden is ready to grow food for the way.
- **W-CL17.** Florence's last sentence. It must say that the team is ready to leave orbit for Mars, and that Mars will be a place none of them has seen before.
- **W-CL18.** Not for the writer: the three prompts are the record's and are used word for word. "What is automation good at?" "What needs escalation?" "Why use a team of people and machines?"
- **W-CL19 and W-CL20.** Prompt 1: its three answers, of the same length and form, as given in the brief, and Florence's three replies.
- **W-CL21.** The small line saying that Noor finished the row of the test card.
- **W-CL22 and W-CL23.** Prompt 2: Florence's three replies, and its three answers, of the same length and form, as given in the brief.
- **W-CL24 and W-CL25.** The headings of the two strips of prompt 3.
- **W-CL26.** Not used.
- **W-CL27 and W-CL28.** Prompt 3: its three answers, of the same length and form, as given in the brief, and Florence's three replies.
- **W-CL29.** One hint for each question.
- **W-CL30.** The button [finish].
- **W-CL31.** The button that keeps the postcard, and the button [see the debrief].
