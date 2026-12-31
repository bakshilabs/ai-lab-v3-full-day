# Level 8: the closing

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. Two to three minutes. Port 9629.

## What this level is for

The day is over and the studio is quiet. The child reads, on the Feedback Wall, what happened and what they did, answers the record's three prompts beside their own evidence, receives the postcard and the badge, and sees the studio's windows lit for the evening. The record gives two minutes to the debrief, the recap and the reveal together and says to shorten the presentation and not the learning, so the closing has only three places that wait for the child before the prompts.

The order is the shared one, run by `closing()` of `../explorer/closing.js`: the Mission Debrief, the three prompts, the reveal, the farewell. The creative play comes before it and is never needed for it.

## Place, camera, time and light

- **The hall in the evening, after closing.** The doors are shut. The skylights are deep blue. The hall's lamps are low and warm, and the child's world stands on the Stage glowing at its strongest, throwing its colours across the floor and up the brick.
- **The wall view.** The camera stands on the Stage, at the height of a person's eyes, facing the Feedback Wall from 4 units away, so that the wall fills the picture. Marisol stands at its left end and Tunde sits on the floor at its right end with his back against it, each at least 260 pixels tall. Tack and Nod stand beside Tunde. The world's light moves slowly over the brick and the notes.
- **The last view.** For the farewell the camera turns from the wall, in 3 seconds, to look down the length of the world to the Gate, with everybody in it.

## What is alive before the child does anything

The world's colours slide over the wall. The notes stir on their pegs. Tunde yawns. Tack's ring breathes; Nod nods off and jerks awake. Biscuit crosses the floor in its paper hat, through a digital fern.

## The arrangement in the picture of 1280 by 524

- Marisol: 20 to 200 across. Tunde, Tack and Nod: 1060 to 1260 across.
- The Feedback Wall: 220 to 1040 across, 100 to 470 down, under three headings painted on the brick in white: "What happened", "The important trade-off" and "What you did".
- In the prompts, the shared one-sheet layout is used: the evidence at the left of the sheet, the prompt and its three answers at the right, all above Florence's band.
- The tray: "Give me a hint" and the way to skip at the left during the prompts; the way on at the right end.

## Step by step

1. **`wall`, held.** Florence (W-CL1) says that this is the child's week, in the visitors' words and their own. The wall is built with `board()` of the shared debrief module from `studio/wall.js`. Under each heading hang notes, each a small picture made from the child's record with one sentence beneath, and each can be clicked to be seen large, with its speaker button.
   - **"What happened"** has four notes: the first walk-through, as the plan strip's first ribbon with the chosen visitor's portrait (W-CL2, by case); the beta test, as the first and last rows of the run strip (W-CL3, by case); Opening Day, as the three launch lamps as they stood (W-CL4, by case); and one visitor's own note from level 4, chosen as the one whose barrier the child removed, or, if none, the one who stopped (W-CL5, by case).
   - **"The important trade-off"** has one note, chosen from the record in this order: if the child tried something to watch at a queue, that it kept people from giving up and made them wait longer (W-CL6a); else if the child gave Jun only the exit lights at first, that the way out was clear and he left before the star stop (W-CL6b); else if the child pulled the blind, that the hall grew darker and the world brighter (W-CL6c); else that the landmark that draws every eye also hides what stands behind it (W-CL6d).
   - **"What you did"** has three notes, each a before and after from the child's own record: the sign on the wall and where it held (W-CL7); the word or lever the child changed for Nod (W-CL8); and the tool the child fitted and who then used the stop (W-CL9). Where the record has no such change, the note shows what was there and says so plainly, without blame (the same items, by case).
   [turn to the questions] (W-CL10) has the outline. Nothing here waits for a note to be opened.
2. **`q1`.** The record's first prompt, word for word: "What does spatial computing need to understand about a room?" The evidence is Tack's map of the Sample Room, with its dots, beside the child's first and last rows for the sign from the walk-round strip, with their centimetres. The three answers must be these, in the writer's words (W-CL11): where its surfaces are and which points on them it can find again (the one Florence means); how the room is decorated and what colours are in it; who is in the room and what they like. After the answer, Tack's fan sweeps the small map once and the dots on the patterned surfaces pulse.
3. **`q2`.** The second prompt, word for word: "Why might a voice or gesture be misunderstood?" The evidence is Nod's panel from one of the child's own tests that ended with the wrong thing, or the ready-made one if there was none: the frayed ribbon of what was said, the two bars either side of each other, and the place of the noise dial. The three answers (W-CL12): because noise or an everyday movement can make two different things look alike to the machine (the one Florence means); because the visitor did not try hard enough; because machines pick an answer at random. After the answer, the dial on the small panel turns down and the two bars part.
4. **`q3`.** The third prompt, word for word: "How did testing with different visitors improve your world?" The evidence is two small pictures of the same stop in the child's world, before and after a tool was fitted, with that visitor's note between them. The three answers (W-CL13): each visitor showed a problem that the maker could not see alone, and a fix could then be tried with that visitor (the one Florence means); it made the world bigger and brighter; it showed which visitor was the best at using it. After the answer, the before picture's bar sinks and the visitor walks on into the after picture.
   For all three: no "try again"; "Give me a hint" (W-CL14 to W-CL16) and the way to skip stand at the left; after two other answers Florence shows the one she meant and the evidence moves; nothing is counted; the child's first answers are kept on the device.
5. **`reveal`.** `reveal()` of `../explorer/reveal.js`, with the data of `game/rewards-data.js`: the postcard of the child's world on Opening Day, the badge "Immersive Experience Designer" with the career sentence, and, for a child who earned it, the Discovery Stamp landing on the same postcard with the fact about practising a spacewalk. The celebratory line is W-R1. While the sheet is open the world's lures are stopped, and Marisol and Tunde stand and clap at either side, never covered.
6. **`farewell`.** The camera turns to the last view: the whole length of the child's world to the Gate in the child's colour, Marisol and Tunde, the six visitors who have come back for one last look, each using a stop in their own way, the whale of the first morning passing once overhead, and through the skylights the first stars. Marisol's bubble (W-CL17). Florence's last sentence (W-CL18, by case of the launch lamps). The teacher's question (W-CL20) stands as plain white words at the top for the class. [finish] (W-CL19) has the outline and leaves by the way the direction gives.

## Which press is the next one

[turn to the questions]; nothing while a prompt's answers stand, because they are a decision; the way on after an answer; the reveal's own button; [finish].

## Effects and sounds, by event

| Event | Seen | Heard |
|---|---|---|
| The wall | The world's colours sliding over brick and paper | The quiet piece: long pads, a kalimba, far bells; the hall's evening hum |
| A note is opened | It lifts from its peg and turns to the camera | Paper and a peg's click |
| An answer is given | The evidence moves as each prompt says | One soft glass note; never a buzzer for any answer |
| The postcard | The shared reveal; the world behind brightening once | The celebration tune with every visitor's phrase together |
| The stamp | The shared stamp landing; nothing flashes | One round thud and a glass chord |
| The farewell | The turn to the last view; the whale; the stars | The main tune, slow and small, on the piano of the arrival |

## The moment a child would tell a friend about

The whale from the first morning swimming over a world that was not there a week ago.

## Discoveries

None. No prompt makes one.

## The record

`debrief: { seen, answers }`, with the child's first answers to the three prompts.

## The counts expected

`moveOn` 5, `decisions` 3 (the three answers), `nexts` 0 beyond the buttons named, `longestWait` at most 4 seconds.

## The sample path for `play.mjs`

The wall; one note opened and closed; [turn to the questions]; the meant answer; another answer, a hint, then the meant one; two other answers and Florence's showing; the reveal to its end; the farewell; [finish]. A second path, `--skip`, skips the prompts. A third, `--no-stamp`, starts from a record with fewer than 75 and proves that nothing speaks of a stamp. Each is also run from the three records of the trade-off note's other cases.

## Names for `?at=`

`wall`, `note-open`, `q1`, `q1-shown`, `q2`, `q2-shown`, `q3`, `q3-shown`, `reveal`, `stamp`, `farewell`.

## Finished when (each with a picture at both sizes)

1. The wall in the evening with the world's light on it, both people at their sizes, and every note's sentence whole and readable.
2. Each of the four cases of the trade-off note.
3. Each prompt with its evidence, answerable from what is on its own sheet, with the sheet and its shade stopping above Florence's band.
4. Each prompt after its answer, with the evidence moved.
5. The reveal with and without the stamp, with nothing covering Marisol or Tunde.
6. The last view, taken at both sizes before the rest of the closing is built, with the Gate in the middle distance, nobody cut by an edge and the whale whole.
7. Florence's band is never empty.

## The three things most likely to go wrong

1. The notes are made from many cases of the record and a case may have no sentence. `studio/wall.js` falls back to the ready-made case, and `words-check` lists any case without words.
2. The world's moving colours may make the notes hard to read. The colour on paper is held to a tenth of its strength.
3. Six visitors, two people, two machines and the whale may crowd the last view. The visitors stand at their stops along the route, which spreads them through the depth of the picture.
