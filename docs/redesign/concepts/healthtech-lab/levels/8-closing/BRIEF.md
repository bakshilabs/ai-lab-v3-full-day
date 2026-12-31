# Level 8: the closing

Read `../../DIRECTION.md` and `../../BUILDER-RULES.md` first. Words are referred to by their numbers in `../../WORDS-NEEDED.md` and come from the writer. Names in square brackets are working names of buttons. About 2 to 3 minutes. Port 9629.

## What this level is for

The child sees the day whole on the Design Wall, answers Florence's three prompts beside their own evidence, receives the postcard and the badge, and watches Ines and Bea go home with what the team made. The record gives two minutes for the debrief, the recap and the reveal together, so the closing has only four places that wait for the child.

## How it is built

It is the last four steps of `closing({ id: 'health', D: DISCOVERIES, steps: { creative, debrief, questions, reveal, farewell } })` of the shared Explorer code. The `creative` step is level 7. This level gives `debrief`, `questions`, `reveal` and `farewell`. A child who left part-way comes back at the step that was reached.

## Place, camera, time and light

- **`debrief` and `questions`: the Design Wall at dusk.** The camera is close to the wall, square on, at the height of a face, with the wall filling the picture and the room soft and lamp-lit at its edges. Amara stands at the left edge with her pencil, and Rivet sits on the floor below the wall.
- **`reveal`:** the same place, with the shared sheet over it.
- **`farewell`:** one camera move of 12 seconds, with no cut, from the wall, back down the length of the room past every bench, out through the front door, and across the street to where the cover picture was taken, now at dusk: the three arched windows glowing from inside, the street lamps on (white), a lit tram passing, and the open-hand sign swinging.

## Step by step

### `debrief`

Built with `board()` of the shared debrief module: the title "Mission Debrief" and the three headings "What happened", "The important trade-off" and "What you did". The board is the Design Wall itself. Each card is one of the child's own notes, made by `lab/wall.js` from the record, with a picture and one sentence, and can be clicked to be seen large with a speaker button. The picture of 1280 by 524 holds eight cards in three groups, with no card nearer than 16 pixels to another and none under the top left corner.

| Heading | Card | Its picture, from the record | Its sentence |
|---|---|---|---|
| What happened | 1 | The two rows of photographs from Signal Studio, first and best | W-W1 or W-W2, by the record |
| What happened | 2 | Pip's rule book page, with the rows that are the child's marked with the child's emblem | W-W5 |
| What happened | 3 | The four settings cards from the Fitting Corner | W-W6 |
| The important trade-off | 4 | The crushed cup beside the whole cup, from the Build Bench, with the force figure of each | W-W3 and W-W4 joined as one card: a squeeze hard enough for the button is too hard for the cup |
| The important trade-off | 5 | The day strip from the Everyday Corner, with the tea task's three results | W-W7: letting Pip do everything was quick, and it took Bea's say away |
| What you did | 6 | One complete thread from the final challenge: a person's words, the change, the result | W-W8, by the record |
| What you did | 7 | What Pip suggested beside what the child showed it, for one case | W-W9. This is the record's "comparison with Florence only where meaningful", made with Pip |
| What you did | 8 | The two cases on the shelf by the door, in their owners' colours | W-W10 |

Florence's sentence (W-CL1) says that this is the child's day on the wall and that any note can be clicked to be seen large. The story button [go on] has the turning outline. There is no second page.

If a level was not played, its card is made from the ready-made record of that level and its sentence is the form the writer gives for "not tried" (each W-W item has one), so the wall is never missing a card and never says the child did what they did not.

### `questions`

Built with `question()` of the shared debrief module on its one-sheet layout, three times. Each prompt is the record's, word for word. Each stands beside the child's own evidence, drawn large at the left of the sheet, with three answers at the right. "Give me a hint" and "Skip the questions" stand at the left of Florence's band and the yellow way on at the right. Nothing is counted; the first answers are kept under `healthtech.quiz.v1`.

1. **"Why should the person using a device help design it?"** The evidence is one thread from the final challenge (the same as card 6): the person's words, the change, and the result before and after as two photographs. The three answers must be a real decision (W-CL3): that the person knows things about what they want that cannot be measured or guessed, which is the one Florence means; that it makes the building faster; and that the person knows more about engineering than the engineers. The hint (W-CL4) points at the person's words in the evidence. When Florence shows the answer she meant, the thread lights from words to result.
2. **"What can a noisy sensor cause?"** The evidence is the child's two rows of photographs from Signal Studio, with the fuzzy ribbon and the trembling hand of light of the first row drawn moving. The answers (W-CL5): that the hand moves when the person did not mean it to, or misses what they did mean, which is the one Florence means; that the hand grips harder; and that the person has to move faster. The hint (W-CL6) points at the hand of light in the first row. When Florence shows the answer, the first row plays its twitch once.
3. **"Why is it important to test a design with different users?"** The evidence is two photographs from the Fitting Corner taken with the very same settings: Ines's try, which worked, and Kofi's, which did not, with the settings card between them. The answers (W-CL7): that what suits one person can be in another person's way, and only trying shows it, which is the one Florence means; that more tests make the device stronger; and that one of them must have been using it wrongly. The hint (W-CL8) points at the settings card that is the same for both. When Florence shows the answer, the triangle appears on Kofi's photograph.

The third answer of question 3 is there on purpose, because it is the wrong idea that the game exists to change, and Florence's sentence when it is chosen (W-CL9) says plainly and kindly that nobody used it wrongly: the device was set for somebody else.

After the third, Florence says one sentence (W-CL10) and the way on has the turning outline.

### `reveal`

`reveal({ ...REWARDS, stamped: mission('health').stamped(), onDone })` of the shared Explorer code, with the data of `game/rewards-data.js` as `DIRECTION.md`, section 9, gives them. Florence's line is W-R1 and the postcard's title is W-R2. This level builds nothing of the reveal.

### `farewell`

1. **`pack`.** Ines and Bea take their cases off the shelf by the door. Each opens hers, takes out her hand and puts it on. Kofi drums a short roll on the Build Bench with his. Sam holds up the sketchbook, in which the child's emblem is drawn.
2. **`out`.** The 12-second move begins. As the camera passes each bench, that bench's lamp goes down and its mark on the Design Wall glows once. Ines and Bea go out of the door ahead of the camera and down the ramp, and each waves, Bea with her Helper Hand. Amara stands in the doorway. The door slides shut and the room's sound falls away.
3. **`last`.** The picture from across the street at dusk. Through the middle window the Design Wall can be seen, full. Florence's last sentence is in her band (W-CL11). The leader's question for the class is on a plain paper slip at the right (W-CL14), with a speaker button. The story button is "Finish" (W-CL12), with the turning outline; it goes to `FINISH_TO`.

A child who has seen the farewell before gets the small still "Skip".

## Which press is the next one

`debrief`: [go on]. A question: nothing until an answer is chosen, then the way on. `reveal`: the shared sheet's own button. `farewell`: nothing until `last`, then "Finish".

## Raising the level in this level

- **Visual.** The Design Wall at dusk is the child's own day made into a picture: cork, coloured notes that curl a little at their corners, instant photographs with their white borders, threads of light, all lit by the room's lamps from the side so that pins throw small shadows. It is a wall in a room and not a sheet of cards: the Mars games' debriefs were flat cards on a table, and this one has depth, light and a person standing at it. The last picture mirrors the cover at the other end of the day. Alive before any click: the notes stir when the door's draught reaches them, Amara looks along the wall, Rivet looks up at it, the lamps hum, and the street's lights move across the ceiling.
- **Interactive.** A note clicked lifts off the wall on its pin, comes forward and turns to face the child, and goes back with the pin sound. In the questions, the evidence is alive: it can be clicked to play its own small movement again (the twitch, the try, the thread).
- **Effects.** Threads of light for card 6 and question 1. The first row's twitch for question 2. The triangle for question 3. The reveal's own stamp and turn, which are the shared module's. In `out`, each bench's mark glows as the camera passes, the two hands' joints glow in their colours in the dusk, and the windows' light spills on to the wet pavement.
- **Experience.** The hour ends where it began, at the door, with the day turned round: in the morning the child came in to a bare hand, and at dusk two people go out wearing theirs. The move back down the room passes every station in the order the child worked at them. The quiet after the door closes is the last effect of the game.
- **Sound and music.** The "Thinking" music, quietly, through the debrief and the questions. The pin and the paper's flutter for each note looked at. The reveal's short warm fanfare of the hour's tune. In `pack`, the cases' catches, the two servo whirrs, Kofi's drum roll. In `out`, the music is the final challenge's tune on the felt piano alone, each bench's low warm note sounds as the camera passes it (the falling scale that answers the rising one of the final challenge), then the door's rush and bump. In `last`, only the street: a tram and its bell, a blackbird, and the first four notes of the tune on a whistle. Then the kit's short tune as "Finish" is pressed.

## Discoveries

None.

## The record

`debrief: { seen, answers: [ first answers × 3 ] }` in `healthtech.v1`, and the shared module's own keys.

## The counts expected

`moveOn` 6, `decisions` 3 (the answers), `nexts` 4, `longestWait` at most 12 seconds (`out`).

## The sample path for `play.mjs`

Open card 4 and close it; [go on]; answer the first question with the answer Florence means; the second with another answer, then "Give me a hint", then the answer she means; the third with its third answer and then the others until Florence shows hers; the reveal's button twice; the farewell; "Finish". A second path, `--careless`, skips the questions and presses "Skip" in the farewell.

## Names for `?at=`

`debrief`, `debrief-card-4`, `q1`, `q2`, `q3`, `q3-third`, `reveal`, `reveal-stamped`, `pack`, `out-3`, `out-9`, `last`.

## Finished when (each with a picture at both sizes)

1. The wall holds eight cards under three headings with nothing under the map button and nothing below the top of Florence's band.
2. A card made from a level that was not played says so in its own sentence.
3. Each question shows the record's prompt exactly, its evidence large enough to read, and three answers that do not differ in length by more than a third.
4. The reveal shows the badge's title and the career sentence exactly as the record gives them.
5. `out` is taken at 3, 6 and 9 seconds and shows one path, with Florence's band never empty.
6. The last picture is taken at both sizes before the rest of the farewell is built: the three windows, the sign, the tram and the slip with the leader's question, with nothing cut by a corner and "Finish" clear of the slip.
7. A child who left during the questions comes back at the questions.

## The three things most likely to go wrong

1. Eight cards may not fit the wall at 1280 by 720 with sentences of 16 pixels. If they do not, cards 2 and 3 share one card of double width with two pictures, and the builder says so; no sentence is shortened.
2. The three answers of each question must be a real decision. If the writer's answers make one plainly silly, the item goes back to the writer and is not built.
3. The farewell's long move could show the room empty and dead. Every person and Rivet must be doing something in it.
